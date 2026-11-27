
/* ============================================================
   MI HORARIO: horario personalizable + calendario con alarmas
   ============================================================ */
const DNAMES=["Lunes","Martes","Miércoles","Jueves","Viernes","Sábado","Domingo"];
const ICSDAY=["MO","TU","WE","TH","FR","SA","SU"];
const ACTS=["Clase nueva con voz y pizarra","Repetir la clase y apuntes","Práctica de la unidad","Quiz y repaso de tarjetas","Laboratorio y glosario"];
const PRESETS={
  tarde:{n:"Lunes a viernes por la tarde + sábado de laboratorio",days:[[1,"16:00",""],[1,"16:00",""],[1,"16:00",""],[1,"16:00",""],[1,"16:00",""],[1,"10:00",""],[0,"10:00",""]]},
  sinfinde:{n:"Sin sábados ni viernes de noche",days:[[1,"16:00",""],[1,"16:00",""],[1,"16:00",""],[1,"16:00",""],[1,"15:00","18:00"],[0,"10:00",""],[1,"10:00",""]]},
  noche:{n:"Entre semana por la noche",days:[[1,"19:00","21:00"],[1,"19:00","21:00"],[1,"19:00","21:00"],[1,"19:00","21:00"],[0,"19:00",""],[0,"10:00",""],[1,"16:00",""]]},
  finde:{n:"Solo fines de semana",days:[[0,"16:00",""],[0,"16:00",""],[0,"16:00",""],[0,"16:00",""],[0,"16:00",""],[1,"09:00",""],[1,"09:00",""]]}};
function getSched(){ if(!S.sched||!Array.isArray(S.sched.days)) S.sched={dur:60,days:PRESETS.tarde.days.map(d=>({on:!!d[0],start:d[1],limit:d[2]}))}; return S.sched; }
const toMin=t=>{ const [h,m]=(t||"0:0").split(":").map(Number); return h*60+(m||0); };
const fmtT=m=>{ m=((m%1440)+1440)%1440; let h=Math.floor(m/60), mm=String(m%60).padStart(2,"0"); const ap=h>=12?"p. m.":"a. m."; h=h%12||12; return h+":"+mm+" "+ap; };
function schedPlan(){ const sc=getSched(); const sess=[]; sc.days.forEach((d,i)=>{ if(d.on) sess.push({i,start:toMin(d.start),end:toMin(d.start)+sc.dur,limit:d.limit?toMin(d.limit):null}); });
  const per=sc.dur>=90?2:1; const slots=sess.length*per; const acts=[];
  if(slots>=5){ for(let k=0;k<slots;k++) acts.push(k<5?[ACTS[k]]:[k%2?"Repaso libre de tarjetas":"Reto libre y writeup para el portafolio"]); }
  else if(slots>0){ const base=Math.floor(5/slots), extra=5%slots; let p=0; for(let k=0;k<slots;k++){ const n=base+(k<extra?1:0); acts.push(ACTS.slice(p,p+n)); p+=n; } }
  sess.forEach((s,k)=>{ s.acts=[].concat(...acts.slice(k*per,k*per+per)); s.warn=s.limit!==null&&s.end>s.limit; });
  const hours=sess.length*sc.dur/60; const weeksPerUnit=hours?5/hours:Infinity;
  const left=LEVELS.reduce((a,L,li)=>a+L.units.filter((_,u)=>!qPass(li,u)).length,0);
  let endDate=null; if(isFinite(weeksPerUnit)){ endDate=new Date(Date.now()+left*weeksPerUnit*7*DAY); }
  return {sess,hours,weeksPerUnit,left,endDate}; }
function vHorario(){ const sc=getSched(); const pl=schedPlan();
  return `<section class="page-head"><span class="eyebrow">Planificador de estudio</span><h1>Mi horario</h1><p>Elige qué días y a qué hora puedes estudiar, y hasta qué hora como máximo. La academia reparte las actividades de cada unidad en tus días y te prepara un calendario con alarmas para tu celular.</p></section>
  <div class="panel"><h3>Empieza con una plantilla</h3><div class="row">${Object.entries(PRESETS).map(([k,p])=>`<button class="btn sm" data-preset="${k}">${esc(p.n)}</button>`).join("")}</div></div>
  <div class="panel"><div class="row between"><h3>Tus días</h3><div class="row"><label class="f" for="h-dur">Duración de cada sesión</label><select class="inp" id="h-dur">${[30,45,60,90,120].map(m=>`<option value="${m}" ${sc.dur===m?"selected":""}>${m<60?m+" min":(m/60)+" h"}</option>`).join("")}</select></div></div>
   <div class="sched">${sc.days.map((d,i)=>{ const s=pl.sess.find(x=>x.i===i); return `<div class="srow ${d.on?"on":""}">
     <label class="sw" for="h-on-${i}"><input type="checkbox" id="h-on-${i}" data-on="${i}" ${d.on?"checked":""}><span class="knob"></span><b>${DNAMES[i]}</b></label>
     <div class="sf"><label class="f" for="h-st-${i}">Empiezo</label><input class="inp" type="time" id="h-st-${i}" data-st="${i}" value="${d.start}" ${d.on?"":"disabled"}></div>
     <div class="sf"><label class="f" for="h-lim-${i}">No después de</label><input class="inp" type="time" id="h-lim-${i}" data-lim="${i}" value="${d.limit||""}" ${d.on?"":"disabled"}></div>
     <div class="sinfo">${d.on?`<span class="small">${fmtT(toMin(d.start))} – ${fmtT(toMin(d.start)+sc.dur)}</span>${s&&s.warn?`<span class="chip bad">Termina después de tu límite</span>`:""}`:`<span class="small muted">Día libre</span>`}</div></div>`; }).join("")}</div>
   <p class="small muted">«No después de» es opcional: úsalo para proteger tus noches. Si una sesión se pasa, la app te avisa en rojo.</p></div>
  <div class="panel"><div class="row between"><h3>Tu semana</h3><span class="chip acc">${pl.hours.toFixed(pl.hours%1?1:0)} h por semana</span></div>
   ${pl.sess.length?`<div class="week">${pl.sess.map(s=>`<div class="wd ${s.warn?"warn":""}"><span class="eyebrow">${DNAMES[s.i]}</span><b class="tnum">${fmtT(s.start)}</b><ul>${s.acts.map(a=>`<li>${esc(a)}</li>`).join("")}</ul></div>`).join("")}</div>
   <div class="grid4"><div class="stat" style="--lv:var(--l1)"><div class="ic">${I("book")}</div><div><b>${pl.weeksPerUnit<10?pl.weeksPerUnit.toFixed(1):Math.round(pl.weeksPerUnit)}</b><span>Semanas por unidad</span></div></div><div class="stat" style="--lv:var(--l3)"><div class="ic">${I("star")}</div><div><b>${pl.left}</b><span>Unidades por delante</span></div></div><div class="stat" style="--lv:var(--l2)" ><div class="ic">${I("flag")}</div><div><b style="font-size:1.05rem">${pl.endDate?pl.endDate.toLocaleDateString("es-DO",{month:"short",year:"numeric"}):"—"}</b><span>Terminarías aprox.</span></div></div><div class="stat" style="--lv:var(--l4)"><div class="ic">${I("bolt")}</div><div><b>${pl.sess.length}</b><span>Sesiones por semana</span></div></div></div>
   <p class="small muted">Cada unidad necesita unas 5 horas: clase, repaso, práctica, quiz y laboratorio. Con menos horas por semana avanzas más lento, pero igual llegas.</p>`
   :`<p class="muted">Activa al menos un día para armar tu semana.</p>`}</div>
  <div class="panel"><h3>Alarmas en tu calendario</h3><p class="small muted">Descarga el archivo y ábrelo en tu celular (iPhone: «Agregar todo») o impórtalo en Google Calendar (Configuración → Importar y exportar). Cada sesión trae una alarma 10 minutos antes y otra a la hora exacta, y se repite cada semana.</p>
   <div class="row"><button class="btn primary" id="h-ics" ${pl.sess.length?"":"disabled"}>${I("arrow")}Descargar calendario (.ics)</button><button class="btn" id="h-copy" ${pl.sess.length?"":"disabled"}>Copiar el texto del calendario</button><span class="small muted" id="h-msg"></span></div>
   <textarea class="inp" id="h-txt" hidden readonly style="font-family:var(--f-mono);font-size:.75rem;min-height:140px"></textarea></div>`; }
function buildICS(){ const pl=schedPlan(); const sc=getSched(); const now=new Date(); const stamp=now.toISOString().replace(/[-:]/g,"").replace(/\.\d+/,"");
  const L=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//FRPROGRAMITY//CiberAcademia//ES","CALSCALE:GREGORIAN","METHOD:PUBLISH","X-WR-CALNAME:CiberAcademia"];
  const p2=n=>String(n).padStart(2,"0");
  pl.sess.forEach(s=>{ const d=new Date(now); d.setHours(0,0,0,0); const target=(s.i+1)%7; while(d.getDay()!==target) d.setDate(d.getDate()+1);
    const ymd=d.getFullYear()+p2(d.getMonth()+1)+p2(d.getDate()); const st=p2(Math.floor(s.start/60)%24)+p2(s.start%60)+"00"; const en=p2(Math.floor(s.end/60)%24)+p2(s.end%60)+"00";
    const title="CiberAcademia · "+s.acts.join(" + "); const desc=s.acts.map(a=>"- "+a).join("\\n")+"\\n\\nSesión de "+sc.dur+" minutos.";
    L.push("BEGIN:VEVENT","UID:ciberacademia-"+ICSDAY[s.i].toLowerCase()+"-"+stamp+"@frprogramity","DTSTAMP:"+stamp,"DTSTART:"+ymd+"T"+st,"DTEND:"+ymd+"T"+en,"RRULE:FREQ=WEEKLY;BYDAY="+ICSDAY[s.i],
      "SUMMARY:"+title.replace(/[,;]/g," "),"DESCRIPTION:"+desc.replace(/[,;]/g," "),"BEGIN:VALARM","ACTION:DISPLAY","DESCRIPTION:En 10 minutos: CiberAcademia","TRIGGER:-PT10M","END:VALARM","BEGIN:VALARM","ACTION:DISPLAY","DESCRIPTION:¡Hora de estudiar!","TRIGGER:PT0M","END:VALARM","END:VEVENT"); });
  L.push("END:VCALENDAR"); return L.join("\r\n")+"\r\n"; }
let dlCap;
function bindHorario(){ const sc=getSched(); const upd=()=>{ save(); render(); };
  $$("[data-preset]").forEach(b=>b.onclick=()=>{ sc.days=PRESETS[b.dataset.preset].days.map(d=>({on:!!d[0],start:d[1],limit:d[2]})); upd(); toast("Plantilla aplicada"); });
  $("#h-dur").onchange=e=>{ sc.dur=+e.target.value; upd(); };
  $$("[data-on]").forEach(x=>x.onchange=()=>{ sc.days[+x.dataset.on].on=x.checked; upd(); });
  $$("[data-st]").forEach(x=>x.onchange=()=>{ if(x.value){ sc.days[+x.dataset.st].start=x.value; upd(); } });
  $$("[data-lim]").forEach(x=>x.onchange=()=>{ sc.days[+x.dataset.lim].limit=x.value; upd(); });
  const msg=$("#h-msg");
  $("#h-ics").onclick=async()=>{ const ics=buildICS();
    if(dlCap===undefined){ try{ dlCap=window.claude&&window.claude.use?await window.claude.use("downloads"):null; }catch(e){ dlCap=null; } }
    if(!dlCap && !window.claude){ try{ const u=URL.createObjectURL(new Blob([ics],{type:"text/calendar"})); const a=document.createElement("a"); a.href=u; a.download="CiberAcademia-horario.ics"; document.body.appendChild(a); a.click(); a.remove(); setTimeout(()=>URL.revokeObjectURL(u),4000); msg.textContent="Calendario descargado. Ábrelo para agregar las alarmas."; return; }catch(e){} }
    if(!dlCap){ const t=$("#h-txt"); t.hidden=false; t.value=ics; msg.textContent="Aquí no se puede descargar: copia el texto, pégalo en un archivo llamado horario.ics y ábrelo."; return; }
    try{ await dlCap.save({filename:"CiberAcademia-horario.ics",data:new Blob([ics],{type:"text/calendar"})}); msg.textContent="Calendario guardado. Ábrelo para agregar las alarmas."; }
    catch(e){ msg.textContent=e&&e.code==="declined"?"Descarga cancelada.":"No se pudo descargar. Usa «Copiar el texto del calendario»."; } };
  $("#h-copy").onclick=()=>{ const t=$("#h-txt"); t.hidden=false; t.value=buildICS(); navigator.clipboard&&navigator.clipboard.writeText(t.value).then(()=>{ msg.textContent="Copiado. Pégalo en un archivo .ics."; },()=>{ t.select(); msg.textContent="Selecciona el texto y cópialo."; }); }; }
function todayCard(){ if(!S.pledge) return ""; const pl=schedPlan(); const di=(new Date().getDay()+6)%7; const s=pl.sess.find(x=>x.i===di);
  const nowM=new Date().getHours()*60+new Date().getMinutes();
  return `<div class="panel today"><div class="row between"><div style="display:flex;flex-direction:column;gap:2px"><span class="eyebrow">Hoy · ${DNAMES[di]}</span>${s?`<b style="font-family:var(--f-display);font-size:1.1rem">${fmtT(s.start)} · ${esc(s.acts.join(" + "))}</b><span class="small muted">${nowM<s.start?"Empieza en "+(s.start-nowM>=60?Math.floor((s.start-nowM)/60)+" h "+((s.start-nowM)%60)+" min":(s.start-nowM)+" min"):nowM<s.end?"¡Es ahora! Tu sesión está en curso.":"Sesión de hoy terminada. ¡Bien hecho!"}</span>`:`<b style="font-family:var(--f-display);font-size:1.1rem">Hoy es tu día libre</b><span class="small muted">Descansar también es parte del plan.</span>`}</div><button class="btn sm" data-go="horario">${I("cal")}Mi horario</button></div></div>`; }
const _homeExtrasBase=homeExtras; homeExtras=function(){ return todayCard()+_homeExtrasBase(); };
VIEWS.splice(4,0,["horario","Mi horario","cal"]);
ICONS.cal='<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18"/><path d="M8 3v4"/><path d="M16 3v4"/>';
VFN.horario=vHorario; bind.horario=bindHorario;
