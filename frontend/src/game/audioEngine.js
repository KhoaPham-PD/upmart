// Presentation-only, locally decoded audio. Never changes domain state or makes network requests.
// The audio context is created/resumed only during a user gesture. No autoplay on page load.
export const AUDIO_PREF_KEY='cafe-audio-enabled-v1';
export const THANKS_TEXT='Cảm ơn quý khách!';
export function readAudioPreference(storage){try{return storage?.getItem(AUDIO_PREF_KEY)!=='off'}catch{return true}}
export function saveAudioPreference(storage,on){try{storage?.setItem(AUDIO_PREF_KEY,on?'on':'off')}catch{/* private browser */}}
export function createGameAudio({clips={},Context=globalThis.AudioContext||globalThis.webkitAudioContext,speech=globalThis.speechSynthesis,Utterance=globalThis.SpeechSynthesisUtterance,visible=()=>!globalThis.document?.hidden,enabled=true}={}){
 let context=null,master=null,activated=false,scene='park',ambient=null,ambientJob=0,generation=0,voiceJob=0,utterance=null,voiceSource=null,disposed=false;
 const buffers=new Map(),sources=new Set();
 const safe=()=>!disposed&&enabled&&activated&&visible()&&!!context;
 function buffer(name){
  if(!buffers.has(name)){
   const encoded=clips?.[name]?.split(',')[1];
   if(!encoded)return Promise.resolve(null);
   const bytes=Uint8Array.from(atob(encoded),c=>c.charCodeAt(0));
   buffers.set(name,Promise.resolve(context.decodeAudioData(bytes.buffer)).catch(()=>null));
  }
  return buffers.get(name);
 }
 function makeSource(buf,volume,loop=false){
  const src=context.createBufferSource(),gain=context.createGain();src.buffer=buf;src.loop=loop;gain.gain.value=volume;src.connect(gain);gain.connect(master);sources.add(src);
  src.onended=()=>{sources.delete(src);try{src.disconnect();gain.disconnect()}catch{}};
  src.start();return src;
 }
 function stopSource(src){if(src){try{src.stop()}catch{}sources.delete(src)}}
 function stopAmbient(){ambientJob++;stopSource(ambient);ambient=null}
 function stopVoice(){
  voiceJob++;stopSource(voiceSource);voiceSource=null;
  if(utterance){utterance=null;try{speech?.cancel()}catch{}}
 }
 function silence(){generation++;stopAmbient();stopVoice();for(const s of [...sources])stopSource(s)}
 function refreshAmbient(){
  const job=++ambientJob;const current=scene;
  stopSource(ambient);ambient=null;if(!safe())return;
  void buffer(current).then(buf=>{if(buf&&safe()&&job===ambientJob&&context.state==='running')ambient=makeSource(buf,current==='park'?.62:.48,true)}).catch(()=>{});
 }
 function activate(){
  if(disposed||!enabled||!visible()||!Context)return;
  try{
   if(!context){context=new Context();master=context.createGain();master.gain.value=.86;master.connect(context.destination)}
   const wasActive=activated;activated=true;
   if(context.state==='running'){if(!wasActive||!ambient)refreshAmbient()}
   else void Promise.resolve(context.resume()).then(()=>{if(safe()&&!ambient)refreshAmbient()}).catch(()=>{});
   for(const n of Object.keys(clips||{}))void buffer(n).catch(()=>{});
  }catch{/* unsupported audio never blocks the game */}
 }
 function setEnabled(value){enabled=!!value;if(!enabled)silence();else if(activated)refreshAmbient()}
 function setScene(value){if(value===scene)return;const old=scene;scene=value;if(old==='indoor')stopVoice();refreshAmbient()}
 function visibilityChanged(){if(!visible())silence();else if(safe())refreshAmbient()}
 function effect(name){
  if(!safe())return;const g=generation;
  void buffer(name).then(buf=>{if(buf&&safe()&&g===generation&&context.state==='running')makeSource(buf,{tap:.46,parcel:.65,collect:.65,sale:.49}[name]??.60)}).catch(()=>{});
 }
 function thank(){
  if(!safe()||scene!=='indoor')return;
  stopVoice();const job=voiceJob,g=generation;
  const fallback=()=>{
   void buffer('thanks').then(buf=>{if(buf&&safe()&&scene==='indoor'&&g===generation&&job===voiceJob&&context.state==='running')voiceSource=makeSource(buf,.84)}).catch(()=>{});
  };
  // Prefer an installed Vietnamese voice; no external voice service is required.
  try{
   const voice=speech?.getVoices()?.find(v=>v.localService&&v.lang.toLowerCase().startsWith('vi'));
   if(!voice||!Utterance){fallback();return}
   const u=new Utterance(THANKS_TEXT);utterance=u;u.voice=voice;u.lang='vi-VN';u.rate=.93;u.pitch=1.06;u.volume=.78;
   u.onend=()=>{if(utterance===u)utterance=null};
   u.onerror=()=>{if(utterance===u){utterance=null;fallback()}};
   speech.speak(u);
  }catch{utterance=null;fallback()}
 }
 function dispose(){disposed=true;silence();try{void context?.close()?.catch(()=>{})}catch{}}
 return {activate,setEnabled,setScene,visibilityChanged,effect,thank,stopVoice,dispose};
}
