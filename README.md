# Rani's Little Universe

A personal Secret Santa gift website: wallpaper, Spotify playlist, movie mini magazine, six-page scrapbook and a letter. Plain HTML, CSS and JavaScript. No build step, no backend, no accounts.

## Open it on your computer

0. **First, copy `scrapbook.pdf` into the `assets/` folder.** It was delivered as a separate file because the full package was over the upload limit. Until you do, the scrapbook's Open PDF and Download buttons have nothing to open (the page-turner itself works).
1. Unzip the folder.
2. Double-click `index.html`. It opens in your browser and everything works from the file.

If a browser blocks something when opened from a file, run a tiny local server instead:

```
cd rani-little-universe
python3 -m http.server 8000
```

Then visit http://localhost:8000.

## Publish it online for free

**Netlify Drop (easiest, no account needed for a temporary link):**
Go to https://app.netlify.com/drop and drag the whole `rani-little-universe` folder onto the page. You get a link immediately. Create a free account to keep it permanently and rename the address.

**GitHub Pages:**
1. Create a free GitHub account and a new public repository.
2. Upload all the files, keeping the folder structure (`index.html` at the top level).
3. Open Settings → Pages, choose the `main` branch and `/ (root)`, then Save.
4. After a minute your site is live at `https://YOUR-NAME.github.io/REPO-NAME/`.

**Cloudflare Pages / Vercel:** also free; upload or connect the folder and set no build command.

Tip: the site is for one person, so choose an unguessable address, and send her the link directly.

## What's inside

```
rani-little-universe/
├── index.html
├── css/style.css
├── js/script.js
├── assets/
│   ├── rani-wallpaper.png          (your wallpaper, unchanged, used for the download)
│   ├── movie-mini-magazine.pdf     (your magazine, unchanged)
│   ├── scrapbook.pdf               (ADD THIS: your scrapbook PDF, delivered separately)
│   └── images/
│       ├── wallpaper-preview.jpg   (lighter copy for the phone mockup)
│       ├── magazine-cover-1.jpg, magazine-page-2..4.jpg   (made from the magazine PDF)
│       ├── scrapbook-page-1..6.jpg (made from the scrapbook PDF, for the page-turner)
│       └── spotify-qr.svg          (QR code for the exact playlist URL)
└── README.md
```

## Things you can change

- **Playlist:** the link appears in `index.html` (search for `0wSOXW6uqE3fPtXn4Y7bPf`) and in `js/script.js` for the embedded player. If you change it, also regenerate `assets/images/spotify-qr.svg`.
- **Replace a PDF:** swap the file in `assets/` with the same name. The on-page previews are images made from the PDFs, so regenerate them too, for example: `pdftoppm -jpeg -r 130 assets/scrapbook.pdf assets/images/scrapbook-page`.
- **Colours:** edit the variables at the top of `css/style.css`.
- **Letter text:** the `<article class="letter">` block in `index.html`.

## Notes

- **Fonts** (Cormorant Garamond, Inter, Caveat) load from Google Fonts when online. Offline, the site falls back to Georgia/system fonts, and the handwriting falls back to a system script font. Everything else works offline.
- **Spotify** (the embedded player and the links) needs internet.
- **Accessibility:** semantic landmarks, skip link, keyboard control (the scrapbook responds to the left and right arrow keys, Esc closes the magazine reader), alt text on all images, and reduced-motion support.
- The magazine's source line (page 4, "Sources & viewing information") shows only "1. Amazon," in the supplied PDF, which looks unfinished. It is shown exactly as supplied.
