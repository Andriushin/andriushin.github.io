// Two connected chambers. Local X/Z coordinates rotate with the planter.
(()=>{
'use strict';
const cv=document.querySelector('.grow canvas'), c=cv.getContext('2d'),
 switches=Array.from(document.querySelectorAll('.circuits button')),reduce=matchMedia('(prefers-reduced-motion: reduce)');
const {sin,cos,PI,abs,sqrt,exp,min,max}=Math, TAU=2*PI, clamp=(v,l,h)=>max(l,min(v,h));
const X=264, R=100, E=19, top=286, shelf=393, bottom=521, ink='#27342e',trim='#4b5953';
const on=[false,false,false];
let light=0,wind=0,rotor=0,angle=0,omega=0,fill=0,flux=0,time=0,flow=0,tilt=0,tiltV=0,ripple=0,sway=0,swayV=0;
let dragging=false,pointer=null,prev=0,distance=0,stamp=0,returning=false,frame=0,last=0,visible=true;
let seed=3347;const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
function grad(x,y,u,v,...colors){const g=c.createLinearGradient(x,y,u,v);colors.forEach((s,i)=>g.addColorStop(i/(colors.length-1),s));return g}
function paint(f,s,w){if(f){c.fillStyle=f;c.fill()}if(s){c.strokeStyle=s;c.lineWidth=w;c.stroke()}}
function path(d,f,s,w=1){const p=new Path2D(d);if(f){c.fillStyle=f;c.fill(p)}if(s){c.lineWidth=w;c.strokeStyle=s;c.stroke(p)}}
function oval(x,y,a,b,f,s,w=1,angle=0){c.beginPath();c.ellipse(x,y,a,b,angle,0,TAU);paint(f,s,w)}
function line(x,y,a,b,s,w=1){c.beginPath();c.moveTo(x,y);c.lineTo(a,b);paint(null,s,w)}
function rect(x,y,a,b,r,f,s,w=1){c.beginPath();c.roundRect(x,y,a,b,r);paint(f,s,w)}
function glow(x,y,w,h,col){c.save();c.translate(x,y);c.scale(w,h);const g=c.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,col);g.addColorStop(1,col.slice(0,7)+'00');c.fillStyle=g;c.fillRect(-1,-1,2,2);c.restore()}
function local(x,z){return [x*cos(angle)+z*sin(angle),z*cos(angle)-x*sin(angle)]}
function position(x,y,z){const [u,v]=local(x,z);return [X+u,y+.19*v]}
function lamp(){
 c.save();c.translate(X,0);
 if(light>.001){
 c.globalAlpha=light;
 path('M-54 57 L-154 300 Q0 344 154 300 L54 57Z',grad(0,54,0,308,'#ffe273ab','#ffdc704a','#ffdf7105'));
 glow(0,133,156,169,'#ffde5daf');c.globalAlpha=1
 }
 line(0,0,0,20,light>.5?ink:'#778b85',4);
 rect(-11,12,22,22,5,grad(-11,0,11,0,ink,'#566860','#1c2925'));
 for(let i=0;i<3;i++)line(-8,16+4*i,8,16+4*i,'#16201c',1);
 path('M-59 57 Q-56 38 -29 30 Q-14 26 -12 23 L12 23 Q14 26 29 30 Q56 38 59 57 Z',grad(-56,0,59,0,'#a83a13','#ff8843','#ed5b20','#a93510'),'#893411',1.25);
 path('M-45 47 Q-40 39 -20 33',null,'#ffc586',3);
 oval(0,57,59,8,'#70290d','#8b3519',1.5);
 oval(0,57,54,6,light>.5?'#fff5b4':'#855032');
 oval(0,58,18,8,light>.5?'#ffffed':'#b2a288','#a77f46',.8);
 if(light>.001){c.globalAlpha=light;glow(0,64,78,32,'#fffdaeef');c.globalAlpha=1}
 c.restore()
}
function fan(){
 c.save();c.translate(80,151);c.rotate(-.07);
 oval(-6,2,45,46,grad(-53,0,39,0,'#182625','#6a7b71','#27352f'),ink,1.3);
 c.scale(.89,1);
 oval(2,0,51,51,'#354541',ink,2);
 oval(2,0,47,47,grad(0,-46,0,45,'#aabcb1','#f3eee1'),'#75877b',1.4);
 c.translate(2,0);
 c.save();c.rotate(rotor);
 for(let i=0;i<5;i++){
 c.rotate(TAU/5);
 path('M-5 -5 C-9 -18 -27 -36 -10 -41 C7 -47 23 -35 15 -26 C9 -19 6 -15 5 -4Z',grad(-12,-38,10,-10,'#ff914e','#ed601f','#b83a12'),'#a7471a',.9)
 }
 c.restore();
 for(let i=0;i<20;i++){c.rotate(TAU/20);line(9,0,46,0,'#354139b0',.85)}
 for(let i of [18,29,39,46,49])oval(0,0,i,i,null,i>42?'#192823':'#22332ba8',i>42?1.8:1);
 oval(0,0,11,11,grad(-8,-9,10,8,'#566962','#17241f'),ink,1);
 oval(0,0,4,4,wind>.1?'#ffc369':'#a7b3a5');c.restore();
 if(wind>.025){
 c.save();c.globalAlpha=wind*.65;c.setLineDash([17,11]);c.lineDashOffset=-time*72;
 for(const i of [-1,0,1]){const y=152+i*16;path('M132 '+y+' q23 '+(i*9+4*sin(5*time+i))+' 56 '+(i*11+3),null,'#548c8d',2)}
 c.restore()
 }
}
// Organic branching roots, generated once so they stay attached when turning.
const roots=[];
for(let i=0;i<15;i++){
 const a=i*2.4,r=17+rnd()*54,depth=54+rnd()*37,pts=[];
 for(let j=0;j<=16;j++){const v=j/16,t=a+.14*sin(i+v*5),d=4+r*Math.pow(v,.82);
 pts.push([d*cos(t)+sin(v*16+i)*3.1,top+7+depth*v,d*sin(t)])}
 roots.push({pts,width:1.55+rnd()*.7,color:i%3===0?'#976033':'#b77a43'});
 for(let j=4;j<15;j+=3){let [x,y,z]=pts[j],h=7+rnd()*10,b=a+rnd()*3-1.5;
 roots.push({pts:[[x,y,z],[x+cos(b)*3,y+4,z+sin(b)*3],[x+cos(b)*12,y+h*.68,z+sin(b)*12],[x+cos(b)*15,y+h,z+sin(b)*15]],width:.95,color:'#bb8953'})}
}
function rootSystem(){
 for(const {pts,width,color} of roots){
  c.beginPath();for(let j=0;j<pts.length;j++){let [x,y]=position(...pts[j]);if(j)c.lineTo(x,y);else c.moveTo(x,y)}
  paint(null,color,width)
 }
 const shade=grad(X-22,0,X+22,0,'#1c322a','#596357','#21332a');
 path('M242 285L249 311Q264 319 279 311L286 285Z',shade,ink);
 for(let j=-2;j<=2;j++)line(X+j*7.7,292,X+j*5.7,309,'#9b9a76',1.5)
}
function cylinder(y0,y1,r=R,e=E){
 c.beginPath();c.ellipse(X,y0,r,e,0,PI,TAU);c.lineTo(X+r,y1);c.ellipse(X,y1,r,e,0,0,PI);c.closePath()
}
function band(y,h){
 c.beginPath();c.ellipse(X,y,R+3,E+1,0,PI,0,true);c.lineTo(X+R+3,y+h);c.ellipse(X,y+h,R+3,E+1,0,0,PI);c.closePath();paint(grad(X-R,y,X+R,y,'#1c2b27','#53645c','#37453d','#26312c','#17241f'),ink,1);
 c.beginPath();c.ellipse(X,y,R+3,E+1,0,0,PI);paint(null,'#8e9c90',1.1)
}
function vessel(back,y0,y1){
 const l=X-R;
 if(back){
 cylinder(y0,y1);paint(grad(l,0,l+200,0,'#9aafa768','#d9e7db73','#fbfbf590','#d0dfd774','#91a79f66'),'#869c96',1.5);
 oval(X,y1,R,E,y1===bottom?'#508593bb':'#afc2b9ba','#78938c',1.2);
 oval(X,y0,R,E,null,'#728c8477',1)
 }else{
 c.save();cylinder(y0,y1);c.clip();
 c.fillStyle=grad(l,0,l+200,0,'#47889425','#ffffff1a','#ffffff00','#ffffff04','#134d5418');c.fillRect(l,y0,200,y1-y0+E);
 for(const [x,w,a] of [[-90,4,.72],[-82,10,.4],[-69,2,.52],[85,3,.48],[93,1,.92]]){
 const z=E*sqrt(1-(x/R)**2);
 c.globalAlpha=a;line(X+x,y0+z+10,X+x,y1+z-9,'white',w)
 }
 c.restore();
 for(const x of [l,l+200])line(x,y0,x,y1,'#586e68',1.55);
 c.beginPath();c.ellipse(X,y1,R,E,0,0,PI);paint(null,'#65857b',1.55);
 for(let k=0;k<8;k++){
 const a=angle+.73;if(cos(a)<.1)continue;
 const x=X+R*sin(a),y=y1+E*cos(a)-12-k*10;
 line(x,y,x-(k%3?5:10)*cos(a),y+.5,'#335852b8',1.5)
 }
}
}
function pump(){
 const [x,y]=position(-40,bottom-18,9),u=cos(angle),v=sin(angle),ell=9*abs(v);
 const w=17*abs(u)+11*abs(v);
 rect(x-7,shelf-1,14,y-shelf-6,5,grad(x-7,0,x+7,0,'#526760','#b6c8c0','#6c8681'),'#3b5751',1.1);
 rect(x-3,shelf-1,6,y-shelf-7,2,'#315961');
 if(fill>.0001||on[2]){
 c.save();c.beginPath();c.rect(x-3,shelf-1,6,y-shelf-7);c.clip();c.setLineDash([13,9]);c.lineDashOffset=-flow;
 line(x,y-7,x,shelf-1,'#70effe',4);c.restore()
 }
 rect(x-w,y-13,2*w,27,5,grad(x-w,0,x+w,0,'#253534','#405d5a','#142626'),ink,1.4);
 rect(x-w+1,y-11,2*w-2,4,2,'#ec6a24');
 for(let i=-2;i<=2;i++){const a=x+i*4*u+9*v;line(a,y-3,a,y+7,'#102220',1.65)}
 if(ell>2)oval(x+Math.sign(v)*w*.67,y+1,ell*.45,6,'#193d40','#7b9991',1.15);
 oval(x+u*10-v*6,y+2,2,2,on[2]?'#a2ff7d':'#acb8a5');
 for(let j of [-1,1])rect(x+j*w*.58-4,y+13,8,4,1,'#233c3c')
}
// Closed volumes share one transfer amount. The two rims of each water surface
// are sampled in depth, including the free-surface tilt and travelling ripples.
function water(yBase,depth,phase){
 if(depth<.05)return;
 const H=yBase-depth,r=R-2,e=E-1,L=[],F=[];
 const motion=min(1,depth/13),wobble=tilt*motion,amp=motion*(ripple+abs(flux)*3.8);
 for(let i=0;i<=86;i++){
  const t=PI*i/86,x=-cos(t),z=sin(t),k=x*6.28+phase;
  for(let f of [-1,1]){
   const wave=wobble*(x*.91+f*z*.22)+amp*(sin(k+time*5+z*f*1.7)*.54+.34*cos(k*1.7-time*3-.4*f*z));
   (f<0?L:F).push([X+r*x,H+e*z*f+clamp(wave,-17,depth*.84)])
  }
 }
 c.save();cylinder(yBase-110,yBase,r,e);c.clip();
 c.beginPath();L.forEach(([x,y])=>c.lineTo(x,y));c.lineTo(X+r,yBase);c.ellipse(X,yBase,r,e,0,0,PI);c.closePath();
 paint(grad(0,H,0,yBase+20,'#69d6e843','#1aaac66e','#177daa91'));
 c.beginPath();L.forEach(p=>c.lineTo(...p));for(let j=F.length-1;j>=0;j--)c.lineTo(...F[j]);c.closePath();
 paint(grad(X-r,H,X+r,H,'#22b7ca88','#a1f2f091','#49cdeca8'),'#258fa8',1.15);
 c.beginPath();F.forEach(p=>c.lineTo(...p));c.lineTo(X+r,yBase);c.ellipse(X,yBase,r,e,0,0,PI);paint(grad(X-r,H,X+r,H,'#007daa37','#0fafd225','#1087b136'));
 c.beginPath();F.slice(10,36).forEach(p=>c.lineTo(...p));paint(null,'#e7ffffd4',2.4);
 if(on[2]&&depth>15)for(let j=0;j<10;j++){
 const x=X-40*cos(angle)+9*sin(angle)+sin(j*3.41+time*2)*9;
 const a=(time*.58+j*.177)%1;oval(x,yBase-3-a*(depth-8),1.2+j%3*.45,1.3+j%3*.5,null,'#efffffbc',.9)
 }
 c.restore()
}
function tank(){
 glow(X,544,145,22,'#1e2c2459');
 vessel(true,shelf,bottom);pump();water(bottom,103-72*fill,1.2);vessel(false,shelf,bottom);band(bottom,8);
 vessel(true,top,shelf);rootSystem();
 const [ax,ay]=position(-40,shelf,9);
 oval(ax,ay,10.5,4,'#405552','#9ba69b',1);
 if(on[2]&&fill<.997)oval(ax,ay-1,7,3,'#40bfd1','#85feff');
 water(shelf,72*fill,0);vessel(false,top,shelf);band(shelf,7);
 band(top,8);
 oval(X,top,R+3,E+1,grad(X-60,top-E,X+50,top+E,'#607167','#3e4d44','#24342e'),ink,1.6);
 oval(X,top,R-4,E-2,null,'#a1aca2',.9);
 for(let i=0;i<4;i++){const a=angle+PI*.5*i+.42;oval(X+84*sin(a),top+14*cos(a),3.7,1.65,'#182720','#a1aaa2',.8)}
 oval(X,top,29,8,'#172923','#879486',1);
 for(let i=0;i<22;i++){const a=i*2.4+angle,d=5+18*sqrt(i/22);oval(X+d*cos(a),top+sin(a)*d*.21-1,4,2.4,['#945032','#c16838','#7b4229'][i%3],'#592e1d',.5)}
}
function leaf(x,y,dir,depth,size,flap){
 c.save();c.translate(x,y);c.scale(dir*size,size);c.rotate(flap);
 const flip=depth<0;
 path('M0 0 C19 -50 62 -45 83 -38 C63 -25 54 12 0 0Z',grad(25,-44,44,2,flip?'#aecf6c':'#96c653','#509448','#226341'),'#205e36',1.45);
 path('M2 -1 Q36 -23 73 -35 M26 -15 L34 -29 M40 -21 L54 -17 M52 -27 L55 -33',null,'#cee185',1.5);
 c.restore()
}
// The front is a textured relief sharing the stem's rotation. Asset is embedded
// as a data URL so WebGL can also sample it on a local file:// page.
const wantFace=new URLSearchParams(location.search).get('face')!=='drawn';
let faceRenderer=null,portraitMap=null,expression=0;
// Align each expression by the eye line. The photos stay local to the page.
function makePortraitMap(avatar,sleeping){
 const surface=document.createElement('canvas');
 surface.width=surface.height=512;
 const ctx=surface.getContext('2d');
 ctx.translate(256,256);
 ctx.beginPath();ctx.arc(0,0,255,0,TAU);ctx.clip();
 ctx.save();ctx.rotate(sleeping?-.085:-.179);
 ctx.scale(256/(sleeping?252:116),256/(sleeping?268:116));
 ctx.drawImage(avatar,-avatar.width/2,-avatar.height/2);ctx.restore();
 const rim=ctx.createRadialGradient(0,0,0,0,0,255);
 for(const [stop,color] of [[0,'#ffb44100'],[.685,'#ffb44100'],[.784,'#f9a53a35'],[.882,'#f9a434da'],[.94,'#ffba3c'],[1,'#da821e']])rim.addColorStop(stop,color);
 ctx.fillStyle=rim;ctx.fillRect(-256,-256,512,512);
 return surface
}
function setupFace(awake,asleep){
 portraitMap=document.createElement('canvas');
 portraitMap.width=portraitMap.height=512;
 const mix=portraitMap.getContext('2d');
 let previous=-1;
 const blend=()=>{
  expression=reduce.matches?Number(on[0]):clamp((light-.24)/.70,0,1);
  if(expression===previous)return false;
  previous=expression;
  mix.clearRect(0,0,512,512);
  mix.drawImage(asleep,0,0);
  mix.globalAlpha=expression;mix.drawImage(awake,0,0);mix.globalAlpha=1;
  return true
 };
 blend();
 const flatPortrait=()=>{blend();return false};
 faceRenderer=flatPortrait;
 const T=window.THREE;
 if(!T)return;
 const renderer=new T.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true});
 renderer.setSize(300,300,false);
 const camera=new T.OrthographicCamera(-1.22,1.22,1.22,-1.22,.1,10);
 camera.position.z=4;
 const scene=new T.Scene(),group=new T.Group();
 scene.add(group);
 const map=new T.CanvasTexture(portraitMap);map.colorSpace=T.SRGBColorSpace;
 const face=new T.PlaneGeometry(2,2,128,128),p=face.attributes.position;
 const bell=(a,b)=>Math.exp(-a*a-b*b),sleepShape=p.clone();
 for(let i=0;i<p.count;i++){
  const x=p.getX(i),y=p.getY(i),ax=abs(x-.046);
  const skull=.44*sqrt(max(0,1-x*x-y*y));
  const cheek=.068*bell((ax-.5)/.26,(y+.05)/.24);
  const eye=-.036*bell((ax-.416)/.19,(y-.315)/.11);
  const brow=.038*bell((ax-.415)/.26,(y-.48)/.115);
  const nose=.128*bell((x-.142)/.145,(y+.112)/.135)+.072*bell((x-.116)/.119,(y-.077)/.28);
  const smile=.045*bell((x-.068)/.37,(y+.47)/.22)-.032*bell((x-.068)/.30,(y+.46)/.08);
  const chin=.05*bell((x-.055)/.32,(y+.76)/.19);
  p.setXYZ(i,x,y,skull+cheek+eye+brow+nose+smile+chin+.024)
  const sn=.126*bell((x+.036)/.16,(y+.103)/.135)+.068*bell((x+.025)/.126,(y-.08)/.27);
  const lips=.047*bell((x+.024)/.34,(y+.54)/.17)-.03*bell((x+.024)/.28,(y+.53)/.06);
  sleepShape.setZ(i,skull+cheek+eye+brow+sn+lips+chin+.024)
 }
 face.morphAttributes.position=[sleepShape];
 face.computeVertexNormals();
 const material=new T.MeshLambertMaterial({map,alphaTest:.47,side:T.FrontSide});
 const portrait=new T.Mesh(face,material);group.add(portrait);
 const core=new T.Mesh(new T.SphereGeometry(1,72,48),new T.MeshLambertMaterial({color:0xe6972b}));
 core.scale.set(.965,.965,.245);core.position.z=-.036;group.add(core);
 const skylight=new T.HemisphereLight(0xffffff,0xfff6f0,2.83),key=new T.DirectionalLight(0xfff6eb,1.04);
 key.position.set(2,3,4);scene.add(skylight,key);
 let lastAngle=NaN,illum=-1;
 faceRenderer=()=>{
  const changed=blend();
  if(changed)map.needsUpdate=true;
  if(changed||angle!==lastAngle||abs(illum-light)>.015){
   portrait.morphTargetInfluences[0]=1-expression;
   group.rotation.y=angle;key.intensity=1.04+light*.69;
   renderer.render(scene,camera);lastAngle=angle;illum=light
  }
  c.drawImage(renderer.domElement,-47.58,-47.58,95.16,95.16);
  return true
 };
 renderer.domElement.addEventListener('webglcontextlost',()=>{faceRenderer=flatPortrait;wake()})
}
function relief(u,v){
 c.save();c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';
 if(!faceRenderer?.()){
  c.translate(u*12,0);c.scale(.28+.72*abs(v),1);
  c.drawImage(portraitMap,-39,-39,78,78)
 }
 c.restore()
}
function flower(){
 const v=cos(angle),u=sin(angle),h=152+wind*2*sin(4*time),fx=X+7*v+sway,fy=h+4*u;
 const root=X+1,mid=X-10*v+.38*sway;
 const stem='M'+root+' 284 C'+(X+10*v)+' 241 '+(mid-7*v)+' 204 '+fx+' '+fy;
 for(const [w,col] of [[11,'#235239'],[8,'#558e3e'],[3,'#9cc858']])path(stem,null,col,w);
 for(let i=0;i<3;i++){
 const a=angle+[.24,2.77,4.0][i],d=cos(a),z=sin(a),y=[236,251,216][i]+z*6;
 leaf(X+[-1,2,-3][i]*v+sway*(285-y)/134,y,(d<0?-1:1)*(.25+.75*abs(d)),z,i===2?.71:1,.16*z+.12*wind*sin(time*6+i))
 }
 const sleepyTilt=portraitMap&&!reduce.matches ? .115*(1-light) : 0;
 c.save();c.translate(fx,fy);c.rotate((.066+sleepyTilt)*v+sway*.007);
 // The petals sweep behind the central disk as the stem turns.
 const petals=Array.from({length:12},(_,i)=>{const a=i*TAU/12;return {x:sin(a),y:-cos(a),z:-u*sin(a)}}).sort((a,b)=>a.z-b.z);
 function petal(o){
 const x=o.x*v,y=o.y+o.z*.16,d=Math.hypot(x,y);
 c.save();c.translate(x*40,y*40);c.rotate(Math.atan2(y,x));c.scale(.21+.79*d,1-.48*abs(o.y*u));
 path('M-25 0 C-22 -8 -2 -17 13 -15 C33 -12 32 12 13 15 C-4 17 -23 9 -25 0Z',grad(-25,8,14,-11,'#e1c592','#fff4d9','#fffefa'), '#947e58',1.45);
 path('M-15 0 Q1 -2 12 0',null,'#edd9ae',1.25);
 c.restore()
 }
 petals.filter(o=>o.z<.38).forEach(petal);
 oval(0,0,15+abs(v)*20,35,v>=0?'#e59224':'#529440','#85572e',1.45);
 petals.filter(o=>o.z>=.38).forEach(petal);
 if(v>0&&portraitMap){relief(u,v)}else if(v>0){
  c.save();c.translate(u*12,0);c.scale(.13+.87*v,1);
  oval(0,0,34,34,grad(-8,-33,1,39,light>.5?'#fff08a':'#ffe77c','#ffca35','#f39a16'),'#95501f',1.8);

  const blink=reduce.matches?1:1-.94*max(0,1-abs((time%4.7)-4.5)/.105);
  for(let sign of [-1,1]){
   const x=sign*12;
   oval(x,-4,3.8,5.75*blink,'#382716');
   if(blink>.5)oval(x-.95,-6,1.3,1.5,'white');
   oval(sign*20,5,5.6,3.35,'#f98b46')
  }
  path('M-10 8 Q0 12 10 8 C9 23 -9 23 -10 8Z','#542814','#422714',1.8);
  path('M-6 15 Q-2 11 5 15 Q0 21 -6 15Z','#ff8a75');
  c.restore()
 }else{
  oval(-u*11,0,9-20*v,29,'#54883b','#366634',1.4);
  for(let i=0;i<7;i++){const a=i*TAU/7;oval(-u*11+cos(a)*9,11*sin(a),6,17,'#719e41','#467332',1,a-PI/2)}
 }
 c.restore()
}
function draw(){
 c.setTransform(cv.width/600,0,0,cv.height/576,0,0);c.clearRect(0,0,600,576);
 c.lineJoin=c.lineCap='round';lamp();fan();tank();flower()
}
function advance(dt){
 time+=dt;
 light+=(Number(on[0])-light)*(1-exp(-12*dt));
 wind+=(Number(on[1])-wind)*(1-exp(-4.2*dt));rotor=(rotor+wind*dt*(reduce.matches?2:13))%TAU;
 if(!dragging){
  if(returning){
   const delta=Math.atan2(sin(angle),cos(angle));
   omega=-delta*6;
   if(abs(delta)<.002){angle=omega=0;returning=false}
  }
  angle+=omega*dt;omega*=exp(-5*dt)
 }
 const prevFill=fill;
 fill=clamp(fill+dt*(on[2]?.29:-.235),0,1);
 flux=(fill-prevFill)/dt;flow+=(flux*555+(on[2]&&fill===1?52:0))*dt;
 // Damped oscillator driven by the angular momentum of the vessel.
 tiltV+=(-76*tilt-4.1*tiltV)*dt;tilt=clamp(tilt+tiltV*dt,-15,15);ripple*=exp(-1.9*dt);
 const target=wind*(13+5*sin(time*5.4)+2.4*sin(time*8.6));
 swayV+=((target-sway)*72-swayV*7.9)*dt;sway+=swayV*dt;
}
function tick(now){
 frame=0;if(!visible)return;
 let dt=last?min(.42,(now-last)/1000):1/60;last=now;
 while(dt>1e-6){const part=min(dt,.016);advance(part);dt-=part}
 draw();
 if(dragging||returning||abs(omega)>.003||abs(tilt)+abs(tiltV)>.03||abs(swayV)>.02||abs(light-Number(on[0]))>.005||wind>.001||on[1]||abs(fill-Number(on[2]))>.001||on[2])wake();
 else if(!reduce.matches){const p=time%4.7;if(p>4.35&&p<4.64)wake();else{const delay=p<=4.35?4.37-p:9.07-p;idle=setTimeout(()=>{time+=delay;last=0;wake()},delay*1000)}}
}
let idle;
function wake(){
 if(!visible||frame)return;
 clearTimeout(idle);frame=requestAnimationFrame(tick)
}
switches.forEach((b,i)=>b.onclick=()=>{
 on[i]=!on[i];b.setAttribute('aria-pressed',String(on[i]));
 if(i===0){
  const root=document.documentElement;
  root.dataset.theme=on[0]?'light':'dark';
  document.querySelector('meta[name="theme-color"]').content=getComputedStyle(root).getPropertyValue('--paper').trim()
 }
 if(i===2){tiltV+=on[i]?-33:28;ripple=2.3}
 wake()
});
function impulse(speed){
 tiltV=clamp(tiltV+speed*18,-145,145);
 ripple=min(4,ripple+abs(speed)*.48)
}
cv.onpointerdown=e=>{
 if(!e.isPrimary||e.button!==0)return;
 const box=cv.getBoundingClientRect(),x=(e.clientX-box.left)*600/box.width,y=(e.clientY-box.top)*576/box.height;
 if(y<76||y>555||abs(x-X)>123)return;
 dragging=true;returning=false;pointer=e.pointerId;stamp=e.timeStamp;prev=e.clientX;distance=0;omega=0;
 cv.setPointerCapture(pointer);wake()
};
cv.onpointermove=e=>{
 if(!dragging||pointer!==e.pointerId)return;
 const move=e.clientX-prev,delta=move*7.6/cv.clientWidth;
 const speed=clamp(delta*1000/max(8,e.timeStamp-stamp),-8,8);
 impulse((speed-omega)*.5+delta*2.7);omega+=.55*(speed-omega);
 angle+=delta;prev=e.clientX;stamp=e.timeStamp;distance+=abs(move);wake()
};
function release(e){
 if(!dragging||pointer!==e.pointerId)return;
 dragging=false;pointer=null;
 if(e.timeStamp-stamp>90)omega=0;
 if(distance<4&&e.type==='pointerup'){omega=3;impulse(3)}
 else impulse(-omega*.95);
 wake()
}
cv.onlostpointercapture=cv.onpointercancel=cv.onpointerup=release;
cv.ondblclick=()=>{returning=true;wake()};
cv.onkeydown=e=>{
 if(e.key==='Home')returning=true;
 else if(['ArrowLeft','ArrowRight'].includes(e.key)){returning=false;omega=e.key==='ArrowRight'?2:-2;impulse(omega*2)}
 else return;
 e.preventDefault();wake()
};
function resize(){
 const d=clamp(devicePixelRatio,1.6,2.75);
 cv.width=Math.round(cv.clientWidth*d);cv.height=Math.round(cv.clientHeight*d);
 draw();wake()
}
new ResizeObserver(resize).observe(cv);
new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;last=0;wake()}).observe(cv);
if(wantFace&&window.daisyFaceSources){
 const sources=window.daisyFaceSources.map((src,i)=>{
  const photo=new Image();photo.src=src;
  return photo.decode().then(()=>makePortraitMap(photo,i===1))
 });
 Promise.all(sources).then(([awake,asleep])=>{
  try{setupFace(awake,asleep)}finally{wake()}
 }).catch(()=>wake())
}
reduce.addEventListener('change',wake);resize()
})();
