// Single-file SEO snippet (CONFIG + META_DATA + LD_DATA + runtime)

(function () {
  "use strict";


  const CONFIG = {
    baseUrlFallback: "https://www.amethyste1901.net",
    googleSiteVerification: ""
  };

  // === DATA (from your previous meta-tags.js) ===
  const META_DATA = {"meta_tags_list":[{"page_url":"https://www.amethyste1901.net/","title_tag":"Activités Nature Luberon & Animations Nature | Améthyste","meta_description":"Balade Contée, Grimpe d'Arbre, Monde des Abeilles et Land Art dans le Luberon. Activités nature en famille, groupes et scolaires avec l’association Améthyste."},{"page_url":"https://www.amethyste1901.net/services","title_tag":"Balade Contée & Grimpe d'Arbre Luberon | Améthyste","meta_description":"Balade Contée, Grimpe d'Arbre, Monde des Abeilles, Animations Nature et Land Art Luberon. Découverte biodiversité et nature et patrimoine avec Améthyste."},{"page_url":"https://www.amethyste1901.net/tarifs","title_tag":"Activités Nature Luberon tarifs | Association Améthyste","meta_description":"Consultez les tarifs des Activités Nature Luberon : Balade Contée, Grimpe d'Arbre, Monde des Abeilles, Animations Nature et sorties scolaires avec Améthyste."},{"page_url":"https://www.amethyste1901.net/a-propos","title_tag":"Nature et Patrimoine Luberon | Association Améthyste","meta_description":"Depuis 1996, Améthyste propose Animations Nature, Grimpe d'Arbre et Land Art Luberon pour découvrir biodiversité, environnement et patrimoine local."},{"page_url":"https://www.amethyste1901.net/galerie","title_tag":"Animations Nature & Balade Contée Luberon | Améthyste","meta_description":"Découvrez en images nos Animations Nature, Balade Contée, Grimpe d'Arbre, Monde des Abeilles et Land Art Luberon proposées par l’association Améthyste."},{"page_url":"https://www.amethyste1901.net/contact","title_tag":"Contact Animations Nature Luberon | Association Améthyste","meta_description":"Contactez Améthyste pour vos Balades Contées, Grimpe d'Arbre, Animations Nature, Monde des Abeilles et activités scolaires dans le Luberon."},{"page_url":"https://www.amethyste1901.net/general-4","title_tag":"Politique de confidentialité | Association Améthyste","meta_description":"Politique de confidentialité du site de l’Association Améthyste, organisatrice d’Animations Nature et Activités de plein air dans le Luberon."},{"page_url":"https://www.amethyste1901.net/about-5","title_tag":"Accessibilité du site | Association Améthyste","meta_description":"Déclaration d’accessibilité du site de l’Association Améthyste, organisatrice d’Animations Nature et Activités Nature dans le Luberon."}],"keywords":["Balade Contée Luberon","Grimpe d'Arbre Luberon","Activités Nature Luberon","Monde des Abeilles Luberon","Animations Nature Luberon","Land Art Luberon","Sensibilisation Environnement Luberon","Activités Scolaires Luberon","Découverte Biodiversité Luberon","Nature et Patrimoine Luberon"]};

  // === DATA (from your previous LD.js) ===
  const LD_DATA = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": "https://www.amethyste1901.net/#localbusiness",
  "name": "Association Am\u00e9thyste",
  "url": "https://www.amethyste1901.net/",
  "description": "Association Am\u00e9thyste, association loi 1901 bas\u00e9e \u00e0 Viens (84750) qui propose des activit\u00e9s de plein air et d'\u00e9ducation \u00e0 l'environnement dans le Luberon : grimpe d'arbres, balades cont\u00e9es, d\u00e9couverte du monde des abeilles, animations nature, land art et sorties scolaires.",
  "image": [
    "https://static.wixstatic.com/media/1f8ce1_9819a1648b4e4387b81578a9777c6b85%7Emv2.png/v1/fill/w_192%2Ch_192%2Clg_1%2Cusm_0.66_1.00_0.01/1f8ce1_9819a1648b4e4387b81578a9777c6b85%7Emv2.png",
    "https://static.wixstatic.com/media/1f8ce1_ea4e74a94c1f4a44b827c7e17de56385~mv2.jpg/v1/fill/w_176,h_118,al_c,q_80,usm_0.66_1.00_0.01,blur_2,enc_avif,quality_auto/1f8ce1_ea4e74a94c1f4a44b827c7e17de56385~mv2.jpg",
    "https://static.wixstatic.com/media/5697a8_d56153f37f8342c7bfebed94ded8bce9~mv2.jpg/v1/fill/w_108,h_66,al_c,q_80,usm_0.66_1.00_0.01,blur_2,enc_avif,quality_auto/5697a8_d56153f37f8342c7bfebed94ded8bce9~mv2.jpg"
  ],
  "logo": "https://static.wixstatic.com/media/1f8ce1_9819a1648b4e4387b81578a9777c6b85%7Emv2.png/v1/fill/w_192%2Ch_192%2Clg_1%2Cusm_0.66_1.00_0.01/1f8ce1_9819a1648b4e4387b81578a9777c6b85%7Emv2.png",
  "telephone": "+33 6 80 22 63 66",
  "email": "mailto:amethyste1901@hotmail.com",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Maison des Associations, Rue du Faubourg",
    "postalCode": "84750",
    "addressLocality": "Viens",
    "addressCountry": "FR"
  },
  "contactPoint": {
    "@type": "ContactPoint",
    "telephone": "+33 6 80 22 63 66",
    "email": "amethyste1901@hotmail.com",
    "contactType": "customer service",
    "availableLanguage": [
      "fr"
    ]
  },
  "sameAs": [
    "https://www.facebook.com/",
    "https://www.instagram.com/"
  ],
  "areaServed": {
    "@type": "AdministrativeArea",
    "name": "Parc Naturel R\u00e9gional du Luberon"
  },
  "foundingDate": "1996",
  "founder": [
    {
      "@type": "Person",
      "name": "Val\u00e9rie Hortelano",
      "jobTitle": "Pr\u00e9sidente de l'association"
    },
    {
      "@type": "Person",
      "name": "Yvette Ruill\u00e8re",
      "jobTitle": "Tr\u00e9sori\u00e8re de l'association"
    }
  ],
  "employee": {
    "@type": "Person",
    "name": "Iris Hart",
    "jobTitle": "Coordinatrice des activit\u00e9s"
  },
  "knowsAbout": [
    "grimpe d'arbres",
    "balade cont\u00e9e",
    "d\u00e9couverte du monde des abeilles",
    "animations nature",
    "land art",
    "\u00e9ducation \u00e0 l'environnement",
    "sorties scolaires en plein air",
    "Parc Naturel R\u00e9gional du Luberon"
  ],
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Activit\u00e9s de plein air et d'\u00e9ducation \u00e0 l'environnement dans le Luberon",
    "url": "https://www.amethyste1901.net/services",
    "itemListElement": [
      {
        "@type": "Offer",
        "name": "Grimpe d'arbres",
        "itemOffered": {
          "@type": "Service",
          "name": "Grimpe d'arbres",
          "description": "Aventure en pleine nature pour d\u00e9couvrir diff\u00e9remment l'arbre et son milieu, encadr\u00e9e par des professionnels de l'arbre, accessible \u00e0 tous les publics : enfants, ados, adultes, familles, groupes et comit\u00e9s d'entreprise.",
          "areaServed": {
            "@type": "AdministrativeArea",
            "name": "Luberon"
          }
        }
      },
      {
        "@type": "Offer",
        "name": "Balade cont\u00e9e",
        "itemOffered": {
          "@type": "Service",
          "name": "Balade cont\u00e9e",
          "description": "Balades nature cont\u00e9es pour d\u00e9couvrir les richesses du Luberon, m\u00ealant histoires, imaginaire, observations naturalistes et d\u00e9couverte du patrimoine naturel.",
          "areaServed": {
            "@type": "AdministrativeArea",
            "name": "Luberon"
          }
        }
      },
      {
        "@type": "Offer",
        "name": "Le Monde des Abeilles",
        "itemOffered": {
          "@type": "Service",
          "name": "Le Monde des Abeilles",
          "description": "Sortie pour comprendre la vie et le r\u00f4le des abeilles \u00e0 travers une balade, des jeux de r\u00f4le, une d\u00e9couverte sensorielle de la ruche et une d\u00e9gustation de miels.",
          "areaServed": {
            "@type": "AdministrativeArea",
            "name": "Luberon"
          }
        }
      },
      {
        "@type": "Offer",
        "name": "Animations nature",
        "itemOffered": {
          "@type": "Service",
          "name": "Animations nature",
          "description": "Balades et animations nature \u00e0 la d\u00e9couverte des patrimoines locaux du Luberon : patrimoine historique, rivi\u00e8res, flore, faune, restanques, bories, falaises et sites d'observation.",
          "areaServed": {
            "@type": "AdministrativeArea",
            "name": "Luberon"
          }
        }
      },
      {
        "@type": "Offer",
        "name": "Land Art",
        "itemOffered": {
          "@type": "Service",
          "name": "Land Art",
          "description": "Activit\u00e9 artistique dans et avec la nature pour cr\u00e9er des oeuvres \u00e0 partir d'\u00e9l\u00e9ments naturels, d\u00e9velopper la cr\u00e9ativit\u00e9 et l'esprit collaboratif.",
          "areaServed": {
            "@type": "AdministrativeArea",
            "name": "Luberon"
          }
        }
      },
      {
        "@type": "Offer",
        "name": "Sorties et ateliers pour scolaires",
        "itemOffered": {
          "@type": "Service",
          "name": "Sorties et ateliers pour scolaires",
          "description": "Sorties de terrain et interventions en classe pour les publics scolaires sur les th\u00e8mes de la biodiversit\u00e9, \u00e9cole dehors, alimentation, abeilles, eau, jardin \u00e0 l'\u00e9cole, compost, arbres et r\u00e9chauffement climatique.",
          "areaServed": {
            "@type": "AdministrativeArea",
            "name": "Luberon"
          }
        }
      }
    ]
  }
};

  /* ===== Helpers ===== */
  function clamp(str, max) {
    if (typeof str !== "string") str = String(str ?? "");
    return str.length <= max ? str : str.slice(0, Math.max(0, max - 1)) + "…";
  }

  function stripTrailingSlash(p) {
    if (!p) return "/";
    return p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p;
  }

  function normalizePathFromUrl(url) {
    try {
      const u = new URL(url);
      return stripTrailingSlash(u.pathname || "/");
    } catch {
      const m = String(url || "").match(/^https?:\/\/[^/]+(\/[^?#]*)?/i);
      return stripTrailingSlash((m && m[1]) || "/");
    }
  }

  function removeLangPrefix(pathname) {
    const m = String(pathname || "/").match(
      /^\/([a-z]{2}(?:-[A-Z]{2})?)(?=\/|$)(.*)$/
    );
    if (!m) return pathname || "/";
    const rest = stripTrailingSlash(m[2] || "/");
    return rest || "/";
  }

  function currentPagePath() {
    const path = window.location.pathname || "/";
    return stripTrailingSlash(path || "/");
  }

  function currentKeyCandidates() {
    const path = currentPagePath();
    const origin = (window.location.origin || "").replace(/\/$/, "");
    const full = origin + path;

    if (path === "/") {
      return [full, "/"];
    }

    const noLang = removeLangPrefix(path);
    return [full, path, stripTrailingSlash(path), noLang, stripTrailingSlash(noLang)];
  }

  function buildIndex(metaJson) {
    const list = (metaJson && metaJson.meta_tags_list) || [];
    const index = {};
    for (const item of list) {
      const path = normalizePathFromUrl(item.page_url);
      let origin = "";
      try {
        origin = new URL(item.page_url).origin;
      } catch {
        origin = "";
      }
      const full = origin ? origin.replace(/\/$/, "") + path : "";

      const entry = {
        title: item.title_tag || "",
        description: item.meta_description || "",
      };

      index[path] = entry;
      index[stripTrailingSlash(path)] = entry;
      if (full) index[full] = entry;
    }
    return index;
  }

  function _stripQuotes(s) {
    return String(s ?? "")
      .replace(/["'“”‘’„«»]/g, "")
      .replace(/\s+/g, " ")
      .replace(/^[\s\-–—·,;:]+|[\s\-–—·,;:]+$/g, "")
      .trim();
  }

  function normalizeKeywordsList(input, opts) {
    const { maxKeywords = 20 } = opts || {};
    if (input == null) return [];
    let items = Array.isArray(input)
      ? input.slice()
      : typeof input === "string"
      ? input.split(",")
      : [];
    const seen = new Set();
    return items
      .map(_stripQuotes)
      .filter((s) => s && s.length >= 2)
      .filter((s) => {
        const k = s.toLowerCase();
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      })
      .slice(0, maxKeywords);
  }

  function normalizeKeywords(input, opts) {
    const { maxKeywords = 20, maxLength = 280 } = opts || {};
    const list = normalizeKeywordsList(input, { maxKeywords });
    const content = list.join(", ");
    return content.length > maxLength ? content.slice(0, maxLength) : content;
  }

  function applyAltFallbacks(keywordsPool) {
    if (!Array.isArray(keywordsPool) || keywordsPool.length === 0) return;
    try {
      const images = Array.from(document.querySelectorAll("img"));
      let i = 0;
      images.forEach((img) => {
        const curAlt = (img.getAttribute("alt") || "").trim().toLowerCase();
        const shouldReplace =
          !curAlt ||
          curAlt.endsWith(".jpg") ||
          curAlt.endsWith(".png") ||
          curAlt === "image" ||
          curAlt === "img";
        if (shouldReplace) {
          img.setAttribute("alt", keywordsPool[i % keywordsPool.length]);
          i++;
        }
      });
    } catch {
      /* ignore */
    }
  }

  function optimizeImages() {
    try {
      const images = Array.from(document.querySelectorAll("img"));
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const img = entry.target;
              io.unobserve(img);
              // hook for tracking / lazy work if needed
            }
          });
        });
        images.forEach((img, index) => {
          if (index > 0) io.observe(img);
        });
      }
    } catch (err) {
      console.error("Image optimization error:", err);
    }
  }

  function upsertMeta(nameOrProperty, content, useProperty) {
    const selector = useProperty
      ? `meta[property="${nameOrProperty}"]`
      : `meta[name="${nameOrProperty}"]`;
    let el = document.head.querySelector(selector);
    if (!el) {
      el = document.createElement("meta");
      if (useProperty) el.setAttribute("property", nameOrProperty);
      else el.setAttribute("name", nameOrProperty);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  }

  function upsertLink(rel, href) {
    let link = document.head.querySelector(`link[rel="${rel}"]`);
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", rel);
      document.head.appendChild(link);
    }
    link.setAttribute("href", href);
  }

  function injectJsonLd(ldObject) {
    if (!ldObject) return;
    try {
      const existing = Array.from(
        document.head.querySelectorAll('script[type="application/ld+json"]')
      );
      existing.forEach((el) => {
        el.parentNode.removeChild(el);
      });

      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(ldObject);
      document.head.appendChild(script);
    } catch (err) {
      console.error("Error injecting JSON-LD:", err);
    }
  }

  function applyJsonLd() {
    injectJsonLd(LD_DATA);
  }

  function applySeoFromJson() {
    try {
      const metaJson = META_DATA;
      const index = buildIndex(metaJson);

      const path = currentPagePath();
      const isHome = path === "/";

      const fallbackBase =
        (CONFIG && CONFIG.baseUrlFallback) ? CONFIG.baseUrlFallback : "";
      const baseUrl = (window.location.origin || fallbackBase).replace(/\/$/, "");
      const canonicalUrl = baseUrl + path;

      const keys = currentKeyCandidates();
      let entry = null;
      for (const k of keys) {
        if (index[k]) {
          entry = index[k];
          break;
        }
      }

      if (!entry) {
        return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
      }

      const title = clamp(entry.title, 60);
      const desc = clamp(entry.description, 185);

      document.title = title;

      const metaList = [
        { type: "name", key: "description", content: desc },
        { type: "property", key: "og:url", content: canonicalUrl },
        { type: "name", key: "resource-hints", content: "preload" },
        { type: "name", key: "format-detection", content: "telephone=yes" },
        { type: "name", key: "mobile-web-app-capable", content: "yes" },
        { type: "name", key: "apple-mobile-web-app-capable", content: "yes" },
      ];

      // opcjonalnie dodaj google-site-verification, jeśli jest w CONFIG
      if (CONFIG && CONFIG.googleSiteVerification) {
        metaList.push({
          type: "name",
          key: "google-site-verification",
          content: CONFIG.googleSiteVerification
        });
      }

      if (isHome && metaJson && metaJson.keywords) {
        const kwContent = normalizeKeywords(metaJson.keywords, {
          maxKeywords: 25,
          maxLength: 512,
        });
        if (kwContent) {
          metaList.push({ type: "name", key: "keywords", content: kwContent });
        }
      }

      metaList.forEach((m) => {
        upsertMeta(m.key, m.content, m.type === "property");
      });

      upsertLink("canonical", canonicalUrl);

      return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
    } catch (err) {
      console.error("Error meta settings:", err);
      return [];
    }
  }

  function initSnippetSEO() {
    const keywordsPool = applySeoFromJson();
    const path = currentPagePath();
    if (path === "/") {
      applyJsonLd();
    }
    optimizeImages();
    applyAltFallbacks(keywordsPool);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSnippetSEO);
  } else {
    initSnippetSEO();
  }
})();
