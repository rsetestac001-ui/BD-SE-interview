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
let favorites = readFavorites();
let favoritesStorageError = false;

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
  value = plainStudyText(value);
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
    return new Map(entries.filter(([key, entry]) => entry &&
      Object.hasOwn(boPlainProvisions, entry.section) &&
      typeof entry.path === "string" && key === entry.section + entry.path &&
      typeof entry.saved === "boolean" && typeof entry.note === "string"));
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
  return boText(section + path.replace(" 至 ", "–"));
}

function favoriteTitle(section, path) {
  const headings = boProvisionHeadings[section];
  return (path ? headings?.[path.replace(" 至 ", "-")] : typeof headings === "string" && headings) ||
    boPlainProvisions[section][1];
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
    </li>`).join("")}</ul>` : `<div class="favorite-entry"><p>暫時未有收藏。開任何條文，撳款項旁邊嘅愛心，就會喺呢度見到。</p><a href="#bo">去 BO 條文</a></div>`}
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

function studyTable({ columns, rows, note, ref, rowRanges }) {
  return `<div class="table-wrap" tabindex="0" role="region" aria-label="${columns[0]}"><table>
    <thead><tr>${columns.map(column => `<th scope="col">${column}</th>`).join("")}</tr></thead>
    <tbody>${rows.map(([label, ...cells], rowIndex) => {
      const range = rowRanges?.[label.split("（")[0]];
      return `<tr><th scope="row">${boText(label)}${range ? `<span class="section-range">${range}</span>` : ""}</th>${columns.slice(1).map((_, columnIndex) => {
      const cell = cells[columnIndex];
      if (Array.isArray(cell)) {
        return `<td><div class="framework-highlights">${cell.map(clause => `<button type="button" class="source-chip" data-framework-clause="${clause}" aria-haspopup="dialog"><strong>${boText(clause)}</strong> ${boHighlights[clause][0]}</button>`).join("")}</div></td>`;
      }
      if (cell && typeof cell === "object") {
        const total = cell.groups.reduce((count, [, sections]) => count + sections.length, 0);
        return `<td><p class="section-summary">${boText(cell.summary)}</p><button type="button" class="source-chip" data-framework-row="${rowIndex}" aria-haspopup="dialog">${cell.action ?? `睇 ${total} 條`}</button></td>`;
      }
      return `<td>${boText(cell ?? "")}</td>`;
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

function renderCourse(course) {
  const inspectionClause = current === "mbis" ? "§30B" : "§30C";
  const frameworkSection = course.framework
    ? `<section class="framework">${heading(course.framework.heading)}${studyTable(course.framework)}${renderProvisionIndex(course.framework)}</section>`
    : "";
  return `${frameworkSection}${hero(course, current)}
    <div class="metrics">${course.metrics.map(([metric, label]) => `<div class="metric"><strong>${boText(metric)}</strong><span>${boText(label)}</span></div>`).join("")}</div>
    ${course.framework ? renderBoFlowchart() : `<section class="course-workflow" aria-label="驗樓或驗窗流程圖">
      ${heading(current === "mbis" ? "強制驗樓流程圖" : "強制驗窗流程圖")}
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

function setRoute(moveFocus = false) {
  const hash = location.hash.slice(1);
  current = [...Object.keys(courses), "compare", "favorites"].includes(hash) ? hash : "bo";
  selectedStep = 0;
  const course = courses[current] ?? comparison;
  document.querySelector("#crumb").textContent = current === "favorites" ? "收藏" : course.name;
  document.title = `${current === "favorites" ? "收藏" : course.title}｜BD 面試研習室`;
  for (const link of navigation) {
    if (link.dataset.route === current) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  }
  page.innerHTML = current === "favorites" ? renderFavorites()
    : current === "compare" ? renderComparison() : renderCourse(course);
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
  panel.innerHTML = stepDetail(courses[current], index);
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
    referenceContent.innerHTML = content + (ref
      ? `<div class="source-row"><a href="${references[ref][2]}" target="_blank" rel="noopener noreferrer">睇 Cap. 123 官方條文 ↗</a></div>`
      : "");
    const keys = [...new Set([...referenceContent.querySelectorAll("[data-quiz-provision]")].map(node => node.dataset.quizProvision))];
    quizState = undefined;
    quizButton.hidden = keys.length === 0;
    flowButton.hidden = keys.length === 0;
    flowButton.textContent = keys.some(key => boWorkflows[key] || comparisonKeysFor([key]).length)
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
    const questions = boQuizQuestions[key];
    const picker = keys.length > 1 ? `<label class="quiz-picker">揀條文 <select data-quiz-select>${keys.map(clause =>
      `<option value="${escapeText(clause)}"${clause === key ? " selected" : ""}>${escapeText(boText(clause))}</option>`
    ).join("")}</select></label>` : "";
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
    const source = `${references.bo[2]}?xpid=${encodeURIComponent(boPlainProvisions[key][3])}`;
    const display = value => escapeText(boText(value));
    panel.innerHTML = `${picker}<p class="quiz-count">第 ${index + 1}／${questions.length} 題 · ${display(key)}</p>
      <h3 tabindex="-1" data-quiz-focus>${renderProvisionText(prompt, key, pinpoint)}</h3>
      <div class="quiz-options">${quizState.options.map((option, i) => {
        const status = complete ? option === answer ? "right" : selected === i ? "wrong" : "" : "";
        return `<button type="button" data-quiz-option="${i}"${complete ? " disabled" : ""}${status ? ` class="${status}"` : ""}>${display(option)}${status ? `<small>${status === "right" ? "正確答案" : "你揀咗呢項"}</small>` : ""}</button>`;
      }).join("")}</div>
      ${complete ? `<div class="quiz-result" role="status" tabindex="-1" data-quiz-feedback><strong>${quizState.options[selected] === answer ? "答啱" : "答錯咗"}</strong>
      <p>${renderProvisionText(explanation, key, pinpoint)}</p><a href="${source}" target="_blank" rel="noopener noreferrer">對照 ${display(key)}${pinpoint ? ` ${display(pinpoint)}` : ""}原文 ↗</a></div>
      <button type="button" class="source-chip" data-quiz-action="next">${index + 1 === questions.length ? "睇結果" : "下一題"}</button>` : ""}`;
  }

  flowButton.addEventListener("click", () => {
    if (quizState) openProvisionFlow(quizState.keys, controller, flowButton, quizState.key);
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
      if (quizState.options[quizState.selected] === boQuizQuestions[quizState.key][quizState.index][1]) quizState.correct++;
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
  const linked = parent && (fromReference || subsection || referenceWindows.get(clause) === parent);
  const key = linked ? `linked:${parent.dialog.id}:${clause}${subsection}` : clause;
  return openReferenceWindow(key, (window, anchor) => {
    const [, title, english] = boPlainProvisions[clause];
    const subsectionHeading = subsection && boProvisionHeadings[clause]?.[subsection];
    const heading = [clause + subsection, subsectionHeading ? glossaryLabels(subsectionHeading) : title].join("｜");
    window.showFrameworkDialog(heading, `${english ? `<p class="bo-provision-source">${escapeText(english)}</p>` : ""}${expandClause(clause, true)}`, "bo", anchor);
  }, parent);
}

function openLinkedProvision(reference, parent, trigger) {
  const [clause] = reference.match(/^§[0-9]+[A-Z]*|^Schedule [0-9]+/);
  const subsection = reference.slice(clause.length).match(/^(?:\([\dA-Za-z]+\))+/)?.[0];
  const origin = parent.captureOrigin(trigger);
  if (trigger.hasAttribute("data-reference-clause")) {
    origin.explanation = boReferenceNotes[(origin.section ?? "") + origin.path]?.[reference];
  }
  const referenceWindow = openProvision(clause, parent, subsection, trigger.hasAttribute("data-reference-clause"));
  if (referenceWindow !== parent) referenceWindow.setOrigin(origin);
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
    const title = comparison ? comparison.title :
      `${clause}｜${boWorkflows[clause] ? "條文流程圖" : "條文索引"}`;
    chart.showFrameworkDialog(title, renderProvisionFlow(clause, options), "bo", parent);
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
    if (Object.hasOwn(boComparisonFlows, clause)) {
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

function renderProvisionFlow(clause, options) {
  const isComparison = Object.hasOwn(boComparisonFlows, clause);
  const heading = boProvisionHeadings[clause];
  const reference = isComparison ? boComparisonReferences[clause] : boProvisionFlows[clause];
  const workflow = boWorkflows[clause];
  const comparisons = boRuleComparisons[clause] ?? [];
  const fallbackRows = typeof heading === "object"
    ? Object.entries(heading).map(([path, label]) => [[path.replace("-", " 至 "), label]])
    : [[["", heading || boPlainProvisions[clause]?.[1]]]];
  const [intro, groups] = reference ?? ["按款號查閱條文。", [["款項對照", fallbackRows]]];
  const picker = options.length > 1 ? `<label class="quiz-picker">揀流程圖／條文 <select data-provision-flow-select>${options.map(key => {
    const label = boComparisonFlows[key] ? `⇄ ${boComparisonFlows[key].title}` : `${boText(key)}｜${boPlainProvisions[key][1]}`;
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
  const comboDiagrams = isComparison && typeof boComboCatalog !== "undefined" && boComboCatalog[clause]?.diagramKeys?.length
    ? renderDiagramEntries(boComboCatalog[clause].diagramKeys) : "";
  const commencementDiagram = ["§38", "§39A"].includes(clause)
    ? renderDiagramEntries(["legislation-commencement"]) : "";
  return `<div class="provision-chart">
    ${picker}${switchBar}${comparisons.map(([, text]) => `<p class="provision-key-comparison">${renderProvisionText(text, clause)}</p>`).join("")}<p class="provision-chart-intro">${renderProvisionText(intro, clause)}</p>
    ${commencementDiagram}
    ${clause === "§39C" ? renderValidationComparison() : ""}
    ${workflow ? `
      ${renderWorkflow(workflow, clause)}
      ${comboDiagrams}
      <details class="workflow-reference"${isComparison ? " open" : ""}><summary>${isComparison ? "關鍵小分別逐項對照" : "款項對照同補充資料"}</summary>${referenceGroups}</details>`
      : `${comboDiagrams}${referenceGroups}`}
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
const provisionSectionEntry = new RegExp(String.raw`(?<number>${provisionSectionNumber})(?<path>${provisionSubsectionPath})?|(?<shorthand>${provisionSubsectionPath})`, "gi");

const provisionEmphasis = new RegExp(String.raw`(?<reference>第\s*${provisionSectionList}\s*條|附表\s*\d+)|(?<local>第\s*(?:\([\dA-Za-z]+\)\s*)+(?:(?:、|及|或|至|與|和)\s*(?:\([\dA-Za-z]+\)\s*)+)*[款段節])|(?<term>${glossaryTermPattern})|(?<time>(?:\d+(?:\.\d+)?|[一二兩三四五六七八九十百]+)\s*(?:(?:個\s*)?月|日|年|星期|小時)(?:\s*(?:之?內|屆滿|期滿|前|後))?(?![\d年月日]))|(?<rule>唔可以|唔准|唔需要|不得|不准|毋須|無須|無需|必須|要先|須先|須在|須於|須由|須向|須按|須以|須將|要喺|要由|要向|要按|除非|除外|但書|例外)`, "giu");

function renderReferenceButton(clause, label, section, path) {
  const source = section ? ` data-reference-source-section="${escapeText(section)}"` : "";
  const pinpoint = path ? ` data-reference-source-path="${escapeText(path)}"` : "";
  return `<button type="button" class="reference-cross" aria-haspopup="dialog" data-reference-clause="${escapeText(clause)}"${source}${pinpoint}>${escapeText(label)}</button>`;
}

function isBuildingsOrdinanceReference(prefix) {
  // Distinguish Cap. 123 references from references to another ordinance or regulation.
  const scope = prefix.split(/[。；！？\n]/).at(-1);
  const qualifiers = [...scope.matchAll(/《([^》]+)》|(?:第\s*(\d+[A-Z]*)\s*章)|本條例|呢條例|本例|(?:上述|該|有關)條例/g)];
  const last = qualifiers.at(-1);
  const previous = qualifiers.at(-2);
  return !last || !(last[2] ? last[2] !== "123" || /附屬法例|規例/.test(scope.slice(last.index)) ||
      (previous?.[1] && previous[1] !== "建築物條例") :
      last[1] ? last[1] !== "建築物條例" : !/^(?:本條例|呢條例|本例)$/.test(last[0]));
}

function renderInlineReference(label, section, path) {
  if (!label.startsWith("第")) {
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
  const entries = boPlainProvisions[clause]?.[4];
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

function renderProvisionText(text, clause, path, highlightKeyPhrases = false) {
  const value = boText(text);
  const tokens = [...value.matchAll(provisionEmphasis)];
  const seenTerms = new Set();
  let tokenIndex = 0;
  let offset = 0;

  function renderThrough(end, isKeyPhrase = false) {
    let html = "";
    while (tokens[tokenIndex]?.index < end) {
      const match = tokens[tokenIndex++];
      html += escapeText(value.slice(offset, match.index));
      if (match.groups.reference || match.groups.local) {
        const prefix = value.slice(0, match.index);
        if (!isBuildingsOrdinanceReference(prefix)) html += escapeText(match[0]);
        else if (match.groups.local) html += renderLocalReference(match[0], clause, path);
        else html += renderInlineReference(match[0], clause, path);
      } else if (match.groups.term) {
        html += renderGlossaryButton(match[0], seenTerms, value.slice(match.index + match[0].length));
      } else if (isKeyPhrase) {
        html += escapeText(match[0]);
      } else {
        const kind = match.groups.time ? "time" : "rule";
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

function glossaryDisplayLabel(label, entry, seenTerms, following) {
  const [english] = entry;
  const seen = seenTerms.has(entry);
  seenTerms.add(entry);
  if (seen || /^[a-z]/i.test(label)) return label;

  // Keep bilingual copy that already spells the term out in either order.
  const parenthesis = following.match(/^\s*[（(]([^()（）\n]*)[）)]/u);
  const suppliedEnglish = parenthesis?.[1].split(/[，,、]/u)[0].trim();
  if (suppliedEnglish && /^[a-z]/i.test(suppliedEnglish) && glossaryEntry(suppliedEnglish) === entry) return label;
  return `${label}（${english}）`;
}

function renderGlossaryButton(label, seenTerms = new Set(), following = "") {
  const entry = glossaryEntry(label);
  if (!entry) return escapeText(label);
  const display = glossaryDisplayLabel(label, entry, seenTerms, following);
  return `<button type="button" class="provision-mark provision-mark--term glossary-term" data-bo-term="${escapeText(entry[0])}" aria-haspopup="dialog">${escapeText(display)}</button>`;
}

// Existing chart controls and dialog headings need plain text to keep a single interactive element.
const glossaryTextPattern = new RegExp(glossaryTermPattern, "giu");

function glossaryLabels(text) {
  const seenTerms = new Set();
  return text.replace(glossaryTextPattern, (label, offset) => {
    const entry = glossaryEntry(label);
    return entry ? glossaryDisplayLabel(label, entry, seenTerms, text.slice(offset + label.length)) : label;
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
  const [, title, , , entries] = boPlainProvisions[section];
  return /^(?:已廢除|因時效已過而略去)/.test(title) ||
    entries.some(([label, text]) => splitProvisionPath(label).join("") === path && text === "原文註明呢個編號已廢除或略去。");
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

function renderEnglishTree(rows, targetPath) {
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
    node.items.push({ text });
  }
  const renderItems = (items, depth) => items.map(item => {
    if (!item.items) {
      return `<li class="english-copy"><p>${escapeText(item.text)}</p></li>`;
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
  const [, , , anchor] = boPlainProvisions[section];
  const [enTitle = "", rows = []] = boEnglishProvisions[section] ?? [];
  const matched = rows.filter(([label]) => englishRowMatchesPath(label, path));
  const provisionLabel = describePrincipleTarget(section, path);
  const enSectionTitle = section.replace(/^§(.+)$/, "Section $1");
  const enSource = `${references.bo[2]}!en?xpid=${encodeURIComponent(anchor)}`;
  const headingLine = enTitle ? `${enSectionTitle} — ${enTitle}` : enSectionTitle;
  const content = matched.length
    ? renderEnglishTree(matched, path)
    : '<p class="principle-context" lang="en">English statutory text is unavailable for this item. Please open the official HKeL page below.</p>';
  const body = `<div class="reference-item provision-english">
    <p class="english-meta" lang="en"><strong>${escapeText(headingLine)}</strong> · Cap. 123 (Version ${escapeText(boEnglishVersion)})</p>
    ${content}
    <a href="${enSource}" target="_blank" rel="noopener noreferrer">喺電子法例睇英文官方原文 ↗</a>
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
  const article = section.replace(/^§(.+)$/, "第 $1 條").replace(/^Schedule (\d+)$/, "附表 $1");
  return [article, section === "Schedule 7" ? path.replace(/^舊例第/, "第") : path].filter(Boolean).join(" ");
}

// Tables, definitions and ranges use named branches as well as numbered ones.
function provisionStudyNote(section, path, entries) {
  const clauses = boClausePrinciples[section] ?? {};
  if (clauses[path]) return { text: clauses[path], scope: path };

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
  return { text: boSectionPrinciples[section], scope: "" };
}

function openProvisionPrinciple(trigger, parent) {
  const { principleSection: section, principlePath: path } = trigger.dataset;
  const [, , , anchor, entries] = boPlainProvisions[section];
  const inactive = isProvisionInactive(section, path);
  const note = provisionStudyNote(section, path, entries);
  const comparison = boRuleComparisons[section]?.find(([paths]) => paths.includes(path))?.[1];
  const provisionLabel = describePrincipleTarget(section, path);
  const source = `${references.bo[2]}?xpid=${encodeURIComponent(anchor)}`;
  const explanation = inactive
    ? "呢個編號已廢除或略去。查舊個案時，要對返當時有效嘅版本。"
    : note.text;
  const comparisonParagraph = comparison && !inactive
    ? `<p class="provision-key-comparison">${renderProvisionText(comparison, section, path)}</p>` : "";
  const scope = !inactive && note.scope !== path
    ? `<p class="detail-label">${escapeText(describePrincipleTarget(section, note.scope))} 嘅整體原理</p>` : "";
  const [lead, ...details] = (explanation ?? "").split("\n").filter(Boolean);
  const paragraph = value => `<p>${renderProvisionText(value, section, note.scope)}</p>`;
  const fromDiagram = Boolean(trigger.closest(".principle-diagrams"));
  const diagrams = !inactive ? renderProvisionDiagrams(section, path) : "";
  const comboJump = !inactive && getProvisionCombos(section, path).length
    ? `<button type="button" class="combo-jump-button" data-combo-section="${escapeText(section)}" data-combo-path="${escapeText(path)}">⇄ 睇呢條嘅「組合拳」對照</button>` : "";
  const clauseJump = fromDiagram && path && !inactive
    ? `<button type="button" class="source-chip" data-reference-clause="${escapeText(section + path)}" data-reference-source-section="${escapeText(section)}" data-reference-source-path="${escapeText(path)}">睇 ${escapeText(provisionLabel)} 條文</button>` : "";
  const actionsRow = clauseJump || comboJump
    ? `<div class="combo-actions">${clauseJump}${comboJump}</div>` : "";
  const body = `<div class="reference-item provision-principle">${scope}${lead ? paragraph(lead) : ""}${diagrams}${comparisonParagraph}${details.map(paragraph).join("")}${inactive ? "" : renderSubmissionForms(section, path)}${actionsRow}
    <a href="${source}" target="_blank" rel="noopener noreferrer">睇 ${escapeText(describePrincipleTarget(section, ""))}官方原文 ↗</a>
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

function renderSubmissionForms(section, path = "") {
  const forms = boSubmissionForms[section]?.[path];
  if (!forms) return "";
  return `<ul class="submission-forms" aria-label="要交嘅表格">${forms.map(([code, purpose, source]) =>
    `<li><a href="${escapeText(boFormSources[source])}" target="_blank" rel="noopener noreferrer">${escapeText(code)} ↗</a> ${escapeText(purpose)}</li>`
  ).join("")}</ul>`;
}

function renderProvisionTree(entries, headings, section) {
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
    node.items.push({ text, description });
  }
  const renderItems = (items, depth, parentPath = "") => items.map(item => {
    if (!item.items) {
      const paragraphs = item.text.split("\n").flatMap(paragraph =>
        paragraph.length > 140 ? paragraph.split(/(?<=[。；])(?=\S)/u) : [paragraph]);
      return `<li class="provision-copy">${item.description ? `<strong>${renderProvisionText(item.description, section, parentPath)}</strong>` : ""}${paragraphs.map(paragraph => `<p>${renderProvisionText(paragraph, section, parentPath, true)}</p>`).join("")}</li>`;
    }
    const isSubsection = depth === 0 && /^\(\d/.test(item.number);
    const label = isSubsection ? `第 ${item.number} 款` : section === "Schedule 7" ? item.number.replace(/^舊例第/, "第") : item.number;
    const heading = isSubsection ? headings?.[item.number.replace(" 至 ", "-")] : "";
    const path = parentPath + item.number;
    const number = `<div class="provision-number">${escapeText(label)}</div>`;
    const caption = `<div class="provision-caption">${number}${isSubsection ? renderFavoriteButton(section, path) : ""}${renderPrincipleButton(section, path)}${renderComboButton(section, path)}${renderEnglishButton(section, path)}${renderNewsButton(section, path)}</div>`;
    return `<li class="provision-branch" data-provision-path="${escapeText(path)}">${caption}${heading ? renderProvisionHeading(heading, section, path) : ""}${renderSubmissionForms(section, path)}<ol role="list">${renderItems(item.items, depth + 1, path)}</ol></li>`;
  }).join("");
  const introduction = typeof headings === "string"
    ? `<li class="provision-caption">${renderProvisionHeading(headings, section)}${renderFavoriteButton(section)}</li>` : "";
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

function expandClause(clause, open = false) {
  const root = clause.match(/^§\d+[A-Z]*/)?.[0] ?? clause;
  const [, , , anchor, notes] = boPlainProvisions[root];
  const selected = clause.slice(root.length);
  const range = selected.match(/^\((\d+)\)[–-]\((\d+)\)$/);
  const prefixes = range
    ? Array.from({ length: Number(range[2]) - Number(range[1]) + 1 }, (_, i) => `(${Number(range[1]) + i})`)
    : selected.split("、").map(value => value.replace(/^§\d+[A-Z]*/, ""));
  const include = label => !selected || prefixes.some(prefix => label.startsWith(prefix));
  const headings = boProvisionHeadings[root];
  const details = root === "§21"
    ? boSection21Explanations.map(([heading, text]) => {
      const [label, title] = heading.slice(root.length).split("｜");
      return {
        label: title === "續文" ? `${label}｜續文` : label,
        title: headings[label] && title !== "續文" ? "" : title,
        text
      };
    }).filter(({ label }) => include(label))
    : formatProvisionReading(root, notes).filter(({ label }) => include(label));
  const source = `${references.bo[2]}?xpid=${encodeURIComponent(anchor)}`;
  const mode = root === "§21" ? "逐款白話解釋" : "逐款易讀版";
  return `${clause === "§21" ? renderOccupationGuide() : ""}<details class="clause-more" data-quiz-provision="${escapeText(root)}"${open ? " open" : ""}><summary aria-label="詳細解釋 ${escapeText(boText(clause))}"><span class="expand-label">展開</span><span class="collapse-label">收起</span></summary>
    <div class="provision-section-actions">
      <p class="bo-provision-source">${mode} · 法例版本 ${boSourceVersion} · <a href="${source}" target="_blank" rel="noopener noreferrer">睇官方原文 ↗</a></p>
      ${renderPrincipleButton(root)}${renderComboButton(root)}${renderEnglishButton(root)}${renderNewsButton(root)}
    </div>
    <ul class="provision-legend" aria-label="重點標記"><li class="provision-mark--key">條文重點</li><li class="provision-mark--rule">要求／例外</li><li class="provision-mark--time">時間／限期</li><li class="provision-mark--term">撳專有名詞睇解釋</li></ul>
    ${clause === "§39C" ? renderValidationComparison() : ""}
    ${selected ? "" : renderSubmissionForms(root)}${renderProvisionTree(details, headings, root)}</details>`;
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
  const details = courses[current].framework.rows[rowIndex].at(-1);
  const content = details.groups.map(([group, sections]) =>
    `<section class="reference-item"><h3>${group}</h3><dl class="section-list">${sections.map(([section, meaning]) =>
      `<dt>${boText(section)}</dt><dd>${renderProvisionText(meaning, section.split("(")[0])}${expandClause(section)}</dd>`).join("")}</dl></section>`
  ).join("") + (details.note ? `<p class="table-note">${boText(details.note)}</p>` : "");
  showFrameworkDialog(`row:${current}:${rowIndex}`, details.title, content, details.ref);
}

document.addEventListener("click", event => {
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
  const button = event.target.closest("button");
  if (!button) return;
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
    const { provisionFlowSection, provisionFlowPath } = button.dataset;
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
    const [label, meaning] = boHighlights[clause];
    const [part] = courses.bo.framework.rows.find(([, , clauses]) => clauses.includes(clause));
    showFrameworkDialog(`framework-highlight:${clause}`, `${clause}｜${glossaryLabels(label)}`, `<section class="reference-item"><p class="detail-label">${boText(part)}</p><p>${renderProvisionText(meaning, clause.split("(")[0])}</p>${expandClause(clause)}</section>`);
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
  const [, , choices, correctIndex, officer, publicAnswer] = courses[current].cases[Number(button.dataset.case)];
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
  const count = courses[current].steps.length;
  const destinations = { ArrowRight:(selectedStep + 1) % count, ArrowLeft:(selectedStep + count - 1) % count, Home:0, End:count - 1 };
  if (!Object.hasOwn(destinations, event.key)) return;
  event.preventDefault();
  activateStep(destinations[event.key], true);
});

document.querySelector("#source-button").addEventListener("click", () => {
  showReferenceSources(courses[current]?.refs ?? ["bo","regulation","mbisTime","mwisOverview","mbisForms","mwisForms"]);
});
document.querySelector(".skip").addEventListener("click", event => {
  event.preventDefault();
  document.querySelector("#main").focus();
});
window.addEventListener("hashchange", () => setRoute(true));
setRoute();
