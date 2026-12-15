# Fuji Store — guía rápida

## Archivos que SÍ vas a editar
| Archivo | Para qué |
|---|---|
| `products.json` | Tus productos: agregar, quitar, precios, stock |
| `images/` | Fotos de los productos |
| `config.js` | WhatsApp, Instagram, Facebook, TikTok, ciudad |

Los demás (`index.html`, `styles.css`, `app.js`) no necesitas tocarlos.

---

## Cómo editar `products.json` paso a paso

Cada producto es un bloque entre `{ }`, separado del siguiente por una coma:

```json
{
  "id": "pe-etb-01",
  "nombre": "Elite Trainer Box Evoluciones Prismáticas",
  "tipo": "ETB",
  "set": "Evoluciones Prismáticas",
  "idioma": "Inglés",
  "precio": 2450,
  "estado": "Últimas piezas",
  "imagen": "etb-evoluciones-prismaticas.jpg",
  "nota": "Sellada de fábrica"
}
```

| Campo | Qué poner |
|---|---|
| `id` | Un código único, el que quieras (sin repetir) |
| `nombre` | Nombre que verá el cliente |
| `tipo` | Booster Box, ETB, Booster Bundle, Sobre, Blíster, Carta suelta, Colección… (escríbelo siempre igual: así se arma el filtro) |
| `set` | Expansión (también se usa como filtro) |
| `idioma` | Español, Inglés, Japonés… |
| `precio` | **Solo el número**, sin `$` ni comas: `2450` |
| `estado` | Exactamente uno de: `Disponible`, `Últimas piezas` o `Agotado` |
| `imagen` | Nombre del archivo de la foto dentro de `images/` |
| `nota` | Texto corto opcional (“36 sobres”, “Near Mint”). Puede ir vacío: `""` |

### Cambiar un precio o el stock
Busca el producto y cambia el número de `"precio"` o el texto de `"estado"`. Guarda.

### Agregar un producto
1. Copia un bloque completo `{ … }`.
2. Pégalo después de la `}` del último producto y **pon una coma** entre los dos: `},{`.
3. Cambia los datos y el `id`.

### Quitar un producto
Borra su bloque `{ … }` completo **y la coma** que lo separa. Ojo: el último producto de la lista **no** lleva coma después.

### Reglas para no romperlo
- Todo el texto va entre comillas dobles `"así"`. El precio, sin comillas.
- No dejes coma después del último producto.
- Si después de editar el catálogo no aparece, pega el contenido en **jsonlint.com**: te dice la línea exacta del error.

## Fotos
- Ponlas en la carpeta `images/` con **el mismo nombre** que escribiste en `"imagen"` (mayúsculas, minúsculas y extensión incluidas: `.jpg` ≠ `.JPG`).
- Usa nombres sin espacios ni acentos: `booster-box-151.jpg`.
- Lo ideal es una foto **cuadrada** de unos 800×800 px y menos de 200 KB. Puedes comprimirla gratis en squoosh.app.
- Si falta la foto, la página muestra sola una imagen de “Foto próximamente”.

---

## Publicar gratis

> Importante: la página lee `products.json` desde el servidor, así que si abres `index.html` con doble clic el catálogo no carga. Publicada en Netlify, Vercel o GitHub Pages funciona perfecto.

### Opción A — Netlify Drop (la más fácil, sin cuenta técnica)
1. Entra a **app.netlify.com/drop** y crea tu cuenta gratis.
2. Arrastra **la carpeta `fuji-store` completa** a la página.
3. En segundos te da un link tipo `algo.netlify.app`. En *Site configuration → Change site name* lo cambias a `fujistore.netlify.app`.
4. **Para actualizar productos:** edita los archivos en tu computadora, entra a tu sitio en Netlify → pestaña *Deploys* → arrastra otra vez la carpeta.

### Opción B — GitHub Pages
1. Crea una cuenta en github.com y un repositorio nuevo, público, llamado `fuji-store`.
2. *Add file → Upload files* → arrastra todo el contenido de la carpeta → *Commit changes*.
3. *Settings → Pages → Branch: main / (root) → Save*.
4. En 1–2 minutos queda en `https://TU-USUARIO.github.io/fuji-store/`.
5. Para cambiar precios puedes editar `products.json` directo en GitHub (ícono del lápiz) y guardar.

### Opción C — Vercel
vercel.com → *Add New → Project* → importa el repositorio de GitHub (opción B) → *Deploy*. No hay que configurar nada.

### Después de publicar (para la vista previa en WhatsApp/Facebook)
En `index.html` reemplaza las 3 veces que dice `https://TU-DOMINIO/` por tu link real (por ejemplo `https://fujistore.netlify.app/`) y vuelve a subir. Sin esto, la imagen de vista previa puede no salir.
Para comprobarlo: developers.facebook.com/tools/debug → pega tu link → *Volver a extraer*.
