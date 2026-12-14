# ¿Cautelar o condena adelantada? La prisión preventiva en el Perú

Sitio web universitario desarrollado para el curso **Gestión del Aprendizaje y Cultura Digital** de la **Universidad Continental**.

## Publicación en GitHub Pages

Tienes **dos formas** de publicar el sitio en GitHub Pages (evita elegir la carpeta `/ (root)` de la rama principal, ya que esa carpeta contiene el código fuente sin compilar y mostrará una página en blanco):

### Opción 1: Carpeta `/docs` (más rápida, sin Actions)
1. Sube todo el proyecto a GitHub (incluyendo la carpeta `docs/` ya compilada).
2. Ve a **Settings → Pages → Build and deployment**.
3. En **Source**, elige **Deploy from a branch**.
4. En **Branch**, selecciona `main` (o `master`) y la carpeta **`/docs`**, luego haz clic en **Save**.

### Opción 2: GitHub Actions (automática)
1. Sube todo el proyecto a GitHub (en la rama `main` o `master`).
2. Ve a **Settings → Pages → Build and deployment**.
3. En **Source**, selecciona **GitHub Actions**.
4. Cada `push` ejecutará `.github/workflows/deploy.yml` y publicará la carpeta `dist/`.

## Desarrollo local

```bash
npm install
npm run dev
```

## Compilación de producción

```bash
npm run build
npm run preview
```
