# Sanvi Aprende 3.0

Plataforma interactiva de Educación para el Trabajo para secundaria. El estudiante aprende a calcular costos, precios de venta y presupuestos con ejemplos de emprendimientos de Jauja. El docente puede asignar actividades, revisar el progreso y registrar evidencias de prueba.

**Para probar el sitio**, abre `index.html` en un navegador actual y selecciona **Acceso de prueba → Estudiante**. El archivo incluye las ilustraciones, los estilos y el código. Se puede abrir sin instalar dependencias ni iniciar un servidor.

> **Uso de demostración.** Usa datos ficticios y una contraseña de prueba. Las cuentas, los resultados y los adjuntos se guardan en el navegador de cada visitante. Para ensayar la interacción entre estudiante y docente, cambia de perfil en el mismo navegador y en la misma dirección.

## Subir a GitHub

1. Descomprime el paquete. Abre la carpeta donde veas `index.html`, `README.md` y `src/` juntos.
2. Crea un repositorio vacío. Puedes usar el nombre `sanvi-aprende-3-0`. El paquete ya incluye su propio README y su archivo de exclusiones.
3. En la opción de carga de archivos de GitHub, arrastra **el contenido** de esa carpeta, incluida la carpeta `src/` completa. Conserva los archivos que empiezan por punto si tu explorador los muestra. Evita subir el ZIP o añadir una carpeta contenedora.
4. Comprueba que `index.html` queda en la raíz del repositorio y confirma los cambios en la rama `main`.

Si utilizas Git desde una terminal, abre la carpeta descomprimida y sustituye `TU_USUARIO` y el nombre del repositorio por los tuyos. Ejecuta esta alternativa para un repositorio remoto vacío.

```sh
git init -b main
git add .
git status --short
git commit -m "Versión inicial de Sanvi Aprende 3.0"
git remote add origin https://github.com/TU_USUARIO/sanvi-aprende-3-0.git
git push -u origin main
```

## Publicar con GitHub Pages

1. Abre **Settings → Pages** en el repositorio.
2. En **Build and deployment**, selecciona **Deploy from a branch**.
3. Elige la rama `main` y la carpeta `/(root)`. Guarda con **Save**. Si tu rama tiene otro nombre, elige la que contiene la página de inicio.
4. Cuando termine el despliegue, abre el enlace que muestra Pages. Verifica **Acceso de prueba → Estudiante → Costos de producción → Continuar** y revisa que se vean las ilustraciones.

El contenido publicado puede ser visible en Internet. Mantén los registros escolares, las credenciales y las evidencias de estudiantes fuera del repositorio.

Guías de GitHub · [Subir archivos](https://docs.github.com/es/repositories/working-with-files/managing-files/adding-a-file-to-a-repository) · [Configurar GitHub Pages](https://docs.github.com/es/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## Editar y comprobar

| Ruta | Función |
| --- | --- |
| `index.html` | Página lista para abrir y publicar. Se regenera desde las fuentes. |
| `src/plantilla.html` | Estructura del documento, idioma, enlace para saltar al contenido y contenedores. |
| `src/sanvi.css`, `src/interior.css`, `src/adaptacion.css` | Estilos, pantallas interiores, ajustes para diferentes anchos y opciones visuales. |
| `src/ilustraciones.png` | Ilustraciones integradas en la página al generar el HTML. |
| `src/datos.js` | Contenidos, datos de demostración y preguntas. |
| `src/base.js`, `src/acceso.js`, `src/aula.js` | Funciones comunes, acceso y recorrido de aprendizaje. |
| `src/docente.js`, `src/archivos.js`, `src/acciones.js` | Gestión docente, evidencias, exportación y acciones de la interfaz. |
| `build.mjs`, `verify.mjs`, `package.json` | Generación del sitio y comprobaciones con Node.js. |

Edita los archivos de `src/`. Los cambios hechos solo en el HTML de la raíz se sobrescriben al regenerarlo. Usa Node.js 22 o posterior desde la raíz del proyecto. Todos los módulos que usan estos comandos están incluidos en Node.js.

```sh
node build.mjs
node build.mjs --check
node verify.mjs
```

También puedes usar `npm run build` y `npm test`. La opción `--check` comprueba que la página coincide con las fuentes sin editarla. Cuando termines, guarda en el mismo cambio las fuentes y el nuevo `index.html`. Pages sirve la versión generada que está en la raíz.

## Recorrido por los cinco perfiles

1. Selecciona **Acceso de prueba** y entra como **Estudiante** para revisar los módulos de costos de producción, precio de venta y presupuesto. Puedes usar el menú de la cuenta para cambiar de perfil de prueba.
2. En **Costos de producción**, pulsa **Continuar**. Alterna entre **Contenido**, **Ejemplo** y **Actividad**. El primer módulo tiene 5 unidades y 18 lecciones. Los módulos de precio y presupuesto ofrecen recorridos específicos de ese temario.
3. En la práctica de costos, pide una pista y luego la segunda. Selecciona una alternativa y pulsa **Enviar respuesta**. Cada acierto vale 10 puntos o 8 si consultaste una o dos pistas. Los errores y las preguntas sin enviar valen cero. El contador muestra tiempo transcurrido y no limita la práctica.
4. Al terminar, compara los errores con las respuestas esperadas. Pulsa **Reintentar** y consulta el historial en **Mis resultados**. El avance de cada módulo toma en cuenta las lecciones revisadas y las entregas completadas.
5. Como **Docente**, crea una actividad en **Asignar actividades**. Elige la sección 4.º B para que la vea el estudiante de prueba. Configura fecha y hora de Perú. Agrega preguntas propias o selecciona una del banco, revisa el contenido y publica. Cambia de perfil en ese mismo navegador y abre **Notificaciones**.
6. En el panel del docente, abre **Evidencias de pruebas**. Adjunta una captura, un PDF o un MP4 y registra prueba, responsable, fecha, estado y observaciones. Descarga copias de los archivos que necesites conservar. El registro comienza vacío.
7. **Tutor** permite consultar historial, alertas y observaciones. **Coordinador** compara secciones de EPT y exporta a Excel o a PDF mediante el cuadro de impresión. **Administrador** crea, edita o desactiva cuentas de prueba personales y cambia roles. Los perfiles de demostración están predefinidos.

## Las 18 historias de usuario

| Historia | Pantalla o función | Cobertura en esta versión |
| --- | --- | --- |
| HU01 | Registrarse y recuperar contraseña | Correo único local, mínimo de ocho caracteres y código de recuperación. Sin envío de correo. |
| HU02 | Iniciar sesión | Validación y acceso por rol dentro del prototipo. |
| HU03 | Mis actividades | Tareas asignadas, fechas y estado de entrega. |
| HU04 | Cuestionario | Corrección, explicación, puntaje y resultado calculado. |
| HU05 | Mi progreso | Avance, actividad en siete días e insignias. |
| HU06 | Recomendaciones | Orientación por errores con reglas. Sin conexión a IA. |
| HU07 | Asignar actividades | Edición, plazo, borrador automático y vista previa. |
| HU08 | Selección de sección | Filtro por sección y notificación interna en el mismo navegador. |
| HU09 | Revisar progreso | Tabla y gráficos por curso, sección y periodo. |
| HU10 | Alertas académicas | Promedio de intentos inferior al 60 %. No se asigna riesgo sin datos. |
| HU11 | Banco de preguntas | Selección, adaptación y creación manual. Sin IA generativa. |
| HU12 | Seguimiento tutorial | Historial del estudiante y notas de seguimiento. |
| HU13 | Reporte institucional | Comparación por grado, sección y periodo en EPT de secundaria. |
| HU14 | Exportación | Archivo XLSX e impresión para guardar como PDF. |
| HU15 | Gestionar usuarios | Roles y cambios registrados localmente. Sin seguridad multiusuario de servidor. |
| HU16 | Solicitar pista | Dos orientaciones sin señalar la alternativa, con registro por pregunta. |
| HU17 | Resultados | Solo errores y omisiones, respuesta esperada, explicación y reintento independiente. |
| HU18 | A− y A+ | Cinco tamaños, alto contraste, foco visible y voz cuando el navegador la ofrece. |

## Pruebas y accesibilidad

Las pruebas usan datos ficticios y simulan los controles del navegador. Comprueban el registro, el rechazo de correos repetidos, los permisos de los cinco perfiles, el cambio de tamaño y contraste, las lecciones, la asignación por sección, el historial, las alertas, la generación de Excel y la matriz de pruebas.

En el cuestionario de costos se simulan diez respuestas, nueve correctas y una incorrecta. Una respuesta correcta usa dos pistas. El resultado esperado es **88/100**, con un error para revisar y un intento conservado al reintentar.

Antes de emplear el prototipo en una demostración, comprueba en el navegador estos puntos.

- [ ] Recorrer el acceso con Tab y Mayús + Tab, identificar el foco y activar los controles con el teclado.
- [ ] Probar el tamaño de texto, el alto contraste, el zoom al 200 % y una pantalla de móvil.
- [ ] Comprobar las etiquetas, los mensajes y el orden de lectura con un lector de pantalla. La lectura en voz alta depende del navegador y de las voces del dispositivo.
- [ ] Completar una actividad y comprobar el historial tras recargar la página.
- [ ] Adjuntar y descargar una evidencia ficticia, abrir el archivo de Excel e imprimir el reporte en PDF.

## Límites del prototipo

El sitio está construido en HTML, CSS y JavaScript. Los datos se guardan en el almacenamiento local del navegador y en IndexedDB. Cambiar de dispositivo, perfil del navegador o dirección, usar el modo privado o borrar los datos puede dejar los registros fuera de alcance. Descarga las evidencias que necesites conservar.

La recuperación de cuenta usa el código que se entrega durante el registro. Para trabajar con estudiantes reales se necesitan autenticación y autorización en servidor, una base de datos compartida y un servicio de correo. Las recomendaciones se calculan con reglas a partir de los errores y el banco de preguntas se edita manualmente. La aplicación funciona de manera independiente de Bubble.
