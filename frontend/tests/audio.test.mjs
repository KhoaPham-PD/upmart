import test from 'node:test';
import assert from 'node:assert/strict';
import {createGameAudio,readAudioPreference,saveAudioPreference,THANKS_TEXT,AUDIO_PREF_KEY} from '../src/game/audioEngine.js';
const flush=()=>new Promise(r=>setImmediate(r));
function harness({native=false,enabled=true}={}){
 let shown=true;const events=[],calls=[],voice={lang:'vi-VN',localService:true,name:'Vietnamese'},clips={park:'data:audio/mpeg;base64,AQ==',indoor:'data:audio/mpeg;base64,Ag==',tap:'data:audio/mpeg;base64,Aw==',parcel:'data:audio/mpeg;base64,BA==',collect:'data:audio/mpeg;base64,BQ==',sale:'data:audio/mpeg;base64,Bg==',thanks:'data:audio/mpeg;base64,Bw=='};
 class Context{
  constructor(){calls.push('context');this.state='suspended'}
  createGain(){return {gain:{value:0},connect(){},disconnect(){}}}
  resume(){this.state='running';calls.push('resume');return Promise.resolve()}
  close(){calls.push('close');return Promise.resolve()}
  decodeAudioData(data){return Promise.resolve({id:new Uint8Array(data)[0]})}
  createBufferSource(){const o={connect(){},disconnect(){},start(){events.push(['start',o.buffer.id,!!o.loop])},stop(){events.push(['stop',o.buffer.id,!!o.loop]);o.onended?.()}};return o}
 }
 const speech={getVoices:()=>native?[voice]:[],speak(u){calls.push(['speak',u.text,u.lang]);this.u=u},cancel(){calls.push('cancel')}};
 class Utterance{constructor(text){this.text=text}}
 const audio=createGameAudio({clips,Context,speech,Utterance,visible:()=>shown,enabled});
 return {audio,events,calls,speech,show(v){shown=v;audio.visibilityChanged()}};
}
test('audio preference is independent and safe in denied storage',()=>{
 const store=new Map(),storage={getItem:k=>store.get(k),setItem:(k,v)=>store.set(k,v)};
 assert.equal(readAudioPreference(storage),true);saveAudioPreference(storage,false);assert.equal(store.get(AUDIO_PREF_KEY),'off');assert.equal(readAudioPreference(storage),false);
 saveAudioPreference(storage,true);assert.equal(readAudioPreference(storage),true);assert.equal(readAudioPreference({getItem(){throw Error()}}),true);
});
test('no autoplay, single loop per scene, mute and hidden tab stop audio, resume on visible',async()=>{
 const {audio,events,calls,show}=harness();audio.effect('tap');audio.thank();assert.equal(calls.length,0);
 audio.activate();await flush();assert.deepEqual(events,[['start',1,true]]);
 audio.activate();await flush();assert.equal(events.length,1);
 audio.setScene('indoor');await flush();assert.deepEqual(events.slice(-2),[['stop',1,true],['start',2,true]]);
 audio.effect('parcel');await flush();assert.deepEqual(events.at(-1),['start',4,false]);
 show(false);await flush();const n=events.length;audio.effect('tap');audio.thank();await flush();assert.equal(events.length,n);
 show(true);await flush();assert.deepEqual(events.at(-1),['start',2,true]);
 audio.setEnabled(false);const m=events.length;audio.effect('tap');audio.activate();audio.thank();await flush();assert.equal(events.length,m);
 audio.setEnabled(true);audio.activate();await flush();assert.deepEqual(events.at(-1),['start',2,true]);audio.dispose();
});
test('offline thanks voice only inside store, cancel on exit',async()=>{
 const {audio,events}=harness();audio.activate();await flush();audio.thank();await flush();assert(!events.some(e=>e[1]===7));
 audio.setScene('indoor');await flush();audio.thank();await flush();assert.deepEqual(events.at(-1),['start',7,false]);
 audio.setScene('park');await flush();assert(events.some(e=>e[0]==='stop'&&e[1]===7));audio.dispose();
});
test('installed local Vietnamese voice preferred, fallback on speech error',async()=>{
 const {audio,events,calls,speech}=harness({native:true});audio.setScene('indoor');audio.activate();await flush();audio.thank();
 assert.deepEqual(calls.at(-1),['speak',THANKS_TEXT,'vi-VN']);assert(!events.some(e=>e[1]===7));speech.u.onerror();await flush();assert.deepEqual(events.at(-1),['start',7,false]);audio.dispose();
});
test('disabled audio and canceled pending voice cannot create a late playback',async()=>{
 const {audio,events,calls}=harness({enabled:false});audio.activate();assert.equal(calls.length,0);audio.setEnabled(true);audio.setScene('indoor');audio.activate();await flush();audio.thank();audio.setScene('park');await flush();assert(!events.some(e=>e[0]==='start'&&e[1]===7));audio.dispose();
});
