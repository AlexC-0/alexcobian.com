(function () {
  "use strict";

  var es = {
    "form.product": "Producto",
    "brand.claim": "Industrial Energy",
    "nav.open": "Abrir menú",
    "nav.landing": "Landing",
    "nav.map": "Mapa orbital",
    "nav.language": "Seleccionar idioma",
    "ribbon.prev": "Mover cinta a la izquierda",
    "ribbon.next": "Mover cinta a la derecha",
    "orbit.core": "Arquitectura",
    "orbit.systems": "Sistemas",
    "orbit.systemsText": "Packs y control.",
    "orbit.apps": "Aplicaciones",
    "orbit.appsText": "Casos de uso.",
    "orbit.method": "Metodo",
    "orbit.methodText": "Proceso técnico.",
    "orbit.docs": "Datos",
    "orbit.docsText": "CAD, CAN y HV.",
    "card.orbitEyebrow": "Mapa vivo",
    "card.orbitTitle": "Mapa orbital navegable.",
    "card.orbitText": "Cada nodo abre una sección desarrollada. La cinta permite recorrer las secciones.",
    "card.systemsEyebrow": "Sistemas",
    "card.systemsTitle": "Packs, BMS y arquitectura modular.",
    "card.systemsText": "Familias NMC, LFP y control multipack para entrar directo en la ficha técnica.",
    "card.openSystems": "Abrir sistemas",
    "card.appsEyebrow": "Aplicaciones",
    "card.appsTitle": "Sectores electrificados por escenario.",
    "card.appsText": "Bus, marino, agrícola, VCL, carga móvil y ferrocarril en lectura rápida.",
    "card.openApps": "Abrir aplicaciones",
    "card.methodEyebrow": "Metodo",
    "card.methodTitle": "Del encaje técnico a la propuesta viable.",
    "card.methodText": "Requisitos, integración, validación y soporte inicial sin rodeos.",
    "card.openMethod": "Abrir metodo",
    "card.docsEyebrow": "Documentación",
    "card.docsTitle": "Datos técnicos accionables.",
    "card.docsText": "CAD, CAN, HV, OPS y checklist de solicitud para equipos técnicos.",
    "card.openDocs": "Abrir documentación",
    "systems.eyebrow": "Sistemas",
    "systems.title": "Packs, BMS y arquitectura integrable.",
    "systems.text": "Familias NMC y LFP, supervision BMS, energía, tensión y puntos de validación técnica.",
    "systems.docs": "Ver documentación",
    "systems.matrixEyebrow": "Lectura técnica",
    "systems.matrixTitle": "Lo que se valida antes de proponer configuración.",
    "systems.m1Title": "Envolvente",
    "systems.m1Text": "Dimensiones, montaje, protección ambiental, acceso de servicio y restricciones del vehículo.",
    "systems.m2Title": "Arquitectura HV",
    "systems.m2Text": "Tensión nominal, número de packs, estrategia serie/paralelo y protecciones.",
    "systems.m3Title": "Control",
    "systems.m3Text": "BMS, comunicación CAN, diagnóstico, estados SOC/SOH y logica de seguridad.",
    "ribbon.nmc": "Alta densidad en formato compacto.",
    "ribbon.lfp": "Seguridad, vida útil y escalado.",
    "ribbon.bms": "Control multipack centralizado.",
    "apps.eyebrow": "Aplicaciones",
    "apps.title": "Aplicaciones por uso real.",
    "apps.text": "Sectores exigentes agrupados como escenarios: condición de uso, prioridad técnica y siguiente paso.",
    "apps.all": "Todas",
    "apps.mobility": "Movilidad",
    "apps.industrial": "Industrial",
    "apps.heavy": "Alta demanda",
    "apps.busTitle": "Autobuses eléctricos e hidrógeno",
    "apps.busText": "Arquitecturas multi-rack para urbano e interurbano, con foco en disponibilidad, seguridad y servicio.",
    "apps.seaTitle": "Marino eléctrico e híbrido",
    "apps.seaText": "Sistemas paralelizables para entornos exigentes donde pesan redundancia, envolvente y comunicación.",
    "apps.agrTitle": "Agrícola",
    "apps.agrText": "Energía robusta para maquinaria de campo, vibracion, polvo y ciclos de trabajo variables.",
    "apps.vclTitle": "Vehículos comerciales ligeros",
    "apps.vclText": "Integración para series cortas y medias donde importan plazo, coste y compatibilidad.",
    "apps.chargeTitle": "Carga móvil",
    "apps.chargeText": "Soporte energetico temporal o semiestacionario para eventos, obra o respaldo local.",
    "apps.railTitle": "Ferrocarril",
    "apps.railText": "Escalado multipack para necesidades energeticas altas, ciclos intensivos y seguridad operacional.",
    "method.eyebrow": "Metodo",
    "method.title": "De necesidad técnica a propuesta viable.",
    "method.text": "Encaje, integración, validación y activacion ordenan la conversacion técnico-comercial.",
    "method.oneTitle": "Encaje",
    "method.oneText": "Aplicación, tensión, energía, envolvente, volumen, calendario y restricciones de homologacion.",
    "method.twoTitle": "Integración",
    "method.twoText": "Mecánica, comunicación, térmica, seguridad, arquitectura multipack y documentación base.",
    "method.threeTitle": "Validación",
    "method.threeText": "Revisión técnica, riesgos, compatibilidad, propuesta de configuración y condiciones de arranque.",
    "method.fourTitle": "Activacion",
    "method.fourText": "Oferta, puesta en marcha, acompanamiento inicial y ajustes de configuración.",
    "method.plannerEyebrow": "Preparador de consulta",
    "method.plannerTitle": "Ordena la primera conversacion técnica.",
    "route.result": "Consulta preparada para {application}, en fase {stage}, con interés en {product}.",
    "docs.eyebrow": "Documentación",
    "docs.title": "Documentación por utilidad técnica.",
    "docs.text": "CAD, CAN, HV y OPS separados para pedir solo lo necesario.",
    "docs.cadTitle": "Envolvente y montaje",
    "docs.cadText": "Planos, interfaces, volumen disponible, accesos de servicio y restricciones de fijacion.",
    "docs.canTitle": "Comunicación",
    "docs.canText": "Mensajes, diagnóstico, estados, alarmas y coordinación con la unidad de control.",
    "docs.hvTitle": "Arquitectura eléctrica",
    "docs.hvText": "Tensión nominal, protecciones, HVIL, seguridad y configuración serie/paralelo.",
    "docs.opsTitle": "Operación",
    "docs.opsText": "Puesta en marcha, mantenimiento, recomendaciones de uso y soporte inicial.",
    "docs.checkEyebrow": "Checklist",
    "docs.checkTitle": "Marca lo que necesitas revisar.",
    "docs.checkText": "Marca los documentos que quieres consultar. La selección solo dura mientras estás en esta página.",
    "docs.needCad": "Planos CAD o volumen mecánico",
    "docs.needCan": "Matriz CAN o diagnóstico",
    "docs.needHv": "Rango HV y protecciones",
    "docs.needOps": "Manual y puesta en marcha",
    "docs.counter": "{count} elementos seleccionados.",
    "form.application": "Aplicación",
    "form.stage": "Fase",
    "option.bus": "Autobuses",
    "option.sea": "Marino",
    "option.agr": "Agrícola",
    "option.vcl": "Vehículos comerciales ligeros",
    "option.charge": "Carga móvil",
    "option.rail": "Ferrocarril",
    "option.system": "Sistema completo",
    "option.quote": "Presupuesto inicial",
    "option.design": "Diseño de integración",
    "option.validation": "Validación técnica",
    "option.purchase": "Compra o industrializacion",
    "processGuide.open": "Abrir proceso guiado",
    "processGuide.close": "Cerrar proceso guiado",
    "scroll.top": "Volver al inicio",
  };

  function merge(base, override) {
    var result = {};
    Object.keys(base).forEach(function (key) {
      result[key] = base[key];
    });
    Object.keys(override).forEach(function (key) {
      result[key] = override[key];
    });
    return result;
  }

  var copy = {
    es: es,
    en: merge(es, {
    "apps.eyebrow": "Applications",
    "docs.eyebrow": "Documentation",
    "docs.checkEyebrow": "Checklist",
    "card.systemsEyebrow": "Systems",
    "card.appsEyebrow": "Applications",
    "card.methodEyebrow": "Method",
    "card.docsEyebrow": "Documentation",
    "method.eyebrow": "Method",
    "method.plannerEyebrow": "Enquiry planner",
    "form.product": "Product",
    "systems.eyebrow": "Systems",
    "systems.matrixEyebrow": "Technical overview",
      "brand.claim": "WebReimagination",
      "nav.open": "Open menú",
      "nav.landing": "Landing",
      "nav.map": "Orbital map",
      "nav.language": "Select language",
      "ribbon.prev": "Move ribbon left",
      "ribbon.next": "Move ribbon right",
      "orbit.core": "Architecture",
      "orbit.systems": "Systems",
      "orbit.systemsText": "Packs and control.",
      "orbit.apps": "Applications",
      "orbit.appsText": "Use cases.",
      "orbit.method": "Method",
      "orbit.methodText": "Technical process.",
      "orbit.docs": "Data",
      "orbit.docsText": "CAD, CAN and HV.",
      "card.orbitEyebrow": "Living map",
      "card.orbitTitle": "Navigable orbital map.",
      "card.orbitText": "Each node opens a developed section. The ribbon works as a visual entry point, not as a text block.",
      "card.systemsTitle": "Packs, BMS and modular architecture.",
      "card.systemsText": "NMC, LFP and multipack control families with direct access to the technical card.",
      "card.openSystems": "Open systems",
      "card.appsTitle": "Electrified sectors by scenario.",
      "card.appsText": "Bus, marine, agricultural, LCV, mobile charging and rail in a quick reading.",
      "card.openApps": "Open applications",
      "card.methodTitle": "From technical fit to viable proposal.",
      "card.methodText": "Requirements, integration, validation and initial support without detours.",
      "card.openMethod": "Open method",
      "card.docsTitle": "Actionable technical data.",
      "card.docsText": "CAD, CAN, HV, OPS and request checklist for technical teams.",
      "card.openDocs": "Open documentation",
      "systems.title": "Packs, BMS and integrable architecture.",
      "systems.text": "NMC and LFP families, BMS supervision, energy, voltage and technical validation points.",
      "systems.docs": "View documentation",
      "systems.matrixTitle": "What is validated before proposing configuration.",
      "systems.m1Title": "Envelope",
      "systems.m1Text": "Dimensions, mounting, environmental protection, service access and vehicle constraints.",
      "systems.m2Title": "HV architecture",
      "systems.m2Text": "Nominal voltage, number of packs, series/parallel strategy and protections.",
      "systems.m3Title": "Control",
      "systems.m3Text": "BMS, CAN communication, diagnostics, SOC/SOH states and safety logic.",
      "ribbon.nmc": "High density in a compact format.",
      "ribbon.lfp": "Safety, service life and scaling.",
      "ribbon.bms": "Centralised multipack control.",
      "apps.title": "Applications by real use.",
      "apps.text": "Demanding sectors grouped as scenarios: use condition, technical priority and next step.",
      "apps.all": "All",
      "apps.mobility": "Mobility",
      "apps.industrial": "Industrial",
      "apps.heavy": "High demand",
      "apps.busTitle": "Electric and hydrogen buses",
      "apps.busText": "Multi-rack architectures for urban and intercity use, focused on availability, safety and service.",
      "apps.seaTitle": "Electric and hybrid marine",
      "apps.seaText": "Parallel systems for demanding environments where redundancy, envelope and communication matter.",
      "apps.agrTitle": "Agricultural",
      "apps.agrText": "Robust energy for field machinery, vibration, dust and variable duty cycles.",
      "apps.vclTitle": "Light commercial vehicles",
      "apps.vclText": "Integration for short and medium runs where timing, cost and compatibility matter.",
      "apps.chargeTitle": "Mobile charging",
      "apps.chargeText": "Temporary or semi-stationary energy support for events, work sites or local backup.",
      "apps.railTitle": "Rail",
      "apps.railText": "Multipack scaling for high energy needs, intensive cycles and operational safety.",
      "method.title": "From technical need to viable proposal.",
      "method.text": "Fit, integration, validation and activation order the technical-commercial conversation.",
      "method.oneTitle": "Fit",
      "method.oneText": "Application, voltage, energy, envelope, volume, schedule and approval constraints.",
      "method.twoTitle": "Integration",
      "method.twoText": "Mechanics, communication, thermal profile, safety, multipack architecture and base documentation.",
      "method.threeTitle": "Validation",
      "method.threeText": "Technical review, risks, compatibility, configuration proposal and start-up conditions.",
      "method.fourTitle": "Activation",
      "method.fourText": "Offer, commissioning, initial support and configuration adjustments.",
      "method.plannerTitle": "Organise the first technical conversation.",
      "route.result": "Request prepared for {application}, at {stage} stage, with interest in {product}.",
      "docs.title": "Documentation by technical utility.",
      "docs.text": "CAD, CAN, HV and OPS separated so only the necessary material is requested.",
      "docs.cadTitle": "Envelope and mounting",
      "docs.cadText": "Drawings, interfaces, available volume, service access and fixing constraints.",
      "docs.canTitle": "Communication",
      "docs.canText": "Messages, diagnostics, states, alarms and coordination with the control unit.",
      "docs.hvTitle": "Electrical architecture",
      "docs.hvText": "Nominal voltage, protections, HVIL, safety and series/parallel configuration.",
      "docs.opsTitle": "Operation",
      "docs.opsText": "Commissioning, maintenance, usage recommendations and initial support.",
      "docs.checkTitle": "Mark what you need to review.",
      "docs.checkText": "Select the documents you want to review. Your selection lasts only while you are on this page.",
      "docs.needCad": "CAD drawings or mechanical volume",
      "docs.needCan": "CAN matrix or diagnostics",
      "docs.needHv": "HV range and protections",
      "docs.needOps": "Manual and commissioning",
      "docs.counter": "{count} items selected.",
      "form.application": "Application",
      "form.stage": "Stage",
      "option.bus": "Buses",
      "option.sea": "Marine",
      "option.agr": "Agricultural",
      "option.vcl": "Light commercial vehicles",
      "option.charge": "Mobile charging",
      "option.rail": "Rail",
      "option.system": "Complete system",
      "option.quote": "Initial quote",
      "option.design": "Integration design",
      "option.validation": "Technical validation",
      "option.purchase": "Purchase or industrialisation",
      "processGuide.open": "Open guided process",
      "processGuide.close": "Close guided process",
      "scroll.top": "Back to top",
    }),
  };

  var products = {
    es: {
      nmc: { tag: "Series NMC", title: "Pack compacto de alta densidad energetica", summary: "Solucion para aplicaciones con restricciones de espacio, montaje versatil y necesidad de energia en formato slim.", specs: [["35-56 kWh", "Energia"], ["333-666 V", "Tension"], ["IP67", "Proteccion"], ["CAN", "Comunicacion"]] },
      lfp: { tag: "Series LFP", title: "Pack orientado a seguridad, vida útil y escalado", summary: "Familia para aplicaciones donde la vida útil, la estabilidad termica y la industrializacion por volumen pesan mas.", specs: [["38-60 kWh", "Energia"], ["384-768 V", "Tension"], ["LFP", "Quimica"], ["Multi", "Escalado"]] },
      bms: { tag: "Supermaster BMS", title: "Control centralizado para arquitecturas multipack", summary: "Supervision de varios packs, gestion de seguridad, comunicacion de sistema y soporte para configuraciones complejas.", specs: [["CAN", "Bus"], ["HVIL", "Seguridad"], ["SOC/SOH", "Estado"], ["Multi", "Packs"]] }
    },
    en: {
      nmc: { tag: "NMC Series", title: "Compact high energy density pack", summary: "Solution for applications with space constraints, versatile mounting and energy needs in a slim format.", specs: [["35-56 kWh", "Energy"], ["333-666 V", "Voltage"], ["IP67", "Protection"], ["CAN", "Communication"]] },
      lfp: { tag: "LFP Series", title: "Pack focused on safety, service life and scaling", summary: "Family for applications where service life, thermal stability and volume industrialisation matter most.", specs: [["38-60 kWh", "Energy"], ["384-768 V", "Voltage"], ["LFP", "Chemistry"], ["Multi", "Scaling"]] },
      bms: { tag: "Supermaster BMS", title: "Centralised control for multipack architectures", summary: "Supervision of several packs, safety management, system communication and support for complex configurations.", specs: [["CAN", "Bus"], ["HVIL", "Safety"], ["SOC/SOH", "State"], ["Multi", "Packs"]] }
    },
  };

  var currentLanguage = new URLSearchParams(location.search).get("lang") === "en" ? "en" : "es";
  var currentProduct = "nmc";
  var menuButton = document.querySelector(".menu-toggle");
  var mainNav = document.querySelector(".main-nav");
  var mapButton = document.querySelector(".map-button");
  var miniMap = document.querySelector(".mini-map");
  var languageButton = document.querySelector(".language-button");
  var languageMenu = document.querySelector(".language-menu");
  var currentLangLabel = document.querySelector(".current-lang");
  var miniNodes = Array.prototype.slice.call(document.querySelectorAll(".mini-node"));
  var productRibbon = document.querySelector(".product-ribbon");
  var consoleTabs = Array.prototype.slice.call(document.querySelectorAll(".console-tab"));
  var detailTag = document.querySelector('[data-product-detail="tag"]');
  var detailTitle = document.querySelector('[data-product-detail="title"]');
  var detailSummary = document.querySelector('[data-product-detail="summary"]');
  var detailSpecs = document.querySelector('[data-product-detail="specs"]');
  var scrollTopButton = document.querySelector(".scroll-top");
  var ribbonControls = Array.prototype.slice.call(document.querySelectorAll("[data-ribbon-control]"));

  function t(key) {
    return (copy[currentLanguage] && copy[currentLanguage][key]) || copy.es[key] || "";
  }

  function setExpanded(button, expanded) {
    if (button) {
      button.setAttribute("aria-expanded", expanded ? "true" : "false");
    }
  }

  function clearNode(node) {
    while (node && node.firstChild) {
      node.removeChild(node.firstChild);
    }
  }

  function closePanels() {
    if (miniMap) {
      miniMap.classList.remove("is-open");
      setExpanded(mapButton, false);
    }
    if (languageMenu) {
      languageMenu.classList.remove("is-open");
      setExpanded(languageButton, false);
    }
  }

  function applyLanguage(language) {
    if (!copy[language]) {
      language = "es";
    }
    currentLanguage = language;
    document.documentElement.lang = language;
    document.querySelectorAll("[data-label-en]").forEach(node => {
      node.dataset.labelEs ??= node.getAttribute("aria-label");
      node.setAttribute("aria-label", language === "en" ? node.dataset.labelEn : node.dataset.labelEs);
    });
    document.documentElement.dir = "ltr";
    document.querySelectorAll('a[href*=".html"]').forEach(link => {
      link.search = "?lang=" + language;
    });
    if (currentLangLabel) {
      currentLangLabel.textContent = language.toUpperCase();
    }
    Array.prototype.forEach.call(document.querySelectorAll("[data-lang]"), function (button) {
      var active = button.getAttribute("data-lang") === language;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-current", active ? "true" : "false");
    });
    Array.prototype.forEach.call(document.querySelectorAll("[data-i18n]"), function (node) {
      var value = t(node.getAttribute("data-i18n"));
      if (value) {
        node.textContent = value;
      }
    });
    Array.prototype.forEach.call(document.querySelectorAll("[data-i18n-placeholder]"), function (node) {
      var value = t(node.getAttribute("data-i18n-placeholder"));
      if (value) {
        node.setAttribute("placeholder", value);
      }
    });
    Array.prototype.forEach.call(document.querySelectorAll("[data-i18n-aria-label]"), function (node) {
      var value = t(node.getAttribute("data-i18n-aria-label"));
      if (value) {
        node.setAttribute("aria-label", value);
      }
    });
    renderProduct(currentProduct);
    updateRouteResult();
    updateDocCounter();
    closePanels();
  }

  function getProductData(productKey) {
    return (products[currentLanguage] && products[currentLanguage][productKey]) || products.es[productKey] || products.es.nmc;
  }

  function renderProduct(productKey) {
    if (!detailTag && consoleTabs.length === 0) {
      return;
    }
    if (!products.es[productKey]) {
      productKey = "nmc";
    }
    currentProduct = productKey;
    var data = getProductData(productKey);
    if (detailTag) {
      detailTag.textContent = data.tag;
    }
    if (detailTitle) {
      detailTitle.textContent = data.title;
    }
    if (detailSummary) {
      detailSummary.textContent = data.summary;
    }
    if (detailSpecs) {
      clearNode(detailSpecs);
      data.specs.forEach(function (spec) {
        var pill = document.createElement("span");
        var strong = document.createElement("strong");
        var label = document.createElement("span");
        pill.className = "spec-pill";
        strong.textContent = spec[0];
        label.textContent = spec[1];
        pill.appendChild(strong);
        pill.appendChild(label);
        detailSpecs.appendChild(pill);
      });
    }
    consoleTabs.forEach(function (tab) {
      tab.classList.toggle("is-active", tab.getAttribute("data-product") === productKey);
    });
    Array.prototype.forEach.call(document.querySelectorAll(".ribbon-card"), function (card) {
      card.classList.toggle("is-active", card.getAttribute("data-product") === productKey);
    });
  }

  function bindLandingRibbonControls() {
    if (ribbonControls.length === 0) {
      return;
    }
    ribbonControls.forEach(function (control) {
      control.addEventListener("click", function () {
        var shell = control.closest(".landing-ribbon-shell");
        var track = shell ? shell.querySelector("[data-infinite-ribbon]") : null;
        if (!track) {
          return;
        }
        var direction = control.getAttribute("data-ribbon-control") === "prev" ? 1 : -1;
        track.scrollBy({ left: -direction * track.clientWidth * 0.8 });
      });
    });
  }

  function setupProductRibbon() {
    if (!productRibbon || productRibbon.getAttribute("data-ready") === "true") {
      return;
    }
    productRibbon.setAttribute("data-ready", "true");
    Array.prototype.forEach.call(document.querySelectorAll(".ribbon-card"), function (card) {
      var productKey = card.getAttribute("data-product");
      if (!productKey) {
        return;
      }
      card.addEventListener("mouseenter", function () {
        productRibbon.classList.add("is-paused");
        renderProduct(productKey);
      });
      card.addEventListener("focus", function () {
        productRibbon.classList.add("is-paused");
        renderProduct(productKey);
      });
      card.addEventListener("mouseleave", function () {
        productRibbon.classList.remove("is-paused");
      });
      card.addEventListener("blur", function () {
        productRibbon.classList.remove("is-paused");
      });
      card.addEventListener("click", function () {
        renderProduct(productKey);
      });
      card.addEventListener("keydown", function (event) {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          renderProduct(productKey);
        }
      });
    });
  }

  function setOrbitPositions(container, nodes, options) {
    var rect = container.getBoundingClientRect();
    var radiusX = Math.max(options.minX, rect.width * options.xFactor);
    var radiusY = Math.max(options.minY, rect.height * options.yFactor);
    var rotation = options.offset;
    nodes.forEach(function (node, index) {
      var angle = rotation + (Math.PI * 2 * index / nodes.length);
      node.style.setProperty("--x", (Math.cos(angle) * radiusX).toFixed(2) + "px");
      node.style.setProperty("--y", (Math.sin(angle) * radiusY).toFixed(2) + "px");
    });
  }

  function positionMap(container, nodes, options) {
    if (!container || nodes.length === 0) {
      return;
    }
    setOrbitPositions(container, nodes, options);
  }

  function bindNavigation() {
    if (menuButton && mainNav) {
      menuButton.addEventListener("click", function () {
        var isOpen = mainNav.classList.toggle("is-open");
        setExpanded(menuButton, isOpen);
      });
    }
    if (mapButton && miniMap) {
      mapButton.addEventListener("click", function (event) {
        event.stopPropagation();
        if (languageMenu) {
          languageMenu.classList.remove("is-open");
          setExpanded(languageButton, false);
        }
        var isOpen = miniMap.classList.toggle("is-open");
        setExpanded(mapButton, isOpen);
      });
    }
    if (languageButton && languageMenu) {
      languageButton.addEventListener("click", function (event) {
        event.stopPropagation();
        if (miniMap) {
          miniMap.classList.remove("is-open");
          setExpanded(mapButton, false);
        }
        var isOpen = languageMenu.classList.toggle("is-open");
        setExpanded(languageButton, isOpen);
      });
    }
    Array.prototype.forEach.call(document.querySelectorAll("[data-lang]"), function (button) {
      button.addEventListener("click", function () {
        applyLanguage(button.getAttribute("data-lang"));
      });
    });
    document.addEventListener("click", function (event) {
      var target = event.target;
      if (!target.closest(".map-widget") && !target.closest(".language-widget")) {
        closePanels();
      }
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        if (mainNav) {
          mainNav.classList.remove("is-open");
          setExpanded(menuButton, false);
        }
        closePanels();
      }
    });
    Array.prototype.forEach.call(document.querySelectorAll(".main-nav a, .mini-node, .orbit-node"), function (link) {
      link.addEventListener("click", function () {
        if (mainNav) {
          mainNav.classList.remove("is-open");
          setExpanded(menuButton, false);
        }
        closePanels();
      });
    });
  }

  function labelForSelect(select) {
    if (!select || !select.selectedOptions || !select.selectedOptions[0]) {
      return "";
    }
    return select.selectedOptions[0].textContent.trim();
  }

  function updateRouteResult() {
    var result = document.querySelector("[data-route-result]");
    if (!result) {
      return;
    }
    var application = document.querySelector('[data-route-select="application"]');
    var stage = document.querySelector('[data-route-select="stage"]');
    var product = document.querySelector('[data-route-select="product"]');
    result.textContent = t("route.result")
      .replace("{application}", labelForSelect(application))
      .replace("{stage}", labelForSelect(stage))
      .replace("{product}", labelForSelect(product));
  }

  function bindRoutePlanner() {
    Array.prototype.forEach.call(document.querySelectorAll("[data-route-select]"), function (select) {
      select.addEventListener("change", updateRouteResult);
    });
    updateRouteResult();
  }

  function bindApplicationFilters() {
    var buttons = Array.prototype.slice.call(document.querySelectorAll("[data-app-filter]"));
    var cards = Array.prototype.slice.call(document.querySelectorAll("[data-sector]"));
    if (buttons.length === 0) {
      return;
    }
    buttons.forEach(function (button) {
      button.addEventListener("click", function () {
        var filter = button.getAttribute("data-app-filter");
        buttons.forEach(function (item) {
          item.classList.toggle("is-active", item === button);
        });
        cards.forEach(function (card) {
          var visible = filter === "all" || card.getAttribute("data-sector") === filter;
          card.classList.toggle("is-hidden", !visible);
        });
      });
    });
  }

  function updateDocCounter() {
    var counter = document.querySelector("[data-doc-counter]");
    if (!counter) {
      return;
    }
    var checked = Array.prototype.slice.call(document.querySelectorAll("[data-doc-checklist] input:checked"));
    counter.textContent = t("docs.counter").replace("{count}", String(checked.length));
  }

  function bindDocsChecklist() {
    var checklist = document.querySelector("[data-doc-checklist]");
    if (!checklist) {
      return;
    }
    checklist.addEventListener("change", updateDocCounter);
    updateDocCounter();
  }

  function bindProducts() {
    setupProductRibbon();
    consoleTabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        renderProduct(tab.getAttribute("data-product"));
      });
    });
  }

  function bindScrollTop() {
    if (!scrollTopButton) {
      return;
    }
    function updateVisibility() {
      var shouldShow = window.scrollY > 520;

      scrollTopButton.classList.toggle("is-visible", shouldShow);
    }
    scrollTopButton.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "auto" });
    });
    window.addEventListener("scroll", updateVisibility, { passive: true });
    window.addEventListener("resize", updateVisibility);
    updateVisibility();
  }

  bindLandingRibbonControls();
  bindNavigation();
  bindProducts();
  bindApplicationFilters();
  bindRoutePlanner();
  bindDocsChecklist();
  bindScrollTop();
  applyLanguage(currentLanguage);
  Array.prototype.slice.call(document.querySelectorAll(".landing-orbit")).forEach(function (container) {
    positionMap(container, Array.prototype.slice.call(container.querySelectorAll(".orbit-node")), { offset: -0.4, xFactor: 0.38, yFactor: 0.22, minX: 210, minY: 92 });
  });
  positionMap(miniMap, miniNodes, { offset: 0.3, xFactor: 0.33, yFactor: 0.25, minX: 130, minY: 70 });
  window.addEventListener("message", event => {
    if (event.source === window.parent && ["es", "en"].includes(event.data)) {
      applyLanguage(event.data);
    }
  });
}());
