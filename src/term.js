/* Terminal simulada */
function tok(s){ return (s.match(/"[^"]*"|'[^']*'|\S+/g)||[]).map(x=>/^["'].*["']$/.test(x)?x.slice(1,-1):x); }
function rpath(p){ let parts=p&&p.startsWith("/")?[]:T.cwd.split("/").filter(Boolean); if(p===undefined||p==="") return T.cwd;
  for(const seg of p.split("/")){ if(!seg||seg===".")continue; if(seg==="..")parts.pop(); else if(seg==="~")parts=["home","estudiante"]; else parts.push(seg);} return "/"+parts.join("/"); }
function nodeAt(path){ let n=T.fs; for(const s of path.split("/").filter(Boolean)){ if(n&&n.t==="d"&&n.c[s]) n=n.c[s]; else return null; } return n; }
function readFile(p){ const n=nodeAt(rpath(p)); if(!n) return {err:p+": No existe el archivo o el directorio"}; if(n.t==="d") return {err:p+": Es un directorio"}; if(n.m[0]!=="r") return {err:p+": Permiso denegado"}; return {v:n.v}; }
const HELP=`Comandos disponibles:
  pwd, ls [-a] [-l] [ruta], cd [ruta], cat archivo, echo texto, whoami, clear
  chmod MODO archivo        (ej. 600 o u+r)
  grep [-i] [-c] [-v] patrón [archivo]
  awk '{print $N}', sort [-n] [-r], uniq [-c], wc -l, head [-n N], tail [-n N]
  base64 [-d] [archivo], sha256sum archivo
  ip a, ping equipo, nslookup [-type=TXT] dominio, dig [TXT] dominio
  curl [-I] http://sitio, nmap [-sV] IP
Usa | para encadenar comandos. Flecha arriba repite comandos.`;
async function runLine(line,L){
  if(!line.trim()) return [];
  const segs=line.split("|").map(s=>s.trim()); let stdin=null; let out=[];
  for(let i=0;i<segs.length;i++){ const r=await runCmd(tok(segs[i]),stdin,L); if(r==="__clear__") return r; if(r.err){ return [["err",r.err]]; } stdin=r.out; }
  if(stdin) out=stdin.replace(/\n$/,"").split("\n").map(l=>[/FLAG\{/.test(l)?"acc":"",l]);
  return out;
}
async function runCmd(a,stdin,L){
  const c=a[0], args=a.slice(1); const net=L.net||{};
  const flags=args.filter(x=>/^-/.test(x)), pos=args.filter(x=>!/^-/.test(x));
  const inputOf=f=>{ if(f!==undefined){const r=readFile(f); if(r.err) return r; return {v:r.v};} return {v:stdin||""}; };
  switch(c){
   case "help": return {out:HELP};
   case "clear": return "__clear__";
   case "pwd": return {out:T.cwd};
   case "whoami": return {out:"estudiante"};
   case "echo": return {out:args.join(" ")};
   case "ls":{ const all=flags.some(f=>f.includes("a")), long=flags.some(f=>f.includes("l")); const p=rpath(pos[0]); const n=nodeAt(p);
     if(!n) return {err:"ls: no se puede acceder a '"+pos[0]+"': No existe"}; if(n.t==="f") return {out:pos[0]};
     let names=Object.keys(n.c).sort(); if(!all) names=names.filter(x=>!x.startsWith(".")); else names=[".",".."].concat(names);
     if(!long) return {out:names.join("  ")};
     return {out:names.map(x=>{const k=n.c[x]; if(!k) return "drwxr-xr-x estudiante estudiante     - "+x; return (k.t==="d"?"d"+"rwxr-xr-x":"-"+k.m)+" estudiante estudiante "+String(k.t==="d"?4096:k.v.length).padStart(5)+" "+x;}).join("\n")}; }
   case "cd":{ const p=rpath(pos[0]||"~"); const n=nodeAt(p); if(!n) return {err:"cd: "+pos[0]+": No existe el directorio"}; if(n.t!=="d") return {err:"cd: "+pos[0]+": No es un directorio"}; T.cwd=p==="/"?"/":p; return {out:""}; }
   case "cat":{ if(!pos.length) return {out:stdin||""}; const r=readFile(pos[0]); return r.err?{err:"cat: "+r.err}:{out:r.v}; }
   case "chmod":{ const [mode,f]=pos; if(!mode||!f) return {err:"uso: chmod MODO archivo"}; const n=nodeAt(rpath(f)); if(!n||n.t!=="f") return {err:"chmod: '"+f+"': No existe"};
     if(/^[0-7]{3}$/.test(mode)){ const m=mode.split("").map(d=>{d=+d;return (d&4?"r":"-")+(d&2?"w":"-")+(d&1?"x":"-");}).join(""); n.m=m; return {out:""}; }
     const mm=mode.match(/^([ugoa]*)([+-])([rwx]+)$/); if(!mm) return {err:"chmod: modo inválido: "+mode};
     const who=(mm[1]||"a").replace("a","ugo"); const arr=n.m.split(""); const idx={u:0,g:3,o:6}, bit={r:0,w:1,x:2};
     for(const w of who) for(const b of mm[3]) arr[idx[w]+bit[b]]=mm[2]==="+"?b:"-"; n.m=arr.join(""); return {out:""}; }
   case "grep":{ const pat=pos[0]; if(pat===undefined) return {err:"uso: grep patrón [archivo]"}; const src=inputOf(pos[1]); if(src.err) return {err:"grep: "+src.err};
     const ci=flags.some(f=>f.includes("i")), cnt=flags.some(f=>f.includes("c")), inv=flags.some(f=>f.includes("v"));
     const lines=src.v.split("\n").filter(l=>{const m=ci?l.toLowerCase().includes(pat.toLowerCase()):l.includes(pat); return inv?!m:m;});
     return {out:cnt?String(lines.length):lines.join("\n")}; }
   case "awk":{ const prog=args.join(" "); const m=prog.match(/print\s+\$(\d+)/); if(!m) return {err:"awk: en este laboratorio solo se admite '{print $N}'"}; const file=pos.find(x=>!x.includes("print")&&!x.includes("{")&&!x.includes("}")&&!x.includes("$"));
     const src=inputOf(file); if(src.err) return {err:"awk: "+src.err}; const n=+m[1]; return {out:src.v.split("\n").filter(Boolean).map(l=>l.trim().split(/\s+/)[n-1]||"").join("\n")}; }
   case "sort":{ const src=inputOf(pos[0]); if(src.err) return {err:"sort: "+src.err}; let ls=src.v.split("\n").filter(x=>x!==""); const num=flags.some(f=>f.includes("n")), rev=flags.some(f=>f.includes("r"));
     ls.sort(num?(x,y)=>parseFloat(x)-parseFloat(y):(x,y)=>x<y?-1:x>y?1:0); if(rev) ls.reverse(); return {out:ls.join("\n")}; }
   case "uniq":{ const src=inputOf(pos[0]); if(src.err) return {err:"uniq: "+src.err}; const ls=src.v.split("\n").filter(x=>x!==""); const res=[]; for(const l of ls){ const last=res[res.length-1]; if(last&&last[1]===l) last[0]++; else res.push([1,l]); }
     return {out:flags.some(f=>f.includes("c"))?res.map(([n,l])=>String(n).padStart(7)+" "+l).join("\n"):res.map(r=>r[1]).join("\n")}; }
   case "wc":{ const src=inputOf(pos[0]); if(src.err) return {err:"wc: "+src.err}; const n=src.v.split("\n").filter(x=>x!=="").length; return {out:String(n)}; }
   case "head": case "tail":{ let n=10; const ni=args.indexOf("-n"); if(ni>=0) n=+args[ni+1]||10; const file=pos.filter(x=>x!==String(n))[0]; const src=inputOf(file); if(src.err) return {err:c+": "+src.err}; const ls=src.v.split("\n"); return {out:(c==="head"?ls.slice(0,n):ls.slice(-n)).join("\n")}; }
   case "base64":{ const src=inputOf(pos[0]); if(src.err) return {err:"base64: "+src.err}; if(flags.some(f=>f.includes("d"))){ try{ return {out:decodeURIComponent(escape(atob(src.v.trim())))}; }catch(e){ return {err:"base64: entrada no válida"}; } }
     try{ return {out:btoa(unescape(encodeURIComponent(src.v)))}; }catch(e){ return {err:"base64: error"}; } }
   case "sha256sum":{ if(!pos[0]) return {out:(await sha256(stdin||""))+"  -"}; const r=readFile(pos[0]); if(r.err) return {err:"sha256sum: "+r.err}; return {out:(await sha256(r.v))+"  "+pos[0]}; }
   case "ip":{ if(!net.hosts) return {err:"ip: sin red en este laboratorio"}; if(pos[0]!=="a"&&pos[0]!=="addr") return {err:"uso: ip a"};
     return {out:"1: lo: <LOOPBACK,UP>\n    inet 127.0.0.1/8 scope host lo\n2: wlan0: <BROADCAST,MULTICAST,UP>\n    link/ether 3c:a6:f6:12:9b:41\n    inet 192.168.1.23/24 brd 192.168.1.255 scope global wlan0"}; }
   case "ping":{ if(!net.hosts) return {err:"ping: sin red en este laboratorio"}; const h=pos[0]; if(!h) return {err:"uso: ping equipo"}; const ip=typeof net.hosts[h]==="string"?net.hosts[h]:h;
     if(net.scope && !net.scope.includes(ip)) return {err:"ping: "+h+" está fuera del alcance autorizado. Revisa alcance.txt."};
     if(!net.hosts[h]) return {out:"PING "+h+"\nDestino inalcanzable\n--- 4 paquetes enviados, 0 recibidos, 100 % de pérdida"};
     return {out:"PING "+h+" ("+ip+")\n64 bytes desde "+ip+": icmp_seq=1 ttl=64 tiempo=2.1 ms\n64 bytes desde "+ip+": icmp_seq=2 ttl=64 tiempo=1.8 ms\n64 bytes desde "+ip+": icmp_seq=3 ttl=64 tiempo=2.4 ms\n--- 3 paquetes enviados, 3 recibidos, 0 % de pérdida"}; }
   case "nslookup": case "dig":{ if(!net.dns) return {err:c+": sin DNS en este laboratorio"}; const type=(args.find(x=>/^-type=/i.test(x))||"").split("=")[1]||(pos.find(x=>/^(A|TXT|MX|AAAA)$/i.test(x)))||"A";
     const dom=pos.find(x=>!/^(A|TXT|MX|AAAA)$/i.test(x)); if(!dom) return {err:"uso: "+c+" [TXT] dominio"}; const rec=net.dns[dom];
     if(!rec) return {out:"** No se encontró "+dom+": NXDOMAIN"}; const v=rec[type.toUpperCase()]; if(!v) return {out:dom+": sin registros de tipo "+type.toUpperCase()};
     return {out:c==="dig"?";; ANSWER SECTION:\n"+dom+".\t300\tIN\t"+type.toUpperCase()+"\t"+v:"Servidor: 192.168.1.1\nNombre: "+dom+"\n"+(type.toUpperCase()==="TXT"?"text = "+v:"Dirección: "+v)}; }
   case "curl":{ if(!net.http) return {err:"curl: sin servidores web en este laboratorio"}; const url=pos[0]; if(!url) return {err:"uso: curl [-I] http://sitio"};
     const host=url.replace(/^https?:\/\//,"").replace(/\/.*$/,""); const bare=host.split(":")[0]; const ip=typeof (net.hosts||{})[bare]==="string"?net.hosts[bare]:bare;
     if(net.scope && !net.scope.includes(ip)) return {err:"curl: "+host+" está fuera del alcance autorizado."};
     const site=net.http[host]; if(!site) return {err:"curl: (7) No se pudo conectar a "+host}; return {out:flags.some(f=>f.includes("I"))?site.head:site.body}; }
   case "nmap":{ if(!net.nmap) return {err:"nmap: no disponible en este laboratorio. Lo usarás en el Nivel 4."}; const ip=pos[0]; if(!ip) return {err:"uso: nmap IP"};
     if(net.scope && !net.scope.includes(ip)) return {err:"ALTO: "+ip+" no está en el alcance autorizado. En un pentest real esto sería ilegal. Revisa alcance.txt."};
     const r=net.nmap[ip]; if(!r) return {out:"Nmap: 0 equipos activos"}; let o="Iniciando Nmap contra "+ip+"\n"+r; if(flags.includes("-sV")) o=o.replace("22/tcp   open  ssh","22/tcp   open  ssh        OpenSSH 8.9").replace("80/tcp   open  http","80/tcp   open  http       Apache 2.4.52").replace("8080/tcp open  http-proxy","8080/tcp open  http       panel-interno 0.3"); return {out:o}; }
   case "sudo": return {err:"sudo: el usuario estudiante no tiene permisos de administrador aquí (mínimo privilegio 😉)"};
   case "rm": return {err:"rm: deshabilitado en el laboratorio para que no pierdas la bandera"};
   default: return {err:c+": comando no encontrado. Escribe help."};
  }
}

