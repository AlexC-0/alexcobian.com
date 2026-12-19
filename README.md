# Portfolio de Alex Cobián Benito

Portfolio estático en español e inglés, orientado a desarrollo Salesforce y
Fullstack / Backend. El dominio es <https://alexcobian.com/>.

## Estructura y funcionamiento

- `index.html` contiene la presentación, las 19 fichas en español, los enlaces, las descargas y los metadatos iniciales.
- `app.js` controla el idioma, los metadatos dinámicos, la fotografía, la navegación y la vuelta al inicio.
- `casos.js` abre los recorridos y ejemplos en un diálogo nativo y gestiona sus traducciones y su estado en memoria.
- `styles.css` contiene el diseño adaptable. Los estilos añadidos se limitan a `#proyectos` y `#case-view`.
- `assets/` contiene fotografías y documentos. `assets/casos/` reúne 12 recortes WebP de interfaces reales.
- `vistas/` contiene las tres interfaces industriales adaptadas para consulta sin servidor de aplicaciones.
- `CNAME` conserva el dominio personalizado.

No hay compilación, framework ni dependencias de ejecución instalables. Las
fuentes Sora y Manrope se solicitan a Google Fonts y hay una alternativa sans-serif.
La política CSP mantiene scripts del mismo origen y las fuentes externas existentes.

La presentación mantiene la introducción, competencias, stack, presencia
profesional y proyectos, en ese orden. La paleta de `053c266` utiliza fondo `#cdb188` / `#e2cda8`,
texto `#fff8ef` / `#f5e7d2`, paneles `rgba(98, 69, 45, 0.68)` y acentos
`#f0b46c` / `#8bb48b`. Se conservan también sus degradados, bordes y sombras.
Los componentes nuevos reutilizan estos colores. Los accesos a perfiles y a ambos
CV están disponibles tanto en la presentación como en presencia profesional.

El documento y la raíz CSS declaran `color-scheme: only light`, conforme a la
[indicación de Chrome para evitar la transformación automática de colores](https://developer.chrome.com/blog/auto-dark-theme#how_to_opt-out_of_auto_dark_theme).
No hay un tema oscuro alternativo. Los ajustes forzados y extensiones del navegador
pueden alterar el aspecto. La emulación forzada mediante CDP sigue transformando
los colores en el navegador de prueba incluso con esa declaración.

Las competencias Salesforce se complementan con frontend, backend, bases de datos,
entornos, desarrollo multiplataforma y pruebas. Las nuevas capacidades deben
integrarse con las descripciones pertinentes existentes, conservando su detalle.

El español del HTML es la fuente inicial de las traducciones. Así se evita duplicar
su contenido en JavaScript y se conserva el contenido y las descargas sin scripts.
Para modificar un texto, actualizar el HTML y su clave inglesa en `translations.en`.
Los atributos accesibles usan `data-i18n-aria-label`, `data-i18n-title` y `data-i18n-alt`.
Cada atributo traducible debe incluir su valor inicial en el HTML. Si falta una
traducción se usa el valor español. Si ambos faltan se omite el atributo. Se
conservan valores vacíos intencionados como `alt=""`. Las claves repetidas deben
tener el mismo contenido español.

El selector conserva `portfolio-language` en almacenamiento local cuando está
disponible. Sin preferencia guardada, usa inglés para navegadores configurados en
inglés y español para el resto. Traduce título, descripción y metadatos sociales.
El canonical permanece en el dominio principal. Los robots sin ejecución de
JavaScript reciben los metadatos españoles. No existen datos estructurados.

## Proyectos y fuentes

Los cuatro destacados son sincronización de clientes, presupuestos, incidencias y
compras. A continuación hay tres grupos de cinco fichas cada uno para Salesforce,
Fullstack / Backend y trabajos web anteriores. Cada trabajo aparece una sola vez.
El primer plano de cada ficha presenta el problema y el resultado. Los detalles
reúnen tecnologías, disponibilidad y límites.

La selección de un enlace directo, por ejemplo `#inventario` o `#tarifas`, abre
su grupo. Sin JavaScript quedan abiertos los grupos y siguen disponibles las
descripciones, los detalles, el código, las fuentes y los CV en español.

### Formas de explorar los proyectos

- **Visitar aplicación** abre [PKXpertise](https://pkxpertise.com/) y su ficha conserva el [código](https://github.com/AlexC-0/PKXpertise).
- **Explorar interfaz** abre una copia local de la [web intuitiva](https://github.com/AlexC-0/ProyectoCliente1-Version1-Intuitiva), la [web base desarrollada](https://github.com/AlexC-0/ProyectoCliente1-Version2-WebBaseDesarrollada) o la [web reimaginada](https://github.com/AlexC-0/ProyectoCliente1-Version3-WebReimaginacion) del mismo cliente industrial. Se mantienen la guía y el catálogo, la navegación orbital y las páginas de sistemas, aplicaciones, método y documentación. Cada vista se aísla en un `iframe` con `sandbox="allow-scripts"`. Se excluyen los formularios, el correo, PHP y el almacenamiento. La CSP de cada vista impide conexiones de datos y envíos.
- **Ver funcionamiento** presenta capturas ampliables de validaciones. Se recortaron y, cuando fue necesario, se ocultaron identificadores en las copias. Clientes compara dos fallos diferentes. Compras utiliza varias pruebas, incluida una recepción adicional que obliga a revisar una decisión. Las explicaciones están traducidas y las capturas conservan su idioma.
- **Probar ejemplo** permite cambiar datos ficticios o tomar decisiones y observar una regla acotada en el navegador. Los cálculos y las transiciones son locales. No se conectan a Salesforce, APIs o bases de datos.
- **Ver caso práctico** explica una secuencia documentada de decisiones y resultados. [GR-Inn](https://github.com/AlexC-0/ProyectoTFGAno2GradoSuperiorDAW/blob/main/eco_woods/index.php) conserva su ficha académica y el acceso al código PHP/MySQL.

Se puede retroceder y reiniciar los ejemplos y recorridos. El cambio de idioma
mantiene el paso. Cerrar o pulsar Escape devuelve el foco al control de apertura.
Los controles se crean solo cuando el navegador admite el diálogo. Para actualizar
una demostración, conservar su identificador de ficha y las dos traducciones en
`casos.js`. Al cambiar scripts o estilos hay que actualizar sus versiones de caché.

### Implementación y reglas de referencia

Se contrastaron los README, las implementaciones y las evidencias de las ramas
principales el 18 de diciembre de 2026. Las pruebas citadas de cada aplicación
proceden del repositorio correspondiente.

| Código | Modalidad | Caso y referencia |
| --- | --- | --- |
| [Sincronización de clientes](https://github.com/AlexC-0/sincronizacion-clientes) | Recorrido visual | [Consultar el recibo o recuperar el envío](https://github.com/AlexC-0/sincronizacion-clientes/blob/main/docs/DEMO-V1.md) · [Pantallas](https://github.com/AlexC-0/sincronizacion-clientes/blob/main/docs/evidencias/VALIDACION-DE-PANTALLAS.md) |
| [Oportunidades y presupuestos](https://github.com/AlexC-0/oportunidades-presupuestos-salesforce) | Ejemplo interactivo | [Aprobar, aceptar y aplicar un descuento](https://github.com/AlexC-0/oportunidades-presupuestos-salesforce/blob/main/docs/DEMO.md) |
| [Incidencias y plazos de atención](https://github.com/AlexC-0/gestion-incidencias-sla-salesforce) | Ejemplo interactivo | [Excluir una pausa y detectar un vencimiento](https://github.com/AlexC-0/gestion-incidencias-sla-salesforce/blob/main/docs/FINAL_ACCEPTANCE.md) · [Vencimientos](https://github.com/AlexC-0/gestion-incidencias-sla-salesforce/blob/main/docs/DEADLINES.md) |
| [Compras, recepciones y conciliación](https://github.com/AlexC-0/compras-recepciones-conciliacion) | Recorrido visual | [Justificar diferencias y comprobar el cierre](https://github.com/AlexC-0/compras-recepciones-conciliacion/blob/main/docs/DEMO.md) · [Evidencias](https://github.com/AlexC-0/compras-recepciones-conciliacion/blob/main/docs/EVIDENCE_SHEET.md) |
| [Posventa y garantías](https://github.com/AlexC-0/posventa-garantias-salesforce) | Ejemplo interactivo | [Comparar los límites de la garantía](https://github.com/AlexC-0/posventa-garantias-salesforce/blob/main/docs/ACEPTACION-V1.md) · [Reglas](https://github.com/AlexC-0/posventa-garantias-salesforce/blob/main/docs/GARANTIA.md) |
| [Tarifas de proveedor](https://github.com/AlexC-0/consulta-tarifas-salesforce) | Recorrido visual | [Consultar el histórico sin proveedor](https://github.com/AlexC-0/consulta-tarifas-salesforce/blob/main/docs/FICHA-V1.md) · [Aceptación](https://github.com/AlexC-0/consulta-tarifas-salesforce/blob/main/docs/ACEPTACION-V1.md) |
| [Renovaciones de contratos](https://github.com/AlexC-0/seguimiento-renovaciones-salesforce) | Ejemplo interactivo | [Repetir el lote con la misma fecha](https://github.com/AlexC-0/seguimiento-renovaciones-salesforce/blob/main/docs/CIERRE-V1.md) |
| [Registro de dedicación](https://github.com/AlexC-0/registro-dedicacion-salesforce) | Ejemplo interactivo | [Validar cuartos de hora y totales diarios](https://github.com/AlexC-0/registro-dedicacion-salesforce/blob/main/docs/ACEPTACION.md) |
| [Distribución de leads](https://github.com/AlexC-0/distribucion-seguimiento-leads) | Caso guiado | [Reasignar sin perder las tareas anteriores](https://github.com/AlexC-0/distribucion-seguimiento-leads/blob/main/docs/PROJECT_EVIDENCE.md) |
| [Inventario y reservas](https://github.com/AlexC-0/gestion-inventario-reservas) | Ejemplo interactivo | [Reservar, confirmar y cancelar](https://github.com/AlexC-0/gestion-inventario-reservas/blob/main/docs/ACCEPTANCE.md) · [Modelo](https://github.com/AlexC-0/gestion-inventario-reservas/blob/main/docs/TECHNICAL_PROFILE.md) |
| [Documentos y versiones](https://github.com/AlexC-0/gestion-documental-versiones) | Caso guiado | [Consultar una revisión sin sobrescribir la vigente](https://github.com/AlexC-0/gestion-documental-versiones/blob/main/docs/ACCEPTANCE.md) |
| [Importación CSV](https://github.com/AlexC-0/importacion-validacion-datos) | Ejemplo interactivo | [Rechazar referencias duplicadas](https://github.com/AlexC-0/importacion-validacion-datos/blob/main/docs/EVIDENCIAS_V1.md) · [Formato](https://github.com/AlexC-0/importacion-validacion-datos/blob/main/docs/CONTRATO_CSV.md) |
| [Solicitudes y aprobaciones](https://github.com/AlexC-0/gestion-solicitudes-aprobaciones) | Ejemplo interactivo | [Aprobar, rechazar o cancelar](https://github.com/AlexC-0/gestion-solicitudes-aprobaciones/blob/main/docs/ACEPTACION-V1.md) · [Estados](https://github.com/AlexC-0/gestion-solicitudes-aprobaciones/blob/main/docs/SOLICITUDES.md) |
| [Eventos de pedidos](https://github.com/AlexC-0/entrega-fiable-eventos-pedidos) | Caso guiado | [Reintentar tras perder el recibo](https://github.com/AlexC-0/entrega-fiable-eventos-pedidos/blob/main/docs/ENTREGA.md) |

El ejemplo comercial distingue la aprobación interna de la confirmación que
registra la aceptación y aplica las condiciones en una operación. La simulación
de plazos usa minutos laborables consecutivos. La pausa de tres minutos y el
cambio de las 20:45 a las 20:48 UTC proceden de una resolución puntual. La rama
de vencimiento es una alternativa didáctica. Las facturas de compras son ficticias.

## CV descargables

Se conservan los documentos originales íntegros, sin conversión ni cambios de
contenido o metadatos. Ambos están en español y se ofrecen desde los dos idiomas.

| Archivo | Bytes | SHA-256 |
| --- | ---: | --- |
| `assets/alex-cobian-cv-salesforce.pdf` | 75929 | `2a0f9145eb61aee2292623ef603ab3661969a22ad16199602973eb715f4cf856` |
| `assets/alex-cobian-cv-salesforce.docx` | 39620 | `8555b393564fc2fcdc39e7b2215b3024e09f5c3a50c444da430e6abd5157b3bb` |

Las descargas están en la presentación y en Presencia profesional. No hay reglas de exclusión para
estos recursos. Al actualizar documentos, verificar autorización, apertura,
igualdad de hashes con los originales y bytes descargados mediante HTTP.

## Revisión local

Desde la raíz, con Python, Git y Node.js disponibles, ejecutar en PowerShell

```powershell
node --check app.js
node --check casos.js
Get-ChildItem -Recurse vistas -Filter '*.js' | ForEach-Object { node --check $_.FullName }
git diff --check
python -m http.server 8765 --bind 127.0.0.1
```

Abrir [Proyectos](http://127.0.0.1:8765/#proyectos). Si el servidor se inició
en la consola, se detiene con Ctrl+C. El sitio funciona sin compilación.

Comprobaciones locales del 18 y 19 de diciembre de 2026

- Sintaxis de los cinco scripts y revisión de espacios con Git.
- Chromium en español e inglés a 320, 390, 768, 1024 y 1440 px, con los grupos
  abiertos y sin desbordamiento horizontal de página. Inspección visual de las
  fichas y los recorridos. Carga de Sora y Manrope y revisión de consola y recursos.
- Diecinueve fichas y repositorios distintos, catorce enlaces documentales
  contrastados con GitHub y 166 claves de contenido y atributos con equivalente
  inglés. Las secciones anteriores a Proyectos conservan el contenido y el orden.
- En la comparación con el dominio a 1440 px coincidieron los estilos medidos
  en 199 elementos exteriores a Proyectos, la posición de inicio de la sección
  y la política CSP.
- Navegación interna, enlaces desde competencias, selector por teclado, persistencia
  tras recargar, cambio de idioma durante los casos, Escape y devolución del foco.
  Sin scripts se comprobaron las 19 fichas visibles y los cuatro accesos a los CV.
- Doce capturas, avance, retroceso y reinicio. Comprobaciones de los límites de
  garantía y vencimiento, cuartos de hora, estados de solicitudes, duplicados,
  descuento con justificación, plazos y stock insuficiente. Se comprobó el
  paso de diez unidades físicas a siete tras confirmar una reserva de tres.
- Exploración de las tres vistas en Chromium, incluidos productos, filtros,
  planificador y lista de documentación. No se observaron peticiones externas
  generadas por los ejemplos ni envíos de datos desde las vistas.
- PDF y Word descargados por los cuatro enlaces y mediante HTTP, con SHA-256
  idénticos a los originales. PKXpertise, GitHub y Trailblazer respondieron.
  LinkedIn devolvió 999 a la comprobación automática y queda sin verificar.

El control histórico de noviembre incluyó la lectura del PDF, la estructura
ZIP/XML del Word, la apertura en solo lectura y la comparación de 84 declaraciones
de la paleta con `053c266`. La revisión local del portfolio no certifica
accesibilidad o rendimiento ni ejecuta las suites de las aplicaciones enlazadas.

## Publicación y mantenimiento

GitHub Pages publica desde `main` mediante `pages build and deployment` con el
dominio indicado en `CNAME`. El repositorio carece de un flujo de publicación
propio.

### Comprobación del 19 de diciembre de 2026

- **Dominio público.** La [publicación de la ampliación](https://github.com/AlexC-0/alexcobian.com/actions/runs/50461155359)
  de [`273e863`](https://github.com/AlexC-0/alexcobian.com/commit/273e863aae2d70ecc81970de677fd64aeab3ca72)
  finalizó correctamente. Se verificaron 19 fichas y 17 controles para explorar
  proyectos. En español el selector tenía el nombre accesible `null`.
- **Descargas públicas.** Los cuatro enlaces entregaron los documentos originales.
  Los GET directos de PDF y Word respondieron con HTTP 200 sin redirecciones.
  Se comprobaron los tipos de contenido, la apertura del PDF y la estructura
  ZIP/XML del Word. Los tamaños y SHA-256 coinciden con la tabla de CV y con Git.
- **Corrección local.** Se comprobó el selector con «Seleccionar idioma» y
  «Select language», teclado, Escape y recarga. Se verificaron los enlaces
  directos a Inventario, Compras, Tarifas y Sincronización tras la carga de las
  fuentes. Los registros de `/.playwright-mcp/` quedan excluidos mediante
  `.gitignore`.
- **Tras la siguiente publicación.** Confirmar la ejecución de Pages, la nueva
  versión de `app.js`, el nombre del selector en ambos idiomas, la posición de
  las fichas al recargar, las demostraciones y las descargas. Comprobar que el
  registro retirado ya no figura en el árbol publicado.

Documentar funcionalidades, decisiones, comprobaciones y limitaciones con
redacción neutral. Conservar licencias, referencias técnicas, créditos
legítimos y documentos originales.
