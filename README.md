# THE CSE SCHOOL — Free Study Portal

A responsive, static website for sharing free CSE notes, PDF study material and YouTube lessons.

## Run locally
1. Install Node.js (optional; a static server is enough).
2. Open this folder in VS Code.
3. Start a local server, for example with the VS Code Live Server extension, and open the local URL.
   - Or run `npx serve .` from this folder.

## Add your PDFs
1. Copy a PDF into `notes/` (example: `java-unit-1.pdf`).
2. Open `notes.js`.
3. Find the subject and note entry. Set its `file` property to `/notes/java-unit-1.pdf`.
4. Save and redeploy. Example:
   `{ title: "Java Unit 1 Notes", type: "PDF notes", file: "/notes/java-unit-1.pdf", topics: "OOP, classes and objects" }`

For more notes, add more objects to that subject's `notes` array. To add a subject, copy one subject object and give it a unique `id`.

## Change the YouTube channel
Search for `https://www.youtube.com/@TheCSESchool` in `index.html` and `notes.js`, then replace it with your channel URL if needed.

## Deploy free on Vercel
1. Create/sign in to GitHub: https://github.com/
2. Create a new repository named `the-cse-school`.
3. Upload all files and folders from this project (keep `index.html`, `styles.css`, `app.js`, `notes.js`, `vercel.json`, and `notes/` at the repository root).
4. Sign in to https://vercel.com/ using GitHub.
5. Choose **Add New → Project**, import `the-cse-school`.
6. Framework preset: **Other**. Build command: leave blank. Output directory: `.` (or leave default if Vercel detects it). Click **Deploy**.
7. Vercel gives you a public `*.vercel.app` URL. You can add a custom domain later in Project Settings → Domains.

## Important
- This starter is a static public website. It does not include student login, payments, an admin dashboard or a database.
- Anyone with the website URL can access the published resources. Do not upload copyrighted or private material without permission.
- No PDF files were supplied with the request, so sample subject cards are present and PDF links show as “PDF coming soon” until you add your own files.
