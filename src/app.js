
/* ============================================================
   ESTADO Y GUARDADO (privado: solo tu cuenta)
   ============================================================ */
const KEY="ciberacademia-frp-v1";
function blank(){return {name:"",pledge:false,explore:false,quiz:{},prac:{},notes:{},exams:{},labs:{},cards:{},projects:[],seen:{},voice:true,rate:1,days:{},placed:-1,apuntes:{},sim:{},diagDone:false,updated:0};}
let S=blank();
try{const raw=localStorage.getItem(KEY); if(raw) S=Object.assign(blank(),JSON.parse(raw));}catch(e){}
let dbRef=null, saving=false, pending=false, saveTimer=null;
function save(){ S.updated=Date.now(); try{ const dk=dayKey(); S.days[dk]=(S.days[dk]||0)+1; }catch(e){} try{localStorage.setItem(KEY,JSON.stringify(S));}catch(e){} clearTimeout(saveTimer); saveTimer=setTimeout(flush,1200); }
async function flush(){ if(!dbRef) return; if(saving){pending=true;return;} saving=true;
  try{ await dbRef.set({s:JSON.stringify(S),at:S.updated}); setSync("Guardado en tu cuenta (privado)"); }catch(e){ setSync("Sin conexión con la cuenta: guardado en este navegador"); }
  saving=false; if(pending){pending=false;flush();} }
function setSync(t){const el=document.getElementById("sync"); if(el) el.textContent=t;}
async function connect(){
  const c=window.claude; if(!c||!c.use) return;
  const timer=setTimeout(()=>setSync("Guardando en este navegador"),10000);
  try{
    const [db,user]=await Promise.all([c.use("db"),c.use("user")]);
    if(!db||!user){clearTimeout(timer);return;}
    const id=await user.id(); if(!id){clearTimeout(timer);return;}
    dbRef=db.doc("data/users/"+id+"/progreso");
    const snap=await dbRef.get(); clearTimeout(timer);
    if(snap.exists){ const d=snap.data()||{}; if(d.s && (d.at||0)>=(S.updated||0)){ S=Object.assign(blank(),JSON.parse(d.s)); try{localStorage.setItem(KEY,JSON.stringify(S));}catch(e){} if(route.v!=="unit") render(); } else flush(); }
    else flush();
    setSync("Guardado en tu cuenta (privado)");
  }catch(e){clearTimeout(timer); setSync("Guardando en este navegador");}
}

/* ============================================================
   REGLAS ACADÉMICAS
   ============================================================ */
const PASS=70;
const uid=(l,u)=>l+"-"+u;
const qScore=(l,u)=>S.quiz[uid(l,u)];
const qPass=(l,u)=>(qScore(l,u)||0)>=PASS;
const ePass=(l,k)=>(S.exams[l+"-"+k]||0)>=PASS;
const LVC=["var(--l1)","var(--l2)","var(--l3)","var(--l4)","var(--l5)","var(--l6)","var(--l7)"];
function levelOpen(li){ if(S.explore) return true; if(li===0) return true; if(li<=S.placed) return true; return ePass(li-1,"final"); }
function unitOpen(li,ui){ if(S.explore) return true; if(!levelOpen(li)) return false; if(ui===0) return true; if(ui===3 && !ePass(li,"parcial")) return false; return qPass(li,ui-1); }
function examOpen(li,k){ if(S.explore) return true; if(!levelOpen(li)) return false; return k==="parcial"?qPass(li,2):qPass(li,5); }
function levelGrade(li){ const qs=LEVELS[li].units.map((_,u)=>qScore(li,u)||0); const qa=qs.reduce((a,b)=>a+b,0)/qs.length;
  const p=S.exams[li+"-parcial"]||0, f=S.exams[li+"-final"]||0; return Math.round(qa*.3+p*.3+f*.4); }
function levelProgress(li){ const n=LEVELS[li].units.length; let d=0; for(let u=0;u<n;u++) if(qPass(li,u)) d++; if(ePass(li,"parcial")) d++; if(ePass(li,"final")) d++; return d/(n+2); }
function nextStep(){
  for(let li=0;li<LEVELS.length;li++){ if(li<S.placed) continue; if(!levelOpen(li)) return null;
    for(let u=0;u<6;u++){ if(u===3 && !ePass(li,"parcial")) return {li,exam:"parcial"}; if(!qPass(li,u)) return {li,u}; }
    if(!ePass(li,"final")) return {li,exam:"final"}; }
  return {done:true};
}
function curLevel(){ const n=nextStep(); if(!n||n.done) return LEVELS.length-1; return n.li; }
function labOpen(id){ const L=LABS[id]; return S.pledge && (S.explore || unitOpen(L.lv,L.u)); }
function matricula(){ let h=0; const s=(S.name||"estudiante")+"frp"; for(const c of s) h=(h*31+c.charCodeAt(0))>>>0; return "FRP-2026-"+String(h%10000).padStart(4,"0"); }

/* ============================================================
   REPASO ESPACIADO (Leitner)
   ============================================================ */
const DAY=86400000, INTERVALS=[0,1,3,7,14,30];
function allCards(){ const out=[]; LEVELS.forEach((L,li)=>L.units.forEach((U,ui)=>{ if(!(S.quiz[uid(li,ui)]!==undefined || S.seen[uid(li,ui)] || S.explore)) return; U.cards.forEach((c,ci)=>out.push({id:li+"-"+ui+"-"+ci,f:c[0],b:c[1],src:U.t,li})); })); return out; }
function dueCards(){ const now=Date.now(); return allCards().filter(c=>{const s=S.cards[c.id]; return !s || s.due<=now;}); }
function rateCard(id,r){ const s=S.cards[id]||{box:0,due:0}; if(r===0){s.box=0;s.due=Date.now()+10*60000;} else if(r===1){s.due=Date.now()+DAY;} else {s.box=Math.min(s.box+1,5); s.due=Date.now()+INTERVALS[s.box]*DAY;} S.cards[id]=s; save(); }

/* ============================================================
   UTILIDADES DE UI
   ============================================================ */
const $=s=>document.querySelector(s);
const $$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const ICONS={
 home:'<path d="M3 11 12 4l9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',
 book:'<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5"/><path d="M9 7h6"/>',
 term:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="m7 9 3 3-3 3"/><path d="M12 15h5"/>',
 cards:'<rect x="6" y="3" width="14" height="14" rx="2"/><path d="M4 7v12a2 2 0 0 0 2 2h10"/>',
 chat:'<path d="M4 5h16v11H9l-5 4z"/><path d="M8 10h8"/><path d="M8 13h5"/>',
 folder:'<path d="M3 6a1 1 0 0 1 1-1h5l2 2h9a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"/>',
 award:'<circle cx="12" cy="9" r="5"/><path d="m8.5 13-1.5 8 5-3 5 3-1.5-8"/>',
 scale:'<path d="M12 3v18"/><path d="M5 21h14"/><path d="M4 8h16"/><path d="m4 8-2 6a3 3 0 0 0 4 0z"/><path d="m20 8-2 6a3 3 0 0 0 4 0z"/>',
 play:'<path d="M7 4.5v15l13-7.5z" fill="currentColor" stroke="none"/>',
 pause:'<rect x="6" y="4.5" width="4" height="15" rx="1" fill="currentColor" stroke="none"/><rect x="14" y="4.5" width="4" height="15" rx="1" fill="currentColor" stroke="none"/>',
 prev:'<path d="M18 5 9 12l9 7z" fill="currentColor" stroke="none"/><path d="M6 5v14"/>',
 next:'<path d="m6 5 9 7-9 7z" fill="currentColor" stroke="none"/><path d="M18 5v14"/>',
 vol:'<path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16 9a4 4 0 0 1 0 6"/><path d="M18.5 6.5a8 8 0 0 1 0 11"/>',
 mute:'<path d="M4 9h4l5-4v14l-5-4H4z"/><path d="m17 9 5 6"/><path d="m22 9-5 6"/>',
 text:'<path d="M4 6h16"/><path d="M4 11h16"/><path d="M4 16h10"/>',
 check:'<path d="m5 12 5 5 9-10"/>',
 lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
 flag:'<path d="M5 21V4"/><path d="M5 4h11l-2 4 2 4H5"/>',
 bolt:'<path d="M13 3 5 14h6l-1 7 8-11h-6z"/>',
 star:'<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',
 arrow:'<path d="M5 12h14"/><path d="m13 6 6 6-6 6"/>',
 back:'<path d="M19 12H5"/><path d="m11 6-6 6 6 6"/>',
 send:'<path d="M4 12 20 4l-6 16-3-7z"/>',
 brain:'<path d="M9 4a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 2 5 3 3 0 0 0 6 1V5a2 2 0 0 0-3-1z"/><path d="M15 4a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-2 5 3 3 0 0 1-6 1"/>'
};
const I=(n)=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${ICONS[n]||""}</svg>`;
function ring(pct,size,color,label,stroke){ size=size||64; stroke=stroke||6; const r=(size-stroke)/2, c=2*Math.PI*r, off=c*(1-Math.max(0,Math.min(1,pct)));
  return `<svg class="ring" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" aria-hidden="true"><circle class="trk" cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke-width="${stroke}"/><circle class="val" cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="${color}" stroke-width="${stroke}" stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${off}" transform="rotate(-90 ${size/2} ${size/2})"/><text x="50%" y="50%" text-anchor="middle" dominant-baseline="central" font-size="${size*.26}">${label!==undefined?label:Math.round(pct*100)+"%"}</text></svg>`; }

const VIEWS=[["inicio","Inicio","home"],["curso","Curso","book"],["lab","Laboratorio","term"],["repaso","Repaso","cards"],["tutor","Tutor IA","chat"],["portafolio","Portafolio","folder"],["certs","Certificaciones","award"],["legal","Legal","scale"]];
let route={v:"inicio"};
function go(v,extra){ stopPlayer(); { const sh=document.getElementById("sheet"); if(sh) sh.hidden=true; } route=Object.assign({v,att:Date.now(),seed:Date.now()},extra||{}); if(v==="repaso") RV=null;
  if(VIEWS.some(x=>x[0]===v)){ try{history.replaceState(null,"","#"+v);}catch(e){} } render(); window.scrollTo(0,0); }
function toast(t){const el=$("#toast"); el.textContent=t; el.hidden=false; clearTimeout(toast._t); toast._t=setTimeout(()=>el.hidden=true,2400);}
function navHTML(){ const due=S.pledge?dueCards().length:0; return VIEWS.map(([k,l,ic])=>`<button data-go="${k}" ${route.v===k||(k==="curso"&&["unit","exam"].includes(route.v))?'aria-current="page"':''}>${I(ic)}<span>${l}</span>${k==="repaso"&&due?`<span class="badge">${due}</span>`:""}</button>`).join(""); }
function footer(){ return `<footer><div>Desarrollado por <b>FRPROGRAMITY</b> · Christopher Pinales · Nagua, República Dominicana · © 2026</div><div>App de estudio personal. Practica solo en laboratorios propios o autorizados. <a href="#legal" data-go="legal">Privacidad y términos</a></div></footer>`; }
const backBtn=(to,label)=>`<button class="btn ghost sm back" data-go="${to}">${I("back")}${label}</button>`;

function render(){
  $("#nav").innerHTML=navHTML(); $("#who").textContent=S.name||"Estudiante"; bnavRender();
  const v=route.v;
  const fn=VFN[v]||vInicio;
  $("#view").innerHTML=fn()+footer();
  (bind[v]||(()=>{}))();
}
document.addEventListener("click",e=>{ const g=e.target.closest("[data-go]"); if(g){e.preventDefault(); go(g.dataset.go);} });
const bind={};
const BMAIN=["inicio","curso","lab","repaso"];
function bnavRender(){ const b=$("#bnav"); if(!b) return; const cur=["unit","exam"].includes(route.v)?"curso":route.v; const due=S.pledge?dueCards().length:0;
  const item=k=>{ const v=VIEWS.find(x=>x[0]===k); return `<button data-go="${k}" ${cur===k?'aria-current="page"':''}>${I(v[2])}<span>${k==="lab"?"Labs":v[1]}</span>${k==="repaso"&&due?`<span class="badge">${due>99?"99+":due}</span>`:""}</button>`; };
  const inMore=!BMAIN.includes(cur);
  b.innerHTML=BMAIN.map(item).join("")+`<button id="bmore" ${inMore?'aria-current="page"':''}>${I("text")}<span>Más</span></button>`;
  $("#sheet-grid").innerHTML=VIEWS.filter(v=>!BMAIN.includes(v[0])).map(([k,l,ic])=>`<button data-go="${k}" ${cur===k?'aria-current="page"':''}>${I(ic)}<span>${l}</span></button>`).join("");
  $("#bmore").onclick=()=>{ $("#sheet").hidden=false; }; }
document.addEventListener("click",e=>{ const sh=$("#sheet"); if(!sh||sh.hidden) return; if(e.target===sh||e.target.closest("#sheet [data-go]")) sh.hidden=true; });
document.addEventListener("keydown",e=>{ if(e.key==="Escape"){ const sh=$("#sheet"); if(sh) sh.hidden=true; } });

/* ============================================================
   INICIO
   ============================================================ */
function vInicio(){
  const n=nextStep(); const done=LEVELS.reduce((a,L,li)=>a+L.units.filter((_,u)=>qPass(li,u)).length,0);
  const labsDone=Object.keys(S.labs).length; const due=dueCards().length;
  const scores=Object.values(S.quiz).concat(Object.values(S.exams)); const avg=scores.length?Math.round(scores.reduce((a,b)=>a+b,0)/scores.length):null;
  const cl=curLevel(); const overall=LEVELS.reduce((a,_,li)=>a+levelProgress(li),0)/LEVELS.length;
  let next="";
  if(S.pledge && n){
    if(n.done) next=`<div class="next"><span class="eyebrow">Año completado</span><b>¡Terminaste los ${LEVELS.length} niveles!</b><div class="row"><button class="btn primary" data-go="certs">Ver mi ruta de certificaciones ${I("arrow")}</button></div></div>`;
    else { const L=LEVELS[n.li]; const label=n.exam?(n.exam==="parcial"?"Examen parcial":"Examen final"):L.units[n.u].t;
      next=`<div class="next"><span class="eyebrow">Siguiente · Nivel ${n.li+1} · ${n.exam?"evaluación":L.units[n.u].wk}</span><b>${esc(label)}</b><div class="row"><button class="btn primary" id="go-next">${n.exam?"Presentar examen":"Entrar a la clase"} ${I("arrow")}</button>${!n.exam?`<span class="small" style="color:var(--hero-muted)">Con voz y pizarra</span>`:""}</div></div>`; }
  }
  return `<section class="hero"><canvas id="net" aria-hidden="true"></canvas>
    <div style="display:flex;flex-direction:column;gap:10px"><span class="eyebrow">Programa de 2 años · ${LEVELS.length} niveles · ${TOTAL_UNITS*2} semanas</span>
      <h1>${S.name?"Hola, "+esc(S.name)+".":"Bienvenido a tu academia."} Hoy toca aprender a proteger.</h1>
      <p>Tu propio programa de ciberseguridad, al ritmo de una universidad: clases con voz y pizarra, prácticas, laboratorios, parciales y finales.</p>${next}</div>
    <div class="idcard" aria-label="Carnet estudiantil">
      <div class="top"><div><div class="uni">CIBERACADEMIA · FRPROGRAMITY</div><div class="nm">${esc(S.name||"Estudiante")}</div><div class="mat">${matricula()}</div></div>${ring(overall,64,LVC[cl],Math.round(overall*100)+"%",6)}</div>
      <div class="kv"><div><b>${cl+1}</b><span>Nivel</span></div><div><b>${avg===null?"—":avg}</b><span>Promedio</span></div><div><b>${done}/${TOTAL_UNITS}</b><span>Unidades</span></div></div>
      <div class="mat">Especialidad: Ciberseguridad y datos · Año ${cl>=4?2:1}</div></div>
  </section>
  ${!S.pledge?pledgeHTML():""}${homeExtras()}
  <div class="grid4">
    <div class="stat" style="--lv:var(--l1)"><div class="ic">${I("check")}</div><div><b>${done}<small class="muted" style="font-size:.8rem">/${TOTAL_UNITS}</small></b><span>Unidades aprobadas</span></div></div>
    <div class="stat" style="--lv:var(--l2)"><div class="ic">${I("star")}</div><div><b>${avg===null?"—":avg}</b><span>Promedio general</span></div></div>
    <div class="stat" style="--lv:var(--l3)"><div class="ic">${I("flag")}</div><div><b>${labsDone}<small class="muted" style="font-size:.8rem">/${Object.keys(LABS).length}</small></b><span>Banderas capturadas</span></div></div>
    <div class="stat" style="--lv:var(--l4)"><div class="ic">${I("brain")}</div><div><b>${due}</b><span>Tarjetas para hoy</span></div></div>
  </div>
  <div class="row between"><h2>Tus niveles</h2><button class="btn ghost sm" data-go="curso">Ver plan completo ${I("arrow")}</button></div>
  <div class="grid2">${LEVELS.map((L,li)=>{const p=levelProgress(li); const open=levelOpen(li);
    return `<button class="lvcard" data-lvl="${li}" data-n="0${li+1}" style="--lv:${LVC[li]}" ${open?"":"disabled"}>${ring(p,58,LVC[li],open?Math.round(p*100)+"%":"—",5)}<span class="t"><span class="eyebrow" style="color:var(--lv)">Nivel ${li+1} · ${L.months}</span><b>${esc(L.name)}</b><span>${open?(ePass(li,"final")?"Aprobado con "+levelGrade(li):"6 unidades · parcial · final"):"Se abre al aprobar el final del nivel "+li}</span></span></button>`;}).join("")}</div>
  <details class="panel flat"><summary style="cursor:pointer;font-weight:600">Ajustes de la app</summary>
    <div class="grid2" style="margin-top:12px"><div style="display:flex;flex-direction:column;gap:6px"><label class="f" for="set-name">¿Cómo te llamo?</label><input class="inp" id="set-name" value="${esc(S.name)}" placeholder="Tu nombre"></div>
    <div style="display:flex;flex-direction:column;gap:6px"><span class="f">Modo exploración</span><label class="row small" for="set-explore"><input type="checkbox" id="set-explore" ${S.explore?"checked":""}> Desbloquear todos los niveles para revisar el contenido</label></div></div>
    <div class="row"><button class="btn sm" id="reset">Reiniciar mi progreso</button><span class="small muted" id="reset-msg"></span></div>
  </details>`;
}
function pledgeHTML(){ return `<section class="pledge"><div class="ph"></div><div class="pb"><span class="eyebrow">Matrícula · paso único</span><h2>Código del hacker ético</h2>
 <ol><li>Solo practico en sistemas míos o con permiso por escrito del dueño.</li><li>Uso lo que aprendo para proteger, nunca para dañar, espiar o robar.</li><li>Si encuentro una falla, la reporto en privado y no la exploto.</li><li>Respeto la privacidad de las personas y la Ley 53-07 de República Dominicana.</li><li>Cuando dudo si algo es legal, pregunto antes de actuar.</li></ol>
 <div class="sign"><div style="display:flex;flex-direction:column;gap:4px;flex:1;min-width:200px"><label class="f" for="sign-name">Firma con tu nombre</label><input class="inp" id="sign-name" value="${esc(S.name)}" placeholder="Tu nombre" style="font-family:var(--f-chalk);font-size:1.5rem;padding:4px 12px"></div><button class="btn primary" id="pledge">${I("check")}Acepto y me matriculo</button></div></div></section>`; }
bind.inicio=()=>{
  const p=$("#pledge"); if(p) p.onclick=()=>{ const nm=$("#sign-name").value.trim().slice(0,40); if(nm) S.name=nm; S.pledge=true; save(); toast("¡Matrícula completada!"); render(); };
  const nx=$("#go-next"); if(nx) nx.onclick=()=>{const n=nextStep(); if(n.exam) go("exam",{li:n.li,k:n.exam}); else go("unit",{li:n.li,u:n.u,tab:"clase"});};
  $$("[data-lvl]").forEach(b=>b.onclick=()=>go("curso",{focus:+b.dataset.lvl}));
  $("#set-name").onchange=e=>{S.name=e.target.value.trim().slice(0,40);save();render();};
  $("#set-explore").onchange=e=>{S.explore=e.target.checked;save();render();};
  let armed=false; $("#reset").onclick=()=>{ if(!armed){armed=true;$("#reset-msg").textContent="Pulsa otra vez para borrar todo tu progreso.";return;} const keep=S.name; S=blank(); S.name=keep; save(); toast("Progreso reiniciado"); render(); };
  netAnim();
};
function netAnim(){
  const cv=$("#net"); if(!cv) return; const ctx=cv.getContext("2d"); const dpr=Math.min(2,window.devicePixelRatio||1);
  const cs=getComputedStyle(document.documentElement); const cols=["--l1","--l2","--l3","--l4"].map(v=>cs.getPropertyValue(v).trim()||"#888");
  let W=0,H=0; const N=34; const pts=[...Array(N)].map((_,i)=>({x:Math.random(),y:Math.random(),vx:(Math.random()-.5)*.0006,vy:(Math.random()-.5)*.0006,c:cols[i%4],r:1.2+Math.random()*1.8}));
  const still=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
  function size(){ const r=cv.getBoundingClientRect(); W=r.width; H=r.height; cv.width=W*dpr; cv.height=H*dpr; ctx.setTransform(dpr,0,0,dpr,0,0); }
  size();
  function frame(){ if(!document.body.contains(cv)) return; ctx.clearRect(0,0,W,H);
    for(const p of pts){ if(!still){p.x+=p.vx;p.y+=p.vy; if(p.x<0||p.x>1)p.vx*=-1; if(p.y<0||p.y>1)p.vy*=-1;} }
    for(let i=0;i<N;i++) for(let j=i+1;j<N;j++){ const a=pts[i],b=pts[j]; const dx=(a.x-b.x)*W, dy=(a.y-b.y)*H, d=Math.hypot(dx,dy); if(d<120){ ctx.strokeStyle=a.c; ctx.globalAlpha=(1-d/120)*.35; ctx.lineWidth=1; ctx.beginPath(); ctx.moveTo(a.x*W,a.y*H); ctx.lineTo(b.x*W,b.y*H); ctx.stroke(); } }
    ctx.globalAlpha=.9; for(const p of pts){ ctx.fillStyle=p.c; ctx.beginPath(); ctx.arc(p.x*W,p.y*H,p.r,0,7); ctx.fill(); }
    ctx.globalAlpha=1; if(!still) requestAnimationFrame(frame); }
  frame(); window.addEventListener("resize",size,{once:true});
}

/* ============================================================
   CURSO
   ============================================================ */
function vCurso(){
  return `<section class="page-head"><span class="eyebrow">Plan de estudios</span><h1>Ciberseguridad y datos</h1><p>Dos años en ${LEVELS.length} niveles. Cada unidad dura dos semanas: clase con voz y pizarra, práctica y un quiz de 5 preguntas sacadas al azar de un banco de 10. A mitad de nivel hay un parcial y al final un examen final. Nota del nivel: 30 % quizzes, 30 % parcial y 40 % final. Necesitas ${PASS} o más para avanzar.</p></section>
  ${LEVELS.map((L,li)=>{ const open=levelOpen(li); const nx=nextStep();
   const isCur=(u,k)=>nx&&!nx.done&&nx.li===li&&(k?nx.exam===k:nx.u===u);
   const unitRow=(U,ui)=>{const ok=unitOpen(li,ui); const sc=qScore(li,ui); const passed=qPass(li,ui);
     return `<li class="step"><button data-unit="${li}-${ui}" ${ok?"":"disabled"}><span class="node ${passed?"done":isCur(ui)?"cur":""}">${passed?I("check"):ok?String(ui+1).padStart(2,"0"):I("lock")}</span><span class="st"><b>${esc(U.t)}</b><span>Unidad ${ui+1} · ${U.wk}${U.lab?" · incluye laboratorio":""}</span></span><span class="tags">${S.seen[uid(li,ui)]?'<span class="chip">Clase vista</span>':""}${sc!==undefined?`<span class="chip ${sc>=PASS?"ok":"bad"}">Quiz ${sc}</span>`:""}</span></button></li>`;};
   const examRow=k=>{const ok=examOpen(li,k); const sc=S.exams[li+"-"+k]; const passed=ePass(li,k);
     return `<li class="step"><button data-exam="${li}-${k}" ${ok?"":"disabled"}><span class="node exam ${passed?"done":isCur(null,k)?"cur":""}"><span>${passed?I("check"):k==="parcial"?"P":"F"}</span></span><span class="st"><b>${k==="parcial"?"Examen parcial":"Examen final"}</b><span>${k==="parcial"?"Unidades 1–3 · 15 preguntas":"Todo el nivel · 25 preguntas"}</span></span><span class="tags">${sc!==undefined?`<span class="chip ${sc>=PASS?"ok":"bad"}">Nota ${sc}</span>`:ok?'<span class="chip acc">Disponible</span>':""}</span></button></li>`;};
   return `${li===0?'<h2 class="yr">Año 1 · Ciberseguridad</h2>':li===4?'<h2 class="yr">Año 2 · Datos y algoritmos</h2>':""}<section class="level" id="lvl-${li}" style="--lv:${LVC[li]}"><div class="lvhead"><span class="num">0${li+1}</span><div class="tx"><span class="eyebrow" style="color:var(--lv)">Nivel ${li+1} · ${L.months}</span><h2>${esc(L.name)}</h2><p class="muted small">${esc(L.goal)}</p></div>${open?(ePass(li,"final")?`<span class="chip ok">Aprobado · ${levelGrade(li)}</span>`:ring(levelProgress(li),52,LVC[li],undefined,5)):`<span class="chip">${I("lock")} Aprueba el final del nivel ${li}</span>`}</div>
   <ol class="path">${L.units.slice(0,3).map((U,i)=>unitRow(U,i)).join("")}${examRow("parcial")}${L.units.slice(3).map((U,i)=>unitRow(U,i+3)).join("")}${examRow("final")}</ol></section>`;}).join("")}`;
}
bind.curso=()=>{ $$("[data-unit]").forEach(b=>b.onclick=()=>{const [li,u]=b.dataset.unit.split("-").map(Number); go("unit",{li,u,tab:"clase"});});
  $$("[data-exam]").forEach(b=>b.onclick=()=>{const [li,k]=b.dataset.exam.split("-"); go("exam",{li:+li,k});});
  if(route.focus!==undefined){ const el=$("#lvl-"+route.focus); if(el) el.scrollIntoView({block:"start"}); } };

/* ============================================================
   UNIDAD: clase con voz + pizarra, práctica, quiz
   ============================================================ */
function vUnit(){
  const {li,u,tab}=route; const L=LEVELS[li], U=L.units[u];
  const tabs=[["clase","Clase","book"],["practica","Práctica","bolt"],["quiz","Quiz","star"]];
  let body="";
  if(tab==="clase") body=classroomHTML();
  if(tab==="practica") body=`<div class="panel"><span class="eyebrow">Práctica de la unidad</span><p style="font-size:1.02rem">${esc(U.practice)}</p>${U.lab?`<div class="row"><button class="btn" id="open-lab">${I("term")}Abrir laboratorio «${esc(LABS[U.lab].name)}»</button></div>`:""}
    <label class="f" for="prac-note">Tu entrega (queda guardada en tu portafolio)</label><textarea class="inp" id="prac-note" placeholder="Describe lo que hiciste, lo que encontraste y lo que aprendiste.">${esc(S.notes[uid(li,u)]||"")}</textarea>
    <div class="row"><button class="btn primary" id="prac-done">${I("check")}${S.prac[uid(li,u)]?"Actualizar entrega":"Entregar práctica"}</button><button class="btn" data-tab="quiz">Ir al quiz ${I("arrow")}</button></div></div>`;
  if(tab==="quiz") body=`<div class="panel"><div class="row between"><span class="eyebrow">Quiz · 5 preguntas al azar · mínimo ${PASS}</span>${qScore(li,u)!==undefined?`<span class="chip ${qPass(li,u)?"ok":"bad"}">Mejor nota ${qScore(li,u)}</span>`:""}</div>${quizHTML(unitQs(li,u),"uq")}</div>`;
  return `${backBtn("curso","Volver al curso")}
  <section class="uhead" style="--lv:${LVC[li]}"><span class="eyebrow" style="color:var(--lv)">Nivel ${li+1} · ${esc(L.name)} · Unidad ${u+1} · ${U.wk}</span><h1>${esc(U.t)}</h1></section>
  <div class="seg" role="tablist">${tabs.map(([k,l,ic])=>`<button role="tab" aria-selected="${tab===k}" data-tab="${k}">${I(ic)}${l}</button>`).join("")}</div>
  ${body}`;
}
bind.unit=()=>{
  const {li,u}=route; const U=LEVELS[li].units[u];
  $$("[data-tab]").forEach(b=>b.onclick=()=>{stopPlayer(); route.tab=b.dataset.tab;render();window.scrollTo(0,0);});
  const ol=$("#open-lab"); if(ol) ol.onclick=()=>go("lab",{lab:U.lab});
  const pd=$("#prac-done"); if(pd) pd.onclick=()=>{S.notes[uid(li,u)]=$("#prac-note").value.slice(0,4000); S.prac[uid(li,u)]=true; save(); toast("Práctica entregada"); render();};
  if(route.tab==="quiz") bindQuiz(unitQs(li,u),"uq",score=>{ const k=uid(li,u); S.quiz[k]=Math.max(S.quiz[k]||0,score); save(); route.att=(route.att||0)+1; });
  if(route.tab==="clase") bindClassroom(li,u);
};

/* ---------- segmentar la lección ---------- */
function segmentLesson(html){
  const d=document.createElement("div"); d.innerHTML=html; const segs=[];
  for(const el of d.children){
    const tag=el.tagName.toLowerCase(); const prev=segs[segs.length-1];
    if(tag==="pre"){ const code=el.textContent.replace(/\s+$/,""); if(prev&&!prev.code){prev.code=code;prev.html+=el.outerHTML;} else segs.push({html:el.outerHTML,text:"",code,items:null,bolds:[]}); continue; }
    if(tag==="ul"||tag==="ol"){ const items=[...el.children].map(li=>({b:(li.querySelector("b")||{}).textContent||"",t:li.textContent.trim()}));
      if(prev&&!prev.items&&!prev.code&&/:\s*$/.test(prev.text)){prev.items=items;prev.html+=el.outerHTML;} else segs.push({html:el.outerHTML,text:"",code:null,items,bolds:[]}); continue; }
    segs.push({html:el.outerHTML,text:el.textContent.replace(/\s+/g," ").trim(),code:null,items:null,bolds:[...el.querySelectorAll("b")].map(b=>b.textContent)});
  }
  segs.forEach(s=>{ let say=s.text; if(s.items) say+=" "+s.items.map(i=>i.t).join(". "); if(s.code) say+=(say?" ":"")+"Mira el ejemplo que escribo en la pizarra.";
    s.say=say.replace(/\s+/g," ").replace(/\(([^)]*)\)/g,", $1,").replace(/ ~ /g," virgulilla ").trim().slice(0,1900); });
  return segs;
}

/* ---------- primitivas de tiza (SVG) ---------- */
const BW=800,BH=450;
const T_=(x,y,s,o={})=>`<text x="${x}" y="${y}" class="ck ${o.c||""}" style="font-size:${o.s||28}px;animation-delay:${(o.d||0).toFixed(2)}s" text-anchor="${o.a||"start"}">${esc(s)}</text>`;
const L_=(x1,y1,x2,y2,o={})=>`<path d="M${x1} ${y1} L${x2} ${y2}" pathLength="1" class="cs ${o.c||""}" style="animation-delay:${(o.d||0).toFixed(2)}s"/>`;
const P_=(d,o={})=>`<path d="${d}" pathLength="1" class="cs ${o.c||""}" style="animation-delay:${(o.d||0).toFixed(2)}s"/>`;
const R_=(x,y,w,h,o={})=>P_(`M${x+6} ${y} L${x+w-4} ${y+1} Q${x+w} ${y} ${x+w} ${y+5} L${x+w-1} ${y+h-4} Q${x+w} ${y+h} ${x+w-5} ${y+h} L${x+4} ${y+h-1} Q${x} ${y+h} ${x} ${y+h-5} L${x+1} ${y+5} Q${x} ${y} ${x+6} ${y}`,o);
const C_=(cx,cy,r,o={})=>P_(`M${cx+r} ${cy} A${r} ${r} 0 1 1 ${cx+r-.1} ${cy-1}`,o);
const A_=(x1,y1,x2,y2,o={})=>{ const a=Math.atan2(y2-y1,x2-x1), h=12; return L_(x1,y1,x2,y2,o)+P_(`M${x2-h*Math.cos(a-.45)} ${y2-h*Math.sin(a-.45)} L${x2} ${y2} L${x2-h*Math.cos(a+.45)} ${y2-h*Math.sin(a+.45)}`,Object.assign({},o,{d:(o.d||0)+.5})); };
const BOX=(x,y,w,h,label,o={})=>R_(x,y,w,h,{c:o.c,d:o.d})+T_(x+w/2,y+h/2+(o.s||26)*.33,label,{a:"middle",s:o.s||26,c:o.tc||"",d:(o.d||0)+.4});
function wrap(s,n){ const w=s.split(" "); const out=[]; let cur=""; for(const x of w){ if((cur+" "+x).trim().length>n){ if(cur) out.push(cur); cur=x; } else cur=(cur+" "+x).trim(); } if(cur) out.push(cur); return out; }

/* ---------- diagramas específicos por unidad ---------- */
const DIAG=[
 {u:"0-0",k:"cuatro piezas",f:d=>BOX(60,110,170,80,"CPU",{c:"y",d})+T_(145,215,"ejecuta instrucciones",{a:"middle",s:21,c:"d",d:d+.6})+BOX(315,110,170,80,"RAM",{c:"b",d:d+.8})+T_(400,215,"memoria temporal",{a:"middle",s:21,c:"d",d:d+1.4})+BOX(570,110,170,80,"Disco / SSD",{c:"g",d:d+1.6})+T_(655,215,"guarda al apagar",{a:"middle",s:21,c:"d",d:d+2.2})+BOX(140,300,520,80,"Sistema operativo",{c:"p",d:d+2.6})+A_(145,235,250,295,{d:d+3.2,c:"t"})+A_(400,235,400,295,{d:d+3.4,c:"t"})+A_(655,235,550,295,{d:d+3.6,c:"t"})},
 {u:"0-0",k:"binario",f:d=>T_(110,230,"A",{s:110,c:"y h",d,a:"middle"})+A_(170,200,250,200,{d:d+.6})+[..."01000001"].map((b,i)=>R_(270+i*48,165,40,64,{d:d+1+i*.12,c:"t"})+T_(290+i*48,210,b,{a:"middle",s:34,c:"m",d:d+1.2+i*.12})).join("")+T_(462,265,"8 bits = 1 byte",{a:"middle",s:26,c:"b",d:d+2.4})+T_(462,360,"en hexadecimal:  41",{a:"middle",s:40,c:"g",d:d+3})},
 {u:"0-1",k:"árbol",f:d=>T_(400,135,"/",{a:"middle",s:44,c:"y h",d})+A_(400,145,400,185,{d:d+.4})+T_(400,215,"home",{a:"middle",s:32,d:d+.8})+A_(400,225,400,262,{d:d+1.2})+T_(400,292,"estudiante  (~)",{a:"middle",s:32,c:"g",d:d+1.6})+A_(370,305,250,350,{d:d+2})+A_(430,305,560,350,{d:d+2.2})+T_(250,385,"documentos",{a:"middle",s:28,d:d+2.6})+T_(560,385,".secreto",{a:"middle",s:28,c:"p",d:d+2.9})+T_(560,420,"(oculto: empieza con punto)",{a:"middle",s:20,c:"d",d:d+3.3})},
 {u:"0-1",k:"oculto",f:d=>T_(80,170,"$ ls",{s:34,c:"m g",d})+T_(80,215,"documentos  leeme.txt",{s:28,c:"m",d:d+.6})+T_(80,300,"$ ls -a",{s:34,c:"m g",d:d+1.4})+T_(80,345,".  ..  .secreto  documentos  leeme.txt",{s:24,c:"m",d:d+2})+C_(170,338,62,{c:"p",d:d+2.8})+T_(250,410,"¡ahí estaba!",{s:30,c:"p",d:d+3.4})},
 {u:"0-2",k:"9 caracteres",f:d=>T_(400,200,"-  rw-  r--  ---",{a:"middle",s:58,c:"m y",d})+P_("M290 225 Q330 245 370 225",{d:d+1,c:"b"})+T_(330,280,"dueño",{a:"middle",s:28,c:"b",d:d+1.4})+P_("M410 225 Q450 245 490 225",{d:d+1.8,c:"g"})+T_(450,280,"grupo",{a:"middle",s:28,c:"g",d:d+2.2})+P_("M530 225 Q570 245 610 225",{d:d+2.6,c:"p"})+T_(570,280,"otros",{a:"middle",s:28,c:"p",d:d+3})+T_(400,370,"r = leer    w = escribir    x = ejecutar",{a:"middle",s:28,d:d+3.5})},
 {u:"0-2",k:"forma numérica",f:d=>T_(140,150,"r = 4",{s:40,c:"y",d})+T_(140,205,"w = 2",{s:40,c:"y",d:d+.4})+T_(140,260,"x = 1",{s:40,c:"y",d:d+.8})+L_(330,120,330,300,{c:"d",d:d+1.1})+T_(380,150,"6 = 4+2 → rw-  (dueño)",{s:32,c:"b",d:d+1.4})+T_(380,205,"4 = 4   → r--  (grupo)",{s:32,c:"g",d:d+2})+T_(380,260,"0       → ---  (otros)",{s:32,c:"p",d:d+2.6})+T_(400,370,"chmod 640 notas.txt",{a:"middle",s:44,c:"m",d:d+3.2})},
 {u:"0-2",k:"mínimo privilegio",f:d=>T_(400,140,"Principio de mínimo privilegio",{a:"middle",s:36,c:"y",d})+BOX(90,200,260,90,"root: todo",{c:"p",d:d+.8})+BOX(450,200,260,90,"usuario: lo justo",{c:"g",d:d+1.4})+T_(220,340,"si lo roban: daño enorme",{a:"middle",s:24,c:"p",d:d+2})+T_(580,340,"si lo roban: daño pequeño",{a:"middle",s:24,c:"g",d:d+2.5})},
 {u:"0-3",k:"dirección IP",f:d=>P_("M180 250 L400 120 L620 250",{c:"y",d})+R_(210,250,380,160,{d:d+.8})+T_(400,235,"192.168.1.23",{a:"middle",s:34,c:"m b",d:d+1.4})+[["22","SSH"],["80","HTTP"],["443","HTTPS"]].map(([p,s],i)=>R_(250+i*110,320,70,90,{c:"g",d:d+2+i*.4})+T_(285+i*110,360,p,{a:"middle",s:26,c:"m g",d:d+2.3+i*.4})+T_(285+i*110,392,s,{a:"middle",s:18,c:"d",d:d+2.4+i*.4})).join("")+T_(700,300,"IP = la casa",{s:26,c:"b",d:d+3.4,a:"middle"})+T_(700,345,"puertos =",{s:26,c:"g",d:d+3.8,a:"middle"})+T_(700,375,"las puertas",{s:26,c:"g",d:d+3.9,a:"middle"})},
 {u:"0-3",k:"TCP/IP",f:d=>[["Aplicación","HTTP · DNS · SSH","y"],["Transporte","TCP · UDP","b"],["Internet","IP","g"],["Acceso a red","Wi-Fi · cable","p"]].map(([n,e,c],i)=>BOX(180,105+i*80,260,62,n,{c,d:d+i*.6,s:26})+T_(470,145+i*80,e,{s:26,c:"d",d:d+.4+i*.6})).join("")+A_(130,400,130,110,{d:d+2.8,c:"t"})+T_(120,430,"los datos suben",{s:18,c:"d",d:d+3.2,a:"middle"})},
 {u:"0-4",k:"agenda",f:d=>BOX(40,190,150,80,"Tú",{c:"y",d})+A_(200,215,320,215,{d:d+.6})+T_(260,200,"google.com ?",{a:"middle",s:20,d:d+.8})+BOX(330,180,150,100,"DNS",{c:"b",d:d+1.2})+A_(320,250,200,250,{d:d+1.8,c:"g"})+T_(260,285,"142.250.x.x",{a:"middle",s:20,c:"g",d:d+2})+A_(115,280,115,350,{d:d+2.6})+BOX(40,355,600,60,"Ahora tu navegador va directo al servidor",{c:"g",d:d+3,s:24})+T_(560,215,"la agenda",{s:28,c:"b",d:d+1.6})+T_(560,245,"de internet",{s:28,c:"b",d:d+1.7})},
 {u:"0-4",k:"HTTP",f:d=>BOX(40,150,170,90,"Navegador",{c:"y",d})+BOX(590,150,170,90,"Servidor",{c:"b",d:d+.4})+A_(220,175,580,175,{d:d+.9})+T_(400,163,"GET /index.html",{a:"middle",s:24,c:"m",d:d+1.2})+A_(580,220,220,220,{d:d+1.7,c:"g"})+T_(400,250,"200 OK + la página",{a:"middle",s:24,c:"g",d:d+2})+T_(110,330,"200 OK",{s:28,c:"g",d:d+2.6})+T_(260,330,"301 movido",{s:28,c:"b",d:d+2.9})+T_(450,330,"404 no existe",{s:28,c:"y",d:d+3.2})+T_(640,330,"500 error",{s:28,c:"p",d:d+3.5})+T_(400,400,"HTTPS = lo mismo pero cifrado con TLS",{a:"middle",s:26,d:d+4})},
 {u:"0-5",k:"tríada",f:d=>P_("M400 115 L600 380 L200 380 Z",{c:"y",d})+T_(400,100,"Confidencialidad",{a:"middle",s:30,c:"b",d:d+1.2})+T_(625,415,"Integridad",{a:"middle",s:30,c:"g",d:d+1.6})+T_(175,415,"Disponibilidad",{a:"middle",s:30,c:"p",d:d+2})+T_(400,300,"CIA",{a:"middle",s:64,c:"h",d:d+2.4})},
 {u:"0-5",k:"delito",f:d=>T_(400,150,"Misma acción, distinto resultado",{a:"middle",s:32,c:"d",d})+BOX(70,200,300,110,"con permiso escrito",{c:"g",d:d+.8})+BOX(430,200,300,110,"sin permiso",{c:"p",d:d+1.4})+T_(220,355,"hacker ético ✓",{a:"middle",s:30,c:"g",d:d+2})+T_(580,355,"delito (Ley 53-07) ✗",{a:"middle",s:30,c:"p",d:d+2.4})},
 {u:"1-1",k:"tubería",f:d=>["grep Failed","awk $11","sort","uniq -c"].map((x,i)=>BOX(30+i*190,170,160,70,x,{c:["y","b","g","p"][i],d:d+i*.6,s:24})+(i<3?A_(192+i*190,205,218+i*190,205,{d:d+.4+i*.6,c:"t"}):"")).join("")+A_(400,255,400,300,{d:d+2.8})+T_(400,345,"9  203.0.113.45",{a:"middle",s:34,c:"m p",d:d+3.2})+T_(400,395,"→ la IP más sospechosa",{a:"middle",s:26,d:d+3.6})},
 {u:"1-3",k:"Tres conceptos",f:d=>[["Codificar","Base64","sin clave","b"],["Cifrar","AES · RSA","con clave","g"],["Hash","SHA-256","una sola vía","y"]].map(([a,b,c,col],i)=>BOX(40+i*250,130,220,70,a,{c:col,d:d+i*.8,s:30})+T_(150+i*250,250,b,{a:"middle",s:26,c:"m",d:d+.5+i*.8})+T_(150+i*250,300,c,{a:"middle",s:28,c:col,d:d+.7+i*.8})).join("")+T_(165,380,"✗ no protege",{a:"middle",s:26,c:"p",d:d+3})+T_(400,380,"↺ reversible",{a:"middle",s:26,d:d+3.3})+T_(640,380,"→ huella fija",{a:"middle",s:26,d:d+3.6})},
 {u:"1-4",k:"sal",f:d=>BOX(40,160,170,70,"123456",{c:"y",d,s:28})+T_(250,205,"+",{a:"middle",s:44,d:d+.5})+BOX(290,160,170,70,"sal: x9#Lp",{c:"b",d:d+.8,s:26})+A_(470,195,540,195,{d:d+1.4})+BOX(550,160,200,70,"bcrypt (lento)",{c:"g",d:d+1.8,s:24})+A_(650,240,650,290,{d:d+2.4})+T_(650,330,"$2b$12$Qx…9fA",{a:"middle",s:28,c:"m p",d:d+2.8})+T_(260,330,"misma clave + otra sal",{a:"middle",s:24,c:"d",d:d+3.2})+T_(260,365,"= hash distinto",{a:"middle",s:28,c:"g",d:d+3.5})},
 {u:"1-5",k:"dos grandes familias",f:d=>T_(200,120,"Simétrico",{a:"middle",s:34,c:"b",d})+T_(600,120,"Asimétrico",{a:"middle",s:34,c:"g",d:d+.4})+L_(400,95,400,410,{c:"d",d:d+.6})+T_(200,200,"🔑 misma clave",{a:"middle",s:28,d:d+1})+T_(200,240,"cifra y descifra",{a:"middle",s:26,c:"d",d:d+1.3})+T_(200,320,"rápido (AES)",{a:"middle",s:28,c:"b",d:d+1.6})+T_(600,200,"pública → cifra",{a:"middle",s:28,c:"y",d:d+2})+T_(600,245,"privada → descifra",{a:"middle",s:28,c:"p",d:d+2.4})+T_(600,320,"(RSA, curvas)",{a:"middle",s:26,c:"d",d:d+2.8})},
 {u:"2-0",k:"cabeceras",f:d=>T_(60,140,"HTTP/1.1 200 OK",{s:30,c:"m g",d})+T_(60,185,"Content-Type: text/html",{s:24,c:"m",d:d+.6})+T_(60,225,"Set-Cookie: sesion=ab12; HttpOnly; Secure",{s:24,c:"m y",d:d+1.2})+T_(60,265,"Strict-Transport-Security: …",{s:24,c:"m b",d:d+1.8})+L_(60,295,740,295,{c:"d",d:d+2.2})+T_(60,345,"<html> … el cuerpo … </html>",{s:24,c:"m d",d:d+2.6})+T_(560,400,"cabeceras + cuerpo",{s:28,c:"p",d:d+3,a:"middle"})},
 {u:"2-2",k:"consultas parametrizadas",f:d=>BOX(60,140,420,80,"SELECT … WHERE nombre = ?",{c:"b",d,s:24})+BOX(560,140,180,80,"dato",{c:"y",d:d+.8,s:30})+A_(560,180,490,180,{d:d+1.4,c:"t"})+T_(400,290,"el dato nunca se mezcla con el código",{a:"middle",s:30,c:"g",d:d+2})+T_(400,360,"validar al recibir · escapar al mostrar",{a:"middle",s:28,c:"d",d:d+2.6})},
 {u:"2-4",k:"firewall",f:d=>P_("M400 110 L400 410",{c:"p",d})+[0,1,2,3,4,5].map(i=>L_(380,120+i*50,420,120+i*50,{c:"p t",d:d+.2+i*.1})).join("")+T_(400,95,"firewall",{a:"middle",s:28,c:"p",d:d+.8})+A_(80,170,700,170,{c:"g",d:d+1.2})+T_(150,155,"443 ✓",{s:28,c:"g",d:d+1.6})+A_(80,250,700,250,{c:"g",d:d+2})+T_(150,235,"22 ✓",{s:28,c:"g",d:d+2.4})+A_(80,330,385,330,{c:"y",d:d+2.8})+T_(150,315,"3389 ✗",{s:28,c:"y",d:d+3.2})+T_(600,330,"denegado",{s:28,c:"y",d:d+3.6,a:"middle"})},
 {u:"2-4",k:"segmentación",f:d=>BOX(40,150,220,180,"",{c:"b",d})+T_(150,190,"Invitados",{a:"middle",s:30,c:"b",d:d+.4})+BOX(290,150,220,180,"",{c:"y",d:d+.8})+T_(400,190,"Cámaras / IoT",{a:"middle",s:30,c:"y",d:d+1.2})+BOX(540,150,220,180,"",{c:"g",d:d+1.6})+T_(650,190,"Servidores",{a:"middle",s:30,c:"g",d:d+2})+T_(400,270,"✗ no se ven entre sí",{a:"middle",s:26,c:"p",d:d+2.6})+T_(400,400,"si entran por una zona, no llegan a las demás",{a:"middle",s:26,d:d+3.2})},
 {u:"3-0",k:"fases claras",f:d=>["Alcance","Recon","Escaneo","Explotación","Informe"].map((x,i)=>BOX(20+i*156,190,136,70,x,{c:["y","b","g","p","y"][i],d:d+i*.6,s:23})+(i<4?A_(158+i*156,225,174+i*156,225,{d:d+.4+i*.6,c:"t"}):"")).join("")+T_(400,330,"todo con permiso firmado",{a:"middle",s:32,c:"g",d:d+3.2})+T_(400,380,"el entregable clave: el informe",{a:"middle",s:26,c:"d",d:d+3.6})},
 {u:"3-1",k:"Nmap",f:d=>T_(60,140,"$ nmap 10.10.10.5",{s:32,c:"m g",d})+T_(60,200,"PORT      STATE  SERVICE",{s:24,c:"m d",d:d+.8})+T_(60,240,"22/tcp    open   ssh",{s:24,c:"m",d:d+1.2})+T_(60,280,"80/tcp    open   http",{s:24,c:"m",d:d+1.6})+T_(60,320,"8080/tcp  open   http-proxy",{s:24,c:"m y",d:d+2})+C_(208,312,62,{c:"y",d:d+2.6})+T_(560,330,"¿qué es esto?",{s:30,c:"y",d:d+3,a:"middle"})},
 {u:"3-3",k:"SIEM",f:d=>["Servidores","Firewall","PCs"].map((x,i)=>BOX(40,110+i*90,170,62,x,{c:"b",d:d+i*.4,s:24})+A_(215,141+i*90,330,230,{d:d+1.2+i*.2,c:"t"})).join("")+BOX(340,190,170,80,"SIEM",{c:"y",d:d+2,s:34})+A_(520,230,610,230,{d:d+2.6})+BOX(620,195,150,70,"¡Alerta!",{c:"p",d:d+3,s:28})+T_(400,400,">10 fallos en 5 min desde la misma IP",{a:"middle",s:24,c:"d",d:d+3.4})},
 {u:"3-4",k:"NIST",f:d=>{ const st=["Preparación","Detección","Contención","Erradicación","Recuperación","Lecciones"]; const cx=400,cy=265,rx=270,ry=140; return C_(cx,cy,0,{})+P_(`M${cx+rx} ${cy} A${rx} ${ry} 0 1 1 ${cx+rx-.1} ${cy-1}`,{c:"d t",d})+st.map((s,i)=>{const a=-Math.PI/2+i*Math.PI/3; const x=cx+rx*Math.cos(a), y=cy+ry*Math.sin(a); return T_(x,y+8,s,{a:"middle",s:26,c:["y","b","p","g","b","y"][i],d:d+.6+i*.5});}).join("")+T_(cx,cy+10,"ciclo",{a:"middle",s:38,c:"h",d:d+3.6}); }}
];
function boardSVG(li,u,i,segs){
  const s=segs[i]; const unitKey=li+"-"+u; const d0=.2;
  const titleTxt=(s.bolds[0]||(s.items&&s.items[0]&&s.items[0].b)||LEVELS[li].units[u].t).replace(/[:.]$/,"");
  let g=T_(40,62,titleTxt.length>44?titleTxt.slice(0,42)+"…":titleTxt,{s:40,c:"y h",d:d0})+P_(`M40 76 Q${Math.min(760,60+titleTxt.length*15)/2} 82 ${Math.min(760,60+titleTxt.length*15)} 74`,{c:"y t",d:d0+.5});
  const dg=s.diag;
  if(dg) g+=dg.f(1);
  else if(s.code){ const lines=s.code.split("\n").slice(0,10); const step=Math.min(34,300/lines.length); lines.forEach((ln,k)=>{ const t=ln.length>64?ln.slice(0,62)+"…":ln; const cmt=t.indexOf("#"); const main=cmt>0?t.slice(0,cmt).trimEnd():t; g+=T_(50,125+k*step,main,{s:Math.min(22,step*.7),c:"m",d:1+k*.35}); if(cmt>0) g+=T_(50+main.length*Math.min(22,step*.7)*.6+14,125+k*step,t.slice(cmt),{s:Math.min(22,step*.7)*.9,c:"m d",d:1.2+k*.35}); }); }
  else if(s.items){ let y=128; s.items.slice(0,6).forEach((it,k)=>{ const bb=it.b.replace(/[:\s]+$/,""); const rest=it.b?it.t.slice(it.b.length).replace(/^[:\s]+/,""):""; const t=it.b?bb+(rest?" — "+rest:""):it.t; const ls=wrap(t,58).slice(0,2); if(ls.length===2&&wrap(t,58).length>2) ls[1]=ls[1].replace(/\s*\S*$/,"…"); g+=T_(50,y,"•",{s:28,c:"g",d:1+k*.6}); ls.forEach((l,j)=>{ g+=T_(78,y+j*28,l,{s:26,c:j===0&&it.b?"":"",d:1+k*.6+j*.15}); }); if(it.b) g+=L_(78,y+6,78+bb.length*11.5,y+6,{c:"g t",d:1.3+k*.6}); y+=ls.length*28+18; }); }
  else { const kws=s.bolds.slice(1,5); const sent=s.text; const all=wrap(sent,54); const maxL=kws.length?5:7; const ls=all.slice(0,maxL); if(all.length>maxL) ls[maxL-1]=ls[maxL-1].replace(/\s*\S*$/,"…");
    ls.forEach((l,k)=>g+=T_(50,135+k*36,l,{s:28,d:.8+k*.45}));
    let x=50; const y=135+ls.length*36+46; kws.forEach((kw,k)=>{ const w=Math.min(330,kw.length*13+36); if(x+w>760) return; g+=R_(x,y-34,w,50,{c:["b","g","p","y"][k],d:2+k*.5})+T_(x+w/2,y,kw,{a:"middle",s:26,c:["b","g","p","y"][k],d:2.3+k*.5}); x+=w+20; }); }
  g+=T_(760,432,(i+1)+" / "+segs.length,{a:"end",s:20,c:"d",d:.1});
  return `<svg viewBox="0 0 ${BW} ${BH}" role="img" aria-label="Pizarra: ${esc(titleTxt)}"><defs><filter id="rough"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="1" seed="3"/><feDisplacementMap in="SourceGraphic" scale="1.6"/></filter></defs><g filter="url(#rough)">${g}</g></svg>`;
}

/* ---------- reproductor de la clase ---------- */
let P=null, TTS, ttsReady=null;
function initTTS(){ if(ttsReady) return ttsReady; ttsReady=(async()=>{ try{ TTS=window.claude&&window.claude.use?await window.claude.use("tts"):null; }catch(e){ TTS=null; }
  if(TTS){ try{ TTS.onLine(({id})=>{ if(!P||!id||id.indexOf(P.key+"#")!==0) return; const i=+id.split("#")[1]; if(i!==P.i){ P.i=i; showSeg(); } });
    TTS.onState(({state,reason})=>{ if(!P||P.mode!=="tts") return; if(state==="speaking"||state==="starting"){ P.speaking=true; updCtrl(); return; }
      if(state==="idle"){ P.speaking=false; if(reason==="completed"){ P.playing=false; finishLesson(); }
        else if(reason!=="replaced"&&reason!=="stopped"){ P.playing=false; if(reason==="not_granted"||reason==="unavailable"){ P.blocked=true; setPS("La lectura en voz alta está desactivada aquí. La pizarra sigue funcionando."); } else if(reason==="viewer_stopped") setPS("Lectura detenida."); else if(reason==="rate_limited") setPS("Demasiada lectura seguida. Espera un momento."); } updCtrl(); } }); }catch(e){} }
  return TTS; })(); return ttsReady; }
function classroomHTML(){
  return `<div class="classroom" style="--lv:${LVC[route.li]}"><div class="boardwrap"><div class="board" id="board"></div><div class="tray"></div></div>
   <div class="ctrl"><div class="dots" id="dots"></div>
    <div class="caption" id="caption" aria-live="polite"></div>
    <div class="transport"><button class="tbtn" id="p-prev" aria-label="Anterior">${I("prev")}</button><button class="tbtn play" id="p-play" aria-label="Reproducir">${I("play")}</button><button class="tbtn" id="p-next" aria-label="Siguiente">${I("next")}</button>
     <button class="tgl" id="p-voice" aria-pressed="${S.voice}">${I(S.voice?"vol":"mute")}<span>${S.voice?"Voz activada":"Sin voz"}</span></button>
     <label class="sr" for="p-rate" style="position:absolute;width:1px;height:1px;overflow:hidden">Velocidad</label><select class="inp" id="p-rate">${[0.85,1,1.15,1.3].map(r=>`<option value="${r}" ${S.rate==r?"selected":""}>${r}×</option>`).join("")}</select>
     <button class="tgl" id="p-text" aria-pressed="false">${I("text")}<span>Texto completo</span></button>
     <span class="status" id="p-status"></span></div>
    <div id="p-done"></div>
    <div class="lesson" id="p-full" hidden></div>
    <div style="display:flex;flex-direction:column;gap:6px"><label class="f" for="p-notes">Mis apuntes de esta clase</label><textarea class="inp" id="p-notes" placeholder="Escribe aquí lo importante con tus palabras. Se guarda solo.">${esc(S.apuntes[uid(route.li,route.u)]||"")}</textarea></div></div></div>`;
}
function bindClassroom(li,u){
  const U=LEVELS[li].units[u]; const segs=segmentLesson(U.lesson); const used=new Set();
  segs.forEach(s=>{ const all=(s.text+" "+(s.items||[]).map(i=>i.t).join(" ")+" "+(s.code||"")); const dg=DIAG.find(x=>x.u===li+"-"+u&&!used.has(x)&&all.includes(x.k)); if(dg){ s.diag=dg; used.add(dg); } });
  P={key:"u"+li+"-"+u+"-"+Date.now(),li,u,segs,i:0,playing:false,speaking:false,mode:null,blocked:false,timer:null,tok:0};
  $("#p-full").innerHTML=U.lesson; $("#p-notes").onchange=e=>{ S.apuntes[uid(li,u)]=e.target.value.slice(0,6000); save(); toast("Apuntes guardados"); };
  $("#dots").innerHTML=segs.map((_,k)=>`<button aria-label="Ir a la parte ${k+1}" data-seg="${k}"></button>`).join("");
  $$("[data-seg]").forEach(b=>b.onclick=()=>jump(+b.dataset.seg));
  $("#p-play").onclick=()=>{ P.playing?pause():play(); };
  $("#p-prev").onclick=()=>jump(P.i-1); $("#p-next").onclick=()=>jump(P.i+1);
  $("#p-voice").onclick=e=>{ S.voice=!S.voice; save(); const b=e.currentTarget; b.setAttribute("aria-pressed",S.voice); b.innerHTML=I(S.voice?"vol":"mute")+`<span>${S.voice?"Voz activada":"Sin voz"}</span>`; if(P.playing){ haltAudio(); play(); } };
  $("#p-rate").onchange=e=>{ S.rate=+e.target.value; save(); if(P.playing&&P.mode==="tts"&&TTS&&TTS.setRate){ try{TTS.setRate(S.rate);}catch(err){} } else if(P.playing){ haltAudio(); play(); } };
  $("#p-text").onclick=e=>{ const f=$("#p-full"); f.hidden=!f.hidden; e.currentTarget.setAttribute("aria-pressed",!f.hidden); };
  document.onkeydown=e=>{ if(!P||route.v!=="unit"||route.tab!=="clase") return; if(/input|textarea|select/i.test((e.target.tagName||""))) return; if(e.key===" "){e.preventDefault(); P.playing?pause():play();} if(e.key==="ArrowRight") jump(P.i+1); if(e.key==="ArrowLeft") jump(P.i-1); };
  showSeg(); updCtrl(); setPS("Pulsa reproducir: el profe explica y dibuja en la pizarra.");
}
function setPS(t){ const el=$("#p-status"); if(el) el.textContent=t; }
function showSeg(){ if(!P) return; const b=$("#board"); if(!b) return; const s=P.segs[P.i];
  b.innerHTML=boardSVG(P.li,P.u,P.i,P.segs); $("#caption").innerHTML=s.html;
  $$("[data-seg]").forEach((x,k)=>{ x.className=k<P.i?"on":k===P.i?"cur":""; });
  if(P.i===P.segs.length-1 && !S.seen[uid(P.li,P.u)]) { S.seen[uid(P.li,P.u)]=true; save(); }
  updCtrl(); }
function updCtrl(){ if(!P||!$("#p-play")) return; const pl=$("#p-play"); pl.innerHTML=I(P.playing?"pause":"play"); pl.setAttribute("aria-label",P.playing?"Pausar":"Reproducir");
  $("#p-prev").disabled=P.i===0; $("#p-next").disabled=P.i>=P.segs.length-1;
  if(P.playing) setPS(""); const st=$("#p-status"); if(st&&P.playing){ st.innerHTML=(P.mode==="timer"?"Modo lectura (sin audio)":`<span class="eq"><i></i><i></i><i></i></span> Explicando…`); } }
function haltAudio(){ if(!P) return; P.tok++; clearTimeout(P.timer); if(P.mode==="tts"&&TTS){ try{TTS.stop();}catch(e){} } if(P.mode==="ss"&&window.speechSynthesis){ try{speechSynthesis.cancel();}catch(e){} } P.mode=null; }
function stopPlayer(){ if(P){ haltAudio(); P.playing=false; } document.onkeydown=null; }
function pause(){ haltAudio(); P.playing=false; updCtrl(); setPS("En pausa."); }
function jump(i){ if(!P) return; i=Math.max(0,Math.min(P.segs.length-1,i)); const was=P.playing; haltAudio(); P.i=i; showSeg(); $("#p-done").innerHTML=""; if(was){ P.playing=true; play(); } }
function play(){ if(!P) return; P.playing=true; $("#p-done").innerHTML=""; const tok=++P.tok;
  if(P.i>=P.segs.length-1 && P.finished){ P.i=0; P.finished=false; }
  showSeg();
  if(S.voice && !P.blocked && TTS){ P.mode="tts"; const lines=P.segs.slice(P.i).map((s,k)=>({text:s.say||"Observa la pizarra.",id:P.key+"#"+(P.i+k)}));
    TTS.speak(lines,{language:"es",rate:S.rate}).catch(err=>{ if(tok!==P.tok) return; const c=err&&err.code;
      if(c==="stopped") return;
      if(c==="not_granted"||c==="unavailable"){ P.blocked=true; setPS("La voz no está disponible aquí; sigo en modo lectura."); P.mode="timer"; timerStep(tok); return; }
      if(c==="no_gesture"){ P.playing=false; updCtrl(); setPS("Toca reproducir otra vez para activar la voz."); return; }
      if(c==="busy"){ P.playing=false; updCtrl(); setPS("El micrófono está en uso. Intenta en un momento."); return; }
      P.playing=false; updCtrl(); setPS(c==="rate_limited"?"Demasiada lectura seguida. Espera un momento.":"La voz falló. Puedes seguir en modo lectura apagando la voz."); });
    updCtrl(); return; }
  if(S.voice && TTS===null && window.speechSynthesis && window.SpeechSynthesisUtterance){ P.mode="ss"; ssStep(tok); updCtrl(); return; }
  P.mode="timer"; timerStep(tok); updCtrl();
}
function ssStep(tok){ if(!P||tok!==P.tok||!P.playing) return; const s=P.segs[P.i]; const u=new SpeechSynthesisUtterance(s.say||"Observa la pizarra."); u.lang="es-ES"; u.rate=S.rate;
  const v=(speechSynthesis.getVoices()||[]).find(x=>/^es/i.test(x.lang)); if(v) u.voice=v;
  u.onend=()=>{ if(tok!==P.tok||!P.playing) return; advance(tok,ssStep); }; u.onerror=()=>{ if(tok!==P.tok) return; P.mode="timer"; timerStep(tok); };
  speechSynthesis.speak(u); }
function timerStep(tok){ if(!P||tok!==P.tok||!P.playing) return; const s=P.segs[P.i]; const words=(s.say||"").split(" ").length; const ms=Math.max(5000,words*380/S.rate);
  P.timer=setTimeout(()=>{ if(tok!==P.tok) return; advance(tok,timerStep); },ms); }
function advance(tok,stepFn){ if(P.i<P.segs.length-1){ P.i++; showSeg(); stepFn(tok); } else { P.playing=false; finishLesson(); } }
function finishLesson(){ if(!P) return; P.finished=true; P.playing=false; updCtrl(); setPS("");
  const S2=uid(P.li,P.u); S.seen[S2]=true; save();
  const el=$("#p-done"); if(el) el.innerHTML=`<div class="done-cta">${I("check")}Clase terminada. <button class="btn sm" data-tab2="practica">Hacer la práctica ${I("arrow")}</button><button class="btn sm ghost" id="p-again">Repetir</button><button class="btn sm ghost" id="p-tutor">Pedir otra explicación</button></div>`;
  const pr=$("[data-tab2]"); if(pr) pr.onclick=()=>{stopPlayer(); route.tab="practica"; render(); window.scrollTo(0,0);};
  const ag=$("#p-again"); if(ag) ag.onclick=()=>{ P.i=0; P.finished=false; play(); };
  const tu=$("#p-tutor"); if(tu) tu.onclick=()=>{ const U=LEVELS[P.li].units[P.u]; go("tutor",{ctx:{li:P.li,u:P.u},prefill:"Explícame la lección «"+U.t+"» de otra forma, con un ejemplo de la vida diaria."}); };
}

/* ============================================================
   QUIZ Y EXÁMENES
   ============================================================ */
function quizHTML(qs,pfx){ return `<form id="${pfx}-form">${qs.map((q,i)=>`<fieldset class="q"><legend><span class="n">${String(i+1).padStart(2,"0")}</span><span>${esc(q.q)}</span></legend>${q.o.map((o,j)=>`<label class="opt" for="${pfx}-${i}-${j}"><input type="radio" name="${pfx}-${i}" id="${pfx}-${i}-${j}" value="${j}"><span class="ltr">${"ABCD"[j]}</span><span>${esc(o)}</span></label>`).join("")}<div class="expl" hidden id="${pfx}-e-${i}">${esc(q.e)}</div></fieldset>`).join("")}
  <div id="${pfx}-res"></div><div class="row" style="margin-top:14px"><button class="btn primary" type="submit" id="${pfx}-submit">${I("check")}Entregar</button><span class="small muted" id="${pfx}-msg"></span></div></form>`; }
function bindQuiz(qs,pfx,onScore){
  const form=$("#"+pfx+"-form"); if(!form) return;
  form.onsubmit=e=>{ e.preventDefault();
    const ans=qs.map((_,i)=>{const r=form.querySelector(`input[name="${pfx}-${i}"]:checked`);return r?+r.value:null;});
    const miss=ans.filter(a=>a===null).length;
    if(miss){ $("#"+pfx+"-msg").textContent="Te falta"+(miss>1?"n "+miss+" preguntas":" 1 pregunta")+" por responder."; return; }
    let ok=0; qs.forEach((q,i)=>{ if(ans[i]===q.a) ok++;
      q.o.forEach((_,j)=>{const lab=form.querySelector(`label[for="${pfx}-${i}-${j}"]`); if(j===q.a) lab.classList.add("right"); else if(j===ans[i]) lab.classList.add("wrong");});
      $("#"+pfx+"-e-"+i).hidden=false; });
    form.querySelectorAll("input").forEach(x=>x.disabled=true);
    const score=Math.round(ok/qs.length*100); onScore(score); if(window._examTick){clearInterval(window._examTick);}
    $("#"+pfx+"-res").innerHTML=`<div class="result ${score>=PASS?"ok":"bad"}">${ring(score/100,72,score>=PASS?"var(--ok)":"var(--bad)",score,7)}<div><div style="font-family:var(--f-display);font-size:1.2rem;font-weight:700">${score>=PASS?"¡Aprobado!":"Todavía no"}</div><div class="small">${ok} de ${qs.length} correctas. ${score>=PASS?"Desbloqueaste lo siguiente.":"Repasa la clase y vuelve a intentarlo: se guarda tu mejor nota."}</div></div></div>`;
    const sb=$("#"+pfx+"-submit"); sb.innerHTML="Intentar de nuevo"; sb.type="button"; sb.onclick=()=>render();
    $("#"+pfx+"-msg").textContent=""; $("#"+pfx+"-res").scrollIntoView({block:"center",behavior:"smooth"});
  };
}
let examCache={};
function examQs(li,k){ const key=li+"-"+k+"-"+(route.seed||0); if(examCache[key]) return examCache[key];
  const units=k==="parcial"?[0,1,2]:[0,1,2,3,4,5]; let pool=[]; units.forEach(u=>LEVELS[li].units[u].bank.forEach(q=>pool.push(q)));
  return examCache[key]=pickQs(pool,k==="parcial"?15:25); }
function unitQs(li,u){ const key="u"+li+"-"+u+"-"+(route.att||0); if(examCache[key]) return examCache[key]; return examCache[key]=pickQs(LEVELS[li].units[u].bank,5); }
function vExam(){ const {li,k}=route; const L=LEVELS[li]; const qs=examQs(li,k); const prev=S.exams[li+"-"+k];
  return `${backBtn("curso","Volver al curso")}
  <section class="uhead" style="--lv:${LVC[li]}"><span class="eyebrow" style="color:var(--lv)">Nivel ${li+1} · ${esc(L.name)} · evaluación</span><h1>${k==="parcial"?"Examen parcial":"Examen final"}</h1><p class="muted">Sin apuntes. Lee con calma: cada pregunta tiene una sola respuesta correcta.</p></section>
  <div class="exambar"><div><span>Preguntas</span><b>${qs.length}</b></div><div><span>Tiempo sugerido</span><b>${k==="parcial"?"25":"40"} min</b></div><div><span>Nota mínima</span><b>${PASS}</b></div><div><span>Tiempo</span><b id="clock">00:00</b></div></div>
  ${prev!==undefined?`<span class="chip ${prev>=PASS?"ok":"bad"}" style="align-self:flex-start">Tu mejor nota: ${prev}</span>`:""}
  <div class="panel">${quizHTML(qs,"ex")}</div>`; }
bind.exam=()=>{ const {li,k}=route; const t0=Date.now(); clearInterval(window._examTick); window._examTick=setInterval(()=>{ const c=$("#clock"); if(!c){clearInterval(window._examTick);return;} const s=Math.floor((Date.now()-t0)/1000); c.textContent=String(Math.floor(s/60)).padStart(2,"0")+":"+String(s%60).padStart(2,"0"); },1000);
  bindQuiz(examQs(li,k),"ex",score=>{const key=li+"-"+k; S.exams[key]=Math.max(S.exams[key]||0,score); save(); route.seed=(route.seed||0)+1;}); };

/* ============================================================
   LABORATORIO
   ============================================================ */
let T=null;
const LABDIFF={lab1:1,lab2:1,lab3:2,lab4:2,lab5:2,lab6:3,lab7:3,lab8:3};
function vLab(){
  if(!S.pledge) return `<section class="page-head"><span class="eyebrow">Laboratorio</span><h1>Laboratorio de práctica</h1></section><div class="panel"><p>Para entrar al laboratorio primero firma el Código del hacker ético en Inicio.</p><div class="row"><button class="btn primary" data-go="inicio">Ir a Inicio ${I("arrow")}</button></div></div>`;
  const ids=Object.keys(LABS); const cur=route.lab && labOpen(route.lab)?route.lab:null;
  if(!cur) return `<section class="page-head"><span class="eyebrow">Laboratorio · ${Object.keys(S.labs).length} de ${ids.length} banderas</span><h1>Laboratorio de práctica</h1><p>Una terminal Linux simulada con retos tipo CTF. Puedes equivocarte sin riesgo: nada sale de esta página. Cada reto se abre al llegar a su unidad.</p></section>
  <div class="labgrid">${ids.map((id,i)=>{const L=LABS[id]; const ok=labOpen(id); const solved=!!S.labs[id];
    return `<button class="labcard" data-lab="${id}" style="--lv:${LVC[L.lv]}" ${ok?"":"disabled"}><div class="hd"><span class="id">LAB ${String(i+1).padStart(2,"0")} · NIVEL ${L.lv+1}</span>${solved?`<span class="chip ok">${I("flag")} Capturada</span>`:ok?'<span class="chip lv">Disponible</span>':`<span class="chip">${I("lock")} Bloqueado</span>`}</div><b>${esc(L.name)}</b><p>${esc(L.brief)}</p><div class="row between"><span class="small muted">${esc(LEVELS[L.lv].units[L.u].t)}</span><span class="diff" aria-label="Dificultad ${LABDIFF[id]} de 3">${[1,2,3].map(n=>`<i class="${n<=LABDIFF[id]?"on":""}"></i>`).join("")}</span></div></button>`;}).join("")}</div>`;
  const L=LABS[cur];
  return `<button class="btn ghost sm back" id="lab-back">${I("back")}Todos los retos</button>
  <section class="uhead" style="--lv:${LVC[L.lv]}"><span class="eyebrow" style="color:var(--lv)">Lab · Nivel ${L.lv+1} · ${esc(LEVELS[L.lv].units[L.u].t)}</span><h1>${esc(L.name)}</h1><p class="muted">${esc(L.brief)}</p></section>
  <div class="win"><div class="winbar"><span class="dot"></span><span class="dot"></span><span class="dot"></span><span class="ttl">estudiante@lab — bash</span></div>
  <div class="term" id="term" aria-live="polite"></div>
  <form class="term-in" id="term-form"><label for="term-input">estudiante@lab:<span id="cwd">~</span>$</label><input id="term-input" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="escribe un comando · help"></form></div>
  <div class="panel"><div class="row between"><h3>${I("flag")} Entregar bandera</h3>${S.labs[cur]?'<span class="chip ok">Capturada</span>':""}</div>
    ${L.flagHelp?`<p class="small muted">${esc(L.flagHelp)}</p>`:""}
    <form class="row" id="flag-form"><input class="inp" id="flag-input" placeholder="FLAG{...}" style="flex:1;min-width:180px;font-family:var(--f-mono)" autocomplete="off"><button class="btn primary" type="submit">Comprobar</button></form>
    <p class="small" id="flag-msg"></p>
    <div class="row"><button class="btn sm" id="hint">Pedir una pista</button><button class="btn sm ghost" id="lab-tutor">${I("chat")}Preguntar al tutor</button><span class="small muted" id="hint-n"></span></div><div id="hints" class="small hints" style="display:flex;flex-direction:column;gap:6px"></div></div>`;
}
bind.lab=()=>{
  $$("[data-lab]").forEach(b=>b.onclick=()=>go("lab",{lab:b.dataset.lab}));
  const back=$("#lab-back"); if(back) back.onclick=()=>go("lab");
  const id=route.lab; if(!id||!$("#term")) return; const L=LABS[id];
  if(!T||T.id!==id){ T={id,fs:L.fs(),cwd:"/home/estudiante",hist:[],hi:0,lines:[["dim","Laboratorio «"+L.name+"». Escribe help para ver los comandos."]],hint:0}; if(L.init) L.init(T.fs); }
  const term=$("#term"); const draw=()=>{ term.innerHTML=T.lines.map(([c,t])=>`<div class="ln ${c}">${esc(t)}</div>`).join(""); term.scrollTop=term.scrollHeight; $("#cwd").textContent=T.cwd.replace("/home/estudiante","~")||"/"; };
  const drawHints=()=>{ $("#hints").innerHTML=L.hints.slice(0,T.hint).map((h,i)=>`<p><b>Pista ${i+1}:</b> ${esc(h)}</p>`).join(""); $("#hint-n").textContent=T.hint?T.hint+" de "+L.hints.length+" pistas usadas":""; };
  draw(); drawHints();
  const inp=$("#term-input");
  $("#term-form").onsubmit=async e=>{ e.preventDefault(); const cmd=inp.value; inp.value=""; T.lines.push(["pr","estudiante@lab:"+(T.cwd.replace("/home/estudiante","~")||"/")+"$ "+cmd]);
    if(cmd.trim()){T.hist.push(cmd);T.hi=T.hist.length;}
    const out=await runLine(cmd,L); if(out==="__clear__") T.lines=[]; else out.forEach(o=>T.lines.push(o)); if(T.lines.length>400) T.lines=T.lines.slice(-400); draw(); };
  inp.onkeydown=e=>{ if(e.key==="ArrowUp"){ if(T.hi>0){T.hi--;inp.value=T.hist[T.hi];} e.preventDefault(); } if(e.key==="ArrowDown"){ if(T.hi<T.hist.length){T.hi++;inp.value=T.hist[T.hi]||"";} e.preventDefault(); } };
  $("#term").onclick=()=>inp.focus();
  $("#flag-form").onsubmit=e=>{ e.preventDefault(); const v=$("#flag-input").value.trim(); const m=$("#flag-msg");
    if(v.toLowerCase()===L.flag.toLowerCase()){ const first=!S.labs[id]; S.labs[id]={at:Date.now(),hints:T.hint}; save(); m.style.color="var(--ok)"; m.textContent="¡Bandera capturada!"+(first?" Quedó registrada en tu portafolio.":""); $("#nav").innerHTML=navHTML(); }
    else { m.style.color="var(--bad)"; m.textContent="Esa no es la bandera. Revisa el formato FLAG{...} e inténtalo otra vez."; } };
  $("#hint").onclick=()=>{ if(T.hint<L.hints.length) T.hint++; drawHints(); };
  $("#lab-tutor").onclick=()=>go("tutor",{ctx:{li:L.lv,u:L.u,lab:id},prefill:"Estoy en el laboratorio «"+L.name+"» y estoy atascado. ¿Me das una pista sin decirme la bandera?"});
  inp.focus({preventScroll:true});
};
