# Enterprise Software & AI Agency Site

Static single-page site: React, Vite, TypeScript, Tailwind CSS v4, Motion, Lucide.

## Run locally
```bash
npm install
npm run dev        # development
npm run build      # type-check + production build into dist/
npm run preview    # serve the production build
```

## Edit content
- All copy, services, technologies and contact details: `src/content.ts`
- Replace `[YOUR_EMAIL]`, `[YOUR_PHONE]`, `[YOUR_LINKEDIN_URL]` and the `[XX]` stats. Do not publish invented figures.
- Title, description and Open Graph tags: `index.html`. Favicon: `public/favicon.svg`.
- Add `public/og-image.png` and an `og:image` tag when you have a share image.

## Contact form (requires configuration)
The form posts to an external endpoint. It never shows a success message unless the request succeeds.
1. Create a free form at [Formspree](https://formspree.io) (or any service accepting a `multipart/form-data` POST and returning 2xx JSON).
2. Copy `.env.example` to `.env` and set `VITE_FORM_ENDPOINT=https://formspree.io/f/your-id`.
3. On Cloudflare Pages, add the same variable under Settings → Environment variables, then redeploy.

Until configured, submitting shows a message pointing visitors to your email.

## Deploy to Cloudflare Pages (free plan)
1. Push this folder to GitHub or GitLab.
2. Cloudflare dashboard → Workers & Pages → Create → Pages → Connect to Git.
3. Framework preset: Vite (or None). Build command: `npm run build`. Build output directory: `dist`.
4. Add `VITE_FORM_ENDPOINT` as an environment variable and deploy.

Alternative: `npm run build && npx wrangler pages deploy dist`.
