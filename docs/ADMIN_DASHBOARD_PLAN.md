# Admin Dashboard Plan (Future)

This document describes the planned private admin dashboard for the Haseef Lafeer portfolio.
The public portfolio currently reads content from local data files in `src/data/`. The admin dashboard is **not yet active**.

## Goals

- Allow Haseef to manage portfolio content through a private web interface.
- Keep the public website fast and simple to deploy (Cloudflare Pages).
- Use Supabase for authentication and database storage when the dashboard is implemented.

## Planned Features

- **Admin login** (private, no public registration)
- **Projects:** add, edit, delete, publish/unpublish
- **Certificates:** add, edit, delete, upload/replace PDF, publish/unpublish
- **Skills:** manage categories and items
- **Education:** add/edit/remove entries
- **Achievements:** add/edit/remove entries
- **About Me:** edit biography and highlights
- **Social/Contact:** update social links, email, WhatsApp, Instagram QR
- **CV:** upload/replace PDF and toggle Download/View CV button

## Recommended Stack

- **Frontend:** existing Astro site
- **Auth:** Supabase Auth (email/password)
- **Database:** Supabase Postgres
- **File storage:** Supabase Storage (for CV, project images, certificate PDFs if migrated)
- **Access control:** Supabase Row Level Security (RLS)

## Security Requirements (must-have)

- No public registration. Create admin user(s) manually in Supabase.
- Never hardcode passwords, API service keys, or secrets in frontend code.
- Never expose `SUPABASE_SERVICE_ROLE_KEY` to the browser.
- Use environment variables (`.env` locally, platform secrets in deployment).
- Enable Row Level Security (RLS) on every table.
- Public reads: only for content explicitly marked as public/published.
- Writes (insert/update/delete): only for authenticated admin users.
- Validate uploaded files (type, size, filename). Allow only expected formats (PDF/images).
- Add server-side protection for admin actions before production use.
- Keep private documents (like transcripts) unpublished by default.

## Suggested Data Model (Supabase)

### `profiles` (single row / site settings)
- `id` (uuid)
- `full_name`, `title`, `tagline`, `location`
- `about_intro`, `about_paragraphs` (json/text)
- `profile_image_url`
- `cv_url`, `cv_available`
- `email`, `whatsapp`, `github`, `linkedin`, `facebook`, `instagram`, `instagram_qr_url`
- `updated_at`

### `education`
- `id`, `degree`, `institution`, `period`, `status`, `description`, `highlights` (json), `sort_order`, `published`

### `skills`
- `id`, `category`, `icon`, `description`, `items` (json), `sort_order`, `published`

### `projects`
- `id`, `title`, `description`, `technologies` (json), `image_url`, `github_url`, `demo_url`, `status`, `sort_order`, `published`

### `certificates`
- `id`, `title`, `issuer`, `description`, `issue_date`, `file_url`, `file_name`, `published`, `sort_order`

### `achievements`
- `id`, `title`, `description`, `year`, `type`, `sort_order`, `published`

## Implementation Notes

1. **Phase 1 (done):** public portfolio with data files (`src/data/`).
2. **Phase 2:** connect Supabase read-only for public content (optional).
3. **Phase 3:** build admin login + protected dashboard.
4. **Phase 4:** CRUD forms and file uploads with validation.

## Environment Variables

See `.env.example`:

- `PUBLIC_SUPABASE_URL`
- `PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY` (server-only, never public)
- `PUBLIC_CONTACT_FORM_ENDPOINT` (optional)

## Deployment Note

The public site can remain a static Astro build on Cloudflare Pages.
If the admin dashboard needs server-side protection or secure API routes, plan for a hybrid setup (Astro adapter/server endpoints) and keep secrets in platform environment variables.
