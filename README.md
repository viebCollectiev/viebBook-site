# viebBook website

Source of the public viebBook page: a Next.js app exported as static HTML and served with GitHub Pages
at https://viebcollectiev.github.io/viebBook-site/.

viebBook is a reader and study app for your school textbooks on Mac and Android: read offline, solve
exercises, take notes, and learn with flash cards and mock exams.

Installers are published in [viebBook-updates](https://github.com/the-shoemaker/viebBook-updates/releases).
The application source is not part of this repository.

## Develop

```sh
npm install
PAGES_BASE_PATH="" npm run dev
```

Page copy lives in `lib/content.ts`, the page in `app/page.tsx`. Pushing to `main` builds and deploys
through `.github/workflows/pages.yml`. The site is served under `/viebBook-site`; set `PAGES_BASE_PATH`
to change that.
