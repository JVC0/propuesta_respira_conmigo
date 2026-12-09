# Respira Conmigo · MedicAer Canarias

Propuesta de la nueva web: una sola web con dos áreas (clínica y MedicAer) y catálogo sin venta en línea.

## Uso

```bash
npm install
npm run dev            # desarrollo
npm run build          # genera dist/ con un HTML por ruta, sitemap.xml y robots.txt
npm run catalogo       # regenera el catálogo desde data/productos.csv
npm run redirecciones  # regenera docs/redirecciones-301.csv
```

`npm run preview` no sirve los HTML pregenerados de las rutas interiores; la web funciona igual, pero para
revisar el SEO hay que servir `dist/` con un servidor estático que entregue `ruta/index.html`.

## Dónde se cambia cada cosa

| Qué | Archivo |
| --- | --- |
| Teléfono, dirección, horario, correos, dominio | `src/config.ts` |
| Mostrar precios del catálogo (`SHOW_PRICES`, ahora desactivado) | `src/config.ts` |
| Textos de las páginas clínicas y de MedicAer | `src/content/pages.ts` |
| Textos de ficha de producto | `src/content/catalog.ts` |
| Productos | `data/productos.csv` y `npm run catalogo` |
| Colores, fuentes, puntos de corte y botones (Tailwind CSS 4) | `src/index.css` |
| Estilos de cada bloque | Utilidades de Tailwind en el propio componente (`src/pages/`, `src/components/`) |
| Combinaciones de utilidades repetidas | `src/components/styles.ts` |
| Bloques repetidos (índices, secciones, rejilla de productos) | `src/components/blocks.tsx` |

Los textos de portada, Isabel, La clínica, catálogo y preguntas frecuentes están en `src/pages/`.

## Catálogo

La exportación tiene 147 filas: 99 productos o servicios y 48 variaciones. Se muestran **90 productos**, con
sus tallas y colores agrupados.

No aparecen en el catálogo:

- Dos filas «Fisioterapia Respiratoria» y los bonos «1ª Sesión» y «Sesión» (son servicios clínicos).
- Poligrafía y Titulación CPAP (explicadas en las páginas de MedicAer).
- Los dos cursos de ecografía de 2024, ya celebrados.
- La fila «Prueba» y sus 8 variaciones.

La lista está en `scripts/build-catalog.mjs` (`EXCLUDED`).

**Sí se incluyen** los productos que en la tienda actual están como borrador o privados (17), porque se pidió
mostrar todos. Se identifican en `src/data/products.json` por `status` distinto de `1`.

Los productos del apartado 26 del plan usan su texto de ficha (en equipos, mascarillas y filtros se muestran
además las características de la tienda); el resto conserva la descripción de la tienda.

### Textos corregidos (necesitan visto bueno)

Se han sustituido descripciones con promesas sanitarias y erratas. Están en `OVERRIDES`, dentro de
`scripts/build-catalog.mjs`:

- Quinton Nasal Pediátrico, Higiene Diaria (antes «Digiene») y Plus Hipertónico.
- Powerbreathe Serie Plus Salud, Deporte y Competición.
- Probactis Rinopas, Strep y Strep Kids.
- Pari Montesol Irrigador, Flow Ball Ultra y Crosspatch.
- Cámara Vortex «Mariquita» (errata «Marquita»).
- Incentivador Volumétrico: el nombre decía 1200 y 3000 ml, pero las variantes son de 3000 y 5000 ml.

## Pendiente de confirmar antes de publicar

Datos tomados de las webs actuales:

- [ ] Teléfono 680 968 442 (también como WhatsApp), correos, dirección y horario.
- [ ] Dominio definitivo (`SITE.url`; ahora `https://medicaercanarias.com`).
- [ ] Que la foto usada como retrato de Isabel Zaldúa es la correcta, y permiso para publicarla.
- [ ] Formación y número de colegiada en la página de Isabel.
- [ ] Equipos citados en «La clínica», plaza de aparcamiento y accesibilidad.
- [ ] Permisos de las fotografías.

Decisiones y datos de la clienta (apartado 27 del plan):

- [ ] Precios: mostrar o no en el catálogo. No se publica ninguna tarifa de servicios.
- [ ] Condiciones del alquiler de AutoCPAP y de MedicAer Care.
- [ ] Convenio AMATE (no se menciona).
- [ ] Registro sanitario y textos de aviso legal, privacidad y cookies (ahora enlazan a los vigentes).
- [ ] Qué productos en borrador o privados deben seguir visibles.
- [ ] Dar el visto bueno a los textos corregidos del catálogo y revisar el resto de descripciones heredadas.
- [ ] Fotografía que falta: «Boquilla Shaker de Luxe, Medic Plus, Kids». Varios productos no tienen descripción.

## Pendiente de desarrollo

- **Formulario:** no hay servidor. Al enviar, abre el correo del visitante con la solicitud preparada.
- **Reseñas de Google:** la portada no tiene bloque de opiniones; falta integrar el Perfil de Empresa.
- **Reserva en línea:** «Pedir cita» lleva al formulario de contacto hasta tener un enlace de reserva.
- **Recursos:** los artículos enlazan a la web actual y deben migrarse antes de sustituirla. Los diez temas
  nuevos figuran como «en preparación», sin texto.
- **Redirecciones 301:** `docs/redirecciones-301.csv` es un borrador; hay que revisarlo y configurarlo en el
  alojamiento (incluido el cambio de dominio de `respiraconmigo.com`).
- **Alojamiento:** servir `404.html` en las rutas inexistentes.
- **Accesibilidad:** revisada con las reglas automáticas de axe (WCAG 2.2 AA) en 17 páginas representativas y con
  pruebas de teclado. Falta probar con lector de pantalla (NVDA, VoiceOver) y en un móvil real.
- **Analítica, copias de seguridad y editor de contenidos:** no incluidos.
