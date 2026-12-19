const menuButton = document.querySelector(".menu-toggle");
const mainNav = document.querySelector("#main-nav");
const navMapButton = document.querySelector(".nav-map-button");
const navMapMenu = document.querySelector("#nav-map-menu");
const miniOrbit = document.querySelector(".mini-orbit");
const miniOrbitItems = Array.from(document.querySelectorAll(".mini-item"));
const languageButton = document.querySelector(".language-button");
const languageMenu = document.querySelector("#language-menu");
const currentLang = document.querySelector(".current-lang");
const productTabs = Array.from(document.querySelectorAll(".product-tab"));
const orbitStage = document.querySelector(".orbit-stage");
const orbitItems = Array.from(document.querySelectorAll(".orbit-item"));
const productCarousel = document.querySelector(".product-carousel");
let carouselSlides = Array.from(document.querySelectorAll(".carousel-slide"));
const productVisual = document.querySelector("[data-product-visual]");
const productTag = document.querySelector("[data-product-detail='tag']");
const productTitle = document.querySelector("[data-product-detail='title']");
const productSummary = document.querySelector("[data-product-detail='summary']");
const productSpecs = document.querySelector("[data-product-detail='specs']");
const productApps = document.querySelector("[data-product-detail='apps']");
const scrollTopButton = document.querySelector(".scroll-top");
const processTrigger = document.querySelector(".process-trigger");
const processPanel = document.querySelector("#proceso-guia");
const processClose = document.querySelector(".process-close");

const translations = {
  es: {
    "brand.claim": "High Voltage Battery Systems",
    "nav.map": "Mapa web",
    "hero.eyebrow": "Sistemas de baterías de alto voltaje",
    "hero.title": "Soluciones avanzadas para fabricantes que electrifican aplicaciones exigentes.",
    "hero.text": "Arquitecturas modulares, packs en serie, gestión multipack y soporte técnico para OEMs que necesitan integrar batería, comunicación, seguridad y rendimiento desde fases tempranas de diseño.",
    "hero.products": "Ver sistemas",
    "metric.energy": "Energía por pack",
    "metric.voltage": "Tensiones nominales",
    "metric.protection": "Envolvente industrial",
    "metric.management": "Gestión multipack",
    "orbit.core": "Arquitectura modular",
    "orbit.eyebrow": "Mapa de la web",
    "orbit.title": "Un recorrido visual por las areas clave.",
    "orbit.text": "La navegación principal se presenta como una órbita de secciones: productos, aplicaciones, empresa, proceso y documentación. Al pasar sobre cada punto, aparece el contexto sin obligar a entrar todavia.",
    "orbit.products": "Productos",
    "orbit.productsText": "NMC, LFP y BMS con datos clave.",
    "orbit.apps": "Aplicaciones",
    "orbit.appsText": "Bus, marino, agrícola, VCL, carga y rail.",
    "orbit.process": "Proceso",
    "orbit.processText": "Presupuesto, integración y puesta en marcha.",
    "orbit.company": "Empresa",
    "orbit.companyText": "Capacidades para OEMs exigentes.",
    "orbit.docs": "Documentación",
    "orbit.docsText": "CAD, CAN, HV y puesta en marcha.",
    "intro.eyebrow": "Propuesta base desarrollada",
    "intro.title": "La misma logica industrial, con una web mas clara, mas técnica y mas comercial.",
    "intro.text": "El mapa conecta aplicaciones, catálogo, empresa, proceso y documentación técnica.",
    "products.eyebrow": "Productos",
    "products.title": "Packs y sistemas para integración profesional.",
    "products.text": "Las familias se presentan con datos clave, compatibilidad de aplicación y CTA técnico. La información está ordenada para quien compara arquitectura, dimensiones, energía, tensión y soporte.",
    "products.nmcShort": "Alta densidad y formato slim",
    "products.lfpShort": "Seguridad, vida útil y escalado",
    "products.bmsShort": "Control central multipack",
    "products.docs": "Ver documentación",
    "carousel.eyebrow": "Vista rápida",
    "carousel.title": "Una cinta visual para reconocer la familia antes de leer la ficha.",
    "carousel.nmc": "Alta densidad y formato slim.",
    "carousel.lfp": "Vida útil, seguridad y escalado.",
    "carousel.bms": "Control multipack centralizado.",
    "apps.eyebrow": "Casos de uso",
    "apps.title": "Aplicaciones de movilidad eléctrica donde la integración importa.",
    "apps.text": "La navegación por aplicación reproduce la logica actual, pero con tarjetas mas escaneables, mensajes mas consistentes y CTA orientado a validación técnica.",
    "apps.busTitle": "Autobuses eléctricos e hidrógeno",
    "apps.busText": "Solución multi-rack compatible con estandares del mercado para vehículos urbanos e interurbanos.",
    "apps.seaTitle": "Marino eléctrico e híbrido",
    "apps.seaText": "Arquitecturas paralelizadas para unidades de potencia eléctricas e hibridas en entornos exigentes.",
    "apps.agrTitle": "Agrícola",
    "apps.agrText": "Sistemas para demandas de energía y potencia sobre el terreno, con foco en robustez e integración.",
    "apps.vclTitle": "Vehículos comerciales ligeros",
    "apps.vclText": "Pack compatible con integración en automocion, series cortas y medias y necesidades de industrializacion.",
    "apps.chargeTitle": "Estaciones de carga moviles",
    "apps.chargeText": "Baterías para estaciones semiestacionarias, eventos temporales y soporte energetico local.",
    "apps.railTitle": "Ferrocarril",
    "apps.railText": "Solución multipack para grandes necesidades energeticas en operaciones eléctricas ferroviarias.",
    "company.eyebrow": "Empresa",
    "company.title": "Capacidades centradas en OEMs con aplicaciones exigentes.",
    "company.text": "La web debe explicar mejor para quien es la solución: fabricantes que no quieren adaptar su vehículo a una batería cerrada, equipos que necesitan agilidad, compatibilidad de mercado, soporte técnico y producción de series cortas o medias.",
    "company.capOneTitle": "Flexibilidad de integración",
    "company.capOneText": "Montaje vertical u horizontal, datos CAD y validación temprana de envolvente.",
    "company.capTwoTitle": "Soporte técnico cercano",
    "company.capTwoText": "Acompanamiento en diseño, comunicación, instalación inicial y puesta en marcha.",
    "company.capThreeTitle": "Series cortas y medias",
    "company.capThreeText": "Orientación a proyectos que necesitan industrializacion sin perder capacidad de adaptacion.",
    "company.capFourTitle": "Arquitectura multipack",
    "company.capFourText": "Escalado modular de energía y control coordinado de comunicación, seguridad y rendimiento.",
    "process.eyebrow": "Cómo trabajamos",
    "process.title": "Tres momentos claros desde el presupuesto hasta la primera instalación.",
    "process.text": "La versión desarrollada convierte el proceso actual en una lectura ordenada: antes de la oferta, tras el pedido y durante la puesta en marcha.",
    "process.oneTitle": "Presupuesto y viabilidad",
    "process.oneA": "Validación mecánica con datos CAD de envolvente.",
    "process.oneB": "Revisión de comunicación con vehículo o aplicación.",
    "process.oneC": "Simulación de prestaciones según perfil de uso.",
    "process.oneD": "Definicion del grado de personalizacion viable.",
    "process.twoTitle": "Pedido e integración detallada",
    "process.twoA": "Entrega de manual y documentación técnica pertinente.",
    "process.twoB": "Definicion mecánica, eléctrica, térmica y de comunicaciones.",
    "process.twoC": "Alineacion de datos macro acordados en presupuesto.",
    "process.threeTitle": "Puesta en marcha",
    "process.threeA": "Recepción: integridad mecánica, eléctrica y comunicaciones.",
    "process.threeB": "Capacitacion en uso del producto.",
    "process.threeC": "Soporte in situ para la integración inicial.",
    "processGuide.eyebrow": "PROCESO GUIADO",
    "processGuide.open": "Abrir proceso guiado",
    "processGuide.close": "Cerrar proceso guiado",
    "processGuide.title": "Cómo recorrer la versión base desarrollada.",
    "processGuide.oneTitle": "Mapa orbital como entrada principal",
    "processGuide.oneText": "La primera pantalla organiza productos, aplicaciones, empresa, proceso y documentación en una órbita. Sirve para que el cliente reconozca la estructura de la web actual, pero con una navegación mas visual y directa.",
    "processGuide.twoTitle": "Productos con lectura técnica progresiva",
    "processGuide.twoText": "La cinta visual ayuda a identificar familias NMC, LFP y BMS sin saturar. Después, las fichas comparan energía, tensión, arquitectura y aplicaciones compatibles para llevar la visita hacia una consulta cualificada.",
    "processGuide.threeTitle": "Aplicaciones y empresa con foco OEM",
    "processGuide.threeText": "Las secciones de aplicaciones y capacidades explican para quien encaja la solución: fabricantes con requisitos mecanicos, eléctricos, termicos, de comunicación y series cortas o medias.",
    "processGuide.fourTitle": "Proceso, documentación y contacto conectados",
    "processGuide.fourText": "Consulta el proceso y los tipos de documentación. El envío de consultas está desactivado.",
    "docs.eyebrow": "Documentación técnica",
    "docs.title": "Información técnica estructurada para decidir el siguiente paso.",
    "docs.text": "Ficha de producto, dimensiones, energía, tensión, comunicación, requisitos de integración y rango operativo deben aparecer vinculados a una consulta clara, no dispersos en bloques repetidos.",
    "docs.cardOne": "Datos de envolvente",
    "docs.cardTwo": "Comunicación y control",
    "docs.cardThree": "Arquitectura de tensión",
    "docs.cardFour": "Manual y puesta en marcha",
  },
  en: {},
};

translations.en = {
  ...translations.es,
    "brand.claim": "High Voltage Battery Systems",
    "metric.energy": "Energy per pack",
    "metric.voltage": "Nominal voltages",
    "metric.protection": "Industrial enclosure",
    "metric.management": "Multipack management",
    "intro.text": "The map links applications, catalogue, company, process and technical documentation.",
    "products.eyebrow": "Products",
    "products.text": "Compare specifications, application compatibility, architecture, dimensions, energy, voltage and support.",
    "products.nmcShort": "High density and slim design",
    "products.lfpShort": "Safety, service life and scalability",
    "products.bmsShort": "Central multipack control",
    "products.docs": "View documentation",
    "apps.eyebrow": "Use cases",
    "apps.text": "Explore the requirements of each application before choosing a system.",
    "apps.busTitle": "Electric and hydrogen buses",
    "apps.busText": "Multi-rack systems compatible with market standards for urban and intercity vehicles.",
    "apps.seaTitle": "Electric and hybrid marine",
    "apps.seaText": "Parallel systems for electric and hybrid power units in demanding environments.",
    "apps.agrTitle": "Agriculture",
    "apps.agrText": "Field equipment with a focus on ruggedness and integration.",
    "apps.vclTitle": "Light commercial vehicles",
    "apps.vclText": "Automotive integration for short and medium production runs.",
    "apps.chargeTitle": "Mobile charging stations",
    "apps.chargeText": "Batteries for semi-stationary charging, temporary events and local energy support.",
    "apps.railTitle": "Rail",
    "apps.railText": "Multipack systems for energy-intensive electric rail operations.",
    "company.eyebrow": "Company",
    "company.text": "Manufacturers need compatible systems, technical support and flexible integration for short and medium production runs.",
    "company.capOneTitle": "Flexible integration",
    "company.capOneText": "Vertical or horizontal mounting, CAD data and early enclosure checks.",
    "company.capTwoTitle": "Technical support",
    "company.capTwoText": "Support for design, communication, initial installation and commissioning.",
    "company.capThreeTitle": "Short and medium runs",
    "company.capThreeText": "Adaptable systems designed for industrial production.",
    "company.capFourTitle": "Multipack architecture",
    "company.capFourText": "Modular energy scaling with coordinated communication, safety and performance.",
    "process.eyebrow": "How we work",
    "process.text": "Follow the process from initial quotation through ordering to commissioning.",
    "process.oneTitle": "Quote and feasibility",
    "process.oneA": "Check mechanical fit using enclosure CAD data.",
    "process.oneB": "Review communication with the vehicle or application.",
    "process.oneC": "Simulate performance for the expected usage profile.",
    "process.oneD": "Determine feasible customisation.",
    "process.twoTitle": "Ordering and detailed integration",
    "process.twoA": "Supply manuals and relevant technical documentation.",
    "process.twoB": "Define mechanical, electrical, thermal and communication requirements.",
    "process.twoC": "Confirm the main parameters agreed in the quote.",
    "process.threeTitle": "Commissioning",
    "process.threeA": "Check mechanical, electrical and communication integrity on receipt.",
    "process.threeB": "Train operators to use the product.",
    "process.threeC": "On-site support for initial integration.",
    "docs.eyebrow": "Technical documentation",
    "docs.text": "Review dimensions, energy, voltage, communications, integration requirements and operating range together.",
    "docs.cardOne": "Enclosure data",
    "docs.cardTwo": "Communication and control",
    "docs.cardThree": "Voltage architecture",
    "docs.cardFour": "Manual and commissioning",
  "nav.map": "Website map",
  "hero.eyebrow": "High-voltage battery systems",
  "hero.title": "Advanced solutions for manufacturers electrifying demanding applications.",
  "hero.text": "Modular architectures, serial packs, multipack management and technical support for OEMs integrating battery, communication, safety and performance from early design stages.",
  "hero.products": "View systems",
  "orbit.core": "Modular architecture",
  "orbit.eyebrow": "Website map",
  "orbit.title": "A visual route through the key areas.",
  "orbit.text": "The main navigation is presented as an orbit of sections: products, applications, company, process and documentation. Hovering each point reveals context before entering.",
  "orbit.products": "Products",
  "orbit.productsText": "NMC, LFP and BMS with key data.",
  "orbit.apps": "Applications",
  "orbit.appsText": "Bus, marine, agricultural, LCV, charging and rail.",
  "orbit.process": "Process",
  "orbit.processText": "Quotation, integration and commissioning.",
  "orbit.company": "Company",
  "orbit.companyText": "Capabilities for demanding OEMs.",
  "orbit.docs": "Documentation",
  "orbit.docsText": "CAD, CAN, HV and commissioning.",
  "intro.eyebrow": "Developed base proposal",
  "intro.title": "The same industrial logic, with a clearer, more technical and more commercial website.",
  "products.title": "Packs and systems for professional integration.",
  "carousel.eyebrow": "Quick view",
  "carousel.title": "A visual ribbon to recognize the family before reading the datasheet.",
  "carousel.nmc": "High density and slim format.",
  "carousel.lfp": "Lifetime, safety and scaling.",
  "carousel.bms": "Centralized multipack control.",
  "apps.title": "Electric mobility applications where integration matters.",
  "company.title": "Capabilities focused on OEMs with demanding applications.",
  "process.title": "Three clear moments from quotation to first installation.",
  "processGuide.eyebrow": "GUIDED PROCESS",
  "processGuide.open": "Open guided process",
  "processGuide.close": "Close guided process",
  "processGuide.title": "How to browse the developed base versión.",
  "processGuide.oneTitle": "Orbital map as the main entry",
  "processGuide.oneText": "The first screen organizes products, applications, company, process and documentation as an orbit. It keeps the current website structure recognizable while making navigation more visual and direct.",
  "processGuide.twoTitle": "Products with progressive technical reading",
  "processGuide.twoText": "The visual ribbon helps identify NMC, LFP and BMS families at a glance. The product cards then compare energy, voltage, architecture and compatible applications to move the visit toward a qualified enquiry.",
  "processGuide.threeTitle": "Applications and company with OEM focus",
  "processGuide.threeText": "The applications and capabilities sections explain who the solution fits: manufacturers with mechanical, electrical, thermal and communication requirements, plus short or medium production runs.",
  "processGuide.fourTitle": "Process, documentation and contact connected",
  "processGuide.fourText": "Explore the process and document types. Enquiry submission is disabled.",
  "docs.title": "Structured technical information to decide the next step.",
};

const productData = {
  es: {
    nmc: {
      tag: "Series NMC",
      title: "Pack compacto de alta densidad energetica",
      summary: "Baterias fabricadas en serie con espesor compacto, montaje versatil e integracion horizontal o vertical para aplicaciones exigentes.",
      specs: [
        ["35 kWh", "Energia"],
        ["333 V / 666 V", "Tensiones nominales"],
        ["170 Wh/kg", "Energia especifica"],
        ["1320 x 810 x 133 mm", "Dimensiones"]
      ],
      apps: ["BUS", "SEA", "AGR", "VCL", "CHG", "RAIL"]
    },
    lfp: {
      tag: "Series LFP",
      title: "Pack robusto para vida útil, seguridad y escalado",
      summary: "Solucion basada en quimica LFP para aplicaciones que priorizan sostenibilidad, estabilidad, seguridad y rendimiento fiable.",
      specs: [
        ["56 kWh", "Energia"],
        ["335 V", "Tension nominal"],
        ["155 Wh/kg", "Energia especifica"],
        ["1185 x 880 x 240 mm", "Dimensiones"]
      ],
      apps: ["BUS", "SEA", "AGR", "VCL", "CHG", "RAIL"]
    },
    bms: {
      tag: "Supermaster BMS",
      title: "Interfaz unica para sistemas de baterias en paralelo",
      summary: "Modulo de gestion que coordina comunicacion con VCU, rendimiento, seguridad y monitorizacion en arquitecturas multipack.",
      specs: [
        ["2-20 packs", "Gestion paralela"],
        ["CANbus 2.0b", "Comunicacion"],
        ["SAE J1939", "Protocolo"],
        ["-40 a 105 C", "Rango operativo"]
      ],
      apps: ["MULTIPACK", "VCU", "SAFETY", "OPS"]
    }
  }
};

productData.en = {
  nmc: {
    tag: "NMC series",
    title: "Compact high-energy-density pack",
    summary: "Series-built batteries with compact thickness, flexible mounting and horizontal or vertical integration for demanding applications.",
    specs: [
      ["35 kWh", "Energy"],
      ["333 V / 666 V", "Nominal voltages"],
      ["170 Wh/kg", "Specific energy"],
      ["1320 x 810 x 133 mm", "Dimensions"]
    ],
    apps: ["BUS", "SEA", "AGR", "LCV", "CHG", "RAIL"]
  },
  lfp: {
    tag: "LFP series",
    title: "Robust pack for lifetime, safety and scaling",
    summary: "LFP-based solution for applications prioritising sustainability, stability, safety and reliable performance.",
    specs: [
      ["56 kWh", "Energy"],
      ["335 V", "Nominal voltage"],
      ["155 Wh/kg", "Specific energy"],
      ["1185 x 880 x 240 mm", "Dimensions"]
    ],
    apps: ["BUS", "SEA", "AGR", "LCV", "CHG", "RAIL"]
  },
  bms: {
    tag: "Supermaster BMS",
    title: "Single interface for parallel battery systems",
    summary: "Management module that coordinates VCU communication, performance, safety and monitoring in multipack architectures.",
    specs: [
      ["2-20 packs", "Parallel management"],
      ["CANbus 2.0b", "Communication"],
      ["SAE J1939", "Protocol"],
      ["-40 to 105 C", "Operating range"]
    ],
    apps: ["MULTIPACK", "VCU", "SAFETY", "OPS"]
  }
};

let selectedLanguage = "es";
let selectedProduct = "nmc";
function getText(key) {
  return translations[selectedLanguage][key] || translations.es[key] || "";
}

function renderProduct(productKey) {
  const data = productData[selectedLanguage]?.[productKey] || productData.es[productKey] || productData.es.nmc;
  selectedProduct = productKey;

  productTabs.forEach((tab) => {
    const isActive = tab.dataset.product === productKey;
    tab.classList.toggle("is-active", isActive);
    tab.setAttribute("aria-selected", String(isActive));
  });

  if (productVisual) {
    productVisual.className = `product-machine product-machine-${productKey}`;
  }

  if (productTag) productTag.textContent = data.tag;
  if (productTitle) productTitle.textContent = data.title;
  if (productSummary) productSummary.textContent = data.summary;

  if (productSpecs) {
    productSpecs.replaceChildren();
    data.specs.forEach(([value, label]) => {
      const card = document.createElement("div");
      const strong = document.createElement("strong");
      const span = document.createElement("span");
      card.className = "spec-card";
      strong.textContent = value;
      span.textContent = label;
      card.append(strong, span);
      productSpecs.appendChild(card);
    });
  }

  if (productApps) {
    productApps.replaceChildren();
    data.apps.forEach((item) => {
      const badge = document.createElement("span");
      badge.textContent = item;
      productApps.appendChild(badge);
    });
  }
}

function setActiveCarouselSlide(productKey) {
  carouselSlides.forEach((slide) => {
    slide.classList.toggle("is-active", slide.dataset.product === productKey);
  });
}

function startOrbit() {
  if (!orbitStage || orbitItems.length === 0) return;
  const baseAngles = orbitItems.map((_, index) => (Math.PI * 2 * index) / orbitItems.length - Math.PI / 2);
  const rect = orbitStage.getBoundingClientRect();
  const radiusX = Math.max(142, Math.min(rect.width * 0.36, 330));
  const radiusY = Math.max(104, Math.min(rect.height * 0.3, 176));
  orbitItems.forEach((item, index) => {
    const angle = baseAngles[index];
    const x = Math.cos(angle) * radiusX;
    const y = Math.sin(angle) * radiusY;
    item.style.setProperty("--orbit-x", `${x}px`);
    item.style.setProperty("--orbit-y", `${y}px`);
    });
}

function startMiniOrbit() {
  if (!miniOrbit || miniOrbitItems.length === 0) return;
  const baseAngles = miniOrbitItems.map((_, index) => (Math.PI * 2 * index) / miniOrbitItems.length - Math.PI / 2);
  const rect = miniOrbit.getBoundingClientRect();
  const radiusX = Math.max(104, Math.min(rect.width * 0.31, 160));
  const radiusY = Math.max(58, Math.min(rect.height * 0.24, 78));
  miniOrbitItems.forEach((item, index) => {
    const angle = baseAngles[index];
    const x = Math.cos(angle) * radiusX;
    const y = Math.sin(angle) * radiusY;
    item.style.setProperty("--mini-x", `${x}px`);
    item.style.setProperty("--mini-y", `${y}px`);
    });
}

function applyLanguage(lang) {
  selectedLanguage = translations[lang] ? lang : "es";
  document.documentElement.lang = selectedLanguage;
  document.querySelectorAll("[data-label-en]").forEach(node => {
    node.dataset.labelEs ??= node.getAttribute("aria-label");
    node.setAttribute("aria-label", selectedLanguage === "en" ? node.dataset.labelEn : node.dataset.labelEs);
  });

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const value = getText(element.dataset.i18n);
    if (value) element.textContent = value;
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    const value = getText(element.dataset.i18nPlaceholder);
    if (value) element.setAttribute("placeholder", value);
  });

  document.querySelectorAll("[data-i18n-aria-label]").forEach((element) => {
    const value = getText(element.dataset.i18nAriaLabel);
    if (value) element.setAttribute("aria-label", value);
  });

  if (processTrigger && processPanel) {
    const isOpen = processPanel.classList.contains("is-open");
    processTrigger.setAttribute("aria-label", getText(isOpen ? "processGuide.close" : "processGuide.open"));
  }

  if (currentLang) currentLang.textContent = selectedLanguage.toUpperCase();
  renderProduct(selectedProduct);
}

function setProcessPanel(open) {
  if (!processPanel || !processTrigger) return;
  processPanel.classList.toggle("is-open", open);
  processPanel.setAttribute("aria-hidden", String(!open));
  processTrigger.setAttribute("aria-expanded", String(open));
  processTrigger.setAttribute("aria-label", getText(open ? "processGuide.close" : "processGuide.open"));

  if (open) {
    processPanel.focus({ preventScroll: true });
  } else {
    processTrigger.focus({ preventScroll: true });
  }
}

if (menuButton && mainNav) {
  menuButton.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("is-open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });

  mainNav.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement) {
      mainNav.classList.remove("is-open");
      menuButton.setAttribute("aria-expanded", "false");
      navMapMenu?.classList.remove("is-open");
      navMapButton?.setAttribute("aria-expanded", "false");
    }
  });
}

if (navMapButton && navMapMenu) {
  navMapButton.addEventListener("click", () => {
    const isOpen = navMapMenu.classList.toggle("is-open");
    navMapButton.setAttribute("aria-expanded", String(isOpen));
  });

  navMapMenu.addEventListener("click", (event) => {
    if (!(event.target instanceof Element)) return;
    const link = event.target.closest("a");
    if (!link) return;
    navMapMenu.classList.remove("is-open");
    navMapButton.setAttribute("aria-expanded", "false");
    mainNav?.classList.remove("is-open");
    menuButton?.setAttribute("aria-expanded", "false");
  });
}

if (languageButton && languageMenu) {
  languageButton.addEventListener("click", () => {
    const isOpen = languageMenu.classList.toggle("is-open");
    languageButton.setAttribute("aria-expanded", String(isOpen));
  });

  languageMenu.addEventListener("click", (event) => {
    if (!(event.target instanceof HTMLButtonElement)) return;
    applyLanguage(event.target.dataset.lang);
    languageMenu.classList.remove("is-open");
    languageButton.setAttribute("aria-expanded", "false");
  });
}

productTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const product = tab.dataset.product || "nmc";
    renderProduct(product);
    setActiveCarouselSlide(product);
  });
});

if (productCarousel) {
  productCarousel.addEventListener("mouseover", (event) => {
    if (!(event.target instanceof Element)) return;
    const slide = event.target.closest(".carousel-slide");
    if (!slide) return;
    productCarousel.classList.add("is-paused");
    renderProduct(slide.dataset.product || "nmc");
    setActiveCarouselSlide(slide.dataset.product || "nmc");
  });

  productCarousel.addEventListener("focusin", (event) => {
    if (!(event.target instanceof Element)) return;
    const slide = event.target.closest(".carousel-slide");
    if (!slide) return;
    productCarousel.classList.add("is-paused");
    renderProduct(slide.dataset.product || "nmc");
    setActiveCarouselSlide(slide.dataset.product || "nmc");
  });

  productCarousel.addEventListener("mouseleave", () => {
    productCarousel.classList.remove("is-paused");
  });

  productCarousel.addEventListener("focusout", () => {
    productCarousel.classList.remove("is-paused");
  });
}

if (processTrigger && processPanel) {
  processTrigger.addEventListener("click", () => {
    setProcessPanel(!processPanel.classList.contains("is-open"));
  });
}

if (processClose) {
  processClose.addEventListener("click", () => setProcessPanel(false));
}

document.addEventListener("click", (event) => {
  if (!(event.target instanceof Element)) return;

  if (!event.target.closest(".language-widget") && languageMenu && languageButton) {
    languageMenu.classList.remove("is-open");
    languageButton.setAttribute("aria-expanded", "false");
  }

  if (!event.target.closest(".nav-map-widget") && navMapMenu && navMapButton) {
    navMapMenu.classList.remove("is-open");
    navMapButton.setAttribute("aria-expanded", "false");
  }

  if (
    !event.target.closest(".process-widget") &&
    processPanel &&
    processTrigger &&
    processPanel.classList.contains("is-open")
  ) {
    setProcessPanel(false);
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;

  if (mainNav && menuButton) {
    mainNav.classList.remove("is-open");
    menuButton.setAttribute("aria-expanded", "false");
  }

  if (languageMenu && languageButton) {
    languageMenu.classList.remove("is-open");
    languageButton.setAttribute("aria-expanded", "false");
  }

  if (navMapMenu && navMapButton) {
    navMapMenu.classList.remove("is-open");
    navMapButton.setAttribute("aria-expanded", "false");
  }

  if (processPanel && processPanel.classList.contains("is-open")) {
    setProcessPanel(false);
  }
});

if (scrollTopButton) {
  const updateScrollTopVisibility = () => {
    const threshold = Math.max(420, window.innerHeight * 0.65);
    scrollTopButton.classList.toggle("is-visible", window.scrollY > threshold);
  };

  scrollTopButton.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "auto" });
  });

  window.addEventListener("scroll", updateScrollTopVisibility, { passive: true });
  window.addEventListener("resize", updateScrollTopVisibility);
  updateScrollTopVisibility();
}

applyLanguage(new URLSearchParams(location.search).get("lang") === "en" ? "en" : "es");
renderProduct("nmc");
setActiveCarouselSlide("nmc");
startOrbit();
startMiniOrbit();
window.addEventListener("resize", () => {
  startOrbit();
  startMiniOrbit();
});

window.addEventListener("message", event => {
  if (event.source === window.parent && ["es", "en"].includes(event.data)) {
    applyLanguage(event.data);
  }
});
