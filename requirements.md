# Requirements Specification — Resume & Bio-data Website (V1)

## 1. Project Overview & Objective

Build a professional, modern, responsive, multi-page static website presenting a **Computer Science Engineering (CSE) student's** Resume and Bio-data for recruiters, internship coordinators, faculty reviewers, and peers.

- **Scope:** Pure frontend static website (HTML5, CSS3, JavaScript, jQuery). No backend server, database, or frontend frameworks (React/Angular/Node.js runtime) are used in the shipped site.
- **Content Integrity:** All personal information, academic records, skills, projects, internships, certifications, and achievements that have not been provided by the user will use clearly labeled `[PLACEHOLDER: ...]` markers and a companion checklist in `README.md` showing exactly what to replace.

---

## 2. Functional Requirements

### FR-1: Home Page (`index.html`)
- **FR-1.1:** Serve as a professional personal landing page introducing the user as a Computer Science Engineering student.
- **FR-1.2:** Display the student's name (`[PLACEHOLDER: Your Full Name]`), a profile image placeholder (`assets/images/profile-placeholder.svg` with clean portrait framing and explicit `width`/`height`), and a concise personal introduction.
- **FR-1.3:** Include a hero section with strong editorial typography and clear calls-to-action: **"View Resume"** (`resume.html`) and **"View Bio-data"** (`biodata.html`).
- **FR-1.4:** Include a clean overview of what visitors can find on the Resume and Bio-data pages without duplicating full page contents.
- **FR-1.5:** Provide an accessible client-side validated Contact / Quick Inquiry section (or contact link bar — see Open Questions) with inline validation and `mailto:` fallback if enabled.

### FR-2: Resume Page (`resume.html`)
- **FR-2.1:** Use semantic HTML5 (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`, `<time>`) and structured typography.
- **FR-2.2:** Include all required Resume sections with clear placeholder markers:
  1. Professional Summary / Career Objective
  2. Education
  3. Technical Skills
  4. Programming Languages
  5. Projects
  6. Internships / Experience
  7. Certifications
  8. Achievements
  9. Contact Information
- **FR-2.3:** Include a working **Print / Download Resume (PDF)** button (`window.print()`) backed by a dedicated `@media print` stylesheet so printing/saving as PDF hides site navigation/buttons and formats cleanly onto A4/Letter paper.
- **FR-2.4:** Provide meaningful jQuery-powered interactivity:
  - Skill category filter buttons (`All`, `Languages`, `Web & Frameworks`, `Tools & Databases`, `Core CS`) updating visible items and announcing counts via `aria-live="polite"`.
  - Expand/collapse details on project entries (using accessible `aria-expanded` buttons).

### FR-3: Bio-data Page (`biodata.html`)
- **FR-3.1:** Present structured personal bio-data in an organized, scannable layout (`<dl>` / accessible `<table>` with `scope="row"` headers and clear visual grouping).
- **FR-3.2:** Include all required Bio-data sections with clear placeholder markers:
  1. Full Name
  2. Date of Birth
  3. Gender
  4. Nationality
  5. Languages Known
  6. Hobbies and Interests
  7. Educational Background
  8. Personal Details (e.g., Father's/Mother's Name, Permanent Address, Marital Status — clearly marked as placeholders)
  9. Contact Information
  10. Declaration (with Date, Place, and Signature placeholder)
- **FR-3.3:** Include a working **Print Bio-data** button (`window.print()`) and quick-copy email/phone buttons with accessible live-region feedback.

### FR-4: Cross-Page Navigation & Interactivity
- **FR-4.1:** Consistent top navigation bar across all three pages linking to Home (`index.html`), Resume (`resume.html`), and Bio-data (`biodata.html`), with `aria-current="page"` marking the active page.
- **FR-4.2:** Responsive mobile menu drawer toggle operated via jQuery with `aria-expanded`, `Escape` key dismissal, and focus restoration.
- **FR-4.3:** Accessible "Skip to main content" link on every page and a smooth "Back to top" control on longer pages.
- **FR-4.4:** Every interactive button/link must perform a real action; zero dead links or non-functional controls.
- **FR-4.5:** Any contact form included must validate required fields, email format, and message length on submit and blur, displaying an accessible error summary and inline error messages (`aria-invalid="true"`, `aria-describedby`).

---

## 3. Non-Functional Requirements

### NFR-1: Design & Visual Quality
- **NFR-1.1:** Editorial portfolio aesthetic (warm alabaster canvas, crisp white paper cards, deep charcoal ink, single Prussian teal accent) — avoiding generic AI templates, neon/blue-purple gradients, decorative emoji, and excessive shadows/animations.
- **NFR-1.2:** Consistent spacing scale, border radii, typography, and header/footer structure across all three pages.
- **NFR-1.3:** Subtle, purposeful hover/focus transitions only; respect `@media (prefers-reduced-motion: reduce)`.

### NFR-2: Responsiveness & Browser Compatibility
- **NFR-2.1:** Fluid, mobile-first responsive design supporting mobile (`320px–639px`), tablet (`640px–1023px`), and desktop (`1024px+`) without horizontal overflow (`scrollWidth <= innerWidth`).
- **NFR-2.2:** Layout must remain readable and unclipped at 200% browser zoom.
- **NFR-2.3:** Compatible with modern evergreen browsers (Chrome, Edge, Firefox, Safari).

### NFR-3: Accessibility (WCAG 2.2 AA)
- **NFR-3.1:** All text/background color pairs must achieve at least **4.5:1** contrast for normal text and **3.0:1** for large text (`>= 18px`) and UI component borders/focus indicators.
- **NFR-3.2:** Full keyboard operability (`Tab`, `Shift+Tab`, `Enter`, `Space`, `Escape`) with visible `:focus-visible` outlines (`>= 3:1` contrast).
- **NFR-3.3:** Proper document landmarks (`<header>`, `<nav>`, `<main>`, `<footer>`), single `<h1>` per page with logical heading order (`h1` -> `h2` -> `h3`), explicit `<label for>` on any form inputs, and `alt` attributes on all images.
- **NFR-3.4:** Touch targets at least `44x44px` on mobile navigation and buttons.

### NFR-4: Code Quality, Maintainability & Security
- **NFR-4.1:** Beginner-friendly, cleanly commented HTML5, CSS3 (with CSS custom properties), and JavaScript/jQuery with zero code duplication across pages (shared `css/style.css` and `js/script.js`).
- **NFR-4.2:** Valid HTML5 doctype, `<meta charset="utf-8">`, responsive `<meta name="viewport">`, and unique element `id`s.
- **NFR-4.3:** Third-party CDN resources (Google Fonts, jQuery 3.7.1) loaded over HTTPS, with Subresource Integrity (`integrity` + `crossorigin="anonymous"`) and `defer` on jQuery so rendering is never blocked.
- **NFR-4.4:** Zero JavaScript console errors or failed network requests on load or interaction.

### NFR-5: Deployment & Documentation
- **NFR-5.1:** Include complete `requirements.md`, `plan.md`, and `README.md` (with placeholder replacement guide and deployment instructions).
- **NFR-5.2:** Initialize Git repository and prepare for static hosting deployment (target platform to be confirmed: GitHub Pages and/or AWS S3 / AWS Amplify).

---

## 4. Boundaries & Out of Scope (V1)
- **Always:** Semantic HTML, verified contrast ratios, zero invented personal facts, printable resume stylesheet, clean beginner-readable code.
- **Ask First:** Choice of primary cloud deployment platform (GitHub Pages vs AWS S3/Amplify vs both), whether to include a client-side contact form, and whether project files live at workspace root or inside `resume-biodata-website/`.
- **Never:** React/Angular/Node.js app frameworks, backend APIs or databases, fabricated personal credentials, `outline: none` without replacement focus styles, or unverified `innerHTML` injection.
- **Deferred (V2):** Multi-language i18n toggle, dark/light theme switcher, backend-connected email delivery (e.g., AWS Lambda / Formspree).
