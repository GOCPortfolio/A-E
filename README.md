# Amaka & Ugoebenaja: wedding website
Live address once published: https://gocportfolio.github.io/A-E/
Wedding: Sunday 10 January 2027, 10:00 AM.

## 1. Turn on RSVP, QR passes and gate check-in (do this first, about 10 minutes)
Your web app link currently shows "Script function not found", so **RSVPs will not save until you do this.**
1. Create a Google Sheet. Open **Extensions > Apps Script**. It must be the project behind your web app link.
2. Delete what is there, paste all of `google-apps-script.gs`, and Save.
3. **Project Settings (gear) > Script Properties > Add**: name `STAFF_PIN`, value a 6-digit number only gate staff know.
4. **Deploy > Manage deployments > pencil > Version: New version > Deploy.** *Execute as: Me*, *Who has access: Anyone*. This keeps the same link. Approve the permission prompt if Google shows one.
5. If your link came from a script not attached to this Sheet: **Deploy > New deployment > Web app** from the Sheet, and paste the new link into `rsvp.endpoint` in `script.js`.
6. Send a test RSVP on the site. A row should appear in the **RSVPs** tab with a pass link and QR code. Scan the QR, check in with the PIN, then delete the test row.

The site waits for the Sheet to confirm before showing a pass, so a guest never gets a pass that was not saved. Redeploy a **New version** after any script change.

## 2. Publish on GitHub Pages
Unzip, open https://github.com/GOCPortfolio/A-E, choose **uploading an existing file**, drag in the **contents** of `wedding-site/` (including `assets`), and commit to `main`. Then **Settings > Pages > Deploy from a branch > main / (root) > Save**.

Netlify: drag the folder onto app.netlify.com/drop. Vercel: import the repository.
Custom domain: add it in your host's settings, create the A and CNAME records it shows, then change the 4 addresses in `index.html` (canonical, og:url, og:image, twitter:image) and `share.url` in `script.js`.

## Gate day
- Staff scan a guest's QR with a phone camera: **VALID**, **ALREADY CHECKED IN**, **DECLINED** or **NOT FOUND**, with name and number admitted.
- Staff type the PIN once, then tap **Check in**. The time is written to the sheet.
- No camera: open the web app link and type the code on the pass.
- The gate needs mobile data. Print the RSVPs tab as a backup.
- Anyone with the site link can RSVP, so review the sheet before the day. Delete an unwanted row and that pass shows NOT FOUND.

## Editing
All text is in `CONFIG` at the top of `script.js`. Names also appear in `index.html` (link preview and no-JavaScript message).

**Still to confirm:** tagline, `fatherOfDay.name` (section hidden while empty), parking and accommodation in `faq`.

**Photos** (`assets/photos/`): `hero-1..3.webp` slider, `story-1..3.webp`, `footer.webp`, `g01..g11.webp` gallery with `-sm` thumbnails. `assets/envelope-card.webp` slides out of the envelope. Replace a file keeping its name (and update its width and height in `gallery`).

**Music:** `assets/music.mp3`. Compress a new one with `ffmpeg -i song.mp3 -ac 1 -b:a 40k assets/music.mp3`. Only publish music you have permission to use.

## Link preview
Image: `assets/og-image-2.jpg`. If WhatsApp shows an old one, share the link with `?v=2`, or use the Facebook Sharing Debugger and press **Scrape Again**.

## Guest links
`https://gocportfolio.github.io/A-E/?guest=Aunty%20Grace` (space is `%20`, `&` is `%26`). `?nointro` skips the envelope.

`qr.js` is the QR generator by Kazuhiko Arase (MIT licence).
