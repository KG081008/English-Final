// Hinged cut-card portraits; wardrobe and tools distinguish each supporting speaker.
function supportingPlayer(page,unit){
 const outfits={
  0:["Office clerk","#70828d","#d9bb83","#6a4537","#413738"],
  1:["Ward attendant","#a9c9bc","#f1e9d0","#a06446","#3e3339"],
  2:["Bardhan","#b77b46","#809366","#88563d","#6a6256"],
  3:["Family voice","#a45561","#ce995a","#a3684d","#45333a"],
  7:["Bookseller","#437c76","#dcb278","#975d41","#51444b"]
 };
 const spec=outfits[page];if(!spec)return null;
 const [speaker,cloth,trim,skin,hair]=spec;
 const base=unit(page===2?2.23:1.38,page===2?2.91:1.73),g=grp(base),head=grp(g,0,1.39,.035),arm=grp(g,-.23,1.24,.11);
 const feet=[grp(g,-.135,.1,0),grp(g,.14,.1,.005)];
 function cut(p,outline,c,z=0,border=false){
  if(border){
   const backing=form(p,0,0,z-.03,outline,cream,.025);
   backing.scale.set(1.065,1.045,1);
  }
  return form(p,0,0,z,outline,c,.032);
 }
 function oval(p,x,y,z,rx,ry,c){
  const piece=mesh(p,new T.SphereGeometry(1,12,8),c,x,y,z);piece.scale.set(rx,ry,.032);return piece;
 }
 feet.forEach(f=>{cut(f,[[-.09,.42],[.09,.42],[.09,.01],[.13,-.045],[-.12,-.045],[-.1,.1]],ink,0,true);});
 const coat=grp(g);
 cut(coat,[[-.28,1.31],[-.13,1.39],[.14,1.39],[.32,1.22],[.26,.91],[.32,.42],[-.32,.42],[-.26,.99]],cloth,0,true);
 cut(coat,[[-.17,1.36],[0,1.2],[.13,1.38],[.07,1.41],[-.1,1.42]],trim,.046);
 cut(coat,[[.04,1.19],[.13,1.23],[.22,.48],[.1,.46]],trim,.043);
 cut(coat,[[-.25,1.1],[-.12,.96],[-.23,.47],[-.3,.45]],cloth,.046);
 cut(head,[[-.235,.34],[-.16,.47],[.09,.5],[.22,.36],[.21,.18],[.135,.038],[-.012,-.01],[-.17,.074],[-.24,.22]],skin,.018,true);
 cut(head,[[-.24,.23],[-.26,.385],[-.17,.525],[.02,.559],[.17,.51],[.235,.39],[.215,.29],[.122,.364],[.055,.427],[-.095,.363],[-.19,.34]],hair,.062);
 oval(head,-.106,.25,.09,.068,.027,cream);oval(head,.101,.251,.09,.057,.024,cream);
 for(const x of [-.12,.087]){oval(head,x,.246,.123,.019,.02,ink);beam(head,x-.045,.301,.107,x+.048,.315,.109,.016,hair);}
 cut(head,[[-.014,.247],[.018,.242],[.047,.163],[-.019,.154]],"#ad7652",.097);
 beam(head,-.065,.104,.11,.064,.113,.11,.013,ink);
 cut(arm,[[-.075,.03],[.085,.03],[.051,-.175],[-.09,-.253],[-.147,-.165]],cloth,0,true);
 cut(arm,[[-.13,-.18],[-.064,-.226],[-.22,-.34],[-.37,-.31],[-.395,-.25],[-.29,-.26]],skin,.04,true);
 if(page===0||page===7){
  for(const x of [-.105,.1]){const ring=mesh(head,new T.TorusGeometry(.073,.009,5,16),gold,x,.25,.14);ring.scale.y=.76;}
  beam(head,-.034,.263,.143,.032,.263,.143,.014,gold);
 }
 if(page===1){cut(head,[[-.21,.43],[-.148,.565],[.164,.565],[.208,.435]],cream,.121);box(head,0,.505,.165,.078,.02,.009,terr);box(head,0,.505,.165,.02,.077,.009,terr);}
 if(page===2){cut(head,[[-.29,.39],[-.23,.52],[-.025,.6],[.19,.55],[.28,.41],[.21,.435],[-.14,.466]],trim,.115,true);cut(head,[[-.11,.13],[-.032,.162],[.016,.145],[.073,.16],[.13,.122],[.018,.125]],hair,.128);}
 if(page===3){oval(head,.225,.41,.005,.115,.132,hair);oval(head,.176,.145,.12,.031,.048,gold);oval(head,0,.328,.13,.017,.017,terr);}
 if(page===0){box(arm,-.26,-.25,.106,.25,.29,.035,cream);box(arm,-.26,-.18,.131,.17,.013,.009,ink);}
 if(page===7){
  const stall=grp(base,.58,0,.29);
  for(const x of [-.82,.82])for(const z of [-.32,.32])box(stall,x,.4,z,.08,.8,.08,wood);
  box(stall,0,.81,0,1.94,.13,.86,wood);box(stall,0,.64,.39,1.86,.33,.07,pine);sign(stall,0,.64,.435,1.48,.25,"POETRY & BOOKS",pine,cream);
  for(let j=0;j<4;j++)for(let n=0;n<2+j%2;n++){
   const stack=grp(stall,-.65+j*.42,.898+n*.073,.07*Math.cos(j));stack.rotation.y=.09*Math.sin(j*3+n);
   box(stack,0,0,0,.36,.062,.49,cream);box(stack,0,.034,0,.38,.016,.51,[terr,plum,sage,gold][(n+j)%4]);}
  for(const x of [-.92,.92])beam(stall,x,0,-.4,x,2.27,-.4,.052,wood);
  for(let k=0;k<8;k++){const awning=box(stall,-.837+k*.24,2.24,-.04,.24,.055,.84,k%2?cream:terr);awning.rotation.x=.13;}
  batch(stall);
 }
 [coat,head,arm,...feet].forEach(batch);
 coat.traverse(o=>{if(o.isMesh)o.receiveShadow=false;}); // Keep the moving joints separate.
 return {g,head,arm,feet,speaker};
}
