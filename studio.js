const ui = Object.fromEntries(
  `edit|Edit|Éditer|تحرير|Editar|Inhalt
profile|Your CV|Votre CV|سيرتك الذاتية|Tu CV|Dein Lebenslauf
blank|Start fresh|Recommencer|ابدأ من جديد|Empezar de cero|Neu beginnen
templates|Choose a style|Choisir un style|اختر نمطًا|Elige un estilo|Stil wählen
review|ATS review|Vérification ATS|مراجعة ATS|Revisión ATS|ATS-Prüfung
explain|These checks flag common issues. Follow the employer’s file instructions. Screening results vary.|Suivez le format demandé par l’employeur. Ces conseils ne garantissent pas la sélection.|اتبع صيغة الملف المطلوبة من جهة التوظيف. هذه النصائح لا تضمن القبول.|Respeta el formato solicitado. Estas sugerencias no garantizan la selección.|Beachte das geforderte Dateiformat. Die Prüfung garantiert keine Auswahl.
job|Paste a job description|Collez une offre d’emploi|ألصق وصف الوظيفة|Pega la oferta|Stellenanzeige einfügen
terms|Terms to check. Add only genuine skills.|Termes à vérifier. Ajoutez uniquement vos compétences réelles.|مصطلحات للمراجعة. أضف فقط مهاراتك الحقيقية.|Términos a revisar. Añade solo habilidades reales.|Begriffe prüfen. Nur echte Fähigkeiten hinzufügen.
printTip|For a PDF, choose Save as PDF in the print dialog. Select A4 and disable browser headers and footers.|Pour un PDF, choisissez Enregistrer au format PDF, A4, sans en-têtes ni pieds de page du navigateur.|اختر حفظ بصيغة PDF ومقاس A4 وأوقف رؤوس وتذييلات المتصفح.|Elige Guardar como PDF, A4 y desactiva encabezados y pies.|Als PDF speichern, A4 wählen und Kopf- und Fußzeilen ausschalten.
saved|Saved on this device|Enregistré ici|محفوظ على الجهاز|Guardado aquí|Lokal gespeichert
failed|Local save unavailable|Sauvegarde indisponible|تعذر الحفظ|No se pudo guardar|Speichern fehlgeschlagen
sample|Replace the sample details before applying.|Remplacez les exemples avant l’envoi.|استبدل بيانات المثال قبل التقديم.|Sustituye los ejemplos antes de enviar.|Beispieldaten vor Versand ersetzen.
missing|Add or correct|Ajouter ou corriger|أضف أو صحح|Añadir o corregir|Ergänzen oder prüfen
dates|Check missing or reversed dates.|Vérifiez les dates absentes ou inversées.|تحقق من التواريخ الناقصة أو المعكوسة.|Revisa fechas ausentes o invertidas.|Fehlende oder vertauschte Daten prüfen.
impact|Describe an action and its result. Include a number only if you can verify it.|Décrivez une action et son résultat. Ne chiffrez que les résultats vérifiables.|اذكر الإجراء والنتيجة. استخدم أرقامًا يمكنك إثباتها فقط.|Describe una acción y su resultado con cifras verificables.|Beschreibe die Wirkung mit belegbaren Zahlen.
dedup|Remove duplicate skills|Supprimer les doublons|احذف المهارات المكررة|Quitar duplicados|Doppelte Einträge entfernen
clean|Fix spacing and repeated words|Corriger les espaces et répétitions|تصحيح المسافات والتكرار|Corregir espacios y repeticiones|Abstände und Dopplungen korrigieren
short|Shorten your summary to a few sentences.|Résumez votre profil en quelques phrases.|اختصر النبذة إلى بضع جمل.|Acorta el resumen.|Profil kürzen.
classic|Use Classic for a plain, single-column CV.|Utilisez Classic pour un CV sobre sur une colonne.|استخدم Classic لسيرة بسيطة بعمود واحد.|Usa Classic para una sola columna.|Classic für ein schlichtes einspaltiges Layout.
ok|No issues detected by these checks.|Aucun problème détecté par ces contrôles.|لم ترصد هذه الفحوصات مشكلات.|Sin problemas detectados.|Keine Auffälligkeiten erkannt.
new|Clear this draft and start with empty fields?|Effacer ce brouillon et repartir à zéro ?|مسح هذه المسودة والبدء من جديد؟|¿Borrar el borrador?|Entwurf löschen?
plain|Extracted text|Texte extrait|النص المستخرج|Texto extraído|Extrahierter Text
long|Multiple pages|Plusieurs pages|عدة صفحات|Varias páginas|Mehrere Seiten
match|Terms found|Termes présents|مصطلحات موجودة|Términos presentes|Gefundene Begriffe
apply|Apply|Appliquer|تطبيق|Aplicar|Anwenden
contrast|Increase text contrast or size.|Augmentez le contraste ou la taille.|ارفع تباين النص أو حجمه.|Aumenta el contraste o tamaño.|Kontrast oder Größe erhöhen.`
    .split("\n")
    .map((x) => {
      const [key, ...texts] = x.split("|");
      return [key, texts];
    }),
);
const word = (k) =>
  ui[k]?.[["en", "fr", "ar", "es", "de"].indexOf(state.lang)] || T()[k] || k;
const presets = [
  ["Classic", "#192434", "#192434", "Calibri", 11, 1.45],
  ["Petal", "#50293b", "#a22b5f", "Inter", 11, 1.5],
  ["Iris", "#373052", "#69439b", "Georgia", 11.5, 1.4],
  ["Sage", "#1b423a", "#206153", "Open Sans", 11, 1.35],
];
function applyPreset(i) {
  const [, heading, accent, font, fontSize, lineHeight] = presets[i];
  Object.assign(design, {
    font,
    fontSize,
    lineHeight,
    autoFit: true,
    sections: defaultSections(),
  });
  customSections.forEach((c) => (c.style = emptySec()));
  design.palettes.light = {
    ...DEFAULT_PALETTES.light,
    heading,
    accent,
    headBorder: accent,
  };
  renderDesignControls();
  renderCV();
  saveState();
}
presets.forEach(([name, heading, accent, font], i) => {
  const btn = document.createElement("button");
  btn.innerHTML =
    '<i style="color:' + accent + ";font-family:" + font + '">Aa</i>' + name;
  btn.onclick = () => applyPreset(i);
  $("#presets").append(btn);
});
let zoom = 1;
function scalePage() {
  const viewport = $("#viewport"),
    page = $("#page"),
    sheet = $("#sheet");
  const size =
    Math.min(1, (viewport.clientWidth - 28) / page.offsetWidth) * zoom;
  if (size <= 0) return;
  page.style.transform = "scale(" + size + ")";
  sheet.style.width = page.offsetWidth * size + "px";
  sheet.style.height = page.offsetHeight * size + "px";
  $("#scale").textContent = Math.round(size * 100) + "%";
  $("#paper").textContent =
    page.offsetHeight > 1124 ? "A4 · " + word("long") : "A4";
}
$("#minus").onclick = () => {
  zoom = Math.max(0.6, zoom - 0.2);
  scalePage();
};
$("#plus").onclick = () => {
  zoom = Math.min(3, zoom + 0.2);
  scalePage();
};
$("#scale").onclick = () => {
  zoom = 1;
  scalePage();
};
new ResizeObserver(scalePage).observe($("#viewport"));
document.fonts.ready.then(fitToOnePage);
function tab(id) {
  $("#app").dataset.mode = id;
  $$("[data-tab]").forEach((b) =>
    b.setAttribute("aria-pressed", b.dataset.tab === id),
  );
  $$(".panel").forEach((p) => (p.hidden = p.id !== id));
  $("#sidebarScroll").scrollTop = 0;
  fitToOnePage();
}
$$("[data-tab]").forEach((b) => (b.onclick = () => tab(b.dataset.tab)));
matchMedia("(min-width: 900px)").onchange = (e) => {
  if (e.matches && $("#app").dataset.mode === "show") tab("edit");
};
$("#export").onclick = () => $("#options").showModal();
$("#dismiss").onclick = () => $("#options").close();
$("#start").onclick = () => {
  if (!confirm(word("new"))) return;
  applyFields(
    Object.fromEntries(Object.keys(fieldsFromForm()).map((k) => [k, ""])),
  );
  experience = [];
  education = [];
  customSections = [];
  userEdited = true;
  refreshAll();
  saveState();
  $("#f-name").focus();
};
function updateStatus() {
  $("#saveMobile").textContent = $("#saved").textContent =
    window.savedOK === undefined
      ? ""
      : word(window.savedOK ? "saved" : "failed");
}
function translate() {
  $$("[data-word]").forEach((el) => (el.textContent = word(el.dataset.word)));
  $("#langSel").setAttribute("aria-label", T().language);
  $("#newWindowBtn").title = T().open;
  $("#dismiss").setAttribute("aria-label", "×");
  updateStatus();
}
$("#langSel").addEventListener("change", translate);
$$(".block label").forEach((l) => {
  if (l.nextElementSibling?.id) l.htmlFor = l.nextElementSibling.id;
});
function focusIssue(selector) {
  tab("edit");
  const input = $(selector);
  input?.focus();
  input?.scrollIntoView({ block: "center" });
}
const ignore = new Set(
  "the and for with from that this you your our are will have years year work team job role skills experience required looking about must responsibilities their into using les des une dans pour avec sur vous nous notre aux cette est vos poste ans expérience compétences travail équipe recherche und mit der die das für von sie wir para los las con del una عن إلى على التي هذا هذه يجب العمل خبرة سنوات مهارات في من".split(
    " ",
  ),
);
function tokens(s) {
  return (
    s
      .normalize("NFKC")
      .toLowerCase()
      .match(/[\p{L}\d][\p{L}\d+#]*(?:\.[\p{L}\d]+)*/gu) || []
  );
}
function compareJob(text) {
  const box = $("#keywords");
  box.replaceChildren();
  if (!val("job")) return;
  const freq = new Map();
  for (const k of tokens(val("job")))
    if (
      (k.length >= 3 ||
        ["go", "js", "ux", "ui", "hr", "c#", "r", "bi", "qa", "c"].includes(
          k,
        )) &&
      !ignore.has(k) &&
      !/^[0-9]+$/.test(k)
    )
      freq.set(k, (freq.get(k) || 0) + 1);
  const terms = [...freq.keys()]
    .sort((a, b) => freq.get(b) - freq.get(a))
    .slice(0, 24);
  const found = new Set(tokens(text));
  for (const match of [true, false]) {
    const list = terms.filter((k) => found.has(k) === match);
    if (!list.length) continue;
    const label = document.createElement("p");
    label.textContent = word(match ? "match" : "terms");
    box.append(label);
    for (const k of list) {
      const tag = document.createElement("span");
      tag.className = match ? "found" : "";
      tag.textContent = k;
      box.append(tag);
    }
  }
}
function contrast(a, b) {
  const brightness = (color) =>
    [1, 3, 5].reduce((sum, j, i) => {
      const v = parseInt(hex6(color).slice(j, j + 2), 16) / 255;
      return (
        sum +
        [0.2126, 0.7152, 0.0722][i] *
          (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)
      );
    }, 0.05);
  const ratio = brightness(a) / brightness(b);
  return Math.max(ratio, 1 / ratio);
}
function reviewCV() {
  $$("#presets button").forEach((b, i) =>
    b.setAttribute(
      "aria-pressed",
      presets[i][2] === pal().accent && presets[i][3] === design.font,
    ),
  );
  const area = $("#audit"),
    p = fieldsFromForm();
  area.replaceChildren();
  const text = $$("#cv .cv-head,#cv .cv-sec")
    .map((section) =>
      [
        ...section.querySelectorAll(
          "h1,.cv-title,.cv-contact span,h3,h4,h5,.cv-item-top,p,li,.chip",
        ),
      ]
        .map((node) => node.textContent.trim())
        .join("\n"),
    )
    .join("\n\n");
  compareJob(text);
  let count = 0;
  function issue(message, action, label = word("edit")) {
    const row = document.createElement("div");
    row.className = "advice";
    row.textContent = message;
    if (action) {
      const btn = document.createElement("button");
      btn.className = "link";
      btn.textContent = label;
      btn.onclick =
        typeof action === "string" ? () => focusIssue(action) : action;
      row.append(btn);
    }
    area.append(row);
    count++;
  }
  const fields = [
    ["name", "fullName"],
    ["title", "jobTitle"],
    ["email", "email"],
    ["phone", "phone"],
    ["skills", "skills"],
  ];
  const samples = Object.values(SAMPLES);
  const example = Object.keys(p).find(
    (k) =>
      p[k] &&
      samples.some(
        (s) =>
          s[k] === p[k] &&
          ["name", "email", "phone", "web", "summary"].includes(k),
      ),
  );
  if (
    example ||
    experience.some((x) =>
      ["NovaTech", "Brightline Studio"].includes(x.company),
    )
  )
    issue(
      word("sample"),
      example
        ? "#f-" + (example === "web" ? "website" : example)
        : '[data-k="company"]',
    );
  fields.forEach(([key, label]) => {
    if (
      !p[key] ||
      (key === "email" && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(p.email)) ||
      (key === "phone" && !/^[+()\d٠-٩ .-]{7,}$/.test(p.phone))
    )
      issue(word("missing") + " · " + T()[label], "#f-" + key);
  });
  for (const [kind, items, keys] of [
    ["exp", experience, ["role", "company"]],
    ["edu", education, ["degree", "school"]],
  ]) {
    items.forEach((item, i) => {
      const field = (k) =>
        '[data-list="' + kind + '"][data-i="' + i + '"][data-k="' + k + '"]';
      const title =
        T()[kind === "exp" ? "experience" : "education"] +
        " " +
        (i + 1) +
        " · ";
      for (const k of keys)
        if (!item[k]?.trim()) issue(title + T()[k], field(k));
      const year = (v) => Number(v?.match(/\d{4}/)?.[0]);
      if (!item.start || !item.end || year(item.start) > year(item.end))
        issue(title + word("dates"), field("start"));
      if (kind === "exp" && !/[0-9٠-٩]/.test(item.desc))
        issue(title + word("impact"), field("desc"));
    });
  }
  if (!experience.length && !education.length)
    issue(T().experience + " / " + T().education, "#addExp");
  if (p.summary.length > 550) issue(word("short"), "#f-summary");
  function fix(id, value) {
    const field = $("#f-" + id);
    field.value = value;
    field.dispatchEvent(new Event("input", { bubbles: true }));
  }
  const corrections = {
    developper: "developer",
    devloper: "developer",
    managment: "management",
    experiance: "experience",
    resposible: "responsible",
    succesfully: "successfully",
    dévelopeur: "développeur",
    développeurrr: "développeur",
    developpeur: "développeur",
    experiénce: "expérience",
    compétances: "compétences",
    diseñdor: "diseñador",
    entwicklr: "Entwickler",
    الخبره: "الخبرة",
  };
  for (const id of ["title", "summary", "skills"]) {
    const before = p[id];
    const after = before.replace(/[\p{L}]+/gu, (w) => {
      const fixed = Object.hasOwn(corrections, w.toLowerCase())
        ? corrections[w.toLowerCase()]
        : null;
      if (!fixed) return w;
      return w[0] === w[0].toUpperCase()
        ? fixed[0].toUpperCase() + fixed.slice(1)
        : fixed;
    });
    if (before !== after)
      issue(before + " → " + after, () => fix(id, after), word("apply"));
  }
  const seen = new Set();
  const skills = p.skills
    .split(/[,،]/)
    .map((x) => x.trim())
    .filter(Boolean);
  const unique = skills.filter((s) => {
    const k = s.toLowerCase();
    if (seen.has(k)) return false;
    seen.add(k);
    return true;
  });
  if (unique.length !== skills.length)
    issue(word("dedup"), () => fix("skills", unique.join(", ")), word("apply"));
  const clean = p.summary
    .replace(/[ \t]{2,}/g, " ")
    .replace(/(^|\s)([\p{L}]{2,}) +\2(?=\s|$|[.,])/giu, "$1$2");
  if (clean !== p.summary)
    issue(
      word("clean") + " → " + clean,
      () => fix("summary", clean),
      word("apply"),
    );
  const colors = pal();
  if (
    design.fontSize < 10 ||
    [
      colors.text,
      colors.muted,
      colors.heading,
      colors.soft,
      colors.accent,
      ...Object.values(design.sections).flatMap((s) => [s.text, s.heading]),
    ]
      .filter(Boolean)
      .some((c) => contrast(c, colors.bg) < 4.5)
  )
    issue(word("contrast"), () => applyPreset(0), "Classic");
  $("#count").textContent = count || "✓";
  if (!count) issue(word("ok"));
  if (text.length > 2400)
    issue(word("design") + " · " + word("long"), () => applyPreset(3), "Sage");
  issue(word("classic"), () => applyPreset(0), "Classic");
  const details = document.createElement("details");
  const summary = document.createElement("summary"),
    pre = document.createElement("pre");
  summary.textContent = word("plain");
  pre.textContent = text;
  details.append(summary, pre);
  area.append(details);
  $$("#edit [placeholder]").forEach((el) =>
    el.setAttribute("aria-label", el.placeholder),
  );
}
$("#job").oninput = reviewCV;
tab("edit");
translate();
reviewCV();
