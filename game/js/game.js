// SALTWICK v4: order-of-taking under a rising tide + name the tide-thief
// + bank-or-push pot. 1 FOUND = TIDE +1 STEP. Clues in found differences
// point at one of four harbourmasters; stamp the right one before it drowns.
import {makeScene,mutated,HARBOURS,PER,SUSPECTS,clueTally} from './data.js';
import {scene,glyph,marker,rr,text,tideOverlay,loupe} from './paint.js';
const cv=document.getElementById('c'),g=cv.getContext('2d');
const q=new URLSearchParams(location.search);
const shot=+(q.get('shot')||0);
let idx=shot? [0,5,11,20][shot-1] : 0;
let sc=makeScene(idx),found=0,score=1480,combo=2,mode='STORY',hintId=-1,lens=null,msg='';
let pot=340,stamped=-1,uv=true;
const PANEL={y:78,h:468,w:604,x1:24,x2:652};
function diffOf(id){return sc.diffs.find(d=>d.id===id)}
function reset(i,prefound=0){idx=((i%HARBOURS)+HARBOURS)%HARBOURS;sc=makeScene(idx);found=0;hintId=-1;stamped=-1;pot=340;
  sc.diffs.forEach((d,k)=>{d.found=k<prefound;if(d.found)found++});draw()}
function pos(o,panelX){return[panelX+o.x*PANEL.w,PANEL.y+o.y*PANEL.h]}
function uvBeam(panelX){
  if(!uv)return;
  const x=panelX+PANEL.w-168,y=PANEL.y+PANEL.h-118;
  const beam=g.createLinearGradient(x+86,y-118,x,y);
  beam.addColorStop(0,'rgba(178,120,255,.42)');beam.addColorStop(1,'rgba(178,120,255,.05)');
  g.fillStyle=beam;g.beginPath();g.moveTo(x+86,y-118);g.lineTo(x-58,y+34);g.lineTo(x+58,y+34);g.closePath();g.fill();
  // glowing handprint the UV reveals on the quay
  g.save();g.shadowColor='#c9a0ff';g.shadowBlur=16;g.fillStyle='rgba(216,180,255,.95)';
  g.beginPath();g.ellipse(x,y+8,17,20,0,0,7);g.fill();
  for(let i=0;i<4;i++){g.beginPath();g.ellipse(x-15+i*10,y-18-(i===1||i===2?7:0),4.6,11,(i-1.5)*0.16,0,7);g.fill()}
  g.beginPath();g.ellipse(x+21,y+2,4.6,10,0.7,0,7);g.fill();g.restore();
  g.fillStyle='rgba(46,20,84,.92)';rr(g,x-52,y+38,104,30,8);g.fill();
  g.strokeStyle='#c9a0ff';g.lineWidth=2;rr(g,x-52,y+38,104,30,8);g.stroke();
  text(g,'UV CLUE',x,y+54,19,'#e6d4ff','center',900);
}
function drawPanel(panelX,after,label){
  scene(g,panelX,PANEL.y,PANEL.w,PANEL.h,sc.hue,after?found:0);
  for(const o of sc.objs){
    const d=diffOf(o.id),v=after?mutated(o,d):o,[px,py]=pos(o,panelX);
    glyph(g,v,px,py,36);
  }
  tideOverlay(g,panelX,PANEL.y,PANEL.w,PANEL.h,after?found:0);
  if(after)uvBeam(panelX);
  let n=0;
  for(const d of sc.diffs){if(!d.found)continue;n++;const o=sc.objs[d.id],[px,py]=pos(o,panelX);marker(g,px,py,n)}
  if(hintId>=0){const o=sc.objs[hintId],[px,py]=pos(o,panelX);g.strokeStyle='#7df0ff';g.lineWidth=4;g.setLineDash([8,7]);g.beginPath();g.arc(px,py,42,0,7);g.stroke();g.setLineDash([])}
  g.fillStyle='rgba(10,12,34,.82)';rr(g,panelX+72,PANEL.y+12,after?300:210,40,10);g.fill();
  text(g,label,panelX+86,PANEL.y+33,22,'#ffe9a8');
  if(lens){const rel=[lens[0]-PANEL.x2,lens[1]-PANEL.y];loupe(g,panelX+rel[0],PANEL.y+rel[1],'LENS ×1.9')}
}
function suspectFace(s,x,y,r){
  g.fillStyle=s.coat;g.beginPath();g.arc(x,y+r*0.95,r*0.92,Math.PI,0);g.fill();
  g.fillStyle=s.skin;g.beginPath();g.arc(x,y,r*0.72,0,7);g.fill();
  g.fillStyle=s.hat;g.beginPath();g.arc(x,y-r*0.34,r*0.78,Math.PI,0);g.fill();
  g.fillRect(x-r*0.95,y-r*0.40,r*1.9,r*0.20);
  g.fillStyle='#241c2e';
  g.beginPath();g.arc(x-r*0.26,y+r*0.02,r*0.09,0,7);g.fill();
  g.beginPath();g.arc(x+r*0.26,y+r*0.02,r*0.09,0,7);g.fill();
  g.strokeStyle='#241c2e';g.lineWidth=2.4;g.beginPath();g.arc(x,y+r*0.34,r*0.26,0.25,Math.PI-0.25);g.stroke();
}
function draw(){
  const bg=g.createLinearGradient(0,0,0,800);bg.addColorStop(0,'#141a3e');bg.addColorStop(1,'#0c2a3a');
  g.fillStyle=bg;g.fillRect(0,0,1280,800);
  text(g,'SALTWICK',24,34,34,'#ffe9a8');
  text(g,'THE HARBOUR DROWNS UPWARD',24,62,15,'#9fd8e8');
  g.fillStyle='rgba(255,210,62,.14)';rr(g,330,8,620,58,12);g.fill();g.strokeStyle='#ffd23e';g.lineWidth=2;rr(g,330,8,620,58,12);g.stroke();
  text(g,'1 FOUND = TIDE +1 STEP',640,38,48,'#ffd23e','center',900);
  text(g,`SCORE ${score.toLocaleString()}`,1256,28,24,'#ffffff','right');
  text(g,`COMBO ×${combo} · TIDE ${found}/22`,1256,56,18,'#9fe8f2','right');
  drawPanel(PANEL.x1,false,'LOW TIDE · BEFORE');
  drawPanel(PANEL.x2,true,`HIGH TIDE · ${found}/${PER} FOUND · ${PER-found} STILL DRY`);
  // --- leap strip: dilemma | stamp the tide-thief | bank-or-push pot ---
  const sy=558,sh=132;
  g.fillStyle='rgba(16,20,48,.94)';rr(g,24,sy,452,sh,14);g.fill();g.strokeStyle='#e8935a';g.lineWidth=2;rr(g,24,sy,452,sh,14);g.stroke();
  text(g,'TAKE THE BUOY +90 NOW',44,sy+34,31,'#ffd23e');
  text(g,'Loser: 3 crab pots drown −150',44,sy+72,23,'#f6f0e0');
  text(g,'WAIT · combo +140 each',44,sy+104,23,'#9fe8f2');
  // suspects
  g.fillStyle='rgba(24,16,52,.96)';rr(g,488,sy,500,sh,14);g.fill();g.strokeStyle='#c9a0ff';g.lineWidth=2;rr(g,488,sy,500,sh,14);g.stroke();
  text(g,'WHO RAISED THE TIDE? STAMP 1',738,sy+24,25,'#e6d4ff','center',900);
  const tally=clueTally(sc),lead=Math.max(...tally);
  SUSPECTS.forEach((s,i)=>{
    const x=500+i*122;
    const hot=tally[i]===lead&&lead>0;
    g.fillStyle=hot?'rgba(255,210,62,.20)':'rgba(40,44,84,.9)';rr(g,x,sy+40,112,84,10);g.fill();
    g.strokeStyle=stamped===i?'#ff5a5a':hot?'#ffd23e':'rgba(160,170,220,.5)';g.lineWidth=hot||stamped===i?3:1.6;rr(g,x,sy+40,112,84,10);g.stroke();
    suspectFace(s,x+56,sy+64,17);
    text(g,s.name,x+56,sy+94,17,'#ffffff','center',900);
    text(g,`${tally[i]} CLUE${tally[i]===1?'':'S'}`,x+56,sy+113,15,hot?'#ffd23e':'#bcd9ea','center',900);
    if(stamped===i){g.save();g.translate(x+56,sy+82);g.rotate(-0.24);
      g.strokeStyle='#ff5a5a';g.lineWidth=3;rr(g,-48,-17,96,34,6);g.stroke();
      text(g,'STAMPED',0,1,19,'#ff5a5a','center',900);g.restore()}
  });
  // bank-or-push pot
  g.fillStyle='rgba(14,38,34,.96)';rr(g,1000,sy,256,sh,14);g.fill();g.strokeStyle='#57c4ad';g.lineWidth=2;rr(g,1000,sy,256,sh,14);g.stroke();
  text(g,`POT ${pot}`,1128,sy+30,36,'#7df0c9','center',900);
  g.fillStyle='#57c4ad';rr(g,1014,sy+58,112,52,10);g.fill();
  text(g,`BANK +${pot}`,1070,sy+85,21,'#0c2a24','center',900);
  g.fillStyle='rgba(255,210,62,.16)';rr(g,1134,sy+58,112,52,10);g.fill();g.strokeStyle='#ffd23e';rr(g,1134,sy+58,112,52,10);g.stroke();
  text(g,'PUSH ×3',1190,sy+85,23,'#ffd23e','center',900);
  // footer: harbour + tools + modes
  g.fillStyle='rgba(10,16,38,.9)';rr(g,24,702,1232,80,14);g.fill();
  text(g,msg||`${sc.name} · Harbour ${idx+1}/36 · order is the game`,48,726,22,'#ffe9a8');
  text(g,'36 harbours · 792 differences · 11 kinds · clues name the tide-thief',48,756,18,'#bcd9ea');
  const tools=[['HINT −40',700],['LENS ×1.9',812],['BLINK',924],['UV',1012]];
  for(const[t,x]of tools){const w=t==='UV'?72:104;
    g.fillStyle=t==='UV'&&uv?'rgba(90,50,160,.95)':'rgba(30,60,86,.95)';rr(g,x,716,w,44,10);g.fill();
    g.strokeStyle=t==='UV'?'#c9a0ff':'#57c4ad';g.stroke();text(g,t,x+w/2,739,18,'#e6f4ee','center')}
  const modes=['STORY','TIMED','ZEN'];
  modes.forEach((m,i)=>{const x=1096+i*54;g.fillStyle=m===mode?'#ffd23e':'rgba(40,60,96,.9)';rr(g,x,716,50,44,10);g.fill();
    text(g,m==='STORY'?'STY':m==='TIMED'?'TMD':'ZEN',x+25,739,16,m===mode?'#221a08':'#dfeaf2','center',900)});
}
cv.addEventListener('pointermove',e=>{const r=cv.getBoundingClientRect();lens=[(e.clientX-r.left)*1280/r.width,(e.clientY-r.top)*800/r.height];draw()});
cv.addEventListener('click',e=>{
  const r=cv.getBoundingClientRect(),mx=(e.clientX-r.left)*1280/r.width,my=(e.clientY-r.top)*800/r.height;
  if(my>558&&my<690){
    if(mx<476){score+=90;combo=1;msg='Buoy taken +90 — crab pots are going under. Tide +1.';found=Math.min(22,found+1)}
    else if(mx<988){const i=Math.min(3,Math.max(0,((mx-500)/122)|0));
      if(stamped<0){stamped=i;
        if(i===sc.culprit){score+=500;msg=`${SUSPECTS[i].name} stamped — the tide-thief caught! +500`}
        else{score=Math.max(0,score-200);msg=`Wrong stamp −200. ${SUSPECTS[i].name} is innocent — clues keep coming.`}}}
    else if(mx<1126){score+=pot;msg=`Banked +${pot}. Pot resets — push again for ×3.`;pot=120}
    else{pot*=3;found=Math.min(22,found+1);msg=`Pushed! Pot ${pot}, but the tide rises +1. Bank before it drowns.`}
    draw();return}
  if(my>716&&my<760&&mx>700){
    if(mx<804){score-=40;const d=sc.diffs.find(d=>!d.found);hintId=d?d.id:-1;msg='Hint rings one still-dry difference.'}
    else if(mx<916){msg='Lens ×1.9 follows your mouse on both panels.'}
    else if(mx<1004){msg='Blink: panels swap — watch what changes.';drawPanel(PANEL.x1,true,'HIGH TIDE');drawPanel(PANEL.x2,false,'LOW TIDE');setTimeout(draw,650);return}
    else if(mx<1084){uv=!uv;msg=uv?'UV on — glowing clues show on the quay.':'UV off.'}
    else{mode=['STORY','TIMED','ZEN'][Math.min(2,((mx-1096)/54)|0)]}
    draw();return}
  const panelX=mx<PANEL.x2?PANEL.x1:PANEL.x2;
  let best=null,bd=1e9;
  for(const o of sc.objs){const[px,py]=pos(o,panelX),d=Math.hypot(px-mx,py-my);if(d<bd){bd=d;best=o}}
  if(best&&bd<46){
    const d=diffOf(best.id);
    if(d&&!d.found){d.found=true;found++;score+=100*combo;combo=Math.min(5,combo+1);hintId=-1;
      const clue=d.clue>=0?` Clue points at ${SUSPECTS[d.clue].name}.`:'';
      msg=found>=PER?`Harbour ${idx+1} cleared — next harbour rises.`:`Found: ${d.kind}. Tide step ${found}/22.${clue}`;
      if(found>=PER)setTimeout(()=>reset(idx+1),900);
    }else{score=Math.max(0,score-60);combo=1;msg='Wrong tap −60. The tide does not wait.'}
  }
  draw();
});
addEventListener('keydown',e=>{
  if(e.key==='n'||e.key==='N')reset(idx+1);
  if(e.key==='h'||e.key==='H'){const d=sc.diffs.find(d=>!d.found);hintId=d?d.id:-1;draw()}
  if(e.key==='u'||e.key==='U'){uv=!uv;draw()}
});
if(shot){reset(idx,[9,13,6,18][shot-1]);lens=shot===1?[PANEL.x2+320,PANEL.y+250]:null;draw()}
else reset(0,9);
