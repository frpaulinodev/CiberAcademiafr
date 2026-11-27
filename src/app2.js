
/* ============================================================
   REPASO
   ============================================================ */
let RV=null;
function vRepaso(){
  const all=allCards(); const due=dueCards();
  if(!RV) RV={queue:due.map(c=>c.id),show:false,done:0};
  const cur=all.find(c=>c.id===RV.queue[0]);
  const boxes=[0,1,2,3,4,5].map(b=>all.filter(c=>(S.cards[c.id]?S.cards[c.id].box:0)===b).length);
  const lbl=["Nuevas","1 día","3 días","7 días","14 días","30 días"];
  return `<section class="page-head"><span class="eyebrow">Repaso espaciado · método Leitner</span><h1>Repaso</h1><p>Tarjetas de las clases que ya viste. Lo que sabes bien vuelve cada vez más tarde; lo que olvidas vuelve pronto. Diez minutos al día bastan.</p></section>
  ${!all.length?`<div class="panel"><p>Todavía no tienes tarjetas. Mira tu primera clase y aparecerán aquí.</p><div class="row"><button class="btn primary" data-go="curso">Ir al curso ${I("arrow")}</button></div></div>`:
  cur?`<button class="flip ${RV.show?"on":""}" id="flip" aria-label="${RV.show?"Respuesta":"Mostrar respuesta"}" style="--lv:${LVC[cur.li]}"><div class="in"><div class="fc"><span class="eyebrow">${esc(cur.src)}</span><div class="face">${esc(cur.f)}</div><span class="small muted">Piensa la respuesta y toca para voltear</span></div><div class="fc bk"><span class="eyebrow">Respuesta</span><div class="face">${esc(cur.b)}</div></div></div></button>
   <div class="row between"><span class="small muted tnum">Quedan ${RV.queue.length} · repasadas hoy ${RV.done}</span></div>
   ${RV.show?`<div class="rate"><button data-r="0">No la sabía<span>vuelve en 10 min</span></button><button data-r="1">Más o menos<span>mañana</span></button><button data-r="2" style="border-color:var(--ok)">La sabía<span>sube de caja</span></button></div>`:""}`
  :`<div class="panel" style="align-items:flex-start"><span class="chip ok">${I("check")} Al día</span><h2>No tienes tarjetas pendientes</h2><p class="muted">Vuelve mañana o mira una clase nueva para sumar tarjetas.</p></div>`}
  ${all.length?`<div class="panel flat"><h3>Tus cajas</h3><div class="boxes">${boxes.map((n,i)=>`<div><b>${n}</b><span>${i===0?"Nuevas":"Caja "+i+" · "+lbl[i]}</span></div>`).join("")}</div></div>`:""}`;
}
bind.repaso=()=>{ const f=$("#flip"); if(f) f.onclick=()=>{ if(!RV.show){RV.show=true;render();} };
  $$("[data-r]").forEach(b=>b.onclick=()=>{ const id=RV.queue.shift(); const r=+b.dataset.r; rateCard(id,r); if(r===0) RV.queue.push(id); RV.done++; RV.show=false; render(); }); };

/* ============================================================
   TUTOR IA
   ============================================================ */
let chat=[], sampleFn, tutorBusy=false;
function tutorContext(){ const c=route.ctx; if(!c){ const n=nextStep(); if(n&&!n.done&&n.u!==undefined) return {li:n.li,u:n.u}; return null; } return c; }
const SUGG=["¿Qué diferencia hay entre un virus y un troyano?","Hazme 3 preguntas de práctica sobre esta unidad","Explícame esto como si fuera un juego","¿Cómo me preparo para Security+?"];
function vTutor(){ const c=tutorContext(); const ctxLabel=c?("Nivel "+(c.li+1)+" · "+LEVELS[c.li].units[c.u].t+(c.lab?" · lab «"+LABS[c.lab].name+"»":"")):"Tema libre";
  return `<section class="page-head"><span class="eyebrow">Tutor con IA</span><h1>Profe Ciber</h1><p>Pregúntale lo que no entiendas. Te explica de otra forma y te da pistas, pero no te regala las respuestas de los exámenes ni las banderas.</p></section>
  <div class="panel chatwin"><div class="chathead"><div class="avatar">PC</div><div style="flex:1;min-width:0"><b>Profe Ciber</b><div class="small muted">Contexto: ${esc(ctxLabel)}</div></div><button class="btn ghost sm" id="clear-chat">Nueva conversación</button></div>
  <div class="chat" id="chat">${chat.length?"":`<div class="msg a">¡Hola${S.name?", "+esc(S.name):""}! Soy tu profe de ciberseguridad. ¿Qué quieres entender hoy?</div><div class="sugg">${SUGG.map(s=>`<button data-sg="${esc(s)}">${esc(s)}</button>`).join("")}</div>`}</div>
  <form class="composer" id="chat-form"><label for="chat-input" style="position:absolute;width:1px;height:1px;overflow:hidden">Tu pregunta</label><textarea class="inp" id="chat-input" placeholder="Escribe tu pregunta…">${esc(route.prefill||"")}</textarea><button class="btn primary" type="submit" id="chat-send" aria-label="Enviar">${I("send")}</button></form>
  <p class="small muted" id="chat-status" style="padding:0 18px 14px"></p></div>`; }
function drawChat(){ const box=$("#chat"); if(!box||!chat.length) return; box.innerHTML=""; chat.forEach(m=>{const d=document.createElement("div"); d.className="msg "+(m.role==="user"?"u":"a"); d.textContent=m.content||"…"; box.appendChild(d);}); box.scrollTop=box.scrollHeight; }
function tutorPrompt(){ const c=tutorContext(); let ctx="Tema libre."; if(c){ const U=LEVELS[c.li].units[c.u]; const tmp=document.createElement("div"); tmp.innerHTML=U.lesson; ctx="Nivel "+(c.li+1)+" ("+LEVELS[c.li].name+"), unidad «"+U.t+"». Resumen de la clase: "+tmp.textContent.replace(/\s+/g," ").slice(0,1500); if(c.lab){const L=LABS[c.lab]; ctx+=" El estudiante está en el laboratorio simulado «"+L.name+"»: "+L.brief+" Pistas permitidas, en orden: "+L.hints.join(" | ")+". Nunca reveles la bandera.";} }
  return "Eres «Profe Ciber», profesor experto en ciberseguridad de la CiberAcademia de FRPROGRAMITY. Tu estudiante está en secundaria en República Dominicana y quiere especializarse en ciberseguridad. Responde en español claro y cercano, con ejemplos de la vida diaria. Usa el método socrático: si te pide la respuesta de un quiz, un examen o la bandera de un laboratorio, no la des; da una pista y una pregunta guía. Enseña con fines educativos y defensivos. Si pide atacar cuentas, redes o sistemas reales sin permiso, niégate con amabilidad, recuérdale la ética y la Ley 53-07, y propón practicar en laboratorios autorizados (los de la academia, picoCTF, TryHackMe). Máximo 180 palabras salvo que pida más. Texto plano, sin markdown; si necesitas una lista, usa guiones.\n\nContexto actual: "+ctx+"\n\nPregunta del estudiante:\n"; }
async function askTutor(q){
  if(tutorBusy||!q) return; const st=$("#chat-status");
  if(sampleFn===undefined){ st.textContent="Conectando con el tutor…"; try{ sampleFn=window.claude&&window.claude.use?await window.claude.use("sample"):null; }catch(err){ sampleFn=null; } }
  if(!sampleFn){ st.textContent="El tutor funciona al abrir la app dentro de Claude con tu cuenta. Mientras tanto, repasa la clase o usa las pistas del laboratorio."; return; }
  route.prefill=""; const ta=$("#chat-input"); if(ta) ta.value=""; chat.push({role:"user",content:q}); const ans={role:"assistant",content:""}; chat.push(ans); drawChat(); tutorBusy=true; $("#chat-send").disabled=true; st.textContent="Profe Ciber está escribiendo…";
  const msgs=chat.slice(0,-1).slice(-12).map(m=>({role:m.role,content:m.content})); if(msgs[0].role!=="user") msgs.shift();
  msgs[0]={role:"user",content:tutorPrompt()+msgs[0].content};
  try{ const r=await sampleFn(msgs,{cache:false,onText:({text})=>{ans.content=text;drawChat();}}); ans.content=r.text||ans.content; if($("#chat-status")) $("#chat-status").textContent=""; }
  catch(err){ ans.content=err&&err.text?err.text:"No pude responder ahora."; const s2=$("#chat-status"); if(s2) s2.textContent=err&&err.code==="rate_limited"?"Demasiadas preguntas seguidas. Espera un momento.":err&&err.code==="not_granted"?"No se dio permiso para usar el tutor en esta página.":"Hubo un problema con el tutor. Intenta de nuevo en un rato."; }
  tutorBusy=false; const sb=$("#chat-send"); if(sb) sb.disabled=false; drawChat();
}
bind.tutor=()=>{ drawChat();
  $("#clear-chat").onclick=()=>{chat=[];route.prefill="";render();};
  $$("[data-sg]").forEach(b=>b.onclick=()=>askTutor(b.dataset.sg));
  $("#chat-form").onsubmit=e=>{ e.preventDefault(); askTutor($("#chat-input").value.trim()); };
  $("#chat-input").onkeydown=e=>{ if(e.key==="Enter"&&!e.shiftKey){ e.preventDefault(); askTutor(e.target.value.trim()); } }; };

/* ============================================================
   PORTAFOLIO
   ============================================================ */
function vPortafolio(){
  const ev=[];
  LEVELS.forEach((L,li)=>{ L.units.forEach((U,u)=>{ const k=uid(li,u); if(S.prac[k]) ev.push({li,w:"Práctica · N"+(li+1),t:U.t,d:S.notes[k]||"Entregada"}); });
    ["parcial","final"].forEach(k=>{ if(ePass(li,k)) ev.push({li,w:(k==="parcial"?"Parcial":"Final")+" · N"+(li+1),t:(k==="parcial"?"Examen parcial":"Examen final")+" de "+L.name,d:"Nota: "+S.exams[li+"-"+k]}); });
    if(ePass(li,"final")) ev.push({li,w:"Nivel "+(li+1),t:"Nivel aprobado: "+L.name,d:"Nota del nivel: "+levelGrade(li)}); });
  Object.keys(S.labs).forEach(id=>ev.push({li:LABS[id].lv,w:"Lab · "+new Date(S.labs[id].at).toLocaleDateString("es-DO"),t:"Bandera capturada: "+LABS[id].name,d:"Pistas usadas: "+(S.labs[id].hints||0)}));
  const pr=Object.keys(S.prac).length, lb=Object.keys(S.labs).length, ex=Object.keys(S.exams).filter(k=>S.exams[k]>=PASS).length;
  return `<section class="page-head"><span class="eyebrow">Expediente · ${matricula()}</span><h1>Portafolio${S.name?" de "+esc(S.name):""}</h1><p>Todo lo que logras queda registrado aquí: banderas, exámenes, prácticas y tus propios proyectos. Es tu evidencia de lo que sabes hacer.</p></section>
  <div class="grid4"><div class="stat" style="--lv:var(--l1)"><div class="ic">${I("bolt")}</div><div><b>${pr}</b><span>Prácticas entregadas</span></div></div><div class="stat" style="--lv:var(--l3)"><div class="ic">${I("flag")}</div><div><b>${lb}</b><span>Banderas</span></div></div><div class="stat" style="--lv:var(--l2)"><div class="ic">${I("star")}</div><div><b>${ex}</b><span>Exámenes aprobados</span></div></div><div class="stat" style="--lv:var(--l4)"><div class="ic">${I("folder")}</div><div><b>${S.projects.length}</b><span>Proyectos propios</span></div></div></div>
  <div class="panel"><h3>Logros de la academia</h3>${ev.length?`<ul class="tl">${ev.map(x=>`<li style="--lv:${LVC[x.li]}"><span class="when">${esc(x.w)}</span><div><b>${esc(x.t)}</b><p class="small muted" style="white-space:pre-wrap">${esc(x.d)}</p></div></li>`).join("")}</ul>`:`<p class="muted">Todavía no hay logros. Entrega tu primera práctica o captura una bandera y aparecerá aquí.</p>`}</div>
  <div class="panel"><h3>Mis proyectos y writeups</h3>
   ${S.projects.length?`<ul class="tl">${S.projects.map((p,i)=>`<li><span class="when">${esc(p.date)}</span><div><div class="row between"><b>${esc(p.title)}</b><button class="btn ghost sm" data-del="${i}">Quitar</button></div><p class="small" style="white-space:pre-wrap">${esc(p.desc)}</p>${p.link&&/^https:\/\//.test(p.link)?`<a class="small" href="${esc(p.link)}" target="_blank" rel="noopener">${esc(p.link)}</a>`:""}</div></li>`).join("")}</ul>`:`<p class="muted small">Agrega tus writeups de picoCTF, scripts o proyectos de GitHub.</p>`}
   <form id="proj-form" style="display:flex;flex-direction:column;gap:8px;border-top:1px solid var(--line);padding-top:14px"><label class="f" for="p-title">Título</label><input class="inp" id="p-title" required placeholder="Ej.: Writeup picoCTF «Bases»">
   <label class="f" for="p-desc">Qué hiciste y qué aprendiste</label><textarea class="inp" id="p-desc" required></textarea>
   <label class="f" for="p-link">Enlace (opcional, https://)</label><input class="inp" id="p-link" placeholder="https://github.com/…">
   <div class="row"><button class="btn primary" type="submit">Agregar al portafolio</button></div></form></div>`;
}
bind.portafolio=()=>{ $("#proj-form").onsubmit=e=>{ e.preventDefault(); S.projects.unshift({title:$("#p-title").value.trim().slice(0,120),desc:$("#p-desc").value.trim().slice(0,3000),link:$("#p-link").value.trim().slice(0,300),date:new Date().toLocaleDateString("es-DO")}); save(); toast("Proyecto agregado"); render(); };
  $$("[data-del]").forEach(b=>b.onclick=()=>{S.projects.splice(+b.dataset.del,1);save();render();}); };

/* ============================================================
   CERTIFICACIONES
   ============================================================ */
function vCerts(){ return `<section class="page-head"><span class="eyebrow">Ruta profesional</span><h1>Ruta de certificaciones</h1><p>Lo que estudias aquí te prepara para estas plataformas y certificaciones reales. Empieza por las gratuitas y deja las de pago para cuando domines el nivel. Revisa en el sitio oficial los requisitos de edad, los precios y si necesitas permiso de tus padres.</p></section>
 ${CERTS.map((c,i)=>`<section class="level" style="--lv:${LVC[i]}"><div class="lvhead"><span class="num">0${i+1}</span><div class="tx"><span class="eyebrow" style="color:var(--lv)">${c.lv}</span><h2>${esc(LEVELS[i].name)}</h2></div>${ePass(i,"final")?'<span class="chip ok">Nivel aprobado</span>':levelOpen(i)?'<span class="chip lv">En curso</span>':'<span class="chip">Más adelante</span>'}</div>
 <div style="padding:6px 22px 10px">${c.items.map(([n,d,u])=>`<div class="cert"><div class="seal">${I("award")}</div><div style="min-width:0"><b>${esc(n)}</b><p class="small muted">${esc(d)}</p></div><a class="btn sm" href="${u}" target="_blank" rel="noopener">${new URL(u).hostname.replace("www.","")}</a></div>`).join("")}</div></section>`).join("")}`; }

/* ============================================================
   LEGAL
   ============================================================ */
function vLegal(){ return `<section class="page-head"><span class="eyebrow">Avisos legales</span><h1>Privacidad y términos</h1><p>Última actualización: 27 de noviembre de 2026.</p></section>
 <div class="panel"><div class="doc"><h3>Política de privacidad</h3>
 <p>La CiberAcademia de FRPROGRAMITY es una app de estudio personal. Guarda solo lo necesario para que funcione: tu nombre o apodo (si lo escribes), tus notas, prácticas, laboratorios, tarjetas de repaso y los proyectos que agregues.</p>
 <ul><li>Si abres la app dentro de Claude con tu cuenta, el progreso se guarda en un espacio privado de tu cuenta que solo tú puedes leer. Si no, se guarda únicamente en este navegador.</li><li>Las preguntas que envías al Tutor IA se procesan con Claude para generar la respuesta. La lectura en voz alta de las clases usa la voz de Claude o, si no está disponible, la voz del navegador. No escribas contraseñas, direcciones, teléfonos ni datos personales en el chat.</li><li>No vendemos ni compartimos tus datos con terceros, no usamos publicidad y no rastreamos tu actividad fuera de la app.</li><li>Puedes borrar tu progreso cuando quieras desde Inicio → Ajustes → Reiniciar mi progreso.</li><li>Si eres menor de edad, usa la app con conocimiento de tu madre, padre o tutor legal.</li></ul>
 <h3>Términos de uso</h3>
 <ul><li>El contenido es educativo. Los laboratorios son simulaciones que corren solo dentro de esta página y no se conectan a ningún sistema real.</li><li>Está prohibido usar lo aprendido para acceder, dañar o espiar sistemas, redes o cuentas sin autorización. Esas conductas son delitos según la Ley 53-07 sobre Crímenes y Delitos de Alta Tecnología de República Dominicana y leyes similares de otros países.</li><li>Cada usuario es responsable del uso que haga del conocimiento adquirido.</li><li>Las certificaciones y plataformas mencionadas pertenecen a sus respectivos dueños. Mencionarlas no implica afiliación ni respaldo.</li><li>El contenido se ofrece tal cual, puede contener errores y se actualiza con el tiempo.</li></ul>
 <h3>Créditos</h3>
 <p>Concepto, dirección y desarrollo: <b>FRPROGRAMITY</b> · Christopher Pinales, Nagua, provincia María Trinidad Sánchez, República Dominicana. Tutor y voz impulsados por Claude.</p></div></div>`; }

/* ============================================================
   ARRANQUE
   ============================================================ */
(function boot(){ const h=(location.hash||"").slice(1); if(VIEWS.some(v=>v[0]===h)) route={v:h}; render(); connect(); initTTS(); })();
window.addEventListener("hashchange",()=>{const h=location.hash.slice(1); if(VIEWS.some(v=>v[0]===h)&&route.v!==h){ go(h); }});
</script>
