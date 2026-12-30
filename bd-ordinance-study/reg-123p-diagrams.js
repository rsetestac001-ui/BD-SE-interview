(() => {
  const ink = "#14352b";
  const muted = "#3c544b";
  const connector = "#526d64";

  function arrow(path, x, y) {
    return `<path d="${path}" fill="none" stroke="${connector}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M${x - 4} ${y - 6}h8l-4 6Z" fill="${connector}"/>`;
  }

  function label(x, y, text, size = 14, weight = 700, fill = ink, anchor = "middle") {
    return `<text x="${x}" y="${y}" font-size="${size}" font-weight="${weight}" fill="${fill}" text-anchor="${anchor}">${escapeDiagramText(text)}</text>`;
  }

  function card(x, y, w, h, fill, stroke, radius = 9, dashed = false) {
    return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${radius}" fill="${fill}" stroke="${stroke}" stroke-width="1.4"${dashed ? ' stroke-dasharray="5 4"' : ""}/>`;
  }

  function event(x, y, width, text, fill = "#e2efe7", stroke = "#9bbdae") {
    return `${card(x, y, width, 42, fill, stroke)}
      ${label(x + width / 2, y + 27, text, 16.5)}`;
  }

  function decision(y, question) {
    return `<path d="M180 ${y}l122 36-122 36L58 ${y + 36}Z" fill="#fff3d9" stroke="#c39234" stroke-width="1.4"/>
      ${label(180, y + 41.5, question, 15.5, 700, "#5c3b07")}`;
  }

  function filing(x, y, form, lines, optional = false) {
    const width = 162;
    return `${card(x, y, width, 40 + lines.length * 21, optional ? "#f8f4ff" : "#ffffff", optional ? "#8f74b2" : "#9db9b0", 9, optional)}
      ${label(x + width / 2, y + 26, form, 17.5, 800, optional ? "#4f3474" : ink)}
      ${lines.map((text, i) => label(x + width / 2, y + 49 + i * 21, text, 13.5, i === 1 ? 750 : 500, i === 1 ? "#8b2f24" : muted)).join("")}`;
  }

  function graphic(height, body) {
    return `<rect width="360" height="${height}" rx="13" fill="#f2f7f4"/>
      <g font-family="'Noto Sans HK','Noto Sans CJK HK','PingFang HK','Microsoft JhengHei',sans-serif"
        fill="${ink}">${body}</g>`;
  }

  function pill(x, y, w, h, text, fill, textColor) {
    return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h / 2}" fill="${fill}"/>
      ${label(x + w / 2, y + h / 2 + 4.5, text, 11.5, 800, textColor)}`;
  }

  // Existing filing flowcharts (Reg. 12–13 & Reg. 14)
  const building = "reg123p-building-filing";
  const windowDiag = "reg123p-window-filing";
  boDiagramCatalog[building] = [{
    caption: "驗樓同修樓交表流程｜MBI1 至 MBI5",
    ariaLabel: "驗樓或監修 RI 獲委任後 7 日內交 MBI1，由 RI 同委託人簽。驗樓完成後 7 日內，驗樓 RI 交檢驗報告，毋須訂明修葺用 MBI3a，須修葺用 MBI3。修葺階段如新委任監修 RI，由監修 RI 喺委任後 7 日內交 MBI1。原監修 RI 因病或離港暫時不能行事，可提名另一位 RI 暫代監修，兩位 RI 確認，由原監修 RI 喺提名後 7 日內交 MBI2。訂明修葺完成後 14 日內，由監修 RI 交 MBI4 同完工報告。如果另委一位 RI 監修，原驗樓 RI 同期限內另交 MBI5。各表交畀建築事務監督。",
    viewBox: "0 0 360 924",
    interactive: true,
    svg: graphic(924, `
      ${card(28, 12, 304, 85, "#e6f2fc", "#6085a8", 9)}
      ${label(180, 36, "MBI1｜委任 RI 通知", 15.5, 800, "#16446b")}
      ${label(180, 59, "驗樓或監修 RI 獲委任後 7 日內交", 12.2, 750, "#8b2f24")}
      ${label(180, 79, "RI 同委託人一齊簽（第 11 條）", 11.5, 600, muted)}
      ${arrow("M180 97v24", 180, 121)}
      <g transform="translate(0 109)">
        ${event(76, 12, 208, "訂明驗樓完成")}
        ${arrow("M180 54V74", 180, 74)}
        ${decision(74, "要做訂明修葺？")}
        ${arrow("M91 120v64", 91, 184)}
        ${arrow("M269 120v64", 269, 184)}
        ${pill(49, 152, 84, 21, "毋須修葺", "#d8efe1", "#184f36")}
        ${pill(227, 152, 84, 21, "須修葺", "#ffe8e2", "#8b2f24")}
        ${filing(10, 184, "MBI3a", ["驗樓 RI 交", "驗樓完成後 7 日內", "附檢驗報告"])}
        ${filing(188, 184, "MBI3", ["驗樓 RI 交", "驗樓完成後 7 日內", "附檢驗報告"])}
      </g>
      ${arrow("M269 396v29", 269, 425)}
      ${card(188, 425, 162, 80, "#e1eee6", "#9bbdae", 9)}
      ${label(269, 446, "訂明修葺階段", 13.0, 800, ink)}
      ${label(269, 464, "如新委任監修 RI", 11.7, 700, ink)}
      ${label(269, 482, "監修 RI 交 MBI1", 11.7, 600, muted)}
      ${label(269, 498, "委任後 7 日內", 11.5, 750, "#8b2f24")}

      <path d="M269 505v159H180v21" fill="none" stroke="${connector}" stroke-width="2" stroke-linejoin="round"/>
      <path d="M269 548H173m7-4l-7 4 7 4M91 643v21h89"
        fill="none" stroke="#8f74b2" stroke-width="2" stroke-dasharray="4 3" stroke-linejoin="round"/>
      ${label(219, 539, "有暫代監修", 10.6, 800, "#4f3474")}
      ${card(10, 522, 162, 121, "#f8f4ff", "#8f74b2", 9, true)}
      ${label(91, 545, "MBI2｜暫代監修通知", 13.5, 800, "#4f3474")}
      ${label(91, 564, "因病或離港暫不能監修", 11.6, 700, muted)}
      ${label(91, 582, "兩位 RI 確認暫代提名", 11.6, 600, muted)}
      ${label(91, 600, "原監修 RI 交", 12.2, 750, ink)}
      ${label(91, 619, "提名後 7 日內（第 28 條）", 11.3, 750, "#8b2f24")}
      <path d="M176 679h8l-4 6Z" fill="${connector}"/>

      <g transform="translate(0 369)">
        ${event(76, 316, 208, "訂明修葺完成")}
        ${arrow("M180 358v16H91v35", 91, 409)}
        ${arrow("M180 374h89v35", 269, 409)}
        ${pill(40, 381, 102, 20, "完成修葺須交", "#d8efe1", "#184f36")}
        ${pill(201, 381, 136, 20, "另委任監修 RI 先加交", "#eee5ff", "#4f3474")}
        ${filing(10, 409, "MBI4", ["監修 RI 交", "修葺完成後 14 日內", "附完工報告"])}
        ${filing(188, 409, "MBI5", ["原驗樓 RI 交", "修葺完成後 14 日內", "無業務關係證明"], true)}
      </g>
      <a href="https://www.bd.gov.hk/tc/resources/forms/form_mbis.html" target="_blank" rel="noopener noreferrer">
        ${label(180, 913, "交畀建築事務監督｜屋宇署指明表格 ↗", 10.8, 700, "#16446b")}
      </a>
    `)
  }];

  boDiagramCatalog[windowDiag] = [{
    caption: "驗窗同修窗交表流程｜第 14 條",
    ariaLabel: "毋須訂明修葺，驗窗 QP 喺驗窗完成後 14 日內交 WI1 核證。須修葺而由同一位 QP 驗窗兼監修，驗完毋須先交 WI1，喺修葺完成後 14 日內交一次。兩位 QP 分工時，驗窗 QP 喺驗窗完成後 7 日內交 WI2 核證同檢驗報告，監修 QP 喺修葺完成後 14 日內交 WI3 核證。",
    viewBox: "0 0 360 650",
    svg: graphic(650, `
      ${event(76, 12, 208, "訂明驗窗完成")}
      ${arrow("M180 54V74", 180, 74)}
      ${decision(74, "要做訂明修葺？")}
      ${arrow("M91 120v64", 91, 184)}
      ${arrow("M269 120v161H180v15", 180, 296)}
      ${pill(49, 152, 84, 21, "毋須修葺", "#d8efe1", "#184f36")}
      ${pill(227, 152, 84, 21, "須修葺", "#ffe8e2", "#8b2f24")}
      ${filing(10, 184, "WI1 核證", ["驗窗 QP 交", "驗窗完成後 14 日內", "只交一次"])}
      ${decision(296, "同一位 QP 兼監修？")}
      ${arrow("M91 342v62", 91, 404)}
      ${arrow("M269 342v62", 269, 404)}
      ${pill(44, 374, 94, 21, "同一位 QP", "#d8efe1", "#184f36")}
      ${pill(214, 374, 110, 21, "兩位 QP 分工", "#e3f0fb", "#18466e")}
      ${filing(10, 404, "WI1 核證", ["驗窗兼監修 QP 交", "修葺完成後 14 日內", "修完先交一次"])}
      ${filing(188, 404, "WI2 核證", ["驗窗 QP 交", "驗窗完成後 7 日內", "附檢驗報告"])}
      ${arrow("M269 507v42", 269, 549)}
      ${filing(188, 549, "WI3 核證", ["監修 QP 交", "修葺完成後 14 日內"])}
    `)
  }];

  // Regulation 4 overview and its common-parts view share the same schedule map.
  const scopeMap = "reg123p-scope-map";
  const commonScopeMap = "reg123p-common-scope-map";
  const structuralDefects = [
    ["潮濕"],
    ["鏽漬或鋼筋鏽蝕"],
    ["裂縫或受力異常"],
    ["石屎剝落"],
    ["分層／離層"],
    ["鋼筋外露"],
    ["石屎空洞或蜂窩"],
    ["變形或移位"],
    ["與毗鄰樓宇", "異常分離"]
  ];
  const finishChecks = [
    ["外牆磚／批盪｜守則 3.3.2(B)", [
      "磚或批盪鬆脫、缺失、裂縫、鼓起、彎曲",
      "分離、離層（離殼）、埋入金屬件鏽蝕、剝落"
    ]],
    ["覆面板｜守則 3.3.2(C)", [
      "板移位、裂開或鬆脫、接縫密封欠妥、鏽漬",
      "錨栓或金屬架鏽蝕",
      "外觀見明顯欠妥或鏽蝕跡象時須查錨栓及隱蔽金屬架"
    ]],
    ["公用走廊／大堂假天花｜守則 3.3.1(c)(i)", [
      "實務睇面板有冇破損、下墜或鬆脫，並查固定狀況"
    ]]
  ];
  const finishChecksAria = "飾面跟受檢構件一齊驗。" +
    finishChecks.map(([heading, lines]) => heading + "。" + lines.join("，") + "。").join("");
  const finishPanelHeight = 190;

  function finishCheckPanel(y, commonOnly) {
    let rowTop = y + 45;
    return `
      ${card(12, y, 336, finishPanelHeight, "#e8f3f1", "#3a7d72", 8)}
      ${label(180, y + 18, "飾面｜要查咩欠妥？", 12.2, 800, "#1d4f47")}
      ${label(180, y + 34, commonOnly ? "公用部分嘅適用構件連飾面一齊驗" :
        "第 4(1)(a) 至 (c) 條｜按通知驗構件連飾面", 10.2, 700, "#1d4f47")}
      ${finishChecks.map(([heading, lines]) => {
        const top = rowTop;
        rowTop += 18 + lines.length * 14;
        return `<line x1="22" y1="${top - 3}" x2="338" y2="${top - 3}" stroke="#b4d3cb"/>
          ${label(23, top + 9, heading, 10.8, 800, "#1d4f47", "start")}
          ${lines.map((line, i) =>
            label(23, top + 23 + i * 14, line, 10.8, 600, "#14352b", "start")).join("")}`;
      }).join("")}
    `;
  }

  const scopeMapAria = "附表 1 列公用部分嘅適用項目，外牆用附表 2。附表 1 有構築物、消防安全設施、共用排水喉及固定附着物和裝置。守則 3.1.1 指明，驗公用部分亦查位於非公用部分嘅共用排水喉。附表 2 列外牆嘅構築物、非結構項目、幕牆、附屬物、建築伸出物及固定裝置，包括適用外牆招牌。附表 1 同 2 第 1 項按守則 3.4 查適用結構。九類欠妥為" +
    structuralDefects.map(lines => lines.join("")).join("、") +
    "。公用窗同外牆上嘅窗按第 4(1)(e) 條驗窗戶構件。";
  function scopeMapBody(commonOnly) {
    const structuralHeight = commonOnly ? 155 : 171;
    return `
      <!-- Schedule 1 common parts and Schedule 2 external walls -->
      ${card(12, 38, 196, 213, "#e6f2ea", "#2c6b4f", 8)}
      <rect x="190" y="38" width="18" height="213" rx="4" fill="#cfe6fb" stroke="#2c6699" stroke-width="1.4"/>
      <rect x="12" y="38" width="178" height="26" rx="6" fill="#d3eadc" stroke="#2c6b4f" stroke-width="1.2"/>
      ${label(101, 55, "附表 1｜公用部分（外牆除外）", 10.4, 800, "#144731")}
      ${label(19, 82, "1 構築物", 9.6, 700, "#1b4332", "start")}
      ${label(24, 96, "柱·牆·樑·板·梯＋轉移·懸臂·樁帽", 8.5, 600, "#1b4332", "start")}
      ${label(19, 118, "2 消防：逃生／救援／耐火", 9.2, 600, "#1b4332", "start")}
      ${label(19, 139, "3 共用排水喉及固定件", 9.3, 600, "#1b4332", "start")}
      ${label(24, 153, "共用渠就算經非公用部分亦要查", 8.4, 500, "#345f4c", "start")}
      ${label(19, 175, "4 裝置：閘／圍牆／欄障／護牆", 9.3, 600, "#1b4332", "start")}
      ${label(24, 189, "欄杆／公用天窗", 9.1, 600, "#1b4332", "start")}
      <!-- Common window pulled out -->
      <rect x="108" y="210" width="48" height="30" rx="4" fill="#fff2cc" stroke="#c39234" stroke-width="1.6"/>
      <line x1="132" y1="210" x2="132" y2="240" stroke="#c39234" stroke-width="1.2"/>
      ${label(132, 229, "公用窗", 10, 800, "#704900")}
      <!-- External wall window pulled out -->
      <rect x="184" y="172" width="30" height="40" rx="4" fill="#fff2cc" stroke="#c39234" stroke-width="1.6"/>
      <line x1="199" y1="172" x2="199" y2="212" stroke="#c39234" stroke-width="1.2"/>
      ${label(199, 196, "外窗", 9.5, 800, "#704900")}
      <!-- External wall label box (Schedule 2: 4 distinct lines) -->
      ${card(218, 38, 130, 137, "#e6f2fc", "#2c6699", 8)}
      <rect x="218" y="38" width="130" height="34" rx="6" fill="#cfe6fb" stroke="#2c6699" stroke-width="1.2"/>
      ${label(283, 52.5, "附表 2｜外牆", 10.6, 800, "#16446b")}
      ${label(283, 66, commonOnly ? "（公用外牆）" : "（公用＋非公用）", 9.2, 800, "#16446b")}
      ${label(283, 84.5, commonOnly ? "跟公用部分通知" : "公用：跟 (a) 嘅通知", 8.2, 700, "#1e4b73")}
      ${label(283, 96.5, commonOnly ? "BO §30B(3)" : "非公用：跟 (b) 嘅通知", 8.2, 700, "#1e4b73")}
      <line x1="226" y1="103" x2="340" y2="103" stroke="#9fc1df" stroke-width="1"/>
      ${label(224, 117, "1 結構：外柱、邊樑、結構牆", 8.0, 700, "#16446b", "start")}
      ${label(224, 131, "2 非結構：飾件、格柵、百葉", 7.8, 600, "#1e4b73", "start")}
      ${label(224, 145, "3 幕牆：玻璃、密封膠、封堵", 8.0, 600, "#1e4b73", "start")}
      ${label(224, 156, "4 附屬物·伸出物·固定裝置", 8.0, 600, "#1e4b73", "start")}
      ${label(229, 168, "包括適用外牆招牌", 8.5, 800, "#1e4b73", "start")}
      <!-- Window rule callout -->
      ${card(218, 177, 130, 74, "#fff5db", "#c39234", 8)}
      ${label(283, 193, "第 4(1)(e) 條", 10.6, 800, "#6d4800")}
      ${label(283, 207, commonOnly ? "公用窗（包括公用外牆窗）" : "公用窗及外牆窗", 8.2, 700, "#6d4800")}
      ${label(283, 222, "按驗窗通知驗窗戶構件", 9.3, 700, "#8b2f24")}
      ${label(283, 237, "窗框、窗扇、鉸、固定件", 8.7, 500, "#6d4800")}
      <path d="M214 192h4M156 225h62" fill="none" stroke="#c39234" stroke-width="1.6" stroke-dasharray="3 2"/>
      <!-- List each structural defect where the scope map names the structural checks. -->
      ${card(12, 263, 336, structuralHeight, "#fff8f5", "#b96050", 8)}
      ${label(180, 280, "結構構件｜要查邊 9 類欠妥？", 11.8, 800, "#842f24")}
      ${label(180, 296, "守則 3.4.1 認構件｜3.4.2(A) 按材質查欠妥", 10.3, 700, "#7c2d1f")}
      ${commonOnly ? "" : label(180, 311, "伸出物同招牌嘅結構構件亦跟呢個準則", 10.3, 700, "#7c2d1f")}
      ${structuralDefects.map((lines, index) => {
        const x = 20 + index % 3 * 108;
        const y = (commonOnly ? 303 : 319) + Math.floor(index / 3) * 36;
        return `${card(x, y, 104, 31, "#fffdfb", "#e4b8ae", 5)}
          ${label(x + 7, y + 19, String(index + 1), 10.0, 800, "#842f24", "start")}
          ${lines.map((line, lineIndex) => label(x + 21,
            y + (lines.length === 1 ? 19 : 13 + lineIndex * 12),
            line, 10.2, 700, "#622720", "start")).join("")}`;
      }).join("")}
      ${finishCheckPanel(263 + structuralHeight + 12, commonOnly)}
    `;
  }

  const inspectionRows = [
    ["(a) 公用部分（連公用外牆）", "BO §30B(3)", ["外牆以外查附表 1", "公用外牆查附表 2", "均查適用構件連飾面"]],
    ["(b) 外牆（非公用）", "BO §30B(4)", ["查附表 2 嘅適用構件", "連各項飾面"]],
    ["(c) 訂明伸出物", "BO §30B(5)", ["伸出物本身嘅構件", "連伸出物飾面"]],
    ["(d) 樓宇招牌", "BO §30B(6)", ["展示面、固定件", "同支承構築物"]],
    ["(e) 窗戶", "BO §30C", ["窗戶嘅構件", "包括框、扇、鉸、固定件"]]
  ];

  const overviewHeight = 840 + finishPanelHeight + 12;
  boDiagramCatalog[scopeMap] = [{
    caption: "第 4 條｜驗咩部件同點驗",
    ariaLabel: "第 4(1) 條按檢驗對象列出五項。" + inspectionRows.map(([object, notice, parts]) =>
      `${object}，${notice}，${parts.join("，")}。`).join("") +
      "伸出物同招牌均按受檢部件判斷，凡屬守則 3.4 適用嘅結構構件，一樣按材質查九類欠妥中適用項目。屋宇署可就同一外牆嘅適用伸出物或招牌另發通知。" + scopeMapAria + finishChecksAria +
      "第 9 條七類為露台、外廊、花盤架、晾衣架、符合條件嘅窗戶簷篷、屋宇裝備支承構築物（排水系統除外），以及相關喉管或風管。",
    viewBox: `0 0 360 ${overviewHeight}`,
    svg: graphic(overviewHeight, `
      ${label(180, 24, "第 4(1) 條｜按通知睇驗咩", 15, 800, ink)}
      ${card(12, 34, 336, 223, "#fffdfb", "#739187", 8)}
      <rect x="12" y="34" width="336" height="22" rx="6" fill="#dceee6"/>
      ${label(22, 49, "檢驗對象／通知", 10.6, 800, ink, "start")}
      ${label(187, 49, "要驗嘅部件", 10.6, 800, ink, "start")}
      <line x1="177" y1="34" x2="177" y2="257" stroke="#b7ccc2"/>
      ${inspectionRows.map(([object, notice, parts], index) => {
        const y = 56 + index * 37 + (index > 0 ? 16 : 0);
        return `<line x1="12" y1="${y}" x2="348" y2="${y}" stroke="#d0dfd8"/>
          ${label(22, y + 15, object, 11.3, 800, ink, "start")}
          ${label(22, y + 29, notice, 9.9, 600, muted, "start")}
          ${parts.map((part, line) => label(187, y + 15 + line * 14, part,
            line === 0 ? 11.0 : 10.3, line === 0 ? 700 : 600, line === 0 ? ink : muted, "start")).join("")}`;
      }).join("")}
      <g transform="translate(0 235)">
      ${scopeMapBody(false)}
      </g>

      <g transform="translate(0 ${finishPanelHeight + 12})">
      ${label(180, 690, "伸出物同招牌｜詳細檢查項目", 12.2, 800, ink)}
      ${label(180, 706, "守則 3.3.2(H)｜查失修、鏽蝕、固定件鬆脫或欠妥", 10.0, 700, muted)}
      ${card(12, 718, 162, 110, "#f3eeff", "#7b5fa3", 8)}
      ${label(93, 734, "訂明伸出物｜第 9 條 7 類", 10.3, 800, "#4b3270")}
      ${label(93, 749, "露台・外廊・花盤架・晾衣架", 9.4, 700, "#4b3270")}
      ${label(93, 764, "符合第 9(2) 條嘅窗戶簷篷", 9.2, 700, "#4b3270")}
      ${label(93, 779, "屋宇裝備支承（排水除外）", 9.4, 700, "#4b3270")}
      ${label(93, 794, "同上述裝置相關嘅喉管／風管", 9.1, 700, "#4b3270")}
      ${label(93, 816, "露台板查適用裂縫、露筋及剝落", 8.8, 700, "#4b3270")}
      ${card(186, 718, 162, 110, "#ffece8", "#c25b46", 8)}
      ${label(267, 734, "樓宇招牌｜三個部位", 10.3, 800, "#7c2d1f")}
      ${label(267, 749, "展示面｜破損・鬆脫", 9.5, 700, "#7c2d1f")}
      ${label(267, 764, "固定件｜鏽蝕・鬆脫・損壞", 9.4, 700, "#7c2d1f")}
      ${label(267, 779, "支承構築物｜鏽蝕・變形", 9.4, 700, "#7c2d1f")}
      ${label(267, 794, "鋼支架查適用鏽蝕、變形及移位", 8.8, 700, "#7c2d1f")}
      ${label(267, 816, "適用嘅外牆招牌亦屬附表 2 第 4 項", 8.1, 700, "#7c2d1f")}
      </g>
    `)
  }];

  const commonScopeHeight = 442 + finishPanelHeight;
  boDiagramCatalog[commonScopeMap] = [{
    caption: "第 4(1)(a) 條｜公用部分驗咩？",
    ariaLabel: "公用部分外牆以外嘅項目用附表 1，受檢公用外牆用附表 2。受檢項目連飾面一齊驗。公用窗按第 4(1)(e) 條。附表 1 及 2 第 1 項按守則 3.4 核對適用結構。九類欠妥為" + structuralDefects.map(lines => lines.join("")).join("、") + "。" + finishChecksAria,
    viewBox: `0 0 360 ${commonScopeHeight}`,
    svg: graphic(commonScopeHeight, `
      ${label(180, 24, "第 4(1)(a) 條｜公用部分驗咩？", 14.5, 800, ink)}
      ${scopeMapBody(true)}
    `)
  }];

  // SVG 2: Reg. 9 Prescribed Projections + 3 Gates for Window Canopy
  const projectionsMap = "reg123p-projections-map";
  boDiagramCatalog[projectionsMap] = [{
    caption: "第 9 條｜7 類訂明伸出物＋窗簷三關",
    ariaLabel: "建築物外牆（公用／私家）伸出 7 類訂明伸出物：(a) 露台、(b) 外廊、(c) 花盤架、(d) 晾衣架、(e) 窗戶簷篷、(f) 屋宇裝備支承構築物（排水除外）、(g) 相關喉管或風管。當中 (e) 窗戶簷篷必須同時符合三個條件：位於開口上方、不承受樓面荷載、靠懸臂或托架承托。有一關過唔到，就唔算第 9(1)(e) 條窗戶簷篷，唔可以用呢個類別發第 30B(5) 條通知。實物符合另一類訂明伸出物，可按該類核對 BO §30B(5)。在公用部分或外牆通知範圍，仍按適用項目驗。外牆附屬物或建築伸出物查附表 2 第 4 項。公用外牆跟 BO §30B(3)，非公用外牆跟 BO §30B(4)。冇其他適用嘅強制驗樓通知涵蓋該件伸出物，暫時毋須為該件安排訂明檢驗。",
    viewBox: "0 0 360 493",
    svg: graphic(493, `
      ${label(180, 26, "BO §30B(5) 嘅 7 類訂明伸出物", 15, 800, ink)}
      <!-- Building wall shaft on left -->
      <rect x="20" y="42" width="46" height="196" rx="5" fill="#d3e3dc" stroke="#356854" stroke-width="1.5"/>
      ${label(43, 136, "外牆", 12, 800, "#194333")}
      ${label(43, 152, "公用/", 9.2, 600, "#2f5d48")}
      ${label(43, 164, "私家", 9.2, 600, "#2f5d48")}
      <!-- 7 items sticking out -->
      ${pill(74, 46, 268, 23, "(a) 露台 Balcony　·　(b) 外廊 Verandah", "#e4f2ea", "#174632")}
      ${pill(74, 75, 268, 23, "(c) 花盤架 Planter box　·　(d) 晾衣架", "#e4f2ea", "#174632")}
      ${pill(74, 104, 268, 25, "(e) 窗戶簷篷（須過下面 3 關 ★）", "#fff0c2", "#6e4600")}
      ${pill(74, 136, 268, 25, "(f) 屋宇裝備支承架（如冷氣架，排水除外）", "#e4effc", "#17456d")}
      ${pill(74, 168, 268, 23, "(g) 同 (f) 裝置相關嘅喉管或風管", "#e4effc", "#17456d")}
      <!-- Small bracket ticks -->
      <path d="M66 57h8M66 86h8M66 116h8M66 148h8M66 179h8" stroke="#356854" stroke-width="2"/>
      ${card(74, 198, 268, 36, "#f7f3ff", "#8a6eb0", 7)}
      ${label(208, 214, "註：公用／私家外牆共用排水喉唔屬 (f)／(g)", 10.2, 700, "#4c3271")}
      ${label(208, 228, "另睇附表 1 第 3 項（排水系統）", 10.2, 500, "#5c4580")}
      <!-- 3-gate box for window canopy -->
      ${card(18, 248, 324, 98, "#fff8e6", "#c39234", 10)}
      ${label(180, 269, "第 9(2) 條｜窗戶簷篷要「同時」過 3 關", 13.5, 800, "#6a4300")}
      ${card(28, 280, 96, 54, "#fff", "#d4ab5a", 7)}
      ${label(76, 298, "① 位置", 11.5, 800, "#6a4300")}
      ${label(76, 315, "喺開口（門窗）", 10, 600, "#4b3818")}
      ${label(76, 328, "上方", 10, 600, "#4b3818")}
      ${card(132, 280, 96, 54, "#fff", "#d4ab5a", 7)}
      ${label(180, 298, "② 承重", 11.5, 800, "#6a4300")}
      ${label(180, 315, "唔承受上面", 10, 600, "#8b2f24")}
      ${label(180, 328, "樓面荷載", 10, 600, "#8b2f24")}
      ${card(236, 280, 96, 54, "#fff", "#d4ab5a", 7)}
      ${label(284, 298, "③ 承托", 11.5, 800, "#6a4300")}
      ${label(284, 315, "靠懸臂 或", 10, 600, "#4b3818")}
      ${label(284, 328, "托架承托", 10, 600, "#4b3818")}
      ${card(18, 353, 324, 128, "#e6f2fc", "#2c6699", 8)}
      ${label(180, 372, "有一關過唔到 → 唔算 (e) 窗戶簷篷", 12.0, 800, "#16446b")}
      ${label(180, 389, "唔可用簷篷類別向個別業主發 §30B(5) 通知", 10.2, 700, "#16446b")}
      ${label(180, 405, "實物符合另一類第 9(1) 伸出物 → 核對 §30B(5)", 10.2, 700, "#16446b")}
      ${label(180, 421, "屬公用部分／外牆通知範圍 → 按適用項目驗", 10.2, 700, "#16446b")}
      ${label(180, 437, "外牆附屬物／建築伸出物 → 附表 2 第 4 項", 10.2, 700, "#16446b")}
      ${label(180, 453, "公用外牆 §30B(3)　｜　非公用外牆 §30B(4)", 10.2, 700, "#16446b")}
      ${label(180, 469, "冇適用嘅驗樓通知涵蓋 → 暫毋須做訂明檢驗", 10.2, 700, "#16446b")}
    `)
  }];

  // SVG 3: Reg. 5 & 8 Standards Selection + 2 Testing Purposes
  const standardsScale = "reg123p-standards-scale";
  boDiagramCatalog[standardsScale] = [{
    caption: "第 5、8 條｜點揀安全標準？測試有咩用？",
    ariaLabel: "評估安全或做訂明修葺同測試時，先由四類標準中搵出適用於受檢部位嗰幾套：(a) BA 批准建成圖則、(b) Cap. 123N 小型工程圖則、(c) Cap. 502 或 572 消防改善標準、(d) 建樓當時通行標準。多套適用時揀適用標準中最新嗰套。第 8(2) 條測試有兩種用途：核實檢驗發現，或證明樓宇本身／修葺後安全。",
    viewBox: "0 0 360 326",
    svg: graphic(326, `
      ${label(180, 26, "第一步：搵出「同該部位有關」嘅適用標準", 14.2, 800, ink)}
      ${card(16, 40, 160, 48, "#e6f2fc", "#356fa2", 8)}
      ${label(96, 60, "(a) BA 批准建成圖", 12, 800, "#16446b")}
      ${label(96, 77, "實際據以興建嘅標準", 10.5, 500, muted)}
      ${card(184, 40, 160, 48, "#e6f2fc", "#356fa2", 8)}
      ${label(264, 60, "(b) Cap. 123N 圖則", 12, 800, "#16446b")}
      ${label(264, 77, "後加小型工程呈交圖", 10.5, 500, muted)}
      ${card(16, 96, 160, 48, "#ffece8", "#c25b46", 8)}
      ${label(96, 116, "(c) Cap. 502／572", 12, 800, "#7c2d1f")}
      ${label(96, 133, "已完成嘅消防改善工程", 10.5, 500, muted)}
      ${card(184, 96, 160, 48, "#e7f3ec", "#397a5e", 8)}
      ${label(264, 116, "(d) 興建當時標準", 12, 800, "#184c35")}
      ${label(264, 133, "起樓年代通行嘅設計標準", 10.5, 500, muted)}
      ${arrow("M180 148v20", 180, 168)}
      ${card(24, 168, 312, 42, "#fff3d6", "#c39234", 9)}
      ${label(180, 186, "多套適用 → 只比較適用嗰幾套，揀「最新」", 12.6, 800, "#664100")}
      ${label(180, 202, "（第 5(3) 條・第 8(4) 條｜唔係盲套今日全新樓標準）", 10.2, 600, "#785312")}
      ${card(16, 226, 328, 86, "#ffffff", "#9bbdae", 10)}
      ${label(180, 247, "第 8(2) 條｜訂明測試有 2 個法定用途", 13, 800, ink)}
      ${card(28, 258, 146, 44, "#eef5ff", "#5c88b8", 7)}
      ${label(101, 277, "(a) 核實檢驗發現", 11.5, 800, "#19436b")}
      ${label(101, 293, "證實懷疑欠妥真唔真", 10, 500, muted)}
      ${card(186, 258, 146, 44, "#e6f4ec", "#46896b", 7)}
      ${label(259, 277, "(b) 證明安全", 11.5, 800, "#164933")}
      ${label(259, 293, "本身安全 或 修好後安全", 10, 500, muted)}
    `)
  }];

  const repairTestingGuide = "reg123p-repair-testing-guide";
  boDiagramCatalog[repairTestingGuide] = [{
    caption: "第 6 條｜同樣做測試，睇目的同程序",
    ariaLabel: "訂明檢驗按第 3 至 5 條查有冇欠妥同評估安全。驗樓詳細調查見第 17 至 21 條。訂明修葺嘅測試須符合第 7、8 條，按適用標準核實檢驗發現，或證明本身安全或修後安全。查漏源嘅試水可以屬檢驗。修後驗漏嘅試水可以屬訂明修葺。確認有危險仍要處理到安全。",
    viewBox: "0 0 360 250",
    svg: graphic(250, `
      ${label(180, 26, "同樣做測試，係驗樓定訂明修葺？", 14.5, 800, ink)}
      ${card(12, 39, 336, 55, "#e6f2fc", "#356fa2", 8)}
      ${label(24, 57, "訂明檢驗｜第 3 至 5 條", 12.4, 800, "#16446b", "start")}
      ${label(24, 76, "試水查漏源（守則 4.4.2）", 10.8, 600, "#16446b", "start")}
      ${card(12, 104, 336, 84, "#e6f4ec", "#46896b", 8)}
      ${label(24, 122, "訂明修葺嘅測試｜第 6 至 8 條", 12.4, 800, "#164933", "start")}
      ${label(24, 140, "第 8(2)(a) 核實檢驗發現", 11, 700, "#164933", "start")}
      ${label(24, 157, "第 8(2)(b) 證明本身安全或修後安全", 11, 700, "#164933", "start")}
      ${label(24, 175, "第 7 條管範圍，第 8 條管測試目的同標準", 10.8, 600, "#164933", "start")}
      ${card(12, 198, 336, 40, "#fff3d6", "#c39234", 8)}
      ${label(180, 214, "修後試水驗收（守則 5.6.5）", 11.4, 800, "#664100")}
      ${label(180, 230, "正式結案要符合第 12 或 13 條嘅核證條件", 11.4, 800, "#664100")}
    `)
  }];

  // SVG 4: Reg. 15–21 Detailed Investigation Decision Tree
  const diDecision = "reg123p-di-decision";
  boDiagramCatalog[diDecision] = [{
    caption: "詳細調查（DI）決策樹｜第 15–21 條（只限驗樓）",
    ariaLabel: "呢個流程只適用於驗樓。有即時危險，RI 即報 BA、警示業主同佔用人，所需安全措施即刻做，等調查認可期間亦照做。遇嚴重欠妥或查唔到範圍成因時，如果 RI 判斷需要做詳細調查去定修法，就向 BA 交書面通知及建議。BA 收齊後 28 日內決定：認可就跟住做；逾期未覆唔當認可、未可開始詳細調查；明確拒絕就要先告知委託人，由委託人知情決定繼續，先可以安排。",
    viewBox: "0 0 360 482",
    svg: graphic(482, `
      ${pill(94, 10, 172, 22, "只適用 MBIS 驗樓（唔包驗窗）", "#e3eef8", "#18466e")}
      ${card(16, 42, 328, 66, "#ffebe6", "#c25b46", 8)}
      ${label(180, 62, "有即時危險｜所需安全措施即刻做", 14, 800, "#8b2f24")}
      ${label(180, 81, "RI 即報 BA，警示業主同佔用人", 12, 700, "#8b2f24")}
      ${label(180, 99, "等調查認可期間，安全措施照做", 11.5, 750, "#8b2f24")}
      <g transform="translate(0 80)">
        ${event(28, 40, 304, "① 嚴重欠妥 或 查唔到範圍／成因", "#e2efe7", "#84b09b")}
        ${label(180, 74, "第 17(a)／(b) 條", 10.5, 600, muted)}
        ${arrow("M180 82v18", 180, 100)}
        ${event(28, 100, 304, "② RI 判斷要詳細調查先定到修法", "#e6f2fc", "#4d82b5")}
        ${label(180, 134, "第 18 條｜交書面通知同詳細調查建議", 10.5, 600, muted)}
        ${arrow("M180 142v18", 180, 160)}
        ${card(56, 160, 248, 44, "#fff3d6", "#c39234", 9)}
        ${label(180, 180, "③ BA 收齊兩份文件後 28 日內決定", 13.2, 800, "#664100")}
        ${label(180, 196, "第 19 條｜拒絕時須寫理由", 10.5, 600, "#7c5514")}
        <!-- 3 outcome arrows -->
        ${arrow("M110 204v18H64v16", 64, 238)}
        ${arrow("M180 204v34", 180, 238)}
        ${arrow("M250 204v18h46v16", 296, 238)}
        <!-- 3 outcomes -->
        ${card(12, 238, 104, 104, "#e6f4ec", "#3c8564", 8)}
        ${label(64, 258, "認可", 14, 800, "#154b34")}
        ${label(64, 275, "（全部／部分）", 10, 600, "#154b34")}
        ${label(64, 297, "按認可方案", 11, 700, ink)}
        ${label(64, 313, "安排調查", 11, 700, ink)}
        ${label(64, 331, "r20(1)(b)", 9.8, 600, muted)}

        ${card(128, 238, 104, 104, "#ffebe6", "#c25b46", 8)}
        ${label(180, 258, "未覆／逾期", 13, 800, "#8b2f24")}
        ${label(180, 275, "過 28 日冇覆", 10, 600, "#8b2f24")}
        ${label(180, 297, "唔當批咗！", 11.5, 800, "#8b2f24")}
        ${label(180, 313, "未可開始調查", 11, 700, "#8b2f24")}
        ${label(180, 331, "r20(1)(a)", 9.8, 600, muted)}

        ${card(244, 238, 104, 104, "#fff5db", "#c39234", 8)}
        ${label(296, 258, "明確拒絕", 13.2, 800, "#6a4300")}
        ${label(296, 275, "r20(2) 例外", 10, 600, "#6a4300")}
        ${label(296, 296, "① 告知委託人", 10.6, 700, ink)}
        ${label(296, 312, "② 客決定繼續", 10.6, 700, ink)}
        ${label(296, 329, "先可安排調查", 10.2, 600, muted)}

        ${card(16, 356, 328, 34, "#f4efff", "#8d71b3", 7)}
        ${label(180, 377, "第 21 條：RI 可請專門人員做測試，但須由 RI 監督", 11.5, 700, "#4b3270")}
      </g>
    `)
  }];

  // SVG 5: Reg. 22–23 Mid-work Repair Proposal Amendment Clock
  const amendClock = "reg123p-amend-clock";
  boDiagramCatalog[amendClock] = [{
    caption: "施工途中改修葺方案｜第 22–23 條",
    ariaLabel: "施工中途揭露新情況而要改原修葺方案時，必須在該情況揭露或發生後 7 日內向 BA 交修訂修葺建議，同日將副本交畀承建商同委託人，最後完工證明對返修訂版。",
    viewBox: "0 0 360 278",
    svg: graphic(278, `
      ${card(20, 14, 320, 44, "#fff3d6", "#c39234", 9)}
      ${label(180, 34, "① 施工中揭露／發生「新情況」", 14, 800, "#664100")}
      ${label(180, 50, "（如開鑿後見到鏽蝕擴大，由揭露當日起計時！）", 10.5, 600, "#7c5514")}
      ${arrow("M180 58v20", 180, 78)}
      ${card(20, 78, 320, 54, "#ffebe6", "#c25b46", 9)}
      ${label(180, 100, "② 7 日內交「修訂修葺建議」畀 BA", 14, 800, "#8b2f24")}
      ${label(180, 118, "修樓：監修 RI（r22(2)）｜只監修窗嘅 QP（r23(2)）", 10.8, 600, "#6e2e26")}
      ${arrow("M180 132v20", 180, 152)}
      ${card(20, 152, 320, 48, "#e6f2fc", "#3c74a6", 9)}
      ${label(180, 173, "③ 交 BA「同一日」派副本", 13.8, 800, "#16446b")}
      ${label(180, 190, "派畀承建商 ＋ 委託修葺一方（r30(2)／r30(4)）", 10.8, 600, muted)}
      ${arrow("M180 200v20", 180, 220)}
      ${card(20, 220, 320, 44, "#e6f4ec", "#3c8564", 9)}
      ${label(180, 240, "④ 完工核證對返「修訂後版本」", 13.8, 800, "#154b34")}
      ${label(180, 256, "MBI4 完工報告記低全部改動｜WI3 核對修訂建議", 10.5, 600, muted)}
    `)
  }];

  // SVG 6: Reg. 24–29 Representative vs Temporary Nomination vs Resignation
  const rolesSwap = "reg123p-roles-swap";
  boDiagramCatalog[rolesSwap] = [{
    caption: "代表 vs 暫代 vs 離任｜第 24–29 條一眼分",
    ariaLabel: "三種人員變動比較：第一種係現場監修代表（第 24–25 條），正式委任前至少 7 日書面通知 BA，無指明 MBI 表格，RI 仍負全責；第二種係病假或離港暫代 RI（第 28 條），原監修 RI（提名人）同暫代 RI 確認後，由原監修 RI 喺提名後 7 日內交 MBI2；第三種係離任或停止行事（第 27、29 條），停止後 7 日內書面報 BA，冇暫代就須停工，直至委任新人並通知 BA 先可復工。",
    viewBox: "0 0 360 336",
    svg: graphic(336, `
      ${card(16, 14, 328, 94, "#e6f2fc", "#3c74a6", 10)}
      ${pill(28, 25, 118, 21, "① 現場監修代表", "#2f6b9e", "#ffffff")}
      ${label(332, 39, "r24–25", 11, 700, "#1f5380", "end")}
      ${label(28, 63, "● 委任前最少 7 日書面通知｜無指明 MBI 表格", 11.2, 700, "#16446b", "start")}
      ${label(28, 81, "● 邊個負責：原監修 RI 仍負全部監督責任", 11.2, 600, ink, "start")}
      ${label(28, 98, "● 特別位：BA 可書面否決並定失效日期", 11.2, 600, muted, "start")}

      ${card(16, 120, 328, 94, "#f4efff", "#8d71b3", 10)}
      ${pill(28, 131, 132, 21, "② 病假／離港暫代", "#6d4e99", "#ffffff")}
      ${label(332, 145, "r28(1)", 11, 700, "#4b3270", "end")}
      ${label(28, 169, "● 只限邊個：監修 RI（驗樓 RI／QP 唔用得！）", 11.2, 700, "#8b2f24", "start")}
      ${label(28, 187, "● 原監修 RI 提名後 7 日內交 MBI2", 11.2, 600, ink, "start")}
      ${label(28, 204, "● 完咗點做：終止後 7 日內另行書面報 BA", 11.2, 600, muted, "start")}

      ${card(16, 226, 328, 96, "#ffebe6", "#c25b46", 10)}
      ${pill(28, 237, 132, 21, "③ 停止行事／離任", "#b5412b", "#ffffff")}
      ${label(332, 251, "r27・r29", 11, 700, "#7c2d1f", "end")}
      ${label(28, 275, "● 離任通知：原 RI／QP 停止後 7 日內書面報 BA", 11.2, 700, "#8b2f24", "start")}
      ${label(28, 293, "● 停工條件：冇暫代就即刻停做訂明修葺", 11.2, 700, ink, "start")}
      ${label(28, 310, "● 復工兩關：① 委任新人 ＋ ② 通知咗 BA", 11.2, 700, "#154b34", "start")}
    `)
  }];

  const copyArrows = "reg123p-copy-arrows";
  const filingDeadlines = [
    {
      name: "MBIS 驗樓／修樓",
      color: "#1f6145",
      fill: "#e7f3ec",
      forms: "https://www.bd.gov.hk/tc/resources/forms/form_mbis.html",
      rows: [
        ["要修樓｜同一位 RI 定兩位 RI？", "兩種情況都要分開交 MBI3 同 MBI4", [
          "同一位 RI｜驗樓後 7 日內交 MBI3",
          "同一位 RI｜修樓後 14 日內交 MBI4，毋須交 MBI5",
          "兩位 RI｜驗樓 RI 驗完 7 日內交 MBI3",
          "監修 RI 修完 14 日內交 MBI4",
          "原驗樓 RI 修完 14 日內另交 MBI5"
        ]],
        ["MBI3／3a ＋ 檢驗報告", "驗樓 RI → BD｜驗樓完成後 7 日內（第 12(2) 條）", [
          "須修樓用 MBI3；毋須修樓用 MBI3a",
          "驗樓 RI → 委託驗樓人｜驗樓完成後 7 日內",
          "兩位 RI 先要交接｜驗樓 RI 畀接手監修 RI",
          "交 BD 後 2 個月內或開工前，以較早為準",
          "須修樓｜監修 RI 開工前畀承建商，兩種安排都要"
        ]],
        ["修樓方案有改動｜修訂建議", "監修 RI → BD｜新情況揭露或發生後 7 日內（第 22(2) 條）", [
          "監修 RI → 承建商及委託修樓人｜交 BD 同日"
        ]],
        ["MBI4 ＋ 完工報告", "監修 RI → BD｜修樓完成後 14 日內（第 13(2) 條）", [
          "監修 RI → 委託修樓人｜交 BD 同日"
        ]],
        ["MBI5｜另委一位 RI 監修時加交", "原驗樓 RI → BD｜修樓完成後 14 日內（第 12(3) 條）", [
          "第 30 條冇訂 MBI5 副本嘅派送要求"
        ]]
      ]
    },
    {
      name: "MWIS 驗窗／修窗",
      color: "#2f6b9e",
      fill: "#e8f2fc",
      forms: "https://www.bd.gov.hk/tc/resources/forms/form_mwis.html",
      rows: [
        ["WI1 只交一次｜驗完毋須修窗", "驗窗 QP → BD｜驗窗完成後 14 日內（第 14(1) 條）", [
          "驗窗 QP → 委託驗窗人｜交 BD 同日",
          "毋須交檢驗報告畀 BD（建議交副本畀業主留底）"
        ]],
        ["WI1 只交一次｜同一 QP 驗窗兼監修", "驗窗兼監修 QP → BD｜修窗完成後 14 日內（第 14(2) 條）", [
          "驗完毋須先交 WI1，修完合併核證",
          "同一 QP → 委託修窗人｜交 BD 同日",
          "毋須交檢驗報告畀 BD（建議交副本畀業主留底）"
        ]],
        ["WI2 ＋ 檢驗報告｜兩位 QP 分工", "驗窗 QP → BD｜驗窗完成後 7 日內（第 14(4) 條）", [
          "驗窗 QP → 委託驗窗人｜交 BD 同日",
          "驗窗 QP → 監修 QP｜交 BD 後 1 個月內",
          "或開工前，以較早為準",
          "監修 QP → 承建商｜開工前交檢驗報告",
          "監修 QP 自己兼任承建商，毋須派畀承建商"
        ]],
        ["修窗方案有改動｜修訂建議（兩位 QP 分工）", "監修 QP → BD｜新情況揭露或發生後 7 日內（第 23(2) 條）", [
          "監修 QP → 委託修窗人｜交 BD 同日",
          "監修 QP → 承建商（如冇兼任）｜交 BD 同日"
        ]],
        ["WI3｜兩位 QP 分工", "監修 QP → BD｜修窗完成後 14 日內（第 14(5) 條）", [
          "監修 QP → 委託修窗人｜交 BD 同日"
        ]]
      ]
    }
  ];
  let filingY = 10;
  const filingMap = filingDeadlines.map(({ name, color, fill, forms, rows }) => {
    const headingY = filingY;
    filingY += 28;
    const cards = rows.map(([title, submission, copies]) => {
      const top = filingY;
      const height = 55 + copies.length * 15;
      filingY += height + 7;
      return `
        ${card(12, top, 336, height, fill, color, 8)}
        ${label(22, top + 18, title, 12.4, 800, ink, "start")}
        ${label(22, top + 36, submission, 10.5, 800, "#8b2f24", "start")}
        ${copies.map((copy, i) => label(22, top + 54 + 15 * i, copy, 11.6, 650, ink, "start")).join("")}`;
    }).join("");
    filingY += 5;
    return `
      ${pill(12, headingY, 142, 21, name, color, "#ffffff")}
      <a href="${forms}" target="_blank" rel="noopener noreferrer">
        ${label(347, headingY + 15, name.slice(0, 4) + " 屋宇署表格 ↗", 10.8, 750, color, "end")}
      </a>
      ${cards}`;
  }).join("");

  boDiagramCatalog[copyArrows] = [{
    caption: "幾時交 BD？幾時派副本？｜第 30 條",
    ariaLabel: filingDeadlines.map(({ name, rows }) =>
      [name, ...rows.flatMap(([title, submission, copies]) => [title, submission, ...copies])].join("。")
    ).join("。"),
    viewBox: `0 0 360 ${filingY}`,
    interactive: true,
    svg: graphic(filingY, filingMap)
  }];

  Object.assign(regProvisionDiagramMap, {
    "123P:r4": {
      "": [scopeMap], "(1)": [scopeMap], "(1)(a)": [commonScopeMap], "(1)(b)": [scopeMap],
      "(1)(e)": [scopeMap], "(2)": [scopeMap], "(3)": [scopeMap]
    },
    "123P:Schedule1": {
      "": [scopeMap], "第 1 項": [scopeMap], "第 2 項": [scopeMap],
      "第 2 項(a)": [scopeMap], "第 2 項(b)": [scopeMap], "第 2 項(c)": [scopeMap],
      "第 3 項": [scopeMap], "第 4 項": [scopeMap]
    },
    "123P:Schedule2": {
      "": [scopeMap], "第 1 項": [scopeMap], "第 2 項": [scopeMap],
      "第 3 項": [scopeMap], "第 4 項": [scopeMap]
    },
    "123P:r5": {
      "": [standardsScale], "(1)": [standardsScale], "(1)(a)": [standardsScale],
      "(1)(b)": [standardsScale], "(1)(c)": [standardsScale], "(2)": [standardsScale],
      "(2)(a)": [standardsScale], "(2)(b)": [standardsScale], "(2)(c)": [standardsScale],
      "(2)(d)": [standardsScale], "(3)": [standardsScale]
    },
    "123P:r6": { "": [repairTestingGuide], "正文": [repairTestingGuide] },
    "123P:r7": { "": [standardsScale], "正文": [standardsScale] },
    "123P:r8": {
      "": [standardsScale], "(1)": [standardsScale], "(2)": [standardsScale],
      "(2)(a)": [standardsScale], "(2)(b)": [standardsScale]
    },
    "123P:r9": {
      "": [projectionsMap], "(1)": [projectionsMap], "(1)(a)": [projectionsMap],
      "(1)(b)": [projectionsMap], "(1)(c)": [projectionsMap], "(1)(d)": [projectionsMap],
      "(1)(e)": [projectionsMap], "(1)(f)": [projectionsMap], "(1)(g)": [projectionsMap],
      "(2)": [projectionsMap], "(2)(a)": [projectionsMap], "(2)(b)": [projectionsMap], "(2)(c)": [projectionsMap]
    },
    "123P:r12": {
      "": [building], "(2)": [building], "(2)(a)": [building], "(2)(a)(i)": [building],
      "(2)(a)(ii)": [building], "(2)(a)(iii)": [building], "(2)(a)(iv)": [building],
      "(2)(a)(v)": [building], "(2)(b)": [building], "(2)(b)(i)": [building],
      "(2)(b)(ii)": [building], "(2)(b)(ii)(A)": [building], "(2)(b)(ii)(B)": [building],
      "(2)(b)(iii)": [building], "(3)": [building], "(3)(a)": [building], "(3)(b)": [building]
    },
    "123P:r13": {
      "": [building], "(2)": [building], "(2)(a)": [building], "(2)(a)(i)": [building],
      "(2)(a)(ii)": [building], "(2)(b)": [building], "(2)(c)": [building]
    },
    "123P:r14": {
      "": [windowDiag], "(1)": [windowDiag], "(2)": [windowDiag], "(3)": [windowDiag],
      "(4)": [windowDiag], "(4)(a)": [windowDiag], "(4)(b)": [windowDiag], "(5)": [windowDiag]
    },
    "123P:r15": { "": [diDecision], "正文": [diDecision] },
    "123P:r16": { "": [diDecision], "正文": [diDecision] },
    "123P:r17": { "": [diDecision], "正文": [diDecision], "(b)": [diDecision] },
    "123P:r18": {
      "": [diDecision], "(1)": [diDecision], "(1)(a)": [diDecision], "(1)(b)": [diDecision],
      "(2)": [diDecision], "(2)(a)": [diDecision], "(2)(b)": [diDecision], "(2)(c)": [diDecision], "(2)(d)": [diDecision]
    },
    "123P:r19": { "": [diDecision], "(1)": [diDecision], "(2)": [diDecision] },
    "123P:r20": {
      "": [diDecision], "(1)": [diDecision], "(1)(a)": [diDecision], "(1)(b)": [diDecision],
      "(2)": [diDecision], "(2)(a)": [diDecision], "(2)(b)": [diDecision]
    },
    "123P:r21": { "": [diDecision], "(1)": [diDecision], "(2)": [diDecision] },
    "123P:r22": { "": [amendClock], "(1)": [amendClock], "(2)": [amendClock] },
    "123P:r23": { "": [amendClock], "(1)": [amendClock], "(2)": [amendClock] },
    "123P:r24": {
      "": [rolesSwap], "(2)": [rolesSwap], "(3)": [rolesSwap], "(4)": [rolesSwap], "(5)": [rolesSwap]
    },
    "123P:r25": { "": [rolesSwap], "(1)": [rolesSwap], "(2)": [rolesSwap], "(2)(a)": [rolesSwap], "(2)(b)": [rolesSwap], "(3)": [rolesSwap] },
    "123P:r26": { "": [rolesSwap], "正文": [rolesSwap] },
    "123P:r27": { "": [rolesSwap], "正文": [rolesSwap] },
    "123P:r28": { "": [rolesSwap], "(1)": [rolesSwap], "(1)(a)": [rolesSwap], "(1)(b)": [rolesSwap], "(2)": [rolesSwap] },
    "123P:r29": {
      "": [rolesSwap], "(1)": [rolesSwap], "(1)(a)": [rolesSwap], "(1)(b)": [rolesSwap],
      "(2)": [rolesSwap], "(2)(a)": [rolesSwap], "(2)(b)": [rolesSwap]
    },
    "123P:r30": {
      "": [copyArrows], "(1)": [copyArrows], "(1)(a)": [copyArrows], "(1)(b)": [copyArrows],
      "(2)": [copyArrows], "(2)(a)": [copyArrows], "(2)(a)(i)": [copyArrows], "(2)(a)(ii)": [copyArrows], "(2)(b)": [copyArrows],
      "(3)": [copyArrows], "(3)(a)": [copyArrows], "(3)(b)": [copyArrows], "(3)(b)(i)": [copyArrows], "(3)(b)(ii)": [copyArrows],
      "(4)": [copyArrows], "(4)(a)": [copyArrows], "(4)(a)(i)": [copyArrows], "(4)(a)(ii)": [copyArrows], "(4)(b)": [copyArrows], "(5)": [copyArrows]
    }
  });
})();
