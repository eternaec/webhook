# ETERNA — Bio-Link Hub (`01-eterna-links`)

Landing estilo Linktree de estética minimalista y alta joyería creada para [@eterna_gye](https://www.instagram.com/eterna_gye/).

## Estructura del Proyecto
- `index.html` — Arquitectura semántica mobile-first optimizada para el navegador interno de Instagram.
- `styles.css` — Sistema visual con la paleta oficial `#30000C` (Vino Oxblood), `#FAF6F5` (Marfil Perla) y `#C6A16E` (Oro Champán), con modo dual **Perla Editorial / Terciopelo Vino**.
- `app.js` — Configuración centralizada (`ETERNA_CONFIG`) e interacciones (acordeón de redes sociales, enlace de WhatsApp con mensaje prellenado y botón compartir).
- `assets/logo-eterna.svg` — Emblema vectorial de alta nitidez fiel al logotipo oficial.

## Cómo personalizar tus enlaces
Abre `app.js` y edita el bloque superior `ETERNA_CONFIG`:
- `whatsapp.phone`: Tu número con código de país (ej. `"593987654321"`).
- `socials.tiktok` y `socials.facebook`: Tus enlaces exactos de TikTok y Facebook.
- `spotifyPlaylistUrl`: El link de tu playlist en Spotify.
