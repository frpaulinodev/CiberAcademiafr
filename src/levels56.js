
/* ============================================================
   NIVELES 5 Y 6 · AÑO 2
   ============================================================ */
const NEW_LEVELS=[
{ id:"L5", name:"Estructuras de datos y algoritmos", months:"Meses 13–15", goal:"Organizar datos de forma eficiente y medir qué tan rápido es un algoritmo. Es lo que separa a quien programa de quien diseña buen software.",
  units:[
  { t:"Algoritmos y notación Big O", wk:"S49–50",
    lesson:`<p>Un <b>algoritmo</b> es una receta: pasos precisos para resolver un problema. Dos algoritmos pueden dar el mismo resultado y uno tardar un segundo y el otro un año. Por eso medimos su <b>complejidad</b>: cómo crece el trabajo cuando crecen los datos.</p>
<p>Para eso se usa la <b>notación Big O</b>, que describe el peor caso de forma aproximada:</p>
<ul><li><b>O(1) constante:</b> siempre tarda lo mismo, como leer el primer elemento de una lista.</li><li><b>O(log n) logarítmica:</b> divide el problema a la mitad en cada paso, como buscar en un diccionario de papel.</li><li><b>O(n) lineal:</b> revisa cada elemento una vez, como leer un log completo.</li><li><b>O(n log n):</b> los buenos algoritmos de ordenamiento.</li><li><b>O(n²) cuadrática:</b> compara todos contra todos; se vuelve lenta muy rápido.</li></ul>
<pre><code>def contiene(lista, x):   # O(n)
    for e in lista:
        if e == x: return True
    return False</code></pre>
<p>¿Por qué importa en ciberseguridad? Un SIEM procesa millones de eventos por hora. Un algoritmo O(n²) sobre esos datos simplemente no termina. Y la seguridad de las contraseñas también es complejidad: un buen hash hace que la fuerza bruta sea impracticable.</p>
<p>Regla práctica: cuenta los bucles. Un bucle sobre los datos suele ser O(n); un bucle dentro de otro bucle, O(n²). Quita constantes: O(2n) se escribe O(n).</p>`,
    practice:`Escribe en Python dos formas de saber si una lista de 10 000 IPs tiene duplicadas: una comparando todos contra todos y otra usando un set. Mide el tiempo de cada una con el módulo time y explica la diferencia usando Big O.`,
    bank:[
      ["¿Qué describe la notación Big O?","Cómo crece el trabajo de un algoritmo al crecer los datos","El tamaño del archivo","La marca del procesador","El número de líneas de código","Mide el crecimiento, no los segundos exactos."],
      ["Leer el primer elemento de una lista es...","O(1)","O(n)","O(n²)","O(log n)","No depende del tamaño de la lista."],
      ["Recorrer un log completo una vez es...","O(n)","O(1)","O(n²)","O(log n)","Cada línea se visita una vez."],
      ["Un bucle dentro de otro bucle sobre los mismos datos suele ser...","O(n²)","O(n)","O(1)","O(log n)","n veces n."],
      ["La búsqueda que divide el problema a la mitad en cada paso es...","O(log n)","O(n²)","O(n)","O(1)","Con un millón de datos, unos 20 pasos."],
      ["¿Cómo se simplifica O(3n + 5)?","O(n)","O(3n)","O(5)","O(n²)","Se quitan constantes y términos menores."],
      ["¿Cuál crece más rápido cuando n es grande?","O(n²)","O(n log n)","O(n)","O(log n)","Por eso los algoritmos cuadráticos no escalan."],
      ["¿Qué es un algoritmo?","Una secuencia precisa de pasos para resolver un problema","Un lenguaje de programación","Un tipo de computadora","Un virus","Como una receta de cocina."],
      ["¿Por qué un SIEM necesita algoritmos eficientes?","Procesa millones de eventos y uno lento no terminaría a tiempo","Por estética","No los necesita","Para gastar más energía","La eficiencia es requisito en grandes volúmenes."],
      ["Ordenar con un buen algoritmo (merge sort) tiene complejidad...","O(n log n)","O(1)","O(n³)","O(log n)","Es el estándar de los buenos ordenamientos."]],
    cards:[["O(1)","Tiempo constante: no depende del tamaño de los datos."],["O(n²)","Cuadrática: típicamente un bucle dentro de otro."]]},
  { t:"Arreglos, listas y cadenas", wk:"S51–52",
    lesson:`<p>Un <b>arreglo</b> guarda elementos uno al lado del otro en memoria. Por eso acceder a la posición 500 es instantáneo, O(1): la computadora calcula dónde está. En Python, las <b>listas</b> funcionan como arreglos que crecen solos.</p>
<pre><code>puertos = [22, 80, 443]
puertos.append(8080)      # agregar al final: rápido
puertos.insert(0, 21)     # insertar al inicio: O(n)
print(puertos[2])         # acceso directo: O(1)</code></pre>
<p>Insertar o borrar al inicio es lento, O(n), porque hay que mover todos los demás elementos. Buscar un valor sin saber dónde está también es O(n).</p>
<p>La <b>lista enlazada</b> es otra idea: cada elemento (nodo) guarda su valor y una flecha al siguiente. Insertar al inicio es O(1), pero llegar a la posición 500 obliga a recorrer 500 nodos.</p>
<p>Las <b>cadenas</b> (strings) son secuencias de caracteres. En seguridad las manipulas todo el tiempo:</p>
<pre><code>linea = "Failed password for root from 203.0.113.45"
partes = linea.split()     # lista de palabras
ip = partes[-1]            # último elemento
print(ip.count("."))       # 3</code></pre>
<p>Un detalle importante: en muchos lenguajes, escribir fuera de los límites de un arreglo provoca un <b>desbordamiento de búfer</b> (buffer overflow), una de las vulnerabilidades más famosas de la historia. Lenguajes como Python o Rust te protegen de eso.</p>`,
    practice:`Implementa en Python una lista enlazada sencilla con una clase Nodo (valor y siguiente) y funciones para agregar al inicio y recorrerla. Úsala para guardar las últimas 5 IPs sospechosas.`,
    bank:[
      ["Acceder a lista[500] en un arreglo es...","O(1)","O(n)","O(n²)","Imposible","La posición se calcula directamente."],
      ["Insertar al inicio de un arreglo es O(n) porque...","Hay que mover todos los demás elementos","Se borra la lista","La lista se ordena","No es O(n)","Cada elemento se corre una posición."],
      ["En una lista enlazada, cada nodo guarda...","Su valor y una referencia al siguiente nodo","Solo su posición","Una contraseña","Todos los valores","Por eso se 'enlazan'."],
      ["¿Qué devuelve 'a b c'.split()?","['a', 'b', 'c']","'abc'","['a b c']","3","split separa por espacios."],
      ["En Python, lista[-1] es...","El último elemento","Un error","El primero","El penúltimo","Los índices negativos cuentan desde el final."],
      ["¿Qué es un buffer overflow?","Escribir datos fuera de los límites de un arreglo en memoria","Un disco lleno","Un tipo de cifrado","Un firewall","Puede permitir ejecutar código malicioso."],
      ["Llegar al elemento 500 en una lista enlazada requiere...","Recorrer los nodos uno por uno","Un solo paso","Ordenarla","Borrarla","No hay acceso directo."],
      ["¿Qué hace lista.append(x)?","Agrega x al final","Agrega x al inicio","Borra x","Ordena la lista","Es rápido en promedio."],
      ["¿Qué devuelve len('ciber')?","5","4","6","'ciber'","Cuenta caracteres."],
      ["¿Qué lenguaje protege por diseño contra muchos errores de memoria?","Rust","C","Ensamblador","Ninguno","Rust revisa la memoria al compilar."]],
    cards:[["Lista enlazada","Nodos con valor y referencia al siguiente; insertar al inicio es O(1)."],["Buffer overflow","Escribir fuera de los límites de un arreglo; vulnerabilidad clásica."]]},
  { t:"Pilas y colas", wk:"S53–54",
    lesson:`<p>Una <b>pila</b> (stack) funciona como una torre de platos: el último que pones es el primero que sacas. Se llama LIFO (Last In, First Out).</p>
<pre><code>pila = []
pila.append("pagina1")   # push
pila.append("pagina2")
pila.pop()               # sale "pagina2"</code></pre>
<p>Las pilas están por todas partes: el botón Atrás del navegador, el Ctrl+Z de un editor y la <b>pila de llamadas</b> de un programa, donde se guarda a qué función volver. Muchos ataques de desbordamiento intentan sobrescribir justamente esa dirección de retorno en la pila.</p>
<p>Una <b>cola</b> (queue) funciona como la fila del banco: el primero en llegar es el primero en ser atendido. Se llama FIFO (First In, First Out).</p>
<pre><code>from collections import deque
alertas = deque()
alertas.append("alerta A")   # llega
alertas.append("alerta B")
alertas.popleft()            # se atiende "alerta A"</code></pre>
<p>En un SOC las alertas entran en colas. Y existe una variante, la <b>cola de prioridad</b>, donde sale primero lo más urgente, no lo más antiguo: una alerta crítica se atiende antes que diez de baja gravedad. En Python se implementa con el módulo <code>heapq</code>.</p>`,
    practice:`Programa un simulador de SOC: una cola de prioridad con alertas (gravedad del 1 al 5 y descripción). Agrega 8 alertas en desorden y muestra en qué orden las atendería el analista.`,
    bank:[
      ["Una pila sigue el orden...","LIFO: el último en entrar es el primero en salir","FIFO","Aleatorio","Alfabético","Como una torre de platos."],
      ["Una cola sigue el orden...","FIFO: el primero en entrar es el primero en salir","LIFO","Aleatorio","Por tamaño","Como una fila del banco."],
      ["El botón Atrás del navegador funciona como...","Una pila","Una cola","Un árbol","Un grafo","Vuelves a la última página visitada."],
      ["¿Qué método saca el último elemento de una lista en Python?","pop()","append()","insert()","len()","pop sin argumentos quita el último."],
      ["¿Qué estructura de Python es eficiente para colas?","collections.deque","str","tuple","int","popleft es O(1)."],
      ["En una cola de prioridad sale primero...","El elemento más prioritario","El más antiguo siempre","El más nuevo siempre","Uno al azar","Útil para atender lo más urgente."],
      ["¿Qué guarda la pila de llamadas de un programa?","A qué función volver cuando termina la actual","Las contraseñas","Los archivos","Las imágenes","Por eso es objetivo de ataques de memoria."],
      ["¿Qué módulo de Python implementa colas de prioridad?","heapq","math","random","os","Usa una estructura llamada montículo (heap)."],
      ["Las alertas de un SOC que se atienden por gravedad usan...","Una cola de prioridad","Una pila","Un string","Nada","Lo crítico primero."],
      ["El Ctrl+Z (deshacer) de un editor es un ejemplo de...","Pila","Cola","Grafo","Hash","Deshace la última acción."]],
    cards:[["LIFO vs FIFO","Pila: último en entrar, primero en salir. Cola: primero en entrar, primero en salir."],["Cola de prioridad","Sale primero lo más urgente; en Python, heapq."]]},
  { t:"Tablas hash y conjuntos", wk:"S55–56",
    lesson:`<p>La <b>tabla hash</b> es quizá la estructura más útil de todas. Guarda pares clave-valor y encuentra cualquier clave en tiempo O(1) promedio. En Python son los <b>diccionarios</b>.</p>
<p>¿Cómo lo logra? Aplica una <b>función hash</b> a la clave para calcular en qué casilla guardarla. Al buscar, vuelve a calcular el hash y va directo a esa casilla. Cuando dos claves caen en la misma casilla hay una <b>colisión</b>, y la tabla la resuelve, por ejemplo, guardando ambas en una pequeña lista.</p>
<pre><code>intentos = {}
for ip in ips_fallidas:
    intentos[ip] = intentos.get(ip, 0) + 1
# {'203.0.113.45': 9, '198.51.100.7': 4}</code></pre>
<p>Un <b>conjunto</b> (set) es como un diccionario solo con claves: guarda elementos sin repetir y responde «¿está esto aquí?» en O(1).</p>
<pre><code>lista_negra = {"203.0.113.45", "198.51.100.7"}
if ip in lista_negra:      # O(1)
    print("bloquear")</code></pre>
<p>En ciberseguridad esto es oro: listas de IPs maliciosas, hashes de malware conocidos (los IOC que viste en el Nivel 4) o usuarios autorizados. Compara: buscar en una lista de un millón de IPs es O(n); en un set es prácticamente instantáneo.</p>
<p>Ojo: la función hash de una tabla no es lo mismo que un hash criptográfico como SHA-256. La primera busca velocidad; la segunda, seguridad.</p>`,
    practice:`Descarga o inventa un archivo con 1000 IPs y una lista negra de 50. Escribe un programa que diga qué IPs están en la lista negra, primero usando una lista y luego un set. Compara los tiempos.`,
    bank:[
      ["Buscar una clave en una tabla hash es, en promedio...","O(1)","O(n)","O(n²)","O(log n)","Calcula la casilla directamente."],
      ["En Python, las tablas hash se usan a través de...","Diccionarios y conjuntos","Listas","Strings","Tuplas","dict y set."],
      ["¿Qué es una colisión en una tabla hash?","Dos claves que caen en la misma casilla","Un error de disco","Un virus","Un choque de procesos","La tabla tiene formas de resolverlas."],
      ["Un set en Python...","Guarda elementos sin repetir","Guarda duplicados","Está siempre ordenado","Solo guarda números","Ideal para eliminar duplicados."],
      ["¿Qué devuelve len(set([1,1,2,3,3]))?","3","5","2","Error","Quedan 1, 2 y 3."],
      ["Para saber si una IP está en una lista negra de un millón, lo mejor es...","Un set","Una lista","Un string largo","Una pila","Pertenencia en O(1)."],
      ["¿Qué hace dic.get(clave, 0)?","Devuelve el valor o 0 si la clave no existe","Borra la clave","Da error si no existe","Crea una lista","Muy útil para contar."],
      ["La función hash de un diccionario y SHA-256...","Tienen objetivos distintos: velocidad vs seguridad","Son lo mismo","Ambas cifran","Ninguna existe","No confundirlas."],
      ["¿Qué estructura usarías para guardar hashes de malware conocidos y consultarlos rápido?","Un conjunto (set)","Una pila","Una cola","Una lista enlazada","Consulta instantánea."],
      ["¿Cómo se eliminan duplicados de una lista en Python?","list(set(lista))","lista.sort()","lista.pop()","len(lista)","El set descarta repetidos."]],
    cards:[["Tabla hash","Pares clave-valor con búsqueda O(1) promedio (dict en Python)."],["¿Para qué sirve un set en seguridad?","Listas negras e IOC con consulta instantánea."]]},
  { t:"Árboles y búsqueda binaria", wk:"S57–58",
    lesson:`<p>Un <b>árbol</b> organiza datos en jerarquía: una <b>raíz</b> arriba, nodos hijos y, al final, <b>hojas</b>. Ya conoces uno: el sistema de archivos de Linux, que empieza en <code>/</code>. El DNS también es un árbol: la raíz, luego <code>.com</code>, luego <code>google.com</code>.</p>
<p>La <b>búsqueda binaria</b> es la estrella de este tema. Si una lista está ordenada, miras el elemento del medio: si lo que buscas es menor, descartas la mitad derecha; si es mayor, la izquierda. Repites. Con un millón de elementos solo necesitas unos 20 pasos: O(log n).</p>
<pre><code>def busqueda_binaria(lista, x):
    ini, fin = 0, len(lista) - 1
    while ini &lt;= fin:
        medio = (ini + fin) // 2
        if lista[medio] == x: return medio
        if lista[medio] &lt; x: ini = medio + 1
        else: fin = medio - 1
    return -1</code></pre>
<p>Un <b>árbol binario de búsqueda</b> aplica esa idea: a la izquierda de cada nodo van los valores menores y a la derecha los mayores. Las bases de datos usan árboles parecidos (árboles B) para encontrar registros entre millones en milisegundos.</p>
<p>Para recorrer un árbol existen dos estrategias: <b>en profundidad</b> (bajar por una rama hasta el fondo antes de pasar a la siguiente) y <b>en anchura</b> (visitar nivel por nivel). Las verás de nuevo en grafos.</p>`,
    practice:`Implementa la búsqueda binaria y úsala para buscar un número en una lista ordenada de 1 000 000 de números. Cuenta cuántos pasos dio y compáralo con una búsqueda lineal.`,
    bank:[
      ["¿Qué requisito tiene la búsqueda binaria?","La lista debe estar ordenada","La lista debe ser pequeña","Solo funciona con texto","Ninguno","Si no está ordenada, no sabe qué mitad descartar."],
      ["La complejidad de la búsqueda binaria es...","O(log n)","O(n)","O(n²)","O(1)","Divide a la mitad en cada paso."],
      ["Con un millón de elementos ordenados, la búsqueda binaria necesita unos...","20 pasos","1 000 000 de pasos","500 000 pasos","2 pasos","2²⁰ ≈ 1 millón."],
      ["En un árbol, los nodos sin hijos se llaman...","Hojas","Raíces","Ramas madre","Punteros","Están al final del árbol."],
      ["¿Qué ejemplo real es un árbol?","El sistema de archivos de Linux","Una fila del banco","Una torre de platos","Un número","Carpetas dentro de carpetas."],
      ["En un árbol binario de búsqueda, a la izquierda de un nodo van...","Los valores menores","Los mayores","Valores al azar","Solo hojas","A la derecha, los mayores."],
      ["Recorrer nivel por nivel se llama recorrido en...","Anchura (BFS)","Profundidad (DFS)","Diagonal","Aleatorio","Breadth-First Search."],
      ["¿Qué usan las bases de datos para encontrar registros rápido?","Índices basados en árboles (como árboles B)","Listas desordenadas","Pilas","Nada","Por eso las consultas con índice son rápidas."],
      ["En la búsqueda binaria, si el elemento del medio es menor que lo buscado...","Se descarta la mitad izquierda","Se descarta la derecha","Se termina","Se empieza de nuevo","Lo buscado está a la derecha."],
      ["El DNS funciona como un árbol porque...","Va de la raíz a .com y luego al dominio","Es una lista","Es una cola","No es un árbol","Jerarquía de dominios."]],
    cards:[["Búsqueda binaria","En una lista ordenada, descarta la mitad en cada paso: O(log n)."],["Hoja de un árbol","Nodo sin hijos."]]},
  { t:"Grafos y recorridos", wk:"S59–60",
    lesson:`<p>Un <b>grafo</b> es un conjunto de <b>nodos</b> (vértices) unidos por <b>aristas</b> (conexiones). Es la estructura perfecta para representar redes: equipos conectados, personas que se siguen en redes sociales o rutas entre ciudades.</p>
<pre><code>red = {
  "PC-Ana":   ["Switch"],
  "Switch":   ["PC-Ana", "Servidor", "Router"],
  "Servidor": ["Switch"],
  "Router":   ["Switch", "Internet"],
}</code></pre>
<p>Esa forma de guardarlo se llama <b>lista de adyacencia</b>: cada nodo con la lista de sus vecinos.</p>
<p>Para explorar un grafo se usan dos recorridos:</p>
<ul><li><b>BFS (en anchura):</b> visita primero todos los vecinos y luego los vecinos de los vecinos. Encuentra el camino con menos saltos. Usa una cola.</li><li><b>DFS (en profundidad):</b> sigue un camino hasta el fondo y luego retrocede. Usa una pila o recursión.</li></ul>
<p>En ciberseguridad los grafos son poderosísimos. Los defensores dibujan <b>grafos de ataque</b> para ver por qué caminos un atacante podría llegar desde un equipo comprometido hasta el servidor más valioso, y así cortar esos caminos. Herramientas defensivas como BloodHound muestran esas relaciones en redes de empresas.</p>
<p>Otro ejemplo: el algoritmo de <b>Dijkstra</b> encuentra el camino más corto cuando las aristas tienen distancias o costos distintos. Es lo que usan los mapas y algunos protocolos de enrutamiento.</p>`,
    practice:`Representa tu red de casa como grafo en Python (lista de adyacencia) y programa un BFS que muestre el camino más corto desde tu teléfono hasta Internet.`,
    bank:[
      ["Un grafo está formado por...","Nodos y aristas","Solo números","Pilas y colas","Archivos","Las aristas conectan nodos."],
      ["¿Qué recorrido encuentra el camino con menos saltos?","BFS (en anchura)","DFS","Búsqueda binaria","Ninguno","BFS explora por niveles."],
      ["BFS usa normalmente...","Una cola","Una pila","Un set solamente","Un árbol B","Atiende vecinos en orden de llegada."],
      ["DFS usa normalmente...","Una pila o recursión","Una cola","Un diccionario solamente","Nada","Va hasta el fondo y retrocede."],
      ["¿Qué es una lista de adyacencia?","Cada nodo con la lista de sus vecinos","Una lista ordenada de números","Un tipo de cola","Una contraseña","Forma común de guardar grafos."],
      ["¿Para qué usan grafos de ataque los defensores?","Ver caminos que un atacante podría seguir y cortarlos","Para dibujar logos","Para cifrar","No los usan","Priorizan qué arreglar."],
      ["¿Qué algoritmo encuentra caminos más cortos con distancias distintas?","Dijkstra","Búsqueda binaria","Bubble sort","SHA-256","Usado en mapas y enrutamiento."],
      ["Una red de computadoras se modela mejor como...","Un grafo","Una pila","Un string","Un número","Equipos = nodos, conexiones = aristas."],
      ["En una red social, si A sigue a B pero B no sigue a A, el grafo es...","Dirigido","No dirigido","Vacío","Un árbol","Las aristas tienen dirección."],
      ["Un árbol es un caso especial de...","Grafo","Pila","Cola","Hash","Un grafo conectado y sin ciclos."]],
    cards:[["BFS vs DFS","BFS: por niveles, con cola, camino más corto en saltos. DFS: en profundidad, con pila."],["Grafo de ataque","Mapa de caminos posibles de un atacante dentro de una red."]]}
  ]},
{ id:"L6", name:"Análisis de datos para ciberseguridad", months:"Meses 16–18", goal:"Convertir montañas de datos en respuestas: estadística, Python con pandas, limpieza, visualización y detección de anomalías.",
  units:[
  { t:"El ciclo del análisis de datos", wk:"S61–62",
    lesson:`<p>El <b>análisis de datos</b> es convertir datos crudos en respuestas útiles para tomar decisiones. En ciberseguridad es el corazón del trabajo defensivo: los ataques dejan rastros en los datos, y alguien tiene que encontrarlos.</p>
<p>Todo análisis sigue un ciclo:</p>
<ol><li><b>Preguntar:</b> definir una pregunta clara. Por ejemplo: «¿desde qué países recibimos más intentos de acceso esta semana?».</li><li><b>Recolectar:</b> obtener los datos (logs, bases de datos, archivos CSV).</li><li><b>Limpiar:</b> corregir errores, duplicados y datos faltantes.</li><li><b>Analizar:</b> calcular, agrupar, comparar y buscar patrones.</li><li><b>Comunicar:</b> mostrar el resultado con gráficos y conclusiones que otros entiendan.</li></ol>
<p>Hay dos grandes tipos de datos. Los <b>estructurados</b> tienen filas y columnas, como una hoja de cálculo. Los <b>no estructurados</b> son texto libre, imágenes o correos. Los logs están en el medio: tienen un formato, pero hay que procesarlos para convertirlos en tabla.</p>
<p>Y los datos tienen tipos: <b>numéricos</b> (bytes enviados, intentos), <b>categóricos</b> (país, protocolo, usuario) y <b>de fecha y hora</b>, que en seguridad son fundamentales porque permiten reconstruir la línea de tiempo de un incidente.</p>`,
    practice:`Elige un conjunto de datos que tengas a mano (tus notas del colegio, tus gastos o tu tiempo de pantalla). Escribe 3 preguntas que podrías responder con esos datos y qué tipo de dato es cada columna.`,
    bank:[
      ["¿Cuál es el primer paso del ciclo de análisis de datos?","Definir una pregunta clara","Hacer gráficos","Comprar software","Borrar datos","Sin pregunta, el análisis no tiene rumbo."],
      ["Una tabla con filas y columnas es un dato...","Estructurado","No estructurado","Cifrado","Binario","Como una hoja de cálculo."],
      ["El texto libre de correos es un dato...","No estructurado","Estructurado","Numérico","Categórico","No tiene columnas fijas."],
      ["El país de origen de una conexión es un dato...","Categórico","Numérico continuo","De fecha","Booleano siempre","Toma valores de un conjunto de categorías."],
      ["¿Por qué las fechas son tan importantes en seguridad?","Permiten reconstruir la línea de tiempo de un incidente","No lo son","Por estética","Para ordenar archivos","El cuándo es clave en una investigación."],
      ["¿Qué paso consiste en corregir duplicados y datos faltantes?","Limpiar","Comunicar","Preguntar","Recolectar","La limpieza suele ser la parte más larga."],
      ["El último paso del ciclo es...","Comunicar los resultados","Recolectar","Limpiar","Borrar los datos","Un análisis que nadie entiende no sirve."],
      ["Los bytes enviados por una conexión son un dato...","Numérico","Categórico","De texto libre","De fecha","Se puede sumar y promediar."],
      ["¿Qué formato de archivo es muy común para datos tabulares?","CSV","MP3","PNG","EXE","Valores separados por comas."],
      ["En ciberseguridad, ¿dónde suelen estar los rastros de un ataque?","En los datos: logs, tráfico y eventos","En el monitor","En el teclado","En ningún lado","Por eso se analizan los datos."]],
    cards:[["Ciclo del análisis de datos","Preguntar, recolectar, limpiar, analizar y comunicar."],["Dato categórico","Toma valores de un grupo de categorías (país, protocolo)."]]},
  { t:"Estadística para analistas", wk:"S63–64",
    lesson:`<p>No necesitas ser matemático, pero sí dominar unas pocas medidas. Imagina los intentos fallidos de inicio de sesión por día durante una semana: <code>3, 4, 2, 5, 3, 4, 95</code>.</p>
<ul><li><b>Media (promedio):</b> suma entre cantidad. Aquí da unos 16,6.</li><li><b>Mediana:</b> el valor del medio al ordenar. Aquí es 4.</li><li><b>Moda:</b> el valor más repetido. Aquí hay dos: 3 y 4.</li></ul>
<p>¿Ves el problema? Ese 95 arrastra la media hacia arriba, mientras la mediana sigue mostrando un día normal. Ese 95 es un <b>valor atípico</b> (outlier), y en seguridad los valores atípicos suelen ser justo lo que buscamos: el día del ataque.</p>
<p>La <b>desviación estándar</b> mide qué tan dispersos están los datos alrededor de la media. Si casi todos los días tienen entre 2 y 5 fallos, la desviación es pequeña, y cualquier valor muy alejado llama la atención.</p>
<pre><code>import statistics as st
datos = [3, 4, 2, 5, 3, 4, 95]
print(st.mean(datos), st.median(datos))
print(st.stdev(datos))</code></pre>
<p>Los <b>percentiles</b> también ayudan: el percentil 95 es el valor por debajo del cual está el 95 % de los datos. Muchos equipos de seguridad alertan cuando algo supera el percentil 99 de lo habitual.</p>
<p>Y una advertencia clásica: <b>correlación no es causalidad</b>. Que dos cosas suban juntas no significa que una cause la otra.</p>`,
    practice:`Con los datos [12, 15, 11, 14, 13, 16, 12, 88, 14, 13] calcula a mano y luego con Python la media, la mediana y la desviación estándar. ¿Cuál es el atípico y cómo cambia la media si lo quitas?`,
    bank:[
      ["¿Qué medida resiste mejor los valores atípicos?","La mediana","La media","La suma","El máximo","El valor del medio no se deja arrastrar."],
      ["¿Cuál es la mediana de 3, 1, 2?","2","1","3","6","Ordenados: 1, 2, 3; el del medio es 2."],
      ["La moda es...","El valor que más se repite","El promedio","El valor más alto","El del medio","Puede haber más de una moda."],
      ["¿Qué es un valor atípico (outlier)?","Un valor muy alejado del resto","El promedio","Un dato borrado","Un error siempre","En seguridad puede indicar un ataque."],
      ["La desviación estándar mide...","Qué tan dispersos están los datos","El valor más repetido","La cantidad de datos","El mínimo","Pequeña = datos agrupados."],
      ["El percentil 95 es...","El valor por debajo del cual está el 95 % de los datos","El 95 % de la media","El máximo","El 95.º dato","Útil para definir umbrales."],
      ["¿Cuál es la media de 2, 4, 6?","4","6","12","3","(2+4+6)/3 = 4."],
      ["'Correlación no es causalidad' significa...","Que dos cosas suban juntas no prueba que una cause la otra","Que nunca hay relación","Que la media miente","Que los datos son falsos","Hay que buscar evidencia adicional."],
      ["¿Qué módulo de Python trae media, mediana y desviación?","statistics","random","socket","hashlib","Viene incluido en Python."],
      ["Si un día hay 95 fallos y lo normal es 3 a 5, un analista...","Investiga ese día como posible ataque","Lo ignora","Borra el dato","Cambia la media a mano","Lo atípico merece atención."]],
    cards:[["Media vs mediana","La mediana resiste los atípicos; la media se deja arrastrar."],["Desviación estándar","Mide la dispersión de los datos alrededor de la media."]]},
  { t:"Python con pandas", wk:"S65–66",
    lesson:`<p><b>pandas</b> es la librería de Python más usada para analizar datos. Su pieza central es el <b>DataFrame</b>: una tabla con filas y columnas, como una hoja de cálculo pero programable.</p>
<pre><code>import pandas as pd
df = pd.read_csv("accesos.csv")
df.head()          # primeras 5 filas
df.shape           # (filas, columnas)
df.info()          # tipos de cada columna</code></pre>
<p><b>Filtrar</b> es quedarte con las filas que cumplen una condición:</p>
<pre><code>fallos = df[df["resultado"] == "fallo"]
nocturnos = df[df["hora"] &lt; 6]</code></pre>
<p><b>Agrupar</b> es la operación estrella: contar o sumar por categoría.</p>
<pre><code>df["ip"].value_counts().head(10)        # top 10 IPs
df.groupby("pais")["bytes"].sum()       # bytes por país
df.groupby("usuario")["resultado"].count()</code></pre>
<p>Con unas pocas líneas respondes lo que a mano tomaría horas: qué IPs atacan más, qué usuarios fallan más, qué países generan más tráfico. Es exactamente lo que hiciste con <code>grep | sort | uniq -c</code> en el Nivel 2, pero con superpoderes.</p>
<p>Para practicar sin instalar nada puedes usar Google Colab o Kaggle Notebooks, que funcionan en el navegador.</p>`,
    practice:`En Google Colab, crea un DataFrame con 20 filas inventadas de accesos (ip, usuario, hora, resultado). Encuentra las 3 IPs con más fallos, el usuario con más intentos y cuántos accesos hubo de madrugada.`,
    bank:[
      ["¿Qué es un DataFrame en pandas?","Una tabla de filas y columnas","Un gráfico","Un virus","Una contraseña","La estructura central de pandas."],
      ["¿Qué hace pd.read_csv('datos.csv')?","Carga un archivo CSV en un DataFrame","Borra el archivo","Crea un gráfico","Cifra el archivo","Es la forma más común de cargar datos."],
      ["¿Qué muestra df.head()?","Las primeras filas","Las últimas filas","Solo los títulos","Un gráfico","Por defecto, 5 filas."],
      ["¿Qué hace df[df['resultado'] == 'fallo']?","Filtra las filas donde el resultado es fallo","Borra los fallos","Cuenta columnas","Ordena todo","Filtrado booleano."],
      ["¿Qué hace df['ip'].value_counts()?","Cuenta cuántas veces aparece cada IP","Borra IPs","Ordena por fecha","Suma bytes","Equivale a sort | uniq -c."],
      ["Para sumar bytes por país se usa...","df.groupby('pais')['bytes'].sum()","df.sum('pais')","df.head('pais')","df.drop('pais')","groupby agrupa y luego se calcula."],
      ["¿Qué devuelve df.shape?","(número de filas, número de columnas)","El tipo de archivo","La primera fila","Un gráfico","Tamaño de la tabla."],
      ["¿Dónde puedes practicar pandas sin instalar nada?","Google Colab o Kaggle Notebooks","Solo en servidores pagos","En la calculadora","En ningún lado","Funcionan en el navegador."],
      ["¿Qué muestra df.info()?","Columnas, tipos de dato y valores no nulos","Solo el título","El gráfico","Las contraseñas","Primer vistazo a la estructura."],
      ["El equivalente en pandas de grep | sort | uniq -c es...","Filtrar y luego value_counts()","df.head()","df.shape","pd.read_csv()","Misma idea, más poder."]],
    cards:[["df.groupby('col')","Agrupa filas por categoría para contar, sumar o promediar."],["value_counts()","Cuenta cuántas veces aparece cada valor de una columna."]]},
  { t:"Limpieza de datos", wk:"S67–68",
    lesson:`<p>Los datos reales vienen sucios. Los analistas dicen que hasta el 80 % del tiempo se va en limpiar. Problemas típicos:</p>
<ul><li><b>Valores faltantes:</b> celdas vacías (en pandas aparecen como NaN).</li><li><b>Duplicados:</b> el mismo evento registrado dos veces.</li><li><b>Formatos mezclados:</b> fechas como «27/11/2026» y «2026-11-27» en la misma columna.</li><li><b>Inconsistencias:</b> «Santo Domingo», «santo domingo» y «Sto. Dgo.».</li><li><b>Tipos incorrectos:</b> números guardados como texto.</li></ul>
<pre><code>df.isna().sum()                    # faltantes por columna
df = df.drop_duplicates()          # quitar duplicados
df["fecha"] = pd.to_datetime(df["fecha"])
df["ciudad"] = df["ciudad"].str.lower().str.strip()
df["bytes"] = pd.to_numeric(df["bytes"], errors="coerce")</code></pre>
<p>Con los faltantes hay que decidir: <b>eliminar</b> esas filas, <b>rellenar</b> con un valor razonable (como la mediana) o <b>dejarlos</b> marcados. La decisión depende de la pregunta, y siempre se documenta.</p>
<p>Un consejo de oro: <b>nunca modifiques el archivo original</b>. Trabaja sobre una copia y guarda los pasos de limpieza en tu código. Así cualquiera puede repetir tu análisis y llegar al mismo resultado. En una investigación de seguridad, alterar los datos originales puede invalidar la evidencia.</p>`,
    practice:`Crea un CSV con 15 filas que tenga a propósito 2 duplicados, 3 celdas vacías, fechas en dos formatos y nombres de ciudades escritos de formas distintas. Luego límpialo con pandas y explica cada decisión.`,
    bank:[
      ["¿Cómo aparecen los valores faltantes en pandas?","NaN","0 siempre","'vacío'","-1","Not a Number."],
      ["¿Qué hace df.drop_duplicates()?","Elimina filas repetidas","Borra todo","Duplica el DataFrame","Ordena","Quita registros duplicados."],
      ["¿Para qué sirve pd.to_datetime()?","Convertir texto a fechas reales","Borrar fechas","Crear gráficos","Contar filas","Permite ordenar y filtrar por tiempo."],
      ["¿Qué hace df.isna().sum()?","Cuenta los valores faltantes por columna","Suma todos los números","Borra faltantes","Cuenta filas","Primer diagnóstico de calidad."],
      ["'Santo Domingo' y 'santo domingo ' se igualan con...","str.lower() y str.strip()","drop_duplicates()","head()","shape","Minúsculas y sin espacios extra."],
      ["¿Por qué no modificar el archivo original?","Para poder repetir el análisis y conservar la evidencia","Porque es lento","No importa","Porque pandas no lo permite","Se trabaja sobre copias."],
      ["Rellenar faltantes con la mediana es una opción porque...","Es un valor representativo que resiste atípicos","Es siempre correcto","Es el máximo","Es 0","Pero debe documentarse."],
      ["¿Qué hace errors='coerce' en pd.to_numeric?","Convierte en NaN lo que no se puede convertir","Detiene el programa","Borra la columna","Convierte en texto","Evita que un dato malo rompa todo."],
      ["Aproximadamente, ¿qué parte del tiempo de un analista se va en limpiar datos?","La mayor parte (hasta un 80 %)","Nada","1 %","Solo al final","Por eso es una habilidad clave."],
      ["Un mismo evento registrado dos veces es un problema de...","Duplicados","Formato de fecha","Tipos","Gráficos","Infla los conteos."]],
    cards:[["NaN","Valor faltante en pandas."],["Regla de oro de la limpieza","No tocar el original; documentar cada paso en código."]]},
  { t:"Visualización de datos", wk:"S69–70",
    lesson:`<p>Un buen gráfico comunica en segundos lo que una tabla tarda minutos en explicar. Pero hay que elegir el gráfico correcto:</p>
<ul><li><b>Líneas:</b> cambios en el tiempo, como intentos de acceso por hora.</li><li><b>Barras:</b> comparar categorías, como el top 10 de IPs atacantes.</li><li><b>Histograma:</b> cómo se distribuyen los valores, como el tamaño de las conexiones.</li><li><b>Dispersión:</b> relación entre dos números, como duración contra bytes enviados.</li><li><b>Mapa de calor:</b> intensidad en dos dimensiones, como actividad por día y hora.</li></ul>
<pre><code>import matplotlib.pyplot as plt
df.groupby("hora")["ip"].count().plot(kind="line")
plt.title("Intentos de acceso por hora")
plt.xlabel("Hora"); plt.ylabel("Intentos")
plt.show()</code></pre>
<p>Reglas para gráficos honestos: el eje de las barras empieza en cero, cada gráfico tiene título y ejes con nombre y unidades, y se evita el 3D y los colores sin significado. Un gráfico mal hecho puede engañar aunque los números sean correctos.</p>
<p>En los SOC, los gráficos viven en <b>dashboards</b> (tableros) que se actualizan solos. Un pico en la línea de «inicios de sesión fallidos» a las 3 de la mañana es la clase de cosa que un analista detecta de un vistazo.</p>`,
    practice:`Con el DataFrame de la unidad anterior, crea un gráfico de líneas de accesos por hora y uno de barras con el top 5 de usuarios. Escribe dos frases explicando qué muestra cada uno.`,
    bank:[
      ["Para mostrar cambios en el tiempo se usa un gráfico de...","Líneas","Pastel","Dispersión siempre","Ninguno","El eje X es el tiempo."],
      ["Para comparar categorías, como el top 10 de IPs, conviene...","Barras","Líneas","Histograma","Mapa","Barras ordenadas se leen fácil."],
      ["Un histograma muestra...","Cómo se distribuyen los valores de una variable","Una línea de tiempo","Un mapa","Una contraseña","Agrupa valores en rangos."],
      ["Para ver la relación entre dos variables numéricas se usa...","Dispersión","Pastel","Barras apiladas","Texto","Cada punto es una observación."],
      ["¿Por qué el eje de un gráfico de barras debe empezar en cero?","Para no exagerar las diferencias","Por moda","No importa","Para que sea 3D","Si no, el tamaño de las barras engaña."],
      ["Un mapa de calor de día por hora sirve para...","Ver en qué momentos hay más actividad","Cifrar datos","Contar filas","Nada","Patrones de horario saltan a la vista."],
      ["¿Qué librería de Python se usa mucho para gráficos?","matplotlib","hashlib","socket","os","También seaborn y plotly."],
      ["¿Qué debe tener todo gráfico?","Título y ejes con nombre y unidades","Muchos colores","Efecto 3D","Animación","Sin contexto, nadie lo entiende."],
      ["¿Qué es un dashboard?","Un tablero con varios gráficos que se actualizan","Un tipo de virus","Un archivo CSV","Un firewall","Muy usado en los SOC."],
      ["Un pico de fallos a las 3 a. m. en el gráfico de líneas sugiere...","Posible actividad sospechosa a investigar","Que el gráfico está mal siempre","Nada","Un apagón","Fuera del horario normal."]],
    cards:[["¿Qué gráfico para el tiempo?","Gráfico de líneas."],["Regla de las barras","El eje empieza en cero para no exagerar diferencias."]]},
  { t:"Detección de anomalías: proyecto final", wk:"S71–72",
    lesson:`<p>Llegamos al punto donde todo se une. La <b>detección de anomalías</b> consiste en aprender cómo luce lo normal y alertar cuando algo se sale de ahí. Primero se construye una <b>línea base</b>: por ejemplo, cuántos inicios de sesión tiene cada usuario por hora en un mes normal.</p>
<p>Una técnica sencilla y poderosa es el <b>puntaje z</b> (z-score): cuántas desviaciones estándar se aleja un valor de la media.</p>
<pre><code>media = df["intentos"].mean()
desv = df["intentos"].std()
df["z"] = (df["intentos"] - media) / desv
anomalias = df[df["z"].abs() &gt; 3]</code></pre>
<p>Un valor con z mayor que 3 es muy raro en datos normales, así que merece revisión. Otras señales que se buscan: <b>viajes imposibles</b> (la misma cuenta inicia sesión en Nagua y en otro continente con 10 minutos de diferencia), accesos fuera de horario, o un usuario que de repente descarga cien veces más datos que de costumbre.</p>
<p>Más adelante podrás usar <b>aprendizaje automático</b> (machine learning), con algoritmos como Isolation Forest, que aprenden solos qué es normal. Pero la base siempre es la que viste aquí: datos limpios, buena estadística y una pregunta clara.</p>
<p><b>Proyecto final:</b> vas a analizar un log de accesos de principio a fin: limpiar, calcular la línea base, detectar anomalías, graficar y escribir un informe corto con hallazgos y recomendaciones. Ese informe es una pieza excelente para tu portafolio.</p>`,
    practice:`Proyecto final: genera con Python un log de 2000 accesos (con random) e inserta a propósito 3 anomalías. Usa pandas para encontrarlas con z-score, grafica los resultados y escribe un informe de una página. Súbelo a tu portafolio.`,
    bank:[
      ["¿Qué es una línea base en detección de anomalías?","La descripción de cómo luce el comportamiento normal","El primer dato","Un tipo de gráfico","Un virus","Sin línea base no sabes qué es raro."],
      ["El puntaje z mide...","Cuántas desviaciones estándar se aleja un valor de la media","El valor máximo","La cantidad de filas","La mediana","z = (valor − media) / desviación."],
      ["Un valor con z = 4 es...","Muy inusual y merece revisión","Totalmente normal","El promedio","Imposible","Más de 3 desviaciones es raro."],
      ["¿Qué es un 'viaje imposible'?","La misma cuenta iniciando sesión en lugares muy lejanos en poco tiempo","Un vuelo cancelado","Un error de GPS","Un tipo de VPN","Señal típica de cuenta comprometida."],
      ["Isolation Forest es...","Un algoritmo de machine learning para detectar anomalías","Un bosque real","Un firewall","Un antivirus","Aísla los puntos raros."],
      ["¿Cuál es la fórmula del z-score?","(valor − media) / desviación estándar","valor × media","media / valor","valor − mediana","Estandariza los valores."],
      ["Un usuario que descarga 100 veces más datos de lo normal podría indicar...","Robo de información (exfiltración)","Nada","Un error del monitor","Mejor internet","Se investiga."],
      ["¿Por qué la limpieza de datos importa para detectar anomalías?","Datos sucios generan falsas alarmas o esconden ataques","No importa","Solo por estética","Para que el archivo pese menos","Basura entra, basura sale."],
      ["El objetivo del informe final de un análisis es...","Comunicar hallazgos y recomendaciones claras","Mostrar mucho código","Ser lo más largo posible","Ocultar resultados","Que alguien pueda actuar."],
      ["¿Qué combina la detección de anomalías?","Datos limpios, estadística y una pregunta clara","Solo suerte","Solo gráficos bonitos","Solo hardware","La base de todo análisis de seguridad."]],
    cards:[["z-score","(valor − media) / desviación; |z| > 3 suele ser anómalo."],["Viaje imposible","Inicios de sesión de una misma cuenta en lugares lejanos en poco tiempo."]]}
  ]}
];
const NEW_CERTS=[
 {lv:"Nivel 5", items:[
  ["CS50 de Harvard","Curso gratuito de introducción a la informática, con algoritmos y estructuras de datos.","https://cs50.harvard.edu"],
  ["HackerRank","Retos de programación por temas: arreglos, pilas, árboles, grafos.","https://www.hackerrank.com"],
  ["LeetCode","Problemas de algoritmos que se usan en entrevistas de trabajo.","https://leetcode.com"]]},
 {lv:"Nivel 6", items:[
  ["Kaggle Learn","Microcursos gratuitos de Python, pandas y visualización con práctica en el navegador.","https://www.kaggle.com/learn"],
  ["Google Data Analytics Certificate","Programa en línea de análisis de datos de principio a fin.","https://grow.google/certificates/data-analytics/"],
  ["Blue Team Labs Online","Retos defensivos de análisis de logs e investigación.","https://blueteamlabs.online"]]}
];
