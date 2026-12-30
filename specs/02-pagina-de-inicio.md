# SPEC 02 — Página de inicio

> **Estado:** Aprobado
> **Depende de:** SPEC 01
> **Fecha:** 2026-12-30
> **Objetivo:** Convertir `/` en la página de inicio de `references/resources/templates/home-about/home.jsx` y mover la Biblioteca actual a `/games`, con todas las rutas en inglés.

## Alcance

**Dentro:**

- Página de inicio en `/`, con las siete secciones de `home.jsx` y en el mismo orden:

| Sección                      | Clase principal  |
| ---------------------------- | ---------------- |
| Portada con siluetas         | `.home-hero`     |
| 01 ¿Por qué Arcade Vault?    | `.feature-grid`  |
| 02 Juegos disponibles ahora  | `.mini-rail`     |
| Cifras                       | `.home-stats`    |
| 03 Actividad en vivo         | `.activity-grid` |
| 04 Precios                   | `.pricing-grid`  |
| Llamada final                | `.home-final`    |

- La Biblioteca actual pasa de `/` a `/games`, sin cambios de aspecto ni de comportamiento.
- Los enlaces que hoy llevan a la Biblioteca apuntan a `/games`.
- Las demás rutas de la SPEC 01 pasan a inglés, sin cambios de aspecto ni de comportamiento:

| Ruta actual          | Ruta nueva         | Pantalla          |
| -------------------- | ------------------ | ----------------- |
| `/`                  | `/games`           | Biblioteca        |
| `/juego/[id]`        | `/games/[id]`      | Detalle del juego |
| `/juego/[id]/jugar`  | `/games/[id]/play` | Reproductor       |
| `/acceso`            | `/access`          | Acceso            |
| `/salon`             | `/hall-of-fame`    | Salón de la Fama  |

- Enlace "Inicio" en la barra y en el panel móvil.
- `/access` puede abrirse con la pestaña CREAR CUENTA elegida desde la URL.
- Estilos de la página de inicio en `app/globals.css`.

**Fuera de alcance (para specs futuras):**

- Página "Acerca de" con el formulario de contacto (`about.jsx`) y su enlace en la barra.
- Mando de juego: las clases `.gp-*` de la nueva hoja de estilos no se copian.
- Datos reales en las cifras, las últimas puntuaciones y el top de jugadores.
- Traducir los textos de la interfaz o los `id` de los juegos, como `caida`.
- Redirecciones desde las rutas antiguas en español.
- Metadatos distintos por página.
- Pruebas automatizadas.

## Modelo de datos

No hay estructuras persistentes nuevas ni cambios en `localStorage`. Los juegos salen de `GAMES`, de la SPEC 01.

Los datos de ejemplo de la actividad viven en `lib/home.ts`. Se copian de `home.jsx` sin cambiar textos ni cifras.

```ts
// lib/home.ts
export type RecentScore = {
  player: string; // "NEONFOX"
  game: string; // "Caída"
  score: number;
  when: string; // "hace 2 min"
  color: "cyan" | "magenta" | "green" | "yellow";
};

export type TopPlayer = {
  rank: number;
  player: string;
  score: number;
};

// Exporta RECENT_SCORES: RecentScore[] (7 filas) y TOP_PLAYERS: TopPlayer[] (5 filas)
```

Parámetro nuevo en la URL de acceso:

| URL                  | Pestaña inicial |
| -------------------- | --------------- |
| `/access`            | INICIAR SESIÓN  |
| `/access?tab=signup` | CREAR CUENTA    |

Cualquier otro valor de `tab` equivale a no indicarlo.

## Plan de implementación

La página reutiliza las clases, los textos y los estilos en línea de `home.jsx`.

1. **Biblioteca en `/games`.** Crear `app/games/page.tsx` con el contenido actual de `app/page.tsx`. La ruta `/` sigue igual por ahora. Prueba: `/games` muestra los 8 juegos.
2. **Rutas en inglés.** Mover `app/juego/[id]` a `app/games/[id]`, su carpeta `jugar` a `play`, `app/acceso` a `app/access` y `app/salon` a `app/hall-of-fame`. Actualizar los enlaces, los tipos `PageProps` y los comentarios que citan las rutas antiguas. Prueba: `/games/caida`, `/games/caida/play`, `/access` y `/hall-of-fame` cargan, y se llega a ellas desde los enlaces.
3. **Enlaces a la Biblioteca.** Cambiar a `/games` los enlaces a la Biblioteca que recoge la tabla de abajo. Prueba: desde cada pantalla, el enlace lleva a `/games`.
4. **Barra.** Añadir "Inicio" como primer enlace en `components/nav.tsx` y mover "Biblioteca" a `/games`. Prueba: la barra y el panel móvil muestran tres secciones.
5. **Pestaña de acceso.** Leer `tab` de la URL en `components/auth-form.tsx`, dentro de un `<Suspense>` en `app/access/page.tsx`. Prueba: `/access?tab=signup` muestra el campo de correo.
6. **Estilos.** Copiar a `app/globals.css`, dentro de `@layer components`, los bloques "HOME PAGE", "ACTIVITY" y "PRICING" de `home-about/styles.css`, con sus `@keyframes`. Prueba: `npm run build` termina y las demás pantallas no cambian.
7. **Portada.** Crear `components/home/floating-silhouettes.tsx` con los ocho SVG. Sustituir `app/page.tsx` por la portada, con sus dos botones. Prueba: `/` muestra la portada de la plantilla.
8. **Aparición al desplazarse.** Crear `components/home/reveal.tsx`, un componente de cliente con `IntersectionObserver` y umbral `0.12`. Usarlo en las secciones siguientes. Prueba: se comprueba con la primera sección del paso 9.
9. **Ventajas.** Crear `components/home/feature-icon.tsx` y añadir la sección 01. Prueba: se ven 4 tarjetas con su icono.
10. **Juegos y cifras.** Crear `components/home/mini-card.tsx` y añadir la sección 02 y las cifras. Prueba: se ven los 6 primeros juegos, y cada uno abre su detalle.
11. **Actividad.** Crear `lib/home.ts` y añadir la sección 03. Prueba: se ven 7 puntuaciones y 5 jugadores.
12. **Precios y cierre.** Añadir la sección 04 y la llamada final. Prueba: la página completa coincide con la plantilla.

### Archivos con rutas que pasan a inglés

| Archivo                         | Qué cambia                                                        |
| ------------------------------- | ----------------------------------------------------------------- |
| `app/games/[id]/page.tsx`       | `PageProps` y enlace JUGAR AHORA                                  |
| `app/games/[id]/play/page.tsx`  | `PageProps` y comentario                                          |
| `components/game-card.tsx`      | Enlace al detalle                                                 |
| `components/game-player.tsx`    | Enlace SALIR                                                      |
| `components/nav.tsx`            | Enlaces a acceso y salón, y las rutas que marcan la sección activa |
| `lib/games.ts`                  | Comentario de `id`                                                |

### Enlaces que cambian de `/` a `/games`

| Archivo                          | Enlace                                                  |
| -------------------------------- | ------------------------------------------------------- |
| `components/nav.tsx`             | "Biblioteca"                                            |
| `components/auth-form.tsx`       | Destino al enviar el formulario y JUGAR COMO INVITADO   |
| `components/game-over-modal.tsx` | VOLVER AL VAULT                                         |
| `components/hall-of-fame.tsx`    | VOLVER A LA BIBLIOTECA                                  |
| `app/games/[id]/page.tsx`        | VOLVER AL VAULT                                         |
| `app/not-found.tsx`              | VOLVER A LA BIBLIOTECA                                  |

El logo de la barra sigue enlazando a `/`, que ahora es la página de inicio.

### Destinos en la página de inicio

| Elemento                                                | Destino             |
| ------------------------------------------------------- | ------------------- |
| EXPLORAR JUEGOS, VER TODOS LOS JUEGOS, INSERTAR MONEDA  | `/games`            |
| CREAR CUENTA, EMPEZAR GRATIS                            | `/access?tab=signup` |
| Tarjeta pequeña de juego                                | `/games/[id]`       |
| VER SALÓN                                               | `/hall-of-fame`            |

### Comportamiento que fija este plan

- **Barra:** "Inicio" queda activa solo en `/`. "Biblioteca" queda activa en `/games` y en todo `/games/...`. "Salón de la Fama" queda activa en `/hall-of-fame`.
- **Enlaces reales:** cada botón que navega es un `<Link>` con las mismas clases. La tarjeta pequeña es un único enlace.
- **Aparición:** cada sección aparece una vez y ya no se oculta. La portada se ve desde el principio.
- **Sin JavaScript:** las secciones con aparición se muestran visibles.
- **Pestaña de acceso:** la URL decide la pestaña al llegar. Después, el usuario puede cambiarla sin que cambie la URL.
- **Con sesión iniciada:** la página de inicio no cambia. CREAR CUENTA y EMPEZAR GRATIS siguen visibles, como en la plantilla.

## Criterios de aceptación

**General**

- [ ] `npm run build` termina sin errores.
- [ ] `npx eslint app components lib` termina sin errores.
- [ ] `/`, `/games` y `/access?tab=signup` cargan sin errores ni avisos de hidratación en la consola.
- [ ] A 1280 px y a 400 px de ancho, `/` coincide con el Inicio de `arcade-vault-standalone.html` en disposición, textos y colores, salvo el enlace "Acerca de" de la barra.
- [ ] A 400 px, `/` no tiene desplazamiento horizontal.

**Biblioteca y enlaces**

- [ ] `/games` muestra el título, la búsqueda, las categorías y las 8 tarjetas que antes estaban en `/`.
- [ ] Cada enlace de la tabla "Enlaces que cambian" lleva a `/games`.
- [ ] Al entrar como "ana" en `/access`, se llega a `/games`.
- [ ] Pulsar el logo lleva a `/`.
- [ ] `/games/caida`, `/games/caida/play`, `/access` y `/hall-of-fame` muestran las mismas pantallas que sus rutas antiguas.
- [ ] `/juego/caida`, `/juego/caida/jugar`, `/acceso` y `/salon` muestran la pantalla 404.
- [ ] `/games/xyz` y `/games/xyz/play` muestran la pantalla 404.
- [ ] No queda ninguna ruta en español en `app`, `components` ni `lib`.

**Barra**

- [ ] La barra y el panel móvil muestran Inicio, Biblioteca y Salón de la Fama, en ese orden.
- [ ] En `/` solo queda activa "Inicio".
- [ ] En `/games`, `/games/caida` y `/games/caida/play` solo queda activa "Biblioteca".
- [ ] No hay ningún enlace a "Acerca de".

**Página de inicio**

- [ ] Se ven las siete secciones en el orden de la plantilla.
- [ ] La sección 02 muestra BLOQUE BUSTER, CAÍDA, SERPENTINA, GLOTÓN, INVASORES y ROCAS.
- [ ] Pulsar la tarjeta CAÍDA abre `/games/caida`.
- [ ] Las cifras muestran `12+`, `MILES` y `GLOBAL`.
- [ ] La sección 03 muestra 7 puntuaciones y 5 jugadores, con `312.840` en primer lugar.
- [ ] Cada elemento de la tabla "Destinos" lleva a su ruta.
- [ ] Las secciones aparecen al desplazarse, y siguen visibles al ir a otra ruta y volver.
- [ ] Con JavaScript desactivado, se leen las siete secciones.

**Acceso**

- [ ] `/access?tab=signup` abre CREAR CUENTA, con el campo de correo.
- [ ] `/access` y `/access?tab=xyz` abren INICIAR SESIÓN.
- [ ] Desde `/access?tab=signup`, pulsar "Iniciar Sesión" en la barra muestra la pestaña INICIAR SESIÓN.
- [ ] Al volver a `/access` después de entrar, los campos están vacíos.

**Accesibilidad**

- [ ] Se puede llegar a todos los enlaces de `/` con el tabulador y activarlos con el teclado.
- [ ] `/` tiene un solo `h1`, y cada sección con título usa un `h2`.
- [ ] Las siluetas y los iconos quedan ocultos para los lectores de pantalla.

## Decisiones

**Confirmadas en las preguntas**

- **Sí:** solo la página de inicio. "Acerca de" tendrá su propia spec.
- **Sí:** la página de inicio ocupa `/` y la Biblioteca pasa a `/games`. Esto sustituye la ruta `/` que la SPEC 01 daba a la Biblioteca.
- **No:** `/biblioteca` como ruta. Se eligió `/games`.
- **Sí:** todas las rutas en inglés. Sustituye la decisión de la SPEC 01 de usar rutas en español.
- **Sí:** textos y cifras idénticos a la plantilla, aunque diga "12+ JUEGOS" y haya 8. Mismo criterio que la SPEC 01.
- **Sí:** CREAR CUENTA y EMPEZAR GRATIS abren la pestaña CREAR CUENTA. La plantilla abre INICIAR SESIÓN.

**Tomadas al redactar, pendientes de tu revisión**

- **Sí:** ocultar "Acerca de" en la barra hasta que exista la página. Un enlace a un 404 confunde.
- **Sí:** tras iniciar sesión o entrar como invitado se llega a `/games`. La plantilla lleva a la Biblioteca.
- **Sí:** el enlace de la barra se sigue llamando "Biblioteca". Solo cambia su URL.
- **Sí:** `?tab=signup` en la URL. Se puede compartir y no necesita estado global.
- **Sí:** `/games/[id]` y `/games/[id]/play` cuelgan de la Biblioteca. La URL refleja la navegación.
- **Sí:** `/hall-of-fame` para el salón. Coincide con `components/hall-of-fame.tsx`.
- **Sí:** la interfaz y los `id` de los juegos siguen en español. Solo cambian las rutas.
- **No:** redirecciones desde las rutas en español. Las rutas antiguas muestran el 404.
- **No:** redirección desde la antigua Biblioteca. `/` sigue existiendo con otro contenido.
- **No:** copiar completa la nueva hoja de estilos. Los estilos del mando y de "Acerca de" quedarían sin uso.
- **No:** dependencias nuevas. `IntersectionObserver` basta para la aparición.

## Riesgos

| Riesgo | Mitigación |
| ------ | ---------- |
| `.reveal` empieza con opacidad 0, así que un fallo del JavaScript deja casi toda la página en blanco. | Mostrar las secciones sin JavaScript y también si no existe `IntersectionObserver`. |
| Con `cacheComponents`, leer `tab` fuera de un `<Suspense>` puede romper la compilación. | Aislar la lectura en un `<Suspense>`, con el formulario en INICIAR SESIÓN como reserva. |
| Next.js conserva el estado de `/access` al navegar, y la pestaña podría no seguir a la URL. | Volver a calcular la pestaña cuando cambia `tab`, sin perder el reinicio de campos de la SPEC 01. |
| Queda algún enlace a la Biblioteca apuntando a `/`. | Buscar `"/"` en `app` y `components`: solo deben quedar el logo e "Inicio". |
| Queda algún enlace a una ruta en español. | Buscar `juego/`, `jugar`, `acceso` y `salon` en `app`, `components` y `lib` al terminar el paso 2. |

## Lo que **no** entra en esta spec

- Página "Acerca de" ni formulario de contacto.
- Mando de juego.
- Datos reales de actividad, cifras o ranking.
- Traducción de la interfaz o de los `id` de los juegos.
- Redirecciones desde las rutas antiguas.
- Metadatos por página.
- Pruebas automatizadas.

Cada uno de estos puntos, si llega, tendrá su propia spec.
