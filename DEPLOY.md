# Despliegue · Forja

## URLs

- **Producción (alias estable):** https://forja-xi.vercel.app
- **Inspector / dashboard del último deploy:** https://vercel.com/juan-pablos-projects-16ae5c40/forja

Cualquier nuevo deploy a producción reemplaza el contenido en `forja-xi.vercel.app`.

## Cuenta Vercel

- Scope: `juan-pablos-projects-16ae5c40` (usuario `rjuanpablohb-6007`).
- Proyecto Vercel: `forja`.
- Configuración local: `.vercel/project.json` (ignorada por git).

## Cómo hacer un nuevo deploy a producción (manual)

Mientras no haya GitHub conectado, cada cambio se sube así:

```bash
cd C:/Personal/Negocios/Consultorias/sitio

# 1. (opcional) build local rápido para detectar errores antes del deploy
npx next build

# 2. deploy a producción
vercel deploy --prod
```

El comando reusa el proyecto ya vinculado (`.vercel/project.json`) — no
pide ningún input.

> ⚠️ **No corras `next build` mientras `next dev` está corriendo** en la
> misma carpeta: el build pisa la carpeta `.next` y el dev queda con
> chunks rotos. Si pasa, mata el dev, borra `.next` y reinicia.

## Cómo activar auto-deploy desde GitHub (siguiente paso recomendado)

1. **Re-autenticar `gh` CLI**

   ```bash
   gh auth login -h github.com
   ```

   Sigue el flujo (Web browser → autorizar → token nuevo en el keyring).

2. **Crear repo privado y subir el código**

   ```bash
   cd C:/Personal/Negocios/Consultorias/sitio
   gh repo create forja --private --source=. --remote=origin --push
   ```

3. **Conectar Vercel al repo**

   - Entra a https://vercel.com/juan-pablos-projects-16ae5c40/forja/settings/git.
   - "Connect Git Repository" → elige `forja`.
   - Branch de producción: `main`.

   Desde ese momento, cada `git push origin main` hace deploy automático
   a producción. Las pull requests generan preview URLs.

## Comandos útiles

```bash
# Ver últimos deploys
vercel ls

# Ver logs en tiempo real del deploy actual
vercel logs

# Deploy a preview (no producción)
vercel deploy

# Ver el ID del proyecto y org
cat .vercel/project.json
```

## Variables de entorno

Aún no usamos ninguna. Cuando agreguemos (Cal.com, Resend, Plausible,
etc.):

```bash
# Producción
vercel env add VARIABLE_NAME production

# Todas las ramas
vercel env add VARIABLE_NAME
```

## Dominio propio (cuando esté listo)

```bash
vercel domains add forja.digital
vercel alias set forja-xi.vercel.app forja.digital
```

Recomendados: `forja.digital`, `forja.studio`, `forja.app` (verifica
disponibilidad antes de comprar). Comprar en Vercel evita líos de DNS;
también sirve Namecheap/Cloudflare.
