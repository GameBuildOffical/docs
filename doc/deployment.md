# Deploy the documentation

The `doc/` directory is a standalone VitePress project. Its Markdown content can also be imported directly into GitBook.

## Local preview

```bash
cd doc
npm install
npm run dev
```

Build and preview the production output:

```bash
npm run build
npm run preview
```

Static files are written to `doc/.vitepress/dist/`.

## GitHub Pages

The repository includes `.github/workflows/docs.yml`. In the GitHub repository settings, choose **Pages → Source → GitHub Actions**. A push to `main` then builds and deploys the site automatically.

The workflow sets `DOCS_BASE` to `/<repository-name>/`, so project sites work under their standard GitHub Pages subpath.

## Deploy from a separate repository

Copy the contents of `doc/` to the root of a dedicated documentation repository, then run:

```bash
npm install
DOCS_BASE=/your-docs-repo/ npm run build
```

For a `username.github.io` repository or a custom domain, use the root path:

```bash
DOCS_BASE=/ npm run build
```

## GitBook

1. Create a GitBook Space and connect the GitHub repository.
2. Set the root path to `/doc`.
3. GitBook reads `README.md` and `SUMMARY.md`; VitePress-specific files do not affect the content.
4. Check internal links and callout rendering before publishing.

