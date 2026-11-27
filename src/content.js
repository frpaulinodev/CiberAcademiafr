/* ============================================================
   CONTENIDO DEL CURSO
   ============================================================ */
const LEVELS = [
{ id:"L1", name:"Fundamentos", months:"Meses 1–3", goal:"Entender cómo funcionan las computadoras, Linux y las redes. Es la base de todo lo demás.",
  units:[
  { t:"Cómo funciona una computadora", wk:"S1–2",
    lesson:`<p>Antes de proteger algo hay que entender cómo funciona. Una computadora tiene cuatro piezas que debes conocer:</p>
<ul><li><b>CPU (procesador):</b> ejecuta instrucciones, millones por segundo.</li><li><b>RAM (memoria):</b> guarda lo que se está usando ahora. Se borra al apagar.</li><li><b>Almacenamiento (disco, SSD):</b> guarda archivos aunque apagues.</li><li><b>Sistema operativo (Windows, Linux, macOS, Android):</b> el programa que administra todo lo demás.</li></ul>
<p>Cada programa abierto es un <b>proceso</b>. El sistema operativo decide qué proceso usa la CPU y cuánta memoria recibe. Muchos ataques consisten en meter un proceso malicioso que se esconde entre los normales, así que un defensor aprende a revisar qué procesos están corriendo.</p>
<p>Por dentro, todo es <b>binario</b>: ceros y unos. 8 bits forman un <b>byte</b>. Un archivo de texto, una foto o un virus son, al final, bytes. Por eso más adelante verás herramientas que muestran archivos en hexadecimal (base 16): es una forma cómoda de leer bytes. Ejemplo: la letra <code>A</code> es el byte <code>01000001</code>, que en hexadecimal es <code>41</code>.</p>`,
    practice:`Abre el Administrador de tareas (Windows: Ctrl+Shift+Esc) o el Monitor de actividad (Mac). Anota 5 procesos que estén corriendo y busca qué hace cada uno. Escribe cuál te pareció más raro y por qué.`,
    quiz:[
      {q:"¿Qué componente pierde su contenido al apagar la computadora?",o:["El disco SSD","La memoria RAM","La tarjeta de red","El sistema operativo"],a:1,e:"La RAM es memoria temporal: solo guarda datos mientras hay energía."},
      {q:"¿Cuántos bits tiene un byte?",o:["4","8","16","2"],a:1,e:"Un byte son 8 bits. Con 8 bits puedes representar 256 valores (0 a 255)."},
      {q:"¿Por qué a un defensor le importa ver los procesos activos?",o:["Para que la PC sea más rápida","Porque el malware suele correr como un proceso escondido","Para borrar archivos","No le importa"],a:1,e:"El malware necesita ejecutarse, así que aparece como proceso. Revisarlos ayuda a detectarlo."}],
    cards:[["¿Qué es un proceso?","Un programa en ejecución, administrado por el sistema operativo."],["La letra A en hexadecimal","41 (binario 01000001)."]]},
  { t:"La terminal de Linux", wk:"S3–4", lab:"lab1",
    lesson:`<p>En ciberseguridad casi todo se hace desde la <b>terminal</b>: una ventana donde escribes comandos en vez de hacer clic. La mayoría de servidores del mundo usan <b>Linux</b>, así que aprender su terminal es obligatorio.</p>
<p>Los archivos viven en un árbol de carpetas que empieza en <code>/</code> (la raíz). Tu carpeta personal suele ser <code>/home/tu_usuario</code>, y <code>~</code> es un atajo para llegar a ella.</p>
<pre><code>pwd          # ¿dónde estoy?
ls           # lista lo que hay aquí
ls -a        # incluye archivos ocultos (empiezan con punto)
ls -l        # muestra detalles y permisos
cd carpeta   # entra a una carpeta
cd ..        # sube un nivel
cat archivo  # muestra el contenido de un archivo</code></pre>
<p>En Linux, un archivo cuyo nombre empieza con punto (<code>.config</code>) queda <b>oculto</b>. No es seguridad real, solo esconde cosas de la vista. Los atacantes a veces guardan herramientas en carpetas ocultas, y un buen analista siempre usa <code>ls -a</code>.</p>`,
    practice:`Entra al Laboratorio «Primer contacto». Usa solo pwd, ls, cd y cat para encontrar la bandera escondida. Luego explica con tus palabras qué hizo cada comando.`,
    quiz:[
      {q:"¿Qué comando te muestra en qué carpeta estás?",o:["ls","cd","pwd","cat"],a:2,e:"pwd significa print working directory."},
      {q:"¿Cómo ves archivos ocultos en Linux?",o:["ls -a","ls -h","show hidden","cat -a"],a:0,e:"La opción -a (all) incluye los archivos que empiezan con punto."},
      {q:"¿Qué representa el símbolo ~ en la terminal?",o:["La raíz del sistema","Tu carpeta personal","Un archivo borrado","El administrador"],a:1,e:"~ es un atajo a /home/tu_usuario."}],
    cards:[["Comando para subir un nivel de carpeta","cd .."],["¿Qué tienen en común los archivos ocultos en Linux?","Su nombre empieza con un punto."]]},
  { t:"Usuarios y permisos", wk:"S5–6", lab:"lab2",
    lesson:`<p>Linux es multiusuario y cada archivo tiene un dueño. Con <code>ls -l</code> ves algo así:</p>
<pre><code>-rw-r----- 1 ana profes 512 nov 20 notas.txt</code></pre>
<p>Los 9 caracteres después del primero son tres grupos de permisos: <b>dueño</b> (rw-), <b>grupo</b> (r--) y <b>otros</b> (---). <code>r</code> = leer, <code>w</code> = escribir, <code>x</code> = ejecutar.</p>
<p>Con <code>chmod</code> cambias permisos. Se usa mucho la forma numérica: r=4, w=2, x=1, y se suman. <code>chmod 640 notas.txt</code> significa dueño 6 (rw), grupo 4 (r), otros 0 (nada).</p>
<p>El usuario <b>root</b> puede hacerlo todo. Por eso existe <code>sudo</code>, que da poder de administrador solo para un comando. Aquí aparece una regla de oro de la seguridad: el <b>principio de mínimo privilegio</b>. Cada usuario y programa debe tener solo los permisos que necesita, ni uno más. Si roban una cuenta con pocos permisos, el daño es pequeño.</p>`,
    practice:`Calcula los permisos numéricos de: rwxr-xr-x, rw-------, rw-rw-r--. Después entra al Laboratorio «Permisos» y lee el archivo protegido cambiando sus permisos.`,
    quiz:[
      {q:"¿Qué significa chmod 600 archivo?",o:["Todos pueden leer y escribir","Solo el dueño puede leer y escribir","Nadie puede leer","Solo el grupo puede leer"],a:1,e:"6 = rw para el dueño, 0 para grupo y otros."},
      {q:"El principio de mínimo privilegio dice que...",o:["Todos deben ser administradores","Cada cuenta debe tener solo los permisos que necesita","Hay que usar contraseñas cortas","Root no debe existir"],a:1,e:"Menos permisos significa menos daño si una cuenta es comprometida."},
      {q:"En rwxr-x---, ¿qué puede hacer el grupo?",o:["Leer y ejecutar","Solo leer","Todo","Nada"],a:0,e:"El segundo bloque (r-x) es del grupo: leer y ejecutar."}],
    cards:[["Valores numéricos de r, w y x","r=4, w=2, x=1"],["Principio de mínimo privilegio","Dar a cada cuenta o programa solo los permisos que necesita."]]},
  { t:"Redes I: IP, puertos y protocolos", wk:"S7–8",
    lesson:`<p>Una red es un grupo de dispositivos que se comunican. Cada uno tiene una <b>dirección IP</b>, como el número de una casa. Ejemplo IPv4: <code>192.168.1.23</code>. Las direcciones que empiezan por <code>192.168.</code>, <code>10.</code> o <code>172.16–31.</code> son <b>privadas</b>: se usan dentro de tu casa o empresa. Tu router tiene además una IP <b>pública</b> para salir a internet.</p>
<p>Un dispositivo ofrece varios servicios a la vez y cada uno escucha en un <b>puerto</b> (del 0 al 65535). Algunos famosos: <code>22</code> SSH, <code>53</code> DNS, <code>80</code> HTTP, <code>443</code> HTTPS. Si la IP es la casa, el puerto es la puerta.</p>
<p>Los datos viajan usando protocolos. <b>TCP</b> confirma que todo llegue en orden (web, correo). <b>UDP</b> es más rápido pero no confirma (videollamadas, juegos, DNS). Para ordenar todo esto se usa el <b>modelo TCP/IP</b> en 4 capas: acceso a red, internet (IP), transporte (TCP/UDP) y aplicación (HTTP, DNS). También verás el modelo OSI de 7 capas, que divide lo mismo con más detalle.</p>`,
    practice:`Busca la IP privada de tu teléfono o PC (en Ajustes → Wi-Fi → detalles). ¿Empieza por 192.168? Haz una tabla con 8 puertos comunes y el servicio de cada uno.`,
    quiz:[
      {q:"¿Cuál de estas IP es privada?",o:["8.8.8.8","192.168.0.10","200.88.1.4","1.1.1.1"],a:1,e:"El rango 192.168.x.x está reservado para redes privadas."},
      {q:"¿Qué puerto usa normalmente HTTPS?",o:["21","80","443","3306"],a:2,e:"HTTPS usa el 443; HTTP sin cifrar usa el 80."},
      {q:"¿Qué protocolo confirma que los datos llegaron en orden?",o:["UDP","TCP","IP","DNS"],a:1,e:"TCP establece conexión y confirma la entrega."}],
    cards:[["Puerto de SSH","22"],["Diferencia TCP vs UDP","TCP confirma y ordena la entrega; UDP es más rápido y no confirma."]]},
  { t:"Redes II: DNS, HTTP y diagnóstico", wk:"S9–10", lab:"lab3",
    lesson:`<p>Nadie memoriza IPs, por eso existe el <b>DNS</b>: la agenda de internet que traduce <code>google.com</code> a una IP. Si un atacante falsifica respuestas DNS, puede llevarte a un sitio falso aunque escribas bien la dirección. Por eso el DNS es un objetivo importante.</p>
<p>Un DNS guarda distintos <b>registros</b>: <code>A</code> (IPv4), <code>AAAA</code> (IPv6), <code>MX</code> (correo) y <code>TXT</code> (texto libre, usado para verificaciones y políticas antispam).</p>
<p>Cuando abres una página, tu navegador habla <b>HTTP</b>: envía una petición (<code>GET /index.html</code>) y el servidor responde con un código: <code>200</code> OK, <code>301</code> redirección, <code>404</code> no encontrado, <code>500</code> error del servidor. <b>HTTPS</b> es lo mismo pero cifrado con TLS, para que nadie en el camino lea o cambie los datos.</p>
<p>Herramientas de diagnóstico que usarás siempre: <code>ip a</code> (ver tu IP), <code>ping</code> (¿responde el equipo?), <code>nslookup</code> o <code>dig</code> (consultar DNS) y <code>traceroute</code> (por dónde viajan los paquetes).</p>`,
    practice:`En el Laboratorio «Red local» descubre tu IP, comprueba que el router responde y consulta el registro TXT del dominio academia.lab.`,
    quiz:[
      {q:"¿Qué hace el DNS?",o:["Cifra contraseñas","Traduce nombres de dominio a direcciones IP","Bloquea virus","Acelera el Wi-Fi"],a:1,e:"DNS es como una agenda: nombre → IP."},
      {q:"Un servidor responde 404. ¿Qué significa?",o:["Todo bien","No se encontró el recurso","Error interno","Redirección"],a:1,e:"404 = Not Found."},
      {q:"¿Qué tipo de registro DNS guarda texto libre?",o:["A","MX","TXT","AAAA"],a:2,e:"Los registros TXT guardan texto, por ejemplo verificaciones de dominio."}],
    cards:[["Comando para comprobar si un equipo responde","ping"],["Código HTTP 500","Error interno del servidor."]]},
  { t:"Seguridad, ética y ley", wk:"S11–12",
    lesson:`<p>Toda la ciberseguridad gira alrededor de la <b>tríada CIA</b>:</p>
<ul><li><b>Confidencialidad:</b> solo quien debe ver los datos los ve.</li><li><b>Integridad:</b> los datos no se alteran sin permiso.</li><li><b>Disponibilidad:</b> los sistemas funcionan cuando se necesitan.</li></ul>
<p>Amenazas comunes: <b>phishing</b> (engaños por correo o mensaje), <b>malware</b> (virus, troyanos, ransomware), contraseñas débiles o repetidas, y la <b>ingeniería social</b>, que engaña a las personas en vez de a las máquinas. La mayoría de incidentes reales empiezan por un error humano.</p>
<p>Ahora lo más importante: <b>hackear sin permiso es un delito</b>. En República Dominicana lo castiga la <b>Ley 53-07 sobre Crímenes y Delitos de Alta Tecnología</b>, y casi todos los países tienen leyes parecidas. La diferencia entre un hacker ético y un criminal no es el conocimiento: es el <b>permiso por escrito</b>. Por eso en esta academia solo practicas en laboratorios propios o plataformas creadas para eso.</p>`,
    practice:`Revisa tu bandeja de correo o mensajes y encuentra un intento de phishing (o busca un ejemplo real en internet). Señala 3 pistas que lo delatan. Después activa la verificación en dos pasos en una de tus cuentas.`,
    quiz:[
      {q:"Un atacante cambia las notas en la base de datos de un colegio. ¿Qué parte de la tríada CIA se rompe?",o:["Confidencialidad","Integridad","Disponibilidad","Ninguna"],a:1,e:"Alterar datos sin permiso viola la integridad."},
      {q:"¿Qué separa a un hacker ético de un delincuente?",o:["Usar Linux","Tener permiso por escrito del dueño del sistema","Ser más rápido","Usar herramientas pagas"],a:1,e:"Sin autorización, la misma acción es un delito."},
      {q:"¿Qué ley dominicana trata los delitos informáticos?",o:["Ley 172-13","Ley 53-07","Ley 87-01","Ley 136-03"],a:1,e:"La Ley 53-07 regula los crímenes y delitos de alta tecnología."}],
    cards:[["Las tres letras de la tríada CIA","Confidencialidad, Integridad, Disponibilidad."],["Ingeniería social","Engañar a las personas para que entreguen información o acceso."]]}
  ]},
{ id:"L2", name:"Programación para seguridad", months:"Meses 4–6", goal:"Automatizar tareas con Python y Bash, y entender la criptografía que protege internet.",
  units:[
  { t:"Python para seguridad", wk:"S13–14",
    lesson:`<p>Python es el idioma favorito en ciberseguridad: es fácil de leer y tiene librerías para casi todo. Lo básico que necesitas:</p>
<pre><code>ips = ["10.0.0.1", "10.0.0.2"]      # lista
for ip in ips:                      # bucle
    print("Revisando", ip)
puertos = {"ssh": 22, "web": 80}    # diccionario
if puertos["ssh"] == 22:
    print("SSH en su puerto normal")</code></pre>
<p>También necesitas leer archivos, porque gran parte del trabajo defensivo es revisar registros (logs):</p>
<pre><code>with open("acceso.log") as f:
    for linea in f:
        if "ERROR" in linea:
            print(linea.strip())</code></pre>
<p>Instala Python desde python.org o usa un sitio como replit.com para practicar desde el navegador.</p>`,
    practice:`Escribe un programa que reciba una contraseña y diga si es débil: menos de 12 caracteres, sin números o sin símbolos. Prueba con 5 contraseñas inventadas, nunca con las tuyas reales.`,
    quiz:[
      {q:"¿Qué estructura de Python guarda pares clave-valor?",o:["Lista","Tupla","Diccionario","String"],a:2,e:"Un diccionario asocia claves con valores: {\"ssh\": 22}."},
      {q:"¿Para qué sirve with open(...) as f?",o:["Abrir un archivo y cerrarlo solo al terminar","Abrir una página web","Crear una carpeta","Cifrar un archivo"],a:0,e:"with garantiza que el archivo se cierre aunque haya errores."},
      {q:"¿Por qué un defensor programa en Python?",o:["Para jugar","Para automatizar tareas repetitivas como revisar logs","Porque es obligatorio por ley","Para hacer la PC más rápida"],a:1,e:"Automatizar ahorra horas de revisión manual."}],
    cards:[["Bucle para recorrer una lista en Python","for elemento in lista:"],["¿Qué es un log?","Un registro de eventos que guarda un sistema o programa."]]},
  { t:"Analizar logs", wk:"S15–16", lab:"lab4",
    lesson:`<p>Los <b>logs</b> son el diario de un sistema. En Linux, los intentos de inicio de sesión por SSH quedan en <code>/var/log/auth.log</code>. Una línea típica:</p>
<pre><code>Nov 20 03:14:07 servidor sshd[1201]: Failed password for root from 203.0.113.45 port 51234 ssh2</code></pre>
<p>Muchas líneas <code>Failed password</code> desde la misma IP en poco tiempo indican un <b>ataque de fuerza bruta</b>: alguien probando contraseñas una tras otra.</p>
<p>En la terminal puedes encadenar comandos con <code>|</code> (tubería): la salida de uno entra al siguiente.</p>
<pre><code>grep "Failed" auth.log                 # solo los fallos
grep -c "Failed" auth.log              # cuántos fallos
grep "Failed" auth.log | awk '{print $11}' | sort | uniq -c</code></pre>
<p>La última línea cuenta los fallos por IP: <code>awk</code> saca la columna 11 (la IP), <code>sort</code> ordena y <code>uniq -c</code> cuenta repetidos. Con eso un defensor decide qué IP bloquear.</p>`,
    practice:`Resuelve el Laboratorio «Detective de logs»: encuentra la IP con más intentos fallidos. Luego escribe en Python el mismo análisis usando un diccionario para contar.`,
    quiz:[
      {q:"Muchos 'Failed password' desde una misma IP sugieren...",o:["Un usuario que olvidó su clave una vez","Un ataque de fuerza bruta","Una actualización","Un error de disco"],a:1,e:"Cientos de intentos seguidos son típicos de fuerza bruta."},
      {q:"¿Qué hace el símbolo | en la terminal?",o:["Borra archivos","Pasa la salida de un comando a otro","Comenta una línea","Ejecuta como root"],a:1,e:"La tubería conecta comandos."},
      {q:"¿Qué hace uniq -c?",o:["Cuenta líneas repetidas consecutivas","Cifra texto","Elimina el archivo","Cambia permisos"],a:0,e:"Por eso se usa después de sort, para agrupar las repetidas."}],
    cards:[["Archivo de logs de autenticación en Linux","/var/log/auth.log"],["grep -c","Cuenta las líneas que coinciden."]]},
  { t:"Bash scripting", wk:"S17–18",
    lesson:`<p>Un <b>script de Bash</b> es un archivo con comandos de terminal que se ejecutan en orden. Es perfecto para tareas de mantenimiento.</p>
<pre><code>#!/bin/bash
# respaldo.sh: copia una carpeta con la fecha
fecha=$(date +%F)
tar -czf "respaldo-$fecha.tar.gz" ~/documentos
echo "Respaldo listo: respaldo-$fecha.tar.gz"</code></pre>
<p>La primera línea (<code>#!/bin/bash</code>) le dice al sistema qué intérprete usar. Para ejecutarlo: <code>chmod +x respaldo.sh</code> y luego <code>./respaldo.sh</code>. ¿Recuerdas los permisos? Sin la <code>x</code> no se puede ejecutar.</p>
<p>Bash también tiene condiciones y bucles:</p>
<pre><code>for ip in 192.168.1.{1..5}; do
  ping -c1 -W1 $ip &gt; /dev/null && echo "$ip responde"
done</code></pre>
<p>Ese bucle revisa qué equipos de <b>tu propia red</b> responden. Los respaldos, por cierto, son la mejor defensa contra el ransomware.</p>`,
    practice:`Escribe un script que muestre: tu usuario (whoami), la fecha, tu IP y cuánto espacio queda en disco (df -h). Si no tienes Linux, usa una máquina virtual o un sitio como replit.com.`,
    quiz:[
      {q:"¿Para qué sirve #!/bin/bash al inicio del script?",o:["Es un comentario decorativo","Indica qué intérprete ejecuta el script","Lo cifra","Lo hace invisible"],a:1,e:"Se llama shebang."},
      {q:"¿Qué necesitas para ejecutar ./script.sh?",o:["Permiso de ejecución (x)","Internet","Ser root siempre","Un antivirus"],a:0,e:"chmod +x le da permiso de ejecución."},
      {q:"¿Cuál es una buena defensa contra ransomware?",o:["Respaldos frecuentes guardados aparte","Apagar el monitor","Usar Wi-Fi público","Desactivar actualizaciones"],a:0,e:"Si tienes respaldos, el secuestro de tus archivos pierde fuerza."}],
    cards:[["¿Qué es el shebang?","La primera línea #!/bin/bash que indica el intérprete."],["Variable con la salida de un comando en Bash","variable=$(comando)"]]},
  { t:"Codificación, cifrado y hash", wk:"S19–20", lab:"lab5",
    lesson:`<p>Tres conceptos que la gente confunde mucho:</p>
<ul><li><b>Codificación</b> (Base64, hexadecimal): cambia el formato de los datos para transportarlos. <b>No es seguridad</b>: cualquiera la revierte sin clave.</li><li><b>Cifrado</b> (AES, RSA): oculta los datos con una <b>clave</b>. Sin la clave no se puede leer. Es reversible para quien tiene la clave.</li><li><b>Hash</b> (SHA-256): crea una huella de tamaño fijo. Es de <b>una sola vía</b>: no se puede volver al original.</li></ul>
<pre><code>echo "hola" | base64        # aG9sYQo=
echo "aG9sYQo=" | base64 -d # hola</code></pre>
<p>Base64 se reconoce porque usa letras, números, <code>+</code>, <code>/</code> y a veces termina en <code>=</code>. Si encuentras una "contraseña" guardada en Base64, en realidad está a la vista.</p>`,
    practice:`Resuelve el Laboratorio «Codificado no es cifrado». Después explica con un ejemplo de la vida real la diferencia entre codificar, cifrar y hacer un hash.`,
    quiz:[
      {q:"¿Base64 protege una contraseña?",o:["Sí, es cifrado fuerte","No, cualquiera lo decodifica sin clave","Solo si es larga","Solo en Linux"],a:1,e:"Base64 es codificación, no cifrado."},
      {q:"¿Qué característica tiene un hash?",o:["Es reversible con clave","Es de una sola vía y de tamaño fijo","Cambia cada vez para el mismo dato","Es un tipo de virus"],a:1,e:"El mismo dato da siempre el mismo hash y no se puede revertir."},
      {q:"¿Qué necesitas para descifrar un mensaje cifrado con AES?",o:["Nada","La clave","Un hash","Internet"],a:1,e:"El cifrado depende de la clave."}],
    cards:[["Codificar vs cifrar","Codificar cambia el formato sin clave; cifrar oculta los datos con una clave."],["Pista visual de Base64","Letras, números, + y /, y a veces = al final."]]},
  { t:"Hashing y contraseñas", wk:"S21–22", lab:"lab6",
    lesson:`<p>Los sitios web serios <b>no guardan tu contraseña</b>: guardan su hash. Cuando inicias sesión, calculan el hash de lo que escribiste y lo comparan.</p>
<p>Pero si dos personas usan <code>123456</code>, tendrían el mismo hash, y los atacantes tienen tablas enormes de hashes ya calculados. La solución es la <b>sal (salt)</b>: un valor aleatorio distinto para cada usuario que se agrega antes de calcular el hash. Además se usan algoritmos <b>lentos a propósito</b> como bcrypt o Argon2, para que probar millones de contraseñas tome muchísimo tiempo.</p>
<p>Los hashes también sirven para verificar <b>integridad</b>: cuando descargas un programa, el desarrollador publica su SHA-256. Si el hash de tu archivo no coincide, alguien lo modificó.</p>
<pre><code>sha256sum programa.iso</code></pre>
<p>Consejo práctico: usa frases de contraseña largas, un gestor de contraseñas y verificación en dos pasos.</p>`,
    practice:`Resuelve el Laboratorio «Huella digital» comparando hashes. Después instala un gestor de contraseñas (Bitwarden es gratuito) con ayuda de un adulto si lo necesitas.`,
    quiz:[
      {q:"¿Para qué sirve la sal (salt) en contraseñas?",o:["Para que el hash sea distinto aunque dos usuarios tengan la misma clave","Para cifrar la red","Para hacer más corto el hash","Para recordar la clave"],a:0,e:"La sal hace único cada hash e inutiliza las tablas precalculadas."},
      {q:"¿Por qué bcrypt es lento a propósito?",o:["Por error","Para frenar ataques de fuerza bruta","Para ahorrar batería","Para que no funcione"],a:1,e:"Si cada intento tarda más, probar millones de claves se vuelve impráctico."},
      {q:"El SHA-256 de tu descarga no coincide con el oficial. ¿Qué haces?",o:["Lo instalo igual","No lo uso: pudo ser modificado o estar dañado","Le cambio el nombre","Lo envío a amigos"],a:1,e:"Un hash distinto indica que el archivo no es el original."}],
    cards:[["¿Qué guarda un sitio seguro en vez de tu contraseña?","Su hash con sal (por ejemplo, bcrypt o Argon2)."],["Comando para calcular SHA-256 en Linux","sha256sum archivo"]]},
  { t:"Criptografía moderna", wk:"S23–24",
    lesson:`<p>Hay dos grandes familias de cifrado:</p>
<ul><li><b>Simétrico</b> (AES): la misma clave cifra y descifra. Es muy rápido. El problema es cómo compartir esa clave de forma segura.</li><li><b>Asimétrico</b> (RSA, curvas elípticas): cada persona tiene una <b>clave pública</b> (que comparte con todos) y una <b>clave privada</b> (que nunca entrega). Lo que se cifra con la pública solo se abre con la privada.</li></ul>
<p><b>TLS</b>, el candado de HTTPS, combina ambas: usa criptografía asimétrica para acordar una clave secreta y luego AES para cifrar la conversación rápido. El <b>certificado</b> del sitio prueba que de verdad estás hablando con ese sitio.</p>
<p>La <b>firma digital</b> es lo contrario: el autor firma con su clave privada y cualquiera verifica con la pública. Así sabes quién envió algo y que no fue modificado. WhatsApp, los bancos y las actualizaciones de tu teléfono dependen de esto.</p>`,
    practice:`En tu navegador, haz clic en el candado de un sitio con HTTPS y mira el certificado. Anota quién lo emitió, hasta qué fecha es válido y para qué dominio es.`,
    quiz:[
      {q:"En el cifrado asimétrico, ¿qué clave nunca se comparte?",o:["La pública","La privada","Ambas se comparten","Ninguna existe"],a:1,e:"La clave privada se guarda en secreto."},
      {q:"¿Por qué TLS usa AES después del acuerdo inicial?",o:["Porque es más rápido para cifrar mucha información","Porque RSA no existe","Por moda","Para quitar el certificado"],a:0,e:"El cifrado simétrico es mucho más rápido."},
      {q:"Una firma digital permite comprobar...",o:["Quién envió algo y que no fue modificado","La velocidad del internet","La ubicación del usuario","La batería"],a:0,e:"Autenticidad e integridad."}],
    cards:[["Cifrado simétrico","Misma clave para cifrar y descifrar (por ejemplo AES)."],["¿Qué prueba un certificado TLS?","Que el sitio es quien dice ser."]]}
  ]},
{ id:"L3", name:"Seguridad web y de redes", months:"Meses 7–9", goal:"Entender cómo se atacan y defienden las aplicaciones web y las redes.",
  units:[
  { t:"Cómo funciona la web por dentro", wk:"S25–26", lab:"lab7",
    lesson:`<p>Cada página es una conversación de peticiones y respuestas HTTP. Una respuesta trae <b>cabeceras</b> (información sobre la respuesta) y un <b>cuerpo</b> (el HTML):</p>
<pre><code>HTTP/1.1 200 OK
Content-Type: text/html
Set-Cookie: sesion=ab12...; HttpOnly; Secure
Strict-Transport-Security: max-age=31536000</code></pre>
<p>Las <b>cookies</b> guardan tu sesión: si alguien roba tu cookie de sesión, puede entrar como tú sin saber tu contraseña. Por eso se marcan como <code>HttpOnly</code> (JavaScript no puede leerlas) y <code>Secure</code> (solo viajan por HTTPS).</p>
<p>Hay cabeceras que protegen al usuario: <code>Strict-Transport-Security</code> obliga a usar HTTPS y <code>Content-Security-Policy</code> limita qué scripts pueden cargarse. Un auditor revisa que estén presentes. Con <code>curl -I</code> ves solo las cabeceras, y en el navegador las ves en las herramientas de desarrollador (F12 → Red).</p>`,
    practice:`Abre las herramientas de desarrollador (F12) en tu sitio favorito, pestaña Red, recarga y busca las cabeceras de la respuesta principal. ¿Tiene Strict-Transport-Security? Luego resuelve el Laboratorio «Cabeceras HTTP».`,
    quiz:[
      {q:"¿Qué protege la marca HttpOnly en una cookie?",o:["Que JavaScript no pueda leerla","Que dure para siempre","Que sea más rápida","Que se comparta con otros sitios"],a:0,e:"Reduce el impacto de ataques que ejecutan scripts en la página."},
      {q:"Si te roban la cookie de sesión...",o:["No pasa nada","Pueden entrar como tú sin tu contraseña","Solo cambia el color del sitio","Se borra tu cuenta"],a:1,e:"La cookie de sesión prueba que ya iniciaste sesión."},
      {q:"¿Qué comando muestra solo las cabeceras de una respuesta?",o:["curl -I","ls -l","ping","cat"],a:0,e:"La opción -I pide solo las cabeceras."}],
    cards:[["Cabecera que obliga a usar HTTPS","Strict-Transport-Security (HSTS)."],["Marca Secure en una cookie","La cookie solo viaja por HTTPS."]]},
  { t:"OWASP Top 10", wk:"S27–28",
    lesson:`<p><b>OWASP</b> es una fundación que publica la lista de los riesgos más críticos en aplicaciones web. Es la referencia que usan desarrolladores y auditores en todo el mundo. Algunos riesgos que siempre aparecen:</p>
<ul><li><b>Control de acceso roto:</b> un usuario puede ver o cambiar datos de otro, por ejemplo cambiando <code>/perfil?id=5</code> por <code>id=6</code>.</li><li><b>Fallos criptográficos:</b> datos sensibles sin cifrar.</li><li><b>Inyección:</b> la aplicación mezcla datos del usuario con comandos (SQL, sistema).</li><li><b>Configuración insegura:</b> contraseñas por defecto, errores que muestran demasiado.</li><li><b>Componentes vulnerables:</b> librerías sin actualizar.</li><li><b>Fallos de autenticación:</b> sesiones que no expiran, sin verificación en dos pasos.</li></ul>
<p>Como developer, esta lista es tu checklist: cada vez que construyas una web, revisa que no caiga en ninguno de estos puntos.</p>`,
    practice:`Elige una app web que hayas hecho (o imagina una tienda en línea). Para 5 riesgos del OWASP Top 10, escribe cómo podría pasar ahí y qué harías para prevenirlo.`,
    quiz:[
      {q:"Cambias id=5 por id=6 en la URL y ves el perfil de otra persona. ¿Qué riesgo es?",o:["Control de acceso roto","Fallo criptográfico","Componente vulnerable","Ninguno"],a:0,e:"La app no verifica que el recurso te pertenezca."},
      {q:"Un router con la contraseña admin/admin de fábrica es...",o:["Configuración insegura","Muy seguro","Inyección","Cifrado"],a:0,e:"Las credenciales por defecto son una mala configuración clásica."},
      {q:"¿Para qué te sirve el OWASP Top 10 como developer?",o:["Como checklist de riesgos a evitar","Para diseñar logos","Para elegir hosting","No sirve"],a:0,e:"Es la guía estándar de riesgos web."}],
    cards:[["¿Qué es OWASP?","Una fundación que publica guías de seguridad web, como el Top 10."],["Control de acceso roto","Cuando un usuario accede a datos o acciones que no le corresponden."]]},
  { t:"Inyección SQL y XSS: cómo prevenirlas", wk:"S29–30",
    lesson:`<p>La <b>inyección SQL</b> ocurre cuando una app arma una consulta pegando directamente lo que escribe el usuario. Mal hecho:</p>
<pre><code>consulta = "SELECT * FROM usuarios WHERE nombre = '" + entrada + "'"</code></pre>
<p>Si la entrada contiene comillas, el usuario puede cambiar el sentido de la consulta. La defensa es usar <b>consultas parametrizadas</b>, donde el dato nunca se mezcla con el código:</p>
<pre><code>cursor.execute("SELECT * FROM usuarios WHERE nombre = ?", (entrada,))</code></pre>
<p>El <b>XSS</b> (Cross-Site Scripting) ocurre cuando una página muestra texto de un usuario como si fuera HTML, y así se ejecuta un script en el navegador de otros visitantes. La defensa es <b>escapar</b> la salida (convertir <code>&lt;</code> en <code>&amp;lt;</code>), usar <code>textContent</code> en vez de <code>innerHTML</code> y aplicar una Content-Security-Policy.</p>
<p>Regla general: <b>nunca confíes en la entrada del usuario</b>. Valídala al recibirla y escápala al mostrarla.</p>`,
    practice:`Para practicar estas fallas de forma legal, crea una cuenta en PortSwigger Web Security Academy (gratis) y completa el primer laboratorio de SQL injection. Luego revisa un formulario de un proyecto tuyo y confirma que usa consultas parametrizadas.`,
    quiz:[
      {q:"¿Cuál es la mejor defensa contra la inyección SQL?",o:["Consultas parametrizadas","Ocultar el formulario","Usar mayúsculas","Un logo nuevo"],a:0,e:"Separan los datos del código SQL."},
      {q:"En JavaScript, ¿qué es más seguro para mostrar texto de un usuario?",o:["innerHTML","textContent","eval","document.write"],a:1,e:"textContent trata todo como texto, no como HTML."},
      {q:"La regla general frente a la entrada del usuario es...",o:["Confiar siempre","Validar al recibir y escapar al mostrar","Borrarla","Guardarla en Base64"],a:1,e:"Toda entrada puede ser maliciosa."}],
    cards:[["Defensa principal contra SQLi","Consultas parametrizadas (prepared statements)."],["¿Qué es XSS?","Inyectar scripts que se ejecutan en el navegador de otros usuarios."]]},
  { t:"Análisis de tráfico", wk:"S31–32",
    lesson:`<p>Todo lo que pasa por una red viaja en <b>paquetes</b>. Con <b>Wireshark</b> (gratis) puedes capturarlos y verlos uno por uno, en tu propia red.</p>
<p>Al abrir una captura verás columnas: origen, destino, protocolo y un resumen. Los <b>filtros</b> son tu mejor herramienta:</p>
<pre><code>dns                    # solo consultas DNS
http.request           # solo peticiones web sin cifrar
ip.addr == 192.168.1.5 # tráfico de un equipo
tcp.port == 22         # tráfico SSH</code></pre>
<p>¿Qué busca un analista? Equipos que hablan con IPs desconocidas a horas raras, mucho tráfico DNS hacia dominios extraños (posible malware), o contraseñas viajando por HTTP sin cifrar. Ver tráfico sin cifrar en Wireshark es la mejor demostración de por qué HTTPS importa.</p>
<p>Recuerda: capturar el tráfico de otras personas sin permiso es ilegal. Usa tu red, tu máquina virtual o archivos de captura de ejemplo.</p>`,
    practice:`Descarga una captura de ejemplo (busca «Wireshark sample captures») y usa el filtro dns. Anota 5 dominios consultados y qué crees que estaba haciendo el equipo.`,
    quiz:[
      {q:"¿Qué filtro de Wireshark muestra solo consultas DNS?",o:["dns","http","port 22","ip"],a:0,e:"El filtro dns muestra ese protocolo."},
      {q:"Ves una contraseña legible en una captura. Seguramente viajó por...",o:["HTTPS","HTTP sin cifrar","SSH","TLS"],a:1,e:"Sin cifrado, el contenido se ve tal cual."},
      {q:"¿Es legal capturar el tráfico del Wi-Fi de tu vecino?",o:["Sí","No, sin su permiso es ilegal","Solo de noche","Si no guardas nada"],a:1,e:"Interceptar comunicaciones ajenas sin permiso es delito."}],
    cards:[["Herramienta gratuita para analizar paquetes","Wireshark."],["Filtro de Wireshark para una IP","ip.addr == 192.168.1.5"]]},
  { t:"Firewalls, segmentación y VPN", wk:"S33–34",
    lesson:`<p>Un <b>firewall</b> decide qué tráfico entra y sale según reglas. La política más segura es <b>denegar todo por defecto</b> y abrir solo lo necesario. Ejemplo en Linux con <code>ufw</code>:</p>
<pre><code>sudo ufw default deny incoming
sudo ufw allow 22/tcp     # SSH
sudo ufw allow 443/tcp    # web segura
sudo ufw enable</code></pre>
<p>La <b>segmentación</b> divide una red en zonas: invitados por un lado, cámaras por otro, servidores aparte. Si un atacante entra por una cámara vulnerable, no llega a los servidores. Es el mínimo privilegio aplicado a redes.</p>
<p>Una <b>VPN</b> crea un túnel cifrado entre dos puntos. Las empresas la usan para que sus empleados entren a la red interna desde casa. En un Wi-Fi público, una VPN confiable protege tu tráfico de quien esté escuchando.</p>
<p>La idea moderna es <b>Zero Trust</b> (confianza cero): no confiar en nada solo por estar dentro de la red, y verificar a cada usuario y dispositivo en cada acceso.</p>`,
    practice:`Dibuja la red de tu casa o de un negocio pequeño: router, teléfonos, TV, cámaras. Propón cómo segmentarla en al menos 3 zonas y qué reglas de firewall pondrías entre ellas.`,
    quiz:[
      {q:"La política de firewall más segura es...",o:["Permitir todo","Denegar todo y abrir solo lo necesario","Abrir los puertos pares","No tener firewall"],a:1,e:"Lo que no se necesita, se bloquea."},
      {q:"¿Para qué sirve segmentar una red?",o:["Para limitar hasta dónde llega un atacante","Para tener más Wi-Fi","Para pagar menos","Para que la red se vea ordenada"],a:0,e:"Contiene el daño en una zona."},
      {q:"Zero Trust significa...",o:["Verificar cada acceso aunque venga de dentro","No usar contraseñas","Confiar en la red interna","No tener usuarios"],a:0,e:"Estar dentro de la red no da confianza automática."}],
    cards:[["Comando ufw para permitir HTTPS","sudo ufw allow 443/tcp"],["Zero Trust","No confiar por defecto; verificar cada usuario y dispositivo en cada acceso."]]},
  { t:"Wi-Fi, dispositivos y hardening", wk:"S35–36",
    lesson:`<p><b>Hardening</b> (endurecer) es reducir la superficie de ataque de un sistema: quitar lo que sobra y configurar bien lo que queda.</p>
<ul><li><b>Wi-Fi:</b> usa WPA3 (o WPA2-AES si no hay otra opción), una contraseña larga, cambia la clave del panel del router y desactiva WPS.</li><li><b>Actualizaciones:</b> la mayoría de ataques usan fallas ya corregidas. Actualizar es la defensa más barata.</li><li><b>Servicios:</b> apaga lo que no usas. Un puerto cerrado no se puede atacar.</li><li><b>Cuentas:</b> sin contraseñas por defecto, con verificación en dos pasos y sin usar el administrador para el día a día.</li><li><b>Dispositivos IoT</b> (cámaras, bombillos inteligentes): ponlos en una red separada; suelen recibir pocas actualizaciones.</li></ul>
<p>Las empresas siguen guías como los <b>CIS Benchmarks</b>, listas detalladas de configuraciones seguras para cada sistema.</p>`,
    practice:`Con permiso del adulto responsable, entra al panel de tu router y revisa: tipo de seguridad Wi-Fi, si WPS está activo y si la clave del panel es la de fábrica. Escribe un informe corto con 3 mejoras.`,
    quiz:[
      {q:"¿Qué es hardening?",o:["Reducir la superficie de ataque de un sistema","Comprar más RAM","Formatear el disco","Hackear un router"],a:0,e:"Quitar lo innecesario y configurar bien lo demás."},
      {q:"¿Qué seguridad Wi-Fi es la más recomendada hoy?",o:["WEP","WPA3","Abierta","WPS"],a:1,e:"WEP está roto y WPS tiene debilidades conocidas."},
      {q:"¿Por qué poner las cámaras inteligentes en una red aparte?",o:["Suelen tener fallas y pocas actualizaciones","Para que graben mejor","Por estética","No hace falta"],a:0,e:"Si las comprometen, no alcanzan al resto de la red."}],
    cards:[["¿Qué son los CIS Benchmarks?","Guías de configuraciones seguras para cada sistema."],["La defensa más barata contra ataques conocidos","Mantener todo actualizado."]]}
  ]},
{ id:"L4", name:"Hacking ético y defensa", months:"Meses 10–12", goal:"Aprender la metodología profesional de pruebas de penetración y cómo responde un equipo de defensa.",
  units:[
  { t:"Metodología y reglas de compromiso", wk:"S37–38",
    lesson:`<p>Un <b>pentest</b> (prueba de penetración) es un ataque simulado y <b>autorizado</b> para encontrar fallas antes que los criminales. Sigue fases claras:</p>
<ol><li><b>Planificación y alcance:</b> qué sistemas se pueden probar, cuándo y cómo.</li><li><b>Reconocimiento:</b> reunir información.</li><li><b>Escaneo y enumeración:</b> descubrir servicios y versiones.</li><li><b>Explotación controlada:</b> demostrar que la falla es real, sin causar daño.</li><li><b>Informe:</b> explicar cada hallazgo, su riesgo y cómo corregirlo.</li></ol>
<p>Antes de tocar nada se firman las <b>reglas de compromiso</b>: un documento con el alcance (IPs y dominios permitidos), horarios, técnicas prohibidas y contactos de emergencia. Salirse del alcance, aunque sea por curiosidad, es ilegal.</p>
<p>El entregable más valioso de un pentester no es el ataque: es el <b>informe</b>. Un buen informe hace que la empresa entienda y arregle sus problemas.</p>`,
    practice:`Redacta unas reglas de compromiso ficticias para probar la web de una pizzería inventada: alcance, horario, lo que está prohibido y a quién llamar si algo falla.`,
    quiz:[
      {q:"¿Qué documento define qué sistemas puedes probar?",o:["Las reglas de compromiso o el alcance","Un correo informal","El manual del router","Ninguno"],a:0,e:"Sin alcance firmado no hay pentest legal."},
      {q:"¿Cuál es el entregable más importante de un pentest?",o:["El informe con hallazgos y soluciones","Una captura de pantalla","Un video","El código del ataque"],a:0,e:"El objetivo es que la empresa corrija sus fallas."},
      {q:"Encuentras una IP interesante fuera del alcance. ¿Qué haces?",o:["La pruebo rápido","No la toco y lo reporto al cliente","La publico","La borro"],a:1,e:"Fuera del alcance no tienes permiso."}],
    cards:[["Fases de un pentest","Planificación, reconocimiento, escaneo, explotación controlada e informe."],["Reglas de compromiso","Documento firmado con alcance, horarios, límites y contactos."]]},
  { t:"Reconocimiento y escaneo", wk:"S39–40", lab:"lab8",
    lesson:`<p>El <b>reconocimiento</b> es reunir información del objetivo autorizado. Puede ser <b>pasivo</b> (sin tocar los sistemas: buscadores, registros DNS públicos, redes sociales) o <b>activo</b> (enviando tráfico directo).</p>
<p>La herramienta clásica de escaneo es <b>Nmap</b>. Descubre qué puertos están abiertos y qué servicio corre en cada uno:</p>
<pre><code>nmap 10.10.10.5          # puertos más comunes
nmap -sV 10.10.10.5      # intenta detectar versiones</code></pre>
<p>Un resultado como <code>80/tcp open http</code> te dice que hay un servidor web. Con la versión del servicio, el auditor busca si tiene vulnerabilidades públicas conocidas (bases de datos CVE) y lo anota en el informe.</p>
<p>Desde el lado defensivo, los administradores escanean sus propias redes con Nmap para encontrar servicios olvidados. Recuerda: escanear redes ajenas sin permiso puede ser ilegal y te pueden bloquear o denunciar.</p>`,
    practice:`Resuelve el Laboratorio «Escaneo autorizado» respetando el alcance. Luego, en plataformas legales como TryHackMe, completa una sala introductoria de Nmap.`,
    quiz:[
      {q:"Buscar información en registros DNS públicos sin tocar el servidor es reconocimiento...",o:["Pasivo","Activo","Ilegal siempre","Físico"],a:0,e:"No envías tráfico directo al objetivo."},
      {q:"¿Qué indica '22/tcp open ssh'?",o:["Hay un servicio SSH escuchando en el puerto 22","El equipo está apagado","El puerto está bloqueado","Hay un virus"],a:0,e:"Puerto abierto con servicio SSH."},
      {q:"¿Qué son los CVE?",o:["Identificadores públicos de vulnerabilidades conocidas","Un tipo de cable","Un antivirus","Un lenguaje"],a:0,e:"Cada vulnerabilidad conocida recibe un código CVE."}],
    cards:[["Opción de Nmap para detectar versiones","-sV"],["Reconocimiento pasivo","Reunir información sin enviar tráfico al objetivo."]]},
  { t:"Retos CTF", wk:"S41–42",
    lesson:`<p>Un <b>CTF</b> (Capture The Flag) es una competencia legal de ciberseguridad: resuelves retos y cada uno esconde una <b>bandera</b>, un texto como <code>FLAG{...}</code>. ¡Ya lo has hecho en los laboratorios de esta academia!</p>
<p>Categorías típicas:</p>
<ul><li><b>Web:</b> fallas en páginas.</li><li><b>Criptografía:</b> descifrar mensajes.</li><li><b>Forense:</b> analizar archivos, capturas o discos.</li><li><b>Reversing:</b> entender cómo funciona un programa sin su código.</li><li><b>OSINT:</b> investigar con información pública.</li><li><b>Misceláneos:</b> lógica y terminal.</li></ul>
<p>Cómo atacar un reto: lee el enunciado dos veces, anota qué te dan, prueba lo simple primero (¿está en Base64? ¿hay archivos ocultos?) y documenta todo. Después de resolverlo, escribe un <b>writeup</b> (explicación paso a paso): es la mejor forma de aprender y de construir tu portafolio.</p>
<p><b>picoCTF</b> está pensado justamente para estudiantes de secundaria. Es un gran lugar para empezar.</p>`,
    practice:`Crea una cuenta en picoCTF (o en OverTheWire Bandit) y resuelve 3 retos. Escribe un writeup corto de cada uno y agrégalo a tu Portafolio.`,
    quiz:[
      {q:"¿Qué es un writeup?",o:["La explicación paso a paso de cómo resolviste un reto","Un virus","Una contraseña","Un tipo de cable"],a:0,e:"Comparte y documenta tu razonamiento."},
      {q:"La categoría que investiga con información pública es...",o:["OSINT","Reversing","Forense","Web"],a:0,e:"OSINT: Open Source Intelligence."},
      {q:"¿Qué CTF está pensado para estudiantes de secundaria?",o:["picoCTF","DEF CON CTF Finals","Ninguno","Solo los pagos"],a:0,e:"picoCTF lo organiza Carnegie Mellon para estudiantes."}],
    cards:[["¿Qué es OSINT?","Inteligencia de fuentes abiertas: investigar con información pública."],["Primer paso ante un reto CTF","Leer bien el enunciado y probar lo simple primero."]]},
  { t:"Blue team: detección y monitoreo", wk:"S43–44",
    lesson:`<p>El <b>red team</b> ataca (con permiso) y el <b>blue team</b> defiende. La mayoría de trabajos en ciberseguridad son de blue team, y son una excelente puerta de entrada a la carrera.</p>
<p>El corazón de la defensa es un <b>SOC</b> (Centro de Operaciones de Seguridad), donde analistas vigilan alertas. Usan un <b>SIEM</b>, un sistema que reúne logs de servidores, firewalls y computadoras en un solo lugar y genera alertas con reglas. Por ejemplo:</p>
<pre><code>SI hay más de 10 "Failed password" desde la misma IP en 5 minutos
ENTONCES alerta: posible fuerza bruta</code></pre>
<p>Otras herramientas: <b>EDR</b> (vigila el comportamiento en cada computadora), <b>IDS/IPS</b> (detecta o bloquea tráfico malicioso en la red) y los <b>indicadores de compromiso</b> (IOC): IPs, dominios o hashes conocidos de malware.</p>
<p>El framework <b>MITRE ATT&amp;CK</b> clasifica las técnicas que usan los atacantes reales. Los defensores lo usan para saber qué deben poder detectar.</p>`,
    practice:`Escribe 3 reglas de detección en lenguaje sencillo (como el ejemplo) para: un inicio de sesión a las 3 a. m., una cuenta que descarga miles de archivos y un programa nuevo que se ejecuta en todas las PCs a la vez.`,
    quiz:[
      {q:"¿Qué hace un SIEM?",o:["Reúne logs de muchas fuentes y genera alertas","Hackea redes","Cifra discos","Diseña páginas"],a:0,e:"Centraliza y correlaciona eventos."},
      {q:"Un hash conocido de malware es un ejemplo de...",o:["Indicador de compromiso (IOC)","Firewall","Certificado","VPN"],a:0,e:"Los IOC ayudan a detectar amenazas conocidas."},
      {q:"¿Para qué usan los defensores MITRE ATT&CK?",o:["Para saber qué técnicas de ataque deben detectar","Para crear virus","Para jugar","Para comprar equipos"],a:0,e:"Es un mapa de técnicas reales de atacantes."}],
    cards:[["¿Qué es un SOC?","Centro de Operaciones de Seguridad donde se vigilan alertas."],["IOC","Indicador de compromiso: IP, dominio o hash asociado a una amenaza."]]},
  { t:"Respuesta a incidentes", wk:"S45–46",
    lesson:`<p>Cuando algo pasa, el equipo sigue un plan. El modelo del <b>NIST</b> tiene estas fases:</p>
<ol><li><b>Preparación:</b> tener el plan, los contactos, los respaldos y las herramientas antes del incidente.</li><li><b>Detección y análisis:</b> confirmar qué pasó, cuándo y qué alcanzó.</li><li><b>Contención:</b> aislar los equipos afectados para que no se propague.</li><li><b>Erradicación:</b> eliminar la causa (malware, cuenta comprometida, falla).</li><li><b>Recuperación:</b> volver a operar con normalidad y vigilar.</li><li><b>Lecciones aprendidas:</b> qué falló y cómo evitar que se repita.</li></ol>
<p>Un error común es borrar todo enseguida: así se pierde la <b>evidencia</b>. Primero se aísla (por ejemplo, desconectar el cable de red), se documenta y se preservan los logs. Todo con hora y detalle, porque puede terminar en un proceso legal.</p>`,
    practice:`Escenario: un empleado de una tienda de Nagua abrió un archivo de un correo falso y ahora sus archivos tienen extensión .locked. Escribe qué harías en cada fase del NIST.`,
    quiz:[
      {q:"¿Qué fase busca evitar que el ataque se propague?",o:["Contención","Preparación","Lecciones aprendidas","Recuperación"],a:0,e:"Contener es aislar lo afectado."},
      {q:"¿Por qué no se debe borrar todo de inmediato?",o:["Se pierde la evidencia para entender el ataque","Porque es lento","Porque es caro","Sí se debe"],a:0,e:"La evidencia permite saber qué pasó y probarlo."},
      {q:"La fase final del modelo NIST es...",o:["Lecciones aprendidas","Contención","Detección","Explotación"],a:0,e:"Se aprende del incidente para mejorar."}],
    cards:[["Fases de respuesta a incidentes (NIST)","Preparación, detección y análisis, contención, erradicación, recuperación, lecciones aprendidas."],["Primer paso con un equipo infectado","Aislarlo de la red y documentar, sin borrar evidencia."]]},
  { t:"Tu carrera en ciberseguridad", wk:"S47–48",
    lesson:`<p>¡Llegaste al final del año! Ahora toca convertir lo aprendido en un camino profesional.</p>
<ul><li><b>Roles:</b> analista SOC, pentester, ingeniero de seguridad cloud, analista forense, desarrollador seguro, investigador de malware.</li><li><b>Bug bounty:</b> programas donde empresas pagan por reportar fallas, siempre siguiendo sus reglas publicadas. Casi todos exigen ser mayor de edad o tener permiso de tus padres: revisa los términos.</li><li><b>Divulgación responsable:</b> si encuentras una falla por accidente, avisa al dueño de forma privada y no la explotes ni la publiques.</li><li><b>Portafolio:</b> writeups, proyectos en GitHub y certificaciones valen más que decir "sé hackear".</li><li><b>Comunidad:</b> grupos de ciberseguridad en República Dominicana y Latinoamérica, conferencias y CTFs en equipo.</li></ul>
<p>Lo más importante: la ciberseguridad cambia cada mes. El hábito de aprender todos los días es lo que te va a llevar lejos.</p>`,
    practice:`Escribe tu plan para el próximo año: 2 certificaciones que quieres sacar, 3 proyectos para tu portafolio y una comunidad a la que te vas a unir.`,
    quiz:[
      {q:"Encuentras una falla en una web por accidente. ¿Qué es lo correcto?",o:["Avisar al dueño de forma privada","Publicarla en redes","Explotarla","Venderla"],a:0,e:"Eso se llama divulgación responsable."},
      {q:"En un programa de bug bounty debes...",o:["Seguir sus reglas y alcance publicados","Atacar todo","Ignorar los términos","Probar otras empresas"],a:0,e:"El alcance del programa es tu permiso."},
      {q:"¿Qué tiene más valor ante un empleador?",o:["Un portafolio con writeups y proyectos","Decir que sabes hackear","Tener muchas herramientas instaladas","Nada"],a:0,e:"Demuestra lo que sabes hacer."}],
    cards:[["Divulgación responsable","Reportar una falla en privado al dueño, sin explotarla ni publicarla."],["¿Qué es bug bounty?","Programas que recompensan reportar fallas dentro de reglas publicadas."]]}
  ]}
];

const CERTS = [
 {lv:"Nivel 1", items:[
  ["Cisco Networking Academy · Introduction to Cybersecurity","Curso gratuito en línea con certificado de participación. Ideal para empezar.","https://www.netacad.com"],
  ["picoCTF","Competencia y práctica gratuita pensada para estudiantes de secundaria.","https://picoctf.org"],
  ["OverTheWire · Bandit","Retos de terminal Linux, perfectos para practicar lo del Nivel 1.","https://overthewire.org/wargames/bandit/"]]},
 {lv:"Nivel 2", items:[
  ["CompTIA ITF+ / A+","Fundamentos de tecnología y soporte. Base reconocida en todo el mundo.","https://www.comptia.org"],
  ["Google Cybersecurity Certificate","Programa en línea con Python, Linux, SQL y SIEM.","https://grow.google/certificates/cybersecurity/"]]},
 {lv:"Nivel 3", items:[
  ["CompTIA Network+","Redes a nivel profesional.","https://www.comptia.org"],
  ["CompTIA Security+","La certificación de entrada más pedida para trabajos de seguridad.","https://www.comptia.org"],
  ["PortSwigger Web Security Academy","Laboratorios gratuitos y legales de seguridad web.","https://portswigger.net/web-security"]]},
 {lv:"Nivel 4", items:[
  ["eJPT (INE)","Certificación práctica de pentesting junior.","https://ine.com"],
  ["CompTIA CySA+","Analista de seguridad (blue team).","https://www.comptia.org"],
  ["TryHackMe / Hack The Box","Laboratorios guiados para red team y blue team.","https://tryhackme.com"]]}
];

/* ============================================================
   LABORATORIOS (simulados, 100 % dentro de la app)
   ============================================================ */
const F=(v,m)=>({t:"f",v,m:m||"rw-r--r--"}); const D=c=>({t:"d",c});
function authLog(){
  const L=[]; const add=(t,s)=>L.push(t+" servidor sshd["+(1000+L.length)+"]: "+s);
  const rows=[["203.0.113.45",9],["198.51.100.7",4],["192.0.2.88",2]];
  let h=1; rows.forEach(([ip,n])=>{for(let i=0;i<n;i++){const u=i%2?"admin":"root";add("Nov 20 0"+(h%9)+":"+String(10+i*3).padStart(2,"0")+":07","Failed password for "+u+" from "+ip+" port "+(51000+i*17)+" ssh2");h++;}});
  add("Nov 20 08:02:11","Accepted password for ana from 192.168.1.20 port 50122 ssh2");
  add("Nov 20 09:15:40","Accepted password for luis from 192.168.1.31 port 50410 ssh2");
  return L.sort(()=>0).join("\n");
}
const LABS = {
 lab1:{ name:"Primer contacto", lv:0, u:1, flag:"FLAG{la_terminal_es_tu_amiga}",
   brief:"Hay una bandera escondida en tu carpeta personal. Usa pwd, ls, cd y cat para encontrarla.",
   hints:["Empieza con ls. ¿Ves todo lo que hay?","Los archivos ocultos empiezan con punto. Prueba ls -a.","Entra a la carpeta oculta con cd y usa cat sobre el archivo."],
   fs:()=>D({home:D({estudiante:D({"documentos":D({"tarea.txt":F("Tarea de redes: investigar qué es el DNS.")}),"leeme.txt":F("Bienvenido al laboratorio. La bandera no está a simple vista."),".secreto":D({"bandera.txt":F("¡Bien hecho! FLAG{la_terminal_es_tu_amiga}")})})})}) },
 lab2:{ name:"Permisos", lv:0, u:2, flag:"FLAG{minimo_privilegio}",
   brief:"El archivo nota_profe.txt es tuyo, pero no tiene permisos de lectura. Revisa sus permisos y corrígelos para leerlo.",
   hints:["Usa ls -l para ver los permisos.","Tú eres el dueño. Necesitas r (4) y w (2) para el dueño.","Prueba chmod 600 nota_profe.txt y luego cat."],
   fs:()=>D({home:D({estudiante:D({"nota_profe.txt":F("Mensaje del profe: dar solo los permisos necesarios. FLAG{minimo_privilegio}","---------"),"horario.txt":F("Lunes: Linux. Miércoles: redes. Viernes: práctica.")})})}) },
 lab3:{ name:"Red local", lv:0, u:4, flag:"FLAG{dns_responde}",
   brief:"Descubre tu IP con ip a, comprueba que el router (192.168.1.1) responde con ping y consulta el registro TXT de academia.lab.",
   hints:["ip a muestra tus interfaces de red.","ping 192.168.1.1","dig TXT academia.lab o nslookup -type=TXT academia.lab"],
   fs:()=>D({home:D({estudiante:D({"red.txt":F("Router: 192.168.1.1\nDominio del laboratorio: academia.lab")})})}),
   net:{ hosts:{"192.168.1.1":true,"academia.lab":"192.168.1.50","192.168.1.50":true},
     dns:{"academia.lab":{A:"192.168.1.50",TXT:"\"FLAG{dns_responde}\""},"router.lab":{A:"192.168.1.1"}} } },
 lab4:{ name:"Detective de logs", lv:1, u:1, flag:"FLAG{203.0.113.45}", flagHelp:"La bandera es la IP con más intentos fallidos, así: FLAG{IP}",
   brief:"Alguien intentó entrar por SSH anoche. Analiza auth.log y descubre qué IP tuvo más intentos fallidos.",
   hints:["grep Failed auth.log muestra solo los fallos.","La IP está en la columna 11: awk '{print $11}'","grep Failed auth.log | awk '{print $11}' | sort | uniq -c"],
   fs:()=>D({home:D({estudiante:D({"auth.log":F(authLog())})})}) },
 lab5:{ name:"Codificado no es cifrado", lv:1, u:3, flag:"FLAG{base64_no_es_cifrado}",
   brief:"Un compañero dice que guardó un mensaje \"cifrado\" en mensaje.txt. Demuestra que solo está codificado.",
   hints:["Mira el contenido con cat. ¿Termina en =?","Parece Base64.","cat mensaje.txt | base64 -d"],
   fs:()=>D({home:D({estudiante:D({"mensaje.txt":F(btoa("Era Base64, no cifrado. FLAG{base64_no_es_cifrado}"))})})}) },
 lab6:{ name:"Huella digital", lv:1, u:4, flag:"FLAG{app_v2.bin}", flagHelp:"La bandera es el nombre del archivo legítimo, así: FLAG{nombre}",
   brief:"Descargaste dos copias de una app. Solo una coincide con el SHA-256 que publicó el desarrollador en hash_oficial.txt. ¿Cuál es la legítima?",
   hints:["Lee hash_oficial.txt.","sha256sum app_v1.bin y sha256sum app_v2.bin","Compara los primeros y últimos caracteres del hash."],
   fs:()=>D({home:D({estudiante:D({"app_v1.bin":F("APP-BUILD-2026-11 payload=modificado-por-tercero"),"app_v2.bin":F("APP-BUILD-2026-11 payload=original"),"hash_oficial.txt":F("(calculando...)")})})}),
   init:async fs=>{const h=await sha256("APP-BUILD-2026-11 payload=original");fs.c.home.c.estudiante.c["hash_oficial.txt"].v="SHA-256 publicado por el desarrollador:\n"+h+"  app.bin";} },
 lab7:{ name:"Cabeceras HTTP", lv:2, u:0, flag:"FLAG{lee_las_cabeceras}",
   brief:"Audita el sitio de prueba http://tienda.lab. Revisa sus cabeceras y su código fuente. Una de ellas esconde la bandera.",
   hints:["curl -I http://tienda.lab muestra solo las cabeceras.","Mira las cabeceras que empiezan por X-.","También puedes ver el HTML con curl http://tienda.lab"],
   fs:()=>D({home:D({estudiante:D({"objetivo.txt":F("Sitio autorizado para la auditoría: http://tienda.lab\nRevisa: cabeceras de seguridad, cookies y comentarios en el HTML.")})})}),
   net:{ hosts:{"tienda.lab":"10.0.5.20"}, dns:{"tienda.lab":{A:"10.0.5.20"}},
     http:{"tienda.lab":{head:"HTTP/1.1 200 OK\nServer: nginx\nContent-Type: text/html\nSet-Cookie: sesion=7f3a9c; Path=/\nX-Debug-Token: FLAG{lee_las_cabeceras}\n(No hay Strict-Transport-Security ni Content-Security-Policy)",
       body:"<html>\n<!-- TODO: quitar la cabecera X-Debug-Token antes de producción -->\n<h1>Tienda de prueba</h1>\n</html>"}} } },
 lab8:{ name:"Escaneo autorizado", lv:3, u:1, flag:"FLAG{solo_con_permiso}",
   brief:"Lee alcance.txt. Escanea solo el equipo autorizado, encuentra el servicio web en un puerto poco común y revisa lo que responde.",
   hints:["cat alcance.txt antes de nada.","nmap 10.10.10.5","Hay un servicio http en el puerto 8080: curl http://10.10.10.5:8080"],
   fs:()=>D({home:D({estudiante:D({"alcance.txt":F("REGLAS DE COMPROMISO (simulación)\nAutorizado: 10.10.10.5\nNO autorizado: cualquier otra IP, incluida 10.10.10.9\nHorario: libre")})})}),
   net:{ scope:["10.10.10.5"], hosts:{"10.10.10.5":true,"10.10.10.9":true},
     nmap:{"10.10.10.5":"PORT     STATE SERVICE\n22/tcp   open  ssh\n80/tcp   open  http\n8080/tcp open  http-proxy\n\nNmap terminado: 1 equipo activo"},
     http:{"10.10.10.5":{head:"HTTP/1.1 200 OK\nServer: Apache",body:"<h1>Sitio de la empresa</h1>"},
       "10.10.10.5:8080":{head:"HTTP/1.1 200 OK\nServer: panel-interno",body:"Panel de administración olvidado.\nHallazgo para el informe: FLAG{solo_con_permiso}"}} } }
};
async function sha256(t){const b=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(t));return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,"0")).join("");}

