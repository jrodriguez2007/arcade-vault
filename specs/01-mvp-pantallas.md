# SPEC 01 — MVP visual: pantallas de Arcade Vault

> **Estado:** Implementado
> **Depende de:** ninguna
> **Fecha:** 2026-12-29
> **Objetivo:** Implementar en Next.js las cinco pantallas de `references/resources/templates` con el mismo aspecto y datos de ejemplo, sin ningún juego real.

## Alcance

**Dentro:**

- Marco común en todas las rutas: barra de navegación, panel móvil y pie de página.
- Cinco pantallas, cada una con su propia URL:

| Ruta                 | Pantalla           | Plantilla         |
| -------------------- | ------------------ | ----------------- |
| `/`                  | Biblioteca         | `biblioteca.jsx`  |
| `/juego/[id]`        | Detalle del juego  | `detalle.jsx`     |
| `/juego/[id]/jugar`  | Reproductor        | `reproductor.jsx` |
| `/acceso`            | Acceso             | `auth.jsx`        |
| `/salon`             | Salón de la Fama   | `salon.jsx`       |

- Pantalla 404 para rutas inexistentes y para un `id` de juego desconocido.
- Datos de ejemplo de `data.jsx`: 8 juegos, 5 categorías y tablas de puntuaciones generadas.
- Sesión simulada, guardada en `localStorage`.
- Partida simulada: los puntos y el nivel suben solos.
- HTML accesible y uso con teclado, sin cambiar el aspecto.

**Fuera de alcance (para specs futuras):**

- Juegos reales, controles de juego, colisiones y pérdida de vidas.
- Autenticación real, validación de credenciales y acceso con Google o GitHub.
- Backend, base de datos y clasificación compartida entre jugadores.
- Mostrar en las tablas las puntuaciones guardadas en `av_scores`.
- Lógica de créditos. El contador muestra siempre `03`.
- Metadatos distintos por página.
- Pruebas automatizadas.

## Modelo de datos

Los datos viven en `lib/games.ts` y `lib/scores.ts`. Se copian de `data.jsx` sin cambiar textos ni cifras.

```ts
// lib/games.ts
export type Category = "ARCADE" | "PUZZLE" | "SHOOTER" | "VERSUS";

export type Game = {
  id: string; // "bloque-buster"; también es el segmento de la URL
  title: string;
  short: string;
  long: string;
  cat: Category;
  cover: string; // clase CSS, p. ej. "cover-bricks"
  color: "cyan" | "magenta" | "green" | "yellow";
  best: number;
  plays: string; // "12.4K"
};

// Exporta GAMES: Game[], CATS (con "TODOS" primero) y getGame(id): Game | undefined

// lib/scores.ts
export type ScoreRow = {
  rank: number;
  name: string;
  score: number;
  date: string; // "DD/MM/2026"
};

// Exporta seededScores(seed: number, count?: number): ScoreRow[]

// lib/storage.ts
export type User = { name: string }; // mayúsculas, máximo 10 caracteres

export type SavedScore = {
  game: string; // Game.id
  score: number;
  name: string;
  at: number; // Date.now()
};
```

Claves de `localStorage`, iguales a las de la plantilla:

| Clave       | Contenido      | Sin datos          |
| ----------- | -------------- | ------------------ |
| `av_user`   | `User`         | La clave no existe |
| `av_scores` | `SavedScore[]` | La clave no existe |

Convenciones:

- `seededScores` es determinista: la misma semilla da siempre las mismas filas.
- Semilla del detalle: `id.length * 17 + 3`, con 10 filas.
- Semilla del salón: `id.length * 23 + 7`, con 12 filas.
- Los números se muestran con `toLocaleString("es-ES")`.
- La contraseña y el correo nunca se guardan.
- Un valor ausente o ilegible en `localStorage` equivale a no tener datos.

## Plan de implementación

Las clases ya existen en `app/globals.css`. Cada pantalla reutiliza las clases, los textos y los estilos en línea de su plantilla.

1. **Datos.** Crear `lib/games.ts` y `lib/scores.ts`. Prueba: `npm run build` termina sin errores.
2. **Sesión.** Crear `lib/storage.ts` con lectura y escritura de `av_user` y `av_scores`. Crear `components/session-provider.tsx` con el hook `useSession()`, que expone `user`, `signIn` y `signOut`. Envolver la aplicación en `app/layout.tsx`. Prueba: la portada actual carga sin errores de hidratación.
3. **Barra y pie.** Crear `components/nav.tsx` y `components/footer.tsx`, y añadirlos a `app/layout.tsx`. `Nav` usa `usePathname()` dentro de un `<Suspense>`. Prueba: la barra y el pie se ven en `/`.
4. **Panel móvil.** Añadir a `components/nav.tsx` el botón `≡`, el fondo y el panel lateral. Prueba: a 400 px de ancho, el panel se abre y se cierra.
5. **404.** Crear `app/not-found.tsx` con clases existentes y un enlace a `/`. Prueba: `/no-existe` muestra esta pantalla.
6. **Tarjeta.** Crear `components/game-card.tsx`, con la inclinación al mover el ratón. Mostrar los 8 juegos en `app/page.tsx`. Prueba: la rejilla coincide con la plantilla.
7. **Filtros.** Crear `components/library.tsx` con búsqueda, categorías y estado vacío, y usarlo en `app/page.tsx`. Prueba: buscar "caí" deja solo CAÍDA.
8. **Detalle.** Crear `app/juego/[id]/page.tsx` y `components/leaderboard.tsx`. La página usa `generateStaticParams` con los 8 juegos y `notFound()` para el resto. Prueba: abrir `/juego/caida` y `/juego/xyz`.
9. **Reproductor.** Crear `app/juego/[id]/jugar/page.tsx` y `components/game-player.tsx` con HUD, arena decorativa, simulación y pausa. La ruta trata el `id` igual que el detalle. Prueba: los puntos suben y PAUSA los detiene.
10. **Fin del juego.** Crear `components/game-over-modal.tsx` y conectarlo al botón FIN. Prueba: guardar añade una entrada a `av_scores`.
11. **Acceso.** Crear `app/acceso/page.tsx` y `components/auth-form.tsx`. Prueba: entrar como "ana" muestra `ANA ▾` en la barra.
12. **Salón.** Crear `app/salon/page.tsx` y `components/hall-of-fame.tsx`, con pestañas, podio, tabla y la fila propia. Prueba: cambiar de pestaña cambia los datos.

### Comportamiento que fija este plan

- **Barra:** "Biblioteca" queda activa en `/` y en todo `/juego/...`. "Salón de la Fama" queda activa en `/salon`.
- **Cerrar sesión:** pulsar el botón con el nombre del usuario cierra la sesión al momento, como en la plantilla.
- **Tarjeta:** toda la tarjeta es un único enlace a `/juego/[id]`. JUGAR es solo visual dentro de ese enlace.
- **Simulación:** cada 220 ms se suman entre 10 y 99 puntos. El nivel es `1 + Math.floor(score / 2500)`. Las vidas se quedan en 3.
- **Nombre en el reproductor:** empieza con el del usuario, o con `INVITADO` si no hay sesión. Se puede editar en el modal, en mayúsculas y con 10 caracteres como máximo.
- **Acceso:** se acepta cualquier usuario y contraseña. Si el usuario queda vacío, se usa `PLAYER1`. Al enviar, se navega a `/`.
- **Invitado:** "JUGAR COMO INVITADO" cierra la sesión simulada, si la hay, y navega a `/`.
- **Decorativos:** los botones GOOGLE y GITHUB no hacen nada al pulsarlos.
- **Al salir de una pantalla:** el reproductor y el formulario de acceso se reinician. La búsqueda, la categoría y la pestaña del salón pueden conservarse.

## Criterios de aceptación

**General**

- [ ] `npm run build` termina sin errores.
- [ ] `npx eslint app components lib` termina sin errores.
- [ ] Las cinco rutas cargan sin errores ni avisos de hidratación en la consola.
- [ ] A 1280 px y a 400 px de ancho, cada pantalla coincide con su plantilla en disposición, textos y colores.
- [ ] El pie muestra `© 2026 ARCADE VAULT · HECHO CON PIXELES Y NEÓN · v2.6.0` en todas las rutas.
- [ ] `/no-existe`, `/juego/xyz` y `/juego/xyz/jugar` muestran la pantalla 404 con un enlace a `/`.

**Navegación**

- [ ] La barra marca como activa la sección correcta en `/`, `/juego/caida`, `/juego/caida/jugar` y `/salon`.
- [ ] A 400 px, `≡` abre el panel móvil. Se cierra con el fondo, con Escape y al elegir un enlace.
- [ ] Con el panel cerrado, el tabulador no entra en sus enlaces.

**Biblioteca y detalle**

- [ ] `/` muestra 8 tarjetas, y la categoría SHOOTER deja solo INVASORES y ROCAS.
- [ ] La búsqueda no distingue mayúsculas y se combina con la categoría elegida.
- [ ] Una búsqueda sin coincidencias muestra "NO HAY RESULTADOS".
- [ ] Pulsar una tarjeta abre `/juego/[id]`, con 10 puntuaciones ordenadas de mayor a menor.
- [ ] "JUGAR AHORA" abre `/juego/[id]/jugar`.

**Reproductor**

- [ ] Los puntos suben solos, y el nivel pasa a `02` al alcanzar 2500 puntos.
- [ ] PAUSA detiene los puntos y muestra "EN PAUSA". REANUDAR continúa desde el mismo valor.
- [ ] FIN detiene los puntos y abre el modal con la puntuación final.
- [ ] GUARDAR PUNTUACIÓN añade una entrada a `av_scores` y muestra "PUNTUACIÓN GUARDADA_".
- [ ] JUGAR DE NUEVO cierra el modal y vuelve a 0 puntos, 3 vidas y nivel `01`.
- [ ] Salir y volver a entrar en el mismo juego empieza una partida nueva.

**Acceso y salón**

- [ ] La pestaña CREAR CUENTA añade el campo de correo.
- [ ] Al entrar como "ana", la barra muestra `ANA ▾`, también después de recargar.
- [ ] Al cerrar sesión, la barra muestra "Iniciar Sesión" y `av_user` ya no existe.
- [ ] Al volver a `/acceso` después de entrar, los campos están vacíos.
- [ ] `/salon` muestra 8 pestañas, un podio de 3 y una tabla de 12 filas.
- [ ] La fila "TU MEJOR MARCA" aparece solo con sesión iniciada.

**Accesibilidad**

- [ ] Se puede llegar a todos los enlaces y botones con el tabulador y activarlos con el teclado.
- [ ] Cada campo de formulario tiene un nombre accesible.
- [ ] Al abrirse, el modal recibe el foco y el tabulador no sale de él.

## Decisiones

**Confirmadas en las preguntas**

- **Sí:** rutas reales en español. Se pueden compartir y coinciden con el idioma de la interfaz.
- **No:** una sola página con hash, como la plantilla. Pierde las URLs y el renderizado en servidor.
- **Sí:** `localStorage` con `av_user` y `av_scores`. La sesión simulada sobrevive a una recarga.
- **Sí:** simulación automática en el reproductor. Permite ver todos los estados sin un juego real.
- **Sí:** mismo aspecto con HTML accesible. La plantilla usa elementos que solo responden al clic.
- **Sí:** conservar GOOGLE, GITHUB y los créditos como decorado.

**Tomadas al redactar, pendientes de tu revisión**

- **Sí:** componentes en `components/` y datos en `lib/`, en la raíz. El alias `@/*` ya apunta ahí.
- **Sí:** el nombre es "Arcade Vault". La petición decía "Arcade Bot", pero el repositorio y las plantillas usan "Vault".
- **Sí:** nivel calculado a partir de los puntos. La fórmula de la plantilla puede subir varios niveles seguidos al cruzar un solo umbral.
- **Sí:** diseño propio para el 404 con clases existentes. No hay plantilla para esa pantalla.
- **Sí:** reiniciar el reproductor y el acceso al salir. Evita partidas a medias y contraseñas que siguen escritas.
- **No:** corregir `npm run lint`. Falla por los `.jsx` de `references/`, un problema anterior a esta spec.
- **No:** dependencias nuevas. React y Next.js bastan.

## Riesgos

| Riesgo | Mitigación |
| ------ | ---------- |
| Con `cacheComponents`, Next.js oculta las páginas al navegar y conserva su estado en vez de desmontarlas. | Reiniciar el reproductor y el acceso al ocultarse. Ver `node_modules/next/dist/docs/app/guides/preserving-ui-state.md`. |
| El servidor no conoce `av_user`, así que una lectura directa causa errores de hidratación. | Renderizar primero sin sesión y leer `localStorage` en el cliente. Puede verse "Iniciar Sesión" un instante al recargar. |
| `usePathname()` en el layout puede romper la compilación en rutas dinámicas. | Usar `<Suspense>` en la barra y `generateStaticParams` en las rutas con `[id]`. |
| `localStorage` está bloqueado o lleno. | Capturar el error. La interfaz sigue funcionando, pero no conserva los datos al recargar. |
| Cambiar `div` por enlaces o botones altera algún estilo. | Comparar cada pantalla con la plantilla abierta en el navegador antes de cerrar su paso. |

## Lo que **no** entra en esta spec

- Juegos reales.
- Autenticación real ni acceso con Google o GitHub.
- Backend ni clasificación compartida.
- Puntuaciones guardadas visibles en las tablas.
- Lógica de créditos.
- Metadatos por página.
- Pruebas automatizadas.

Cada uno de estos puntos, si llega, tendrá su propia spec.
