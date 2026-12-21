export function SoundButton({enabled,toggle}:{enabled:boolean;toggle:()=>void}){
 return <button className={'sound-toggle'+(enabled?'':' muted')} data-audio-toggle="true" aria-label={enabled?'Tắt âm thanh':'Bật âm thanh'} aria-pressed={enabled} title={enabled?'Tắt âm thanh':'Bật âm thanh'} onClick={toggle}><span className="sound-symbol" aria-hidden="true"><i/><b/><em/></span></button>
}
