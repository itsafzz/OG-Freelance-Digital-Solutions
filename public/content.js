/* =====================================================================
   OG — CONTENT.JS
   ---------------------------------------------------------------------
   THE ONE FILE YOU EDIT TO CHANGE THE WEBSITE.

   • Text, links, images, metrics and contact details all live here.
   • Set  visible: false  on any section / project / stat to hide it.
   • Image paths are relative to index.html (e.g. "assets/images/x.jpg").
     If an image is missing, a neutral placeholder is shown instead.
   • Anything written like "[ADD ...]" is a placeholder. Replace it.
   • Keep the quote marks and commas. If the page goes blank, a comma or
     quote mark is probably missing — check the browser console (F12).
   ===================================================================== */

window.OG_CONTENT = {

  /* -------------------------------------------------------------------
     1. BRAND SETTINGS
     ------------------------------------------------------------------- */
  brand: {
    name: "OG ",
    fullName: "OG Freelance Digital Growth & Marketing Partners",
    // Header logo (dark version). Replace the file, or point to a .png/.svg/.jpg.
    // If the file is missing or this is "", a clean typographic "OG." wordmark is used.
    logo: "assets/images/logo.svg",
    // Footer logo (light version for the navy background).
    logoLight: "assets/images/logo-light.svg",
    supportingText: "DIGITAL GROWTH & MARKETING PARTNERS",
    tagline: "Freelance Digital Growth & Marketing Partners",
    footerTagline: "Technical expertise. Strategic growth. Meaningful partnerships.",
    email: "ogdigitalgrowthagency@gmail.com",            // e.g. "hello@yourdomain.com"
    linkedin: "https://www.linkedin.com/company/og-freelance-digital-growth-marketing-partners/",        // e.g. "https://www.linkedin.com/company/..."
    location: "India · Working with global businesses.",
    siteUrl: "",                              // e.g. "https://www.yourdomain.com" (used in structured data)
    copyright: "© 2026 OG Freelance Digital Growth & Marketing Partners. All rights reserved.",
  },

  /* -------------------------------------------------------------------
     2. NAVIGATION & CTA LINKS
     Menu items whose target section is hidden are removed automatically.
     ------------------------------------------------------------------- */
  navigation: {
    links: [
      { label: "Home", href: "#home" },
      { label: "About", href: "#about" },
      { label: "Expertise", href: "#expertise" },
      { label: "Our Approach", href: "#approach" },
      { label: "Results", href: "#results" },
      { label: "Founders", href: "#founders" },
      { label: "Contact", href: "#contact" },
    ],
    cta: { label: "Let's Talk", href: "https://api.whatsapp.com/send/?phone=919656209767&text=Hi%2C+I%27m+interested+in+your+freelance+digital+growth+services.+Could+you+share+more+details" },
  },

  /* -------------------------------------------------------------------
     3. SECTIONS
     ------------------------------------------------------------------- */

  /* ---- HERO ---- (image: assets/images/og-founders.jpg) */
  hero: {
    visible: true,
    label: "INDEPENDENT DIGITAL GROWTH & BUSINESS DEVELOPMENT PARTNERS",
    headline: "We bring digital expertise and business growth together.",
    paragraphs: [
      "OG is an independent digital growth and marketing partnership combining technical expertise, strategic marketing and hands-on business development to help businesses strengthen their digital presence, reach the right audiences and create meaningful growth opportunities.",
      "We bring together the technical execution of digital marketing and the commercial understanding of business development — giving clients a more connected approach to growth.",
    ],
    primaryCta: { label: "Discuss Your Growth Goals", href: "#contact" },
    secondaryCta: { label: "Explore What We Do", href: "#expertise" },
    credibility: [
      "Technical Digital Expertise",
      "Strategic Business Development",
      "Global Project Experience",
    ],
    image: {
      src: "assets/images/og-founders.webp",
      alt: "The two OG founders working together at a laptop",
      caption: "Two founders. Two complementary skill sets.",
    },
  },

  /* ---- ABOUT ---- */
  about: {
    visible: true,
    label: "01 — WHO WE ARE",
    headline: "Two complementary skill sets. One focused approach to business growth.",
    paragraphs: [
      "OG Freelance Digital Growth & Marketing Partners brings together technical expertise and strategic digital business development.",
      "We believe sustainable business growth requires more than visibility alone. It requires the right digital foundations, a clear market strategy, consistent outreach, meaningful client relationships and the ability to turn opportunities into business conversations.",
      "Our partnership connects these capabilities through two complementary professional roles.",
    ],
    pillars: [
      {
        title: "Technical Digital Growth",
        text: "SEO strategy, website development, organic search optimization, content strategy, technical implementation, AI search optimization and performance analysis.",
      },
      {
        title: "Business Development & Client Growth",
        text: "Lead generation, prospect research, strategic outreach, campaign management, client acquisition, partnerships, relationship management and account growth.",
      },
    ],
    closing: "Together, we work across the complete growth journey — from establishing digital visibility to developing meaningful commercial opportunities.",
  },

  /* ---- WHY OG ---- */
  why: {
    visible: true,
    label: "02 — WHY OG",
    headline: "Not just marketing execution. A more connected approach to growth.",
    intro: "Why work with one partnership instead of several disconnected freelancers for different activities?",
    reasons: [
      {
        title: "Two complementary professional capabilities",
        text: "Get technical digital execution and strategic business development through one collaborative partnership.",
      },
      {
        title: "Direct founder involvement",
        text: "Work directly with the professionals responsible for strategy, execution, communication and delivery. No unnecessary layers of account managers or complicated agency structures.",
      },
      {
        title: "Strategy connected to execution",
        text: "We look beyond individual marketing activities. Our approach connects website performance, search visibility, outreach, customer acquisition and business objectives.",
      },
      {
        title: "Experience across different industries",
        text: "Our professional experience includes healthcare, pharmaceuticals, B2B technology, AI solutions, Agritech, Fintech, academic services, branding and international business environments.",
      },
      {
        title: "Flexible and relationship-focused",
        text: "We work through collaborative freelance partnerships, adapting our involvement to the business, project requirements and growth objectives.",
      },
    ],
    closing: "A practical partnership built around expertise, accountability and business outcomes.",
  },

  /* ---- EXPERTISE ---- */
  expertise: {
    visible: true,
    label: "03 — WHAT WE BRING TO THE TABLE",
    headline: "From digital foundations to meaningful business opportunities.",
    columns: [
      {
        tag: "Muhammed Afsal",
        title: "Digital Growth & Technical Marketing",
        role: "Digital Growth & SEO Specialist",
        description: "Technical digital expertise focused on improving website performance, search visibility and sustainable organic growth.",
        groups: [
          { title: "Technical SEO", items: ["Website audits and technical optimization", "Crawlability and indexing", "Website architecture", "Core Web Vitals", "Structured data and technical improvements"] },
          { title: "Organic Search Strategy", items: ["Keyword research and search intent", "Competitor research", "On-page SEO", "Content strategy and optimization", "Organic traffic growth"] },
          { title: "AEO, GEO & AI Search", items: ["Answer Engine Optimization", "Generative Engine Optimization", "AI search visibility", "Entity relevance and topical authority", "Content optimization for evolving search experiences"] },
          { title: "Website Development & Optimization", items: ["WordPress website development", "Website redesign and structure", "Landing page optimization", "SEO-friendly website architecture", "Website performance and analytics"] },
        ],
      },
      {
        tag: "Shruti Franklin",
        title: "Business Development & Client Growth",
        role: "Business Development & Client Growth Strategist",
        description: "Strategic business development experience focused on identifying opportunities, building relationships, acquiring clients and supporting sustainable business expansion.",
        groups: [
          { title: "Business Development", items: ["B2B business development", "Market and prospect research", "Lead generation", "Client acquisition", "Opportunity identification"] },
          { title: "Strategic Outreach & Campaigns", items: ["Email and direct outreach", "Prospect engagement", "Campaign planning and coordination", "Lead nurturing", "Business proposal development"] },
          { title: "Client Relationship Management", items: ["Client communication and handling", "Discovery calls", "Relationship development", "Negotiation and partnerships", "Account management and client retention"] },
          { title: "Industry & Market Experience", items: ["Healthcare and pharmaceutical sectors", "Education and academic services", "Overseas education and international markets", "Branding and business services", "B2B and non-healthcare recruitment"] },
        ],
      },
    ],
  },

  /* ---- RESULTS & PROFESSIONAL EXPERIENCE ---- */
  results: {
    visible: true,
    label: "04 — EXPERIENCE BACKED BY EVIDENCE",
    headline: "Professional experience. Measurable digital performance. Documented business impact.",

    /* A. ORGANIC SEARCH PERFORMANCE
       Figures are shown EXACTLY as written (e.g. "8.89K"). They count up when scrolled into view.
       Leave position: "" to hide the average position. Leave reportingPeriod: "" until verified. */
    performance: {
      visible: true,
      eyebrow: "A — ORGANIC SEARCH PERFORMANCE",
      title: "Selected professional project experience",
      disclaimer: "Historical Google Search Console figures from selected professional projects completed in previous roles. They are not current live analytics and are not presented as results generated independently by OG.",
      periodFallback: "Reporting period: 11/30/2026",
      items: [
        {
          visible: true,
          project: "ThinkBio.ai",
          url: "https://thinkbio.ai/",
          logo: "",                                              // e.g. "assets/images/thinkbio-logo.png"
          screenshot: "assets/images/thinkbio-screenshot.jpg",
          clicks: "8.89K",
          impressions: "330K",
          position: "16.2",
          reportingPeriod: "11/30/2026",                                   // e.g. "Jan–Jun 2025"
          source: "Google Search Console",
          context: "Organic search performance recorded for the ThinkBio.ai website during the documented reporting period.",
        },
        {
          visible: true,
          project: "Feathersoft Info Solutions",
          url: "https://feathersoft.com/",
          logo: "",
          screenshot: "assets/images/feathersoft-screenshot.jpg",
          clicks: "21.2K+",
          impressions: "1.75M",
          position: "",
          reportingPeriod: "11/30/2026",
          source: "Google Search Console",
          context: "Organic search performance recorded for the Feathersoft Info Solutions website.",
        },
        {
          visible: true,
          project: "InfoHealth Solutions",
          url: "https://www.infohealth-solutions.co.uk/",
          logo: "",
          screenshot: "assets/images/infohealth-screenshot.jpg",
          clicks: "7.6K",
          impressions: "176K",
          position: "",
          reportingPeriod: "",
          source: "Google Search Console",
          context: "Organic search performance recorded for the InfoHealth Solutions website.",
        },
      ],
    },

    /* B. CASE STUDY */
    caseStudy: {
      visible: true,
      eyebrow: "B — SEO-DRIVEN INBOUND LEAD GENERATION",
      projectLabel: "B2B TECHNOLOGY & AI SOLUTIONS",
      title: "Organic visibility that supported inbound business enquiries",
      role: "SEO Analyst — Previous Professional Experience",
      description: "Contributed to organic search visibility and inbound acquisition for a B2B technology and AI solutions company, targeting enterprise decision-makers across healthcare, pharmaceuticals, banking, manufacturing and technology.",
      metricsHeading: "DOCUMENTED BUSINESS IMPACT",
      metrics: [
        { value: "30", label: "Inbound business enquiries", note: "Recorded in the internal lead tracker." },
        { value: "18", label: "Enquiries handed over", note: "Passed to relevant internal teams." },
        { value: "6", label: "Opportunities with follow-up", note: "Further engagement or follow-up activity recorded." },
        { value: "4", label: "Presales assignments", note: "Involving proposals, SOWs and capability presentations." },
      ],
      reachHeading: "INDUSTRY REACH",
      reachIntro: "Inbound enquiries covered:",
      reach: [
        "Global technology enterprises",
        "Pharmaceutical organisations",
        "Healthcare providers",
        "Financial institutions",
        "Industrial businesses",
      ],
      contributionHeading: "MY CONTRIBUTION",
      contribution: "SEO strategy, keyword research, content optimization, technical SEO, organic search visibility and support for inbound opportunity handoffs.",
      attribution: "Historical professional experience. Business enquiry and opportunity figures are based on internal lead-tracking records from the previous company.",
    },
  },

  /* ---- INDUSTRIES ----
     icon options: "health", "tech", "education", "globe", "briefcase" */
  industries: {
    visible: true,
    label: "05 — INDUSTRIES WE UNDERSTAND",
    headline: "Experience across diverse industries and business environments.",
    note: "Combined professional industry exposure and relevant capabilities of the OG founders.",
    items: [
      { icon: "health", title: "Healthcare & Life Sciences", text: "Healthcare providers, health technology, pharmaceutical businesses and medical solutions." },
      { icon: "tech", title: "B2B Technology & AI", text: "Technology companies, enterprise solutions, AI services and digital transformation." },
      { icon: "education", title: "Education & Academic Services", text: "Academic consulting, education services, student-focused businesses and educational brands." },
      { icon: "globe", title: "International & Overseas Services", text: "International markets, overseas education services, global business outreach and client engagement." },
      { icon: "briefcase", title: "Branding & Business Services", text: "Brand development, professional services, recruitment and business consulting." },
    ],
  },

  /* ---- SELECTED PROJECTS ----
     category: "og-led"   = independent / OG-led project
               "previous" = previous professional experience (keep these separate!)
     Leave url: "" to hide the website link. Leave screenshot missing to show a placeholder.
     Edit the involvement / responsibilities as soon as the real scope is confirmed. */
  projects: {
    visible: true,
    label: "06 — SELECTED WORK",
    headline: "Different industries. Different challenges. A consistent focus on growth.",
    groups: [
      { category: "og-led", title: "Independent / OG-led projects", text: "Projects delivered independently under the OG partnership." },
      { category: "previous", title: "Previous professional experience", text: "Projects from the founders' previous roles. These are not part of OG's independent portfolio." },
    ],
    items: [
      {
        visible: true,
        category: "og-led",
        name: "Complyn Advisory Services",
        industry: "Advisory services",
        url: "https://complynadvisoryservices.com/",                                                    // [ADD WEBSITE URL]
        logo: "",                                                   // e.g. "assets/images/complyn-logo.png"
        screenshot: "assets/images/complyn-screenshot.jpg",
        involvement: "Independent project delivered under the OG partnership. Scope description to be confirmed.",   // EDIT
        responsibilities: [],                                       // EDIT: e.g. ["Website development", "SEO"]
        results: "",                                                // EDIT: only add verified results
      },
      {
        visible: true,
        category: "og-led",
        name: "Word Chain Writers",
        industry: "Content & writing services",
        url: "https://wordchainwriters.com/",
        logo: "",
        screenshot: "assets/images/wordchain-screenshot.jpg",
        involvement: "Independent project delivered under the OG partnership. Scope description to be confirmed.",   // EDIT
        responsibilities: [],
        results: "",
      },
      {
        visible: true,
        category: "previous",
        name: "ThinkBio.ai",
        industry: "AI in Healthcare",
        url: "https://thinkbio.ai/",
        logo: "",
        screenshot: "assets/images/thinkbio-screenshot.jpg",
        involvement: "SEO work completed as part of previous professional experience.",
        responsibilities: ["Organic search and SEO"],
        results: "8.89K Google Search clicks · 330K impressions · 16.2 average position (Search Console, historical).",
      },
      {
        visible: true,
        category: "previous",
        name: "Feathersoft Info Solutions",
        industry: "Saas/Technology services",
        url: "https://feathersoft.com/",
        logo: "",
        screenshot: "assets/images/feathersoft-screenshot.jpg",
        involvement: "SEO work completed as part of previous professional experience at Feathersoft Info Solutions.",
        responsibilities: ["Organic search and SEO"],
        results: "21.2K+ Google Search clicks · 1.75M impressions (Search Console, historical).",
      },
      {
        visible: true,
        category: "previous",
        name: "InfoHealth Solutions",
        industry: "Healthcare Ai & Technology",
        url: "https://www.infohealth-solutions.co.uk/",
        logo: "",
        screenshot: "assets/images/infohealth-screenshot.jpg",
        involvement: "SEO work completed as part of previous professional experience.",
        responsibilities: ["Organic search and SEO"],
        results: "7.6K Google Search clicks · 176K impressions (Search Console, historical).",
      },
      {
        visible: true,
        category: "previous",
        name: "CompareCosmetic",
        industry: "Cosmetics · UK-focused project",
        url: "https://www.comparecosmetic.com/",
        logo: "",
        screenshot: "assets/images/comparecosmetic-screenshot.jpg",
        involvement: "UK-focused project completed as part of previous professional experience.",
        responsibilities: ["Organic search and SEO"],
        results: "",
      },
    ],
  },

  /* ---- FOUNDERS ----
     Portrait files: assets/images/afsal-portrait.jpg, assets/images/founder-02-portrait.jpg
     Names starting with "[" are treated as placeholders (kept out of structured data). */
  founders: {
    visible: true,
    label: "07 — THE PEOPLE BEHIND OG",
    headline: "Two professionals. Complementary expertise. Shared commitment to growth.",
    intro: "OG brings together technical digital expertise and strategic business development. Our partnership combines hands-on execution, commercial understanding and client-focused thinking to support businesses through different stages of growth.",
    focusHeading: "PROFESSIONAL FOCUS",
    projectsHeading: "SELECTED PREVIOUS PROJECT EXPERIENCE",
    items: [
      {
        number: "01",
        name: "Muhammed Afsal",
        role: "Digital Growth & SEO Specialist",
        experience: "3+ Years Experience",
        previousCompany: "Ex-Feathersoft Info Solutions",
        portrait: "assets/images/afsal-portrait.png",
        portraitAlt: "Portrait of Afsal, Digital Growth & SEO Specialist at OG",
        linkedin: "https://www.linkedin.com/in/muhammed-afsal-m-seo-expert/",
        bio: "An SEO professional with hands-on experience across UK- and US-focused projects, combining technical implementation, search strategy, content optimization and performance analysis to improve digital visibility.",
        focus: [
          "Technical SEO and website optimization",
          "SEO strategy and organic growth",
          "Keyword research and search intent",
          "Content strategy and on-page optimization",
          "AEO, GEO and AI Search Optimization",
          "WordPress website development",
          "SEO analytics and performance measurement",
        ],
        previousProjects: ["Feathersoft, ThinkBio.Ai, InfoHealth Solutions - US focused ", "", "CompareCosmetic — UK-focused"],
      },
      {
        number: "02",
        name: "Shruti Franklin",
        role: "Business Development & Client Growth Strategist",
        experience: "7+ Years Experience",
        previousCompany: "Ex-Affiniks International",
        portrait: "assets/images/sruthi-portrait.png",
        portraitAlt: "Portrait of OG founder, Business Development & Client Growth Strategist",
        linkedin: "https://www.linkedin.com/in/shrutifranklinbdhr",
        bio: "A business development professional with extensive experience in B2B engagement, client handling, relationship management and identifying business opportunities across multiple industries.",
        focus: [
          "B2B business development",
          "Lead generation and prospect research",
          "Client acquisition and relationship management",
          "Discovery calls and business proposals",
          "Negotiation and strategic partnerships",
          "Healthcare and non-healthcare recruitment",
          "Education consulting and branding",
          "Account management and client retention",
        ],
        previousProjects: ["Affiniks International, 3C brandhub, Anjitvs"],
      },
    ],
  },

  /* ---- OUR APPROACH ---- */
  approach: {
    visible: true,
    label: "08 — OUR APPROACH",
    headline: "A practical process. Two perspectives. One shared direction.",
    steps: [
      { title: "Understand", text: "We understand your business, audience, market, existing challenges and growth objectives." },
      { title: "Identify", text: "We assess opportunities across digital performance, search visibility, customer acquisition and business development." },
      { title: "Execute", text: "We implement the agreed activities across digital strategy, website optimization, outreach, campaigns and client engagement." },
      { title: "Measure & Improve", text: "We review available performance data, assess progress, communicate findings and refine the approach." },
    ],
  },

  /* ---- TESTIMONIALS ----
     Hidden until you have genuine testimonials AND permission to publish them.
     To show: add real entries below and set visible: true. */
  testimonials: {
    visible: false,
    label: "— CLIENT FEEDBACK",
    headline: "What clients say",
    items: [
      // { quote: "Add a genuine client quote here.", name: "Client Name", role: "Job title, Company", logo: "" },
    ],
  },

  /* ---- CONTACT ---- */
  contact: {
    visible: true,
    label: "09 — LET'S TALK",
    headline: "Let's build something meaningful together.",
    text: "Whether you're looking to strengthen your digital presence, improve organic visibility, generate qualified business enquiries or develop stronger client relationships, OG brings together the expertise and practical approach to help move your business forward.",
    // Leave href "" to automatically use the business email (mailto:) once it is added.
    primaryCta: { label: "Start a Conversation", href: "", emailSubject: "Enquiry from the OG website" },
    // Leave href "" to automatically use brand.linkedin
    secondaryCta: { label: "Connect With Us on LinkedIn", href: "" },
    detailLabels: {
      email: "Business email",
      linkedin: "OG on LinkedIn",
      founders: "Founder LinkedIn profiles",
      location: "Location",
    },
    /* CONTACT FORM — only shown when a real endpoint is added.
       Works with Formspree, Getform, Basin, a Google Apps Script web app, or your own endpoint.
       Example: endpoint: "https://formspree.io/f/yourFormId"
       Leave endpoint: "" and no form is shown (visitors use the email / LinkedIn links). */
    form: {
      endpoint: "",
      heading: "Send us a message",
      submitLabel: "Send message",
      successMessage: "Thank you — your message has been sent. We'll get back to you soon.",
      errorMessage: "Sorry, your message could not be sent. Please email us directly instead.",
    },
  },

  /* ---- FOOTER ---- */
  footer: {
    links: [
      { label: "About", href: "#about" },
      { label: "Expertise", href: "#expertise" },
      { label: "Results", href: "#results" },
      { label: "Founders", href: "#founders" },
      { label: "Contact", href: "#contact" },
    ],
    // Links with an invalid / placeholder url are skipped automatically.
    socials: [
      { label: "LinkedIn", url: "" },   // 
      { label: "Instagram", url: "https://www.instagram.com/og.digitalgrowth/" },
      // { label: "Instagram", url: "https://www.instagram.com/..." },
    ],
  },
};
