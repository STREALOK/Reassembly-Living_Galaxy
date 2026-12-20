'use strict';
// Nightshift. Optional Lanes Guild shroud study. Only this mod's original IDs.
function art(id) {
  let list=[];
  const pi=Math.PI, turn=2*pi;
  function part(shape,x,y,w,h,z,c,l=c,a=0,c1=c){
    const rnd=x=>Number(x.toFixed(4));
    list.push([shape,x,y,w,h,z,c,l,a,c1].map(rnd));
  }
  const box=(...p)=>part(0,...p);
  const disc=(x,y,d,z,c,l=c)=>part(8820,x,y,d,d,z,c,l);
  function ring(x,y,r,count,w,h,z,c,start=0,skip=0){
    for(let i=0;i<count;i++){
      const a=start+i*turn/count;
      if(skip && i%skip===0)continue;
      box(x+r*Math.cos(a),y+r*Math.sin(a),w,h,z,c,c,a);
    }
  }
  const bar=(x,y,X,Y,w,z,c,l=c)=>box((x+X)/2,(y+Y)/2,Math.hypot(X-x,Y-y),w,z,c,l,Math.atan2(Y-y,X-x));
  if(id===18918 || id===18900){
    // A raised brass orrery, iris ring and two recessed navigation galleries.
    const k=id===18918?1:.704;
    box(0,0,23,24,.014,0,1,0,1);
    for(let s of [-1,1]){
      box(0,11*s,19,2,.023,1);
      for(let i=0;i<9;i++)box(i*2-8,11*s,1.2,.52,.033,i===4?0:2);
      bar(-11,7*s,-6,12*s,.59,.037,2);
      bar(11,7*s,6,12*s,.59,.037,2);
      box(-12.5,3.8*s,2.1,7,.024,1,2);
      for(let j=0;j<5;j++)box(-12.5,s*(1.3+j*1.24),1.42,.41,.032,0);
      box(11,4.1*s,3.5,7.5,.031,1,0);
      for(let j=0;j<4;j++)bar(10,s*(1.55+j*1.47),12,s*(1.25+j*1.47),.7,.046,2);
      for(let j=0;j<2;j++){
        bar(-11,s*(4+j*1.4),-5,s*(4+j*1.4),.42,.028,2);
        bar(-6,s*(4+j*1.4),-2,s*(6+j*1.4),.44,.031,2);
      }
      bar(7,s*2,10,0,.78,.04,2);
    }
    disc(-1,0,17.4,.035,1,2); disc(-1,0,15.8,.04,0);
    ring(-1,0,7.15,32,.96,.42,.05,2,0,4);
    disc(-1,0,12.2,.055,1,2);
    ring(-1,0,4.8,10,2.04,1.74,.061,0,.28);
    disc(-1,0,6.3,.07,2);disc(-1,0,4.55,.076,1);
    for(let i=0;i<4;i++) {
      const a=i*pi/2;
      part(8821,-1+1.47*Math.cos(a),1.47*Math.sin(a),2.18,2,.081,2,2,a);
    }
    disc(-1,0,1.34,.091,2);
    for(const p of list)for(let j=1;j<=4;j++)p[j]=+(p[j]*k).toFixed(4);
  } else if(id===18919) {
    disc(0,0,26.7,.01,1,2);disc(0,0,24.7,.02,0);
    ring(0,0,11.64,40,1.05,.63,.026,2,0,5);
    disc(0,0,21.3,.031,1,2);
    for(let j=0;j<8;j++){
      const a=j*pi/4;
      let x=Math.cos(a),y=Math.sin(a);
      box(8*x,8*y,4.9,4,.033,0,0,a);
      for(let k of [-1,1]){
        box(8.7*x-.93*k*y,8.7*y+.93*k*x,2.57,.5,.04,2,2,a);
      }
    }
    disc(0,0,12,.045,2);disc(0,0,10.4,.055,1);
    ring(0,0,3.8,12,1.57,.62,.065,2);
    disc(0,0,5,.072,0,2);disc(0,0,2.4,.078,2);
  } else if(id===18912) {
    box(0,0,21.5,21.5,.014,1);
    for(let s of [-1,1]){
      box(0,s*5.3,20.06,9.53,.02,0);
      for(let j=0;j<8;j++)box(-8.5+j*2.41,s*5.3,.52,8.8,.026,1);
      bar(-9.5,9.2*s,9.5,1.3*s,.44,.035,1);
      for(let k of [-1,1]){
        box(9*k,s*5.3,1.47,10,.04,1,2);
        for(let j=0;j<3;j++)box(9*k,s*(2+j*1.5),.76,.34,.045,2);
        disc(9*k,9*s,1.08,.05,2);
      }
    }
    box(0,0,9,4,.043,1,2);
    for(let j=0;j<8;j++)box(-3.5+j,0,.22+j%3*.12,1.94,.05,2);
  } else if(id===18901 || id===18920){
    box(0,0,22,12,.01,1);
    for(let s of [-1,1]){
      box(0,3.3*s,20.8,4.17,.02,0,0,0,1);
      bar(-8.9,4.93*s,-5,1.57*s,.59,.024,1);
      box(9,3.28*s,1.11,2.81,.028,1);
      box(9,3.28*s,.58,1.59,.031,2);
      for(let j=0;j<3;j++)box(3.2+j*1.4,s*3.1,.55,2.47,.035,1,1,s*.41);
    }
    box(0,0,16,.6,.029,id===18920?2:0);
    box(-1,0,5,5,.04,1);
    box(-1,0,3.13,3.13,.05,0,2,pi/4);
    disc(-1,0,1.12,.06,2);
  } else if(id===18917){
    box(0,0,21,20,.01,1);
    for(let s of [-1,1]){
      box(0,8.55*s,20.3,3.82,.024,0,1);
      for(let j=0;j<7;j++)box(8.5-j*2.8,8.5*s,.98,.61,.039,2);
      for(let j=0;j<3;j++)bar(-7+j*4,4.34*s,-5+j*4,2.3*s,.45,.05,2);
      box(1,s*5.9,18,.32,.033,2);
      box(-8,s*2.7,1.4,3.96,.042,0,2);
    }
    for(let j=0;j<5;j++)box(-4+3*j,0,1.33,.53,.03,0);
  } else if(id===18904){
    box(2.3,0,3.26,4.74,.01,1,0);
    for(let i=0;i<4;i++)box(-3.34+i*1.6,0,.58,2.23+i*.87,.025,2);
    box(-4.1,0,.76,2.1,.034,2);
  } else return null;
  return list;
}

function shroud(parts) {
  return '{'+parts.map(([shape,x,y,w,h,z,c,l,a,d])=>
    '{'+(shape?'shape='+shape+', ':'')+'size={'+w+', '+h+'}, offset={'+x+', '+y+', '+z+'}, angle='+a+', tri_color_id='+c+', tri_color1_id='+d+', line_color_id='+l+'}').join(', ')+'}';
}
function skin(source, lite=false) {
  const found=new Set();
  const out=source.split('\n').map(line=>{
    const m=line.match(/^  \{(\d+), group=89,/);if(!m)return line;
    const id=+m[1], parts=art(id);
    if(!parts || lite&&![18918,18900,18919].includes(id))return line;
    if(found.has(id))throw Error('Repeated ID '+id);
    found.add(id);
    const k=line.indexOf('shroud={');
    if(k<0)throw Error('No shroud '+id);
    let i=k+7, level=0;
    do{
      if(i>=line.length)throw Error('Incomplete shroud');
      if(line[i]==='{')level++;
      if(line[i]==='}')level--;
      i++;
    }while(level);
    return line.slice(0,k+7)+shroud(parts)+line.slice(i);
  });
  if(found.size!==(lite?3:8))throw Error('Unexpected Guild revision');
  return out.join('\n');
}

if(require.main===module) {
  const fs=require('node:fs'),path=require('node:path');
  const [,,where,mode]=process.argv;
  if(!where||!where.endsWith('.lua')||!['lite','full'].includes(mode))throw Error('Usage: node nightshift.cjs NEW_FILE.lua lite|full');
  const src=fs.readFileSync(path.resolve(__dirname,"../../Rook's Living Galaxy/blocks.lua"),'utf8');
  fs.writeFileSync(where,skin(src,mode==='lite'),{flag:'wx'});
}
module.exports={art,shroud,skin};

