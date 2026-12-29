# Shreyash Vidhate — Freelance Frontend & React Developer Portfolio

A premium pastel, editorial-style freelance portfolio built with **React + Vite + Tailwind CSS v3 + Framer Motion + Lucide icons**. Magnetic buttons, a desktop-only custom cursor, scroll reveals, and a working project-enquiry form.

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build into dist/
npm run preview  # preview the production build
```

## Edit your content (no component changes needed)

| What | Where |
|---|---|
| Name, email, LinkedIn, GitHub, WhatsApp, availability | `src/data/personal.js` |
| Projects (title, links, image, visibility) | `src/data/projects.js` |
| Services + form dropdown options | `src/data/services.js` |
| Tech stack | `src/data/technologies.js` |
| Testimonials (genuine ones only) | `src/data/testimonials.js` |
| FAQs | `src/data/faqs.js` |
| Portrait photo | replace `public/assets/profile.jpg` |
| Resume / CV | replace `public/assets/resume.pdf` |
| Project screenshots | drop files in `public/assets/projects/` and update `image` in `projects.js` (designed SVG placeholders are included so nothing is ever broken) |

**TuneAura** is present in `projects.js` with `visible: false`. Add its real live/GitHub URLs, then set `visible: true` to publish it.
**WhatsApp**: add your number (international format, e.g. `919876543210`) to `whatsapp` in `personal.js` — the button appears automatically. It stays hidden while empty.

## Contact form setup (Formspree)

The form works out of the box: without configuration it opens the visitor's email app with a prefilled enquiry to `shreyashvidhate88@gmail.com` and says so honestly (no fake success message).

For direct inbox delivery without the email-app step:

1. Create a free form at [formspree.io](https://formspree.io) and copy its endpoint URL.
2. Locally: copy `.env.example` to `.env` and set `VITE_FORMSPREE_ENDPOINT=https://formspree.io/f/xxxxxxx`.
3. On Vercel: Project → Settings → Environment Variables → add the same variable, then redeploy.

The form includes validation, loading/success/error states and a honeypot spam trap.

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. On [vercel.com](https://vercel.com): **Add New → Project**, import the repo. Framework preset **Vite** is auto-detected (build: `npm run build`, output: `dist`).
3. Add `VITE_FORMSPREE_ENDPOINT` under Environment Variables (optional, see above).
4. Deploy. Then update the canonical/OG URLs in `index.html`, `public/robots.txt` and `public/sitemap.xml` to your final domain and redeploy.

## Design & accessibility notes

- Palette: Powder Petal `#eddcd2`, Linen `#fff1e6`, Soft Blush `#fde2e4`, Petal Frost `#fad2e1`, Light Cyan `#c5dedd`, Azure Mist `#dbe7e4`, Parchment `#f0efeb`, Alice Blue `#d6e2e9`, Pale Sky `#bcd4e6`, Powder Blue `#99c1de`.
- Type: Space Grotesk (display), Playfair Display italic (editorial accents), Inter (body).
- Magnetic effects and the custom cursor are desktop-only (fine pointer) and respect `prefers-reduced-motion`; the native cursor is never hidden. Keyboard focus states, ARIA labels, semantic landmarks and lazy-loaded project images are built in.
- No invented testimonials, clients, statistics or links anywhere on the site.
