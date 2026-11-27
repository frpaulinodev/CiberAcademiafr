# CiberAcademia FRPROGRAMITY

Academia personal de ciberseguridad, estructuras de datos y análisis de datos: 7 niveles, 42 unidades, clases con voz y pizarra animada, unas 420 preguntas, parciales y finales, 15 laboratorios en una terminal simulada, repaso espaciado, rutas profesionales, glosario, horario personalizable con alarmas, insignias y diplomas.

Desarrollado por **FRPROGRAMITY** · Christopher Pinales · Nagua, República Dominicana.

## Publicar en GitHub Pages

1. Crea un repositorio nuevo en GitHub, por ejemplo `ciberacademia`.
2. Sube **todo el contenido de esta carpeta** a la raíz del repositorio: `index.html`, `.nojekyll`, `build.sh`, `README.md` y la carpeta `src/`.
   - Desde la web: botón **Add file → Upload files** y arrastra los archivos.
   - Desde la terminal:
     ```bash
     git init
     git add .
     git commit -m "CiberAcademia FRPROGRAMITY"
     git branch -M main
     git remote add origin https://github.com/TU_USUARIO/ciberacademia.git
     git push -u origin main
     ```
3. En el repositorio ve a **Settings → Pages**.
4. En **Source** elige **Deploy from a branch**, rama `main`, carpeta `/ (root)`, y pulsa **Save**.
5. Espera 1 o 2 minutos. Tu academia quedará en `https://TU_USUARIO.github.io/ciberacademia/`.

## Qué funciona fuera de Claude

| Función | En GitHub Pages |
|---|---|
| Clases, pizarra animada, prácticas, quizzes, parciales y finales | ✅ |
| Laboratorios, repaso, glosario, carrera, horario, insignias y diplomas | ✅ |
| Voz de las clases | ✅ con la voz del navegador (Chrome y Edge suenan mejor) |
| Descargar el calendario con alarmas (.ics) | ✅ |
| Progreso guardado | ⚠️ Solo en ese navegador y dispositivo |
| Tutor IA y simuladores de entrevista e incidentes | ❌ Solo funcionan dentro de Claude |
| Instalar como app de escritorio y avisos del sistema | ❌ Solo con la app de escritorio de Claude |

Si borras los datos del navegador, se borra el progreso. Para no perderlo, usa siempre el mismo navegador.

## Editar el contenido

El archivo `index.html` se genera uniendo las piezas de `src/`:

| Archivo | Qué contiene |
|---|---|
| `head.html` | Título, fuentes, estilos (colores, modo oscuro) y estructura |
| `content.js` | Niveles 1–4, certificaciones y laboratorios 1–8 |
| `bank14.js` | Bancos de preguntas extra de los niveles 1–4 |
| `deep14.js` | Partes de profundización de las clases 1–4 |
| `levels56.js` | Niveles 5 y 6 (estructuras de datos y análisis de datos) |
| `level7.js` | Nivel 7 (especialización profesional) |
| `merge.js` | Une el contenido y elige preguntas al azar |
| `app.js` | Motor: guardado, reglas, inicio, curso, clase con voz y pizarra, exámenes, laboratorio |
| `diag56.js` | Dibujos de la pizarra de los niveles 5 y 6 |
| `term.js` | Terminal simulada (comandos básicos) |
| `labs2.js` | Laboratorios 9–15 y comandos extra |
| `extras.js` | Diagnóstico, carrera, glosario, racha, insignias y diplomas |
| `sched.js` | Mi horario y calendario |
| `desk.js` | App de escritorio (solo dentro de Claude) |
| `app2.js` | Repaso, tutor, portafolio, certificaciones, legal y arranque |

Después de editar, ejecuta:

```bash
bash build.sh
```

y vuelve a subir `index.html`.

## Avisos legales

La app incluye su política de privacidad, términos de uso y créditos en la sección **Legal**. Los laboratorios son simulaciones que corren solo en el navegador y no se conectan a ningún sistema real. Usa lo aprendido solo en sistemas propios o con permiso por escrito (Ley 53-07 de República Dominicana).

© 2026 FRPROGRAMITY · Christopher Pinales. Todos los derechos reservados.
