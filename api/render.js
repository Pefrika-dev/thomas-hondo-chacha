/* ==========================================================================
   Server-rendered article and case-study pages.
   Rewrites: /blog/:slug → /api/render?type=post&slug=:slug
             /work/:slug → /api/render?type=project&slug=:slug
   A crawler receives the full article, a unique title, a canonical and
   BlogPosting/BreadcrumbList JSON-LD. A visitor still gets the live CMS overlay
   afterwards, so publishing in the admin remains instant.
   If Supabase is unreachable the untouched page shell is served instead, so
   the browser renders the content exactly as it did before this existed.
   ========================================================================== */
const shell = require('./_lib/shell.js');
const { optimiseImageUrl } = require('../lib/images.js');

const SITE = shell.siteUrl;
const SLUG = /^[a-z0-9][a-z0-9-]{0,119}$/i;
const ARROW = '<svg class="icon icon--arrow" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M7 17 17 7M8 7h9v9"/></svg>';

const esc = (value) =>
  String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');

const splitList = (value) => String(value || '').split(',').map((s) => s.trim()).filter(Boolean);

const PRIMARY_EMAIL = 'info@thomashondochacha.co.ke';
const replaceLegacyEmail = (value) =>
  String(value || '').replace(/thomashondochacha@gmail\.com/gi, PRIMARY_EMAIL);

const dateLabel = (value) => {
  if (!value) return '';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleDateString('en-KE', { day: 'numeric', month: 'long', year: 'numeric' });
};

const inlineMarkdown = (value) => {
  const emphasis = (text) =>
    text
      .replace(/\*\*([^*\n]+)\*\*/g, '<strong>$1</strong>')
      .replace(/__([^_\n]+)__/g, '<strong>$1</strong>')
      .replace(/(^|[^*])\*([^*\n]+)\*(?!\*)/g, '$1<em>$2</em>');

  let out = esc(value);
  const tokens = [];
  const stash = (html) => {
    tokens.push(html);
    return `\u0000${tokens.length - 1}\u0000`;
  };

  /* Code spans and links are stashed before emphasis so URLs and code are
     never rewritten by the bold/italic patterns. */
  out = out.replace(/`([^`\n]+)`/g, (_, code) => stash(`<code>${code}</code>`));
  out = out.replace(
    /\[([^\]]+)\]\(((?:[^()\s]|\([^()]*\))+)(?:\s+&quot;[^&]*&quot;)?\)/g,
    (match, label, url) => {
      if (!/^(https?:\/\/|\/|#|mailto:|tel:)/i.test(url)) return label;
      const external = /^https?:\/\//i.test(url);
      return stash(
        `<a href="${url}"${external ? ' rel="noopener noreferrer"' : ''}>${emphasis(label)}</a>`
      );
    }
  );

  out = emphasis(out);
  return out.replace(/\u0000(\d+)\u0000/g, (_, index) => tokens[Number(index)] || '');
};

const renderMarkdown = (text) => {
  const source = String(text || '').replace(/\r\n?/g, '\n').trim();
  if (!source) return '';

  const html = [];
  let paragraph = [];
  let list = null;

  const flushParagraph = () => {
    if (!paragraph.length) return;
    html.push(`<p>${inlineMarkdown(paragraph.join('\n')).replace(/\n/g, '<br>')}</p>`);
    paragraph = [];
  };
  const closeList = () => {
    if (!list) return;
    html.push(`</${list}>`);
    list = null;
  };

  for (const line of source.split('\n')) {
    const trimmed = line.trim();
    if (!trimmed) {
      flushParagraph();
      closeList();
      continue;
    }

    const heading = trimmed.match(/^(#{1,6})\s+(.+)$/);
    if (heading) {
      flushParagraph();
      closeList();
      const level = Math.min(Math.max(heading[1].length, 2), 6);
      html.push(`<h${level}>${inlineMarkdown(heading[2])}</h${level}>`);
      continue;
    }

    if (/^(-{3,}|\*{3,}|_{3,})$/.test(trimmed)) {
      flushParagraph();
      closeList();
      html.push('<hr>');
      continue;
    }

    const unordered = trimmed.match(/^[-*+]\s+(.+)$/);
    if (unordered) {
      flushParagraph();
      if (list !== 'ul') {
        closeList();
        html.push('<ul>');
        list = 'ul';
      }
      html.push(`<li>${inlineMarkdown(unordered[1])}</li>`);
      continue;
    }

    const ordered = trimmed.match(/^\d+[.)]\s+(.+)$/);
    if (ordered) {
      flushParagraph();
      if (list !== 'ol') {
        closeList();
        html.push('<ol>');
        list = 'ol';
      }
      html.push(`<li>${inlineMarkdown(ordered[1])}</li>`);
      continue;
    }

    const quote = trimmed.match(/^>\s?(.*)$/);
    if (quote) {
      flushParagraph();
      closeList();
      html.push(`<blockquote><p>${inlineMarkdown(quote[1])}</p></blockquote>`);
      continue;
    }

    paragraph.push(trimmed);
  }

  flushParagraph();
  closeList();
  return html.join('');
};

const jsonLd = (data) =>
  '<script type="application/ld+json">' + JSON.stringify(data).replace(/</g, '\\u003c') + '</script>';

function breadcrumb(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      ...(item.url ? { item: item.url } : {}),
    })),
  };
}

/* One stable entity graph is added to every rendered article and case study,
   so crawlers see the same Person / WebSite / ProfessionalService identities
   on the CMS pages as on the static pages. */
const COMMON_GRAPH = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': `${SITE}/#person`,
      name: 'Thomas Hondo Chacha',
      givenName: 'Thomas',
      familyName: 'Hondo Chacha',
      url: `${SITE}/`,
      image: `${SITE}/assets/images/og-cover.png`,
      jobTitle: 'Software Engineer',
      description: 'Software engineer in Kenya focused on modern websites, business landing pages, web applications, redesigns, API integrations and technical support.',
      email: 'mailto:info@thomashondochacha.co.ke',
      telephone: '+254705023432',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Migori',
        addressRegion: 'Migori County',
        addressCountry: 'KE',
      },
      knowsLanguage: ['English', 'Kiswahili'],
      knowsAbout: [
        'Web development', 'Front-end development', 'Web applications',
        'API integration', 'Responsive web design', 'Website redesign',
      ],
      areaServed: [
        { '@type': 'City', name: 'Migori' },
        { '@type': 'Country', name: 'Kenya' },
      ],
      sameAs: ['https://github.com/thomashondochacha'],
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE}/#website`,
      url: `${SITE}/`,
      name: 'Thomas Hondo Chacha',
      alternateName: 'Thomas Hondo Chacha — Software Engineer',
      description: 'Software engineering, websites and web applications in Kenya.',
      inLanguage: ['en', 'sw'],
      publisher: { '@id': `${SITE}/#person` },
    },
    {
      '@type': 'ProfessionalService',
      '@id': `${SITE}/#professional-service`,
      name: 'Thomas Hondo Chacha — Software Engineering',
      url: `${SITE}/services.html`,
      description: 'Software engineering and website development services for businesses in Migori and across Kenya. Websites start from KSh 25,000.',
      provider: { '@id': `${SITE}/#person` },
      email: 'mailto:info@thomashondochacha.co.ke',
      telephone: '+254705023432',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Migori',
        addressRegion: 'Migori County',
        addressCountry: 'KE',
      },
      areaServed: [
        { '@type': 'City', name: 'Migori' },
        { '@type': 'Country', name: 'Kenya' },
      ],
      priceRange: 'KSh 25,000+',
      currenciesAccepted: 'KES',
      paymentAccepted: 'M-Pesa, bank transfer, cash',
      sameAs: ['https://github.com/thomashondochacha'],
    },
  ],
};

/* Every shell asset is root-relative so the page works at /blog/<slug>. */
const absolutise = (html) => html.replace(/(href|src)="(?!https?:|mailto:|tel:|#|\/|data:)/g, '$1="/');

function head(html, meta) {
  let out = html;
  out = out.replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(meta.title)}</title>`);
  out = out.replace(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${esc(meta.description)}">`);
  out = out.replace(/<link rel="canonical"[^>]*>/, `<link rel="canonical" href="${esc(meta.canonical)}" id="canonical-url">`);
  out = out.replace(/<meta property="og:title" content="[^"]*">/, `<meta property="og:title" content="${esc(meta.title)}">`);
  out = out.replace(/<meta property="og:description" content="[^"]*">/, `<meta property="og:description" content="${esc(meta.description)}">`);
  /* The base templates ship as noindex. Only a valid published row reaches
     this function, so index it explicitly; invalid rows never get here. */
  out = out.replace(
    /<meta name="robots" content="[^"]*">/,
    `<meta name="robots" content="${meta.noindex ? 'noindex, follow' : 'index, follow'}">`
  );

  const extra = [
    `<meta property="og:url" content="${esc(meta.canonical)}">`,
    `<meta property="og:image" content="${esc(meta.image)}">`,
    `<meta property="og:image:alt" content="${esc(meta.title)}">`,
    `<meta name="twitter:title" content="${esc(meta.title)}">`,
    `<meta name="twitter:description" content="${esc(meta.description)}">`,
    `<meta name="twitter:image" content="${esc(meta.image)}">`,
  ];
  if (meta.published) {
    extra.push(`<meta property="article:published_time" content="${esc(meta.published)}">`);
    extra.push(`<meta property="article:modified_time" content="${esc(meta.modified || meta.published)}">`);
    extra.push('<meta property="article:author" content="Thomas Hondo Chacha">');
  }
  extra.push(jsonLd(COMMON_GRAPH));
  extra.push(jsonLd(meta.structured));
  extra.push(jsonLd(meta.crumb));
  return out.replace('</head>', extra.join('\n  ') + '\n</head>');
}

function crumbText(html, label) {
  return html.replace(/<span aria-current="page"[^>]*>[^<]*<\/span>/, `<span aria-current="page">${esc(label)}</span>`);
}

function withCanonical(html, canonical) {
  return html.replace(/<link rel="canonical"[^>]*>/, `<link rel="canonical" href="${esc(canonical)}" id="canonical-url">`);
}

function moreArticles(currentSlug) {
  const others = shell.posts.filter((p) => p.slug !== currentSlug).slice(0, 3);
  if (!others.length) return '';
  return (
    '<aside class="post-more" aria-label="More articles">' +
    '<h2 class="post-more__title">More from the blog</h2><ul class="post-more__list">' +
    others.map((p) => `<li><a class="text-link" href="${SITE}/blog/${encodeURIComponent(p.slug)}">${esc(p.title)}${ARROW}</a></li>`).join('') +
    '</ul></aside>'
  );
}

const CTA =
  '<div class="post-cta"><p>Need a website or web application for your business?</p>' +
  `<a class="btn" href="/contact.html">Start a project${ARROW}</a>` +
  '<a class="btn btn--ghost" href="https://wa.me/254705023432" target="_blank" rel="noopener noreferrer">Ask on WhatsApp</a></div>';

function renderPost(post) {
  const canonical = `${SITE}/blog/${encodeURIComponent(post.slug)}`;
  const content = replaceLegacyEmail(post.content);
  const excerpt = replaceLegacyEmail(post.excerpt);
  const title = post.seo_title || post.title || post.slug;
  const description = replaceLegacyEmail(post.seo_description) || excerpt ||
    String(content || '').replace(/\s+/g, ' ').trim().slice(0, 155);
  const image = post.cover_url ? new URL(post.cover_url, `${SITE}/`).href : `${SITE}/assets/images/og-cover.png`;
  const tags = splitList(post.tags);
  const cover = post.cover_url
    ? `<img class="post-cover" src="${esc(optimiseImageUrl(post.cover_url, 960))}" alt="${esc(post.title)}" loading="eager" decoding="async">`
    : '';

  const body =
    `<p class="post-meta">${esc(dateLabel(post.published_at))}</p>` +
    `<h1 class="post-title">${esc(post.title)}</h1>` +
    (excerpt ? `<p class="post-lede">${esc(excerpt)}</p>` : '') +
    cover +
    `<div class="post-content">${renderMarkdown(content)}</div>` +
    (tags.length ? `<div class="post-tags">${tags.map((t) => `<span>${esc(t)}</span>`).join('')}</div>` : '') +
    CTA + moreArticles(post.slug) +
    `<div class="post-back"><a class="text-link" href="/blog.html">Back to all articles${ARROW}</a></div>`;

  let html = absolutise(shell.post);
  html = head(html, {
    title: `${title} — Thomas Hondo Chacha`,
    description,
    canonical,
    image,
    published: post.published_at,
    modified: post.updated_at,
    structured: {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: post.title,
      description,
      image,
      datePublished: post.published_at,
      dateModified: post.updated_at || post.published_at,
      inLanguage: 'en-KE',
      keywords: tags.join(', '),
      author: {
        '@type': 'Person',
        '@id': `${SITE}/#person`,
        name: 'Thomas Hondo Chacha',
      },
      publisher: {
        '@type': 'Person',
        '@id': `${SITE}/#person`,
        name: 'Thomas Hondo Chacha',
      },
      isPartOf: { '@id': `${SITE}/#website` },
      mainEntityOfPage: { '@type': 'WebPage', '@id': canonical },
    },
    crumb: breadcrumb([
      { name: 'Home', url: `${SITE}/` },
      { name: 'Blog', url: `${SITE}/blog.html` },
      { name: post.title },
    ]),
  });
  html = crumbText(html, post.title);
  return html.replace(/(<article[^>]*data-post[^>]*>)[\s\S]*?(<\/article>)/, `$1\n      ${body}\n    $2`);
}

function renderProject(project) {
  const canonical = `${SITE}/work/${encodeURIComponent(project.slug)}`;
  const title = project.title || project.slug;
  const description = project.summary ||
    String(project.description || '').replace(/\s+/g, ' ').trim().slice(0, 155);
  const image = project.cover_url ? new URL(project.cover_url, `${SITE}/`).href : `${SITE}/assets/images/og-cover.png`;
  const tech = splitList(project.technologies);
  const cover = project.cover_url
    ? `<img class="project-detail__cover" src="${esc(optimiseImageUrl(project.cover_url, 960))}" alt="${esc(title)}" loading="eager" decoding="async">`
    : '';
  const actions =
    (project.demo_url ? `<a class="btn" href="${esc(project.demo_url)}" target="_blank" rel="noopener noreferrer">Open live site</a>` : '') +
    (project.source_url ? `<a class="btn btn--ghost" href="${esc(project.source_url)}" target="_blank" rel="noopener noreferrer">View source</a>` : '');

  const body =
    `<p class="project-detail__meta">${esc(project.category || '')} · ${esc(project.status || '')}</p>` +
    `<h1 class="project-detail__title">${esc(title)}</h1>` +
    (project.summary ? `<p class="project-detail__summary">${esc(replaceLegacyEmail(project.summary))}</p>` : '') +
    `<div class="project-detail__actions">${actions}</div>` +
    cover +
    `<div class="project-detail__body">${renderMarkdown(replaceLegacyEmail(project.description))}</div>` +
    (tech.length ? `<div class="project-detail__tech">${tech.map((t) => `<span>${esc(t)}</span>`).join('')}</div>` : '') +
    CTA +
    `<div class="project-detail__back"><a class="text-link" href="/projects.html">Back to all projects${ARROW}</a></div>`;

  let html = absolutise(shell.project);
  html = head(html, {
    title: `${title} — case study by Thomas Hondo Chacha`,
    description,
    canonical,
    image,
    modified: project.updated_at,
    structured: {
      '@context': 'https://schema.org',
      '@type': 'CreativeWork',
      name: title,
      description,
      url: canonical,
      image,
      dateModified: project.updated_at || project.created_at,
      inLanguage: 'en-KE',
      keywords: tech.join(', '),
      creator: { '@id': `${SITE}/#person` },
      isPartOf: { '@id': `${SITE}/#website` },
    },
    crumb: breadcrumb([
      { name: 'Home', url: `${SITE}/` },
      { name: 'Projects', url: `${SITE}/projects.html` },
      { name: title },
    ]),
  });
  html = crumbText(html, title);
  return html.replace(/(<article[^>]*data-project[^>]*>)[\s\S]*?(<\/article>)/, `$1\n      ${body}\n    $2`);
}

async function fetchRow(type, slug) {
  const query = type === 'post'
    ? `posts?select=*&status=eq.published&slug=eq.${encodeURIComponent(slug)}&limit=1`
    : `projects?select=*&published=eq.true&slug=eq.${encodeURIComponent(slug)}&limit=1`;
  const response = await fetch(`${shell.supabaseUrl}/rest/v1/${query}`, {
    headers: { apikey: shell.supabaseKey, Authorization: `Bearer ${shell.supabaseKey}` },
  });
  if (!response.ok) throw new Error(`CMS ${response.status}`);
  const rows = await response.json();
  return Array.isArray(rows) && rows.length ? rows[0] : null;
}

module.exports = async (req, res) => {
  const type = req.query && req.query.type === 'project' ? 'project' : 'post';
  const slug = String((req.query && req.query.slug) || '');
  const base = type === 'post' ? shell.post : shell.project;

  res.setHeader('Content-Type', 'text/html; charset=utf-8');

  if (!SLUG.test(slug)) {
    res.setHeader('X-Robots-Tag', 'noindex, follow');
    res.setHeader('Cache-Control', 'public, max-age=0, s-maxage=60');
    res.status(404).send(absolutise(shell.notFound));
    return;
  }

  try {
    const row = await fetchRow(type, slug);
    if (!row) {
      res.setHeader('X-Robots-Tag', 'noindex, follow');
      res.setHeader('Cache-Control', 'public, max-age=0, s-maxage=60');
      res.status(404).send(absolutise(shell.notFound));
      return;
    }
    res.setHeader('Cache-Control', 'public, max-age=0, s-maxage=300, stale-while-revalidate=86400');
    res.status(200).send(type === 'post' ? renderPost(row) : renderProject(row));
  } catch (error) {
    /* Supabase unavailable: serve the shell so the browser CMS bridge renders
       the page exactly as it did before server rendering existed. The canonical
       still points at the clean URL so a transient outage cannot create a
       duplicate-content signal. */
    const clean = `${SITE}/${type === 'post' ? 'blog' : 'work'}/${encodeURIComponent(slug)}`;
    /* The shell is empty until the CMS bridge fills it in. Keep the outage
       copy out of the index instead of exposing a "Loading…" page. */
    res.setHeader('X-Robots-Tag', 'noindex, follow');
    res.setHeader('Cache-Control', 'public, max-age=0, s-maxage=30');
    res.status(200).send(withCanonical(absolutise(base), clean));
  }
};
