// 飛行艇  |  The Thirteenth Hour
// All action is sampled in song seconds. No cumulative state between frames.
globalThis.createFilm = function (surface, art, makeCanvas, font='Mincho') {
const W=1280,H=720, PI=Math.PI, tau=2*PI, {sin,cos,atan2,sqrt,pow,floor,abs,min,max,exp}=Math
const ink='#080d20', deep='#152344', sea='#047377', glow='#65ffe0', ice='#d3fff2', butter='#fff5cf', gold='#ffbf45', amber='#e47121', red='#ff3726', plum='#67152a', white='#ffffeb'
const {bands,samples}=musicData
const bytes=s=>Uint8Array.from(atob(s),ch=>ch.charCodeAt(0)), env=bytes(bands), wave=new Int8Array(bytes(samples).buffer)
let C=surface.getContext('2d'), t,b,kick,pulse,bass,voice,hats,beat,raw,impact
let bank={}, seed=176
function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
const R=Array.from({length:6500},rand), r=i=>R[(i%6500+6500)%6500]
const mod=(a,n)=>(a%n+n)%n, frac=x=>x-floor(x), mix=(a,c,f)=>a+(c-a)*f, sat=x=>max(0,min(1,x)), sm=x=>(x=sat(x),x*x*(3-2*x)), S=(a,c,v=t)=>sm((v-a)/(c-a)), ramp=(a,c,v=t)=>sat((v-a)/(c-a)), E=(a,c,v=t)=>.5-.5*cos(PI*ramp(a,c,v)), bell=(a,l)=>exp(-(((t-a)/l)**2))
function key(...K){let i=2;while(i<K.length&&t>K[i])i+=2;return i===K.length?K[i-1]:mix(K[i-1],K[i+1],E(K[i-2],K[i]))}
function push(x=0,y=0,a=0,z=1,zy=z){C.save();if(x||y)C.translate(x,y);if(a)C.rotate(a);if(z!==1||zy!==1)C.scale(z,zy)}
function pop(){C.restore()}
function fade(v){C.globalAlpha*=sat(v)}
function add(){C.globalCompositeOperation='lighter'}
function box(x,y,w,h,f){C.fillStyle=f;C.fillRect(x,y,w,h)}
function fill(f,s,w=1){if(f){C.fillStyle=f;C.fill()}if(s){C.lineWidth=w;C.strokeStyle=s;C.stroke()}}
function dot(x,y,r,f,s,w,ry=r){C.beginPath();C.ellipse(x,y,max(0,r),max(0,ry),0,0,tau);fill(f,s,w)}
function arc(x,y,r,a,c,s,w=1){C.beginPath();C.arc(x,y,r,a,c);fill(null,s,w)}
function poly(p,f,s,w){C.beginPath();C.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)C.lineTo(p[i],p[i+1]);if(f)C.closePath();fill(f,s,w)}
function line(x,y,x1,y1,s,w=1){C.beginPath();C.moveTo(x,y);C.lineTo(x1,y1);fill(null,s,w)}
function path(p,f,s,w=1){let d=new Path2D(p);if(f){C.fillStyle=f;C.fill(d)}if(s){C.strokeStyle=s;C.lineWidth=w;C.stroke(d)}}
function stroke(p,s,w=1){poly(p,null,s,w)}
function grad(x,y,u,v,...clr){let g=C.createLinearGradient(x,y,u,v);clr.forEach((co,i)=>g.addColorStop(i/(clr.length-1),co));return g}
function star(x,y,d,f=butter){poly([x-d,y,x-.16*d,y-.16*d,x,y-1.4*d,x+.16*d,y-.16*d,x+d,y,x+.16*d,y+.16*d,x,y+1.4*d,x-.16*d,y+.16*d],f)}
function cache(name,w,h,fn){
 if(bank[name])return bank[name]
 let bak=C,z=makeCanvas(w,h);C=z.getContext('2d');C.lineJoin='round';C.lineCap='round';fn();C=bak;return bank[name]=z
}
function light(x,y,d,col=gold,o=.4,h=d){
 if(o<.005||d<1||h<1)return
 let src=cache('light'+col,160,160,()=>{let g=C.createRadialGradient(80,80,0,80,80,80);g.addColorStop(0,col);g.addColorStop(.18,col+'82');g.addColorStop(.45,col+'29');g.addColorStop(1,col+'00');box(0,0,160,160,g)})
 push();add();fade(o);C.drawImage(src,x-d,y-h,d*2,h*2);pop()
}
function gear(x,y,rad,n,a,co,hi=gold){
 push(x,y,a,rad/100)
 let q=cache('gear'+n+co+hi,432,432,()=>{
 push(216,216,0,2);dot(0,0,85,null,ink,24);dot(0,0,85,null,co,18)
 for(let i=0;i<n;i++){push(0,0,i*tau/n);box(-110/n*1.18,-104,260/n,19,co);box(-130/n,-104,260/n,2,hi);if(i%4===0){box(-5,-80,10,80,co);box(-5,-80,2,80,hi)}pop()}
 for(let d of [76,92,28])dot(0,0,d,null,hi,1.5)
 dot(0,0,22,co,ink,3);dot(0,0,11,ink,hi,2);pop()})
 C.drawImage(q,-108,-108,216,216);pop()
}
function clockDial(x,y,d,turn=0,off=0,dark=false){
 push(x,y,0,d/200)
 let tile=cache('dial'+dark,880,880,()=>{
 push(440,440,0,2);dot(0,0,214,ink,amber,3);dot(0,0,205,dark?ink:grad(0,-196,0,200,'#fbaf43',butter,'#ffce75'),gold,6)
 for(let j of [118,123,165,189,196])dot(0,0,j,null,dark?glow:plum,j===123?3:1)
 for(let i=0;i<60;i++){push(0,0,tau*i/60)
 let co=dark?ice:ink;box(-1.3,-186,2.6,i%5?10:17,co)
 if(i%5===0){C.textAlign='center';C.font='bold 31px serif';C.fillStyle=co;C.fillText(['XII','I','II','III','IV','V','VI','VII','VIII','IX','X','XI'][i/5],0,-133);star(0,-107,5,co)}
 pop()}
 dot(0,0,87,null,dark?sea:amber,1.4);pop()})
 C.drawImage(tile,-220,-220,440,440)
 if(d>75){gear(-49,33,38,20,-turn*.4+t*.21,dark?sea:'#c77829',dark?ice:butter);gear(9,65,27,16,turn*.56-t*.29,dark?sea:'#c77829',dark?ice:butter)}
 for(let i=0;i<2;i++){push(0,0,off+(i?turn:turn/12+PI/3));let h=i?180:119
 poly([-5,41,-3,-h*.69,-10,-h*.73,0,-h,10,-h*.73,3,-h*.69,5,41,0,56],dark?glow:ink,amber,1.2);line(0,-h*.78,0,25,dark?white:gold,1.5);pop()}
 dot(0,0,15,ink,gold,4);dot(0,0,6,red)
 pop()
}
function energy(i,x=t){
 let v=max(0,min(env.length/5-2,x*50)),j=floor(v)*5+i
 return mix(env[j],env[j+5],frac(v))/185
}
function signal(x,y,width,amp,co=glow,phase=t){
 let p=[],idx=floor(phase*2205)
 for(let j=-160;j<=160;j++){
 let u=j/160, w=wave[mod(idx+j,wave.length)]/96
 p.push(x+u*width*.5, y+amp*(w*.85+.12*sin(17*u+t*5))*(1-u*u))
 }
 push();add();for(let [w,v] of [[13,.09],[5,.25],[1.7,.95]]){push();fade(v);stroke(p,co,w);pop()}pop()
}
function scope(x,y,d,co=glow,spokes=2,rot=0){
 push(x,y,rot);add()
 for(let j=0;j<spokes;j++){
 let p=[],k=7+j*2,f=.52*j+t*.9
 for(let i=0;i<=400;i++){let a=tau*i/400,q=d*(1+.054*cos(a*k*2-f*2)+(.06+.13*voice)*sin(a*k+f)+.022*sin(a*49+t*3))
 p.push(cos(a)*q,sin(a)*q)}
 push();fade(.14);stroke(p,co,9);pop();stroke(p,co,1.65)
 }
 pop()
}
function burst(x,y,age,life=1.4,d=500,count=78,palette=[butter,gold,red,ice],gravity=130){
 let f=age/life;if(f<=0||f>=1)return
 push(x,y);fade(1-f*f)
 for(let i=0;i<count;i++){
 let a=i*2.39996+1.7*r(i+42),q=d*(1-(1-f)**3)*(.16+r(i)),u=cos(a)*q,v=sin(a)*q+gravity*f*f,w=(1-f)*r(i+2)*7+.8
 if(i%6===1)star(u,v,w*1.55,palette[i%palette.length])
 else {push(u,v,a+f*i*.46);box(-w,-w*.36,w*(1+4*(1-f)**5),w*.78,palette[i%palette.length]);pop()}
 }
 pop()
}
function rings(x,y,age,diam=1080,co=glow,dur=1.6){
 if(age<0||age>dur+.4)return
 for(let j=0;j<3;j++){let f=(age-.115*j)/dur;if(f>0&&f<1){push(x,y);fade((1-f)**2);let rr=diam*(1-(1-f)**2)
 dot(0,0,rr,null,co,(j===1?12:3)*(1-f)+.5)
 if(j===0)for(let i=0;i<60;i++){let a=i*tau/60;line(rr*cos(a),rr*sin(a),(rr+18)*cos(a),(rr+18)*sin(a),co,1.7)}
 pop()}}
}
function sparks(speed=95,count=105,col=butter,ySpeed=-15,stretch=1){
 for(let i=0;i<count;i++){
 let z=.2+1.3*r(3*i+71),x=mod(r(i)*1510-t*speed*z,1500)-100,y=mod(r(i+157)*880+t*ySpeed*z+20*sin(t+i),860)-70,w=(.7+1.3*sin(i+t*2)**2)*z
 if(i%9===0)star(x,y,w*2.5,col);else box(x,y,w*stretch,w,col)
 }
}
function sky(idx,dark=.1,dx=0,dy=0,scale=1,opacity=1){
 let img=idx<2?art.sky:art.depths
 push(640,360);fade(opacity)
 let h=740*scale,w=h*3.04
 C.drawImage(img,6,idx%2*512+5,1524,501,-w/2+dx,-h/2+dy,w,h)
 if(dark>0){fade(dark);box(-650,-370,1300,740,'#030a1f')}
 pop()
}
function moon(x,y,d,ecl=0){
 push(x,y);light(0,0,d*2.8,gold,.58);dot(0,0,d,grad(0,-d,0,d,white,'#ffeda7','#ffa439'))
 for(let k=0;k<3;k++){arc(0,0,d+9+k*7,t*.16+k,t*.16+PI*1.5+k,butter,1.3)}
 if(ecl>0){push();C.beginPath();C.arc(0,0,d-.8,0,tau);C.clip();dot(d*(1-ecl)*2,0,d*.986,'#0b1931');pop()}
 pop()
}
function town(id,x,y,scale,a=0,free=0){
 if(x+290*scale<-20||x-290*scale>1300||y+540*scale<0||y-540*scale>720)return
 push(x,y,a,scale)
 let sx=[0,485,1044][id], w=[483,558,492][id]
 C.drawImage(art.city,sx,0,w,1024,-w*.5,-512,w,1024)
 if(id===0&&scale>.14){clockDial(-16,-246,63,turn()+free*(t-170)*1.5,free*sin(t+x));light(-16,-247,142,gold,.32+.32*pulse)}
 if(id===2){light(112,-430,50,red,.4+kick*.55);dot(112,-430,5,red)}
 if(id===1&&scale>.25){
 for(let i=0;i<14;i++){let u=frac(t*.24+i/14);push(40-u*140+21*sin(u*6),-297-430*u);fade((1-u)**2*.25);dot(0,0,20+u*78,'#7facbc');pop()}
 }
 pop()
}
function turn(){return (floor(b)+sm(frac(b)*5))*.10471976}
function district(distance,base,size,alpha=1,lift=0){
 let w=415*size,u=floor(distance/w)
 push();fade(alpha)
 for(let i=-1;i<ceil(1280/w)+2;i++){
 let j=i+u, id=[1,2,0,2,1,0,1,2][mod(j,8)],x=i*w-mod(distance,w),y=base+size*(r(13*j)*248-120)+lift*(44*sin(j*8+t*1.5)-100*r(j))
 town(id,x,y,size*(1+r(j-2)*.36),lift*.13*sin(t+j),lift)
 }
 pop()
}
const ceil=Math.ceil
function skyline(scroll,y,sz=1,co='#08162b'){
 let plate=cache('skyline'+co,1800,500,()=>{
 for(let i=0;i<55;i++){let x=i*33-13,h=50+r(123+i)*280,w=28+r(i)*54
 box(x,500-h,w,h,co);box(x+10,484-h,w-18,18,co);line(x+17,488-h,x+17,414-h,co,2)
 if(i%4===0)poly([x,500-h,x+w*.4,394-h,x+w,500-h],co)
 for(let j=0;j<38;j++)if(r(241+i*38+j)>.36)box(x+6+j%4*7,510-h+floor(j/4)*16,3.7,8,r(j+i)>.3?'#e99741':'#5bdac5')
 }})
 for(let k=0;k<3;k++)C.drawImage(plate,(k*1800-mod(scroll/sz,1800))*sz,y-500*sz,1800*sz,500*sz)
 box(0,y,1280,800,co)
}
// Pixel puppet. The scarf has its own travelling wave and the boots have separate supports.
const pix=makeCanvas(180,132), pixel=pix.getContext('2d')
function rabbit(x,y,z,a=0,run=0,reach=0,happy=0,fly=0){
 if(z<.025)return
 push(x,y,a,z)
 if(fly>0){wing(-2,-37,-.75+.6*cos(t*6),.51*fly,1,1);wing(-4,-36,.22+.57*cos(t*6),.52*fly,1,-1)}
 let old=C;C=pixel;C.setTransform(1,0,0,1,0,0);C.clearRect(0,0,180,132);C.translate(126,119)
 C.lineJoin='round';C.lineCap='round'
 let f=b*tau,step=sin(f)*run,dy=-abs(cos(f))*6*run-1.2*sin(t*3),bob=2*sin(f)*run,ear=.07*sin(f*.5)+run*.24+fly*.35
 for(let j of [-1,1]){
 let p=j*step,fx=j*7+p*15,fy=-4-max(0,cos(f)*j)*14*run-abs(fly)*j*4
 stroke([0,-26+dy,fx*.75+4,-16+dy,fx,fy],ink,10)
 stroke([0,-23+dy,fx*.75+4,-16+dy,fx,fy],j===-1?'#713941':'#d99b55',6)
 box(fx-5,fy-4,16,8,ink);box(fx-4,fy-4,12,4,'#8b3928');box(fx-3,fy-4,8,2,gold)
 }
 push(0,dy,.13*run)
 dot(-13,-23,7,butter,ink,2)
 poly([-8,-43,-17,-18,3,-13,13,-17,8,-40],ink,ink,3)
 poly([-8,-44,-16,-22,-5,-18,10,-20,6,-43],'#bd4721')
 poly([0,-40,-3,-20,10,-21,8,-39],amber)
 box(-13,-26,24,4,plum);box(2,-26,5,4,gold)
 // Two ears are hinged at the leather helmet.
 for(let j=0;j<2;j++){
 push(-9+j*15,-62,-.13-ear*(j?1:1.7)+j*.28-.14*sin(t*5+j*1.9))
 path('M-6 0 Q-12 -19 -7 -36 Q-1 -50 5 -37 Q11 -22 5 0Z',j?white:'#b6bfcd',ink,2.8)
 path('M-3 -6 Q-7 -34 0 -36 Q4 -36 3 -10Z',j?'#fc8870':'#b35653')
 box(-6,-20,3,13,butter);pop()
 }
 push(1+bob,-53,-.085+.073*sin(t*3)-.18*reach)
 dot(-2,-3,21,'#9a4226',ink,3,19);dot(3,2,19,butter,ink,2,16)
 path('M-21 2 Q-21 -24 1 -23 Q16 -23 20 -12 L10 -11 Q-9 -11 -10 8 L-21 10Z','#ae5527',ink,2)
 path('M-13 -17 Q0 -26 13 -17 L-8 -13Z',gold)
 box(-20,-10,39,6,ink)
 dot(-15,0,8,plum,ink,2);dot(-15,0,5,amber,gold,1.8)
 // blue glass, brass rims
 for(let j=1;j>=0;j--){let u=3+14*j
 dot(u,-6,9,ink,ink,2,10);dot(u,-6,7.5,'#15384c',gold,2,8.1)
 if(happy||mod(t,3.72)<.12)stroke([u-4,-5,u,-9,u+4,-5],white,1.7)
 else {box(u-4,-11,4,4,ice);box(u,-6,2,2,glow);box(u+2,-4,3,2,sea)}
 }
 dot(14,6,8,white,null,1,6);box(18,2,5,3,ink);box(1,5,6,3,'#ff9b7c')
 if(happy)path('M8 7 Q12 16 16 7Z',plum,plum,1)
 pop()
 // fluttering silk
 let top=[],bottom=[],ll=91+6*cos(t*6)
 for(let i=0;i<=46;i++){
 let u=i/46,l=-7-u*ll,v=-39-(5+11*run+9*fly)*u+(4+u*7)*sin(t*8-8*u)+4*cos(t*5-9*u)
 top.push(l,v-4);bottom.unshift(l,v+5+2*sin(u*4+t*7))}
 poly(top.concat(bottom),red,plum,2.4);stroke(top,'#ff9c4c',1.45)
 path('M-16 -46 Q6 -39 15 -44 L14 -35 Q2 -32 -16 -37Z',red,plum,2)
 box(-12,-41,14,2,'#ff9272');dot(-12,-39,5,red)
 let ax=mix(-5-step*13-6*fly,24,reach),ay=mix(-22+3*bob-11*fly,-44-8*abs(sin(t*3)),reach)
 line(-7,-34,ax,ay,ink,12);line(-7,-34,ax,ay,'#903122',8);dot(ax,ay,5,white,ink,2);pop()
 C=old;C.imageSmoothingEnabled=false;C.drawImage(pix,-126,-119)
 pop()
}
function ribbon(x,y,len,amp,w,f,col,tilt=0){
 let u=[],v=[]
 for(let i=0;i<=30;i++){let k=i/30,a=x-k*len,h=y+k*tilt+amp*(sin(f-k*7)-sin(f))*(.3+k*.7),d=w*(1-k)*(.7+sin(k*PI)*.6)
 u.push(a,h-d);v.unshift(a,h+d)}
 poly(u.concat(v),col)
}
function wing(x,y,rot,z,f=1,side=1){
 if(z<.02)return
 push(x,y,rot,z,z*side)
 const feather=cache('blade'+(side>0),76,460,()=>{
 push(38,425,0,2);let co=side>0?butter:'#80bfb7'
 path('M0 0 Q-15 -36 -14 -110 Q-18 -175 0 -207 Q16 -190 15 -112 Q13 -40 0 0Z',grad(0,-207,0,0,co,co,side>0?'#efa23e':'#28767e',red),ink,2.6)
 path('M-13 -121 Q-16 -186 0 -204 L-4 -127 L-9 -90Z',side>0?white:glow)
 path('M1 -175 L12 -119 L4 -143 L13 -98 L4 -124 L11 -71 L0 -99Z',side>0?'#f8c666':'#3d9ba3')
 path('M0 -198 L3 -35 L-2 -39Z',amber)
 for(let i=0;i<4;i++)line(-10,-114+i*17,-1,-96+i*17,amber,.8)
 dot(0,-66,5,red,plum,1.5);pop()})
 for(let i=12;i>=0;i--){
 let k=i/12;push(-k*44,-17*sin(k*PI),-.25-k*(.82+.43*f)-.045*sin(t*5-k*6),.98,1.17-.52*k+.08*sin(k*PI))
 C.drawImage(feather,-19,-212,38,230);pop()
 }
 for(let j=1;j>=0;j--){
 let pts=[3,8];for(let i=0;i<=16;i++){let k=i/16,q=(.4+.78*k+.24*f*k),d=(j?123:89)*(1-.4*k)+6*(i%2);pts.push(-d*sin(q)-k*45,-d*cos(q))}
 poly(pts,j?'#d44721':plum,ink,2)
 stroke(pts,gold,2)
 }
 line(0,0,-58,-80,ink,13);line(0,0,-58,-80,gold,8);line(0,0,-58,-80,amber,4)
 dot(-58,-80,11,plum,ink,3);dot(-58,-80,6,gold);dot(-58,-80,3,white)
 for(let i=0;i<4;i++)line(-52,-74,-99-i*12,-37+i*9,gold,2)
 gear(0,0,29,16,t*.9,amber,butter)
 pop()
}
function heart(x,y,z,angle=0){
 push(x,y,angle,z*(1+pulse*.135))
 light(0,0,145,red,.76)
 let d=[-36,-10,-36,-23,-25,-23,-25,-32,-9,-32,-9,-22,9,-22,9,-32,25,-32,25,-23,36,-23,36,-10,43,-10,43,4,34,4,34,13,25,13,25,22,16,22,16,31,7,31,7,40,-7,40,-7,31,-16,31,-16,22,-25,22,-25,13,-34,13,-34,4,-43,4,-43,-10]
 poly(d,plum,ink,7);poly(d,grad(0,-35,0,35,'#ffb769',red,'#b50737'),gold,2.8)
 box(-24,-22,11,9,butter);box(-31,-13,8,7,butter);box(24,-9,7,8,'#ff9e6b');light(0,-10,44,red,.6)
 pop()
}
// Enamel and clockwork, rendered once at double resolution. The lobes, whiskers,
// flight feathers, iris, mechanisms and passenger are animated independently.
function hull(){
 return cache('Hull',1040,500,()=>{
 push(516,250,0,2)
 const shape='M-239 2 Q-172 -10 -128 -48 Q-62 -102 68 -94 Q157 -94 204 -40 Q222 -20 227 0 L211 10 L221 18 Q203 63 150 78 Q78 105 -5 83 Q-76 65 -137 33 Q-177 15 -239 13 Z'
 path(shape,grad(0,-95,0,92,'#ff9d2e','#df2821','#ff5b20','#922136',plum),ink,6)
 push();C.clip(new Path2D(shape))
 for(let i=-9;i<=6;i++)for(let j=-4;j<=4;j++){
 let x=i*27+mod(j,2)*13,y=j*20,h=r(i+j*15+100),u=sin(.046*x+y*.023)+sin(y*.05-x*.021)+h*.8
 let co=u<-.8?['#071d36','#0f4958','#277579']:u>.97?['#c1853b','#f3ce84','#fff5cc']:['#a01921','#ed3416','#ff8526']
 if(y>40)co=['#884036','#e79948','#ffdc89']
 push(x,y);path('M16 -15 Q-20 -21 -19 0 Q-18 21 16 15Z',co[1],co[0],2)
 path('M11 -13 Q-20 -17 -15 6 Q-10 -7 11 -6Z',co[2])
 path('M-14 7 Q-6 18 11 13 L9 8 Q-8 11 -14 7Z',co[0]);if(h>.48)box(-9,-8,4,3,butter);pop()
 }
 path('M-185 2 Q-64 29 24 50 Q114 63 184 29 L251 98 L0 130Z',grad(0,23,0,95,amber,butter,'#efa753','#8a2525'))
 for(let i=-100;i<160;i+=13)stroke([i,41+11*cos(i*.02),i-10,70,i-4,96],'#a34a2a',1.45)
 path('M-240 -4 Q-51 45 36 21 Q83 8 130 10',null,ink,8);path('M-240 -4 Q-51 45 36 21 Q83 8 130 10',null,gold,5)
 for(let i=0;i<29;i++){let x=-195+i*8;dot(x,25-(x+34)**2*.00092,2.1,ink)}
 path('M106 -102 Q31 -79 64 -16 Q76 9 53 33 Q74 84 155 87 L253 38 L246 -83Z',grad(30,-52,48,86,'#ffe7a3','#ffb73b','#f44416','#a9072b'),ink,5)
 path('M123 -93 Q91 -76 86 -55 Q65 -20 116 34 Q152 68 226 40 L227 -20 Q173 -95 123 -93Z','#eb3215',plum,2)
 path('M73 12 Q98 69 224 17 Q204 82 125 82 Q80 72 73 12Z',grad(110,8,123,84,white,'#f0c690','#af3423'),ink,3)
 for(let i=0;i<5;i++)path('M'+(88+i*9)+' 39 q15 30 48 37',null,'#b35831',1.5)
 path('M96 -78 Q154 -78 180 -24 L210 -20 L221 -42 Q162 -102 96 -78Z',butter)
 path('M162 -71 Q180 -37 187 -35 L212 -30 L213 -56Z',amber)
 path('M166 10 Q185 19 224 2 L232 11 Q184 32 166 10Z',ink)
 path('M32 -81 Q-66 -80 -126 -41 Q-58 -106 61 -95Z',butter)
 for(let i=0;i<240;i++){let x=r(i)*477-240,y=r(351+i)*210-100
 box(x,y,1+r(i+31)*6,1.5,i%2?'#ffe77e77':'#37091a51')}
 pop()
 path(shape,null,ink,4.3)
 path('M-147 -35 Q-8 -130 141 -80',null,gold,2.6)
 path('M75 -75 Q42 -44 63 2 Q91 74 48 71 Q89 69 98 53 Q58 4 80 -39Z',plum,ink,3.5)
 path('M73 -64 Q52 -6 86 51',null,gold,4)
 for(let i=0;i<6;i++)dot(73-8*sin(i*.8),-50+i*17,2.9,butter,ink,1)
 dot(197,-15,4,ink,gold,2)
 pop()})
}
function eye(x,y,d,closed=0,life=0){
 push(x,y,0,d/40)
 dot(0,0,47,ink,ink,2);gear(0,0,43,28,-b*.18,amber,butter)
 dot(0,0,36,ink,gold,2);dot(0,0,30,'#10596c',ice,1.4)
 push(0,0,0,1,max(.025,1-closed))
 dot(1,0,25,'#40dcc5',glow,1.8);dot(6+2*sin(t),0,19,ink)
 dot(10,4,9,sea)
 if(life)heart(6,0,.36*life)
 dot(14,-11,7,white);dot(-8,10,3,ice);star(-17,-14,4,white)
 pop()
 if(closed>.03){push();fade(closed);dot(0,0,32,plum);path('M-32 -4 Q0 20 32 -4',null,gold,4);pop()}
 light(0,0,75,glow,.16+kick*.14)
 pop()
}
function fish(x,y,z,a=0,wings=1,rider=1,flip=1,life=0){
 if(z<.006)return
 push(x,y,a,z*flip,z)
 let f=t*4.1+z*.07, swim=sin(f),flap=sin(b*PI+.34)
 for(let s of [-1,1]){
 ribbon(-161,3,374,36,5.8,f+s*1.6,s>0?red:gold,s*55)
 ribbon(-214,8,430,32,1.65,f+s*1.7,butter,s*42)
 }
 push(-193,6,.31*swim)
 for(let s of [1,-1]){
 push(0,0,s*.12*sin(f+.8),1,s)
 path('M-1 -3 Q-84 -16 -161 -116 Q-168 -58 -157 -42 Q-148 -6 -109 2 Q-48 20 1 13Z',grad(-139,-95,-60,5,butter,gold,red,plum),ink,4)
 path('M-22 2 Q-124 -18 -158 -93 L-161 -66 Q-126 -15 -22 2Z',butter)
 for(let i=0;i<6;i++)stroke([-18,3,-97,-6-i*3,-144-i*2,-8-i*15],i%2?plum:gold,1.8)
 pop()}
 pop()
 for(let i=0;i<7;i++){
 let xx=-137+i*23, yy=-40-6*i-17*sin(i*.45)
 poly([xx,yy+14,xx-35+swim*5,yy-20-10*sin(i*.56),xx+10,yy-10,xx+34,yy+13],i%2?red:amber,ink,3)
 }
 if(wings>0)wing(16,-49,.43+flap*.42,.79*wings,.7,1)
 if(rider)rabbit(104,-85,rider,-.09,0,.33+.35*sin(t*2),t>198?1:0)
 C.drawImage(hull(),-258,-125,520,250)
 gear(-199,5,20,16,f,amber,white)
 eye(139,-24,36,1-S(.012,.115,abs(mod(t+.42,5.4)-2.7)),life)
 push(0,24,-.12+.14*sin(f))
 path('M10 -15 Q-58 -15 -132 66 Q-61 79 -20 55 L24 6Z',grad(0,0,-55,70,plum,red,gold,butter),ink,4)
 for(let i=0;i<6;i++)line(-2,2,-60-i*12,62+7*cos(i*.5),i%2?plum:gold,2);pop()
 if(wings>0)wing(-1,-7,-.62+flap*.45,.95*wings,.8+.15*sin(t),-1)
 gear(0,0,39,24,-t*1.3,amber,butter)
 dot(0,0,25,ink,gold,2);heart(0,-1,.41)
 ribbon(182,22,180,12,2.3,f,butter,34)
 ribbon(192,22,200,18,1.9,f+.6,gold,44)
 light(0,0,102,red,pulse*.42);pop()
}
function fry(x,y,z,a,idx=0,flip=1,seed=0){
 if(z<.02||x<-150*z||x>1280+150*z||y<-155*z||y>720+155*z)return
 let p=[red,glow,gold,'#ff8d94',butter,'#304874'][idx%6]
 push(x,y,a,z*flip,z)
 let tail=sin(7*t+seed)*.5
 push(-24,0,tail);poly([4,0,-29,-18,-24,1,-35,15],p,ink,2);poly([2,0,-26,-11,-24,-4],butter);pop()
 poly([-9,-5,-19,-21,6,-12,9,-6],p,ink,2)
 path('M-34 0 Q-5 -25 20 -10 L32 0 Q14 26 -34 0Z',p,ink,2.5)
 path('M-18 4 L21 4 Q8 17 -18 4Z',butter)
 dot(17,-3,5,ink,butter,1);box(17,-5,2,2,white)
 poly([4,0,-9,11,-18,12,-9,2],amber,ink,1.2)
 pop()
}
// Lens and recurring objects
function phosphor(v){
 if(v<.01)return
 let tex=cache('tube',1280,720,()=>{for(let y=0;y<720;y+=4)box(0,y,1280,2,'#01051858')
 for(let x=0;x<=1280;x+=60)box(x+40,0,1,720,'#30edb621')
 for(let y=0;y<720;y+=60)box(0,y,1280,1,'#30edb621')})
 push();fade(v);C.drawImage(tex,0,0)
 for(let i=0;i<2;i++){let y=mod(142*t+i*385,764)-36;box(0,y-35,1280,36,grad(0,y-35,0,y,'#93fff300','#93fff31b'))}pop()
}
function optical(v){
 let mask=cache('vignette',1280,720,()=>{
 let g=C.createRadialGradient(640,324,130,640,334,741);g.addColorStop(0,'#08031700');g.addColorStop(.65,'#06061d15');g.addColorStop(1,'#06051aff');box(0,0,1280,720,g)
 })
 push();fade(.75);C.drawImage(mask,0,0);pop()
 let noise=cache('dust',720,418,()=>{
 let data=C.createImageData(720,418)
 for(let i=0;i<data.data.length;i+=4){let col=rand()>.5?255:5
 data.data[i]=data.data[i+1]=data.data[i+2]=col;data.data[i+3]=floor(rand()*16)}
 C.putImageData(data,0,0)
 })
 C.drawImage(noise,-floor(64*r(floor(t*16))),-floor(47*r(floor(t*16)+14)),1360,790)
 phosphor(v)
}
function flare(x,y,amount,col=gold){
 light(x,y,510,col,.68*amount,8);light(x,y,160,col,.91*amount);light(x,y,620,col,amount*.5)
}
function flash(a,col=butter,d=.44,v=.58){
 if(t<a||t>a+d)return
 push();fade((1-(t-a)/d)**3*v);box(-20,-20,1320,760,col);pop()
}
function type(str,x,y,sz,spacing,col,styl='700',rot=0){
 push(x,y,rot)
 C.font=styl+' '+sz+'px "'+font+'"';C.textAlign='center';C.textBaseline='alphabetic'
 let j=0;for(let ch of str){
 C.fillStyle=col;C.fillText(ch,(j++-(str.length-1)/2)*spacing,0)
 }
 pop()
}
function title(){
 let s=S(14.8,15.56),out=S(22.33,24.16)
 if(!s||out>=1)return
 push(640,260-45*out,-.046,1+.04*S(15,23))
 fade(s*(1-out));light(0,-56,590,red,.18,240)
 for(let i=-1;i<=1;i++){
 let drop=S(14.87+i*.17,15.5+i*.17)
 let u=(169+16*S(15,23))*i
 push(u,-160*(1-drop)+12*sin(i*2)-i*10,-.085+.07*sin(i),1,drop+.001)
 for(let [dx,dy,co] of [[-7,8,ink],[5,4,red],[0,0,butter]])type('飛行艇'[i+1],dx,dy,156,0,co)
 pop()
 }
 let q=S(15.36,16.26)
 push(0,56);fade(q)
 for(let i of [-1,1]){line(180*i,0,i*(180+117*q),0,gold,2);star(i*303,0,9,gold)}
 type('KING GNU',0,10,26,35,white)
 pop();pop()
}
function caption(){
 let i=lines.findLastIndex(([a])=>a<=t+.035)
 if(i<0||!lines[i][1])return
 let [start,str]=lines[i],end=lines[i+1][0]
 let v=S(start-.04,start+.14)*S(end,end-.13)
 let captionArt=cache('sub'+str,840,90,()=>{
 C.shadowColor='#000313';C.shadowBlur=6;C.shadowOffsetY=2
 for(let n=0;n<2;n++)type(str,420,53,24,27,white)
 })
 push();fade(v);box(0,572,1280,148,grad(0,572,0,720,'#05081800','#03051892'))
 C.drawImage(captionArt,220,621+5*(1-v));pop()
}
function speedLines(power=1,angle=0,col=white,count=54){
 if(power<=.01)return
 push(640,360,angle);fade(.6*power)
 for(let i=0;i<count;i++){let y=r(i+670)*1460-730,w=23+320*r(i+209),x=mod(r(i+234)*2110-t*(1200+1600*r(i)),2110)-1060
 poly([x,y,x+w,y-1-2*r(i),x+w*.7,y+1],col)}pop()
}
function rush(x,y,s,amount,col=glow){
 push(x,y);fade(amount)
 for(let i=0;i<130;i++){
 let q=frac(r(i+54)+s*(.6+r(i+59))),d=30+q*q*890,a=t*.062+i*2.399
 let l=(20+180*r(i))*q*q
 line(cos(a)*d,sin(a)*d,cos(a)*(d+l),sin(a)*(d+l),i%4?col:white,(.25+2*r(i+507))*q)
 }
 pop()
}
function rain(amount,wind=1,density=300){
 if(amount<.002)return
 push();fade(.73*amount)
 for(let i=0;i<density;i++){
 let v=r(i*3),z=.35+v*v*1.42, x=mod(r(i+917)*1380-251*t*wind*z,1380)-50,y=mod(r(i)*923+t*z*954,923)-100
 line(x,y,x+10*z*wind,y-38*z,i%2?ice:'#6bd2ff',z*1.28)
 }
 pop()
}
function bolt(x,y,idx,m=1){
 let p=[],epoch=floor(t*16)
 for(let i=0;i<19;i++){
 let a=i/18, u=x-165+a*165+(r(i+epoch+idx)-.5)*158*(1-a),v=y*a
 p.push(u,v)
 if(i%4===0)stroke([u,v,u+45,v+12,u+20,v+41,u+93,v+65],ice,1.5)
 }
 push();fade(m);add()
 for(let [co,w] of [['#41dbff23',26],['#45d5ff77',10],[white,3]])stroke(p,co,w)
 pop()
}
function rail(y,d,s=1){
 push(0,y,0,s)
 let w=1280/s
 box(-20,0,w+40,260,ink);box(-10,0,w+20,6,gold);box(-10,7,w+20,4,'#a15528')
 for(let k=-1;k<w/90+2;k++){
 let u=k*90-mod(d,90)
 box(u,0,3,6,ink);box(u,19,79,6,'#4e3e42')
 stroke([u,31,u+45,82,u+90,31],deep,11)
 dot(u,21,3,butter);box(u,94,84,3,amber)
 }
 pop()
}
function commuter(x,y,z,n=0,rebel=0){
 if(x<-120*z||x>1280+120*z)return
 push(x,y-4*z*abs(sin(b*PI)),.07*cos(b*PI+n*.09),z)
 let step=cos(b*PI+n*.11)
 for(let i of [-1,1]){let fx=step*i*29
 stroke([i*7,-55,i*10+fx*.66,-29,fx,-6,fx+9,-5],ink,10)}
 path('M-31 -40 L-23 -96 L-12 -119 L13 -119 L25 -90 L36 -40Z',ink,'#2c4850',2)
 poly([-12,-111,11,-111,0,-86],ice)
 poly([-3,-103,3,-103,6,-75,0,-70,-4,-76],rebel?red:'#385b67')
 push(-4,-103,step*.45)
 line(0,0,0,54,deep,9);box(-20,51,39,28,ink);box(-19,56,37,2,'#af7a44');pop()
 clockDial(0,-138,31,turn()+rebel*n*t*.18,0,true)
 box(-43,-168,86,7,ink);box(-26,-195,53,30,ink);box(-26,-174,53,5,rebel?red:sea)
 if(rebel){ribbon(0,-108,86,11,5,t*7+n,red,-12);heart(0,-86,.28)}
 pop()
}
function post(distance,front=0){
 let x=mod(-distance,1570)-123
 push(x,0,0,1+front*.5)
 box(0,-30,34,810,ink);box(0,-30,5,800,'#3a3750')
 for(let i=0;i<3;i++){line(10,10+i*39,-180,240+i*39,ink,16);box(-10,i*184+76,56,24,ink)}
 line(0,177,145,177,ink,13);line(0,240,120,177,ink,8)
 box(122,184,37,65,ink);box(128,191,25,46,gold);light(139,209,110,amber,.85)
 pop()
}
// 00.00  The clock that keeps everybody in step.
function prologue(){
 let open=S(.05,2.91),wake=S(3.51,4.24),zoom=key(0,1,3.6,1,4.7,1.36,7.32,.88,9.68,1.2,13,.78,15,.49)
 sky(0,.87-.19*wake,-20*t)
 let cx=640+123*sin(t*.9)*wake*S(14,10),cy=360-120*S(10,15)
 push(cx,cy,.22*sin(t*1.4)*wake,zoom)
 for(let j=0;j<6;j++){
 let a=j*tau/6+t*.08
 push(cos(a)*553,sin(a)*553)
 fade(.66*wake);gear(0,0,221,40,-t*.43,deep,sea);gear(0,0,169,28,t*.39,sea,glow);pop()
 }
 if(wake>0){
 push();fade(wake)
 gear(0,0,329,64,t*.2,plum,gold)
 gear(0,0,297,44,-t*.32,amber,butter)
 clockDial(0,0,267,turn()*.9,0,true)
 pop()
 }
 push();fade(open)
 scope(0,0,(18+119*open+9*bass)*(1+.32*wake),glow,3,t*.12)
 for(let j=0;j<5;j++){
 let a=t*(.3+.22*j)+j,d=79*open+j*(14+40*open)
 arc(0,0,d,a,a+PI*(.23+open),j%2?sea:glow,j===2?3:1)
 }
 pop()
 signal(0,0,1440*(1-wake)+492,28+130*open+190*voice)
 heart(0,0,(.07+open*.52+.75*wake)*S(14.9,12.7))
 pop()
 sparks(25,104,glow)
 if(t>3.5)rings(cx,cy,mod(t-3.66,1.5),785,gold,1.47)
 if(t>9.55){
 let f=S(9.55,14.94)
 push();fade(f);sky(0,.26,70-19*t);moon(948,225,111)
 skyline(20*t,747,.9);district(t*40,812,.99,.76)
 let z=key(9.55,5.8,12.4,1.85,14.92,.81)
 town(0,640+16*z,cy+246*z,z)
 push();fade(1-S(13.2,14.7));clockDial(640,cy,63*z,turn(),0,true);pop()
 sparks(90);pop()
 }
 flash(3.66,glow,.54,.25)
}
function street(){
 let s=t-14.91,cl=S(22,28),inClock=S(31.25,35.9),jump=S(32.81,35.22)
 let x=key(14.92,-149,18.7,358,23.4,587,27.78,754,31.28,463,34.6,579,37.62,576,38.91,692)
 let y=key(14.92,624,24,567,31,571,32.8,554,33.9,287,35.12,465,37.7,457,38.91,365)
 let z=key(14.91,.92,21,1.43,26,2.24,30.6,3.34,34.7,2,36,1.45,38.91,1.69)
 sky(0,.29,200-23*s)
 moon(953-s*24,204+53*sin(s*.3),111+65*cl)
 skyline(s*67,745,1.26,'#0a2442')
 push();fade(1-.55*inClock);district(s*146-640,660-inClock*220,.76+cl*.24,.89);pop()
 box(-20,0,1320,640,grad(0,0,0,640,'#07163030','#09204044','#16658c66'))
 let tick=S(35.05,38.83),angle=turn()*.2+tick*4.25
 let targetX=640+(1-inClock)*1480,rad=260+135*inClock-96*tick
 if(inClock>0){
 gear(targetX,369,rad*1.16,48,-angle*.85,plum,gold)
 clockDial(targetX,369,rad,angle)
 light(targetX,369,550,gold,tick*.33)
 }
 let dist=s*430
 push();fade(1-inClock)
 for(let i=-1;i<9;i++)commuter(i*194-mod(dist*.46,194),558,1.11+cl*.45,i+floor(dist*.46/194))
 pop()
 if(jump<1){
 rail(624-58*S(14.91,23)+jump*289,dist,1.39)
 for(let i=-1;i<11;i++){
 let tx=i*154-mod(dist,154)
 box(tx,559+jump*300,143,5,i===floor(x/154)+1?red:butter)
 }
 }
 if(jump>0){
 push(640,470,.035*sin(t*5)*tick)
 let wid=609*jump*(1-.64*tick)
 poly([-wid,0,wid*.86,-6,wid,3,wid*.86,23,-wid,13],ink,gold,3)
 for(let i=-6;i<=6;i++)star(wid*.13*i,7,3,ice)
 pop()
 }
 if(t>35.08){
 rings(594,465,t-35.08,1010,red,2.5);burst(580,457,t-35.08,2,570,160)
 for(let j=0;j<3;j++){let a=t*3+j*tau/3,rr=57+tick*250
 fry(640+rr*cos(a),369+rr*sin(a),tick*.91,a+PI*.5,j)}
 }
 let hop=(1-jump)*7*abs(cos(b*tau))
 rabbit(x,y-hop,z,-.09*jump+tick*.12,(1-S(32.85,34.5)),S(34.6,36.6))
 sparks(112+tick*430,105,butter,-30,1+tick*7)
 if(t<31.4)post(s*859+200)
 title()
 if(t>36.6){scope(640,369,5+525*S(36.7,39),glow,2);flare(640,370,S(38,39))}
 flash(14.91,gold,.5,.53)
}
function keys(){
 let f=t-38.91,turn=S(39,43),jump=S(48.52,50.8)
 sky(0,.36,220-f*35)
 moon(626+150*sin(f*.3),310,222,.18+.13*sin(f*.35))
 push();fade(.54);district(f*178,703,.88);pop()
 for(let j=0;j<3;j++){let q=frac(.25*j+f*.12)
 push(640,338,-t*.27+j,.5+q*1.9);fade(.66*(1-q));gear(0,0,501,48,.52*t,deep,gold);pop()}
 sparks(206,118,gold)
 let fx=key(38.91,711,40.9,885,43.5,602,45.7,891,48.1,885,50.91,585)
 let fy=key(38.91,347,40.9,214,43.7,249,45.8,281,48.26,214,49.18,482,50.91,404)+sin(f*4)*19
 let size=key(38.91,.058,41.9,.55,44.69,.78,47.72,.39,49.7,.78,50.91,1.52)
 let a=.19*sin(f*2.11)-jump*.21
 let px=key(38.91,635,40.33,303,44,412,47.74,575,48.52,642,50.91,fx+81*size)
 let py=key(38.91,376,40,522,48.52,532,49.6,182,50.91,fy-103*size)
 let play=S(43.1,44.7),dis=t*366
 for(let i=-2;i<14;i++){
 let u=(i*118-mod(dis,118)),y=558+13*sin(u*.009+f*2)+jump*(333+90*cos(i))
 let hit=play*max(0,1-abs(u+57-px)/90)*pulse
 y+=28*hit
 push(u,y,.08*sin(i*.8+f*2)*play)
 poly([0,0,86,-27,194,-27,111,0],hit>.23?red:butter,ink,3)
 box(0,0,111,49,hit>.23?gold:'#c06d32');box(0,37,113,16,ink)
 if(mod(i+floor(dis/118),4))poly([116,-9,176,-38,201,-38,145,-6],ink)
 pop()
 if(hit>.25)light(u+62,y,140,red,hit)
 }
 if(t<49)rabbit(px,py-abs(sin(b*PI*2))*play*40,1.92-.64*turn,-.06,turn,.54)
 fish(fx,fy,size,a,turn*.45,0)
 if(t>=49)rabbit(px,py,1.26+.2*jump,a,0,.7,1)
 for(let j=0;j<5;j++){let age=t-44.91-j*.75;burst(420+j*52,517,age,.74,157,29)}
 if(f<2)rings(662,346,f,1157,gold,2)
 flash(38.91,butter,.64,.82)
}
// The slipstream has depth. Each ribbon is sampled in the moving camera's frame.
function slip(x,y,s,col=gold,n=4,dy=0){
 push();add()
 for(let j=0;j<n;j++){
 let p=[]
 for(let i=0;i<=66;i++){
 let u=i/66,x0=x-u*(x+560),y0=y+u*dy+u*(65+29*j)*sin(5.5*u+2.2*t+.34*j)+s*11*(j-n/2)
 p.push(x0,y0)}
 push();fade(.085);stroke(p,col,16*s);pop()
 stroke(p,j%2?col:butter,(.85+j*.36)*s)
 }
 pop()
}
function hoops(x,y,phase,co,amount=1){
 push(x,y);fade(amount)
 for(let j=0;j<7;j++){
 let u=frac(phase*.43+j/7),z=1/(1.16-u)
 push(-182*z+170,-20*z,-.4+.6*u,.75,1);fade(.89*sin(u*PI))
 dot(0,0,z*220,null,co,1.6*z)
 for(let i=0;i<6;i++){let a=t*1.71+i*tau/6+5*u
 arc(0,0,z*215,a,a+.12,co,z*6);star(220*z*cos(a),220*z*sin(a),8*z,co)}pop()
 }
 pop()
}
function windRings(x,y,rad,p,clr=glow,spin=1){
 push(x,y,t*.25*spin);add()
 for(let i=0;i<36;i++){
 let q=frac(p*.34+r(i)),d=rad*(.17+q*q*2.2),a=t*(.72+r(i+28))*spin+3*i
 push(0,0,r(i+158)*.48,1,.72+.28*r(i+61));fade((1-q)*.8)
 arc(0,0,d,a,a+.48+1.34*r(i+13),i%4?clr:butter,.6+5*q*r(i+291));pop()
 }
 pop()
}
function spiral(x,y,power,clocked=0,col=glow,phase=t){
 push(x,y,phase*.6)
 for(let i=0;i<14;i++){
 let pts=[],v=[]
 for(let j=0;j<=86;j++){
 let u=j/86,d=(90+u**2*938)*power,a=i*tau/14+2.7*u+.062*sin(9*u+phase*3),th=.02+.16*sin(u*PI)**2
 pts.push(cos(a)*d,sin(a)*d);v.unshift(cos(a+th)*d,sin(a+th)*d)
 }
 poly(pts.concat(v),i%2?'#032739ab':'#15364da1')
 stroke(pts,i%3?col:butter,i%3?1.4:3)
 }
 pop()
 if(clocked)gear(x,y,121*power,44,-phase,sea,ice)
 dot(x,y,98*power,ink,col,4);scope(x,y,90*power,col,3,t)
}
function cycleImpact(tm,cx,cy,clr=gold){
 for(let q of [tm,tm+1.5]){
 let age=t-q
 rings(cx,cy,age,860,clr,1.35);burst(cx,cy,age,1.36,560,118)
 if(age>=0&&age<.26)flare(cx,cy,.7*(1-age/.26),clr)
 }
}
function launch(){
 let u=t-50.91,f=S(50.91,56.1),g=S(56.24,61.75),dive=S(62.91,66.5)
 let x=key(50.91,585,52.7,770,54.8,558,57.8,544,59.9,700,61.7,752,63.5,491,66.5,379)
 let y=key(50.91,404,52.6,299,54.4,495,56.91,262,59.8,365,61.4,361,63.3,433,66.5,296)+19*sin(u*3)
 let z=key(50.91,1.52,52.7,1.04,54.71,1.27,57.55,.54,59.89,1.42,61.65,1.72,63.6,.86,66.5,.76)
 let a=key(50.91,-.21,52.6,.22,53.7,.27,55.78,-.62,57.53,-.24,58.9,.18,60,-.06,61.85,-.22,62.98,.32,64.67,-.28,66.5,-1.22)+.06*sin(t*3)
 sky(0,.16,390-u*41)
 sky(1,.16+g*.06,392-u*42,0,1.05,S(52.8,56.4)*(1-dive))
 if(t<64)moon(971-u*33,295+f*136,156+60*g)
 if(t<60){
 skyline(295*u,746+480*f,1.31)
 district(u*415,553+777*f,1,.94)
 }
 hoops(1024,245,u,butter,S(51,52.9)*S(62,59))
 if(dive){push();fade(dive);spiral(910,260,1.55-dive*.76,1);pop()}
 speedLines(.32+.28*g+.17*pulse,-.22+u*.017)
 slip(x-112*z,y-120*z*a,z,gold,5,190*cos(t*1.6))
 fish(x,y,z,a,.42+.61*S(52.4,55.8),.97)
 sparks(540+150*f,179,butter,194,3.2)
 if(u<5)district(u*875+176,1034+u*154,1.88,.98)
 cycleImpact(59.915,699,350)
 if(t<53)rings(692,350,u,874,ice,2)
 flash(50.91,butter,.47,.46)
}
function cyclone(){
 let f=t-66.5,u=S(66.5,71.8),v=S(71.7,74.89)
 let x=910-285*u+28*sin(f),y=260+98*u,rad=1-.32*u+v*1.9
 sky(0,.4,-210+210*sin(f*.44))
 spiral(x,y,rad,1)
 windRings(x,y,592,f,glow,1)
 if(f>1)eye(x,y,74*rad,0,.8)
 let theta=PI-.04+f*.99-.014*f*f, rx=(536-162*u)*(1-v*.91),ry=214*(1-v)
 for(let i=0;i<17;i++){
 let a=theta-i*.21-.65,d=rx*(.7+r(i)*.62)
 fry(x+d*cos(a),y+ry*sin(a)*1.1,(.46+.51*r(i))*(1-v),a+PI*.5,i,1,i)
 }
 let sx=x+cos(theta)*rx,sy=y+sin(theta)*ry
 let z=(.69+.28*sin(theta)+.33*u)*(1-v*.91)
 fish(sx,sy,z,atan2(ry*cos(theta),-rx*sin(theta)),.88,.97)
 rain(.58*S(66.5,68)*S(73.3,72.4),.88,290)
 if(t>71.82)cycleImpact(71.92,x,y,glow)
 rush(x,y,f*1.2,v,glow)
 flash(66.5,ice,.3,.27)
}
function oscFish(x,y,z,a){
 push(x,y,a,z)
 add()
 for(let j=4;j>=0;j--){
 push(-j*17,j*3,-j*.026,1,1+.03*j);fade(j?.072*(5-j):1)
 let cs=j%2?gold:glow
 for(let k=0;k<7;k++){
 let pts=[]
 for(let i=0;i<=130;i++){
 let u=i/130,p=318-u*542
 let depth=(96*sin(PI*u)**.62+37*sin(tau*u)*.72)*cos(k*PI/6+t*1.27)
 let w=sin(11*u-t*5+j*.21)*u*u*37
 pts.push(p,depth+w)}
 stroke(pts,cs,k%3?1.25:2.2)}
 for(let i=0;i<24;i++){
 let u=i/24,v=318-542*u,dy=sin(11*u-t*5+j*.21)*u*u*37
 let rr=(96*sin(PI*u)**.62+37*sin(tau*u)*.72)
 dot(v,dy,rr*.24,null,cs,1,rr)
 }
 let tail=sin(11-t*5+j*.21)*37
 for(let i=-8;i<=8;i++){
 let pts=[]
 for(let k=0;k<=21;k++){let u=k/21;pts.push(-223-u*(98+abs(i)*9),tail+12*i*u+32*sin(t*4+u*3)*u)}
 stroke(pts,cs,1.4)}
 for(let s of [-1,1]){
 for(let i=0;i<13;i++){
 let h=-10+i*10,ang=i*.074+.29+.42*sin(t*4),w=202+(i-6)*6
 stroke([0,0,-49,-64*s,-w*sin(ang)-h,-s*w*cos(ang)],cs,1.35)}
 }
 dot(214,-14,34,null,cs,2);dot(215,-14,13,cs)
 pop()
 }
 pop()
}
function wireSea(f,amt){
 push(640,438,.16*sin(t*.86));fade(amt)
 for(let i=0;i<25;i++){
 let d=frac(f*.54+i/25),y=17/(1.035-d)
 let p=[]
 for(let j=-30;j<=30;j++){
 let x=j*30
 p.push(x,y+30*sin(f*2+x*.009+d*4)*d+75*d*d*cos(j*.12-f))}
 stroke(p,i%5?sea:glow,i%5?1.1:2.3)}
 for(let j=-25;j<=25;j++){
 let p=[]
 for(let i=0;i<=28;i++){
 let d=i/28,u=16/(1.03-d),x=j*u*.19
 p.push(x,u+30*sin(f*2+x*.009+d*4)*d+75*d*d*cos(x*.004-f))}
 stroke(p,sea,1.1)}
 pop()
}
function sonar(){
 let f=t-74.92,down=S(83.45,87.2)
 sky(0,.86,260*cos(t*.37))
 if(down)sky(2,.31,0,0,1,down)
 let sx=key(74.92,625,77,720,80,493,82.66,814,84.5,645,87.2,676),sy=329+65*sin(f*1.94)+87*down
 let z=key(74.92,.062,77,1.18,78.6,.62,81,1.54,82.9,.92,85.3,1.44,87.2,1.03)
 push();fade(1-down)
 wireSea(f,1);signal(640,350,1344,250)
 for(let j=0;j<5;j++){
 let q=frac(f*.333+j/5),d=50+q*q*854
 push(620,331);fade((1-q)**.65);scope(0,0,d,j%2?glow:sea,1,t*.27);pop()
 }
 rush(615,332,f,.83)
 pop()
 let a=.18*cos(f*1.94)+down*.32
 push();fade(1-down);oscFish(sx,sy,z,a);pop()
 if(down){push();fade(down);fish(sx,sy,z*1.12,a,.72,.91);pop()}
 for(let j=0;j<4;j++)rings(sx,sy,f-j*3,960,glow)
 flash(74.92,ice,.26,.64)
}
function bubbles(n,sz=1,speed=1){
 for(let j=0;j<n;j++){
 let u=r(j+548),z=(1.5+u**4*23)*sz
 let xx=mod(r(j+112)*1430-t*85*speed+22*sin(j+t*2),1420)-68,yy=mod(r(j*2)*848-t*(44+120*u)*speed,844)-64
 dot(xx,yy,z,'#65fab819','#94fff0a8',.85)
 if(z>5){arc(xx,yy,z*.77,3.56,4.61,white,1.75);dot(xx+z*.32,yy+z*.52,z*.13,glow)}
 }
}
function jelly(x,y,z,k,free=0){
 if(x<-200*z||x>1280+200*z)return
 push(x,y,.14*sin(k+t*2),z)
 for(let i=-4;i<5;i++){
 let p=[]
 for(let j=0;j<34;j++){let u=j/33
 p.push(i*15+sin(u*8-t*3+k+i*.51)*u*45-63*u,27+u*(134+92*r(i+8)))}
 stroke(p,i%2?'#ffb3668c':'#91ffebd0',i%2?3.3:1.3)
 }
 push(0,0,0,1+.09*cos(t*3+k),1-.05*cos(t*3+k))
 path('M-83 24 Q-79 -90 0 -88 Q79 -85 83 24 Q0 43 -83 24Z',grad(0,-87,0,33,'#fff5d4cb','#ff7b51a6','#d1215a5a'),butter,2.5)
 for(let j=-2;j<=2;j++){let s=j*31;path('M0 -85 Q'+s+' -65 '+s+' 26',null,'#ffeaba96',2)}
 if(free<.3)clockDial(0,-21,43,turn()+k,.3,true)
 for(let i=-4;i<5;i++)dot(i*18,21+5*cos(i),9,'#fe6444',butter,1.6)
 light(0,-16,141,'#ff6531',.35+.23*pulse)
 pop();pop()
}
function seaBase(f,dark=.17){
 sky(2,dark,316*cos(f*.2),-16*sin(t*.6),1.09+sin(t*.46)*.032)
 push();add()
 for(let j=0;j<15;j++){
 let x=142+j*81+72*sin(f*.53+j*1.5),d=221+61*sin(f*.4)
 poly([x,-4,x+7+18*r(j),-4,x-d+98,739,x-d,739],grad(x,0,x,628,'#76ffcb22','#4ee2da00'))}
 pop()
}
function school(f,total,top=380,colors=5,speed=225,sz=1){
 for(let i=0;i<total;i++){
 let u=frac((f*speed*(.65+r(i)))/1712+r(i+615)),x=u*1712-209
 let a=u*7+t*.91+r(i)*1.3
 let y=top+118*sin(a)+(r(600+i)-.5)*316
 fry(x,y,sz*(.47+r(i+72)*.83),.36*cos(a),i%colors,1,i)
 }
}
function dive(){
 let f=t-87.2,p=S(91,98.87),dis=f*129
 seaBase(f)
 push();fade(.51)
 district(dis,722,.69,.69);pop()
 bubbles(105,.7)
 for(let j=0;j<7;j++){
 let x=mod(j*303-dis,2050)-232
 jelly(x,164+179*r(j+27)+39*sin(t*1.53+j),.43+r(j)*.38,j)
 }
 school(f,22,391,4,186,.61)
 let x=key(87.2,676,89.7,912,92.24,501,95.6,675,98.91,422),y=key(87.2,416,89.5,532,92.56,259,95,402,98.91,418)+37*sin(f*2)
 let z=key(87.2,1.15,89.6,.56,92.3,.76,94.48,1.25,96.68,1.85,98.91,.87)
 fish(x,y,z,.24*cos(f*1.58)-.16,.63,.97)
 for(let j=0;j<3;j++){let u=mod(754+j*835-f*336,2540)-380
 jelly(u,167+71*sin(j+t),1.56+j*.11,j)}
 bubbles(30,1.76,1.84)
 sparks(64,104,ice,-56)
}
function bubblePrison(x,y,z,release){
 push(x,y,0,z)
 let p=S(104.77,109.53)
 if(release<1){
 push();fade(1-release)
 dot(0,0,155,'#0f435560',glow,2.7);arc(0,0,142,3.65,4.52,white,6)
 arc(0,0,150,.48,1.6,glow,3.1);arc(0,0,136,.46,.88,gold,2)
 light(-94,-110,112,glow,.45);star(-95,-114,12,ice)
 push();fade(1-p);commuter(0,97,1.1,0);pop()
 for(let j=-2;j<=2;j++){
 let x=j*48,y=sqrt(151**2-x*x);line(x,-y,x,y,'#fcd871aa',3)}
 pop()
 }
 push();fade(p)
 for(let i=0;i<5;i++){
 let a=t*1.16+i*tau/5,dx=(63+release*619)*cos(a),dy=(67+release*376)*sin(a)
 fry(dx,dy,.88+release*.5,a+PI*.5,i,1,i)
 }
 pop();pop()
}
function rescue(){
 let f=t-98.91,u=S(107.52,110.42),w=S(110.1,114.7),g=S(116.9,122.91)
 seaBase(f+11.71)
 let dis=f*88
 push();fade(.45);district(dis,711,.76,.92);pop()
 push();fade(.49);for(let j=0;j<6;j++)jelly(mod(j*335-dis,2010)-260,145+119*r(j)+50*sin(j+t),.48,j);pop()
 bubbles(62)
 let dx=key(98.91,422,100.8,522,103.67,348,105.91,361,108.1,334,110.9,626,113.68,489,116.71,732,119.8,344,122.91,471)
 let dy=key(98.91,418,100.75,512,104.97,447,107.4,447,109.68,462,112.6,285,115.7,407,118.64,335,122.91,416)+15*sin(f*2.6)
 let z=key(98.91,.87,101.66,1.41,104.9,1.82,107.7,2.01,110.83,1.24,114,.62,116.8,1.09,120,.77,122.91,.91)
 let a=.06*sin(f*2.3)-.051
 let tx=key(98.91,1480,101.5,903,104.7,932,107.7,915,110,817),ty=310+26*sin(f*1.4)
 let size=key(98.91,.44,102,.89,107.6,1.22)
 if(t<111.6)bubblePrison(tx,ty,size,u)
 if(w>0)school(f,48,321,5,261,w*.96)
 if(t<111){
 push();fade(S(110.91,110.23)*S(104,106))
 let r0=dx+z*139, y0=dy-z*30
 signal((tx+r0)*.5,(ty+y0)*.5,tx-r0+120,133,gold)
 pop()
 rings(tx,ty,t-107.9,973,glow,2);burst(tx,ty,t-107.9,2.1,417,144,[butter,glow,red],36)
 }
 if(w>0){
 for(let i=0;i<5;i++){
 let age=t-110.94-i*1.43,xx=1136-99*age,yy=308+175*sin(i*41+age*.47)
 if(age<0||age>5)continue
 let q=S(0,1,age)*S(4.7,3.3,age)
 push();fade(q);clockDial(xx,yy,42,turn()+i);pop()
 if(age>1.46){burst(xx,yy,age-1.46,1.2,157,31);rings(xx,yy,age-1.46,300)}
 }
 }
 if(g>0){
 for(let side of [-1,1]){
 push(1424-g*255,355+side*211,-.28*side,-1,side)
 path('M-224 -34 L-36 -34 Q38 -34 140 -122 L140 122 Q30 32 -36 32 L-224 32Z',grad(0,-85,0,83,plum,gold,amber,plum),ink,6)
 dot(139,0,32,ink,gold,7,125)
 for(let j=0;j<3;j++)arc(105,0,76+frac(t*1.6+j/3)*200,-.64,.64,glow,2)
 pop()}
 for(let j=0;j<54;j++){
 let q=frac(t*1.17+r(j)),mx=dx+220*z,my=dy+4,V=1-q
 let x=mix(mx,1026,V),y=mix(my,355+(j%2?-171:171),V)+92*sin(q*PI)*sin(q*5+j)
 push(x,y,j+7*t);fade(g)
 if(j%2)star(0,0,5+15*r(j+323),gold);else poly([-12,-12,14,0,-10,10],ink,red,2);pop()
 }
 }
 fish(dx,dy,z,a,.56,.95)
 sparks(81+172*w,85,ice,-45,1+w*3)
 bubbles(17,1.4)
}
// The stakes. The unanswered signal falls out of the engine.
function spike(x,y,top,sz,id){
 push(x,y,0,sz,top?sz:-sz)
 poly([-47,-927,47,-927,47,-122,0,0,-47,-122],grad(-47,0,47,0,ink,'#065267',deep,ink),ink,5)
 poly([-43,-116,-4,-6,-20,-135,-20,-901,-43,-901],gold)
 poly([-41,-119,-13,-36,-29,-131,-29,-874,-40,-874],plum)
 for(let j=0;j<6;j++){
 box(-52,-148-j*118,104,14,ink);box(-51,-148-j*118,102,3,gold)
 box(-17,-179-j*118,9,17,red)
 }
 gear(0,-189,61,24,t*(top?1:-1),plum,gold)
 dot(0,-189,22,red,gold,3);star(0,-189,14,white)
 if(id%2)light(0,-189,111,red,pulse*.77)
 pop()
}
function stakes(){
 let f=t-122.91,g=S(123.6,127.32),a=S(131.9,135.78),u=f*365
 sky(1,.32,-200+31*f)
 if(g<1)sky(2,.26,-137+f*12,0,1,1-g)
 moon(804-16*f,326,228,.82)
 if(t>132)sky(0,.24,-377+6*f,0,1,a)
 push();fade(.3);district(u*.52,677,.85);pop()
 for(let i=-1;i<7;i++){
 let x=274*i-mod(f*149,274),rr=166+120*sin(f*2.09+i+floor(f*149/274))
 push();fade(.5*g)
 spike(x,rr,1,.56,i);spike(x+139,rr+381,0,.56,i);pop()
 }
 speedLines(g*.76,-.01,butter,47)
 for(let i=-1;i<5;i++){
 let x=492*i-mod(u,492),j=i+floor(u/492),h=191+125*cos(j*2.5),dy=62*cos(f*4.189+.8*j)
 if(t<132){
 push();fade(g)
 spike(x,h+dy,true,1,j);spike(x+46,h+347+dy,false,.89,j);pop()
 }}
 let x=key(122.91,471,124.55,680,126,510,129.18,643,130.61,431,132.1,732,134.91,653)
 let y=key(122.91,416,124.44,237,126,474,127.51,258,129.1,479,130.6,251,132,449,134,297,135,373)
 let z=key(122.91,.91,125.81,.47,129.1,.76,130.73,.55,132,1.21,133.73,1.33,135,.87)
 let ang=key(122.91,.01,123.65,-.49,125.46,.48,126.78,-.43,128.26,.41,129.88,-.5,131.63,.43,132.57,-.36,134.82,.21)
 slip(x,y,z,ice,3,97*sin(t*3.3))
 fish(x,y,z,ang,.9,.91)
 if(t>130.1){
 for(let i of [-1,1]){
 let q=S(131.93,132.75),d=mod((t-130.1)*304,2200)
 push(1371-d,358,i*q*.77,1.36)
 spike(0,i*(29+361*q),i<0,1,3);pop()
 }}
 for(let j=0;j<3;j++){let dt=t-125.91-3*j;burst(676-j*15,j===1?430:303,dt,1.1,425,105)}
 sparks(561,183,gold,29,7)
 cycleImpact(131.92,703,389,ice)
 
 flash(122.91,ice,.38,.6)
}
function fall(){
 let f=t-135,storm=S(136.8,141.6),crack=S(143.85,145),sink=S(145.12,147.66)
 sky(0,.29+.36*sink,-94-t%20*8)
 windRings(644,328,460,f,storm>.5?'#ff8a64':glow,-1)
 for(let side of [-1,1]){
 let co=side===1?red:glow
 for(let j=0;j<18;j++){
 let q=frac(f*.4+r(j)),angle=side*1.6+4*q
 let x=1647-1741*q,y=359+side*(1-q)*(260+cos(j)*222)+94*sin(t*3+q*6)*q
 dot(x,y,4+23*r(j+3),j%2?ink:co,co,1.85)
 if(j%4===0)light(x,y,68,co,.38)}
 }
 let x=key(135,653,137,832,139.6,470,141.65,696,144,641,145,713,147.65,492)
 let y=key(135,372,137.69,244,139.11,503,141.84,348,143.8,381,144.51,316,145.42,368,147.64,813)+22*sin(f*3)
 let z=key(135,.87,137.83,1.12,139.68,.61,142.12,1.45,144.56,1.72,147.66,.52)
 let a=.29*cos(f*2.09)+sink*1.32
 if(t<145.5){signal(655,324,1290,143+130*storm,glow);signal(656,413,1282,154,red,t-.24)}
 for(let i=0;i<4;i++){
 let age=t-[137.91,140.91,143.91,145.44][i]
 if(age>=0&&age<.44){bolt(x,y+32,i,1-age/.44);flash(t-age,ice,.28,.42)}}
 if(crack){push();fade(crack)
 for(let i=0;i<17;i++){
 let age=max(0,f-8.84),ang=r(i+1)*tau,d=(145+290*r(i+8))*age
 gear(x+cos(ang)*d,y+sin(ang)*d,7+26*r(i),16,i+t*i*.422,i%2?amber:sea,butter)}
 pop()}
 push();fade(1-sink);fish(x,y,z,a,(1-crack*.95),t>145.15?0:.95,1,crack);pop()
 cycleImpact(143.91,665,366,red)
 if(crack){
 let xx=mix(x,636,crack),yy=mix(y,349,crack)+sink*12
 heart(xx,yy,.6+1.23*crack+sink*.52,.09*sin(t*3))
 if(t>145.15){
 let j=S(145.15,146.8)
 rabbit(mix(x+z*(104*cos(a)+85*sin(a)),763,j),mix(y+z*(104*sin(a)-85*cos(a)),156,j)-96*sin(PI*j),mix(z*.95,1.36,j),mix(a,.87,j),0,.86)}
 }
 rain(.36+.61*storm,1.75,345)
 sparks(323,117,red,97,3)
 if(t>146.25){push();fade(S(146.34,147.72));box(0,0,1280,720,'#020a1a');pop()}
}
function drops(floorY,level=1){
 for(let j=0;j<36;j++){
 let q=frac(t*1.21+r(j*2)),x=mod(r(j+119)*1384-t*11,1350)-31,y=floorY+r(j)*240
 push(x,y,0,1,.21);fade((1-q)**1.5*level)
 dot(0,0,(12+75*r(j+116))*q,null,glow,3.5)
 pop()
 }
}
function pond(y,scroll,reflect=true){
 let p=[-80,810]
 for(let k=-4;k<=90;k++){
 let x=k*16;p.push(x,y+5*sin(scroll*4+k*.24)+2.4*sin(k*1.6-scroll*6))}
 p.push(1380,810)
 poly(p,grad(0,y,0,751,'#15657a',deep,ink),glow,2)
 for(let i=0;i<108;i++){
 let x=mod(r(i+360)*1350-18*scroll,1360)-48
 let y0=y+14+r(i)*206
 box(x,y0,14+45*(.5+.5*sin(t*4+i)),1.5,i%3?'#6ad2d853':'#fff1b358')
 }
 if(reflect){
 for(let j=0;j<26;j++){
 let u=j/26
 let w=(54+35*sin(u*34+t*5))*(1-u)
 box(640-w*.5+sin(j*2+t*4)*31,y+4+j*6,w,3,j%3?'#ff94207a':'#ff59473c')}
 }
 drops(y)
}
function silence(){
 let f=t-147.66,d=S(148.18,153.8),p=S(154,159.65)
 box(0,0,1280,720,'#020718')
 push();fade(.12+d*.36);sky(0,.56,64*sin(t*.7));pop()
 for(let j=0;j<18;j++){
 let y=mod(r(j+55)*1300-f*(40+97*r(j)),1320)-230
 push(r(j+83)*1476-92,y);fade(.12+.26*r(j))
 gear(0,0,14+r(j*2)*70,24,.33*t*(j%2?1:-1),deep,sea);pop()
 }
 let hx=635+sin(f*1.6)*34*(1-p)+54*bell(154,1.73),hy=key(147.66,139,151,286,155.6,335,158.2,309,159.66,544)
 let z=key(147.66,.99,150.7,1.45,153.52,.76,155.98,.64,158,1.14,159.66,.84)
 if(f<11)signal(hx,hy,1343,7+voice*135+kick*8,glow)
 push();fade(.64*d);scope(hx,hy,72+44*sin(f*.5)+21*kick,glow,2,t*.6);pop()
 light(hx,hy,340,red,.4)
 let Y=key(147.66,1024,154,799,159.66,557)
 skyline(f*15,Y+145,.68,'#040f22')
 pond(Y,f)
 let rx=key(147.66,763,151.4,788,153.6,572,156.8,502,159.66,583)
 let ry=key(147.66,156,151.6,414,153.7,478,157.42,414,159.66,498)
 let rz=key(147.66,1.36,152,2.6,154.8,3.74,157.8,2.45,159.66,1.13)
 rabbit(rx,ry,rz,key(147.66,.87,150.2,.3,151.7,-.61,154,.12,158,.5,159.66,.31),0,1)
 heart(hx,hy,z,-.18*cos(f*1.75))
 rain(.22+.48*p,.25,160)
 sparks(12,96,glow,-110)
 if(t<148.55){push();fade(S(148.55,147.66));box(0,0,1280,720,'#020718');pop()}
}
function reveille(){
 let f=t-159.66,k=S(159.66,164),q=S(162,168.05),w=S(167,171.67)
 sky(0,.57-.29*k,-225+23*f)
 let y=559-26*S(163.5,167)
 push();fade(.42+.26*k)
 skyline(147*f,656,1.04,'#031832')
 district(f*48,800-q*185,.81,.93)
 pop()
 for(let j=0;j<6;j++){
 let age=f-1.5*j
 if(age<0||age>5)continue
 push(640,y,0,1,.23);rings(0,0,age,972,j%2?glow:ice,3.69);pop()
 }
 let fl=key(159.66,0,162.2,208,164.18,304,166.91,141,168.27,251,171.63,346)
 light(641,y-fl,395,red,.43+.18*pulse)
 push();fade(q);windRings(640,y-fl,470,f,gold);pop()
 pond(y,f)
 let z=.64+.46*S(166,168.1)
 if(t<171.66)rabbit(583-213*k+270*S(168,171),y-9-317*S(168,171),1.13+.96*k-.92*S(168,171),.24*cos(t*2),0,1,1)
 for(let i=-5;i<=5;i++){
 if(!i||i===-1&&t<168.8)continue
 let x=640+i*155,hh=S(.07+abs(i)*.43,1.5+abs(i)*.62,f)
 push();fade(hh)
 let h=S(abs(i)*.45+3,abs(i)*.45+4,f)
 let d=abs(sin(t*PI/.75+i*.43))*h
 commuter(x,y-94*d+(1-hh)*146,z+.23,i,h>.34)
 if(h)heart(x,y-255-96*d-58*q,.41*h)
 pop()
 }
 let sy=y-fl
 push();fade(S(163,166));scope(640,sy,194+34*pulse,gold,2)
 for(let i=0;i<12;i++){
 let p=t*.76+i*tau/12,rr=141+21*sin(p*2+t*2)
 star(640+cos(p)*rr,sy+sin(p)*rr,13+kick*7,gold)
 }
 pop()
 heart(640,sy,.81+q*.87+.27*w)
 rain(.83-.36*q,.58,255)
 if(t>164){signal(640,sy,1290,157*w,glow)}
 for(let j=0;j<6;j++){
 let age=t-159.66-j*1.5
 if(age>=0&&age<.93){burst(640,y,age,.88,366,97,[glow,butter,ice],192);rings(640,y,age,642,glow,.98)}
 }
 cycleImpact(167.91,640,295,glow)
 flash(159.66,ice,.44,.46)
}
function towerBird(id,x,y,z,a,w,delay=0){
 push(x,y,a,z)
 let flap=.61*sin(b*PI+delay)
 for(let j of [-1,1]){
 push(0,0,0,j,1)
 wing(-106,-12,-.69+flap,1.81*w,.96,1)
 ribbon(-87,149,109,18,8,t*6+delay,red,278)
 pop()}
 town(id,0,0,1,0,1)
 light(0,42,213,gold,.54+.36*pulse)
 heart(0,76,.94)
 pop()
}
function lift(){
 let f=t-171.66,u=S(171.66,179),v=S(175.1,181.7)
 sky(0,.31,263-32*f)
 sky(1,.26,-227+25*f,0,1,S(176.4,183))
 let y=key(171.66,754,174,494,177,354,180.11,283,183.66,358),z=key(171.66,1.29,174,.9,176.24,.55,178.3,.84,182.9,.47)
 let x=640+sin(f*1.14)*70*u
 if(t<178){skyline(f*131,721+u*450,1.49,'#061530')}
 moon(640,328,94+181*u,.9-.83*v)
 for(let j of [-1,1]){
 let dx=j*(432-125*v)+79*cos(f*1.4+j)
 towerBird(j>0?1:2,x+dx,794-u*454+82*sin(f*2+j),.44+.09*sin(f*.8+j),j*(-.17+u*.32),v,j)
 }
 if(u<.95){push();fade(1-u);district(f*159,741+u*330,.73,.93);pop()}
 rush(x,y,f*.23,.46*u,amber)
 if(t<175)rain(.66*S(175,173),1.1)
 towerBird(0,x,y,z,.12*sin(f*1.57)*u,u)
 let hy=key(171.66,188,173.4,333,174.92,y+76*z,176,y+76*z)
 if(t<175.92){
 push();fade(S(175.92,174.9));heart(x,hy,1.53-.65*u)
 slip(x,hy,.65,red,2)
 pop()
 }
 if(t<177)rabbit(x-50,hy-42,1.06*S(177,175.2),0,0,.7,1)
 if(t>174){
 let q=S(174,176.6)
 push();fade(q);sparks(155,186,gold,411,1.1);pop()
 }
 if(t>178.4)school(f,35,410,4,203,.74*v)
 cycleImpact(179.92,x,y,gold)
 if(f<4){rings(640,296,f,945,glow,3.41)}
 if(t>182)flare(x,y,S(182.1,183.72))
 flash(171.66,ice,.34,.32)
}
function restore(){
 let f=t-183.66,u=S(184,191.94),w=S(190.8,194.87)
 sky(1,.16+u*.37,223*cos(t*.44))
 sky(0,.42,37*sin(t),0,1,S(188,193.4))
 let cx=640+86*sin(f*1.27)*(1-w),cy=354+42*cos(f*1.64)*(1-w)
 moon(cx,cy,230-119*u,.2+.8*u)
 windRings(cx,cy,394,f,glow)
 // Clockwork orrery, in two planes
 for(let l=0;l<2;l++){
 for(let i=0;i<11;i++){
 let a=1.43*i+t*(l?.52:-.34),d=190+l*226+80*sin(t+i*.5)+233*(1-u)+w*550
 let x=cx+cos(a)*d,y=cy+sin(a)*d*.79
 if(l)town(i%3,x,y,.28+r(i+431)*.19,a+PI*.5,1)
 else gear(x,y,23+47*r(i),24,t*(i%2?1:-1),plum,gold)
 }}
 for(let i=0;i<57;i++){
 let a=2.399*i+t*(.63+r(i+118)),d=(95+82*r(i+35)+r(i)*501)*(1-.93*w)
 let x=cx+cos(a)*d,y=cy+sin(a)*d*.63
 fry(x,y,(.39+r(i+34)*.45)*(1-w),a+PI*.5,i%5,1,i)
 }
 push();fade(1-w*.7);scope(cx,cy,127+u*51,glow,3);pop()
 if(f<9){
 let q=S(188.41,191.87)
 push();fade(1-q);heart(cx,cy,1.7-.34*u)
 rabbit(cx-27,cy-48,1.14,.12*sin(f),0,.88,1)
 pop()
 }
 if(t>188.41){
 let z=S(188.41,191.84)
 push();fade(z*S(195.7,194.2))
 oscFish(cx,cy,z*(.94+w*.58),-.08-.05*sin(t*2))
 pop()
 if(w){push();fade(w)
 fish(cx,cy,w*(1.26+.38*w),-.12,1.16,.96,1,1)
 pop()}
 }
 cycleImpact(191.91,cx,cy)
 rush(cx,cy,t,.36+u*.6)
 flash(183.66,butter,.45,.69)
 if(t>195.05){
 let q=S(195.05,195.72)
 push();fade(q);box(0,0,1280,720,'#020511');pop()
 signal(640,360,1180*(1-.77*q),43*S(196.94,196),glow)
 heart(640,360,.33+.52*S(196.6,197))
 flare(640,360,S(196.67,197.02))
 }
}
// The city sets sail.
function bankCloud(x,y,z,k){
 let tile=cache('cumulus'+k,880,448,()=>{
 for(let l=0;l<18;l++){
 let i=l+48*k,a=r(i+2331),xx=154+a*568,yy=152+(a-.45)**2*490+r(i+231)*86,rr=58+78*r(i+230)
 dot(xx,yy,rr,grad(0,yy-rr,0,yy+rr,white,'#ffe3cb','#ffb7b0','#9887cb'))
 arc(xx,yy,rr,3.48,4.9,white,4)
 for(let j=0;j<17;j++){
 let d=rr*(.43+.49*r(i*j+j+175))
 arc(xx-1,yy,d,3.68+j*.11,3.87+j*.11,j%2?'#ffffed96':'#ffb6a18d',3.1)
 }}
 for(let i=0;i<140;i++){
 let u=r(i+233)*730+50,v=300+r(i+733)*82;box(u,v,5+r(i)*63,1+r(3*i)*3,'#ffebdda8')}
 })
 C.drawImage(tile,x-440*z,y-213*z,880*z,448*z)
}
function cloudRun(scroll,y=721,z=1){
 for(let j=-1;j<5;j++){
 let i=j+floor(scroll/(498*z)),s=mod(i,4)
 let x=j*498*z-mod(scroll,498*z)
 bankCloud(x,y+r(i)*109*z,z*(.85+.44*r(i+49)),s)
 }
}
function dawn(f,ht=.06){
 sky(3,ht,380-65*mod(f,12),0,1.03)
 light(916,203,567,'#ffffbb',.49)
}
function confetti(f,n=172){
 for(let j=0;j<n;j++){
 let v=.44+r(j+12),x=mod(r(j+32)*1520-410*f*v,1510)-170,y=mod(r(j+573)*933+v*149*f,930)-125
 let w=1+5*r(j+53)
 push(x,y,j+f*(2+r(j)*5));box(-w,-w*.44,w*2.34,1+w*.86*abs(sin(t*6+j)),[butter,red,'#ffc427',glow,'#f492a0'][j%5]);pop()
 }
}
function frontFish(x,y,z,a){
 push(x,y,a,z)
 let flap=.56*cos(b*PI)
 for(let j of [-1,1]){
 push(0,0,0,j,1)
 wing(-74,-18,-.65+flap,1.56,1,1)
 wing(-86,6,-.42+.34*sin(b*PI),.83,.97,-1)
 pop()
 }
 dot(0,0,160,ink,gold,3,134)
 rabbit(6,-102,1.14,-a,0,.74,1)
 dot(0,-3,140,grad(0,-139,0,127,gold,red,plum),ink,4,118)
 for(let i=-2;i<3;i++)dot(23*i,-96+8*abs(i),15,i%2?red:butter,amber,2)
 for(let j of [-1,1]){
 push(0,0,0,j,1)
 path('M-44 -111 Q-130 -63 -96 5 Q-69 34 -17 21 L-42 31 Q-156 49 -119 -56 Q-91 -101 -44 -111Z',butter,plum,3)
 eye(-103,-24,41,0,.9)
 path('M-72 -24 Q-36 -58 0 -65 L0 31 L-88 27Z','#f74a1b')
 dot(-31,-14,8,ink,amber,3,11)
 let p=[]
 for(let i=0;i<=29;i++){let u=i/29;p.push(-62-u*220,38+u*41+u*53*sin(u*6-5*t))}
 stroke(p,ink,8);stroke(p,butter,4)
 pop()
 }
 path('M-106 24 Q0 4 106 24 Q96 96 0 110 Q-96 98 -106 24Z',grad(0,24,0,117,'#efa13e',butter,amber),ink,5)
 path('M-99 30 Q0 6 99 30 Q0 75 -99 30Z',plum,ink,2)
 path('M-74 32 Q0 65 74 32 Q0 77 -74 32Z',red)
 heart(0,82,.39)
 pop()
}
function parade(){
 let f=t-197,u=S(197.05,200.41),v=S(200.17,204.79),w=S(204.77,209.14)
 dawn(f,.12)
 moon(853-43*f,258+33*sin(f*.7),175)
 push();fade(.74);cloudRun(f*221,558,.63);pop()
 for(let i=0;i<5;i++){
 let x=mod(i*449-148*f+223,2245)-333,y=334+145*sin(i+t*1.12)+(1-u)*331
 towerBird(i%3,x,y,.21+.13*r(i+5),.15*sin(t+i),.98,i)
 }
 let x=key(197,643,198.8,814,201.1,511,202.57,822,204.73,685,206.16,451,207.93,731,209.16,723)
 let y=key(197,359,198.4,273,200.14,441,202.79,224,204.45,448,206,327,207.59,402,209.16,317)+21*sin(t*3.2)
 let z=key(197,1.35,198.8,.76,200.2,1.28,202.7,.52,204.96,.83,206.17,1.21,207.67,.89,209.16,1.57)
 let a=key(197,-.21,199,.36,200.2,-.26,201.38,-.45,202.74,.02,203.9,.43,205.7,-.21,207.25,.16,209.16,-.21)
 if(t>200.27){school(f,32,410,5,315,v*.82)}
 speedLines(.3+kick*.37,-.06,butter,68)
 slip(x-125*z,y,z,red,7,93*sin(t*1.92))
 fish(x,y,z,a,1.16,.96,1,.83)
 if(f<4)cloudRun(f*655,587+192*u,1.49)
 if(f>6)cloudRun(f*799,836-82*w,.93)
 cycleImpact(205.44,x,y)
 confetti(f)
 if(f<.85){rings(640,360,f,940,gold,1.1)}
 flash(197,butter,.57,.96)
}
function triumph(){
 let f=t-209.16,v=S(209.16,212.2),u=S(212.18,217.57),zoom=S(217.47,220.87)
 dawn(f,.2+.29*u)
 let x=640+85*sin(f*1.72)*(1-zoom),y=374+43*cos(f*2.41)
 let z=key(209.16,1.64,210.85,.66,212.44,1.07,214.8,.39,217.51,.81,219.42,1.17,220.92,2.51)
 push();fade(v)
 spiral(640,341,1.55-.92*u,0,butter,-t)
 windRings(640,341,364,f,gold)
 pop()
 for(let i=0;i<15;i++){
 let q=frac(r(i+80)+f*.24),a=t*.47+i*tau/15,d=92+q*q*1077
 if(q<.2)continue
 push();fade(S(.2,.32,q))
 let tx=640+cos(a)*d,ty=341+sin(a)*d*.68
 if(i%2)town(i%3,tx,ty,q**2*.83,a+.63,1)
 else gear(tx,ty,q*q*133,28,.64*t,plum,gold)
 pop()
 }
 for(let j=0;j<55;j++){
 let angle=f*.8+j*2.39,d=frac(f*.29+r(j))**2
 let rad=109+d*811
 fry(640+rad*cos(angle),339+rad*.59*sin(angle),.14+1.7*d,angle+.55,j%5,1,j)
 }
 rush(640,341,f,.6,ice)
 frontFish(x,y+65*zoom,z,.19*sin(t*2.2))
 confetti(f,83)
 cycleImpact(217.48,640,360)
 flash(209.16,butter,.39,.77)
 if(t>220.2)flare(x,y-121*z,S(220.2,221))
}
function freefall(){
 let f=t-220.92,a=S(221.13,224.36),w=S(223.71,226.19),v=S(227.9,229.69),split=S(229.5,232.91)
 dawn(f,.23)
 if(v)sky(1,.21,250-20*f,0,1,v)
 let posx=668-173*w, posy=336+106*w
 let sun=115+81*sin(f*.37)
 moon(827-32*f,311,sun+94)
 light(709,260,390+143*w,butter,.41)
 for(let j=0;j<4;j++){
 let x=mod(1737-109*f+j*496,1984)-263
 towerBird(j%3,x,626+103*sin(f*.84+j),.2+r(j)*.21,.17*cos(f+j),1,j)
 }
 push();fade(.56);cloudRun(f*159,724,.86);pop()
 let fx=key(220.92,374,223,597,225,1253,226.5,2042),fy=key(220.92,648,222.3,567,224,615,226.5,315)
 let fz=key(220.92,2.44,222.4,1.68,225,.96)
 if(t<226.5)fish(fx,fy,fz,-.06-.17*a,.97,0,1,.98)
 let x=key(220.92,608,222.4,634,223.84,723,225.3,533,227.1,692,229.77,444,232.93,588)
 let y=key(220.92,427,222.2,383,223.44,222,224.65,516,226.26,432,228.21,471,229.83,398,232.93,372)
 let rz=key(220.92,2.23,222,2.13,223.77,1.45,224.7,2.12,226.87,2.99,229.62,2.11,232.93,1.06)
 let angle=key(220.92,-.13,222.4,-.27,223.71,.52,224.64,.73,226.18,-.25,228.8,.16,230.6,-.21,232.93,.17)
 let hx=x+rz*34+166*v,hy=y-rz*44
 push();fade(.68*w)
 for(let j=0;j<9;j++){let d=frac(f*.33+j/9)
 push();fade(1-d);arc(x,y-108,73+d*498,j+t,j+t+4.7,j%2?butter:gold,2+d*4);pop()}
 pop()
 if(w)slip(x,y-99,rz*.46,gold,5,93)
 if(t>222.6){heart(hx,hy,S(222.6,224.6)*(1-split)*(.57+v*.95),-.06)}
 if(t>229.52){
 for(let i=0;i<72;i++){
 let age=t-229.52-r(i+31)*1.11
 if(age<0)continue
 let theta=i*2.4-.42*age,d=age*(143+r(i)*296)
 let px=681+d*cos(theta),py=306+d*.57*sin(theta)
 fry(px,py,S(0,.44,age)*(.51+r(i+222)*1.14),theta-.33*age,i,1,i)
 }
 cycleImpact(229.54,676,316)
 }
 rabbit(x,y,rz,angle,0,.73,1,w)
 if(t>223.6)burst(562,421,t-223.73,2.18,646,162,[butter,gold,red,ice],145)
 sparks(338,154,white,-72,4.4)
 confetti(f,96)
 flare(hx,hy,bell(229.61,.28))
 flash(220.92,butter,.45,.63)
}
function multitude(){
 let f=t-232.93,blue=S(232.93,236.61),last=S(241.39,245.1)
 sky(1,.17,-331+50*f)
 if(blue)sky(3,.18,373-54*f,0,1,blue)
 if(t>240.24)sky(1,.14,-247+25*f,0,1,S(240.24,245))
 moon(934-39*f,264+32*sin(f),234-last*87)
 for(let k=0;k<5;k++){
 let x=mod(2031-203*f+573*k,2671)-402
 towerBird(k%3,x,315+118*sin(f+k),.22+.16*r(k+325),.19*cos(t+k),.84,k)
 }
 if(f<9){hoops(926,304,f,gold,.69)}
 school(f+11,47,343,5,346,.82)
 let x=key(232.93,-499,235,362,236.84,781,239.2,503,241.55,638,243.3,715,245.12,1222)
 let y=key(232.93,523,235.6,368,237.4,244,239.12,506,241.6,353,243.6,411,245.12,215)+17*sin(t*3)
 let z=key(232.93,.46,234.7,1.14,236.61,.73,239.38,.58,241.6,1.15,243.6,1.31,245.12,.66)
 let a=.33*cos(f*1.41)
 let rx=key(232.93,589,234.7,820,236.84,1007,239.2,726,241.48,1032,243.55,1107,245.12,1439)
 let ry=key(232.93,377,235,322,237.6,212,239.3,498,241.6,247,243.6,345,245.12,144)
 slip(x-103*z,y,z,glow,7,117*sin(t*2))
 slip(rx,ry-69,z,gold,4,100)
 fish(x,y,z,a,1.14,0,1,1)
 rabbit(rx,ry,z*1.38,a-.14,0,.9,1,1)
 cloudRun(f*433,812-102*last,1.02)
 if(f>1.8)school(f,12,671,4,470,1.6)
 for(let j=0;j<6;j++){
 let age=f-j*1.5-2.48
 if(age<0||age>1.82)continue
 burst(187+r(j+3)*836,125+148*r(j),age,1.78,232,87,[butter,glow,gold,red],148)
 }
 confetti(f,228)
 cycleImpact(241.46,677,352)
 if(t>244.3)flare(952,269,S(244.3,245.41))
 flash(232.93,butter,.31,.45)
}
function returnHome(){
 let f=t-245.16,u=S(245.3,250),zoom=S(250.45,255.35),end=S(254.8,257.15)
 sky(1,.16,-143+17*f)
 moon(785-21*f,264,192)
 skyline(106*f,766,.91)
 district(f*121,727,.71,.84)
 let cx=key(245.16,1311,248,982,250.68,632,255,640)
 let cy=key(245.16,163,250,228,254.96,354)
 let z=.87+.34*u+4.67*zoom
 town(0,cx+16*z,cy+246*z,z)
 if(t<253.54){
 push();fade(S(253.54,250.1))
 for(let i=-1;i<9;i++){
 let x=mod(i*188-189*f,1940)-174,fly=12+124*(1+sin(f*2.09+i))*.5
 commuter(x,561-fly,1.07+.2*sin(i),i,true)
 fry(x,576-fly,1.48,.11*cos(f+i),i+2,1,i)
 }
 rail(611,412*f)
 sparks(213,124,gold,-75)
 pop()
 }
 if(f<6.8){
 let x=-159+282*f
 rabbit(x,439-132*sin(f*1.51),1.37,.24*sin(f*2),0,1,1,1)
 }
 push();fade(S(250.5,252.25))
 clockDial(cx,cy,z*63,turn()+(f-4)*1.82,0,true)
 scope(cx,cy,z*34,glow,2)
 pop()
 if(end>0){push();fade(end);box(0,0,1280,720,'#010914');pop()}
 if(t>251){
 let q=S(251,254.5)
 push();fade(q)
 signal(640,354,1188*(1-.96*S(257.22,259)),95*(1-.71*end))
 let x=640+897*S(256,258.71),y=354-112*S(256,258.9)+sin(f*3.8)*12
 if(t<257.04){heart(640,354,.96*S(251,254)*S(257.04,255.7))}
 if(t>255.4){
 let s=S(255.4,256.88)
 fry(x,y,1.7*s,-.22,0)
 light(x,y,136,red,.45*s)
 }
 pop()
 }
 flash(245.16,butter,.58,.63)
}
function draw(time,lyrics=true){
 t=time;b=(t-3.667)/.75;beat=frac(b);kick=exp(-7*beat);bass=energy(0);voice=.5*(energy(2)+energy(3));hats=energy(4);pulse=kick*.64+bass*.48
 C.save();C.scale(surface.width/1280,surface.height/720);C.lineJoin='round';C.lineCap='round';box(0,0,1280,720,ink)
 if(t<14.91)prologue();else if(t<38.91)street();else if(t<50.91)keys()
 else if(t<66.5)launch();else if(t<74.92)cyclone();else if(t<87.2)sonar();else if(t<98.91)dive();else if(t<122.91)rescue()
 else if(t<135)stakes();else if(t<147.66)fall();else if(t<159.66)silence();else if(t<171.66)reveille();else if(t<183.66)lift();else if(t<197)restore()
 else if(t<209.16)parade();else if(t<220.92)triumph();else if(t<232.93)freefall();else if(t<245.16)multitude();else returnHome()
 optical(t<14.91?S(14.91,9.3):.07+.9*S(73.9,75)*S(87,84)+.75*S(186.7,190.1)*S(195,192)+.78*S(251,255))
 if(lyrics)caption()
 if(t<1.2||t>256.9){push();fade(max(S(1.15,0),S(257.14,259.6)));box(0,0,1280,720,'#02040a');pop()}
 C.restore()
}
return draw
}
