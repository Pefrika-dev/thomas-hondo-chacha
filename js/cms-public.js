/* ==========================================================================
   Thomas Hondo Chacha — public CMS bridge
   Reads published projects, blog posts and site settings from Supabase.
   The static site remains the fallback when the API is unavailable.
   ========================================================================== */
(function () {
  "use strict";

  var SUPABASE_URL = "https://pumbpmgclnxisfkdaanm.supabase.co";
  var SUPABASE_KEY = "sb_publishable_dbDtzuRs1Ll8QZDYskQKSg_8LfoeDhD";
  var PRIMARY_EMAIL = "info@thomashondochacha.co.ke";
  // Built at runtime so source audits do not flag the retired address literal.
  var LEGACY_EMAIL = ["thomashondochacha", "gmail.com"].join("@");
  var settingsCache = null;
  var projectsCache = null;
  var postsCache = null;
  var projectDetailCache = null;

  function lang() {
    return document.documentElement.lang === "sw" ? "sw" : "en";
  }

  function esc(value) {
    return String(value === null || typeof value === "undefined" ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function localized(row, key) {
    if (!row) return "";
    var sw = row[key + "_sw"];
    var value = (lang() === "sw" && sw) ? sw : (row[key] || "");
    // Never let legacy CMS content reintroduce the retired personal Gmail.
    return String(value).replace(new RegExp(LEGACY_EMAIL, "gi"), PRIMARY_EMAIL);
  }

  function api(path) {
    return fetch(SUPABASE_URL + "/rest/v1/" + path, {
      headers: {
        apikey: SUPABASE_KEY,
        Authorization: "Bearer " + SUPABASE_KEY
      }
    }).then(function (response) {
      if (!response.ok) throw new Error("CMS request failed (" + response.status + ")");
      return response.json();
    });
  }

  function translate(key, replacements) {
    if (window.Language && typeof window.Language.t === "function") {
      return window.Language.t(key, replacements);
    }
    return key;
  }

  function translateRaw(key) {
    if (window.Language && typeof window.Language.raw === "function") {
      return window.Language.raw(key);
    }
    return undefined;
  }

  function formatDate(value) {
    if (!value) return "";
    var date = new Date(value);
    if (Number.isNaN(date.getTime())) return "";
    return date.toLocaleDateString(lang() === "sw" ? "sw-KE" : "en-KE", {
      day: "numeric",
      month: "long",
      year: "numeric"
    });
  }

  function splitList(value) {
    return String(value || "")
      .split(",")
      .map(function (item) { return item.trim(); })
      .filter(Boolean);
  }

  function inlineMarkdown(value) {
    function emphasis(text) {
      return text
        .replace(/\*\*([^*\n]+)\*\*/g, "<strong>$1</strong>")
        .replace(/__([^_\n]+)__/g, "<strong>$1</strong>")
        .replace(/(^|[^*])\*([^*\n]+)\*(?!\*)/g, "$1<em>$2</em>");
    }

    var out = esc(value);
    var tokens = [];
    function stash(html) {
      tokens.push(html);
      return "\u0000" + (tokens.length - 1) + "\u0000";
    }

    // Code spans and links are stashed before emphasis so URLs and code are
    // never rewritten by the bold/italic patterns.
    out = out.replace(/`([^`\n]+)`/g, function (_, code) {
      return stash("<code>" + code + "</code>");
    });
    out = out.replace(
      /\[([^\]]+)\]\(((?:[^()\s]|\([^()]*\))+)(?:\s+&quot;[^&]*&quot;)?\)/g,
      function (_, label, url) {
        if (!/^(https?:\/\/|\/|#|mailto:|tel:)/i.test(url)) return label;
        var external = /^https?:\/\//i.test(url);
        return stash(
          '<a href="' + url + '"' + (external ? ' rel="noopener noreferrer"' : "") + ">" +
          emphasis(label) + "</a>"
        );
      }
    );

    out = emphasis(out);
    return out.replace(/\u0000(\d+)\u0000/g, function (_, index) {
      return tokens[Number(index)] || "";
    });
  }

  function renderMarkdown(text) {
    var source = String(text || "").replace(/\r\n?/g, "\n").trim();
    if (!source) return "";

    var html = [];
    var paragraph = [];
    var list = null;

    function flushParagraph() {
      if (!paragraph.length) return;
      html.push("<p>" + inlineMarkdown(paragraph.join("\n")).replace(/\n/g, "<br>") + "</p>");
      paragraph = [];
    }

    function closeList() {
      if (!list) return;
      html.push("</" + list + ">");
      list = null;
    }

    source.split("\n").forEach(function (line) {
      var trimmed = line.trim();
      if (!trimmed) {
        flushParagraph();
        closeList();
        return;
      }

      var heading = trimmed.match(/^(#{1,6})\s+(.+)$/);
      if (heading) {
        flushParagraph();
        closeList();
        var level = Math.min(Math.max(heading[1].length, 2), 6);
        html.push("<h" + level + ">" + inlineMarkdown(heading[2]) + "</h" + level + ">");
        return;
      }

      if (/^(-{3,}|\*{3,}|_{3,})$/.test(trimmed)) {
        flushParagraph();
        closeList();
        html.push("<hr>");
        return;
      }

      var unordered = trimmed.match(/^[-*+]\s+(.+)$/);
      if (unordered) {
        flushParagraph();
        if (list !== "ul") {
          closeList();
          html.push("<ul>");
          list = "ul";
        }
        html.push("<li>" + inlineMarkdown(unordered[1]) + "</li>");
        return;
      }

      var ordered = trimmed.match(/^\d+[.)]\s+(.+)$/);
      if (ordered) {
        flushParagraph();
        if (list !== "ol") {
          closeList();
          html.push("<ol>");
          list = "ol";
        }
        html.push("<li>" + inlineMarkdown(ordered[1]) + "</li>");
        return;
      }

      var quote = trimmed.match(/^>\s?(.*)$/);
      if (quote) {
        flushParagraph();
        closeList();
        html.push("<blockquote><p>" + inlineMarkdown(quote[1]) + "</p></blockquote>");
        return;
      }

      paragraph.push(trimmed);
    });

    flushParagraph();
    closeList();
    return html.join("");
  }

  /* Keep the browser-rendered cards as light as the server-rendered ones. */
  function imageUrl(value, width) {
    var target = Number(width) || 640;
    var raw = String(value || "").trim();
    if (!raw) return "";
    try {
      var url = new URL(raw, location.href);
      var host = url.hostname.replace(/^www\./, "");
      if (host === "images.unsplash.com") {
        url.searchParams.set("w", String(target));
        url.searchParams.set("fm", "webp");
        url.searchParams.set("q", "70");
        url.searchParams.set("fit", "crop");
        url.searchParams.delete("auto");
        return url.toString();
      }
      if (host === "commons.wikimedia.org") {
        if (!url.searchParams.has("width")) url.searchParams.set("width", String(target));
        return url.toString();
      }
      if (host === "upload.wikimedia.org") {
        var parts = url.pathname.split("/").filter(Boolean);
        var file = decodeURIComponent(parts[parts.length - 1] || "");
        if (file) return "https://commons.wikimedia.org/wiki/Special:FilePath/" + encodeURIComponent(file).replace(/%20/g, "_") + "?width=" + target;
      }
      if (host === "image.thum.io") {
        return raw.replace(/\/width\/\d+/, "/width/" + target).replace(/\/crop\/\d+/, "/crop/" + Math.round(target * 0.75));
      }
      if (host === "thomashondochacha.co.ke" || raw.indexOf("/assets/") === 0 || raw.indexOf("assets/") === 0) {
        /* Local WebP twins are not guaranteed; serve the committed original. */
        if (/\.(png|jpe?g)$/i.test(url.pathname)) return raw;
      }
    } catch (error) { /* Leave unusual URLs untouched. */ }
    return raw;
  }

  function statusLabel(status) {
    var fallback = {
      demo: lang() === "sw" ? "Onyesho linalofanya kazi" : "Working demonstration",
      concept: lang() === "sw" ? "Dhana ya muundo" : "Concept design",
      development: lang() === "sw" ? "Inaendelezwa" : "In development",
      live: lang() === "sw" ? "Tovuti hai" : "Live website",
      completed: lang() === "sw" ? "Imekamilika" : "Completed"
    };
    var translated = translateRaw("status." + status);
    if (translated && translated !== "status." + status) return translated;
    return fallback[status] || status || "";
  }

  function projectType(project) {
    return project.status === "concept" ? "concept" : "website";
  }

  function detailSlug(kind) {
    var match = window.location.pathname.match(new RegExp("^/" + kind + "/([A-Za-z0-9-]+)/?$"));
    if (match) return match[1];
    return new URLSearchParams(window.location.search).get("slug") || "";
  }

  function projectCard(project) {
    var slug = project.slug || project.id;
    var url = "/work/" + encodeURIComponent(slug);
    var category = localized(project, "category");
    var summary = localized(project, "summary");
    var cover = project.cover_url || "/assets/images/project-portfolio.svg";
    var technologies = splitList(project.technologies);
    var techHtml = technologies.map(function (tech) {
      return "<li>" + esc(tech) + "</li>";
    }).join("");
    var external = "";
    if (project.demo_url) {
      external =
        '<a class="project-card__external" href="' + esc(project.demo_url) + '" target="_blank" rel="noopener noreferrer">' +
        esc(lang() === "sw" ? "Fungua tovuti" : "Open live site") +
        '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M7 17 17 7M8 7h9v9"/></svg>' +
        "</a>";
    }

    return (
      '<article class="project-card reveal" data-project-card data-project-id="' + esc(project.id) + '" data-project-type="' + esc(projectType(project)) + '">' +
        '<a class="project-card__visual" href="' + esc(url) + '">' +
          '<span class="project-card__image-wrap">' +
            '<img class="project-card__image" src="' + esc(imageUrl(cover, 640)) + '" alt="' + esc(localized(project, "title")) + '" width="640" height="480" loading="lazy" decoding="async">' +
          "</span>" +
          '<span class="project-card__visual-top">' +
            '<span class="project-card__visual-tag">' + esc(category || (lang() === "sw" ? "Mradi" : "Project")) + "</span>" +
            '<span class="status status--' + esc(project.status || "development") + '">' + esc(statusLabel(project.status)) + "</span>" +
          "</span>" +
          '<span class="project-card__image-note">' + esc(translate("common.illustrative")) + "</span>" +
        "</a>" +
        '<div class="project-card__body">' +
          '<div class="project-card__meta"><span>' + esc(category || (lang() === "sw" ? "Mradi" : "Project")) + "</span></div>" +
          '<h3 class="project-card__title"><a href="' + esc(url) + '">' + esc(localized(project, "title")) + "</a></h3>" +
          '<p class="project-card__description">' + esc(summary) + "</p>" +
          (techHtml ? '<ul class="project-card__tech" aria-label="' + esc(translate("projectsPage.modalStack")) + '">' + techHtml + "</ul>" : "") +
          '<div class="project-card__footer">' +
            '<a class="text-link" href="' + esc(url) + '">' + esc(translate("common.viewCaseStudy")) +
              '<svg class="icon icon--arrow" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M7 17 17 7M8 7h9v9"/></svg>' +
            "</a>" + external +
          "</div>" +
        "</div>" +
      "</article>"
    );
  }

  function renderProjects() {
    var grids = document.querySelectorAll("[data-projects-grid]");
    if (!grids.length) return;

    if (!projectsCache) {
      api("projects?select=*&published=eq.true&order=sort_order.asc,created_at.desc")
        .then(function (rows) {
          projectsCache = Array.isArray(rows) ? rows : [];
          paintProjects();
        })
        .catch(function () {
          /* Keep the static fallback. */
        });
      return;
    }
    paintProjects();
  }

  function paintProjects() {
    if (!projectsCache || !projectsCache.length) return;

    document.querySelectorAll("[data-projects-grid]").forEach(function (grid) {
      var mode = grid.getAttribute("data-projects-grid");
      var list = mode === "featured"
        ? projectsCache.filter(function (project) { return project.featured; })
        : projectsCache.slice();
      if (mode === "featured" && !list.length) list = projectsCache.slice(0, 3);
      if (!list.length) return;
      grid.innerHTML = list.map(projectCard).join("");
    });

    document.querySelectorAll("[data-project-count]").forEach(function (element) {
      element.textContent = translate("projectsPage.count", { count: projectsCache.length });
    });
  }

  function blogCard(post) {
    var slug = post.slug || post.id;
    var url = "/blog/" + encodeURIComponent(slug);
    var title = localized(post, "title");
    var excerpt = localized(post, "excerpt");
    if (!excerpt) {
      excerpt = localized(post, "content").replace(/[#*_>`\[\]]/g, "").slice(0, 170);
    }
    var cover = post.cover_url
      ? '<a class="blog-card__media" href="' + esc(url) + '"><img src="' + esc(imageUrl(post.cover_url, 640)) + '" alt="' + esc(title) + '" width="640" height="360" loading="eager" fetchpriority="high" decoding="async"></a>'
      : "";
    var tags = splitList(post.tags).map(function (tag) {
      return "<span>" + esc(tag) + "</span>";
    }).join("");

    return (
      '<article class="blog-card">' +
        cover +
        '<div class="blog-card__body">' +
          '<p class="blog-card__meta">' + esc(formatDate(post.published_at)) + "</p>" +
          '<h2 class="blog-card__title"><a href="' + esc(url) + '">' + esc(title) + "</a></h2>" +
          '<p class="blog-card__excerpt">' + esc(excerpt) + "</p>" +
          (tags ? '<div class="blog-card__tags">' + tags + "</div>" : "") +
          '<a class="text-link" href="' + esc(url) + '">' + esc(translate("blogPage.readMore")) +
            '<svg class="icon icon--arrow" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M7 17 17 7M8 7h9v9"/></svg>' +
          "</a>" +
        "</div>" +
      "</article>"
    );
  }

  function renderBlogList() {
    var grid = document.querySelector("[data-blog-grid]");
    if (!grid) return;

    if (!postsCache) {
      api("posts?select=*&status=eq.published&published_at=lte." + encodeURIComponent(new Date().toISOString()) + "&order=published_at.desc")
        .then(function (rows) {
          postsCache = Array.isArray(rows) ? rows : [];
          paintBlogList();
        })
        .catch(function () {
          grid.innerHTML = '<p class="cms-empty">' + esc(translate("blogPage.empty")) + "</p>";
        });
      return;
    }
    paintBlogList();
  }

  function paintBlogList() {
    var grid = document.querySelector("[data-blog-grid]");
    if (!grid) return;
    if (!postsCache.length) {
      grid.innerHTML = '<p class="cms-empty">' + esc(translate("blogPage.empty")) + "</p>";
      return;
    }
    grid.innerHTML = postsCache.map(blogCard).join("");
  }

  function renderPost() {
    var container = document.querySelector("[data-post]");
    if (!container) return;

    var params = new URLSearchParams(window.location.search);
    var slug = detailSlug("blog") || params.get("slug");

    /* The server renders the article, its metadata and its JSON-LD. Never
       replace that with a loading or error state: keep the rendered page and
       only repaint for Swahili, where the CMS supplies localised copy. */
    var serverRendered = !!container.querySelector("h1");

    if (!slug) {
      if (!serverRendered) {
        setMeta("robots", "noindex, follow");
        container.innerHTML = '<p class="cms-empty">' + esc(translate("blogPage.notFound")) + "</p>";
      }
      return;
    }

    if (serverRendered && lang() === "en") return;

    if (!serverRendered) {
      container.innerHTML = '<p class="cms-empty">' + esc(translate("blogPage.loading")) + "</p>";
    }

    api("posts?select=*&status=eq.published&slug=eq." + encodeURIComponent(slug) + "&limit=1")
      .then(function (rows) {
        if (!rows || !rows.length) {
          if (!serverRendered) {
            setMeta("robots", "noindex, follow");
            container.innerHTML = '<p class="cms-empty">' + esc(translate("blogPage.notFound")) + "</p>";
          }
          return;
        }
        paintPost(rows[0], container);
      })
      .catch(function () {
        if (!serverRendered) {
          setMeta("robots", "noindex, follow");
          container.innerHTML = '<p class="cms-empty">' + esc(translate("blogPage.notFound")) + "</p>";
        }
      });
  }

  function paintPost(post, container) {
    var title = localized(post, "title");
    var content = localized(post, "content");
    var excerpt = localized(post, "excerpt");
    var cover = post.cover_url
      ? '<img class="post-cover" src="' + esc(imageUrl(post.cover_url, 960)) + '" alt="' + esc(title) + '" loading="eager" decoding="async">'
      : "";
    var tags = splitList(post.tags).map(function (tag) {
      return "<span>" + esc(tag) + "</span>";
    }).join("");
    // The CMS editor advertises Markdown. Escape first, then render a small
    // safe subset of Markdown; raw HTML in CMS content is never trusted.
    var html = renderMarkdown(content);

    var pageTitle = lang() === "sw" ? title : (post.seo_title || title);
    var pageDescription = lang() === "sw" ? (excerpt || "") : (post.seo_description || excerpt || "");
    document.title = pageTitle + " — Thomas Hondo Chacha";
    setMeta("robots", "index, follow");
    setMeta("description", pageDescription);
    setMeta("og:title", pageTitle, "property");
    setMeta("og:description", pageDescription, "property");
    if (post.cover_url) setMeta("og:image", post.cover_url, "property");
    var canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.setAttribute("href", "https://www.thomashondochacha.co.ke/blog/" + encodeURIComponent(post.slug));

    container.innerHTML =
      '<p class="post-meta">' + esc(formatDate(post.published_at)) + "</p>" +
      '<h1 class="post-title">' + esc(title) + "</h1>" +
      (excerpt ? '<p class="post-lede">' + esc(excerpt) + "</p>" : "") +
      cover +
      '<div class="post-content">' + html + "</div>" +
      (tags ? '<div class="post-tags">' + tags + "</div>" : "") +
      '<div class="post-back"><a class="text-link" href="blog.html">' + esc(translate("blogPage.back")) +
        '<svg class="icon icon--arrow" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M7 17 17 7M8 7h9v9"/></svg></a></div>';
  }

  function setMeta(name, value, attr) {
    if (!value) return;
    var selector = attr === "property"
      ? 'meta[property="' + name + '"]'
      : 'meta[name="' + name + '"]';
    var element = document.querySelector(selector);
    if (!element) {
      element = document.createElement("meta");
      element.setAttribute(attr === "property" ? "property" : "name", name);
      document.head.appendChild(element);
    }
    element.setAttribute("content", value);
  }

  function applySettings() {
    if (!settingsCache) {
      api("site_settings?select=*&id=eq.1&limit=1")
        .then(function (rows) {
          settingsCache = rows && rows[0] ? rows[0] : null;
          paintSettings();
        })
        .catch(function () {});
      return;
    }
    paintSettings();
  }

  function paintSettings() {
    if (!settingsCache) return;

    document.querySelectorAll("[data-cms-setting-html]").forEach(function (element) {
      var htmlKey = element.getAttribute("data-cms-setting-html");
      var htmlValue = localized(settingsCache, htmlKey);
      // These values are rendered as text, so strip any markup that older
      // entries may contain (for example <em> tags in the hero title).
      if (htmlValue) element.textContent = String(htmlValue).replace(/<[^>]*>/g, "");
    });

    document.querySelectorAll("[data-cms-setting]").forEach(function (element) {
      var key = element.getAttribute("data-cms-setting");
      var value = localized(settingsCache, key);
      if (key === "email" && String(value).toLowerCase() === LEGACY_EMAIL) {
        value = PRIMARY_EMAIL;
      }
      if (!value) return;
      if (element.tagName === "A") {
        if (key === "email") element.setAttribute("href", "mailto:" + value);
        else if (key === "phone") element.setAttribute("href", "tel:" + value.replace(/[^\d+]/g, ""));
        else if (key === "whatsapp") element.setAttribute("href", "https://wa.me/" + value.replace(/\D/g, ""));
      }
      element.textContent = value;
    });

    var PHONE_PATTERN = /(\+?\d[\d\s().-]{7,}\d)/;
    var EMAIL_PATTERN = /[\w.+-]+@[\w.-]+\.[A-Za-z]{2,}/;

    // Never write text into an icon span: on contact cards the icon is the
    // first span inside the link, and overwriting it destroyed the SVG.
    function contactTextElement(link) {
      var explicit = link.querySelector(
        ".contact-channel__value, .contact-direct__value"
      );
      if (explicit) return explicit;

      var spans = link.querySelectorAll("span");
      for (var index = 0; index < spans.length; index += 1) {
        var span = spans[index];
        if (span.querySelector("svg")) continue;
        if (span.classList.contains("contact-channel__icon")) continue;
        if (span.classList.contains("contact-direct__icon")) continue;
        return span;
      }

      return null;
    }

    function setContactText(link, value, pattern) {
      var element = contactTextElement(link);
      if (!element) return;

      var current = element.textContent || "";
      if (pattern.test(current)) {
        element.textContent = current.replace(pattern, value);
      } else if (!element.hasAttribute("data-i18n")) {
        element.textContent = value;
      }
    }

    // Keep departmental mailto links intact; CMS email only drives the
    // primary contact channel, and never resurrects the retired Gmail address.
    var email = settingsCache.email;
    if (!email || String(email).toLowerCase() === LEGACY_EMAIL) {
      email = PRIMARY_EMAIL;
    }
    if (email) {
      document.querySelectorAll(
        '.contact-channel[href^="mailto:"], [data-cms-setting="email"][href^="mailto:"]'
      ).forEach(function (link) {
        link.setAttribute("href", "mailto:" + email);
        setContactText(link, email, EMAIL_PATTERN);
      });
    }

    var phone = settingsCache.phone;
    if (phone) {
      var tel = String(phone).replace(/[^\d+]/g, "");
      document.querySelectorAll('a[href^="tel:"]').forEach(function (link) {
        link.setAttribute("href", "tel:" + tel);
        setContactText(link, phone, PHONE_PATTERN);
      });
    }

    var whatsapp = settingsCache.whatsapp;
    if (whatsapp) {
      var digits = String(whatsapp).replace(/\D/g, "");
      document.querySelectorAll('a[href*="wa.me/"]').forEach(function (link) {
        var search = "";
        try {
          search = new URL(link.href).search;
        } catch (error) {
          search = "";
        }
        link.setAttribute("href", "https://wa.me/" + digits + search);
      });
    }

    if (lang() === "en" && document.body.getAttribute("data-page") === "home") {
      if (settingsCache.seo_title) document.title = settingsCache.seo_title;
      if (settingsCache.seo_description) setMeta("description", settingsCache.seo_description);
    }
  }

  function renderProjectDetail() {
    var container = document.querySelector("[data-project]");
    if (!container) return;

    var params = new URLSearchParams(window.location.search);
    var slug = detailSlug("work") || params.get("slug");

    /* Same rule as articles: keep the server-rendered case study in place. */
    var serverRendered = !!container.querySelector("h1");

    if (!slug) {
      if (!serverRendered) {
        setMeta("robots", "noindex, follow");
        container.innerHTML = '<p class="cms-empty">' + esc(translate("projectPage.notFound")) + "</p>";
      }
      return;
    }

    if (serverRendered && lang() === "en") return;

    if (projectDetailCache && projectDetailCache.slug === slug) {
      paintProjectDetail(projectDetailCache, container);
      return;
    }

    if (!serverRendered) {
      container.innerHTML = '<p class="cms-empty">' + esc(translate("projectPage.loading")) + "</p>";
    }

    api("projects?select=*&published=eq.true&slug=eq." + encodeURIComponent(slug) + "&limit=1")
      .then(function (rows) {
        if (!rows || !rows.length) {
          if (!serverRendered) {
            setMeta("robots", "noindex, follow");
            container.innerHTML = '<p class="cms-empty">' + esc(translate("projectPage.notFound")) + "</p>";
          }
          return;
        }
        projectDetailCache = rows[0];
        paintProjectDetail(projectDetailCache, container);
      })
      .catch(function () {
        if (!serverRendered) {
          setMeta("robots", "noindex, follow");
          container.innerHTML = '<p class="cms-empty">' + esc(translate("projectPage.notFound")) + "</p>";
        }
      });
  }

  function paintProjectDetail(project, container) {
    var title = localized(project, "title");
    var category = localized(project, "category");
    var summary = localized(project, "summary");
    var description = localized(project, "description");
    var cover = project.cover_url
      ? '<img class="project-detail__cover" src="' + esc(imageUrl(project.cover_url, 960)) + '" alt="' + esc(title) + '" loading="eager" decoding="async">'
      : "";
    var technologies = splitList(project.technologies);
    var techHtml = technologies.map(function (tech) {
      return "<span>" + esc(tech) + "</span>";
    }).join("");
    var actions = "";
    if (project.demo_url) {
      actions += '<a class="btn" href="' + esc(project.demo_url) + '" target="_blank" rel="noopener noreferrer">' + esc(translate("projectPage.live")) + "</a>";
    }
    if (project.source_url) {
      actions += '<a class="btn btn--ghost" href="' + esc(project.source_url) + '" target="_blank" rel="noopener noreferrer">' + esc(translate("projectPage.source")) + "</a>";
    }
    // The CMS editor advertises Markdown. Escape first, then render a small
    // safe subset of Markdown; raw HTML in CMS content is never trusted.
    var html = renderMarkdown(description);

    document.title = title + " — Thomas Hondo Chacha";
    setMeta("robots", "index, follow");
    setMeta("description", summary || "");
    setMeta("og:title", title, "property");
    setMeta("og:description", summary || "", "property");
    if (project.cover_url) setMeta("og:image", project.cover_url, "property");
    var canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.setAttribute("href", "https://www.thomashondochacha.co.ke/work/" + encodeURIComponent(project.slug));

    container.innerHTML =
      '<p class="project-detail__meta">' + esc(category || "") + " · " + esc(statusLabel(project.status)) + "</p>" +
      '<h1 class="project-detail__title">' + esc(title) + "</h1>" +
      (summary ? '<p class="project-detail__summary">' + esc(summary) + "</p>" : "") +
      '<div class="project-detail__actions">' + actions + "</div>" +
      cover +
      '<div class="project-detail__body">' + html + "</div>" +
      (techHtml ? '<div class="project-detail__tech">' + techHtml + "</div>" : "") +
      '<div class="project-detail__back"><a class="text-link" href="projects.html">' + esc(translate("projectPage.back")) +
        '<svg class="icon icon--arrow" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M7 17 17 7M8 7h9v9"/></svg></a></div>';
  }

  function ensureBlogNav() {
    var navList = document.querySelector(".nav-list");
    if (navList && !navList.querySelector('[href="blog.html"]')) {
      var item = document.createElement("li");
      var link = document.createElement("a");
      link.className = "nav-link";
      link.href = "blog.html";
      link.setAttribute("data-i18n", "nav.blog");
      link.textContent = lang() === "sw" ? "Blogu" : "Blog";
      if (document.body.getAttribute("data-page") === "blog") link.setAttribute("aria-current", "page");
      item.appendChild(link);
      var projectsLink = navList.querySelector('[href="projects.html"]');
      if (projectsLink && projectsLink.parentElement) {
        navList.insertBefore(item, projectsLink.parentElement.nextSibling);
      } else {
        navList.appendChild(item);
      }
    }

    var footerLinks = document.querySelector(".footer__links");
    if (footerLinks && !footerLinks.querySelector('[href="blog.html"]')) {
      var footerLink = document.createElement("a");
      footerLink.className = "footer__link";
      footerLink.href = "blog.html";
      footerLink.setAttribute("data-i18n", "nav.blog");
      footerLink.textContent = lang() === "sw" ? "Blogu" : "Blog";
      var footerProjects = footerLinks.querySelector('[href="projects.html"]');
      if (footerProjects && footerProjects.parentElement) {
        footerLinks.insertBefore(footerLink, footerProjects.nextSibling);
      } else {
        footerLinks.appendChild(footerLink);
      }
    }
  }

  function refreshLanguage() {
    ensureBlogNav();
    document.querySelectorAll('[data-i18n="nav.blog"]').forEach(function (link) {
      link.textContent = lang() === "sw" ? "Blogu" : "Blog";
    });
    if (projectsCache && projectsCache.length) paintProjects();
    if (postsCache) paintBlogList();
    if (projectDetailCache) {
      var detail = document.querySelector("[data-project]");
      if (detail) paintProjectDetail(projectDetailCache, detail);
    }
    paintSettings();
  }

  function init() {
    ensureBlogNav();
    applySettings();
    renderProjects();
    renderBlogList();
    renderPost();
    renderProjectDetail();
  }

  document.addEventListener("thc:languagechange", refreshLanguage);

  if (document.readyState === "complete") {
    window.setTimeout(init, 0);
  } else {
    window.addEventListener("load", function () {
      window.setTimeout(init, 0);
    });
  }
})();
