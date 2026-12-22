# COINLYTE — Cryptocurrency Education Platform

A modern, responsive cryptocurrency education website featuring a real-time Three.js 3D hero scene, interactive learning guides, filterable online courses, a YouTube video gallery, and SEO-ready metadata.

## Customizing Your Brand Details

No founder name, YouTube URL, course price, or testimonial has been invented. Edit these two files before publishing:

1. **`src/data/siteConfig.ts`**
   - `founderName` — Replace `[Founder Name]` with your real name.
   - `youtubeChannelUrl` & `youtubeHandleDisplay` — Add your real YouTube channel URL and set `isYoutubePlaceholder: false`.
   - `contactEmail` — Replace `hello@your-domain.com` and set `isEmailPlaceholder: false`.
   - `socialLinks` — Add your real social URLs and set `isPlaceholder: false`.
2. **`src/data/content.ts`**
   - `COURSES` — Replace `'Price: TBA'` with official course pricing when ready.
   - `YOUTUBE_VIDEOS` — Replace placeholder video links with your real YouTube watch URLs and set `isPlaceholderUrl: false`.
   - `GENERATED_MEDIA.aboutStudio` — Replace with your own founder/studio photo if desired.

## Local Development

```bash
npm install
npm run dev
```

## Deploying to GitHub & Hostinger

1. Push this project folder to a GitHub repository.
2. Build the production static bundle locally or via Hostinger's Node/Git deploy:
   ```bash
   npm run build
   ```
3. Upload the contents of the generated **`dist/`** directory to your Hostinger **`public_html/`** folder (or connect your GitHub repository in Hostinger's Web App / Node.js Hosting panel with build command `npm run build` and output folder `dist`).

## Connecting the Contact Form

The contact form includes client-side validation and a mailto draft fallback. To deliver submissions directly to your inbox, connect `handleSubmit` inside `src/components/ContactSection.tsx` to your preferred form backend (e.g., Formspree, Web3Forms, or a Hostinger PHP/SMTP endpoint).
