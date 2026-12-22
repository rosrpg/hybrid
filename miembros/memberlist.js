/* HYBRID — Memberlist demo data and interactions.
   Replace this array with ForoActivo member variables when integrating the real template. */
const members = [
 {name:"Hwan Gyung Seo",handle:"HWAN",group:"beastman",groupName:"BEASTMAN · FOX",kind:"species",avatar:"assets/member-hwan.jpg",joined:"2025-02-14",last:"2026-12-21T21:14:00",messages:128,profile:"#",pm:"#",emblem:"✹"},
 {name:"Minjae Kim",handle:"MINJAE",group:"hybrid",groupName:"HYBRID · WOLF",kind:"species",avatar:"assets/header-horns.jpg",joined:"2025-03-02",last:"2026-12-22T10:35:00",messages:94,profile:"#",pm:"#",emblem:"✧"},
 {name:"Seo-yeon Han",handle:"SEO-YEON",group:"human",groupName:"HUMAN",kind:"species",avatar:"assets/header-ravens.jpg",joined:"2025-04-10",last:"2026-12-20T18:20:00",messages:76,profile:"#",pm:"#",emblem:"◉"},
 {name:"Foxy",handle:"FOXY",group:"admin",groupName:"ADMINISTRATION",kind:"staff",avatar:"assets/header-horns.jpg",joined:"2024-11-01",last:"2026-12-22T11:05:00",messages:402,profile:"#",pm:"#",emblem:"✦"},
 {name:"Kitty",handle:"KITTY",group:"moderator",groupName:"MODERATION",kind:"staff",avatar:"assets/header-ravens.jpg",joined:"2024-12-12",last:"2026-12-21T23:10:00",messages:287,profile:"#",pm:"#",emblem:"⌑"},
 {name:"Jiho Yoon",handle:"JIHO",group:"beastman",groupName:"BEASTMAN · DEER",kind:"species",avatar:"assets/member-jiho.jpg",joined:"2025-05-20",last:"2026-12-19T16:42:00",messages:63,profile:"#",pm:"#",emblem:"❧"},
 {name:"Dae-hyun Park",handle:"DAE-HYUN",group:"hybrid",groupName:"HYBRID · RAVEN",kind:"species",avatar:"assets/member-daehyun.jpg",joined:"2025-06-03",last:"2026-12-18T20:15:00",messages:51,profile:"#",pm:"#",emblem:"✧"},
 {name:"Yuna Choi",handle:"YUNA",group:"human",groupName:"HUMAN",kind:"species",avatar:"assets/member-yuna.jpg",joined:"2025-06-18",last:"2026-12-17T09:20:00",messages:39,profile:"#",pm:"#",emblem:"◉"},
 {name:"The Night Market",handle:"NPC · 01",group:"pnj",groupName:"NON-PLAYER CHARACTER",kind:"community",avatar:"assets/member-pnj.jpg",joined:"2025-01-01",last:"2026-12-16T12:00:00",messages:0,profile:"#",pm:"#",emblem:"✺"},
 {name:"Ara Moon",handle:"ARA",group:"absent",groupName:"TEMPORARILY AWAY",kind:"community",avatar:"assets/member-ara.jpg",joined:"2025-07-04",last:"2026-11-30T13:00:00",messages:22,profile:"#",pm:"#",emblem:"☾"},
 {name:"Noah Lee",handle:"NOAH",group:"hiatus",groupName:"ON HIATUS",kind:"community",avatar:"assets/member-noah.jpg",joined:"2025-08-11",last:"2026-10-02T08:00:00",messages:17,profile:"#",pm:"#",emblem:"☁"},
 {name:"Mira Kang",handle:"MIRA",group:"inactive",groupName:"NO GROUP COLOR",kind:"community",avatar:"assets/member-mira.jpg",joined:"2025-09-08",last:"2026-08-14T15:10:00",messages:4,profile:"#",pm:"#",emblem:"—"},
 {name:"Soo-jin Lim",handle:"SOO-JIN",group:"beastman",groupName:"BEASTMAN · CAT",kind:"species",avatar:"assets/member-soojin.jpg",joined:"2025-10-12",last:"2026-12-15T21:00:00",messages:31,profile:"#",pm:"#",emblem:"❋"},
 {name:"Eunwoo Shin",handle:"EUNWOO",group:"hybrid",groupName:"HYBRID · FOX",kind:"species",avatar:"assets/member-eunwoo.jpg",joined:"2025-11-05",last:"2026-12-14T19:30:00",messages:28,profile:"#",pm:"#",emblem:"✧"},
 {name:"Jae-in Kwon",handle:"JAE-IN",group:"human",groupName:"HUMAN",kind:"species",avatar:"assets/member-jaein.jpg",joined:"2025-11-23",last:"2026-12-12T11:10:00",messages:19,profile:"#",pm:"#",emblem:"◉"},
 {name:"Mister Han",handle:"MR. HAN",group:"pnj",groupName:"NON-PLAYER CHARACTER",kind:"community",avatar:"assets/member-mrhan.jpg",joined:"2025-01-01",last:"2026-12-10T12:00:00",messages:0,profile:"#",pm:"#",emblem:"✺"},
 {name:"Ye-rim Baek",handle:"YE-RIM",group:"absent",groupName:"TEMPORARILY AWAY",kind:"community",avatar:"assets/member-yerim.jpg",joined:"2025-12-03",last:"2026-11-21T17:00:00",messages:12,profile:"#",pm:"#",emblem:"☾"},
 {name:"Tae-oh Nam",handle:"TAE-OH",group:"inactive",groupName:"NO GROUP COLOR",kind:"community",avatar:"assets/member-taeoh.jpg",joined:"2026-01-09",last:"2026-07-02T08:45:00",messages:2,profile:"#",pm:"#",emblem:"—"}
];

const pageSize = 12;
let currentPage = 1;
const grid = document.getElementById("memberGrid");
const search = document.getElementById("memberSearch");
const groupFilter = document.getElementById("groupFilter");
const sortSelect = document.getElementById("sortMembers");
const pagination = document.getElementById("pageNumbers");
const emptyState = document.getElementById("emptyState");

const formatDate = value => new Intl.DateTimeFormat("es-AR",{day:"2-digit",month:"2-digit",year:"numeric"}).format(new Date(value+"T12:00:00"));
const formatLast = value => new Intl.DateTimeFormat("es-AR",{day:"2-digit",month:"short",year:"numeric"}).format(new Date(value));
const escapeHTML = value => String(value).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

function getFilteredMembers(){
 const q=search.value.trim().toLocaleLowerCase("es");
 const group=groupFilter.value;
 const list=members.filter(m=>(group==="all"||m.group===group) && (!q||`${m.name} ${m.handle} ${m.groupName}`.toLocaleLowerCase("es").includes(q)));
 const sort=sortSelect.value;
 list.sort((a,b)=>{
   if(sort==="messages") return b.messages-a.messages;
   if(sort==="joined") return new Date(b.joined)-new Date(a.joined);
   if(sort==="name") return a.name.localeCompare(b.name,"es");
   return new Date(b.last)-new Date(a.last);
 });
 return list;
}
function cardTemplate(m){
 const status=m.group==="inactive"?"INACTIVE":m.group==="absent"?"ABSENT":m.group==="hiatus"?"HIATUS":m.group==="admin"?"ADMIN TEAM":m.group==="moderator"?"MOD TEAM":m.group==="pnj"?"CITY FILE":"ACTIVE MEMBER";
 const variant=m.kind==="species"?"species":(m.group==="admin"||m.group==="moderator"?"staff":"community");
 return `<article class="member-card ${variant} ${m.group}" data-group="${m.group}">
   <div class="member-photo">
     <img src="${escapeHTML(m.avatar)}" alt="Avatar de ${escapeHTML(m.name)}" loading="lazy" onerror="this.onerror=null;this.src='assets/member-placeholder.jpg'">
     <span class="member-group-tag">${escapeHTML(status)}</span>
     <div class="member-photo-name">${escapeHTML(m.name)}</div>
   </div>
   ${variant!=="species"?`<span class="member-emblem" aria-hidden="true">${escapeHTML(m.emblem)}</span>`:""}
   <div class="member-content">
     <div class="member-subtitle"><span>${escapeHTML(m.groupName)}</span><i class="online" title="Estado de conexión ilustrativo"></i></div>
     <div class="member-meta">
       <div><span>LAST SEEN</span><b>${formatLast(m.last)}</b></div>
       <div><span>JOINED</span><b>${formatDate(m.joined)}</b></div>
       <div><span>MESSAGES</span><b>${m.messages.toLocaleString("es-AR")}</b></div>
       <div><span>ACCOUNT</span><b>${escapeHTML(m.handle)}</b></div>
     </div>
     <div class="member-card-links"><a href="${escapeHTML(m.profile)}">VIEW PROFILE ↗</a><a class="icon-link" href="${escapeHTML(m.pm)}" aria-label="Enviar mensaje a ${escapeHTML(m.name)}" title="Enviar mensaje">✉</a></div>
   </div>
 </article>`;
}
function render(){
 const filtered=getFilteredMembers();
 const pages=Math.max(1,Math.ceil(filtered.length/pageSize));
 currentPage=Math.min(currentPage,pages);
 const start=(currentPage-1)*pageSize;
 const visible=filtered.slice(start,start+pageSize);
 grid.innerHTML=visible.map(cardTemplate).join("");
 emptyState.hidden=filtered.length!==0;
 grid.hidden=filtered.length===0;
 document.getElementById("totalMembers").textContent=members.length;
 document.getElementById("resultsLabel").textContent=filtered.length?`SHOWING ${start+1}–${Math.min(start+pageSize,filtered.length)} OF ${filtered.length} MEMBERS`:"NO MEMBERS FOUND";
 document.getElementById("prevPage").disabled=currentPage===1;
 document.getElementById("nextPage").disabled=currentPage===pages;
 pagination.innerHTML=Array.from({length:pages},(_,i)=>`<button type="button" data-page="${i+1}" class="${i+1===currentPage?"active":""}" aria-label="Página ${i+1}" ${i+1===currentPage?'aria-current="page"':""}>${i+1}</button>`).join("");
}
[search,groupFilter,sortSelect].forEach(el=>el.addEventListener(el===search?"input":"change",()=>{currentPage=1;render()}));
document.getElementById("prevPage").addEventListener("click",()=>{if(currentPage>1){currentPage--;render()}});
document.getElementById("nextPage").addEventListener("click",()=>{const pages=Math.max(1,Math.ceil(getFilteredMembers().length/pageSize));if(currentPage<pages){currentPage++;render()}});
pagination.addEventListener("click",e=>{const btn=e.target.closest("[data-page]");if(btn){currentPage=Number(btn.dataset.page);render()}});
render();

/* Conecta los botones del header a la misma preferencia de tema de la skin. */
const root=document.documentElement;
const themeToggle=document.getElementById("themeToggle");
if(themeToggle){
 const saved=localStorage.getItem("hybrid-theme");
 if(saved==="light"||saved==="dark")root.dataset.theme=saved;
 const update=()=>{themeToggle.textContent=root.dataset.theme==="dark"?"☾":"☼";themeToggle.setAttribute("aria-label",root.dataset.theme==="dark"?"Activar modo claro":"Activar modo oscuro")};
 update();
 themeToggle.addEventListener("click",()=>{root.dataset.theme=root.dataset.theme==="dark"?"light":"dark";localStorage.setItem("hybrid-theme",root.dataset.theme);update()});
}
const searchPanel=document.getElementById("searchPanel");
document.getElementById("searchToggle")?.addEventListener("click",()=>{searchPanel.hidden=!searchPanel.hidden;if(!searchPanel.hidden)document.getElementById("searchInput").focus()});
document.getElementById("closeSearch")?.addEventListener("click",()=>searchPanel.hidden=true);
document.getElementById("searchForm")?.addEventListener("submit",e=>{e.preventDefault();const q=document.getElementById("searchInput").value.trim();if(q){search.value=q;currentPage=1;render();searchPanel.hidden=true}});
const weatherPopup=document.getElementById("weatherPopup"),weatherToggle=document.getElementById("weatherToggle");
document.getElementById("closeWeather")?.addEventListener("click",()=>{weatherPopup.hidden=true;weatherToggle.setAttribute("aria-expanded","false")});
weatherToggle?.addEventListener("click",()=>{weatherPopup.hidden=!weatherPopup.hidden;weatherToggle.setAttribute("aria-expanded",String(!weatherPopup.hidden))});
