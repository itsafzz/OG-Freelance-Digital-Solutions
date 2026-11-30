# OG — Digital Growth & Marketing Partners · Website

A framework-free static website. No React, no Node.js, no database, no build step.
Works on any standard shared hosting.

```
OG-Website/
├── index.html      page shell + SEO meta tags
├── content.js      ★ ALL editable content lives here
├── styles.css      design (colours/fonts at the top)
├── script.js       renders content.js + interactions (no need to edit)
└── assets/images/
    ├── logo.svg                   header logo (dark)
    ├── logo-light.svg             footer logo (light)
    ├── og-founders.jpg            HERO photo (founders together at a laptop)
    ├── afsal-portrait.jpg         FOUNDERS section – founder 01
    ├── founder-02-portrait.jpg    FOUNDERS section – founder 02
    ├── complyn-screenshot.jpg     PROJECTS – Complyn Advisory Services
    ├── wordchain-screenshot.jpg   PROJECTS – Word Chain Writers
    ├── thinkbio-screenshot.jpg    RESULTS + PROJECTS – ThinkBio.ai
    ├── feathersoft-screenshot.jpg RESULTS + PROJECTS – Feathersoft
    ├── infohealth-screenshot.jpg  RESULTS + PROJECTS – InfoHealth Solutions
    └── comparecosmetic-screenshot.jpg  PROJECTS – CompareCosmetic
```

**Only `og-founders.jpg` and the two logos are included.** `og-founders.jpg` is a *placeholder stand-in* — replace it with your real founder photograph. Any image that is missing automatically shows a neutral placeholder; nothing breaks. No fake logos or screenshots are used.

## Previewing locally
Open `index.html` in a browser. (If you prefer a local server: `python3 -m http.server` in this folder.)

## How to…

**Replace the logo** – Overwrite `assets/images/logo.svg` (and `logo-light.svg` for the dark footer), or change `brand.logo` / `brand.logoLight` in `content.js` to a PNG/SVG path (e.g. `"assets/images/my-logo.png"`). Set `logo: ""` to use the plain typographic “OG.” wordmark.

**Replace the hero / founder photographs** – Save your photos with the same file names in `assets/images/` (`og-founders.jpg`, `afsal-portrait.jpg`, `founder-02-portrait.jpg`) – or change the paths in `content.js` (`hero.image.src`, `founders.items[n].portrait`). Recommended: hero 1200×1500 px portrait crop, portraits 800×1000 px, JPG under ~250 KB.

**Update project screenshots** – Save a screenshot (about 1600×1000 px, JPG/WebP, under ~250 KB) into `assets/images/` with the file name listed above, or change `screenshot:` for that project in `content.js`. Add a logo with `logo: "assets/images/…"`.

**Edit Search Console statistics** – In `content.js` go to `results.performance.items`. Change `clicks`, `impressions`, `position` (leave `""` to hide) and `reportingPeriod`. Numbers are shown exactly as typed (e.g. `"21.2K+"`) and count up when scrolled into view. Set `visible: false` to hide a panel. Case-study figures: `results.caseStudy.metrics`.

**Add or remove projects** – Copy a block in `projects.items`, edit it, and choose `category: "og-led"` (independent OG work) or `"previous"` (previous employer). Keep the two apart. Leave `url: ""` to hide the website link.

**Change website, LinkedIn and CTA links** – `brand.linkedin`, `founders.items[n].linkedin`, `navigation.cta`, `hero.primaryCta`, `contact.primaryCta`, `contact.secondaryCta`, and `footer.socials`.

**Update contact details** – `brand.email`, `brand.linkedin`, `brand.location`. Once a real email address is entered, the “Start a Conversation” button automatically becomes a working `mailto:` link, and the LinkedIn button links to your LinkedIn page. Until then those buttons scroll to the contact details.

**Contact form (optional)** – Set `contact.form.endpoint` to a real form-handling URL (e.g. a Formspree / Getform endpoint). The form is only displayed when an endpoint exists, and shows success only if the server accepts the submission.

**Hide a section** – Set `visible: false` on that section in `content.js` (e.g. `industries: { visible: false, … }`). Menu items that point to hidden sections disappear automatically.

**Testimonials** – Hidden by default. Add genuine, permissioned quotes to `testimonials.items` and set `visible: true`.

## Before you go live (SEO checklist)
1. In `index.html`, replace `https://www.example.com/` in the canonical link, `og:url`, `og:image` and `twitter:image` with your real domain.
2. Set `brand.siteUrl` in `content.js` (used in structured data).
3. Enter the business email and LinkedIn URLs, and the second founder’s name.
4. Add verified reporting periods for the Search Console panels.
5. Confirm the OG-led project descriptions (Complyn, Word Chain Writers) before publishing.

Structured data (ProfessionalService and Person JSON-LD) is generated from `content.js` and only includes facts present there. Founders whose names are still placeholders are left out.

## Uploading to hosting
Upload the **entire contents of this folder** (including `assets/`) to your host’s web root (`public_html`, `www` or `htdocs`) via cPanel File Manager or FTP, keeping the same folder structure. Open your domain to check it.
