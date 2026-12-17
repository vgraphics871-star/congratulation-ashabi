# Ashabi's NYSC POP Celebration

A three-page animated congratulatory website built with plain HTML, CSS and JavaScript. It has no build step and is ready for GitHub Pages or Vercel static deployment.

## Project structure

```text
ashabi-pop-celebration/
├── index.html
├── message.html
├── celebration.html
├── README.md
├── css/
│   └── style.css
├── js/
│   └── main.js
└── assets/
    └── (add Ashabi's photos here)
```

## Add Ashabi's three photos

The site is already set up for up to three portrait or landscape images:

1. `assets/ashabi-1.jpg` — welcome page hero photo.
2. `assets/ashabi-2.jpg` — message page photo.
3. `assets/ashabi-3.jpg` — final celebration page photo.

Create the `assets` folder if it is not present, then add the photos using those exact filenames. JPG/JPEG images are recommended. If a photo is missing, a designed placeholder will appear automatically. You can use different photos on each page or use the same photo copied three times.

The image frames use `object-fit: cover`, so portrait photos are cropped neatly without stretching. For best results, use clear, high-resolution images with the subject near the centre.

## Preview locally

1. Extract the ZIP file.
2. Open the `ashabi-pop-celebration` folder.
3. Double-click `index.html` to open it in your browser.
4. Navigate through the site using the buttons.

No installation or build command is required. An internet connection is needed for the optional Google Fonts; system fallbacks are included.

## Upload to GitHub

1. Sign in to [GitHub](https://github.com/) and create a new repository, for example `ashabi-pop-celebration`.
2. Extract this ZIP file on your computer.
3. Open the new repository and choose **Add file → Upload files**.
4. Upload the contents inside the `ashabi-pop-celebration` folder. Make sure `index.html` is at the repository root, not buried inside another folder.
5. Add Ashabi's photos to the `assets` folder before uploading, or upload them afterwards.
6. Enter a commit message such as `Add Ashabi POP celebration website` and click **Commit changes**.

## Deploy on Vercel

1. Sign in to [Vercel](https://vercel.com/) using your GitHub account.
2. Click **Add New → Project**.
3. Import the `ashabi-pop-celebration` GitHub repository.
4. In project settings, select **Other** as the framework preset if Vercel asks.
5. Leave **Build Command** empty and leave **Output Directory** as `.` (the project root).
6. Click **Deploy**.

Vercel will provide a live URL. Future commits pushed to the connected GitHub repository will trigger a new deployment automatically.

## Customisation

- Change colours in the CSS variables at the top of `css/style.css`.
- Edit the warm closing note on `celebration.html` if desired.
- The personal message is in `message.html` and is included exactly as supplied.
- Animations automatically simplify for visitors who have enabled reduced motion in their device accessibility settings.

## Notes

- This is a static three-page site: `index.html`, `message.html`, and `celebration.html`.
- All local CSS, JavaScript, image and page links use relative paths.
- No package manager, framework, server function or build step is needed.
