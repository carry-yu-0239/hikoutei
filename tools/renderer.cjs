const fs=require('fs'),path=require('path'),lib=require('@napi-rs/canvas')
process.chdir(path.resolve(__dirname,'..'))
const {createCanvas,loadImage,Path2D,GlobalFonts}=lib
global.Path2D=Path2D
GlobalFonts.registerFromPath('assets/Mincho.otf','Mincho')
require('../score.js');require('../lyrics.js')
const [mode,filename,start='0',end='1',fps='30',w='1280',sub='on']=process.argv.slice(2)
require("../film.js")
async function main(){
 let art={}
 for(const name of ['sky','city','depths'])art[name]=await loadImage('assets/'+name+'.png')
 let canvas=createCanvas(+w,+w*9/16), draw=createFilm(canvas,art,createCanvas)
 const t0=Date.now()
 if(mode==='render'){
  for(let i=+start;i<+end;i++){
   draw(i/fps,sub!=='off')
   const data=canvas.data()
   if(!process.stdout.write(data))await new Promise(r=>process.stdout.once('drain',r))
   if(i%300===0)console.error(i,Date.now()-t0,'ms',Math.round(process.memoryUsage().rss/1e6),'MB')
  }
 }else{
  let arr=start.split(',').map(Number)
  for(let n=0;n<end;n++)for(const v of arr){
   draw(v+n*.03333,sub!=='off')
   if(!n)fs.writeFileSync(filename+v+'.jpg',canvas.toBuffer('image/jpeg',94))
   else canvas.data()
  }
  console.log((Date.now()-t0)/(arr.length*end),'ms/frame')
 }
}
main().catch(err=>{console.error(err);process.exit(1)})
