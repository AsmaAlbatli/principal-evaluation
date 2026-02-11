/**
 * princ_eval_criteria_help.js
 * ---------------------------
 * Ø¥Ø¯Ø§Ø±Ø© Ù…ÙˆØ¯Ù„ "ØªÙØ³ÙŠØ± Ø§Ù„Ø¹Ù†ØµØ±" ÙÙŠ Ù†Ù…ÙˆØ°Ø¬ ØªÙ‚ÙŠÙŠÙ… Ù…Ø¯ÙŠØ± Ø§Ù„Ù…Ø¯Ø±Ø³Ø©ØŒ
 * Ù…Ø¹ Ø¹Ø±Ø¶ Ø³Ù„Ø§Ù„Ù… Ø§Ù„ØªÙ‚Ø¯ÙŠØ± Ø§Ù„Ø®Ø§ØµØ© Ø¨ÙƒÙ„ Ø¹Ù†ØµØ± (1â€“5).
 *
 * ÙŠØ¹ØªÙ…Ø¯ Ø¹Ù„Ù‰ Ù…ØªØºÙŠØ±Ø§Øª Ø¹Ø§Ù…Ø© ÙŠØªÙ… ØªØ¹Ø¨Ø¦ØªÙ‡Ø§ ÙÙŠ princ_eval.php:
 *  - PRINCIPAL_CRITERIA_EXPL     : { id: explanation }
 *  - PRINCIPAL_CRITERIA_SCALES   : { id: {1:desc,...,5:desc} }
 *
 * ÙˆÙŠØªÙˆÙ‚Ø¹ Ø£Ù† ÙŠØªÙ… Ø§Ø³ØªØ¯Ø¹Ø§Ø¡ Ø§Ù„Ø¯Ø§Ù„Ø©:
 *  - openCriterionHelp(crit)
 *    Ø­ÙŠØ« crit ÙƒØ§Ø¦Ù† ÙŠØ­ØªÙˆÙŠ Ø¹Ù„Ù‰: id, text, weight, (Ø§Ø®ØªÙŠØ§Ø±ÙŠÙ‹Ø§ explanation)
 */

/** ØªØ³Ù…ÙŠØ§Øª Ø¹Ø§Ù…Ø© Ù„Ù„Ø¯Ø±Ø¬Ø§Øª (Ø§Ù„Ø¹Ù…ÙˆØ¯ Ø§Ù„Ø«Ø§Ù†ÙŠ ÙÙŠ Ø³Ù„Ù… Ø§Ù„ØªÙ‚Ø¯ÙŠØ±) */
const PRINCIPAL_SCALE_LABELS = {
  5: "مثالي",
  4: "تخطى التوقعات",
  3: "وافق التوقعات",
  2: "بحاجة إلى تطوير",
  1: "غير مرضي"
};

/** Ø¥Ø±Ø¬Ø§Ø¹ Ø³Ù„Ù… Ø§Ù„ØªÙ‚Ø¯ÙŠØ± Ù…Ù† Ø§Ù„Ù…ØªØºÙŠØ± Ø§Ù„Ø¹Ø§Ù… PRINCIPAL_CRITERIA_SCALES Ø­Ø³Ø¨ Ø±Ù‚Ù… Ø§Ù„Ø¹Ù†ØµØ± */
function getScaleForCriterionFromGlobals(critId) {
  if (typeof PRINCIPAL_CRITERIA_SCALES !== "object" || PRINCIPAL_CRITERIA_SCALES === null) {
    return null;
  }
  return (
    PRINCIPAL_CRITERIA_SCALES[String(critId)] ||
    PRINCIPAL_CRITERIA_SCALES[critId] ||
    null
  );
}

/** ØªÙˆÙ„ÙŠØ¯ Ø¬Ø¯ÙˆÙ„ Ø³Ù„Ø§Ù„Ù… Ø§Ù„ØªÙ‚Ø¯ÙŠØ± Ø§Ù„Ø®Ø§ØµØ© Ø¨Ø§Ù„Ø¹Ù†ØµØ± Ø¯Ø§Ø®Ù„ #critHelpScaleContainer */
function renderCriterionScaleFor(crit) {
  const container = document.getElementById("critHelpScaleContainer");
  if (!container) return;

  if (!crit || typeof crit.id === "undefined") {
    container.innerHTML = "";
    return;
  }

  const scale = getScaleForCriterionFromGlobals(crit.id);
  if (!scale) {
    container.innerHTML = "";
    return;
  }

  const SCALE_ROW_BG = {
    5: "#d1fae5", // Ø£Ø®Ø¶Ø± ÙØ§ØªØ­
    4: "#e5f9e9",
    3: "#fef9c3",
    2: "#fee4c7",
    1: "#fee2e2"  // Ø£Ø­Ù…Ø± ÙØ§ØªØ­
  };

  const critName = crit && crit.text ? String(crit.text) : "";

  let html = `
    <div class="mb-2 d-flex justify-content-between align-items-center flex-wrap gap-2">
      <h6 class="mb-0 fw-bold">
        سلالم التقدير للعنصر
        <span class="text-primary">(${critName})</span>
      </h6>
      <span class="badge bg-light text-dark small">
        الدرجات من 1 (أدنى أداء) إلى 5 (أعلى أداء)
      </span>
    </div>
    <div class="table-responsive">
      <table class="table table-sm table-bordered align-middle mb-0">
        <thead class="table-light">
          <tr class="text-center">
            <th style="width: 10%;">الدرجة</th>
            <th style="width: 20%;">الوصف العام</th>
            <th>وصف الأداء لهذا العنصر</th>
          </tr>
        </thead>
        <tbody>
  `;

  [5, 4, 3, 2, 1].forEach((val) => {
    const desc =
      scale[val] ||
      scale[String(val)] ||
      "";
    const label = PRINCIPAL_SCALE_LABELS[val] || "";
    const bgColor = SCALE_ROW_BG[val] || "";
    const rowClass = `scale-row-${val}`;
    const rowStyle = bgColor ? ` style="background-color: ${bgColor};"` : "";

    html += `
      <tr class="${rowClass}"${rowStyle}>
        <td class="text-center fw-bold">${val}</td>
        <td class="text-center">${label}</td>
        <td class="text-wrap">${desc}</td>
      </tr>
    `;
  });

  html += `
        </tbody>
      </table>
    </div>
  `;

  container.innerHTML = html;
}

/**
 * ÙØªØ­ Ù…ÙˆØ¯Ù„ ØªÙØ³ÙŠØ± Ø§Ù„Ø¹Ù†ØµØ±:
 *  - Ø§Ø³Ù… Ø§Ù„Ø¹Ù†ØµØ± ÙÙŠ Ø´Ø±ÙŠØ· Ø§Ù„Ø¹Ù†ÙˆØ§Ù† (ÙŠÙ…ÙŠÙ†)
 *  - Ø§Ù„ÙˆØ²Ù† Ø§Ù„Ù†Ø³Ø¨ÙŠ ÙÙŠ Ø´Ø±ÙŠØ· Ø§Ù„Ø¹Ù†ÙˆØ§Ù† (ÙŠØ³Ø§Ø±)
 *  - Ø§Ù„ØªÙØ³ÙŠØ± ÙÙŠ Ø¬Ø³Ù… Ø§Ù„Ù…ÙˆØ¯Ù„
 *  - Ø³Ù„Ø§Ù„Ù… Ø§Ù„ØªÙ‚Ø¯ÙŠØ± Ø§Ù„Ø®Ø§ØµØ© Ø¨Ù‡Ø°Ø§ Ø§Ù„Ø¹Ù†ØµØ± ØªØ­Øª Ø§Ù„ØªÙØ³ÙŠØ±
 */
function openCriterionHelp(crit) {
  const backdrop       = document.getElementById("critHelpBackdrop");
  const titleNameEl    = document.getElementById("critHelpTitleName");
  const weightHeaderEl = document.getElementById("critHelpWeightHeader");
  const explEl         = document.getElementById("critHelpExplanation");

  if (!backdrop || !titleNameEl || !weightHeaderEl || !explEl) {
    console.warn("عناصر مودل تفسير العنصر غير مكتملة في الصفحة.");
    return;
  }

  // Ø§Ø³Ù… Ø§Ù„Ø¹Ù†ØµØ± ÙÙŠ Ø´Ø±ÙŠØ· Ø§Ù„Ø¹Ù†ÙˆØ§Ù†
  const critText = crit && crit.text ? String(crit.text) : "";
  titleNameEl.textContent = critText || "عنصر غير محدد";

  // Ø§Ù„ÙˆØ²Ù† Ø§Ù„Ù†Ø³Ø¨ÙŠ ÙÙŠ Ø´Ø±ÙŠØ· Ø§Ù„Ø¹Ù†ÙˆØ§Ù†
  if (crit && typeof crit.weight !== "undefined" && crit.weight !== null && crit.weight !== "") {
    weightHeaderEl.textContent = `${crit.weight} درجة`;
  } else {
    weightHeaderEl.textContent = "-";
  }

  // Ø§Ù„ØªÙØ³ÙŠØ±: Ø¥Ù…Ø§ Ù…Ù† crit.explanation Ø£Ùˆ Ù…Ù† PRINCIPAL_CRITERIA_EXPL
  let explanation = "";
  const idNum = crit && typeof crit.id !== "undefined" ? crit.id : null;
  const asStringKey = idNum !== null ? String(idNum) : null;

  if (crit && crit.explanation) {
    explanation = crit.explanation;
  } else if (typeof PRINCIPAL_CRITERIA_EXPL === "object" && PRINCIPAL_CRITERIA_EXPL !== null) {
    explanation =
      (asStringKey && PRINCIPAL_CRITERIA_EXPL[asStringKey]) ||
      (idNum !== null && PRINCIPAL_CRITERIA_EXPL[idNum]) ||
      "";
  }

  if (!explanation) {
    explanation = "لا يوجد تفسير مفصل مسجل لهذا العنصر حتى الآن.";
  }

  explEl.innerHTML = String(explanation).replace(/\n/g, "<br>");

  // Ø±Ø³Ù… Ø³Ù„Ø§Ù„Ù… Ø§Ù„ØªÙ‚Ø¯ÙŠØ± Ø§Ù„Ø®Ø§ØµØ© Ø¨Ù‡Ø°Ø§ Ø§Ù„Ø¹Ù†ØµØ±
  renderCriterionScaleFor(crit);

  // Ø¥Ø¸Ù‡Ø§Ø± Ø§Ù„Ù…ÙˆØ¯Ù„
  backdrop.style.display = "flex";
}

/** Ø¥ØºÙ„Ø§Ù‚ Ø§Ù„Ù…ÙˆØ¯Ù„ */
function closeCriterionHelp() {
  const backdrop = document.getElementById("critHelpBackdrop");
  if (backdrop) {
    backdrop.style.display = "none";
  }
}
