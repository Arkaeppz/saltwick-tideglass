// SALTWICK v4: order-of-taking under a rising tide + name the tide-thief
// + bank-or-push pot. 1 FOUND = TIDE +1 STEP. Clues in found differences
// point at one of four harbourmasters; stamp the right one before it drowns.
import {makeScene,mutated,HARBOURS,PER,SUSPECTS,clueTally} from './data.js';
import {scene,glyph,marker,rr,text,tideOverlay,loupe,plate} from './paint.js';
const cv=document.getElementById('c'),g=cv.getContext('2d');
const q=new URLSearchParams(location.search);
const shot=+(q.get('shot')||0);
let idx=shot? [0,5,11,20][shot-1] : 0;
let sc=makeScene(idx),found=0,score=1480,combo=2,mode='STORY',hintId=-1,lens=null,msg='';
let pot=340,stamped=-1,uv=true;
// ---- campaign / daily / achievements / stats (real systems, saved) ----
let overlay=null,wrong=0,hintLevel=0,startAt=Date.now(),lastFoundAt=Date.now(),timeLeft=180,lastTick=Date.now();
let save={unlocked:1,cleared:{},ach:[],daily:''};
try{const raw=localStorage.getItem('saltwick-save');if(raw)save={...save,...JSON.parse(raw)}}catch(e){}
function persist(){try{localStorage.setItem('saltwick-save',JSON.stringify(save))}catch(e){}}
const ACH=[['first','First Dry Harbour','Clear any harbour'],['sharp','Sharp Eye','Clear with 90%+ accuracy'],
 ['thief','Tide-Thief Caught','Stamp the right harbourmaster'],['banker','Banker','Bank a pot of 500+'],
 ['daily','Daily Tide','Clear the daily harbour'],['ten','Ten Harbours Dry','Clear 10 harbours'],
 ['zen','Zen Master','Clear a harbour in ZEN'],['swift','Swift Lantern','Clear in under 3:00']];
function award(id){if(!save.ach.includes(id)){save.ach.push(id);persist();
  const a=ACH.find(a=>a[0]===id);if(a)msg=`Achievement: ${a[1]} — ${a[2]}`}}
function dailyIdx(){const d=new Date();return (d.getFullYear()*372+(d.getMonth()+1)*31+d.getDate())%HARBOURS}
function gradeOf(acc,secs){return acc>=0.9&&secs<=240?'S':acc>=0.75?'A':'B'}
let endStats=null;
function finishHarbour(){
  const secs=Math.max(1,Math.round((Date.now()-startAt)/1000));
  const acc=found/Math.max(1,found+wrong),gr=gradeOf(acc,secs);
  endStats={acc,secs,grade:gr,wrong,score};
  const prev=save.cleared[idx];
  if(!prev||gr<prev.grade||score>prev.score)save.cleared[idx]={grade:gr,score,acc:Math.round(acc*100),secs};
  save.unlocked=Math.max(save.unlocked,Math.min(HARBOURS,idx+2));
  award('first');if(acc>=0.9)award('sharp');if(secs<180)award('swift');
  if(mode==='ZEN')award('zen');
  if(Object.keys(save.cleared).length>=10)award('ten');
  if(idx===dailyIdx()){save.daily=new Date().toDateString();award('daily')}
  persist();overlay='stats';
}
const PANEL={y:44,h:576,w:616,x1:16,x2:648};
function diffOf(id){return sc.diffs.find(d=>d.id===id)}
const DILEMMAS=[
 ['TAKE THE BUOY +90 NOW','Loser: 3 crab pots drown −150','WAIT · combo +140 each'],
 ['GRAB THE LANTERN +110 NOW','Loser: the gull nests flood −170','WAIT · clue pair +160 each'],
 ['HAUL THE CRAB POT +80 NOW','Loser: 2 fish crates sink −130','WAIT · combo +150 each'],
 ['CUT THE ROPE +120 NOW','Loser: the sail boat drifts −190','WAIT · stamp clue +170'],
 ['LIFT THE ANCHOR +95 NOW','Loser: 4 barrels roll under −160','WAIT · combo +145 each'],
 ['RING THE FOGBELL +105 NOW','Loser: the cat quay floods −140','WAIT · clue pair +155 each'],
 ['TAKE THE WHEEL +130 NOW','Loser: the net loft drowns −210','WAIT · combo +175 each'],
 ['SAVE THE SAIL +85 NOW','Loser: 3 oars wash away −125','WAIT · combo +135 each']];
let dilemma=DILEMMAS[0];
function reset(i,prefound=0){idx=((i%HARBOURS)+HARBOURS)%HARBOURS;sc=makeScene(idx);found=0;hintId=-1;stamped=-1;
  wrong=0;hintLevel=0;startAt=Date.now();lastFoundAt=Date.now();timeLeft=180;endStats=null;overlay=null;
  pot=180+((idx*97)%5)*70+prefound*15; score=620+idx*137+prefound*115; combo=1+(idx%4); dilemma=DILEMMAS[idx%DILEMMAS.length]; msg='';
  sc.diffs.forEach((d,k)=>{d.found=k<prefound;if(d.found)found++});draw()}
// o.y is the surface baseline; the glyph centre sits half its size above it
function pos(o,panelX){return[panelX+o.x*PANEL.w,PANEL.y+o.y*PANEL.h-14*o.s]}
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
  scene(g,panelX,PANEL.y,PANEL.w,PANEL.h,sc.hue,after?found:0,idx);
  for(const o of sc.objs){
    const d=diffOf(o.id),v=after?mutated(o,d):o,[px,py]=pos(o,panelX);
    glyph(g,v,px,py,28);
  }
  tideOverlay(g,panelX,PANEL.y,PANEL.w,PANEL.h,after?found:0);
  if(after)uvBeam(panelX);
  const shown=sc.diffs.filter(d=>d.found).slice(-5);
  shown.forEach((d,i)=>{const o=sc.objs[d.id],[px,py]=pos(o,panelX);marker(g,px,py,found-shown.length+i+1)});
  if(hintId>=0){const o=sc.objs[hintId],[px,py]=pos(o,panelX);g.strokeStyle='#7df0ff';g.lineWidth=4;g.setLineDash([8,7]);g.beginPath();g.arc(px,py,42,0,7);g.stroke();g.setLineDash([])}
  g.fillStyle='rgba(10,12,34,.82)';rr(g,panelX+64,PANEL.y+10,after?330:200,36,10);g.fill();
  text(g,label,panelX+78,PANEL.y+29,20,'#ffe9a8');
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
  // thin header: title | law strip | score (scene gets the frame)
  text(g,'SALTWICK',24,22,26,'#ffe9a8');
  text(g,'HAND-PAINTED GOUACHE HARBOUR',24,38,11,'#9fd8e8');
  g.fillStyle='rgba(255,210,62,.14)';rr(g,360,4,560,36,10);g.fill();g.strokeStyle='#ffd23e';g.lineWidth=2;rr(g,360,4,560,36,10);g.stroke();
  text(g,'1 FOUND = TIDE +1 STEP',640,23,30,'#ffd23e','center',900);
  text(g,`SCORE ${score.toLocaleString()} · ×${combo} · TIDE ${found}/22`,1256,23,17,'#ffffff','right');
  drawPanel(PANEL.x1,false,'LOW TIDE · BEFORE');
  drawPanel(PANEL.x2,true,`HIGH TIDE · ${found}/${PER} FOUND · ${PER-found} STILL DRY`);
  // ONE slim priced strip: dilemma + stamp lead + bank-or-push
  const sy=626,sh=62,tally=clueTally(sc),lead=Math.max(...tally),li=tally.indexOf(lead);
  g.fillStyle='rgba(14,18,44,.96)';rr(g,24,sy,1232,sh,12);g.fill();g.strokeStyle='#e8935a';g.lineWidth=2;rr(g,24,sy,1232,sh,12);g.stroke();
  text(g,`${dilemma[0]}  ·  ${dilemma[1]}  ·  ${dilemma[2]}`,40,sy+20,20,'#ffd23e');
  SUSPECTS.forEach((s,i)=>{const x=40+i*150,hot=i===li&&lead>0;
    suspectFace(s,x+14,sy+44,11);
    text(g,`${s.name} ${tally[i]}`,x+32,sy+45,15,hot?'#ffd23e':'#dfeaf2','left',900);
    if(stamped===i)text(g,'STAMPED',x+32,sy+45,15,'#ff5a5a','left',900)});
  text(g,'STAMP THE TIDE-THIEF +500/−200',650,sy+45,16,'#e6d4ff','left',900);
  g.fillStyle='#57c4ad';rr(g,1010,sy+12,112,38,9);g.fill();
  text(g,`BANK +${pot}`,1066,sy+32,17,'#0c2a24','center',900);
  g.fillStyle='rgba(255,210,62,.16)';rr(g,1130,sy+12,112,38,9);g.fill();g.strokeStyle='#ffd23e';rr(g,1130,sy+12,112,38,9);g.stroke();
  text(g,'PUSH ×3',1186,sy+32,18,'#ffd23e','center',900);
  // footer tools + modes + breadth small (textured, no dead band)
  g.fillStyle='rgba(10,16,38,.92)';rr(g,16,694,1248,96,12);g.fill();
  g.strokeStyle='rgba(87,196,173,.45)';g.lineWidth=1.6;rr(g,16,694,1248,96,12);g.stroke();
  text(g,msg||`${sc.name} · Harbour ${idx+1}/36 · order is the game · 36 harbours · clues name the tide-thief`,24,712,17,'#ffe9a8');
  const tools=[['HINT −40',700],['LENS ×1.9',812],['BLINK',924],['UV',1012]];
  for(const[t,x]of tools){const w=t==='UV'?72:104;
    g.fillStyle=t==='UV'&&uv?'rgba(90,50,160,.95)':'rgba(30,60,86,.95)';rr(g,x,724,w,40,10);g.fill();
    g.strokeStyle=t==='UV'?'#c9a0ff':'#57c4ad';g.stroke();text(g,t,x+w/2,745,16,'#e6f4ee','center')}
  ['STORY','TIMED','ZEN'].forEach((m,i)=>{const x=1096+i*54;g.fillStyle=m===mode?'#ffd23e':'rgba(40,60,96,.9)';rr(g,x,724,50,40,10);g.fill();
    text(g,m==='STORY'?'STY':m==='TIMED'?'TMD':'ZEN',x+25,745,14,m===mode?'#221a08':'#dfeaf2','center',900)});
  text(g,`MAP [M] · JOURNAL [J] · DAILY [D] harbour ${dailyIdx()+1} · achievements ${save.ach.length}/${ACH.length} · cleared ${Object.keys(save.cleared).length}/36${mode==='TIMED'?` · TIME ${Math.max(0,Math.ceil(timeLeft))}s`:''}`,24,748,15,'#bcd9ea');
  drawOverlay();
}

// ---- overlays: campaign map / clue journal / end-of-harbour grade ----
function panelBox(w,h){const x=(1280-w)/2,y=(800-h)/2;
  g.fillStyle='rgba(6,8,26,.72)';g.fillRect(0,0,1280,800);
  const bg=g.createLinearGradient(0,y,0,y+h);bg.addColorStop(0,'#1c2450');bg.addColorStop(1,'#0e2a3a');
  g.fillStyle=bg;rr(g,x,y,w,h,16);g.fill();g.strokeStyle='#ffd23e';g.lineWidth=2.4;rr(g,x,y,w,h,16);g.stroke();
  return[x,y]}
function drawOverlay(){
  if(!overlay)return;
  if(overlay==='map'){
    const[x,y]=panelBox(980,600);
    text(g,'CAMPAIGN — 36 HARBOURS',x+36,y+44,30,'#ffe9a8','left',900);
    text(g,`cleared ${Object.keys(save.cleared).length}/36 · unlocked ${save.unlocked} · daily harbour ${dailyIdx()+1} · click a harbour to sail`,x+36,y+78,16,'#bcd9ea');
    for(let i=0;i<HARBOURS;i++){
      const cx=x+70+(i%9)*104,cy=y+150+((i/9)|0)*104;
      if(i>0){const px=x+70+((i-1)%9)*104,py=y+150+(((i-1)/9)|0)*104;
        g.strokeStyle='rgba(159,216,232,.4)';g.lineWidth=3;g.setLineDash([6,6]);
        g.beginPath();g.moveTo(px,py);g.lineTo(cx,cy);g.stroke();g.setLineDash([])}
      const cl=save.cleared[i],locked=i>=save.unlocked&&!cl,daily=i===dailyIdx();
      g.fillStyle=cl?'#57c4ad':locked?'rgba(70,80,110,.9)':'#ffd23e';
      g.beginPath();g.arc(cx,cy,30,0,7);g.fill();
      g.strokeStyle=daily?'#ff9d7a':i===idx?'#ffffff':'rgba(255,233,168,.6)';
      g.lineWidth=daily||i===idx?4:2;g.beginPath();g.arc(cx,cy,34,0,7);g.stroke();
      text(g,locked?'🔒':cl?cl.grade:String(i+1),cx,cy+1,locked?16:22,'#14203a','center',900);
      text(g,cl?`${i+1} · ${cl.score}`:daily?'DAILY':locked?'locked':`harbour ${i+1}`,cx,cy+48,12.5,'#dfeaf2','center');
    }
    text(g,'achievements '+save.ach.length+'/8: '+ACH.slice(0,4).map(a=>(save.ach.includes(a[0])?'★ ':'☆ ')+a[1]).join(' · '),x+36,y+566,14,'#ffe9a8');
    text(g,ACH.slice(4).map(a=>(save.ach.includes(a[0])?'★ ':'☆ ')+a[1]).join(' · '),x+36,y+590,14,'#ffe9a8');
  }else if(overlay==='journal'){
    const[x,y]=panelBox(980,560),tally=clueTally(sc);
    text(g,'CLUE JOURNAL — WHO RAISED THE TIDE?',x+36,y+44,28,'#ffe9a8','left',900);
    text(g,`harbour ${idx+1} · ${found}/22 found · stamp right +500, wrong −200 · clues found so far below`,x+36,y+76,16,'#bcd9ea');
    SUSPECTS.forEach((sp,i)=>{
      const cx=x+36+i*232;
      g.fillStyle=stamped===i?'rgba(120,40,50,.95)':'rgba(24,34,72,.95)';
      rr(g,cx,y+104,216,360,12);g.fill();
      g.strokeStyle=tally[i]===Math.max(...tally)&&tally[i]>0?'#ffd23e':'rgba(159,216,232,.5)';
      g.lineWidth=2.4;rr(g,cx,y+104,216,360,12);g.stroke();
      suspectFace(sp,cx+108,y+168,44);
      text(g,sp.name,cx+108,y+238,22,'#ffe9a8','center',900);
      text(g,sp.role,cx+108,y+264,15,'#bcd9ea','center');
      text(g,`${tally[i]} clue${tally[i]===1?'':'s'}`,cx+108,y+296,20,tally[i]?'#ffd23e':'#8fa8bc','center',900);
      const clues=sc.diffs.filter(d=>d.found&&d.clue===i);
      clues.forEach((d,k)=>text(g,`• ${d.kind} diff found`,cx+108,y+330+k*24,14.5,'#dfeaf2','center'));
      if(!clues.length)text(g,'no clue yet',cx+108,y+330,14.5,'#8fa8bc','center');
      if(stamped===i)text(g,'STAMPED',cx+108,y+440,18,'#ff8a8a','center',900);
    });
    text(g,'[J] close · stamp from the strip under the panels',x+36,y+522,15,'#bcd9ea');
  }else if(overlay==='stats'&&endStats){
    const[x,y]=panelBox(760,520),e=endStats;
    text(g,`${sc.name.toUpperCase()} — HARBOUR DRY`,x+380,y+58,30,'#ffe9a8','center',900);
    g.fillStyle=e.grade==='S'?'#ffd23e':e.grade==='A'?'#57c4ad':'#9fd8e8';
    g.beginPath();g.arc(x+380,y+170,72,0,7);g.fill();
    text(g,e.grade,x+380,y+172,84,'#14203a','center',900);
    const rows=[['Accuracy',`${Math.round(e.acc*100)}%  (${found} found · ${e.wrong} wrong taps)`],
      ['Time',`${(e.secs/60)|0}:${String(e.secs%60).padStart(2,'0')} · mode ${mode}`],
      ['Score',e.score.toLocaleString()],['Campaign',`${Object.keys(save.cleared).length}/36 harbours cleared · next unlocked`],
      ['Achievements',`${save.ach.length}/${ACH.length} — `+ACH.filter(a=>save.ach.includes(a[0])).map(a=>a[1]).join(', ')]];
    rows.forEach((r2,i)=>{text(g,r2[0],x+90,y+292+i*40,17,'#9fd8e8','left',900);
      text(g,r2[1],x+250,y+292+i*40,17,'#ffffff')});
    text(g,'click / [N] next harbour · [M] campaign map',x+380,y+488,16,'#ffe9a8','center');
  }
}
cv.addEventListener('pointermove',e=>{const r=cv.getBoundingClientRect();lens=[(e.clientX-r.left)*1280/r.width,(e.clientY-r.top)*800/r.height];draw()});
cv.addEventListener('click',e=>{
  const r=cv.getBoundingClientRect(),mx=(e.clientX-r.left)*1280/r.width,my=(e.clientY-r.top)*800/r.height;
  if(overlay==='map'){
    for(let i=0;i<HARBOURS;i++){const cx=220+(i%9)*104,cy=250+((i/9)|0)*104;
      if(Math.hypot(mx-cx,my-cy)<36&&(i<save.unlocked||save.cleared[i])){reset(i,0);return}}
    overlay=null;draw();return}
  if(overlay){if(overlay==='stats'&&my>560){reset(idx+1,0);return}overlay=null;draw();return}
  if(my>626&&my<688){
    if(mx<640&&my<650){score+=90;combo=1;msg='Buoy taken +90 — crab pots are going under. Tide +1.';found=Math.min(22,found+1)}
    else if(mx<660){const i=Math.min(3,Math.max(0,((mx-40)/150)|0));
      if(stamped<0){stamped=i;
        if(i===sc.culprit){score+=500;award('thief');msg=`${SUSPECTS[i].name} stamped — the tide-thief caught! +500`}
        else{score=Math.max(0,score-200);msg=`Wrong stamp −200. ${SUSPECTS[i].name} is innocent — clues keep coming.`}}}
    else if(mx<1126){score+=pot;if(pot>=500)award('banker');msg=`Banked +${pot}. Pot resets — push again for ×3.`;pot=120}
    else{pot*=3;found=Math.min(22,found+1);msg=`Pushed! Pot ${pot}, but the tide rises +1. Bank before it drowns.`}
    draw();return}
  if(my>724&&my<764&&mx>700){
    if(mx<804){ // hint ladder: each rung costs more, tells more
      const d=sc.diffs.find(d=>!d.found);hintLevel=Math.min(3,hintLevel+1);
      const cost=[0,40,90,160][hintLevel];score=Math.max(0,score-cost);hintId=d?d.id:-1;
      if(d){const o=sc.objs[d.id],quad=(o.y<0.62?'upper':'lower')+' '+(o.x<0.5?'left':'right');
        msg=hintLevel===1?`Hint I −40: ringed area, still-dry difference inside.`
          :hintLevel===2?`Hint II −90: ${quad} quarter, a ${d.kind} change.`
          :`Hint III −160: exact ring — ${d.kind} on the ${o.surface}.`}}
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
    if(d&&!d.found){d.found=true;found++;
      if(mode!=='ZEN'&&Date.now()-lastFoundAt>10000&&combo>1){combo=Math.max(1,combo-1)}
      lastFoundAt=Date.now();score+=100*combo;combo=Math.min(5,combo+1);hintId=-1;hintLevel=0;
      const clue=d.clue>=0?` Clue points at ${SUSPECTS[d.clue].name}.`:'';
      msg=found>=PER?`Harbour ${idx+1} cleared — next harbour rises.`:`Found: ${d.kind}. Tide step ${found}/22.${clue}`;
      if(found>=PER){finishHarbour()}
    }else{wrong++;if(mode==='ZEN'){msg='Wrong tap — ZEN: no penalty, combo kept.'}
      else{score=Math.max(0,score-60);combo=Math.max(1,(combo/2)|0);
        msg=`Wrong tap −60, combo decayed to ×${combo}. Accuracy counts at the grade.`}}
  }
  draw();
});
addEventListener('keydown',e=>{
  if(e.key==='n'||e.key==='N')reset(idx+1);
  if(e.key==='h'||e.key==='H'){const d=sc.diffs.find(d=>!d.found);hintId=d?d.id:-1;draw()}
  if(e.key==='u'||e.key==='U'){uv=!uv;draw()}
  if(e.key==='m'||e.key==='M'){overlay=overlay==='map'?null:'map';draw()}
  if(e.key==='j'||e.key==='J'){overlay=overlay==='journal'?null:'journal';draw()}
  if(e.key==='d'||e.key==='D'){reset(dailyIdx(),0);msg=`Daily harbour ${dailyIdx()+1} — clear it for the Daily Tide achievement.`;draw()}
  if(e.key==='Escape'){overlay=null;draw()}
});
setInterval(()=>{const now=Date.now(),dt=(now-lastTick)/1000;lastTick=now;
  if(mode==='TIMED'&&!overlay&&found<PER){const before=Math.ceil(timeLeft/45);
    timeLeft-=dt;if(Math.ceil(timeLeft/45)<before&&timeLeft>0){found=Math.min(22,found+1);
      msg='TIMED: 45s gone — the tide rises +1 step on its own.'}
    if(timeLeft<=0){timeLeft=0;msg='TIMED: time out — harbour drowned. [N] retry.'}
    draw()}},500);
if(shot){reset(idx,[9,13,6,18][shot-1]);lens=null;
  if(shot===2){save.unlocked=Math.max(save.unlocked,14);
    for(let i=0;i<9;i++)save.cleared[i]={grade:'SAB'[i%3],score:2400+i*310,acc:82+i,secs:150+i*17};
    if(!save.ach.length)save.ach=['first','thief','banker'];overlay='map'}
  if(shot===3)overlay='journal';
  if(shot===4){found=22;wrong=3;endStats={acc:22/25,secs:186,grade:'S',wrong:3,score};
    save.cleared[idx]={grade:'S',score,acc:88,secs:186};save.unlocked=Math.max(save.unlocked,idx+2);
    if(!save.ach.length)save.ach=['first','sharp','thief','swift'];overlay='stats'}
  draw()}
else reset(0,9);
plate.onload=()=>draw(); // repaint panels with the gouache plate once loaded
