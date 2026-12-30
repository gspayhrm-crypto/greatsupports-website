# Great Supports — website

React 19 + TypeScript + Vite + Tailwind CSS v4. Self-hosted variable fonts (Inter, Fraunces), lucide icons.

## Run
npm install
npm run dev        # local dev server
npm run build      # production build -> dist/ (upload dist/ to any static host / cPanel public_html)
SINGLE=1 npx vite build --outDir dist-single   # one self-contained index.html

## Edit content
All text (services, 13 support areas, training, contact) lives in src/data.ts.

## Enquiry form
Submits through Netlify Forms (see netlify.toml and the hidden form in index.html).

## Design (v2, Aeonwell-style)
Deep ink #03060E canvas, #E7ECF8 type, system grotesk, 56px/400 display with -0.021em tracking,
13.5px nav, 15.5px/1.68 body, 12.5px stats split by gradient hairlines, pale pill CTA (#D9E2F7 / #101520).
Tokens live in src/index.css (@theme).

## Photos
src/assets/photos/*.webp: free-licence Unsplash photos (Unsplash License: commercial use allowed,
no attribution required), colour-graded to match. Swap in your own audit photos with the same file names.

## Deploying on Vercel
Vercel builds every push to `main` (project greatsupports-website). vercel.json sets the build, `/academy` and caching.
Contact form: set the environment variable `VITE_WEB3FORMS_KEY` (access key from web3forms.com) and redeploy.
Without it, the form opens the visitor's email app with the enquiry filled in.

## Deploying on Netlify (forms included)
1. Push this folder to GitHub and import it in Netlify, or drag-and-drop the `dist/` folder after `npm run build`.
   netlify.toml already sets build = `npm run build`, publish = `dist`.
2. Netlify detects the form named "contact" from the hidden static copy in index.html.
   In Netlify: Site configuration → Forms → enable form detection (if it is off), then redeploy.
3. Submissions appear under Forms → contact. Add an email notification there to receive each enquiry by email.
Spam: a honeypot field (bot-field) is included; you can also turn on reCAPTCHA in Netlify's form settings.

## GS Academy (learn.html)
A separate learning platform: student side (catalog, course page, video/notes/quiz player, progress,
timestamped personal notes, downloads) and an instructor Studio (upload videos, lecture notes, slides/PDFs,
build quizzes, reorder modules, publish). Code: src/learn/. Netlify serves it at /learn.html (and /academy).

Storage: today everything is saved in the visitor's own browser (IndexedDB), which is right for a demo but
not for real students: uploads made in the Studio are visible only in that browser. To go live, replace the
`db` adapter at the bottom of the storage section in src/learn/store.tsx (loadCourses, saveCourses,
loadProgress, saveProgress, putBlob, getBlob, deleteBlob) with calls to your LMS backend
(e.g. Node/Express + MySQL + S3/Cloudflare R2 for video), and add login so only instructors can open #studio.
