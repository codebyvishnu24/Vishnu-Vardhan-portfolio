# Vishnu Vardhan P — Personal Portfolio

A responsive, Apple-inspired dark portfolio built with **React**, **Vite**, **JavaScript**, **HTML5**, **CSS3**, and **Lucide Icons**.

## Quick Start

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Project Structure

```
vishnu-portfolio/
├── index.html                        # SEO metadata, Open Graph tags, favicon, fonts
├── public/
│   ├── favicon.svg                   # Custom monogram SVG favicon
│   └── Vishnu_Vardhan_P_Resume.pdf   # Single-page downloadable PDF resume
├── src/
│   ├── data/
│   │   └── portfolioData.js          # Single source of truth for all content & links
│   ├── hooks/
│   │   └── useScrollReveal.js        # Scroll reveal & active nav tracking hooks
│   ├── styles/
│   │   ├── variables.css             # Design tokens & dark theme palette
│   │   ├── global.css                # Typography, ambient atmosphere, buttons, animations
│   │   └── components.css            # Section layouts & responsive breakpoints
│   └── components/
│       ├── Navbar.jsx                # Floating glassmorphic nav + mobile drawer
│       ├── Hero.jsx                  # Introduction, CTAs, portrait card
│       ├── About.jsx                 # Second-year AIML background & focus pillars
│       ├── Skills.jsx                # Programming languages & development tools
│       ├── Projects.jsx              # EXPENSO AI & AI Study Agent cards
│       ├── ProjectShowcaseVisual.jsx # Built-in coded UI previews (swappable for PNGs)
│       ├── Education.jsx             # Vels University B.Tech CSE – AIML (2025–2029)
│       ├── Resume.jsx                # Resume preview summary & PDF download
│       ├── Contact.jsx               # Direct links + validated contact form
│       ├── Footer.jsx                # Minimalist footer
│       └── Reveal.jsx                # Reusable scroll-reveal wrapper
└── generate-resume-pdf.mjs           # Optional script to regenerate the base PDF
```

## How to Customize

Everything is centralized in **`src/data/portfolioData.js`**:

1. **Profile Picture**: Place your image in `public/profile.jpg` and set `personal.profileImage: '/profile.jpg'`.
2. **Project Links**: Fill in `githubUrl` and `liveDemoUrl` for **EXPENSO AI** and **AI STUDY AGENT**. Empty strings show a clean disabled button so visitors never hit a dead link.
3. **Project Screenshots**: Drop screenshots into `public/images/` (e.g., `public/images/expenso-ai.png`) and update each project's `image` field.
4. **Resume PDF**: Replace `public/Vishnu_Vardhan_P_Resume.pdf` with your updated file (or edit `resume.filePath` and `resume.downloadFileName`).
5. **Contact Form Delivery**: Paste a form backend POST URL (e.g., Formspree, Web3Forms, or your own API) into `contact.formEndpoint`. Until configured, the form validates input and honestly offers one-click Email App (`mailto:`) and Copy Message actions instead of showing a fake success message.

## Edit Profile Dashboard & Persistent Storage

Click **Edit Profile** in the navbar, Hero, About, or Contact section to edit your profile live:

- **Profile Picture**: Upload/change/preview/remove (`JPG`, `JPEG`, `PNG`, `WEBP`, max `5 MB`). Shown in Hero, About Me, and Dashboard.
- **Resume Management**: Upload/replace/preview/download/remove (`PDF` only with `%PDF-` signature validation, max `10 MB`).
- **Identity & Links**: Full Name, Professional Title, Short Bio, College/University, Degree, validated GitHub URL, validated LinkedIn URL, and validated Email Address.
- **Dashboard Actions**: Edit Profile, Preview Profile, Save Changes, Cancel, and Reset.

### Current Storage Backend: IndexedDB (Zero Setup Required)

Because Supabase is not configured in this project yet, all profile text, uploaded **profile pictures**, and uploaded **resume PDFs** are stored persistently in **IndexedDB** (`vishnu_portfolio_db`) right in the user's browser — surviving page reloads and sessions without hitting `localStorage`'s 5 MB string quota (with automatic `localStorage` fallback for text metadata if IndexedDB is blocked).

> **Note**: Browser-local storage persists for the browser/device where edits are made. To publish changes globally for every visitor, either update `src/data/portfolioData.js` / `public/` or connect **Supabase Storage** (see below).

### Upgrading to Supabase Storage (Optional)

1. Install `@supabase/supabase-js` and create a `.env` file with **public anon values only** (never put service-role secrets in frontend code):
   ```env
   VITE_SUPABASE_URL=https://your-project.supabase.co
   VITE_SUPABASE_ANON_KEY=your-public-anon-key
   ```
2. Create a public Storage bucket (e.g., `portfolio-assets`) and a `profiles` table with Row-Level Security (RLS) policies allowing public reads and authenticated owner-only writes.
3. Swap `loadStoredProfile`, `persistProfile`, and `clearStoredProfile` in `src/utils/profileStorage.js` with your Supabase table/storage calls.
