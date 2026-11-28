// Foldable foreground inserts. Geometry is built once; animation reuses its buffers.
function botanicalBlade(p,x,y,z,length,width,angle,lean,color){
 const vertices=[],indices=[];
 for(let k=0;k<=5;k++){
  const u=k/5,w=width*Math.pow(Math.sin(Math.PI*u),.75)+.001;
  const reach=lean*u*u,lift=length*(u-.32*u*u);
  vertices.push(-w,lift,reach, 0,lift+w*.28,reach+w*.21, w,lift,reach);
  if(k){const n=k*3;indices.push(n-3,n,n-2,n,n+1,n-2,n-2,n+1,n-1,n+1,n+2,n-1);}
 }
 const geo=new T.BufferGeometry();geo.setAttribute("position",new T.Float32BufferAttribute(vertices,3));geo.setIndex(indices);geo.computeVertexNormals();
 const blade=mesh(p,geo,color,x,y,z);blade.rotation.y=angle;return blade;
}
function blossom(p,x,z,h,hue){
 const reach=.09*h;
 beam(p,x,0,z,x+reach,h,z,.018,pine);
 for(let k=0;k<3;k++)botanicalBlade(p,x+reach*k/3,h*(.19+k*.16),z,.27,.047,k*2.4,.21,k%2?sage:pine);
 const bloom=grp(p,x+reach,h,z);bloom.rotation.x=.79;bloom.rotation.z=.18*Math.sin(x*9);
 for(let k=0;k<5;k++){
  const petal=botanicalBlade(bloom,0,0,0,.11,.082,k*Math.PI*.4,.135,hue);
  petal.rotation.y+=.12;
 }
 beam(bloom,0,.02,0,.018,.185,0,.014,gold);
 for(let k=0;k<5;k++)stone(bloom,.018+.024*Math.cos(k*1.26),.17+.008*Math.sin(k),.024*Math.sin(k*1.26),.019,"#edbf64");
}
function foregroundNature(j,unit){
 const updates=[];
 if([1,2,4,5,6,8].includes(j)){
  const sites=j===2?[[-3.3,2.22],[3.64,2.32],[5.42,-.35],[-2.1,-1.1]]:j===8?[[-3.9,2.11],[4.45,1.83]]:[[j===5?-3.7:4.15,j===5?-.28:1.85]];
  sites.forEach(([x,z],index)=>{
   const group=grp(unit(x,z)),flowers=j===2?5:j===8?4:3;
   for(let k=0;k<32;k++){
    const a=k*2.399,r=Math.sqrt(k/32)*.71;
    botanicalBlade(group,r*Math.cos(a),.02,r*.5*Math.sin(a),.22+.31*(.5+.5*Math.sin(k*19)),.022+.02*(k%3),a,.14+.17*(k%4)/3,["#547657","#819059","#436c59","#9a9c63"][k%4]);
   }
   for(let k=0;k<flowers;k++)blossom(group,.51*Math.cos(k*2.4),.21*Math.sin(k*2.4),.36+.14*(k%3),["#c85052","#e58b74","#d75e69"][k%3]);
   batch(group);updates.push(t=>{group.rotation.z=.019*Math.sin(t*1.46+index)+.009*Math.sin(t*2.73+index*.36);});
  });
 }
 if(j===4){updates.push(smokeColumn(unit(1.9,.1),.86,1.46,0,1.68,.64));}
 if(j===5){
  const censer=unit(-3,.44);
  architecture.turn(censer,0,.91,0,[[.12,0],[.22,.025],[.27,.14],[.24,.20],[.19,.22],[.16,.16]],"#977857");
  for(let k=0;k<3;k++){
   const x=(k-1)*.061;beam(censer,x,1.09,0,x+.022,1.53-k*.04,0,.018,wood);
   stone(censer,x+.022,1.53-k*.04,0,.018,terr);
  }
  updates.push(smokeColumn(censer,.02,1.53,0,.87,.29));
  const eaves=unit(2.2,-.9),runoff=[];
  for(let k=0;k<11;k++){
   const x=-1.96+k*.39,bead=mesh(eaves,new T.SphereGeometry(1,6,6),new T.MeshStandardMaterial({color:"#a6bbb5",roughness:.16,transparent:true,opacity:.72}),x,0,1.28);
   const splash=mesh(eaves,new T.RingGeometry(.83,1,18),new T.MeshBasicMaterial({color:"#c1cebf",transparent:true,opacity:.5,side:T.DoubleSide,depthWrite:false}),x,.102,1.29);
   splash.rotation.x=-Math.PI/2;runoff.push({bead,splash});
  }
  updates.push(t=>runoff.forEach(({bead,splash},k)=>{
   const u=(t*(.65+.035*(k%5))+k*.618)%1,drop=Math.min(1,u/.76);
   bead.visible=u<.76;bead.position.y=.11+(2.26+.12*Math.sin(k))*(1-drop*drop);bead.scale.set(.015,.025+.054*drop,.015);
   const impact=Math.max(0,(u-.76)/.24);splash.visible=u>=.76;splash.scale.setScalar(.018+.13*impact);splash.material.opacity=.56*(1-impact);
  }));
  const g=unit(-2.1,.59),drops=graphics?85:32,count=drops*3;
  const geo=new T.BufferGeometry(),coords=new T.BufferAttribute(new Float32Array(count*3),3);
  geo.setAttribute("position",coords);geo.computeVertexNormals();
  const rain=mesh(g,geo,new T.MeshBasicMaterial({color:"#b5d4d4",side:T.DoubleSide,transparent:true,opacity:.68,depthWrite:false}),0,0,0);
  rain.castShadow=false;rain.frustumCulled=false;
  const rings=[];
  for(let k=0;k<10;k++){
   const x=Math.sin(k*17.18)*1.98,z=Math.cos(k*4.79)*.87;
   const puddle=mesh(g,new T.CircleGeometry(.32+(k%3)*.09,20),new T.MeshStandardMaterial({color:"#798e90",roughness:.16,metalness:.28}),x,.043,z);
   puddle.rotation.x=-Math.PI/2;puddle.scale.y=.52;
   const ring=mesh(g,new T.RingGeometry(.93,1,22),new T.MeshBasicMaterial({color:"#d0e2d5",transparent:true,depthWrite:false,side:T.DoubleSide}),x,.05,z);
   ring.rotation.x=-Math.PI/2;rings.push(ring);
  }
  updates.push(t=>{
   for(let k=0;k<drops;k++){
    const u=(t*(.72+.09*(k%5))+k*.618034)%1;
    const x=2.64*Math.sin(k*112.3)-u*.29,z=1.12*Math.sin(k*73.73),y=.06+(1-u)*2.9;
    const n=k*3;coords.setXYZ(n,x,y,z);coords.setXYZ(n+1,x+.008,y+.003,z);coords.setXYZ(n+2,x+.026,y+.13+(k%3)*.027,z);
   }
   coords.needsUpdate=true;
   rings.forEach((r,k)=>{const u=(t*.93+k*.618)%1;r.scale.setScalar(.018+.26*u);r.material.opacity=.54*(1-u)**1.6;});
  });
 }
 if(j===8){
  const g=unit(2.02,.16),w=4.9,d=2.25,geo=new T.PlaneGeometry(w,d,graphics?72:34,graphics?30:13);geo.rotateX(-Math.PI/2);
  const pos=geo.attributes.position,colors=new T.BufferAttribute(new Float32Array(pos.count*3),3);geo.setAttribute("color",colors);
  // Break the waterline around the outcrop. Every row follows the same little cove.
  for(let n=0;n<pos.count;n++){
   const x=pos.getX(n),u=pos.getZ(n)/d+.5;
   const beach=.16*Math.sin(x*1.91)+.083*Math.sin(x*4.32)-.26*Math.exp(-((x-.4)**2)*3);
   pos.setZ(n,pos.getZ(n)+u*u*beach+.095*(1-u)*Math.sin(x*2.6));
   pos.setX(n,x*(.90+.10*Math.sin(Math.PI*u))+.07*Math.sin(u*5));
  }
  const stones=grp(g);
  for(let k=0;k<14;k++){
   const x=-2.1+k*.31,z=d*.50+.16*Math.sin(x*1.91)+.083*Math.sin(x*4.32);
   const rock=mesh(stones,new T.IcosahedronGeometry(1,1),["#706864","#686b69","#a29583","#827c79"][k%4],x,.12,z);
   const r=.12+.14*(.5+.5*Math.sin(k*6.89));rock.scale.set(r*1.34,r*.76,r*.91);rock.rotation.set(.31*k,.8*k,.26*Math.sin(k));
  }
  const sandGeo=new T.PlaneGeometry(w+.20,.76,38,6);sandGeo.rotateX(-Math.PI/2);
  const sp=sandGeo.attributes.position,sandColours=[],wet=new T.Color("#ac967b"),dry=new T.Color("#dec59d"),sandTint=new T.Color();
  for(let i=0;i<sp.count;i++){const x=sp.getX(i),v=sp.getZ(i)/.76+.5;
   sp.setZ(i,sp.getZ(i)+.12*Math.sin(x*2.5)+.055*Math.sin(x*6));
   sp.setY(i,.026*v+.008*Math.sin(x*11+v*6));
   sandTint.copy(wet).lerp(dry,Math.min(1,v*1.2));sandColours.push(sandTint.r,sandTint.g,sandTint.b);
  }
  sandGeo.setAttribute("color",new T.Float32BufferAttribute(sandColours,3));sandGeo.computeVertexNormals();
  mesh(g,sandGeo,new T.MeshStandardMaterial({vertexColors:true,roughness:.83,side:T.DoubleSide}),0,.036,d*.55);
  for(let k=0;k<20;k++){
   const x=Math.sin(k*17.2)*2.35,z=d*.58+.15*Math.cos(k*8.31);
   const shell=mesh(stones,new T.SphereGeometry(1,9,5),k%3?"#d6bda0":"#ae927d",x,.076,z);shell.scale.set(.046+.024*(k%3),.019,.042);shell.rotation.y=k;
  }
  batch(stones);
  const surface=mesh(g,geo,new T.MeshStandardMaterial({vertexColors:true,roughness:.26,metalness:.17,side:T.DoubleSide}),0,.11,0);
  surface.userData.dynamicWater=true;surface.castShadow=false;
  const restingZ=Float32Array.from({length:pos.count},(_,i)=>pos.getZ(i));
  const deep=new T.Color("#366373"),surf=new T.Color("#80afa2"),foam=new T.Color("#efead6"),glint=new T.Color("#ecb69b"),tint=new T.Color();
  updates.push((t,pulse)=>{
   for(let k=0;k<pos.count;k++){
    const x=pos.getX(k),z=restingZ[k],shore=z/d+.5;
    pos.setZ(k,z+Math.pow(Math.max(0,shore),4)*(.12*Math.sin(t*1.48+x*.61)+.04*Math.sin(t*2.1+x*2)));
    const phase=5.3*z-1.75*t+.71*Math.sin(1.38*x+.37*t)+.19*Math.cos(3.7*x);
    const crest=(1+Math.sin(phase))*.5,peak=crest**6;
    const chop=Math.sin(x*7.9+z*4.2-t*2.1)*Math.cos(z*5.8+x*.71+t);
    const height=.068*Math.sin(phase)+(.08+.085*shore)*peak+.014*chop;
    pos.setY(k,height+.046*Math.sin(1.75*t-z*4)*pulse);
    const broken=.67+.20*Math.sin(x*9.7+z*2.8+t)+.13*Math.cos(x*19-z*7);
    tint.copy(deep).lerp(surf,.17+.38*shore+.30*crest)
     .lerp(glint,.22*peak*Math.exp(-((x-.7)**2)*1.8))
     .lerp(foam,Math.min(.94,Math.max(0,(peak*broken-.46)*2.3))*(.55+.44*shore));
    colors.setXYZ(k,tint.r,tint.g,tint.b);
   }
   pos.needsUpdate=colors.needsUpdate=true;geo.computeVertexNormals();
  });
 }
 return (time,pulse=0)=>updates.forEach(f=>f(time,pulse));
}

// A curling volume with a soft radial density falloff, sampled along its rising centreline.
function smokeColumn(parent,x,y,z,h,scale){
 const g=grp(parent,x,y,z),layers=[];
 for(let layer=0;layer<3;layer++){
  const rows=28,sides=8,positions=new T.Float32BufferAttribute(new Float32Array((rows+1)*(sides+1)*3),3),density=[],indices=[];
  for(let j=0;j<=rows;j++)for(let k=0;k<=sides;k++){
   const v=j/rows;density.push(.65*Math.sin(Math.PI*v)**.65*(1-v*.65));
   if(j&&k){let n=j*(sides+1)+k;indices.push(n-sides-2,n-1,n,n-sides-2,n,n-sides-1);}
  }
  const geo=new T.BufferGeometry();geo.setAttribute("position",positions);geo.setAttribute("density",new T.Float32BufferAttribute(density,1));geo.setIndex(indices);geo.computeVertexNormals();
  const m=new T.MeshBasicMaterial({color:"#e1d6d7",transparent:true,opacity:.34,depthWrite:false,side:T.FrontSide});
  m.onBeforeCompile=s=>{
   s.vertexShader='attribute float density; varying float smokeDensity;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nsmokeDensity=density;');
   s.fragmentShader='varying float smokeDensity;\n'+s.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\ndiffuseColor.a*=smokeDensity;');
  };
  const puff=mesh(g,geo,m,0,0,0);puff.castShadow=puff.receiveShadow=false;puff.frustumCulled=false;puff.userData.liveSurface=true;
  layers.push({positions,rows,sides,layer});
 }
 return (t,strength)=>{for(const {positions,rows,sides,layer} of layers){
  for(let j=0;j<=rows;j++){const v=j/rows,phase=v*8-t*1.14,drift=scale*(.15+v)*v;
   const cx=drift*(.73*Math.sin(phase)+.65*v+.35*Math.sin(phase*1.83+layer*.42))*(1+.24*strength);
   const cz=drift*.52*Math.sin(phase*.89+layer*.63);
   const r=scale*(.022+.22*v)*(.77+.23*Math.sin(phase*1.9+layer))*(1-.16*layer);
   for(let k=0;k<=sides;k++){const a=k*2*Math.PI/sides;positions.setXYZ(j*(sides+1)+k,cx+r*Math.cos(a),h*v,cz+r*Math.sin(a));}
  }
  positions.needsUpdate=true;
 }};
}
