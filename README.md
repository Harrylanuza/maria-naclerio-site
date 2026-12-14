# Maria Naclerio: academic site

Plain HTML and CSS. No build step, no dependencies. Open `index.html` in a browser to preview locally.

## Files

| File | What it is |
|---|---|
| `index.html` | About page (homepage): headshot and bio |
| `papers.html` | Work: journal citations with links |
| `press.html` | Press: articles covering her work |
| `cv.html` | CV: embedded PDF plus a download button |
| `assets/site.js` | Sets the email address shown in the footer. |
| `assets/style.css` | All styling. Change the accent color at the top (`--accent`). |
| `assets/headshot.jpg` | Placeholder. Replace with her photo, same filename. |
| `assets/cv.pdf` | Placeholder. Replace with her CV, same filename. |

## Common updates

- **New paper:** in `papers.html`, copy an `<li>...</li>` block, paste it at the top of the right year, and edit. Her name goes in `<span class="me">` (bold), the journal in `<span class="journal">` (italic).
- **New press article:** in `press.html`, copy an `<li>...</li>` block and paste it at the top.
- **New CV:** replace `assets/cv.pdf`. Nothing else changes.
- **Email address:** set it once in `assets/site.js`. It is filled in by the browser, so it never appears in the page source.
- **Nav, LinkedIn or Scholar links:** these are repeated in the header and footer of all four pages, so update each file (find-and-replace `your-profile` and `YOUR_ID`).

## Publish on GitHub Pages (free)

1. Create a new public repository on GitHub, for example `maria-naclerio-site`.
2. Upload everything in this folder to the root of the repo (drag and drop in the web UI works), or push it with git.
3. In the repo, go to **Settings → Pages**. Under "Build and deployment," choose **Deploy from a branch**, branch `main`, folder `/ (root)`, and save.
4. After a minute or two the site is live at `https://<username>.github.io/maria-naclerio-site/`.

Tip: if you name the repo `<username>.github.io`, the site lives at `https://<username>.github.io/` with no subfolder.

## Custom domain (optional, about $12–20 a year)

1. Buy the domain (Cloudflare, Porkbun, Namecheap, etc.).
2. In **Settings → Pages → Custom domain**, enter it (for example `marianaclerio.com`) and save. GitHub adds a `CNAME` file to the repo.
3. At the domain registrar, add DNS records:
   - Four `A` records for the bare domain (`@`): `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - One `CNAME` record for `www` pointing to `<username>.github.io`
4. Once DNS resolves (minutes to a few hours), tick **Enforce HTTPS** in the Pages settings.

GitHub's docs on custom domains are the source of truth if any of this changes: https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site
