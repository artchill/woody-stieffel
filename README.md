# Woody Stieffel — Author Website

Static 5-page site: Home, Author, Books, Book Reviews, Contact. Plain HTML, compiled Tailwind CSS, small vanilla JS.
Footer credit: Developed by [Olympus Story House](https://olympusstoryhouse.com/).

## Structure
- `index.html`, `author.html`, `books.html`, `reviews.html`, `contact.html`
- `assets/styles.css` site design system, `assets/tailwind.css` compiled utilities, `assets/site.js` menu and contact form
- `assets/img/` covers, seals, author portrait, garden crops
- `tailwind.config.js`, `src/input.css` Tailwind source (only needed if you change utility classes: `npm i && npm run build:css`)

## Photography
Hero, church, sunrise and Bible photos are hot-linked from the Unsplash CDN (free under the Unsplash License, no attribution required). Sources: Daniele Franchi (sun rays), Johannes Plenio (sailboat sunrise), Tim Wildsmith (open Bible), Peter Herrmann (church interior). To self-host, download the four images into `assets/img/` and change the `src` URLs in the `.ph` image tags. If a photo fails to load, the section falls back to the dark navy background.

## Contact form
Messages are emailed to **paul.finch@olympusstoryhouse.com** through FormSubmit (set in `CONFIG` at the top of `assets/site.js`).
First time only: open the live site, send one test message, then click the activation link FormSubmit emails to that address.

## Deploy to SiteGround (automatic)
1. Create a GitHub repo and push this folder to the `main` branch.
2. In SiteGround: Site Tools > Devops > FTP Accounts, create an account pointing at the site's `public_html` folder.
3. In GitHub: Settings > Secrets and variables > Actions, add `FTP_SERVER`, `FTP_USERNAME`, `FTP_PASSWORD` and optionally `FTP_DIR`.
4. Every push to `main` now uploads the site (workflow: `.github/workflows/deploy.yml`). You can also run it from the Actions tab.

## Deploy manually
Upload everything except `.github`, `src`, `package.json`, `tailwind.config.js` and `README.md` to `public_html` with the SiteGround File Manager or any FTP client.
