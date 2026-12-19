'use strict';
// Print proofs from the transformed vertices. No game renderer or Lua runtime.
// node docs/lifeline/plates.cjs NEW_DIRECTORY
const {model,names}=require('./check.cjs');
const {art}=require('./nightshift.cjs');
const rad=180/Math.PI, num=x=>+x.toFixed(4);
function plates(read) {
  const source=read('blocks.lua'),shapes=read('shapes.lua');
  const entries=names.map(name=>model(source,shapes,read('ships/89_'+name+'.lua')));
  const master=new Map();
  for(const b of entries.flat())if(!master.has(b.id))master.set(b.id,b);
  const palette={0:'#544639',1:'#17171c',2:'#efba53'};
  const vals=s=>s.split(',').map(Number);
  const out={};
  let g='';
  function label(x,y,size,s,c='#fff2d4',bold=false,space=0,align='start'){
    g+='<text x="'+x+'" y="'+y+'" fill="'+c+'" font-family="DejaVu Sans,sans-serif" font-size="'+size+'" font-weight="'+(bold?'bold':'normal')+'" letter-spacing="'+space+'" text-anchor="'+align+'">'+s+'</text>\n';
  }
  function rect(x,y,w,h,c,r=0,other=''){
    return '<rect x="'+num(x)+'" y="'+num(y)+'" width="'+num(w)+'" height="'+num(h)+'" rx="'+num(r)+'" fill="'+c+'" '+other+'/>';
  }
  const polygon=pts=>'<polygon points="'+pts.map(q=>q.map(num).join(',')).join(' ')+'"';
  function die(b){
    const {id,x,y,a}=b,c=Math.cos(a),s=Math.sin(a);
    const line=source.split('\n').find(r=>r.startsWith('  {'+id+', group=89,'));
    const pts=b.points.map(([u,v])=>[(u-x)*c+(v-y)*s,(v-y)*c-(u-x)*s]);
    const colors=[...line.matchAll(/(?:fillColor1?|lineColor)=0x([0-9a-f]{6})/g)].map(m=>'#'+m[1]);
    const old=[...line.matchAll(/\{(?:shape=(\d+), )?size=\{([^}]*)\}, offset=\{([^}]*)\}, angle=([^,]+), (?:taper=[\d.]+, )?tri_color_id=(\d+), tri_color1_id=(\d+), line_color_id=(\d+)\}/g)]
       .map(m=>{let [x,y,z]=vals(m[3]);return [+(m[1]||0),x,y,...vals(m[2]),z,+m[5],+m[7],+m[4],+m[6]]});
    if(old.length!==(line.match(/offset=/g)||[]).length)throw Error('shroud format '+id);
    const layers=art(id)||old;
    const p=[colors[0]==='#2e2a22'?palette[0]:colors[0],palette[1],colors[2]];
    if(id===18913 || id===18914)p[2]='#70e1d6';
    g+='<g id="b'+id+'" stroke-linejoin="round">'+polygon(pts)+' fill="'+p[0]+'" stroke="#090e16" stroke-width=".7"/>';
    g+=polygon(pts)+' transform="scale(.943)" fill="none" stroke="'+p[2]+'" stroke-width=".33"/>';
    for(const [shape,u,v,w,h,,bg,fg,rot] of layers.sort((a,b)=>a[5]-b[5])){
      g+='<g transform="translate('+u+' '+v+') rotate('+num(rot*rad)+')" fill="'+p[bg]+'" stroke="'+p[fg]+'" stroke-width="'+(bg===fg?0:.19)+'">';
      if(shape===8820)g+='<ellipse rx="'+w/2+'" ry="'+h/2+'"/>';
      else if(shape===8821)g+=polygon([[.5,0],[.3,-.16],[0,-.22],[-.3,-.16],[-.5,0],[-.3,.16],[0,.22],[.3,.16]].map(([i,j])=>[i*w,j*h]))+'/>';
      else g+=rect(-w/2,-h/2,w,h,p[bg]);
      g+='</g>';
    }
    g+='</g>\n';
  }
  function start(w,h,title,sub,ids) {
    g='<svg width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"><title>'+title+'</title><defs>\n'+
    '<radialGradient id="well"><stop stop-color="#203744"/><stop offset="1" stop-color="#0b1721"/></radialGradient>';
    for(const b of master.values())if(!ids||ids.includes(b.id))die(b);
    g+='</defs>'+rect(0,0,w,h,'#070e16')+rect(40,35,6,93,'#eab358');
    label(66,51,15,'LANES GUILD    /    89     +     FITTING ROOM','#78d6cd',true,3);
    label(63,105,46,title,'#fff2d4',true);
    label(66,136,18,sub,'#9db4c0');
  }
  function study(blocks,x,y,w,h){
    const pts=blocks.flatMap(b=>b.points),X=pts.map(p=>p[0]),Y=pts.map(p=>p[1]);
    const l=Math.min(...X),r=Math.max(...X),t=Math.max(...Y),b=Math.min(...Y);
    const k=num(Math.min(w/(r-l),h/(t-b)));
    g+='<g transform="translate('+x+' '+y+') scale('+k+' -'+k+') translate('+num(-(l+r)/2)+' '+num(-(t+b)/2)+')">';
    for(const q of blocks)g+='<use xlink:href="#b'+q.id+'" transform="translate('+q.x+' '+q.y+') rotate('+num(q.a*rad)+')"/>';
    g+='</g>';
  }
  const jobs=['ESCAPE CORE','PICKET','DECOY','RECOVERY CARRIER','BRAKE TEST','REAR LAUNCH','OPEN FOUNDRY','FORK ESCORT','CARGO RUN','EXCHANGE','FORTIFIED CROSSING','HEAT SINK','NAVIGATION POST','TWIN DOCK'];
  start(1300,2790,'Lifeline   /   Fleet register','Nine mobile hulls and five stations. Bows right. Each design is fitted separately to its frame.');
  for(const [i,blocks] of entries.entries()){
    const x=40+618*(i%2), y=172+367*Math.floor(i/2);
    g+=rect(x,y,602,350,'url(#well)',8);
    label(x+21,y+34,15,String(i+1).padStart(2,'0')+'    /    '+jobs[i],i<9?'#77d8ca':'#ffab79',true,1.2);
    label(x+578,y+34,15,blocks.length+' PARTS','#a2b6c2',false,1,'end');
    study(blocks,x+301,y+171,525,232);
    label(x+301,y+327,27,names[i],'#ffefcf',true,0,'middle');
  }
  label(44,2760,16,'NIGHTSHIFT    /    Stylised vector proof     +     Full shrouds     +     Shield rings marked in teal     +     CC BY-SA 4.0','#a3b6c3');
  out['fleet.svg']=g+'</svg>\n';
  start(1300,1450,'Nightshift   /   The brass orrery','A close inspection of eight optional shrouds. Inset colours and outlines are adjusted for print.',[18918,18900,18919,18912,18917,18901,18920,18904]);
  g+=rect(40,172,1220,454,'url(#well)',10);
  study(entries[0],650,394,990,386);
  label(67,596,17,'LAST FOUR     /     2 DRIVES   +   1 BRIDGE   +   1 HOLD','#7adacc',true,1.4);
  [18918,18900,18919,18912,18917,18901,18920,18904].forEach((id,i)=>{
    const x=40+308*(i%4),y=646+377*Math.floor(i/4),b=master.get(id);
    g+=rect(x,y,296,363,'url(#well)',8);
    label(x+18,y+33,15,id+'    /    '+art(id).length+' LAYERS','#79d6c9',true,1);
    study([b],x+148,y+170,232,218);
    label(x+148,y+320,19,b.name,'#ffefcf',true,0,'middle');
  });
  label(44,1420,16,'LITE    /    Top row, first three command parts          FULL    /    All eight parts          ART    /    CC BY-SA 4.0','#a3b6c3');
  out['finish.svg']=g+'</svg>\n';
  return out;
}
module.exports={plates};
if(require.main===module){
  const path=require('node:path'),fs=require('node:fs'),out=process.argv[2];
  if(!out)throw Error('Supply a new output directory');
  const files=plates(p=>fs.readFileSync(path.resolve(__dirname,"../../Rook's Living Galaxy",p),'utf8'));
  fs.mkdirSync(out);
  for(const [p,s]of Object.entries(files))fs.writeFileSync(path.join(out,p),s,{flag:'wx'});
}
