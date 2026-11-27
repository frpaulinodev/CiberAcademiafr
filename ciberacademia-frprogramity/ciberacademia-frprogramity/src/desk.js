
/* ============================================================
   APP DE ESCRITORIO (Claude desktop): instalación, ícono, avisos
   ============================================================ */
let DESK=null, deskState="unavailable", lastNotif="";
function drawIcon(){ const c=document.createElement("canvas"); c.width=c.height=256; const x=c.getContext("2d");
  const r=56; x.fillStyle="#0E1A2B"; x.beginPath(); x.moveTo(r,0); x.arcTo(256,0,256,256,r); x.arcTo(256,256,0,256,r); x.arcTo(0,256,0,0,r); x.arcTo(0,0,256,0,r); x.closePath(); x.fill();
  x.strokeStyle="#F2A24A"; x.lineWidth=12; x.lineJoin="round"; x.beginPath(); x.moveTo(128,34); x.lineTo(206,62); x.lineTo(206,124); x.quadraticCurveTo(206,190,128,224); x.quadraticCurveTo(50,190,50,124); x.lineTo(50,62); x.closePath(); x.stroke();
  x.fillStyle="#EEF3FA"; x.font="bold 64px 'Chakra Petch','Segoe UI',sans-serif"; x.textAlign="center"; x.textBaseline="middle"; x.fillText("FR",128,132);
  return c.toDataURL("image/png"); }
async function initDesktop(){ const c=window.claude; if(!c||!c.use) return; try{ DESK=await c.use("desktop"); }catch(e){ DESK=null; } if(!DESK) return;
  try{ deskState=DESK.install?await DESK.install.state():"unavailable"; }catch(e){ deskState="unavailable"; }
  if(DESK.app){ DESK.app.dock.setIcon(drawIcon()).catch(()=>{}); updBadge(); setInterval(checkAlarm,30000); }
  if(route.v==="inicio"||route.v==="horario") render(); }
function updBadge(){ if(!DESK||!DESK.app) return; try{ const n=S.pledge?dueCards().length:0; DESK.app.dock.setBadge(n?String(n):"").catch(()=>{}); }catch(e){} }
function checkAlarm(){ updBadge(); if(!DESK||!DESK.notification||!S.deskNotif) return; const now=new Date(); const di=(now.getDay()+6)%7; const m=now.getHours()*60+now.getMinutes();
  const s=schedPlan().sess.find(x=>x.i===di); if(!s) return; const key=dayKey()+"-"+s.start;
  if(m>=s.start-10 && m<s.start && lastNotif!==key+"a"){ lastNotif=key+"a"; DESK.notification.show({body:"En 10 minutos: CiberAcademia · "+s.acts.join(" + ")}).catch(()=>{}); }
  else if(m>=s.start && m<s.start+2 && lastNotif!==key+"b"){ lastNotif=key+"b"; DESK.notification.show({body:"¡Hora de estudiar! "+s.acts.join(" + ")}).catch(()=>{}); updBadge(); } }
function installCard(){ if(!DESK) return "";
  if(deskState==="available" && !(DESK.app)) return `<div class="panel" style="border-color:var(--accent)"><div class="row between"><div style="display:flex;flex-direction:column;gap:4px;max-width:58ch"><span class="eyebrow">App de escritorio</span><h3>Instala la CiberAcademia en tu computadora</h3><p class="small muted">Tendrás su propio ícono y ventana, avisos de tus sesiones y el contador de tarjetas pendientes en el ícono. Todo sigue funcionando: tutor, voz y guardado en tu cuenta.</p></div><button class="btn primary" id="desk-install">${I("arrow")}Instalar como app</button></div><p class="small" id="desk-msg"></p></div>`;
  return ""; }
function deskNotifCard(){ if(!DESK||!DESK.notification) return "";
  return `<div class="panel"><h3>Avisos en tu computadora</h3><p class="small muted">Mientras la app esté abierta, te avisa 10 minutos antes de cada sesión y a la hora exacta.</p><div class="row"><button class="btn ${S.deskNotif?"":"primary"}" id="desk-notif">${S.deskNotif?"Avisos activados · enviar prueba":"Activar avisos"}</button>${S.deskNotif?'<button class="btn ghost" id="desk-off">Desactivar</button>':""}<span class="small muted" id="dn-msg"></span></div></div>`; }
function bindDesk(){ const b=$("#desk-install"); if(b) b.onclick=async()=>{ const m=$("#desk-msg"); try{ const r=await DESK.install.request(); m.textContent=r==="installed"?"Instalando… Busca la CiberAcademia entre tus apps.":r==="cancelled"?"Instalación cancelada.":"No se pudo instalar desde aquí. Usa «Instalar como app» en el menú del artifact en la app de Claude."; }catch(e){ m.textContent="No se pudo instalar ahora."; } };
  const n=$("#desk-notif"); if(n) n.onclick=async()=>{ const m=$("#dn-msg"); try{ await DESK.notification.show({body:"¡Listo! Te avisaré antes de cada sesión de la CiberAcademia."}); S.deskNotif=true; save(); render(); toast("Avisos activados"); }catch(e){ m.textContent="Los avisos están desactivados en tu sistema o los rechazaste. Puedes activarlos en la configuración de notificaciones."; } };
  const o=$("#desk-off"); if(o) o.onclick=()=>{ S.deskNotif=false; save(); render(); }; }
const _heDesk=homeExtras; homeExtras=function(){ return installCard()+_heDesk(); };
const _vH=VFN.horario; VFN.horario=()=>{ const h=_vH(); return h.replace('<div class="panel"><h3>Alarmas en tu calendario</h3>',installCard()+deskNotifCard()+'<div class="panel"><h3>Alarmas en tu calendario</h3>'); };
const _bI=bind.inicio; bind.inicio=()=>{ _bI(); bindDesk(); };
const _bH=bind.horario; bind.horario=()=>{ _bH(); bindDesk(); };
setTimeout(initDesktop,0);
