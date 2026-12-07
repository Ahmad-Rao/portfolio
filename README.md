# The Sand & Sage Experience

The personal portfolio of **Mohd Ahmad** - a cinematic desert universe built with
React, Three.js and GSAP. Red sand stands for the drive to build; golden sage energy
stands for the curiosity that shapes it.

> All personal content in `src/data/` is clearly marked placeholder copy. Replace it
> with your real information before publishing.

## Stack

| Layer | Tools |
| --- | --- |
| App | React 18, TypeScript, Vite |
| Styling | Tailwind CSS, custom design tokens |
| 3D | Three.js, React Three Fiber, Drei |
| Motion | GSAP + ScrollTrigger, Framer Motion, Lenis |
| Forms | React Hook Form, Zod |
| Icons | Lucide React |

## Getting started

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build into dist/
npm run preview    # preview the production build
npm run typecheck  # TypeScript only
```

Node 20+ is recommended.

## Project structure

```
src/
  animations/     GSAP intro timeline, ScrollTrigger setup
  components/
    about/        The Shinobi section
    common/       Footer, Reveal, Seal, SectionHeading
    contact/      The Connection (validated form)
    experience/   The Journey timeline
    hero/         Cinematic intro, hero, painted fallback
    navigation/   Fixed navigation + mobile menu
    projects/     Sand Missions
    skills/       Sage Mastery orbit
  data/           profile, skills, projects, experience, social - edit these
  hooks/          reduced motion, mobile, active section, Lenis
  lib/            small utilities (class names, WebGL detection)
  scenes/         Desert terrain, sand particles, sage energy, rings
  styles/         Tailwind entry and design system
  types/          shared content types
public/
  assets/         asset slots + ASSET-MANIFEST.md
```

## Editing your content

Everything personal lives in `src/data/`:

- `profile.ts` - name, tagline, intro, philosophy, email, location
- `skills.ts` - skill name, category and description (no fake proficiency levels)
- `projects.ts` - title, description, tech, repo/live URLs, screenshots
- `experience.ts` - education, work, milestones, certifications, goals
- `social.ts` - social links (empty URLs are hidden in the UI)

Placeholder entries are labelled. Nothing in the UI invents achievements for you.

## Contact form

By default the form opens the visitor's email app with the message pre-filled - it
never claims a message was delivered when it wasn't.

To deliver submissions directly, set an endpoint that accepts `POST` JSON:

```bash
# .env.local
VITE_CONTACT_ENDPOINT=https://your-form-endpoint.example.com
```

Success feedback only appears after a real `2xx` response; failures are shown honestly.

## Deployment

### GitHub

```bash
git add .
git commit -m "feat: The Sand & Sage Experience"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO.git
git push -u origin main
```

### Vercel

1. Import the repository at vercel.com.
2. Framework preset: **Vite**.
3. Build command: `npm run build` - output directory: `dist`.
4. Add `VITE_CONTACT_ENDPOINT` under Project Settings → Environment Variables if needed.
5. Deploy.

## Performance and accessibility notes

- The 3D hero is lazy-loaded and only mounts when WebGL is available; a painted CSS
  desert is used elsewhere and for `prefers-reduced-motion`.
- Particle counts and terrain segments are reduced on mobile.
- Geometries and materials are disposed on unmount; the canvas is isolated.
- All animation respects `prefers-reduced-motion`, and every GSAP context is reverted.
- Semantic landmarks, skip link, keyboard navigation, visible focus rings, labelled
  form fields and an `aria-live` status region are included.
- The intro is skippable (button or Escape) and shows once per session.

## Assets

See [`public/assets/ASSET-MANIFEST.md`](public/assets/ASSET-MANIFEST.md) for every asset
slot, its licence and how to replace the placeholders. Do not add assets you don't have
the rights to use.

## Licence

Site code and original artwork © Mohd Ahmad. Fonts are loaded from Google Fonts under
the SIL Open Font License; icons come from Lucide under the ISC licence.
