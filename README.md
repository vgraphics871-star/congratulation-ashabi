# Ashabi's POP Celebration Site 🎉🇳🇬

A 3-page animated congratulatory website (plain HTML, CSS, JS, no build step).

| Page | File |
|---|---|
| Welcome | `index.html` |
| Message | `message.html` |
| Celebration | `celebrate.html` |

## Preview locally
Unzip and double-click `index.html` (or run `npx serve .` in the folder).

## Photos
Her three photos are already in `assets/`:
- `assets/ashabi-3.jpg` is the welcome page photo
- `assets/ashabi-1.jpg` is the message page polaroid
- `assets/ashabi-2.jpg` is the celebration page photo

To swap one, replace the file with a new JPG of the **same name** (portrait, about 1200×1500 px, under 300 KB is ideal). If a file is missing, a labelled placeholder frame appears instead.

## Push to GitHub
1. Create a new empty repository on github.com (for example `ashabi-pop`).
2. In the project folder run:
   ```bash
   git init
   git add .
   git commit -m "Ashabi POP celebration site"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/ashabi-pop.git
   git push -u origin main
   ```
   (Or use "Add file → Upload files" on GitHub and drag in the contents.)

## Deploy on Vercel
1. Go to vercel.com, sign in with GitHub, click **Add New → Project**.
2. Import the `ashabi-pop` repository.
3. Framework Preset: **Other**. Leave Build Command and Output Directory empty.
4. Click **Deploy**. Share the link you get.

## Notes
- Animations respect `prefers-reduced-motion` (the message appears instantly and effects are switched off).
- Fonts load from Google Fonts, with safe fallbacks if offline.
- The message text lives in `message.html` (`<p id="msg">`).
