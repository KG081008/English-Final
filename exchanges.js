// Original dialogue written for this adaptation.
const exchanges=[
 [
  [
   "Death · to herself",
   "All these years, I signed for other people. This is the first paper with my name on it."
  ],
  [
   "Death",
   "Is there a form for handing back an eternity?"
  ],
  [
   "Office clerk",
   "Just the keys. You can keep the box."
  ],
  [
   "Death",
   "It looked bigger from your side of the desk."
  ]
 ],
 [
  [
   "Narrator",
   "In the maternity ward, a baby draws breath. Outside his door, Death tries to steady hers."
  ],
  [
   "Laila",
   "Through there? The one everyone is talking about?"
  ],
  [
   "Ward attendant",
   "Through there, a baby is trying to sleep."
  ],
  [
   "Laila",
   "Then I’ll lower my voice."
  ]
 ],
 [
  [
   "Narrator",
   "Bardhan has been watching this branch for days. This morning he lets Darius reach for the fruit."
  ],
  [
   "Darius",
   "Which one should I pick?"
  ],
  [
   "Bardhan",
   "Cup it in your hand. See if it lets go."
  ],
  [
   "Darius",
   "Here. You should have the first one."
  ]
 ],
 [
  [
   "Darius · to himself",
   "I traced the road from our new window. I lost it just where the old garden ought to be."
  ],
  [
   "Darius",
   "Can you see our old garden from up here?"
  ],
  [
   "Family member",
   "Look how much of the city you can see."
  ],
  [
   "Darius",
   "I was looking for one person."
  ]
 ],
 [
  [
   "Cigarette · aside",
   "Somebody strikes a match. For everyone else the evening is just beginning."
  ],
  [
   "Laila",
   "How long have they been talking?"
  ],
  [
   "Cigarette · aside",
   "Half my life, by the look of this ash."
  ],
  [
   "Laila",
   "And I nearly missed the whole thing."
  ]
 ],
 [
  [
   "Laila · to herself",
   "I came in to get out of the rain. Then I heard a voice, and the room was empty."
  ],
  [
   "Laila",
   "It’s quiet under your roof."
  ],
  [
   "Temple",
   "I used to know who was coming by the sound of their shoes."
  ],
  [
   "Laila",
   "Will you tell me about them?"
  ]
 ],
 [
  [
   "Narrator",
   "Darius opens the door. Laila waits on the step while he turns back toward the room."
  ],
  [
   "Darius",
   "She used to leave that window open."
  ],
  [
   "Laila",
   "Would you like me to close it?"
  ],
  [
   "Darius",
   "Leave it a little longer."
  ]
 ],
 [
  [
   "Laila · to herself",
   "I used to know exactly what to say when a life ended. On the way to Goa, I keep losing my place."
  ],
  [
   "Laila",
   "Have you anything small enough to take with me?"
  ],
  [
   "Bookseller",
   "Poems. You can finish one between here and the gate."
  ],
  [
   "Laila",
   "I think I’ll need the whole journey."
  ]
 ],
 [
  [
   "Narrator",
   "At the shore, Laila closes her book. Darius makes a little room beside him."
  ],
  [
   "Laila",
   "I had something ready to say on the way here."
  ],
  [
   "Darius",
   "You can sit here while you remember it."
  ],
  [
   "Laila",
   "I can sit here even if I don’t."
  ]
 ]
];
const sceneryReadings=[
 [["The city beneath the office","Divine distance","From the office, a whole city fits in one glance. No single life takes up enough space to interrupt a decision about everyone’s future."],["Repeated arches","Institutional order","The arches repeat after Laila’s post disappears. Their rhythm gives a visual form to the institution’s ability to carry on without her."]],
 [["Morning windows","Simultaneous lives","The ward holds two extraordinary arrivals. Beyond it, a city full of windows catches the same morning light. We can imagine any one of them framing another beginning."],["The crowded skyline","Dependence","Seen from a distance, Mumbai looks self-sufficient. The newborn draws our attention to all the people whose care makes one life possible."]],
 [["Garden wall and roofs","The boundary of ownership","The city continues on the other side of the garden wall. The boundary that matters to Bardhan is much closer: he tends a tree whose fruit someone else can claim."],["The canopy","Time in a living thing","Rooflines can be drawn all at once. A canopy has to grow, leaf by leaf. That slower timescale makes the work behind Darius’s memory visible."]],
 [["The distant balconies","Class and visibility","Moving upstairs gives the family a wider view. Bardhan occupies a smaller and smaller part of it, even as he remains central to the child’s memory."],["Shared windows","Private grief in public space","Repeated windows suggest interchangeable homes. Darius knows that the particular people behind a window make its loss impossible to replace."]],
 [["Lit rooftops","Other people’s evenings","From this roof, whole gatherings elsewhere register as points of light. The cigarette’s brief narration reverses that distance by asking us to notice a single evening very closely."],["The night sky","Different clocks","The sky will still look much the same after the party. For the cigarette telling the story, these minutes account for almost everything."]],
 [["Rain over Mumbai","Shared weather, separate losses","Rain crosses the temple boundary freely. A visitor can step back outside, while the building stays to hold the traces of the people who have sheltered there."],["The changing street","Memory held in place","The outline of a street can survive the loss of a building. What disappears with the temple is the particular place where its visitors could return."]],
 [["The neighbourhood beyond the window","A private absence","Other windows still open in the morning. From Darius’s room, that ordinary continuity gives the loss inside his home a sharper outline."],["The threshold","Listening across a distance","Laila can stand close enough to hear Darius without knowing exactly what the house feels like to him. The view through the doorway stays partial."]],
 [["The departing city","Time for rehearsal","Distance opens between Mumbai and the meeting ahead. Laila fills that interval with poetry, trying out words she may never actually speak."],["The runway","An unfinished conversation","A runway gives departure a clear direction. Laila’s coming conversation has no comparable route drawn out for her."]],
 [["The Goan horizon","An ending within a larger world","The eye can travel beyond the two figures to the far headland. Their meeting occupies a small place on this coast and a very large place in the lives that brought them here."],["The returning water","Repetition and loss","Another wave reaches the shore, but it cannot bring back the last moment. The repeated shape helps us see the difference between time continuing and a particular life returning."]]
];
let exchangePage=-1,exchangeLine=-1,exchangeStart=0;
let spokenClip=null,pauseBetweenLines=0;
function stopVoice(){
 clearTimeout(pauseBetweenLines);
 if(spokenClip){spokenClip.onended=null;spokenClip.pause();spokenClip=null;}
}
function balanceAudio(){
 const level=Number(document.querySelector("#mix").value)/100;
 music.volume=level*(spokenClip && !spokenClip.paused ? .34 : 1);
 if(spokenClip)spokenClip.volume=level;
}
function stopExchange(){stopVoice();balanceAudio();exchangeLine=-1;document.querySelector("#exchange").hidden=true;}
function showLine(i,n){
 if(n>=exchanges[i].length){stopExchange();return;}
 stopVoice();exchangePage=i;exchangeLine=n;exchangeStart=performance.now();
 const [who,words]=exchanges[i][n],panel=document.querySelector("#exchange");panel.hidden=false;
 panel.querySelector("strong").textContent=who;panel.querySelector("p").textContent=words;
 const clip=new Audio("assets/voices/"+i+"-"+n+".mp3");spokenClip=clip;
 balanceAudio();clip.onplaying=()=>{if(spokenClip===clip)balanceAudio();};
 clip.onended=()=>{if(spokenClip===clip)pauseBetweenLines=setTimeout(()=>showLine(i,n+1),n===3?1150:[350,440,370][n]);};
 clip.play().catch(()=>{if(spokenClip===clip){stopVoice();balanceAudio();}});
 document.querySelector("#continueLine").textContent=n===3?"Finish":"Next line →";
}
function actExchange(i,k,p){
 if(exchangeLine<0||exchangePage!==i||backgroundView.inside||reduced)return;
 const age=(performance.now()-exchangeStart)/1000,turn=exchanges[i][exchangeLine][0];
 if(turn==="Narrator")return;
 const speaker=turn.startsWith("Darius")?(i===6||i===8?1:0):/Office clerk|Ward attendant|Bardhan|Family member|Bookseller/.test(turn)?1:/Cigarette|Temple/.test(turn)?-1:0;
 const gesture=Math.min(1,age*4)*Math.exp(-age*.43),direction=k?-1:1;
 p.g.rotation.y=direction*.19;p.head.rotation.z+=direction*gesture*(speaker===k?.12:.075);
 p.arm.rotation.z+=direction*gesture*(speaker===k?.38:.08);
 p.g.position.x=direction*gesture*.065;p.g.position.y+=gesture*.02*Math.sin(age*4.5);
}
function scenicButtons(i){
 const layer=document.querySelector("#scenicNotes");layer.replaceChildren();
 sceneryReadings[i].forEach(([title,theme,words],k)=>{
  const b=document.createElement("button");b.textContent="+";b.title=b.ariaLabel="Read about "+title;b.className="scenicPin pin"+k;
  b.onclick=()=>{stopExchange();clearBackground();const panel=document.querySelector("#objectStudy");panel.hidden=false;panel.querySelector("h2").textContent=title;panel.querySelector("em").textContent=theme;panel.querySelector("p").textContent=words;anchorStudy(b);};layer.append(b);
 });
}
