# Resume & Bio-data Website

A clean, responsive, multi-page personal **Resume & Bio-data** website built with semantic **HTML5**, **CSS3**, **JavaScript**, and **jQuery** following the complete Software Development Life Cycle (SDLC).

- **Phase 1 — Requirements:** [requirements.md](requirements.md)
- **Phase 2 & 3 — Plan & UI/UX Design:** [plan.md](plan.md)

---

## Project Structure

```text
WebLab1/
├── index.html                        # Home page (hero, snapshot, directory, validated contact form)
├── resume.html                       # Structured Resume (print-ready PDF, skill filters, project toggles)
├── biodata.html                      # Personal Bio-data (tables, quick-copy contact, declaration)
├── css/
│   └── style.css                     # Shared design tokens, responsive rules, and @media print stylesheet
├── js/
│   └── script.js                     # jQuery interactions (mobile nav, filters, accordion, copy, validation)
├── assets/
│   └── images/
│       └── profile-placeholder.svg   # Replace with your portrait photo
├── requirements.md                   # Functional & non-functional requirements
├── plan.md                           # Architecture, UI/UX palette & implementation plan
├── .gitignore
└── README.md
```

---

## Before Publishing: Placeholder Replacement Checklist

Search for `[` across the project (e.g., `Ctrl+Shift+F` in VS Code) to find and replace every placeholder with your verified details:

1. **Profile Photo (`assets/images/`)**
   - Add your portrait photo (for example `assets/images/profile.jpg`) and update the `<img src="...">` and `alt` text in `index.html` and `biodata.html`.
2. **Global Header, Brand Monogram & Footer (`index.html`, `resume.html`, `biodata.html`)**
   - Replace `YN` inside `<span class="brand-mark">` with your initials.
   - Replace `[Your Full Name]` in `<title>`, `.brand`, and `<footer>`.
3. **Home Page (`index.html`)**
   - Hero heading `[Your Full Name]` and short introduction paragraph.
   - Academic snapshot: `[B.Tech / B.E. in Computer Science Engineering]`, `[Your College Name], [20XX – 20XX]`, `[Your City, State, Country]`.
   - Direct contact details (`[your.email@example.com]`, `[+91-00000-00000]`, GitHub, LinkedIn).
   - Contact form recipient attribute on `<form id="contact-form" data-recipient-email="your.email@example.com">`.
4. **Resume Page (`resume.html`)**
   - Header contact row (`Email`, `Phone`, `Location`, `GitHub`, `LinkedIn`) and target role.
   - **Professional Summary / Career Objective**.
   - **Projects** (titles, dates, tech stacks, bullet descriptions, architecture/repo details).
   - **Internships / Experience** (or academic lab/club roles if seeking your first internship).
   - **Achievements**, **Education** (degree, college, years, CGPA/percentage), **Programming Languages**, **Technical Skills**, **Certifications**, and **Contact Information**.
5. **Bio-data Page (`biodata.html`)**
   - Quick-copy button attributes `data-copy-value="..."` for Email and Phone.
   - **Personal Details** table (Full Name, Date of Birth, Gender, Nationality, Father's/Guardian's Name, Mother's Name, Marital Status, Permanent Address).
   - **Languages Known**, **Educational Background**, **Hobbies and Interests**, **Contact Information**, and **Declaration** (`Place`, `Date`, `Signature`).
6. **Optional Code Comment (`css/style.css`)**
   - Update `Author: [Your Full Name]` at the top of `css/style.css`.

---

## Local Preview

Open a terminal in this folder and start any static HTTP server (or open `index.html` directly in a browser with internet access so Google Fonts and jQuery CDN load):

```powershell
# Using Node.js
npx serve .
```

---

## Phase 6 — Deployment Instructions

### Option A: GitHub Pages (Primary)

This folder is already initialized as a local Git repository on branch `main`.

1. **Create a new empty repository on GitHub** (for example `resume-biodata-website`) without adding a README or `.gitignore`.
2. **Link your remote and push:**

```powershell
git remote add origin https://github.com/<your-github-username>/<repo-name>.git
git push -u origin main
```

3. **Enable GitHub Pages:**
   - Open your GitHub repository -> **Settings** -> **Pages**.
   - Under **Build and deployment**, set **Source** to **Deploy from a branch**.
   - Select **Branch:** `main` and **Folder:** `/ (root)`, then click **Save**.
4. **Live URL:**
   - After 1–2 minutes, your site will be live at:
     `https://<your-github-username>.github.io/<repo-name>/`

---

### Option B: AWS S3 Static Website Hosting (Alternative Cloud Platform)

1. Sign in to the **AWS Management Console** and open **S3**.
2. Click **Create bucket**, choose a globally unique bucket name (e.g., `yourname-resume-biodata-site`), and select your preferred region.
3. Under **Block Public Access settings**, uncheck *Block all public access* (for a public static website) and acknowledge the warning.
4. Upload `index.html`, `resume.html`, `biodata.html`, and the `css/`, `js/`, and `assets/` folders to the bucket root.
5. Open **Properties -> Static website hosting -> Edit -> Enable**, set **Index document** to `index.html`, and save.
6. Under **Permissions -> Bucket policy**, add a read-only `s3:GetObject` policy for `arn:aws:s3:::yourname-resume-biodata-site/*` (or front the bucket with **Amazon CloudFront** / **AWS Amplify** for automatic HTTPS).
7. Open the generated S3 website endpoint (or CloudFront `https://...cloudfront.net` URL).
