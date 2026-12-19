(() => {
  "use strict";

  const projects = document.getElementById("proyectos");
  const dialog = document.getElementById("case-view");
  const content = dialog.querySelector(".case-content");
  const controls = dialog.querySelector(".case-controls");
  const heading = document.getElementById("case-title");
  const english = () => document.documentElement.lang === "en";
  const t = pair => pair.split("|")[english() ? 1 : 0] ?? pair;
  const money = value => new Intl.NumberFormat(english() ? "en-IE" : "es-ES", {
    style: "currency", currency: "EUR", minimumFractionDigits: 2
  }).format(value);
  let project, opener, state, history, stage, actions;

  function revealProject() {
    const target = document.getElementById(location.hash.slice(1));
    if (!target || !projects.contains(target)) return;
    const group = target.closest(".case-group");
    if (group && !group.open) {
      group.open = true;
      target.scrollIntoView({ behavior: "instant" });
    }
  }

  projects.querySelectorAll(".case-group").forEach(group => {
    group.open = false;
  });
  revealProject();
  window.addEventListener("hashchange", revealProject);
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", () => {
      if (link.hash === location.hash) revealProject();
    });
  });

  if (typeof dialog.showModal !== "function") return;

  // Each image is a crop from a validation run. Original UI text stays in Spanish.
  const tours = {
    sincronizacion: [
      ["clientes-envio", 856, 222,
        "Comercial solicita el alta|Sales requests registration",
        "Desde la cuenta se envían el nombre y el teléfono. Salesforce conserva una copia de esos datos y un identificador de operación antes de procesar el envío en segundo plano.|Sales sends the account name and phone number. Salesforce keeps a snapshot and an operation ID before processing the request in the background.",
        "Acción de envío de los datos de la cuenta al sistema externo.|Action to send account data to the external system."],
      ["clientes-incertidumbre", 799, 348,
        "Se pierde la respuesta|The reply goes missing",
        "Un error 502 deja el resultado en duda. El destino podría haber guardado el cliente. Operaciones elige consultar el resultado antes de repetir el envío.|A 502 error leaves the outcome uncertain. The destination may already have saved the customer. Operations checks the result before attempting another send.",
        "Resultado desconocido tras un envío, con opciones de consulta y recuperación.|Unknown outcome after one send, with lookup and recovery options."],
      ["clientes-recibo", 960, 433,
        "El recibo confirma el alta|The receipt confirms registration",
        "La consulta devuelve APLICADA. La API ya había guardado el cambio y su recibo. Salesforce recupera el resultado con un solo envío. Leer un recibo antiguo deja intactos los cambios posteriores.|The lookup returns APPLIED. The API had saved the change and its receipt. Salesforce recovers the outcome after a single send. Reading an old receipt leaves later changes intact.",
        "El historial pasa del error 502 al recibo 200. Sigue constando un único envío.|The history goes from a 502 error to a 200 receipt. Only one send is recorded."],
      ["clientes-reenvio", 960, 521,
        "Otro caso · el envío nunca llegó|Another case · the request never arrived",
        "En este ensayo distinto, la consulta devuelve 404. La recuperación comprueba de nuevo que falta el recibo y reenvía la copia original con el mismo identificador. El segundo envío obtiene confirmación.|In this separate test, the lookup returns 404. Recovery checks again for the missing receipt and resends the original snapshot with the same ID. The second send is confirmed.",
        "Dos consultas sin recibo y dos envíos registrados. El reenvío acaba en éxito.|Two unsuccessful receipt lookups and two sends. The second send succeeds."]
    ],
    tarifas: [
      ["tarifas-proveedor", 384, 255,
        "Falla una consulta nueva|A new lookup fails",
        "El comercial intenta obtener un precio para un kit de conexión. El proveedor simulado no responde. La consulta fallida no sustituye la tarifa guardada.|Sales tries to get a price for a connection kit. The simulated supplier is offline. The failed lookup leaves the saved price untouched.",
        "Consulta del kit con aviso de proveedor no disponible.|Kit lookup showing a supplier unavailable message."],
      ["tarifas-historial", 995, 201,
        "El histórico sigue disponible|History remains available",
        "El detalle recupera las tres unidades a 19,90 € y el total de 59,70 € sin llamar al proveedor. Son los importes originales. Hay que comprobar la vigencia antes de hacer otra oferta.|The saved details show three units at €19.90 and a total of €59.70 without calling the supplier. These are the original amounts. Validity needs checking before making another offer.",
        "Detalle histórico con cantidad, precio, total, caducidad y vigencia pendiente de verificar.|Saved quantity, price, total and expiry date, with validity pending verification."]
    ],
    compras: [
      ["compras-pedido", 1140, 126,
        "Compras fija el acuerdo|Purchasing sets the terms",
        "Diez unidades a 12,50 € suman 125 €. La vista de conciliación ya recoge documentos parciales y señala una diferencia. Los recortes muestran ensayos equivalentes con facturas ficticias.|Ten units at €12.50 total €125. The matching view already includes partial documents and flags one difference. The crops show equivalent test runs with fictional invoices.",
        "Pedido de 125 € con cantidades pendientes y una diferencia de precio.|€125 order with outstanding quantities and one price difference."],
      ["compras-recepcion", 870, 123,
        "Recepción registra seis unidades|Receiving records six units",
        "De las diez unidades pedidas, han llegado seis y se han facturado seis. Quedan cuatro por recibir. La aplicación suma los documentos por línea de pedido.|Six of the ten units ordered have arrived and six have been invoiced. Four have yet to arrive. The application totals documents by order line.",
        "Diez unidades pedidas, seis recibidas, seis facturadas y cuatro pendientes de recibir.|Ten ordered, six received, six invoiced and four still to receive."],
      ["compras-precios", 707, 234,
        "Dos unidades cuestan más|Two units cost more",
        "Una factura de cuatro unidades respeta el precio. En la otra, dos unidades a 13 € suman 26 € frente a los 25 € previstos. Administración tiene que revisar ese euro de diferencia.|One invoice for four units matches the agreed price. On the other, two units at €13 cost €26 against an expected €25. Administration must review the €1 difference.",
        "Dos líneas facturadas con diferencias de 1 € y 0 € respectivamente.|Two invoice lines showing differences of €1 and €0 respectively."],
      ["compras-justificacion", 585, 112,
        "Se justifica el precio, pero faltan unidades|The price is justified, but units are missing",
        "Administración acepta el precio excepcional por suministro urgente. Los importes originales se conservan. Si Compras intenta cerrar ahora, el sistema lo impide porque faltan cuatro unidades.|Administration accepts the exceptional price for urgent supply. Original amounts are preserved. Closure is blocked because four units are still outstanding.",
        "Diferencia aceptada con justificación y acceso a los documentos de origen.|Difference accepted with a reason and a link to the source documents."],
      ["compras-revision", 1082, 225,
        "Una nueva recepción obliga a revisar|A new receipt requires review",
        "En esta prueba, el total recibido pasa de seis a siete. Cambia la información en la que se basó la decisión. Aunque se completen las cantidades, el cierre seguirá bloqueado hasta revisar y justificar de nuevo la diferencia.|In this test, the received total rises from six to seven. The facts behind the decision have changed. Even after all quantities match, closure remains blocked until the difference is reviewed and justified again.",
        "El sistema compara las cantidades con las de la aceptación anterior y conserva su historial.|The system compares quantities with those at the previous acceptance and retains its history."],
      ["compras-cierre", 1083, 580,
        "Compras confirma el cierre|Purchasing confirms closure",
        "El ensayo de cierre registra diez unidades pedidas, recibidas y facturadas. Tras renovar la justificación, Compras confirma el cierre. Los 126 € facturados y los 125 € acordados quedan en el historial de solo lectura.|The closure test records ten units ordered, received and invoiced. After the difference is justified again, Purchasing confirms closure. The €126 invoiced and €125 agreed remain in the read-only history.",
        "Pedido cerrado con cantidades iguales y aceptación de precio vigente.|Closed order with equal quantities and a current price acceptance."]
    ]
  };

  const previews = {
    intuitiva: "Elige la aplicación y el producto en la guía o abre la ficha de una batería.|Choose an application and product in the guide or open a battery specification.",
    base: "Usa el mapa orbital para ir al catálogo y compara las familias de productos.|Use the orbital map to reach the catalogue and compare product families.",
    reimaginada: "Abre Sistemas o Aplicaciones desde el mapa y prueba los filtros de la página.|Open Systems or Applications from the map and try the page filters."
  };

  function element(tag, label, className) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (label) node.textContent = t(label);
    return node;
  }

  function button(label, click, primary = false) {
    const node = element("button", label, primary ? "btn btn-primary" : "btn btn-ghost");
    node.type = "button";
    node.addEventListener("click", click);
    return node;
  }

  function explain(title, description) {
    stage.append(element("h4", title), element("p", description));
  }

  function metrics(...pairs) {
    const list = element("dl", "", "metrics");
    for (const [label, value] of pairs) {
      const item = element("div");
      item.append(element("dt", label), element("dd", String(value)));
      list.append(item);
    }
    stage.append(list);
  }

  function advance(changes = {}) {
    history.push({ ...state });
    state = { ...state, step: state.step + 1, ...changes };
    render();
  }

  function action(label, changes, primary = true) {
    actions.append(button(label, () => advance(changes), primary));
  }

  function field(key, label, initial, options) {
    const input = element(options ? "select" : "input");
    const wrapper = element("label", label, "case-field");
    if (options) {
      options.forEach((value, index) => input.add(new Option(t(value), String(index))));
    } else {
      input.inputMode = "decimal";
      input.autocomplete = "off";
      input.maxLength = 12;
    }
    input.id = "case-" + key;
    state[key] ??= String(initial);
    input.value = state[key];
    input.addEventListener("input", () => {
      state[key] = input.value;
      clearError();
    });
    wrapper.append(input);
    stage.append(wrapper);
    return input;
  }

  function clearError() {
    stage.querySelectorAll('[aria-invalid="true"]').forEach(input => {
      input.removeAttribute("aria-invalid");
      input.removeAttribute("aria-describedby");
    });
    stage.querySelector(".case-error")?.remove();
  }

  function invalid(input, label, focus = true) {
    clearError();
    const warning = element("p", label, "case-error");
    warning.dataset.message = label;
    warning.id = "case-error";
    warning.setAttribute("role", "alert");
    input.setAttribute("aria-invalid", "true");
    input.setAttribute("aria-describedby", warning.id);
    input.parentElement.after(warning);
    if (focus) input.focus();
  }

  function tour(steps) {
    const [file, width, height, title, copy, alt] = steps[state.step];
    explain(title, copy);
    const photo = element("img");
    photo.width = width;
    photo.height = height;
    photo.alt = t(alt);
    photo.decoding = "async";
    photo.src = "assets/casos/" + file + ".webp";
    const zoom = button("", () => {
      const expanded = zoom.classList.toggle("zoomed");
      zoom.setAttribute("aria-pressed", String(expanded));
      zoom.lastChild.textContent = t(expanded ? "Ajustar captura|Fit screenshot" : "Ampliar captura|Enlarge screenshot");
    });
    zoom.className = "case-image";
    zoom.style.setProperty("--image-width", width + "px");
    zoom.setAttribute("aria-pressed", "false");
    zoom.append(photo, element("span", "Ampliar captura|Enlarge screenshot"));
    stage.append(zoom);
    if (state.step + 1 < steps.length) action("Siguiente|Next");
  }

  function preview() {
    const frame = element("iframe");
    frame.title = heading.textContent;
    frame.sandbox = "allow-scripts";
    frame.referrerPolicy = "no-referrer";
    frame.src = "vistas/" + project + "/index.html?lang=" + document.documentElement.lang;
    stage.append(element("p", previews[project]), frame);
  }

  function quote() {
    const total = money(250 - 2 * Number(state.discount));
    if (state.step === 0) {
      explain("Prepara el presupuesto|Prepare the quote",
        "La oportunidad incluye dos unidades a 100 € y otra a 50 €. El descuento solo afecta a las dos primeras. Prueba con un 10 %.|The opportunity includes two units at €100 and one at €50. Only the first two are discounted. Try 10%.");
      const input = field("discount", "Descuento (%)|Discount (%)", 10);
      const reason = field("reason", "Justificación|Reason", 0, ["Sin motivo|No reason", "Acuerdo por volumen|Volume agreement"]);
      actions.append(button("Calcular presupuesto|Calculate quote", () => {
        const value = input.value.trim().replace(",", ".");
        if (!/^\d+(\.\d{1,2})?$/.test(value) || Number(value) > 20) {
          return invalid(input, "Usa un valor entre 0 y 20 con hasta dos decimales.|Use a value from 0 to 20 with up to two decimals.");
        }
        if (Number(value) > 10 && state.reason === "0") {
          return invalid(reason, "Por encima del 10 % selecciona una justificación.|Choose a reason for discounts above 10%.");
        }
        advance({ discount: value });
      }, true));
      return;
    }
    const applied = state.outcome === "accepted";
    metrics(["Oportunidad|Opportunity", applied ? total : money(250)], ["Presupuesto|Quote", total], ["Descuento|Discount", state.discount + " %"]);
    if (state.step === 1) {
      explain("Borrador independiente|Independent draft", "Modificar el presupuesto deja intactos los productos de la oportunidad. Envía esta versión al responsable.|Editing the quote leaves the opportunity products intact. Send this version to the reviewer.");
      action("Enviar a revisión|Submit for review");
    } else if (state.step === 2) {
      explain("Revisión interna|Internal review", "Otra persona verifica las líneas y aprueba las condiciones por ajustarse a la oferta. Durante la revisión se bloquea la edición.|A different person checks the lines and approves the terms because they match the offer. Editing is locked during review.");
      action("Aprobar como responsable|Approve as reviewer");
    } else if (state.step === 3) {
      explain("Aprobado · respuesta del cliente pendiente|Approved · awaiting customer decision", "El comercial compara las líneas antes de confirmar. Elige la respuesta ficticia que quedará registrada como motivo. Aceptar y aplicar es una única operación.|Sales checks the lines before confirming. Choose the fictional response to record as the reason. Acceptance and application are one operation.");
      action("Aceptar y aplicar|Accept and apply", { outcome: "accepted" });
      action("Registrar no aceptación|Record non-acceptance", { outcome: "declined" }, false);
    } else if (applied) {
      explain("Condiciones aplicadas|Terms applied", "El historial conserva la aprobación, la aceptación y ambos importes. La oportunidad adopta los productos y descuentos aprobados y mantiene su etapa.|History records approval, acceptance and both amounts. The opportunity takes the approved products and discounts and keeps its stage.");
      metrics(["Antes|Before", money(250)], ["Después|After", total]);
    } else {
      explain("Propuesta no aceptada|Quote declined", "La aprobación interna se conserva. La oportunidad mantiene sus líneas originales y los 250 €.|Internal approval stays on record. The original opportunity lines and €250 amount remain intact.");
    }
  }

  function sla() {
    const clock = minutes => "20:" + (35 + minutes);
    const paused = Number(state.pause ?? 3);
    const due = 10 + (state.step >= 2 ? paused : 0);
    const late = state.outcome === "late";
    const times = [0, 2, 2 + paused, due + Number(late), due + 1];
    const elapsed = times[state.step] - (state.step >= 2 ? paused : 0);
    metrics(["Hora UTC|UTC time", clock(times[state.step])], ["Consumo|Time used", elapsed + " min"], ["Objetivo|Target", clock(due)]);
    if (!state.step) {
      explain("Se abre la incidencia|Case opened", "El ejemplo simplifica el calendario a diez minutos laborables seguidos. En el ensayo, el agente dio la primera respuesta antes de pausar la resolución.|This example uses ten consecutive working minutes. In the test, the agent sent the first response before pausing resolution.");
      action("Responder y pausar a las 20:37|Respond and pause at 20:37");
    } else if (state.step === 1) {
      explain("Resolución en pausa|Resolution paused", "Quedan ocho minutos de trabajo. Elige cuánto dura la pausa. El ensayo documentado excluyó tres minutos.|Eight working minutes remain. Choose a pause length. The documented test excluded three minutes.");
      field("pause", "Minutos en pausa|Minutes on hold", 3, Array.from({ length: 10 }, (_, n) => n + " min"));
      action("Reanudar|Resume");
    } else if (state.step === 2) {
      explain("Vuelve a correr el plazo|The clock resumes",
        "Quedan ocho minutos. El ensayo terminó a tiempo. Prueba el límite o simula un minuto de retraso.|Eight minutes remain. The test finished on time. Try the deadline or simulate a one-minute delay.");
      metrics(["Objetivo inicial|Initial target", "20:45"], ["Pausa excluida|Excluded pause", paused + " min"]);
      action("Resolver en el límite|Resolve at the deadline", { outcome: "onTime" });
      action("Dejar vencer|Let it expire", { outcome: "late" }, false);
    } else if (!late) {
      explain("Resolución puntual|On-time resolution", "Resolver dentro del minuto objetivo cuenta como cumplimiento. Este ejemplo conserva la primera respuesta y el objetivo inicial de las 20:45 UTC.|Resolving within the target minute counts as on time. This example keeps the first response and the initial 20:45 UTC target.");
    } else if (state.step === 3) {
      explain("Alternativa simulada · plazo vencido|Simulated alternative · deadline missed", "La incidencia sigue abierta en el minuto siguiente al objetivo. El detector puede identificar ahora el incumplimiento.|The case is still open in the minute after the target. The detector can now identify a breach.");
      action("Comprobar vencimientos|Check deadlines");
    } else {
      explain("Escalado interno|Internal escalation", "La revisión registra un único escalado de resolución para este ciclo. La primera respuesta se controla por separado.|The check records one resolution escalation for this cycle. First response is tracked separately.");
    }
  }

  function inventory() {
    const stock = state.stock ?? 10;
    const pending = state.pending ?? [];
    const reserved = pending.reduce((sum, units) => sum + units, 0);
    const available = stock - reserved;
    metrics(["Físicas|On hand", stock], ["Reservadas|Reserved", reserved], ["Disponibles|Available", available]);
    explain(state.message ?? "Reserva tres de las diez unidades|Reserve three of the ten units",
      "Cada reserva es independiente. Confirmarla descuenta las unidades físicas. Cancelarla las deja disponibles. Prueba a pedir más unidades de las que quedan.|Each reservation is independent. Confirmation reduces physical stock. Cancellation releases the units. Try requesting more than are left.");
    if (stock > 0) {
      const input = field("units", "Unidades|Units", 3);
      actions.append(button("Reservar|Reserve", () => {
        const units = Number(input.value);
        if (!/^\d+$/.test(input.value.trim()) || units < 1 || units > 1000000) {
          return invalid(input, "Indica un entero entre 1 y 1.000.000.|Enter a whole number between 1 and 1,000,000.");
        }
        if (units > available) return invalid(input, "Stock insuficiente. Se conservan las reservas existentes.|Insufficient stock. Existing reservations are unchanged.");
        advance({ pending: [...pending, units], message: "Reserva activa|Reservation active" });
      }, true));
    }
    pending.forEach((units, index) => {
      const row = element("div", "", "reservation");
      const remaining = pending.filter((_, n) => n !== index);
      row.append(element("strong", t("Reserva |Reservation ") + (index + 1) + " · " + units + t(" ud.| units")),
        button("Confirmar|Confirm", () => advance({ pending: remaining, stock: stock - units, message: "Salida confirmada|Stock issued" })),
        button("Cancelar|Cancel", () => advance({ pending: remaining, message: "Reserva liberada|Reservation released" })));
      stage.append(row);
    });
  }

  function warranty() {
    explain("Garantía de enero a junio|January to June warranty",
      "El equipo toma el caso desde la cola. La garantía comienza el 1 de enero de 2025 y termina el 30 de junio. Prueba los límites o retira la fecha final.|The team takes a case from the queue. Cover starts on 1 January 2025 and ends on 30 June. Test the boundaries or remove the end date.");
    const dates = ["2025-01-01", "2025-06-30", "2025-07-01", "2024-12-31"];
    if (!state.step) {
      field("day", "Fecha de incidencia|Date of fault", 1, dates);
      field("end", "Fin de garantía|End of cover", 0, ["2025-06-30", "Sin fecha|Missing"]);
      action("Evaluar garantía|Assess warranty");
    } else {
      const covered = dates[0] <= dates[state.day] && dates[state.day] <= dates[1];
      metrics(["Incidencia|Fault", dates[state.day]], ["Resultado|Result", state.end === "1" ? "Faltan datos|Missing data" : covered ? "En cobertura|Covered" : "Fuera de cobertura|Not covered"]);
      stage.append(element("p", state.end === "1" ? "Sin fecha de fin, la evaluación queda pendiente de datos.|Without an end date, the assessment is pending data." : "Ambos límites están incluidos. El caso conserva los datos evaluados para que el equipo pueda seguir la resolución.|Both boundaries are inclusive. The case retains the assessed data so the team can track resolution."));
    }
  }

  function renewals() {
    explain("Contratos activos · corte del 1 de mayo|Active contracts · 1 May cut-off",
      "El lote considera el día de corte y los treinta siguientes. Elige el vencimiento de un contrato activo.|The batch includes the cut-off date and the next thirty days. Choose an active contract's expiry date.");
    const dates = ["30 abr|30 Apr", "1 may|1 May", "31 may|31 May", "1 jun|1 Jun"];
    if (!state.step) {
      field("expiry", "Vencimiento|Expiry", 2, dates);
      action("Buscar vencimientos|Check expiry dates");
    } else {
      const offset = [-1, 0, 30, 31][state.expiry];
      const eligible = offset >= 0 && offset <= 30;
      metrics(["Vencimiento|Expiry", dates[state.expiry]], ["Seguimientos|Follow-ups", Number(eligible)]);
      stage.append(element("p", !eligible ? "El contrato queda fuera del intervalo.|The contract falls outside the window." : state.step === 1 ?
        "El titular del contrato recibe un seguimiento pendiente.|The contract owner gets a pending follow-up." :
        "Ya existe esa combinación de contrato y fecha. Se conserva el seguimiento y su historial.|That contract and date already exist. The follow-up and history are preserved."));
      if (eligible && state.step === 1) action("Repetir el lote|Run again");
    }
  }

  function hours() {
    if (!state.step) {
      explain("Semana anterior · lunes y martes|Last week · Monday and Tuesday", "Introduce horas en intervalos de 0,25. El martes ya constan dos horas de soporte. Los otros días están vacíos.|Enter hours in 0.25 increments. Tuesday already has two hours of support. The remaining days are empty.");
      const fields = [field("service", "Lunes · Soporte|Monday · Support", 3), field("sales", "Lunes · Ventas|Monday · Sales", 4.5)];
      actions.append(button("Validar semana|Validate week", () => {
        const values = fields.map(input => input.value.trim().replace(",", "."));
        const bad = values.findIndex(v => v && (!/^\d+(\.\d{1,2})?$/.test(v) || !Number.isInteger(Number(v) * 4)));
        if (bad >= 0) return invalid(fields[bad], "Usa cuartos de hora o deja la celda vacía.|Use quarter hours or leave the cell blank.");
        const [service, sales] = values.map(Number);
        if (service + sales > 24) return invalid(fields[1], "El total del lunes supera 24 horas.|Monday's total exceeds 24 hours.");
        advance({ service, sales });
      }, true));
    } else {
      explain("Coordinación · solo lectura|Coordination · read only", "El miembro edita su semana. Coordinación ve los totales de su ámbito y no puede modificarlos.|Staff edit their own week. Coordinators see read-only totals within their scope.");
      metrics(["Soporte|Support", state.service + 2 + " h"], ["Ventas|Sales", state.sales + " h"], ["Semana|Week", state.service + state.sales + 2 + " h"]);
    }
  }

  function catalogue() {
    explain("Catálogo de ejemplo · API|Sample catalogue · API", "Se comparan dos archivos ficticios con el catálogo inicialmente vacío. No se suben archivos.|Compare two fictional files against an initially empty catalogue. No files are uploaded.");
    if (!state.step) {
      field("file", "Segunda referencia del CSV|Second SKU in CSV", 1, ["KIT-VERDE", "kit-azul"]);
      stage.append(element("p", "La primera referencia es KIT-AZUL.|The first SKU is KIT-AZUL."));
      action("Comprobar archivo|Check file");
    } else {
      const rows = ["KIT-AZUL,Kit A,12.50,3", (state.file === "1" ? "kit-azul" : "KIT-VERDE") + ",Kit B,9.00,2"];
      const skus = rows.map(row => row.split(",")[0].trim().toUpperCase());
      const duplicate = new Set(skus).size !== rows.length;
      stage.append(element("pre", "sku,nombre,precio_eur,stock\n" + rows.join("\n")));
      metrics(["Productos guardados|Products saved", duplicate ? 0 : rows.length]);
      stage.append(element("p", duplicate ?
        "La tercera fila repite el SKU de la segunda al convertirlo a mayúsculas. Se rechaza el archivo completo.|Row three repeats the SKU from row two after uppercasing. The entire file is rejected." :
        "Las dos filas se confirman juntas. Reenviar el mismo archivo recupera este resultado sin duplicarlas.|Both rows commit together. Sending the identical file again retrieves this result without duplicates."));
    }
  }

  function requests() {
    const steps = [
      ["Borrador de material|Equipment draft", "El solicitante puede modificar su petición de material o cancelarla.|The requester can edit or cancel their equipment request."],
      ["Pendiente de revisión|Pending review", "El servidor asigna al responsable de material. Solo ese revisor puede decidir. El solicitante aún puede cancelar.|The server assigns the equipment reviewer. Only this reviewer can decide. The requester can still cancel."]
    ];
    if (state.result) {
      explain(state.result, "La decisión es definitiva. El historial conserva los pasos y el actor de cada acción.|The decision is final. History preserves each step and who performed it.");
      stage.append(element("p", [t(steps[0][0]), history.length === 2 ? t(steps[1][0]) : "", t(state.result)].filter(Boolean).join(" → ")));
    } else {
      explain(...steps[state.step]);
      if (!state.step) action("Enviar al responsable|Submit to reviewer");
      else {
        action("Aprobar|Approve", { result: "Aprobada por el revisor|Approved by reviewer" });
        action("Rechazar por falta de presupuesto|Reject due to insufficient budget", { result: "Rechazada · presupuesto insuficiente|Rejected · insufficient budget" }, false);
      }
      action("Cancelar como solicitante|Cancel as requester", { result: "Cancelada por el solicitante|Cancelled by requester" }, false);
    }
  }

  const sequences = {
    leads: [
      ["Clasificación y reparto|Classification and routing", "Operación procesa un lead con territorio y especialidad válidos. La regla encuentra una cola con comerciales habilitados.|Operations processes a lead with a valid territory and specialism. The rule finds a queue with eligible sales staff.", "Aceptar como comercial|Accept as sales rep"],
      ["Asignación aceptada|Assignment accepted", "El comercial registra una llamada completada y acuerda la fecha de la próxima actuación.|The sales rep logs a completed call and schedules the next action.", "Registrar llamada|Log call"],
      ["Seguimiento vencido|Follow-up overdue", "Llega la revisión diaria y la fecha ya ha pasado. Supervisión ve el retraso y la llamada original. El responsable elige un destino elegible por ausencia del comercial.|The daily review finds that the date has passed. Supervisors see the delay and original call. A manager selects an eligible replacement because the rep is away.", "Reasignar por ausencia|Reassign due to absence"],
      ["Nueva aceptación pendiente|New acceptance required", "La tarea conserva su autor y queda constancia del motivo del cambio. La persona que recibe el lead debe aceptarlo y registrar su propia actuación.|The task retains its author and the reason for reassignment is recorded. The recipient must accept the lead and log a new action."]
    ],
    eventos: [
      ["Pedido recibido|Order received", "La API autentica el envío y guarda el evento antes de entregarlo al trabajador.|The API authenticates the request and stores the event before the worker handles it.", "Intentar entrega|Attempt delivery"],
      ["El recibo no llega|Missing receipt", "El receptor confirma la preparación ficticia en su base de datos. Se pierde la respuesta y el trabajador registra el intento fallido.|The receiver commits the fictional preparation in its database. The reply is lost and the worker logs a failed attempt.", "Reintentar el mismo evento|Retry the same event"],
      ["Dos intentos · una preparación|Two attempts · one preparation", "Este receptor reconoce el evento repetido y devuelve el recibo sin preparar otro pedido. La garantía se limita a su propia transacción.|This receiver recognises the repeated event and returns the receipt without preparing a second order. This guarantee is limited to its own transaction."]
    ],
    documentos: [
      ["Documento privado|Private document", "La guía de montaje nace privada. El propietario concede acceso de edición a una persona y de lectura a otra.|The assembly guide starts private. The owner gives one person edit access and another read access.", "Compartir como propietario|Share as owner"],
      ["Revisión nueva|New revision", "El editor añade un plano actualizado con el motivo del cambio. El historial conserva las dos revisiones.|The editor adds an updated drawing with a reason for the change. Both revisions remain in history.", "Probar un cambio desactualizado|Try an outdated change"],
      ["Conflicto de versión|Version conflict", "El cambio partía de la primera revisión. El sistema lo detiene y pide consultar la versión vigente.|The change was based on the first revision. The system stops it and asks for a review of the current version.", "Consultar como lector|View as reader"],
      ["Historial disponible|History available", "El lector puede descargar el archivo exacto de la primera revisión. Esa descarga deja la segunda como vigente. Solo el propietario gestiona permisos.|The reader can download the exact file from the first revision. That download leaves the second revision current. Only the owner manages permissions."]
    ]
  };

  const examples = {
    presupuestos: quote, incidencias: sla, inventario: inventory, posventa: warranty,
    renovaciones: renewals, dedicacion: hours, importacion: catalogue, solicitudes: requests
  };

  function restart() {
    state = { step: 0 };
    history = [];
    render();
  }

  function render(focus = true) {
    const tourSteps = tours[project];
    const sequence = sequences[project];
    const isPreview = Boolean(previews[project]);
    const total = tourSteps?.length || sequence?.length;
    const mode = isPreview ? "Vista aislada · Sin formularios, correo ni servidor PHP|Isolated preview · No forms, email or PHP server" :
      tourSteps ? "Capturas reales de pruebas|Actual test screenshots" :
      sequence ? "Caso guiado · Datos ficticios|Guided case · Fictional data" :
      "Ejemplo local simplificado · Sin conexión a los sistemas originales|Simplified local example · No connection to the original systems";
    const label = t(mode) + (total ? " · " + (state.step + 1) + " / " + total : "");
    heading.textContent = document.getElementById(project).querySelector("h4").textContent;
    const currentFrame = content.querySelector("iframe");
    if (!focus && isPreview && currentFrame) {
      stage.firstChild.textContent = label;
      stage.setAttribute("aria-label", label);
      currentFrame.previousElementSibling.textContent = t(previews[project]);
      currentFrame.title = heading.textContent;
      // Sandboxed previews have an opaque origin. Only the language code is sent.
      currentFrame.contentWindow.postMessage(document.documentElement.lang, "*");
      actions.firstChild.textContent = t("Volver al proyecto|Back to project");
      return;
    }
    dialog.classList.toggle("preview", isPreview);
    stage = element("div", "", "case-stage");
    actions = element("div", "", "case-actions");
    stage.append(element("p", label, "case-mode"));
    stage.tabIndex = -1;
    stage.setAttribute("role", "group");
    stage.setAttribute("aria-label", label);
    controls.replaceChildren();
    if (isPreview) preview();
    else if (tourSteps) tour(tourSteps);
    else if (sequence) {
      const [title, copy, next] = sequence[state.step];
      explain(title, copy);
      if (next) action(next);
    } else examples[project]();

    if (history.length) {
      controls.append(button("Anterior|Previous", () => {
        state = history.pop();
        render();
      }));
    }
    if (!isPreview) controls.append(button("Reiniciar|Reset", restart));
    if (!actions.childElementCount) {
      actions.append(button("Volver al proyecto|Back to project", () => dialog.close(), true));
    }
    controls.append(actions);
    content.replaceChildren(stage);
    content.scrollTop = 0;
    if (focus && dialog.open) stage.focus({ preventScroll: true });
  }

  function labelFor(id) {
    if (previews[id]) return "Explorar interfaz|Explore interface";
    if (tours[id]) return "Ver funcionamiento|View walkthrough";
    if (sequences[id]) return "Ver caso práctico|Explore case";
    return "Probar ejemplo|Try example";
  }

  for (const id of Object.keys({ ...tours, ...sequences, ...examples, ...previews })) {
    const card = document.getElementById(id);
    const launch = button(labelFor(id), () => {
      opener = launch;
      project = id;
      restart();
      dialog.showModal();
      stage.focus({ preventScroll: true });
    }, true);
    launch.dataset.case = id;
    launch.setAttribute("aria-haspopup", "dialog");
    launch.setAttribute("aria-describedby", card.getAttribute("aria-labelledby"));
    card.querySelector(".project-actions").prepend(launch);
  }

  document.addEventListener("portfolio-language", () => {
    projects.querySelectorAll("[data-case]").forEach(node => {
      node.textContent = t(labelFor(node.dataset.case));
    });
    if (dialog.open) {
      const fieldId = stage.querySelector('[aria-invalid="true"]')?.id;
      const error = stage.querySelector(".case-error")?.dataset.message;
      render(false);
      if (fieldId && error) invalid(document.getElementById(fieldId), error, false);
    }
  });
  document.getElementById("case-close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("close", () => {
    if (dialog.open) return;
    content.replaceChildren();
    controls.replaceChildren();
    opener.focus({ preventScroll: true });
  });
})();
