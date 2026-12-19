'use strict';
// Lanes Guild / Lifeline. Node 18+. Only parses this project's generated format.
const names=["Last Four","Crosswind","Kite Tail","Lifeline","Switchback","Bell Diver","Safety Pin","Long Odds","Night Ferry","Clockmarket","Ferry Gate","Hot Cross","Saint Elmo","Knucklebone"];
function model(blockCode, shapeCode, shipCode) {
  // Read only the specific flat tables used by the Guild Ark. Never evaluate Lua.
  const defs = new Map();
  for (const m of blockCode.matchAll(/^\s*\{(\d+), group=89, shape=(\d+), scale=(\d+), .*?name="([^"]+)"/gm)) {
    defs.set(+m[1], {shape: +m[2], scale: +m[3], name: m[4]});
  }
  const shapes = new Map();
  for (const entry of shapeCode.split(/\n(?=  \{\d+, \{ --)/)) {
    const id = entry.match(/^  \{(\d+),/);
    if (!id) continue;
    const scales = [];
    for (const m of entry.matchAll(/verts=(\{\{[^\n]+\}\}),\s*ports=(\{\{[^\n]+?\}\})/g)) {
      const vertices = Array.from(m[1].matchAll(/\{(-?[\d.]+), (-?[\d.]+)\}/g), p => [+p[1],+p[2]]);
      const ports = Array.from(m[2].matchAll(/\{(\d+), ([\d.]+)(?:, (\w+))?\}/g), p => [+p[1],+p[2],p[3]]);
      if (vertices.length < 3 || !ports.length) throw Error('Bad shape '+id[1]);
      scales.push({vertices,ports});
    }
    shapes.set(+id[1],scales);
  }
  const blocks = [];
  for (const m of shipCode.matchAll(/^\s*\{(\d+), \{(-?[\d.]+), (-?[\d.]+)\}, (-?[\d.]+)/gm)) {
    const id = +m[1], x = +m[2], y = +m[3], a = +m[4];
    const {name,shape,scale} = defs.get(id);
    const rec = shapes.get(shape)[scale-1];
    const c=Math.cos(a), s=Math.sin(a);
    const points = rec.vertices.map(([u,v]) => [x+c*u-s*v,y+s*u+c*v]);
    const ports = rec.ports.filter(([, ,type]) => !type).map(([i,t]) => {
      const [u,v] = points[i], [w,z] = points[(i+1)%points.length];
      return [u+(w-u)*t,v+(z-v)*t, Math.atan2(z-v,w-u)];
    });
    blocks.push({index: blocks.length,id,name,x,y,a,points,ports});
  }
  if (!blocks.length || ![18900,18918,18919].includes(blocks[0].id) || blocks.length !== (shipCode.match(/\{189\d\d,/g)||[]).length)
    throw Error('Expected a Guild ship with command block first. Check the input format.');
  return blocks;
}

function connections(blocks, epsilon=0.01) {
  const graph = blocks.map(() => new Set());
  const matches=[];
  for (const a of blocks) for (const b of blocks.slice(0,a.index)) {
    for (const [x,y,angle] of a.ports) for (const [u,v,opposite] of b.ports) {
      if (Math.hypot(x-u,y-v) <= epsilon && Math.cos(angle-opposite) < -0.99999) {
        graph[a.index].add(b.index);
        graph[b.index].add(a.index);
        matches.push([a.index,b.index,(x+u)/2,(y+v)/2]);
      }
    }
  }
  return {graph,matches};
}

function components(graph, removed=[]) {
  const used = new Set(removed), groups=[];
  for (let i=0;i<graph.length;i++) {
    if (used.has(i)) continue;
    const queue=[i];
    used.add(i);
    for (const j of queue) for (const k of graph[j]) if (!used.has(k)) {
      queue.push(k); used.add(k);
    }
    groups.push(queue);
  }
  return groups;
}

function crossOverlap(a,b,eps=0.004) {
  const polys=[a.points,b.points];
  for(const p of polys) for (let i=0;i<p.length;i++){
    const [x,y]=p[i], [u,v]=p[(i+1)%p.length], mag=Math.hypot(u-x,v-y);
    const projection=q=>q.map(([m,n])=>(m*(y-v)+n*(u-x))/mag);
    const [a1,b1]=polys.map(projection);
    if(Math.min(Math.max(...a1),Math.max(...b1))-Math.max(Math.min(...a1),Math.min(...b1))<=eps)return false;
  }
  return true;
}
function validate(blockTable,shapeTable,source) {
  const blocks=model(blockTable,shapeTable,source), bad=[];
  const command=blocks.filter(b=>[18900,18918,18919].includes(b.id));
  if(command.length!==1 || !source.includes('command={faction=89}')) bad.push('command');
  for (const a of blocks) for(const b of blocks.slice(0,a.index)) if(crossOverlap(a,b)) bad.push('overlap '+a.index+' '+b.index);
  const {graph}=connections(blocks,0.003), groups=components(graph);
  if(groups.length!==1) bad.push('detached '+groups.slice(1).map(g=>g.join('/')).join(','));
  if(!blocks.some(b=>b.id===18904)&&blocks[0].id!==18919) bad.push('no external drive');
  const biggest=Math.max(0,...blocks.slice(1).map(b=>blocks.length-1-components(graph,[b.index])[0].length));
  return {blocks,bad,n:blocks.length,links:graph.reduce((v,s)=>v+s.size,0)/2,biggest};
}

function lanes(blocks) {
  const problems=[];
  let drives=0,bays=0;
  for(const b of blocks) {
    const bay=b.id===18917;
    if(!bay && b.id!==18904) continue;
    if(bay)bays++; else drives++;
    const d=bay?1:-1, w=bay?5:1.5, start=bay?12:5;
    const c=d*Math.cos(b.a),s=d*Math.sin(b.a);
    const lane={points:[[start,-w],[start+100,-w],[start+100,w],[start,w]].map(([x,y])=>[b.x+c*x-s*y,b.y+s*x+c*y])};
    for(const q of blocks)if(q!==b&&crossOverlap(lane,q))problems.push((bay?'bay':'jet')+' '+b.index+' into '+q.index);
  }
  return {problems,drives,bays};
}

function inspect(read) {
  const {skin,art}=require('./nightshift.cjs');
  const blockCode=read('blocks.lua'),shapeCode=read('shapes.lua');
  const rows=[];
  const count=code=>(code.match(/(?:^|\n)  \{\d+, group=89,/g)||[]).length;
  const assert=(ok,why)=>{if(!ok)throw Error(why)};
  const strip=code=>code.replace(/shroud=\{(?:[^{}]|\{(?:[^{}]|\{[^{}]*\})*\})*\}/g,'SHROUD');
  for(const lite of [true,false]){
    const coated=skin(blockCode,lite);
    assert(count(blockCode)===count(coated)&&strip(coated)===strip(blockCode),'mechanical edit');
    assert(skin(coated,lite)===coated,'unstable coating');
  }
  for(const name of names){
    const src=read('ships/89_'+name+'.lua');
    const {n,links,bad,blocks,biggest}=validate(blockCode,shapeCode,src);
    const {problems,drives,bays}=lanes(blocks);
    assert(src.includes('data={name="'+name+'"')&&!bad.length&&!problems.length,name+' '+[...bad,...problems].join(', '));
    const layers=blocks.reduce((sum,b)=>sum+(art(b.id)||[]).length,0);
    rows.push({name,n,links,drives,bays,biggest,layers});
  }
  const ark=validate(blockCode,shapeCode,read('ships/89_Guild Ark.lua'));
  assert(ark.n===74&&ark.biggest===34,'Review baseline, Guild Ark has changed');
  const life=read('ships/89_Lifeline.lua');
  const fixture=life.replace('115.000, 57.000','139.000, 29.000');
  assert(lanes(model(blockCode,shapeCode,fixture)).problems.some(s=>s.startsWith('bay ')),'obstructed launch missed');
  const broken=x=>validate(blockCode,shapeCode,x).bad;
  assert(broken(life.replace('115.000, 57.000','115.000, 457.000')).some(x=>x.startsWith('detached')),'detached gun missed');
  assert(broken(life.replace('115.000, 57.000','0.000, 0.000')).some(x=>x.startsWith('overlap')),'overlap missed');
  assert(broken(life.replace('faction=89','faction=9')).includes('command'),'wrong faction missed');
  assert(rows.find(r=>r.name==='Lifeline').biggest<=5,'spine regression');
  return rows;
}
if(require.main===module){
  const fs=require('node:fs'),path=require('node:path');
  const root=path.resolve(__dirname,"../../Rook's Living Galaxy");
  const rows=inspect(p=>fs.readFileSync(path.join(root,p),'utf8'));
  console.table(rows);
  console.log('Verified',rows.length,'hulls and four broken fixtures');
}
module.exports={model,validate,connections,components,lanes,inspect,names};
