// SALTWICK paint v3: authored 2.5D toy-diorama depth — foreground quay, mid
// houses with side faces, hero lighthouse, background hills/sky. Dusk lighting,
// dramatic rising tide. Class learned from top finals, own scene and law.
import {rng} from './data.js';
export function rr(g,x,y,w,h,r){g.beginPath();g.roundRect(x,y,w,h,r)}
export function text(g,s,x,y,size,color,align='left',weight=800){g.font=`${weight} ${size}px Georgia,serif`;g.fillStyle=color;g.textAlign=align;g.textBaseline='middle';g.fillText(s,x,y)}
function dabs(g,r,x,y,w,h,n,cols,aMax=0.16){
  for(let i=0;i<n;i++){g.globalAlpha=0.05+r()*aMax;g.fillStyle=cols[(r()*cols.length)|0];
    g.beginPath();g.ellipse(x+r()*w,y+r()*h,14+r()*54,3+r()*7,(r()-0.5)*0.35,0,7);g.fill()}
  g.globalAlpha=1;
}
function shade(hex,f){const n=parseInt(hex.slice(1),16);const c=v=>Math.max(0,Math.min(255,Math.round(v*f)));
  return `rgb(${c(n>>16)},${c(n>>8&255)},${c(n&255)})`}
// Toy house with real side face + roof plane (extruded diorama piece)
function house(g,x,base,w,h,wall,roof,r,depth=1){
  const dx=16*depth,dy=-11*depth; // extrusion vector
  g.fillStyle='rgba(8,6,26,.5)';g.beginPath();g.ellipse(x+w/2+dx/2,base+6,w*0.62,9,0,0,7);g.fill();
  // side wall (darker)
  g.fillStyle=shade(wall,0.55);g.beginPath();
  g.moveTo(x+w,base-h);g.lineTo(x+w+dx,base-h+dy);g.lineTo(x+w+dx,base+dy);g.lineTo(x+w,base);g.closePath();g.fill();
  // side windows
  g.fillStyle='rgba(255,205,130,.75)';
  for(let j=0;j<Math.max(2,(h/44)|0);j++){const wy=base-h+18+j*(h-40)/Math.max(1,((h/44)|0)-1);
    g.save();g.transform(1,dy/dx,0,1,0,0);g.fillRect(x+w+dx*0.32,wy-dy/dx*(x+w+dx*0.32),7,12);g.restore()}
  // front wall with vertical light falloff
  const wg=g.createLinearGradient(x,base-h,x,base);
  wg.addColorStop(0,shade(wall,1.18));wg.addColorStop(0.6,wall);wg.addColorStop(1,shade(wall,0.72));
  g.fillStyle=wg;rr(g,x,base-h,w,h,4);g.fill();
  g.fillStyle='rgba(255,240,200,.20)';g.fillRect(x,base-h,w*0.20,h);
  g.fillStyle='rgba(10,10,40,.30)';g.fillRect(x+w*0.80,base-h,w*0.20,h);
  // roof: front slope + top plane to side face
  const apexY=base-h-h*0.44;
  g.fillStyle=shade(roof,0.62);g.beginPath(); // right slope plane
  g.moveTo(x+w/2,apexY);g.lineTo(x+w+7,base-h);g.lineTo(x+w+7+dx,base-h+dy);g.lineTo(x+w/2+dx,apexY+dy);g.closePath();g.fill();
  const rg=g.createLinearGradient(x,apexY,x,base-h);
  rg.addColorStop(0,shade(roof,1.35));rg.addColorStop(1,roof);
  g.fillStyle=rg;g.beginPath();g.moveTo(x-7,base-h);g.lineTo(x+w/2,apexY);g.lineTo(x+w+7,base-h);g.closePath();g.fill();
  g.strokeStyle='rgba(255,220,170,.55)';g.lineWidth=3;g.beginPath();g.moveTo(x-7,base-h);g.lineTo(x+w/2,apexY);g.stroke();
  // roof tiles hint
  g.strokeStyle='rgba(15,10,35,.35)';g.lineWidth=1.6;
  for(let i=1;i<4;i++){const t=i/4;g.beginPath();g.moveTo(x-7+(w/2+7)*t,base-h+(apexY-base+h)*t);
    g.lineTo(x+w+7-(w/2+7)*t,base-h+(apexY-base+h)*t);g.stroke()}
  // chimney + smoke curl
  g.fillStyle='#5a3a2c';g.fillRect(x+w*0.70,apexY+h*0.10,w*0.13,h*0.30);
  g.fillStyle='rgba(230,225,245,.30)';
  for(let i=0;i<4;i++){g.beginPath();g.arc(x+w*0.76+i*7,apexY+h*0.06-i*11,5+i*3.4,0,7);g.fill()}
  // windows: frame, curtain, warm glow, sill
  const cols=Math.max(2,(w/36)|0),rows=Math.max(2,(h/42)|0);
  for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){
    const wx=x+11+i*(w-26)/Math.max(1,cols-1)-8,wy=base-h+15+j*(h-46)/Math.max(1,rows-1);
    const lit=r()<0.74;
    if(lit){const gl=g.createRadialGradient(wx+8,wy+10,2,wx+8,wy+10,26);
      gl.addColorStop(0,'rgba(255,205,120,.5)');gl.addColorStop(1,'rgba(255,205,120,0)');
      g.fillStyle=gl;g.fillRect(wx-18,wy-16,52,52)}
    g.fillStyle='#241c3e';rr(g,wx-2,wy-2,20,24,3);g.fill();
    g.fillStyle=lit?'#ffd98a':'#2c355e';rr(g,wx,wy,16,20,2);g.fill();
    if(lit){g.fillStyle='rgba(190,90,70,.8)';g.fillRect(wx,wy,5,20);g.fillRect(wx+11,wy,5,20)}
    g.strokeStyle='rgba(20,16,40,.8)';g.lineWidth=1.6;
    g.beginPath();g.moveTo(wx+8,wy);g.lineTo(wx+8,wy+20);g.moveTo(wx,wy+10);g.lineTo(wx+16,wy+10);g.stroke();
    g.fillStyle=shade(wall,0.6);g.fillRect(wx-3,wy+21,22,3);
  }
  // door, step, awning with scalloped edge
  g.fillStyle='#33233a';rr(g,x+w/2-12,base-36,24,36,10);g.fill();
  g.fillStyle='#ffd98a';g.beginPath();g.arc(x+w/2+6,base-18,2.6,0,7);g.fill();
  g.fillStyle='rgba(20,14,36,.55)';g.fillRect(x+w/2-17,base-3,34,4);
  for(let i=0;i<6;i++){g.fillStyle=i%2?'#f6f0e0':'#c75146';g.beginPath();
    g.moveTo(x+w/2-33+i*11,base-42);g.lineTo(x+w/2-22+i*11,base-42);
    g.lineTo(x+w/2-19+i*11,base-30);g.arc(x+w/2-24.5+i*11,base-30,5.5,0,Math.PI);g.closePath();g.fill()}
}
function lighthouse(g,x,base,h){
  g.fillStyle='rgba(8,6,26,.55)';g.beginPath();g.ellipse(x,base+8,64,12,0,0,7);g.fill();
  // rocks
  g.fillStyle='#3a3558';for(const[rx,rw,rh]of[[-52,64,26],[8,72,32],[-16,54,20]]){
    g.beginPath();g.moveTo(x+rx,base+8);g.lineTo(x+rx+rw*0.4,base-rh);g.lineTo(x+rx+rw,base+8);g.closePath();g.fill();
    g.fillStyle='#4c4670';g.beginPath();g.moveTo(x+rx+rw*0.4,base-rh);g.lineTo(x+rx+rw,base+8);g.lineTo(x+rx+rw*0.55,base+8);g.closePath();g.fill();g.fillStyle='#3a3558'}
  const w=h*0.30;
  for(let i=0;i<5;i++){const y0=base-h*i/5,y1=base-h*(i+1)/5,w0=w*(1-i*0.085),w1=w*(1-(i+1)*0.085);
    const bg=g.createLinearGradient(x-w0/2,0,x+w0/2,0),baseCol=i%2?'#f2e7ce':'#c75146';
    bg.addColorStop(0,shade(baseCol,1.15));bg.addColorStop(0.45,baseCol);bg.addColorStop(1,shade(baseCol,0.5));
    g.fillStyle=bg;g.beginPath();
    g.moveTo(x-w0/2,y0);g.lineTo(x+w0/2,y0);g.lineTo(x+w1/2,y1);g.lineTo(x-w1/2,y1);g.closePath();g.fill();
    g.fillStyle='rgba(255,245,215,.35)';g.fillRect(x-w0/2+3,y1,4,y0-y1);}
  // door + window on tower
  g.fillStyle='#2c243e';rr(g,x-9,base-30,18,30,8);g.fill();
  g.fillStyle='#ffd98a';rr(g,x-6,base-h*0.55,12,16,3);g.fill();
  // gallery + rail + lamp room
  const gy=base-h;
  g.fillStyle='#241e42';rr(g,x-w*0.46,gy-14,w*0.92,16,4);g.fill();
  g.strokeStyle='rgba(255,230,180,.7)';g.lineWidth=2;
  for(let i=0;i<=8;i++){const rx=x-w*0.44+i*w*0.11;g.beginPath();g.moveTo(rx,gy-14);g.lineTo(rx,gy-26);g.stroke()}
  g.beginPath();g.moveTo(x-w*0.44,gy-26);g.lineTo(x+w*0.44,gy-26);g.stroke();
  const lampY=gy-42;
  const beam=g.createLinearGradient(x,lampY,x+340,lampY);
  beam.addColorStop(0,'rgba(255,232,165,.34)');beam.addColorStop(1,'rgba(255,232,165,0)');
  g.fillStyle=beam;g.beginPath();g.moveTo(x,lampY);g.lineTo(x+340,lampY-66);g.lineTo(x+340,lampY+44);g.closePath();g.fill();
  const halo=g.createRadialGradient(x,lampY,2,x,lampY,96);
  halo.addColorStop(0,'rgba(255,228,155,.9)');halo.addColorStop(1,'rgba(255,228,155,0)');
  g.fillStyle=halo;g.fillRect(x-96,lampY-96,192,192);
  g.fillStyle='rgba(255,240,200,.92)';rr(g,x-15,lampY-15,30,30,4);g.fill();
  g.strokeStyle='#241e42';g.lineWidth=3;rr(g,x-15,lampY-15,30,30,4);g.stroke();
  g.beginPath();g.moveTo(x,lampY-15);g.lineTo(x,lampY+15);g.stroke();
  g.fillStyle='#ffe9a8';g.beginPath();g.arc(x,lampY,9,0,7);g.fill();
  g.fillStyle='#2c2a4a';g.beginPath();g.moveTo(x-24,lampY-15);g.lineTo(x,lampY-42);g.lineTo(x+24,lampY-15);g.closePath();g.fill();
  g.strokeStyle='rgba(255,220,170,.6)';g.lineWidth=2.4;g.beginPath();g.moveTo(x-24,lampY-15);g.lineTo(x,lampY-42);g.stroke();
}
function boat(g,x,y,s,hull,sail){
  g.fillStyle='rgba(8,6,26,.45)';g.beginPath();g.ellipse(x,y+s*0.52,s*1.05,s*0.16,0,0,7);g.fill();
  const hg=g.createLinearGradient(x-s,y,x+s,y);
  hg.addColorStop(0,shade(hull,1.25));hg.addColorStop(1,shade(hull,0.55));
  g.fillStyle=hg;g.beginPath();g.moveTo(x-s,y);g.lineTo(x+s,y);g.lineTo(x+s*0.66,y+s*0.46);g.lineTo(x-s*0.66,y+s*0.46);g.closePath();g.fill();
  g.fillStyle='rgba(255,240,210,.85)';g.fillRect(x-s,y-3,s*2,5);
  g.strokeStyle='#2c2138';g.lineWidth=4;g.beginPath();g.moveTo(x,y);g.lineTo(x,y-s*1.65);g.stroke();
  g.strokeStyle='rgba(240,230,210,.5)';g.lineWidth=1.6;
  g.beginPath();g.moveTo(x,y-s*1.65);g.lineTo(x-s*0.92,y);g.moveTo(x,y-s*1.65);g.lineTo(x+s*0.92,y);g.stroke();
  const sg=g.createLinearGradient(x,y-s*1.6,x+s,y);
  sg.addColorStop(0,'#fff6e2');sg.addColorStop(1,'#d9c8a8');
  g.fillStyle=sg;g.beginPath();g.moveTo(x+4,y-s*1.58);g.lineTo(x+4,y-6);
  g.quadraticCurveTo(x+s*0.55,y-s*0.5,x+s*0.88,y-6);g.closePath();g.fill();
  g.fillStyle='rgba(246,240,224,.75)';g.beginPath();g.moveTo(x-4,y-s*1.45);g.lineTo(x-4,y-6);
  g.quadraticCurveTo(x-s*0.45,y-s*0.45,x-s*0.72,y-6);g.closePath();g.fill();
  g.fillStyle='#c75146';g.beginPath();g.moveTo(x,y-s*1.65);g.lineTo(x+s*0.42,y-s*1.52);g.lineTo(x,y-s*1.4);g.closePath();g.fill();
}
export function tideY(y,h,tide){return y+h*(0.90-Math.min(22,tide)*0.0135)}
export function scene(g,x,y,w,h,hue,tide){
  g.save();rr(g,x,y,w,h,14);g.clip();
  const r=rng(41+hue);
  // BACKGROUND: dusk sky, painted cloud bands, stars, moon
  const gr=g.createLinearGradient(0,y,0,y+h);
  gr.addColorStop(0,'#141a44');gr.addColorStop(0.30,'#41336c');gr.addColorStop(0.52,'#9c4a52');
  gr.addColorStop(0.66,'#e8935a');gr.addColorStop(0.76,'#7a5a63');gr.addColorStop(1,'#23405e');
  g.fillStyle=gr;g.fillRect(x,y,w,h);
  for(let i=0;i<7;i++){const cy=y+h*(0.06+i*0.075),cw=w*(0.34+r()*0.4),cx=x+r()*w*0.7;
    g.fillStyle=i<3?'rgba(70,58,120,.5)':'rgba(232,150,110,.34)';
    for(let k=0;k<5;k++){g.beginPath();g.ellipse(cx+k*cw/5,cy+Math.sin(k*1.4)*5,cw/4.4,9+r()*7,0,0,7);g.fill()}}
  dabs(g,r,x,y,w,h*0.55,80,['#6a5a9e','#e8a06a','#3a3a72','#c97a5a']);
  g.fillStyle='#fff3d6';
  for(let i=0;i<90;i++){g.globalAlpha=0.15+r()*0.8;g.fillRect(x+r()*w,y+r()*h*0.32,2,2)}
  g.globalAlpha=1;
  const mx=x+w*0.87,my=y+h*0.12;
  const halo=g.createRadialGradient(mx,my,4,mx,my,80);
  halo.addColorStop(0,'rgba(255,230,170,.55)');halo.addColorStop(1,'rgba(255,230,170,0)');
  g.fillStyle=halo;g.fillRect(mx-80,my-80,160,160);
  g.fillStyle='#f7e3ac';g.beginPath();g.arc(mx,my,26,0,7);g.fill();
  g.fillStyle='rgba(35,32,80,.92)';g.beginPath();g.arc(mx+13,my-8,22,0,7);g.fill();
  // far hills + distant town silhouette with pin windows, mist band
  g.fillStyle='#2b2760';g.beginPath();g.moveTo(x,y+h*0.54);
  for(let i=0;i<=8;i++)g.lineTo(x+w*i/8,y+h*(0.40+0.07*Math.sin(i*1.7+hue)));
  g.lineTo(x+w,y+h*0.54);g.closePath();g.fill();
  g.fillStyle='#241f52';
  for(let i=0;i<26;i++){const bx=x+r()*w,bh=14+r()*30;g.fillRect(bx,y+h*0.54-bh,16+r()*20,bh)}
  g.fillStyle='rgba(255,214,140,.85)';
  for(let i=0;i<70;i++)g.fillRect(x+r()*w,y+h*(0.47+r()*0.06),2.4,3);
  const mist=g.createLinearGradient(0,y+h*0.50,0,y+h*0.60);
  mist.addColorStop(0,'rgba(200,190,230,0)');mist.addColorStop(0.5,'rgba(200,190,230,.20)');mist.addColorStop(1,'rgba(200,190,230,0)');
  g.fillStyle=mist;g.fillRect(x,y+h*0.50,w,h*0.10);
  const quay=y+h*0.70;
  const walls=['#8e5a6e','#6e6a9e','#a66a4e','#5e7a8e','#96704e','#7a5a8e','#b07a5a'];
  const roofs=['#3a2f56','#5a3448','#2f4460','#6e3a34','#43355e'];
  // MID-BACK row: smaller, muted (atmospheric depth)
  let hx=x+w*0.13;
  for(let i=0;hx<x+w-30;i++){
    const hw=52+r()*34,hh=h*(0.15+r()*0.09);
    g.globalAlpha=0.82;
    house(g,hx,quay-34,hw,hh,shade(walls[(i+hue+3)%walls.length],0.8),roofs[(i+hue)%roofs.length],r,0.6);
    g.globalAlpha=1;hx+=hw+10+r()*14;
  }
  // MID-FRONT row: larger saturated houses with side faces
  hx=x+w*0.155;
  for(let i=0;hx<x+w-56;i++){
    const hw=76+r()*44,hh=h*(0.23+r()*0.14);
    house(g,hx,quay,hw,hh,walls[(i+hue)%walls.length],roofs[(i*2+hue)%roofs.length],r,1);
    hx+=hw+16+r()*12;
  }
  // boats moored at quay edge (mid depth)
  boat(g,x+w*0.46,quay+4,36,'#7a3b34');
  boat(g,x+w*0.78,quay+6,30,'#33506e');
  // HERO lighthouse, foreground left, overlapping town
  lighthouse(g,x+w*0.085,quay+26,h*0.50);
  // string lights: lighthouse -> across town, two sagging rows
  for(const [y0,sag] of [[0.26,0.085],[0.37,0.065]]){
    g.strokeStyle='rgba(255,220,150,.5)';g.lineWidth=2;g.beginPath();
    g.moveTo(x+w*0.085,y+h*y0);g.quadraticCurveTo(x+w*0.55,y+h*(y0+sag*2),x+w,y+h*(y0-0.03));g.stroke();
    for(let i=0;i<=20;i++){const t=i/20,bx=x+w*(0.085+0.915*t),
      by=y+h*(y0+sag*2*2*t*(1-t)-0.03*t);
      const c=['#ffd98a','#ff9d7a','#9fe8f2'][i%3];
      g.fillStyle=c;g.globalAlpha=0.32;g.beginPath();g.arc(bx,by+8,9,0,7);g.fill();g.globalAlpha=1;
      g.beginPath();g.arc(bx,by+8,3.8,0,7);g.fill();
      g.fillStyle='rgba(255,255,255,.85)';g.beginPath();g.arc(bx-1,by+6.6,1.3,0,7);g.fill()}
  }
  // FOREGROUND quay: perspective planks converging, edge stones, puddles, bollards
  const qg=g.createLinearGradient(0,quay,0,y+h);
  qg.addColorStop(0,'#96684c');qg.addColorStop(0.45,'#744e3c');qg.addColorStop(1,'#453040');
  g.fillStyle=qg;g.fillRect(x,quay,w,y+h-quay);
  const vpx=x+w*0.52;
  g.strokeStyle='rgba(28,16,22,.55)';g.lineWidth=2.2;
  for(let i=0;i<=14;i++){g.beginPath();g.moveTo(x+w*i/14,quay);g.lineTo(vpx+(x+w*i/14-vpx)*1.9,y+h);g.stroke()}
  for(let i=0;i<8;i++){const t=i/8,py=quay+(y+h-quay)*t*t*0.92+6;
    g.strokeStyle=`rgba(28,16,22,${0.3+t*0.35})`;g.lineWidth=1.6+t*2.4;
    g.beginPath();g.moveTo(x,py);g.lineTo(x+w,py);g.stroke()}
  dabs(g,r,x,quay,w,h*0.3,55,['#b08258','#5a3e34','#c98a5a'],0.13);
  // edge stones along quay lip
  for(let i=0;i<16;i++){g.fillStyle=i%2?'#6e6274':'#7e7284';
    rr(g,x+i*w/16+2,quay-2,w/16-4,12,4);g.fill();
    g.fillStyle='rgba(255,235,200,.28)';g.fillRect(x+i*w/16+2,quay-2,w/16-4,3)}
  // puddle reflections of house lights
  for(let i=0;i<7;i++){const px=x+w*(0.16+i*0.13)+r()*22,py=quay+22+r()*(h*0.2);
    const pg=g.createRadialGradient(px,py,2,px,py,44);
    pg.addColorStop(0,'rgba(255,205,130,.34)');pg.addColorStop(1,'rgba(255,205,130,0)');
    g.fillStyle=pg;g.save();g.translate(px,py);g.scale(1.5,0.42);g.translate(-px,-py);
    g.beginPath();g.arc(px,py,44,0,7);g.fill();g.restore()}
  // bollards + rope swags in foreground
  for(let i=0;i<5;i++){const bx=x+w*(0.22+i*0.19),by=quay+16+i*3;
    g.fillStyle='rgba(8,6,26,.5)';g.beginPath();g.ellipse(bx,by+16,17,5,0,0,7);g.fill();
    const bg2=g.createLinearGradient(bx-9,0,bx+9,0);
    bg2.addColorStop(0,'#4c5878');bg2.addColorStop(0.4,'#2c3454');bg2.addColorStop(1,'#171d38');
    g.fillStyle=bg2;rr(g,bx-9,by-14,18,30,7);g.fill();
    g.fillStyle='#5e6c94';g.beginPath();g.ellipse(bx,by-14,10,4.4,0,0,7);g.fill();
    if(i<4){g.strokeStyle='rgba(216,190,150,.8)';g.lineWidth=3.4;g.beginPath();
      g.moveTo(bx+8,by-8);g.quadraticCurveTo(bx+w*0.095,by+16,bx+w*0.19-8,by-5);g.stroke()}}
  // foreground framing props: crate stack right corner, barrel left (depth anchors)
  g.fillStyle='rgba(8,6,26,.5)';g.beginPath();g.ellipse(x+w-52,y+h-6,74,13,0,0,7);g.fill();
  const crate=(cx,cy,s,col)=>{g.fillStyle=shade(col,0.55);g.beginPath();
    g.moveTo(cx+s,cy-s);g.lineTo(cx+s+15,cy-s-11);g.lineTo(cx+s+15,cy-11);g.lineTo(cx+s,cy);g.closePath();g.fill();
    g.fillStyle=shade(col,1.3);g.beginPath();
    g.moveTo(cx-s,cy-s);g.lineTo(cx-s+15,cy-s-11);g.lineTo(cx+s+15,cy-s-11);g.lineTo(cx+s,cy-s);g.closePath();g.fill();
    const cg=g.createLinearGradient(cx-s,cy-s,cx+s,cy);
    cg.addColorStop(0,shade(col,1.12));cg.addColorStop(1,shade(col,0.78));
    g.fillStyle=cg;g.fillRect(cx-s,cy-s,s*2,s);
    g.strokeStyle='rgba(30,18,16,.65)';g.lineWidth=3;g.strokeRect(cx-s,cy-s,s*2,s);
    g.beginPath();g.moveTo(cx-s,cy-s);g.lineTo(cx+s,cy);g.moveTo(cx+s,cy-s);g.lineTo(cx-s,cy);g.stroke()};
  crate(x+w-78,y+h-8,44,'#9a6a42');crate(x+w-70,y+h-92,34,'#7e5a8e');
  const bgrad=g.createLinearGradient(x+6,0,x+66,0);
  bgrad.addColorStop(0,'#a8744c');bgrad.addColorStop(0.45,'#7c5234');bgrad.addColorStop(1,'#4c3020');
  g.fillStyle='rgba(8,6,26,.5)';g.beginPath();g.ellipse(x+38,y+h-4,40,9,0,0,7);g.fill();
  g.fillStyle=bgrad;g.beginPath();g.ellipse(x+38,y+h-44,30,44,0,0,7);g.fill();
  g.fillStyle='#c99a68';g.beginPath();g.ellipse(x+38,y+h-86,25,8,0,0,7);g.fill();
  g.strokeStyle='rgba(24,16,20,.7)';g.lineWidth=4;
  for(const off of[-64,-44,-24]){g.beginPath();g.ellipse(x+38,y+h+off,29,9,0,0.15,Math.PI-0.15);g.stroke()}
  // warm grade + vignette
  const vg=g.createRadialGradient(x+w/2,y+h/2,h*0.42,x+w/2,y+h/2,h*0.95);
  vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(8,6,30,.42)');
  g.fillStyle=vg;g.fillRect(x,y,w,h);
  g.restore();
  g.strokeStyle='rgba(255,217,138,.8)';g.lineWidth=3;rr(g,x,y,w,h,14);g.stroke();
}
// Water OVER objects: tide drowns low rows, foam crest, reflection columns.
export function tideOverlay(g,x,y,w,h,tide){
  const ty=tideY(y,h,tide);
  g.save();rr(g,x,y,w,h,14);g.clip();
  const gr=g.createLinearGradient(0,ty,0,y+h);
  gr.addColorStop(0,'rgba(84,186,218,.52)');gr.addColorStop(0.22,'rgba(40,116,168,.74)');gr.addColorStop(1,'rgba(12,40,82,.94)');
  g.fillStyle=gr;g.beginPath();g.moveTo(x,ty);
  for(let px=0;px<=w;px+=10)g.lineTo(x+px,ty+Math.sin(px/24+tide*1.3)*4.5+Math.sin(px/57)*2.5);
  g.lineTo(x+w,y+h);g.lineTo(x,y+h);g.closePath();g.fill();
  const r=rng(99+tide*7);
  // reflection columns under lights (vertical wavy streaks)
  for(let i=0;i<16;i++){const cx=x+w*(0.08+i*0.058)+r()*14;
    for(let k=0;k<9;k++){const sy=ty+10+k*((y+h-ty-16)/9)+r()*5;
      g.strokeStyle=`rgba(255,${186+(r()*54)|0},128,${0.5-k*0.045})`;g.lineWidth=3-k*0.22;
      const len=10+r()*26-k*1.4,sx=cx+(r()-0.5)*14;
      g.beginPath();g.moveTo(sx-len/2,sy);g.lineTo(sx+len/2,sy);g.stroke()}}
  // foam crest: thick broken white line + blobs + spray
  for(const [off,alpha,lw] of [[0,0.98,5],[15,0.45,3.4],[34,0.28,3],[58,0.16,2.6]]){
    g.strokeStyle=`rgba(216,250,255,${alpha})`;g.lineWidth=lw;g.beginPath();
    for(let px=0;px<=w;px+=10){const py=ty+off+Math.sin(px/24+tide*1.3+off)*4.5;px===0?g.moveTo(x+px,py):g.lineTo(x+px,py)}
    g.stroke();}
  g.fillStyle='rgba(235,253,255,.9)';
  for(let i=0;i<40;i++){const bx=x+r()*w,by=ty-2+r()*13;
    g.beginPath();g.ellipse(bx,by,6+r()*16,2.6+r()*3.6,0,0,7);g.fill()}
  for(let i=0;i<26;i++){g.globalAlpha=0.3+r()*0.6;g.beginPath();
    g.arc(x+r()*w,ty-4-r()*12,1.2+r()*2.6,0,7);g.fill()}
  g.globalAlpha=1;
  // bubbles from drowned rows
  for(let i=0;i<44;i++){const bx=x+r()*w,by=ty+14+r()*Math.max(12,(y+h-ty-22));
    g.globalAlpha=0.22+r()*0.55;g.strokeStyle='#c9f4ff';g.lineWidth=1.7;
    g.beginPath();g.arc(bx,by,2+r()*5,0,7);g.stroke();
    g.fillStyle='rgba(255,255,255,.8)';g.beginPath();g.arc(bx-1.4,by-1.6,1.1,0,7);g.fill()}
  g.globalAlpha=1;
  // tide gauge 22 steps
  const gx=x+w-30,gt=y+64,gb=y+h-18;
  g.fillStyle='rgba(8,14,36,.82)';rr(g,gx-6,gt-26,34,gb-gt+40,9);g.fill();
  g.strokeStyle='rgba(159,232,242,.75)';g.lineWidth=2;rr(g,gx-6,gt-26,34,gb-gt+40,9);g.stroke();
  text(g,'TIDE',gx+11,gt-13,13,'#9fe8f2','center',900);
  for(let i=0;i<22;i++){const sy=gb-(gb-gt)*i/22;
    g.fillStyle=i<tide?'#57c4d8':'rgba(120,160,190,.30)';rr(g,gx,sy-7,22,6,3);g.fill()}
  g.fillStyle='#ffd23e';g.beginPath();
  const ay=Math.max(gt,Math.min(gb,ty));
  g.moveTo(gx-17,ay);g.lineTo(gx-4,ay-9);g.lineTo(gx-4,ay+9);g.closePath();g.fill();
  g.restore();
}
export function glyph(g,o,px,py,unit){
  if(o.gone)return;
  const s=unit*o.s;g.save();g.translate(px,py);g.rotate(o.tilt||0);g.scale(o.flip||1,1);
  if(o.faded)g.globalAlpha=0.38;
  // soft contact shadow + warm rim: toy-piece feel, not flat icon
  g.fillStyle='rgba(10,6,30,.5)';g.beginPath();g.ellipse(s*0.14,s*0.6,s*0.66,s*0.19,0,0,7);g.fill();
  g.fillStyle='rgba(255,214,150,.16)';g.beginPath();g.ellipse(-s*0.1,s*0.52,s*0.5,s*0.13,0,0,7);g.fill();
  const c=o.c,c2=o.c2;
  g.lineWidth=Math.max(2,s*0.09);g.strokeStyle='rgba(20,16,40,.85)';
  const box=(bx,by,bw,bh,col)=>{g.fillStyle=col;rr(g,bx,by,bw,bh,5);g.fill();g.stroke();
    g.fillStyle='rgba(255,242,210,.30)';rr(g,bx,by,bw,bh*0.30,5);g.fill();
    g.fillStyle='rgba(12,10,40,.22)';g.fillRect(bx,by+bh*0.74,bw,bh*0.26)};
  switch(o.thing){
    case 'crate': box(-s*.5,-s*.5,s,s,c);g.beginPath();g.moveTo(-s*.5,-s*.5);g.lineTo(s*.5,s*.5);g.moveTo(s*.5,-s*.5);g.lineTo(-s*.5,s*.5);g.stroke();break;
    case 'barrel': box(-s*.42,-s*.55,s*.84,s*1.1,c);g.fillStyle=c2;g.fillRect(-s*.42,-s*.18,s*.84,s*.16);g.fillRect(-s*.42,s*.22,s*.84,s*.16);break;
    case 'buoy': g.fillStyle=c;g.beginPath();g.moveTo(0,-s*.65);g.lineTo(s*.45,s*.45);g.lineTo(-s*.45,s*.45);g.closePath();g.fill();g.stroke();g.fillStyle='#fff';g.fillRect(-s*.28,-s*.05,s*.56,s*.2);g.fillStyle='rgba(255,242,210,.4)';g.beginPath();g.moveTo(0,-s*.65);g.lineTo(s*.1,s*.45);g.lineTo(-s*.2,s*.45);g.closePath();g.fill();break;
    case 'pot': box(-s*.48,-s*.3,s*.96,s*.75,c);box(-s*.55,-s*.5,s*1.1,s*.24,c2);
      g.strokeStyle='rgba(20,16,40,.6)';g.lineWidth=2;for(let i=-1;i<=1;i++){g.beginPath();g.moveTo(i*s*.3,-s*.3);g.lineTo(i*s*.3,s*.45);g.stroke()}break;
    case 'bottle': box(-s*.26,-s*.15,s*.52,s*.7,c);box(-s*.13,-s*.62,s*.26,s*.5,c);g.fillStyle='#fff';g.fillRect(-s*.26,s*.05,s*.52,s*.24);break;
    case 'fish': g.fillStyle=c;g.beginPath();g.ellipse(0,0,s*.58,s*.3,0,0,7);g.fill();g.stroke();g.beginPath();g.moveTo(s*.5,0);g.lineTo(s*.85,-s*.35);g.lineTo(s*.85,s*.35);g.closePath();g.fill();g.fillStyle='rgba(255,242,210,.45)';g.beginPath();g.ellipse(-s*.1,-s*.12,s*.4,s*.13,-0.2,0,7);g.fill();g.fillStyle='#141028';g.beginPath();g.arc(-s*.32,-s*.06,s*.07,0,7);g.fill();break;
    case 'boot': g.fillStyle=c;g.beginPath();g.moveTo(-s*.25,-s*.6);g.lineTo(s*.2,-s*.6);g.lineTo(s*.2,s*.2);g.lineTo(s*.6,s*.45);g.lineTo(-s*.25,s*.45);g.closePath();g.fill();g.stroke();break;
    case 'anchor': g.strokeStyle=c;g.lineWidth=s*.16;g.beginPath();g.moveTo(0,-s*.6);g.lineTo(0,s*.45);g.moveTo(-s*.4,-s*.25);g.lineTo(s*.4,-s*.25);g.stroke();g.beginPath();g.arc(0,s*.1,s*.48,0.3,Math.PI-0.3);g.stroke();break;
    case 'wheel': g.strokeStyle=c;g.lineWidth=s*.13;g.beginPath();g.arc(0,0,s*.5,0,7);g.stroke();for(let i=0;i<6;i++){const a=i*Math.PI/3;g.beginPath();g.moveTo(0,0);g.lineTo(Math.cos(a)*s*.62,Math.sin(a)*s*.62);g.stroke()}break;
    case 'bell': g.fillStyle=c;g.beginPath();g.arc(0,s*.05,s*.5,Math.PI,0);g.lineTo(s*.55,s*.45);g.lineTo(-s*.55,s*.45);g.closePath();g.fill();g.stroke();g.fillStyle='rgba(255,242,210,.5)';g.beginPath();g.ellipse(-s*.18,-s*.18,s*.16,s*.3,0.4,0,7);g.fill();g.beginPath();g.arc(0,s*.58,s*.13,0,7);g.fillStyle=c;g.fill();break;
    case 'hat': g.fillStyle=c;g.beginPath();g.ellipse(0,s*.25,s*.65,s*.2,0,0,7);g.fill();g.stroke();box(-s*.36,-s*.42,s*.72,s*.68,c);g.fillStyle=c2;g.fillRect(-s*.36,s*.02,s*.72,s*.18);break;
    case 'umbrella': g.fillStyle=c;g.beginPath();g.arc(0,s*.1,s*.65,Math.PI,0);g.closePath();g.fill();g.stroke();
      g.strokeStyle='rgba(255,255,255,.55)';g.lineWidth=2;for(let i=-2;i<=2;i++){g.beginPath();g.moveTo(0,-s*.52);g.lineTo(i*s*.3,s*.1);g.stroke()}
      g.strokeStyle='#f6f0e0';g.lineWidth=s*.09;g.beginPath();g.moveTo(0,-s*.55);g.lineTo(0,s*.6);g.stroke();break;
    case 'key': g.strokeStyle=c;g.lineWidth=s*.15;g.beginPath();g.arc(-s*.3,-s*.25,s*.3,0,7);g.stroke();g.beginPath();g.moveTo(-s*.1,-s*.05);g.lineTo(s*.55,s*.55);g.moveTo(s*.3,s*.3);g.lineTo(s*.55,s*.18);g.moveTo(s*.45,s*.45);g.lineTo(s*.68,s*.32);g.stroke();break;
    case 'flower': for(let i=0;i<6;i++){const a=i*Math.PI/3;g.fillStyle=c;g.beginPath();g.ellipse(Math.cos(a)*s*.3,Math.sin(a)*s*.3-s*.15,s*.24,s*.15,a,0,7);g.fill()}g.fillStyle='#f4d35e';g.beginPath();g.arc(0,-s*.15,s*.18,0,7);g.fill();g.strokeStyle='#4fb286';g.lineWidth=s*.1;g.beginPath();g.moveTo(0,0);g.lineTo(0,s*.6);g.stroke();break;
    case 'gull': g.strokeStyle='#f6f0e0';g.lineWidth=s*.13;g.beginPath();g.arc(-s*.32,0,s*.34,Math.PI*1.15,Math.PI*1.95);g.stroke();g.beginPath();g.arc(s*.32,0,s*.34,Math.PI*1.05,Math.PI*1.85);g.stroke();g.fillStyle=c;g.beginPath();g.arc(0,s*.08,s*.14,0,7);g.fill();break;
    case 'flag': g.strokeStyle='#f6f0e0';g.lineWidth=s*.09;g.beginPath();g.moveTo(-s*.4,-s*.65);g.lineTo(-s*.4,s*.65);g.stroke();g.fillStyle=c;g.beginPath();g.moveTo(-s*.4,-s*.65);g.quadraticCurveTo(s*.1,-s*.55,s*.6,-s*.4);g.quadraticCurveTo(s*.1,-s*.28,-s*.4,-s*.12);g.closePath();g.fill();g.stroke();break;
    case 'lamp': {const halo=g.createRadialGradient(0,0,2,0,0,s*1.15);halo.addColorStop(0,'rgba(255,224,150,.55)');halo.addColorStop(1,'rgba(255,224,150,0)');g.fillStyle=halo;g.fillRect(-s*1.15,-s*1.15,s*2.3,s*2.3);
      box(-s*.34,-s*.45,s*.68,s*.95,c);g.fillStyle='#ffe9a8';g.beginPath();g.arc(0,0,s*.24,0,7);g.fill();box(-s*.45,-s*.62,s*.9,s*.18,c2);break}
    case 'rope': g.strokeStyle=c;g.lineWidth=s*.14;for(let i=0;i<3;i++){g.beginPath();g.arc(0,0,s*(.48-i*.15),0,7);g.stroke()}break;
    case 'net': g.strokeStyle=c;g.lineWidth=2;for(let i=-2;i<=2;i++){g.beginPath();g.moveTo(i*s*.24,-s*.55);g.lineTo(i*s*.24,s*.55);g.stroke();g.beginPath();g.moveTo(-s*.55,i*s*.24);g.lineTo(s*.55,i*s*.24);g.stroke()}break;
    case 'sign': box(-s*.62,-s*.5,s*1.24,s*.62,c);g.fillStyle='#fff';g.font=`800 ${s*.42}px Georgia`;g.textAlign='center';g.fillText('~',0,-s*.08);box(-s*.08,s*.12,s*.16,s*.5,c2);break;
    case 'cat': g.fillStyle=c;g.beginPath();g.ellipse(0,s*.18,s*.42,s*.34,0,0,7);g.fill();g.beginPath();g.arc(-s*.28,-s*.25,s*.3,0,7);g.fill();g.beginPath();g.moveTo(-s*.52,-s*.42);g.lineTo(-s*.45,-s*.72);g.lineTo(-s*.28,-s*.5);g.moveTo(-s*.12,-s*.5);g.lineTo(-s*.02,-s*.74);g.lineTo(s*.02,-s*.42);g.fill();g.strokeStyle=c;g.lineWidth=s*.13;g.beginPath();g.arc(s*.5,s*.1,s*.32,-0.6,1.8);g.stroke();g.fillStyle='#141028';g.beginPath();g.arc(-s*.38,-s*.28,s*.05,0,7);g.arc(-s*.18,-s*.28,s*.05,0,7);g.fill();break;
    case 'boat': g.fillStyle=c;g.beginPath();g.moveTo(-s*.65,s*.1);g.lineTo(s*.65,s*.1);g.lineTo(s*.4,s*.55);g.lineTo(-s*.4,s*.55);g.closePath();g.fill();g.stroke();g.fillStyle='#f6f0e0';g.beginPath();g.moveTo(0,-s*.65);g.lineTo(0,s*.05);g.lineTo(s*.45,s*.05);g.closePath();g.fill();g.stroke();break;
    case 'shell': g.fillStyle=c;g.beginPath();g.arc(0,s*.25,s*.52,Math.PI,0);g.closePath();g.fill();g.stroke();g.strokeStyle=c2;for(let i=-2;i<=2;i++){g.beginPath();g.moveTo(0,s*.25);g.lineTo(i*s*.24,-s*.22);g.stroke()}break;
    case 'star': g.fillStyle=c;g.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rad=i%2?s*.26:s*.6;g.lineTo(Math.cos(a)*rad,Math.sin(a)*rad)}g.closePath();g.fill();g.stroke();
      g.fillStyle='rgba(255,242,210,.45)';g.beginPath();g.arc(-s*.12,-s*.14,s*.16,0,7);g.fill();break;
    default: box(-s*.45,-s*.45,s*.9,s*.9,c);
  }
  if(o.stripe){g.fillStyle='#ffffff';g.fillRect(-s*.55,-s*.09,s*1.1,s*.18)}
  if(o.dot){g.fillStyle='#ffffff';g.beginPath();g.arc(s*.34,-s*.4,s*.17,0,7);g.fill();g.stroke()}
  g.restore();
  if(o.twin)glyph(g,{...o,twin:false,s:o.s*0.62},px+unit*0.85,py+unit*0.3,unit);
}
export function marker(g,x,y,n){
  g.strokeStyle='rgba(255,210,62,.35)';g.lineWidth=10;g.beginPath();g.arc(x,y,27,0,7);g.stroke();
  g.strokeStyle='#ffd23e';g.lineWidth=4.6;g.beginPath();g.arc(x,y,27,0,7);g.stroke();
  g.fillStyle='#ffd23e';g.beginPath();g.arc(x+21,y-21,13,0,7);g.fill();
  text(g,String(n),x+21,y-20,16,'#221a08','center',900);
}
export function loupe(g,x,y,label){
  g.fillStyle='rgba(180,240,255,.12)';g.beginPath();g.arc(x,y,80,0,7);g.fill();
  g.strokeStyle='rgba(255,255,255,.5)';g.lineWidth=3;g.beginPath();g.arc(x-30,y-38,54,Math.PI*0.9,Math.PI*1.5);g.stroke();
  g.strokeStyle='#ffd23e';g.lineWidth=8;g.beginPath();g.arc(x,y,80,0,7);g.stroke();
  g.lineCap='round';g.beginPath();g.moveTo(x+57,y+57);g.lineTo(x+108,y+108);g.stroke();g.lineCap='butt';
  g.fillStyle='rgba(10,14,38,.88)';rr(g,x-62,y-126,124,38,9);g.fill();
  g.strokeStyle='#ffd23e';g.lineWidth=2;rr(g,x-62,y-126,124,38,9);g.stroke();
  text(g,label,x,y-106,22,'#ffd23e','center',900);
}
