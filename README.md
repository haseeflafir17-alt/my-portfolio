# Haseef Lafeer — Personal Portfolio

A professional, responsive personal portfolio website for **Haseef Lafeer** (AI Undergraduate | Aspiring AI Engineer, University of Moratuwa).

Built with **Astro** and designed to be easy to update through data files.

## About

This portfolio showcases:
- Personal introduction and profile
- Education background
- Skills and technologies
- Projects (coming soon)
- Certifications
- Achievements
- Contact information and social links

## Tech Stack

- [Astro](https://astro.build/)
- HTML5
- CSS3
- JavaScript (minimal, for interactions)
- Node.js / npm
- Git & GitHub

## Project Structure

```text
My_porfolio/
├── public/
│   ├── certificates/      # Certificate PDFs (existing assets)
│   ├── insta/             # Instagram QR image (existing asset)
│   ├── profile/           # Profile photo (existing asset)
│   ├── projects/          # Project images (add future images here)
│   └── favicon.svg
├── src/
│   ├── components/        # Reusable UI sections/components
│   ├── data/              # Editable content (update portfolio here)
│   ├── layouts/           # Main page layout
│   ├── lib/               # Future Supabase/auth placeholders
│   ├── pages/             # Astro pages (index + admin placeholder)
│   └── styles/            # Global styles and theme tokens
├── docs/
│   └── ADMIN_DASHBOARD_PLAN.md
├── .env.example
├── astro.config.mjs
├── package.json
└── tsconfig.json
```

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Run the development server

```bash
npm run dev
```

Then open the local URL shown in the terminal (usually `http://localhost:4321`).

### 3. Build for production

```bash
npm run build
```

### 4. Preview the production build

```bash
npm run preview
```

## How to Update Content

Most content can be updated without editing component code:

- **Personal details / CV settings:** `src/data/personal.js`
- **About section:** `src/data/about.js`
- **Education:** `src/data/education.js`
- **Skills:** `src/data/skills.js`
- **Projects:** `src/data/projects.js` (add project images to `public/projects/`)
- **Certificates:** `src/data/certificates.js` (add PDFs to `public/certificates/`)
- **Achievements:** `src/data/achievements.js`
- **Social links / contact:** `src/data/social.js`

### Add a project
1. Add an image to `public/projects/` (optional).
2. Add a new object to the `projects` array in `src/data/projects.js`.
3. The Projects section will render it automatically.

### Add a certificate
1. Place the PDF in `public/certificates/`.
2. Add a new object to `certificates` in `src/data/certificates.js` using the exact filename.
3. The certificate card will appear automatically.

## CV (Future)

No CV is published yet. When ready:
1. Place your CV PDF in `public/` (for example `public/cv/Haseef_Lafeer_CV.pdf`).
2. Update `cv` in `src/data/personal.js`:
   - set `available: true`
   - set `url` to the PDF path (e.g. `/cv/Haseef_Lafeer_CV.pdf`)

## Contact Form

The contact form UI is ready, but message delivery is **not connected** by default.
To enable it, set `PUBLIC_CONTACT_FORM_ENDPOINT` in a `.env` file (see `.env.example`).
You can use a form service (such as Formspree/Web3Forms) or your own backend endpoint.

## Admin Dashboard (Planned)

A private admin dashboard architecture is prepared (not active yet).
See:
- `docs/ADMIN_DASHBOARD_PLAN.md`
- `src/pages/admin/index.astro`
- `src/lib/supabase.js`

Supabase is the planned solution for authentication and database management.

## Privacy Note

`public/certificates/Transcript - haseefml-3613 _ Microsoft Learn.pdf` is kept in the project but intentionally excluded from the public certificates list.

## Deployment

This project is suitable for static deployment on **Cloudflare Pages**.

Typical settings:
- Build command: `npm run build`
- Output directory: `dist`

## Development Notes

- Do not commit real secrets. Use `.env` locally (already ignored by `.gitignore`).
- Existing assets in `public/` are preserved.
- The GitHub remote and Git history should not be changed by tooling.
