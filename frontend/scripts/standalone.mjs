// A portable, single-file React production build, without runtime CDN dependencies.
import {readFileSync,writeFileSync} from 'node:fs';
import {resolve,dirname} from 'node:path';
const base=resolve('dist');
const localAsset=src=>resolve(base,src.replace(/^.*?assets\//,'assets/'));
let html=readFileSync(resolve(base,'index.html'),'utf8');
html=html.replace(/<script\b[^>]*src="([^"]+)"[^>]*><\/script>/g,(_,src)=>'<script type="module">'+readFileSync(localAsset(src),'utf8').replace(/<\/script/gi,'<\\/script')+'</script>');
html=html.replace(/<link\b[^>]*href="([^"]+\.css)"[^>]*>/g,(_,src)=>'<style>'+readFileSync(localAsset(src),'utf8')+'</style>');
const out=process.argv[2]||'CA_PHE_NHO_FRONTEND_v0.25_PLAYABLE.html';writeFileSync(out,html);
console.log(out,Buffer.byteLength(html),'bytes');
