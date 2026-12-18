# Rida Zahara N: Portfolio

React + Vite + TypeScript, Framer Motion, Lucide icons, hand-written CSS.

## Run it
```bash
npm install
npm run dev        # development server (http://localhost:5173)
npm run build      # type-check and production build into dist/
npm run preview    # serve the production build locally
```

## Add your real files (important)
The portrait is already included. These are **not** included yet, and the site shows tidy "coming soon" states until you add them:

| What | Where | Then |
|---|---|---|
| Resume (already included) | `public/resume.pdf` | To update, overwrite the file. Download, View and the preview switch on automatically. Download name is `Rida_Zahara_N_Resume.pdf`. To replace it, overwrite the file. |
| More certificates | `public/certificates/` | In `src/data/certifications.ts` set `image: '/certificates/yourfile.jpg'`, plus `date`, `credentialId`, `verifyUrl` if you have them. |
| Gallery photos | `public/gallery/` | Add an entry to `galleryItems` in `src/data/gallery.ts` (caption, event, date, category, shape). Filters and lightbox update automatically. |
| Project screenshots | `public/projects/` | Set `image: '/projects/name.png'` in `src/data/projects.ts`. Use real screenshots only. |
| Live demo links | `src/data/projects.ts` | Set `demo` only if a real deployment exists. |
| Achievement photos | `public/gallery/` | Add paths to `images` in `src/data/achievements.ts`. |

## Things to verify before sharing
- Experience, skills, projects and education are aligned with your resume (`Rida_Zahara_N_AI_ML.pdf`, saved as `public/resume.pdf`). Techmaghi: the resume says Oct–Dec 2025 while the certificate is dated 9 March 2026. Check which you want shown.
- Projects: ClaraAI, EcoPulse Pro, Fraud Detection, Movie Genre Classification, Student Performance Predictor and Insurance Predictor use your real GitHub repos and READMEs. A.W.A.S.P. and Spam SMS Detector appear only if a matching public repo is found. Check the Insurance and Student projects against their READMEs.
- Education is shown as B.Tech 2023 – 2027 (expected), as on the resume.

## How the GitHub integration works
`src/hooks/useGithubRepos.ts` calls `https://api.github.com/users/Rida-zahara/repos?sort=updated&per_page=100` in the visitor's browser, drops forks, caches the result for the session, and handles loading, empty, error and rate-limit states. Featured projects link to a real repo only when a repo name matches the `match` keywords in `src/data/projects.ts`; otherwise they link to your GitHub profile. Unauthenticated limit is 60 requests/hour per visitor IP. Optional: copy `.env.example` to `.env` and set `VITE_GITHUB_TOKEN` to a token with no scopes (it is visible in the browser).

## Contact
Mailto links and the form open the visitor's email app. Nothing is sent from the site. Copy Email uses the Clipboard API with a fallback.

## Deploy
**Vercel:** import the repo, framework Vite, build `npm run build`, output `dist`.
**Netlify:** build `npm run build`, publish `dist`. Or drag the `dist` folder into Netlify Drop.
Set `VITE_GITHUB_TOKEN` in the host's environment variables if you use one.
