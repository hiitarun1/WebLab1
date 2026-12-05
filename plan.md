# Project & UI/UX Design Plan — Resume & Bio-data Website

> **SDLC Phase 2 (Planning) & Phase 3 (UI/UX Design)**
> Implements [requirements.md](file:///c:/Users/ktaru/Downloads/WebLab1/requirements.md).

---

## 1. Project Objectives

1. Deliver a polished, portfolio-grade 3-page static website (`index.html`, `resume.html`, `biodata.html`) tailored for a Computer Science Engineering student.
2. Demonstrate clean separation of concerns: semantic HTML5 structure, a single reusable CSS3 design system (`css/style.css`), and unobtrusive jQuery/JS interactions (`js/script.js`).
3. Ensure every personal detail uses clearly marked `[PLACEHOLDER: ...]` tokens so the student can customize the site quickly without accidental fabricated claims.
4. Meet WCAG 2.2 AA contrast and keyboard standards, provide a print-ready Resume/Bio-data PDF output, and pass automated + browser QA before deployment.

---

## 2. Technology Stack

| Layer | Choice | Rationale |
|---|---|---|
| Markup | **HTML5** | Semantic landmarks, native tables/lists, accessible forms |
| Styling | **CSS3** (Custom Properties, Grid, Flexbox, `@media print`) | Zero build step, beginner-friendly, responsive & print-ready |
| Behavior | **JavaScript (ES6) + jQuery 3.7.1** (CDN with SRI + `defer`) | Meets assignment requirement for meaningful jQuery interactions cleanly |
| Assets | **Inline/Local SVG** (`assets/images/profile-placeholder.svg`) | Crisp at any DPI, zero broken external image links, easy to swap for a photo |
| Version Control | **Git & GitHub** | Standard source control and GitHub Pages integration |
| Cloud Hosting | **GitHub Pages (primary) + AWS S3 Static Hosting (documented alternative)** | Confirmed by user: deploy via GitHub Pages and include AWS S3 steps in `README.md` |

## Confirmed Decisions
- **Deployment:** GitHub Pages primary, with step-by-step AWS S3 static hosting instructions in `README.md`.
- **Contact Form:** Client-side validated Contact Form included on `index.html` with accessible error summary and `mailto:` fallback.
- **Directory Layout:** Website files placed directly at `WebLab1/` root (`index.html` at root) for clean GitHub Pages and S3 serving.
- **Personal Data:** Clearly marked `[PLACEHOLDER: ...]` markers used throughout, paired with a replacement checklist in `README.md`.

---

## 3. Website & File Structure

Proposed layout (placed directly at workspace root `c:\Users\ktaru\Downloads\WebLab1\` so GitHub Pages and AWS S3 serve `/index.html` at the domain root; can be nested under `resume-biodata-website/` if preferred):

```text
WebLab1/
├── index.html                        # Home / Landing page
├── resume.html                       # Structured Resume + Print/Filter interactions
├── biodata.html                      # Organized Personal Bio-data + Print/Copy actions
├── css/
│   └── style.css                     # Design tokens, layout, components, responsive & print styles
├── js/
│   └── script.js                     # jQuery interactions (nav drawer, skill filter, accordion, print, copy, validation)
├── assets/
│   └── images/
│       └── profile-placeholder.svg   # Clean vector portrait placeholder with instructions to replace
├── requirements.md                   # Phase 1: Functional & Non-Functional Requirements
├── plan.md                           # Phase 2 & 3: Implementation & UI/UX Design Plan
└── README.md                         # Setup, placeholder replacement checklist, QA summary & deployment steps
```

---

## 4. Page Descriptions

### 4.1 Home Page (`index.html`)
- **Header & Nav:** Shared sticky top header with student monogram/name (`[Your Name]`), 3 page links (`Home`, `Resume`, `Bio-data`), and accessible mobile menu button.
- **Hero Section:** Asymmetric 2-column layout (on desktop) pairing an editorial introduction ("Computer Science Engineering Student", short bio placeholder, primary CTA **"View Resume"** and secondary CTA **"View Bio-data"**) with a framed portrait placeholder (`width="320" height="360"`).
- **Quick Highlights Strip (Asymmetric Two-Panel Summary):** Side-by-side preview cards explaining what is inside the **Resume** (Education, Technical Stack, Projects, Experience) and **Bio-data** (Personal Profile, Academic Record, Languages, Declaration), each linking directly to its page.
- **Academic Focus / Snapshot:** 3-row structured summary (`Degree`, `Core Focus`, `Availability`) using clearly labeled placeholders.
- **Optional Contact Inquiry Form (pending confirmation):** Accessible form (Name, Email, Subject, Message) validated via jQuery on submit/blur with an explicit client-side notice and `mailto:` fallback.

### 4.2 Resume Page (`resume.html`)
- **Resume Action Bar:** Page title, concise subtitle (`[PLACEHOLDER: Target Role / B.Tech CSE Student]`), and a prominent **"Print / Save PDF"** button (`window.print()`) plus a quick email link.
- **Section Rhythm (Two-Column Editorial Resume on Desktop, Single Column on Mobile/Print):**
  1. **Professional Summary / Career Objective**
  2. **Education** (Degree, Institution, Years, CGPA/Percentage placeholders)
  3. **Technical Skills & Programming Languages** — Interactive jQuery category filter (`All`, `Languages`, `Web & Tools`, `Core CS`) with accessible `aria-pressed` state and live result count.
  4. **Projects** — Structured project entries with role/stack metadata and jQuery-powered **"Show Details / Hide Details"** toggles (`aria-expanded`).
  5. **Internships / Experience** — Clean timeline list (or clearly marked placeholder for academic/first-internship readiness).
  6. **Certifications** — Structured credential rows (Title, Issuer, Date, Credential Link placeholder).
  7. **Achievements** — Clean bulleted list of academic/coding/extracurricular milestones (placeholders).
  8. **Contact Information** — Email, Phone, Location, GitHub, LinkedIn placeholders.
- **Print Stylesheet (`@media print`):** Hides site header, mobile drawer, filter controls, and footer; expands all project details automatically; sets clean black-on-white typography and page break guards (`break-inside: avoid`).

### 4.3 Bio-data Page (`biodata.html`)
- **Page Header:** Title ("Personal Bio-data"), subtitle, and **"Print Bio-data"** button.
- **Identity Summary Card:** Portrait thumbnail + Full Name, Nationality, Date of Birth, and Contact quick-copy buttons (Email / Phone) with polite screen-reader announcement.
- **Structured Bio-data Sections:**
  1. **Personal Information Table** (Full Name, Date of Birth, Gender, Nationality, Marital Status, Father's/Mother's Name, Permanent Address — all marked `[PLACEHOLDER: ...]`)
  2. **Languages Known** (Language + Proficiency level table)
  3. **Educational Background** (Qualification, Board/University, Institution, Year, Score table)
  4. **Hobbies & Interests** (Organized list with brief context placeholders)
  5. **Contact Information** (Email, Phone, Current Address, LinkedIn/GitHub)
  6. **Declaration** (Formal declaration statement, Date, Place, and Signature block)

---

## 5. Phase 3 — UI/UX Design System

### 5.1 Design Philosophy
- **Direction:** Editorial academic-meets-engineering portfolio — crisp paper surfaces, disciplined typography, generous whitespace, and clear visual hierarchy without decorative clutter.
- **No AI Slop:** No blue-purple gradients, no glowing orbs, no pill badges above headings, no decorative emoji, no pulsing dots, no fake terminal windows.

### 5.2 Color Palette (WCAG 2.2 AA Verified)
Capped at 3 neutral base values + 1 deliberate accent (`#0F4C5C` Prussian Teal) + semantic status tones:

| Token | Hex | Role | Verified Contrast |
|---|---|---|---|
| `--bg-canvas` | `#F8F7F4` | Page background (Warm Alabaster) | — |
| `--bg-surface` | `#FFFFFF` | Cards, resume sheet, bio-data tables | — |
| `--bg-subtle` | `#EFECE6` | Table headers, tag backgrounds (Warm Stone) | — |
| `--ink-primary` | `#18181B` | Headings & primary body copy | `16.54:1` on canvas, `17.72:1` on white |
| `--ink-secondary` | `#52525B` | Dates, subtitles, metadata | `7.22:1` on canvas, `7.73:1` on white |
| `--accent` | `#0F4C5C` | Primary CTA, active nav underline, links, focus ring | `9.51:1` (white text on accent); `8.88:1` (accent link on canvas) |
| `--accent-hover` | `#0A3642` | Primary CTA hover/active state | `12.97:1` (white text on hover) |
| `--accent-tint` | `#E6F0F2` | Active filter pill / subtle highlight background | `8.20:1` (`#0F4C5C` ink on tint) |
| `--border-hairline` | `#D6D3CD` | Card borders & section dividers | Structural divider |
| `--border-control` | `#71717A` | Form inputs & interactive button borders | `4.83:1` on white, `4.51:1` on canvas (`>= 3:1` UI AA) |
| `--status-error` | `#991B1B` | Validation errors (paired with icon/text) | `8.31:1` on white |
| `--status-success` | `#166534` | Confirmation messages (paired with text) | `7.13:1` on white |

### 5.3 Typography
- **Headings (`h1`, `h2`, brand mark):** `'Newsreader', Georgia, serif` — gives the personal portfolio & bio-data editorial authority and differentiates it from generic developer templates.
- **UI & Body (`body`, tables, nav, buttons):** `'Plus Jakarta Sans', system-ui, -apple-system, sans-serif` — clean legibility at `16px` (`1rem`) base size and `1.65` line height.
- **Scale:** Fluid `clamp()` sizing on `h1` (`clamp(2rem, 4vw, 3rem)`), clear hierarchy (`h1` -> `h2` -> `h3`), max `68ch` line length on prose paragraphs.

### 5.4 Layout, Navigation & Motion
- **Container:** `max-width: 1040px`, centered with `1.25rem` (`20px`) horizontal gutters on mobile and `2rem` on desktop.
- **Navigation:** Top bar (`height: 68px`) with active page bottom border (`2px solid #0F4C5C`) and `aria-current="page"`; collapses below `768px` into an accessible toggleable menu.
- **Radii & Elevation:** Controlled radii (`6px` buttons/tags, `10px` cards) and a single subtle elevation token (`0 2px 10px rgba(24, 24, 27, 0.05)`) on primary surface cards; zero neon glows.
- **Motion:** Only subtle `150ms ease` color/border transitions on hover and focus; wrapped/disabled cleanly under `@media (prefers-reduced-motion: reduce)`.

---

## 6. Implementation & Verification Steps (SDLC Phases 4–6)

1. **Phase 4 — Development:**
   - Create `assets/images/profile-placeholder.svg` (clean, accessible portrait placeholder).
   - Build `css/style.css` implementing the design tokens, header/footer, grid layouts, component styles, responsive breakpoints (`640px`, `768px`, `1024px`), accessibility focus rings, and `@media print` rules.
   - Build `index.html`, `resume.html`, and `biodata.html` with semantic HTML5 and clearly marked `[PLACEHOLDER: ...]` fields.
   - Build `js/script.js` using jQuery (`$(document).ready`) for mobile menu toggle, resume skill filtering, project detail expand/collapse, print trigger, quick-copy contact helper, and form validation (if included).
2. **Phase 5 — Testing & QA:**
   - Verify HTML structure, unique IDs, zero broken relative links/assets, and contrast ratios.
   - Serve locally and inspect in a real headless browser across desktop (`1280x800`), tablet (`768x1024`), and mobile (`375x812`) viewports: check navigation between all 3 pages, interactive jQuery controls, print stylesheet rendering, keyboard navigation (`Tab`/`Escape`), horizontal overflow (`0px`), and zero console/network errors.
   - Fix any issues discovered and re-verify.
3. **Phase 6 — Deployment & Handoff:**
   - Initialize Git repository (`git init`, clean `.gitignore`, initial commit).
   - Provide exact, beginner-friendly step-by-step commands and instructions in `README.md` (and push/deploy if remote repo/AWS credentials are provided) plus the complete list of `[PLACEHOLDER: ...]` fields the student must replace.
