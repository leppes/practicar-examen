# Ruta Rosa

Página para estudiar el examen teórico de la licencia Clase B en Chile.

- **Resumen** en 16 temas, con la página del libro oficial en cada parte.
- **351 preguntas** (270 escritas y 81 de señales), cada una vinculada a la línea del resumen que la responde.
- **Simulacro** con el formato del examen: 35 preguntas, 3 valen doble, 38 puntos, 33 para aprobar, 45 minutos.
- **Las que falló en el examen**: las 6 que le salieron, reconstruidas de memoria, y otras parecidas. Son las que llevan `ex` en `js/preguntas.js`.
- **Repaso** de lo que falles, con esa parte del resumen al lado para volver a leerla.

## Subirla a GitHub Pages

1. Crea un repositorio en GitHub.
2. Sube `index.html` y las carpetas `css` y `js`.
3. En el repositorio, entra a **Settings → Pages**. En *Source* elige **Deploy from a branch**, rama `main`, carpeta `/ (root)`, y guarda.
4. En un par de minutos queda en `https://TU-USUARIO.github.io/NOMBRE-DEL-REPO/`.

No hay que instalar ni compilar nada. También funciona abriendo `index.html` con doble clic.

## Dónde se guarda el avance

En la base de datos del navegador (IndexedDB), solo en ese dispositivo. Para pasarlo a otro, usa **Repaso → Exportar mi avance** y luego **Importar un avance** allá.

## Cambiar el contenido

- `js/resumen.js`: el resumen.
- `js/preguntas.js`: las preguntas. Cada una indica el bloque del resumen y un texto que aparezca en la línea que la responde. Agrega las nuevas al final de su bloque, porque el avance guardado depende del orden.
- `js/senales.js`: las señales, dibujadas en SVG.

## Fuente

Las preguntas son propias, escritas a partir del [Libro para la Conducción en Chile, Clase B](https://mejoresconductores.conaset.cl/assets/data/pdf/B-ESP/Libro_para_la_conduccion_en_Chile_Clase_B_27-02-2026.pdf) (CONASET, 27 de febrero de 2026). Las preguntas reales del examen no son públicas. Esta página es independiente de CONASET.
