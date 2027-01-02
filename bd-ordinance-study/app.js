const page = document.querySelector("#page");
const referenceTemplate = document.querySelector("#reference-dialog");
referenceTemplate.remove();
const referenceWindows = new Map();
const navigation = [...document.querySelectorAll("[data-route]")];
let referenceWindowSerial = 0;
let referenceWindowLayer = 20;
let current = "bo";
let selectedStep = 0;
const favoritesStorageKey = "bd-ordinance-study:favorites:v1";
const oldFeeFavoritePaths = {
  專業人士: "第 1 項",
  檢驗人員: "第 1A 項",
  承建商: "第 2 項",
  交圖: "第 7 項",
  額外檢查: "第 8 項",
  查閱及副本: "第 10 項"
};
let favorites = readFavorites();
let favoritesStorageError = false;

function getRegCatalogList() {
  return typeof subsidiaryRegulations !== "undefined" ? subsidiaryRegulations : [];
}

function getRegMeta(id) {
  return typeof subsidiaryRegulationMap !== "undefined" ? subsidiaryRegulationMap[id] : undefined;
}

function getRegModule(id) {
  return typeof regModules !== "undefined" ? regModules[id] : undefined;
}

function getActiveCourse() {
  return courses[current] ?? getRegModule(current);
}

function parseRegClause(key) {
  const pnbi = String(key ?? "").match(/^PNBI:n(\d+)((?:\([\dA-Za-z]+\))*|[–-].*)?$/i);
  if (pnbi) {
    return { regCode: "PNBI", regId: "pnbi", regKey: `n${pnbi[1]}`, root: `PNBI:n${pnbi[1]}`, suffix: pnbi[2] ?? "" };
  }
  const cop = String(key ?? "").match(/^COP:([ca]\d+)((?:\([\dA-Za-z]+\))*|[–-].*)?$/i);
  if (cop) {
    const regKey = cop[1].toLowerCase();
    return { regCode: "COP", regId: "cop", regKey, root: `COP:${regKey}`, suffix: cop[2] ?? "" };
  }
  const m = String(key ?? "").match(/^(123[ACFGHIJKLMNOPQ]):(?:r(\d+[A-Z]*)|Schedule(\d*))((?:\([\dA-Za-z]+\))*|[–-].*)?$/i);
  if (!m) return null;
  const regCode = m[1].toUpperCase();
  const regId = "cap" + regCode.toLowerCase();
  const regKey = m[2] ? "r" + m[2].replace(/[a-z]+/g, c => c.toUpperCase()) : `Schedule${m[3]}`;
  return { regCode, regId, regKey, root: `${regCode}:${regKey}`, suffix: m[4] ?? "" };
}

function getRegEntry(clause) {
  const parsed = parseRegClause(clause);
  if (!parsed) return null;
  const mod = getRegModule(parsed.regId);
  const entry = mod?.provisions?.[parsed.regKey];
  if (!entry) return null;
  return { ...parsed, mod, meta: getRegMeta(parsed.regId), entry };
}

function hasProvision(clause) {
  return Boolean(Object.hasOwn(boPlainProvisions, clause) || getRegEntry(clause));
}

function provisionRoot(clause) {
  const parsed = parseRegClause(clause);
  if (parsed) return parsed.root;
  return clause.match(/^§\d+[A-Z]*|^Schedule \d+/)?.[0] ?? clause;
}

function getProvisionMeta(clause) {
  const root = provisionRoot(clause);
  if (Object.hasOwn(boPlainProvisions, root)) {
    const [part, title, englishCode, anchor, rawEntries] = boPlainProvisions[root];
    return {
      isReg: false,
      root,
      part,
      title,
      englishCode,
      anchor,
      rawEntries,
      headings: boProvisionHeadings[root],
      english: boEnglishProvisions[root],
      sectionPrinciple: boSectionPrinciples[root],
      clausePrinciples: boClausePrinciples[root] ?? {},
      ruleComparisons: boRuleComparisons[root] ?? [],
      submissionForms: boSubmissionForms[root],
      quiz: boQuizQuestions[root] ?? [],
      workflow: boWorkflows[root],
      versionLabel: typeof boSourceVersion !== "undefined" ? boSourceVersion : "",
      sourceRef: "bo",
      sourceUrl: `${references.bo[2]}?xpid=${encodeURIComponent(anchor)}`,
      sourceLinkText: "睇官方原文 ↗"
    };
  }
  const reg = getRegEntry(root);
  if (!reg) return null;
  const { entry, mod, meta } = reg;
  const isPnbi = reg.regId === "pnbi";
  const isCop = reg.regId === "cop";
  const sourceRef = (isPnbi || isCop) ? "practice" : reg.regId === "cap123a" ? "admin" : reg.regId;
  return {
    isReg: true,
    root,
    mod,
    meta,
    part: entry.part,
    title: entry.title,
    englishCode: entry.enTitle ?? "",
    anchor: "",
    rawEntries: entry.entries ?? [],
    headings: entry.headings,
    english: entry.english ? [entry.enTitle ?? "", entry.english] : null,
    sectionPrinciple: entry.principle ?? "",
    clausePrinciples: entry.clausePrinciples ?? {},
    ruleComparisons: entry.ruleComparisons ?? [],
    submissionForms: entry.forms,
    showFormsFirst: entry.showFormsFirst,
    principleSources: entry.principleSources,
    officialClauses: entry.officialClauses,
    quiz: entry.quiz ?? [],
    workflow: null,
    boRefs: entry.boRefs ?? [],
    otherRegRefs: entry.otherRegRefs ?? [],
    versionLabel: isPnbi ? "屋宇署 PNBI 1–10" : isCop ? "屋宇署 2023 年版作業守則" : (meta?.version ?? ""),
    sourceRef,
    sourceUrl: entry.sourceUrl ?? meta?.hkelUrl ?? references.admin[2],
    sourceLinkText: isPnbi ? "睇屋宇署 PNBI 原文 ↗" : isCop ? "睇 2023 版作業守則原文 ↗" : `睇 ${meta?.cap ?? "官方"} 官方原文 ↗`
  };
}

function highlightInfo(clause) {
  if (Object.hasOwn(boHighlights, clause)) return boHighlights[clause];
  const meta = getProvisionMeta(clause);
  if (!meta) return ["", ""];
  const summary = (typeof meta.headings === "string" && meta.headings) ||
    (meta.sectionPrinciple ? meta.sectionPrinciple.split("\n")[0] : "");
  return [meta.title, summary];
}

function navigateToRoute(route) {
  for (const win of [...referenceWindows.values()]) {
    if (win.dialog.open) win.dialog.close();
  }
  if (location.hash === `#${route}`) setRoute(true);
  else location.hash = `#${route}`;
}

function plainStudyText(value) {
  return value
    .replace(/(?:未能|未有|不能|未|不|唔)信納/g, "未能確認")
    .replace(/令建築事務監督信納/g, "畀建築事務監督確認")
    .replace(/信納/g, "確認")
    .replace(/猶如果/g, "就好似")
    .replace(/該等/g, "嗰啲")
    .replace(/當其時/g, "當時")
    .replace(/述明/g, "寫明")
    .replace(/妥為/g, "妥善")
    .replace(/予以(?=接受|批准|拒絕|處理|銷毀|撤銷)/g, "");
}

function boText(value) {
  if (!value) return "";
  value = plainStudyText(String(value))
    .replace(/\bPNBI:n(\d+)\b/g, "PNBI $1")
    .replace(/\bCOP:c(\d+)\b/g, "守則第 $1 章")
    .replace(/\bCOP:a1\b/g, "守則附錄 I–III")
    .replace(/\bCOP:a2\b/g, "守則附錄 IV–VI")
    .replace(/\bCOP:a3\b/g, "守則附錄 VII–XI")
    .replace(/\b123([ACFGHIJKLMNOPQ]):r(\d+[A-Za-z]*)((?:\([\dA-Za-z]+\))*)(?:[–-](\([\dA-Za-z]+\)))?/g,
      (_, letter, num, path = "", end = "") => `Cap. 123${letter} 第 ${num}${path}${end ? ` 至 ${end}` : ""} 條`)
    .replace(/\b123([ACFGHIJKLMNOPQ]):Schedule(\d*)\b/g, (_, letter, number) => `Cap. 123${letter} 附表${number ? " " + number : ""}`);
  if (current !== "bo" && current !== "favorites") return value;
  return value
    .replace(/\bPart\s+(\d+[A-Z]*)\b/g, "第 $1 部")
    .replace(/\bSchedule\s+(\d+)\b/g, "附表 $1")
    .replace(/§\s*(\d+[A-Za-z]*(?:\([\da-zA-Z]+\))*)(?:[–-](\([\da-zA-Z]+\)))?/g,
      (_, section, end) => end ? `第 ${section} 至 ${end} 條` : `第 ${section} 條`)
    .replace(/條[–-]第/g, "條至第");
}

function readFavorites() {
  try {
    const entries = JSON.parse(localStorage.getItem(favoritesStorageKey) ?? "[]");
    const valid = entries.filter(([key, entry]) => entry &&
      hasProvision(entry.section) &&
      typeof entry.path === "string" && key === entry.section + entry.path &&
      typeof entry.saved === "boolean" && typeof entry.note === "string");
    const restored = new Map(valid);
    for (const [key, entry] of valid) {
      const path = entry.section === "123A:r42" && Object.hasOwn(oldFeeFavoritePaths, entry.path)
        ? oldFeeFavoritePaths[entry.path]
        : entry.section === "123A:r43" && entry.path === "(1)" ? "" : entry.path;
      if (path === entry.path) continue;
      const newKey = entry.section + path;
      const previous = restored.get(newKey);
      const note = [...new Set([entry.note, previous?.note].filter(Boolean))].join("\n\n");
      restored.set(newKey, { ...entry, path, saved: entry.saved || Boolean(previous?.saved), note });
      restored.delete(key);
    }
    return restored;
  } catch {
    return new Map();
  }
}

function persistFavorites() {
  try {
    localStorage.setItem(favoritesStorageKey, JSON.stringify([...favorites]));
    favoritesStorageError = false;
  } catch {
    favoritesStorageError = true;
  }
}

function favoriteLabel(section, path) {
  if (getRegEntry(section)?.entry.officialClauses?.[path]) return `${boText(section)} · ${path}`;
  if (section === "123A:r42") return describePrincipleTarget(section, path);
  return boText(section + path.replace(" 至 ", "–"));
}

function favoriteTitle(section, path) {
  const meta = getProvisionMeta(section);
  if (!meta) return section;
  const headings = meta.headings;
  if (meta.officialClauses?.[path]) return meta.officialClauses[path].title ?? `守則 ${path}`;
  return (path ? headings?.[path.replace(" 至 ", "-")] : typeof headings === "string" && headings) || meta.title;
}

function renderFavoriteButton(section, path = "") {
  const key = section + path;
  return `<button type="button" class="favorite-heart" data-favorite-key="${escapeText(key)}" data-favorite-section="${escapeText(section)}" data-favorite-path="${escapeText(path)}" aria-label="收藏 ${escapeText(favoriteLabel(section, path))}" aria-pressed="${Boolean(favorites.get(key)?.saved)}"></button>`;
}

function renderFavorites() {
  const entries = [...favorites].filter(([, entry]) => entry.saved).reverse();
  return `<section class="favorites" aria-labelledby="favorites-title">
    <h1 id="favorites-title" tabindex="-1">收藏</h1>
    <p class="favorites-intro">收藏同備註會儲喺目前呢個瀏覽器。備註會自動儲存。</p>
    <p class="favorites-status" role="status">${favoritesStorageError ? "暫時儲存唔到。重新載入前，請先複製備註。" : ""}</p>
    ${entries.length ? `<ul class="favorites-list">${entries.map(([key, { section, path, note }]) => `<li class="favorite-entry">
      <div class="favorite-entry-head">
        <div><p class="favorite-pinpoint">${escapeText(favoriteLabel(section, path))}</p>
        <h2>${escapeText(favoriteTitle(section, path))}</h2></div>
        ${renderFavoriteButton(section, path)}
      </div>
      <button type="button" class="source-chip" data-favorite-open="${escapeText(key)}" aria-haspopup="dialog">睇返條文</button>
      <label class="favorite-note">備註<textarea rows="3" data-favorite-note="${escapeText(key)}" placeholder="例如：呢款同第 17 條點樣一齊睇？">
${escapeText(note)}</textarea></label>
    </li>`).join("")}</ul>` : `<div class="favorite-entry"><p>暫時未有收藏。撳第 (1)、第 (2) 等款旁邊嘅愛心就可以收藏。Cap. 123P 冇編號款嘅條文，可喺「重點」或摘要旁邊收藏。</p><div class="source-row"><a href="#bo">去 BO 條文</a><a href="#cap123a">去 Cap. 123A 專頁</a></div></div>`}
  </section>`;
}

function syncFavoriteHearts() {
  for (const heart of document.querySelectorAll("[data-favorite-key]")) {
    heart.setAttribute("aria-pressed", String(Boolean(favorites.get(heart.dataset.favoriteKey)?.saved)));
  }
}

const clauseNotes = {
  bo: {
    0: ["BO §2、§38", "§2 係法例嘅字典。§38 係訂立 Regulations（規例）嘅權力來源之一。"],
    1: ["BO §4、§9", "Part 1 入面，§4 講請邊位註冊專業人士同佢有咩責任。§9 講點委任 Registered Contractor（註冊承建商）同佢要負責咩。"],
    2: ["BO §14、§14AA、§41", "Part 2 嘅 §14 講一般工程點攞批圖同開工同意，§14AA 講按簡化規定開工嘅 Minor Works（小型工程）。Part 5 嘅 §41 講邊啲情況有法定豁免。"],
    3: ["BO §14、§16、§17", "呢三條屬於 Part 2（樓宇管制）。§14 講要攞咩批准同同意，§16 講幾時可以拒絕，§17 講可以加咩條件。"],
    4: ["BO §21、§25", "§21 講新樓幾時可以用，一般要先攞 Occupation Permit (OP，入伙紙) 或 Temporary Occupation Permit (TOP，臨時入伙紙)。§25 講用途有重大改變時要跟嘅要求。"],
    5: ["BO §24、§26、§26A、§40", "§24 處理違建。有危險樓宇或要調查樓宇狀況，查 §26 或 §26A。§40 係 Part 4（罪行）入面列出罪行同罰則嘅條文。"],
    6: ["BO §41、§42、§44", "Part 5 嘅 §41 講法定豁免，§42 講 Building Authority（建築事務監督）嘅豁免權力。Part 6 嘅 §44 講就可上訴決定提出 Appeal（上訴）。"]
  },
  mbis: {
    0: ["BO §30B｜MBIS（強制驗樓）", "呢條畀 Building Authority (BA，建築事務監督) 發 Statutory Notice（法定通知），叫業主驗指定部分，有需要就按規定修理。"]
  },
  mwis: {
    0: ["BO §30C｜MWIS（強制驗窗）", "呢條畀 Building Authority (BA，建築事務監督) 發 Statutory Notice（法定通知），叫業主驗指定窗戶，有需要就按規定修理。"],
    5: ["BO §40(1BD)｜冇跟驗窗通知", "呢條講冇合理原因唔跟驗窗通知嘅罪行。如果想就 Fixed Penalty（定額罰款）提出爭議，可以到屋宇署表格頁搵 FPN1（爭議罰款表格）。"]
  }
};

const drawings = {
  bo: '<path d="M23 157h163M47 157V69l42-31 44 31v88M133 157V102l28-20 24 20v55M89 38v119M47 69l42 27 44-27M133 102l28 20 24-20M161 82v75M61 102l15 10v16l-15-10zM103 112l16-10v16l-16 10zM26 177h160M28 171v12m158-12v12M30 69V157m-6-88h12m-12 88h12" />',
  regs: '<rect x="26" y="34" width="66" height="54" rx="5"/><rect x="108" y="34" width="70" height="54" rx="5"/><rect x="26" y="102" width="66" height="54" rx="5"/><rect x="108" y="102" width="70" height="54" rx="5"/><path d="M38 52h42M38 66h28M120 52h46M120 66h34M38 120h42M38 134h28M120 120h46M120 134h34M92 61h16M92 129h16M59 88v14M143 88v14"/>',
  cap123a: '<rect x="30" y="26" width="144" height="138" rx="6"/><path d="M30 56h144M62 56v108M76 80h78M76 102h78M76 124h52M76 144h66M40 78l6 6 10-12M40 104l6 6 10-12M40 130l6 6 10-12"/><circle cx="152" cy="136" r="14" fill="#deeddf"/><path d="m146 136 4 4 8-9"/>',
  mbis: '<path d="M24 157h157M42 157V44h100v113M42 76h100M42 107h100M67 44v113M115 44v113M78 157v-31h26v31M29 44h-9v113h9M20 75h8m-8 32h8M158 98l31 31" /><circle cx="139" cy="79" r="27" fill="#deeddf"/><path d="m130 79 6 6 12-14" />',
  mwis: '<rect x="30" y="30" width="140" height="129" rx="3" /><rect x="43" y="43" width="114" height="103" rx="2"/><path d="M100 43v103m0-103 45 14v75l-45 14m-57-51h57m32-9v12m-105 77h146m-143-6v12m140-12v12M65 63l-9 13m25-13-9 13" />'
};

function hero(course, route) {
  const picture = drawings[route];
  return `<section class="hero">
    <div><p class="eyebrow">${boText(course.eyebrow)}</p><h1>${course.title}</h1><p>${renderProvisionText(course.intro)}</p></div>
    ${picture ? `<svg class="hero-art" viewBox="0 0 205 190" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">${picture}</svg>` : ""}
  </section>`;
}

function heading(title, hint = "") {
  return `<div class="section-heading"><h2>${title}</h2>${hint ? `<p>${hint}</p>` : ""}</div>`;
}

function sources(keys, clause = null) {
  return `<div class="source-row">${keys.map(key =>
    `<button type="button" class="source-chip" data-reference="${key}"${key === "bo" && clause ? ' data-clause="true"' : ""}>${boText(key === "bo" && clause ? clause[0] : references[key][0])} ↗</button>`
  ).join("")}</div>`;
}

function stepDetail(course, index) {
  const [label, title, explanation, principle, example, refs] = course.steps[index];
  const branch = current === "mbis" && index === 3 ? [5, 4] : current === "mwis" && index === 3 ? [4, 4] : null;
  return `<p class="eyebrow">${String(index + 1).padStart(2, "0")} / ${label}</p>
    <h3>${boText(title)}</h3><p>${renderProvisionText(explanation)}</p>
    <div class="detail-grid">
      <div><div class="detail-label">點解要咁做？</div><p>${renderProvisionText(principle)}</p></div>
      <div><div class="detail-label">遇到呢個情況點做？</div><p>${renderProvisionText(example)}</p></div>
    </div>${branch ? `<div class="repair-branches" aria-label="修理同交表">
      <button type="button" class="source-chip" data-jump="${branch[0]}">唔使整 → 睇點交表</button>
      <button type="button" class="source-chip" data-jump="${branch[1]}">${current === "mbis" ? "要整 → 睇邊個跟" : "要整 → 睇邊個簽表"}</button>
    </div>` : ""}${sources(refs, clauseNotes[current]?.[index])}`;
}

function studyTable({ columns, rows, note, ref, rowRanges, richCells = false }) {
  return `<div class="table-wrap" tabindex="0" role="region" aria-label="${columns[0]}"><table>
    <thead><tr>${columns.map(column => `<th scope="col">${column}</th>`).join("")}</tr></thead>
    <tbody>${rows.map(([label, ...cells], rowIndex) => {
      const range = rowRanges?.[label.split("（")[0]];
      return `<tr><th scope="row">${richCells ? renderProvisionText(label) : boText(label)}${range ? `<span class="section-range">${richCells ? renderProvisionText(range) : range}</span>` : ""}</th>${columns.slice(1).map((_, columnIndex) => {
      const cell = cells[columnIndex];
      if (Array.isArray(cell)) {
        return `<td><div class="framework-highlights">${cell.map(clause => `<button type="button" class="source-chip" data-framework-clause="${escapeText(clause)}" aria-haspopup="dialog"><strong>${escapeText(boText(clause))}</strong> ${escapeText(highlightInfo(clause)[0])}</button>`).join("")}</div></td>`;
      }
      if (cell && typeof cell === "object") {
        const total = cell.groups.reduce((count, [, sections]) => count + sections.length, 0);
        return `<td><p class="section-summary">${richCells ? renderProvisionText(cell.summary) : boText(cell.summary)}</p><button type="button" class="source-chip" data-framework-row="${rowIndex}" aria-haspopup="dialog">${cell.action ?? `睇 ${total} 條`}</button></td>`;
      }
      return `<td>${richCells ? renderProvisionText(cell ?? "") : boText(cell ?? "")}</td>`;
    }).join("")}</tr>`;
    }).join("")}</tbody>
  </table></div>${note ? `<p class="table-note">${note}</p>` : ""}${ref ? sources([ref]) : ""}`;
}

function practiceCard(item, index) {
  const [title, prompt, choices] = item;
  return `<details class="case-card"><summary>${boText(title)}</summary><div>
    <p>${renderProvisionText(prompt)}</p>
    <div class="choice-set" role="group" aria-label="選擇答案">${choices.map((choice, choiceIndex) =>
      `<button class="choice" type="button" aria-pressed="false" data-case="${index}" data-choice="${choiceIndex}">${boText(choice)}</button>`
    ).join("")}</div>
    <p class="feedback" role="status"></p>
    <div class="answer" hidden></div>
  </div></details>`;
}

function flowClauseGroups(clauses) {
  const groups = new Map();
  for (const clause of clauses) {
    const [location] = courses.bo.framework.rows.find(([, , highlights, details]) =>
      highlights.includes(clause) || details?.groups.some(([, entries]) =>
        entries.some(([section]) => section === clause))
    );
    if (!groups.has(location)) groups.set(location, []);
    groups.get(location).push(clause);
  }
  return Array.from(groups);
}

function renderBoFlowchart() {
  const node = (key, note) => {
    const [title, clauses] = boFlow[key];
    const labels = flowClauseGroups(clauses).map(([location, articles]) =>
      `<small><b>${boText(location.split("（")[0])}</b> › ${articles.map(boText).join("、")}</small>`
    ).join("");
    return `<button type="button" class="bo-flow-node" data-bo-flow="${key}" aria-haspopup="dialog">
      <strong>${title}</strong>${labels}${note ? `<small>${note}</small>` : ""}
    </button>`;
  };
  const action = (key, note) => ({ html: node(key, note) });
  const stage = (label) => ({ html: `<p class="bo-flow-stage">${label}</p>` });
  const framework = [
    action("definition"),
    {
      label: "工程適用邊種程序？",
      key: "choose",
      branches: [
        { label: "一般工程", steps: [action("people"), action("standard"), action("complete")] },
        { label: "符合小型工程簡化規定", steps: [action("minor", "按級別委任合資格人士及承建商，交適用嘅開工及完工文件。")] },
        { label: "適用法定豁免", steps: [action("exempt", "核對豁免涵蓋嘅工程範圍同仍適用嘅規定。")] },
      ],
    },
    stage("樓宇落成並投入使用後"),
    stage("收到強制驗樓或驗窗法定通知"),
    action("inspection"),
  ];
  return `<section class="bo-flowchart" aria-label="BO 框架流程圖">
    ${heading("BO 框架流程圖", "由立法初衷睇起，撳任何一格睇條文重點")}
    <div class="bo-flow-board">
      <div class="bo-flow-purpose">
        <p class="bo-flow-purpose-eyebrow">立法初衷｜《建築物條例》（Cap. 123）詳題</p>
        <h3>點解要設立《建築物條例》？</h3>
        <p>設立條例嘅初衷唔係為咗多做手續，而係為咗<strong>保障公眾安全、結構穩定同環境衞生</strong>。條例詳題（Long Title）明確訂出三大目的，覆蓋一幢樓由起樓、日常保養到消除風險嘅整個生命週期：</p>
        <ol class="bo-flow-pillars">
          <li><strong>01｜源頭把關：規劃、設計同建造</strong><span>透過專業人士／承建商註冊、批圖、開工同意、監工同入伙紙制度，確保新建同改動工程合乎安全及衞生標準（第 1、2 部）。</span></li>
          <li><strong>02｜防患未然：定期檢驗同修葺</strong><span>透過強制驗樓及強制驗窗制度，防止現有樓宇隨樓齡老化失修而變得不安全（第 2A 部）。</span></li>
          <li><strong>03｜消除風險：危險樓宇、土地同違建</strong><span>賦權建築事務監督發出停工、拆卸、修葺及勘測等命令，令危險建築物、危險斜坡／土地同違建回復安全（第 2、3、4 部）。</span></li>
        </ol>
      </div>
      <div class="bo-flow-intro">
        <p><strong>由立法目的落到工程流程：</strong>正因為法例要由源頭守住樓宇安全，準備做工程時先要核對工程受唔受規管、行邊種法定程序同委任邊類合資格人士；樓宇落成後則靠定期檢驗同執法機制持續把關。</p>
        <p>搵條文時由大到細。例如 <strong>第 123 章 › 第 2 部（樓宇管制） › 第 14 條</strong>。第 1、2、2A 條係第 1 部之前嘅開頭條文。</p>
      </div>
      <div class="bo-flow-main" role="group" aria-label="由工程程序到樓宇投入使用後">
        ${renderWorkflow(framework)}
      </div>
      <div class="bo-flow-lookup" role="group" aria-label="按情況查閱條文">
        <h3>工程出事、樓宇／斜坡有危險或收到決定，查邊度？</h3>
        <div class="bo-flow-grid">
          ${["orders", "procedure", "offences", "appeals"].map(node).join("")}
        </div>
        <h3>遇到放寬、舊例或過渡個案</h3>
        <div class="bo-flow-grid">
          ${["opening", "modification", "transitional", "saving", "minorTransition"].map(node).join("")}
        </div>
        <h3>BO 條例組合拳｜相似條文點分？（對照表＋SVG＋流程圖）</h3>
        <div class="bo-flow-grid bo-comparison-grid">
          ${boComboOrder.map(id => {
            const item = boComboCatalog[id];
            return `<button type="button" class="bo-flow-node bo-combo-node" data-bo-combo="${escapeText(id)}" aria-haspopup="dialog">
              <span class="bo-combo-kicker">${escapeText(item.category)}</span>
              <strong>⇄ ${escapeText(item.title)}</strong>
              <small>${escapeText(boText(item.range))}</small>
              <span class="bo-comparison-summary">${escapeText(plainStudyText(item.oneLiner))}</span>
            </button>`;
          }).join("")}
        </div>
      </div>
    </div>
  </section>`;
}

function regShortName(zhTitle) {
  return String(zhTitle).replace(/^《建築物（(.*)）規例?》$/, (_, inner) =>
    inner.includes("）（") ? `${inner.replace("）（", "（")}）` : inner);
}

function renderBoRegsBanner() {
  const regs = getRegCatalogList();
  if (!regs.length) return "";
  const ready = regs.filter(r => r.status === "ready");
  return `<section class="bo-regs-banner" aria-label="14 條附屬規例專頁">
    <div class="bo-regs-banner-head">
      <div>
        <p class="eyebrow">SUBSIDIARY LEGISLATION · BO §38</p>
        <h2>14 條附屬規例專頁（Cap. 123A–123Q）↔ BO 雙向互連</h2>
        <p>《建築物條例》（Cap. 123）只訂立框架及權力；入冊資格、BA1–BA24 表格、批圖時限、施工監工及技術標準全部寫喺 14 條附屬規例。按下方專頁或喺任何 BO 條文內點擊「相關附屬規例」即可雙向對照。</p>
      </div>
      <div class="bo-regs-cta-group">
        ${ready.map(r => `<a class="reg-primary-cta" href="#${escapeText(r.id)}">先讀 ${escapeText(r.cap)} ${escapeText(r.zhTitle)}（已上線） <span aria-hidden="true">→</span></a>`).join("")}
        <a class="reg-secondary-cta" href="#regs">瀏覽 14 條規例總覽 <span aria-hidden="true">→</span></a>
      </div>
    </div>
    <div class="bo-regs-strip" aria-label="快速前往 14 條附屬規例">
      ${regs.map(r => `<a href="#${escapeText(r.id)}" class="reg-switch-pill${r.status === "ready" ? " is-ready" : ""}">
        <strong>${escapeText(r.cap)}</strong><span>${escapeText(regShortName(r.zhTitle))}</span>${r.status === "ready" ? "<em>已上線</em>" : ""}
      </a>`).join("")}
    </div>
  </section>`;
}

function renderRegSwitcher(activeId = "regs") {
  const regs = getRegCatalogList();
  const activeMeta = getRegMeta(activeId);
  return `<div class="reg-top-nav" aria-label="附屬規例導覽">
    <nav class="reg-breadcrumb" aria-label="階層位置">
      <a href="#bo">Cap. 123 BO 主條例</a>
      <span aria-hidden="true">/</span>
      <a href="#regs">14 條附屬規例</a>
      ${activeMeta ? `<span aria-hidden="true">/</span><strong>${escapeText(activeMeta.cap)} ${escapeText(activeMeta.zhTitle)}</strong>` : ""}
    </nav>
    <div class="reg-switcher" role="navigation" aria-label="切換 14 條附屬規例專頁">
      <a href="#regs" class="reg-switch-pill${activeId === "regs" ? " is-active" : ""}"><strong>全部總覽</strong><span>14 條</span></a>
      ${regs.map(r => {
        const shortName = regShortName(r.zhTitle);
        return `<a href="#${escapeText(r.id)}" class="reg-switch-pill${r.status === "ready" ? " is-ready" : ""}${activeId === r.id ? " is-active" : ""}">
          <strong>${escapeText(r.code)}</strong><span>${escapeText(shortName)}</span>${r.status === "ready" ? "<em>✓</em>" : ""}
        </a>`;
      }).join("")}
    </div>
  </div>`;
}

function renderRegBoChips(boLinks = []) {
  if (!boLinks.length) return "";
  return `<div class="reg-bo-chips" aria-label="相關法例條文">${boLinks.map(sec => {
    const title = boPlainProvisions[sec]?.[1] ?? getProvisionMeta(sec)?.title ?? "";
    const label = title ? `${boText(sec)} ${title}` : boText(sec);
    return `<button type="button" class="source-chip" data-bo-provision="${escapeText(sec)}" aria-haspopup="dialog">${escapeText(label)}</button>`;
  }).join("")}</div>`;
}

function renderRegulationsHub() {
  const regs = getRegCatalogList();
  const repealed = typeof repealedRegulations !== "undefined" ? repealedRegulations : [];
  const categories = [...new Set(regs.map(r => r.category))];
  const readyCount = regs.filter(r => r.status === "ready").length;
  const featured = getRegMeta("cap123a");
  const hubHero = hero({
    eyebrow: "CAP. 123 SUBSIDIARY LEGISLATION",
    title: "《建築物條例》14 條附屬規例專頁",
    intro: "根據《建築物條例》第 38 條授權訂立之 14 條現行附屬規例（Cap. 123A–123Q；註：123B、123D、123E 已廢除）。每條規例均已建立專頁並與 BO 主體條文建立雙向互連；建議先由最關鍵嘅 Cap. 123A 開始串連所有 BA Form、開工、監工同完工責任。"
  }, "regs");

  const featuredCard = featured ? `<section class="reg-featured" aria-label="重點推介專頁">
    <div class="reg-featured-head">
      <div>
        <span class="reg-status-pill is-ready">已上線完整專頁（48 條規例＋4 圖解＋BA1–BA24＋互動測驗）</span>
        <h2>${escapeText(featured.cap)}｜${escapeText(featured.zhTitle)} <span>${escapeText(featured.enTitle)}</span></h2>
      </div>
      <a class="reg-primary-cta" href="#cap123a">進入 Cap. 123A 完整專頁 <span aria-hidden="true">→</span></a>
    </div>
    <p class="reg-featured-why"><strong>點解 SE 必先讀呢條？</strong> ${escapeText(featured.whySE)}</p>
    <div class="reg-featured-meta">
      <div><span class="detail-label">涵蓋核心題目</span><ul class="reg-mini-list">${featured.keyTopics.map(t => `<li>${escapeText(t)}</li>`).join("")}</ul></div>
      <div><span class="detail-label">直接互連 BO 主條文（點擊即開條文）</span>${renderRegBoChips(featured.boLinks)}</div>
    </div>
  </section>` : "";

  const categorySections = categories.map(category => {
    const items = regs.filter(r => r.category === category);
    return `<section class="reg-category-section" aria-label="${escapeText(category)}">
      ${heading(category, `共 ${items.length} 條現行附屬規例，可按任何 BO 條文或「進入專頁」深入研習`)}
      <div class="regs-hub-grid">
        ${items.map(r => `<article class="reg-card${r.status === "ready" ? " reg-card--ready" : ""}">
          <header class="reg-card-head">
            <span class="reg-badge">${escapeText(r.cap)}</span>
            <div class="reg-pills">
              <span class="reg-priority-pill">${escapeText(r.priority)}</span>
              <span class="reg-status-pill${r.status === "ready" ? " is-ready" : ""}">${r.status === "ready" ? "已上線完整逐條" : "專頁藍圖"}</span>
            </div>
          </header>
          <h3><a href="#${escapeText(r.id)}">${escapeText(r.zhTitle)}</a></h3>
          <p class="reg-en-title" lang="en">${escapeText(r.enTitle)}</p>
          <p class="reg-summary">${renderProvisionText(r.summary)}</p>
          <p class="reg-why"><strong>SE 實戰重點：</strong>${escapeText(r.whySE)}</p>
          <div class="reg-card-block">
            <span class="detail-label">相關 BO 主條文</span>
            ${renderRegBoChips(r.boLinks)}
          </div>
          <div class="reg-card-block">
            <span class="detail-label">常用表格 / PNAP</span>
            <div class="reg-tags">
              ${(r.keyForms ?? []).map(([code]) => `<span class="reg-tag">${escapeText(code)}</span>`).join("")}
              ${(r.relatedPnap ?? []).slice(0, 3).map(pnap => `<span class="reg-tag reg-tag--pnap">${escapeText(pnap)}</span>`).join("")}
            </div>
          </div>
          <footer class="reg-card-foot">
            <a href="${escapeText(r.hkelUrl)}" target="_blank" rel="noopener noreferrer" class="reg-ext-link">HKeL 官方原文 ↗</a>
            <a href="#${escapeText(r.id)}" class="reg-card-cta">${r.status === "ready" ? "進入完整專頁 →" : "打開規例專頁 →"}</a>
          </footer>
        </article>`).join("")}
      </div>
    </section>`;
  }).join("");

  const repealedSection = repealed.length ? `<section class="reg-repealed-section" aria-label="已廢除規例對照">
    ${heading("歷史對照｜3 條已廢除編號（123B、123D、123E）", "讀舊檔案或舊判例時見到呢幾個章號，要識得駁返去現行法例")}
    <div class="reg-repealed-grid">
      ${repealed.map(item => `<article class="reg-repealed-card">
        <div class="reg-card-head"><span class="reg-badge reg-badge--repealed">${escapeText(item.cap)}</span><span class="reg-status-pill is-repealed">已廢除</span></div>
        <h3>${escapeText(item.zhTitle)}</h3>
        <p class="reg-en-title" lang="en">${escapeText(item.enTitle)}</p>
        <p>${escapeText(item.note)}</p>
        ${item.replacedById ? `<a class="source-chip" href="#${escapeText(item.replacedById)}">現行取代法例：${escapeText(getRegMeta(item.replacedById)?.cap ?? item.replacedById)} →</a>` : `<p class="reg-replaced-text">現行取代：${escapeText(item.replacedByText)}</p>`}
      </article>`).join("")}
    </div>
  </section>` : "";

  return `${renderRegSwitcher("regs")}${hubHero}
    <div class="metrics">
      <div class="metric"><strong>14 條現行規例</strong><span>Cap. 123A 至 Cap. 123Q（經 BO 第 38 條授權訂立）</span></div>
      <div class="metric"><strong>${readyCount} 條已深度完成</strong><span>${escapeText(regs.filter(r => r.status === "ready").map(r => r.cap).join("、"))} 可逐條研習</span></div>
      <div class="metric"><strong>雙向條文互連</strong><span>BO 主條例與各規例之間可直接點擊彈窗互查</span></div>
    </div>
    ${featuredCard}${categorySections}${repealedSection}
    ${sources(["bo", "admin", "regulation", "minor", "practice"])}
    <div class="next"><a href="#cap123a">開始深入研習 Cap. 123A《建築物（管理）規例》 <span aria-hidden="true">→</span></a></div>`;
}

function adjacentRegs(regId) {
  const regs = getRegCatalogList();
  const idx = regs.findIndex(r => r.id === regId);
  return {
    prev: idx > 0 ? regs[idx - 1] : null,
    next: idx >= 0 && idx < regs.length - 1 ? regs[idx + 1] : null
  };
}

function renderMbisAxesSection(axes) {
  if (!axes) return "";
  return `<section class="panel" aria-label="${escapeText(axes.heading)}">
    <h2 class="s39c-sec-title">${escapeText(axes.heading)}</h2>
    ${axes.note ? `<p class="mw-table-sub">${renderProvisionText(axes.note)}</p>` : ""}
    <div class="ubw-table-wrap">
      <table class="ubw-table s39c-table">
        <thead><tr>${axes.cols.map(c => `<th scope="col">${escapeText(c)}</th>`).join("")}</tr></thead>
        <tbody>${axes.rows.map(r => `<tr>
          <th scope="row" class="s39c-row-label" style="white-space:nowrap">${renderProvisionText(r[0])}</th>
          <td class="s39c-row-label" style="white-space:nowrap">${escapeText(r[1])}</td>
          <td class="ubw-cell">${formatUbwCellHtml(r[2]).replace(/\[\[POPUP:([a-z0-9-]+)\|([^\]]+)\]\]/g, (_, key, label) => `<button type="button" class="principle-button" aria-haspopup="dialog" data-mbis-popup="${escapeText(key)}" style="margin-left:6px">${escapeText(label)}</button>`)}</td>
        </tr>`).join("")}</tbody>
      </table>
    </div>
    ${axes.matrixHeading ? `<h3 class="s39c-sec-title" style="margin-top:18px;font-size:1rem">${escapeText(axes.matrixHeading)}</h3>
    <div class="ubw-table-wrap">
      <table class="ubw-table s39c-table">
        <thead><tr>${axes.matrixCols.map(c => `<th scope="col">${escapeText(c)}</th>`).join("")}</tr></thead>
        <tbody>${axes.matrixRows.map(r => `<tr>${r.map((cell, idx) => idx === 0 ? `<th scope="row" class="s39c-row-label" style="white-space:nowrap">${escapeText(cell)}</th>` : `<td class="ubw-cell">${escapeText(cell)}</td>`).join("")}</tr>`).join("")}</tbody>
      </table>
    </div>` : ""}
    ${axes.formsUrl ? `<p class="mw-table-sub" style="margin-top:10px;margin-bottom:0"><a class="source-chip" href="${escapeText(axes.formsUrl)}" target="_blank" rel="noopener noreferrer">${escapeText(axes.formsLabel)} ↗</a></p>` : ""}
  </section>`;
}

function renderRegulationCourse(regMeta, mod) {
  const { prev, next } = adjacentRegs(regMeta.id);
  const metaStrip = `<div class="reg-status-strip">
    <span><strong>法定編號：</strong>${escapeText(regMeta.cap)}</span>
    <span><strong>版本日期：</strong>${escapeText(regMeta.version)}</span>
    ${regMeta.localPdf ? `<span><strong>對照文本：</strong><code>${escapeText(regMeta.localPdf)}</code></span>` : ""}
    <a href="${escapeText(regMeta.hkelUrl)}" target="_blank" rel="noopener noreferrer">電子法例（HKeL）原文 ↗</a>
    <a href="#regs">返回 14 條規例總覽</a>
  </div>`;

  const frameworkSection = mod.framework
    ? `<section class="framework">${heading(mod.framework.heading)}${studyTable({ ...mod.framework, richCells: true })}${renderRegulationProvisionIndex(mod)}</section>`
    : "";

  const boBanner = regMeta.boLinks?.length ? `<section class="reg-bo-bridge" aria-label="主條例核心對應">
    <div class="detail-label">${escapeText(regMeta.cap)} ↔ 《建築物條例》（Cap. 123）高頻對應條文（點擊即開雙向視窗）</div>
    ${renderRegBoChips(regMeta.boLinks)}
  </section>` : "";

  const nextNav = `<div class="reg-page-footer">
    ${prev ? `<a class="source-chip" href="#${escapeText(prev.id)}">← 上一條：${escapeText(prev.cap)}</a>` : ""}
    <a class="source-chip" href="#regs">瀏覽全部 14 條附屬規例</a>
    <a class="source-chip" href="#bo">返回 BO（Cap. 123）主條例</a>
    ${next ? `<a class="reg-primary-cta" href="#${escapeText(next.id)}">下一條：${escapeText(next.cap)} ${escapeText(next.zhTitle)} →</a>` : ""}
  </div>`;

  return `${renderRegSwitcher(regMeta.id)}${metaStrip}${frameworkSection}${hero(mod, current)}
    <div class="metrics">${mod.metrics.map(([metric, label]) => `<div class="metric"><strong>${escapeText(boText(metric))}</strong><span>${escapeText(boText(label))}</span></div>`).join("")}</div>
    ${boBanner}
    ${renderMbisAxesSection(mod.mbisAxes)}
    ${mod.workflow ? `<section class="course-workflow" aria-label="${escapeText(regMeta.cap)} 運作流程圖">
      ${heading(mod.workflowTitle ?? `${regMeta.cap} 全週期運作流程圖`)}
      <div class="bo-flow-board">${renderWorkflow(mod.workflow, mod.workflow[0].section)}</div>
    </section>` : ""}
    <section aria-label="逐步溫習">
      ${heading(mod.stepsTitle ?? "由開牌到收尾逐步溫習", "撳每一步，睇白話重點、背後原理同例子")}
      <div class="flow" role="tablist" aria-label="流程步驟" style="--steps:${mod.steps.length}">
        ${mod.steps.map(([label], i) =>
          `<button class="step" id="step-${i}" type="button" role="tab" aria-selected="${i === selectedStep}" aria-controls="step-detail" tabindex="${i === selectedStep ? 0 : -1}" data-step="${i}"><span class="step-index">${String(i + 1).padStart(2, "0")}</span>${escapeText(label)}</button>`
        ).join("")}
      </div>
      <div class="detail" id="step-detail" role="tabpanel" tabindex="0" aria-labelledby="step-${selectedStep}">${stepDetail(mod, selectedStep)}</div>
    </section>
    ${mod.diagrams && typeof renderDiagramEntries === "function" ? `<section class="course-diagrams" aria-label="${escapeText(mod.diagrams.heading)}">${heading(mod.diagrams.heading, mod.diagrams.note)}${renderRegFigures(mod.diagrams.ids)}</section>` : ""}
    ${mod.formsTable ? `<section aria-label="${escapeText(mod.formsTable.heading)}">${heading(mod.formsTable.heading)}${studyTable({ ...mod.formsTable, richCells: true })}</section>` : ""}
    ${mod.boCrossMap ? `<section aria-label="${escapeText(mod.boCrossMap.heading)}">${heading(mod.boCrossMap.heading)}${studyTable({ ...mod.boCrossMap, richCells: true })}</section>` : ""}
    <section>${heading(mod.extraTitle)}
      <div class="accordion">${mod.extras.map(([question, answer]) => `<details><summary>${escapeText(boText(question))}</summary><p>${renderProvisionText(answer)}</p></details>`).join("")}</div>
    </section>
    <section>${heading("試答面試實戰題", "揀答案之後即睇 BD 結構工程師角度同對市民口徑")}
      ${mod.cases.map(practiceCard).join("")}
    </section>
    ${nextNav}`;
}

function renderPlannedRegulationPage(regMeta) {
  const { prev, next } = adjacentRegs(regMeta.id);
  const metaHero = hero({
    eyebrow: `${regMeta.cap.toUpperCase()} · ${regMeta.category}`,
    title: `${regMeta.cap} ${regMeta.zhTitle}`,
    intro: regMeta.summary
  }, "regs");

  const statusNote = `<div class="reg-planned-notice">
    <strong>專頁狀態：專頁架構及 BO 雙向連結已建立（待擴充逐條白話詳解）</strong>
    <p>呢一頁已整理好 ${escapeText(regMeta.cap)}（<span lang="en">${escapeText(regMeta.enTitle)}</span>）嘅核心範圍、SE 面試重點、常用表格、PNAP 以及所有對應嘅《建築物條例》主條文。點擊下面任何 BO 條文按鈕，可即時並排查閱相關條例原文及白話解讀。</p>
    <div class="reg-status-strip">
      <span><strong>分類：</strong>${escapeText(regMeta.category)}</span>
      <span><strong>優先度：</strong>${escapeText(regMeta.priority)}</span>
      <span><strong>核對版本：</strong>${escapeText(regMeta.version)}</span>
      ${regMeta.localPdf ? `<span><strong>專案副本：</strong><code>${escapeText(regMeta.localPdf)}</code></span>` : ""}
      <a href="${escapeText(regMeta.hkelUrl)}" target="_blank" rel="noopener noreferrer">於電子法例（HKeL）查閱全文 ↗</a>
    </div>
  </div>`;

  const formsRows = (regMeta.keyForms ?? []).map(([code, purpose, source]) => [
    code,
    purpose,
    boFormSources[source] ? `屋宇署表格來源（${source}）` : "屋宇署官網"
  ]);

  return `${renderRegSwitcher(regMeta.id)}${metaHero}${statusNote}
    <div class="metrics">
      <div class="metric"><strong>${escapeText(regMeta.cap)}</strong><span><span lang="en">${escapeText(regMeta.enTitle)}</span></span></div>
      <div class="metric"><strong>${escapeText(regMeta.priority)}</strong><span>所屬類別：${escapeText(regMeta.category)}</span></div>
      <div class="metric"><strong>${regMeta.boLinks?.length ?? 0} 條直接互連 BO 主條文</strong><span>下方可一鍵彈窗開啟對照</span></div>
    </div>
    <section class="reg-planned-card" aria-label="SE 面試與審圖重點">
      ${heading("點解 BD 結構工程師／面試要識呢條規例？")}
      <p class="reg-why-lead">${renderProvisionText(regMeta.whySE)}</p>
    </section>
    <section class="reg-planned-card" aria-label="核心條文範圍">
      ${heading("核心規管章節與研習重點", "點擊條文内任何 BO § 或 Cap. 123A 規例編號即可即時互查")}
      <ul class="reg-topic-list">${(regMeta.keyTopics ?? []).map(topic => `<li>${renderProvisionText(topic)}</li>`).join("")}</ul>
    </section>
    <section class="reg-planned-card" aria-label="與 BO 主條例雙向連結">
      ${heading("與《建築物條例》（Cap. 123）主條文雙向連結", "撳任何一條 BO 條文，打開視窗同時都會列出返嚟呢條規例嘅相關連結")}
      ${renderRegBoChips(regMeta.boLinks)}
    </section>
    ${formsRows.length ? `<section aria-label="相關指明表格">${heading("涉及嘅主要表格與文件")}
      ${studyTable({
        columns: ["表格／文件", "用途與提交重點", "表格來源分類"],
        rows: formsRows,
        note: `可點擊官方來源開啟最新屋宇署指明表格目錄：<a href="${escapeText(boFormSources[regMeta.keyForms[0][2]] ?? boFormSources.works)}" target="_blank" rel="noopener noreferrer">前往屋宇署表格頁 ↗</a>`
      })}</section>` : ""}
    ${regMeta.relatedPnap?.length ? `<section class="reg-planned-card" aria-label="相關作業備考與守則">
      ${heading("配合研讀之作業備考（PNAP）及作業守則（CoP）")}
      <div class="reg-tags reg-tags--lg">${regMeta.relatedPnap.map(item => `<span class="reg-tag reg-tag--pnap">${escapeText(item)}</span>`).join("")}</div>
    </section>` : ""}
    <div class="reg-page-footer">
      ${prev ? `<a class="source-chip" href="#${escapeText(prev.id)}">← 上一條：${escapeText(prev.cap)}</a>` : ""}
      <a class="reg-primary-cta" href="#cap123a">前往已上線完整專頁：Cap. 123A →</a>
      <a class="source-chip" href="#regs">返回 14 條規例總覽</a>
      ${next ? `<a class="source-chip" href="#${escapeText(next.id)}">下一條：${escapeText(next.cap)} →</a>` : ""}
    </div>`;
}

function renderCourse(course) {
  const inspectionClause = current === "mbis" ? "§30B" : "§30C";
  const mbisTopHtml = current === "mbis" ? renderMbisAxesSection(globalThis.regModules?.cap123p?.mbisAxes) : "";
  const frameworkSection = course.framework
    ? `<section class="framework">${heading(course.framework.heading)}${studyTable(course.framework)}${renderProvisionIndex(course.framework)}</section>`
    : "";
  return `${mbisTopHtml}${frameworkSection}${hero(course, current)}
    <div class="metrics">${course.metrics.map(([metric, label]) => `<div class="metric"><strong>${boText(metric)}</strong><span>${boText(label)}</span></div>`).join("")}</div>
    ${current === "bo" ? renderBoRegsBanner() : ""}
    ${course.framework ? renderBoFlowchart() : `<section class="course-workflow" aria-label="驗樓或驗窗流程圖">
      ${heading(current === "mbis" ? "強制驗樓流程圖" : "強制驗窗流程圖")}
      <div class="source-row"><a class="source-chip" href="#cap123p">Cap. 123P 逐條研習 →</a></div>
      <div class="bo-flow-board">${renderWorkflow(boWorkflows[inspectionClause], inspectionClause)}</div>
    </section>`}
    <section aria-label="逐步溫習">
      ${heading(current === "bo" ? "由睇例到落手做" : "逐步溫習", "撳每一步，睇邊個做、點解要做")}
      <div class="flow" role="tablist" aria-label="流程步驟" style="--steps:${course.steps.length}">
        ${course.steps.map(([label], i) =>
          `<button class="step" id="step-${i}" type="button" role="tab" aria-selected="${i === selectedStep}" aria-controls="step-detail" tabindex="${i === selectedStep ? 0 : -1}" data-step="${i}"><span class="step-index">${String(i + 1).padStart(2, "0")}</span>${label}</button>`
        ).join("")}
      </div>
      <div class="detail" id="step-detail" role="tabpanel" tabindex="0" aria-labelledby="step-${selectedStep}">${stepDetail(course, selectedStep)}</div>
    </section>
    ${course.diagrams && typeof renderDiagramEntries === "function" ? `<section class="course-diagrams" aria-label="${escapeText(course.diagrams.heading)}">${heading(course.diagrams.heading, course.diagrams.note)}${renderDiagramEntries(course.diagrams.ids)}${course.formsTable ? studyTable(course.formsTable) : ""}</section>` : ""}
    ${course.table ? `<section>${heading(course.table.heading)}${studyTable(course.table)}</section>` : ""}
    <section>${heading(course.extraTitle)}
      <div class="accordion">${course.extras.map(([question, answer]) => `<details><summary>${boText(question)}</summary><p>${renderProvisionText(answer)}</p></details>`).join("")}</div>
    </section>
    <section>${heading("試答面試題", "揀答案之後睇面試同對市民點講")}
      ${course.cases.map(practiceCard).join("")}
    </section>
    ${course.next ? `<div class="next"><a href="#${course.next[0]}">${course.next[1]} <span aria-hidden="true">→</span></a></div>` : ""}`;
}

const comparison = {
  name:"驗樓／驗窗對照", eyebrow:"MBIS × MWIS", title:"驗樓／驗窗對照",
  intro:"同一幢樓可以收到兩張信。一張叫你驗樓，一張叫你驗窗。用下面張表對清楚每張信要搵邊個、做啲咩同幾時做完。"
};
function renderComparison() {
  return hero(comparison, "compare") + heading("一張表對清兩套制度") + studyTable({
    columns:["要睇咩","MBIS（強制驗樓）","MWIS（強制驗窗）"],
    rows:[
      ["Statutory Notice（法定通知）","BO（建築物條例）§30B","BO（建築物條例）§30C"],
      ["樓有幾舊先適用？","30 年或以上","10 年或以上"],
      ["邊類住用樓除外？","三層或以下","三層或以下"],
      ["驗邊度？","通知寫明嘅公用部分、外牆、伸出物或招牌等","通知寫明嘅單位窗或大廈公用窗"],
      ["邊個驗同睇住修？","RI（註冊檢驗人員）","QP（合資格人士）"],
      ["邊個落手整？","RC（合資格嘅註冊承建商）","RC（合資格嘅註冊承建商）。QP 有所需承建商資格可以兼做"],
      ["公用部分通常有幾耐？","5 個月搵人／9 個月驗完／24 個月整完（如需要）","9 個月內搵人、驗完同整好（如需要）"],
      ["個別處所通常有幾耐？","3 個月搵人／6 個月驗完／12 個月整完（如需要）","6 個月內搵人、驗完同整好（如需要）"],
      ["用邊張表？","MBI3a（唔使整）或 MBI3 同 MBI4（要整）","WI1（同一 QP 或唔使整）或 WI2 同 WI3（分開搵兩位 QP）"],
      ["做完後，隔幾耐先可再發？","同一部分，由上一次通知日期起最少 10 年","同一扇窗，由上一次通知日期起最少 5 年"]
    ], note:"由通知上面嘅日期開始計。要再發同一範圍嘅通知，要先跟妥上一份。"
  }) + sources(["mbisTime","mwisOverview","mbisForms","mwisForms"]) +
    '<div class="next"><a href="#bo">返到 BO 框架 <span aria-hidden="true">→</span></a></div>';
}

function renderPnbiCourse(mod) {
  const noteCards = Object.entries(mod.provisions).map(([key, provision]) => {
    const section = `PNBI:${key}`;
    return `<li><button class="source-chip pnbi-note-card" type="button" data-bo-provision="${escapeText(section)}" aria-haspopup="dialog">
      <strong>${escapeText(boText(section))}</strong>
      <span>${escapeText(provision.quickQuestion)}</span>
    </button></li>`;
  }).join("");

  const boBanner = mod.boLinks?.length ? `<section class="reg-bo-bridge" aria-label="主條例及 Cap. 123P 核心對應">
    <div class="detail-label">PNBI 1–10 ↔ BO（Cap. 123）／Cap. 123P 高頻對應條文（點擊即開雙向視窗）</div>
    ${renderRegBoChips(mod.boLinks)}
  </section>` : "";

  return `<section aria-labelledby="pnbi-index-title">
    <h1 id="pnbi-index-title">${escapeText(mod.framework.heading)}</h1>
    <ul class="pnbi-note-grid">${noteCards}</ul>
    <button class="source-chip" type="button" data-principle-section="123P:r30" data-principle-path="(1)" aria-haspopup="dialog">睇 Cap. 123P 第 30 條交表同派副本限期</button>
  </section>
  <details class="bo-provision-index"><summary>流程圖、條文對照同分題溫習</summary>
    ${boBanner}
    ${mod.workflow ? `<section class="course-workflow" aria-label="PNBI 1–10 運作流程圖">
      ${heading(mod.workflowTitle ?? "PNBI 1–10 全週期運作流程圖")}
      <div class="bo-flow-board">${renderWorkflow(mod.workflow, mod.workflow[0].section)}</div>
    </section>` : ""}
    <section aria-label="逐步溫習">
      ${heading(mod.stepsTitle ?? "由招標到完工逐步溫習 PNBI 1–10", "撳每一步，睇白話重點、背後原理同例子")}
      <div class="flow" role="tablist" aria-label="流程步驟" style="--steps:${mod.steps.length}">
        ${mod.steps.map(([label], i) =>
          `<button class="step" id="step-${i}" type="button" role="tab" aria-selected="${i === selectedStep}" aria-controls="step-detail" tabindex="${i === selectedStep ? 0 : -1}" data-step="${i}"><span class="step-index">${String(i + 1).padStart(2, "0")}</span>${escapeText(label)}</button>`
        ).join("")}
      </div>
      <div class="detail" id="step-detail" role="tabpanel" tabindex="0" aria-labelledby="step-${selectedStep}">${stepDetail(mod, selectedStep)}</div>
    </section>
    ${mod.formsTable ? `<section aria-label="${escapeText(mod.formsTable.heading)}">${heading(mod.formsTable.heading)}${studyTable({ ...mod.formsTable, richCells: true })}</section>` : ""}
  </details>
    <section>${heading(mod.extraTitle)}
      <div class="accordion">${mod.extras.map(([question, answer]) => `<details><summary>${escapeText(boText(question))}</summary><p>${renderProvisionText(answer)}</p></details>`).join("")}</div>
    </section>
    <section>${heading("試答面試實戰題", "揀答案之後即睇 BD 結構工程師角度同對市民口徑")}
      ${mod.cases.map(practiceCard).join("")}
    </section>
    <div class="reg-page-footer">
      <a class="source-chip" href="#cap123p">前往 Cap. 123P 逐條研習</a>
      <a class="source-chip" href="#cop">前往 MBIS／MWIS 守則</a>
      <a class="source-chip" href="#mbis">MBIS（驗樓）</a>
      <a class="source-chip" href="#mwis">MWIS（驗窗）</a>
      <a class="reg-primary-cta" href="#bo">返回 BO（Cap. 123）主條例 →</a>
    </div>`;
}

function renderCopCourse(mod) {
  const partMeta = [
    ["1", "第 I 部｜強制驗樓計劃（MBIS，第 1–7 章）"],
    ["2", "第 II 部｜強制驗窗計劃（MWIS，第 8–12 章）"],
    ["3", "附錄 I–XI｜FSP／WCS、拉拔測試、SP1–SP4 及表格"]
  ];
  const partSections = partMeta.map(([partId, headingLabel]) => {
    const cards = Object.entries(mod.provisions)
      .filter(([, p]) => p.part === partId)
      .map(([key, provision]) => {
        const section = `COP:${key}`;
        return `<li><button class="source-chip pnbi-note-card" type="button" data-bo-provision="${escapeText(section)}" aria-haspopup="dialog">
          <strong>${escapeText(boText(section))}</strong>
          <span>${escapeText(provision.quickQuestion)}</span>
        </button></li>`;
      }).join("");
    return `<div class="cop-part-block"><p class="detail-label">${escapeText(headingLabel)}</p><ul class="pnbi-note-grid">${cards}</ul></div>`;
  }).join("");

  const boBanner = mod.boLinks?.length ? `<section class="reg-bo-bridge" aria-label="主條例、Cap. 123P 及 PNBI 核心對應">
    <div class="detail-label">2023 版作業守則 ↔ BO／Cap. 123P／PNBI 高頻對應（點擊即開雙向視窗）</div>
    ${renderRegBoChips(mod.boLinks)}
  </section>` : "";

  return `<section aria-labelledby="cop-index-title">
    <h1 id="cop-index-title">${escapeText(mod.framework.heading)}</h1>
    <p>${renderProvisionText(mod.intro)}</p>
    ${partSections}
    <div class="source-row"><a class="source-chip" href="https://www.bd.gov.hk/doc/en/resources/codes-and-references/code-and-design-manuals/CoP_MBIS_MWISe.pdf" target="_blank" rel="noopener noreferrer">開啟屋宇署 2023 年版作業守則 PDF 原文 ↗</a></div>
  </section>
  <details class="bo-provision-index"><summary>流程圖、關鍵數字表、條文對照同六步溫習</summary>
    ${boBanner}
    ${mod.workflow ? `<section class="course-workflow" aria-label="2023 版作業守則技術流程圖">
      ${heading(mod.workflowTitle ?? "2023 版作業守則技術流程圖")}
      <div class="bo-flow-board">${renderWorkflow(mod.workflow, mod.workflow[0].section)}</div>
    </section>` : ""}
    <section aria-label="逐步溫習">
      ${heading(mod.stepsTitle ?? "六步掌握 2023 版作業守則", "撳每一步，睇白話重點、背後原理同例子")}
      <div class="flow" role="tablist" aria-label="流程步驟" style="--steps:${mod.steps.length}">
        ${mod.steps.map(([label], i) =>
          `<button class="step" id="step-${i}" type="button" role="tab" aria-selected="${i === selectedStep}" aria-controls="step-detail" tabindex="${i === selectedStep ? 0 : -1}" data-step="${i}"><span class="step-index">${String(i + 1).padStart(2, "0")}</span>${escapeText(label)}</button>`
        ).join("")}
      </div>
      <div class="detail" id="step-detail" role="tabpanel" tabindex="0" aria-labelledby="step-${selectedStep}">${stepDetail(mod, selectedStep)}</div>
    </section>
    ${mod.formsTable ? `<section aria-label="${escapeText(mod.formsTable.heading)}">${heading(mod.formsTable.heading)}${studyTable({ ...mod.formsTable, richCells: true })}</section>` : ""}
  </details>
  <section>${heading(mod.extraTitle)}
    <div class="accordion">${mod.extras.map(([question, answer]) => `<details><summary>${escapeText(boText(question))}</summary><p>${renderProvisionText(answer)}</p></details>`).join("")}</div>
  </section>
  <section>${heading("試答面試實戰題", "揀答案之後即睇 BD 結構工程師角度同對市民口徑")}
    ${mod.cases.map(practiceCard).join("")}
  </section>
  <div class="reg-page-footer">
    <a class="source-chip" href="#pnbi">前往 PNBI 1–10 作業備考</a>
    <a class="source-chip" href="#cap123p">前往 Cap. 123P 逐條研習</a>
    <a class="source-chip" href="#mbis">MBIS（驗樓）</a>
    <a class="source-chip" href="#mwis">MWIS（驗窗）</a>
    <a class="reg-primary-cta" href="#bo">返回 BO（Cap. 123）主條例 →</a>
  </div>`;
}

const scStarsStorageKey = "bd-ordinance-study:sc-stars:v1";

function readScStars() {
  try {
    const raw = JSON.parse(localStorage.getItem(scStarsStorageKey) ?? "[]");
    return new Set(Array.isArray(raw) ? raw.filter(id => typeof id === "string" && id.trim()) : []);
  } catch {
    return new Set();
  }
}

let scStars = readScStars();
let scStarsOnly = false;
let activeScId = "SC1";

function writeScStars() {
  try {
    localStorage.setItem(scStarsStorageKey, JSON.stringify([...scStars]));
  } catch {
    // Ignore storage quota / private mode errors.
  }
}

function isScStarred(itemId) {
  return scStars.has(itemId);
}

function toggleScStar(itemId) {
  if (!itemId) return false;
  if (scStars.has(itemId)) scStars.delete(itemId);
  else scStars.add(itemId);
  writeScStars();
  return scStars.has(itemId);
}

function collectScItemIds(sc) {
  const ids = [];
  for (const opt of sc.intro?.options ?? []) if (opt.id) ids.push(opt.id);
  for (const sec of sc.sections ?? []) {
    if (sec.id && sec.explain) ids.push(sec.id);
    for (const b of sec.bullets ?? []) if (b.id) ids.push(b.id);
    for (const it of sec.items ?? []) if (it.id) ids.push(it.id);
  }
  return ids;
}

function countScStarsFor(sc) {
  return collectScItemIds(sc).filter(id => scStars.has(id)).length;
}

function renderScStarButton(itemId, label, withText = false) {
  const starred = isScStarred(itemId);
  const title = starred ? `取消加星：${label}` : `加星標記：${label}`;
  const glyph = starred ? "★" : "☆";
  const textHtml = withText ? `<span class="sc-star-label">${starred ? "已加星" : "加星"}</span>` : "";
  return `<button type="button" class="sc-star-btn${withText ? " sc-star-btn--modal" : ""}${starred ? " is-starred" : ""}" data-sc-star="${escapeText(itemId)}" aria-pressed="${starred}" aria-label="${escapeText(title)}" title="${escapeText(title)}"><span class="sc-star-glyph" aria-hidden="true">${glyph}</span>${textHtml}</button>`;
}

function syncScStarUi() {
  for (const btn of document.querySelectorAll("[data-sc-star]")) {
    const id = btn.dataset.scStar;
    const starred = isScStarred(id);
    btn.classList.toggle("is-starred", starred);
    btn.setAttribute("aria-pressed", String(starred));
    const glyph = btn.querySelector(".sc-star-glyph");
    if (glyph) glyph.textContent = starred ? "★" : "☆";
    const label = btn.querySelector(".sc-star-label");
    if (label) label.textContent = starred ? "已加星" : "加星";
    const row = btn.closest("tr, .sc-notice-item");
    if (row) row.classList.toggle("is-starred", starred);
  }
  const list = globalThis.scChecklists ?? [];
  for (const tab of page.querySelectorAll("[data-sc-tab]")) {
    const sc = list.find(item => item.id === tab.dataset.scTab);
    if (!sc) continue;
    const count = countScStarsFor(sc);
    const badge = tab.querySelector(".sc-tab-star-count");
    if (count > 0) {
      if (badge) badge.textContent = `★${count}`;
      else tab.insertAdjacentHTML("beforeend", `<span class="sc-tab-star-count">★${count}</span>`);
    } else if (badge) {
      badge.remove();
    }
  }
  const filterBtn = page.querySelector("[data-sc-stars-filter]");
  if (filterBtn) {
    filterBtn.classList.toggle("is-active", scStarsOnly);
    filterBtn.setAttribute("aria-pressed", String(scStarsOnly));
    filterBtn.innerHTML = `<span aria-hidden="true">★</span> 只睇已加星（${scStars.size}）`;
  }
  if (current === "sc" && scStarsOnly) {
    const host = page.querySelector("#sc-sheet-host");
    if (host) host.innerHTML = renderScStarredOverview();
  }
}

function findScItem(itemId) {
  const list = globalThis.scChecklists ?? [];
  for (const sc of list) {
    for (const opt of sc.intro?.options ?? []) {
      if (opt.id === itemId) return { sc, section: null, item: opt };
    }
    for (const sec of sc.sections) {
      if (sec.id === itemId) return { sc, section: sec, item: sec };
      for (const b of sec.bullets ?? []) {
        if (b.id === itemId) return { sc, section: sec, item: b };
      }
      for (const it of sec.items ?? []) {
        if (it.id === itemId) return { sc, section: sec, item: it };
      }
    }
  }
  return null;
}

function openScItemDialog(itemId) {
  const found = findScItem(itemId);
  if (!found) return;
  const { sc, section, item } = found;
  const headingPrefix = section && item !== section ? `${sc.id} · ${section.num} ${section.zh}` : `${sc.id} · ${sc.zhTitle}`;
  const paragraphs = String(item.explain ?? "")
    .split(/\n+/)
    .map(p => p.trim())
    .filter(Boolean)
    .map(p => `<p>${renderProvisionText(p)}</p>`)
    .join("");
  const examplesHtml = item.examples?.length
    ? `<div class="sc-modal-block"><p class="detail-label">官方表列項目／例子</p><ul class="sc-modal-list">${item.examples.map(e => `<li>${escapeText(e)}</li>`).join("")}</ul></div>`
    : "";
  const noteHtml = item.note
    ? `<p class="sc-modal-note">${escapeText(item.note).replace(/\n/g, "<br>")}</p>`
    : "";
  const refsHtml = item.refs
    ? `<div class="sc-modal-block"><p class="detail-label">相關法例／守則／PNBI（點擊可再開獨立視窗）</p><p>${renderProvisionText(item.refs)}</p></div>`
    : "";
  const exampleHtml = item.example
    ? `<div class="sc-modal-block sc-modal-example"><p class="detail-label">實務例子／驗樓貼士</p><p>${renderProvisionText(item.example)}</p></div>`
    : "";
  const jumpTargets = Array.isArray(item.jumpToSc) ? item.jumpToSc : item.jumpToSc ? [item.jumpToSc] : [];
  const jumpButtonsHtml = jumpTargets.map(targetId => {
    const targetSc = (globalThis.scChecklists ?? []).find(s => s.id === targetId);
    const label = targetSc ? `直接切換去 ${targetSc.shortLabel} 核對表 →` : `直接切換去 ${targetId} 核對表 →`;
    return `<button type="button" class="source-chip sc-jump-chip" data-sc-jump="${escapeText(targetId)}">${escapeText(label)}</button>`;
  }).join("");
  const body = `<article class="reference-item sc-modal-article">
    <div class="sc-modal-head-row">
      <p class="detail-label">${escapeText(headingPrefix)}</p>
      ${renderScStarButton(item.id, item.zh || item.en, true)}
    </div>
    <div class="sc-modal-quote">
      <p class="sc-modal-en">${escapeText(item.en)}</p>
      <p class="sc-modal-zh">${escapeText(item.zh)}</p>
      ${noteHtml}
    </div>
    ${examplesHtml}
    <div class="sc-modal-block">
      <p class="detail-label">點解有呢項？（背後原理）</p>
      ${paragraphs}
    </div>
    ${refsHtml}
    ${exampleHtml}
    <div class="source-row">
      ${jumpButtonsHtml}
      <a class="source-chip" href="${escapeText(sc.pdfUrl)}" target="_blank" rel="noopener noreferrer">開啟屋宇署 PNBI 7 官方 PDF（${escapeText(sc.id)}）↗</a>
    </div>
  </article>`;
  showFrameworkDialog(`sc-item:${item.id}`, `${sc.id}｜${item.zh}`, body, null);
}

function renderScStarredOverview() {
  const list = globalThis.scChecklists ?? [];
  const groups = [];
  for (const sc of list) {
    const starredItems = [];
    for (const opt of sc.intro?.options ?? []) {
      if (opt.id && isScStarred(opt.id)) starredItems.push({ item: opt, secLabel: "通知類型" });
    }
    for (const sec of sc.sections ?? []) {
      if (sec.id && sec.explain && isScStarred(sec.id)) {
        starredItems.push({ item: sec, secLabel: `${sec.num} ${sec.zh}` });
      }
      for (const b of sec.bullets ?? []) {
        if (b.id && isScStarred(b.id)) starredItems.push({ item: b, secLabel: `${sec.num} ${sec.zh}` });
      }
      for (const it of sec.items ?? []) {
        if (it.id && isScStarred(it.id)) starredItems.push({ item: it, secLabel: `${sec.num} ${sec.zh}` });
      }
    }
    if (starredItems.length) groups.push({ sc, starredItems });
  }
  if (!groups.length) {
    return `<article class="sc-sheet sc-starred-empty">
      <h2>暫時未有加星項目</h2>
      <p>點擊任何 SC1–SC9 項目旁邊嘅 <strong>☆</strong>（或喺詳解視窗入面按「☆ 加星」），就可以將重點題目集中喺度溫習。</p>
    </article>`;
  }
  return `<article class="sc-sheet sc-starred-sheet" aria-label="已加星嘅 SC1–SC9 項目">
    <header class="sc-sheet-head">
      <h2>已加星重點清單（共 ${scStars.size} 項）</h2>
      <p class="sc-sheet-zh">跨 SC1–SC9 集中溫習已加星項目，點擊任何一項開詳解視窗</p>
    </header>
    ${groups.map(({ sc, starredItems }) => `<section class="sc-starred-group">
      <div class="sc-starred-group-head">
        <h3>${escapeText(sc.shortLabel)}｜${escapeText(sc.zhTitle)}（${starredItems.length}）</h3>
        <button type="button" class="source-chip" data-sc-jump="${escapeText(sc.id)}">開返 ${escapeText(sc.id)} 全表 →</button>
      </div>
      <ul class="sc-notice-list">
        ${starredItems.map(({ item, secLabel }) => `<li class="sc-notice-item is-starred">
          <div class="sc-item-row-wrap">
            ${renderScStarButton(item.id, item.zh || item.en)}
            <button type="button" class="sc-item-btn" data-sc-item="${escapeText(item.id)}" aria-haspopup="dialog">
              <span class="sc-item-text">
                <span class="sc-starred-sec-tag">${escapeText(secLabel)}</span>
                <span class="sc-en">${escapeText(item.en)}</span>
                <span class="sc-zh">${escapeText(item.zh)}</span>
              </span>
              <span class="sc-info-pill" aria-hidden="true">詳解</span>
            </button>
          </div>
        </li>`).join("")}
      </ul>
    </section>`).join("")}
  </article>`;
}

function renderScSheet(sc) {
  const introHtml = sc.intro ? `<div class="sc-intro-box">
    <p class="sc-intro-lead">${escapeText(sc.intro.leadEn)}</p>
    <p class="sc-intro-lead-zh">${escapeText(sc.intro.leadZh)}</p>
    <ul class="sc-notice-list">
      ${sc.intro.options.map(opt => `<li class="sc-notice-item${isScStarred(opt.id) ? " is-starred" : ""}">
        <div class="sc-item-row-wrap">
          ${renderScStarButton(opt.id, opt.zh || opt.en)}
          <button type="button" class="sc-item-btn sc-notice-btn" data-sc-item="${escapeText(opt.id)}" aria-haspopup="dialog">
            <span class="sc-box-glyph" aria-hidden="true">□</span>
            <span class="sc-item-text">
              <span class="sc-en">${escapeText(opt.en)}</span>
              <span class="sc-zh">${escapeText(opt.zh)}</span>
            </span>
            <span class="sc-info-pill" aria-hidden="true">詳解</span>
          </button>
        </div>
      </li>`).join("")}
    </ul>
  </div>` : "";

  const colHeads = sc.columns ?? ["○ Yes and Reported", "□ No or Not Applicable", "Details refer to the report at Page No."];

  const rowsHtml = sc.sections.map(sec => {
    const secClickable = Boolean(sec.id && sec.explain);
    const secHeadCell = secClickable
      ? `<div class="sc-item-row-wrap">
          ${renderScStarButton(sec.id, sec.zh || sec.en)}
          <button type="button" class="sc-item-btn sc-sec-btn" data-sc-item="${escapeText(sec.id)}" aria-haspopup="dialog">
            <span class="sc-sec-num">${escapeText(sec.num)}</span>
            <span class="sc-item-text">
              <span class="sc-en sc-sec-en">${escapeText(sec.en)}</span>
              <span class="sc-zh">${escapeText(sec.zh)}</span>
              ${sec.note ? `<span class="sc-subnote">${escapeText(sec.note).replace(/\n/g, "<br>")}</span>` : ""}
            </span>
            <span class="sc-info-pill" aria-hidden="true">詳解</span>
          </button>
        </div>`
      : `<div class="sc-sec-static">
          <span class="sc-sec-num">${escapeText(sec.num)}</span>
          <span class="sc-item-text">
            <span class="sc-en sc-sec-en">${escapeText(sec.en)}</span>
            <span class="sc-zh">${escapeText(sec.zh)}</span>
            ${sec.note ? `<span class="sc-subnote">${escapeText(sec.note).replace(/\n/g, "<br>")}</span>` : ""}
          </span>
        </div>`;

    const secRow = `<tr class="sc-sec-row${secClickable && isScStarred(sec.id) ? " is-starred" : ""}">
      <th scope="row" class="sc-col-item">${secHeadCell}</th>
      <td class="sc-col-yes">${sec.hasBoxes ? '<span class="sc-mark" aria-hidden="true">○</span>' : ""}</td>
      <td class="sc-col-no">${sec.hasBoxes ? '<span class="sc-mark" aria-hidden="true">□</span>' : sec.headerNoLabel ? `<span class="sc-mark-wrap"><span class="sc-mark" aria-hidden="true">□</span><span>${escapeText(sec.headerNoLabel)}</span></span>` : ""}</td>
      <td class="sc-col-page">${sec.hasBoxes || sec.pageLineOnly ? '<span class="sc-page-line" aria-hidden="true"></span>' : ""}</td>
    </tr>`;

    const bulletRows = (sec.bullets ?? []).map(b => `<tr class="sc-bullet-row${isScStarred(b.id) ? " is-starred" : ""}">
      <td colspan="4" class="sc-col-item sc-bullet-cell">
        <div class="sc-item-row-wrap sc-bullet-wrap">
          ${renderScStarButton(b.id, b.zh || b.en)}
          <button type="button" class="sc-item-btn sc-bullet-btn" data-sc-item="${escapeText(b.id)}" aria-haspopup="dialog">
            <span class="sc-dash" aria-hidden="true">-</span>
            <span class="sc-item-text">
              <span class="sc-en">${escapeText(b.en)}</span>
              <span class="sc-zh">${escapeText(b.zh)}</span>
            </span>
            <span class="sc-info-pill" aria-hidden="true">詳解</span>
          </button>
        </div>
      </td>
    </tr>`).join("");

    const itemRows = (sec.items ?? []).map(it => {
      const prefix = it.prefix ?? "-";
      const examplesList = it.examples?.length
        ? `<ul class="sc-inline-examples">${it.examples.map(ex => `<li>${escapeText(ex)}</li>`).join("")}</ul>`
        : "";
      const noteSpan = it.note
        ? `<span class="sc-subnote">${escapeText(it.note).replace(/\n/g, "<br>")}</span>`
        : "";
      const noCellContent = it.noLabel
        ? `<span class="sc-mark-wrap"><span class="sc-mark" aria-hidden="true">□</span><span class="sc-no-label">${escapeText(it.noLabel)}</span></span>`
        : '<span class="sc-mark" aria-hidden="true">□</span>';
      return `<tr class="sc-item-row${isScStarred(it.id) ? " is-starred" : ""}">
        <td class="sc-col-item">
          <div class="sc-item-row-wrap">
            ${renderScStarButton(it.id, it.zh || it.en)}
            <button type="button" class="sc-item-btn" data-sc-item="${escapeText(it.id)}" aria-haspopup="dialog">
              <span class="sc-dash" aria-hidden="true">${escapeText(prefix)}</span>
              <span class="sc-item-text">
                <span class="sc-en">${escapeText(it.en)}</span>
                <span class="sc-zh">${escapeText(it.zh)}</span>
                ${noteSpan}
                ${examplesList}
              </span>
              <span class="sc-info-pill" aria-hidden="true">詳解</span>
            </button>
          </div>
        </td>
        <td class="sc-col-yes" data-label="Yes"><span class="sc-mark" aria-hidden="true">○</span></td>
        <td class="sc-col-no" data-label="No/N.A.">${noCellContent}</td>
        <td class="sc-col-page" data-label="Page">${it.pageLine === false ? "" : '<span class="sc-page-line" aria-hidden="true"></span>'}</td>
      </tr>`;
    }).join("");

    return secRow + bulletRows + itemRows;
  }).join("");

  const diagramHtml = sc.diagram ? `<figure class="sc-diagram-box">
    <div class="sc-diagram-svg">${sc.diagram.svg}</div>
    <figcaption>
      <strong>${escapeText(sc.diagram.title)}</strong>
      <span class="sc-diagram-zh">${escapeText(sc.diagram.zhTitle)}</span>
      <ul class="sc-diagram-legend">${sc.diagram.legend.map(l => `<li>${escapeText(l)}</li>`).join("")}</ul>
    </figcaption>
  </figure>` : "";

  return `<article class="sc-sheet" aria-label="${escapeText(sc.checklistNo)} ${escapeText(sc.enTitle)}">
    <div class="sc-sheet-top">
      <span class="sc-checklist-no">${escapeText(sc.checklistNo)}</span>
    </div>
    <header class="sc-sheet-head">
      <h2>${escapeText(sc.enTitle)}</h2>
      <p class="sc-sheet-zh">${escapeText(sc.zhTitle)}</p>
    </header>
    ${introHtml}
    <div class="sc-table-wrap">
      <table class="sc-table">
        <thead>
          <tr>
            <th scope="col" class="sc-col-item">Checklist Item（點擊任何一項開獨立詳解視窗；按 ☆ 可加星）</th>
            <th scope="col" class="sc-col-yes">${escapeText(colHeads[0])}</th>
            <th scope="col" class="sc-col-no">${escapeText(colHeads[1])}</th>
            <th scope="col" class="sc-col-page">${escapeText(colHeads[2])}</th>
          </tr>
        </thead>
        <tbody>${rowsHtml}</tbody>
      </table>
    </div>
    ${diagramHtml}
    <footer class="sc-sheet-foot">
      <span>${escapeText(sc.footerNo)}</span>
      <a href="${escapeText(sc.pdfUrl)}" target="_blank" rel="noopener noreferrer">屋宇署 PNBI 7 官方 PDF 原文 ↗</a>
    </footer>
  </article>`;
}

function renderScChecklistsPage() {
  const list = globalThis.scChecklists ?? [];
  const active = list.find(sc => sc.id === activeScId) ?? list[0];
  if (!active) return `<p>暫未載入 SC1–SC9 核對表資料。</p>`;
  const tabsHtml = list.map(sc => {
    const count = countScStarsFor(sc);
    const badge = count > 0 ? `<span class="sc-tab-star-count">★${count}</span>` : "";
    const isActive = !scStarsOnly && sc.id === active.id;
    return `<button type="button" class="sc-tab-btn${isActive ? " is-active" : ""}" role="tab" aria-selected="${isActive}" data-sc-tab="${escapeText(sc.id)}">${escapeText(sc.shortLabel)}${badge}</button>`;
  }).join("");

  return `<section aria-labelledby="sc-page-title">
    <h1 id="sc-page-title">PNBI 7 附錄 A：SC1–SC9 檢驗報告核對表</h1>
    <p class="sc-page-hint">跟足屋宇署官方 PDF 核對表排版（SC1–SC9 係 RI 自查用，毋須交屋宇署，但入面每一項都對應 BD 抽查標準）。<strong>點擊表內任何一項</strong>都會彈出獨立詳解視窗，按旁邊 <strong>☆</strong> 可加星標記重點（儲於瀏覽器）。</p>
    <div class="sc-tabs" role="tablist" aria-label="選擇核對表 SC1 至 SC9">
      ${tabsHtml}
      <button type="button" class="sc-tab-btn sc-stars-filter-btn${scStarsOnly ? " is-active" : ""}" data-sc-stars-filter="true" aria-pressed="${scStarsOnly}"><span aria-hidden="true">★</span> 只睇已加星（${scStars.size}）</button>
    </div>
    <div id="sc-sheet-host">${scStarsOnly ? renderScStarredOverview() : renderScSheet(active)}</div>
  </section>
  <div class="reg-page-footer">
    <a class="source-chip" href="#ubw">前往常見 UBW 對照表</a>
    <a class="source-chip" href="#pnbi">返回 PNBI 1–10 作業備考</a>
    <a class="source-chip" href="#cop">前往 MBIS／MWIS 守則</a>
    <a class="source-chip" href="#cap123p">前往 Cap. 123P 逐條研習</a>
    <a class="reg-primary-cta" href="#bo">返回 BO（Cap. 123）主條例 →</a>
  </div>`;
}

let activeUbwFilter = "all";

const UBW_SCHEDULE_CTX = "123N:Schedule";

function formatUbwCellHtml(text) {
  return String(text ?? "").split("\n").map(line => `<p>${renderProvisionText(line, UBW_SCHEDULE_CTX)}</p>`).join("");
}

function renderCommonUbwRows(filter) {
  const data = globalThis.commonUbwData;
  if (!data) return "";
  const tagLabels = {
    exempt: "符合條件可豁免",
    minor: "可行小型工程",
    approval: "多須批圖／清拆"
  };
  const filtered = filter === "all"
    ? data.items
    : data.items.filter(item => (item.tags ?? []).includes(filter));
  if (!filtered.length) {
    return `<tr><td colspan="4">冇符合呢個篩選條件嘅項目。</td></tr>`;
  }
  const diagrams = globalThis.commonUbwDiagrams ?? [];
  const shownDiagrams = new Set();
  return filtered.map(item => {
    const badges = (item.tags ?? []).map(tag => `<span class="ubw-tag ubw-tag--${escapeText(tag)}">${escapeText(tagLabels[tag] ?? tag)}</span>`).join("");
    const matchingDiagrams = diagrams.filter(d => !shownDiagrams.has(d.id) && (d.codes ?? []).includes(item.code));
    const diagramRows = matchingDiagrams.map(d => {
      shownDiagrams.add(d.id);
      return `<tr class="ubw-svg-row">
        <td colspan="4" class="ubw-svg-row-cell">
          <figure class="ubw-svg-card ubw-svg-inline">
            <figcaption class="ubw-svg-cap">
              <span class="ubw-code-pill">${escapeText(d.code)}</span>
              <strong>${escapeText(d.title)}</strong>
            </figcaption>
            <div class="ubw-svg-canvas">${d.svg}</div>
            <p class="ubw-svg-note">${escapeText(d.caption)}</p>
          </figure>
        </td>
      </tr>`;
    }).join("");
    const whyRow = item.why ? `<tr class="ubw-why-row">
      <td colspan="4" class="ubw-why-cell">
        <details class="ubw-why-toggle">
          <summary class="ubw-why-btn">背後原理</summary>
          <div class="ubw-why-panel">${formatUbwCellHtml(item.why)}</div>
        </details>
      </td>
    </tr>` : "";
    return `<tr>
      <th scope="row" class="ubw-col-item">
        <div class="ubw-code-row"><span class="ubw-code">${escapeText(item.code)}</span>${badges}</div>
        <span class="ubw-item-zh">${escapeText(item.zh)}</span>
        <span class="ubw-item-en">${escapeText(item.en)}</span>
      </th>
      <td class="ubw-col-exempt ubw-cell">${formatUbwCellHtml(item.exempted)}</td>
      <td class="ubw-col-s39c ubw-cell">${formatUbwCellHtml(item.s39c)}</td>
      <td class="ubw-col-minor ubw-cell">${formatUbwCellHtml(item.minor)}</td>
    </tr>${whyRow}${diagramRows}`;
  }).join("");
}

function renderCommonUbwPage() {
  const data = globalThis.commonUbwData;
  if (!data) return "";
  const filters = [
    ["all", `全部（${data.items.length}）`],
    ["exempt", `符合條件可豁免（${data.items.filter(i => i.tags?.includes("exempt")).length}）`],
    ["minor", `可行小型工程（${data.items.filter(i => i.tags?.includes("minor")).length}）`],
    ["approval", `多須批圖／清拆（${data.items.filter(i => i.tags?.includes("approval")).length}）`]
  ];
  const filterHtml = filters.map(([key, label]) => `<button type="button" class="ubw-filter-btn${activeUbwFilter === key ? " is-active" : ""}" data-ubw-filter="${escapeText(key)}" aria-pressed="${activeUbwFilter === key}">${escapeText(label)}</button>`).join("");
  const legendHtml = (data.conditionLegend ?? []).map(([code, title, desc]) => `<div class="ubw-legend-card">
    <div class="ubw-legend-head"><span class="ubw-cond-badge ubw-cond-badge--${escapeText(code)}">${escapeText(code)}</span><span>${escapeText(title)}</span></div>
    <div>${renderProvisionText(desc, UBW_SCHEDULE_CTX)}</div>
  </div>`).join("");
  const repairGuide = data.repairGuide;
  const repairGuideHtml = repairGuide ? `<div class="ubw-repair-box" aria-label="${escapeText(repairGuide.heading)}">
    <h2 class="ubw-repair-title">${escapeText(repairGuide.heading)}</h2>
    <div class="ubw-repair-grid">${(repairGuide.items ?? []).map(([tag, title, desc]) => `<div class="ubw-repair-card ubw-repair-card--${escapeText(tag)}">
      <strong>${escapeText(title)}</strong>
      <p>${renderProvisionText(desc, UBW_SCHEDULE_CTX)}</p>
    </div>`).join("")}</div>
    <p class="ubw-repair-trap">${renderProvisionText(repairGuide.trap, UBW_SCHEDULE_CTX)}</p>
  </div>` : "";
  const svgLegendHtml = (globalThis.commonUbwDiagrams ?? []).length ? `<div class="ubw-svg-legend ubw-svg-legend--inline" aria-label="表格內 SVG 圖解顏色圖例">
    <span class="ubw-svg-legend-label">表內圖解：</span>
    <span class="ubw-dot ubw-dot--exempt">豁免（附表 2）</span>
    <span class="ubw-dot ubw-dot--minor">小型工程（附表 1）</span>
    <span class="ubw-dot ubw-dot--approval">正式批圖（BO §14）</span>
  </div>` : "";
  const sourcesHtml = (data.sources ?? []).map(([label, url]) => `<a class="source-chip" href="${escapeText(url)}" target="_blank" rel="noopener noreferrer">${escapeText(label)} ↗</a>`).join("");
  return `<section class="intro-band" aria-labelledby="ubw-title">
    <p class="eyebrow">${escapeText(data.eyebrow)}</p>
    <h1 id="ubw-title">${escapeText(data.title)}</h1>
    <p class="intro">${renderProvisionText(data.intro, UBW_SCHEDULE_CTX)}</p>
    <p class="sc-hint-bar">${renderProvisionText(data.note, UBW_SCHEDULE_CTX)}</p>
    <div class="ubw-sources">${sourcesHtml}</div>
  </section>
  <section class="panel" aria-label="常見 UBW 四欄對照表">
    <div class="ubw-legend" aria-label="UBW 狀況評級 G / F / P">${legendHtml}</div>
    ${repairGuideHtml}
    ${svgLegendHtml}
    <div class="ubw-filter-bar" role="group" aria-label="篩選 UBW 類別">${filterHtml}</div>
    <div class="ubw-table-wrap">
      <table class="ubw-table">
        <thead>
          <tr>
            <th scope="col" class="ubw-col-item">圖入面嘅 item（PNBI 7 官方 UBW 代號）</th>
            <th scope="col" class="ubw-col-exempt">幾時可以 Exempted Work（豁免／指定豁免工程）</th>
            <th scope="col" class="ubw-col-s39c">BO §39C 檢核保留（有冇得 Cert 返唔使拆？）</th>
            <th scope="col" class="ubw-col-minor">幾時可以 Minor Work（小型工程）</th>
          </tr>
        </thead>
        <tbody id="ubw-table-body">${renderCommonUbwRows(activeUbwFilter)}</tbody>
      </table>
    </div>
  </section>
  <div class="reg-page-footer">
    <a class="source-chip" href="#sc/SC6">前往 SC6 違例／改用途核對表</a>
    <a class="source-chip" href="#cop">前往 MBIS／MWIS 守則</a>
    <a class="source-chip" href="#pnbi">返回 PNBI 1–10 作業備考</a>
    <a class="reg-primary-cta" href="#bo">返回 BO（Cap. 123）主條例 →</a>
  </div>`;
}

function renderS39cGuidePage() {
  const data = globalThis.s39cGuideData;
  if (!data) return "";
  const tldrHtml = (data.tldr ?? []).map(([badge, title, desc]) => `<div class="s39c-tldr-card">
    <div class="s39c-tldr-head"><span class="ubw-code">${escapeText(badge)}</span><strong>${escapeText(title)}</strong></div>
    <p>${renderProvisionText(desc, UBW_SCHEDULE_CTX)}</p>
  </div>`).join("");
  const sourcesHtml = (data.sources ?? []).map(([label, url]) => `<a class="source-chip" href="${escapeText(url)}" target="_blank" rel="noopener noreferrer">${escapeText(label)} ↗</a>`).join("");
  const compareHead = (data.compareCols ?? []).map(col => `<th scope="col">${escapeText(col)}</th>`).join("");
  const compareBody = (data.compareRows ?? []).map(row => `<tr>
    <th scope="row" class="s39c-row-label">${escapeText(row[0])}</th>
    ${row.slice(1).map(cell => `<td class="ubw-cell">${formatUbwCellHtml(cell)}</td>`).join("")}
  </tr>`).join("");
  const stepsHtml = (data.steps ?? []).map(([num, title, desc]) => `<li class="s39c-step-card">
    <div class="s39c-step-head"><span class="s39c-step-num">${escapeText(num)}</span><strong>${escapeText(title)}</strong></div>
    <p>${renderProvisionText(desc, UBW_SCHEDULE_CTX)}</p>
  </li>`).join("");
  const trapsHtml = (data.traps ?? []).map(([q, a]) => `<details class="s39c-qa" open>
    <summary class="s39c-qa-q">${escapeText(q)}</summary>
    <div class="s39c-qa-a">${formatUbwCellHtml(a)}</div>
  </details>`).join("");
  const diagramHtml = typeof renderDiagramEntries === "function" ? renderDiagramEntries(["s39c-air-conditioner-frames"]) : "";
  const map = data.statuteMap;
  const mapHtml = map ? `<section class="panel" aria-label="${escapeText(map.title)}">
    <h2 class="s39c-sec-title">${escapeText(map.title)}</h2>
    <div class="ubw-table-wrap">
      <table class="ubw-table s39c-table">
        <thead><tr>${(map.cols ?? []).map(c => `<th scope="col">${escapeText(c)}</th>`).join("")}</tr></thead>
        <tbody>${(map.rows ?? []).map(r => `<tr>${r.map((cell, idx) => idx === 0 ? `<th scope="row" class="s39c-row-label">${renderProvisionText(cell, UBW_SCHEDULE_CTX)}</th>` : `<td class="ubw-cell">${formatUbwCellHtml(cell)}</td>`).join("")}</tr>`).join("")}</tbody>
      </table>
    </div>
    <ul class="s39c-tips">${(map.tips ?? []).map(t => `<li>${renderProvisionText(t, UBW_SCHEDULE_CTX)}</li>`).join("")}</ul>
  </section>` : "";
  const matrix = data.itemMatrix;
  const matrixHtml = matrix ? `<section class="panel" aria-label="${escapeText(matrix.title)}">
    <h2 class="s39c-sec-title">${escapeText(matrix.title)}</h2>
    ${matrix.note ? `<p class="mw-table-sub">${renderProvisionText(matrix.note, UBW_SCHEDULE_CTX)}</p>` : ""}
    <div class="ubw-table-wrap">
      <table class="ubw-table s39c-table">
        <thead><tr>${(matrix.cols ?? []).map(c => `<th scope="col">${escapeText(c)}</th>`).join("")}</tr></thead>
        <tbody>${(matrix.rows ?? []).map(r => `<tr>${r.map((cell, idx) => idx === 0 ? `<th scope="row" class="s39c-row-label">${renderProvisionText(cell, UBW_SCHEDULE_CTX)}</th>` : `<td class="ubw-cell">${formatUbwCellHtml(cell)}</td>`).join("")}</tr>`).join("")}</tbody>
      </table>
    </div>
  </section>` : "";
  return `<section class="intro-band" aria-labelledby="s39c-title">
    <p class="eyebrow">${escapeText(data.eyebrow)}</p>
    <h1 id="s39c-title">${escapeText(data.title)}</h1>
    <p class="intro">${renderProvisionText(data.intro, UBW_SCHEDULE_CTX)}</p>
    <div class="s39c-tldr-grid">${tldrHtml}</div>
    <div class="ubw-sources">${sourcesHtml}</div>
  </section>
  ${mapHtml}
  <section class="panel" aria-label="BO §39C(1) 與 (1A) 總對照表">
    <h2 class="s39c-sec-title">一張表分清：(1) 家居檢核 vs (1A) 招牌 vs (1A) MAFVS</h2>
    <div class="ubw-table-wrap">
      <table class="ubw-table s39c-table">
        <thead><tr>${compareHead}</tr></thead>
        <tbody>${compareBody}</tbody>
      </table>
    </div>
  </section>
  ${matrixHtml}
  <section class="panel" aria-label="實戰 4 步判斷流程">
    <h2 class="s39c-sec-title">${escapeText(data.stepsTitle)}</h2>
    <ol class="s39c-steps-grid">${stepsHtml}</ol>
    ${diagramHtml ? `<div class="s39c-diagram-wrap">${diagramHtml}</div>` : ""}
  </section>
  <section class="panel" aria-label="面試最常問 6 個易錯位">
    <h2 class="s39c-sec-title">${escapeText(data.trapsTitle)}</h2>
    <div class="s39c-qa-list">${trapsHtml}</div>
  </section>
  <div class="reg-page-footer">
    <a class="source-chip" href="#ubw">返回常見 UBW 四欄對照表</a>
    <a class="source-chip" href="#sc/SC6">前往 SC6 違例／改用途核對表</a>
    <a class="reg-primary-cta" href="#bo">返回 BO（Cap. 123）主條例 →</a>
  </div>`;
}

function renderMinorWorksPage() {
  const data = globalThis.minorWorksData;
  if (!data) return "";
  const sourcesHtml = (data.sources ?? []).map(([label, url]) => `<a class="source-chip" href="${escapeText(url)}" target="_blank" rel="noopener noreferrer">${escapeText(label)} ↗</a>`).join("");
  const jumpHtml = (data.tables ?? []).map(t => `<a class="source-chip mw-jump-chip" href="#minor-works" onclick="event.preventDefault();document.getElementById('mw-table-${escapeText(t.id)}')?.scrollIntoView({behavior:'smooth'});">${escapeText(t.title)}</a>`).join("");
  const headHtml = (data.cols ?? []).map((c, idx) => `<th scope="col" class="mw-col-${idx}">${escapeText(c)}</th>`).join("");
  const tablesHtml = (data.tables ?? []).map(t => {
    const bodyHtml = (t.groups ?? []).map(g => {
      const subRow = `<tr class="mw-subhead-row mw-subhead-${escapeText(g.key)}"><th colspan="3" scope="colgroup">${escapeText(g.label)}</th></tr>`;
      const itemRows = (g.rows ?? []).map(([item, cat, specs]) => `<tr>
        <th scope="row" class="s39c-row-label mw-item-cell">${renderProvisionText(item, UBW_SCHEDULE_CTX)}</th>
        <td class="mw-cat-cell"><span class="mw-cat-badge">${escapeText(cat)}</span></td>
        <td class="ubw-cell mw-spec-cell">${formatUbwCellHtml(specs)}</td>
      </tr>`).join("");
      return subRow + itemRows;
    }).join("");
    return `<section class="panel" id="mw-table-${escapeText(t.id)}" aria-label="${escapeText(t.title)}">
      <h2 class="s39c-sec-title">${escapeText(t.title)}</h2>
      <p class="mw-table-sub">${escapeText(t.subtitle)}</p>
      <div class="ubw-table-wrap">
        <table class="ubw-table mw-table">
          <thead><tr>${headHtml}</tr></thead>
          <tbody>${bodyHtml}</tbody>
        </table>
      </div>
    </section>`;
  }).join("");
  return `<section class="intro-band" aria-labelledby="mw-title">
    <p class="eyebrow">${escapeText(data.eyebrow)}</p>
    <h1 id="mw-title">${escapeText(data.title)}</h1>
    <p class="intro">${renderProvisionText(data.intro, UBW_SCHEDULE_CTX)}</p>
    <div class="ubw-sources">${sourcesHtml}</div>
    <div class="mw-jump-bar">${jumpHtml}</div>
  </section>
  ${tablesHtml}
  <div class="reg-page-footer">
    <a class="source-chip" href="#ubw">前往常見 UBW 四欄對照表</a>
    <a class="source-chip" href="#s39c">前往 §39C(1) vs (1A) 檢核拆解</a>
    <a class="reg-primary-cta" href="#bo">返回 BO（Cap. 123）主條例 →</a>
  </div>`;
}

let activeVideoId = "";
let videoSearchText = "";
let videoActiveTag = "";

function getVideos() {
  return globalThis.videosData?.videos ?? [];
}

function videoMetaLine(video) {
  return [video.channel, video.published, video.duration ? `片長 ${video.duration}` : ""]
    .filter(Boolean).join(" · ");
}

function renderVideoCard(video) {
  const tagsHtml = (video.tags ?? []).map(tag => `<span class="video-tag">${escapeText(tag)}</span>`).join("");
  return `<article class="video-card" data-video-card data-search="${escapeText([video.title, video.channel, video.summary, ...(video.tags ?? [])].join(" ").toLowerCase())}" data-tags="${escapeText((video.tags ?? []).join("|"))}">
    <div class="video-card-tags">${tagsHtml}</div>
    <h2 class="video-card-title"><a href="#videos/${escapeText(video.id)}">${escapeText(video.title)}</a></h2>
    <p class="video-card-meta">${escapeText(videoMetaLine(video))}</p>
    <p class="video-card-summary">${escapeText(video.summary ?? "")}</p>
    <div class="video-card-actions">
      <a class="video-card-main" href="#videos/${escapeText(video.id)}">睇重點整合</a>
      <a class="source-chip" href="${escapeText(video.videoUrl)}" target="_blank" rel="noopener noreferrer">原片 ↗</a>
    </div>
  </article>`;
}

function renderVideosListPage() {
  const videos = getVideos();
  const allTags = [...new Set(videos.flatMap(video => video.tags ?? []))];
  const tagChips = [`<button type="button" class="video-filter-chip" data-video-tag="" aria-pressed="${videoActiveTag === ""}">全部</button>`,
    ...allTags.map(tag => `<button type="button" class="video-filter-chip" data-video-tag="${escapeText(tag)}" aria-pressed="${videoActiveTag === tag}">${escapeText(tag)}</button>`)].join("");
  return `<section class="hero" aria-labelledby="videos-title">
    <div>
      <p class="eyebrow">影片庫</p>
      <h1 id="videos-title">影片</h1>
      <p>睇完嘅影片逐段整理成溫習重點，而家共 ${videos.length} 段。撳入去睇整合重點，或者用搜尋同標籤搵片。</p>
    </div>
  </section>
  <div class="video-toolbar">
    <label class="video-search"><span>搜尋影片</span><input type="search" id="video-search" placeholder="標題、頻道、關鍵字…" value="${escapeText(videoSearchText)}" autocomplete="off"></label>
    <div class="video-filter" role="group" aria-label="按標籤篩選">${tagChips}</div>
  </div>
  <p class="video-count" id="video-count" aria-live="polite"></p>
  <div class="video-grid" id="video-grid">${videos.map(renderVideoCard).join("")}</div>
  <p class="video-empty" id="video-empty" hidden>搵唔到符合嘅影片，試下清走搜尋字或者揀「全部」。</p>`;
}

function applyVideoFilter() {
  const grid = document.querySelector("#video-grid");
  if (!grid) return;
  const query = videoSearchText.trim().toLowerCase();
  let shown = 0;
  for (const card of grid.querySelectorAll("[data-video-card]")) {
    const matchesSearch = !query || card.dataset.search.includes(query);
    const matchesTag = !videoActiveTag || card.dataset.tags.split("|").includes(videoActiveTag);
    card.hidden = !(matchesSearch && matchesTag);
    if (!card.hidden) shown += 1;
  }
  const count = document.querySelector("#video-count");
  if (count) count.textContent = `顯示 ${shown} / ${getVideos().length} 段`;
  const empty = document.querySelector("#video-empty");
  if (empty) empty.hidden = shown !== 0;
  for (const chip of document.querySelectorAll("[data-video-tag]")) {
    chip.setAttribute("aria-pressed", String(chip.dataset.videoTag === videoActiveTag));
  }
}

function renderVideoDetailPage(video) {
  const videos = getVideos();
  const index = videos.indexOf(video);
  const prev = videos[index - 1];
  const next = videos[index + 1];
  const sectionsHtml = (video.sections ?? []).map(section => `<section class="detail" aria-label="${escapeText(section.title)}">
    <h2 class="s39c-sec-title">${escapeText(section.title)}</h2>
    ${(section.paragraphs ?? []).map(paragraph => `<p>${escapeText(paragraph)}</p>`).join("")}
    ${section.bullets?.length ? `<ul class="s39c-tips">${section.bullets.map(bullet => `<li>${escapeText(bullet)}</li>`).join("")}</ul>` : ""}
    ${(section.after ?? []).map(paragraph => `<p>${escapeText(paragraph)}</p>`).join("")}
  </section>`).join("");
  const sourcesHtml = (video.sources ?? []).map(([label, url]) => `<a class="source-chip" href="${escapeText(url)}" target="_blank" rel="noopener noreferrer">${escapeText(label)} ↗</a>`).join("");
  const tagsHtml = (video.tags ?? []).map(tag => `<span class="video-tag">${escapeText(tag)}</span>`).join("");
  return `<p class="video-back"><a href="#videos">← 返回影片庫</a></p>
  <section class="hero" aria-labelledby="videos-title">
    <div>
      <p class="eyebrow">影片重點整合</p>
      <h1 id="videos-title">${escapeText(video.title)}</h1>
      <p>${escapeText(videoMetaLine(video))}${video.added ? ` · ${escapeText(video.added)} 整理` : ""}</p>
      <div class="video-card-tags">${tagsHtml}</div>
      <div class="ubw-sources"><a class="source-chip" href="${escapeText(video.videoUrl)}" target="_blank" rel="noopener noreferrer">喺 YouTube 睇原片 ↗</a></div>
    </div>
  </section>
  ${sectionsHtml}
  ${video.mnemonic ? `<section class="detail" aria-label="一句總記"><p><strong>${escapeText(video.mnemonic)}</strong></p></section>` : ""}
  ${sourcesHtml ? `<section class="detail" aria-label="出處"><h2 class="s39c-sec-title">出處</h2><div class="ubw-sources">${sourcesHtml}</div></section>` : ""}
  <nav class="video-pager" aria-label="上一段下一段">
    ${prev ? `<a href="#videos/${escapeText(prev.id)}">← 上一段：${escapeText(prev.title)}</a>` : "<span></span>"}
    ${next ? `<a href="#videos/${escapeText(next.id)}">下一段：${escapeText(next.title)} →</a>` : "<span></span>"}
  </nav>`;
}

function renderVideosPage() {
  const video = getVideos().find(item => item.id === activeVideoId);
  return video ? renderVideoDetailPage(video) : renderVideosListPage();
}

function setRoute(moveFocus = false) {
  const rawHash = location.hash.slice(1);
  const scMatch = rawHash.match(/^sc(?:\/(SC[1-9]))?$/i);
  const isScRoute = Boolean(scMatch) && Boolean(globalThis.scChecklists?.length);
  if (scMatch?.[1]) activeScId = scMatch[1].toUpperCase();
  const isUbwRoute = rawHash === "ubw" && Boolean(globalThis.commonUbwData);
  const isS39cRoute = rawHash === "s39c" && Boolean(globalThis.s39cGuideData);
  const isMinorWorksRoute = rawHash === "minor-works" && Boolean(globalThis.minorWorksData);
  const videosMatch = rawHash.match(/^videos(?:\/([\w-]+))?$/);
  const isVideosRoute = Boolean(videosMatch) && Boolean(globalThis.videosData?.videos?.length);
  if (isVideosRoute) activeVideoId = videosMatch[1] ?? "";
  const hash = isScRoute ? "sc" : isUbwRoute ? "ubw" : isS39cRoute ? "s39c" : isMinorWorksRoute ? "minor-works" : isVideosRoute ? "videos" : rawHash;
  const regMeta = getRegMeta(hash);
  const regMod = getRegModule(hash);
  const isRegRoute = hash === "regs" || Boolean(regMeta);
  const isPnbiRoute = hash === "pnbi" && Boolean(regMod);
  const isCopRoute = hash === "cop" && Boolean(regMod);
  current = [...Object.keys(courses), "compare", "favorites", "bo-orders"].includes(hash) || isRegRoute || isPnbiRoute || isCopRoute || isScRoute || isUbwRoute || isS39cRoute || isMinorWorksRoute || isVideosRoute ? hash : "bo";
  selectedStep = 0;
  const course = courses[current] ?? regMod ?? (isVideosRoute ? {
    name: "影片",
    title: "影片重點整合"
  } : isMinorWorksRoute ? {
    name: "Minor Works",
    title: "小型工程全覽（Cap. 123N 全部 187 項）"
  } : isS39cRoute ? {
    name: "§39C(1) vs (1A)",
    title: "BO §39C(1) vs (1A) 檢核計劃完全拆解"
  } : isUbwRoute ? {
    name: "常見 UBW",
    title: "常見 UBW（豁免／小型工程對照表）"
  } : isScRoute ? {
    name: "SC1–SC9 核對表",
    title: "PNBI 7 附錄 A：SC1–SC9 檢驗報告核對表"
  } : regMeta ? {
    name: `${regMeta.cap} ${regMeta.zhTitle}`,
    title: `${regMeta.cap} ${regMeta.zhTitle}`
  } : current === "bo-orders" ? {
    name: "BO 命令",
    title: "BO 法定命令及通知"
  } : current === "regs" ? {
    name: "14 條附屬規例",
    title: "Cap. 123A–123Q 14 條附屬規例專頁"
  } : comparison);
  document.querySelector("#crumb").textContent = current === "favorites" ? "收藏" : course.name;
  document.title = `${current === "favorites" ? "收藏" : course.title}｜BD 研習室`;
  for (const link of navigation) {
    const active = link.dataset.route === current || (link.dataset.route === "regs" && isRegRoute);
    if (active) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  }
  page.innerHTML = current === "favorites" ? renderFavorites()
    : current === "compare" ? renderComparison()
    : current === "regs" ? renderRegulationsHub()
    : current === "bo-orders" ? renderBoOrdersPage()
    : isVideosRoute ? renderVideosPage()
    : isMinorWorksRoute ? renderMinorWorksPage()
    : isS39cRoute ? renderS39cGuidePage()
    : isUbwRoute ? renderCommonUbwPage()
    : isScRoute ? renderScChecklistsPage()
    : isPnbiRoute ? renderPnbiCourse(regMod)
    : isCopRoute ? renderCopCourse(regMod)
    : regMod ? renderRegulationCourse(regMeta, regMod)
    : regMeta ? renderPlannedRegulationPage(regMeta)
    : renderCourse(course);
  if (isVideosRoute && !activeVideoId) applyVideoFilter();
  if (moveFocus) {
    window.scrollTo(0, 0);
    document.querySelector("#main").focus({ preventScroll:true });
  }
}

function activateStep(index, focus = false) {
  selectedStep = index;
  const buttons = [...page.querySelectorAll("[data-step]")];
  for (const [position, button] of buttons.entries()) {
    button.setAttribute("aria-selected", String(position === index));
    button.tabIndex = position === index ? 0 : -1;
  }
  const panel = document.querySelector("#step-detail");
  panel.innerHTML = stepDetail(getActiveCourse(), index);
  panel.setAttribute("aria-labelledby", `step-${index}`);
  if (focus) buttons[index].focus();
}

function escapeText(value) {
  const entities = { "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" };
  return value.replace(/[&<>"']/g, character => entities[character]);
}

function createReferenceWindow(dialog) {
  const dialogHead = dialog.querySelector(".dialog-head");
  const referenceTitle = dialog.querySelector(".dialog-title");
  const referenceContent = dialog.querySelector(".dialog-body");
  const quizButton = dialog.querySelector(".dialog-quiz-button");
  const flowButton = dialog.querySelector(".dialog-flow-button");
  const referenceOrigin = document.createElement("div");
  referenceOrigin.className = "reference-origin";
  referenceOrigin.hidden = true;
  referenceContent.before(referenceOrigin);
  let dialogDrag;
  let quizState;
  let flowState;
  let origin;

  function raise() {
    if (dialog.classList.contains("floating")) dialog.style.zIndex = ++referenceWindowLayer;
  }

  function positionBeside(parent) {
    const width = document.documentElement.clientWidth;
    const right = width - parent.right - 24;
    const left = parent.left - 24;
    if (Math.max(right, left) >= 320) {
      const useRight = right >= left;
      const available = useRight ? right : left;
      dialog.style.width = `min(550px, ${available}px)`;
      const childWidth = dialog.getBoundingClientRect().width;
      moveDialog(useRight ? parent.right + 12 : parent.left - childWidth - 12, parent.top);
    } else {
      dialog.style.width = "min(550px, calc(100% - 36px))";
      dialog.style.maxHeight = "var(--nested-dialog-max-height, min(65dvh, 620px))";
      moveDialog(parent.left + 18, parent.top + 58);
    }
  }

  function jumpToSubsection(number, scope = referenceContent) {
    const branches = [...scope.querySelectorAll("[data-provision-path]")];
    let target;
    while (number && !target) {
      target = branches.find(node => node.dataset.provisionPath === number);
      number = number.slice(0, Math.max(0, number.lastIndexOf("(")));
    }
    if (!target) return false;
    target.closest(".clause-more").open = true;
    target.tabIndex = -1;
    target.focus({ preventScroll: true });
    referenceContent.scrollTop += target.getBoundingClientRect().top - referenceContent.getBoundingClientRect().top - 10;
    return true;
  }

  function showProvisionPath(clause, path) {
    path = path.replace(/\) (?=表)/, ")");
    const scope = [...referenceContent.querySelectorAll("[data-quiz-provision]")]
      .find(node => node.dataset.quizProvision === clause &&
        (!path || [...node.querySelectorAll("[data-provision-path]")].some(item => item.dataset.provisionPath === path)));
    if (!dialog.open || !scope) return false;
    raise();
    if (path) return jumpToSubsection(path, scope);
    scope.open = true;
    const summary = scope.querySelector("summary");
    summary.focus({ preventScroll: true });
    referenceContent.scrollTop += summary.getBoundingClientRect().top - referenceContent.getBoundingClientRect().top - 10;
    return true;
  }

  dialog.addEventListener("pointerdown", raise);
  dialog.addEventListener("focusin", raise);
  referenceOrigin.addEventListener("click", event => {
    if (event.target.closest("[data-reference-parent]")) {
      if (!returnToOrigin()) referenceOrigin.hidden = true;
    }
  });

  function setOrigin(next) {
    origin = next;
    dialog.classList.toggle("has-reference-connection", Boolean(origin?.explanation));
    referenceOrigin.hidden = !origin;
    referenceOrigin.replaceChildren();
    if (!origin) return;
    const back = document.createElement("button");
    back.type = "button";
    back.className = "source-chip";
    back.dataset.referenceParent = "";
    back.textContent = `← 返回 ${origin.label}`;
    referenceOrigin.append(back);
    if (origin.explanation) {
      const context = document.createElement("section");
      context.className = "reference-connection";
      const heading = document.createElement("h3");
      heading.textContent = "點解引用呢條？";
      context.append(heading);
      for (const text of origin.explanation.split("\n")) {
        const paragraph = document.createElement("p");
        paragraph.textContent = text;
        context.append(paragraph);
      }
      referenceOrigin.append(context);
    }
    if (origin.sentence) {
      const quote = document.createElement("p");
      quote.textContent = origin.sentence;
      referenceOrigin.append(quote);
    }
    referenceOrigin.scrollTop = 0;
    keepDialogInView();
  }

  function captureOrigin(trigger, includeSentence = true) {
    const section = trigger.dataset.referenceSourceSection ?? trigger.closest("[data-quiz-provision]")?.dataset.quizProvision ??
      trigger.closest(".occupation-guide")?.nextElementSibling?.dataset.quizProvision;
    const paragraph = trigger.closest("p, li, h4, strong");
    let sentence = "";
    let lead = "";
    let rest = "";
    if (paragraph && includeSentence) {
      const before = document.createRange();
      before.selectNodeContents(paragraph);
      before.setEndBefore(trigger);
      const after = document.createRange();
      after.selectNodeContents(paragraph);
      after.setStartAfter(trigger);
      const trim = text => text.replace(/\s+/g, " ").trim();
      lead = trim(before.toString()).split(/[。！？；]/).at(-1).trim();
      rest = trim(after.toString()).split(/(?<=[。！？；])/)[0].trim();
      sentence = `「${lead.length > 40 ? "…" + lead.slice(-40) : lead}${trigger.textContent}${rest.length > 45 ? rest.slice(0, 45) + "…" : rest}」`;
    }
    const path = trigger.dataset.referenceSourcePath ?? trigger.closest("[data-provision-path]")?.dataset.provisionPath ?? "";
    return { controller, trigger, scrollTop: referenceContent.scrollTop,
      label: section ? boText(section + (path && /^(?:\([\dA-Za-z]+\))+$/.test(path) ? path : "")) : referenceTitle.textContent,
      section, path, sentence };
  }

  function restoreOrigin({ trigger, scrollTop }) {
    if (!dialog.open || !dialog.contains(trigger) || trigger.hidden) return false;
    raise();
    referenceContent.scrollTop = scrollTop;
    trigger.focus?.({ preventScroll: true });
    return true;
  }

  function returnToOrigin() {
    return origin?.controller.restoreOrigin(origin);
  }

  function showReferences(keys, clause, anchor) {
    const content = keys.map(key => {
      const [title, context, url] = references[key];
      return `<div class="reference-item"><h3>${boText(title)}</h3><p>${boText(clause?.[1] ?? context)}</p><a href="${url}" target="_blank" rel="noopener noreferrer">開啟官方來源 ↗</a></div>`;
    }).join("");
    showFrameworkDialog(clause?.[0] ?? "官方依據", content, null, anchor);
  }

  function showFrameworkDialog(title, content, ref = "bo", parent) {
    const opening = !dialog.open;
    dialog.classList.add("floating");
    referenceTitle.textContent = boText(title);
    setOrigin();
    const refUrl = ref ? (references[ref]?.[2] ?? getRegMeta(ref)?.hkelUrl ?? references.bo[2]) : "";
    const refLinkText = ref === "admin"
      ? "睇 Cap. 123A 官方條文 ↗"
      : ref === "bo"
        ? "睇 Cap. 123 官方條文 ↗"
        : ref
          ? `睇 ${references[ref]?.[0] ?? getRegMeta(ref)?.cap ?? "官方"} 條文 ↗`
          : "";
    referenceContent.innerHTML = content + (ref && refUrl
      ? `<div class="source-row"><a href="${escapeText(refUrl)}" target="_blank" rel="noopener noreferrer">${escapeText(refLinkText)}</a></div>`
      : "");
    const flowKeys = [...new Set([...referenceContent.querySelectorAll("[data-quiz-provision]")].map(node => node.dataset.quizProvision))];
    const keys = flowKeys.filter(key => (getProvisionMeta(key)?.quiz?.length ?? 0) > 0);
    quizState = undefined;
    flowState = flowKeys.length ? { keys: flowKeys, key: flowKeys[0] } : undefined;
    quizButton.hidden = keys.length === 0;
    flowButton.hidden = flowKeys.length === 0;
    flowButton.textContent = flowKeys.some(key => boWorkflows[key] || comparisonKeysFor([key]).length || parseRegClause(key))
      ? "Flow chart" : "條文索引";
    quizButton.setAttribute("aria-expanded", "false");
    if (keys.length) {
      const panel = document.createElement("section");
      panel.id = quizButton.getAttribute("aria-controls");
      panel.className = "reference-quiz";
      panel.hidden = true;
      panel.setAttribute("aria-label", "條文小測試");
      referenceContent.prepend(panel);
      quizState = { panel, keys, key: keys[0] };
      startProvisionQuiz();
    }
    if (opening) {
      dialog.show();
      if (parent?.dialog.open) positionBeside(parent.dialog.getBoundingClientRect());
    }
    raise();
    referenceContent.scrollTop = 0;
    keepDialogInView();
  }

  function moveDialog(left, top) {
    const { width, height } = dialog.getBoundingClientRect();
    const viewport = document.documentElement;
    const clamp = (value, limit) => Math.max(8, Math.min(value, limit - 8));
    dialog.style.left = `${clamp(left, viewport.clientWidth - width)}px`;
    dialog.style.top = `${clamp(top, viewport.clientHeight - height)}px`;
  }

  function keepDialogInView() {
    if (!dialog.open || !dialog.classList.contains("floating") || !dialog.style.left) return;
    const { left, top } = dialog.getBoundingClientRect();
    moveDialog(left, top);
  }

  dialogHead.addEventListener("pointerdown", event => {
    if (!dialog.classList.contains("floating") || !event.isPrimary || event.button !== 0 || event.target.closest("button")) return;
    const { left, top } = dialog.getBoundingClientRect();
    dialogDrag = { id: event.pointerId, x: event.clientX - left, y: event.clientY - top };
    dialogHead.setPointerCapture(event.pointerId);
  });
  dialogHead.addEventListener("pointermove", event => {
    if (dialogDrag?.id !== event.pointerId || !dialog.open) return;
    moveDialog(event.clientX - dialogDrag.x, event.clientY - dialogDrag.y);
  });
  dialogHead.addEventListener("lostpointercapture", () => { dialogDrag = null; });
  dialog.querySelector(".dialog-close-button").addEventListener("click", () => dialog.close());
  dialog.addEventListener("cancel", event => event.preventDefault());
  referenceContent.addEventListener("toggle", keepDialogInView, true);


  function startProvisionQuiz() {
    quizState.index = 0;
    quizState.correct = 0;
    quizState.selected = undefined;
  }

  function renderProvisionQuiz() {
    const { panel, keys, key, index, correct, selected } = quizState;
    const questions = getProvisionMeta(key)?.quiz ?? [];
    const picker = keys.length > 1 ? `<label class="quiz-picker">揀條文 <select data-quiz-select>${keys.map(clause =>
      `<option value="${escapeText(clause)}"${clause === key ? " selected" : ""}>${escapeText(boText(clause))}</option>`
    ).join("")}</select></label>` : "";
    if (!questions.length) {
      panel.innerHTML = `${picker}<p>呢條暫未有小測試。</p>`;
      return;
    }
    if (index >= questions.length) {
      panel.innerHTML = `${picker}<h3 tabindex="-1" data-quiz-focus>答啱 ${correct}／${questions.length} 題</h3>
        <button type="button" class="source-chip" data-quiz-action="retry">再做一次</button>`;
      return;
    }
    const [prompt, answer, wrongA, wrongB, explanation, pinpoint] = questions[index];
    if (!quizState.options) {
      quizState.options = [answer, wrongA, wrongB];
      for (let i = quizState.options.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [quizState.options[i], quizState.options[j]] = [quizState.options[j], quizState.options[i]];
      }
    }
    const complete = selected !== undefined;
    const source = getProvisionMeta(key)?.sourceUrl ?? references.bo[2];
    const display = value => escapeText(boText(value));
    panel.innerHTML = `${picker}<p class="quiz-count">第 ${index + 1}／${questions.length} 題 · ${display(key)}</p>
      <h3 tabindex="-1" data-quiz-focus>${renderProvisionText(prompt, key, pinpoint)}</h3>
      <div class="quiz-options">${quizState.options.map((option, i) => {
        const status = complete ? option === answer ? "right" : selected === i ? "wrong" : "" : "";
        return `<button type="button" data-quiz-option="${i}"${complete ? " disabled" : ""}${status ? ` class="${status}"` : ""}>${display(option)}${status ? `<small>${status === "right" ? "正確答案" : "你揀咗呢項"}</small>` : ""}</button>`;
      }).join("")}</div>
      ${complete ? `<div class="quiz-result" role="status" tabindex="-1" data-quiz-feedback><strong>${quizState.options[selected] === answer ? "答啱" : "答錯咗"}</strong>
      <p>${renderProvisionText(explanation, key, pinpoint)}</p><a href="${escapeText(source)}" target="_blank" rel="noopener noreferrer">對照 ${display(key)}${pinpoint ? ` ${display(pinpoint)}` : ""}原文 ↗</a></div>
      <button type="button" class="source-chip" data-quiz-action="next">${index + 1 === questions.length ? "睇結果" : "下一題"}</button>` : ""}`;
  }

  flowButton.addEventListener("click", () => {
    if (flowState) openProvisionFlow(flowState.keys, controller, flowButton, flowState.key);
  });

  quizButton.addEventListener("click", () => {
    const { panel } = quizState;
    panel.hidden = !panel.hidden;
    quizButton.setAttribute("aria-expanded", String(!panel.hidden));
    if (!panel.hidden) {
      renderProvisionQuiz();
      referenceContent.scrollTop = 0;
      panel.querySelector("[data-quiz-focus]").focus({ preventScroll: true });
    }
    keepDialogInView();
  });

  referenceContent.addEventListener("change", event => {
    if (!event.target.matches("[data-quiz-select]")) return;
    quizState.key = event.target.value;
    startProvisionQuiz();
    quizState.options = undefined;
    renderProvisionQuiz();
    quizState.panel.querySelector("[data-quiz-focus]").focus();
  });

  referenceContent.addEventListener("click", event => {
    const button = event.target.closest("button");
    if (!button || !quizState?.panel.contains(button)) return;
    if (button.dataset.quizOption !== undefined) {
      if (quizState.selected !== undefined) return;
      quizState.selected = Number(button.dataset.quizOption);
      if (quizState.options[quizState.selected] === getProvisionMeta(quizState.key).quiz[quizState.index][1]) quizState.correct++;
      renderProvisionQuiz();
      quizState.panel.querySelector("[data-quiz-feedback]").focus();
      keepDialogInView();
      return;
    }
    if (button.dataset.quizAction === "retry") startProvisionQuiz();
    else if (button.dataset.quizAction === "next") {
      quizState.index++;
      quizState.selected = undefined;
    } else return;
    quizState.options = undefined;
    renderProvisionQuiz();
    quizState.panel.querySelector("[data-quiz-focus]").focus();
    keepDialogInView();
  });

  referenceContent.addEventListener("click", event => {
    const term = event.target.closest("[data-bo-term]");
    if (term) {
      openGlossaryDefinition(term, controller);
      return;
    }
    const principle = event.target.closest("[data-principle-section]");
    if (principle) {
      openProvisionPrinciple(principle, controller);
      return;
    }
    const combo = event.target.closest("[data-combo-section]");
    if (combo) {
      openProvisionCombo(combo, controller);
      return;
    }
    const comboCard = event.target.closest("[data-bo-combo]");
    if (comboCard) {
      openComboById(comboCard.dataset.boCombo, comboCard, controller);
      return;
    }
    const comboTab = event.target.closest("[data-combo-tab]");
    if (comboTab) {
      const container = comboTab.closest(".provision-combo");
      const targetId = comboTab.dataset.comboTab;
      if (container) {
        for (const tab of container.querySelectorAll("[data-combo-tab]")) {
          tab.setAttribute("aria-selected", String(tab === comboTab));
        }
        for (const panel of container.querySelectorAll("[data-combo-panel]")) {
          panel.hidden = panel.dataset.comboPanel !== targetId;
        }
        controller.keepDialogInView();
      }
      return;
    }
    const comboFlow = event.target.closest("[data-combo-flow]");
    if (comboFlow) {
      openComparisonFlow(comboFlow.dataset.comboFlow, comboFlow, controller);
      return;
    }
    const english = event.target.closest("[data-english-section]");
    if (english) {
      openProvisionEnglish(english, controller);
      return;
    }
    const news = event.target.closest("[data-news-section]");
    if (news) {
      openProvisionNews(news, controller);
      return;
    }
    const gotoReg = event.target.closest("[data-goto-reg]");
    if (gotoReg) {
      navigateToRoute(gotoReg.dataset.gotoReg);
      return;
    }
    const cross = event.target.closest("[data-reference-clause]");
    if (cross) {
      openLinkedProvision(cross.dataset.referenceClause, controller, cross);
      return;
    }
    const jump = event.target.closest("[data-occupation-jump]");
    if (jump) jumpToSubsection(jump.dataset.occupationJump, jump.closest(".occupation-guide").parentElement);
  });

  referenceContent.addEventListener("keydown", event => {
    if (event.key !== "Enter" && event.key !== " ") return;
    const trigger = event.target.closest('[role="button"][data-principle-section]');
    if (!trigger) return;
    event.preventDefault();
    openProvisionPrinciple(trigger, controller);
  });

  const controller = {
    dialog, keepDialogInView, showReferences, showFrameworkDialog, jumpToSubsection,
    captureOrigin, restoreOrigin, setOrigin, returnToOrigin, showProvisionPath,
    focus() { raise(); referenceTitle.focus({ preventScroll: true }); }
  };
  return controller;
}

function openReferenceWindow(key, render, parent) {
  const existing = referenceWindows.get(key);
  if (existing?.dialog.open) {
    existing.focus();
    return existing;
  }

  const anchor = parent ?? [...referenceWindows.values()].reverse().find(window => window.dialog.open);
  const referenceWindow = createReferenceWindowFor(key);
  render(referenceWindow, anchor);
  referenceWindow.focus();
  return referenceWindow;
}

function showFrameworkDialog(key, title, content, ref) {
  return openReferenceWindow(key, (window, anchor) => window.showFrameworkDialog(title, content, ref, anchor));
}

function showReferenceSources(keys, clause = null) {
  const key = `references:${keys.join(",")}:${clause?.[0] ?? ""}`;
  return openReferenceWindow(key, (window, anchor) => window.showReferences(keys, clause, anchor));
}

function openProvision(clause, parent, subsection = "", fromReference = false) {
  const meta = getProvisionMeta(clause);
  if (!meta) return null;
  const linked = parent && (fromReference || subsection || referenceWindows.get(clause) === parent);
  const key = linked ? `linked:${parent.dialog.id}:${clause}${subsection}` : clause + subsection;
  return openReferenceWindow(key, (window, anchor) => {
    const subsectionHeading = subsection && meta.headings?.[subsection];
    const pinpoint = clause === "123A:r42" ? describePrincipleTarget(clause, subsection) : clause + subsection;
    const heading = [pinpoint, subsectionHeading ? glossaryLabels(subsectionHeading) : meta.title].join("｜");
    window.showFrameworkDialog(heading, `${meta.englishCode ? `<p class="bo-provision-source">${escapeText(meta.englishCode)}</p>` : ""}${expandClause(clause, true)}`, meta.sourceRef, anchor);
  }, parent);
}

function parseClauseTarget(reference) {
  const feeItem = reference.match(/^(123A:r42)(第 \d+[A-Z]?(?: 至 \d+)? 項)$/);
  if (feeItem) return { root: feeItem[1], suffix: feeItem[2] };
  const reg = parseRegClause(reference);
  if (reg) return { root: reg.root, suffix: reg.suffix };
  const bo = reference.match(/^§[0-9]+[A-Z]*|^Schedule [0-9]+/);
  if (!bo) return null;
  const root = bo[0];
  const suffix = reference.slice(root.length).match(/^(?:\([\dA-Za-z]+\))+/)?.[0] ?? "";
  return { root, suffix };
}

// References outside the modules already available in the reader.
const relatedRules = {
  "502:": "查商業處所消防改善工程所依據嘅條例。按呢個條例完成嘅改善工程標準，可以係驗樓評估適用嘅其中一套標準。",
  "572:": "查樓宇消防改善工程所依據嘅條例。已完成嘅改善工程標準可用於評估該項工程。",
  "102:2": "辨認水務監督同水務設施。新樓永久接駁公共供水時，留意邊個有權發出證明。",
  "123Q:14": "核對強度同正常使用。地庫支撐要承受荷載，亦要控制變形，避免影響鄰樓。岩土假定有變，就要重新檢視設計。",
  "123Q:21": "平整工程施工期間同完工後，工程同其餘地盤都要安全，亦要保障周邊樓宇、街道、土地同設施。例如削坡時要考慮臨時排水。",
  "123I:3": "核對實用樓面面積（usable floor area）。例如樓梯同公共通道有扣除規定，唔可以直接用總樓面面積代入衞生設備計算。",
  "123I:10A": "核對供水是否永久接駁、水量是否足夠，同埋水源有冇獲准。AP 報完工要按水源揀相應證明。",
  "123I:10A(3)(b)": "想用地盤內嘅井水，要先取得 BA 書面批准。完工時 AP 要交代永久接駁同水井供水情況。",
  "123I:10A(3)(c)": "公共供水同地盤內井水都唔切實可行時，要由 BA 准許或指示其他水源。例如業主唔可以自行換個水源就報完工。",
  "123I:10A(7)": "核對井水是否足夠同合適，並按規定時段確認。單憑有條喉接駁咗，未能證明水井夠水用。",
  "123I:73(5)": "按命令整改排水工程後，再檢查同測試嘅訂明費用由獲委任嘅一般建築或專門承建商支付。",
  "123F:72": "核對無障礙通道同設施要求。入則時要畫出實際安排，例如輪椅由入口到升降機嘅路線。"
};
function openRelatedRule(reference, parent) {
  const [, cap, number] = reference.split(":");
  const meta = getRegMeta("cap" + cap.toLowerCase());
  const relatedLawTitles = {
    "102": "《水務設施條例》",
    "502": "《消防安全（商業處所）條例》",
    "572": "《消防安全（建築物）條例》"
  };
  const law = meta?.zhTitle ?? relatedLawTitles[cap] ?? `Cap. ${cap}`;
  const title = "Cap. " + cap + (number ? " 第 " + number + " 條" : "");
  const message = relatedRules[cap+":"+number] ??
    (cap === "123F" && ["19","20","21"].includes(number)
      ? "按地盤類別同建築物用途，對照規劃規例嘅樓高、上蓋面積、地積比同布局要求。入則圖要有尺寸同計算，方便核對。"
      : cap === "123F" && ["25","27","28"].includes(number)
        ? "呢組條文用嚟核對空地要求。圖則要標明邊部分係用嚟符合要求嘅空地，並附尺寸同計算。"
        : meta?.category ?? law);
  const url = "https://www.elegislation.gov.hk/hk/cap"+cap+(number ? "!zh-Hant-HK#s"+number.split(/[表(]/)[0] : "");
  return openReferenceWindow("law:"+reference, (win, anchor) => win.showFrameworkDialog(title,
    '<section class="reference-item"><p class="provision-heading">'+escapeText(law)+'</p><p class="detail-label">引用原因（摘要）</p><p>'+renderProvisionText(message,"123A:r42","")+'</p><a target="_blank" rel="noopener noreferrer" href="'+escapeText(url)+'">開啟香港電子法例 ↗</a></section>', null, anchor), parent);
}

// Preserve statutory wording. Expand omitted parent numbers only in the button target.
function renderAdminEnglish(text, section, path) {
  const groups = /\b(regulations?|sections?|(?:sub-?)*paragraphs?)\s+((?:\d+[A-Z]*|(?=\())(?:\([\da-z]+\))*(?:(?:,\s*(?:and |or )?| and | or )(?:\d+[A-Z]*|(?=\())(?:\([\da-z]+\))*)*)/gi;
  let pos=0, html="";
  for (const m of text.matchAll(groups)) {
    const [all,kind,list]=m;
    if (!list || list.startsWith("(Cap") || (list.startsWith("(") && !/paragraph/i.test(kind))) continue;
    const local=/paragraph/i.test(kind);
    const context=text.slice(m.index+all.length);
    const external=/of the Waterworks/i.test(context.slice(0,30)) ? "102"
      : /^ of the Building \(/i.test(context) ? context.match(/sub\. leg\. ([A-Z])/)?.[1] : null;
    if (section === "123A:r42" && path === "第 1A 項" && local && list === "(i)") {
      html += escapeText(text.slice(pos, m.index)) + renderReferenceButton(section + path, all, section, "");
      pos=m.index+all.length;
      continue;
    }
    const cap=external ? (external==="102" ? external : "123"+external) : null;
    let root=section, previous=path, offset=0;
    html+=escapeText(text.slice(pos,m.index+all.length-list.length));
    for (const part of list.matchAll(/(?:\d+[A-Z]*)?(?:\([\dA-Za-z]+\))+|\d+[A-Z]*/g)) {
      const label=part[0], n=label.match(/^\d+[A-Z]*/)?.[0];
      if (n) {
        root=cap ? "law:"+cap+":"+n : /^section/i.test(kind) ? "§"+n : "123A:r"+n;
        previous=label.slice(n.length);
      } else if (/^\(\d/.test(label)) previous=label;
      else {
        let base=previous.replace(/\([^()]+\)$/,"");
        if(local && section==="123A:r3" && path.startsWith("(4E)")) base=context.match(/of paragraph (\(4[A-D]\))/)?.[1]??base;
        while(base && !getProvisionMeta(root)?.rawEntries.some(([p])=>p.startsWith(base+label))) base=base.replace(/\([^()]+\)$/,"");
        previous=base+label;
      }
      html+=escapeText(list.slice(offset,part.index));
      html+=cap || hasProvision(root) ? renderReferenceButton(root+previous,label,section,path) : escapeText(label);
      offset=part.index+label.length;
    }
    html+=escapeText(list.slice(offset));
    pos=m.index+all.length;
  }
  return html+escapeText(text.slice(pos));
}

function openLinkedProvision(reference, parent, trigger) {
  if (reference.startsWith("law:")) return openRelatedRule(reference, parent);
  const target = parseClauseTarget(reference);
  if (!target) return;
  const { root: clause, suffix: subsection } = target;
  const origin = parent?.captureOrigin(trigger);
  if (origin && trigger.hasAttribute("data-reference-clause")) {
    origin.explanation = boReferenceNotes[(origin.section ?? "") + origin.path]?.[reference];
  }
  const referenceWindow = openProvision(clause, parent, subsection, trigger.hasAttribute("data-reference-clause"));
  if (!referenceWindow) return;
  if (parent && referenceWindow !== parent) referenceWindow.setOrigin(origin);
  if (subsection) referenceWindow.jumpToSubsection(subsection);
}

function createReferenceWindowFor(key) {
  const dialog = referenceTemplate.cloneNode(true);
  const id = `linked-reference-${++referenceWindowSerial}`;
  dialog.id = id;
  dialog.setAttribute("aria-labelledby", `${id}-title`);
  dialog.querySelector(".dialog-title").id = `${id}-title`;
  const quizButton = dialog.querySelector(".dialog-quiz-button");
  quizButton.removeAttribute("id");
  quizButton.setAttribute("aria-controls", `${id}-quiz`);
  dialog.querySelector(".dialog-body").removeAttribute("id");
  document.body.append(dialog);
  const referenceWindow = createReferenceWindow(dialog);
  referenceWindows.set(key, referenceWindow);
  dialog.addEventListener("close", () => {
    if (referenceWindows.get(key) === referenceWindow) referenceWindows.delete(key);
    dialog.remove();
    referenceWindow.returnToOrigin();
  });
  return referenceWindow;
}

function comparisonKeysFor(sections) {
  return Object.entries(boComparisonFlows)
    .filter(([, item]) => sections.some(key => item.sections.includes(key)))
    .map(([key]) => key);
}

function openComparisonFlow(comparisonKey, trigger, parent = null) {
  const item = boComparisonFlows[comparisonKey];
  if (!item) return;
  openProvisionFlow(item.sections, parent, trigger, comparisonKey);
}

function openProvisionFlow(keys, parent, trigger, clause) {
  const isStandalone = !parent;
  const key = Object.hasOwn(boComparisonFlows, clause)
    ? `comparison:${parent?.dialog.id ?? "page"}:${clause}`
    : isStandalone ? `comparison:${clause}` : `flow:${parent.dialog.id}:${keys.join(",")}`;
  const existing = referenceWindows.get(key);
  if (existing?.dialog.open) {
    existing.focus();
    return;
  }

  const origin = parent?.captureOrigin(trigger, !Object.hasOwn(boComparisonFlows, clause));
  const chart = createReferenceWindowFor(key);
  chart.dialog.classList.add("flow-dialog");
  const comparisons = Object.hasOwn(boComparisonFlows, clause)
    ? [clause]
    : comparisonKeysFor(keys);
  const options = [...comparisons, ...keys];
  if (!Object.hasOwn(boComparisonFlows, clause)) {
    const sharedComparison = comparisons.find(name =>
      keys.filter(section => boComparisonFlows[name].sections.includes(section)).length >= 2);
    if (sharedComparison || (!boWorkflows[clause] && comparisons.length)) {
      clause = sharedComparison ?? comparisons[0];
    }
  }
  const show = () => {
    const comparison = boComparisonFlows[clause];
    const reg = parseRegClause(clause);
    const title = comparison ? comparison.title :
      `${boText(clause)}｜${boWorkflows[clause] ? "條文流程圖" : reg ? "規例與流程索引" : "條文索引"}`;
    chart.showFrameworkDialog(title, renderProvisionFlow(clause, options), getProvisionMeta(clause)?.sourceRef ?? "bo", parent);
    chart.setOrigin(origin);
    chart.focus();
  };
  chart.dialog.addEventListener("keydown", event => {
    if (event.key === "Escape") chart.dialog.close();
  });
  if (isStandalone && trigger) {
    chart.dialog.addEventListener("close", () => trigger.focus({ preventScroll: true }), { once: true });
  }
  chart.dialog.addEventListener("change", event => {
    if (!event.target.matches("[data-provision-flow-select]")) return;
    clause = event.target.value;
    show();
    chart.dialog.querySelector("[data-provision-flow-select]").focus({ preventScroll: true });
  });
  chart.dialog.addEventListener("click", event => {
    const switchButton = event.target.closest("[data-provision-flow-switch]");
    if (switchButton) {
      clause = switchButton.dataset.provisionFlowSwitch;
      show();
      return;
    }
    const node = event.target.closest("[data-provision-flow-path]");
    if (!node) return;
    const path = node.dataset.provisionFlowPath;
    const targetClause = node.dataset.provisionFlowSection || clause;
    if (parseRegClause(targetClause) || Object.hasOwn(boComparisonFlows, clause)) {
      openLinkedProvision(targetClause + path, chart, node);
      return;
    }
    if (parent?.showProvisionPath(targetClause, path)) {
      chart.setOrigin(parent.captureOrigin(trigger));
      return;
    }
    const source = openProvision(targetClause, chart);
    source.setOrigin(chart.captureOrigin(node));
    source.showProvisionPath(targetClause, path);
  });
  show();
}

function provisionFlowButton(path, label, note, section, clause, terminal = false) {
  return `<button type="button" class="provision-chart-node${terminal ? " is-terminal" : ""}" data-provision-flow-path="${escapeText(path)}"${section ? ` data-provision-flow-section="${escapeText(section)}"` : ""}>
    <span>${escapeText(section ? boText(section + path) : path || boText(clause))}</span>
    <strong>${escapeText(glossaryLabels(plainStudyText(label)))}</strong>${note ? `<small>${escapeText(glossaryLabels(plainStudyText(note)))}</small>` : ""}
  </button>`;
}

function renderWorkflow(sequence, clause) {
  let nextPoint = 0;
  const edges = [];
  const point = () => String(++nextPoint);
  const connect = (from, to, type = "step", group = "") => {
    edges.push([from, to, type, group]);
  };

  function renderSequence(steps, continues = false) {
    let entry;
    let exits = [];
    const items = steps.map((step, index) => {
      const id = point();
      entry ??= id;
      for (const exit of exits) connect(exit, id);

      if (!step.branches) {
        exits = step.terminal ? [] : [id];
        const { path, label, note, section, terminal } = step;
        return `<li class="flow-node" data-flow-point="${id}">${step.html ??
          provisionFlowButton(path, label, note, section, clause, terminal)}</li>`;
      }

      const group = point();
      const canRejoin = index < steps.length - 1 || continues;
      const merge = point();
      let hasExit = false;
      const inline = step.branches.length <= 3 &&
        step.branches.every(branch => branch.steps.every(child => !child.branches));
      const routes = step.branches.map(branch => {
        const condition = point();
        const content = renderSequence(branch.steps, canRejoin);
        connect(id, condition, "branch", group);
        connect(condition, content.entry);
        let tail = "";
        if (canRejoin && content.exits.length) {
          hasExit = true;
          const exit = point();
          for (const previous of content.exits) connect(previous, exit, "line");
          connect(exit, merge, "merge", group);
          tail = `<div class="flow-route-exit" data-flow-point="${exit}" aria-hidden="true"></div>`;
        }
        return `<li class="flow-route">
          <strong class="flow-condition" data-flow-point="${condition}">${escapeText(glossaryLabels(branch.label))}</strong>
          ${content.html}${tail}
        </li>`;
      });
      exits = hasExit ? [merge] : [];
      const label = escapeText(glossaryLabels(plainStudyText(step.label)));
      const decision = step.key
        ? `<button type="button" class="flow-decision" data-flow-point="${id}" data-bo-flow="${step.key}" aria-haspopup="dialog"><span>${label}</span></button>`
        : `<div class="flow-decision" data-flow-point="${id}"><span>${label}</span></div>`;
      return `<li class="flow-fork">
        ${decision}
        <ul class="flow-routes${inline ? " flow-routes-inline" : ""}${hasExit ? " flow-routes-rejoin" : ""}" data-flow-point="${group}">
          ${routes.join("")}
        </ul>
        ${hasExit ? `<div class="flow-merge" data-flow-point="${merge}" aria-hidden="true"></div>` : ""}
      </li>`;
    });
    return { entry, exits, html: `<ol class="flow-sequence">${items.join("")}</ol>` };
  }

  const { html } = renderSequence(sequence);
  return `<study-flowchart role="group" aria-label="流程圖" data-edges="${escapeText(JSON.stringify(edges))}">
    ${html}<svg class="flow-connectors" aria-hidden="true"></svg>
  </study-flowchart>`;
}

class StudyFlowchart extends HTMLElement {
  connectedCallback() {
    this.resizeObserver = new ResizeObserver(() => this.drawConnectors());
    this.resizeObserver.observe(this);
    this.resizeObserver.observe(this.querySelector(".flow-sequence"));
  }

  disconnectedCallback() {
    this.resizeObserver.disconnect();
  }

  drawConnectors() {
    const origin = this.getBoundingClientRect();
    if (!origin.width || !origin.height) return;
    const points = new Map(Array.from(this.querySelectorAll("[data-flow-point]"), element => {
      const { top, right, bottom, left, width, height } = element.getBoundingClientRect();
      return [element.dataset.flowPoint, {
        x: left + width / 2 - origin.left,
        y: top + height / 2 - origin.top,
        left: left - origin.left, right: right - origin.left,
        top: top - origin.top, bottom: bottom - origin.top,
        inline: getComputedStyle(element).display === "grid",
      }];
    }));

    const svg = this.querySelector(".flow-connectors");
    svg.setAttribute("viewBox", `0 0 ${origin.width} ${origin.height}`);
    svg.innerHTML = JSON.parse(this.dataset.edges).map(([from, to, type, group]) => {
      const a = points.get(from);
      const b = points.get(to);
      const fork = points.get(group);
      if (type === "branch" && !fork.inline) {
        const rail = fork.left + 5;
        const turn = fork.top - 12;
        return `<path d="M ${a.x} ${a.bottom} V ${turn} H ${rail} V ${b.y} H ${b.left}"/>
          <polygon points="${b.left},${b.y} ${b.left - 7},${b.y - 4} ${b.left - 7},${b.y + 4}"/>`;
      }
      if (type === "merge") {
        const turn = b.top - 9;
        const route = fork.inline ? `V ${turn}` : `H ${fork.right - 5} V ${turn}`;
        return `<path d="M ${a.x} ${a.bottom} ${route} H ${b.x} V ${b.top}"/>`;
      }
      const destination = type === "line" ? b.bottom : b.top;
      const turn = fork ? fork.top - 12 : (a.bottom + destination) / 2;
      const arrow = type === "step" || type === "branch";
      return `<path d="M ${a.x} ${a.bottom} V ${turn} H ${b.x} V ${destination}"/>
        ${arrow ? `<polygon points="${b.x},${b.top} ${b.x - 4},${b.top - 7} ${b.x + 4},${b.top - 7}"/>` : ""}`;
    }).join("");
  }
}

customElements.define("study-flowchart", StudyFlowchart);

function renderRegulationProvisionIndex(regMod) {
  const isPnbi = regMod.id === "pnbi";
  const groups = new Map();
  for (const [key, provision] of Object.entries(regMod.provisions)) {
    const clause = isPnbi ? `PNBI:${key}` : `${regMod.id.slice(3).toUpperCase()}:${key}`;
    const group = provision.part === "Schedule" ? "7" : provision.part;
    if (!groups.has(group)) groups.set(group, []);
    groups.get(group).push(`<li><button type="button" class="source-chip" data-bo-provision="${escapeText(clause)}" aria-haspopup="dialog"><strong>${escapeText(boText(clause))}</strong> ${escapeText(provision.title)}</button></li>`);
  }
  const summaryLabel = isPnbi
    ? "逐份查閱全部作業備考（PNBI 1–10，連附錄及核對表重點）"
    : `逐款查閱全部條文（${regMod.id === "cap123a" ? "48 條生效、7 條已廢除，另附已廢除附表" : "連附表"}）`;
  return `<details class="bo-provision-index"><summary>${summaryLabel}</summary>
    ${Array.from(groups, ([group, buttons]) => {
      const groupLabels = group === "Schedules" ? ["附表"] : [`Part ${group}`, `第 ${group} 部`];
      const row = regMod.framework.rows.find(([name]) => groupLabels.includes(name.split("（")[0]));
      const label = row?.[0] ?? groupLabels[0];
      return `<details><summary>${escapeText(boText(label))}</summary><ul>${buttons.join("")}</ul></details>`;
    }).join("")}</details>`;
}

function renderProvisionFlow(clause, options) {
  const isComparison = Object.hasOwn(boComparisonFlows, clause);
  const parsedReg = parseRegClause(clause);
  const meta = getProvisionMeta(clause);
  const heading = meta?.headings;
  const reference = isComparison ? boComparisonReferences[clause] : boProvisionFlows[clause];
  const workflow = boWorkflows[clause];
  const comparisons = meta?.ruleComparisons ?? [];
  const fallbackRows = parsedReg && meta?.rawEntries?.length
    ? meta.rawEntries.filter(([label]) => !meta.officialClauses?.[splitProvisionPath(label).join("")]).map(([label, copy]) => {
        const clean = splitProvisionPath(label).join("");
        const note = label.split("｜")[1] || (typeof heading === "object" ? heading[clean.replace(" 至 ", "-")] : "") || copy.replace(/\*\*/g,"").split(/[。\n]/)[0] || meta.title;
        return [[clean, note]];
      })
    : typeof heading === "object"
      ? Object.entries(heading).map(([path, label]) => [[path.replace("-", " 至 "), label]])
      : [[["", (typeof heading === "string" && heading) || meta?.title || ""]]];
  const [intro, groups] = reference ?? [
    parsedReg && meta?.sectionPrinciple ? meta.sectionPrinciple.split("\n")[0] : "按款號查閱條文。",
    [["款項對照", fallbackRows]]
  ];
  const picker = options.length > 1 ? `<label class="quiz-picker">揀流程圖／條文 <select data-provision-flow-select>${options.map(key => {
    const label = boComparisonFlows[key] ? `⇄ ${boComparisonFlows[key].title}` : `${boText(key)}｜${getProvisionMeta(key)?.title ?? ""}`;
    return `<option value="${escapeText(key)}"${key === clause ? " selected" : ""}>${escapeText(label)}</option>`;
  }).join("")}</select></label>` : "";
  const switchComparisons = !isComparison
    ? options.filter(key => Object.hasOwn(boComparisonFlows, key))
    : [];
  const switchBar = switchComparisons.length ? `<div class="comparison-switch-row">${switchComparisons.map(key =>
    `<button type="button" class="comparison-switch-button" data-provision-flow-switch="${escapeText(key)}">⇄ 相似條文點分：${escapeText(boComparisonFlows[key].shortTitle)}</button>`
  ).join("")}</div>` : "";
  const referenceGroups = groups.map(([title, rows]) => `<section class="provision-chart-group">
    <h3>${escapeText(title)}</h3>
    <div class="provision-chart-rows">
      ${rows.map(row => `<div class="provision-chart-row">${row.map(([path, label, note, section]) =>
        provisionFlowButton(path, label, note, section, clause)
      ).join("")}</div>`).join("")}
    </div>
  </section>`).join("");
  const regWorkflowBlock = parsedReg && meta?.mod?.workflow && !(parsedReg.regId === "cap123a" && meta.part === "6")
    ? `<details class="workflow-reference" open><summary>${escapeText(meta.meta?.cap ?? meta.mod?.shortLabel ?? "Cap. 123A")} 整體工程流程圖（撳任何步驟睇相關條文）</summary>${renderWorkflow(meta.mod.workflow, clause)}</details>`
    : "";
  const comboDiagrams = isComparison && typeof boComboCatalog !== "undefined" && boComboCatalog[clause]?.diagramKeys?.length
    ? renderDiagramEntries(boComboCatalog[clause].diagramKeys) : "";
  const commencementDiagram = ["§38", "§39A"].includes(clause)
    ? renderDiagramEntries(["legislation-commencement"]) : "";
  const regDiagrams = parsedReg ? getProvisionDiagramHtml(clause, "") : "";
  return `<div class="provision-chart">
    ${picker}${switchBar}${comparisons.map(([, text]) => `<p class="provision-key-comparison">${renderProvisionText(text, clause)}</p>`).join("")}<p class="provision-chart-intro">${renderProvisionText(intro, clause)}</p>
    ${commencementDiagram}${regDiagrams}
    ${clause === "§39C" ? renderValidationComparison() : ""}
    ${workflow ? `
      ${renderWorkflow(workflow, clause)}
      ${comboDiagrams}
      <details class="workflow-reference"${isComparison ? " open" : ""}><summary>${isComparison ? "關鍵小分別逐項對照" : "款項對照同補充資料"}</summary>${referenceGroups}</details>`
      : `${regWorkflowBlock}${comboDiagrams}${referenceGroups}`}
  </div>`;
}

window.addEventListener("resize", () => {
  for (const referenceWindow of referenceWindows.values()) referenceWindow.keepDialogInView();
});

function renderProvisionIndex(framework) {
  const groups = new Map();
  for (const [clause, provision] of Object.entries(boPlainProvisions)) {
    const [part, title] = provision;
    const group = clause.startsWith("Schedule") ? "附表" : part ? `Part ${part}` : "開頭條文";
    if (!groups.has(group)) groups.set(group, []);
    groups.get(group).push(`<li><button type="button" class="source-chip" data-bo-provision="${escapeText(clause)}" aria-haspopup="dialog"><strong>${boText(clause)}</strong> ${escapeText(title)}</button></li>`);
  }
  return `<details class="bo-provision-index"><summary>逐款查閱全部條文</summary>
    ${Array.from(groups, ([group, buttons]) => {
      const [label] = framework.rows.find(([name]) => name.split("（")[0] === group);
      return `<details><summary>${boText(label)}</summary><ul>${buttons.join("")}</ul></details>`;
    }).join("")}</details>`;
}

const provisionSubsectionPath = String.raw`(?:\s*\([\dA-Za-z]+\))+`;
const provisionSectionNumber = String.raw`\d+[A-Z]*`;
const provisionSectionReference = String.raw`${provisionSectionNumber}(?:${provisionSubsectionPath})?`;
const provisionSectionList = String.raw`${provisionSectionReference}(?:\s*(?:、|及|或|至|與|和|／|/)\s*(?:${provisionSectionReference}|${provisionSubsectionPath}))*`;
const regSectionList = String.raw`${provisionSectionReference}(?:\s*(?:、|及|或|至|與|和|／|/|[–-]|,(?!\s*\d+\s*(?:日|個月|年|米|m\b|kPa|小時|級|份|項|號|層|套|%|元)))\s*(?:${provisionSectionReference}|${provisionSubsectionPath}))*`;
const provisionSectionEntry = new RegExp(String.raw`(?<number>${provisionSectionNumber})(?<path>${provisionSubsectionPath})?|(?<shorthand>${provisionSubsectionPath})`, "gi");

const explicitRegPrefix = String.raw`(?:Cap\.?\s*123(?<capLetter>[ACFGHIJKLMNOPQ])(?![–-]\s*(?:Cap\.?\s*)?123)(?:\s*(?:《建築物[（(][^》)\n]+[）)]規例?》|[（(]《建築物[（(][^》)\n]+[）)]規例?》[）)]))?|第\s*123(?<zhCapLetter>[ACFGHIJKLMNOPQ])\s*章(?:\s*《建築物[（(][^》)\n]+[）)]規例?》)?|《建築物[（(](?<zhRegName>[^》)\n]+)[）)]規例?》(?:\s*[（(]第\s*123(?<postCapLetter>[ACFGHIJKLMNOPQ])\s*章[）)])?)`;
const explicitRegSuffix = String.raw`(?:\s*(?:第\s*(?<regZhSec>${regSectionList})\s*條|§\s*(?<regSymSec>${regSectionList})|Reg\.?\s*(?<regEnSec>${regSectionList})|附表\s*(?<regSched>\d+)))?`;
const shortRegCite = String.raw`(?<![A-Za-z])Reg\.?\s*(?<shortRegSec>${regSectionList})`;
const explicitBoSymbol = String.raw`(?:BO\s*)?§\s*(?<boSec>${provisionSectionList})`;

const copAppendixTargetMap = {
  I: "COP:a1(1)",
  II: "COP:a1(2)",
  III: "COP:a1(3)",
  IV: "COP:a2(1)",
  V: "COP:a2(2)",
  VI: "COP:a2(3)",
  VII: "COP:a3(1)",
  VIII: "COP:a3(1)",
  IX: "COP:a3(2)",
  X: "COP:a3(2)",
  XI: "COP:a3(3)"
};

function resolveCopTarget(copCh, copSub, copApp) {
  if (copApp) return copAppendixTargetMap[copApp.toUpperCase()] ?? "";
  if (!copCh) return "";
  if (copCh === "3" && copSub) {
    if (copSub === "1" || copSub === "2") return "COP:c3(1)";
    if (copSub === "3") return "COP:c3(2)";
    if (copSub === "4") return "COP:c3(3)";
    if (copSub === "5" || copSub === "6") return "COP:c3(4)";
    if (copSub === "7") return "COP:c3(5)";
  }
  return `COP:c${copCh}`;
}

const provisionEmphasis = new RegExp([
  String.raw`(?<pnbiNote>PNBI\s*(?:10|[1-9])\b)`,
  String.raw`(?<copRef>(?:CoP|作業守則|守則)\s*(?:第\s*(?<copCh>1[0-2]|[1-9])(?:\.(?<copSub>\d+))?(?:\.\d+)*(?:\([A-Za-z0-9]+\))*(?:[–-](?:\d+(?:\.\d+)*|\([A-Za-z0-9]+\)))?\s*[章節]|附錄\s*(?<copApp>XI|IX|VIII|VII|VI|IV|III|II|X|V|I)(?:\s*\([a-z0-9]+\))?))`,
  String.raw`(?<elsNote>APP-(?:7|55|57|60|61|141)\b)`,
  String.raw`(?<waterLaw>Cap\. 102 第 2 條)`,
  String.raw`(?<fireLaw>Cap\.\s*(?:502|572)\b)`,
  String.raw`(?<regCite>${explicitRegPrefix}${explicitRegSuffix}|${shortRegCite})`,
  String.raw`(?<boSymbol>${explicitBoSymbol})`,
  String.raw`(?<reference>第\s*${regSectionList}\s*條|附表\s*\d+)`,
  String.raw`(?<local>第\s*(?:\([\dA-Za-z]+\)\s*)+(?:(?:、|及|或|至|與|和)\s*(?:\([\dA-Za-z]+\)\s*)+)*[款段節])`,
  String.raw`(?<term>${glossaryTermPattern})`,
  String.raw`(?<time>(?:\d+(?:\.\d+)?|[一二兩三四五六七八九十百]+)\s*(?:(?:個\s*)?月|日|年|星期|小時)(?:\s*(?:之?內|屆滿|期滿|前|後))?(?![\d年月日]))`,
  String.raw`(?<rule>唔可以|唔准|唔需要|不得|不准|毋須|無須|無需|必須|要先|須先|須在|須於|須由|須向|須按|須以|須將|要喺|要由|要向|要按|除非|除外|但書|例外)`
].join("|"), "giu");

const regTitleCodeMap = {
  "管理": "123A",
  "拆卸工程": "123C",
  "規劃": "123F",
  "私家街道及通路": "123G",
  "垃圾槽及垃圾房": "123H",
  "衞生設備標準、水管裝置、排水工程及廁所": "123I",
  "衛生設備標準、水管裝置、排水工程及廁所": "123I",
  "通風系統": "123J",
  "貯油裝置": "123K",
  "上訴": "123L",
  "能源效益": "123M",
  "小型工程": "123N",
  "小型工程（費用）": "123O",
  "小型工程(費用)": "123O",
  "檢驗及修葺": "123P",
  "建造": "123Q"
};

function resolveRegCodeFromName(name) {
  const clean = String(name).replace(/（已廢除）|\(已廢除\)/g, "").trim();
  if (regTitleCodeMap[clean]) return regTitleCodeMap[clean];
  for (const r of getRegCatalogList()) {
    const inner = r.zhTitle.match(/[（(]([^）)]+)[）)]/)?.[1];
    if (inner && inner === clean) return r.code;
  }
  return null;
}

function renderReferenceButton(clause, label, section, path) {
  const source = section ? ` data-reference-source-section="${escapeText(section)}"` : "";
  const pinpoint = path ? ` data-reference-source-path="${escapeText(path)}"` : "";
  return `<button type="button" class="reference-cross" aria-haspopup="dialog" data-reference-clause="${escapeText(clause)}"${source}${pinpoint}>${escapeText(label)}</button>`;
}

function renderRegPageButton(regId, label) {
  return `<button type="button" class="reference-cross reference-cross--reg" data-goto-reg="${escapeText(regId)}">${escapeText(label)}</button>`;
}

function classifySectionQualifier(prefix, contextReg) {
  const scope = prefix.split(/[。；！？\n]/).at(-1);
  const qualifiers = [...scope.matchAll(/《([^》]+)》|(?:第\s*(\d+[A-Z]*)\s*章|\bCap\.?\s*(\d+[A-Z]*)\b)|本條例|呢條例|本例|本規例|呢規例|該規例|(?:上述|該|有關)條例|\bBO\b/gi)];
  const last = qualifiers.at(-1);
  const previous = qualifiers.at(-2);
  if (!last) {
    return contextReg ? { kind: "reg", regCode: contextReg.regCode, regId: contextReg.regId } : { kind: "bo" };
  }
  if (/^(?:本規例|呢規例|該規例)$/.test(last[0])) {
    return contextReg ? { kind: "reg", regCode: contextReg.regCode, regId: contextReg.regId } : { kind: "reg", regCode: "123A", regId: "cap123a" };
  }
  if (/^(?:上述|該|有關)條例$/.test(last[0])) return { kind: "none" };
  if (/^BO$/i.test(last[0]) || /^(?:本條例|呢條例|本例)$/.test(last[0])) return { kind: "bo" };
  const rawCap = last[2] || last[3];
  if (rawCap) {
    const cap = rawCap.toUpperCase();
    if (cap === "123") {
      if (/附屬法例|規例/.test(scope.slice(last.index)) || (previous?.[1] && previous[1] !== "建築物條例")) {
        return { kind: "none" };
      }
      return { kind: "bo" };
    }
    if (/^123[ACFGHIJKLMNOPQ]$/.test(cap)) {
      return { kind: "reg", regCode: cap, regId: "cap" + cap.toLowerCase() };
    }
    return { kind: "none" };
  }
  if (last[1]) {
    if (last[1] === "建築物條例") return { kind: "bo" };
    const inner = last[1].match(/^建築物[（(]([^）)]+)[）)]規例?$/)?.[1];
    const code = inner && resolveRegCodeFromName(inner);
    if (code) return { kind: "reg", regCode: code, regId: "cap" + code.toLowerCase() };
    return { kind: "none" };
  }
  return { kind: "none" };
}

function renderRegSectionList(regCode, label, section, path, includeLeadWord = "") {
  const regId = "cap" + regCode.toLowerCase();
  const mod = getRegModule(regId);
  if (!mod) return renderRegPageButton(regId, includeLeadWord + label);
  const entries = [...label.matchAll(provisionSectionEntry)];
  if (!entries.length) return renderRegPageButton(regId, includeLeadWord + label);
  let root = "";
  let previousPath = "";
  let offset = 0;
  let html = "";
  for (const [index, entry] of entries.entries()) {
    const { number, path: explicitPath, shorthand } = entry.groups;
    if (number) {
      root = `${regCode}:r${number.toUpperCase()}`;
      previousPath = (explicitPath ?? "").replace(/\s+/g, "");
    } else {
      const abbreviatedPath = shorthand.replace(/\s+/g, "");
      const parent = /^\(\d/.test(abbreviatedPath) ? "" : previousPath.slice(0, previousPath.lastIndexOf("("));
      previousPath = parent + abbreviatedPath;
    }
    const start = index === 0 ? 0 : entry.index;
    const end = index === entries.length - 1 ? label.length : entry.index + entry[0].length;
    const text = (index === 0 ? includeLeadWord : "") + label.slice(start, end);
    if (index > 0) html += escapeText(label.slice(offset, start));
    html += hasProvision(root)
      ? renderReferenceButton(root + previousPath, text, section, path)
      : escapeText(text);
    offset = end;
  }
  return html + escapeText(label.slice(offset));
}

const CAP123N_SCHEDULE_URLS = {
  "123N:Schedule1": "https://www.bd.gov.hk/doc/en/building-works/minor-works/minor-works-items/Cap_123N_Schedule_1.pdf",
  "123N:Schedule2": "https://www.bd.gov.hk/doc/en/building-works/minor-works/minor-works-items/Cap_123N_Schedule_2.pdf",
};

function renderExternalScheduleLink(url, label) {
  return `<a class="reference-cross reference-cross--reg" href="${escapeText(url)}" target="_blank" rel="noopener noreferrer">${escapeText(label)} ↗</a>`;
}

function renderRegCitation(match, section, path, contextReg) {
  const g = match.groups;
  if (g.shortRegSec) {
    const code = contextReg?.regCode ?? "123A";
    const leadEnd = match[0].length - g.shortRegSec.length;
    return renderRegSectionList(code, g.shortRegSec, section, path, match[0].slice(0, leadEnd));
  }
  const code = g.capLetter ? `123${g.capLetter.toUpperCase()}`
    : g.zhCapLetter ? `123${g.zhCapLetter.toUpperCase()}`
    : g.postCapLetter ? `123${g.postCapLetter.toUpperCase()}`
    : g.zhRegName ? resolveRegCodeFromName(g.zhRegName)
    : null;
  if (!code) return escapeText(match[0]);
  const regId = "cap" + code.toLowerCase();
  const secStr = g.regZhSec ?? g.regSymSec ?? g.regEnSec;
  if (g.regSched) {
    const target = `${code}:Schedule${g.regSched}`;
    if (CAP123N_SCHEDULE_URLS[target]) return renderExternalScheduleLink(CAP123N_SCHEDULE_URLS[target], match[0]);
    if (hasProvision(target)) return renderReferenceButton(target, match[0], section, path);
  }
  if (!secStr) return contextReg?.regCode === "123A" && code !== "123A"
    ? renderReferenceButton("law:"+code+":",match[0],section,path) : renderRegPageButton(regId, match[0]);
  const mod = getRegModule(regId);
  if (!mod) return renderReferenceButton("law:" + code + ":" + secStr.replace(/\s/g,""), match[0], section, path);
  const secIndex = match[0].lastIndexOf(secStr);
  const head = match[0].slice(0, secIndex);
  const tail = match[0].slice(secIndex + secStr.length);
  const prefixText = head.match(/^(.*?)(第\s*|Reg\.?\s*|§\s*)$/i);
  const leadGroup = prefixText ? prefixText[1] : head;
  const leadWord = prefixText ? prefixText[2] : "";
  return (leadGroup ? renderRegPageButton(regId, leadGroup.trimEnd()) + leadGroup.slice(leadGroup.trimEnd().length) : "") +
    renderRegSectionList(code, secStr + tail, section, path, leadWord);
}

function renderInlineReference(label, section, path, targetKind = "bo", targetRegCode = null) {
  if (targetKind === "reg" && targetRegCode) {
    if (label.startsWith("附表")) {
      const target = `${targetRegCode}:Schedule${label.replace(/[^0-9]/g, "")}`;
      if (CAP123N_SCHEDULE_URLS[target]) return renderExternalScheduleLink(CAP123N_SCHEDULE_URLS[target], label);
      return hasProvision(target)
        ? renderReferenceButton(target, label, section, path)
        : renderRegPageButton("cap" + targetRegCode.toLowerCase(), label);
    }
    return renderRegSectionList(targetRegCode, label, section, path);
  }
  if (!label.startsWith("第") && !label.includes("§")) {
    const reference = "Schedule " + label.replace(/[^0-9]/g, "");
    return Object.hasOwn(boPlainProvisions, reference)
      ? renderReferenceButton(reference, label, section, path)
      : escapeText(label);
  }

  const entries = [...label.matchAll(provisionSectionEntry)];
  let root = "";
  let previousPath = "";
  let offset = 0;
  let html = "";
  for (const [index, entry] of entries.entries()) {
    const { number, path: explicitPath, shorthand } = entry.groups;
    if (number) {
      root = "§" + number.toUpperCase();
      previousPath = (explicitPath ?? "").replace(/\s+/g, "");
    } else {
      const abbreviatedPath = shorthand.replace(/\s+/g, "");
      // A grouped citation omits a repeated section or parent subsection.
      const parent = /^\(\d/.test(abbreviatedPath) ? "" : previousPath.slice(0, previousPath.lastIndexOf("("));
      previousPath = parent + abbreviatedPath;
    }
    const start = index === 0 ? 0 : entry.index;
    const end = index === entries.length - 1 ? label.length : entry.index + entry[0].length;
    const text = label.slice(start, end);
    html += escapeText(label.slice(offset, start));
    html += Object.hasOwn(boPlainProvisions, root)
      ? renderReferenceButton(root + previousPath, text, section, path)
      : escapeText(text);
    offset = end;
  }
  return html + escapeText(label.slice(offset));
}

function renderLocalReference(label, clause, currentPath) {
  const entries = getProvisionMeta(clause)?.rawEntries;
  if (!entries) return escapeText(label);

  const paths = [...label.matchAll(/\([\dA-Za-z]+\)(?:\s*\([\dA-Za-z]+\))*/g)];
  let parentPath = currentPath?.match(/^(?:\([\dA-Za-z]+\))+/)?.[0] ?? "";
  let html = "";
  let offset = 0;
  for (const [index, match] of paths.entries()) {
    const path = match[0].replace(/\s+/g, "");
    // Omitted parent numbers in a list refer to a sibling of the preceding item.
    let parent = /^\(\d/.test(path) ? "" : parentPath.slice(0, parentPath.lastIndexOf("("));
    while (parent && !entries.some(([number]) => number.startsWith(parent + path))) {
      parent = parent.slice(0, parent.lastIndexOf("("));
    }
    const target = parent + path;
    const start = index === 0 ? 0 : match.index;
    const end = index === paths.length - 1 ? label.length : match.index + match[0].length;
    const text = label.slice(start, end);
    html += escapeText(label.slice(offset, start));
    if (entries.some(([number]) => number.startsWith(target))) {
      html += renderReferenceButton(clause + target, text, clause, currentPath);
      parentPath = target;
    } else {
      html += escapeText(text);
    }
    offset = end;
  }
  return html;
}

// Match the event, threshold or consequence as a phrase, so the deciding words stay together.
const provisionKeyPhrase = new RegExp([
  String.raw`拆卸或改動完成之日|代辦工程完工嗰日|完工嗰日嘅(?:相關)?業主`,
  String.raw`(?:由|從)[^。；，、：！？（）()\n]{2,32}?(?:起計|開始計)|(?:拆卸|拆改|改動|工程|勘測|檢驗|修葺)(?:或(?:拆卸|改動|工程|勘測|檢驗|修葺))?(?:完成|完工)(?:之日|嘅日期|嗰日|當日)`,
  String.raw`(?:(?:收到|收妥|送達|發出|註冊|登記|完工|完成|屆滿)[^。；，、：！？（）()\n]{1,18}?(?:之日|嘅日期|嗰日|當日)|(?:獲|取得|攞到)?(?:佔用許可證|入伙紙)發出嘅日期)`,
  String.raw`(?:樓齡到 )?\d+(?:\.\d+)?\s*(?:個月|日|年|星期|小時|米|毫米|平方米|度|%)(?:或(?:以上|以下)|或者(?:以上|以下)|之內|內|或以前|或以後|前|後|以上|以下)(?![\d年月日])`,
  String.raw`(?:書面批准同(?:書面)?(?:開工)?同意|批圖同開工同意|先得到書面批准|得到書面同意|兩個條件都(?:符合|要符合)|有一個條件唔符合|命令已(?:經)?(?:登記|註冊))`,
  String.raw`(?:視為|當作)(?:已同意開工|已經批准|已(?:獲)?批(?:准)?|已撤銷|已送達|已收到|已撤回|獲准|獲批准|同意開工|收到申請)`,
  String.raw`(?:送畀|送達|向)[^。；，、：！？（）()\n]{0,17}?(?:業主立案法團|法團|人(?:員)?追收|臨街處所擁有人|臨街處所嘅業主|(?:土地或處所|所在地|嗰度)嘅業主)`,
  String.raw`(?:冇合理理由|無合理辯解|無合理理由|沒有合理辯解)(?:而)?[^。；，、：！？（）()\n]{0,12}?(?:唔遵從|不遵從|沒有遵從|未有遵從|唔遵令|未有遵守|拒絕)(?:送達佢嘅命令|拆改令|命令|通知)?`,
  String.raw`(?:可處)?(?:罰款|監禁)\s*(?:第\s*\d+\s*級(?:罰款)?|[$＄]\s*[\d,]+|\d+\s*(?:年|個月|日))|(?:可以|可|須|要)(?:被檢控|撤銷註冊|暫停註冊|取消註冊|拒絕同意開工|拒發(?:許可證|入伙紙)|暫緩強制執行|提出上訴|登記命令|追收費用|追討費用|代辦拆改|代拆或代改)`,
  String.raw`(?:毋須|唔需要|不需要|不用|必須|唔可以|不准|不得|要先|須先)(?:先)?(?:攞|獲得|取得|提交|交|委任|發出|開工|動工|施工|進入|佔用|拆卸|開始|舉行|通知|得到)[^。；，、：！？（）()\n]{1,22}(?=[。；，、：！？（）()\n]|$)`,
  String.raw`按需要委出紀律委員會|最少一個轉介門檻|向原訟法庭法官提出上訴|用書面命令加條件或要求|喺警員在場下破門|發書面命令|發書面停工令|向區域法院申請優先拆卸令|向裁判官申請手令|經宣誓嘅證供|樓高三層或以下|唔受第 2A 部規管`,
  String.raw`由行政長官委出|以書面寫明|轉介紀律委員會|提名合資格人士|在場監督|監督工程|核證工程|按監工計劃|有關日期之後|生效日期前|生效日期後|過渡期內|以掛號郵遞|用掛號郵遞|親身送達|張貼喺|視為指明文件|先製作紀錄|銷毀或者處置原來嗰份文件|提供公眾查閱|可供任何人|繳交訂明費用|核證為真確|可接納為證據|先開初步聆訊|撤銷、確認或更改|轉呈上訴法庭|獲豁免受呢條例條文所規限|改變或豁免|指定期內|限期內驗|完成嘅最後日期`,
  String.raw`連住另一處土地或處所|有佔用或使用嗰幢樓宇或嗰項工程|連住某處所|違反《建築物條例》起成|未經(?:建築事務監督)?(?:批准或同意|批准及同意)|冇以書面拒絕兼列明理由|冇合理理由而唔遵從命令|只由一名業主|只向該業主送達|要暫緩強制執行|喺上訴未完結時強制執行|要先送達通知畀上訴人`,
  String.raw`要喺 Gazette（憲報）公布|要按下列各段委任專業人士|委任 Authorized Person（認可人士，AP）統籌工程|批准同開工同意下展開或進行|冇按要求委任|要跟嗰項工程嘅 Simplified Requirements（簡化規定）|監督呢項小型工程|(?:要)?由局長委任|審查申請人的資格|(?:一般建築|專門|小型工程)承建商名冊|可不時委出紀律委員會`,
  String.raw`當作 Building Authority（建築事務監督）已同意開工|施工或開工會同現有或擬建污水隧道工程有衝突|違反《建築物條例》|對生命或財產構成迫切危險|構成危險或可變得危險|位於附表所列地區的第2號地區|伸出地盤界線|已根據呢一條畀同意|監督訂明修葺|進行訂明檢驗|進行嗰項訂明檢驗|監督嗰項訂明修葺|要確保修葺涉及嘅樓宇部分已經變返安全`,
  String.raw`業主要按命令標示門牌|追收白行一趟嘅費用|可以處置嗰啲工程所產生嘅任何物料|親手交畀收件人|用掛號信|貼喺嗰度嘅顯眼位置|製作任何指明文件的紀錄|指明文件紀錄視為製作該指明文件紀錄所據的有關指明文件|可核證指明文件|可獲接納為證據|真誠執行條例|局長可就以下事項訂立規例|唔需要Supervision Plan（監工計劃書）|批准變通原本嘅條例要求|批豁免唔可以削弱規例訂立嘅結構穩定或公眾衞生標準`,
  String.raw`根據第47條發出的上訴通知|行政長官要委任以下人士|一名主席及最少2名成員組成|過半數成員的意見作裁定|主席可投決定票|就訟費作出其認為適合的命令|可追討訟費|出席並作出申述|由大律師或律師代表|進入並檢查|特權及豁免權|主席可就個別聆訊決定|開始實施\*嘅日期|將佢列入名冊|申請仍未處理完|仍繼續實施|根據經宣誓而作的證供|編號(?:GCB1|GS-SP/714-1)圖則|屬訂明類型的招牌`,
].join("|"), "gu");

function isInsideParens(prefix) {
  let depth = 0;
  for (const ch of prefix) {
    if (ch === "（" || ch === "(") depth++;
    else if ((ch === "）" || ch === ")") && depth > 0) depth--;
  }
  return depth > 0;
}

function renderProvisionSegment(value, clause, path, highlightKeyPhrases, contextReg, seenTerms, trailing = "", leading = "") {
  const tokens = [...value.matchAll(provisionEmphasis)];
  let tokenIndex = 0;
  let offset = 0;

  function renderThrough(end, isKeyPhrase = false) {
    let html = "";
    while (tokens[tokenIndex]?.index < end) {
      const match = tokens[tokenIndex++];
      html += escapeText(value.slice(offset, match.index));
      const g = match.groups;
      if (g.pnbiNote) {
        const num = g.pnbiNote.replace(/\D+/g, "");
        const target = `PNBI:n${num}`;
        html += hasProvision(target) && target !== clause
          ? renderReferenceButton(target, match[0], clause, path)
          : escapeText(match[0]);
      } else if (g.copRef) {
        const target = resolveCopTarget(g.copCh, g.copSub, g.copApp);
        const rootTarget = target ? provisionRoot(target) : "";
        html += rootTarget && hasProvision(rootTarget) && rootTarget !== clause
          ? renderReferenceButton(target, match[0], clause, path)
          : escapeText(match[0]);
      } else if (g.elsNote) {
        const code = g.elsNote.slice(4).padStart(3,"0");
        html += `<a class="reference-cross" href="https://www.bd.gov.hk/doc/en/resources/codes-and-references/practice-notes-and-circular-letters/pnap/APP/APP${code}.pdf#page=1" target="_blank" rel="noopener noreferrer">${g.elsNote} ↗</a>`;
      } else if (g.waterLaw) {
        html += renderReferenceButton("law:102:2",match[0],clause,path);
      } else if (g.fireLaw) {
        html += renderReferenceButton(`law:${match[0].slice(-3)}:`, match[0], clause, path);
      } else if (g.regCite) {
        html += renderRegCitation(match, clause, path, contextReg);
      } else if (g.boSymbol) {
        html += renderInlineReference(match[0], clause, path, "bo");
      } else if (g.reference || g.local) {
        const prefix = value.slice(0, match.index);
        const qualifier = contextReg?.regCode==="123A" && /^附表/.test(match[0])
          ? {kind:"bo"} : classifySectionQualifier(prefix, contextReg);
        if (qualifier.kind === "none") html += escapeText(match[0]);
        else if (g.local) html += renderLocalReference(match[0], clause, path);
        else html += renderInlineReference(match[0], clause, path, qualifier.kind, qualifier.regCode);
      } else if (g.term) {
        const preceding = leading + value.slice(0, match.index);
        const following = value.slice(match.index + match[0].length) + trailing;
        html += renderGlossaryButton(match[0], seenTerms, following, isInsideParens(preceding));
      } else if (isKeyPhrase) {
        html += escapeText(match[0]);
      } else {
        const kind = g.time ? "time" : "rule";
        html += `<mark class="provision-mark provision-mark--${kind}">${escapeText(match[0])}</mark>`;
      }
      offset = match.index + match[0].length;
    }
    html += escapeText(value.slice(offset, end));
    offset = end;
    return html;
  }

  let html = "";
  if (highlightKeyPhrases) {
    const cutsToken = position => tokens.some(token =>
      token.index < position && position < token.index + token[0].length);
    const phrases = [...value.matchAll(provisionKeyPhrase)].filter(match =>
      !cutsToken(match.index) && !cutsToken(match.index + match[0].length));
    for (const match of phrases.slice(0, 2)) {
      html += renderThrough(match.index);
      html += `<mark class="provision-mark provision-mark--key">${renderThrough(match.index + match[0].length, true)}</mark>`;
    }
  }
  return html + renderThrough(value.length);
}

function renderProvisionText(text, clause, path, highlightKeyPhrases = false) {
  const parsed = clause ? parseRegClause(clause) : null;
  const value = parsed?.regCode === "123A" ? plainStudyText(String(text ?? "")) : boText(text);
  const contextReg = clause
    ? ((parsed?.regCode === "PNBI" || parsed?.regCode === "COP") ? null : parsed)
    : (current?.startsWith("cap123") ? { regCode: current.slice(3).toUpperCase(), regId: current } : null);
  const seenTerms = new Set();
  const boldPattern = /\*\*([^*\n]+)\*\*/g;
  let lastIndex = 0;
  let out = "";
  let boldMatch;
  while ((boldMatch = boldPattern.exec(value)) !== null) {
    if (boldMatch.index > lastIndex) {
      out += renderProvisionSegment(
        value.slice(lastIndex, boldMatch.index),
        clause,
        path,
        highlightKeyPhrases,
        contextReg,
        seenTerms,
        value.slice(boldMatch.index).replace(/\*\*/g, ""),
        value.slice(0, lastIndex).replace(/\*\*/g, "")
      );
    }
    out += `<strong>${renderProvisionSegment(
      boldMatch[1],
      clause,
      path,
      highlightKeyPhrases,
      contextReg,
      seenTerms,
      value.slice(boldPattern.lastIndex).replace(/\*\*/g, ""),
      value.slice(0, boldMatch.index).replace(/\*\*/g, "")
    )}</strong>`;
    lastIndex = boldPattern.lastIndex;
  }
  if (lastIndex < value.length) {
    out += renderProvisionSegment(
      value.slice(lastIndex),
      clause,
      path,
      highlightKeyPhrases,
      contextReg,
      seenTerms,
      "",
      value.slice(0, lastIndex).replace(/\*\*/g, "")
    );
  }
  return out;
}

function glossaryDisplayLabel(label, entry, seenTerms) {
  // Keep inline Chinese copy clean; official English terms remain visible in the popup dialog on click.
  seenTerms.add(entry);
  return label;
}

function renderGlossaryButton(label, seenTerms = new Set(), following = "", inParens = false) {
  const entry = glossaryEntry(label);
  if (!entry) return escapeText(label);
  const display = glossaryDisplayLabel(label, entry, seenTerms, following, inParens);
  return `<button type="button" class="provision-mark provision-mark--term glossary-term" data-bo-term="${escapeText(entry[0])}" aria-haspopup="dialog">${escapeText(display)}</button>`;
}

// Existing chart controls and dialog headings need plain text to keep a single interactive element.
const glossaryTextPattern = new RegExp(glossaryTermPattern, "giu");

function glossaryLabels(text) {
  const seenTerms = new Set();
  return text.replace(glossaryTextPattern, (label, offset) => {
    const entry = glossaryEntry(label);
    return entry ? glossaryDisplayLabel(label, entry, seenTerms, text.slice(offset + label.length), isInsideParens(text.slice(0, offset))) : label;
  });
}

function openGlossaryDefinition(trigger, parent) {
  const [english, chinese, meaning, clause, , official] = glossaryEntry(trigger.dataset.boTerm);
  const origin = parent?.captureOrigin(trigger, false);
  const source = clause ? renderReferenceButton(clause, `睇 ${boText(clause)}`) : "";
  const external = official ? `<a href="${escapeText(official[1])}" target="_blank" rel="noopener noreferrer">${escapeText(official[0])} ↗</a>` : "";
  const body = `<div class="reference-item provision-principle glossary-definition">
    ${renderGlossaryDiagrams(english)}
    ${meaning.split("\n").map(paragraph => `<p>${escapeText(paragraph)}</p>`).join("")}
    ${source || external ? `<div class="source-row">${source}${external}</div>` : ""}
  </div>`;
  openReferenceWindow(`term:${parent?.dialog.id ?? "page"}:${english}`, (window, anchor) => {
    window.showFrameworkDialog(`${english}（${chinese}）`, body, null, anchor);
    window.setOrigin(origin);
    window.dialog.addEventListener("keydown", event => {
      if (event.key === "Escape") window.dialog.close();
    });
    if (!origin) window.dialog.addEventListener("close", () => trigger.focus({ preventScroll: true }), { once: true });
  }, parent);
}

function renderPrincipleButton(section, path = "") {
  return `<button type="button" class="principle-button" aria-haspopup="dialog" data-principle-section="${escapeText(section)}" data-principle-path="${escapeText(path)}">背後原理</button>`;
}

function isProvisionInactive(section, path = "") {
  const meta = getProvisionMeta(section);
  if (!meta) return false;
  if (!meta.isReg) {
    return /^(?:已廢除|因時效已過而略去)/.test(meta.title) ||
      meta.rawEntries.some(([label, text]) => splitProvisionPath(label).join("") === path && text === "原文註明呢個編號已廢除或略去。");
  }
  return /(?:^|[（(])(?:已廢除|已失時效而略去)(?:$|[）)])/.test(meta.title) &&
    meta.rawEntries.every(([, text]) => /已廢除|已失時效而略去/.test(text));
}

function getProvisionCombos(section, path = "") {
  if (typeof boComboOrder === "undefined" || typeof boComboCatalog === "undefined") return [];
  if (isProvisionInactive(section, path)) return [];
  const target = path ? `${section}${path}` : section;
  const matches = [];
  for (const id of boComboOrder) {
    const combo = boComboCatalog[id];
    if (!combo) continue;
    const exact = combo.triggers.includes(target);
    const sectionAny = !path && combo.triggers.some(ref => ref === section || ref.startsWith(`${section}(`));
    if (exact || sectionAny) matches.push({ combo, exact });
  }
  matches.sort((a, b) => Number(b.exact) - Number(a.exact));
  return matches.map(item => item.combo);
}

function renderComboButton(section, path = "") {
  const combos = getProvisionCombos(section, path);
  if (!combos.length) return "";
  const label = describePrincipleTarget(section, path);
  return `<button type="button" class="combo-button" aria-haspopup="dialog" data-combo-section="${escapeText(section)}" data-combo-path="${escapeText(path)}" aria-label="${escapeText(label)}相關組合拳（共 ${combos.length} 組）">組合拳</button>`;
}

function isCurrentComboRow(matchRefs, activeSection, activePath = "") {
  if (!activeSection || !Array.isArray(matchRefs)) return false;
  if (!activePath) {
    return matchRefs.some(ref => ref === activeSection || ref.startsWith(`${activeSection}(`));
  }
  const exactTarget = `${activeSection}${activePath}`;
  return matchRefs.includes(exactTarget) || matchRefs.some(ref => exactTarget.startsWith(`${ref}(`));
}

function renderComboPanel(combo, activeSection = "", activePath = "", hidden = false) {
  const firstRefSection = combo.triggers.find(ref => /^(§\d+[A-Z]*|Schedule \d+)/.test(ref))?.match(/^(§\d+[A-Z]*|Schedule \d+)/)?.[1] ?? "";
  const proseSection = activeSection || firstRefSection;
  const prosePath = activeSection ? activePath : "";
  const diagrams = typeof renderDiagramEntries === "function" && combo.diagramKeys?.length
    ? renderDiagramEntries(combo.diagramKeys) : "";
  const rowsHtml = combo.table.rows.map(([matchRefs, clauseLabel, ...cells]) => {
    const isCurrent = isCurrentComboRow(matchRefs, activeSection, activePath);
    const rowSection = matchRefs[0]?.match(/^(§\d+[A-Z]*|Schedule \d+)/)?.[1] || proseSection;
    const rowPath = rowSection === activeSection ? prosePath : "";
    const tag = isCurrent ? '<br><span class="combo-current-tag">你而家睇緊</span>' : "";
    return `<tr${isCurrent ? ' class="is-current-clause"' : ""}>
      <th scope="row">${renderProvisionText(clauseLabel, rowSection, rowPath)}${tag}</th>
      ${cells.map(cell => `<td>${renderProvisionText(cell, rowSection, rowPath)}</td>`).join("")}
    </tr>`;
  }).join("");
  const principleHtml = combo.principle.split("\n").filter(Boolean)
    .map(p => `<p>${renderProvisionText(p, proseSection, prosePath)}</p>`).join("");
  const scenarioHtml = combo.scenario.split("\n").filter(Boolean)
    .map(p => `<p>${renderProvisionText(p, proseSection, prosePath)}</p>`).join("");
  const flowButton = combo.flowKey && Object.hasOwn(boComparisonFlows, combo.flowKey)
    ? `<div class="combo-actions"><button type="button" class="comparison-switch-button" data-combo-flow="${escapeText(combo.flowKey)}">⇄ 開啟互動分流 Flowchart：${escapeText(boComparisonFlows[combo.flowKey].shortTitle)}</button></div>` : "";
  return `<section class="combo-panel" data-combo-panel="${escapeText(combo.id)}"${hidden ? " hidden" : ""}>
    <header class="combo-head">
      <h3>${escapeText(combo.title)}</h3>
      <p class="combo-range">${escapeText(boText(combo.range))}</p>
    </header>
    <p class="combo-oneliner">${renderProvisionText(combo.oneLiner, proseSection, prosePath)}</p>
    ${diagrams}
    <div class="combo-table-wrap" tabindex="0" role="region" aria-label="${escapeText(combo.title)}對照表">
      <table class="combo-table">
        <thead><tr>${combo.table.headers.map(h => `<th scope="col">${escapeText(h)}</th>`).join("")}</tr></thead>
        <tbody>${rowsHtml}</tbody>
      </table>
    </div>
    <section class="combo-section-block">
      <div class="detail-label">點解 BO 要拆開呢幾條？</div>
      ${principleHtml}
    </section>
    <section class="combo-scenario">
      <div class="detail-label">實戰／面試情境</div>
      ${scenarioHtml}
    </section>
    ${flowButton}
  </section>`;
}

function openComboDialog(combos, activeSection, activePath, dialogTitle, trigger, parent, key) {
  const tabs = combos.length > 1
    ? `<div class="combo-tabs" role="tablist" aria-label="相關組合拳">${combos.map((combo, index) =>
      `<button type="button" class="combo-tab" role="tab" aria-selected="${index === 0}" data-combo-tab="${escapeText(combo.id)}">${escapeText(combo.shortTitle)}</button>`
    ).join("")}</div>` : "";
  const panels = combos.map((combo, index) => renderComboPanel(combo, activeSection, activePath, index > 0)).join("");
  const body = `<div class="reference-item provision-combo">${tabs}${panels}</div>`;
  const origin = parent?.captureOrigin(trigger, false);
  openReferenceWindow(key, (window, anchorWindow) => {
    window.showFrameworkDialog(dialogTitle, body, "bo", anchorWindow);
    window.setOrigin(origin);
    window.dialog.addEventListener("keydown", event => {
      if (event.key === "Escape") window.dialog.close();
    });
    if (!origin) window.dialog.addEventListener("close", () => trigger.focus({ preventScroll: true }), { once: true });
  }, parent);
}

function openProvisionCombo(trigger, parent) {
  const { comboSection: section, comboPath: path = "" } = trigger.dataset;
  const combos = getProvisionCombos(section, path);
  if (!combos.length) return;
  const provisionLabel = describePrincipleTarget(section, path);
  const key = `combo:${parent?.dialog.id ?? "page"}:${section}:${path}`;
  openComboDialog(combos, section, path, `${provisionLabel}｜組合拳`, trigger, parent, key);
}

function openComboById(comboId, trigger, parent) {
  const combo = typeof boComboCatalog !== "undefined" ? boComboCatalog[comboId] : null;
  if (!combo) return;
  const key = `combo:${parent?.dialog.id ?? "page"}:id:${comboId}`;
  openComboDialog([combo], "", "", `${combo.shortTitle}｜組合拳`, trigger, parent, key);
}

function renderEnglishButton(section, path = "") {
  const entry = getRegEntry(section)?.entry;
  const clause = entry?.officialClauses?.[path];
  if (clause) {
    const url = entry.sourceUrl.replace(/#.*$/, "") + "#page=" + clause.page;
    return `<a class="english-button" href="${escapeText(url)}" target="_blank" rel="noopener noreferrer" aria-label="英文原文 ${escapeText(path)}，PDF 第 ${clause.page} 頁">英文原文 ↗</a>`;
  }
  return `<button type="button" class="english-button" aria-haspopup="dialog" data-english-section="${escapeText(section)}" data-english-path="${escapeText(path)}">英文原文</button>`;
}

let newsBySectionCache;

function newsMatchesTarget(ref, section, path = "") {
  const match = ref.match(/^(§\d+[A-Z]*|Schedule \d+)(.*)$/);
  if (!match || match[1] !== section) return false;
  if (!path) return true;
  const refPath = match[2];
  return refPath === path || refPath.startsWith(`${path}(`);
}

function getProvisionNews(section, path = "") {
  if (typeof boNewsItems === "undefined") return [];
  if (!newsBySectionCache) {
    newsBySectionCache = new Map();
    const sorted = Object.values(boNewsItems).sort((a, b) => b[0].localeCompare(a[0]));
    for (const item of sorted) {
      const sections = new Set(item[5].map(ref => ref.match(/^(§\d+[A-Z]*|Schedule \d+)/)?.[1]).filter(Boolean));
      for (const root of sections) {
        if (!newsBySectionCache.has(root)) newsBySectionCache.set(root, []);
        newsBySectionCache.get(root).push(item);
      }
    }
  }
  const candidates = newsBySectionCache.get(section);
  if (!candidates) return [];
  if (!path) return candidates;
  return candidates.filter(item => item[5].some(ref => newsMatchesTarget(ref, section, path)));
}

function renderNewsButton(section, path = "") {
  const items = getProvisionNews(section, path);
  if (!items.length) return "";
  const label = describePrincipleTarget(section, path);
  return `<button type="button" class="news-button" aria-haspopup="dialog" data-news-section="${escapeText(section)}" data-news-path="${escapeText(path)}" aria-label="${escapeText(label)}相關新聞（共 ${items.length} 則）">新聞</button>`;
}

function formatNewsProvisionRef(ref) {
  return ref.replace(/^§(.+)$/, "第 $1 條").replace(/^Schedule (\d+)$/, "附表 $1");
}

function openProvisionNews(trigger, parent) {
  const { newsSection: section, newsPath: path } = trigger.dataset;
  const items = getProvisionNews(section, path);
  const provisionLabel = describePrincipleTarget(section, path);
  const cards = items.map(([date, tag, title, summary, url, provisions]) => {
    const cited = provisions.map(formatNewsProvisionRef).join("、");
    const paragraphs = summary.split("\n").map(paragraph => `<p>${renderProvisionText(paragraph, section, path)}</p>`).join("");
    return `<article class="news-card">
      <div class="news-card-head">
        <time class="news-date" datetime="${escapeText(date)}">${escapeText(date)}</time>
        ${tag ? `<span class="news-tag">${escapeText(tag)}</span>` : ""}
      </div>
      <h3>${escapeText(title)}</h3>
      ${paragraphs}
      <p class="news-provisions">相關條文：${renderProvisionText(cited, section, path)}</p>
      <a href="${escapeText(url)}" target="_blank" rel="noopener noreferrer">睇屋宇署新聞公報原文 ↗</a>
    </article>`;
  }).join("");
  const body = `<div class="reference-item provision-news">
    <p class="news-meta">屋宇署新聞公報（涵蓋多個年份）· 共 ${items.length} 則相關新聞</p>
    <div class="news-list">${cards}</div>
    <p class="news-archive-link"><a href="https://www.bd.gov.hk/tc/whats-new/press-releases/index.html" target="_blank" rel="noopener noreferrer">瀏覽屋宇署全部新聞公報 ↗</a></p>
  </div>`;
  const origin = parent?.captureOrigin(trigger, false);
  if (origin) origin.label = provisionLabel;
  const key = `news:${parent?.dialog.id ?? "page"}:${section}:${path}`;
  openReferenceWindow(key, (window, anchorWindow) => {
    window.showFrameworkDialog(`${provisionLabel}｜新聞`, body, null, anchorWindow);
    window.setOrigin(origin);
    window.dialog.addEventListener("keydown", event => {
      if (event.key === "Escape") window.dialog.close();
    });
    if (!origin) window.dialog.addEventListener("close", () => trigger.focus({ preventScroll: true }), { once: true });
  }, parent);
}

function splitProvisionPath(label) {
  const [number, qualifier = ""] = label.split("｜");
  if (/^(?:\d+\.\d+|附錄 [IVX]+)(?:>|$)/.test(number)) return number.split(">");
  const [prefix] = number.match(/^(?:\([\dA-Za-z]+\))*/);
  const tail = number.slice(prefix.length).trim();
  const parts = prefix.match(/\([\dA-Za-z]+\)/g) ?? [];
  if (/^-\([\dA-Za-z]+\)$/.test(tail)) {
    parts[parts.length - 1] += ` 至 ${tail.slice(1)}`;
  } else {
    const group = tail || (["續文", "但書"].includes(qualifier) ? "" : qualifier);
    if (group) {
      const markers = group.match(/(?:\([\dA-Za-z]+\))+$/)?.[0] ?? "";
      parts.push(group.slice(0, group.length - markers.length).trim(), ...(markers.match(/\([\dA-Za-z]+\)/g) ?? []));
    }
  }
  return parts;
}

function formatEnglishMarker(part) {
  const feeItem = part.match(/^第 (\d+[A-Z]?(?: 至 \d+)?) 項$/);
  if (feeItem) return `Item ${feeItem[1].replace(" 至 ", "–")}`;
  const oldSec = part.match(/^舊例第\s*(\d+[A-Za-z]*)\s*條$/);
  if (oldSec) return `Section ${oldSec[1]}`;
  const col = part.match(/^表\s*([AB])\s*欄第\s*(\d+[A-Za-z]*)\s*項$/);
  if (col) return `Column ${col[1]}, Item ${col[2]}`;
  const row = part.match(/^表第\s*(\d+)\s*行$/);
  if (row) return `Row ${row[1]}`;
  if (part.includes("（")) return part.split("（", 1)[0].trim();
  return part.replace(" 至 ", "–");
}

function englishRowMatchesPath(label, targetPath) {
  if (!targetPath) return true;
  const parts = splitProvisionPath(label);
  let acc = "";
  for (const part of parts) {
    acc += part;
    if (acc === targetPath) return true;
  }
  return false;
}

function renderEnglishTree(rows, targetPath, section) {
  const targetDepth = targetPath ? splitProvisionPath(targetPath).length : 0;
  const root = { items: [], children: new Map() };
  for (const [label, text] of rows) {
    const parts = splitProvisionPath(label);
    const displayParts = targetDepth > 1 ? parts.slice(targetDepth - 1) : parts;
    let node = root;
    for (const part of displayParts) {
      if (!node.children.has(part)) {
        const child = { part, items: [], children: new Map() };
        node.children.set(part, child);
        node.items.push(child);
      }
      node = node.children.get(part);
    }
    node.items.push({ text, label });
  }
  const renderItems = (items, depth) => items.map(item => {
    if (!item.items) {
      return `<li class="english-copy"><p>${section?.startsWith("123A:") ? renderAdminEnglish(item.text,section,item.label) : escapeText(item.text)}</p></li>`;
    }
    const marker = formatEnglishMarker(item.part);
    const hideDuplicateDefLabel = item.items.length > 0 && !item.items[0].items &&
      item.items[0].text.toLowerCase().startsWith(marker.toLowerCase());
    const markerHtml = marker && !hideDuplicateDefLabel
      ? `<div class="english-marker">${escapeText(marker)}</div>` : "";
    return `<li class="english-branch" data-depth="${depth}">${markerHtml}<ol role="list">${renderItems(item.items, depth + 1)}</ol></li>`;
  }).join("");
  return `<ol class="english-tree" role="list" lang="en">${renderItems(root.items, 0)}</ol>`;
}

function openProvisionEnglish(trigger, parent) {
  const { englishSection: section, englishPath: path } = trigger.dataset;
  const meta = getProvisionMeta(section);
  if (!meta) return;
  const [enTitle = "", rows = []] = meta.english ?? [];
  const parsedReg = parseRegClause(section);
  const isInspectionReg = parsedReg?.regCode === "123P";
  const targetPath = isInspectionReg && path === "正文" ? "" : path;
  const fullText = parsedReg?.regCode === "123A" && targetPath &&
    !targetPath.startsWith("(") && !rows.some(([label]) => label === targetPath);
  const matched = fullText ? rows : rows.filter(([label]) => englishRowMatchesPath(label, targetPath));
  const provisionLabel = describePrincipleTarget(section, path);
  const enSectionTitle = parsedReg
    ? `Cap. ${parsedReg.regCode} ${parsedReg.regKey.startsWith("Schedule")
      ? parsedReg.regKey.replace(/Schedule(\d+)$/, "Schedule $1")
      : `${isInspectionReg ? "Section" : "Regulation"} ${parsedReg.regKey.slice(1)}`}`
    : section.replace(/^§(.+)$/, "Section $1");
  const enSource = parsedReg ? meta.sourceUrl : `${references.bo[2]}!en?xpid=${encodeURIComponent(meta.anchor)}`;
  const versionText = parsedReg
    ? `${meta.meta?.cap ?? "Cap. 123A"} (${meta.versionLabel || "Consolidated"})`
    : `Cap. 123 (Version ${boEnglishVersion})`;
  const headingLine = enTitle ? `${enSectionTitle} — ${enTitle}` : enSectionTitle;
  const includeLeadIns = isInspectionReg ? Boolean(targetPath) : parsedReg?.regCode === "123A" && targetPath.startsWith("(");
  const leadIns = includeLeadIns
    ? rows.filter(([label]) => label !== targetPath && targetPath.startsWith(label)).map(([label, text]) => {
        const marker = splitProvisionPath(label).map(formatEnglishMarker).join("");
        const wording = isInspectionReg ? escapeText(text) : renderAdminEnglish(text, section, label);
        return `<p class="principle-context" lang="en">${escapeText(marker)}${marker ? " " : ""}${wording}</p>`;
      }).join("")
    : "";
  const content = matched.length
    ? leadIns + renderEnglishTree(matched, fullText ? "" : targetPath, section)
    : '<p class="principle-context">可以用下面條連結查閱官方英文原文。</p>';
  const body = `<div class="reference-item provision-english">
    <p class="english-meta" lang="en"><strong>${escapeText(headingLine)}</strong> · ${escapeText(versionText)}</p>
    ${fullText ? '<p class="detail-label">以下係全條英文，方便核對定義同上文。</p>' : ""}
    ${content}
    <a href="${escapeText(enSource)}" target="_blank" rel="noopener noreferrer">喺電子法例睇英文官方原文 ↗</a>
  </div>`;
  const origin = parent?.captureOrigin(trigger, false);
  if (origin) origin.label = provisionLabel;
  const key = `english:${parent?.dialog.id ?? "page"}:${section}:${path}`;
  openReferenceWindow(key, (window, anchorWindow) => {
    window.showFrameworkDialog(`${provisionLabel}｜英文原文`, body, null, anchorWindow);
    window.setOrigin(origin);
    window.dialog.addEventListener("keydown", event => {
      if (event.key === "Escape") window.dialog.close();
    });
    if (!origin) window.dialog.addEventListener("close", () => trigger.focus({ preventScroll: true }), { once: true });
  }, parent);
}

function describePrincipleTarget(section, path) {
  const parsedReg = parseRegClause(section);
  const article = parsedReg
    ? boText(parsedReg.root)
    : section.replace(/^§(.+)$/, "第 $1 條").replace(/^Schedule (\d+)$/, "附表 $1");
  return [article, section === "Schedule 7" ? path.replace(/^舊例第/, "第") : path].filter(Boolean).join(" ");
}

// Tables, definitions and ranges use named branches as well as numbered ones.
function provisionStudyNote(section, path, entries) {
  const meta = getProvisionMeta(section);
  const clauses = meta?.clausePrinciples ?? {};
  if (clauses[path]) return { text: clauses[path], scope: path };
  const official = meta?.officialClauses?.[path];
  if (official?.explanation) return { text: official.explanation, scope: path };

  if (path) {
    for (const [label] of entries) {
      const parts = splitProvisionPath(label);
      let ancestor = "";
      let closest = "";
      for (const part of parts) {
        ancestor += part;
        if (ancestor === path) {
          if (section === "§2" && label.includes("｜") && part.includes("（")) {
            const definition = glossaryEntry(part);
            if (definition) return { text: definition[2], scope: path };
          }
          if (closest) return { text: clauses[closest], scope: closest };
          break;
        }
        if (clauses[ancestor]) closest = ancestor;
      }
    }
  }
  return { text: meta?.sectionPrinciple ?? "", scope: "" };
}

// Reuse the clause popup handler inside SVG without adding HTML buttons to SVG text.
function renderRegFigures(ids) {
  const html=renderDiagramEntries(ids);
  if(!ids.some(id=>id.startsWith("reg123a-"))) return html;
  return html.replace(/<figcaption>(.*?)<\/figcaption>|<p>([^<>]*)<\/p>|<text ([^>]+)>([^<>]+)<\/text>/g,
    (tag,caption,note,attrs,label)=>{
      if (caption || note) {
        const el=caption ? "figcaption" : "p";
        return "<"+el+">"+renderProvisionText(caption||note,"123A:r1","")+"</"+el+">";
      }
      const linked=label.replace(/(?:Reg\.\s*|第\s*|§)\d+[A-Z]*(?:\([\dA-Za-z]+\))*(?:\s*(?:至|,|、|–|-)\s*(?:\d+[A-Z]*(?:\([\dA-Za-z]+\))*|\([\dA-Za-z]+\)))*\s*條?/g, ref=>{
        if(ref.startsWith("第")&&!ref.includes("條")) return ref;
        const buttons=ref.startsWith("§") ? renderInlineReference(ref,"123A:r1","") : renderRegSectionList("123A",ref,"123A:r1","");
        return buttons.replace(/<button [^>]*data-reference-clause="([^"]+)"[^>]*>(.*?)<\/button>/g,
          '<tspan role="button" tabindex="0" style="cursor:pointer;text-decoration:underline" data-reference-clause="$1">$2</tspan>');
      });
      return "<text "+attrs+">"+linked+"</text>";
    });
}
document.addEventListener("keydown",event=>{
  if (["Enter"," "].includes(event.key) && event.target.matches?.("tspan[data-reference-clause]")) {
    event.preventDefault();
    event.target.dispatchEvent(new MouseEvent("click",{bubbles:true}));
  }
});
function getProvisionDiagramHtml(section, path = "") {
  const regIds = typeof regProvisionDiagramMap !== "undefined" ? regProvisionDiagramMap[section]?.[path] : null;
  if (regIds?.length && typeof renderDiagramEntries === "function") return renderRegFigures(regIds);
  return typeof renderProvisionDiagrams === "function" ? renderProvisionDiagrams(section, path) : "";
}

function renderPracticeChecklists(title, groups, section, path) {
  if (!groups.length) return "";
  return `<details class="principle-cop principle-cop-drawer" aria-label="${escapeText(title)}">
    <summary class="principle-cop-summary"><span>${escapeText(title)}</span><span class="principle-cop-count">${groups.length} 組</span></summary>
    <div class="principle-cop-list">
    ${groups.map(({ title, items, href, page, sourceLabel, links = [] }) => `
      <details class="principle-cop-details">
        <summary class="principle-schedule-title">${escapeText(title)}</summary>
        <div class="principle-schedule-body">
          <ul class="principle-items">${items.map(item =>
            `<li class="principle-item">${renderProvisionText(item, section, path)}</li>`).join("")}</ul>
          <a href="${escapeText(href)}" target="_blank" rel="noopener noreferrer">${escapeText(sourceLabel ?? `屋宇署守則第 ${page} 頁`)} ↗</a>
          ${links.length ? `<div class="source-row">${links.map(([label, url]) =>
            `<a class="source-chip" href="${escapeText(url)}" target="_blank" rel="noopener noreferrer">${escapeText(label)} ↗</a>`).join("")}</div>` : ""}
        </div>
      </details>`).join("")}
    </div>
  </details>`;
}

function openProvisionPrinciple(trigger, parent) {
  const { principleSection: section, principlePath: path } = trigger.dataset;
  const meta = getProvisionMeta(section);
  if (!meta) return;
  const inactive = isProvisionInactive(section, path);
  const note = provisionStudyNote(section, path, meta.rawEntries);
  const comparison = meta.ruleComparisons?.find(([paths]) => paths.includes(path))?.[1];
  const provisionLabel = describePrincipleTarget(section, path);
  const official = meta.officialClauses?.[path];
  const source = official ? `${meta.sourceUrl.split("#")[0]}#page=${official.page}` : meta.sourceUrl;
  const explanation = inactive && !(meta.isReg && note.text)
    ? "呢個編號已廢除或略去。查舊個案時，要對返當時有效嘅版本。"
    : note.text;
  const comparisonParagraph = comparison && !inactive
    ? `<p class="provision-key-comparison">${renderProvisionText(comparison, section, path)}</p>` : "";
  const scope = !inactive && note.scope !== path
    ? `<p class="detail-label">${escapeText(describePrincipleTarget(section, note.scope))} 嘅整體原理</p>` : "";
  const reg = parseRegClause(section);
  const mbisChecklists = !inactive && reg?.regId === "cap123p" && typeof reg123pMbisPractice === "function"
    ? reg123pMbisPractice(reg.regKey, path) : [];
  const pnbiChecklists = !inactive && (!reg || reg.regId === "cap123p") && typeof reg123pPnbiPractice === "function"
    ? reg123pPnbiPractice(reg?.regKey ?? section, path) : [];
  const [lead, ...details] = (explanation ?? "").split("\n").filter(Boolean);
  const paragraph = value => {
    const isExample = value.startsWith("**例子**");
    return `<p${isExample ? ' class="principle-example"' : ""}>${renderProvisionText(value, section, note.scope)}</p>`;
  };
  const fromDiagram = Boolean(trigger.closest(".principle-diagrams"));
  const diagrams = !inactive ? getProvisionDiagramHtml(section, path) : "";
  // Render structured cards (### open, ###? collapsible), pipe tables, main items (- ), and sub-items (  - ).
  const renderDetailBlocks = lines => {
    const out = [];
    let cardTag = "";
    let inList = false;
    let inSubList = false;
    let openLi = false;
    const renderCell = value => value.trim().split(/<br\s*\/?>/i).map(part => renderProvisionText(part.trim(), section, note.scope)).join("<br>");
    const isTableLine = value => /^\s*\|.+\|\s*$/.test(value);
    const isTableDivider = value => /^\s*\|[\s:-]+(\|[\s:-]+)*\|\s*$/.test(value);
    const splitTableRow = value => value.trim().replace(/^\|/, "").replace(/\|$/, "").split("|");
    const closeSubList = () => {
      if (inSubList) { out.push("</ul>"); inSubList = false; }
    };
    const closeLi = () => {
      closeSubList();
      if (openLi) { out.push("</li>"); openLi = false; }
    };
    const closeList = () => {
      closeLi();
      if (inList) { out.push("</ul>"); inList = false; }
    };
    const closeCard = () => {
      closeList();
      if (cardTag) { out.push(`</div></${cardTag}>`); cardTag = ""; }
    };
    for (let i = 0; i < lines.length; i += 1) {
      const raw = lines[i];
      if (isTableLine(raw) && i + 1 < lines.length && isTableDivider(lines[i + 1])) {
        closeList();
        const headers = splitTableRow(raw);
        i += 2;
        const rows = [];
        while (i < lines.length && isTableLine(lines[i])) {
          rows.push(splitTableRow(lines[i]));
          i += 1;
        }
        i -= 1;
        out.push(`<div class="principle-table-wrap" tabindex="0" role="region" aria-label="第 4 條及附表對照表"><table class="principle-table"><thead><tr>${headers.map(h => `<th scope="col">${renderCell(h)}</th>`).join("")}</tr></thead><tbody>${rows.map(cells => `<tr>${cells.map(cell => `<td>${renderCell(cell)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`);
        continue;
      }
      const diagramId = meta.isReg && /^\[\[diagram:([a-z0-9-]+)\]\]$/.exec(raw)?.[1];
      if (diagramId) {
        closeCard();
        if (!inactive) out.push(renderRegFigures([diagramId]));
        continue;
      }
      if (raw.startsWith("###? ")) {
        closeCard();
        const heading = raw.slice(5).trim();
        out.push(`<details class="principle-schedule-card principle-schedule-collapsible"><summary class="principle-schedule-title"><span class="principle-schedule-label">${renderProvisionText(heading, section, note.scope)}</span></summary><div class="principle-schedule-body">`);
        cardTag = "details";
        continue;
      }
      if (raw.startsWith("### ")) {
        closeCard();
        const heading = raw.slice(4).trim();
        out.push(`<section class="principle-schedule-card"><h4 class="principle-schedule-title">${renderProvisionText(heading, section, note.scope)}</h4><div class="principle-schedule-body">`);
        cardTag = "section";
        continue;
      }
      const subMatch = /^  +-\s+(.+)$/.exec(raw);
      if (subMatch) {
        if (!inList) { out.push('<ul class="principle-items">'); inList = true; }
        if (!openLi) { out.push('<li class="principle-item">'); openLi = true; }
        if (!inSubList) { out.push('<ul class="principle-subitems">'); inSubList = true; }
        out.push(`<li class="principle-subitem">${renderProvisionText(subMatch[1], section, note.scope)}</li>`);
        continue;
      }
      const itemMatch = /^-\s+(.+)$/.exec(raw);
      if (itemMatch) {
        closeLi();
        if (!inList) { out.push('<ul class="principle-items">'); inList = true; }
        out.push(`<li class="principle-item">${renderProvisionText(itemMatch[1], section, note.scope)}`);
        openLi = true;
        continue;
      }
      closeList();
      out.push(paragraph(raw));
    }
    closeCard();
    return out.join("");
  };
  const detailHtml = renderDetailBlocks(details);
  const studyNotePath = official?.studyNotePath;
  const relatedNote = studyNotePath ? meta.clausePrinciples[studyNotePath] : "";
  const relatedHtml = relatedNote
    ? `<details class="principle-schedule-card principle-schedule-collapsible"${official.studyNoteExpanded ? " open" : ""}><summary class="principle-schedule-title"><span class="principle-schedule-label">相關原理同例子</span></summary><div class="principle-schedule-body">${renderDetailBlocks(relatedNote.split("\n").filter(Boolean))}</div></details>`
    : "";
  const comboJump = !inactive && getProvisionCombos(section, path).length
    ? `<button type="button" class="combo-jump-button" data-combo-section="${escapeText(section)}" data-combo-path="${escapeText(path)}">⇄ 睇呢條嘅「組合拳」對照</button>` : "";
  const clauseJump = fromDiagram && path && !inactive
    ? `<button type="button" class="source-chip" data-reference-clause="${escapeText(section + path)}" data-reference-source-section="${escapeText(section)}" data-reference-source-path="${escapeText(path)}">睇 ${escapeText(provisionLabel)} 條文</button>` : "";
  const actionsRow = clauseJump || comboJump
    ? `<div class="combo-actions">${clauseJump}${comboJump}</div>` : "";
  const forms = inactive ? "" : renderSubmissionForms(section, path, meta.showFormsFirst);
  const sources = inactive ? [] : meta.principleSources?.[path] ?? [];
  const practiceSources = sources.length
    ? `<ul class="submission-forms" aria-label="屋宇署作業守則及備考">${sources.map(([label, href]) =>
      `<li><a href="${escapeText(href)}" target="_blank" rel="noopener noreferrer">${escapeText(label)} ↗</a></li>`).join("")}</ul>`
    : "";
  const body = `<div class="reference-item provision-principle">${meta.showFormsFirst ? forms : ""}${scope}${lead ? paragraph(lead) : ""}${diagrams}${comparisonParagraph}${detailHtml}${relatedHtml}${renderPracticeChecklists("進階查表｜PNBI 作業備考細節", pnbiChecklists, section, path)}${renderPracticeChecklists("進階查表｜MBIS 作業守則細節", mbisChecklists, section, path)}${meta.showFormsFirst ? "" : forms}${actionsRow}
    ${practiceSources}<a href="${escapeText(source)}" target="_blank" rel="noopener noreferrer">睇 ${escapeText(official ? path : describePrincipleTarget(section, ""))} 官方原文 ↗</a>
  </div>`;
  const origin = parent?.captureOrigin(trigger, false);
  if (origin && !fromDiagram) origin.label = provisionLabel;
  const key = `principle:${parent?.dialog.id ?? "page"}:${section}:${path}`;
  openReferenceWindow(key, (window, anchorWindow) => {
    window.showFrameworkDialog(`${provisionLabel}｜背後原理`, body, null, anchorWindow);
    window.setOrigin(origin);
    window.dialog.addEventListener("keydown", event => {
      if (event.key === "Escape") window.dialog.close();
    });
    if (!origin) window.dialog.addEventListener("close", () => trigger.focus?.({ preventScroll: true }), { once: true });
  }, parent);
}

function renderSubmissionForms(section, path = "", asSummary = false) {
  const meta = getProvisionMeta(section);
  const regForms = meta?.submissionForms;
  let formPath = path;
  if (asSummary) {
    // A numbered child can use its parent filing rule, but never the section-wide list.
    while (formPath && !regForms?.[formPath]) {
      const parent = formPath.replace(/\([^()]+\)$/, "");
      if (!parent || parent === formPath) return "";
      formPath = parent;
    }
  }
  const forms = meta?.isReg
    ? (Array.isArray(regForms) ? (!formPath ? regForms : null) : regForms?.[formPath])
    : boSubmissionForms[section]?.[path];
  if (!forms?.length) return "";
  const list = `<ul class="submission-forms" aria-label="要交嘅表格">${forms.map(([code, purpose, source]) => {
    const href = boFormSources[source] ?? references[source]?.[2] ??
      (source?.startsWith("https://www.bd.gov.hk/") ? source : references.nbwForms[2]);
    return `<li><a href="${escapeText(href)}" target="_blank" rel="noopener noreferrer">${escapeText(code)} ↗</a> ${meta?.isReg ? renderProvisionText(purpose,section,path) : escapeText(purpose)}</li>`;
  }).join("")}</ul>`;
  return asSummary
    ? `<section class="principle-submissions" aria-label="向建築事務監督交表"><h4>交畀建築事務監督（BA）</h4>${list}</section>`
    : list;
}

function renderProvisionTree(entries, headings, section) {
  const regulation = parseRegClause(section);
  const isReg = Boolean(regulation);
  const officialClauses = regulation?.regId === "cop" ? getRegEntry(section)?.entry.officialClauses : null;
  const root = { items: [], children: new Map() };
  for (const { label, title, text } of entries) {
    const path = splitProvisionPath(label);
    const qualifier = label.split("｜")[1] ?? "";
    const description = title || (path.includes(qualifier) ? "" : qualifier);
    let node = root;
    for (const number of path) {
      if (!node.children.has(number)) {
        const child = { number, items: [], children: new Map() };
        node.children.set(number, child);
        node.items.push(child);
      }
      node = node.children.get(number);
    }
    if (text || description) node.items.push({ text, description });
  }
  const favoriteMainText = regulation?.regId === "cap123p" && regulation.regKey.startsWith("r") &&
    ![...root.children.keys()].some(number => /^\(\d/.test(number));
  const renderItems = (items, depth, parentPath = "") => items.map(item => {
    if (!item.items) {
      const paragraphs = item.text.split("\n").filter(Boolean).flatMap(paragraph =>
        paragraph.length > 140 ? paragraph.split(/(?<=[。；])(?=\S)/u) : [paragraph]);
      return `<li class="provision-copy">${item.description ? `<strong>${renderProvisionText(item.description, section, parentPath)}</strong>` : ""}${paragraphs.map(paragraph => `<p>${renderProvisionText(paragraph, section, parentPath, true)}</p>`).join("")}</li>`;
    }
    const isSubsection = depth === 0 && /^\(\d/.test(item.number);
    const path = parentPath + item.number;
    const official = officialClauses?.[path];
    const label = official ? path : isReg && item.number === "正文" ? "重點" : isSubsection ? `第 ${item.number} 款` : section === "Schedule 7" ? item.number.replace(/^舊例第/, "第") : item.number;
    const heading = headings && typeof headings === "object"
      ? ((depth === 0 ? headings[item.number.replace(" 至 ", "-")] : headings[path]) ?? "")
      : "";
    const number = `<div class="provision-number">${escapeText(label)}</div>`;
    const caption = `<div class="provision-caption">${number}${official || isSubsection || (favoriteMainText && path === "正文") ? renderFavoriteButton(section, path) : ""}${renderPrincipleButton(section, path)}${renderComboButton(section, path)}${renderEnglishButton(section, path)}${renderNewsButton(section, path)}</div>`;
    const forms = renderSubmissionForms(section, path);
    const body = `<ol role="list">${renderItems(item.items, depth + 1, path)}</ol>`;
    return `<li class="provision-branch" data-provision-path="${escapeText(path)}">${caption}${heading ? renderProvisionHeading(heading, section, path) : ""}${section === "123A:r42" ? body + forms : forms + body}</li>`;
  }).join("");
  const introduction = typeof headings === "string"
    ? `<li class="provision-caption">${renderProvisionHeading(headings, section)}${favoriteMainText && !root.children.has("正文") ? renderFavoriteButton(section) : ""}</li>` : "";
  return `<ol class="provision-tree" role="list">${introduction}${renderItems(root.items, 0)}</ol>`;
}

function renderProvisionHeading(heading, section, path) {
  return `<p class="provision-heading">${renderProvisionText(heading, section, path)}</p>`;
}

function renderOccupationGuide() {
  return `<section class="occupation-guide" aria-label="第 21 條入伙許可速讀">
    <h3>睇懂入伙紙嘅 14 日同 60 日</h3>
    <p>先搵出 <strong>14 日從邊日起計</strong>。OP 係入伙紙，TOP 係臨時入伙紙。</p>
    <div class="occupation-paths">
      <section class="occupation-path">
        <h4>一般情況 <span>${renderProvisionText("第 (7) 款", "§21")}</span></h4>
        <ol>
          <li>申請人交 BA13 申請 OP，或者交 BA12 申請 TOP</li>
          <li><strong>由建築事務監督收到申請嗰日起計 14 日</strong></li>
        </ol>
      </section>
      <section class="occupation-path">
        <h4>${renderReferenceButton("§17", "第 17 條")}要求交${renderGlossaryButton("表現檢討")} <span>${renderProvisionText("第 (8) 款", "§21")}</span></h4>
        <ol>
          <li>建築事務監督收到第 17 條要求嘅${renderGlossaryButton("表現檢討")}</li>
          <li>如果申請人喺之後 60 日內交 OP／TOP 申請，法律<strong>當建築事務監督喺第 60 日先收到申請</strong></li>
          <li><strong>由呢個當作收到申請嘅日子起計 14 日</strong></li>
        </ol>
      </section>
    </div>
    <p class="occupation-result"><strong>14 日屆滿會點？</strong> 如果建築事務監督未向樓宇業主送達寫明理由嘅書面拒絕通知，許可證就視為已批。</p>
    <p>例如建築事務監督收到表現檢討後，申請人喺第 20 日交表。法律仍然由第 60 日先開始計嗰 14 日。</p>
    <p class="occupation-refusal"><strong>${renderGlossaryButton("表現檢討")}同拒發有咩關係？</strong> 當局可以按${renderProvisionText("第 (6)(f) 段", "§21")}睇報告有冇交代同證明兩樣嘢：施工檢查同監測夠唔夠、${renderGlossaryButton("岩土設計假設")}仲成唔成立。交代或理據不足，可以拒發。</p>
    <div class="occupation-links" aria-label="跳到相關款項">
      <button type="button" class="source-chip" data-occupation-jump="(6)">睇 (6) 拒發理由</button>
      <button type="button" class="source-chip" data-occupation-jump="(7)">睇 (7) 14 日規則</button>
      <button type="button" class="source-chip" data-occupation-jump="(8)">睇 (8) 60 日規則</button>
    </div>
  </section>`;
}

function renderValidationComparison() {
  return `<section aria-label="第 39C(1) 同 (1A) 款對照">
    <h3>現場快篩</h3>
    <p class="provision-key-comparison"><strong>先問自己「如果今日新做同類設施，有冇相應嘅 Minor Works item（小型工程項目）？」</strong></p>
    <ul>
      <li><strong>有相應項目就值得再查第 39C 條。</strong>先喺 Cap. 123N 附表 1 搵相應類別，再用下面嘅檢核清單核對舊設施本身嘅規格、截數日同其他條件。</li>
      <li><strong>連相應類別都搵唔到，通常機會低。</strong>要落實結論，就查舊設施有冇落入下面嘅第 39C 條檢核清單。</li>
    </ul>
    <p>例如屋宇署列出部分舊簷篷對應小型工程項目 1.27 或 3.25。對到編號，就再查舊簷篷嘅檢核規格同安裝日期。 <a href="https://www.bd.gov.hk/en/building-works/minor-works/minor-amenity-feature-validation-scheme/minor-amenity-features-eligible-for-validation/index_mafvs_type8.html" target="_blank" rel="noopener noreferrer">睇屋宇署簷篷對照 ↗</a></p>
    ${studyTable(boSection39CComparison)}
    ${renderDiagramEntries(["s39c-air-conditioner-frames"])}
    <p>如果係 2015 年裝嘅外牆冷氣機架，已過咗 (1) 嘅截數日。但只要符合第 4 部相應項目嘅全部條件，仍可用 (1A) 嘅小型適意設施路線做檢核。</p>
    <p>(1) 限制屋宇署單憑當年違反第 14(1) 條發第 24 條命令或第 24C 條通知。(1A) 亦涵蓋當年冇跟小型工程簡化規定。兩款都只係限制指定發令理由，件設施仍屬僭建物。</p>
  </section>`;
}

function renderCrossLawLinks(root, meta) {
  if (!meta.isReg) {
    const links = (typeof boToRegLinks !== "undefined" ? boToRegLinks[root] : null) ?? [];
    if (!links.length) return "";
    return `<div class="cross-law-links" aria-label="相關附屬規例">
      <span class="cross-law-label">相關附屬規例</span>
      <div class="cross-law-chips">${links.map(([target, label]) =>
        parseRegClause(target)
          ? `<button type="button" class="source-chip cross-law-chip" data-reference-clause="${escapeText(target)}" data-reference-source-section="${escapeText(root)}" aria-haspopup="dialog">${escapeText(label)}</button>`
          : `<button type="button" class="source-chip cross-law-chip cross-law-chip--page" data-goto-reg="${escapeText(target)}">${escapeText(label)} →</button>`
      ).join("")}</div>
    </div>`;
  }
  const boButtons = (meta.boRefs ?? []).map(sec => {
    const title = boPlainProvisions[sec]?.[1] ?? "";
    const text = title ? `BO ${boText(sec)}（${title}）` : `BO ${boText(sec)}`;
    return `<button type="button" class="source-chip cross-law-chip" data-reference-clause="${escapeText(sec)}" data-reference-source-section="${escapeText(root)}" aria-haspopup="dialog">${escapeText(text)}</button>`;
  });
  const regButtons = (meta.otherRegRefs ?? []).map(id => {
    const targetMeta = getRegMeta(id);
    if (!targetMeta) return "";
    if (root.startsWith("123A:")) return renderReferenceButton("law:"+targetMeta.code+":", targetMeta.cap+" "+targetMeta.zhTitle,root,"");
    return `<button type="button" class="source-chip cross-law-chip cross-law-chip--page" data-goto-reg="${escapeText(id)}">${escapeText(targetMeta.cap)} ${escapeText(targetMeta.zhTitle)} →</button>`;
  }).filter(Boolean);
  if (!boButtons.length && !regButtons.length) return "";
  return `<div class="cross-law-links" aria-label="主條例及相關規例">
    <span class="cross-law-label">主條例 ↔ 規例互連</span>
    <div class="cross-law-chips">${boButtons.join("")}${regButtons.join("")}</div>
  </div>`;
}

function expandClause(clause, open = false) {
  const root = provisionRoot(clause);
  const meta = getProvisionMeta(root);
  if (!meta) return "";
  const selected = clause.slice(root.length);
  const range = selected.match(/^\((\d+)\)[–-]\((\d+)\)$/);
  const prefixes = range
    ? Array.from({ length: Number(range[2]) - Number(range[1]) + 1 }, (_, i) => `(${Number(range[1]) + i})`)
    : selected.split("、").map(value => value.replace(/^§\d+[A-Z]*|^123[A-Q]:(?:r\d+[A-Z]*|Schedule\d*)|^PNBI:n\d+|^COP:[ca]\d+/i, ""));
  const include = label => !selected || prefixes.some(prefix => label.startsWith(prefix));
  const headings = meta.headings;
  const details = meta.isReg
    ? meta.rawEntries.map(([label, text]) => ({ label, title: "", text })).filter(({ label }) => include(label))
    : root === "§21"
      ? boSection21Explanations.map(([heading, text]) => {
        const [label, title] = heading.slice(root.length).split("｜");
        return {
          label: title === "續文" ? `${label}｜續文` : label,
          title: headings[label] && title !== "續文" ? "" : title,
          text
        };
      }).filter(({ label }) => include(label))
      : formatProvisionReading(root, meta.rawEntries).filter(({ label }) => include(label));
  const isPnbi = root.startsWith("PNBI:");
  const isCop = root.startsWith("COP:");
  const mode = isPnbi ? "屋宇署作業備考白話解讀" : isCop ? "按官方編號查閱及收藏 · 章末有研習摘要" : meta.isReg ? "附屬規例白話解讀" : root === "§21" ? "逐款白話解釋" : "逐款易讀版";
  const versionBadge = meta.versionLabel ? ((isPnbi || isCop) ? ` · ${escapeText(meta.versionLabel)}` : ` · 法例版本 ${escapeText(meta.versionLabel)}`) : "";
  const crossLinksHtml = renderCrossLawLinks(root, meta);
  return `${clause === "§21" ? renderOccupationGuide() : ""}<details class="clause-more" data-quiz-provision="${escapeText(root)}"${open ? " open" : ""}><summary aria-label="詳細解釋 ${escapeText(boText(clause))}"><span class="expand-label">展開</span><span class="collapse-label">收起</span></summary>
    <div class="provision-section-actions">
      <p class="bo-provision-source">${mode}${versionBadge} · <a href="${escapeText(meta.sourceUrl)}" target="_blank" rel="noopener noreferrer">${escapeText(meta.sourceLinkText)}</a></p>
      ${renderPrincipleButton(root)}${renderComboButton(root)}${renderEnglishButton(root)}${renderNewsButton(root)}
    </div>
    ${root === "123A:r42" || root === "123A:r43" ? "" : crossLinksHtml}
    <ul class="provision-legend" aria-label="重點標記"><li class="provision-mark--key">條文重點</li><li class="provision-mark--rule">要求／例外</li><li class="provision-mark--time">時間／限期</li><li class="provision-mark--term">撳專有名詞睇解釋</li></ul>
    ${clause === "§39C" ? renderValidationComparison() : ""}
    ${selected ? "" : renderSubmissionForms(root)}${renderProvisionTree(details, headings, root)}
    ${root === "123A:r42" || root === "123A:r43" ? crossLinksHtml : ""}</details>`;
}

function renderFlowClauses(clauses) {
  return flowClauseGroups(clauses).map(([location, articles]) => {
    const rows = articles.map(clause => {
      const [label, meaning = boFlowClauseNotes[clause]] = boFlowClauseLabels[clause] ?? boHighlights[clause];
      return `<div><dt><span>${boText(clause)}</span> ${renderProvisionText(label, clause.split("(")[0])}</dt><dd>${renderProvisionText(meaning, clause.split("(")[0])}${expandClause(clause)}</dd></div>`;
    }).join("");
    return `<section class="bo-flow-clause-group"><h3>${boText(location)}</h3><dl class="bo-clause-breakdown">${rows}</dl></section>`;
  }).join("");
}

function showFrameworkSections(rowIndex) {
  const activeCourse = getActiveCourse();
  const details = activeCourse.framework.rows[rowIndex].at(-1);
  const content = details.groups.map(([group, sections]) =>
    `<section class="reference-item"><h3>${group}</h3><dl class="section-list">${sections.map(([section, meaning]) =>
      `<dt>${boText(section)}</dt><dd>${renderProvisionText(meaning, provisionRoot(section))}${expandClause(section)}</dd>`).join("")}</dl></section>`
  ).join("") + (details.note ? `<p class="table-note">${boText(details.note)}</p>` : "");
  showFrameworkDialog(`row:${current}:${rowIndex}`, details.title, content, details.ref);
}

document.addEventListener("click", event => {
  const scStar = event.target.closest("[data-sc-star]");
  if (scStar) {
    event.stopPropagation();
    toggleScStar(scStar.dataset.scStar);
    syncScStarUi();
    return;
  }
  const scJump = event.target.closest("[data-sc-jump]");
  if (scJump) {
    const targetId = scJump.dataset.scJump;
    scJump.closest("dialog")?.close();
    scStarsOnly = false;
    activeScId = targetId;
    if (current === "sc") {
      const host = page.querySelector("#sc-sheet-host");
      const sc = (globalThis.scChecklists ?? []).find(item => item.id === activeScId);
      if (host && sc) {
        host.innerHTML = renderScSheet(sc);
        for (const tab of page.querySelectorAll("[data-sc-tab]")) {
          const selected = tab.dataset.scTab === activeScId;
          tab.classList.toggle("is-active", selected);
          tab.setAttribute("aria-selected", String(selected));
        }
        syncScStarUi();
        host.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    } else {
      location.hash = `#sc/${activeScId}`;
    }
    return;
  }
  const heart = event.target.closest("[data-favorite-key]");
  if (!heart) return;
  const { favoriteKey: key, favoriteSection: section, favoritePath: path } = heart.dataset;
  favorites = readFavoritesOrKeep();
  const previous = favorites.get(key);
  const saved = !previous?.saved;
  const note = previous?.note ?? "";
  if (saved || note) favorites.set(key, { section, path, saved, note });
  else favorites.delete(key);
  persistFavorites();
  if (current === "favorites") {
    const removedFromList = page.contains(heart);
    page.innerHTML = renderFavorites();
    if (removedFromList) document.querySelector("#favorites-title").focus({ preventScroll: true });
  }
  syncFavoriteHearts();
  if (favoritesStorageError && !page.contains(heart)) heart.title = "暫時儲存唔到，收藏只會保留到離開呢頁為止";
});

function readFavoritesOrKeep() {
  return favoritesStorageError ? favorites : readFavorites();
}

page.addEventListener("input", event => {
  const key = event.target.dataset.favoriteNote;
  if (!key) return;
  favorites = readFavoritesOrKeep();
  const entry = favorites.get(key);
  if (!entry) return;
  favorites.set(key, { ...entry, note: event.target.value });
  persistFavorites();
  page.querySelector(".favorites-status").textContent = favoritesStorageError ? "備註暫時儲存唔到，離開前請先複製。" : "";
});

window.addEventListener("storage", event => {
  if (event.key === scStarsStorageKey || event.key === null) {
    scStars = readScStars();
    syncScStarUi();
  }
  if (event.key !== favoritesStorageKey && event.key !== null) return;
  favorites = readFavoritesOrKeep();
  if (current === "favorites" && !document.activeElement.matches("[data-favorite-note]")) {
    page.innerHTML = renderFavorites();
  }
  syncFavoriteHearts();
});

page.addEventListener("click", event => {
  const diagramPrinciple = event.target.closest('[role="button"][data-principle-section]');
  if (diagramPrinciple) {
    openProvisionPrinciple(diagramPrinciple);
    return;
  }
  const button = event.target.closest("button, [data-reference-clause]");
  if (!button) return;
  if (button.dataset.mbisPopup) {
    const popup = globalThis.regModules?.cap123p?.mbisAxes?.popups?.[button.dataset.mbisPopup];
    if (popup) {
      const tableHtml = popup.rows?.length
        ? `<div class="ubw-table-wrap"><table class="ubw-table s39c-table"><thead><tr>${popup.cols.map(c => `<th scope="col">${escapeText(c)}</th>`).join("")}</tr></thead><tbody>${popup.rows.map(r => `<tr>${r.map((cell, idx) => idx === 0 ? `<th scope="row" class="s39c-row-label">${escapeText(cell)}</th>` : `<td class="ubw-cell">${escapeText(cell)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`
        : "";
      const body = `<div class="reference-item provision-principle">${popup.lead ? `<p>${renderProvisionText(popup.lead)}</p>` : ""}${tableHtml}${popup.summary ? `<p style="margin-top:12px">${renderProvisionText(popup.summary)}</p>` : ""}</div>`;
      showFrameworkDialog(`mbis-popup:${button.dataset.mbisPopup}`, popup.title, body, null);
    }
    return;
  }
  if (button.dataset.gotoReg) {
    navigateToRoute(button.dataset.gotoReg);
    return;
  }
  if (button.dataset.referenceClause) {
    openLinkedProvision(button.dataset.referenceClause, null, button);
    return;
  }
  if (button.dataset.ubwFilter) {
    activeUbwFilter = button.dataset.ubwFilter;
    const tbody = page.querySelector("#ubw-table-body");
    if (tbody) tbody.innerHTML = renderCommonUbwRows(activeUbwFilter);
    for (const chip of page.querySelectorAll("[data-ubw-filter]")) {
      const selected = chip.dataset.ubwFilter === activeUbwFilter;
      chip.classList.toggle("is-active", selected);
      chip.setAttribute("aria-pressed", String(selected));
    }
    return;
  }
  if (button.dataset.scStarsFilter) {
    scStarsOnly = !scStarsOnly;
    const host = page.querySelector("#sc-sheet-host");
    const sc = (globalThis.scChecklists ?? []).find(item => item.id === activeScId) ?? (globalThis.scChecklists ?? [])[0];
    if (host) {
      host.innerHTML = scStarsOnly ? renderScStarredOverview() : (sc ? renderScSheet(sc) : "");
      for (const tab of page.querySelectorAll("[data-sc-tab]")) {
        const selected = !scStarsOnly && tab.dataset.scTab === activeScId;
        tab.classList.toggle("is-active", selected);
        tab.setAttribute("aria-selected", String(selected));
      }
      syncScStarUi();
    }
    return;
  }
  if (button.dataset.scTab) {
    scStarsOnly = false;
    activeScId = button.dataset.scTab;
    const host = page.querySelector("#sc-sheet-host");
    const sc = (globalThis.scChecklists ?? []).find(item => item.id === activeScId);
    if (host && sc) {
      host.innerHTML = renderScSheet(sc);
      for (const tab of page.querySelectorAll("[data-sc-tab]")) {
        const selected = tab.dataset.scTab === activeScId;
        tab.classList.toggle("is-active", selected);
        tab.setAttribute("aria-selected", String(selected));
      }
      syncScStarUi();
    }
    return;
  }
  if (button.dataset.scItem) {
    openScItemDialog(button.dataset.scItem);
    return;
  }
  if (button.dataset.boTerm) {
    openGlossaryDefinition(button);
    return;
  }
  if (button.dataset.principleSection) {
    openProvisionPrinciple(button);
    return;
  }
  if (button.dataset.comboSection) {
    openProvisionCombo(button);
    return;
  }
  if (button.dataset.boCombo) {
    openComboById(button.dataset.boCombo, button);
    return;
  }
  if (button.dataset.englishSection) {
    openProvisionEnglish(button);
    return;
  }
  if (button.dataset.newsSection) {
    openProvisionNews(button);
    return;
  }
  if (button.dataset.favoriteOpen) {
    const entry = favorites.get(button.dataset.favoriteOpen);
    if (!entry) return;
    const referenceWindow = openProvision(entry.section);
    if (entry.path) referenceWindow.jumpToSubsection(entry.path);
    return;
  }
  if (button.dataset.provisionFlowSection) {
    const { provisionFlowSection, provisionFlowPath = "" } = button.dataset;
    openProvision(provisionFlowSection).showProvisionPath(provisionFlowSection, provisionFlowPath);
    return;
  }
  if (button.dataset.boProvision) {
    openProvision(button.dataset.boProvision);
    return;
  }
  if (button.dataset.boComparison) {
    openComparisonFlow(button.dataset.boComparison, button);
    return;
  }
  if (button.dataset.boFlow) {
    const [title, clauses] = boFlow[button.dataset.boFlow];
    showFrameworkDialog(`framework-flow:${button.dataset.boFlow}`, title, renderFlowClauses(clauses));
    return;
  }
  if (button.dataset.frameworkClause) {
    const clause = button.dataset.frameworkClause;
    const activeCourse = getActiveCourse();
    const [label, meaning] = highlightInfo(clause);
    const [part] = activeCourse.framework.rows.find(([, , clauses]) => clauses.includes(clause));
    const root = provisionRoot(clause);
    const reg = parseRegClause(clause);
    const ref = reg ? (reg.regId === "cap123a" ? "admin" : reg.regId) : "bo";
    showFrameworkDialog(`framework-highlight:${clause}`, `${boText(clause)}｜${glossaryLabels(label)}`, `<section class="reference-item"><p class="detail-label">${boText(part)}</p><p>${renderProvisionText(meaning, root)}</p>${expandClause(clause)}</section>`, ref);
    return;
  }
  if (button.dataset.frameworkRow !== undefined) {
    showFrameworkSections(Number(button.dataset.frameworkRow));
    return;
  }
  if (button.dataset.reference) {
    if (current === "bo" && button.dataset.clause) {
      const [title] = clauseNotes.bo[selectedStep];
      showFrameworkDialog(`lesson:bo:${selectedStep}`, title, renderFlowClauses(title.match(/§[0-9]+[A-Z]*/g)));
      return;
    }
    const clause = button.dataset.clause ? clauseNotes[current]?.[selectedStep] : null;
    const keys = [button.dataset.reference];
    showReferenceSources(keys, clause);
    return;
  }
  if (button.dataset.jump !== undefined) {
    activateStep(Number(button.dataset.jump), true);
    return;
  }
  if (button.dataset.step !== undefined) {
    activateStep(Number(button.dataset.step));
    return;
  }
  if (button.dataset.case === undefined) return;
  const activeCourse = getActiveCourse();
  const [, , choices, correctIndex, officer, publicAnswer] = activeCourse.cases[Number(button.dataset.case)];
  const card = button.closest(".case-card");
  for (const option of card.querySelectorAll(".choice")) option.setAttribute("aria-pressed", String(option === button));
  card.querySelector(".feedback").textContent = Number(button.dataset.choice) === correctIndex
    ? "答啱。"
    : `正確做法係「${boText(choices[correctIndex])}」。`;
  const answer = card.querySelector(".answer");
  answer.innerHTML = `<p><strong>BD 面試答法</strong>　${renderProvisionText(officer)}</p><p><strong>對市民點講</strong>　${renderProvisionText(publicAnswer)}</p>`;
  answer.hidden = false;
});

page.addEventListener("keydown", event => {
  if (event.key === "Enter" || event.key === " ") {
    const diagramPrinciple = event.target.closest('[role="button"][data-principle-section]');
    if (diagramPrinciple) {
      event.preventDefault();
      openProvisionPrinciple(diagramPrinciple);
      return;
    }
  }
  if (!event.target.matches("[data-step]")) return;
  const count = getActiveCourse().steps.length;
  const destinations = { ArrowRight:(selectedStep + 1) % count, ArrowLeft:(selectedStep + count - 1) % count, Home:0, End:count - 1 };
  if (!Object.hasOwn(destinations, event.key)) return;
  event.preventDefault();
  activateStep(destinations[event.key], true);
});

document.querySelector("#source-button").addEventListener("click", () => {
  const fallbackRefs = current === "regs" || current.startsWith("cap123")
    ? ["admin", "bo", "nbwForms", "professionals"]
    : ["bo","regulation","mbisTime","mwisOverview","mbisForms","mwisForms"];
  showReferenceSources(getActiveCourse()?.refs ?? fallbackRefs);
});
document.querySelector(".skip").addEventListener("click", event => {
  event.preventDefault();
  document.querySelector("#main").focus();
});
page.addEventListener("input", event => {
  if (event.target.id !== "video-search") return;
  videoSearchText = event.target.value;
  applyVideoFilter();
});
page.addEventListener("click", event => {
  const chip = event.target.closest("[data-video-tag]");
  if (!chip) return;
  videoActiveTag = chip.dataset.videoTag;
  applyVideoFilter();
});
window.addEventListener("hashchange", () => setRoute(true));
setRoute();
