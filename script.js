/* ===== PROJECT DATA: edit, add or remove projects here ===== */
/* Optional: add img:"images/yourfile.jpg" to a project to use a real screenshot. */
const P=[
{id:1,t:"EcoTech",c:"Full-Stack",g:"linear-gradient(135deg,#176b4d,#a8d66d)",status:"In Progress",team:"Group project · 4 members",d:"Collaborated on a five-module web application for tracking computer hardware lifecycles and sustainable disposal. Designed and implemented Module 4, the Scrapyard & E-Waste Recycler, managing salvaged spare-part inventory and logging Malaysian DOE SW110 e-waste disposal weights in MySQL.",tools:["Python","Flask","MySQL","HTML/CSS","JavaScript","Bootstrap"],highlights:["Built database-backed inventory and hazardous-waste tracking routes in Flask.","Integrated relational MySQL schemas with a responsive Bootstrap interface."]},
{id:2,t:"MasakGram",c:"Distributed & AI",g:"linear-gradient(135deg,#d65b2d,#f2bd50)",img:"images/masakgram.png",team:"Group project · 4 members",d:"Engineered a distributed client-server application that ingests Malay recipe transcripts, translates them into structured English ingredient lists via local LLM inference with Ollama, and stores calculated nutritional records in MySQL.",tools:["Java","Spring Framework","TCP/IP Sockets","Maven","MySQL","Ollama"],highlights:["Implemented custom TCP/IP socket communication between distributed client and server nodes.","Automated structured NLP parsing and persistence using Spring Framework and Maven."]},
{id:3,t:"E commerce",c:"QA Testing",g:"linear-gradient(135deg,#1768ac,#54c6b0)",img:"images/svvtest.png",team:"Group project · 4 members",d:"Tested an e-commerce application with functional, API, mobile UI, and performance checks across product categories and product detail flows.",tools:["JMeter","Postman","Appium","Node.js","Android/Java"],highlights:["Validated app startup and product categories, including men's and women's clothing.","Tested product detail flows and automated API and mobile UI checks."]},
{id:4,t:"Coffee Shop Management System",c:"Systems",g:"linear-gradient(135deg,#49362d,#c18a57)",d:"Built a console-based point-of-sale and operations management system, coffeeshopdb, supporting role-based access control for managers and baristas, real-time order processing, and automated sales reporting.",tools:["C++","MySQL","MySQL Connector/C++","phpMyAdmin"],highlights:["Connected native C++ application logic directly to a relational MySQL database.","Separated operational permissions between barista order entry and manager sales analytics."]},
{id:5,t:"Inclusive Sign Language Recognition Prototype",c:"Computer Vision & ML",g:"linear-gradient(135deg,#6345a8,#c58be8)",team:"Group project · 4 members",d:"Developed a real-time hand-gesture classification prototype, Basic Sign Language Recognition using Image Classification for Inclusive Communication, trained on curated static hand sign datasets to translate gestures into readable text.",tools:["Image Classification","Teachable Machine","Computer Vision"],highlights:["Curated and balanced multi-class hand gesture image datasets to improve recognition accuracy.","Built an accessible, low-latency inference workflow for assistive communication."]}
];

/* ===== helpers ===== */
const $=s=>document.querySelector(s),$$=s=>document.querySelectorAll(s);
function art(p){
  if(p.img) return `<div class="art"><img src="${p.img}" alt="${p.t} screenshot" style="width:100%;height:100%;object-fit:cover"></div>`;
  return `<div class="art" style="background:${p.g}"><svg viewBox="0 0 400 300" width="100%" height="100%" aria-hidden="true"><circle cx="320" cy="70" r="90" fill="#fff" opacity=".12"/><circle cx="70" cy="250" r="110" fill="#000" opacity=".1"/><text x="24" y="60" fill="#fff" font-size="26" font-weight="900" font-family="Lato">${p.t}</text></svg></div>`;
}
function tiles(list){
  return `<div class="grid">`+list.map(p=>`<button class="tile" data-id="${p.id}" aria-label="Open ${p.t}">${art(p)}<div class="ov"><strong>${p.t}</strong><span>${p.c}</span>${p.status||p.team?`<span>${[p.status,p.team].filter(Boolean).join(" · ")}</span>`:""}</div></button>`).join("")+`</div>`;
}

/* ===== project grid + filter (Home and Work pages) ===== */
function renderTiles(list){
  const box=$("[data-tiles]"); if(!box) return;
  box.innerHTML=tiles(list);
  box.querySelectorAll(".tile").forEach(t=>t.onclick=()=>openProject(+t.dataset.id));
}
const box=$("[data-tiles]");
if(box) renderTiles(box.dataset.tiles==="all"?P:P.slice(0,+box.dataset.tiles));
$$(".chip").forEach(c=>c.onclick=()=>{
  $$(".chip").forEach(x=>x.setAttribute("aria-pressed",x===c));
  const k=c.textContent; renderTiles(k==="All"?P:P.filter(p=>p.c===k));
});

/* ===== project detail modal ===== */
function openProject(id){
  const p=P.find(x=>x.id===id);
  $("#sh").innerHTML=`<button class="x" aria-label="Close">×</button><div style="aspect-ratio:16/7;position:relative">${art(p)}</div><div class="body"><h1 style="font-size:34px"><b>${p.t}</b></h1><p style="color:var(--mut)">${p.c}</p>${p.status||p.team?`<p>${[p.status,p.team].filter(Boolean).map(item=>`<span class="tag">${item}</span>`).join("")}</p>`:""}<p>${p.d}</p><p>${p.tools.map(t=>`<span class="tag">${t}</span>`).join("")}</p><h2>Highlights</h2><ul class="highlights">${p.highlights.map(item=>`<li>${item}</li>`).join("")}</ul></div>`;
  $("#md").classList.add("open"); $("#sh .x").focus(); $("#sh .x").onclick=closeProject;
}
function closeProject(){$("#md").classList.remove("open")}
$("#md").onclick=e=>{if(e.target.id==="md")closeProject()};
addEventListener("keydown",e=>{if(e.key==="Escape")closeProject()});

/* ===== animated skill bars (About) ===== */
setTimeout(()=>$$(".fill").forEach(f=>f.style.width=f.dataset.w+"%"),150);

/* ===== contact form validation (Contact) ===== */
const sd=$("#sd");
if(sd) sd.onclick=()=>{
  const n=$("#n").value.trim(),e=$("#em").value.trim(),m=$("#ms").value.trim(),okMail=/^\S+@\S+\.\S+$/.test(e);
  $("#e1").textContent=n?"":"Please tell me your name.";
  $("#e2").textContent=okMail?"":"Enter an email like name@example.com.";
  $("#e3").textContent=m.length>9?"":"Write at least 10 characters.";
  if(n&&okMail&&m.length>9) $("#res").innerHTML='<span class="ok">✓ Thank you, '+n.replace(/</g,"&lt;")+'! Your message has been sent.</span>';
  /* To send real email, connect this to Formspree or EmailJS here. */
};

/* ===== dark mode toggle (remembered between pages) ===== */
const store={get:k=>{try{return localStorage.getItem(k)}catch(e){return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}}};
const root=document.documentElement;
if(store.get("theme")) root.dataset.theme=store.get("theme");
$("#tt").onclick=()=>{const dark=getComputedStyle(root).getPropertyValue("--bg").trim()==="#121212";root.dataset.theme=dark?"light":"dark";store.set("theme",root.dataset.theme)};
