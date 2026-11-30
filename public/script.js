/* =====================================================================
   OG — SCRIPT.JS
   Renders the page from content.js and adds light interactions.
   You normally do NOT need to edit this file — edit content.js instead.
   ===================================================================== */
(function () {
  "use strict";

  var C = window.OG_CONTENT;
  if (!C) {
    console.error("OG: content.js did not load or contains a syntax error.");
    return;
  }

  /* ---------- helpers ---------- */
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function isPlaceholder(s) { return !s || /^\s*\[.*\]\s*$/.test(s); }
  function isEmail(s) { return /^[^\s@\[\]]+@[^\s@\[\]]+\.[^\s@\[\]]+$/.test(s || ""); }
  function isWebUrl(s) { return /^https?:\/\//i.test(s || ""); }
  function isHref(s) { return /^(https?:\/\/|mailto:|tel:|#|\/|\.)/i.test(s || ""); }
  function extAttrs(url) { return isWebUrl(url) ? ' target="_blank" rel="noopener noreferrer"' : ""; }
  function arrow(dir) { return '<span class="arrow" aria-hidden="true">' + (dir || "↗") + "</span>"; }

  var ICONS = {
    health: '<path d="M3 12h4l2-5 4 10 2-5h6"/><path d="M12 21C5 16 3 12.5 3 9a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 21 9"/>',
    tech: '<rect x="6" y="6" width="12" height="12"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',
    education: '<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11.5V16c0 1.5 2.7 3 6 3s6-1.5 6-3v-4.5"/><path d="M22 9v6"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
    briefcase: '<rect x="3" y="7" width="18" height="13"/><path d="M9 7V4h6v3M3 13h18"/>'
  };
  function icon(name) {
    return '<svg class="ico" viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" aria-hidden="true">' + (ICONS[name] || ICONS.briefcase) + "</svg>";
  }

  /* images: always wrapped so aspect ratio is fixed; fallbacks handled globally */
  function placeholder(label, kind) {
    return '<div class="ph ph--' + kind + '" role="img" aria-label="' + esc(label) + '"><span class="ph__mark">OG<i></i></span><span class="ph__label">' + esc(label) + "</span></div>";
  }
  function picture(src, alt, kind, label, eager) {
    if (!src) return placeholder(label, kind);
    return '<img src="' + esc(src) + '" alt="' + esc(alt) + '"' + (eager ? ' fetchpriority="high"' : ' loading="lazy"') + ' decoding="async" data-fallback="' + kind + '" data-label="' + esc(label) + '">';
  }

  document.addEventListener("error", function (e) {
    var t = e.target;
    if (!t || t.tagName !== "IMG" || !t.getAttribute("data-fallback")) return;
    var kind = t.getAttribute("data-fallback");
    var label = t.getAttribute("data-label") || "Image to be added";
    var holder = document.createElement("div");
    if (kind === "logo-small") { t.remove(); return; }
    if (kind === "wordmark") {
      holder.innerHTML = '<span class="wordmark">' + esc(C.brand.name) + "<i></i></span>";
    } else {
      holder.innerHTML = placeholder(label, kind);
    }
    t.replaceWith(holder.firstChild);
  }, true);

  /* ---------- shared fragments ---------- */
  function secHead(label, headline, intro) {
    return '<div class="sec-head reveal"><p class="label"><span class="label__line"></span>' + esc(label) + "</p><h2>" + esc(headline) + "</h2>" +
      (intro ? '<p class="sec-head__intro">' + esc(intro) + "</p>" : "") + "</div>";
  }
  function section(id, cls, inner) {
    return '<section class="section ' + cls + '" id="' + id + '" aria-labelledby="' + id + '-title">' + inner + "</section>";
  }
  function bullets(items, cls) {
    if (!items || !items.length) return "";
    return '<ul class="bullets ' + (cls || "") + '">' + items.map(function (i) { return "<li>" + esc(i) + "</li>"; }).join("") + "</ul>";
  }
  function count(value, cls) {
    return '<span class="count ' + (cls || "") + '" data-count="' + esc(value) + '">' + esc(value) + "</span>";
  }
  // gives the section h2 its id for aria-labelledby
  function withTitleId(html, id) { return html.replace("<h2>", '<h2 id="' + id + '-title">'); }

  /* ---------- section renderers ---------- */
  function renderHero() {
    var h = C.hero; if (!h || h.visible === false) return "";
    var img = h.image || {};
    return '<section class="hero" id="home" aria-labelledby="home-title"><div class="container hero__grid">' +
      '<div class="hero__text">' +
        '<p class="label reveal"><span class="label__line label__line--teal"></span>' + esc(h.label) + "</p>" +
        '<h1 id="home-title" class="reveal" style="--d:.08s">' + esc(h.headline) + "</h1>" +
        (h.paragraphs || []).map(function (p, i) { return '<p class="hero__p' + (i ? " hero__p--sub" : "") + ' reveal" style="--d:' + (0.16 + i * 0.06) + 's">' + esc(p) + "</p>"; }).join("") +
        '<div class="hero__cta reveal" style="--d:.3s">' +
          '<a class="btn" href="' + esc(h.primaryCta.href) + '">' + esc(h.primaryCta.label) + " " + arrow("↗") + "</a>" +
          '<a class="link-arrow" href="' + esc(h.secondaryCta.href) + '">' + esc(h.secondaryCta.label) + " " + arrow("↓") + "</a>" +
        "</div>" +
      "</div>" +
      '<figure class="hero__figure reveal" style="--d:.2s"><div class="hero__media media">' +
        picture(img.src, img.alt, "hero", "Founder photograph to be added", true) +
      "</div>" + (img.caption ? "<figcaption>" + esc(img.caption) + "</figcaption>" : "") + "</figure>" +
      "</div>" +
      '<div class="container"><ul class="credibility reveal">' + (h.credibility || []).map(function (c) { return "<li>" + esc(c) + "</li>"; }).join("") + "</ul></div>" +
      "</section>";
  }

  function renderAbout() {
    var a = C.about; if (!a || a.visible === false) return "";
    return section("about", "about",
      '<div class="container about__grid">' +
        withTitleId(secHead(a.label, a.headline), "about") +
        '<div class="about__body reveal" style="--d:.1s">' +
          (a.paragraphs || []).map(function (p, i) { return '<p class="' + (i === 0 ? "lead" : "") + '">' + esc(p) + "</p>"; }).join("") +
          '<div class="pillars">' + (a.pillars || []).map(function (p, i) {
            return '<article class="pillar"><span class="pillar__n">0' + (i + 1) + "</span><h3>" + esc(p.title) + "</h3><p>" + esc(p.text) + "</p></article>";
          }).join("") + "</div>" +
          '<p class="closing-line">' + esc(a.closing) + "</p>" +
        "</div>" +
      "</div>");
  }

  function renderWhy() {
    var w = C.why; if (!w || w.visible === false) return "";
    return section("why", "why section--white",
      '<div class="container">' + withTitleId(secHead(w.label, w.headline, w.intro), "why") +
      '<ol class="reasons">' + (w.reasons || []).map(function (r, i) {
        var n = (i + 1 < 10 ? "0" : "") + (i + 1);
        return '<li class="reason reveal"><span class="reason__n"><i></i>' + n + "</span><h3>" + esc(r.title) + "</h3><p>" + esc(r.text) + "</p></li>";
      }).join("") + "</ol>" +
      '<p class="statement reveal">' + esc(w.closing) + "</p></div>");
  }

  function renderExpertise() {
    var x = C.expertise; if (!x || x.visible === false) return "";
    return section("expertise", "expertise",
      '<div class="container">' + withTitleId(secHead(x.label, x.headline), "expertise") +
      '<div class="expertise__grid">' + (x.columns || []).map(function (c, i) {
        return '<article class="xcol reveal" style="--d:' + i * 0.1 + 's">' +
          '<p class="tag">' + esc(c.tag) + "</p><h3>" + esc(c.title) + '</h3><p class="xcol__role">' + esc(c.role) + '</p><p class="xcol__desc">' + esc(c.description) + "</p>" +
          '<div class="xgroups">' + (c.groups || []).map(function (g) {
            return '<div class="xgroup"><h4>' + esc(g.title) + "</h4>" + bullets(g.items) + "</div>";
          }).join("") + "</div></article>";
      }).join("") + "</div></div>");
  }

  function renderPerformance(p) {
    if (!p || p.visible === false) return "";
    var items = (p.items || []).filter(function (i) { return i.visible !== false; });
    if (!items.length) return "";
    return '<div class="perf">' +
      '<div class="perf__head reveal"><p class="eyebrow">' + esc(p.eyebrow) + "</p><h3>" + esc(p.title) + '</h3></div>' +
      '<p class="notice reveal">' + esc(p.disclaimer) + "</p>" +
      '<div class="perf__grid">' + items.map(function (i, idx) {
        return '<article class="panel reveal" style="--d:' + idx * 0.1 + 's">' +
          '<div class="panel__media media">' + picture(i.screenshot, "Screenshot of the " + i.project + " website", "screenshot", i.project + " — screenshot to be added") + "</div>" +
          '<div class="panel__body">' +
            '<div class="panel__top">' + (i.logo ? '<img class="logo-small" src="' + esc(i.logo) + '" alt="' + esc(i.project) + ' logo" loading="lazy" data-fallback="logo-small">' : "") +
            "<h4>" + esc(i.project) + "</h4></div>" +
            '<p class="stat-label">Google Search clicks</p>' + count(i.clicks, "num num--xl") +
            '<dl class="panel__sec"><div><dt>Google Search impressions</dt><dd>' + count(i.impressions, "num num--md") + "</dd></div>" +
            (i.position ? "<div><dt>Average search position</dt><dd>" + count(i.position, "num num--md") + "</dd></div>" : "") + "</dl>" +
            '<p class="panel__ctx">' + esc(i.context) + "</p>" +
            '<p class="panel__meta">' + esc(i.reportingPeriod ? "Reporting period: " + i.reportingPeriod : p.periodFallback || "") + (i.source ? " · Source: " + esc(i.source) : "") + "</p>" +
            (isWebUrl(i.url) ? '<a class="link-arrow link-arrow--sm" href="' + esc(i.url) + '"' + extAttrs(i.url) + ">Visit " + esc(i.project) + " " + arrow("↗") + "</a>" : "") +
          "</div></article>";
      }).join("") + "</div></div>";
  }

  function renderCaseStudy(cs) {
    if (!cs || cs.visible === false) return "";
    return '<div class="case reveal">' +
      '<div class="case__grid">' +
        '<div class="case__intro"><p class="eyebrow">' + esc(cs.eyebrow) + '</p><p class="tag">' + esc(cs.projectLabel) + "</p><h3>" + esc(cs.title) + "</h3>" +
        '<p class="case__role">' + esc(cs.role) + "</p><p>" + esc(cs.description) + "</p></div>" +
        '<div class="case__metrics"><p class="mini-label">' + esc(cs.metricsHeading) + "</p>" +
        '<dl class="metrics">' + (cs.metrics || []).map(function (m) {
          return '<div class="metric">' + "<dt>" + esc(m.label) + "</dt><dd>" + count(m.value, "num num--lg") + "<span>" + esc(m.note) + "</span></dd></div>";
        }).join("") + "</dl></div>" +
      "</div>" +
      '<div class="case__foot">' +
        '<div><p class="mini-label">' + esc(cs.reachHeading) + "</p><p class=\"case__reach-intro\">" + esc(cs.reachIntro) + "</p>" +
          '<ul class="chips">' + (cs.reach || []).map(function (r) { return "<li>" + esc(r) + "</li>"; }).join("") + "</ul></div>" +
        '<div><p class="mini-label">' + esc(cs.contributionHeading) + "</p><p>" + esc(cs.contribution) + "</p></div>" +
      "</div>" +
      '<p class="attribution">' + esc(cs.attribution) + "</p></div>";
  }

  function renderResults() {
    var r = C.results; if (!r || r.visible === false) return "";
    return section("results", "results section--white",
      '<div class="container">' + withTitleId(secHead(r.label, r.headline), "results") +
      renderPerformance(r.performance) + renderCaseStudy(r.caseStudy) + "</div>");
  }

  function renderIndustries() {
    var d = C.industries; if (!d || d.visible === false) return "";
    return section("industries", "industries",
      '<div class="container">' + withTitleId(secHead(d.label, d.headline, d.note), "industries") +
      '<ul class="ind-grid reveal">' + (d.items || []).map(function (i, idx) {
        return '<li class="ind"><span class="ind__top">' + icon(i.icon) + '<span class="ind__n">0' + (idx + 1) + "</span></span><h3>" + esc(i.title) + "</h3><p>" + esc(i.text) + "</p></li>";
      }).join("") + "</ul></div>");
  }

  function renderProject(p, idx) {
    var og = p.category === "og-led";
    return '<article class="project reveal" style="--d:' + (idx % 2) * 0.1 + 's">' +
      '<div class="project__media media">' + picture(p.screenshot, "Screenshot of the " + p.name + " website", "screenshot", p.name + " — screenshot to be added") + "</div>" +
      '<div class="project__meta"><span class="chip-tag ' + (og ? "chip-tag--lime" : "") + '">' + (og ? "OG-led project" : "Previous experience") + "</span>" +
      '<span class="project__industry">' + esc(p.industry) + "</span></div>" +
      '<div class="project__title">' + (p.logo ? '<img class="logo-small" src="' + esc(p.logo) + '" alt="' + esc(p.name) + ' logo" loading="lazy" data-fallback="logo-small">' : "") + "<h4>" + esc(p.name) + "</h4></div>" +
      "<p>" + esc(p.involvement) + "</p>" +
      (p.responsibilities && p.responsibilities.length ? '<p class="mini-label">Services / responsibilities</p>' + bullets(p.responsibilities) : "") +
      (p.results ? '<p class="project__results"><strong>Verified results:</strong> ' + esc(p.results) + "</p>" : "") +
      (isWebUrl(p.url) ? '<a class="link-arrow link-arrow--sm" href="' + esc(p.url) + '"' + extAttrs(p.url) + ">Visit website " + arrow("↗") + "</a>" : "") +
      "</article>";
  }

  function renderProjects() {
    var s = C.projects; if (!s || s.visible === false) return "";
    var items = (s.items || []).filter(function (i) { return i.visible !== false; });
    var groups = (s.groups || []).map(function (g) {
      var list = items.filter(function (i) { return i.category === g.category; });
      if (!list.length) return "";
      return '<div class="pgroup"><div class="pgroup__head reveal"><h3>' + esc(g.title) + "</h3><p>" + esc(g.text) + "</p></div>" +
        '<div class="project-grid">' + list.map(renderProject).join("") + "</div></div>";
    }).join("");
    return section("projects", "projects section--white", '<div class="container">' + withTitleId(secHead(s.label, s.headline), "projects") + groups + "</div>");
  }

  function renderFounders() {
    var f = C.founders; if (!f || f.visible === false) return "";
    return section("founders", "founders",
      '<div class="container">' +
      '<div class="founders__head">' + withTitleId(secHead(f.label, f.headline), "founders") + '<p class="founders__intro reveal" style="--d:.1s">' + esc(f.intro) + "</p></div>" +
      (f.items || []).map(function (p) {
        var initials = isPlaceholder(p.name) ? "OG" : p.name;
        return '<article class="profile reveal">' +
          '<div class="profile__portrait"><div class="media media--portrait">' + picture(p.portrait, p.portraitAlt || "Portrait of " + p.name, "portrait", "Portrait of " + initials + " — to be added") + "</div></div>" +
          '<div class="profile__info"><p class="tag">FOUNDER ' + esc(p.number) + "</p><h3>" + esc(p.name) + '</h3><p class="profile__role">' + esc(p.role) + "</p>" +
          '<p class="profile__exp"><span>' + esc(p.experience) + "</span><span>" + esc(p.previousCompany) + "</span></p>" +
          "<p>" + esc(p.bio) + "</p>" +
          (isWebUrl(p.linkedin) ? '<a class="link-arrow link-arrow--sm" href="' + esc(p.linkedin) + '"' + extAttrs(p.linkedin) + ">LinkedIn profile " + arrow("↗") + "</a>" : "") +
          "</div>" +
          '<div class="profile__focus"><p class="mini-label">' + esc(f.focusHeading) + "</p>" + bullets(p.focus) +
          (p.previousProjects && p.previousProjects.length ? '<p class="mini-label mini-label--gap">' + esc(f.projectsHeading) + "</p>" + bullets(p.previousProjects, "bullets--teal") : "") +
          "</div></article>";
      }).join("") + "</div>");
  }

  function renderApproach() {
    var a = C.approach; if (!a || a.visible === false) return "";
    return section("approach", "approach section--white",
      '<div class="container">' + withTitleId(secHead(a.label, a.headline), "approach") +
      '<ol class="steps">' + (a.steps || []).map(function (s, i) {
        return '<li class="step reveal" style="--d:' + i * 0.1 + 's"><span class="step__marker" aria-hidden="true"></span><span class="step__n">0' + (i + 1) + "</span><h3>" + esc(s.title) + "</h3><p>" + esc(s.text) + "</p></li>";
      }).join("") + "</ol></div>");
  }

  function renderTestimonials() {
    var t = C.testimonials; if (!t || t.visible !== true || !(t.items || []).length) return "";
    return section("testimonials", "testimonials",
      '<div class="container">' + withTitleId(secHead(t.label, t.headline), "testimonials") +
      '<div class="quotes">' + t.items.map(function (q) {
        return '<figure class="quote reveal"><blockquote>' + esc(q.quote) + "</blockquote><figcaption><strong>" + esc(q.name) + "</strong><span>" + esc(q.role) + "</span></figcaption></figure>";
      }).join("") + "</div></div>");
  }

  /* contact */
  function contactHrefs() {
    var c = C.contact, b = C.brand, hasMail = isEmail(b.email), hasForm = !!(c.form && c.form.endpoint);
    var primary = c.primaryCta.href || (hasMail ? "mailto:" + b.email + "?subject=" + encodeURIComponent(c.primaryCta.emailSubject || "") : (hasForm ? "#contact-form" : "#contact-details"));
    var secondary = c.secondaryCta.href || (isWebUrl(b.linkedin) ? b.linkedin : "#contact-details");
    return { primary: primary, secondary: secondary };
  }
  function detail(label, valueHtml) {
    return '<div class="detail"><dt>' + esc(label) + "</dt><dd>" + valueHtml + "</dd></div>";
  }
  function linkOrText(url, text) {
    return isWebUrl(url) ? '<a href="' + esc(url) + '"' + extAttrs(url) + ">" + esc(text || url) + "</a>" : '<span class="placeholder-text">' + esc(url) + "</span>";
  }

  function renderContact() {
    var c = C.contact; if (!c || c.visible === false) return "";
    var b = C.brand, h = contactHrefs(), L = c.detailLabels || {};
    var founders = (C.founders && C.founders.items || []).map(function (f) {
      var nm = isPlaceholder(f.name) ? "Founder " + f.number : f.name;
      return "<li>" + (isWebUrl(f.linkedin) ? '<a href="' + esc(f.linkedin) + '"' + extAttrs(f.linkedin) + ">" + esc(nm) + " ↗</a>" : esc(nm) + ': <span class="placeholder-text">' + esc(f.linkedin) + "</span>") + "</li>";
    }).join("");
    var form = c.form && c.form.endpoint ?
      '<form class="form reveal" id="contact-form" action="' + esc(c.form.endpoint) + '" method="POST" novalidate>' +
        "<h3>" + esc(c.form.heading) + "</h3>" +
        '<div class="form__row"><label>Name<input type="text" name="name" autocomplete="name" required></label>' +
        '<label>Email<input type="email" name="email" autocomplete="email" required></label></div>' +
        '<label>Company (optional)<input type="text" name="company" autocomplete="organization"></label>' +
        '<label>How can we help?<textarea name="message" rows="5" required></textarea></label>' +
        '<input type="text" name="_gotcha" tabindex="-1" autocomplete="off" class="hp" aria-hidden="true">' +
        '<button class="btn" type="submit">' + esc(c.form.submitLabel) + " " + arrow("↗") + "</button>" +
        '<p class="form__status" role="status" aria-live="polite"></p></form>' : "";

    return '<section class="section contact" id="contact" aria-labelledby="contact-title"><div class="container">' +
      '<div class="contact__grid">' +
        '<div class="contact__main reveal"><p class="label label--light"><span class="label__line"></span>' + esc(c.label) + "</p>" +
          '<h2 id="contact-title">' + esc(c.headline) + "</h2><p>" + esc(c.text) + "</p>" +
          '<div class="contact__cta"><a class="btn" href="' + esc(h.primary) + '"' + extAttrs(h.primary) + ">" + esc(c.primaryCta.label) + " " + arrow("↗") + "</a>" +
          '<a class="btn btn--ghost" href="' + esc(h.secondary) + '"' + extAttrs(h.secondary) + ">" + esc(c.secondaryCta.label) + " " + arrow("↗") + "</a></div></div>" +
        '<dl class="details reveal" id="contact-details" style="--d:.1s">' +
          detail(L.email || "Business email", isEmail(b.email) ? '<a href="mailto:' + esc(b.email) + '">' + esc(b.email) + "</a>" : '<span class="placeholder-text">' + esc(b.email) + "</span>") +
          detail(L.linkedin || "LinkedIn", linkOrText(b.linkedin, "OG on LinkedIn ↗")) +
          (founders ? detail(L.founders || "Founder LinkedIn profiles", '<ul class="plain">' + founders + "</ul>") : "") +
          detail(L.location || "Location", esc(b.location)) +
        "</dl>" +
      "</div>" + form + "</div></section>";
  }

  /* ---------- header / footer ---------- */
  function liveLinks(links) {
    return (links || []).filter(function (l) {
      if (l.href.charAt(0) !== "#" || l.href.length < 2) return true;
      return !!document.getElementById(l.href.slice(1));
    });
  }

  function renderHeader() {
    var b = C.brand, n = C.navigation, links = liveLinks(n.links);
    var logo = b.logo ? '<img class="brand__logo" src="' + esc(b.logo) + '" alt="' + esc(b.name) + '" width="96" height="38" data-fallback="wordmark">' : '<span class="wordmark">' + esc(b.name) + "<i></i></span>";
    var li = links.map(function (l) { return '<li><a href="' + esc(l.href) + '" data-nav="' + esc(l.href.slice(1)) + '">' + esc(l.label) + "</a></li>"; }).join("");
    document.getElementById("site-header").innerHTML =
      '<header class="header" id="header"><div class="container header__inner">' +
      '<a class="brand" href="#home" aria-label="' + esc(b.fullName) + ' — home">' + logo + '<span class="brand__sub">' + esc(b.supportingText) + "</span></a>" +
      '<nav class="nav" aria-label="Primary"><ul>' + li + "</ul></nav>" +
      '<a class="btn btn--sm header__cta" href="' + esc(n.cta.href) + '">' + esc(n.cta.label) + " " + arrow("↗") + "</a>" +
      '<button class="nav-toggle" id="nav-toggle" type="button" aria-expanded="false" aria-controls="mobile-menu" aria-label="Open menu"><span></span><span></span><span></span></button>' +
      "</div>" +
      '<div class="mobile-menu" id="mobile-menu"><div class="container"><ul>' + li + '</ul><a class="btn" href="' + esc(n.cta.href) + '">' + esc(n.cta.label) + " " + arrow("↗") + "</a></div></div></header>";
  }

  function renderFooter() {
    var b = C.brand, f = C.footer, links = liveLinks(f.links);
    var logo = b.logoLight ? '<img class="brand__logo" src="' + esc(b.logoLight) + '" alt="' + esc(b.name) + '" width="96" height="38" data-fallback="wordmark">' : '<span class="wordmark">' + esc(b.name) + "<i></i></span>";
    var socials = (f.socials || []).map(function (s) {
      var url = s.url || (s.label.toLowerCase() === "linkedin" ? b.linkedin : "");
      return isWebUrl(url) ? '<li><a href="' + esc(url) + '"' + extAttrs(url) + ">" + esc(s.label) + " ↗</a></li>" : "";
    }).join("");
    document.getElementById("site-footer").innerHTML =
      '<div class="container"><div class="footer__grid">' +
      '<div class="footer__brand">' + logo + "<p class=\"footer__name\">" + esc(b.tagline) + "</p><p class=\"footer__tag\">" + esc(b.footerTagline) + "</p></div>" +
      '<nav aria-label="Footer"><p class="mini-label mini-label--light">Navigate</p><ul>' + links.map(function (l) { return '<li><a href="' + esc(l.href) + '">' + esc(l.label) + "</a></li>"; }).join("") + "</ul></nav>" +
      (socials ? '<div><p class="mini-label mini-label--light">Connect</p><ul>' + socials + "</ul></div>" : "") +
      '</div><p class="footer__copy">' + esc(b.copyright) + "</p></div>";
  }

  /* ---------- structured data (only facts that exist in content.js) ---------- */
  function injectJsonLd() {
    var b = C.brand, graph = [];
    var people = (C.founders && C.founders.items || []).filter(function (f) { return !isPlaceholder(f.name); });
    var sameAs = isWebUrl(b.linkedin) ? [b.linkedin] : [];
    var service = {
      "@type": "ProfessionalService",
      "name": b.fullName,
      "description": document.querySelector('meta[name="description"]').content,
      "knowsAbout": ["Search engine optimization", "Digital marketing", "Website development", "Business development", "Lead generation"]
    };
    if (b.siteUrl) { service.url = b.siteUrl; service["@id"] = b.siteUrl + "#organization"; }
    if (isEmail(b.email)) service.email = b.email;
    if (sameAs.length) service.sameAs = sameAs;
    if (people.length) service.founder = people.map(function (f) { return { "@type": "Person", "name": f.name }; });
    graph.push(service);
    people.forEach(function (f) {
      var p = { "@type": "Person", "name": f.name, "jobTitle": f.role, "worksFor": { "@type": "ProfessionalService", "name": b.fullName } };
      if (isWebUrl(f.linkedin)) p.sameAs = [f.linkedin];
      graph.push(p);
    });
    var s = document.createElement("script");
    s.type = "application/ld+json";
    s.textContent = JSON.stringify({ "@context": "https://schema.org", "@graph": graph });
    document.head.appendChild(s);
  }

  /* ---------- build the page ---------- */
  document.getElementById("main").innerHTML = [
    renderHero(), renderAbout(), renderWhy(), renderExpertise(), renderResults(),
    renderIndustries(), renderProjects(), renderTestimonials(), renderFounders(), renderApproach(), renderContact()
  ].join("");
  renderHeader();
  renderFooter();
  try { injectJsonLd(); } catch (err) { console.warn("OG: structured data skipped", err); }

  /* ---------- interactions ---------- */
  var header = document.getElementById("header");
  var toggle = document.getElementById("nav-toggle");
  var menu = document.getElementById("mobile-menu");
  var toTop = document.getElementById("to-top");

  function setMenu(open) {
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    header.classList.toggle("menu-open", open);
    document.body.classList.toggle("no-scroll", open);
  }
  toggle.addEventListener("click", function () { setMenu(toggle.getAttribute("aria-expanded") !== "true"); });
  menu.addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") setMenu(false); });
  window.matchMedia("(min-width: 1100px)").addEventListener("change", function (m) { if (m.matches) setMenu(false); });

  var ticking = false;
  function onScroll() {
    var y = window.scrollY;
    header.classList.toggle("is-scrolled", y > 12);
    toTop.hidden = y < 800;
    ticking = false;
  }
  window.addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();

  toTop.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" }); });

  // anchors that move focus to the target for keyboard users
  document.addEventListener("click", function (e) {
    var a = e.target.closest('a[href^="#"]');
    if (!a || a.getAttribute("href").length < 2) return;
    var t = document.getElementById(a.getAttribute("href").slice(1));
    if (!t) return;
    e.preventDefault();
    t.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
    if (history.pushState) history.pushState(null, "", a.getAttribute("href"));
    t.setAttribute("tabindex", "-1");
    t.focus({ preventScroll: true });
  });

  /* active section (scroll spy). Sections without a menu item highlight their parent item. */
  var PARENT = { why: "about", industries: "results", projects: "results", testimonials: "founders" };
  var navLinks = Array.prototype.slice.call(document.querySelectorAll("[data-nav]"));
  function setActive(id) {
    var target = PARENT[id] || id;
    navLinks.forEach(function (l) {
      var on = l.getAttribute("data-nav") === target;
      l.classList.toggle("is-active", on);
      if (on) l.setAttribute("aria-current", "true"); else l.removeAttribute("aria-current");
    });
  }
  var sections = Array.prototype.slice.call(document.querySelectorAll("main > section[id]"));
  function spy() {
    var line = window.innerHeight * 0.35, current = sections.length ? sections[0].id : "";
    sections.forEach(function (s) { if (s.getBoundingClientRect().top <= line) current = s.id; });
    setActive(current);
  }
  window.addEventListener("scroll", function () { requestAnimationFrame(spy); }, { passive: true });
  spy();

  /* reveal + number count-up */
  var reveals = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
  var counters = Array.prototype.slice.call(document.querySelectorAll(".count"));

  function animateCount(el) {
    var raw = el.getAttribute("data-count"), m = raw.match(/^(\D*)(\d+(?:\.\d+)?)(.*)$/);
    if (!m) return;
    var pre = m[1], num = parseFloat(m[2]), suf = m[3], dec = (m[2].split(".")[1] || "").length, dur = 1200, t0 = null;
    function frame(t) {
      if (t0 === null) t0 = t;
      var p = Math.min((t - t0) / dur, 1), eased = 1 - Math.pow(1 - p, 3);
      el.textContent = pre + (num * eased).toFixed(dec) + suf;
      if (p < 1) requestAnimationFrame(frame); else el.textContent = raw;
    }
    el.textContent = pre + (0).toFixed(dec) + suf;
    requestAnimationFrame(frame);
  }

  if (!("IntersectionObserver" in window) || reduceMotion) {
    reveals.forEach(function (el) { el.classList.add("is-visible"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    reveals.forEach(function (el) { io.observe(el); });

    var co = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { animateCount(en.target); co.unobserve(en.target); }
      });
    }, { threshold: 0.6 });
    counters.forEach(function (el) { co.observe(el); });
  }

  /* contact form — posts to the real endpoint set in content.js */
  var form = document.getElementById("contact-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var status = form.querySelector(".form__status"), btn = form.querySelector("button[type=submit]");
      status.className = "form__status";
      if (form.querySelector("[name=_gotcha]").value) return;      // spam trap
      if (!form.checkValidity()) { status.textContent = "Please complete the required fields with a valid email address."; status.classList.add("is-error"); form.reportValidity(); return; }
      btn.disabled = true; status.textContent = "Sending…";
      fetch(form.action, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } })
        .then(function (r) {
          if (!r.ok) throw new Error("HTTP " + r.status);
          form.reset(); status.textContent = C.contact.form.successMessage; status.classList.add("is-ok");
        })
        .catch(function () { status.textContent = C.contact.form.errorMessage; status.classList.add("is-error"); })
        .then(function () { btn.disabled = false; });
    });
  }
})();
