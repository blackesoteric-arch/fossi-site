# V6 — Verificación del candidato privado | 2026-12-29

## PASS: inspección estática automatizada
- 12 documentos HTML: 6 EN, 6 ES, rutas espejo; idioma, título único, un H1, descripción, noindex, main y salto a contenido.
- 286 referencias de enlaces, 62 referencias de recursos/hreflang y 18 destinos de fragmentos comprobados; imágenes con atributo alt, IDs únicos y aria-controls referenciados.
- Hreflang recíproco, archivos locales (tipografía, imagen, CSS, JS), ninguna carga de recurso externo.
- JS del sitio y vista autónoma: sintaxis validada por Node. Vista autónoma contiene las 12 páginas y sus destinos.
- Ningún formulario ni conexión de datos. El único enlace externo es el LinkedIn existente, no se ha comprobado la recepción de mensajes.
- Imagen de portada ilustrativa, local WebP. No representa clientes ni equipo real.

## PENDIENTE: pruebas dinámicas
El Chromium local no estaba disponible y el navegador conectado rechazó el acceso al servidor local. No se declara PASS de render, teclado, anchos móviles, interacción del menú, FAQ, clipboard ni compatibilidad real. Completar en una revisión privada con navegador funcional. El CSS incluye breakpoints, estados de foco, navegación adaptable, movimiento reducido y tipografías locales; ello no equivale a una prueba de accesibilidad completa.

## Entrega y reversión
Base exacta revisada: main `bab1566b039051c694a7708f76715a0e5f3c9cb4` en fossi-site. Se conserva arquitectura estática, no se hace push, merge, despliegue, activación de staging o cambio DNS. Noindex y robots no sustituyen control de acceso. Marca Criteral provisional; contacto y aviso de privacidad pendientes de aprobación y validación.
