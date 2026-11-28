// Folded scenery details and movable reader files share the existing hinge system.
function dressSpread(j,unit){
 const objects=[],drawers=[];
 function symbol(label,x,z,y,build){const g=unit(x,z);build(g);batch(g);objects.push({g,y,label});return g}
 function layer(x,z,build){let g=unit(x,z);build(g);batch(g);return g}
 function boards(g,x,y,z,w,h,d,c){box(g,x,y,z,w,h,d,c);for(let i=1;i<5;i++)box(g,x-w/2+w*i/5,y,z+d/2+.003,.018,h,.015,wood)}
 function bench(g){
  for(let k=0;k<4;k++)box(g,0,.47,.24-k*.14,1.88,.066,.115,wood);
  for(let k=0;k<3;k++){const slat=box(g,0,.65+k*.14,-.24-k*.023,1.88,.11,.06,sage);slat.rotation.x=-.12;}
  for(let x of [-.72,.72]){
   architecture.rib(g,[[x,.03,.26],[x,.39,.17],[x,.42,-.20],[x,.94,-.34]],.044,ink,10);
   beam(g,x,.43,-.18,x,.03,-.31,.064,ink);
  }
 }
 function bowl(g,x,z,r,c){cone(g,x,.22,z,r*.64,.42,c,10,r);cone(g,x,.435,z,r*.88,.035,wood,10,r*.88)}
 function fruitBasket(g,x,r){
  const fibre="#a78154",willow="#c39a65";
  architecture.turn(g,x,0,0,[[r*.58,.04],[r*.64,.08],[r,.42],[r*.95,.45],[r*.58,.10]],fibre);
  for(let row=0;row<6;row++){
   const v=row/5,y=.09+v*.33,points=[];
   for(let n=0;n<=36;n++){const a=n*Math.PI/18,rad=r*(.66+.34*v)+.012*Math.cos(a*12+row*Math.PI);
    points.push([x+rad*Math.cos(a),y+.009*Math.sin(a*12),rad*Math.sin(a)]);}
   architecture.rib(g,points,.016,willow,40);
  }
  for(let n=0;n<15;n++){const a=n*Math.PI*2/15;beam(g,x+.63*r*Math.cos(a),.085,.63*r*Math.sin(a),x+r*Math.cos(a),.43,r*Math.sin(a),.022,wood);}
  architecture.rib(g,Array.from({length:13},(_,k)=>{const a=k*Math.PI/12;return [x+r*.94*Math.cos(a),.43+.51*Math.sin(a),0];}),.032,willow);
 }
 function foliage(g,x,z,h){beam(g,x,0,z,x+.14,h,z,.04,pine);for(let n=0;n<4;n++){let s=n%2?-1:1;form(g,x+.08,h*.2+n*h*.17,z,[[0,0],[s*.22,.02],[s*.39,.26],[s*.18,.22]],n%2?sage:pine)}}
 function flag(g,x,y,z,w,h,c){form(g,x,y,z,[[-w/2,0],[w/2,0],[.04,-h]],c)}
 function stack(g,x,z,w,h){for(let i=0;i<5;i++)box(g,x+i*.018,i*h/5+.03,z,w,h/5,.5,i%2?cream:plum)}
 function stripe(g,x,z,w){for(let k=0;k<5;k++)box(g,x,.04,z+k*.24,w,.04,.09,cream)}
 function seat(g){box(g,0,.42,0,.7,.14,.65,pine);box(g,0,.82,-.29,.7,.78,.1,sage);for(let x of [-.24,.24])box(g,x,.21,0,.075,.4,.55,wood)}
 if(j===0){
   let cab=unit(-3.4,-1.75);box(cab,0,1.4,-.13,3.2,2.8,.74,"#625b6c");box(cab,0,2.83,-.10,3.34,.12,.9,wood);
   for(const x of [-1.57,1.57]){box(cab,x,1.42,.31,.12,2.72,.15,wood);for(const y of [.18,2.70])box(cab,x,y,.37,.17,.095,.17,gold);}
   reviews.forEach((r,k)=>{let g=grp(cab,0,2.27-k*.84,.31);box(g,0,0,-.17,3,.67,.71,"#927d81");box(g,0,-.2,-.48,2.88,.1,1.5,wood);for(let i=0;i<5;i++)box(g,0,.01,-.42-i*.17,2.55,.46,.06,i%2?cream:"#ddc49c");box(g,0,0,.22,3.04,.72,.10,"#826e7c");sign(g,0,.11,.29,2.44,.24,r.author,cream,ink);for(const dx of [-1.26,1.26])box(g,dx,.11,.298,.045,.32,.037,gold);
   for(const dy of [-.045,.265])box(g,0,dy,.298,2.56,.03,.037,gold);
   architecture.rib(g,[[-.22,-.16,.29],[-.20,-.19,.43],[.20,-.19,.43],[.22,-.16,.29]],.033,gold,11);drawers.push(g)});
   symbol("box",-4.95,1.28,.78,g=>{boards(g,0,.35,0,1.28,.7,.83,"#ae805b");box(g,0,.66,0,1.16,.1,.7,wood);form(g,-.19,.60,0,[[-.12,0],[.04,1.07],[.16,1.22],[.16,.09]],"#bbc5bb");foliage(g,.24,.02,.93)});
   symbol("handbook",4.98,1.62,.58,g=>{let b=grp(g);b.rotation.x=-.54;box(b,0,.54,0,1.3,1.13,.11,plum);sign(b,0,.65,.07,1.13,.50,"AFTER GODHOOD",cream,plum)});layer(5.7,-2,q=>{for(let k=0;k<3;k++)stack(q,k*.36,0,.54,.72+k*.16)});
 }else if(j===1){
   symbol("cradle",-4.65,1.38,.82,g=>{for(let x of [-.64,.64])box(g,x,.58,0,.09,1.15,.78,sage);box(g,0,.64,0,1.39,.26,.78,cream);for(let k=0;k<8;k++)box(g,-.65+k*.185,.92,.4,.06,.53,.06,wood);let wrap=stone(g,.09,.88,0,.38,"#d6bcaa");wrap.scale.x=1.6});
   symbol("chairs",5.26,1.55,.86,g=>{for(let k=0;k<3;k++)seat(grp(g,(k-1)*.76,0,0))});layer(-4.7,-2.6,g=>{for(let k=0;k<3;k++){box(g,k*.8,1,0,.7,2,.12,"#87aaa1");box(g,k*.8,1.5,.09,.4,.48,.06,cream)}});layer(4.6,-2.4,g=>stripe(g,0,0,2));
 }else if(j===2){
   symbol("basket",-4.7,1.66,.8,g=>{for(let a=0;a<2;a++){let x=a*.9;fruitBasket(g,x,.62-a*.14);for(let n=0;n<8;n++)stone(g,x+Math.cos(n*2.4)*.29,.49+(n%3)*.09,Math.sin(n*2.4)*.22,.17,n%2?gold:"#a7ad57")}});
   symbol("gate",4.75,1.3,1.3,g=>{for(let k=0;k<7;k++)form(g,-.92+k*.31,0,0,[[-.09,0],[-.09,1.22],[0,1.39],[.09,1.22],[.09,0]],wood);for(let y of [.31,.98])box(g,0,y,.08,2.1,.11,.08,cream);beam(g,-.93,.23,.12,.9,1.05,.12,.09,wood)});
   layer(3.8,-2.7,g=>{for(let k=0;k<6;k++){let x=k*.49;tree(g,x,Math.sin(k)*.3,1.22+k%3*.35,false);stone(g,x+.18,.87+k%3*.13,.23,.14,gold)}});layer(-1.2,-1.82,g=>{for(let k=0;k<9;k++){box(g,-1.5+k*.4,.48,0,.08,.97,.08,wood)}for(let y of [.3,.7])beam(g,-1.65,y,0,1.9,y,0,.08,wood)});
   layer(-.6,2.93,g=>{for(let k=0;k<10;k++){let x=-1.5+k*.34;stone(g,x,.055,Math.sin(k*.68)*.16,.17,"#a29077");foliage(g,x,.3,.21+k%3*.1)}});layer(5.9,-.5,g=>{cone(g,0,.45,0,.38,.9,"#b46e4e",9,.31);foliage(g,0,0,1.55);flower(g,.55,0)});
 }else if(j===3){
   symbol("trunk",-4.9,1.46,.83,g=>{boards(g,0,.44,0,1.6,.88,.83,"#ae7754");for(let x of [-.51,.51])box(g,x,.44,.43,.13,.87,.05,wood);sign(g,0,.5,.46,.65,.22,"S. SHAH",cream,ink)});
   symbol("balcony",5.1,1.13,1.34,g=>{box(g,0,.66,0,2.21,.17,1.02,'#ae9894');for(let k=0;k<8;k++)beam(g,-.98+k*.28,.72,.47,-.98+k*.28,1.48,.47,.05,pine);beam(g,-1.08,1.48,.47,1.08,1.48,.47,.09,wood);bowl(g,.64,0,.22,terr);foliage(g,.64,0,1.27)});layer(-2.8,-1.36,g=>{for(let i=0;i<6;i++)flag(g,i*.46,1.25+Math.abs(i-2.5)*.08,0,.44,.42,[cream,terr,sage][i%3]);beam(g,-.3,1.5,0,2.8,1.5,0,.035,wood)});
 }else if(j===4){
   symbol("ashtray",-4.8,1.7,.54,g=>{bowl(g,0,0,.73,"#8c889a");for(let k=0;k<7;k++)stone(g,Math.cos(k)*.4,.45,Math.sin(k)*.32,.11,"#aaa19a");beam(g,-.29,.55,0,.34,.57,.09,.12,cream)});
   symbol("garland",4.8,.78,1.7,g=>{for(let s of [-1,1])beam(g,s*1.1,0,0,s*1.1,2,0,.065,wood);for(let k=0;k<7;k++){let x=-1.1+k*.36,y=1.95-.26*Math.sin(k*Math.PI/6);flag(g,x,y,0,.31,.45,[gold,terr,"#bba1bd"][k%3]);if(k<6)beam(g,x,y,0,x+.36,1.95-.26*Math.sin((k+1)*Math.PI/6),0,.035,cream)}});layer(4.5,-2.5,g=>{for(let k=0;k<3;k++){house(g,k*.65,0,.68,.74+k*.22,"#a08398")}});layer(-1.6,-2.7,g=>{for(let k=0;k<5;k++)stone(g,k*.39,.32+Math.sin(k)*.06,0,.11,gold)});
 }else if(j===5){
   symbol("lamps",-4.75,1.55,.73,g=>{box(g,0,.33,0,2.15,.57,.65,"#a58e78");for(let k=0;k<5;k++){let x=-.8+k*.4;cone(g,x,.68,0,.13,.16,wood,8,.18);cone(g,x,.9,0,.095,.31,gold)}});
   symbol("storm",4.95,-1.7,2.15,g=>{beam(g,0,0,0,0,2.22,0,.036,wood);for(let k=0;k<4;k++)stone(g,-.75+k*.46,2.2+Math.sin(k)*.18,0,.62,["#837d91","#747b88"][k%2]);for(let k=0;k<6;k++)beam(g,-.85+k*.32,1.76,0,-1+k*.32,1.28,0,.037,"#89a6ac")});layer(-.8,2.83,g=>{for(let k=0;k<7;k++)stone(g,k*.53,.06,Math.sin(k)*.16,.22,'#a89985')});layer(5.8,1.55,g=>{for(let k=0;k<4;k++)foliage(g,k*.25,0,.65+k*.13)});
 }else if(j===6){
   symbol("shoes",-4.4,1.75,.36,g=>{box(g,0,.04,0,1.71,.07,.88,"#ac9274");for(let k of [-1,1]){let s=stone(g,k*.30,.16,.07,.32,wood);s.scale.z=1.5;stone(g,k*.30,.27,-.06,.19,ink)}});
   symbol("stool",4.8,1.24,.65,g=>{box(g,0,.58,0,1.02,.15,.8,gold);for(let x of [-.37,.37])for(let z of [-.28,.28])beam(g,x*1.2,.03,z*1.2,x,.55,z,.11,wood)});layer(-4.7,-2.4,g=>{for(let k=0;k<3;k++){box(g,k*.82,1.44,0,.68,.91,.12,wood);box(g,k*.82,1.44,.08,.51,.72,.05,cream);stone(g,k*.82,1.45,.12,.15,[sage,pink,plum][k])}});layer(5.5,-1.63,g=>{bowl(g,0,0,.41,terr);for(let k=0;k<3;k++)foliage(g,k*.18-.2,0,1.37+k*.18)});
 }else if(j===7){
   symbol("board",4.95,-.95,1.86,g=>{for(let x of [-.91,.91])beam(g,x,0,0,x,2.57,0,.08,wood);box(g,0,1.89,0,2.27,1.37,.14,pine);sign(g,0,2.21,.09,2.02,.31,"DEPARTURES",pine,cream);for(let k=0;k<3;k++)sign(g,0,1.91-k*.23,.09,1.96,.19,["GOA     BOARDING","MUMBAI     GATE 2","NEXT     — —"][k],ink,cream)});
   symbol("bench",-4.6,1.32,.88,g=>bench(g));layer(-4.5,-2.62,g=>{for(let k=0;k<4;k++){const x=k*.92;for(const dx of [-.43,.43])box(g,x+dx,1.02,0,.055,2.04,.09,architecture.teal);
   beam(g,x-.43,1.99,.01,x+.43,1.99,.01,.08,cream);box(g,x,.32,0,.84,.63,.12,"#a8c2bd");beam(g,x-.41,.63,.02,x+.41,1.98,.02,.035,architecture.teal)}});layer(1.45,2.87,g=>{for(let k=0;k<5;k++)box(g,k*.5,.034,0,.32,.035,.095,wood)});
 }else{
   symbol("pools",-4.77,1.42,.40,g=>{for(let k=0;k<3;k++){let x=k*.63-.5;cone(g,x,.07,Math.sin(k)*.28,.56,.11,"#80aaa9",12,.53);for(let n=0;n<8;n++)stone(g,x+Math.cos(n*.79)*.52,.13,Math.sin(k)*.28+Math.sin(n*.79)*.52,.14,"#a39389")}});
   symbol("horizon",4.8,.25,1.44,g=>{for(let x of [-1.1,1.1])beam(g,x,0,0,x,1.50,0,.03,wood);for(let k=0;k<3;k++)form(g,0,1.16+k*.12,-k*.07,[[-1.5,0],[-.6,.09],[.15,.045],[1.48,.12],[1.48,-.075],[-1.5,-.075]],["#97b9b7","#9caab5","#bca6ac"][k])});layer(-2.8,2.88,g=>{for(let k=0;k<9;k++){let x=k*.39;stone(g,x,.06,Math.sin(k)*.15,.12+k%2*.05,cream)}});layer(-.9,-2.6,g=>{for(let k=0;k<4;k++)form(g,k*.76,1.2+Math.sin(k)*.35,0,[[-.32,.11],[-.12,.13],[0,.04],[.15,.16],[.34,.14],[0,-.04]],cream)});
 }
 return {objects,drawers};
}
