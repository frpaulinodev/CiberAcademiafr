
/* ============================================================
   NIVEL 7 · ESPECIALIZACIÓN PROFESIONAL
   ============================================================ */
NEW_LEVELS.push(
{ id:"L7", name:"Especialización profesional", months:"Meses 19–21", goal:"Los temas que piden los empleos reales: Windows y Active Directory, nube, forense, malware, gobierno y riesgo, y seguridad de la inteligencia artificial.",
  units:[
  { t:"Windows y Active Directory", wk:"S73–74",
    lesson:`<p>La mayoría de las empresas del mundo usan <b>Windows</b> en sus computadoras y lo administran con <b>Active Directory</b> (AD). Si quieres trabajar en un SOC o en pentesting, tienes que entenderlo.</p>
<p>Active Directory es la «agenda central» de una empresa: guarda usuarios, computadoras, grupos y permisos. El servidor que lo administra se llama <b>controlador de dominio</b>. Cuando inicias sesión en la PC de la oficina, es el controlador de dominio quien comprueba tu contraseña, normalmente con el protocolo <b>Kerberos</b>, que entrega «tickets» para no enviar la contraseña una y otra vez.</p>
<p>Las <b>directivas de grupo</b> (GPO) permiten aplicar configuraciones a miles de equipos a la vez: obligar contraseñas largas, bloquear USB o activar el firewall.</p>
<p>Eventos de Windows que todo analista conoce de memoria:</p>
<ul><li><b>4624:</b> inicio de sesión correcto.</li><li><b>4625:</b> inicio de sesión fallido.</li><li><b>4688:</b> se creó un proceso nuevo.</li><li><b>4720:</b> se creó una cuenta de usuario.</li><li><b>4732:</b> se agregó alguien a un grupo de seguridad, como Administradores.</li></ul>
<p>Y la herramienta del día a día es <b>PowerShell</b>:</p>
<pre><code>Get-Process | Sort-Object CPU -Descending | Select -First 5
Get-LocalUser
Get-WinEvent -LogName Security -MaxEvents 20</code></pre>
<p>Regla de oro en AD: las cuentas de administrador del dominio solo se usan en los servidores que lo necesitan, nunca para leer correo o navegar. Robar una de esas cuentas es el objetivo número uno de los atacantes.</p>`,
    practice:`En una PC con Windows (o una máquina virtual), abre el Visor de eventos → Registros de Windows → Seguridad. Busca 3 eventos 4624 y explica qué cuenta inició sesión y a qué hora. Luego ejecuta Get-Process en PowerShell y anota los 5 procesos que más CPU usan.`,
    bank:[
      ["¿Qué es Active Directory?","El servicio que centraliza usuarios, equipos y permisos de una red Windows","Un antivirus","Un navegador","Un tipo de cable","Es la agenda central de la empresa."],
      ["¿Qué servidor administra Active Directory?","El controlador de dominio","El router","La impresora","El servidor de correo","Valida los inicios de sesión."],
      ["¿Qué protocolo usa AD normalmente para autenticar?","Kerberos","FTP","Telnet","SMTP","Funciona con tickets."],
      ["El evento de Windows 4625 indica...","Un inicio de sesión fallido","Un inicio correcto","Un proceso nuevo","Un apagado","Muchos 4625 seguidos = posible fuerza bruta."],
      ["El evento 4624 indica...","Un inicio de sesión correcto","Un inicio fallido","Un usuario borrado","Un error de disco","Hay que revisar desde dónde y a qué hora."],
      ["¿Para qué sirven las GPO?","Aplicar configuraciones a muchos equipos a la vez","Hackear equipos","Hacer copias de seguridad","Navegar","Directivas de grupo."],
      ["Alguien es agregado al grupo Administradores del dominio sin aviso. ¿Qué evento lo registra?","4732","4624","4688","1102","Cambios en grupos privilegiados son alertas importantes."],
      ["¿Qué comando de PowerShell lista los procesos?","Get-Process","ls -a","ps aux","Show-Tasks","Get-Verbo-Sustantivo es el estilo de PowerShell."],
      ["¿Por qué no usar la cuenta de administrador del dominio para leer correo?","Si te engañan con phishing, el atacante obtiene el control total","Porque es lenta","Porque no tiene correo","No pasa nada","Separación de cuentas: mínimo privilegio."],
      ["El evento 4688 sirve para...","Ver qué procesos se ejecutaron","Ver la batería","Ver el Wi-Fi","Ver impresiones","Clave para detectar programas maliciosos."]],
    cards:[["Evento 4625","Inicio de sesión fallido en Windows."],["Controlador de dominio","Servidor que administra Active Directory y valida inicios de sesión."]]},
  { t:"Seguridad en la nube", wk:"S75–76",
    lesson:`<p>Hoy casi todo vive en la <b>nube</b>: AWS, Microsoft Azure o Google Cloud. La nube es, en el fondo, la computadora de otra empresa que alquilas por internet.</p>
<p>La idea más importante es el <b>modelo de responsabilidad compartida</b>: el proveedor protege la infraestructura (los edificios, los servidores físicos, la red), y tú eres responsable de lo que configuras: quién tiene acceso, qué datos son públicos y cómo se cifran.</p>
<p>El corazón de la seguridad en la nube es <b>IAM</b> (gestión de identidades y accesos): usuarios, roles y políticas que dicen quién puede hacer qué. Aquí el mínimo privilegio es vital: un permiso de más en la nube puede exponer millones de registros.</p>
<p>Los errores más comunes que causan filtraciones:</p>
<ul><li><b>Almacenamiento público:</b> «buckets» abiertos a todo internet.</li><li><b>Claves de acceso filtradas</b> en código subido a GitHub.</li><li><b>Cuenta raíz sin MFA</b>: la cuenta principal sin verificación en dos pasos.</li><li><b>Puertos abiertos</b> al mundo, como bases de datos expuestas.</li><li><b>Logs desactivados</b>: sin registros, no sabes qué pasó.</li></ul>
<p>Para vigilar se usan los registros de auditoría del proveedor (como CloudTrail en AWS) y herramientas <b>CSPM</b>, que revisan automáticamente las configuraciones y avisan de los errores. Ser bueno en nube es una de las habilidades mejor pagadas de la industria.</p>`,
    practice:`Crea una cuenta gratuita de AWS, Azure o Google Cloud con ayuda de un adulto (piden tarjeta, así que hazlo con permiso). Activa MFA en la cuenta principal, crea un usuario con permisos mínimos y explica qué permisos le diste y por qué. Si no puedes crear la cuenta, haz el recorrido gratuito de AWS Skill Builder.`,
    bank:[
      ["En el modelo de responsabilidad compartida, ¿quién protege los servidores físicos?","El proveedor de nube","El cliente","Nadie","El usuario final","El cliente protege lo que configura."],
      ["¿Qué es IAM?","La gestión de identidades y accesos","Un tipo de disco","Un lenguaje","Un antivirus","Define quién puede hacer qué."],
      ["¿Cuál es una causa común de filtraciones en la nube?","Almacenamiento configurado como público","Usar MFA","Cifrar datos","Tener logs","Los buckets abiertos han expuesto millones de datos."],
      ["Subir claves de acceso de la nube a GitHub...","Es muy peligroso: hay bots que las buscan en minutos","Es seguro","Es obligatorio","No pasa nada","Usa gestores de secretos."],
      ["¿Qué debe tener siempre la cuenta raíz de la nube?","Verificación en dos pasos (MFA)","Una contraseña corta","Acceso público","Nada","Es la cuenta más poderosa."],
      ["¿Qué hace una herramienta CSPM?","Revisa configuraciones de la nube y avisa de errores","Hackea nubes","Hace backups","Diseña webs","Cloud Security Posture Management."],
      ["CloudTrail en AWS sirve para...","Registrar las acciones hechas en la cuenta","Acelerar internet","Cifrar el disco","Enviar correos","Es un log de auditoría."],
      ["En la nube, ¿quién decide qué datos son públicos?","El cliente con su configuración","El proveedor siempre","Nadie","El gobierno","Responsabilidad del cliente."],
      ["Un rol con permiso de administrador total para una app que solo lee archivos viola...","El principio de mínimo privilegio","La tríada CIA","El modelo OSI","Nada","Debe tener solo lectura."],
      ["¿Cuáles son tres grandes proveedores de nube?","AWS, Azure y Google Cloud","Linux, Windows y macOS","Python, Java y C","Wireshark, Nmap y Burp","Los tres dominan el mercado."]],
    cards:[["Responsabilidad compartida","El proveedor protege la infraestructura; tú, tu configuración y tus datos."],["IAM","Gestión de identidades y accesos: quién puede hacer qué en la nube."]]},
  { t:"Forense digital", wk:"S77–78",
    lesson:`<p>La <b>informática forense</b> investiga qué pasó en un equipo de forma que los hallazgos sirvan como evidencia, incluso ante un tribunal. Por eso todo se hace con método.</p>
<p>Primera regla: el <b>orden de volatilidad</b>. Se recoge primero lo que desaparece más rápido:</p>
<ol><li>Memoria RAM y procesos en ejecución.</li><li>Conexiones de red activas.</li><li>Archivos temporales.</li><li>Disco duro.</li><li>Respaldos y registros remotos.</li></ol>
<p>Segunda regla: nunca se trabaja sobre el original. Se hace una <b>imagen forense</b> (una copia exacta bit a bit) y se calcula su <b>hash</b>. Si al final el hash sigue igual, se demuestra que la evidencia no se alteró. Todo queda en la <b>cadena de custodia</b>.</p>
<pre><code>sha256sum disco.img &gt; disco.img.sha256
sha256sum -c disco.img.sha256   # verificar integridad</code></pre>
<p>Después se buscan <b>artefactos</b>: historial del navegador, archivos recientes, programas ejecutados (en Windows, Prefetch), entradas del registro de Windows, correos y metadatos de fotos y documentos. Con todo se arma una <b>línea de tiempo</b>.</p>
<p>Herramientas gratuitas muy usadas: <b>Autopsy</b> para analizar discos y <b>Volatility</b> para analizar memoria RAM. Recuerda: el trabajo forense en equipos ajenos solo se hace con autorización legal.</p>`,
    practice:`Toma una foto con tu teléfono y revisa sus metadatos (EXIF) con una herramienta en línea o en las propiedades del archivo. Anota qué información revela (fecha, modelo, ubicación) y explica por qué un investigador la encontraría útil y por qué conviene quitarla antes de publicar fotos.`,
    bank:[
      ["¿Qué se recoge primero según el orden de volatilidad?","La memoria RAM","El disco duro","Los respaldos","Las impresiones","Es lo que desaparece más rápido."],
      ["¿Qué es una imagen forense?","Una copia exacta bit a bit de un disco","Una foto del equipo","Un antivirus","Un resumen","Se analiza la copia, no el original."],
      ["¿Para qué se calcula el hash de una imagen forense?","Para demostrar que la evidencia no fue alterada","Para comprimirla","Para cifrarla","Para borrarla","Si el hash cambia, algo se modificó."],
      ["¿Qué es un artefacto forense?","Un rastro dejado por la actividad del usuario o del sistema","Un virus","Un cable","Un hacker","Historial, archivos recientes, registros…"],
      ["¿Qué herramienta analiza memoria RAM?","Volatility","Nmap","Wireshark","Excel","Es libre y muy usada."],
      ["¿Qué herramienta gratuita analiza discos?","Autopsy","Paint","Telnet","Bash","Interfaz gráfica para investigar."],
      ["Los metadatos EXIF de una foto pueden revelar...","Fecha, modelo de cámara y ubicación","Solo el color","Nada","La contraseña del teléfono","Por eso se limpian antes de publicar."],
      ["¿Qué es la línea de tiempo en forense?","El orden cronológico de los eventos encontrados","Un tipo de cable","Un gráfico de barras","Un virus","Ayuda a entender qué pasó y cuándo."],
      ["¿Por qué no se apaga de inmediato un equipo comprometido?","Se perdería la evidencia de la memoria RAM","Porque se rompe","Porque es ilegal apagarlo","No importa","Primero se aísla y se recoge la memoria."],
      ["Prefetch en Windows ayuda a saber...","Qué programas se ejecutaron","La contraseña","La IP pública","El clima","Es un artefacto muy valioso."]],
    cards:[["Orden de volatilidad","Recoger primero lo que desaparece más rápido: RAM, red, temporales, disco."],["Imagen forense","Copia exacta bit a bit, verificada con hash."]]},
  { t:"Análisis de malware (defensivo)", wk:"S79–80",
    lesson:`<p>Un analista de malware estudia programas maliciosos para entender qué hacen, cómo detectarlos y cómo limpiarlos. Todo con un objetivo <b>defensivo</b>.</p>
<p>Familias principales: <b>virus</b> (se pegan a otros archivos), <b>gusanos</b> (se propagan solos por la red), <b>troyanos</b> (se disfrazan de algo útil), <b>ransomware</b> (cifran y piden rescate), <b>spyware</b> (espían) y <b>botnets</b> (equipos zombis controlados a distancia).</p>
<p>El análisis tiene dos fases:</p>
<ul><li><b>Estático:</b> estudiar el archivo sin ejecutarlo. Calcular su hash y buscarlo en servicios como VirusTotal, ver su tipo real con <code>file</code> y extraer textos con <code>strings</code>, que suelen revelar dominios, IPs o mensajes.</li><li><b>Dinámico:</b> ejecutarlo en una <b>caja de arena</b> (sandbox), una máquina virtual aislada y sin datos reales, para observar qué archivos crea, qué conexiones abre y qué cambia.</li></ul>
<pre><code>file factura.pdf.exe     # ¿qué es realmente?
strings factura.pdf.exe  # textos escondidos
sha256sum factura.pdf.exe</code></pre>
<p>Con lo que descubres se crean <b>IOC</b> (hashes, dominios, IPs) y reglas <b>YARA</b>, que describen patrones para reconocer esa familia de malware en otros equipos.</p>
<p><b>Advertencia seria:</b> jamás ejecutes una muestra sospechosa en tu computadora personal. Usa siempre entornos aislados y, mientras aprendes, informes públicos de análisis y laboratorios guiados.</p>`,
    practice:`Busca en internet un informe público de análisis de una familia de ransomware conocida. Resume en tu portafolio: cómo entraba a las víctimas, qué hacía, qué IOC se publicaron y qué medidas la habrían frenado.`,
    bank:[
      ["¿Qué tipo de malware se propaga solo por la red?","Gusano","Troyano","Spyware","Adware","No necesita que el usuario lo comparta."],
      ["¿Qué tipo de malware se disfraza de programa útil?","Troyano","Gusano","Ransomware","Botnet","Como el caballo de Troya."],
      ["El análisis estático consiste en...","Estudiar el archivo sin ejecutarlo","Ejecutarlo en tu PC","Borrarlo","Enviarlo por correo","Hash, strings, tipo de archivo."],
      ["¿Dónde se hace el análisis dinámico?","En una sandbox o máquina virtual aislada","En tu computadora personal","En el servidor de la empresa","En el teléfono","Nunca en un equipo real."],
      ["¿Qué hace el comando strings?","Extrae el texto legible de un archivo","Lo ejecuta","Lo cifra","Lo borra","Puede revelar dominios e IPs."],
      ["Un archivo llamado factura.pdf.exe es sospechoso porque...","Es un ejecutable disfrazado de PDF","Es muy grande","Tiene un nombre largo","No es sospechoso","La doble extensión es un truco clásico."],
      ["¿Qué son las reglas YARA?","Patrones para reconocer familias de malware","Un antivirus comercial","Un lenguaje de páginas web","Un tipo de firewall","Muy usadas por analistas."],
      ["¿Para qué sirve buscar el hash en VirusTotal?","Saber si ese archivo ya es conocido como malicioso","Para borrarlo","Para ejecutarlo","Para cifrarlo","Comparte detecciones de muchos motores."],
      ["Una botnet es...","Una red de equipos infectados controlados a distancia","Un robot de cocina","Un antivirus","Un firewall","Se usa para ataques masivos."],
      ["¿Qué se obtiene del análisis para proteger otros equipos?","Indicadores de compromiso (IOC)","Contraseñas","Licencias","Nada","Hashes, dominios e IPs."]],
    cards:[["Análisis estático vs dinámico","Estático: sin ejecutar. Dinámico: ejecutar en sandbox aislada."],["YARA","Reglas que describen patrones para detectar malware."]]},
  { t:"Gobierno, riesgo y cumplimiento (GRC)", wk:"S81–82",
    lesson:`<p>No todo en ciberseguridad es técnico. Las empresas necesitan reglas, decisiones y pruebas de que cumplen. A eso se le llama <b>GRC</b>: gobierno, riesgo y cumplimiento. Es un área con muchísima demanda de empleo.</p>
<p>El <b>riesgo</b> se calcula combinando probabilidad e impacto. Un ataque muy probable y muy dañino va primero en la lista. Ante cada riesgo hay cuatro opciones: <b>mitigarlo</b> (poner controles), <b>transferirlo</b> (por ejemplo, un seguro), <b>evitarlo</b> (dejar de hacer esa actividad) o <b>aceptarlo</b> (si el costo de protegerse es mayor que el daño).</p>
<p>Marcos de referencia que vas a escuchar siempre:</p>
<ul><li><b>NIST CSF 2.0:</b> organiza la seguridad en seis funciones: Gobernar, Identificar, Proteger, Detectar, Responder y Recuperar.</li><li><b>ISO/IEC 27001:</b> norma internacional para un sistema de gestión de seguridad de la información; las empresas se certifican en ella.</li><li><b>PCI DSS:</b> reglas obligatorias para quien procesa tarjetas de crédito.</li><li><b>CIS Controls:</b> lista priorizada de controles prácticos.</li></ul>
<p>Las <b>políticas</b> son las reglas escritas de la empresa: contraseñas, uso aceptable, respaldos, respuesta a incidentes. Las <b>auditorías</b> comprueban que se cumplen.</p>
<p>En República Dominicana, además de la Ley 53-07 de delitos de alta tecnología, existe la <b>Ley 172-13 de protección de datos personales</b>, que obliga a cuidar la información de las personas.</p>`,
    practice:`Haz una matriz de riesgos para una tienda pequeña de Nagua con 5 riesgos (por ejemplo, robo de la laptop, phishing, caída de internet). Para cada uno, pon probabilidad e impacto del 1 al 5, multiplícalos y decide si mitigar, transferir, evitar o aceptar.`,
    bank:[
      ["¿Qué significa GRC?","Gobierno, riesgo y cumplimiento","Grupo de respuesta cibernética","Gestión de redes y cables","Guía de reglas de código","Lado estratégico de la seguridad."],
      ["El riesgo se calcula combinando...","Probabilidad e impacto","Velocidad y tamaño","Precio y marca","Usuarios y contraseñas","Así se priorizan los riesgos."],
      ["Contratar un seguro contra ciberataques es...","Transferir el riesgo","Evitarlo","Aceptarlo","Ignorarlo","Otro asume parte del costo."],
      ["¿Cuántas funciones tiene NIST CSF 2.0?","Seis: Gobernar, Identificar, Proteger, Detectar, Responder y Recuperar","Tres","Diez","Una","La versión 2.0 añadió Gobernar."],
      ["¿Qué es ISO/IEC 27001?","Una norma internacional de gestión de seguridad de la información","Un antivirus","Un lenguaje","Un protocolo de red","Las empresas se certifican en ella."],
      ["¿Quién debe cumplir PCI DSS?","Quien procesa pagos con tarjeta","Solo los bancos centrales","Nadie","Solo escuelas","Protege datos de tarjetas."],
      ["Una política de seguridad es...","Una regla escrita de la organización","Un virus","Un firewall","Un antivirus","Por ejemplo, la política de contraseñas."],
      ["¿Qué ley dominicana protege los datos personales?","Ley 172-13","Ley 53-07","Ley 87-01","Ley 136-03","La 53-07 trata delitos de alta tecnología."],
      ["Si proteger algo cuesta más que el daño posible, se puede...","Aceptar el riesgo de forma documentada","Ignorarlo sin decir nada","Siempre comprar todo","Apagar la empresa","Es una decisión válida si se documenta."],
      ["Una auditoría sirve para...","Comprobar que se cumplen las políticas y controles","Hackear la empresa","Vender equipos","Diseñar logos","Genera evidencia de cumplimiento."]],
    cards:[["Opciones ante un riesgo","Mitigar, transferir, evitar o aceptar."],["NIST CSF 2.0","Gobernar, Identificar, Proteger, Detectar, Responder, Recuperar."]]},
  { t:"Seguridad de la IA y tendencias", wk:"S83–84",
    lesson:`<p>La inteligencia artificial cambió la ciberseguridad en dos sentidos: los atacantes la usan, los defensores también, y los propios sistemas de IA se convirtieron en algo que hay que proteger.</p>
<p>Riesgos de las aplicaciones con IA:</p>
<ul><li><b>Inyección de instrucciones (prompt injection):</b> texto escondido en una página o documento que intenta dar órdenes a la IA que lo lee.</li><li><b>Fuga de datos:</b> empleados que pegan información confidencial en herramientas de IA sin permiso.</li><li><b>Envenenamiento de datos:</b> alterar los datos con que se entrena un modelo para que se equivoque.</li><li><b>Exceso de permisos:</b> darle a un asistente de IA acceso a más sistemas de los que necesita. El mínimo privilegio también aplica a la IA.</li></ul>
<p>Los atacantes usan IA para escribir phishing sin errores de ortografía y para crear <b>deepfakes</b> de voz o video. Ejemplo real: estafas donde una voz falsa del «jefe» pide una transferencia urgente. La defensa: verificar por otro canal y tener procesos que no dependan de una sola llamada.</p>
<p>Los defensores usan IA para resumir alertas, analizar malware más rápido y buscar patrones en millones de eventos. Pero la IA se equivoca: un analista siempre revisa sus conclusiones.</p>
<p>Otras tendencias que conviene seguir: seguridad de dispositivos <b>IoT</b> y sistemas industriales (OT), autenticación sin contraseñas con <b>passkeys</b>, y la <b>criptografía poscuántica</b>, que prepara los cifrados para las futuras computadoras cuánticas.</p>`,
    practice:`Escribe una política de uso de IA de una página para una empresa pequeña: qué datos se pueden usar con herramientas de IA, cuáles no, quién aprueba nuevas herramientas y cómo verificar instrucciones urgentes que lleguen por voz o video.`,
    bank:[
      ["¿Qué es la inyección de instrucciones (prompt injection)?","Texto que intenta dar órdenes ocultas a una IA","Un tipo de vacuna","Un cable de red","Un antivirus","Es un riesgo nuevo de las apps con IA."],
      ["¿Qué es un deepfake?","Un audio o video falso generado con IA que imita a alguien","Un virus antiguo","Un firewall","Un disco duro","Se usa en estafas."],
      ["Recibes una llamada con la voz de tu jefe pidiendo una transferencia urgente. ¿Qué haces?","Verifico por otro canal antes de actuar","Transfiero rápido","Cuelgo y lo ignoro siempre","Le doy mis claves","Podría ser un deepfake de voz."],
      ["¿Qué es el envenenamiento de datos?","Alterar los datos de entrenamiento para que el modelo falle","Comer algo en mal estado","Borrar un disco","Un tipo de cifrado","Afecta la confiabilidad del modelo."],
      ["Pegar datos confidenciales de clientes en una IA pública sin permiso es...","Un riesgo de fuga de datos","Una buena práctica","Obligatorio","Irrelevante","Puede violar políticas y leyes."],
      ["¿El mínimo privilegio aplica a los asistentes de IA?","Sí: solo deben acceder a lo que necesitan","No, la IA no tiene permisos","Solo los lunes","Solo en la nube","Igual que con personas y programas."],
      ["¿Qué son las passkeys?","Un método de inicio de sesión sin contraseña basado en criptografía","Contraseñas muy largas","Llaves de casa","Un antivirus","Resisten el phishing."],
      ["La criptografía poscuántica busca...","Cifrados resistentes a futuras computadoras cuánticas","Cifrar más rápido","Eliminar las contraseñas","Hackear computadoras cuánticas","Se está adoptando desde ya."],
      ["¿Qué debe hacer un analista con una conclusión dada por una IA?","Revisarla y verificarla","Aceptarla siempre","Borrarla","Publicarla","La IA puede equivocarse."],
      ["¿Qué significa OT en seguridad?","Tecnología operacional: sistemas industriales y de control","Over Time","Otro Tema","Open Text","Fábricas, energía, agua…"]],
    cards:[["Prompt injection","Instrucciones ocultas en un texto que intentan manipular a una IA."],["Defensa contra deepfakes de voz","Verificar por otro canal antes de actuar."]]}
  ]});
NEW_CERTS.push({lv:"Nivel 7", items:[
  ["ISC2 Certified in Cybersecurity (CC)","Certificación de entrada que cubre principios, redes, acceso y operaciones.","https://www.isc2.org/certifications/cc"],
  ["Microsoft SC-900","Fundamentos de seguridad, cumplimiento e identidad en Microsoft.","https://learn.microsoft.com/credentials/certifications/security-compliance-and-identity-fundamentals/"],
  ["AWS Skill Builder","Cursos gratuitos de nube y seguridad en AWS.","https://skillbuilder.aws"],
  ["Blue Team Level 1 / CyberDefenders","Prácticas de forense, malware y respuesta a incidentes.","https://cyberdefenders.org"]]});
