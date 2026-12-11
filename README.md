# CleanDrive / Detail Pro

Landing page de detailing de vehículos (lavado, pulido, abrillantado e interior).

**Stack:** Next.js 16 · React 19 · Tailwind CSS 4 · shadcn/ui

## Desarrollo local

```bash
pnpm install
pnpm dev
```

Abrí [http://localhost:3000](http://localhost:3000).

## Deploy en Vercel

1. Entrá a [vercel.com/new](https://vercel.com/new)
2. Importá el repo `ng4905255-create/cleandrive`
3. Framework: **Next.js** (detectado automático)
4. Build Command: `pnpm build` (o dejar el default)
5. Deploy

Si el dominio `cleandrivesg.vercel.app` da 404, el proyecto de Vercel no está vinculado o el último deploy falló: revisá **Deployments → Build Logs**.

## Configuración de marca

Editá `lib/brand.ts`:

- `BRAND_NAME`
- `WHATSAPP_NUMBER` (formato internacional sin +)
- `SOCIAL_LINKS`
