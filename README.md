# Carolina Pari — portfolio website

A simple website (HTML + CSS, no build step) in Italian and English.

## Publishing (GitHub Pages + carolinapari.com)

The site is hosted on Andrea's GitHub account (`pariandrea`), in the repository
`carolinapari`, and served at **https://carolinapari.com** (domain bought on
Cloudflare). The free GitHub plan publishes Pages only from a **public**
repository, so everything in the repository (and its history) is visible to
anyone: never upload private files.

First publication (once):
1. On GitHub create a new **public** repository `carolinapari` and upload the
   7 pages, `style.css`, `script.js`, `CNAME` and the `images`
   folder. Do **not** upload the portfolio PDFs (`Portfolio_CarolinaPari.pdf`,
   `PortfolioCollettivo Rosole_2026.pdf`) or `CLAUDE.md`.
2. **Settings → Pages**: *Deploy from a branch*, branch `main`, folder
   `/ (root)`, Save. Custom domain: `carolinapari.com`, Save.
3. In Cloudflare, **carolinapari.com → DNS → Records**, add (proxy status
   **DNS only**, grey cloud):
   - `A` `@` → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153` (four records)
   - `AAAA` `@` → `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153`
   - `CNAME` `www` → `pariandrea.github.io`
4. Back in **Settings → Pages**, once the DNS check is green, tick
   **Enforce HTTPS** (the certificate can take up to an hour).

To let Carolina edit: **Settings → Collaborators → Add people** with her
GitHub username. To change something later: edit or re-upload the file on
GitHub, commit, and the site updates by itself within a minute or two.

## Photos

All photos are in the `images` folder (taken from the PDF portfolio,
resized to 1600 px on the long side).

- `copertina.jpg`: the fabric close-up at the top and above Contacts
- `ritratto.jpg`: the portrait in Profile
- `sartoria/`: the pieces in Sartorial work (`01-giacca-1.jpg` …
  `11-borsa-3.jpg`), numbered in the same order as the page
- `rosole/`: Creative labs & workshops (Collettivo Rosole)
- `creazioni/`: Creations for everyday life
- `rammendi/`: Creative mending
- `rosole/originali/`, `creazioni/originali/`, `rammendi/originali/`: the full original photos,
  with descriptive names, to choose from (the site uses cropped copies)
- `patchwork/`, `testi-su-tela/`: sorted photos not on the site yet

The `originali/` folders stay only on this computer and are never uploaded
(they are in `.gitignore`).

**Add a new piece:** copy one `<article class="look">…</article>`
block in `sartoria.html` (or `laboratori.html`), change the `src="images/…"` names and the
caption (both languages). Put as many photos in a row as you like (2–4
looks best); the page sizes them automatically so they share one height.

Tips: resize photos to about 1600 px on the long side so the site stays fast.
Names are case-sensitive (`Borsa.JPG` will not work; `borsa.jpg` will).

## Crochet Club: publish a meeting (crochet-club.html)

1. In `crochet-club.html` copy the TEMPLATE line (inside the comment under
   "Prossimi incontri") and paste it below the comment, soonest date first.
   Fill in the date (day.month.year), the place, the time and the notes in
   both languages.
2. The first time only: delete the line "Le prossime date saranno
   pubblicate qui".
3. After the meeting: move its line to the top of "Incontri passati", so
   the page keeps the history of the club.

## Add an everyday creation (creazioni.html)

Same as the creative mends below: photo in `images/creazioni/`, copy the
TEMPLATE in `creazioni.html`, fill in both languages. The first time,
delete the line "Le prime creazioni sono in arrivo".

## Add a creative mend (rammendi.html)

1. Upload the photo to `images/rammendi/` (about 1600 px, lowercase name,
   e.g. `calzino-blu.jpg`).
2. In `rammendi.html` copy the TEMPLATE block (inside the comment) and
   paste it among the cards: the page shows the best mends first, so put
   it higher or lower depending on how good it looks.
   Fill in the photo name, the object and a short description in
   both languages.
   If you have a photo from before and one from after, use the second
   template ("before / after"): name the photos `NAME-prima.jpg` and
   `NAME.jpg`.

## Edit text

The site has 7 pages: `index.html` (home), `sartoria.html` (sartorial
work), `laboratori.html` (labs & workshops), `crochet-club.html` (Crochet
Club dates), `creazioni.html` (creations for everyday life),
`rammendi.html` (creative mending) and `profilo.html`
(profile, experience, contact). The header and footer are repeated in each
page: if you change the menu or the footer, change it in all 7.

Every text is written twice, once in
`<span lang="it">…</span>` and once in `<span lang="en">…</span>`:
change both.

- CV: currently not on the site (being redone). To add it back, put the PDF
  in `cv/` and follow the comment in `profilo.html` (menu link + download link).
