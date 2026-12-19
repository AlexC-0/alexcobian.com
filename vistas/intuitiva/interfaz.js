const menuButton = document.querySelector(".menu-toggle");
const mainNav = document.querySelector("#main-nav");
const productCarousel = document.querySelector(".product-carousel");
let productSlides = Array.from(document.querySelectorAll(".product-slide"));
const detailTag = document.querySelector("[data-product-detail='tag']");
const detailTitle = document.querySelector("[data-product-detail='title']");
const detailText = document.querySelector("[data-product-detail='text']");
const detailList = document.querySelector("[data-product-detail='list']");
const detailPrice = document.querySelector("[data-product-detail='price']");
const productDrawer = document.querySelector(".product-drawer");
const languageButton = document.querySelector(".language-button");
const languageMenu = document.querySelector("#language-menu");
const currentLang = document.querySelector(".current-lang");
const guideButton = document.querySelector("[data-guide-submit]");
const guideFeedback = document.querySelector(".guide-feedback");
const guideApplication = document.querySelector("#guide-application");
const guideStage = document.querySelector("#guide-stage");
const guideInterest = document.querySelector("#guide-interest");
const carouselButtons = Array.from(document.querySelectorAll("[data-carousel]"));
const scrollTopButton = document.querySelector(".scroll-top");
const processTrigger = document.querySelector(".process-trigger");
const processPanel = document.querySelector("#proceso");
const processClose = document.querySelector(".process-close");
const processLinks = Array.from(document.querySelectorAll("a[href='#proceso']"));
const productOrder = ["nmc", "lfp", "bms"];

const translations = {
  es: {
    "nav.solutions": "Soluciones",
    "nav.products": "Productos",
    "nav.process": "Proceso",
    "nav.docs": "Documentación",
    "nav.openMenu": "Abrir menú",
    "nav.top": "Volver al inicio",
    "lang.select": "Seleccionar idioma",
    "lang.es": "ES Español",
    "lang.en": "EN English",
    "hero.eyebrow": "Baterías de alto voltaje para movilidad eléctrica exigente",
    "hero.title": "Sistemas HV claros para integrar sin rodeos.",
    "hero.text": "Packs modulares, control multipack y soporte técnico para aplicaciones industriales de movilidad eléctrica.",
    "hero.primary": "Orientar mi proyecto",
    "hero.secondary": "Explorar productos",
    "metric.energy": "Energía por pack",
    "metric.arch": "Arquitecturas nominales",
    "metric.protection": "Protección industrial",
    "metric.multipack": "Gestión multipack",
    "guide.eyebrow": "Ruta guiada",
    "guide.title": "Tres decisiones para llegar al siguiente paso.",
    "guide.text": "Elige aplicación, fase e interés para explorar el catálogo.",
    "guide.cta": "Explorar selección",
    "guide.empty": "Selecciona al menos una opcion para preparar la consulta.",
    "apps.eyebrow": "Aplicaciones",
    "apps.title": "Una entrada clara para cada tipo de proyecto.",
    "apps.text": "Primero se elige el entorno de uso. Después se orienta la solución y la consulta.",
    "apps.busTitle": "Autobuses eléctricos e hidrógeno",
    "apps.busText": "Multi-rack para urbano e interurbano.",
    "apps.seaTitle": "Marino eléctrico e híbrido",
    "apps.seaText": "Packs en paralelo para ferries y trabajo marino.",
    "apps.agrTitle": "Agrícola e industrial móvil",
    "apps.agrText": "Energía robusta para maquinaria móvil.",
    "apps.vclTitle": "Vehículos comerciales ligeros",
    "apps.vclText": "Formato para integración y series cortas.",
    "apps.chargeTitle": "Estaciones de carga moviles",
    "apps.chargeText": "Apoyo energetico temporal o semiestacionario.",
    "apps.railTitle": "Ferrocarril",
    "apps.railText": "Multipack para alta demanda energetica.",
    "products.eyebrow": "Productos",
    "products.title": "Primero se mira, después se profundiza.",
    "products.text": "La ficha aparece solo cuando el usuario la solicita. Antes, manda la imagen y la decisión rápida.",
    "products.nmcTitle": "Pack compacto de alta densidad",
    "products.lfpTitle": "Seguridad, vida útil y robustez",
    "products.bmsTitle": "Control multipack centralizado",
    "products.more": "Mostrar mas",
    "process.eyebrow": "Proceso guiado",
    "process.open": "Abrir proceso guiado",
    "process.close": "Cerrar proceso guiado",
    "process.title": "Cómo navegar esta versión y llegar a una consulta útil.",
    "process.oneTitle": "Entrada rápida al proyecto",
    "process.oneText": "Selecciona aplicación, fase e interés para consultar la familia de productos.",
    "process.twoTitle": "Exploracion por aplicaciones",
    "process.twoText": "La seccion de aplicaciones ordena los casos principales: bus, marino, agrícola, vehículo comercial, carga móvil y ferrocarril. Sirve para que un visitante no técnico identifique su entorno de uso en pocos segundos.",
    "process.threeTitle": "Productos sin saturar",
    "process.threeText": "El carrusel muestra primero imagenes y solo despliega especificaciones cuando el usuario lo pide. Asi se evita convertir la versión intuitiva en una ficha técnica pesada y se mantiene la navegación limpia.",
    "process.fourTitle": "Consulta y documentación",
    "process.fourText": "El contacto técnico y el envío de solicitudes solo están disponibles en la propuesta original.",
    "docs.eyebrow": "Documentación técnica",
    "docs.title": "Datos técnicos cuando ya hay contexto.",
    "docs.text": "La documentación se solicita con una consulta breve para responder con información útil.",
    "form.application": "Aplicación principal",
    "form.option": "Selecciona",
    "form.stage": "Fase del proyecto",
    "form.stageOption": "Selecciona fase",
    "form.interest": "Interés principal",
    "option.bus": "Autobuses",
    "option.sea": "Marino",
    "option.agr": "Agrícola",
    "option.vcl": "Vehículos comerciales ligeros",
    "option.charge": "Estaciones de carga moviles",
    "option.rail": "Ferrocarril",
    "option.unknown": "No lo tengo cerrado",
    "option.explore": "Exploracion inicial",
    "option.design": "Diseño de vehículo",
    "option.validation": "Validación técnica",
    "option.purchase": "Compra o industrializacion",
    "option.nmc": "Serie NMC",
    "option.lfp": "Serie LFP",
    "option.bms": "Supermaster BMS",
    "option.compare": "Comparar soluciones",
    "option.docs": "Documentación técnica",
  },
  en: {
    "nav.solutions": "Solutions",
    "nav.products": "Products",
    "nav.process": "Process",
    "nav.docs": "Documentation",
    "nav.openMenu": "Open menú",
    "nav.top": "Back to top",
    "lang.select": "Select language",
    "lang.es": "ES Spanish",
    "lang.en": "EN English",
    "hero.eyebrow": "High-voltage batteries for demanding electric mobility",
    "hero.title": "Clear HV systems for direct integration.",
    "hero.text": "Modular packs, multipack control and technical support for industrial electric mobility applications.",
    "hero.primary": "Guide my project",
    "hero.secondary": "Explore products",
    "metric.energy": "Energy per pack",
    "metric.arch": "Nominal architectures",
    "metric.protection": "Industrial protection",
    "metric.multipack": "Multipack management",
    "guide.eyebrow": "Guided route",
    "guide.title": "Three decisions to reach the next step.",
    "guide.text": "Choose application, stage and interest to explore the catalogue.",
    "guide.cta": "Explore selection",
    "guide.empty": "Select at least one option to prepare the enquiry.",
    "apps.eyebrow": "Applications",
    "apps.title": "A clear entry point for every project type.",
    "apps.text": "First choose the usage environment. Then the solution and request become easier to guide.",
    "apps.busTitle": "Electric and hydrogen buses",
    "apps.busText": "Multi-rack for urban and intercity use.",
    "apps.seaTitle": "Electric and hybrid marine",
    "apps.seaText": "Parallel packs for ferries and marine work.",
    "apps.agrTitle": "Agricultural and mobile industrial",
    "apps.agrText": "Robust energy for mobile machinery.",
    "apps.vclTitle": "Light commercial vehicles",
    "apps.vclText": "Format for integration and short runs.",
    "apps.chargeTitle": "Mobile charging stations",
    "apps.chargeText": "Temporary or semi-stationary energy support.",
    "apps.railTitle": "Rail",
    "apps.railText": "Multipack for high energy demand.",
    "products.eyebrow": "Products",
    "products.title": "Look first, go deeper second.",
    "products.text": "The datasheet appears only when requested. First come the image and the quick decisión.",
    "products.nmcTitle": "Compact high-density pack",
    "products.lfpTitle": "Safety, lifetime and robustness",
    "products.bmsTitle": "Centralized multipack control",
    "products.more": "Show more",
    "process.eyebrow": "Guided process",
    "process.open": "Open guided process",
    "process.close": "Close guided process",
    "process.title": "How this versión guides users toward a useful enquiry.",
    "process.oneTitle": "Fast project entry",
    "process.oneText": "Choose an application, stage and interest to inspect a product family.",
    "process.twoTitle": "Application-based exploration",
    "process.twoText": "The applications section groups the main use cases: bus, marine, agricultural, commercial vehicle, mobile charging and rail. It helps non-technical visitors identify their operating environment in seconds.",
    "process.threeTitle": "Products without overload",
    "process.threeText": "The carousel shows images first and reveals specifications only when requested. This keeps the intuitive versión away from heavy datasheets and preserves a clean browsing flow.",
    "process.fourTitle": "Enquiry and documentation",
    "process.fourText": "Technical enquiries and submissions are only available in the original proposal.",
    "docs.eyebrow": "Technical documentation",
    "docs.title": "Technical data once there is context.",
    "docs.text": "Documentation is requested through a short enquiry so the answer can be useful.",
    "form.application": "Main application",
    "form.option": "Select",
    "form.stage": "Project stage",
    "form.stageOption": "Select stage",
    "form.interest": "Main interest",
    "option.bus": "Buses",
    "option.sea": "Marine",
    "option.agr": "Agricultural",
    "option.vcl": "Light commercial vehicles",
    "option.charge": "Mobile charging stations",
    "option.rail": "Rail",
    "option.unknown": "Not decided yet",
    "option.explore": "Initial exploration",
    "option.design": "Vehicle design",
    "option.validation": "Technical validation",
    "option.purchase": "Purchase or industrialization",
    "option.nmc": "NMC Series",
    "option.lfp": "LFP Series",
    "option.bms": "Supermaster BMS",
    "option.compare": "Compare solutions",
    "option.docs": "Technical documentation",
  },
};

const productCopy = {
  es: {
    nmc: {
      tag: "Serie NMC",
      title: "Pack compacto para integraciones con poco espacio",
      summary: "Solucion de alta densidad para aplicaciones que necesitan energia en formato slim, montaje versatil y refrigeracion liquida.",
      specs: ["35 kWh por pack", "333 V o 666 V nominales", "Hasta 650 kWh en paralelo"],
      price: "Precio bajo proyecto"
    },
    lfp: {
      tag: "Serie LFP",
      title: "Pack robusto para ciclos largos y seguridad",
      summary: "Opcion orientada a vida útil, estabilidad y sostenibilidad en vehiculos pesados y aplicaciones exigentes.",
      specs: ["56 kWh por pack", "335 V nominales", "Hasta 900 kWh escalables"],
      price: "Precio bajo proyecto"
    },
    bms: {
      tag: "Supermaster BMS",
      title: "Control central para sistemas multipack",
      summary: "Modulo de gestion que coordina comunicacion, seguridad y rendimiento cuando el proyecto necesita varios packs en paralelo.",
      specs: ["Gestion de 2 a 20 packs", "CANbus 2.0b - SAE J1939", "Rango operativo -40 a 105 C"],
      price: "Precio bajo proyecto"
    }
  },
  en: {
    nmc: {
      tag: "NMC Series",
      title: "Compact pack for space-limited integrations",
      summary: "High-density solution for applications that need energy in a slim format, versatile mounting and liquid cooling.",
      specs: ["35 kWh per pack", "333 V or 666 V nominal", "Up to 650 kWh in parallel"],
      price: "Project-based price"
    },
    lfp: {
      tag: "LFP Series",
      title: "Robust pack for long cycles and safety",
      summary: "Option focused on lifetime, stability and sustainability in heavy vehicles and demanding applications.",
      specs: ["56 kWh per pack", "335 V nominal", "Up to 900 kWh scalable"],
      price: "Project-based price"
    },
    bms: {
      tag: "Supermaster BMS",
      title: "Central control for multipack systems",
      summary: "Management module coordinating communication, safety and performance when a project needs several packs in parallel.",
      specs: ["2 to 20 pack management", "CANbus 2.0b - SAE J1939", "Operating range -40 to 105 C"],
      price: "Project-based price"
    }
  },
};

let selectedLanguage = "es";
let selectedProduct = null;
let activeProduct = "nmc";

function getText(key) {
  return translations[selectedLanguage][key] || translations.es[key] || "";
}

function setActiveProduct(productKey, shouldCenter = true) {
  activeProduct = productKey || "nmc";

  productSlides.forEach((slide) => {
    const isActive = slide.dataset.product === activeProduct;
    slide.classList.toggle("is-active", isActive);
    slide.setAttribute("aria-current", isActive ? "true" : "false");
  });
}

function showProductDrawer(productKey) {
  if (!detailTag || !detailTitle || !detailText || !detailList || !productDrawer || !detailPrice) return;
  if (!productCopy[selectedLanguage][productKey]) return;

  selectedProduct = productKey;
  setActiveProduct(productKey);

  const copy = productCopy[selectedLanguage][productKey];
  detailTag.textContent = copy.tag;
  detailTitle.textContent = copy.title;
  detailText.textContent = copy.summary;
  detailPrice.textContent = copy.price;
  detailList.replaceChildren();

  copy.specs.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    detailList.appendChild(li);
  });

  productDrawer.hidden = false;
}

function resetDetail() {
  if (!productDrawer) return;
  productDrawer.hidden = true;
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

  if (currentLang) currentLang.textContent = selectedLanguage.toUpperCase();
  if (processTrigger && processPanel) {
    const isOpen = processPanel.classList.contains("is-open");
    processTrigger.setAttribute("aria-label", getText(isOpen ? "process.close" : "process.open"));
  }
  if (selectedProduct && productDrawer && !productDrawer.hidden) showProductDrawer(selectedProduct);
}

function moveCarousel(direction) {
  const currentIndex = Math.max(0, productOrder.indexOf(activeProduct));
  const nextIndex = (currentIndex + direction + productOrder.length) % productOrder.length;
  const nextProduct = productOrder[nextIndex];
  setActiveProduct(nextProduct);
  if (selectedProduct && productDrawer && !productDrawer.hidden) {
    showProductDrawer(nextProduct);
  }
  document.querySelector('.product-slide.is-active')?.scrollIntoView({ block: "nearest", inline: "center" });
}
function applyGuideSelection() {
  const application = guideApplication?.value || "";
  const stage = guideStage?.value || "";
  const interest = guideInterest?.value || "";

  if (!application && !stage && !interest) {
    if (guideFeedback) guideFeedback.textContent = getText("guide.empty");
    return;
  }

  if (productOrder.includes(interest)) {
    showProductDrawer(interest);
  }

  const target = interest === "docs" ? "#documentacion" : "#productos";
  document.querySelector(target).scrollIntoView();
}
function updateScrollTopVisibility() {
  if (!scrollTopButton) return;
  scrollTopButton.classList.toggle("is-visible", window.scrollY > 520);
}

function setProcessPanel(open) {
  if (!processPanel || !processTrigger) return;
  processPanel.classList.toggle("is-open", open);
  processPanel.setAttribute("aria-hidden", String(!open));
  processTrigger.setAttribute("aria-expanded", String(open));
  processTrigger.setAttribute("aria-label", getText(open ? "process.close" : "process.open"));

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
    }
  });
}

if (productCarousel) {
  productCarousel.addEventListener("mouseover", (event) => {
    if (!(event.target instanceof Element)) return;
    const slide = event.target.closest(".product-slide");
    if (!slide) return;
    setActiveProduct(slide.dataset.product);
  });
  productCarousel.addEventListener("focusin", (event) => {
    if (!(event.target instanceof Element)) return;
    const slide = event.target.closest(".product-slide");
    if (!slide) return;
    setActiveProduct(slide.dataset.product);
  });
  productCarousel.addEventListener("click", (event) => {
    if (!(event.target instanceof Element)) return;
    const button = event.target.closest("[data-action]");
    if (!button) return;

    const product = button.dataset.product;
    showProductDrawer(product);
    productDrawer.scrollIntoView({ block: "nearest" });
  });
}

carouselButtons.forEach((button) => {
  button.addEventListener("click", () => {
    moveCarousel(button.dataset.carousel === "next" ? 1 : -1);
  });
});

if (guideButton) {
  guideButton.addEventListener("click", applyGuideSelection);
}

if (processTrigger && processPanel) {
  processTrigger.addEventListener("click", () => {
    setProcessPanel(!processPanel.classList.contains("is-open"));
  });
}

if (processClose) {
  processClose.addEventListener("click", () => setProcessPanel(false));
}

processLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    setProcessPanel(true);
  });
});

if (languageButton && languageMenu) {
  languageButton.addEventListener("click", () => {
    const isOpen = languageMenu.classList.toggle("is-open");
    languageButton.setAttribute("aria-expanded", String(isOpen));
  });

  languageMenu.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof HTMLButtonElement)) return;
    applyLanguage(target.dataset.lang);
    languageMenu.classList.remove("is-open");
    languageButton.setAttribute("aria-expanded", "false");
  });
}

document.addEventListener("click", (event) => {
  if (!(event.target instanceof Element)) return;
  if (!event.target.closest(".language-widget") && languageMenu && languageButton) {
    languageMenu.classList.remove("is-open");
    languageButton.setAttribute("aria-expanded", "false");
  }
  if (
    !event.target.closest(".process-widget") &&
    !event.target.closest("a[href='#proceso']") &&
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
  if (processPanel && processPanel.classList.contains("is-open")) {
    setProcessPanel(false);
  }
});

if (scrollTopButton) {
  scrollTopButton.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "auto" });
  });
  window.addEventListener("scroll", updateScrollTopVisibility, { passive: true });
  updateScrollTopVisibility();
}

applyLanguage(new URLSearchParams(location.search).get("lang") === "en" ? "en" : "es");
setActiveProduct("nmc", false);

window.addEventListener("message", event => {
  if (event.source === window.parent && ["es", "en"].includes(event.data)) {
    applyLanguage(event.data);
  }
});
