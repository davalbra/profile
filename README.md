# David Bravo · Portafolio y panel privado

El [portafolio de David Bravo](https://www.davalbra.cloud/) presenta servicios de programación independiente para negocios y emprendedores de Ecuador y Latinoamérica. Nuxt genera la portada, los servicios y los casos de trabajo en el servidor.

## Vista previa del portafolio

Usa Node 22.12 o posterior de las ramas 22 a 24 y pnpm 10.33.0. Las páginas públicas se pueden revisar sin credenciales. El acceso a las herramientas privadas requiere Firebase y PostgreSQL.

```bash
pnpm install --frozen-lockfile
pnpm run setup
pnpm build
NITRO_HOST=127.0.0.1 NITRO_PORT=3000 pnpm start
```

Abre [localhost](http://localhost:3000) y ejecuta las comprobaciones desde otra terminal. Si el puerto está ocupado, usa el mismo puerto libre en `NITRO_PORT` y `PORT`.

```bash
PORT=3000 pnpm run test:portfolio
pnpm exec tsx scripts/test-public-metrics.ts
pnpm typecheck
pnpm lint
```

## Contenido y visibilidad en buscadores

- El icono de la computadora está en `public/davalbra.svg`. Después de editarlo, ejecuta `node scripts/generate-icons.mjs` para regenerar el favicon y los PNG de Apple y Vercel. Actualiza también las tarjetas sociales. El avatar de `profile` se gestiona por separado en Vercel con `public/davalbra-512.png`.
- Edita el perfil, el correo, las fichas de los servicios y los proyectos en `utils/portfolio.ts`. Revisa también la descripción visible en `pages/index.vue`.
- Las imágenes de `public/proyectos/` proceden de las fichas públicas de [Briil](https://www.bril.dev/proyectos/) y de [Sudoku Competitivo](https://sudoku-competitivo.vercel.app/). Usa solo material autorizado para publicación. Identifica las recreaciones y los datos de prueba en el pie de imagen.
- Al ampliar una galería, incluye el tamaño original, el texto alternativo y el pie de cada vista. La primera imagen se muestra en la portada y al compartir la ficha. Cada captura se puede abrir a tamaño completo, incluso sin JavaScript. Ejecuta `pnpm exec tsx scripts/generate-social-cards.ts` para actualizar las tarjetas sociales de 1200 × 630 px de la portada y de cada proyecto.
- Al crear una ficha, añade su URL a `public/sitemap.xml` y enlázala desde la portada. La prueba local compara el mapa, los enlaces, los títulos, las URLs canónicas, las imágenes sociales y los datos estructurados que genera `composables/usePortfolioSeo.ts`.
- Después de publicar, comprueba en Search Console que la URL canónica elegida sea la de `www.davalbra.cloud`. Envía [el sitemap](https://www.davalbra.cloud/sitemap.xml) e inspecciona al menos una página por sección. Compara periodos de 28 días y separa las búsquedas por nombre de las consultas sobre servicios. Revisa qué páginas atraen consultas de negocio y desde qué países.
- Las instrucciones de rastreo y las cabeceras de indexación están separadas del control de acceso. Las métricas de Vercel siguen limitadas a la portada de producción y omiten las consultas y los fragmentos de la URL.

## Panel privado con Firebase y Prisma

En el pie de página, **Acceso privado** permite ingresar con Google. **Abrir panel** se muestra cuando la sesión está validada.

## 1. Variables de entorno

Completa `.env` con los valores de tu proyecto Firebase.

Variables usadas:

```dotenv
FIREBASE_API_KEY=
FIREBASE_AUTH_DOMAIN=
FIREBASE_PROJECT_ID=
FIREBASE_STORAGE_BUCKET=
FIREBASE_MESSAGING_SENDER_ID=
FIREBASE_APP_ID=
FIREBASE_MEASUREMENT_ID=
FIREBASE_CLIENT_EMAIL=
FIREBASE_PRIVATE_KEY=
DATABASE_URL=
```

## 2. Configuración en Firebase Console

1. Crea un proyecto en Firebase.
2. En `Authentication > Sign-in method`, habilita `Google`.
3. En `Storage`, crea el bucket.
4. En `Project settings > Your apps > Web app`, copia las credenciales públicas.
5. En `Project settings > Service accounts`, genera una clave privada para `FIREBASE_CLIENT_EMAIL` y
   `FIREBASE_PRIVATE_KEY`.

## 3. Reglas mínimas recomendadas

Usa reglas de Storage que limiten acceso por usuario autenticado:

```txt
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /users/{userId}/{allPaths=**} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

## 4. Ejecutar el proyecto

```bash
pnpm dev --host 127.0.0.1 --port 3000
```

Abre [localhost](http://localhost:3000) y usa **Acceso privado** en el pie de página para iniciar sesión.

## 5. Prisma ORM integrado

El proyecto ya incluye Prisma con PostgreSQL:

- Config principal: `prisma.config.ts`
- Esquema: `prisma/schema.prisma`
- Cliente compartido: `lib/prisma.ts`

Comandos disponibles:

```bash
pnpm prisma:validate
pnpm prisma:format
pnpm prisma:generate
pnpm prisma:migrate
pnpm prisma:push
pnpm prisma:studio
```

Nota: antes de usar migraciones o `db push`, revisa que `DATABASE_URL` apunte a la base correcta.

## 6. Flag de acceso por correo (Neon)

El login con Firebase puede restringirse por una whitelist en base de datos.

Tablas nuevas:

- `configuracion_acceso`: flag global.
- `correos_autorizados`: correos permitidos.

Flujo:

- Si `requerirListaCorreos = false`, entra cualquier usuario autenticado.
- Si `requerirListaCorreos = true`, solo entran correos activos en `correos_autorizados`.
- Si el correo no está permitido, la API responde `403`.

### Activar la restricción

Desde Prisma Studio (`pnpm prisma:studio`) edita `configuracion_acceso` (id `default`) y activa:

- `requerirListaCorreos = true`

### Autorizar correos

Inserta filas en `correos_autorizados` con:

- `email` en minúsculas
- `activo = true`

## 7. RBAC por rol (Prisma)

Además de la sesión Firebase y la whitelist por correo, el proyecto ahora valida rol mínimo por ruta.

Roles disponibles en `Usuario.rol`:

- `LECTOR` (default)
- `COLABORADOR`
- `ADMIN`

Rutas protegidas por rol desde `proxy.ts`:

- `/dashboard` requiere `COLABORADOR` o `ADMIN`
- `/storage-test` requiere `COLABORADOR` o `ADMIN`

Si un usuario autenticado no tiene rol suficiente, redirige a `/` con `?auth=forbidden`.

### Cambiar rol de un usuario

Desde Prisma Studio (`pnpm prisma:studio`) en la tabla `usuarios`, edita el campo `rol` del usuario.

## 8. Dashboard de costos por uso (Firebase y Gemini)

Se agregó una nueva sección en el panel: `Billing`, con dos apartados:

- `Firebase`
- `Google Gemini API`

Estos apartados leen costos reales desde el export de Cloud Billing en BigQuery.

Variables requeridas:

```dotenv
GOOGLE_BILLING_EXPORT_TABLE=mi-proyecto.billing.gcp_billing_export_v1_*
GOOGLE_BILLING_QUERY_PROJECT_ID=mi-proyecto
GOOGLE_BILLING_BQ_LOCATION=US
```

Notas:

- `GOOGLE_BILLING_EXPORT_TABLE` debe apuntar a tu tabla/vista de export.
- El service account usado por `FIREBASE_CLIENT_EMAIL` necesita permisos de consulta en BigQuery (ejemplo:
  `BigQuery Job User` + `BigQuery Data Viewer`).
- El billing export puede tener retraso, por lo que la vista no siempre es en tiempo real.
