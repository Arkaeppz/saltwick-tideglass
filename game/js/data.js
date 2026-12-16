// SALTWICK data: 72 harbours x 22 differences = 1,584, 18 kinds of change.
export const HARBOURS = 72, PER = 22, OBJECTS = 22;
export const KINDS = ['colour','missing','stripe','flipped','shrunk','swapped','extra dot','twin','tilted','faded','grown','cracked','glowing','shifted','open','shadowed','ringed','patched'];
// Four harbourmasters: one raised the tide. Found differences carry clues;
// stamp the right harbourmaster before the harbour drowns.
export const SUSPECTS = [
 {name:'MABEL',role:'lamp-keeper',skin:'#e8b48c',hat:'#c75146',coat:'#7a3b4f'},
 {name:'TOBIAS',role:'net-mender',skin:'#c98a5e',hat:'#3e92cc',coat:'#2c5a6e'},
 {name:'JUNIPER',role:'tide-clerk',skin:'#f0c8a0',hat:'#4fb286',coat:'#3f6b4f'},
 {name:'OSKAR',role:'buoy-smith',skin:'#a96f47',hat:'#f2b134',coat:'#6e4a2c'},
];
export const NAMES = ['Saltwick','Brine Steps','Gullmarket','Low Lantern Row','Crabgate','Mussel Yard','Tidepost','Ropewalk','Herring Quay','Saltmarsh','Buoy Lane','Net Loft','Oyster Stairs','Fogbell','Kelp Corner','Anchor Yard','Sailcloth Row','Prawn Market','Eel Bridge','Tarpaulin Quay','Cockle Steps','Whelk Row','Brinegate','Mast Yard','Saltpan','Gullroof','Tideclock','Rope End','Harbour Lights','Crab Pots','Mussel Stairs','Low Water','High Water','The Narrows','Saltwick Deep','Last Buoy','Dawn Market','Fishwives Row','Sail Loft Steps','Customs Quay','Pilchard Yard','Lamp Oil Lane','Breakwater','Coal Wharf','Tide Mill','Seawall Walk','Dredger Berth','Lifeboat Slip','Chandlery Row','Smokehouse','Gannet Rock','Ferry Steps','Salt Warehouse','Kittiwake Wall','Storm Gate','Rain Barrel Row','Night Watch','Lantern Stairs','Harbourmaster Yard','Wreck Buoy','Deep Channel','Outer Mole','Inner Basin','Last Lantern','Final Tide','Saltwick Crown','The Drowned Steps','Bell Buoy','Greywater','Ember Quay','The Long Quay'];
// colours sampled from the gouache plates: brick, ochre, teal, slate, rose
const PAL = ['#9e4f3d','#c08a3e','#4f7a66','#466b84','#8f5064','#d8c8a8','#655a86','#b07a5c','#4f857c','#8f4048','#c2a356','#5d6f84'];
export function rng(seed){let s=seed>>>0;return()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296}}
export const THINGS=['crate','barrel','buoy','pot','bottle','fish','boot','anchor','wheel','bell','gull','flag','lamp','rope','net','sign','cat','boat','shell','starfish','sail','oar','crab','lantern'];
// Every object rests ON a named surface of the painted scene: roof ridge,
// window sill, awning line, house wall base, quay rows in perspective, or
// the water. Nothing floats on a facade. y is the surface baseline the
// object stands on; scale grows with depth toward the viewer.
export const SURFACE_THINGS={
 roof:['gull','flag','gull'],
 sill:['lantern','bottle','lantern'],
 awning:['lantern','sign','bell'],
 wall:['sign','bell','wheel','anchor'],
 quayBack:['crate','barrel','pot','rope','net'],
 quayFront:['crate','barrel','pot','rope','oar','boot'],
 water:['buoy','boat','buoy'],
};
const SLOTS=[
 {surface:'roof',x:0.255,y:0.340,s:0.72},{surface:'roof',x:0.405,y:0.290,s:0.72},
 {surface:'roof',x:0.555,y:0.360,s:0.72},{surface:'roof',x:0.705,y:0.310,s:0.72},
 {surface:'roof',x:0.845,y:0.370,s:0.72},
 {surface:'sill',x:0.225,y:0.525,s:0.78},{surface:'sill',x:0.520,y:0.505,s:0.78},
 {surface:'sill',x:0.815,y:0.535,s:0.78},
 {surface:'awning',x:0.330,y:0.620,s:0.85},{surface:'awning',x:0.635,y:0.605,s:0.85},
 {surface:'awning',x:0.760,y:0.625,s:0.85},
 {surface:'wall',x:0.195,y:0.702,s:0.95},{surface:'wall',x:0.470,y:0.702,s:0.95},
 {surface:'wall',x:0.885,y:0.702,s:0.95},
 {surface:'quayBack',x:0.260,y:0.748,s:1.02},{surface:'quayBack',x:0.430,y:0.753,s:1.05},
 {surface:'quayBack',x:0.600,y:0.748,s:1.02},{surface:'quayBack',x:0.775,y:0.753,s:1.05},
 {surface:'quayFront',x:0.215,y:0.868,s:1.45},{surface:'quayFront',x:0.385,y:0.888,s:1.55},
 {surface:'quayFront',x:0.720,y:0.878,s:1.50},{surface:'quayFront',x:0.880,y:0.863,s:1.42},
 {surface:'water',x:0.300,y:0.958,s:1.12},{surface:'water',x:0.565,y:0.968,s:1.18},
 {surface:'water',x:0.800,y:0.953,s:1.10},
];
export function makeScene(idx){
  const r=rng(977+idx*131);
  // 22 of the 25 anchored slots, seeded per harbour, drawn back-to-front
  const slots=[...SLOTS].sort(()=>r()-0.5).slice(0,OBJECTS)
    .sort((a,b)=>a.y-b.y||a.x-b.x);
  const objs=slots.map((sl,i)=>{
    const things=SURFACE_THINGS[sl.surface];
    return {id:i,thing:things[(r()*things.length)|0],surface:sl.surface,
      x:sl.x+(r()-0.5)*0.012,y:sl.y,s:sl.s*(0.94+r()*0.12),
      c:PAL[(r()*PAL.length)|0],c2:PAL[(r()*PAL.length)|0],
      flip:r()<0.5?-1:1,tilt:(r()-0.5)*0.07};
  });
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
    case 'swapped': {const grp=SURFACE_THINGS[o.surface]||THINGS;
      const alt=[...new Set(grp)].filter(t=>t!==o.thing);
      m.thing=alt.length?alt[(alt.indexOf(o.thing)+1)%alt.length]:o.thing;break}
    case 'extra dot': m.dot=true; break;
    case 'twin': m.twin=true; break;
    case 'tilted': m.tilt=o.tilt+0.55; break;
    case 'faded': m.faded=true; break;
    case 'grown': m.s=o.s*1.45; break;
    case 'cracked': m.cracked=true; break;
    case 'glowing': m.glowing=true; break;
    case 'shifted': m.x=o.x+0.022; m.y=o.y-0.012; break;
    case 'open': m.open=true; break;
    case 'shadowed': m.shadowed=true; break;
    case 'ringed': m.ringed=true; break;
    case 'patched': m.patched=true; break;
  }
  return m;
}
export function clueTally(sc){
  const t=[0,0,0,0];
  for(const d of sc.diffs) if(d.found&&d.clue>=0) t[d.clue]++;
  return t;
}
