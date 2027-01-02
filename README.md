# Darsh Thakur · Portfolio

I build AI agents in Python, train vision models to recognize hand signs, and connect React Native apps to Java microservices.

The site features Personal Agentz, Smart UPI, Sign2Speech, Watchlog, ProjectPort and a four-phone home lab. Edit [config.json](config.json) for the portfolio and GitHub profile. The résumé, pixel art and local fonts live in [assets](assets).

## Local preview

Use Node.js 22 and npm.

```sh
npm ci
npm run validate
npm run dev
```

Open [the preview](http://127.0.0.1:4173). Run `npm run build` after editing the configuration, renderer or styles. The generated site is in `dist/`. You can also open `dist/index.html` directly.

## Browser tests

Run `npx playwright install chromium` and `npm run test:e2e`. To use an installed copy of Chrome, set the environment variable `PORTFOLIO_BROWSER` to `chrome`.

## GitHub Pages

The target is `DarshThakur21/DarshThakur21.github.io`. The Pages workflow builds the site and uploads `dist/` after a push to main. Set the Pages source to GitHub Actions in that repository.

Adapted from [Developer Portfolio](https://github.com/yashrajnayak/developer-portfolio) under the [MIT license](LICENSE). Geist and Geist Mono are bundled with their licenses in `assets/fonts/`.
