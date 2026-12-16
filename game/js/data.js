// SALTWICK data: 36 harbours x 22 differences = 792, 11 kinds of change.
export const HARBOURS = 36, PER = 22, OBJECTS = 48;
export const KINDS = ['colour','missing','stripe','flipped','shrunk','swapped','extra dot','twin','tilted','faded','grown'];
// Four harbourmasters: one raised the tide. Found differences carry clues;
// stamp the right harbourmaster before the harbour drowns.
export const SUSPECTS = [
 {name:'MABEL',role:'lamp-keeper',skin:'#e8b48c',hat:'#c75146',coat:'#7a3b4f'},
 {name:'TOBIAS',role:'net-mender',skin:'#c98a5e',hat:'#3e92cc',coat:'#2c5a6e'},
 {name:'JUNIPER',role:'tide-clerk',skin:'#f0c8a0',hat:'#4fb286',coat:'#3f6b4f'},
 {name:'OSKAR',role:'buoy-smith',skin:'#a96f47',hat:'#f2b134',coat:'#6e4a2c'},
];
export const NAMES = ['Saltwick','Brine Steps','Gullmarket','Low Lantern Row','Crabgate','Mussel Yard','Tidepost','Ropewalk','Herring Quay','Saltmarsh','Buoy Lane','Net Loft','Oyster Stairs','Fogbell','Kelp Corner','Anchor Yard','Sailcloth Row','Prawn Market','Eel Bridge','Tarpaulin Quay','Cockle Steps','Whelk Row','Brinegate','Mast Yard','Saltpan','Gullroof','Tideclock','Rope End','Harbour Lights','Crab Pots','Mussel Stairs','Low Water','High Water','The Narrows','Saltwick Deep','Last Buoy'];
const PAL = ['#e4572e','#f2b134','#4fb286','#3e92cc','#c7519c','#f6f0e0','#8e6cc8','#e88ca0','#57c4ad','#d1495b','#f4d35e','#6a8eae'];
export function rng(seed){let s=seed>>>0;return()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296}}
const THINGS=['crate','barrel','buoy','pot','bottle','fish','boot','anchor','wheel','bell','hat','umbrella','key','flower','gull','flag','lamp','rope','net','sign','cat','boat','shell','star'];
const ZONES=[
 {things:['gull','flag','star','lamp'],n:8,y:[0.10,0.30],s:[0.5,0.78],x:[0.05,0.94]},
 {things:['sign','flower','cat','umbrella','hat','bell','key','net'],n:16,y:[0.36,0.62],s:[0.68,1.0],x:[0.17,0.93]},
 {things:['crate','barrel','buoy','pot','bottle','fish','boot','anchor','wheel','rope','shell','boat'],n:24,y:[0.66,0.92],s:[0.9,1.5],x:[0.17,0.93]},
];
export function makeScene(idx){
  const r=rng(977+idx*131);
  const objs=[];
  // objects live on real surfaces: sky / house fronts / quay foreground (depth scale by zone)
  for(const z of ZONES){
    let placed=0,guard=0;
    while(placed<z.n&&guard++<6000){
      const x=z.x[0]+r()*(z.x[1]-z.x[0]), y=z.y[0]+r()*(z.y[1]-z.y[0]);
      if(objs.some(o=>Math.hypot((o.x-x)*1.18,o.y-y)<0.082))continue;
      const depth=(y-z.y[0])/(z.y[1]-z.y[0]);
      objs.push({id:objs.length,thing:z.things[(r()*z.things.length)|0],
        x,y,s:(z.s[0]+depth*(z.s[1]-z.s[0]))*(0.88+r()*0.28),
        c:PAL[(r()*PAL.length)|0], c2:PAL[(r()*PAL.length)|0], flip:r()<0.5?-1:1, tilt:(r()-0.5)*0.22});
      placed++;
    }
  }
  objs.sort((a,b)=>a.y-b.y); objs.forEach((o,i)=>o.id=i);
  const order=[...objs.keys()].sort(()=>r()-0.5);
  const culprit=(r()*4)|0;
  const others=[0,1,2,3].filter(i=>i!==culprit);
  // 9 of 22 differences carry a clue: 5 point at the culprit, decoys split 2/1/1.
  // Clues spread through the harbour so the tally builds as you find.
  const clueSlots=[0,1,3,5,8,11,14,17,20];
  const clueBag=[culprit,culprit,others[0],culprit,others[1],culprit,others[0],culprit,others[2]];
  const clueAt={}; clueSlots.forEach((slot,i)=>clueAt[slot]=clueBag[i]);
  const diffs=order.slice(0,PER).map((id,k)=>({id,kind:KINDS[k%KINDS.length],found:false,
    clue:k in clueAt?clueAt[k]:-1}));
  return {idx,name:NAMES[idx%NAMES.length],objs,diffs,hue:idx*10%60,culprit};
}
export function mutated(o,diff){
  if(!diff) return o;
  const m={...o};
  switch(diff.kind){
    case 'colour': m.c=o.c2; break;
    case 'missing': m.gone=true; break;
    case 'stripe': m.stripe=true; break;
    case 'flipped': m.flip=-o.flip; break;
    case 'shrunk': m.s=o.s*0.55; break;
    case 'swapped': m.thing=THINGS[(THINGS.indexOf(o.thing)+7)%THINGS.length]; break;
    case 'extra dot': m.dot=true; break;
    case 'twin': m.twin=true; break;
    case 'tilted': m.tilt=o.tilt+0.55; break;
    case 'faded': m.faded=true; break;
    case 'grown': m.s=o.s*1.45; break;
  }
  return m;
}
export function clueTally(sc){
  const t=[0,0,0,0];
  for(const d of sc.diffs) if(d.found&&d.clue>=0) t[d.clue]++;
  return t;
}
