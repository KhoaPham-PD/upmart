import { defineConfig } from 'vite';
// The locked UMD modules must take their browser-global branch when Vite bundles
// them with React's CommonJS dependencies. Do not edit their source bytes.
export default defineConfig({
 base:'/upmart/',
 plugins:[{name:'locked-umd-browser-adapter',enforce:'pre',transform(code,id){
   if(/\/src\/legacy\/(core|motion|npc_gait|articulated_walk)\.js$/.test(id)){
     return {code:code.replace(/typeof module\s*!==\s*['"]undefined['"]/g,'false'),map:null};
   }
 }}],
 build:{target:'es2022'},server:{host:'127.0.0.1'}
});
