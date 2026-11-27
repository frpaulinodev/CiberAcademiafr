
/* ============================================================
   PROFUNDIZACIÓN DE CLASES · NIVELES 1–4
   Se agrega al final de cada lección (voz + pizarra incluidas)
   ============================================================ */
const DEEP={
"0-0":`<p>Vamos a profundizar en la <b>memoria</b>. Cuando abres un programa, el sistema operativo copia sus instrucciones del disco a la RAM, porque la RAM es miles de veces más rápida. Por eso existe la <b>forense de memoria</b>: hay malware que nunca toca el disco y vive solo en la RAM para no dejar rastro. Si apagas el equipo, esa evidencia desaparece.</p>
<p>Ahora practiquemos con números. En binario cada posición vale el doble que la anterior: 128, 64, 32, 16, 8, 4, 2 y 1. Para leer <code>00001010</code> sumas las posiciones encendidas: 8 + 2 = <b>10</b>. En hexadecimal, 10 se escribe <code>0A</code>. Practica con tu edad: conviértela a binario y a hexadecimal.</p>
<p><b>Caso real:</b> los mineros de criptomonedas ocultos usan tu CPU a escondidas. Las pistas son el ventilador siempre a tope, el equipo lento y un proceso desconocido con mucho uso de CPU. Un defensor revisa los procesos, busca el nombre en internet y comprueba desde qué carpeta se ejecuta.</p>`,
"0-1":`<p>Hay dos tipos de rutas. Una <b>ruta absoluta</b> empieza en la raíz, como <code>/home/estudiante/documentos</code>, y funciona desde cualquier lugar. Una <b>ruta relativa</b> parte de donde estás, como <code>documentos/tarea.txt</code>. Confundirlas es el error número uno de quien empieza.</p>
<p>Carpetas de Linux que todo analista conoce:</p>
<ul><li><b>/etc:</b> archivos de configuración del sistema.</li><li><b>/var/log:</b> los registros, tu mina de oro como defensor.</li><li><b>/tmp:</b> archivos temporales; los atacantes la usan mucho porque cualquiera puede escribir ahí.</li><li><b>/home:</b> las carpetas de los usuarios.</li><li><b>/root:</b> la carpeta del superusuario.</li></ul>
<p>Dos trucos que te ahorran horas: la tecla <b>Tab</b> autocompleta nombres de archivos y comandos, y la <b>flecha arriba</b> repite comandos anteriores. Y cuando no sepas qué hace un comando, escribe <code>man comando</code> para leer su manual.</p>`,
"0-2":`<p>Cada usuario pertenece a uno o varios <b>grupos</b>. Así, en vez de dar permisos persona por persona, se dan al grupo. Por ejemplo, el grupo <code>profes</code> puede leer las notas y el grupo <code>estudiantes</code> no.</p>
<pre><code>id                      # tus grupos
sudo chown ana notas.txt  # cambia el dueño
chmod g+r notas.txt       # da lectura al grupo
chmod o-rwx notas.txt     # quita todo a los otros</code></pre>
<p><b>Caso real:</b> muchísimas filtraciones de datos ocurren por permisos mal puestos, por ejemplo un almacenamiento en la nube configurado como público. No hizo falta ningún hackeo sofisticado: la puerta estaba abierta. Revisar permisos es una de las tareas más aburridas y más valiosas de la seguridad.</p>`,
"0-3":`<p>Hablemos de la <b>máscara de red</b>. En <code>192.168.1.23/24</code>, el <b>/24</b> dice que los primeros 24 bits identifican la red (192.168.1) y el resto identifica al equipo (23). Esa red tiene 256 direcciones: la .0 identifica la red, la .255 sirve para hablar a todos a la vez, y quedan 254 para equipos.</p>
<p>¿Y cómo salen a internet todos los equipos de tu casa con una sola IP pública? Con <b>NAT</b>: el router traduce las direcciones privadas a su IP pública y lleva la cuenta de qué respuesta va a cada equipo. Como efecto secundario, NAT esconde tus equipos internos, aunque no reemplaza a un firewall.</p>
<p>Las direcciones IPv4 se están acabando (hay unos 4300 millones), por eso existe <b>IPv6</b>, con direcciones mucho más largas como <code>2001:db8::1</code>. Como defensor tienes que vigilar las dos, porque a veces los firewalls solo filtran IPv4 y se olvidan de IPv6.</p>`,
"0-4":`<p>¿Qué pasa exactamente cuando escribes una dirección en el navegador?</p>
<ol><li>El navegador pregunta al DNS por la IP del dominio.</li><li>Abre una conexión TCP con el servidor (el saludo de tres pasos).</li><li>Negocia el cifrado TLS y revisa el certificado.</li><li>Envía la petición HTTP: <code>GET /</code>.</li><li>Recibe la respuesta y dibuja la página.</li></ol>
<p>Ese recorrido es una pregunta clásica de entrevistas de trabajo, y entenderlo te permite saber dónde puede fallar o dónde puede atacar alguien.</p>
<pre><code>dig google.com           # pregunta el registro A
dig MX gmail.com         # servidores de correo
curl -I https://google.com  # solo cabeceras</code></pre>
<p><b>Dato de defensor:</b> los registros TXT de un dominio publican políticas como SPF y DMARC, que dicen qué servidores pueden enviar correo en su nombre. Si no las tiene, es más fácil falsificar correos de esa empresa para hacer phishing.</p>`,
"0-5":`<p>Además de la tríada CIA, los profesionales hablan de <b>autenticación</b> (probar quién eres), <b>autorización</b> (qué puedes hacer) y <b>trazabilidad</b> (registrar quién hizo qué). Las tres juntas se conocen como AAA.</p>
<p>Los factores de autenticación son tres:</p>
<ul><li><b>Algo que sabes:</b> una contraseña o un PIN.</li><li><b>Algo que tienes:</b> tu teléfono o una llave física.</li><li><b>Algo que eres:</b> tu huella o tu cara.</li></ul>
<p>La verificación en dos pasos combina dos factores distintos. Un código por SMS ayuda, pero una app autenticadora o una llave física son más seguras.</p>
<p><b>Cómo reconocer phishing:</b> urgencia («tu cuenta se cerrará hoy»), remitente raro, enlaces que no coinciden con el sitio real, errores de ortografía y peticiones de datos o pagos. Ante la duda, no hagas clic: entra escribiendo tú mismo la dirección del sitio.</p>`,
"1-0":`<p>Las <b>funciones</b> te permiten reutilizar código. Mira este verificador de contraseñas:</p>
<pre><code>def es_debil(clave):
    if len(clave) &lt; 12:
        return True
    if not any(c.isdigit() for c in clave):
        return True
    return False

print(es_debil("hola123"))   # True</code></pre>
<p>También necesitas manejar errores. Si el archivo no existe, el programa se rompe, a menos que uses <b>try/except</b>:</p>
<pre><code>try:
    f = open("acceso.log")
except FileNotFoundError:
    print("No encontré el log")</code></pre>
<p>Finalmente, Python tiene una enorme colección de <b>librerías</b>: <code>hashlib</code> para hashes, <code>socket</code> para redes, <code>requests</code> para peticiones web y <code>re</code> para buscar patrones con expresiones regulares. Aprender a leer la documentación de una librería vale más que memorizar código.</p>`,
"1-1":`<p>Las <b>expresiones regulares</b> son patrones para buscar texto. Por ejemplo, este patrón encuentra direcciones IPv4 en cualquier log:</p>
<pre><code>import re
patron = r"\d{1,3}(\.\d{1,3}){3}"
for linea in open("auth.log"):
    m = re.search(patron, linea)
    if m: print(m.group())</code></pre>
<p><code>\d</code> significa un dígito y <code>{1,3}</code> de una a tres veces. Con práctica, las regex te permiten encontrar correos, fechas o URLs en miles de líneas al instante.</p>
<p>Los logs más útiles para un defensor:</p>
<ul><li><b>auth.log:</b> inicios de sesión y uso de sudo.</li><li><b>access.log del servidor web:</b> cada página pedida, con IP y código de respuesta.</li><li><b>Logs del firewall:</b> conexiones permitidas y bloqueadas.</li><li><b>Visor de eventos de Windows:</b> el evento 4625 indica un inicio de sesión fallido.</li></ul>`,
"1-2":`<p>Las <b>condiciones</b> en Bash usan corchetes. Este script avisa si el disco está casi lleno:</p>
<pre><code>uso=$(df / | tail -1 | awk '{print $5}' | tr -d '%')
if [ "$uso" -gt 90 ]; then
  echo "ALERTA: disco al $uso %"
fi</code></pre>
<p><code>-gt</code> significa mayor que. También existen <code>-lt</code> (menor), <code>-eq</code> (igual) y <code>-f archivo</code> (el archivo existe).</p>
<p>Un buen script de seguridad es <b>seguro en sí mismo</b>: usa comillas alrededor de las variables para evitar errores con espacios, nunca guarda contraseñas dentro del código y empieza con <code>set -e</code> para detenerse ante el primer error. Muchas intrusiones aprovechan scripts mal escritos que se ejecutan como root.</p>`,
"1-3":`<p>Una forma de verlo con la vida diaria:</p>
<ul><li><b>Codificar</b> es como escribir en otro alfabeto: cualquiera que lo conozca lo lee.</li><li><b>Cifrar</b> es guardar algo en una caja fuerte: solo abre quien tiene la llave.</li><li><b>Hacer un hash</b> es como tomar la huella digital: identifica a la persona, pero con la huella no puedes reconstruirla.</li></ul>
<pre><code>echo -n "hola" | sha256sum
echo -n "Hola" | sha256sum   # ¡hash totalmente distinto!</code></pre>
<p>También existe la <b>URL encoding</b>, que convierte espacios en <code>%20</code>, y el formato hexadecimal. En los CTF verás capas: Base64 dentro de hexadecimal dentro de URL encoding. Una herramienta gratuita llamada CyberChef te ayuda a quitar capas una a una.</p>`,
"1-4":`<p>¿Cómo atacan los criminales las contraseñas robadas en forma de hash? Con <b>fuerza bruta</b> (probar todas las combinaciones), <b>diccionarios</b> (listas de claves comunes como las de filtraciones famosas) y <b>reglas</b> (añadir números o cambiar letras por símbolos, como «P@ssw0rd»). Las tarjetas gráficas modernas prueban miles de millones de hashes rápidos por segundo.</p>
<p>Por eso importan dos cosas: la <b>longitud</b>, porque cada carácter extra multiplica el trabajo del atacante, y un algoritmo <b>lento</b> en el servidor.</p>
<pre><code>import bcrypt
h = bcrypt.hashpw(b"mi-frase-larga", bcrypt.gensalt())
bcrypt.checkpw(b"mi-frase-larga", h)   # True</code></pre>
<p>Puedes comprobar si tu correo apareció en una filtración en el sitio Have I Been Pwned. Si aparece, cambia esa contraseña y cualquier otra donde la hayas repetido.</p>`,
"1-5":`<p>Veamos la <b>cadena de confianza</b>. Tu navegador trae instaladas unas pocas autoridades de certificación raíz. Estas firman certificados intermedios, y los intermedios firman el certificado del sitio. Si alguien presenta un certificado que no encaja en esa cadena, el navegador muestra la advertencia roja.</p>
<p>Herramientas de criptografía que usarás:</p>
<ul><li><b>SSH con llaves:</b> en vez de contraseña, usas una llave privada en tu PC y pones la pública en el servidor. Es mucho más seguro.</li><li><b>GPG:</b> para cifrar y firmar correos y archivos.</li><li><b>Let's Encrypt:</b> certificados TLS gratuitos para tus webs.</li></ul>
<pre><code>ssh-keygen -t ed25519      # crea tu par de llaves
cat ~/.ssh/id_ed25519.pub  # esta es la pública</code></pre>
<p>Regla de oro: <b>nunca inventes tu propia criptografía</b>. Usa librerías probadas, porque los errores sutiles son casi imposibles de ver.</p>`,
"2-0":`<p>HTTP no tiene memoria: cada petición llega sola. Por eso existen las <b>sesiones</b>. Cuando inicias sesión, el servidor crea un identificador aleatorio, lo guarda y te lo envía en una cookie. En cada petición tu navegador lo devuelve y así el servidor sabe que eres tú.</p>
<p>Hoy muchas apps usan <b>tokens JWT</b>: un texto en tres partes separadas por puntos (cabecera, datos y firma) codificadas en Base64. Ojo: los datos de un JWT se pueden leer, solo la firma impide modificarlos. Nunca pongas secretos dentro.</p>
<pre><code>eyJhbGciOi...  .  eyJ1c3VhcmlvIjoi...  .  firma
   cabecera          datos (legibles)</code></pre>
<p><b>Cabeceras de seguridad que un auditor revisa:</b> Strict-Transport-Security, Content-Security-Policy, X-Frame-Options (evita que tu página se meta en un marco ajeno) y cookies con HttpOnly, Secure y SameSite.</p>`,
"2-1":`<p>Veamos cómo se prevén los riesgos más comunes:</p>
<ul><li><b>Control de acceso roto:</b> comprueba en el servidor, en cada petición, que el usuario tiene derecho a ese recurso. Ocultar un botón no es seguridad.</li><li><b>Fallos de autenticación:</b> límite de intentos, verificación en dos pasos y sesiones que caducan.</li><li><b>Componentes vulnerables:</b> herramientas como <code>npm audit</code> o Dependabot avisan cuando una librería tiene fallas conocidas.</li><li><b>Configuración insegura:</b> sin cuentas por defecto, sin errores detallados en producción, sin carpetas de respaldo públicas.</li></ul>
<p>Un buen hábito de developer es el <b>modelado de amenazas</b>: antes de programar una función, pregúntate «¿qué podría salir mal aquí si alguien quisiera abusar de esto?». Cinco minutos de esa pregunta evitan semanas de arreglos.</p>`,
"2-2":`<p>Hay tres sabores de XSS:</p>
<ul><li><b>Reflejado:</b> el script viaja en un enlace y la página lo devuelve en la respuesta.</li><li><b>Almacenado:</b> queda guardado, por ejemplo en un comentario, y afecta a todos los que lo ven.</li><li><b>Basado en DOM:</b> el propio JavaScript de la página mete datos sin escapar en el HTML.</li></ul>
<p>Comparemos código inseguro y seguro en JavaScript:</p>
<pre><code>// Inseguro
caja.innerHTML = comentario;
// Seguro
caja.textContent = comentario;</code></pre>
<p>Los frameworks modernos como React escapan por defecto, pero tienen salidas de emergencia peligrosas (como <code>dangerouslySetInnerHTML</code>). Cuando veas una función con «dangerously» o «unsafe» en el nombre, revisa dos veces.</p>`,
"2-3":`<p>Cuando analices una captura, sigue un método:</p>
<ol><li>Mira las <b>estadísticas</b>: qué equipos hablan más y qué protocolos hay (en Wireshark: Estadísticas → Conversaciones).</li><li>Busca lo <b>raro</b>: puertos poco comunes, horas extrañas, destinos desconocidos.</li><li>Usa <b>Seguir flujo TCP</b> para ver una conversación completa como texto.</li><li>Anota todo con la hora exacta.</li></ol>
<pre><code>tcpdump -i wlan0 port 53 -w dns.pcap   # captura DNS
tcpdump -r dns.pcap                    # lee la captura</code></pre>
<p>Un patrón clásico de malware es el <b>beaconing</b>: un equipo infectado se comunica con su servidor de control a intervalos regulares, por ejemplo cada 60 segundos exactos. Las personas no navegan con esa puntualidad; las máquinas sí.</p>`,
"2-4":`<p>Las reglas de un firewall se leen <b>en orden</b>, y gana la primera que coincide. Por eso las reglas específicas van arriba y la regla «denegar todo» va al final. Una regla mal ordenada puede abrir sin querer lo que querías cerrar.</p>
<pre><code>sudo ufw status numbered   # ver reglas en orden
sudo ufw allow from 192.168.1.0/24 to any port 22
sudo ufw delete 3          # borrar la regla 3</code></pre>
<p>Ese ejemplo permite SSH <b>solo desde la red local</b>, una práctica excelente.</p>
<p><b>Defensa en profundidad:</b> ninguna medida es perfecta, así que se ponen varias capas: firewall, segmentación, cuentas con mínimo privilegio, EDR en los equipos, respaldos y personas capacitadas. Si una capa falla, la siguiente frena al atacante.</p>`,
"2-5":`<p>Una lista práctica de <b>hardening para Linux</b>:</p>
<ul><li>Actualizar: <code>sudo apt update && sudo apt upgrade</code>.</li><li>En SSH, desactivar el inicio de sesión de root y usar llaves en vez de contraseñas.</li><li>Activar el firewall y abrir solo los puertos necesarios.</li><li>Instalar fail2ban, que bloquea IPs tras varios intentos fallidos.</li><li>Quitar programas y servicios que no se usan.</li></ul>
<p>Y para tu <b>teléfono</b>: bloqueo con PIN largo o biometría, apps solo de la tienda oficial, revisar los permisos de cada app y mantener el sistema actualizado. El teléfono es hoy el objetivo favorito, porque ahí están tus correos, tus redes y tus códigos de verificación.</p>
<p>Recuerda: el hardening no se hace una vez. Se revisa cada cierto tiempo, porque aparecen nuevas fallas y nuevas configuraciones.</p>`,
"3-0":`<p>Existen metodologías públicas que los profesionales siguen, como la <b>PTES</b> (estándar de ejecución de pruebas de penetración) y la guía de pruebas de <b>OWASP</b> para aplicaciones web. Seguir una metodología asegura que no se te olvide nada.</p>
<p>Tipos de pruebas según la información que recibes:</p>
<ul><li><b>Caja negra:</b> no sabes nada, como un atacante externo.</li><li><b>Caja gris:</b> tienes algo de información, como una cuenta de usuario normal.</li><li><b>Caja blanca:</b> tienes acceso a código y diagramas.</li></ul>
<p><b>Cómo se escribe un hallazgo:</b> título claro, gravedad (por ejemplo con CVSS), sistemas afectados, pasos para reproducirlo, evidencia, impacto para el negocio y recomendación concreta. Imagina que lo leerá un gerente sin conocimientos técnicos: tiene que entender por qué importa.</p>`,
"3-1":`<p>Algunas técnicas de <b>reconocimiento pasivo</b>: buscar subdominios en los registros públicos de certificados TLS (el sitio crt.sh), revisar el WHOIS del dominio, mirar ofertas de empleo (revelan qué tecnologías usa la empresa) y leer el código fuente público de su web.</p>
<p>En el escaneo activo, Nmap tiene opciones clave:</p>
<pre><code>nmap -sV 10.10.10.5        # versiones
nmap -p- 10.10.10.5        # los 65535 puertos
nmap -sn 192.168.1.0/24    # solo ver qué equipos están vivos</code></pre>
<p>Con cada servicio y versión, el auditor busca en bases de datos de vulnerabilidades (CVE) y comprueba, <b>sin causar daño</b>, si la falla aplica. Todo queda anotado para el informe. En tu práctica usa siempre redes propias o plataformas como TryHackMe.</p>`,
"3-2":`<p>Un kit básico de herramientas para CTF:</p>
<ul><li><b>CyberChef:</b> decodificar y transformar datos en el navegador.</li><li><b>strings y file:</b> ver qué hay dentro de un archivo y qué tipo es realmente.</li><li><b>Wireshark:</b> retos de red y forense.</li><li><b>Ghidra:</b> herramienta gratuita para reversing.</li><li><b>Python:</b> para automatizar lo que se repite.</li></ul>
<p>La estructura de un buen <b>writeup</b>: nombre del reto y categoría, qué te daban, tus primeras ideas (incluidas las que fallaron), la solución paso a paso con capturas y qué aprendiste. Los errores también cuentan: muestran cómo piensas.</p>
<p>Consejo de profe: dedica un tiempo fijo, por ejemplo 45 minutos, antes de pedir una pista. Pelear un rato con el problema es donde de verdad se aprende.</p>`,
"3-3":`<p>Una regla de detección real tiene cuatro partes: <b>qué fuente de logs</b> mira, <b>qué condición</b> busca, <b>qué umbral</b> dispara la alerta y <b>qué gravedad</b> tiene. Por ejemplo:</p>
<pre><code>fuente: logs de Windows
condición: evento 4625 (inicio fallido)
umbral: más de 20 en 10 minutos para la misma cuenta
gravedad: media</code></pre>
<p>El arte del blue team está en ajustar los umbrales. Muy bajos generan cientos de <b>falsos positivos</b> y los analistas se cansan. Muy altos dejan pasar ataques reales, los <b>falsos negativos</b>.</p>
<p>Herramientas libres para practicar en casa: <b>Wazuh</b> (SIEM y detección), <b>Security Onion</b> (monitoreo de red) y la versión gratuita de <b>Splunk</b>. Puedes montarlas en una máquina virtual y enviarles los logs de tu propia PC.</p>`,
"3-4":`<p>Veamos el escenario de ransomware paso a paso:</p>
<ol><li><b>Detección:</b> archivos con extensión rara y una nota de rescate.</li><li><b>Contención:</b> desconectar de la red los equipos afectados, sin apagarlos (la memoria tiene evidencia).</li><li><b>Análisis:</b> ¿por dónde entró?, ¿qué equipos tocó?, ¿se llevaron datos?</li><li><b>Erradicación:</b> limpiar o reinstalar, cerrar la falla y cambiar todas las contraseñas.</li><li><b>Recuperación:</b> restaurar desde respaldos limpios y vigilar de cerca.</li></ol>
<p>La <b>comunicación</b> es parte del plan: a quién avisar dentro de la empresa, cuándo avisar a los clientes afectados y cuándo denunciar a las autoridades. En República Dominicana existe el CSIRT-RD, el equipo nacional de respuesta a incidentes.</p>
<p>Todo se documenta en una <b>línea de tiempo</b> con horas exactas. Esa línea es la columna vertebral del informe final.</p>`,
"3-5":`<p>Un plan de estudio realista para el próximo año:</p>
<ul><li><b>Cada día:</b> 30 a 60 minutos de práctica (un reto, una clase o un repaso).</li><li><b>Cada semana:</b> un writeup o un pequeño proyecto en GitHub.</li><li><b>Cada mes:</b> un CTF en línea, aunque sea solo para aprender.</li><li><b>Cada trimestre:</b> un objetivo grande, como terminar un curso o preparar una certificación.</li></ul>
<p>Ideas de proyectos para tu portafolio: un escáner de puertos en Python para tu propia red, un analizador de logs que genere un informe, una página web segura con todas las cabeceras correctas, o un laboratorio casero con máquinas virtuales documentado paso a paso.</p>
<p>Y no olvides la <b>salud</b>: dormir bien, moverte y descansar de la pantalla también te hace mejor profesional. La ciberseguridad es una maratón, no una carrera corta.</p>`
};
