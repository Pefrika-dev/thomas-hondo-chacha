/* ==========================================================================
   Thomas Hondo Chacha — Bilingual interface
   Central English/Kiswahili translation dictionary and language controller.
   ========================================================================== */
(function () {
  "use strict";

  var STORAGE_KEY = "thc-language";
  var initialized = false;
  var currentLanguage = "en";

  var translations = {
    en: {
      language: {
        english: "English",
        swahili: "Kiswahili"
      },
      meta: {
        home: {
          title: "Thomas Hondo Chacha — Software Engineer & Web Developer",
          description: "Thomas Hondo Chacha is a software engineer in Kenya building modern websites, interactive web applications and practical digital solutions for businesses.",
          imageAlt: "Thomas Hondo Chacha — Software Engineer in Kenya"
        },
        about: {
          title: "About Thomas Hondo Chacha — Software Engineer in Kenya",
          description: "Learn about Thomas Hondo Chacha, a Kenyan software engineer focused on modern websites, interactive web applications and practical digital solutions.",
          imageAlt: "About Thomas Hondo Chacha, Software Engineer"
        },
        projects: {
          title: "Projects — Thomas Hondo Chacha, Software Engineer",
          description: "Selected website projects, demonstrations and interface concepts by Thomas Hondo Chacha, with honest project statuses and technical case studies.",
          imageAlt: "Selected projects by Thomas Hondo Chacha"
        },
        blog: {
          title: "Blog — Thomas Hondo Chacha, Software Engineer",
          description: "Notes on web design, software engineering, accessibility and building useful things for businesses in Kenya and beyond.",
          imageAlt: "Blog by Thomas Hondo Chacha"
        },
        project: {
          title: "Project — Thomas Hondo Chacha, Software Engineer",
          description: "A project by Thomas Hondo Chacha, software engineer in Kenya.",
          imageAlt: "Project by Thomas Hondo Chacha"
        },
        services: {
          title: "Website Design & Development in Kenya from KSh 25,000",
          description: "Custom business websites from KSh 25,000: mobile-first design, WhatsApp enquiries, SEO and M-Pesa checkout. Written scope, handover and support included.",
          imageAlt: "Software engineering services by Thomas Hondo Chacha"
        },
        contact: {
          title: "Contact — Thomas Hondo Chacha, Software Engineer",
          description: "Contact Thomas Hondo Chacha by phone, WhatsApp or email to discuss a website, web application or digital project.",
          imageAlt: "Contact Thomas Hondo Chacha"
        },
        proposal: {
          title: "Instant Project Scope & Proposal Generator — Thomas Hondo Chacha",
          description: "Build a formal project scope and indicative proposal in seconds. Pick a package, add optional services, print a clean A4 PDF or discuss it on WhatsApp.",
          imageAlt: "Instant project scope and proposal generator"
        },
        audit: {
          title: "Free Website Security & Speed Checker — Thomas Hondo Chacha",
          description: "Check any website for HTTPS, speed, security headers and Google basics. Get a free score and see what to fix to win more customers.",
          imageAlt: "Free website security and speed checker"
        },
        notFound: {
          title: "Page not found — Thomas Hondo Chacha",
          description: "The page you are looking for could not be found. Return to the portfolio of Thomas Hondo Chacha, Software Engineer.",
          imageAlt: "Thomas Hondo Chacha"
        }
      },
      brand: {
        role: "Software Engineer"
      },
      a11y: {
        skip: "Skip to content",
        primaryNav: "Primary navigation",
        footerNav: "Footer navigation",
        breadcrumbs: "Breadcrumb",
        language: "Language",
        theme: "Colour theme",
        menuOpen: "Open menu",
        menuClose: "Close menu",
        heroVisual: "A visual snapshot of my software practice",
        selectedLanguage: "{language}, selected",
        switchToLanguage: "Switch to {language}",
        projectDialog: "Project case study",
        externalLink: "Opens in a new tab"
      },
      protection: {
        toast: "This content is protected. Please ask Thomas for permission before reusing it."
      },
      theme: {
        light: "Light mode",
        dark: "Dark mode"
      },
      nav: {
        home: "Home",
        about: "About",
        projects: "Projects",
        blog: "Blog",
        services: "Services",
        proposal: "Proposal",
        audit: "Audit",
        contact: "Contact",
        startProject: "Start a project"
      },
      common: {
        kenya: "Kenya",
        viewProjects: "View my projects",
        contactMe: "Contact me",
        viewAllProjects: "View all projects",
        discussProject: "Discuss your project",
        viewCaseStudy: "View case study",
        close: "Close",
        backToTop: "Back to top",
        call: "Call",
        callNumber: "Call 0705023432",
        whatsapp: "WhatsApp",
        email: "Email",
        phone: "Phone",
        location: "Location",
        languages: "Languages",
        focus: "Focus",
        available: "Open to project conversations",
        remote: "Working remotely",
        direct: "Direct communication",
        noLink: "No public link configured",
        illustrative: "Illustrative interface study",
        opensNewTab: "Opens in a new tab"
      },
      status: {
        demo: "Working demonstration",
        concept: "Concept design",
        development: "In development",
        live: "Live website"
      },
      projectType: {
        website: "Website",
        concept: "Concept"
      },
      home: {
        eyebrow: "Software engineer · Kenya",
        headline: "Turning ideas into functional digital products.",
        lede: "I design and develop modern websites and interactive web experiences that help businesses present themselves professionally and serve their customers more effectively.",
        primaryCta: "View my projects",
        secondaryCta: "Contact me",
        contactLabel: "Direct contact",
        figure: "Practice map",
        stageTagInterfaces: "Interfaces",
        stageTagSystems: "Systems",
        cap1: "Websites",
        cap2: "Web apps",
        cap3: "Integrations",
        floatLabel: "Current focus",
        floatText: "Building thoughtful web experiences.",
        metaBasedLabel: "Based in",
        metaBasedValue: "Kenya · EAT",
        metaFocusLabel: "Focus",
        metaFocusValue: "Websites & web applications",
        metaLanguagesLabel: "Languages",
        metaLanguagesValue: "English · Kiswahili",
        metaWorkLabel: "Working",
        metaWorkValue: "Remotely, with direct communication",
        introKicker: "Perspective",
        introTitle: "Software should <em>earn its place.</em>",
        introP1: "I'm Thomas — an independent software engineer based in Kenya. I design and build modern websites, interactive web applications and practical digital tools for businesses and organisations.",
        introP2: "My approach is simple: understand the problem, remove what doesn't help, and build something clear, responsive and genuinely useful. The result should feel considered on every screen — not just in a design mock-up.",
        introLink: "More about my approach",
        principle1Title: "Clarity first",
        principle1Text: "Every layout, label and interaction should help the visitor understand and act.",
        principle2Title: "Built to be used",
        principle2Text: "The work needs to survive real devices, real content and real people.",
        principle3Title: "Direct communication",
        principle3Text: "You speak with the person designing and building the solution — not an account manager.",
        workKicker: "Selected projects",
        workTitle: "Work with a <em>purpose.</em>",
        workLede: "A selection of website demonstrations, concepts and builds. Each project is presented with its real status, so you know exactly what you're looking at.",
        workLink: "View all projects",
        servicesKicker: "What I do",
        servicesTitle: "From first idea to <em>finished interface.</em>",
        servicesLede: "Websites, web applications and improvements shaped around a clear purpose — with an emphasis on usability, responsiveness and maintainability.",
        servicesLink: "Explore all services",
        aboutKicker: "Behind the work",
        aboutTitle: "Curious by default. <em>Practical by design.</em>",
        aboutP1: "I'm interested in the space where a real business problem becomes a clear digital experience. That means asking useful questions, making careful decisions and resisting decoration that doesn't serve the user.",
        aboutP2: "Based in Kenya and working remotely, I collaborate directly with the people behind the project. The process stays transparent from the first conversation to handover.",
        aboutLink: "More about me",
        ctaKicker: "Next step",
        ctaTitle: "Have a project in mind? <em>Let's make it real.</em>",
        ctaLede: "Tell me what you're building or improving. We can start with a short, no-obligation conversation about the problem, the scope and the right way forward.",
        ctaNote1: "Direct communication",
        ctaNote2: "No obligation",
        ctaNote3: "English / Kiswahili"
      },
      process: {
        kicker: "How I work",
        title: "A clear process. <em>No guesswork.</em>",
        lede: "Good outcomes come from a considered sequence, not a sprint towards the first visual idea. Here is how a project typically moves from conversation to handover.",
        link: "Start a conversation",
        step1Title: "Understand the problem",
        step1Text: "We start with your goals, audience and constraints. Before building, we get clear on the problem that actually needs solving.",
        step2Title: "Define the requirements",
        step2Text: "We map the content, features and what the first version needs to do. The scope becomes explicit, so expectations stay aligned.",
        step3Title: "Design the experience",
        step3Text: "I shape the layout and interface flow, then test decisions around structure, language and interaction before development.",
        step4Title: "Develop the solution",
        step4Text: "I build with clean HTML, CSS and JavaScript, paying attention to responsive behaviour, accessibility and performance.",
        step5Title: "Test and refine",
        step5Text: "I check the work across screen sizes, exercise forms and links, and fix what can be clearer, faster or more resilient.",
        step6Title: "Prepare the handover",
        step6Text: "You receive the code, supporting notes and what is needed to run and maintain the site with confidence."
      },
      about: {
        eyebrow: "About Thomas",
        title: "I build for the web with <em>purpose and precision.</em>",
        lede: "I'm Thomas Hondo Chacha, a software engineer from Kenya focused on modern websites, interactive applications and practical digital solutions.",
        sideMeta1: "Independent practice",
        sideMeta2: "Based in Kenya",
        photoAlt: "Portrait of Thomas Hondo Chacha in a computer lab, wearing a cap and badge that read Software Engineer.",
        profileKicker: "Who I am",
        profileTitle: "A builder with an eye for the <em>whole picture.</em>",
        profileP1: "I work across software engineering with a focus on front-end development and practical web systems. I enjoy the part where a real problem becomes a clear interface: structuring content, shaping interactions and making sure the result behaves well on every screen.",
        profileP2: "My foundation is semantic HTML, responsive CSS and vanilla JavaScript. When a project needs server-side logic, I work with Node.js, Express and PostgreSQL, and I connect interfaces to supported APIs where it makes sense.",
        profileP3: "I'm not interested in showing off the longest list of technologies. I choose tools that suit the problem and place the emphasis on clarity, accessibility and code that can be maintained.",
        factNameLabel: "Name",
        factNameValue: "Thomas Hondo Chacha",
        factBasedLabel: "Based in",
        factBasedValue: "Kenya",
        factFocusLabel: "Focus",
        factFocusValue: "Websites & web applications",
        factLanguagesLabel: "Languages",
        factLanguagesValue: "English · Kiswahili",
        factContactLabel: "Contact",
        factContactValue: "Direct by email, phone or WhatsApp",
        buildKicker: "What I build",
        buildTitle: "Digital products with a <em>clear job to do.</em>",
        buildLede: "The technology should serve the purpose. These are the kinds of problems I focus on.",
        build1Title: "Modern websites",
        build1Text: "Responsive, content-led websites that help businesses and organisations explain who they are and make the next step obvious.",
        build2Title: "Interactive web applications",
        build2Text: "Browser-based tools shaped around a workflow — structured input, understandable interfaces and useful feedback.",
        build3Title: "Practical improvements",
        build3Text: "Redesigns, responsive fixes, accessibility improvements and technical clean-up for existing digital products.",
        approachKicker: "How I approach projects",
        approachTitle: "Thoughtful decisions, <em>not decoration.</em>",
        quote: "A good interface should feel obvious. Getting there takes careful thinking.",
        quoteFooter: "Thomas Hondo Chacha · Working principle",
        approach1Title: "Understand before building",
        approach1Text: "I ask about the audience, the content and the outcome before settling on a layout or a technical approach.",
        approach2Title: "Simplify the path",
        approach2Text: "Clear hierarchy and direct language usually do more for a project than another visual effect.",
        approach3Title: "Build responsibly",
        approach3Text: "Semantic markup, responsive styles, accessible controls and readable code are part of the work, not extras.",
        approach4Title: "Test and refine",
        approach4Text: "I test the actual experience on different screen sizes and fix the details that get in the way.",
        toolsKicker: "Technologies and tools",
        toolsTitle: "Fundamentals, used <em>with intent.</em>",
        toolsLede: "I work with a focused set of tools. There are no proficiency percentages here — the projects are the evidence.",
        toolsFrontend: "Front-end",
        toolsBackend: "Back-end",
        toolsWorkflow: "Workflow",
        toolsIntegration: "Integration",
        toolsResponsive: "Responsive design",
        toolsAccessibility: "Accessibility",
        toolsSemantic: "Semantic HTML",
        toolsDevTools: "Browser dev tools",
        toolsApi: "API integration",
        toolsForms: "Forms",
        toolsThirdParty: "Third-party APIs",
        exploringKicker: "Currently exploring",
        exploringTitle: "Still <em>curious.</em>",
        exploringText: "The work gets better when the learning continues. At the moment I'm spending time with:",
        exploring1: "Modern CSS layout, custom properties and interface systems",
        exploring2: "Accessible interaction patterns and keyboard-first design",
        exploring3: "Full-stack JavaScript and cleaner API boundaries",
        exploring4: "Performance-minded front-end architecture"
      },
      projectsPage: {
        eyebrow: "Portfolio",
        title: "Selected projects, <em>presented honestly.</em>",
        lede: "Website demonstrations, concepts and builds by Thomas Hondo Chacha. Every project states what it is, what it explores and whether a public link exists.",
        sideMeta1: "Interface studies, demos & builds",
        sideMeta2: "Honest project statuses",
        filtersLabel: "Filter projects by type",
        listTitle: "Selected projects",
        filterAll: "All work",
        filterWebsites: "Websites",
        filterConcepts: "Concepts",
        count: "Projects shown: {count}",
        empty: "No projects match this filter.",
        legendDemoDesc: "A functional front-end demonstration built around a real interface brief. Not a live client deployment.",
        legendConceptDesc: "An interface direction exploring how a brand or service could appear online.",
        legendDevelopmentDesc: "A project that is still being built or refined.",
        legendLiveDesc: "A publicly available website. No current project is presented as live.",
        noteTitle: "A note on links and visuals.",
        noteText: "Interface images on this page are illustrative design studies — not screenshots presented as deployed client sites. Demo and source links appear only where a public link has been configured.",
        modalProblem: "The problem",
        modalApproach: "The approach",
        modalFeatures: "Key features",
        modalLimitations: "Known limitations",
        modalStack: "Technologies",
        modalStatus: "Project status",
        modalLinks: "Project links",
        modalNoLinks: "No public demo or source link is configured for this project.",
        modalDiscuss: "Discuss a similar project",
        modalClose: "Close case study",
        modalImageNote: "Illustrative interface study",
        modalThisSite: "This website is the demonstration for this project.",
        openDemo: "Open demo",
        openSource: "View source",
        openSite: "Open website"
      },
      blogPage: {
        eyebrow: "Notes & ideas",
        title: "Writing about <em>the work.</em>",
        lede: "Practical notes on web design, software engineering, accessibility and building useful things for real people.",
        sideMeta1: "Design & engineering",
        sideMeta2: "Written by Thomas",
        articlesTitle: "Articles",
        loading: "Loading articles…",
        empty: "No articles yet. Check back soon.",
        readMore: "Read article",
        back: "Back to blog",
        notFound: "Article not found.",
        article: "Article"
      },
      projectPage: {
        project: "Project",
        loading: "Loading project…",
        notFound: "Project not found.",
        live: "Visit live site",
        source: "View source",
        back: "Back to projects"
      },
      projectData: {
        jofa: {
          category: "Hospitality website",
          alt: "Illustrative interface study for the Jofa Hotel website demonstration",
          summary: "A hospitality website demonstration built around a clear first impression, a considered room presentation and straightforward enquiry paths.",
          problem: "A hotel website has to answer practical questions quickly: what the place feels like, what it offers, and how to get in touch. When that information is scattered, potential guests leave with unanswered questions.",
          solution: "A mobile-first website structure that leads with atmosphere, organises facilities and room information into digestible sections, and keeps enquiry actions close at hand.",
          features: [
            "Editorial introduction and a strong hotel first impression",
            "Structured presentation of rooms and facilities",
            "Clear enquiry and contact routes",
            "Responsive layout for phones, tablets and desktop"
          ],
          limitations: "This is an independently built website demonstration. It is not presented as a live client deployment, and no booking engine or online payment integration is claimed.",
          availability: "No public demo or source link is configured for this project."
        },
        suna: {
          category: "Vehicle dealership",
          alt: "Bilingual Suna Motor Bazaar website concept with licensed vehicle model photography",
          summary: "A bilingual EN/SW dealership website for Suna Motor Bazaar in Migori Town, designed and built by Thomas Hondo Chacha with real vehicle model photography, direct contact links, hours, payment options and a copy-only enquiry flow.",
          problem: "A dealership in Migori needs buyers to see location, phone numbers, hours and payment options before they travel or send a message. Generic stock photos and invented prices would make that trust harder.",
          solution: "An EN/SW website designed and built by Thomas Hondo Chacha, using real model photographs with attribution and keeping exact stock and price confirmation with the dealership.",
          features: [
            "Six real vehicle model families with licensed photographs stored locally",
            "Filters by make, body type and stock source",
            "Phone, WhatsApp, address, opening hours and payment options up front",
            "Copy-only enquiry composer with no automatic sending",
            "Submitted sitemap and structured data for discovery",
            "Visible credit and a contact path to Thomas for similar work"
          ],
          limitations: "This is an independent website concept by Thomas Hondo Chacha, not an official launch announcement. Photographs show model examples, not specific vehicles for sale. No stock or prices are invented; confirm current details directly with Suna Motor Bazaar.",
          availability: "Live concept: https://suna-motor-bazaar.vercel.app/ · Source: https://github.com/thomashondochacha/suna-motor-bazaar-landing-page · Work with Thomas: https://www.thomashondochacha.co.ke/contact.html"
        },
        pefrika: {
          category: "Business website",
          alt: "Pefrika business website concept with a clear service-led layout",
          summary: "A business website concept for Pefrika, Thomas Hondo Chacha's future company, with clear service messaging, a direct enquiry path and a working live demo.",
          problem: "A future company needs a website that explains its services simply, shows where it is based and makes the next step obvious without pretending the company has already launched.",
          solution: "A service-led website concept built by Thomas Hondo Chacha, with a professional visual system, concise copy and a direct route to enquiry.",
          features: [
            "Business-focused information architecture",
            "Service presentation and clear calls to action",
            "Contact and enquiry flow",
            "Responsive implementation",
            "Reusable interface patterns",
            "Working live demo on Vercel"
          ],
          limitations: "This is a concept for a future company, not an announcement that Pefrika has launched. No source repository is configured.",
          availability: "Live demo: https://pefrika-website.vercel.app/"
        },
        togotane: {
          category: "Community media",
          alt: "Illustrative interface study for the Radio Togotane website concept",
          summary: "A website concept for a community radio station, bringing station identity, programme information and listener contact into one clear online experience.",
          problem: "Community radio stations often have loyal local audiences but a limited digital presence. Programme details, station identity and ways to connect can be hard to find.",
          solution: "A concept that treats the station as a living cultural platform: a strong on-air identity, easy programme discovery and accessible ways for listeners to connect.",
          features: [
            "Concept for programme scheduling",
            "On-air visual treatment and station identity",
            "Listener contact and community pathways",
            "Responsive editorial layout"
          ],
          limitations: "This is a concept design only. No live broadcast integration, scheduling backend or deployed radio website is claimed.",
          availability: "Concept design. No public demo or source link is configured."
        },
        portfolio: {
          category: "Personal portfolio",
          alt: "Illustrative interface study for the Thomas Hondo Chacha portfolio website",
          summary: "This bilingual personal portfolio: a typographic, themeable website built with semantic HTML, custom CSS and vanilla JavaScript.",
          problem: "A developer portfolio needs to present real work credibly without relying on inflated claims, heavy frameworks or generic templates.",
          solution: "A custom static site with a clear identity, honest project labelling, persistent light and dark themes, English and Kiswahili support, and a secure enquiry form.",
          features: [
            "Complete English and Kiswahili interface translations",
            "Persistent light and dark themes",
            "Project case-study dialogs with honest status labels",
            "Client-side validation and secure enquiry storage",
            "Responsive layout with reduced-motion support"
          ],
          limitations: "The contact form saves enquiries securely and does not send email by itself. No analytics or tracking is enabled.",
          availability: "This website is the demonstration for this project. No public source repository is configured."
        }
      },
      servicesPage: {
        eyebrow: "Services",
        title: "Useful software, <em>made for the real world.</em>",
        lede: "I help businesses, organisations and professionals turn a clear need into a website or web experience that works — and stays maintainable.",
        sideMeta1: "Websites · applications · improvements",
        sideMeta2: "Direct collaboration",
        introKicker: "What I do",
        introTitle: "Ways I can help you <em>build and improve.</em>",
        introLede: "Every service below describes work I can genuinely offer. If a project needs something outside this scope, I'll say so clearly rather than overstate what is possible.",
        commonUses: "Common uses",
        relatedWork: "Related work:",
        discuss: "Discuss this service",
        service1Title: "Website design and development",
        service1Text: "Modern, responsive websites for businesses, organisations and professionals — designed to present information clearly and work reliably on every screen.",
        service1Use1: "Business and organisation websites",
        service1Use2: "Professional profiles",
        service1Use3: "Content-led brochure sites",
        service1Related: "Personal portfolio website",
        service2Title: "Business landing pages",
        service2Text: "Focused pages built around a clear offer, a defined audience and a straightforward enquiry action.",
        service2Use1: "Service or product launches",
        service2Use2: "Campaign and advertising pages",
        service2Use3: "Local business enquiry pages",
        service2Related: "Jofa Hotel website demonstration",
        service3Title: "Web applications",
        service3Text: "Interactive browser-based systems shaped around a specific workflow — from structured data entry to customer-facing tools.",
        service3Use1: "Enquiry and booking-style flows",
        service3Use2: "Internal tools and dashboards",
        service3Use3: "Data-driven customer interfaces",
        service3Related: "Selected project concepts",
        service4Title: "Website redesign",
        service4Text: "Improving layout, responsiveness, navigation and overall clarity for websites that no longer serve their purpose well.",
        service4Use1: "Outdated visual design",
        service4Use2: "Poor mobile experience",
        service4Use3: "Unclear navigation and content",
        service4Related: "Selected projects",
        service5Title: "API and system integration",
        service5Text: "Connecting web interfaces to supported APIs and backend services where it is technically appropriate.",
        service5Use1: "Connecting forms to supported backends",
        service5Use2: "Integrating third-party services",
        service5Use3: "Structuring data between systems",
        service5Related: "Personal portfolio website",
        service6Title: "Technical support and improvements",
        service6Text: "Helping identify and address website issues, improve usability and maintain existing projects without unnecessary rebuilds.",
        service6Use1: "Fixing layout and browser issues",
        service6Use2: "Improving usability and accessibility",
        service6Use3: "Maintaining existing websites",
        service6Related: "Selected projects",
        scopeKicker: "Scope and pricing",
        scopeTitle: "Every project starts with a <em>conversation.</em>",
        scopeP1: "The prices above are starting points for a defined scope. After we discuss your requirements, you receive a written proposal with the final figure before any work begins.",
        scopeP2: "No invented prices. No surprise add-ons. Just a scope agreed in writing.",
        scopeNote: "The final quote depends on pages, features and content. You will always know the scope and price before work starts.",
        scopeCta: "Discuss your requirements",
        packagesKicker: "Packages",
        packagesTitle: "Clear starting points, <em>honest quotes.</em>",
        packagesLede: "These are starting prices for a defined scope, not fixed quotes. After a short conversation you receive a written scope and a final figure before any work begins.",
        pkgFrom: "From",
        pkgBadge: "Recommended",
        pkgCta: "Get a quote on WhatsApp",
        pkgStarterName: "Starter",
        pkgStarterText: "A clean, fast website that makes your business look credible and sends enquiries straight to your WhatsApp.",
        pkgStarterItem1: "4–5 mobile-first pages",
        pkgStarterItem2: "WhatsApp and contact form",
        pkgStarterItem3: "Basic SEO and fast loading",
        pkgStarterItem4: "One revision round",
        pkgBusinessName: "Business",
        pkgBusinessText: "A custom site with a blog, English and Kiswahili, SEO and analytics, built to bring in enquiries month after month.",
        pkgBusinessItem1: "Up to 10 custom pages",
        pkgBusinessItem2: "Blog and content manager",
        pkgBusinessItem3: "English and Kiswahili",
        pkgBusinessItem4: "SEO, analytics and lead tracking",
        pkgCommerceName: "Commerce",
        pkgCommerceText: "Sell online with M-Pesa checkout, product management and an admin dashboard.",
        pkgCommerceItem1: "Product catalogue or shop",
        pkgCommerceItem2: "M-Pesa (Daraja) checkout",
        pkgCommerceItem3: "Order and product management",
        pkgCommerceItem4: "Admin dashboard",
        pkgCustomName: "Custom",
        pkgCustomText: "Booking systems, customer portals, dashboards and integrations, quoted after a written brief.",
        pkgCustomItem1: "Booking and enquiry systems",
        pkgCustomItem2: "Customer portals and dashboards",
        pkgCustomItem3: "Third-party integrations",
        pkgCustomItem4: "Quoted after a written brief",
        packagesNote: "Every package includes a written scope, testing, handover and a support period. Hosting and domain can be added for KSh 10,000 a year. The final quote is confirmed after a short brief.",
        packagesGuide: "Read the full 2026 website cost guide",
        proposalCta: "Generate an instant proposal",
        proposalLink: "Build an instant scope and proposal",
        auditCta: "Check a website for free",
        auditLink: "Run a free website security and speed audit",
        faqKicker: "Pricing questions",
        faqTitle: "Straight answers about <em>cost and timing.</em>",
        faqQ1: "Is KSh 25,000 the final price?",
        faqA1: "It is the starting price for the Starter package: four to five pages with a clear scope. More pages, extra features or content work change the figure. You receive a written scope and a final price before any work begins.",
        faqQ2: "What is not included in the package price?",
        faqA2: "Domain and hosting (KSh 10,000 a year), copywriting (KSh 3,000 per page), a logo or basic brand kit (KSh 15,000), M-Pesa integration outside the Commerce package (KSh 30,000), a booking system (KSh 25,000) and rush delivery under two weeks (+25%).",
        faqQ3: "How do payments work?",
        faqA3: "Each issue is priced separately. Payment is made after the scope and price are agreed, using the M-Pesa or bank details shown on this site. Thomas confirms payments manually; automatic payment is coming soon. There is no automatic debit, gateway or unlock flow.",
        faqQ4: "How long does a website take?",
        faqA4: "Starter about two weeks, Business four to six weeks and Commerce six to eight weeks, counted from the day your content and access are ready. Custom work is scheduled after the brief.",
        faqQ5: "What does ongoing support cost?",
        faqA5: "The care plan is KSh 5,000 a month for updates, backups, monitoring and small edits. Every package also includes a support period after launch.",
        faqQ6: "Do you work with businesses outside Migori?",
        faqA6: "Yes. Work is done remotely across Kenya, with updates on WhatsApp, calls or email. Handover and documentation are included either way."
      },
      auditPage: {
        eyebrow: "Free website audit",
        title: "Free Website Security & Speed Checker — See What Customers & Google See",
        lede: "Enter any website address. In a few seconds you will see whether it uses HTTPS, how fast it responds, which security headers are present and whether the basics Google needs are in place.",
        formTitle: "Check a website",
        formLede: "No sign-up. No data stored. Just a clear picture of what is helping or hurting your site.",
        label: "Website address",
        placeholder: "example.co.ke",
        hint: "We add https:// automatically. Only public websites can be checked.",
        analyze: "Analyze Website",
        analyzing: "Analyzing\u2026",
        note: "The scan runs from our server in Kenya, so response time is a guide rather than a guarantee. Results are not stored or shared.",
        emptyTitle: "Ready when you are",
        emptyBody: "Add a website address on the left and run the free check. Your score and recommendations will appear here.",
        loadingTitle: "Checking the website",
        loadingBody: "We are testing HTTPS, response time, security headers and the basics Google reads. This takes about 10 seconds.",
        errorTitle: "We could not complete the scan",
        errorFallback: "Something went wrong. Please check the address and try again.",
        enterUrl: "Please enter a website address first.",
        tryAgain: "Try another website",
        resultTitle: "Your results",
        scannedDomain: "Scanned {domain}",
        responseTime: "{ms} ms response",
        checksPassed: "{count} of {total} checks passed",
        status: { pass: "Pass", warn: "Improve", fail: "Fix" },
        group: { security: "Security", speed: "Speed", seo: "Google basics" },
        checksTitle: "Detailed results and fix guides",
        roadmapTitle: "Fix first — priority action plan",
        roadmapHint: "Ordered by business risk and score impact.",
        roadmapClear: "No priority issues found. The checked basics all passed.",
        pointsLost: "\u2212{count} pts",
        priority: { critical: "Critical", high: "High", medium: "Medium", low: "Low" },
        howToFix: "How to fix this",
        whyItMatters: "Why it matters",
        stepsTitle: "Steps to fix",
        whereTitle: "Where to apply it",
        verifyTitle: "How to confirm it worked",
        printReport: "Print / save as PDF",
        checkedAt: "Checked {date}",
        responseNote: "This check measures homepage response time only. For full page-load analysis, use Google PageSpeed Insights.",
        guide: {
          ssl: {
            why: "Without HTTPS, information such as enquiry forms and browsing activity can travel unprotected. Browsers may show a \"Not secure\" warning, which makes visitors less likely to contact you.",
            steps: [
              "Ask your host for an SSL certificate. Most hosts and Vercel/Netlify provide one free through Let's Encrypt.",
              "Install the certificate on the domain and its www version.",
              "Add a permanent 301 or 308 redirect from http:// to https://.",
              "Update internal links, canonical URLs and the sitemap to use https://.",
              "Open the site and confirm the padlock appears with no mixed-content warnings."
            ],
            where: "Hosting control panel \u2192 SSL/TLS, Vercel/Netlify project settings, Cloudflare SSL/TLS, or your web server configuration.",
            verify: "Run this checker again and make sure the final address starts with https://. Also check that http://yourdomain redirects to https://."
          },
          speed: {
            why: "A slow first response makes every later step slower. Visitors on mobile networks often leave before the page becomes usable, and search engines treat slow sites as a poor experience.",
            steps: [
              "Check the same URL in Google PageSpeed Insights to separate server response from page-load problems.",
              "Compress and resize large images; serve WebP or AVIF where possible and lazy-load images below the fold.",
              "Remove unused plugins, heavy sliders and scripts that are not needed on the first screen.",
              "Minify CSS and JavaScript, enable Brotli or gzip compression, and set long cache lifetimes for static files.",
              "Use caching or a CDN, and upgrade hosting if the server response stays above 1 second."
            ],
            where: "Image library/media settings, theme or build pipeline, hosting cache settings, CDN rules (Cloudflare), or server configuration.",
            verify: "Re-run this checker and compare the response time. Then check PageSpeed Insights for the full mobile score."
          },
          hsts: {
            why: "HSTS tells browsers to remember that your site must only be opened over HTTPS. Without it, an attacker on an insecure network can try to force a visitor back to http:// before the redirect happens.",
            steps: [
              "Confirm the whole site works on HTTPS first, including www and non-www versions.",
              "Start with a short policy such as max-age=300 to test safely.",
              "Once stable, increase to max-age=31536000; includeSubDomains.",
              "Only add preload after you are certain every subdomain will stay on HTTPS for years.",
              "Send the header on HTTPS responses and avoid setting it on http://."
            ],
            where: "Vercel/Netlify headers configuration, Cloudflare SSL/TLS \u2192 HSTS, Nginx add_header, Apache Header set, or a reputable WordPress security/header plugin.",
            verify: "Open Developer Tools \u2192 Network, reload the homepage and look for Strict-Transport-Security in the response headers."
          },
          xfo: {
            why: "Clickjacking lets another page hide your site in an invisible frame and trick a visitor into clicking buttons they cannot see. For business sites this can lead to accidental form submissions or unwanted actions.",
            steps: [
              "Choose DENY if your pages never need to be embedded, or SAMEORIGIN if only your own site may frame them.",
              "Add the header X-Frame-Options: DENY (or SAMEORIGIN) to all HTML responses.",
              "If a partner genuinely needs to embed a page, use Content-Security-Policy frame-ancestors instead of Allow-From.",
              "Check that login, contact and admin pages are also covered."
            ],
            where: "vercel.json headers, Cloudflare Transform Rules / Response Header rules, Nginx add_header, Apache Header always set, or a WordPress HTTP headers plugin.",
            verify: "Inspect response headers in Developer Tools \u2192 Network and confirm X-Frame-Options is present."
          },
          xcto: {
            why: "Browsers sometimes try to guess a file type. If a file is misread, an attacker can use it to run unexpected code or break the layout. This header stops the guessing.",
            steps: [
              "Add the header X-Content-Type-Options: nosniff to every response.",
              "Make sure files are served with the correct Content-Type (HTML as text/html, CSS as text/css, JavaScript as application/javascript).",
              "Upload a test image and confirm it displays as an image, not as text or a download."
            ],
            where: "vercel.json headers, Cloudflare response-header rules, Nginx add_header, Apache Header always set, or your host's header settings.",
            verify: "Check Developer Tools \u2192 Network for X-Content-Type-Options: nosniff on the homepage and on static files."
          },
          csp: {
            why: "A Content Security Policy is an extra layer that limits which scripts, styles and external services may load. Even if another weakness appears, a tight policy makes it much harder for malicious code to run.",
            steps: [
              "List the resources your site really uses: your own domain, Google Fonts, analytics, payment or chat services.",
              "Start with Content-Security-Policy-Report-Only so nothing breaks while you watch the violations.",
              "Fix reported sources, then switch from Report-Only to Content-Security-Policy.",
              "Prefer 'self' and exact domains; avoid 'unsafe-inline' and 'unsafe-eval' where possible.",
              "Add frame-ancestors 'none' and object-src 'none' for a stronger baseline."
            ],
            where: "vercel.json headers, Cloudflare response-header rules, Nginx/Apache configuration, or your platform's security-header settings.",
            verify: "Reload the site and confirm there are no CSP errors in the browser console, then re-run this checker."
          },
          title: {
            why: "The title tag is the clickable line in Google results and the browser tab. A weak or missing title makes your business look unfinished and gives visitors less reason to click.",
            steps: [
              "Write one unique title for every page, around 50\u201360 characters.",
              "Lead with the main service or page topic, then add your business name and location if it fits.",
              "For example: Website Design in Migori | Thomas Hondo Chacha.",
              "Remove duplicate titles across pages and avoid keyword stuffing.",
              "Place it between <head> and </head> as <title>Your title here</title>."
            ],
            where: "Your CMS SEO settings, page template, React/Next metadata, or the <head> section of the HTML file.",
            verify: "View the browser tab, then search your domain on Google and check the snippet after the pages are indexed."
          },
          description: {
            why: "The meta description is the short summary under your link in search results. Google may rewrite it, but a clear one gives visitors a reason to choose your page.",
            steps: [
              "Write about 140\u2013160 characters for each important page.",
              "Describe the result the visitor gets, not just what the page is called.",
              "Include one natural phrase people actually search for, such as \"website design in Kenya\".",
              "Add a soft call to action, for example \"Get a quote on WhatsApp\".",
              "Keep descriptions unique; do not copy the same text to every page."
            ],
            where: "CMS SEO fields, template metadata, or <meta name=\"description\" content=\"...\"> inside <head>.",
            verify: "View page source and confirm each main page has its own description. Search-result snippets may update after Google recrawls."
          },
          viewport: {
            why: "Without a viewport tag, phones render the desktop layout scaled down. Text becomes tiny, buttons are hard to tap and mobile visitors usually leave quickly.",
            steps: [
              "Add <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\"> inside <head> on every page.",
              "Do not add user-scalable=no or maximum-scale=1; people must be able to zoom for accessibility.",
              "Test the homepage on a real phone and check that text, menus and buttons are comfortable to use.",
              "Combine it with responsive CSS so layouts adapt instead of just shrinking."
            ],
            where: "The <head> section of every HTML page, or your framework's document/head component.",
            verify: "Open the site on a phone, then re-run this checker. The mobile viewport check should pass."
          }
        },
        ctaTitle: "Want Thomas to fix these issues and speed up your website?",
        ctaBodyWithIssues: "Your scan found {count} areas to improve. Thomas can review the report, explain the business risk in plain English and fix the right things first.",
        ctaBodyClear: "Your scan looks healthy. Thomas can still review the details, tune performance further and make sure the site is ready to turn visitors into enquiries.",
        whatsapp: "Discuss the results on WhatsApp",
        waGreeting: "Hi Thomas,",
        waScore: "I ran your free website checker on {domain} and it scored {score}/100.",
        waIssues: "Issues found:",
        waAskFix: "Can you help me fix these and speed up the site?",
        waAskReview: "No major issues showed up, but I would like a second opinion. Can you review the site?"
      },
      contactPage: {
        eyebrow: "Contact",
        title: "Let's talk about <em>what you're building.</em>",
        lede: "Whether you have a defined brief or just the beginnings of an idea, the next step is a straightforward conversation.",
        channelCallLabel: "Call",
        channelCallNote: "Speak directly with Thomas",
        channelWhatsappLabel: "WhatsApp",
        channelWhatsappNote: "Send a message at any time",
        channelEmailLabel: "Email",
        channelEmailNote: "Share your brief in detail",
        channelLocationLabel: "Location",
        channelLocationValue: "Kenya",
        channelLocationNote: "East Africa Time · Remote collaboration",
        sideKicker: "Get in touch",
        sideTitle: "A direct line to the person doing the work.",
        sideText: "Share a little context about the project. I read every enquiry personally and will reply through the contact method you choose.",
        directPhone: "Phone",
        directEmail: "Email",
        directWhatsapp: "WhatsApp",
        directLocation: "Location",
        locationValue: "Kenya · East Africa Time",
        stepsHeading: "What happens next",
        step1: "You share the problem, goals and any useful context.",
        step2: "I review the details and reply to discuss the fit.",
        step3: "If it makes sense, we agree scope, timing and cost before work begins.",
        formHeading: "Tell me about your project",
        formLede: "Complete the fields below and submit. Your enquiry is saved securely and I will reply through the contact method you choose.",
        formName: "Full name",
        formNamePlaceholder: "Your full name",
        formEmail: "Email address",
        formEmailPlaceholder: "you@example.com",
        formPhone: "Phone number",
        formPhonePlaceholder: "+254 7XX XXX XXX",
        formPhoneHint: "Must start with +, for example +254705023432.",
        formOptional: "",
        formProjectType: "Project type",
        formProjectTypePlaceholder: "Choose a project type",
        formProjectWebsite: "Website design & development",
        formProjectLanding: "Business landing page",
        formProjectApp: "Web application",
        formProjectRedesign: "Website redesign",
        formProjectIntegration: "API or system integration",
        formProjectSupport: "Technical support",
        formProjectOther: "Something else",
        formDescription: "Project description",
        formDescriptionPlaceholder: "What are you trying to build or improve? Include any context, goals or constraints that matter.",
        formDescriptionHint: "A few sentences is enough to start. Minimum 20 characters.",
        formContactLegend: "Preferred contact method",
        formContactWhatsapp: "WhatsApp",
        formContactEmail: "Email",
        formContactPhone: "Phone call",
        formRequiredNote: "Fields marked * are required.",
        formSavedConfirmation: "Thank you. We have received your message and will reply within 24 hours.",
        formSaveFailed: "We could not save your message automatically. Please send it using the contact options on this page so it is not lost.",
        formSubmit: "Submit",
        formErrorSummary: "Please check the highlighted fields.",
        formErrorName: "Please enter your full name.",
        formErrorEmail: "Please enter a valid email address.",
        formErrorPhone: "Please enter a phone number starting with + (for example +254705023432).",
        formErrorProjectType: "Please choose a project type.",
        formErrorDescription: "Please describe the project in at least 20 characters.",
        formErrorContact: "Please choose a preferred contact method.",
        formMessageTemplate: "Hello Thomas, I visited your website and would like to discuss a project.\n\nName: {name}\nEmail: {email}\nPhone: {phone}\nProject type: {projectType}\nPreferred contact: {contactMethod}\n\nProject details:\n{description}",
        formNotProvided: "Not provided",
        formEmailSubject: "Project enquiry from {name} — {projectType}",
        formWhatsappContact: "WhatsApp",
        formEmailContact: "Email",
        formPhoneContact: "Phone call",
        privacyTitle: "Privacy",
        privacyText: "Your details are saved securely and used only to reply to your enquiry.",
        asideCtaTitle: "Prefer to keep it simple?",
        asideCtaText: "Call, message or email directly. You do not need to use the form.",
        asideCall: "Call 0705023432",
        asideWhatsapp: "Message on WhatsApp",
        asideEmail: "Send an email"
      },
      footer: {
        description: "Software engineer building modern websites and web applications for businesses, organisations and professionals in Kenya and beyond.",
        explore: "Explore",
        contact: "Contact",
        status: "Based in Kenya · Open to project conversations",
        rights: "All rights reserved.",
        credit: "Designed and built by Thomas Hondo Chacha.",
        privacyLabel: "Privacy",
        privacyNote: "This website stores your language and theme preferences in your browser. Contact form submissions are saved securely and accessible only to Thomas.",
        backToTop: "Back to top"
      },
      notFound: {
        code: "Error 404",
        title: "This page has <em>wandered off.</em>",
        text: "The page you're looking for doesn't exist, or its address may have changed. Let's get you back to something useful.",
        home: "Back to home",
        projects: "View projects"
      },
      whatsapp: {
        general: "Hello Thomas, I visited your website and would like to discuss a project.",
        websiteDesign: "Hello Thomas, I visited your website and I'm interested in website design and development. I'd like to discuss a project.",
        landingPage: "Hello Thomas, I visited your website and I'm interested in a business landing page. I'd like to discuss a project.",
        webApp: "Hello Thomas, I visited your website and I'm interested in a web application. I'd like to discuss a project.",
        redesign: "Hello Thomas, I visited your website and I'm interested in a website redesign. I'd like to discuss a project.",
        integration: "Hello Thomas, I visited your website and I'm interested in API or system integration. I'd like to discuss a project.",
        support: "Hello Thomas, I visited your website and I'd like to discuss technical support or improvements for a website.",
        packageStarter: "Hello Thomas, I'm interested in the Starter website package (from KSh 25,000). Here is what I need:",
        packageBusiness: "Hello Thomas, I'm interested in the Business website package (from KSh 55,000). Here is what I need:",
        packageCommerce: "Hello Thomas, I'm interested in the Commerce website package (from KSh 120,000). Here is what I need:",
        packageCustom: "Hello Thomas, I'd like a quote for a custom web application (from KSh 150,000). Here is what I need:"
      }
    },

    sw: {
      language: {
        english: "Kiingereza",
        swahili: "Kiswahili"
      },
      meta: {
        home: {
          title: "Thomas Hondo Chacha — Mhandisi wa Programu na Msanidi wa Tovuti",
          description: "Thomas Hondo Chacha ni mhandisi wa programu nchini Kenya anayejenga tovuti za kisasa, mifumo ya wavuti inayotumika na suluhisho za kidijitali zenye manufaa kwa biashara.",
          imageAlt: "Thomas Hondo Chacha — Mhandisi wa Programu nchini Kenya"
        },
        about: {
          title: "Kuhusu Thomas Hondo Chacha — Mhandisi wa Programu nchini Kenya",
          description: "Fahamu zaidi kuhusu Thomas Hondo Chacha, mhandisi wa programu kutoka Kenya anayejikita katika tovuti za kisasa, mifumo ya wavuti na suluhisho za kidijitali.",
          imageAlt: "Kuhusu Thomas Hondo Chacha, Mhandisi wa Programu"
        },
        projects: {
          title: "Miradi — Thomas Hondo Chacha, Mhandisi wa Programu",
          description: "Miradi teule ya tovuti, onyesho na dhana za violesura za Thomas Hondo Chacha, zenye hali halisi na uchambuzi wa kiufundi.",
          imageAlt: "Miradi teule ya Thomas Hondo Chacha"
        },
        blog: {
          title: "Blogu — Thomas Hondo Chacha, Mhandisi wa Programu",
          description: "Maelezo kuhusu muundo wa tovuti, uhandisi wa programu, ufikivu na kujenga vitu vinavyofaa kwa biashara nchini Kenya na zaidi.",
          imageAlt: "Blogu ya Thomas Hondo Chacha"
        },
        project: {
          title: "Mradi — Thomas Hondo Chacha, Mhandisi wa Programu",
          description: "Mradi wa Thomas Hondo Chacha, mhandisi wa programu nchini Kenya.",
          imageAlt: "Mradi wa Thomas Hondo Chacha"
        },
        services: {
          title: "Ubunifu wa Tovuti Kenya kuanzia KSh 25,000",
          description: "Tovuti maalum za biashara kuanzia KSh 25,000: muundo unaofaa simu, maswali ya WhatsApp, SEO na malipo ya M-Pesa. Maelezo ya kazi, makabidhiano na msaada vinajumuishwa.",
          imageAlt: "Huduma za uhandisi wa programu za Thomas Hondo Chacha"
        },
        contact: {
          title: "Mawasiliano — Thomas Hondo Chacha, Mhandisi wa Programu",
          description: "Wasiliana na Thomas Hondo Chacha kwa simu, WhatsApp au barua pepe kuzungumzia tovuti, mfumo wa wavuti au mradi wa kidijitali.",
          imageAlt: "Wasiliana na Thomas Hondo Chacha"
        },
        proposal: {
          title: "Jenga Pendekezo la Mradi Papo Hapo — Thomas Hondo Chacha",
          description: "Tayarisha maelezo ya kazi na pendekezo la awali ndani ya sekunde chache. Chagua kifurushi, ongeza huduma, chapisha PDF ya A4 au lijadili kwa WhatsApp.",
          imageAlt: "Zana ya kuunda pendekezo la mradi papo hapo"
        },
        audit: {
          title: "Zana ya Bure ya Kukagua Usalama na Kasi ya Tovuti — Thomas Hondo Chacha",
          description: "Kagua tovuti yoyote: HTTPS, kasi, vichwa vya usalama na mambo ya msingi ya Google. Pata alama ya bure na ujue la kurekebisha.",
          imageAlt: "Zana ya bure ya kukagua usalama na kasi ya tovuti"
        },
        notFound: {
          title: "Ukurasa haupatikani — Thomas Hondo Chacha",
          description: "Ukurasa unaoutafuta haupatikani. Rudi kwenye tovuti ya Thomas Hondo Chacha, Mhandisi wa Programu.",
          imageAlt: "Thomas Hondo Chacha"
        }
      },
      brand: {
        role: "Mhandisi wa Programu"
      },
      a11y: {
        skip: "Nenda kwenye maudhui",
        primaryNav: "Urambazaji mkuu",
        footerNav: "Urambazaji wa chini",
        breadcrumbs: "Njia ya ukurasa",
        language: "Lugha",
        theme: "Mandhari ya rangi",
        menuOpen: "Fungua menyu",
        menuClose: "Funga menyu",
        heroVisual: "Muhtasari wa kazi zangu za programu",
        selectedLanguage: "{language}, imechaguliwa",
        switchToLanguage: "Badilisha kwenda {language}",
        projectDialog: "Uchambuzi wa mradi",
        externalLink: "Hufunguka kwenye kichupo kipya"
      },
      protection: {
        toast: "Maudhui haya yamelindwa. Tafadhali muulize Thomas ruhusa kabla ya kuyatumia tena."
      },
      theme: {
        light: "Mandhari ya mwanga",
        dark: "Mandhari ya giza"
      },
      nav: {
        home: "Mwanzo",
        about: "Kuhusu",
        projects: "Miradi",
        blog: "Blogu",
        services: "Huduma",
        proposal: "Pendekezo",
        audit: "Uchanganuzi",
        contact: "Mawasiliano",
        startProject: "Anzisha mradi"
      },
      common: {
        kenya: "Kenya",
        viewProjects: "Tazama miradi yangu",
        contactMe: "Wasiliana nami",
        viewAllProjects: "Tazama miradi yote",
        discussProject: "Zungumzia mradi wako",
        viewCaseStudy: "Tazama uchambuzi",
        close: "Funga",
        backToTop: "Rudi juu",
        call: "Piga simu",
        callNumber: "Piga 0705023432",
        whatsapp: "WhatsApp",
        email: "Barua pepe",
        phone: "Simu",
        location: "Mahali",
        languages: "Lugha",
        focus: "Mwelekeo",
        available: "Tayari kwa mazungumzo ya mradi",
        remote: "Kazi kwa mbali",
        direct: "Mawasiliano ya moja kwa moja",
        noLink: "Hakuna kiungo cha umma",
        illustrative: "Dhana ya kiolesura",
        opensNewTab: "Hufunguka kwenye kichupo kipya"
      },
      status: {
        demo: "Onyesho linalofanya kazi",
        concept: "Dhana ya muundo",
        development: "Inaendelezwa",
        live: "Tovuti hai"
      },
      projectType: {
        website: "Tovuti",
        concept: "Dhana"
      },
      home: {
        eyebrow: "Mhandisi wa programu · Kenya",
        headline: "Nabadilisha mawazo kuwa bidhaa za kidijitali zinazofanya kazi.",
        lede: "Nabuni na kuunda tovuti za kisasa na mifumo ya wavuti inayovutia, inayosaidia biashara kujitokeza kitaalamu na kuwahudumia wateja wao kwa ufanisi zaidi.",
        primaryCta: "Tazama miradi yangu",
        secondaryCta: "Wasiliana nami",
        contactLabel: "Mawasiliano ya moja kwa moja",
        figure: "Ramani ya kazi",
        stageTagInterfaces: "Violesura",
        stageTagSystems: "Mifumo",
        cap1: "Tovuti",
        cap2: "Mifumo ya wavuti",
        cap3: "Muunganisho",
        floatLabel: "Mwelekeo wa sasa",
        floatText: "Kujenga uzoefu wa wavuti uliofikiriwa.",
        metaBasedLabel: "Mahali",
        metaBasedValue: "Kenya · EAT",
        metaFocusLabel: "Mwelekeo",
        metaFocusValue: "Tovuti na mifumo ya wavuti",
        metaLanguagesLabel: "Lugha",
        metaLanguagesValue: "Kiingereza · Kiswahili",
        metaWorkLabel: "Kazi",
        metaWorkValue: "Kwa mbali, kwa mawasiliano ya moja kwa moja",
        introKicker: "Mtazamo",
        introTitle: "Programu zinapaswa kuleta <em>thamani halisi.</em>",
        introP1: "Mimi ni Thomas — mhandisi wa programu anayefanya kazi kwa kujitegemea nchini Kenya. Nabuni na kujenga tovuti za kisasa, mifumo ya wavuti inayotumika na zana za kidijitali zinazosaidia biashara na mashirika.",
        introP2: "Mtazamo wangu ni rahisi: elewa tatizo, ondoa kisichosaidia, kisha jenga kitu kilicho wazi, kinachobadilika kulingana na kifaa na chenye manufaa halisi. Matokeo yanapaswa kuonekana makini kwenye kila skrini — si tu kwenye picha ya muundo.",
        introLink: "Zaidi kuhusu mtazamo wangu",
        principle1Title: "Uwazi kwanza",
        principle1Text: "Kila mpangilio, lebo na mwingiliano unapaswa kumsaidia mgeni kuelewa na kuchukua hatua.",
        principle2Title: "Imejengwa kwa matumizi",
        principle2Text: "Kazi lazima ifanye vizuri kwenye vifaa halisi, maudhui halisi na kwa watu halisi.",
        principle3Title: "Mawasiliano ya moja kwa moja",
        principle3Text: "Unazungumza na mtu anayebuni na kujenga suluhisho — si msimamizi wa akaunti.",
        workKicker: "Baadhi ya miradi yangu",
        workTitle: "Kazi yenye <em>madhumuni.</em>",
        workLede: "Baadhi ya maonyesho ya tovuti, dhana na miradi. Kila mradi unaonyeshwa na hali yake halisi, ili ujue unaangalia nini.",
        workLink: "Tazama miradi yote",
        servicesKicker: "Huduma ninazotoa",
        servicesTitle: "Kuanzia wazo la kwanza hadi <em>kiolesura kilichokamilika.</em>",
        servicesLede: "Tovuti, mifumo ya wavuti na maboresho yanayolenga madhumuni wazi — kwa msisitizo kwenye urahisi wa matumizi, kubadilika kwa vifaa na urahisi wa matengenezo.",
        servicesLink: "Tazama huduma zote",
        aboutKicker: "Nyuma ya kazi",
        aboutTitle: "Nina udadisi wa asili. <em>Ninajenga kwa matumizi.</em>",
        aboutP1: "Ninavutiwa na mahali ambapo tatizo halisi la biashara linabadilika kuwa uzoefu wazi wa kidijitali. Hii inamaanisha kuuliza maswali yenye maana, kufanya maamuzi kwa makini na kuepuka mapambo yasiyomsaidia mtumiaji.",
        aboutP2: "Nikiwa nchini Kenya na kufanya kazi kwa mbali, ninashirikiana moja kwa moja na watu walio nyuma ya mradi. Mchakato unabaki wazi kuanzia mazungumzo ya kwanza hadi makabidhiano.",
        aboutLink: "Zaidi kuhusu mimi",
        ctaKicker: "Hatua inayofuata",
        ctaTitle: "Una mradi akilini? <em>Tuufanye uwe halisi.</em>",
        ctaLede: "Eleza unachotaka kujenga au kuboresha. Tunaweza kuanza na mazungumzo mafupi, bila wajibu, kuhusu tatizo, upeo na njia sahihi ya mbele.",
        ctaNote1: "Mawasiliano ya moja kwa moja",
        ctaNote2: "Bila wajibu",
        ctaNote3: "Kiingereza / Kiswahili"
      },
      process: {
        kicker: "Jinsi ninavyofanya kazi",
        title: "Mchakato ulio wazi. <em>Bila kubahatisha.</em>",
        lede: "Matokeo mazuri hutokana na mfululizo wa hatua zilizofikiriwa, si kukimbilia wazo la kwanza la kuona. Hivi ndivyo mradi kwa kawaida unaendelea kutoka mazungumzo hadi makabidhiano.",
        link: "Anzisha mazungumzo",
        step1Title: "Elewa tatizo",
        step1Text: "Tunaanza na malengo yako, hadhira na vikwazo. Kabla ya kujenga, tunafafanua tatizo hasa linalohitaji kutatuliwa.",
        step2Title: "Bainisha mahitaji",
        step2Text: "Tunapanga yaliyomo, vipengele na kile toleo la kwanza linahitaji kufanya. Upeo unakuwa wazi ili matarajio ya pande zote yabaki sawa.",
        step3Title: "Buni uzoefu",
        step3Text: "Naunda mpangilio na mtiririko wa kiolesura, kisha najaribu maamuzi ya muundo, lugha na mwingiliano kabla ya ujenzi.",
        step4Title: "Jenga suluhisho",
        step4Text: "Najenga kwa HTML, CSS na JavaScript safi, nikizingatia tabia inayobadilika kwa vifaa, ufikivu na utendaji mzuri.",
        step5Title: "Jaribu na kuboresha",
        step5Text: "Nakagua kazi kwenye ukubwa tofauti wa skrini, najaribu fomu na viungo, kisha narekebisha mambo yanayoweza kuwa wazi zaidi, haraka zaidi au imara zaidi.",
        step6Title: "Andaa makabidhiano",
        step6Text: "Unapokea msimbo, maelezo ya usaidizi na kile kinachohitajika ili kuendesha na kudumisha tovuti kwa uhakika."
      },
      about: {
        eyebrow: "Kuhusu Thomas",
        title: "Najenga vya wavuti kwa <em>madhumuni na umakini.</em>",
        lede: "Mimi ni Thomas Hondo Chacha, mhandisi wa programu kutoka Kenya ninayejikita katika tovuti za kisasa, mifumo inayotumika na suluhisho za kidijitali zenye manufaa.",
        sideMeta1: "Kazi ya kujitegemea",
        sideMeta2: "Nipo Kenya",
        photoAlt: "Picha ya Thomas Hondo Chacha katika maabara ya kompyuta, akiwa amevaa kofia na beji zinazoonyesha Mhandisi wa Programu.",
        profileKicker: "Mimi ni nani",
        profileTitle: "Mjenzi mwenye mtazamo wa <em>picha nzima.</em>",
        profileP1: "Ninafanya kazi kwenye uhandisi wa programu kwa mwelekeo wa ukuzaji wa mbele na mifumo ya wavuti inayotumika. Napenda sehemu ambayo tatizo halisi linabadilika kuwa kiolesura wazi: kupanga maudhui, kuunda mwingiliano na kuhakikisha matokeo yanafanya kazi vizuri kwenye kila skrini.",
        profileP2: "Msingi wa kazi yangu ni HTML yenye maana, CSS inayobadilika na JavaScript ya kawaida. Mradi unapohitaji mantiki ya upande wa seva, ninafanya kazi na Node.js, Express na PostgreSQL, na kuunganisha violesura na API zinazotumika inapofaa.",
        profileP3: "Sivutiwi kuonyesha orodha ndefu zaidi ya teknolojia. Ninachagua zana zinazofaa tatizo na kuweka msisitizo kwenye uwazi, ufikivu na msimbo unaoweza kudumishwa.",
        factNameLabel: "Jina",
        factNameValue: "Thomas Hondo Chacha",
        factBasedLabel: "Mahali",
        factBasedValue: "Kenya",
        factFocusLabel: "Mwelekeo",
        factFocusValue: "Tovuti na mifumo ya wavuti",
        factLanguagesLabel: "Lugha",
        factLanguagesValue: "Kiingereza · Kiswahili",
        factContactLabel: "Mawasiliano",
        factContactValue: "Moja kwa moja kwa barua pepe, simu au WhatsApp",
        buildKicker: "Ninachojenga",
        buildTitle: "Bidhaa za kidijitali zenye <em>kazi wazi.</em>",
        buildLede: "Teknolojia inapaswa kutumikia madhumuni. Hizi ni aina za matatizo ninazozingatia.",
        build1Title: "Tovuti za kisasa",
        build1Text: "Tovuti zinazobadilika kwa vifaa, zinazoongozwa na maudhui, zinazosaidia biashara na mashirika kueleza yaliyo na kufanya hatua inayofuata iwe wazi.",
        build2Title: "Mifumo ya wavuti inayotumika",
        build2Text: "Zana za kwenye kivinjari zinazoundwa kulingana na mtiririko wa kazi — uingizaji wa taarifa uliopangwa, violesura vinavyoeleweka na mrejesho unaosaidia.",
        build3Title: "Maboresho ya kivitendo",
        build3Text: "Uboreshaji wa muundo, marekebisho ya simu, maboresho ya ufikivu na usafishaji wa kiufundi kwa bidhaa za kidijitali zilizopo.",
        approachKicker: "Jinsi ninavyoshughulikia miradi",
        approachTitle: "Maamuzi ya kufikiriwa, <em>si mapambo.</em>",
        quote: "Kiolesura kizuri kinapaswa kuonekana dhahiri. Kufikia hapo kunahitaji kufikiri kwa makini.",
        quoteFooter: "Thomas Hondo Chacha · Kanuni ya kazi",
        approach1Title: "Elewa kabla ya kujenga",
        approach1Text: "Ninauliza kuhusu hadhira, maudhui na matokeo yanayotakiwa kabla ya kuamua mpangilio au njia ya kiufundi.",
        approach2Title: "Rahisisha njia",
        approach2Text: "Mpangilio wazi na lugha ya moja kwa moja mara nyingi hufanya zaidi kwa mradi kuliko athari nyingine ya kuona.",
        approach3Title: "Jenga kwa uwajibikaji",
        approach3Text: "HTML yenye maana, mitindo inayobadilika, vidhibiti vinavyofikika na msimbo unaosoma ni sehemu ya kazi, si nyongeza.",
        approach4Title: "Jaribu na kuboresha",
        approach4Text: "Najaribu uzoefu halisi kwenye ukubwa tofauti wa skrini na kurekebisha maelezo yanayosumbua.",
        toolsKicker: "Teknolojia na zana",
        toolsTitle: "Misingi, inayotumika <em>kwa kusudi.</em>",
        toolsLede: "Ninafanya kazi na seti ndogo ya zana. Hakuna asilimia za ujuzi hapa — miradi ndiyo ushahidi.",
        toolsFrontend: "Upande wa mbele",
        toolsBackend: "Upande wa seva",
        toolsWorkflow: "Mtiririko wa kazi",
        toolsIntegration: "Muunganisho",
        toolsResponsive: "Muundo unaobadilika",
        toolsAccessibility: "Ufikivu",
        toolsSemantic: "HTML yenye maana",
        toolsDevTools: "Zana za msanidi za kivinjari",
        toolsApi: "Muunganisho wa API",
        toolsForms: "Fomu",
        toolsThirdParty: "API za wahusika wengine",
        exploringKicker: "Ninachojifunza sasa",
        exploringTitle: "Bado <em>nina udadisi.</em>",
        exploringText: "Kazi inakuwa bora wakati kujifunza kunaendelea. Kwa sasa ninatumia muda kwenye:",
        exploring1: "Mpangilio wa kisasa wa CSS, sifa maalum na mifumo ya violesura",
        exploring2: "Mifumo ya mwingiliano inayofikika na ubunifu unaoanza na kibodi",
        exploring3: "JavaScript ya mfumo mzima na mipaka safi ya API",
        exploring4: "Usanifu wa upande wa mbele unaozingatia utendaji"
      },
      projectsPage: {
        eyebrow: "Kazi zangu",
        title: "Miradi teule, <em>iliyowasilishwa kwa uaminifu.</em>",
        lede: "Maonyesho ya tovuti, dhana na miradi ya Thomas Hondo Chacha. Kila mradi unaeleza ni nini, unachunguza nini na kama kuna kiungo cha umma.",
        sideMeta1: "Dhana, onyesho na miradi",
        sideMeta2: "Hali halisi za miradi",
        filtersLabel: "Chuja miradi kwa aina",
        listTitle: "Miradi iliyochaguliwa",
        filterAll: "Kazi zote",
        filterWebsites: "Tovuti",
        filterConcepts: "Dhana",
        count: "Miradi inayoonyeshwa: {count}",
        empty: "Hakuna mradi unaolingana na kichujio hiki.",
        legendDemoDesc: "Onyesho la mbele linalofanya kazi, lililoundwa kwa ajili ya wazo halisi la kiolesura. Si mradi wa mteja ulio hai.",
        legendConceptDesc: "Mwelekeo wa kiolesura unaochunguza jinsi chapa au huduma inaweza kuonekana mtandaoni.",
        legendDevelopmentDesc: "Mradi ambao bado unajengwa au unaboreshwa.",
        legendLiveDesc: "Tovuti inayopatikana kwa umma. Hakuna mradi wa sasa unaowasilishwa kama tovuti hai.",
        noteTitle: "Kuhusu viungo na picha.",
        noteText: "Picha za violesura kwenye ukurasa huu ni dhana za muundo — si picha zinazowasilishwa kama tovuti za wateja zilizo hai. Viungo vya onyesho na msimbo huonekana pale tu kiungo cha umma kimewekwa.",
        modalProblem: "Tatizo",
        modalApproach: "Mtazamo",
        modalFeatures: "Vipengele muhimu",
        modalLimitations: "Mipaka inayojulikana",
        modalStack: "Teknolojia",
        modalStatus: "Hali ya mradi",
        modalLinks: "Viungo vya mradi",
        modalNoLinks: "Hakuna kiungo cha onyesho la umma au msimbo kilichowekwa kwa mradi huu.",
        modalDiscuss: "Zungumzia mradi kama huu",
        modalClose: "Funga uchambuzi",
        modalImageNote: "Dhana ya kiolesura",
        modalThisSite: "Tovuti hii ni onyesho la mradi huu.",
        openDemo: "Fungua onyesho",
        openSource: "Tazama msimbo",
        openSite: "Fungua tovuti"
      },
      blogPage: {
        eyebrow: "Mawazo na maelezo",
        title: "Maandishi kuhusu <em>kazi.</em>",
        lede: "Maelezo ya vitendo kuhusu muundo wa tovuti, uhandisi wa programu, ufikivu na kujenga vitu vinavyofaa kwa watu halisi.",
        sideMeta1: "Muundo na uhandisi",
        sideMeta2: "Imeandikwa na Thomas",
        articlesTitle: "Makala",
        loading: "Inapakia makala…",
        empty: "Hakuna makala bado. Rudi hivi karibuni.",
        readMore: "Soma makala",
        back: "Rudi kwenye blogu",
        notFound: "Makala haipatikani.",
        article: "Makala"
      },
      projectPage: {
        project: "Mradi",
        loading: "Inapakia mradi…",
        notFound: "Mradi haupatikani.",
        live: "Tembelea tovuti",
        source: "Tazama msimbo",
        back: "Rudi kwenye miradi"
      },
      projectData: {
        jofa: {
          category: "Tovuti ya hoteli",
          alt: "Dhana ya kiolesura kwa onyesho la tovuti ya Hoteli ya Jofa",
          summary: "Onyesho la tovuti ya hoteli linalolenga maoni ya kwanza ya kuvutia, uwasilishaji makini wa vyumba na njia rahisi za kuuliza.",
          problem: "Tovuti ya hoteli lazima ijibu maswali ya msingi haraka: liko wapi, linatoa nini, na jinsi ya kuwasiliana. Taarifa zinapotawanyika, wageni wanaweza kuondoka bila kupata majibu.",
          solution: "Muundo wa tovuti unaotanguliza simu za mkononi, unaoanza na hali ya hoteli, unaopanga taarifa za huduma na vyumba katika sehemu rahisi kusoma, na kuweka njia za kuuliza karibu.",
          features: [
            "Utangulizi wa kihariri na maoni ya kwanza ya hoteli yenye nguvu",
            "Uwasilishaji uliopangwa wa vyumba na huduma",
            "Njia wazi za kuuliza na kuwasiliana",
            "Muundo unaobadilika kwa simu, kompyuta kibao na kompyuta"
          ],
          limitations: "Huu ni onyesho la tovuti lililoundwa kwa kujitegemea. Haiwasilishwi kama mradi wa mteja ulio hai, na hakuna mfumo wa uhifadhi au malipo mtandaoni unaodaiwa.",
          availability: "Hakuna kiungo cha onyesho la umma au msimbo kilichowekwa kwa mradi huu."
        },
        suna: {
          category: "Duka la magari",
          alt: "Tovuti ya Suna Motor Bazaar ya lugha mbili yenye picha halisi za aina za magari",
          summary: "Tovuti ya duka la magari ya EN/SW kwa Suna Motor Bazaar mjini Migori, iliyobuniwa na kujengwa na Thomas Hondo Chacha, yenye picha halisi za aina za magari, viungo vya mawasiliano, saa za kazi, njia za malipo na ujumbe wa kunakili tu.",
          problem: "Duka la magari Migori linahitaji wageni waone mahali, namba za simu, saa za kazi na njia za malipo kabla ya kusafiri au kutuma ujumbe. Picha za jumla na bei za uongo zingeharibu uaminifu huo.",
          solution: "Tovuti ya EN/SW iliyobuniwa na kujengwa na Thomas Hondo Chacha, kutumia picha halisi za aina za magari zenye vyanzo, na kuacha uthibitisho wa gari na bei kwa duka.",
          features: [
            "Familia sita halisi za magari zenye picha zilizo na leseni na kuhifadhiwa ndani",
            "Vichujio vya mtengenezaji, aina ya gari na chanzo cha gari",
            "Simu, WhatsApp, anwani, saa za kazi na njia za malipo zinazoonekana mapema",
            "Fomu ya kuuliza inayoandaa maandishi bila kutuma kiotomatiki",
            "Sitemap iliyosubmit na structured data kwa ugunduzi",
            "Sifa inayoonekana na njia ya kuwasiliana na Thomas kwa kazi kama hii"
          ],
          limitations: "Huu ni dhana huru ya tovuti ya Thomas Hondo Chacha, si tangazo rasmi la uzinduzi. Picha zinaonyesha mfano wa aina ya gari, si magari maalum yanayouzwa. Hakuna magari au bei za uongo; thibitisha maelezo ya sasa moja kwa moja na Suna Motor Bazaar.",
          availability: "Tovuti: https://suna-motor-bazaar.vercel.app/ · Msimbo: https://github.com/thomashondochacha/suna-motor-bazaar-landing-page · Fanya kazi na Thomas: https://www.thomashondochacha.co.ke/contact.html"
        },
        pefrika: {
          category: "Tovuti ya biashara",
          alt: "Dhana ya tovuti ya biashara ya Pefrika yenye mpangilio wazi wa huduma",
          summary: "Dhana ya tovuti ya biashara kwa Pefrika, kampuni ya baadaye ya Thomas Hondo Chacha, yenye ujumbe wazi wa huduma, njia ya moja kwa moja ya kuuliza na onyesho linalofanya kazi.",
          problem: "Kampuni ya baadaye inahitaji tovuti inayoeleza huduma zake kwa urahisi, inayoonyesha ilipo na kufanya hatua inayofuata iwe wazi bila kudai kampuni imezinduliwa tayari.",
          solution: "Dhana ya tovuti iliyojengwa na Thomas Hondo Chacha, yenye mfumo wa kuona wa kitaalamu, maudhui mafupi na njia ya moja kwa moja ya kuuliza.",
          features: [
            "Muundo wa taarifa unaolenga biashara",
            "Uwasilishaji wa huduma na wito wazi wa kuchukua hatua",
            "Mchakato wa mawasiliano na kuuliza",
            "Utekelezaji unaobadilika kwa vifaa",
            "Vipengele vya kiolesura vinavyoweza kutumika tena",
            "Onyesho linalofanya kazi kwenye Vercel"
          ],
          limitations: "Huu ni dhana ya kampuni ya baadaye, si tangazo kwamba Pefrika imezinduliwa. Hakuna hazina ya msimbo iliyowekwa.",
          availability: "Onyesho: https://pefrika-website.vercel.app/"
        },
        togotane: {
          category: "Vyombo vya habari vya jamii",
          alt: "Dhana ya kiolesura kwa tovuti ya Radio Togotane",
          summary: "Dhana ya tovuti ya redio ya jamii inayokusanya utambulisho wa kituo, taarifa za vipindi na njia za kuwasiliana na wasikilizaji katika matumizi moja ya mtandaoni.",
          problem: "Redio za jamii mara nyingi zina wasikilizaji waaminifu lakini uwepo mdogo mtandaoni. Taarifa za vipindi, utambulisho wa kituo na njia za kuwasiliana zinaweza kuwa vigumu kupatikana.",
          solution: "Dhana inayochukulia kituo kama jukwaa hai la kitamaduni: utambulisho wa hewani wenye nguvu, ugunduzi rahisi wa vipindi na mawasiliano rahisi kwa wasikilizaji.",
          features: [
            "Dhana ya ratiba ya vipindi",
            "Muonekano wa hewani na utambulisho wa kituo",
            "Njia za mawasiliano na jamii",
            "Mpangilio wa kihariri unaobadilika kwa vifaa"
          ],
          limitations: "Hii ni dhana ya muundo tu. Hakuna muunganisho wa matangazo ya moja kwa moja, mfumo wa ratiba au tovuti ya redio iliyowekwa mtandaoni inayodaiwa.",
          availability: "Dhana ya muundo. Hakuna kiungo cha onyesho la umma au msimbo kilichowekwa."
        },
        portfolio: {
          category: "Tovuti binafsi",
          alt: "Dhana ya kiolesura kwa tovuti ya Thomas Hondo Chacha",
          summary: "Tovuti hii ya kibinafsi ya lugha mbili: mradi unaotumia HTML yenye maana, CSS maalum na JavaScript ya kawaida, wenye mada za mwanga na giza.",
          problem: "Tovuti ya msanidi inahitaji kuwasilisha kazi halisi kwa uaminifu bila kutegemea madai yaliyozidi kipimo, mifumo mizito au violezo vya kawaida.",
          solution: "Tovuti tuli iliyoundwa maalum, yenye utambulisho wazi, lebo za miradi kwa uaminifu, mada za mwanga na giza zinazohifadhiwa, msaada wa Kiingereza na Kiswahili, na mchakato wa kuuliza unaohifadhi maombi kwa usalama.",
          features: [
            "Tafsiri kamili za kiolesura kwa Kiingereza na Kiswahili",
            "Mada za mwanga na giza zinazohifadhiwa",
            "Madirisha ya uchambuzi wa miradi yenye lebo za hali halisi",
            "Uthibitishaji wa fomu na uhifadhi salama wa maombi",
            "Muundo unaobadilika na heshima kwa mwendo mdogo"
          ],
          limitations: "Fomu ya mawasiliano huhifadhi maombi kwa usalama na haitumii barua pepe yenyewe. Hakuna uchanganuzi au ufuatiliaji unaotumika.",
          availability: "Tovuti unayoiangalia ndiyo onyesho la mradi huu. Hakuna hazina ya umma ya msimbo iliyowekwa."
        }
      },
      servicesPage: {
        eyebrow: "Huduma",
        title: "Programu zenye manufaa, <em>zilizoundwa kwa dunia halisi.</em>",
        lede: "Nawasaidia biashara, mashirika na wataalamu kubadilisha hitaji wazi kuwa tovuti au uzoefu wa wavuti unaofanya kazi — na unaoweza kudumishwa.",
        sideMeta1: "Tovuti · mifumo · maboresho",
        sideMeta2: "Ushirikiano wa moja kwa moja",
        introKicker: "Huduma ninazotoa",
        introTitle: "Njia ninazoweza kukusaidia <em>kujenga na kuboresha.</em>",
        introLede: "Kila huduma hapa inaeleza kazi ninayoweza kutoa kwa dhati. Mradi unahitaji kitu nje ya upeo huu, nitasema wazi badala ya kudai zaidi ya inachowezekana.",
        commonUses: "Matumizi ya kawaida",
        relatedWork: "Kazi inayohusiana:",
        discuss: "Zungumzia huduma hii",
        service1Title: "Ubunifu na uundaji wa tovuti",
        service1Text: "Tovuti za kisasa zinazobadilika kwa vifaa kwa biashara, mashirika na wataalamu — zilizobuniwa kuwasilisha taarifa kwa uwazi na kufanya kazi kwa uhakika kwenye kila skrini.",
        service1Use1: "Tovuti za biashara na mashirika",
        service1Use2: "Wasifu wa kitaalamu",
        service1Use3: "Tovuti zinazoongozwa na maudhui",
        service1Related: "Tovuti binafsi ya kazi",
        service2Title: "Kurasa za biashara",
        service2Text: "Kurasa zinazolenga ofa wazi, hadhira maalum na hatua rahisi ya kuuliza.",
        service2Use1: "Uzinduzi wa huduma au bidhaa",
        service2Use2: "Kurasa za kampeni na matangazo",
        service2Use3: "Kurasa za biashara za ndani",
        service2Related: "Onyesho la tovuti ya Hoteli ya Jofa",
        service3Title: "Mifumo ya wavuti",
        service3Text: "Mifumo inayotumika kwenye kivinjari inayoundwa kulingana na mtiririko maalum wa kazi — kutoka uingizaji wa taarifa uliopangwa hadi zana za wateja.",
        service3Use1: "Mchakato wa kuuliza na uhifadhi",
        service3Use2: "Zana za ndani na dashibodi",
        service3Use3: "Violesura vya wateja vinavyotumia data",
        service3Related: "Dhana teule za miradi",
        service4Title: "Uboreshaji wa tovuti",
        service4Text: "Kuboresha mpangilio, tabia kwa vifaa, urambazaji na uwazi kwa tovuti ambazo hazitumiki vizuri tena.",
        service4Use1: "Muonekano wa zamani",
        service4Use2: "Uzoefu mbaya kwenye simu",
        service4Use3: "Urambazaji na maudhui yasiyo wazi",
        service4Related: "Miradi teule",
        service5Title: "Muunganisho wa API na mifumo",
        service5Text: "Kuunganisha violesura vya wavuti na API zinazotumika na huduma za upande wa seva inapofaa kiufundi.",
        service5Use1: "Kuunganisha fomu na mifumo inayotumika",
        service5Use2: "Kuunganisha huduma za wahusika wengine",
        service5Use3: "Kupanga data kati ya mifumo",
        service5Related: "Tovuti binafsi ya kazi",
        service6Title: "Msaada wa kiufundi na maboresho",
        service6Text: "Kusaidia kutambua na kutatua matatizo ya tovuti, kuboresha urahisi wa matumizi na kudumisha miradi iliyopo bila kuijenga upya bila sababu.",
        service6Use1: "Kurekebisha mpangilio na matatizo ya vivinjari",
        service6Use2: "Kuboresha urahisi wa matumizi na ufikivu",
        service6Use3: "Kudumisha tovuti zilizopo",
        service6Related: "Miradi teule",
        scopeKicker: "Upeo na bei",
        scopeTitle: "Kila mradi huanza na <em>mazungumzo.</em>",
        scopeP1: "Bei zilizo juu ni mahali pa kuanzia kwa kazi iliyoelezwa wazi. Baada ya kujadili mahitaji yako, unapokea pendekezo lililoandikwa lenye bei ya mwisho kabla kazi yoyote kuanza.",
        scopeP2: "Hakuna bei za kubuni. Hakuna gharama za ziada za kushtukiza. Ni maelezo ya kazi yaliyokubaliwa kwa maandishi.",
        scopeNote: "Bei ya mwisho inategemea kurasa, vipengele na maudhui. Utafahamu maelezo ya kazi na bei kabla kazi kuanza.",
        scopeCta: "Zungumzia mahitaji yako",
        packagesKicker: "Vifurushi",
        packagesTitle: "Mahali wazi pa kuanzia, <em>bei za kweli.</em>",
        packagesLede: "Hizi ni bei za kuanzia kwa kazi iliyoelezwa wazi, si bei zisizobadilika. Baada ya mazungumzo mafupi unapokea maelezo ya kazi na bei ya mwisho kabla kazi yoyote kuanza.",
        pkgFrom: "Kuanzia",
        pkgBadge: "Inashauriwa",
        pkgCta: "Pata nukuu kwa WhatsApp",
        pkgStarterName: "Msingi",
        pkgStarterText: "Tovuti safi na yenye kasi inayofanya biashara yako ionekane ya kuaminika na kutumia maswali moja kwa moja kwenye WhatsApp yako.",
        pkgStarterItem1: "Kurasa 4–5 zinazofaa simu",
        pkgStarterItem2: "WhatsApp na fomu ya mawasiliano",
        pkgStarterItem3: "Msingi wa SEO na upakiaji wa haraka",
        pkgStarterItem4: "Mzunguko mmoja wa marekebisho",
        pkgBusinessName: "Biashara",
        pkgBusinessText: "Tovuti maalum yenye blogu, Kiingereza na Kiswahili, SEO na uchambuzi, iliyoundwa kuleta maswali mwezi hadi mwezi.",
        pkgBusinessItem1: "Hadi kurasa 10 maalum",
        pkgBusinessItem2: "Blogu na mfumo wa kusimamia maudhui",
        pkgBusinessItem3: "Kiingereza na Kiswahili",
        pkgBusinessItem4: "SEO, uchambuzi na ufuatiliaji wa maswali",
        pkgCommerceName: "Mauzo",
        pkgCommerceText: "Uza mtandaoni kwa malipo ya M-Pesa, usimamizi wa bidhaa na dashibodi ya msimamizi.",
        pkgCommerceItem1: "Orodha ya bidhaa au duka",
        pkgCommerceItem2: "Malipo ya M-Pesa (Daraja)",
        pkgCommerceItem3: "Usimamizi wa oda na bidhaa",
        pkgCommerceItem4: "Dashibodi ya msimamizi",
        pkgCustomName: "Maalum",
        pkgCustomText: "Mifumo ya kuweka nafasi, lango la wateja, dashibodi na muunganisho wa mifumo mingine, bei hutolewa baada ya maelezo ya kazi.",
        pkgCustomItem1: "Mifumo ya kuweka nafasi na maswali",
        pkgCustomItem2: "Lango la wateja na dashibodi",
        pkgCustomItem3: "Muunganisho wa mifumo mingine",
        pkgCustomItem4: "Bei hutolewa baada ya maelezo ya kazi",
        packagesNote: "Kila kifurushi kinajumuisha maelezo ya kazi yaliyoandikwa, upimaji, makabidhiano na kipindi cha msaada. Hosting na domain vinaweza kuongezwa kwa KSh 10,000 kwa mwaka. Bei ya mwisho huthibitishwa baada ya maelezo mafupi.",
        packagesGuide: "Soma mwongozo kamili wa gharama za tovuti 2026",
        proposalCta: "Tayarisha pendekezo papo hapo",
        proposalLink: "Jenga maelezo ya kazi na pendekezo papo hapo",
        auditCta: "Kagua tovuti bure",
        auditLink: "Fanya uchanganuzi wa bure wa usalama na kasi ya tovuti",
        faqKicker: "Maswali kuhusu bei",
        faqTitle: "Majibu ya moja kwa moja kuhusu <em>gharama na muda.</em>",
        faqQ1: "Je, KSh 25,000 ni bei ya mwisho?",
        faqA1: "Hiyo ni bei ya kuanzia kwa kifurushi cha Msingi: kurasa nne hadi tano zenye maelezo wazi. Kurasa zaidi, vipengele vya ziada au kazi ya maudhui hubadilisha kiasi. Unapokea maelezo ya kazi na bei ya mwisho kabla kazi yoyote kuanza.",
        faqQ2: "Ni gharama gani hazijajumuishwa kwenye bei ya kifurushi?",
        faqA2: "Domain na hosting (KSh 10,000 kwa mwaka), uandishi wa maudhui (KSh 3,000 kwa ukurasa), nembo au seti ndogo ya chapa (KSh 15,000), muunganisho wa M-Pesa nje ya kifurushi cha Mauzo (KSh 30,000), mfumo wa kuweka nafasi (KSh 25,000) na uwasilishaji wa haraka chini ya wiki mbili (+25%).",
        faqQ3: "Malipo hufanyikaje?",
        faqA3: "Kila suala lina bei yake. Malipo hufanywa baada ya kukubaliana kuhusu kazi na bei, kwa kutumia maelezo ya M-Pesa au benki yaliyopo kwenye tovuti hii. Thomas anathibitisha malipo kwa mkono; malipo ya moja kwa moja yanakuja hivi karibuni. Hakuna utozaji otomatiki, lango la malipo wala mfumo wa kufungua baada ya malipo.",
        faqQ4: "Tovuti inachukua muda gani?",
        faqA4: "Msingi takriban wiki mbili, Biashara wiki nne hadi sita na Mauzo wiki sita hadi nane, kuanzia siku maudhui na ufikiaji wako vikiwa tayari. Kazi maalum hupangwa baada ya maelezo ya kazi.",
        faqQ5: "Msaada wa kuendelea unagharimu kiasi gani?",
        faqA5: "Mpango wa matunzo ni KSh 5,000 kwa mwezi kwa masasisho, nakala rudufu, ufuatiliaji na marekebisho madogo. Kila kifurushi pia kinajumuisha kipindi cha msaada baada ya kuzindua.",
        faqQ6: "Je, unafanya kazi na biashara nje ya Migori?",
        faqA6: "Ndiyo. Kazi hufanywa kwa mbali kote Kenya, na masasisho kupitia WhatsApp, simu au barua pepe. Makabidhiano na nyaraka vinajumuishwa kwa vyovyote vile."
      },
      auditPage: {
        eyebrow: "Uchanganuzi wa bure",
        title: "Zana ya Bure ya Kukagua Usalama na Kasi ya Tovuti — Angalia Wanachokiona Wateja na Google",
        lede: "Weka anwani ya tovuti yoyote. Ndani ya sekunde chache utaona kama inatumia HTTPS, inajibu haraka kiasi gani, vichwa gani vya usalama vipo na kama mambo ya msingi yanayotakiwa na Google yamewekwa.",
        formTitle: "Kagua tovuti",
        formLede: "Hakuna kujiandikisha. Hakuna data inayohifadhiwa. Pata picha wazi ya kinachosaidia au kudhuru tovuti yako.",
        label: "Anwani ya tovuti",
        placeholder: "example.co.ke",
        hint: "Tunaongeza https:// moja kwa moja. Tovuti za umma tu zinaweza kukaguliwa.",
        analyze: "Changanua Tovuti",
        analyzing: "Inachanganua\u2026",
        note: "Uchanganuzi unafanywa kutoka kwa seva yetu Kenya, kwa hiyo muda wa kujibu ni kielelezo tu. Matokeo hayahifadhiwi wala kushirikiwa.",
        emptyTitle: "Tayari tunaposema",
        emptyBody: "Weka anwani ya tovuti upande wa kushoto na uendeshe ukaguzi wa bure. Alama na ushauri wako vitaonekana hapa.",
        loadingTitle: "Tunakagua tovuti",
        loadingBody: "Tunapima HTTPS, muda wa kujibu, vichwa vya usalama na mambo ya msingi yanayosomwa na Google. Hii inachukua takriban sekunde 10.",
        errorTitle: "Hatukuweza kukamilisha uchanganuzi",
        errorFallback: "Kitu kilibadilika. Angalia anwani ujaribu tena.",
        enterUrl: "Tafadhali weka anwani ya tovuti kwanza.",
        tryAgain: "Jaribu tovuti nyingine",
        resultTitle: "Matokeo yako",
        scannedDomain: "Ilichanganuliwa: {domain}",
        responseTime: "Jibu baada ya {ms} ms",
        checksPassed: "Ukaguzi {count} kati ya {total} umepita",
        status: { pass: "Umezepita", warn: "Boresha", fail: "Rekebisha" },
        group: { security: "Usalama", speed: "Kasi", seo: "Mambo ya Google" },
        checksTitle: "Matokeo ya kina na miongozo ya kurekebisha",
        roadmapTitle: "Rekebisha kwanza — mpango wa kipaumbele",
        roadmapHint: "Imepangwa kwa hatari ya biashara na athari kwenye alama.",
        roadmapClear: "Hakuna matatizo ya kipaumbele. Mambo yote yaliyokaguliwa yalipita.",
        pointsLost: "\u2212{count} pts",
        priority: { critical: "Muhimu sana", high: "Ya juu", medium: "Ya kati", low: "Ya chini" },
        howToFix: "Jinsi ya kurekebisha",
        whyItMatters: "Kwa nini ni muhimu",
        stepsTitle: "Hatua za kurekebisha",
        whereTitle: "Mahali pa kuweka",
        verifyTitle: "Jinsi ya kuthibitisha imefanya kazi",
        printReport: "Chapisha / hifadhi kama PDF",
        checkedAt: "Ilichanganuliwa {date}",
        responseNote: "Ukaguzi huu hupima muda wa jibu la ukurasa wa nyumbani pekee. Kwa uchanganuzi kamili wa upakiaji, tumia Google PageSpeed Insights.",
        guide: {
          ssl: {
            why: "Bila HTTPS, taarifa kama fomu za ombi na shughuli za kuvinjari zinaweza kusafiri bila ulinzi. Kivinjari kinaweza kuonyesha onyo la \"Sio salama\", na wageni wakakawia kukutafuta.",
            steps: [
              "Uliza mtoa huduma wako akupe cheti cha SSL. Wengi, pamoja na Vercel/Netlify, hutoa bure kupitia Let's Encrypt.",
              "Sakinisha cheti kwenye domain na toleo lake la www.",
              "Weka mwelekeo wa kudumu (301 au 308) kutoka http:// kwenda https://.",
              "Sasisha viungo vya ndani, canonical URL na sitemap vitumie https://.",
              "Fungua tovuti uone padlock ikionekana bila maonyo ya mixed content."
            ],
            where: "Paneli ya mtoa huduma \u2192 SSL/TLS, mipangilio ya Vercel/Netlify, Cloudflare SSL/TLS, au usanidi wa seva.",
            verify: "Endesha zana hii tena na uhakikishe anwani ya mwisho inaanza https://. Pia angalia http://domain yako inaelekeza kwenye https://."
          },
          speed: {
            why: "Jibu la kwanza linapokuwa polepole, kila hatua inayofuata pia huchelewa. Wageni wa mtandao wa simu mara nyingi huondoka kabla ukurasa haujatumika, na injini za utafutaji huona tovuti kama uzoefu mbaya.",
            steps: [
              "Angalia URL hiyo hiyo kwenye Google PageSpeed Insights ili kutofautisha jibu la seva na matatizo ya kupakia ukurasa.",
              "Finya na upunguze picha kubwa; tumia WebP au AVIF inapowezekana na chelewesha picha zilizo chini ya ukurasa.",
              "Ondoa programu-jalizi zisizohitajika, slider nzito na script ambazo hazihitajiki kwenye mwonekano wa kwanza.",
              "Finyaza CSS na JavaScript, washa Brotli au gzip, na weka muda mrefu wa cache kwa faili za statiki.",
              "Tumia cache au CDN, na uboresha hosting kama jibu la seva bado linazidi sekunde 1."
            ],
            where: "Mipangilio ya picha/media, theme au build pipeline, cache ya hosting, sheria za CDN (Cloudflare), au usanidi wa seva.",
            verify: "Endesha zana hii tena ulinganishe muda wa jibu. Kisha angalia PageSpeed Insights kwa alama kamili ya simu."
          },
          hsts: {
            why: "HSTS huambia kivinjari kukumbuka kuwa tovuti yako lazima ifunguliwe kupitia HTTPS tu. Bila yake, mshambuliaji kwenye mtandao usio salama anaweza kujaribu kumrudisha mgeni kwenye http:// kabla ya mwelekeo kutokea.",
            steps: [
              "Thibitisha kwanza tovuti yote inafanya kazi kwenye HTTPS, ikiwemo www na isiyo na www.",
              "Anza na sera fupi kama max-age=300 ili kujaribu kwa usalama.",
              "Ikithibitika, ongeza hadi max-age=31536000; includeSubDomains.",
              "Ongeza preload tu unapokuwa na hakika kwamba subdomain zote zitabaki kwenye HTTPS kwa miaka.",
              "Tuma header kwenye majibu ya HTTPS na usiiweke kwenye http://."
            ],
            where: "Mipangilio ya headers Vercel/Netlify, Cloudflare SSL/TLS \u2192 HSTS, Nginx add_header, Apache Header set, au plugin ya WordPress ya security/header.",
            verify: "Fungua Developer Tools \u2192 Network, pakia upya ukurasa wa nyumbani na tafuta Strict-Transport-Security kwenye response headers."
          },
          xfo: {
            why: "Clickjacking hutokea wakati ukurasa mwingine unaficha tovuti yako kwenye frame isiyoonekana na kumdanganya mgeni abofye vitu asivilvyoona. Kwenye tovuti ya biashara hii inaweza kusababisha fomu kutuma bila kukusudia.",
            steps: [
              "Chagua DENY kama kurasa zako hazihitaji kuingizwa popote, au SAMEORIGIN kama tovuti yako mwenyewe tu inaruhusiwa.",
              "Ongeza header X-Frame-Options: DENY (au SAMEORIGIN) kwenye majibu yote ya HTML.",
              "Kama mshirika anahitaji kuweka ukurasa ndani ya frame, tumia Content-Security-Policy frame-ancestors badala ya Allow-From.",
              "Hakikisha kurasa za kuingia, mawasiliano na admin pia zinalindwa."
            ],
            where: "vercel.json headers, sheria za Cloudflare Response Header, Nginx add_header, Apache Header always set, au plugin ya HTTP headers ya WordPress.",
            verify: "Angalia response headers kwenye Developer Tools \u2192 Network na uhakikishe X-Frame-Options ipo."
          },
          xcto: {
            why: "Kivinjari wakati mwingine hujaribu kukisia aina ya faili. Faili ikisomwa vibaya, mshambuliaji anaweza kuitumia kuendesha msimbo usiotarajiwa au kuvuruga muonekano. Header hii inazuia kukisia huko.",
            steps: [
              "Ongeza header X-Content-Type-Options: nosniff kwenye kila jibu.",
              "Hakikisha faili zinatumwa na Content-Type sahihi: HTML kama text/html, CSS kama text/css, JavaScript kama application/javascript.",
              "Pakia picha ya majaribio na uhakikishe inaonekana kama picha, si kama maandishi au upakuaji."
            ],
            where: "vercel.json headers, sheria za Cloudflare response-header, Nginx add_header, Apache Header always set, au mipangilio ya header ya mtoa huduma.",
            verify: "Angalia Developer Tools \u2192 Network kwa X-Content-Type-Options: nosniff kwenye ukurasa wa nyumbani na faili za statiki."
          },
          csp: {
            why: "Content Security Policy ni safu ya ziada inayozuia ni script, mitindo na huduma gani za nje zinazoruhusiwa kupakia. Hata kama udhaifu mwingine utatokea, sera kali hufanya iwe vigumu sana kwa msimbo hatari kufanya kazi.",
            steps: [
              "Orodhesha rasilimali zinazotumika: domain yako, Google Fonts, analytics, malipo au huduma za chat.",
              "Anza na Content-Security-Policy-Report-Only ili usivunje tovuti unapofuatilia maonyo.",
              "Rekebisha vyanzo vilivyoripotiwa, kisha badilisha kutoka Report-Only kwenda Content-Security-Policy.",
              "Pendelea 'self' na domain halisi; epuka 'unsafe-inline' na 'unsafe-eval' inapowezekana.",
              "Ongeza frame-ancestors 'none' na object-src 'none' kwa ulinzi mkali zaidi."
            ],
            where: "vercel.json headers, sheria za Cloudflare response-header, usanidi wa Nginx/Apache, au mipangilio ya security-header ya jukwaa lako.",
            verify: "Pakia upya tovuti na uhakikishe hakuna maonyo ya CSP kwenye console ya kivinjari, kisha endesha zana hii tena."
          },
          title: {
            why: "Title tag ni mstari unaobofya kwenye matokeo ya Google na kwenye kichupo cha kivinjari. Title dhaifu au isiyopo hufanya biashara yako ionekane haijakamilika na huwapa wageni sababu ndogo ya kubofya.",
            steps: [
              "Andika title ya kipekee kwa kila ukurasa, takriban herufi 50\u201360.",
              "Anza na huduma kuu au mada ya ukurasa, kisha ongeza jina la biashara na eneo kama linafaa.",
              "Mfano: Ubunifu wa Tovuti Migori | Thomas Hondo Chacha.",
              "Ondoa title zinazorudiwa kwenye kurasa na epuka kujaza maneno bila mpangilio.",
              "Iweke kati ya <head> na </head> kama <title>Title yako hapa</title>."
            ],
            where: "Mipangilio ya SEO ya CMS, template ya ukurasa, metadata ya React/Next, au sehemu ya <head> ya faili ya HTML.",
            verify: "Angalia kichupo cha kivinjari, kisha tafuta domain yako kwenye Google na uangalie snippet baada ya kurasa kufahamika."
          },
          description: {
            why: "Meta description ni muhtasari mfupi chini ya kiungo chako kwenye matokeo ya utafutaji. Google inaweza kuandika upya, lakini iliyo wazi huwapa wageni sababu ya kuchagua ukurasa wako.",
            steps: [
              "Andika takriban herufi 140\u2013160 kwa kila ukurasa muhimu.",
              "Elezea matokeo anayopata mgeni, si tu jina la ukurasa.",
              "Jumuisha maneno yanayotafutwa kiasili kama \"ubunifu wa tovuti Kenya\".",
              "Ongeza wito mpole, mfano \"Pata bei kupitia WhatsApp\".",
              "Weka kila ukurasa description yake; usinakili maandishi yale yale kwenye kurasa zote."
            ],
            where: "Sehemu za SEO za CMS, metadata ya template, au <meta name=\"description\" content=\"...\"> ndani ya <head>.",
            verify: "Angalia source ya ukurasa na uhakikishe kila ukurasa muhimu una description yake. Vipande vya matokeo vinaweza kusasishwa Google ikirudia kusoma ukurasa."
          },
          viewport: {
            why: "Bila viewport tag, simu huonyesha muonekano wa kompyuta uliopunguzwa ukubwa. Maandishi huwa madogo, vitu vigumu kubofya na wageni wa simu mara nyingi huondoka haraka.",
            steps: [
              "Ongeza <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\"> ndani ya <head> kwenye kila ukurasa.",
              "Usiongeze user-scalable=no au maximum-scale=1; watu lazima waweze kukuza kwa ajili ya ufikivu.",
              "Jaribu ukurasa wa nyumbani kwenye simu halisi na uangalie maandishi, menyu na vitu vinavyobofywa vinatumika vizuri.",
              "Iunganishe na CSS inayojibwa ili muonekano ubadilike, si kusinyaa tu."
            ],
            where: "Sehemu ya <head> ya kila ukurasa wa HTML, au kipengele cha document/head cha framework yako.",
            verify: "Fungua tovuti kwenye simu, kisha endesha zana hii tena. Ukaguzi wa mobile viewport unapaswa kupita."
          }
        },
        ctaTitle: "Unataka Thomas arekebisha matatizo haya na kuharakisha tovuti yako?",
        ctaBodyWithIssues: "Uchanganuzi wako ulipata maeneo {count} ya kuboresha. Thomas anaweza kusoma ripoti, kueleza hatari ya biashara kwa lugha rahisi na kurekebisha mambo muhimu kwanza.",
        ctaBodyClear: "Uchanganuzi wako unaonekana mzuri. Thomas bado anaweza kukagua maelezo, kuboresha kasi zaidi na kuhakikisha tovuti iko tayari kuwageuza wageni kuwa wateja.",
        whatsapp: "Jadili matokeo kwa WhatsApp",
        waGreeting: "Habari Thomas,",
        waScore: "Nilitumia zana yako ya bure kukagua {domain} na ilipata alama {score}/100.",
        waIssues: "Matatizo yaliyopatikana:",
        waAskFix: "Unaweza kunisaidia kurekebisha na kuharakisha tovuti?",
        waAskReview: "Hakuna matatizo makubwa yaliyotokea, lakini ningependa maoni yako. Unaweza kukagua tovuti?"
      },
      contactPage: {
        eyebrow: "Mawasiliano",
        title: "Tuzungumzie <em>unachokijenga.</em>",
        lede: "Iwe una maelezo kamili tayari au mwanzo wa wazo, hatua inayofuata ni mazungumzo ya wazi.",
        channelCallLabel: "Piga simu",
        channelCallNote: "Zungumza moja kwa moja na Thomas",
        channelWhatsappLabel: "WhatsApp",
        channelWhatsappNote: "Tuma ujumbe wakati wowote",
        channelEmailLabel: "Barua pepe",
        channelEmailNote: "Eleza mradi wako kwa kina",
        channelLocationLabel: "Mahali",
        channelLocationValue: "Kenya",
        channelLocationNote: "Saa za Afrika Mashariki · Kazi kwa mbali",
        sideKicker: "Wasiliana nami",
        sideTitle: "Njia ya moja kwa moja kwa mtu anayefanya kazi.",
        sideText: "Shiriki maelezo mafupi kuhusu mradi. Ninasoma kila ombi mwenyewe na nitajibu kupitia njia ya mawasiliano unayochagua.",
        directPhone: "Simu",
        directEmail: "Barua pepe",
        directWhatsapp: "WhatsApp",
        directLocation: "Mahali",
        locationValue: "Kenya · Saa za Afrika Mashariki",
        stepsHeading: "Kinachofuata",
        step1: "Unashiriki tatizo, malengo na maelezo yoyote muhimu.",
        step2: "Nakagua maelezo na kujibu ili kujadili kama tunaweza kufanya kazi pamoja.",
        step3: "Ikieleweka, tunakubaliana upeo, muda na gharama kabla kazi haijaanza.",
        formHeading: "Niambie kuhusu mradi wako",
        formLede: "Jaza sehemu zilizo hapa chini na utume. Ombi lako huhifadhiwa salama na nitakujibu kwa njia uliyochagua.",
        formName: "Jina kamili",
        formNamePlaceholder: "Jina lako kamili",
        formEmail: "Anwani ya barua pepe",
        formEmailPlaceholder: "wewe@mfano.com",
        formPhone: "Namba ya simu",
        formPhonePlaceholder: "+254 7XX XXX XXX",
        formPhoneHint: "Lazima ianze na +, mfano +254705023432.",
        formOptional: "",
        formProjectType: "Aina ya mradi",
        formProjectTypePlaceholder: "Chagua aina ya mradi",
        formProjectWebsite: "Ubunifu na uundaji wa tovuti",
        formProjectLanding: "Ukurasa wa biashara",
        formProjectApp: "Mfumo wa wavuti",
        formProjectRedesign: "Uboreshaji wa tovuti",
        formProjectIntegration: "Muunganisho wa API au mfumo",
        formProjectSupport: "Msaada wa kiufundi",
        formProjectOther: "Kitu kingine",
        formDescription: "Maelezo ya mradi",
        formDescriptionPlaceholder: "Unataka kujenga au kuboresha nini? Jumuisha maelezo, malengo au vikwazo muhimu.",
        formDescriptionHint: "Sentensi chache zinatosha kuanza. Herufi 20 kwa uchache.",
        formContactLegend: "Njia unayopendelea ya mawasiliano",
        formContactWhatsapp: "WhatsApp",
        formContactEmail: "Barua pepe",
        formContactPhone: "Simu",
        formRequiredNote: "Sehemu zilizo na * zinahitajika.",
        formSavedConfirmation: "Asante. Tumepokea ujumbe wako na tutakujibu ndani ya saa 24.",
        formSaveFailed: "Hatukuweza kuhifadhi ujumbe wako kiotomatiki. Tafadhali tuma kupitia njia za mawasiliano zilizo kwenye ukurasa huu ili usipotee.",
        formSubmit: "Tuma",
        formErrorSummary: "Tafadhali kagua sehemu zilizoangaziwa.",
        formErrorName: "Tafadhali weka jina lako kamili.",
        formErrorEmail: "Tafadhali weka anwani sahihi ya barua pepe.",
        formErrorPhone: "Tafadhali weka namba ya simu inayoanza na + (mfano +254705023432).",
        formErrorProjectType: "Tafadhali chagua aina ya mradi.",
        formErrorDescription: "Tafadhali eleza mradi wako kwa angalau herufi 20.",
        formErrorContact: "Tafadhali chagua njia unayopendelea ya mawasiliano.",
        formMessageTemplate: "Hujambo Thomas, nimetembelea tovuti yako na ningependa kuzungumzia mradi.\n\nJina: {name}\nBarua pepe: {email}\nSimu: {phone}\nAina ya mradi: {projectType}\nNjia ya mawasiliano: {contactMethod}\n\nMaelezo ya mradi:\n{description}",
        formNotProvided: "Haijatolewa",
        formEmailSubject: "Ombi la mradi kutoka kwa {name} — {projectType}",
        formWhatsappContact: "WhatsApp",
        formEmailContact: "Barua pepe",
        formPhoneContact: "Simu",
        privacyTitle: "Faragha",
        privacyText: "Taarifa zako huhifadhiwa kwa usalama na hutumika kujibu ombi lako pekee.",
        asideCtaTitle: "Unapendelea njia rahisi?",
        asideCtaText: "Piga simu, tuma ujumbe au barua pepe moja kwa moja. Huhitaji kutumia fomu.",
        asideCall: "Piga 0705023432",
        asideWhatsapp: "Tuma ujumbe kwa WhatsApp",
        asideEmail: "Tuma barua pepe"
      },
      footer: {
        description: "Mhandisi wa programu anayejenga tovuti za kisasa na mifumo ya wavuti kwa biashara, mashirika na wataalamu nchini Kenya na kwingineko.",
        explore: "Gundua",
        contact: "Mawasiliano",
        status: "Nipo Kenya · Tayari kwa mazungumzo ya mradi",
        rights: "Haki zote zimehifadhiwa.",
        credit: "Imeundwa na kutengenezwa na Thomas Hondo Chacha.",
        privacyLabel: "Faragha",
        privacyNote: "Tovuti hii huhifadhi lugha na mandhari ulizochagua kwenye kivinjari chako. Taarifa zinazowasilishwa kupitia fomu ya mawasiliano huhifadhiwa kwa usalama na zinaweza kufikiwa na Thomas pekee.",
        backToTop: "Rudi juu"
      },
      notFound: {
        code: "Hitilafu 404",
        title: "Ukurasa huu <em>umepotea.</em>",
        text: "Ukurasa unaoutafuta haupo, au anwani yake imebadilika. Turudi kwenye kitu chenye manufaa.",
        home: "Rudi mwanzo",
        projects: "Tazama miradi"
      },
      whatsapp: {
        general: "Hujambo Thomas, nimetembelea tovuti yako na ningependa kuzungumzia mradi.",
        websiteDesign: "Hujambo Thomas, nimetembelea tovuti yako na ninavutiwa na ubunifu na uundaji wa tovuti. Ningependa kuzungumzia mradi.",
        landingPage: "Hujambo Thomas, nimetembelea tovuti yako na ninavutiwa na ukurasa wa biashara. Ningependa kuzungumzia mradi.",
        webApp: "Hujambo Thomas, nimetembelea tovuti yako na ninavutiwa na mfumo wa wavuti. Ningependa kuzungumzia mradi.",
        redesign: "Hujambo Thomas, nimetembelea tovuti yako na ninavutiwa na uboreshaji wa tovuti. Ningependa kuzungumzia mradi.",
        integration: "Hujambo Thomas, nimetembelea tovuti yako na ninavutiwa na muunganisho wa API au mfumo. Ningependa kuzungumzia mradi.",
        support: "Hujambo Thomas, nimetembelea tovuti yako na ningependa kuzungumzia msaada wa kiufundi au maboresho ya tovuti.",
        packageStarter: "Hujambo Thomas, ninavutiwa na kifurushi cha Msingi (kuanzia KSh 25,000). Hivi ndivyo ninavyohitaji:",
        packageBusiness: "Hujambo Thomas, ninavutiwa na kifurushi cha Biashara (kuanzia KSh 55,000). Hivi ndivyo ninavyohitaji:",
        packageCommerce: "Hujambo Thomas, ninavutiwa na kifurushi cha Mauzo (kuanzia KSh 120,000). Hivi ndivyo ninavyohitaji:",
        packageCustom: "Hujambo Thomas, ningependa nukuu ya mfumo maalum wa wavuti (kuanzia KSh 150,000). Hivi ndivyo ninavyohitaji:"
      }
    }
  };

  function lookup(language, path) {
    var parts = String(path).split(".");
    var node = translations[language];

    for (var i = 0; i < parts.length; i += 1) {
      if (node === null || typeof node === "undefined") {
        return undefined;
      }
      node = node[parts[i]];
    }

    return node;
  }

  function interpolate(value, replacements) {
    if (!replacements) {
      return value;
    }

    return String(value).replace(/\{([a-zA-Z0-9_]+)\}/g, function (match, key) {
      return Object.prototype.hasOwnProperty.call(replacements, key) ? translationsSafe(replacements[key]) : match;
    });
  }

  function translationsSafe(value) {
    return value === null || typeof value === "undefined" ? "" : String(value);
  }

  function t(path, replacements) {
    var value = lookup(currentLanguage, path);

    if (typeof value === "undefined") {
      value = lookup("en", path);
    }

    if (typeof value === "undefined") {
      return path;
    }

    return interpolate(value, replacements);
  }

  function raw(path) {
    var value = lookup(currentLanguage, path);

    if (typeof value === "undefined") {
      value = lookup("en", path);
    }

    return value;
  }

  function replaceText(root) {
    root.querySelectorAll("[data-i18n]").forEach(function (element) {
      element.textContent = t(element.getAttribute("data-i18n"));
    });

    root.querySelectorAll("[data-i18n-html]").forEach(function (element) {
      element.innerHTML = t(element.getAttribute("data-i18n-html"));
    });

    root.querySelectorAll("[data-i18n-placeholder]").forEach(function (element) {
      element.setAttribute("placeholder", t(element.getAttribute("data-i18n-placeholder")));
    });

    root.querySelectorAll("[data-i18n-aria-label]").forEach(function (element) {
      element.setAttribute("aria-label", t(element.getAttribute("data-i18n-aria-label")));
    });

    root.querySelectorAll("[data-i18n-title]").forEach(function (element) {
      element.setAttribute("title", t(element.getAttribute("data-i18n-title")));
    });

    root.querySelectorAll("[data-i18n-alt]").forEach(function (element) {
      element.setAttribute("alt", t(element.getAttribute("data-i18n-alt")));
    });
  }

  function setMeta(attribute, name, value) {
    if (!value) {
      return;
    }

    var selector = attribute === "property" ? 'meta[property="' + name + '"]' : 'meta[name="' + name + '"]';
    var element = document.head.querySelector(selector);

    if (element) {
      element.setAttribute("content", value);
    }
  }

  function updateMetadata() {
    var page = document.body && document.body.dataset.page ? document.body.dataset.page : "home";
    var title = t("meta." + page + ".title");
    var description = t("meta." + page + ".description");
    var imageAlt = t("meta." + page + ".imageAlt");
    var locale = currentLanguage === "sw" ? "sw_KE" : "en_KE";
    var alternateLocale = currentLanguage === "sw" ? "en_KE" : "sw_KE";

    /* Article and case-study pages are rendered on the server with their own
       title and description. A page-level generic title must never replace
       them, otherwise every article would share one title once JavaScript runs. */
    var detailHeading = document.querySelector("[data-post] h1, [data-project] h1");

    if (!detailHeading) {
      document.title = title;
      setMeta("name", "description", description);
      setMeta("property", "og:title", title);
      setMeta("property", "og:description", description);
      setMeta("name", "twitter:title", title);
      setMeta("name", "twitter:description", description);
      setMeta("property", "og:image:alt", imageAlt);
      setMeta("name", "twitter:image:alt", imageAlt);
    }

    setMeta("property", "og:locale", locale);
    setMeta("property", "og:locale:alternate", alternateLocale);
  }

  function updateLanguageButtons() {
    document.querySelectorAll("[data-lang]").forEach(function (button) {
      var language = button.getAttribute("data-lang");
      var isActive = language === currentLanguage;
      var name = language === "sw" ? t("language.swahili") : t("language.english");

      button.classList.toggle("is-active", isActive);
      button.setAttribute("aria-pressed", isActive ? "true" : "false");
      button.setAttribute(
        "aria-label",
        isActive ? t("a11y.selectedLanguage", { language: name }) : t("a11y.switchToLanguage", { language: name })
      );
    });
  }

  function applyLanguage() {
    document.documentElement.setAttribute("lang", currentLanguage);
    replaceText(document);
    updateMetadata();
    updateLanguageButtons();
  }

  function readStoredLanguage() {
    try {
      var stored = window.localStorage.getItem(STORAGE_KEY);
      return stored === "sw" || stored === "en" ? stored : "en";
    } catch (error) {
      return "en";
    }
  }

  function bindLanguageButtons() {
    document.querySelectorAll("[data-lang]").forEach(function (button) {
      if (button.dataset.languageBound === "true") {
        return;
      }

      button.dataset.languageBound = "true";
      button.addEventListener("click", function () {
        setLanguage(button.getAttribute("data-lang"));
      });
    });
  }

  function setLanguage(language, persist) {
    var next = language === "sw" || language === "en" ? language : "en";

    if (next === currentLanguage && initialized) {
      return;
    }

    currentLanguage = next;

    if (persist !== false) {
      try {
        window.localStorage.setItem(STORAGE_KEY, currentLanguage);
      } catch (error) {
        // Language still applies for the current page when storage is blocked.
      }
    }

    applyLanguage();

    document.dispatchEvent(
      new CustomEvent("thc:languagechange", {
        detail: { language: currentLanguage }
      })
    );
  }

  function init() {
    currentLanguage = readStoredLanguage();
    bindLanguageButtons();
    applyLanguage();
    initialized = true;
  }

  window.Language = {
    init: init,
    set: setLanguage,
    get: function () {
      return currentLanguage;
    },
    t: t,
    raw: raw,
    apply: applyLanguage
  };
})();
