(function () {
  // Spanish content lives in the HTML so it remains available without JavaScript.
  const spanish = {
    pageTitle: document.title,
    pageDescription: document.querySelector('meta[name="description"]').content
  };
  document.querySelectorAll("[data-i18n]").forEach(function (node) {
    spanish[node.dataset.i18n] = node.textContent.trim();
  });

  function forEachTranslatedAttribute(visit) {
    ["aria-label", "title", "alt"].forEach(function (attribute) {
      const marker = "data-i18n-" + attribute;
      document.querySelectorAll("[" + marker + "]").forEach(function (node) {
        visit(node, attribute, node.getAttribute(marker));
      });
    });
  }

  function validAttributeText(value) {
    return typeof value === "string" && value !== "null" && value !== "undefined";
  }

  forEachTranslatedAttribute(function (node, attribute, key) {
    const value = node.getAttribute(attribute);
    if (validAttributeText(value)) spanish[key] = value;
  });

  const translations = { es: spanish, en: {
    "pageTitle": "Alex Cobián Benito | Salesforce Developer · Fullstack / Backend",
    "pageDescription": "Salesforce developer with after-sales, warranty and pricing integration projects. Fullstack / Backend development, APIs and data validation.",
    "skipLink": "Skip to content",
    "navAria": "Main navigation",
    "navProjects": "Projects",
    "navCompetencies": "Skills",
    "navStack": "Stack",
    "navPresence": "Presence",
    "languageLabel": "Language:",
    "languageSelectAria": "Select language",
    "languageOptionEs": "Spanish",
    "languageOptionEn": "English",
    "eyebrow": "Professional portfolio",
    "heroTitle": "Salesforce Developer",
    "heroBody": "I develop Salesforce applications to automate processes, integrate services and maintain data integrity. I use Apex, SOQL, Flow and Lightning Web Components for after-sales support, warranty tracking and external pricing lookups. This focus builds on my Fullstack / Backend background and projects with accessible source code, tests and documentation.",
    "ctaProjects": "Explore projects",
    "photoFallback": "Alex Cobián Benito",
    "photoAlt": "Portrait of Alex Cobián Benito",
    "salesforceAvailability": "Tested in Salesforce · No public access",
    "localAvailability": "Local application · No public deployment",
    "apiAvailability": "Local API · No public deployment",
    "projectsTitle": "Projects and solutions",
    "projectsBody": "Try sales, support and operations decisions with fictional data. Examples run in your browser and screenshots come from real tests.",
    "featuredProjects": "Featured projects",
    "sincronizacionBefore": "No reply",
    "sincronizacionAfter": "Registration confirmed",
    "sincronizacionArea": "Salesforce · Integration",
    "sincronizacionTitle": "Customer synchronisation",
    "sincronizacionBody": "When a reply goes missing during registration, Operations checks the receipt. This confirms the customer was created without adding a duplicate or overwriting later changes.",
    "projectEvidence": "Evidence",
    "technicalDetails": "Details and scope",
    "sincronizacionDetail": "Sales submits a snapshot of the account. The API saves the change and receipt in one transaction. If the request never arrived, recovery checks for a receipt and reuses the original ID and data. The test HTTPS connection was temporary.",
    "presupuestosBefore": "Opportunity · €250",
    "presupuestosAfter": "Discounted · €230",
    "presupuestosArea": "Salesforce · Sales",
    "presupuestosTitle": "Opportunities and quotes",
    "presupuestosBody": "When does the value of a sale change? Sales can negotiate a discount and get internal approval while keeping the opportunity intact until the customer accepts.",
    "presupuestosDetail": "A separate reviewer checks the lines. Sales compares the totals and supplies a reference to confirm acceptance and apply the terms in one operation. The history records both totals and the opportunity stage stays unchanged. A new revision needs fresh approval.",
    "incidenciasBefore": "Target · 20:45",
    "incidenciasAfter": "After pause · 20:48",
    "incidenciasArea": "Salesforce · Support",
    "incidenciasTitle": "Cases and service deadlines",
    "incidenciasBody": "Support tracks both first response and resolution deadlines. When a case is paused, the team can see how much time remains and which cases need internal escalation.",
    "incidenciasDetail": "Business hours determine SLA targets. Reopening starts another resolution cycle and preserves the first response. Priority changes require authorisation. Batch processing detects breaches and prevents duplicate escalations for each commitment.",
    "comprasBefore": "Order · €125",
    "comprasAfter": "Invoices · €126",
    "comprasArea": "Fullstack · Purchasing",
    "comprasTitle": "Orders, receipts and invoice matching",
    "comprasBody": "Purchasing, Receiving and Administration check orders against receipts and invoices. Price differences need a reason, and outstanding quantities block closure.",
    "comprasDetail": "Quantities are matched per order line. Changes to supporting documents trigger a check on prior decisions. Explicit closure preserves the history. Accepted for local use with fictional invoices, without tax validity, ERP integration or payments.",
    "moreProjects": "More projects",
    "posventaArea": "Salesforce · After-sales",
    "posventaTitle": "After-sales and warranties",
    "posventaBody": "The after-sales team assigns each issue, checks warranty coverage on the date of the fault and follows the case through to resolution.",
    "posventaDetail": "Account, Contact, Asset and Case link the customer and product. Flow handles queue intake and assessment. Apex controls permissions and closure. Includes case lookup and an open case report. The repository records 106 Apex and 23 Jest tests with incremental deployment. A clean install was not verified.",
    "tarifasArea": "Salesforce · Sales",
    "tarifasTitle": "Supplier pricing lookup",
    "tarifasBody": "Sales can retrieve an original price even when the supplier is offline. The history distinguishes the saved quote from a current price.",
    "tarifasDetail": "Authenticated HTTP requests to a simulated supplier save a private, immutable snapshot. The application schedules no retries, yet the transport recorded duplicate receipts on 429 and 503. Neither single delivery nor idempotency across actions is guaranteed. Incremental deployment tested, clean installation documented only.",
    "renovacionesArea": "Salesforce · Contracts",
    "renovacionesTitle": "Contract renewal tracking",
    "renovacionesBody": "When reviewing expiry dates, Sales can see which active contracts need follow-up, who owns them and which have already been handled.",
    "renovacionesDetail": "The batch creates one follow-up per contract and expiry date, initially assigned to the contract owner. A new date preserves the previous history. Closing requires a note. No automatic renewal, recurring schedule or external notifications.",
    "dedicacionArea": "Salesforce · Coordination",
    "dedicacionTitle": "Weekly time tracking",
    "dedicacionBody": "Staff enter hours by day and project. Coordinators review their team's weekly totals without changing entries.",
    "dedicacionDetail": "Weeks run from Monday to Sunday. The server validates quarter hours, daily totals and revisions. Concurrent week creation was inconclusive and overlapping reads and saves were not tested concurrently. This demonstration excludes payroll and billing.",
    "leadsArea": "Salesforce · Sales",
    "leadsTitle": "Lead routing and follow-up",
    "leadsBody": "Sales managers spot unaccepted leads and overdue follow-ups. They can reassign a lead with a reason and see each person's actions.",
    "leadsDetail": "Territory and specialism determine the queue. Routing issues stay visible when no destination is eligible. Each assignment requires fresh acceptance and follow-up. Completed tasks retain their authors. Daily reviews do not reassign leads automatically.",
    "salesforceProjects": "Salesforce",
    "inventarioArea": "Fullstack · Warehouse",
    "inventarioTitle": "Inventory and stock reservations",
    "inventarioBody": "Warehouse staff can see both physical stock and what they can still offer. A reservation sets units aside immediately so a second order cannot claim them.",
    "inventarioDetail": "The application supports multiple lines and checks availability when reserving. Confirmation records a stock issue and cancellation releases units. Movements, compensating entries and audit history are kept for one team. The example uses one product and fictional reservations.",
    "documentosArea": "Fullstack · Documents",
    "documentosTitle": "Document version control",
    "documentosBody": "When sharing a private document, its owner chooses who can read or edit it. A change based on an outdated version is stopped before it overwrites recent work.",
    "documentosDetail": "Editors add revisions and edit metadata. Readers view the history and download the exact file from an earlier revision. Downloading leaves the current version intact. No simultaneous co-editing.",
    "importacionArea": "Backend · API",
    "importacionTitle": "Data import and validation",
    "importacionBody": "Before adding a catalogue, the API flags invalid rows and duplicate references. Whoever prepares the CSV can fix it without leaving a partial import.",
    "importacionDetail": "Imports commit in one transaction. Resending identical bytes retrieves the result. A different file containing existing SKUs is rejected. History is paginated. The API has no graphical interface, authentication or documented load tests.",
    "solicitudesArea": "Fullstack · Internal operations",
    "solicitudesTitle": "Requests and approvals",
    "solicitudesBody": "Staff request equipment, software or training. The server assigns a reviewer by request type and records each decision for both parties to review.",
    "solicitudesDetail": "Authors can cancel their own drafts or pending requests. Only the assigned reviewer decides. Final states are irreversible. Fictional users, persistent sessions, server-side authorisation, filters and paginated history. Tests cover the API, interface, integration and end-to-end flows.",
    "eventosArea": "Backend · API",
    "eventosTitle": "Reliable order event delivery",
    "eventosBody": "If delivery is interrupted, Operations can inspect attempts and recover communication without preparing the order twice in the test receiver.",
    "eventosDetail": "An authenticated API persists the event. A worker processes the queue with bounded retries. The receiver deduplicates the fictional preparation in its own transaction. Other services might repeat the effect. No graphical interface, load tests or high-availability tests.",
    "backendProjects": "Fullstack / Backend",
    "earlierProjects": "Web projects and earlier work",
    "caseLanguage": "Español",
    "closeCase": "Close",
    "projectLiveTag": "Live website",
    "projectClientReimaginedCode": "View code for the reimagined website on GitHub",
    "projectVisit": "Visit application",
    "projectPkxpertiseVisit": "Visit application PKXpertise",
    "projectPkxpertiseCode": "View PKXpertise code on GitHub",
    "projectClientDevelopedCode": "View code for the expanded website on GitHub",
    "projectClientDevelopedTitle": "Expanded website",
    "projectPkxpertiseStack": "PKXpertise technologies",
    "projectClientReimaginedBody": "A multipage reinterpretation of the client's website, with orbital navigation and dedicated pages for systems, applications, methodology, documentation, and contact.",
    "projectClientDevelopedBody": "Second version for the same client, with orbital navigation, a technical catalogue, and sections covering applications, the company, processes, and documentation, connected to a technical and sales enquiry form.",
    "projectPkxpertiseBody": "Pokémon services platform with guided unit and team configuration, order tracking, and user support. A project that brings together a web interface and server-side logic in a live experience on its own domain.",
    "projectCode": "View code",
    "projectClientReimaginedTitle": "Reimagined website",
    "projectClientIntuitiveBody": "First website proposal for a client in the industrial battery sector, with a guided journey based on application, project stage, and interests, product exploration, and a technical enquiry form.",
    "projectClientIntuitiveCode": "View code for the intuitive website on GitHub",
    "projectClientIntuitiveTitle": "Intuitive website",
    "competenciesTitle": "Technical skills",
    "skillSalesforce": "Salesforce · Data and automation",
    "skillSalesforceBody": "Apex, SOQL, Flow, objects and relationships, validation, permissions and record access. Applied to case lifecycles and warranty assessment.",
    "skillSalesforceLink": "See after-sales and warranties",
    "skillIntegration": "Salesforce · UI and integration",
    "skillIntegrationBody": "Lightning Web Components, HTTP and REST APIs with Named/External Credentials. Response validation, authorization and private history.",
    "skillIntegrationLink": "See supplier pricing lookup",
    "skillFrontend": "Frontend development",
    "skillFrontendBody": "Building interfaces with HTML5, CSS, JavaScript, TypeScript and React: DOM manipulation, forms, events, interactions, state and asynchronous requests. Separation of responsibilities to support maintainability.",
    "skillFrontendLink": "See requests and approvals",
    "skillData": "Databases and integrity",
    "skillDataBody": "Data modelling, queries and management with SQL, PostgreSQL, MySQL, SQL Server and Access, with attention to filters, null values and states. PostgreSQL projects add transactions, constraints, atomic imports, scoped idempotency and effect deduplication.",
    "skillDataLink": "See data import and validation",
    "skillQuality": "Development practices and testing",
    "skillQualityBody": "Code organization, separation of responsibilities with MVC and specification-driven development. Unit tests, Apex and Jest in Salesforce, API and PostgreSQL integration tests, and E2E flows in web applications.",
    "skillQualityLink": "See documented after-sales tests",
    "stackTitle": "Stack and tools",
    "sfStack": "Salesforce",
    "webStack": "Web development and data",
    "testStack": "Testing, environments and tools",
    "presenceTitle": "Professional presence",
    "presenceBody": "Where I share my professional profile, source code and Salesforce learning. You can contact me through LinkedIn and download my CV as PDF or Word.",
    "cvTitle": "Professional CV",
    "cvPdf": "Download PDF",
    "cvWord": "Download Word",
    "footerText": "© 2026 Alex Cobián Benito | Professional portfolio",
    "scrollTopLabel": "Back to top",
    "cvBody": "CV with my profile, education, experience, projects and main technical skills. PDF and Word downloads; both documents are in Spanish.",
    "grStatus": "Academic project · Source code available",
    "grBody": "A web application for buying and selling furniture and 3D spare parts, focused on reuse and repair.",
    "grFeatures": "Catalogue, listings, favourites, shopping cart and messages between users.",
    "grAvailability": "No verified public demo.",
    "heroBackground": "My web application experience includes maintaining and developing React interfaces, separating responsibilities with MVC and unit testing. On the backend, I use Python to develop APIs connecting the interface to application logic. I also build projects with Node.js, TypeScript, Express, Fastify and PostgreSQL, and continue learning Salesforce through Trailhead.",
    "ctaGithub": "View GitHub",
    "ctaLinkedin": "View LinkedIn",
    "ctaTrailhead": "View Salesforce Trailhead",
    "projectUnpublishedTag": "Local preview · Submissions disabled",
    "projectClientIntuitiveStack": "Intuitive website technologies",
    "projectClientDevelopedStack": "Expanded website technologies",
    "projectClientReimaginedStack": "Reimagined website technologies",
    "skillBackend": "Backend and APIs",
    "skillBackendBody": "Server-side programming with Python, PHP and Node.js, API development, issue analysis, data validation and error handling. Express and Fastify in the import, request, event and pricing integration projects.",
    "skillBackendLink": "See pricing integration",
    "skillDeploy": "Environments and deployment",
    "skillDeployBody": "Environment setup with XAMPP, Apache, Nginx and Docker. Version control with Git and GitHub, work with Visual Studio Code and automated checks through GitHub Actions in projects that include CI.",
    "skillDeployLink": "See event code and evidence",
    "skillMobile": "Software and multiplatform",
    "skillMobileBody": "Further study in Java, Kotlin, Jetpack Compose and Visual Basic .NET to broaden the technical foundation beyond web development and understand different application environments. Continued Salesforce learning through Trailhead.",
    "skillMobileLink": "See learning and professional profile",
    "learningStack": "Further learning",
    "tagCode": "Code",
    "projectGithubBody": "Repositories, the evolution of my technical projects, source code and documentation of their features and tests.",
    "tagProfile": "Profile",
    "projectLinkedinBody": "Professional summary, background, education and network. A way to get in touch with me.",
    "tagLearning": "Learning",
    "projectTrailheadBody": "Salesforce Trailblazer profile with my practical Trailhead learning, focused on the Salesforce ecosystem and Apex."
} };

  function setupProfilePhoto() {
    const photoFigure = document.querySelector(".profile-photo");
    const photo = photoFigure ? photoFigure.querySelector("img") : null;
    if (!photoFigure || !photo) return;

    photo.addEventListener("load", function () {
      photoFigure.classList.remove("missing");
    });

    function showFallback() {
      photo.hidden = true;
      photoFigure.classList.add("missing");
    }
    photo.addEventListener("error", showFallback);
    if (photo.complete && !photo.naturalWidth) showFallback();
  }

  function setupScrollTop() {
    const button = document.querySelector(".scroll-top");
    if (!button) return;

    const threshold = 280;

    function toggleVisibility() {
      if (window.scrollY > threshold) {
        button.classList.add("is-visible");
      } else {
        button.classList.remove("is-visible");
      }
    }

    window.addEventListener("scroll", toggleVisibility, { passive: true });
    toggleVisibility();

    button.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
      const main = document.querySelector("main");
      if (main) main.focus({ preventScroll: true });
    });
  }

  function getStoredLanguage() {
    try {
      return localStorage.getItem("portfolio-language");
    } catch (error) {
      return null;
    }
  }

  function setStoredLanguage(language) {
    try {
      localStorage.setItem("portfolio-language", language);
    } catch (error) {
      // Storage can be unavailable in private or restricted browsing modes.
    }
  }

  function updateMeta(language) {
    const dict = translations[language] || translations.es;
    document.title = dict.pageTitle;

    const description = document.querySelector('meta[name="description"]');
    const ogTitle = document.querySelector('meta[property="og:title"]');
    const ogDescription = document.querySelector('meta[property="og:description"]');
    const twitterTitle = document.querySelector('meta[name="twitter:title"]');
    const twitterDescription = document.querySelector('meta[name="twitter:description"]');
    const ogLocale = document.querySelector('meta[property="og:locale"]');

    if (description) description.setAttribute("content", dict.pageDescription);
    if (ogTitle) ogTitle.setAttribute("content", dict.pageTitle);
    if (ogDescription) ogDescription.setAttribute("content", dict.pageDescription);
    if (twitterTitle) twitterTitle.setAttribute("content", dict.pageTitle);
    if (twitterDescription) twitterDescription.setAttribute("content", dict.pageDescription);
    if (ogLocale) ogLocale.setAttribute("content", language === "es" ? "es_ES" : "en_US");
  }

  function getLanguageLabel(language, dict) {
    return language === "en" ? dict.languageOptionEn : dict.languageOptionEs;
  }

  function updateLanguageControl(language, dict) {
    const switcher = document.querySelector("[data-language-switch]");
    if (!switcher) return;

    const current = switcher.querySelector("[data-language-current]");
    const options = switcher.querySelectorAll("[data-language-option]");

    if (current) {
      current.textContent = getLanguageLabel(language, dict);
    }

    options.forEach(function (option) {
      const selected = option.dataset.languageOption === language;
      option.classList.toggle("is-selected", selected);
      option.setAttribute("aria-selected", String(selected));
    });
  }

  function applyLanguage(language) {
    const activeLanguage = translations[language] ? language : "es";
    const dict = translations[activeLanguage];

    document.querySelectorAll("[data-i18n]").forEach(function (node) {
      const key = node.dataset.i18n;
      if (Object.prototype.hasOwnProperty.call(dict, key)) {
        node.textContent = dict[key];
      }
    });

    forEachTranslatedAttribute(function (node, attribute, key) {
      const value = validAttributeText(dict[key]) ? dict[key] : spanish[key];
      if (validAttributeText(value)) {
        node.setAttribute(attribute, value);
      } else {
        node.removeAttribute(attribute);
      }
    });

    document.documentElement.lang = activeLanguage;
    updateMeta(activeLanguage);
    updateLanguageControl(activeLanguage, dict);
    setStoredLanguage(activeLanguage);
    document.dispatchEvent(new Event("portfolio-language"));
  }

  function setupLanguageSwitcher() {
    const saved = getStoredLanguage();
    const browserLanguage = navigator.language && navigator.language.toLowerCase().startsWith("en") ? "en" : "es";
    const initialLanguage = saved && translations[saved] ? saved : browserLanguage;

    const switcher = document.querySelector("[data-language-switch]");
    const trigger = switcher ? switcher.querySelector(".lang-trigger") : null;
    const panel = switcher ? switcher.querySelector(".lang-options") : null;
    const options = switcher ? Array.from(switcher.querySelectorAll("[data-language-option]")) : [];
    const legacySelect = document.querySelector("#language-select");

    function setOpen(open) {
      if (!switcher || !trigger || !panel) return;
      switcher.classList.toggle("is-open", open);
      trigger.setAttribute("aria-expanded", String(open));
      panel.hidden = !open;
    }

    function focusOption(index) {
      const option = options[index];
      if (option) option.focus();
    }

    function focusSelectedOption() {
      const selectedIndex = options.findIndex(function (option) {
        return option.getAttribute("aria-selected") === "true";
      });
      focusOption(selectedIndex >= 0 ? selectedIndex : 0);
    }

    function selectLanguage(language) {
      if (!translations[language]) return;
      applyLanguage(language);
      setOpen(false);
      if (trigger) trigger.focus();
    }

    applyLanguage(initialLanguage);
    document.querySelector("#case-language").addEventListener("click", function () {
      applyLanguage(document.documentElement.lang === "es" ? "en" : "es");
    });

    if (!switcher || !trigger || !panel || !options.length) {
      if (!legacySelect) return;
      legacySelect.value = initialLanguage;
      legacySelect.addEventListener("change", function (event) {
        applyLanguage(event.target.value);
      });
      return;
    }

    trigger.addEventListener("click", function () {
      const willOpen = trigger.getAttribute("aria-expanded") !== "true";
      setOpen(willOpen);
      if (willOpen) focusSelectedOption();
    });

    trigger.addEventListener("keydown", function (event) {
      if (event.key === "ArrowDown" || event.key === "ArrowUp" || event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        setOpen(true);
        focusSelectedOption();
      }
    });

    options.forEach(function (option, index) {
      option.addEventListener("click", function () {
        selectLanguage(option.dataset.languageOption);
      });

      option.addEventListener("keydown", function (event) {
        if (event.key === "ArrowDown") {
          event.preventDefault();
          focusOption((index + 1) % options.length);
        } else if (event.key === "ArrowUp") {
          event.preventDefault();
          focusOption((index - 1 + options.length) % options.length);
        } else if (event.key === "Home") {
          event.preventDefault();
          focusOption(0);
        } else if (event.key === "End") {
          event.preventDefault();
          focusOption(options.length - 1);
        } else if (event.key === "Escape") {
          event.preventDefault();
          setOpen(false);
          trigger.focus();
        } else if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          selectLanguage(option.dataset.languageOption);
        }
      });
    });

    switcher.addEventListener("focusout", function (event) {
      if (!switcher.contains(event.relatedTarget)) setOpen(false);
    });

    document.addEventListener("click", function (event) {
      if (!switcher.contains(event.target)) {
        setOpen(false);
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        setOpen(false);
      }
    });
  }

  function setupAnchorOffset() {
    const header = document.querySelector(".topbar");
    const root = document.documentElement;

    function setOffset() {
      if (!header) {
        root.style.setProperty("--anchor-offset", "28px");
        return;
      }

      const offset = getComputedStyle(header).position === "sticky"
        ? Math.ceil(header.getBoundingClientRect().height + 24) : 24;
      root.style.setProperty("--anchor-offset", offset + "px");
    }

    window.addEventListener("resize", setOffset);
    window.addEventListener("load", setOffset);
    if (header && "ResizeObserver" in window) {
      new ResizeObserver(setOffset).observe(header);
    }
    setOffset();
  }

  function alignInitialProject() {
    const project = document.getElementById(location.hash.slice(1));
    if (!project?.matches("#proyectos .project-card")) return;
    if (performance.getEntriesByType("navigation")[0]?.type === "back_forward") return;

    // Let navigation or manual scrolling take precedence while fonts load.
    const pending = new AbortController();
    const cancel = () => pending.abort();
    ["wheel", "pointerdown", "touchstart", "keydown", "hashchange"].forEach(function (event) {
      window.addEventListener(event, cancel, { passive: true, signal: pending.signal });
    });

    window.addEventListener("load", async function () {
      await document.fonts.ready;
      requestAnimationFrame(function () {
        if (!pending.signal.aborted && project.matches(":target")) {
          project.scrollIntoView({ behavior: "instant" });
        }
        cancel();
      });
    }, { once: true, signal: pending.signal });
  }

  document.addEventListener("DOMContentLoaded", function () {
    setupProfilePhoto();
    setupScrollTop();
    setupLanguageSwitcher();
    setupAnchorOffset();
    alignInitialProject();
  });
})();
