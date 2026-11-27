
/* ============================================================
   UNIR CONTENIDO: profundización, bancos y niveles 5–6
   ============================================================ */
function cvQ(r){ return {q:r[0],o:[r[1],r[2],r[3],r[4]],a:0,e:r[5]}; }
LEVELS.forEach((L,li)=>L.units.forEach((U,ui)=>{ const k=li+"-"+ui;
  if(DEEP[k]) U.lesson+=DEEP[k];
  U.bank=U.quiz.map(q=>({q:q.q,o:q.o.slice(),a:q.a,e:q.e})).concat((BANK[k]||[]).map(cvQ)); }));
NEW_LEVELS.forEach(L=>{ L.units.forEach(U=>{ U.bank=U.bank.map(cvQ); U.quiz=U.bank.slice(0,3); }); LEVELS.push(L); });
CERTS.push(...NEW_CERTS);
const TOTAL_UNITS=LEVELS.reduce((a,L)=>a+L.units.length,0);
/* Elige n preguntas al azar y baraja sus opciones */
function pickQs(pool,n){ const p=pool.slice(); for(let i=p.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[p[i],p[j]]=[p[j],p[i]];}
  return p.slice(0,n).map(q=>{ const idx=q.o.map((_,i)=>i); for(let i=idx.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[idx[i],idx[j]]=[idx[j],idx[i]];}
    return {q:q.q,o:idx.map(i=>q.o[i]),a:idx.indexOf(q.a),e:q.e}; }); }
