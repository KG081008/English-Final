// Each assembly has a fixed base and a movable part in the same local coordinates.
const miniatureActions = ["Turn the archive carousel","Roll the ward trolley","Draw water from the well","Raise the laundry line","Turn the lantern wheel","Ring the temple bell","Open the keepsake chest","Send the baggage cart","Launch the fishing boat"];
function miniature(j,unit){
 const floor=["#9a6e58","#789891","#877955","#996f60","#8a6269","#86756b","#a87e63","#889990","#778b81"][j];
 const body=["#a06d69","#a4bbb0","#ac8f61","#bf8270","#925d68","#b88a69","#b99878","#96aba4","#8e9d8d"][j];
 const dark="#435b58", brass="#dbad61", light="#ecd8aa", roof="#9b5748";
 function place(x,z,angle,build){
  const base=unit(x,z),g=grp(base);g.rotation.y=angle;build(g);batch(g);return base;
 }
 function plinth(g,w,d){
  box(g,0,.09,0,w,.18,d,floor);
  box(g,0,.19,0,w-.12,.05,d-.12,light);
 }
 function pier(g,x,z,h){
  box(g,x,.3,z,.36,.24,.36,light);
  box(g,x,h/2+.24,z,.23,h,.23,body);
  box(g,x,h+.21,z,.37,.14,.37,light);
 }
 function bay(g,w,d,h){
  plinth(g,w+.4,d+.35);
  for(const x of [-w/2,w/2])for(const z of [-d/2,d/2])pier(g,x,z,h);
  box(g,0,h+.32,0,w+.65,.22,d+.53,body);
  box(g,0,h+.49,0,w+.48,.13,d+.42,light);
 }
 function shelf(g,x){
  for(let y of [.48,1.05,1.58]){
   box(g,x,y,-.4,.99,.08,.58,wood);
   for(let n=0;n<5;n++)box(g,x-.36+n*.17,y+.21,-.4,.13,.34+.07*Math.sin(n),.39,[terr,pine,gold,plum][n%4]);
  }
 }
 function rowhouse(g,w,h){
  plinth(g,w+.35,1.57);box(g,0,h/2+.2,0,w,h,1.3,body);
  for(let y=.78;y<h+.15;y+=.78){
   for(let x=-w/2+.37;x<w/2;x+=.72){
    box(g,x,y,.661,.43,.47,.045,dark);box(g,x,y,.699,.04,.49,.04,light);
   }
   box(g,0,y-.29,.83,w+.17,.12,.54,light);
   beam(g,-w/2,y+.03,1.06,w/2,y+.03,1.06,.045,roof);
   for(let x=-w/2;x<=w/2;x+=.34)beam(g,x,y-.22,1.06,x,y+.03,1.06,.035,roof);
   for(let z of [-.35,.3])box(g,w/2+.015,y,z,.055,.47,.37,dark);
  }
  box(g,0,h+.28,0,w+.27,.15,1.53,light);
 }
 function planter(g,x,z){
  cone(g,x,.46,z,.34,.63,roof,8,.46);
  for(let k=0;k<8;k++){let a=k*2.4;let leaf=stone(g,x+.27*Math.cos(a),.94+.18*Math.sin(k),z+.27*Math.sin(a),.35,[pine,sage,dark][k%3]);leaf.rotation.y=a;leaf.rotation.z=Math.cos(a)*.48;}
 }
 const west=grp(unit(-3.85,-2.58));west.rotation.y=.21;
 architecture.wing(j,west,[3.50,3.36,3.46,2.75,3.05,2.55,3.0,3.48,2.72][j]);
 // A second building or planting extends the setting around the right-hand edge.
 place(5.25,-2.78,-.52,g=>{
  if(j===2){
   for(let k=0;k<3;k++){
    const x=(k-1)*.74,z=(k%2)*.62,h=1.4+k*.28;
    beam(g,x,.05,z,x-.1,h,z,.16,wood);
    for(let n=0;n<7;n++){
     let a=n*2.4,bx=x+Math.cos(a)*.49,bz=z+Math.sin(a)*.44;
     beam(g,x-.1,h-.42,z,bx,h+.21,bz,.07,wood);
     let crown=stone(g,bx,h+.28+Math.sin(n)*.15,bz,.55,[pine,sage,"#698653"][n%3]);crown.rotation.y=a;
     if(n%2===0)stone(g,bx,h+.02,bz+.22,.15,gold);
    }
   }
  }else if(j===8){
   for(let k=0;k<7;k++){let a=k*2.39;stone(g,.82*Math.cos(a),.3+.24*Math.sin(k),.66*Math.sin(a),.75,floor);}
   for(let x of [-.7,.7]){beam(g,x,.19,0,x+.15,1.75,0,.17,wood);for(let n=0;n<6;n++){let a=n*1.05;beam(g,x+.15,1.74,0,x+.15+Math.cos(a)*.85,1.39,Math.sin(a)*.7,.12,pine);}}
  }else{
   const annex=grp(g);annex.scale.setScalar(.73);
   architecture.wing(j,annex,j===7?2.95:2.38);
  }
 });
 const propBase=unit(j===2?.11:j===4?-5.02:j===5?-4.64:-3.05,j===2?1.02:j===4?-.32:j===5?-.64:.38),fixed=grp(propBase),moving=grp(propBase);
 propBase.userData.mechanism=true;
 let sway=null;
 function wheel(g,x,y,z,r){
  const hoop=mesh(g,new T.TorusGeometry(r,.07,6,20),brass,x,y,z);
  for(let k=0;k<4;k++){let a=k*Math.PI/4;beam(g,x-r*Math.cos(a),y-r*Math.sin(a),z,x+r*Math.cos(a),y+r*Math.sin(a),z,.07,wood);}
  return hoop;
 }
 if(j===0||j===4){
  architecture.turn(fixed,0,0,0,[[.51,0],[.53,.08],[.42,.13],[.24,.24],[.18,.64],[.24,.76],[.23,.91]],wood);moving.position.y=.93;
  architecture.turn(moving,0,-.09,0,[[.18,0],[.13,.14],[.065,.25],[.066,.85],[.11,.90],[.035,1.02]],brass);
  for(let n=0;n<6;n++){
   const a=n*Math.PI/3,x=Math.cos(a)*.69,z=Math.sin(a)*.69;
   const basket=grp(moving,x,0,z);basket.rotation.y=Math.PI/2-a;
   architecture.rib(moving,[[0,.76,0],[x*.5,.71,z*.5],[x*.91,.66,z*.91],[x,.58,z]],.035,brass);
   if(j===0){box(basket,0,.26,0,.48,.09,.41,wood);
    for(let k=0;k<4;k++){let file=box(basket,-.159+k*.106,.42,-.025,.09,.38,.32,[sage,cream,terr,plum][k]);file.rotation.z=.045*(k-1);box(basket,-.159+k*.106,.42,.142,.059,.08,.015,cream);}
    for(const dx of [-.23,.23])beam(basket,dx,.26,0,dx*.53,.57,0,.036,brass);
   }else{architecture.turn(basket,0,.15,0,[[.12,0],[.18,.08],[.20,.24],[.15,.37],[.09,.40]],n%2?"#d79768":"#dcae6c");
    for(let k=0;k<6;k++){const angle=k*Math.PI/3,dx=Math.cos(angle),dz=Math.sin(angle);architecture.rib(basket,[[dx*.12,.16,dz*.12],[dx*.20,.34,dz*.20],[dx*.10,.55,dz*.10]],.017,brass,8);}
    cone(basket,0,.568,0,.11,.06,brass,12,.075);}
  }
 }else if(j===1||j===7){
  carriage(moving,j===1);
 }else if(j===2){
  for(let row=0;row<3;row++)for(let n=0;n<10;n++){let a=(n+row*.5)*Math.PI/5;let brick=box(fixed,.58*Math.sin(a),.14+row*.23,.58*Math.cos(a),.39,.23,.25,[body,light,floor][(n+row)%3]);brick.rotation.y=a;}
  for(let x of [-.76,.76])box(fixed,x,.98,0,.12,1.92,.13,wood);
  beam(fixed,-.85,1.83,0,.85,1.83,0,.13,wood);wheel(fixed,.74,1.53,.09,.32);
  cone(fixed,0,.19,0,.47,.045,"#64847c",28,.47);
  for(let n=0;n<15;n++){let a=n*Math.PI*2/15;const cap=box(fixed,.59*Math.cos(a),.72,.59*Math.sin(a),.26,.085,.23,"#bca986");cap.rotation.y=-a;}
  for(let x of [-.76,.76])beam(fixed,x,1.42,0,x*.62,1.81,0,.083,wood);
  beam(fixed,-.79,1.53,.09,.84,1.53,.09,.098,dark);
  cone(moving,0,.44,0,.21,.37,dark,16,.28);beam(moving,0,.62,0,0,1.88,0,.036,wood);
 }else if(j===3){
  sway=washingLine(fixed,moving);
 }else if(j===5){
  for(const x of [-.64,.64]){
   architecture.column(fixed,x,0,1.89,.089,wood);
   architecture.rib(fixed,[[x,1.49,.02],[x*.84,1.64,.02],[x*.57,1.87,.02]],.052,wood,8);
  }
  box(fixed,0,1.92,0,1.61,.15,.26,wood);moving.position.y=1.91;
  const link=mesh(moving,new T.TorusGeometry(.079,.022,7,16),brass,0,-.11,0);
  architecture.turn(moving,0,-.93,0,[[.41,0],[.43,.064],[.37,.109],[.314,.25],[.263,.52],[.217,.59],[.127,.65],[.071,.68]],"#af9060");
  for(const [y,r] of [[-.845,.39],[-.74,.34],[-.43,.264]])cone(moving,0,y,0,r,.026,brass,24,r);
  beam(moving,0,-.20,0,0,-.99,0,.036,dark);stone(moving,0,-.98,0,.091,wood);
 }else if(j===6){
  box(fixed,0,.46,0,1.54,.84,.95,wood);box(fixed,0,.91,0,1.31,.04,.76,dark);moving.position.set(0,.94,-.49);
  box(moving,0,.08,.49,1.63,.18,.99,body);for(let x of [-.54,.54])box(moving,x,.19,.49,.1,.045,.98,brass);
 }else{
  const hull=new T.Group();moving.add(hull);
  for(let s of [-1,1])for(let band=0;band<4;band++){
   const vs=[],faces=[];
   for(let n=0;n<=20;n++){const u=n/20,x=(u-.5)*1.91,b=Math.pow(Math.max(0,Math.sin(Math.PI*u)),.68),sheer=.17*(2*u-1)**2;
    for(let k=0;k<2;k++){const v=(band+k)/4;vs.push(x,.12+v*.34+sheer,s*b*(.07+.32*v));}
    if(n){let i=n*2;faces.push(i-2,i,i-1,i,i+1,i-1);}
   }
   const geo=new T.BufferGeometry();geo.setAttribute("position",new T.Float32BufferAttribute(vs,3));geo.setIndex(faces);geo.computeVertexNormals();mesh(hull,geo,[wood,"#965f4d",roof,"#ba7a5e"][band],0,0,0);
  }
  for(let x of [-.48,-.08,.41])box(hull,x,.37,0,.13,.055,.62*(1-x*x),wood);
  for(let s of [-1,1])architecture.rib(hull,[[-.95,.63,0],[-.45,.49,s*.31],[0,.46,s*.39],[.45,.49,s*.31],[.95,.63,0]],.031,cream);
  beam(moving,0,.22,0,0,1.89,0,.059,wood);
  for(const x of [-.90,.90])beam(moving,0,1.78,0,x,.59,0,.016,wood);
  const sail=new T.BufferGeometry(),verts=[],tri=[];
  for(let r=0;r<=8;r++){let v=r/8;for(let n=0;n<=8;n++){let u=n/8;verts.push(.036+(.76*u)*(1-v),.65+v*1.12+.10*u*(1-v),.14*Math.sin(Math.PI*u)*(1-v)+.018*Math.sin(u*25)*(1-v));if(n&&r){let a=r*9+n;tri.push(a-10,a-1,a,a-10,a,a-9);}}}
  sail.setAttribute("position",new T.Float32BufferAttribute(verts,3));sail.setIndex(tri);sail.computeVertexNormals();mesh(moving,sail,light,0,0,0);

 }
 batch(fixed);batch(moving);
 let t=0,goal=0;
 return {root:propBase,activate(){goal=1-goal;},update(dt,time){
  sway?.(time);
  t+=(goal-t)*(1-Math.exp(-dt*3.6));
  if(j===0||j===4)moving.rotation.y=t*Math.PI*1.8;
  if(j===1||j===7)moving.position.x=t*1.45;
  if(j===2||j===3)moving.position.y=t*(j===2?.72:.82);
  if(j===5)moving.rotation.z=Math.sin(t*Math.PI*4)*.5;
  if(j===6)moving.rotation.x=-t*1.25;
  if(j===8){moving.position.x=t*1.48;moving.rotation.z=.045*Math.sin(time*1.5);}
 }};
}

// A hanging textile is pinned at its upper edge. Width, cut and fullness vary by garment.
function washingLine(fixed,moving){
 const span=1.32,cordY=x=>1.38-.19*(1-(x/span)**2);
 for(const x of [-span,span]){
  architecture.turn(fixed,x,0,0,[[.15,0],[.15,.07],[.10,.13],[.05,.17],[.046,2.24],[.076,2.26],[.048,2.32]],"#5b6963");
  const collar=grp(moving,x,1.38,0);cone(collar,0,0,0,.075,.10,"#c39366",16,.075);
 }
 architecture.rib(moving,Array.from({length:13},(_,k)=>{const x=span*(k/6-1);return [x,cordY(x),.028];}),.017,"#82704d",20);
 const clothes=[];
 for(const [idx,cx] of [-.99,-.38,.24,.88].entries()){
  const cols=16,rows=14,verts=[],indices=[],colors=[];
  const base=new T.Color(["#e2d5ae","#b96465","#819984","#587595"][idx]),edge=new T.Color(["#9a735c","#e6b67c","#496e60","#afc4bb"][idx]);
  for(let j=0;j<=rows;j++)for(let k=0;k<=cols;k++){
   const v=j/rows,u=k/cols,across=u*2-1;
   let width=[.245,.27,.245,.26][idx];
   if(idx===1)width*=v<.25?1.19:v<.32?.92:.82+.15*v;
   if(idx===2)width*=.68+.36*v;
   const dx=across*width, y=cordY(cx+dx)-[.52,.62,.75,.55][idx]*v-.035*(1-across*across);
   const z=.048+.047*Math.sin(5*Math.PI*u+idx)*(.29+v)+.018*Math.cos(8*u-v*2);
   verts.push(dx,y,z);
   const stripe=(j===rows-1||((idx===0||idx===3)&&j===rows-3)||idx===2&&(k===1||k===cols-1));
   const c=stripe?edge:base;colors.push(c.r,c.g,c.b);
   if(k&&j){const n=j*(cols+1)+k;indices.push(n-cols-2,n-1,n,n-cols-2,n,n-cols-1);}
  }
  const geo=new T.BufferGeometry();geo.setIndex(indices);geo.setAttribute("position",new T.Float32BufferAttribute(verts,3));geo.setAttribute("color",new T.Float32BufferAttribute(colors,3));geo.computeVertexNormals();
  const fabric=mesh(moving,geo,new T.MeshStandardMaterial({vertexColors:true,roughness:.97,side:T.DoubleSide}),cx,0,0);
  fabric.userData.liveSurface=true;clothes.push({verts,geo,cols,rows,idx});
  for(const sign of [-1,1]){
   const x=cx+sign*.16;box(moving,x,cordY(x)-.023,.071,.037,.111,.045,"#a17d57").rotation.z=sign*.11;
   box(moving,x,cordY(x)+.006,.10,.04,.019,.012,"#786e62");
  }
 }
 return time=>{for(const {verts,geo,cols,rows,idx} of clothes){
  const pos=geo.attributes.position;
  for(let n=0;n<pos.count;n++){
   const v=Math.floor(n/(cols+1))/rows,u=n%(cols+1)/cols;
   pos.setZ(n,verts[3*n+2]+v*v*(.068*Math.sin(time*1.7+idx+u*2.2)+.026*Math.sin(time*2.9-u*5.2)));
  }
  pos.needsUpdate=true;geo.computeVertexNormals();
 }};
}
function carriage(g,ward){
 const steel="#647a78",rubber="#494644";
 for(const x of [-.60,.60])for(const z of [-.32,.32]){
  const hub=grp(g,x,.135,z);
  const wheel=mesh(hub,new T.CylinderGeometry(.115,.115,.08,20),rubber,0,0,0);wheel.rotation.x=Math.PI/2;
  for(const s of [-1,1]){box(hub,0,.075,s*.055,.033,.16,.021,steel);const pin=mesh(hub,new T.SphereGeometry(.037,8,6),steel,0,0,s*.061);}
 }
 for(const x of [-.65,.65])architecture.rib(g,[[x,.18,-.33],[x,.33,-.37],[x,.34,.37],[x,.18,.33]],.037,steel);
 box(g,0,.34,0,1.50,.068,.83,ward?steel:wood);
 architecture.rib(g,[[-.66,.33,.33],[-.83,.84,.33],[-.84,.91,.26],[-.84,.91,-.26],[-.83,.84,-.33],[-.66,.33,-.33]],.043,steel);
 if(ward){
  for(const x of [-.62,.62])for(const z of [-.30,.30])beam(g,x,.35,z,x,.89,z,.045,steel);
  box(g,0,.87,0,1.39,.065,.77,"#c2c9bb");
  for(const x of [-.47,-.22,.04]){
   architecture.turn(g,x,.911,-.08,[[.08,0],[.088,.04],[.088,.22],[.042,.26],[.042,.32]],"#94afa7");cone(g,x,1.246,-.08,.049,.052,cream,12,.049);
  }
  for(let k=0;k<3;k++)box(g,.39,.94+k*.065,.04,.34,.065,.44,k%2?cream:"#abbcb0");
  architecture.turn(g,0,.38,0,[[.21,0],[.25,.13],[.25,.16],[.22,.15],[.15,.04]],steel);
 }else{
  for(let k=0;k<2;k++){
   const bag=grp(g,-.27+k*.59,.375,.02),w=k?.48:.62,h=k?.63:.49,c=k?plum:"#ab7054";
   architecture.polygon(bag,[[-w/2+.04,0],[-w/2,.045],[-w/2,h-.05],[-w/2+.06,h],[w/2-.055,h],[w/2,h-.06],[w/2,.052],[w/2-.05,0]],.54,c,0,0,-.27,.025);
   for(const dx of [-w*.30,w*.30]){box(bag,dx,h/2,.297,.063,h,.018,wood);box(bag,dx,h*.68,.315,.088,.068,.018,gold);}
   architecture.rib(bag,[[-.10,h+.006,0],[-.08,h+.11,0],[.08,h+.11,0],[.10,h+.006,0]],.026,wood,8);
  }
 }
}
