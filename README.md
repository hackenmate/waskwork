# ¿Cautelar o condena adelantada? La prisión preventiva en el Perú

Sitio web universitario desarrollado para el curso **Gestión del Aprendizaje y Cultura Digital** de la **Universidad Continental**.

## Publicación automática en GitHub Pages

Este repositorio ya incluye la configuración necesaria para publicarse gratuitamente en **GitHub Pages** mediante GitHub Actions:

1. Sube todo el proyecto a un repositorio en GitHub (en la rama `main` o `master`).
2. En tu repositorio de GitHub, ingresa a **Settings > Pages**.
3. En **Build and deployment > Source**, selecciona **GitHub Actions**.
4. Cada `push` a `main` o `master` ejecutará automáticamente el flujo `.github/workflows/deploy.yml` y publicará la carpeta `dist/`.

> También puedes generar una compilación manual en cualquier momento ejecutando `npm run build` y subiendo el contenido de `dist/`.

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
