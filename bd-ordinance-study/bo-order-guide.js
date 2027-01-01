// Cap. 123 enforcement powers, grouped by what the recipient is required to do.
function renderBoOrdersPage() {
  const groups = [
    ["停工、拆卸、改動同停止用途", [
      ["§19", "§19(2)", "緊急工程停工令（Order to Cease Urgent Works）", "建築事務監督（BA）向業主、指定土地保養責任人或委託街道工程嘅人發出。", "緊急情況已經解除。BA 可以叫原本因緊急而先做嘅工程停工，等取得開工同意。"],
      ["§23", "§23(1)–(3)", "停工令（Cease Works Order）", "BA 向承建商或其他進行工程嘅人發出。", "例如施工嚴重偏離批准圖則，或監督安排有問題，可能造成危險。收到命令後要盡快安全停工。"],
      ["§24", "§24(1)", "清拆令／拆改令（Removal Order）", "BA 向法例指明嘅業主等人士送達。", "例如天台有僭建屋。BA 可以要求拆卸、改動或做所需工程，處理違規。"],
      ["§24A", "§24A(1)–(2)", "停止或補救危險工程令（Order to Cease or Remedy Dangerous Works）", "工程已完就送達工程擁有人。工程未完就送達委託工程嘅人或其代理人。", "工程做法會令人受傷或損壞財物，例如開挖令鄰樓有沉降風險。BA 可指定補救工程。已完同進行中嘅工程都可以適用。"],
      ["§24AA", "§24AA(1)–(5)", "小型工程拆改令（Demolition, Removal or Alteration Order for Minor Works）", "BA 按工程是否完成及位置，向條文指定嘅人士送達。", "適用於按簡化規定開展、但違反相關要求嘅小型工程。BA 可要求拆卸或改動，令工程符合法例。"],
      ["§24B", "§24B(1)、(9)–(10)", "優先拆卸令（Priority Demolition Order）", "BA 申請，由區域法院發出。", "違例建築或工程符合指定情況，例如對人命或財產有迫切危險。法庭可以授權 BA 拆卸或改動，並按需要封閉處所。"],
      ["§25", "§25(2)", "禁止或停止用途令（Prohibition or Discontinuance Order）", "BA 向業主或佔用人送達。", "如果樓宇構造唔適合擬議用途，BA 可禁止該用途。如果已經咁用，BA 可要求喺命令送達後一個月內停止。"]
    ]],
    ["危樓、樓宇缺陷同斜坡", [
      ["§26", "§26(1)–(2)、(5)", "危險樓宇令／修葺令（Dangerous Building / Building Repair Order）", "BA 一般向樓宇業主發出。涉及建築工程時按第 (5) 款處理。", "BA 認為樓宇已危險或可能變危險，例如火災後構件受損。命令可要求修葺、支撐、圍封、封閉或拆卸。"],
      ["§26A", "§26A(1)、(3)", "樓宇勘測令／調查及修葺令（Building Investigation and Repair Order）", "BA 向樓宇業主送達。", "驗到樓宇老化或有缺陷，可以指定工程、要求委任認可人士（AP）調查及交補救方案。方案獲批後，可再出令要求做。"],
      ["§27", "§27(1)–(2)", "封閉令（Closure Order）", "BA 或合資格提出申請嘅業主申請，由區域法院發出。", "例如要先騰空危樓，先可以安全做穩固工程。§26 可以要求封閉，§27 係由法院發出封閉令嘅程序。"],
      ["§27A", "§27A(1)、(2B)", "危險斜坡令（Dangerous Hillside Order）", "BA 向土地或構築物業主，或按政府租契有保養責任嘅人送達。", "例如擋土牆有倒塌風險。BA 可要求勘測、交方案，並另出令要求做已批准嘅補救工程。"],
      ["§27B", "§27B(1)–(3)", "停止抽取地下水令（Order to Cease Abstraction of Groundwater）", "BA 向水井擁有人送達。", "附表地區第 2 區有水井，抽取地下水令樓宇危險或可能變危險。命令可要求永久停止抽取，亦可列明 BA 擬做嘅封井工程。"],
      ["§27C", "§27C(1)–(2)、(4)", "斜坡附近水管及渠管勘測／修葺令（Buried Services Investigation and Repair Order）", "BA 向有關喉管所屬樓宇嘅業主送達。", "喉管位於斜坡或擋土構築物上或附近，漏水或損壞可能引致山泥傾瀉或倒塌。BA 可要求調查、交報告及方案，再要求按批准方案修葺。"]
    ]],
    ["排水、街道、消防車通道同門牌", [
      ["§28", "§28(2)(a)", "合併排水工程令（Combined Drainage Works Order）", "BA 向涉及嘅多幢樓宇業主送達。", "如果幾幢樓合用排水系統比各自做更合適，BA 可要求業主按已批准嘅合併圖則做排水工程。"],
      ["§28", "§28(3)、(5)", "排水勘測／修葺令（Drainage Investigation / Repair Order）", "BA 向樓宇業主送達。", "渠喉不足、損壞或造成不衞生情況。BA 可要求查渠、交方案或做指定排水工程。方案獲批後亦可以出令要求做。"],
      ["§29", "§29(2)(a)", "私人街道／通路工程令（Private Street / Access Road Works Order）", "BA 向法例所指嘅臨街業主（Frontagers）送達。", "例如私人街道破損或排水不足。BA 可指定要做鋪路、渠務、照明或其他保養工程。"],
      ["§29A", "§29A(2)", "緊急車輛通道修葺令（Emergency Vehicular Access Repair Order）", "BA 向緊急車輛通道嘅擁有人送達。", "通道有缺陷或失修，已經或可能影響原有用途。BA 可要求限期做所需工程。"],
      ["§31", "§31(2)(a)", "街道上方伸出物改拆令（Projection Alteration / Removal Order）", "BA 向有關樓宇業主送達。", "如公眾利益有需要，可要求改動或拆除伸出街道或未批租政府土地上方嘅構件。可涉及招牌、簷篷等。"],
      ["§32", "§32(2)", "樓宇門牌編號令（Building Numbering Order）", "BA 或差餉物業估價署署長向臨街樓宇業主送達。", "要求業主按獲編配嘅號碼及指定方式，喺樓宇標示門牌。"]
    ]],
    ["批圖、復工、測試同工程授權", [
      ["§17", "§17(1)", "工程條件或規定命令（Order Imposing Conditions and Requirements）", "BA 喺處理工程申請時施加。", "按附表 1 嘅工程類別同適用條件，BA 可以書面施加規定。"],
      ["§20", "§20(2)", "續期同意附條件命令（Order Imposing Conditions on Renewed Consent）", "BA 續期開工同意時施加。", "工程延遲開工或停工令原同意被視為撤銷。BA 續期時可因應延誤或停工加條件。"],
      ["§22", "§22(3)", "指定測試令（Order Requiring Tests）", "BA 要求認可人士（AP）做測試。", "BA 可用書面命令指定要做嘅測試。"],
      ["§28B", "§28B(4)", "地下水排水工程授權令（Authorization Order for Groundwater Drainage Works）", "BA 考慮限期內收到而未撤回嘅反對後決定。", "第 28A 條工程因受影響物業有人反對或未同意而做唔到。BA 可書面授權按原方案或修改方案做，並附條件。"],
      ["§30", "§30(3)", "街道開口同意附條件命令（Order Imposing Conditions on Street Openings）", "BA 畀同意喺樓宇開出入口通往街道，或由街道開通往樓宇時施加。", "可加條件保障行人同車輛安全及通行，例如限制開口安排。"]
    ]],
    ["紀律、上訴同定額罰款命令", [
      ["§7", "§7(2)–(3)", "專業人士紀律命令（Disciplinary Order）", "紀律委員會向有關註冊專業人士作出。", "可按適用條文命令除名、譴責、罰款、限制核證或監督資格，以及處理研訊費用。"],
      ["§13", "§13(4)–(6)", "承建商紀律命令（Contractor Disciplinary Order）", "紀律委員會向承建商或有關人員作出。", "可按適用條文命令除名、罰款、譴責、限制指定工作或核證資格，以及處理研訊費用。"],
      ["§50", "§49(2)、§50(2)、§51", "上訴裁決或訟費命令（Appeal / Costs Order）", "上訴審裁小組作出。", "可在初步聆訊後駁回上訴，或經聆訊確認、更改、撤銷或替代原決定，亦可作訟費命令。"],
      ["Schedule 7", "附表 7 第 3 條", "支付定額罰款及訟費命令（Order for Payment of Fixed Penalty and Costs）", "由律政司司長名義提出申請，裁判官可作出。", "強制驗窗定額罰款通知到期仍未付款，又冇表示爭議責任，可申請命令對方繳付罰款及訟費。"]
    ]]
  ];
  const cap572Rows = [
    ["", "Cap. 572 §5", "消防安全指示（Fire Safety Direction）", "屋宇署／消防處直接發出。", "要求完成消防改善工程。防火門（包括私人單位大門）、逃生途徑、耐火結構：屋宇署；花灑、喉轆、警報、緊急照明：消防處。呢個唔叫 order。"],
    ["", "Cap. 572 §6", "符合消防安全令（Fire Safety Compliance Order）", "屋宇署或消防處按各自負責範圍申請，由裁判官作出。", "業主唔遵從指示並被定罪，可申請命令要求限期遵從原來要求。"],
    ["", "Cap. 572 §7", "禁止令（Prohibition Order）", "屋宇署或消防處提出申請，由區域法院作出。", "指示或符合消防安全令未獲遵從，可申請禁止佔用有關樓宇或部分。"],
    ["", "Cap. 572 §19N", "封閉令（Closure Order）", "負責代辦工程嘅屋宇署或消防處提出申請，由區域法院作出。", "政府代辦消防改善工程期間，如需要封閉樓宇可申請。呢個係施工安全措施，唔係日常執法第一步。"]
  ];
  const notices = [
    ["§24C", "§24C", "僭建物清拆／改動警告通知（Statutory Warning Notice）", "BA 向適用業主發出。", "通知列出糾正日期。到期仍未拆或改，屋宇署須按條文喺土地註冊處登記。"],
    ["§30B", "§30B(3)–(5)", "強制驗樓通知（MBIS Statutory Notice）", "BA 向適用業主送達。", "要求做訂明檢驗，並按需要做訂明修葺。"],
    ["§30C", "§30C(3)–(4)", "強制驗窗通知（MWIS Statutory Notice）", "BA 向適用業主送達。", "要求做訂明驗窗，並按需要做訂明修窗。"],
    ["§40", "§40(1BE)", "強制驗窗定額罰款通知（Fixed Penalty Notice）", "BA 可向條文適用嘅人士送達。", "涉及逾期未遵從指定驗窗通知。交罰款後仍須遵從驗窗通知。"],
    ["", "Cap. 502／572", "消防安全指示（Fire Safety Direction）", "相關執行當局（屋宇署／消防處）發出。", "要求做消防安全改善。法源係消防安全法例；Cap. 572 嘅 1 種指示＋3 種命令詳見下方專表。"],
    ["", "Cap. 132 §105", "危險構築物拆除通知（Dangerous Structure Removal Notice）", "屋宇署向招牌擁有人送達。", "招牌因危險或可能變危險而需處理。法源係《公眾衞生及市政條例》。"]
  ];
  const table = (title, rows) => `<section>
    <h2>${escapeText(title)}</h2>
    <div class="table-wrap" tabindex="0" role="region" aria-label="${escapeText(title)}"><table>
      <thead><tr><th scope="col">條文</th><th scope="col">名稱</th><th scope="col">邊個出、畀邊個</th><th scope="col">幾時用、要做咩</th></tr></thead>
      <tbody>${rows.map(([ref, label, name, parties, effect]) => `<tr>
        <th scope="row">${ref && getProvisionMeta(ref) ? renderReferenceButton(ref, label) : escapeText(label)}</th>
        <td>${escapeText(name)}</td><td>${escapeText(parties)}</td><td>${escapeText(effect)}</td>
      </tr>`).join("")}</tbody></table></div>
  </section>`;

  return `<section>
    <h1>BO 法定命令及通知</h1>
    <p>違例工程要拆改，先睇 §24 同 §24AA。樓宇已危險或可能變危險，睇 §26。驗到樓宇有缺陷，要勘測或定修葺方案，就睇 §26A。</p>
    <div class="source-row">
      <a class="source-chip" href="https://www.elegislation.gov.hk/hk/cap123" target="_blank" rel="noopener noreferrer">香港電子法例 Cap. 123 ↗</a>
      <a class="source-chip" href="https://www.elegislation.gov.hk/hk/cap572" target="_blank" rel="noopener noreferrer">香港電子法例 Cap. 572 ↗</a>
      <a class="source-chip" href="https://www.bd.gov.hk/en/resources/online-tools/orders-search/ordersearch-disclaimer.html" target="_blank" rel="noopener noreferrer">屋宇署命令查詢 ↗</a>
    </div>
  </section>
  ${groups.map(([title, rows]) => table(title, rows)).join("")}
  ${table("常見法定通知同指示", notices)}
  <section>
    <h2>Cap. 572《消防安全（建築物）條例》：1 種指示＋3 種命令</h2>
    <p><strong>一句記：指示部門出；命令法院出。</strong> 私人單位大門（防火門）屬屋宇署負責範圍。</p>
    <div class="table-wrap" tabindex="0" role="region" aria-label="Cap. 572 消防安全指示及命令"><table>
      <thead><tr><th scope="col">條文</th><th scope="col">名稱</th><th scope="col">邊個出、畀邊個</th><th scope="col">幾時用、要做咩</th></tr></thead>
      <tbody>${cap572Rows.map(([, label, name, parties, effect]) => `<tr>
        <th scope="row">${escapeText(label)}</th>
        <td>${escapeText(name)}</td><td>${escapeText(parties)}</td><td>${escapeText(effect)}</td>
      </tr>`).join("")}</tbody></table></div>
  </section>
  <p>收到命令後，按命令上寫明嘅工程範圍、限期同交件要求跟進。</p>`;
}
