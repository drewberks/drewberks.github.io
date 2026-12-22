# andrewberkman.com

A plain HTML website. There's no build step and nothing to install. Every page is an ordinary file you can open in TextEdit or VS Code.

## What's here

| File | What it is |
|---|---|
| index.html | Home page. The card spread, "draw a card", and News |
| work.html | Work pages, one per year (work.html?year=2026). They build themselves from **works.js**; don't edit them |
| piece.html | The page for a single artwork, with its details; also built from works.js |
| works.js | **Your list of artworks. This is where you add art** |
| oracle.html | Oracle Readings page |
| about.html | Bio and statement |
| cv.html | CV |
| contact.html | Email, Instagram |
| 404.html | Shown when someone types a wrong address |
| style.css | Colors and fonts for every page |
| images/ | All the pictures |

## Common edits

- **Add an artwork:** put the image in `images/` (about 1600 px wide, name like `2027-new-painting.jpg`, no spaces). Open `works.js`, copy a line, paste it at the top, and change the words. Keep the comma at the end. Optionally put a smaller copy (about 600 px) with the same name in `images/thumbs/` so the grid loads faster; if you skip it, the grid uses the big image.
- **Add news:** in `index.html`, find `<h3>News</h3>` and add a `<li>` line.
- **Change the CV:** in `cv.html`, copy a `<li> ... </li>` line and edit it.
- **Check your changes before publishing:** double-click `index.html` to open it in your browser.
- **Change a nav link:** the row of links at the bottom is repeated on every page. Change it in each file.

## Publish on GitHub Pages (first time)

1. Sign in at github.com. Click **+ → New repository**. Name it `website` (any name works), set it to **Public**, and click **Create repository**.
2. On the new repo page, click **uploading an existing file**. Drag in everything **inside** this folder, including the `images` folder, but not the folder itself. Click **Commit changes**.
3. Go to **Settings → Pages**. Under "Build and deployment", choose **Deploy from a branch**, then branch **main**, folder **/ (root)**. Click **Save**.
4. Wait 1–2 minutes. The site will be at `https://YOURUSERNAME.github.io/website/`.

**To update later:** open the repo on github.com, click a file, then the pencil icon. Edit and **Commit changes**. To add images, open the `images` folder, then **Add file → Upload files**. If you prefer working on your computer, GitHub Desktop does the same thing.

## Point andrewberkman.com at it (do this last)

Keep your old site running until the new one looks right at the github.io address.

1. In the repo, go to **Settings → Pages → Custom domain**. Enter `andrewberkman.com` and click Save. GitHub adds a file named `CNAME`.
2. Sign in wherever you bought the domain (Squarespace, GoDaddy, Namecheap, etc.) and open its DNS settings:
   - Delete the old A and CNAME records that point to your current site.
   - Add four **A** records for host `@`: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - Add one **CNAME** record for host `www` pointing to `YOURUSERNAME.github.io`
3. Wait up to a day. Then go back to **Settings → Pages** and tick **Enforce HTTPS**.
4. After that, cancel the old site's hosting plan, but **not** the domain registration.

GitHub's guide: https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site
