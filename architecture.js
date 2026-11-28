// Model-space profiles in book units. Each rigid building folds on its existing hinge.
const architecture = (() => {
 const sandstone="#bb7862", limestone="#e5cfaa", mould="#d5b18a", timber="#795340",
       brass="#bc9657", iron="#4b6060", glass="#71918d", teal="#598174", tile="#ad604e";
 const profiles=new Map();
 function surfaceFinish(kind){
  const surface=new T.MeshStandardMaterial({
   vertexColors:true,side:T.DoubleSide,roughness:({glass:.22,brass:.39,iron:.49,wood:.71,masonry:.91})[kind],
   metalness:({glass:.08,brass:.45,iron:.27})[kind]||0
  });
  // Grain is evaluated in model space, so the cut edges stay sharp at any zoom.
  surface.onBeforeCompile=program=>{
   program.vertexShader="varying vec3 finishPoint;\n"+program.vertexShader.replace("#include <begin_vertex>","#include <begin_vertex>\nfinishPoint=position;");
   const grain=kind==="wood"?"0.55*sin(p.y*126.0+4.0*sin(p.x*4.5)+sin(p.z*17.0))+0.45*noiseFinish(p*44.0)":
    kind==="glass"?"0.6*sin((p.x+p.y*.46)*7.0)+0.4":"0.7*noiseFinish(p*41.0)+0.3*noiseFinish(p*8.0)";
   program.fragmentShader=`varying vec3 finishPoint;
    float hashFinish(vec3 p){return fract(sin(dot(p,vec3(12.9898,78.233,45.164)))*43758.5453);}
    float noiseFinish(vec3 v){vec3 a=floor(v), f=fract(v);f=f*f*(3.-2.*f);
     float lower=mix(mix(hashFinish(a),hashFinish(a+vec3(1,0,0)),f.x),mix(hashFinish(a+vec3(0,1,0)),hashFinish(a+vec3(1,1,0)),f.x),f.y);
     float upper=mix(mix(hashFinish(a+vec3(0,0,1)),hashFinish(a+vec3(1,0,1)),f.x),mix(hashFinish(a+vec3(0,1,1)),hashFinish(a+vec3(1,1,1)),f.x),f.y);
     return mix(lower,upper,f.z)*2.-1.;}
   `+program.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
    vec3 p=finishPoint;float detailFinish=${grain};
    diffuseColor.rgb*=1.+detailFinish*${kind==="wood"?".12":".064"};`);
  };
  surface.customProgramCacheKey=()=>"architectural-finish-"+kind;
  return surface;
 }
 function finish(g){
  // One mesh per surface family. Keep independent hinges, signs and glass components intact.
  const families=new Map();g.updateWorldMatrix(true,true);const inv=g.matrixWorld.clone().invert();
  g.traverse(o=>{
   if(!o.isMesh||o.material.map||o.userData.architecture)return;
   const hex=o.material.color.getHexString();
   const kind=!graphics?"masonry":hex===new T.Color(glass).getHexString()?"glass":hex===new T.Color(brass).getHexString()?"brass":hex===new T.Color(iron).getHexString()?"iron":hex===new T.Color(timber).getHexString()?"wood":"masonry";
   if(!families.has(kind))families.set(kind,{pos:[],nor:[],col:[],old:[]});
   const group=families.get(kind),geom=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();
   geom.applyMatrix4(new T.Matrix4().multiplyMatrices(inv,o.matrixWorld));
   group.pos.push(...geom.attributes.position.array);group.nor.push(...geom.attributes.normal.array);
   const c=o.material.color;for(let i=0;i<geom.attributes.position.count;i++)group.col.push(c.r,c.g,c.b);
   geom.dispose();group.old.push(o);
  });
  for(const [kind,b] of families){
   b.old.forEach(o=>{o.removeFromParent();if(o.geometry!==cube)o.geometry.dispose();});
   const geometry=new T.BufferGeometry();
   for(const [name,values] of [["position",b.pos],["normal",b.nor],["color",b.col]])geometry.setAttribute(name,new T.Float32BufferAttribute(values,3));
   if(!profiles.has(kind))profiles.set(kind,surfaceFinish(kind));
   const item=mesh(g,geometry,profiles.get(kind),0,0,0);item.userData.architecture=true;item.userData.sharedFinish=true;
  }
 }
 function turn(g,x,y,z,profile,c){
  return mesh(g,new T.LatheGeometry(profile.map(([r,h])=>new T.Vector2(r,h)),20),c,x,y,z);
 }
 function column(g,x,z,h,r,c=sandstone,y=0){
  turn(g,x,y,z,[[r*1.5,0],[r*1.5,h*.05],[r*1.2,h*.09],[r*1.32,h*.12],[r,h*.16],[r*.84,h*.79],[r,h*.84],[r*1.25,h*.865],[r*1.17,h*.89],[r*1.5,h*.94],[r*1.5,h]],c);
  box(g,x,y+h-.035,z,r*3.3,.07,r*3.3,mould);
 }
 function rib(g,points,r,c,segments=18){
  const curve=new T.CatmullRomCurve3(points.map(v=>new T.Vector3(...v)));
  return mesh(g,new T.TubeGeometry(curve,segments,r,6,false),c,0,0,0);
 }
 function polygon(g,pts,depth,c,x=0,y=0,z=0,bevel=.012){
  const shape=new T.Shape();pts.forEach(([a,b],i)=>i?shape.lineTo(a,b):shape.moveTo(a,b));shape.closePath();
  return mesh(g,new T.ExtrudeGeometry(shape,{depth,bevelEnabled:true,bevelSegments:2,bevelThickness:bevel,bevelSize:bevel,curveSegments:18}),c,x,y,z);
 }
 // A pierced spandrel. The opening, reveal and moulding follow the same sampled curve.
 function archBay(g,x,y,z,w,h,depth,c,cusps=0){
  const side=w*.105,spring=h*.54,rx=w/2-side,ry=h*.36,path=[];
  for(let i=0;i<=48;i++){const a=Math.PI*i/48,r=1-(cusps?.095*Math.abs(Math.sin(a*cusps)):0);
   path.push([rx*Math.cos(a)*r,spring+ry*Math.sin(a)*r]);}
  polygon(g,[[-w/2,0],[-w/2,h],[w/2,h],[w/2,0],[rx,0],...path,[-rx,0]],depth,c,x,y,z,.012);
  rib(g,[[x+rx,y+.03,z+depth+.012],...path.map(([u,v])=>[x+u,y+v,z+depth+.012]),[x-rx,y+.03,z+depth+.012]],.026,mould,52);
 }
 function cornice(g,x,y,z,w,d){
  for(const [dy,b,h,c] of [[0,0,.075,timber],[.072,.07,.065,mould],[.13,.12,.055,limestone]])box(g,x,y+dy,z,w+b,h,d+b,c);
 }
 function sash(g,x,y,z,w,h,c=timber){
  box(g,x,y,z,w+.09,h+.09,.115,mould);box(g,x,y,z+.073,w,h,.063,c);
  box(g,x,y,z+.113,w-.091,h-.1,.022,glass);
  for(const side of [-1,1])box(g,x+side*w*.45,y,z+.147,.037,h,.047,c);
  box(g,x,y,z+.15,.029,h-.05,.038,c);box(g,x,y+h*.15,z+.15,w-.04,.029,.038,c);
  box(g,x,y-h*.5-.042,z+.09,w+.18,.075,.26,limestone);
 }
 function rail(g,x,y,z,w,h,c=iron){
  for(let k=0;k<=Math.ceil(w/.19);k++){const off=w*k/Math.ceil(w/.19)-w/2;beam(g,x+off,y,z,x+off,y+h,z,.031,c);}
  for(const dy of [h*.22,h])beam(g,x-w/2,y+dy,z,x+w/2,y+dy,z,.052,c);
 }
 function shutters(g,x,y,z,w,h){
  for(const side of [-1,1]){
   const leaf=grp(g,x+side*(w/2+.055),y,z+.09);leaf.rotation.y=side*.44;
   const cx=side*w*.17;box(leaf,cx,0,0,w*.34,h,.045,teal);
   for(let k=0;k<7;k++){const l=box(leaf,cx,-h*.38+k*h*.125,.042,w*.27,h*.072,.057,"#799584");l.rotation.x=-.24;}
  }
 }
 function gutter(g,w,d,h){
  rib(g,[[-w/2,h,d/2],[0,h-.024,d/2],[w/2,h-.033,d/2]],.035,iron);
  rib(g,[[w/2,h-.02,d/2],[w/2+.09,h-.18,d/2],[w/2+.09,.25,d/2],[w/2+.16,.12,d/2+.10]],.035,iron,16);
 }
 function floor(g,w,d,c){box(g,0,.072,0,w,.144,d,c);box(g,0,.164,0,w-.06,.04,d-.06,limestone);}
 function library(g,w){
  floor(g,w+.2,1.7,sandstone);box(g,0,1.08,-.74,w,1.84,.14,timber);
  for(let k=0;k<3;k++){const x=(k-1)*w/3,h=k===1?2.31:1.98;
   for(let s=0;s<3;s++){const y=.39+s*.45;box(g,x,y,-.48,w/3-.11,.071,.44,timber);
    for(let n=0;n<6;n++){const bx=x+(n-2.5)*.127,bh=.25+.063*Math.sin(n*1.7+k+s);
     box(g,bx,y+bh*.5+.046,-.43,.108,bh,.265,[plum,pine,terr,wood][(n+s+k)%4]);box(g,bx,y+.11,-.286,.088,.016,.012,brass);}
   }
   archBay(g,x,.18,.39,w/3,h,.24,sandstone,5);
   cornice(g,x,h+.21,-.015,w/3,1.53);
  }
  for(let n=0;n<=3;n++)column(g,-w/2+n*w/3,.73,1.30,.077,sandstone,.18);
  for(const x of [-w*.34,w*.34]){
   for(const dx of [-.195,.195])for(const z of [-.17,.17])column(g,x+dx,z, .38,.044,mould,2.36);
   turn(g,x,2.74,0,[[.37,0],[.35,.068],[.29,.12],[.27,.21],[.19,.31],[.08,.36],[.035,.47],[.012,.52]],sandstone);
  }
 }
 function tiledRoof(g,w,d,y,rise,curved=false){
  const nx=Math.max(10,Math.ceil(w/.15)),nz=8,verts=[],indices=[];
  function point(x,v,side){
   const end=Math.abs(2*x/w)**4;
   return [x,y+rise*(curved?(1-v)**1.65:1-v)+(curved?end*(.11+.27*v*v):0),side*v*d/2];
  }
  for(const side of [-1,1]){
   const start=verts.length/3;
   for(let i=0;i<=nx;i++)for(let j=0;j<=nz;j++){
    const x=(i/nx-.5)*w,v=j/nz;verts.push(...point(x,v,side));
    if(i&&j){const n=start+i*(nz+1)+j;indices.push(n,n-1,n-nz-2,n,n-nz-2,n-nz-1);}
   }
   const colour=curved?["#38635d","#476d61","#538075"]:["#a65843","#b7684e","#c47c5a"];
   for(let i=0;i<=nx;i++){
    const x=(i/nx-.5)*w,points=[];for(let j=0;j<=6;j++)points.push(point(x,j/6,side));
    rib(g,points,curved?.038:.035,colour[i%3],10);
   }
   for(let j=1;j<=6;j++){const v=j/6;rib(g,Array.from({length:11},(_,k)=>point((k/10-.5)*w,v,side)),j===6?.064:.021,colour[j%3],16);}
  }
  const geom=new T.BufferGeometry();geom.setAttribute("position",new T.Float32BufferAttribute(verts,3));geom.setIndex(indices);geom.computeVertexNormals();
  mesh(g,geom,curved?"#35544d":"#96543f",0,0,0);
  rib(g,Array.from({length:15},(_,k)=>point((k/14-.5)*w,0,1)),.08,curved?mould:tile,22);
 }
 function ward(g,w){
  floor(g,w,1.64,mould);box(g,0,1.06,-.72,w,1.82,.16,"#c5c5af");
  for(let k=0;k<3;k++){const x=(k-1)*w*.31;sash(g,x,1.31,-.61,.58,.92,teal);
   column(g,x-.38,.61,1.48,.063,limestone,.18);archBay(g,x,1.11,.49,w*.31,.75,.20,"#c2c1aa");
   box(g,x,.54,-.13,.68,.16,.99,teal);box(g,x,.66,-.13,.64,.12,.94,cream);box(g,x,.76,-.43,.51,.10,.25,limestone);
   for(const dx of [-.24,.24])box(g,x+dx,.36,-.13,.075,.35,.66,iron);
  }
  gutter(g,w,1.61,1.94);
  cornice(g,0,1.99,-.04,w+.15,1.66);tiledRoof(g,w+.30,1.75,2.17,.36);
 }
 function lattice(g,x,y,z,w,h,c){
  const step=.22;for(let d=-h;d<w;d+=step){
   const a=Math.max(0,d),b=Math.min(w,d+h);if(b<=a)continue;
   for(const dir of [-1,1])beam(g,x+dir*(a-w/2),y+a-d,z,x+dir*(b-w/2),y+b-d,z,.035,c);
  }
 }
 function garden(g,w){
  floor(g,w+.1,1.19,sandstone);
  for(const side of [-1,1]){const x=side*w*.34;archBay(g,x,.17,-.17,w*.31,1.34,.22,sandstone,4);
   lattice(g,x,.24,-.12,w*.24,.69,mould);cornice(g,x,1.58,-.06,w*.32,.44);}
  archBay(g,0,.17,-.41,w*.39,1.93,.58,sandstone,5);cornice(g,0,2.14,-.095,w*.42,.91);
  for(const x of [-w*.193,w*.193])column(g,x,.38,1.35,.085,mould,.18);
  for(let n=0;n<4;n++)box(g,.08*Math.sin(n),.056,.6+n*.29,.88-.08*(n%2),.084,.24,"#b29d84");
 }
 function chawl(g,w){
  const h=2.18;floor(g,w+.22,1.66,mould);
  box(g,0,h/2+.16,-.30,w,h,1.04,"#b28675");
  for(let y of [.22,1.27]){
   for(let n=0;n<3;n++)sash(g,(n-1)*w*.31,y+.48,.25,w*.20,.71,teal);
   box(g,0,y,.54,w+.17,.095,.91,mould);rail(g,0,y+.07,.94,w,.42);
   for(const x of [-w*.48,0,w*.48])column(g,x,.89,1.02,.044,timber,y+.07);
  }
  gutter(g,w,1.63,2.44);
  const tank=grp(g,w*.28,2.88,-.38);
  for(let x of [-.25,.25])for(let z of [-.21,.21])box(tank,x,.14,z,.05,.39,.05,iron);
  turn(tank,0,.29,0,[[.25,0],[.34,.055],[.35,.12],[.35,.49],[.31,.54],[.16,.59],[.15,.62]],iron);
  for(let y of [.47,.63])cone(tank,0,y,0,.36,.025,teal,24,.36);
  cornice(g,0,2.38,0,w+.19,1.89);tiledRoof(g,w+.32,2.01,2.51,.42);
 }
 function terrace(g,w){
  floor(g,w+.3,1.84,mould);
  for(let n=0;n<3;n++){const x=(n-1)*w/3;archBay(g,x,.19,-.7,w/3,1.96,.20,"#a36a66",3);}
  for(let x of [-w/2,w/2]){column(g,x,.71,1.87,.082,limestone,.18);rail(g,x,.24,0,.24,.55,brass);}
  cornice(g,0,2.16,-.55,w+.18,.69);
  for(let k=0;k<9;k++)box(g,-w/2+k*w/8,2.18,.01,.065,.12,1.84,timber);
  beam(g,-w/2,2.04,.72,w/2,2.04,.72,.105,timber);
  for(let x of [-.63,.57]){turn(g,x,.19,0,[[.28,0],[.089,.08],[.065,.50],[.39,.54],[.39,.60]],timber);for(const dx of [-.13,.16])turn(g,x+dx,.79,0,[[.05,0],[.018,.045],[.026,.10],[.075,.15],[.072,.22]],brass);}
 }
 function shrine(g,w=3.55,h=2.18,d=1.84){
  for(let k=0;k<3;k++)box(g,0,.085+k*.13,.22-k*.12,w+.30-k*.13,.15,d+.45-k*.13,"#ab998c");
  box(g,0,(h+.35)/2,-d*.43,w-.16,h-.35,.15,"#924d41");
  for(const s of [-1,1]){
   box(g,s*(w*.5-.10),(h+.35)/2,-.12,.16,h-.35,d*.73,"#b76b52");
   const x=s*w*.32;box(g,x,1.16,-d*.32,w*.26,1.23,.10,timber);lattice(g,x,.68,-d*.32+.088,w*.23,.86,mould);
  }
  box(g,0,.51,-d*.24,w*.35,.18,.39,timber);
  for(const x of [-w*.44,-w*.19,w*.19,w*.44]){
   column(g,x,d*.37,h-.38,.10,"#a84c3e",.38);
   for(let k=0;k<3;k++){const y=h-.26+k*.112;box(g,x,y,d*.37,.25+k*.14,.10,.28+k*.09,k%2?mould:timber);}
  }
  for(const side of [-1,1]){
   const x=side*w*.22;
   box(g,x,1.12,-d*.35,.075,1.49,.14,timber);
   box(g,x,1.84,-d*.35,.36,.075,.16,mould);
   for(let k=0;k<3;k++)box(g,x+side*(.13+k*.055),1.14,-d*.32,.021,.81,.06,brass);
  }
  const altar=grp(g,0,.60,-d*.23);turn(altar,0,0,0,[[.13,0],[.11,.04],[.17,.12],[.13,.18],[.08,.19]],brass);
  for(let x of [-.24,.24]){turn(altar,x,0,0,[[.08,0],[.037,.04],[.034,.15],[.065,.17]],brass);cone(altar,x,.236,0,.035,.14,"#c17a58",12,.033);}
  box(g,0,h+.08,0,w+.10,.17,d,timber);
  tiledRoof(g,w+.63,d+.73,h+.16,.83,true);
 }
 function parlour(g,w){
  floor(g,w+.24,1.95,timber);box(g,0,1.27,-.87,w,2.17,.16,"#c5a18a");box(g,-w/2,1.21,-.1,.14,2.05,1.61,"#c5a18a");
  sash(g,-w*.19,1.42,-.75,w*.37,1.09,teal);archBay(g,w*.31,.18,-.62,w*.31,1.83,.18,"#b68b70");
  cornice(g,0,2.42,-.7,w+.15,.62);
  box(g,0,.27,-.72,w,.11,.13,timber);box(g,-w*.22,.56,-.10,w*.48,.39,.70,"#8b6469");
  for(const x of [-w*.32,-w*.12]){box(g,x,.78,-.06,w*.19,.14,.64,"#b3827b");box(g,x,1,-.34,w*.19,.40,.16,"#af7e78");}
 }
 function terminal(g,w){
  floor(g,w+.16,1.9,mould);
  for(let x of [-w/2,0,w/2]){
   for(let z of [-.86,.86])column(g,x,z,1.64,.064,iron,.17);
   const a=[];for(let n=0;n<=14;n++){const t=n/14;a.push([x,1.83+.63*Math.sin(Math.PI*t),-.94+1.88*t]);}
   rib(g,a,.061,iron,20);beam(g,x,1.83,-.94,x,1.83,.94,.063,iron);
   for(let n=1;n<8;n++){const z=-.94+.235*n;beam(g,x,1.84,z-.13,x,1.83+.59*Math.sin(Math.PI*n/8),z,.035,iron);}
  }
  for(let k=0;k<=10;k++){const u=k/10,z=-.94+1.88*u,y=1.83+.63*Math.sin(Math.PI*u);
   beam(g,-w/2-.12,y,z,w/2+.12,y,z,.046,iron);
   if(k<10&&!(k>=4&&k<=5)){
    const v=(k+1)/10,Z=-.94+1.88*v,Y=1.83+.63*Math.sin(Math.PI*v);
    polygon(g,[[-w/2-.10,0],[w/2+.1,0],[w/2+.1,.035],[-w/2-.1,.035]],Math.hypot(Z-z,Y-y),k%3===0?"#a9bdb3":"#c1cdc1",0,y+.026,z,.004).rotation.x=-Math.atan2(Y-y,Z-z);
   }
  }
  for(let k=0;k<3;k++){const x=(k-1)*w/3;archBay(g,x,.18,-.89,w/3,1.64,.14,mould);}
 }
 function goa(g,w){
  floor(g,w+.3,1.97,mould);box(g,0,.94,-.36,w-.1,1.50,1.16,"#e1c8a4");
  sash(g,-w*.26,1.12,.27,w*.22,.70,teal);sash(g,w*.28,1.12,.27,w*.22,.70,teal);
  box(g,0,.80,.27,.56,1.20,.14,teal);for(let y of [.55,1.07])box(g,0,y,.357,.43,.41,.045,"#6a8977");
  for(let x of [-w*.48,-w*.16,w*.16,w*.48])column(g,x,.88,1.43,.063,limestone,.18);
  for(let side of [-1,1]){
   shutters(g,side*w*.27,1.12,.27,w*.22,.70);
   rail(g,side*w*.32,.22,.88,w*.30,.42,teal);
   box(g,side*w*.32,.43,.70,w*.30,.095,.29,tile);
  }
  gutter(g,w+.18,1.98,1.75);
  cornice(g,0,1.73,-.04,w+.20,2.06);tiledRoof(g,w+.37,2.26,1.86,.57);
 }
 const wings=[library,ward,garden,chawl,terrace,shrine,parlour,terminal,goa];
 return {wing(j,g,w){wings[j](g,w);finish(g);},finish,shrine,archBay,column,cornice,tiledRoof,sash,rail,lattice,rib,turn,polygon,glass,teal};
})();
