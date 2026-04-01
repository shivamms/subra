# CLAUDE.md — Subra Portfolio Context

> Read this before making any changes to the portfolio.

---

## 1. What Is This?

Personal portfolio website for **Subramanian Mayakkaruppan** — Staff AI/ML Engineer.
Built to establish personal brand and attract senior AI/ML engineering opportunities.

**Live at:** https://subramanianm.com
**Fly.io app:** `subra` (personal account — NOT Meyarivu)
**GitHub:** https://github.com/shivamms/subra

---

## 2. Tech Stack

| Layer       | Technology                        |
|-------------|-----------------------------------|
| Framework   | Vite + React 18                   |
| Styling     | Tailwind CSS v3                   |
| Animations  | Framer Motion v11                 |
| Production  | Express (serves `dist/` statically) |
| Deployment  | Fly.io (personal account)         |
| Domain      | subramanianm.com (DNS → Fly.io)   |

---

## 3. File Structure

```
subra/
├── CLAUDE.md               ← this file
├── index.html              ← Vite HTML entry
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── package.json
├── server.js               ← Express server for production (serves dist/)
├── Dockerfile              ← multi-stage: builder + runner
├── fly.toml                ← Fly.io config (internal_port = 3000)
├── .gitignore
├── .dockerignore
├── public/
│   └── resume.pdf          ← served at /resume.pdf, downloads as Subramanian_Mayakkaruppan_Resume.pdf
└── src/
    ├── main.jsx
    ├── index.css           ← Tailwind + global styles (gradient-text, glow-border, cursor blink)
    ├── App.jsx             ← imports and renders all section components
    └── components/
        ├── Nav.jsx         ← sticky nav, scrolled state blur effect
        ├── Hero.jsx        ← particle network canvas + typewriter + stat pills
        ├── About.jsx       ← bio + animated terminal window
        ├── Skills.jsx      ← glassmorphism category cards + stagger animations
        ├── Experience.jsx  ← color-coded vertical timeline
        ├── Projects.jsx    ← 3D tilt cards with mouse-follow radial spotlight
        ├── Education.jsx   ← degree cards + cert cards
        └── Contact.jsx     ← contact grid with status pill
```

---

## 4. Design System

### Colors
```css
bg:        #04080f   /* near-black navy — page background */
surface:   #080e1a   /* slightly lighter — alternating sections */
surface-2: #0d1929   /* card backgrounds */
accent:    #00d4ff   /* electric cyan — primary accent */
violet:    #8b5cf6   /* secondary accent */
green:     #00ff88   /* terminal green — status / career timeline */
```

### Typography
- **Sans:** Inter (headings + body)
- **Mono:** JetBrains Mono (nav logo, terminal, dates, code labels)

### Key CSS Utilities (defined in `src/index.css`)
- `.gradient-text` — animated shimmer gradient (cyan → violet → cyan)
- `.glow-border` — subtle cyan border that brightens on hover
- `.cursor` — blinking terminal cursor animation

### Section Pattern
Sections alternate between `bg-bg` and `bg-surface` for visual separation.
Each section starts with a monospace label: `01 · About`, `02 · Skills`, etc.

---

## 5. Key Components

### Hero (`Hero.jsx`)
- **ParticleCanvas** — canvas-based neural network: 90 small particles + 6 glowing hub nodes. Particles react to mouse (repel on approach). Hubs pulse with radial glow.
- **Typewriter** — cycles through 5 phrases with type/delete animation
- Stat pills row at the bottom (15+ years, 1B+ events/day, etc.)

### About (`About.jsx`)
- Left: bio copy
- Right: **Terminal** component — lines appear sequentially on scroll-into-view (driven by `useInView` + `setTimeout` per line)

### Projects (`Projects.jsx`)
- **TiltCard** — `onMouseMove` computes `rotateX`/`rotateY` from cursor offset relative to card center. A `.card-glow` div follows the cursor as a radial spotlight. Resets on `mouseLeave`.

### Skills (`Skills.jsx`)
- 5 category cards in a CSS grid (AI/ML card spans 2 columns on lg)
- Tags styled per-category with dynamic color via inline `style` props
- `featured` skills within each category get the accent color treatment

---

## 6. Resume

- **Source:** `resources/resumes/base_resume_v5_two_page.pdf` (excluded from git)
- **Served from:** `public/resume.pdf` (included in git + Vite copies to `dist/`)
- **Download name:** `Subramanian_Mayakkaruppan_Resume.pdf`
- To update resume: replace `public/resume.pdf` with the new PDF and redeploy

---

## 7. Personal Info on the Site

| Field     | Value                          |
|-----------|--------------------------------|
| Name      | Subramanian Mayakkaruppan      |
| Title     | Staff AI/ML Engineer           |
| Email     | shivam.ms@gmail.com            |
| LinkedIn  | linkedin.com/in/smayakkaruppan |
| GitHub    | github.com/shivamms            |
| Phone     | In resume PDF only             |

---

## 8. Deployment

### Dev
```bash
npm run dev          # starts Vite at http://localhost:5173
```

### Production build (test locally)
```bash
npm run build        # outputs to dist/
node server.js       # serves dist/ at http://localhost:3000
```

### Deploy to Fly.io
```bash
fly deploy --remote-only
```
Fly.io builds the Docker image remotely (multi-stage: build → runner).
`internal_port = 3000` in `fly.toml` — must match what `server.js` listens on.

### Custom Domain
DNS at registrar:
| Type  | Name | Value                  |
|-------|------|------------------------|
| A     | @    | 66.241.125.152         |
| AAAA  | @    | 2a09:8280:1::ee:e37c:0 |
| CNAME | www  | subra.fly.dev          |

SSL certs managed by Fly.io (`fly certs list --app subra`).

---

## 9. Coding Principles

1. **No new dependencies without good reason** — Vite + React + Tailwind + Framer Motion is the full stack.
2. **Canvas animations are vanilla JS** — keep them in `useEffect`, clean up with `cancelAnimationFrame` and event listener removal.
3. **Colors via inline `style` props** — project/skill accent colors are dynamic; use Tailwind for layout and spacing, inline styles for per-item colors.
4. **Framer Motion for scroll reveals** — use `whileInView` + `viewport={{ once: true }}` everywhere. Don't animate things that are already visible on load.
5. **Resume PDF is the source of truth** — don't hardcode info that belongs in the resume. Keep the site and resume in sync.
6. **Fly.io personal account** — always verify `fly auth whoami` shows personal account before deploying. Meyarivu account is for Hearth only.

---

## 10. Content To Add Later

- Blog / writing section
- GitHub activity / contribution graph
- Testimonials / recommendations
- Google Analytics or Plausible for visitor tracking
- OG image for social sharing previews
