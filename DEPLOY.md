# Despliegue · Forja

## URLs

- **Producción (alias estable):** https://forja-xi.vercel.app
- **Inspector / dashboard del último deploy:** https://vercel.com/juan-pablos-projects-16ae5c40/forja
- **Repo GitHub:** https://github.com/jupramirezes/forja-web

Cualquier nuevo deploy a producción reemplaza el contenido en `forja-xi.vercel.app`.

## Cuentas y nombres

- **Vercel scope:** `juan-pablos-projects-16ae5c40` (usuario `rjuanpablohb-6007`).
- **Vercel project:** `forja` (framework: Next.js, Node 24.x).
- **GitHub repo:** `jupramirezes/forja-web` (público).
- **Branch de producción:** `main`.
- **Vínculo local Vercel:** `.vercel/project.json` (ignorado por git).

> Nota: el proyecto Vercel se llama `forja` y el repo GitHub `forja-web`. Es
> intencional y no afecta nada; Vercel permite vincular cualquier repo a
> cualquier proyecto.

## Auto-deploy (flujo actual)

Una vez conectado el repo en Vercel (ver sección siguiente si aún no está):

| Acción git                          | Qué dispara Vercel                              |
| ----------------------------------- | ----------------------------------------------- |
| `git push origin main`              | Deploy a **producción** → `forja-xi.vercel.app` |
| `git push origin <otra-rama>`       | **Preview deploy** con URL única                |
| Abrir / actualizar Pull Request     | Preview deploy + comentario en el PR con la URL |

Flujo diario:

```bash
cd C:/Personal/Negocios/Consultorias/sitio

git add -A
git commit -m "feat: ..."
git push                  # main ya trackea origin/main
```

## Conectar Vercel ↔ GitHub (paso manual pendiente)

Esto solo se puede hacer una vez desde el dashboard (requiere OAuth con
GitHub). Tres minutos.

1. Abrí https://vercel.com/juan-pablos-projects-16ae5c40/forja/settings/git
2. Click **"Connect Git Repository"**.
3. Si Vercel pide instalar la **GitHub App**, autorizá para
   `jupramirezes/forja-web` (puede ser "All repositories" o solo este).
4. Elegí el repo `jupramirezes/forja-web`.
5. Confirmá **Production Branch = `main`**.
6. (Opcional) En *Settings → Git → Ignored Build Step* podés saltar builds
   cuando solo cambian docs:
   ```bash
   git diff HEAD^ HEAD --quiet -- ':(exclude)*.md' ':(exclude)DEPLOY.md'
   ```
7. Hacé un commit dummy y `git push` para verificar que Vercel toma el
   webhook y dispara el deploy.

Una vez hecho esto, el deploy manual (`vercel deploy --prod`) deja de ser
necesario para el flujo normal.

## Fallback: deploy manual

Si el webhook falla o necesitás deployar sin pushear:

```bash
cd C:/Personal/Negocios/Consultorias/sitio

# (opcional) build local rápido para detectar errores antes del deploy
npx next build

# deploy a producción
vercel deploy --prod
```

Reusa `.vercel/project.json` — no pide inputs.

> ⚠️ **No corras `next build` mientras `next dev` está corriendo** en la
> misma carpeta: el build pisa `.next` y el dev queda con chunks rotos. Si
> pasa, mata el dev, borrá `.next` y reiniciá.

## Comandos útiles

```bash
# Ver últimos deploys
vercel ls

# Logs en tiempo real del deploy actual
vercel logs

# Deploy a preview (no producción)
vercel deploy

# Ver el ID del proyecto y org
cat .vercel/project.json

# Ver estado del remote y branch tracking
git remote -v
git branch -vv
```

## Variables de entorno

Aún no usamos ninguna. Cuando agreguemos (Cal.com, Resend, Plausible,
etc.) hay dos caminos:

**Vía CLI** (queda guardado en Vercel y disponible en el build):

```bash
vercel env add VARIABLE_NAME production   # solo prod
vercel env add VARIABLE_NAME              # todas las ramas (prod + preview + dev)
vercel env pull .env.local                # bajar a local para `next dev`
```

**Vía dashboard:** Settings → Environment Variables.

> Las vars expuestas al browser deben empezar con `NEXT_PUBLIC_`. Las que
> NO empiezan con eso solo están disponibles en server components / route
> handlers.

## Dominio propio (cuando esté listo)

```bash
vercel domains add forja.digital
vercel alias set forja-xi.vercel.app forja.digital
```

Recomendados: `forja.digital`, `forja.studio`, `forja.app` (verificá
disponibilidad antes de comprar). Comprar en Vercel evita líos de DNS;
también sirve Namecheap/Cloudflare.

## Troubleshooting

- **`gh` falla con "Bad credentials":** el token del keyring expiró.
  Correr `gh auth login -h github.com` y elegir "Login with web browser".
- **Push pide credenciales repetidas:** Windows tiene `Git Credential
  Manager` por default; si se rompió, `git config --global
  credential.helper manager` y reintentar.
- **Vercel deploy queda en "Queued" para siempre:** revisá
  https://www.vercel-status.com/. Si todo verde, cancelá desde el
  dashboard y reintentá.
- **Build falla en Vercel pero pasa local:** confirmá que Node sea 24.x
  en `package.json` engines o en project settings — los defaults pueden
  diferir entre local y Vercel.
