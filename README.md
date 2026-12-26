# Rumbo a la Licencia

Juego en español para estudiar el examen escrito de la licencia de conducir de Indiana (BMV).

**Abrir:** https://yoan231291-sketch.github.io/rumbo-a-la-licencia/

- 39 lecciones cortas: 67 preguntas de señales y 106 de reglas
- Repaso espaciado, reto de un minuto y lista de las que más cuestan
- Examen de práctica completo (16 señales + 34 reglas) y corto; pide 80% en cada parte
- Práctica del BMV: los 16 temas del [examen de muestra oficial](https://www.in.gov/dA/4122bd18c8/practice-knowledge-exam.pdf?language_id=1), en español y con palabras propias
- Voz en español e inglés, con pausa para pensar antes de las respuestas; se eligen pausa, velocidad y voz
- Galería de señales y modo manos libres
- Funciona sin internet después de abrirla una vez. El progreso se guarda solo en el teléfono

Las preguntas son propias, escritas a partir del [Indiana Driver's Manual](https://www.in.gov/bmv/licenses-permits-ids/files/drivers-manual.pdf). No son las preguntas oficiales, que el BMV no publica. El total de 50 es el que citan guías de estudio, no un dato oficial. Este proyecto no pertenece al BMV.

## Archivos

Sin compilación ni dependencias: basta con servir la carpeta.

- `senales.js`: dibujos SVG de señales y escenas
- `preguntas.js`: unidades y preguntas, con la página del manual de cada una
- `app.js`, `estilos.css`, `index.html`: la aplicación
- `sw.js`: copia para usarla sin internet
