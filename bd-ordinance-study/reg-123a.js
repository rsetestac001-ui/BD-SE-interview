// Complete study module for Cap. 123A Building (Administration) Regulations (effective 2024-06-30).
// Integrates with reg-catalog.js, boDiagramCatalog, and app.js unified provision dialogs.
(() => {
  const regId = "cap123a";
  const prefix = "123A:";

  // Helper to attach diagrams to specific 123A regulations cleanly.
  function mapDiagram(regKey, diagramId) {
    const full = prefix + regKey;
    regProvisionDiagramMap[full] = regProvisionDiagramMap[full] || {};
    regProvisionDiagramMap[full][""] = regProvisionDiagramMap[full][""] || [];
    if (!regProvisionDiagramMap[full][""].includes(diagramId)) {
      regProvisionDiagramMap[full][""].push(diagramId);
    }
  }

  // 1. Register 4 bespoke colorful SVG diagrams in boDiagramCatalog
  Object.assign(boDiagramCatalog, {
    "reg123a-ba-forms-lifecycle": [{
      caption: "Cap. 123A 全週期 BA Form 實戰串連圖｜由入冊、委任、入則批圖、開工監工到完工入伙",
      ariaLabel: "Cap. 123A 各階段法定表格流程：一、註冊與改地址用 BA1、BA1A、BA1B、BA2、BA2A 至 C、BA24；二、委任專業人士用 BA4（病假暫代用 BA21）；三、入則批圖用 BA5 連製備證明，修葺或改建加建用 BA6 穩定性證明；四、開工同意用 BA8 或 BA8A（復工用 BA9）；五、開工前最少七日交 BA10 及監工計劃書 SP 或 BA20；六、中途換人承建商七日內交 BA11 畀 AP 轉交 BD，緊急搶修四十八小時內交 BA7；七、完工交 BA12 臨時入伙紙、BA13 入伙紙連供水證明、BA14 或 BA14C 非新樓或街道工程、BA14A 或 BA14B 拆卸工程；八、改用途 BA15 連區劃圖，變通申請用 BA16。",
      viewBox: "0 0 720 620",
      svg: `
        <rect width="720" height="620" rx="16" fill="#f3f7f4"/>
        <g font-family="'Noto Sans HK','PingFang HK','Microsoft JhengHei',sans-serif">
          <rect x="16" y="14" width="688" height="58" rx="10" fill="#102820"/>
          <text x="360" y="39" text-anchor="middle" fill="#ffffff" font-size="18" font-weight="800">Cap. 123A 法定表格全週期｜一圖串連 BA1–BA24 同監工計劃書</text>
          <text x="360" y="59" text-anchor="middle" fill="#cde3d6" font-size="12.5">《建築物（管理）規例》Part 2 至 Part 7 · 第 48 條踢走按 Cap. 123N 簡化規定做嘅小型工程</text>

          <!-- Row 1: Stage 1 & 2 -->
          <rect x="16" y="88" width="332" height="106" rx="10" fill="#e8f3ee" stroke="#2f7058" stroke-width="1.8"/>
          <rect x="28" y="98" width="96" height="22" rx="6" fill="#175b47"/>
          <text x="76" y="113" text-anchor="middle" fill="#fff" font-size="11.5" font-weight="700">① 入冊與委任</text>
          <text x="134" y="114" fill="#12382c" font-size="13.5" font-weight="800">考牌入冊（Reg. 3–4A）及搵團隊</text>
          <text x="28" y="138" fill="#1f3b31" font-size="12.5" font-weight="700">BA1 / BA1A / BA1B｜AP/RSE/RGE/RI 入冊·續期·復名</text>
          <text x="28" y="158" fill="#1f3b31" font-size="12.5" font-weight="700">BA2 / BA2A–C｜RGBC/RSC 入冊（Reg. 4A）· BA24 改地址(14日)</text>
          <text x="28" y="178" fill="#175b47" font-size="12.5" font-weight="800">BA4（Reg. 23）｜業主委任 AP/RSE/RGE ＋ 對方簽名確認</text>

          <path d="M348 141 H370" stroke="#426356" stroke-width="2.5" fill="none"/>
          <polygon points="372,141 364,136 364,146" fill="#426356"/>

          <rect x="372" y="88" width="332" height="106" rx="10" fill="#eaf2fb" stroke="#35689b" stroke-width="1.8"/>
          <rect x="384" y="98" width="96" height="22" rx="6" fill="#215387"/>
          <text x="432" y="113" text-anchor="middle" fill="#fff" font-size="11.5" font-weight="700">② 入則與批圖</text>
          <text x="490" y="114" fill="#17385c" font-size="13.5" font-weight="800">交圖同簽名（Reg. 8–18A, 29–30）</text>
          <text x="384" y="138" fill="#1b3a5c" font-size="12.5" font-weight="700">BA5｜入則批圖申請 ＋ Reg. 18A 畫圖合規聲明</text>
          <text x="384" y="158" fill="#1b3a5c" font-size="12.5" font-weight="700">BA6（Reg. 18）｜A&amp;A 穩定性證明（RSE 簽＋AP 副署）</text>
          <text x="384" y="178" fill="#215387" font-size="12" font-weight="700">時限：首次／大改 60 日 · 一般重交 30 日（Reg. 30(3)）</text>

          <!-- Down arrow -->
          <path d="M538 194 V212 H182 V224" stroke="#426356" stroke-width="2.5" fill="none"/>
          <polygon points="182,226 177,218 187,218" fill="#426356"/>

          <!-- Row 2: Stage 3 & 4 -->
          <rect x="16" y="226" width="332" height="114" rx="10" fill="#fdf6e6" stroke="#b37819" stroke-width="1.8"/>
          <rect x="28" y="236" width="96" height="22" rx="6" fill="#9c620a"/>
          <text x="76" y="251" text-anchor="middle" fill="#fff" font-size="11.5" font-weight="700">③ 開工前把關</text>
          <text x="134" y="252" fill="#593706" font-size="13.5" font-weight="800">攞開工同意同交開工紙（Reg. 20, 31–32）</text>
          <text x="28" y="276" fill="#5c3a08" font-size="12.5" font-weight="700">BA8 / BA8A｜申請開工同意（Reg. 31–32｜28 日時限）</text>
          <text x="28" y="296" fill="#5c3a08" font-size="12.5" font-weight="700">BA10（Reg. 20(1)）｜開工 ≥7 日前：報承建商同交承諾</text>
          <text x="28" y="316" fill="#824d07" font-size="12" font-weight="700">SP / SPA / BA20（Reg. 20(2)-(3)）｜≥7 日前報雙方 TCP</text>
          <text x="28" y="332" fill="#824d07" font-size="11.5">※ 漏交監工計劃書，過咗 28 日都唔當批開工（BO §14A）</text>

          <path d="M348 283 H370" stroke="#426356" stroke-width="2.5" fill="none"/>
          <polygon points="372,283 364,278 364,288" fill="#426356"/>

          <rect x="372" y="226" width="332" height="114" rx="10" fill="#fceeee" stroke="#b3443c" stroke-width="1.8"/>
          <rect x="384" y="236" width="96" height="22" rx="6" fill="#9c2b24"/>
          <text x="432" y="251" text-anchor="middle" fill="#fff" font-size="11.5" font-weight="700">④ 施工換人／應變</text>
          <text x="490" y="252" fill="#631b16" font-size="13.5" font-weight="800">監督、停工換人同搶修（Reg. 22–28, 33–41）</text>
          <text x="384" y="276" fill="#631b16" font-size="12.5" font-weight="700">BA11（Reg. 24 &amp; 38）｜卸任 RC 7 日交 AP→AP 7 日轉 BD</text>
          <text x="384" y="296" fill="#631b16" font-size="12.5" font-weight="700">BA21（Reg. 23(2)）｜病假／離港 7 日內提名暫代</text>
          <text x="384" y="316" fill="#631b16" font-size="12.5" font-weight="700">BA9（Reg. 34｜停 3 月復工）· BA7（Reg. 28｜48h 急修）</text>
          <text x="384" y="332" fill="#7c201b" font-size="11.5">※ Reg. 22(2)：AP/RSE/RGE/RC 一離任即自動停有關工程</text>

          <!-- Down arrow -->
          <path d="M538 340 V358 H360 V370" stroke="#426356" stroke-width="2.5" fill="none"/>
          <polygon points="360,372 355,364 365,364" fill="#426356"/>

          <!-- Row 3: Stage 5 Completion (Full width) -->
          <rect x="16" y="372" width="688" height="132" rx="10" fill="#f3eefb" stroke="#6a489c" stroke-width="1.8"/>
          <rect x="28" y="382" width="110" height="22" rx="6" fill="#523082"/>
          <text x="83" y="397" text-anchor="middle" fill="#fff" font-size="11.5" font-weight="700">⑤ 完工交接鏈</text>
          <text x="148" y="398" fill="#321857" font-size="14" font-weight="800">Reg. 25, 25A &amp; 26｜RC（7 日）→ RSE/RGE（7 日）→ AP（7/14 日）→ BD</text>

          <rect x="28" y="414" width="214" height="78" rx="8" fill="#ffffff" stroke="#c3b1e2"/>
          <text x="38" y="434" fill="#462275" font-size="13" font-weight="800">新建築物（OP / TOP）</text>
          <text x="38" y="454" fill="#2d1d47" font-size="12" font-weight="700">BA13（OP） / BA12（TOP）</text>
          <text x="38" y="472" fill="#4a3869" font-size="11.5">要夾埋 Reg. 25A 供水證明</text>
          <text x="38" y="486" fill="#4a3869" font-size="11.5">（水務監督 10 日內出紙）</text>

          <rect x="253" y="414" width="214" height="78" rx="8" fill="#ffffff" stroke="#c3b1e2"/>
          <text x="263" y="434" fill="#462275" font-size="13" font-weight="800">非新樓 A&amp;A / 街道工程</text>
          <text x="263" y="454" fill="#2d1d47" font-size="12" font-weight="700">BA14 / BA14C（精簡）</text>
          <text x="263" y="472" fill="#4a3869" font-size="11.5">RC 7 日交核證；AP 14 日交 BD</text>
          <text x="263" y="486" fill="#4a3869" font-size="11.5">（或收 RSE/RGE 後 7 日）</text>

          <rect x="478" y="414" width="214" height="78" rx="8" fill="#ffffff" stroke="#c3b1e2"/>
          <text x="488" y="434" fill="#462275" font-size="13" font-weight="800">拆卸工程（Reg. 25(4)）</text>
          <text x="488" y="454" fill="#2d1d47" font-size="12" font-weight="700">BA14A / BA14B（精簡）</text>
          <text x="488" y="472" fill="#4a3869" font-size="11.5">AP/RSE/RGE 14 日內交 BD</text>
          <text x="488" y="486" fill="#4a3869" font-size="11.5">確認剩餘結構同鄰地安全</text>

          <!-- Row 4: Stage 6 Other & Records -->
          <rect x="16" y="518" width="688" height="86" rx="10" fill="#ffffff" stroke="#a6bab0" stroke-width="1.5"/>
          <text x="30" y="542" fill="#175b47" font-size="13.5" font-weight="800">⑥ 完工留底同其他專用表格（Part 5 &amp; Part 7）</text>
          <text x="30" y="564" fill="#223b32" font-size="12.5" font-weight="700">• Reg. 41(6)：RC 交最後完工證明後留監工紀錄 ≥12 個月　• Reg. 46：改過好多次圖後 BD 可索竣工新圖</text>
          <text x="30" y="586" fill="#223b32" font-size="12.5" font-weight="700">• BA15（Reg. 47）：改用途前 1 個月通知＋1:500 區劃圖　• BA16：§42 變通　• BA17–19：臨時樓／棚架／圍板　• BA22–23：排水／油缸</text>
        </g>`,
      note: "呢幅圖按《建築物（管理）規例》（Cap. 123A）同屋宇署現行指明表格清單畫出。記住第 48 條：跟 BO 第 14AA 條簡化規定做嘅小型工程唔受 Cap. 123A 管，改交 MW01–MW05（見 <a href=\"#cap123n\">Cap. 123N 專頁</a>）。"
    }],

    "reg123a-statutory-clocks": [{
      caption: "Cap. 123A 法定時限總尺｜由 48 小時到 12 個月（面試數字題一次記晒）",
      ariaLabel: "Cap. 123A 關鍵法定時限：四十八小時內緊急工程受聘交 BA7；開工最少七日前交 BA10 同 TCP；七日內報遞圖離任、委新人、病假暫代 BA21、換 TCP、卸任承建商交 BA11 再轉交 BD、RC 交完工證、RSE 或 RGE 交 AP、AP 再轉 BD；十日內水務監督發供水證；十四日內無另交 RSE 或 RGE 嘅建築或街道或拆卸完工證直接交 BD，及更改營業地址交 BA24；二十八日開工同意及施工期改圖視為批出；三十日一般重交批圖視為批准，或通知屬重大修訂；六十日首次或重大修訂批圖視為批准；三個月無開工或停工同意自動撤銷；十二個月承建商保留監工紀錄。",
      viewBox: "0 0 720 490",
      svg: `
        <rect width="720" height="490" rx="16" fill="#f2f6f8"/>
        <g font-family="'Noto Sans HK','PingFang HK','Microsoft JhengHei',sans-serif">
          <rect x="16" y="14" width="688" height="52" rx="10" fill="#18364e"/>
          <text x="360" y="38" text-anchor="middle" fill="#ffffff" font-size="18" font-weight="800">Cap. 123A 法定時限一覽尺（連 BO §15／§20 連動）</text>
          <text x="360" y="56" text-anchor="middle" fill="#c8dceb" font-size="12">記法要分清三樣嘢：邊個交表、交畀邊個（AP 定 BD），同埋由邊日開始計</text>

          <!-- Timeline blocks -->
          <rect x="16" y="80" width="688" height="40" rx="8" fill="#fdecec" stroke="#c04740"/>
          <rect x="24" y="87" width="88" height="26" rx="6" fill="#a82c25"/>
          <text x="68" y="105" text-anchor="middle" fill="#fff" font-size="13" font-weight="800">48 小時內</text>
          <text x="124" y="105" fill="#5e1b17" font-size="13" font-weight="700">Reg. 28｜緊急工程（BO §19）：受聘嘅 AP / RSE / RGE / RC 要喺 BA7 簽紙確認接手</text>

          <rect x="16" y="128" width="688" height="40" rx="8" fill="#fef4df" stroke="#c2841d"/>
          <rect x="24" y="135" width="88" height="26" rx="6" fill="#a1650a"/>
          <text x="68" y="153" text-anchor="middle" fill="#fff" font-size="13" font-weight="800">開工 ≥7 日前</text>
          <text x="124" y="153" fill="#5c3804" font-size="13" font-weight="700">Reg. 20(1)-(3)｜AP 交 BA10（報承建商、開工日＋承諾書）＋ 專業團隊同 RC 各自交 TCP 資料</text>

          <rect x="16" y="176" width="688" height="64" rx="8" fill="#eaf5ef" stroke="#2c7559"/>
          <rect x="24" y="195" width="88" height="26" rx="6" fill="#175b47"/>
          <text x="68" y="213" text-anchor="middle" fill="#fff" font-size="13" font-weight="800">7 日內</text>
          <text x="124" y="197" fill="#12382c" font-size="12.5" font-weight="700">• 離任／換人／暫代：Reg. 19 遞圖離任 · Reg. 22 換人/換 TCP/拆樓機手 · Reg. 23 BA21 · Reg. 24→38 BA11</text>
          <text x="124" y="217" fill="#12382c" font-size="12.5" font-weight="700">• 完工接力鏈（Reg. 25(1),(3) &amp; 26(1)）：RC 完工 7 日內交證畀 AP/RSE/RGE</text>
          <text x="124" y="233" fill="#175b47" font-size="12" font-weight="700">  → RSE/RGE 收到後 7 日內核證安全交畀 AP → AP 收到後 7 日內交上 BD</text>

          <rect x="16" y="248" width="336" height="52" rx="8" fill="#e9f2fb" stroke="#3a72a8"/>
          <rect x="24" y="261" width="76" height="26" rx="6" fill="#215387"/>
          <text x="62" y="279" text-anchor="middle" fill="#fff" font-size="13" font-weight="800">10 日內</text>
          <text x="110" y="270" fill="#183b61" font-size="12.5" font-weight="700">Reg. 25A(3)｜水務監督收到書面申請</text>
          <text x="110" y="289" fill="#183b61" font-size="12" font-weight="700">之後要發出永久供水證明書</text>

          <rect x="368" y="248" width="336" height="52" rx="8" fill="#e9f2fb" stroke="#3a72a8"/>
          <rect x="376" y="261" width="76" height="26" rx="6" fill="#215387"/>
          <text x="414" y="279" text-anchor="middle" fill="#fff" font-size="13" font-weight="800">14 日內</text>
          <text x="462" y="270" fill="#183b61" font-size="12.5" font-weight="700">Reg. 25(2),(4) &amp; 26(2)｜AP/RSE/RGE 完工交表</text>
          <text x="462" y="289" fill="#183b61" font-size="12" font-weight="700">Reg. 45｜更改營業地址交 BA24</text>

          <rect x="16" y="308" width="336" height="54" rx="8" fill="#f3eefb" stroke="#6d4b9c"/>
          <rect x="24" y="322" width="76" height="26" rx="6" fill="#523082"/>
          <text x="62" y="340" text-anchor="middle" fill="#fff" font-size="13" font-weight="800">28 日</text>
          <text x="110" y="330" fill="#321857" font-size="12.5" font-weight="700">Reg. 32(3) &amp; 33(2)｜開工同意同</text>
          <text x="110" y="349" fill="#321857" font-size="12" font-weight="700">施工改圖視為批出（受 §14A 監工計劃限）</text>

          <rect x="368" y="308" width="336" height="54" rx="8" fill="#f3eefb" stroke="#6d4b9c"/>
          <rect x="376" y="322" width="76" height="26" rx="6" fill="#523082"/>
          <text x="414" y="340" text-anchor="middle" fill="#fff" font-size="13" font-weight="800">30 日</text>
          <text x="462" y="330" fill="#321857" font-size="12.5" font-weight="700">Reg. 30(3)(c) &amp; (4)｜一般重交圖則視為批</text>
          <text x="462" y="349" fill="#321857" font-size="12" font-weight="700">；BD 當作重大修訂要 30 日內通知</text>

          <rect x="16" y="370" width="688" height="44" rx="8" fill="#fff0e3" stroke="#bf6422"/>
          <rect x="24" y="379" width="88" height="26" rx="6" fill="#a14811"/>
          <text x="68" y="397" text-anchor="middle" fill="#fff" font-size="13" font-weight="800">60 日</text>
          <text x="124" y="397" fill="#5e2a07" font-size="13" font-weight="700">Reg. 30(3)(a)–(b)｜第一次入則或者重大修訂圖則，無書面拒絕就視為批准（BO §15）</text>

          <rect x="16" y="422" width="336" height="52" rx="8" fill="#edf2f5" stroke="#536b7d"/>
          <rect x="24" y="435" width="76" height="26" rx="6" fill="#334c5e"/>
          <text x="62" y="453" text-anchor="middle" fill="#fff" font-size="12.5" font-weight="800">3 個月</text>
          <text x="110" y="444" fill="#1e3240" font-size="12.5" font-weight="700">BO §20 ＋ Reg. 34｜攞咗同意唔開工</text>
          <text x="110" y="462" fill="#1e3240" font-size="12">或者停工 3 個月會自動失效（BA9 續期）</text>

          <rect x="368" y="422" width="336" height="52" rx="8" fill="#edf2f5" stroke="#536b7d"/>
          <rect x="376" y="435" width="76" height="26" rx="6" fill="#334c5e"/>
          <text x="414" y="453" text-anchor="middle" fill="#fff" font-size="12.5" font-weight="800">≥12 個月</text>
          <text x="462" y="444" fill="#1e3240" font-size="12.5" font-weight="700">Reg. 41(6)｜RC 交咗最後階段完工證後</text>
          <text x="462" y="462" fill="#1e3240" font-size="12">仲要繼續保留監工紀錄畀 BD 查閱</text>
        </g>`,
      note: "提提你：Reg. 30(3) 嘅 60／30 日同 Reg. 32(3) 嘅 28 日都係跟 BO §15 計；不過如果法例要你交監工計劃書而你未交齊（BO §14A），就算等夠 28 日都<strong>唔可以</strong>當作已經批咗開工同意。"
    }],

    "reg123a-reg12-signing-matrix": [{
      caption: "Reg. 12 簽圖權責矩陣｜AP vs RSE vs RGE（加 Reg. 12(4) 簡易結構 5 大門檻）",
      ariaLabel: "Cap. 123A 第 12 條簽圖權責分三欄：AP 簽一般建築圖則，同埋符合 Reg. 12(4) 全部五個條件嘅簡易結構圖同計算；RSE 簽一般地基圖、結構詳圖同結構計算書（Reg. 8(1)(d)、8(1)(i) 同 9(f)），簽名就等於承擔全部責任；RGE 簽全部岩土圖則、評估、地基報告同土地勘測報告（Reg. 8(1)(b)(iv)、(ba)、(bb)、(bc)、(d)、(l)、(3) 同 (4)(c)），而且完全無簡易豁免。",
      viewBox: "0 0 720 470",
      svg: `
        <rect width="720" height="470" rx="16" fill="#f4f6f9"/>
        <g font-family="'Noto Sans HK','PingFang HK','Microsoft JhengHei',sans-serif">
          <rect x="16" y="14" width="688" height="52" rx="10" fill="#1b3a5c"/>
          <text x="360" y="37" text-anchor="middle" fill="#ffffff" font-size="17.5" font-weight="800">Cap. 123A Reg. 12｜邊個負責畫圖同簽名？（簽名＝承擔全部設計責任）</text>
          <text x="360" y="56" text-anchor="middle" fill="#cce0f5" font-size="12">Reg. 12(1) 原則：AP 統籌簽一般圖 → Reg. 12(2) 結構歸 RSE（Reg. 12(3)-(4) 例外）→ Reg. 12(5) 岩土一律歸 RGE</text>

          <!-- Three columns -->
          <rect x="16" y="80" width="218" height="196" rx="10" fill="#e8f3ee" stroke="#2c7358" stroke-width="1.8"/>
          <rect x="28" y="92" width="194" height="28" rx="6" fill="#175b47"/>
          <text x="125" y="111" text-anchor="middle" fill="#fff" font-size="13.5" font-weight="800">AP（認可人士）</text>
          <text x="28" y="140" fill="#12382c" font-size="12.5" font-weight="700">• 一般建築圖則 GBP（Reg. 12(1)）</text>
          <text x="28" y="160" fill="#12382c" font-size="12.5" font-weight="700">• 平面、立面、剖面、排水及</text>
          <text x="38" y="177" fill="#12382c" font-size="12">  街道工程一般圖則（Reg. 9）</text>
          <text x="28" y="198" fill="#12382c" font-size="12.5" font-weight="700">• Reg. 12(3)-(4) 簡易結構</text>
          <text x="38" y="215" fill="#175b47" font-size="12" font-weight="700">  必須全中下面 5 個條件</text>
          <text x="28" y="236" fill="#12382c" font-size="12.5" font-weight="700">• BA6 穩定性證明（原 RSE 樓要</text>
          <text x="38" y="253" fill="#12382c" font-size="12">  RSE 簽 ＋ AP 副署，Reg. 18(2)）</text>

          <rect x="251" y="80" width="218" height="196" rx="10" fill="#eaf2fb" stroke="#2f6699" stroke-width="1.8"/>
          <rect x="263" y="92" width="194" height="28" rx="6" fill="#215387"/>
          <text x="360" y="111" text-anchor="middle" fill="#fff" font-size="13.5" font-weight="800">RSE（註冊結構工程師）</text>
          <text x="263" y="140" fill="#18385c" font-size="12.5" font-weight="700">Reg. 12(2) 指定要由 RSE 簽：</text>
          <text x="263" y="162" fill="#18385c" font-size="12.5" font-weight="700">• Reg. 8(1)(d)：基礎圖則</text>
          <text x="263" y="182" fill="#18385c" font-size="12.5" font-weight="700">• Reg. 8(1)(i)：結構詳圖及計算書</text>
          <text x="263" y="202" fill="#18385c" font-size="12.5" font-weight="700">• Reg. 9(f)：街道基礎及結構圖</text>
          <text x="263" y="226" fill="#215387" font-size="12" font-weight="700">※ 只要唔符合 Reg. 12(4) 任何一項</text>
          <text x="263" y="244" fill="#215387" font-size="12" font-weight="700">   或者改到 RSE 原有構件 →</text>
          <text x="263" y="262" fill="#9c2b24" font-size="12.5" font-weight="800">   一定要請 RSE（BO §4(1)(b)）</text>

          <rect x="486" y="80" width="218" height="196" rx="10" fill="#fef5e7" stroke="#b5771b" stroke-width="1.8"/>
          <rect x="498" y="92" width="194" height="28" rx="6" fill="#9c620a"/>
          <text x="595" y="111" text-anchor="middle" fill="#fff" font-size="13.5" font-weight="800">RGE（註冊岩土工程師）</text>
          <text x="498" y="140" fill="#5c3804" font-size="12.5" font-weight="700">Reg. 12(5) 指定要由 RGE 簽：</text>
          <text x="498" y="161" fill="#5c3804" font-size="12" font-weight="700">• Reg. 8(1)(b)(iv) 井深度同構造</text>
          <text x="498" y="179" fill="#5c3804" font-size="12" font-weight="700">• Reg. 8(1)(ba) 岩土評估</text>
          <text x="498" y="197" fill="#5c3804" font-size="12" font-weight="700">• Reg. 8(1)(bb)/(bc) 地盤平整及 ELS</text>
          <text x="498" y="215" fill="#5c3804" font-size="12" font-weight="700">• Reg. 8(1)(d)/(l) 第2/4區及 GI 報告</text>
          <text x="498" y="233" fill="#5c3804" font-size="12" font-weight="700">• Reg. 8(3),(4)(c) 拆樓岩土穩定報告</text>
          <text x="498" y="257" fill="#9c2b24" font-size="12" font-weight="800">※ Reg. 12(5) 完全無簡易豁免！</text>

          <!-- Bottom box: 5 gates of Reg 12(4) -->
          <rect x="16" y="290" width="688" height="164" rx="12" fill="#ffffff" stroke="#2c7358" stroke-width="2"/>
          <rect x="28" y="302" width="664" height="28" rx="6" fill="#e0f0e6"/>
          <text x="360" y="321" text-anchor="middle" fill="#12382c" font-size="13.5" font-weight="800">Reg. 12(4) 容許 AP 自簽結構及基礎圖則（免請 RSE）嘅「五關全中條件」</text>

          <g font-size="12" font-weight="700" fill="#173328">
            <rect x="28" y="342" width="124" height="96" rx="8" fill="#f6faf7" stroke="#a6c4b5"/>
            <text x="90" y="364" text-anchor="middle" fill="#175b47" font-size="14" font-weight="800">① 高度</text>
            <text x="90" y="390" text-anchor="middle" font-size="16" font-weight="800" fill="#102820">≤ 10 m</text>
            <text x="90" y="416" text-anchor="middle" fill="#466156" font-size="11">成個建造物高度</text>
            <text x="90" y="430" text-anchor="middle" fill="#466156" font-size="11">唔多過 10 米（(4)(a)）</text>

            <rect x="163" y="342" width="124" height="96" rx="8" fill="#f6faf7" stroke="#a6c4b5"/>
            <text x="225" y="364" text-anchor="middle" fill="#175b47" font-size="14" font-weight="800">② 跨度</text>
            <text x="225" y="390" text-anchor="middle" font-size="16" font-weight="800" fill="#102820">≤ 6 m</text>
            <text x="225" y="416" text-anchor="middle" fill="#466156" font-size="11">任何結構構件</text>
            <text x="225" y="430" text-anchor="middle" fill="#466156" font-size="11">跨度唔多過 6 米（(4)(b)）</text>

            <rect x="298" y="342" width="124" height="96" rx="8" fill="#f6faf7" stroke="#a6c4b5"/>
            <text x="360" y="364" text-anchor="middle" fill="#175b47" font-size="14" font-weight="800">③ 五類物料</text>
            <text x="360" y="388" text-anchor="middle" font-size="12.5" font-weight="800" fill="#102820">木／磚石／鋼／</text>
            <text x="360" y="405" text-anchor="middle" font-size="12.5" font-weight="800" fill="#102820">素或鋼筋混凝土</text>
            <text x="360" y="428" text-anchor="middle" fill="#466156" font-size="11">唔包預應力／玻璃</text>

            <rect x="433" y="342" width="124" height="96" rx="8" fill="#f6faf7" stroke="#a6c4b5"/>
            <text x="495" y="364" text-anchor="middle" fill="#175b47" font-size="14" font-weight="800">④ 基礎類型</text>
            <text x="495" y="386" text-anchor="middle" font-size="12.5" font-weight="800" fill="#102820">擴展基腳</text>
            <text x="495" y="403" text-anchor="middle" font-size="12" font-weight="800" fill="#102820">≤ 300 kPa · ≤ 2 m</text>
            <text x="495" y="424" text-anchor="middle" fill="#466156" font-size="11">唔可以打樁，亦唔可以</text>
            <text x="495" y="436" text-anchor="middle" fill="#466156" font-size="11">深過現有地面 2 米</text>

            <rect x="568" y="342" width="124" height="96" rx="8" fill="#fdecec" stroke="#c88782"/>
            <text x="630" y="364" text-anchor="middle" fill="#9c2b24" font-size="14" font-weight="800">⑤ 無改 RSE 構件</text>
            <text x="630" y="388" text-anchor="middle" font-size="12.5" font-weight="800" fill="#631b16">唔可以改動現有</text>
            <text x="630" y="405" text-anchor="middle" font-size="12.5" font-weight="800" fill="#631b16">RSE 設計構件</text>
            <text x="630" y="428" text-anchor="middle" fill="#7a2520" font-size="11">喺石屎大廈開孔或</text>
            <text x="630" y="440" text-anchor="middle" fill="#7a2520" font-size="11">搭落主樑即刻失效</text>
          </g>
        </g>`,
      note: "面試最常見陷阱：就算一層高、跨度得 3 米，只要係<strong>搭落現有由 RSE 設計嘅樓宇主結構樑柱或者樓板</strong>（唔過第 (4)(e) 同 (4)(d) 關），又或者用玻璃結構／打樁／地基承壓 > 300 kPa，AP 都唔可以用 Reg. 12(3) 自簽，一定要另請 RSE！"
    }],

    "reg123a-part5-supervision-handover": [{
      caption: "Part 5 監工分工 × Reg. 22 離任自動停工機制（SE 面試必問責任鏈）",
      ariaLabel: "左欄比較 Reg. 37 AP、RSE、RGE 定期監督同委任 TCP，右欄講 Reg. 40 同 41 註冊承建商地盤存圖、持續監督、委任 TCP 同留紀錄十二個月；下方顯示 Reg. 22(2)、(5) 同 (6)：只要 AP、RSE、RGE、RC 或者 TCP 離任，對應嗰截工程就自動要即停，直至請返新人並通知監督。",
      viewBox: "0 0 720 460",
      svg: `
        <rect width="720" height="460" rx="16" fill="#f2f6f4"/>
        <g font-family="'Noto Sans HK','PingFang HK','Microsoft JhengHei',sans-serif">
          <rect x="16" y="14" width="688" height="48" rx="10" fill="#102820"/>
          <text x="360" y="36" text-anchor="middle" fill="#fff" font-size="17.5" font-weight="800">地盤監工責任鏈（Part 5）× 離任自動停工（Reg. 22）</text>
          <text x="360" y="54" text-anchor="middle" fill="#cde3d6" font-size="12">定期監督（Periodical）≠ 持續監督（Continuous）｜邊個唔做，邊截工程要即停？</text>

          <!-- Left: Professionals -->
          <rect x="16" y="76" width="336" height="196" rx="10" fill="#e8f3ee" stroke="#2c7358" stroke-width="1.8"/>
          <rect x="28" y="88" width="312" height="26" rx="6" fill="#175b47"/>
          <text x="184" y="106" text-anchor="middle" fill="#fff" font-size="13.5" font-weight="800">專業團隊：定期監督 Periodical Supervision</text>
          <text x="28" y="132" fill="#12382c" font-size="12.5" font-weight="700">• Reg. 36：AP 要交晒蓋印批圖＋監工計劃書畀 RC</text>
          <text x="28" y="152" fill="#12382c" font-size="12.5" font-weight="700">• Reg. 37(1)：AP 定期監督整體建築同街道工程</text>
          <text x="28" y="172" fill="#12382c" font-size="12.5" font-weight="700">• Reg. 37(2)：RSE／RGE 定期監督結構／岩土工程</text>
          <text x="28" y="192" fill="#12382c" font-size="12.5" font-weight="700">• Reg. 37(3)-(4)：各自按 SP 委任 TCP（BA 可拒／撤）</text>
          <text x="28" y="212" fill="#12382c" font-size="12.5" font-weight="700">• Reg. 38：AP 收 RC 卸任 BA11 後 7 日內交上 BD</text>
          <text x="28" y="232" fill="#9c2b24" font-size="12.5" font-weight="800">• Reg. 39：違例／報錯料要翻檢，可收 $2,420 額外費</text>
          <text x="28" y="254" fill="#175b47" font-size="11.5">目的：確保工程「大體上符合」BO、已批圖、SP 同批文條件</text>

          <!-- Right: Contractor -->
          <rect x="368" y="76" width="336" height="196" rx="10" fill="#fef5e7" stroke="#b5771b" stroke-width="1.8"/>
          <rect x="380" y="88" width="312" height="26" rx="6" fill="#9c620a"/>
          <text x="536" y="106" text-anchor="middle" fill="#fff" font-size="13.5" font-weight="800">註冊承建商：持續監督 Continuous Supervision</text>
          <text x="380" y="132" fill="#5c3804" font-size="12.5" font-weight="700">• Reg. 40：地盤要長擺晒所有已批圖同 SP 隨時畀 BD 睇</text>
          <text x="380" y="152" fill="#5c3804" font-size="12.5" font-weight="700">• Reg. 41(1)：施工期間要做「持續監督」（駐場睇實）</text>
          <text x="380" y="172" fill="#5c3804" font-size="12.5" font-weight="700">• Reg. 41(2)-(3)：按 SP 委任 TCP（BA 可拒／撤）</text>
          <text x="380" y="192" fill="#5c3804" font-size="12.5" font-weight="700">• Reg. 41(4)-(5)：記低監工活動紀錄，BD 隨時查得</text>
          <text x="380" y="212" fill="#824d07" font-size="12.5" font-weight="800">• Reg. 41(6)：交最後完工證後，紀錄仲要留 ≥12 個月</text>
          <text x="380" y="232" fill="#5c3804" font-size="12.5" font-weight="700">• Reg. 24：卸任 7 日內經 AP 交 BA11，確認自己做到邊</text>
          <text x="380" y="254" fill="#824d07" font-size="11.5">目的：確保每步施工嚴格（in accordance with）跟足合規</text>

          <!-- Bottom: Reg. 22 Automatic Stop Matrix -->
          <rect x="16" y="286" width="688" height="158" rx="12" fill="#fdecec" stroke="#b3443c" stroke-width="2"/>
          <text x="30" y="310" fill="#7c1e18" font-size="14" font-weight="800">Reg. 22(2), (5), (6) 自動停工規則｜一有人或 TCP 離任，唔使等 BD 出 §23 停工令都要即停：</text>

          <g font-size="12" fill="#4f1612">
            <rect x="28" y="324" width="128" height="106" rx="8" fill="#fff" stroke="#d89d98"/>
            <text x="92" y="346" text-anchor="middle" font-size="13" font-weight="800" fill="#9c2b24">AP 離任</text>
            <text x="92" y="370" text-anchor="middle" font-weight="700">全部工程</text>
            <text x="92" y="388" text-anchor="middle" font-weight="700">即刻停工</text>
            <text x="92" y="414" text-anchor="middle" font-size="11" fill="#6d4340">請新 AP ＋ 7 日報</text>

            <rect x="162" y="324" width="128" height="106" rx="8" fill="#fff" stroke="#d89d98"/>
            <text x="226" y="346" text-anchor="middle" font-size="13" font-weight="800" fill="#9c2b24">RSE 離任</text>
            <text x="226" y="370" text-anchor="middle" font-weight="700">任何結構工程</text>
            <text x="226" y="388" text-anchor="middle" font-weight="700">即刻停工</text>
            <text x="226" y="414" text-anchor="middle" font-size="11" fill="#6d4340">非結構飾面另計</text>

            <rect x="296" y="324" width="128" height="106" rx="8" fill="#fff" stroke="#d89d98"/>
            <text x="360" y="346" text-anchor="middle" font-size="13" font-weight="800" fill="#9c2b24">RGE 離任</text>
            <text x="360" y="370" text-anchor="middle" font-weight="700">任何岩土工程</text>
            <text x="360" y="388" text-anchor="middle" font-weight="700">即刻停工</text>
            <text x="360" y="414" text-anchor="middle" font-size="11" fill="#6d4340">ELS / 地基 / 斜坡停</text>

            <rect x="430" y="324" width="128" height="106" rx="8" fill="#fff" stroke="#d89d98"/>
            <text x="494" y="346" text-anchor="middle" font-size="13" font-weight="800" fill="#9c2b24">RC 離任</text>
            <text x="494" y="370" text-anchor="middle" font-weight="700">佢負責嗰批工程</text>
            <text x="494" y="388" text-anchor="middle" font-weight="700">即刻停工</text>
            <text x="494" y="414" text-anchor="middle" font-size="11" fill="#6d4340">交 BA11＋新 BA10</text>

            <rect x="564" y="324" width="128" height="106" rx="8" fill="#fff" stroke="#d89d98"/>
            <text x="628" y="346" text-anchor="middle" font-size="13" font-weight="800" fill="#9c2b24">TCP 離任</text>
            <text x="628" y="370" text-anchor="middle" font-weight="700">由佢監督嗰部分</text>
            <text x="628" y="388" text-anchor="middle" font-weight="700">工程即刻停</text>
            <text x="628" y="414" text-anchor="middle" font-size="11" fill="#6d4340">Reg. 22(5)-(6)｜補位先開</text>
          </g>
        </g>`,
      note: "面試關鍵字眼：BO §4 同 Reg. 37 講專業人士做定期監督（Periodical Supervision），要求工程「大體上符合（in general accordance with）」批文；BO §9 同 Reg. 41 要求承建商做持續監督（Continuous Supervision），要求嚴格「按照（in accordance with）」批文做。一有人員斷檔，Reg. 22 自動停工，直到請返接班人並喺 7 日內通知屋宇署為止。"
    }]
  });

  mapDiagram("r12", "reg123a-reg12-signing-matrix");
  mapDiagram("r20", "reg123a-ba-forms-lifecycle");
  mapDiagram("r22", "reg123a-part5-supervision-handover");
  mapDiagram("r25", "reg123a-ba-forms-lifecycle");
  mapDiagram("r30", "reg123a-statutory-clocks");
  mapDiagram("r32", "reg123a-statutory-clocks");
  mapDiagram("r37", "reg123a-part5-supervision-handover");
  mapDiagram("r41", "reg123a-part5-supervision-handover");

  // 2. All 56 statutory entries (Reg. 1-48 + Repealed Schedule) verified against docs/regulations/Cap-123A.pdf (2024-06-30)
  const provisions = {
    r1: {
      part: "1",
      title: "引稱",
      enTitle: "Citation",
      headings: "規例叫咩名？",
      entries: [
        ["(1)", "呢套規例正式叫做《建築物（管理）規例》，英文係 Building (Administration) Regulations，即係香港法例 Cap. 123A，係根據《建築物條例》第 38 條訂立嘅附屬法例。"]
      ],
      english: [["(1)", "These regulations may be cited as the Building (Administration) Regulations."]],
      principle: "主體《建築物條例》（BO）定立整體框架同監管權力，而 Cap. 123A 就係每日落實執行嘅行政手冊：由邊個夠資格考牌入冊、入則要交幾多張圖同邊個簽名、屋宇署幾多日內要批、開工同換人點報備，到地盤監工、完工核證同各項收費都寫明。\n不過記住第 48 條嘅分界：只要係跟 BO 第 14AA 條簡化規定做嘅小型工程，成套 Cap. 123A 都唔適用，改歸 Cap. 123N 管。",
      boRefs: ["§38", "§14AA"],
      otherRegRefs: ["cap123n"]
    },
    r2: {
      part: "1",
      title: "釋義",
      enTitle: "Interpretation",
      headings: "規例入面幾個關鍵詞點解？",
      entries: [
        ["(1)", "除非條文上文下理另有要求，否則規例入面提到以下幾個詞彙嗰陣，一律跟呢度嘅定義解釋："],
        ["(1)｜bulk excavation（大型挖掘工程）", "幾乎所有挖泥工程都計做大型挖掘，只有專為以下六類工作而挖嘅坑例外：土地勘測（GI）、電纜或煤氣等公用設施坑道、排水渠、污水渠、樁柱或者沉箱。"],
        ["(1)｜geotechnical design assumption（岩土設計假定）", "交去屋宇署證明樓宇、街道或者斜坡／土地有足夠安全度（Margin of Safety）嘅文件入面，所有關於泥土同地下狀況嘅設計假設都計數。\n呢個範圍具體涵蓋九個方面：地質狀況、地下水同地面水情況、地盤歷史、地下公用喉管同排水污水渠嘅位置性質、現有地盤平整情況、地盤內或附近現有樓宇嘅地基、泥石物料剪切強度、擬建工程帶嚟嘅影響，以及任何其他相關岩土事項。"],
        ["(1)｜hard copy form（印本形式）", "指傳統紙張文件，又或者唔使靠電子器材都可以直接睇到內容嘅實體形式。呢個定義係 2021 年配合電子呈交系統 ESH 而加入去嘅。"],
        ["(1)｜site formation plans（地盤平整工程圖則）", "指第 8 條訂明、做地盤平整工程時要交去屋宇署審批嘅圖則。"],
        ["(1)｜四份專業名冊", "分別指屋宇署按 BO 第 3(1) 條備存嘅認可人士名冊、第 3(3) 條嘅結構工程師名冊、第 3(3A) 條嘅岩土工程師名冊，同埋第 3(3B) 條嘅檢驗人員名冊。"],
        ["(1)｜water authority / waterworks（水務監督／水務設施）", "直接採用《水務設施條例》（Cap. 102）第 2 條嘅定義，用嚟接駁第 25A 條新樓供水證明書。"]
      ],
      english: [
        ["(1)", "In these regulations, unless the context otherwise requires—"],
        ["(1)｜bulk excavation（大型挖掘工程）", "bulk excavation (大型挖掘工程) means all excavation except excavation for ground investigation, public utility trenches, drains, sewers, piles or caissons."],
        ["(1)｜geotechnical design assumption（岩土設計假定）", "geotechnical design assumption (岩土設計假定) means an assumption regarding— (a) geological conditions; (b) groundwater and surfacewater conditions; (c) site history; (d) location and nature of services, utilities, drains and sewers; (e) existing site formation; (f) foundations of existing buildings (whether on the site or adjacent or nearby); (g) shear strength of materials; (h) effect of the proposed works; and (i) any other geotechnical matters, on the basis of which the margin of safety of any building, street or natural, formed or man-made land is demonstrated to be adequate in a submission to the Building Authority."],
        ["(1)｜hard copy form（印本形式）", "hard copy form (印本形式) means a paper form or similar form capable of being read without the aid of any equipment."],
        ["(1)｜site formation plans（地盤平整工程圖則）", "site formation plans means site formation plans prescribed in regulation 8."],
        ["(1)｜四份專業名冊", "authorized persons' register / structural engineers' register / geotechnical engineers' register / inspectors' register kept under section 3(1), (3), (3A) and (3B) of the Ordinance respectively."],
        ["(1)｜water authority / waterworks（水務監督／水務設施）", "water authority and waterworks have the meanings assigned to them by section 2 of the Waterworks Ordinance (Cap. 102)."]
      ],
      principle: "SE 面試最常問「咩叫 Geotechnical Design Assumption（岩土設計假定）？」好多考生只記得泥土強度同地下水位，漏咗原來連地盤歷史、地下公用喉管位置，同埋鄰近舊樓地基都包在內！\n舉個實戰例子：地盤開挖隔離有條舊水務主喉，當初設計假定條喉夠遠又無漏水，點知挖落去先發現條喉原來近好多。RGE 同 AP 就要即刻跟第 8(1)(bc) 條預早寫定嘅應變方案變通，申請入伙紙（OP）前仲要按 BO §21(6)(f) 交表現檢討，寫清楚點解原先假定錯咗同點樣補救。",
      boRefs: ["§2", "§3", "§21"]
    },
    r3: {
      part: "2",
      title: "名列於名冊的資格",
      enTitle: "Qualification for inclusion in register",
      headings: {
        "(1)": "AP 建築師名單要咩資格？",
        "(2)": "AP 工程師名單要咩資格？",
        "(3)": "AP 測量師名單要咩資格？",
        "(4)": "註冊結構工程師（RSE）要咩資格？",
        "(4A)": "註冊岩土工程師（RGE）要咩資格？",
        "(4B)": "檢驗人員（RI）建築師名單資格",
        "(4C)": "檢驗人員（RI）工程師名單資格",
        "(4D)": "檢驗人員（RI）測量師名單資格",
        "(4E)": "AP／RSE 轉入 RI 免委員會推薦條件",
        "(6)": "AP／RSE／RGE 要有幾耐香港經驗？",
        "(7)": "RI 申請唔用第 (6) 款經驗規矩",
        "(8)": "現職 AP／RSE 考 RI 嘅修葺經驗要求",
        "(9)": "建築師／結構或屋宇工程師／BS 測量師考 RI 經驗",
        "(10)": "屋宇裝備／土木／材料工程師／QS 測量師考 RI 經驗"
      },
      entries: [
        ["(1)", "想入認可人士（AP）名冊嘅建築師名單，一定要同時具備香港註冊建築師（Registered Architect，簡稱 RA）資格，同埋符合第 (6) 款嘅香港本地實務經驗要求。"],
        ["(2)", "想入認可人士（AP）名冊嘅工程師名單，一定要係土木或者結構界別嘅註冊專業工程師，並且符合第 (6) 款嘅本地經驗要求。"],
        ["(3)", "想入認可人士（AP）名冊嘅測量師名單，一定要係註冊專業測量師（Registered Professional Surveyor，簡稱 RPS），並且符合第 (6) 款嘅本地經驗要求。"],
        ["(4)", "想入註冊結構工程師（RSE）名冊，要過兩關：第一，必須係結構界別註冊專業工程師（RPE）；如果係土木界別 RPE，就要另外有結構工程師註冊事務委員會批准嘅結構工程實務經驗。第二，必須符合第 (6) 款嘅香港本地經驗要求。"],
        ["(4A)", "想入註冊岩土工程師（RGE）名冊，申請人一定要係岩土界別嘅註冊專業工程師（RPE），同時符合第 (6) 款嘅香港本地經驗要求。"],
        ["(4B)", "想入註冊檢驗人員（RI）名冊嘅建築師名單，申請人要符合以下其中一條途徑：已經係 AP（建築師名單）兼符合第 (8) 款、屬於註冊建築師兼符合第 (9) 款 3 年內累計至少 1 年經驗，或者按 BO 第 3(7AA)(b)(i) 條過渡安排獲建築師註冊管理局提名。"],
        ["(4C)", "想入註冊檢驗人員（RI）名冊嘅工程師名單，可以行以下四條路之一：本身係 AP（工程師名單）或 RSE 兼符合第 (8) 款；屬於屋宇或結構界別 RPE 兼符合第 (9) 款；屬於屋宇裝備（屋宇）、土木或材料（建築）界別 RPE 兼符合第 (10) 款；或者按 BO 第 3(7AA)(b)(ii) 條獲工程師註冊管理局提名。"],
        ["(4D)", "想入註冊檢驗人員（RI）名冊嘅測量師名單，可以行以下四條路之一：本身係 AP（測量師名單）兼符合第 (8) 款；屬於建築測量組（BS）RPS 兼符合第 (9) 款；屬於工料測量組（QS）RPS 兼符合第 (10) 款；或者按 BO 第 3(7AA)(b)(iii) 條獲測量師註冊管理局提名。"],
        ["(4E)", "如果申請人已經屬於第 (4B)(a)／(c)、(4C)(a)／(d) 或者 (4D)(a)／(d) 類，即係本身係現職 AP、RSE 或者過渡期獲管理局提名嘅資深專才，就可以對應 BO 第 3(7AA) 條，**唔使經過檢驗人員註冊事務委員會推薦**，直接由建築事務監督批核入冊。"],
        ["(6)", "除咗第 (7) 款講明唔適用嘅情況之外，想入 AP、RSE 或 RGE 名冊嘅人，喺交表當日之前 3 年之內，一定要有一段**連續 1 年**嘅香港本地實務經驗，而且相關註冊事務委員會覺得呢份經驗啱要求。"],
        ["(7)", "第 (6) 款「連續 1 年」嘅經驗規矩唔適用於 RI（檢驗人員）申請，RI 申請改為按第 (8)、(9) 同 (10) 款計算經驗。"],
        ["(8)", "本身已經係 AP 或 RSE 想轉考 RI：只要交表前 7 年內曾經以 AP、RSE、註冊建築師、RPE 或 RPS 身分參與過香港樓宇嘅修葺保養項目，而建築事務監督覺得滿意，就過到關。"],
        ["(9)", "註冊建築師、屋宇／結構界別 RPE，或者建築測量（BS）組 RPS 想考 RI：交表前 3 年內喺香港做過樓宇建造、修葺同保養嘅實務經驗，夾埋要有**最少 1 年**（可以累計，唔使連續），並獲委員會確認合適。"],
        ["(10)", "屋宇裝備（屋宇）／土木／材料（建築）界別 RPE，或者工料測量（QS）組 RPS 想考 RI：經驗門檻高一級，喺香港做過樓宇建造、修葺同保養嘅實務經驗夾埋要**最少 3 年**，當中至少 1 年要喺交表前 3 年內完成。"]
      ],
      english: [
        ["(1)", "A person shall not be included in the list of architects in the authorized persons' register unless he is a registered architect and complies with paragraph (6)."],
        ["(2)", "A person shall not be included in the list of engineers in the authorized persons' register unless he is a registered professional engineer in the civil or structural engineering discipline and complies with paragraph (6)."],
        ["(3)", "A person shall not be included in the list of surveyors in the authorized persons' register unless he is a registered professional surveyor and complies with paragraph (6)."],
        ["(4)", "A person shall not be included in the structural engineers' register unless he— (a) is a registered professional engineer in the structural or the civil engineering discipline, and in the latter case unless he has such practical experience in structural engineering as may be approved by the Structural Engineers Registration Committee; and (b) complies with paragraph (6)."],
        ["(4A)", "A person shall not be included in the geotechnical engineers' register unless he— (a) is a registered professional engineer in the geotechnical engineering discipline; and (b) complies with paragraph (6)."],
        ["(4B)", "List of architects in the inspectors' register: (a) AP (list of architects) complying with para (8); (b) RA complying with para (9); or (c) nominated under BO s.3(7AA)(b)(i)."],
        ["(4C)", "List of engineers in the inspectors' register: (a) AP (list of engineers) or RSE complying with para (8); (b) RPE (building or structural) complying with para (9); (c) RPE (building services (building), civil or materials (building)) complying with para (10); or (d) nominated under BO s.3(7AA)(b)(ii)."],
        ["(4D)", "List of surveyors in the inspectors' register: (a) AP (list of surveyors) complying with para (8); (b) RPS (building surveying) complying with para (9); (c) RPS (quantity surveying) complying with para (10); or (d) nominated under BO s.3(7AA)(b)(iii)."],
        ["(4E)", "Exemption from recommendation of the Inspectors Registration Committee for applicants under paragraph (4B)(a)/(c), (4C)(a)/(d) or (4D)(a)/(d) (linking to BO s.3(7AA))."],
        ["(6)", "Subject to paragraph (7), every applicant under this regulation shall, for a continuous period of 1 year within the 3 years preceding the date of his application, have had such practical experience gained in Hong Kong as the Registration Committee considers appropriate in the case of his application."],
        ["(7)", "Paragraph (6) does not apply to an application for inclusion in the inspectors' register."],
        ["(8)", "Applicant under (4B)(a), (4C)(a) or (4D)(a) must satisfy the BA that within the 7 years preceding application he has had experience gained in Hong Kong as AP, RSE, RA, RPE or RPS in any building repair and maintenance project."],
        ["(9)", "Applicant under (4B)(b), (4C)(b) or (4D)(b) must satisfy the Registration Committee that within the 3 years preceding application he has had aggregate practical experience of not less than 1 year in building construction, repair and maintenance gained in Hong Kong."],
        ["(10)", "Applicant under (4C)(c) or (4D)(c) must satisfy the Registration Committee that he has had aggregate practical experience of not less than 3 years (at least 1 year within preceding 3 years) in building construction, repair and maintenance gained in Hong Kong."]
      ],
      principle: "第 3 條講清楚「邊啲專業資格可以考牌入邊本名冊」，有三個考場常見誤解要拆開記：\n① **土木界別 RPE（RPE Civil）一樣考到 RSE 同 AP**：只要考 RSE 嗰陣，結構工程師註冊事務委員會批准佢做過嘅結構工程實務經驗就得，唔係只限結構界別 RPE。\n② **一定要有香港本地經驗**：AP、RSE、RGE 都要喺交表前 3 年內有「連續 1 年」香港實務經驗。就算喺外地做足十年樓，如果近三年完全冇香港項目經驗，都過唔到第 (6) 款。\n③ **RI（檢驗人員）設有免見板通道**：已經係 AP 或 RSE 嘅人，只要過去 7 年內有份做過香港樓宇修葺保養項目，按第 (4E) 同 (8) 款就唔使再見委員會面試，交 Form BA1 同費用就可以直接批核入冊。",
      clausePrinciples: {
        "(4)": "唔少人以為只有結構界別 RPE 先可以考 RSE，其實第 (4)(a) 段明文容許土木界別 RPE 申請，只係委員會會特別嚴格審視申請人有幾多「真正樓宇結構設計同施工監督」經驗，而唔係純粹做道路、渠務工程。",
        "(4E)": "2011 年推強制驗樓嗰陣，為咗加快儲備足夠合資格人手驗樓，政府喺第 (4E) 款設咗快速通道：現職 AP 同 RSE 已經過過一輪高門檻審核，只要過去 7 年參與過香港樓宇維修保養項目（見第 (8) 款），就唔使再見檢驗人員委員會 IRC。",
        "(6)": "「連續 1 年」呢個條件好關鍵：如果申請人中間斷開半年再做半年，雖然夾埋夠 12 個月但唔算連續，委員會一樣可以唔接納。一定要 3 年內有一段完整連續 12 個月嘅香港實務經驗。"
      },
      forms: [
        ["BA1", "申請加入 AP、RSE、RGE 或 RI 名冊", "professionals"],
        ["BA1A", "註冊到期前申請保留姓名（續期 5 年）", "professionals"],
        ["BA1B", "被除名後 2 年內申請恢復名冊登記", "professionals"]
      ],
      boRefs: ["§3", "§30D"],
      quiz: [
        ["一名土木界別註冊專業工程師（RPE Civil）想申請加入結構工程師名冊（RSE），按 Cap. 123A 第 3(4) 及 (6) 條要符合咩條件？", "要有委員會批准嘅結構工程實務經驗，同埋交表前 3 年內有連續 1 年合適香港實務經驗", "土木界別絕對唔可以考 RSE，淨係結構界別 RPE 先得", "只要有 1 年海外高層建築經驗就唔使香港本地經驗", "第 3(4)(a) 條准許土木界別 RPE 申請，條件係有委員會批准嘅結構工程經驗；第 (6) 款同時要求申請前 3 年內有連續 1 年香港實務經驗。", "(4)-(6)"],
        ["現職 AP 或 RSE 想申請做註冊檢驗人員（RI），按第 3(4E) 同 (8) 條有咩特別安排？", "只要交表前 7 年內做過香港樓宇修葺保養項目，就唔使經過檢驗人員註冊事務委員會推薦", "無論點都要再考多一次專業面試", "自動免費列入 RI 名冊，連 BA1 都唔使交", "第 3(4E) 同 (8) 條配合 BO §3(7AA)(a) 免除委員會推薦，但仍然要交 BA1 同按第 42 條交申請及入冊費。", "(4E)-(8)"]
      ]
    },
    r4: {
      part: "2",
      title: "對申請列入名冊所作的規定",
      enTitle: "Requirements upon application for inclusion in register",
      headings: {
        "(1)": "一般申請人要交證明文件同見面試",
        "(1A)": "免推薦 RI 申請人直接交文件畀 BD",
        "(2)": "面試由邊個委員會主持？"
      },
      entries: [
        ["(1)", "除咗第 (1A) 款講明免推薦嘅 RI 申請人之外，想申請加入 AP、RSE、RGE 或 RI 名冊嘅人，一定要做到下面兩件事："],
        ["(1)(a)", "申請人要向有關註冊事務委員會交出文件證據（例如學歷、註冊證同工作經驗證明），證明自己符合第 3 條嘅資格同經驗規定。"],
        ["(1)(b)", "申請人亦要令委員會確認佢適合入冊；如果委員會要求面試，申請人就必須去出席專業面試。"],
        ["(1A)", "屬第 3(4B)(a)／(c)、(4C)(a)／(d) 或 (4D)(a)／(d) 款免委員會推薦嘅 RI 申請人，唔經委員會，直接向建築事務監督交證明文件證明符合第 3 條要求就得。"],
        ["(2)", "所有專業面試都要由相應嘅註冊事務委員會主持。"]
      ],
      english: [
        ["(1)", "Every person (other than a person mentioned in regulation 3(4B)(a) or (c), (4C)(a) or (d) or (4D)(a) or (d)) applying for inclusion in the authorized persons' register, structural engineers' register, geotechnical engineers' register or inspectors' register must—"],
        ["(1)(a)", "produce, to the Registration Committee, documentary evidence to prove compliance with the requirements of regulation 3; and"],
        ["(1)(b)", "satisfy the Registration Committee of his suitability for inclusion in the register and, if required by the Registration Committee, attend a professional interview before the Registration Committee."],
        ["(1A)", "A person mentioned in regulation 3(4B)(a) or (c), (4C)(a) or (d) or (4D)(a) or (d) applying for inclusion in the inspectors' register must produce, to the Building Authority, documentary evidence to prove compliance with regulation 3."],
        ["(2)", "Every professional interview shall be conducted by the Registration Committee."]
      ],
      principle: "第 4 條落實 BO 第 3(5A) 條註冊事務委員會嘅評核工作：交齊 Form BA1 同年資證明只係入場券，之後委員會仲要透過面試確定申請人真係熟悉香港建築法規、守則同工程責任（除咗免推薦嗰批 RI 申請人直接由建築事務監督審批之外）。",
      forms: [["BA1", "連同經驗及學歷證明向有關註冊事務委員會秘書提交入冊申請（配 PNAP APP-7）", "professionals"]],
      boRefs: ["§3"]
    },
    r4A: {
      part: "2",
      title: "關於列入一般建築承建商名冊及專門承建商名冊的規定",
      enTitle: "Requirements for inclusion in registers of general building contractors and specialist contractors",
      headings: {
        "(1)": "申請做註冊承建商要證明公司同核心人員能力",
        "(2)": "委員會要求面試就要出席"
      },
      entries: [
        ["(1)", "申請註冊成為一般建築承建商（RGBC）或者專門承建商（RSC）嘅個人或公司，必須過齊以下三關："],
        ["(1)(a)", "申請人要向承建商註冊事務委員會交出證明文件，證明自己喺資格、經驗同施工能力方面都夠格註冊。"],
        ["(1)(b)", "如果申請人係公司（法人團體），仲要交出各位董事、高級人員，以及獲公司委任代表公司做條例下工作嘅人（即係技術董事 TD 同獲授權簽署人 AS）嘅資格、經驗同能力文件。"],
        ["(1)(c)", "最後，申請人要令委員會確認佢自己（或申請公司）適合獲得註冊。"],
        ["(2)", "只要委員會叫到，申請人——如果係公司，就包括董事、高級人員同代表公司行事嘅 TD／AS——都要出席委員會面試。"]
      ],
      english: [
        ["(1)", "Every person making application to be included in the register of general building contractors or the register of specialist contractors shall—"],
        ["(1)(a)", "produce to the relevant Contractors Registration Committee documentary evidence to prove that he is suitable for registration in terms of qualifications, experience and competence;"],
        ["(1)(b)", "in the case where the applicant is a body corporate, produce documentary evidence relating to the directors, other officers and any person appointed by the applicant to act for it for the purposes of the Ordinance, as to their qualifications, experience and competence; and"],
        ["(1)(c)", "satisfy the relevant Contractors Registration Committee that he or it is suitable to be registered."],
        ["(2)", "If so required by the relevant Contractors Registration Committee, the applicant or, where the applicant is a body corporate, the directors, other officers and persons appointed to act for it shall attend an interview before the Committee."]
      ],
      principle: "點解一間大建築公司想註冊做 RGBC 或 RSC，唔可以淨係交商業登記同資產證明就算？\n因為根據第 4A(1)(b) 同 (2) 條並配合 BO 第 8B 條，法律要睇「公司背後真正做決策同簽紙嗰個人」夠唔夠料，即係技術董事（TD）同獲授權簽署人（AS）。佢哋本人要交經驗證明，仲要親身去見承建商註冊事務委員會面試過關。\n表格對照：首次註冊用 Form BA2、每 3 年續期用 BA2A 連 RR2 聲明、申請加多或更換 TD／AS 就用 BA2C。",
      forms: [
        ["BA2", "首次申請註冊做一般建築承建商（RGBC）或專門承建商（RSC）", "contractors"],
        ["BA2C", "註冊後申請批准新增或更換技術董事（TD）或獲授權簽署人（AS）", "contractors"]
      ],
      boRefs: ["§8", "§8B"]
    },
    r5: {
      part: "2",
      title: "認可人士、註冊結構工程師或註冊岩土工程師不得沒有向委託人披露而以承建商等身分行事",
      enTitle: "Authorized person, registered structural engineer or registered geotechnical engineer not to act as contractor, etc. without disclosure to client",
      headings: "AP／RSE／RGE 有利益關係要先書面話畀業主知",
      entries: [
        ["(1)", "認可人士（AP）、註冊結構工程師（RSE）或者註冊岩土工程師（RGE），如果**無事先用書面將實情話畀委託人（業主）知**，就唔可以做下面任何一件事："],
        ["(1)(a)", "佢唔可以自己兼任承建商。"],
        ["(1)(b)", "佢唔可以做建築物料買賣交易。"],
        ["(1)(c)", "佢亦唔可以直接或者間接向任何建築工程或街道工程嘅承建商、分判商或者建材供應商，收取任何錢、佣金、利益或者好處。"]
      ],
      english: [
        ["(1)", "No authorized person, registered structural engineer or registered geotechnical engineer shall, without disclosing the fact in writing to his client—"],
        ["(1)(a)", "act as a contractor;"],
        ["(1)(b)", "deal in building materials; or"],
        ["(1)(c)", "receive any payment, commission, advantage or benefit of any kind whatsoever, either directly or indirectly, from any contractor, sub-contractor or supplier of building materials or other goods used in or in connexion with any building works or street works."]
      ],
      principle: "面試超常問嘅「利益衝突紅線」！記得將呢條同第 5A 條、BO §30D(7) 拍埋一齊記：\n• **一般工程（第 5 條）**：AP、RSE、RGE 本身係業主請嚟監管承建商嘅，如果自己又做承建商、又賣料或者收分判回佣，就會角色衝突；但法例採取「強制事前書面披露」模式——只要事先書面同委託人講明實情，Cap. 123A 唔算完全禁死（當然仍要遵守防賄條例同專業操守）。\n• **強制驗樓（見 BO §30D(7) 及第 5A 條）**：規管嚴格好多！監督強制驗樓修葺嘅 RI，BO §30D(7) 係**絕對禁止**兼任同幢樓嘅訂明修葺承建商，就算業主書面同意都唔得；至於賣建材同收利益，第 5A 條就同樣規定要先書面披露。",
      boRefs: ["§4", "§7", "§30D"]
    },
    r5A: {
      part: "2",
      title: "註冊檢驗人員不得沒有向委託人披露而從事建築物料交易等",
      enTitle: "Registered inspector not to deal in building materials etc. without disclosure to client",
      headings: "RI 唔可以暗中賣建材或者收承建商好處",
      entries: [
        ["(1)", "註冊檢驗人員（RI）如果無先用書面將實情話畀委託人（業主或業主立案法團）知，就唔可以做建築物料買賣交易，亦唔可以直接或間接向任何建築工程嘅承建商、分判商或者供應商，收取任何錢、佣金、利益或者好處。"]
      ],
      english: [
        ["(1)", "A registered inspector must not deal in building materials or receive any payment, commission, advantage or benefit of any kind, whether directly or indirectly, from any contractor, sub-contractor or supplier of building materials or other goods used in or in connection with any building works without disclosing the fact, in writing, to the registered inspector's client."]
      ],
      principle: "點解第 5 條標題有寫「以承建商身分行事」，但第 5A 條無寫？\n因為主體條例 BO 第 30D(7) 條已經一刀切寫死：監督強制驗樓訂明修葺嘅 RI **絕對唔可以兼任該工程嘅承建商**（亦唔可以同承建商有指明業務關係），就算披露咗都唔得！所以第 5A 條專門補返「賣建材同收佣金利益」嘅書面披露禁令。",
      boRefs: ["§30D", "§7"],
      otherRegRefs: ["cap123p"]
    },
    r6: {
      part: "3",
      title: "通知、圖則等的交付",
      enTitle: "Delivery of notices, plans, etc.",
      headings: {
        "(1)": "通知、表格同圖則點樣交畀屋宇署？",
        "(2)": "唔合例圖則重交時點樣計收費？"
      },
      entries: [
        ["(1)", "《建築物條例》同規例規定要交畀建築事務監督嘅每一份通知、表格、證明書、圖則或者其他文件，都要用郵遞或者喺辦公時間內親身交去屋宇署辦事處，而家亦配合電子呈交系統 ESH 網上遞交。"],
        ["(2)", "如果你交上去申請批准嘅圖則，或者圖則上顯示嘅工程，唔符合條例或規例要求，之後每一次重新交圖，建築事務監督原本都有權向申請人收訂明費用。\n不過呢度設咗豁免但書：如果監督確認你今次重交圖則，係因為之前對條文有誠實誤解（Bona fide misinterpretation），就唔會收呢筆錢。"]
      ],
      english: [
        ["(1)", "Every notice, form, certificate, plan or other document required by the Ordinance or regulations made thereunder to be sent to the Building Authority shall be sent to him by post or by delivering the same to his office during office hours."],
        ["(2)", "Where any plans submitted to the Building Authority for his approval or the building works or street works shown thereon do not comply with the provisions of the Ordinance or regulations, the Building Authority may charge the applicant the prescribed fee in respect of every further submission to the Building Authority of such plans: Provided that such fee shall not be chargeable where the Building Authority is satisfied that a further submission of any plans was occasioned by a bona fide misinterpretation of the provisions of the Ordinance or regulations."]
      ],
      principle: "睇呢條要連第 42 條收費表第 7 同 7A 項一齊理解！\n第 6(2) 條本身畀咗監督一個權力：如果有人亂交半製成品「試水溫」浪費審圖資源，監督可以逐次再交收費，但又留咗「誠實誤解（Bona fide misinterpretation）」免收門路。\n去到現行實務，第 42 條第 7 項直頭將按第 6(2) 條做嘅一般重交（Resubmission）定做「免費」；真正要另外大額收費嘅，係改動大到變成第 7A 項嘅「重大修訂（Major Revision）」。",
      boRefs: ["§14", "§16", "§22"]
    },
    r6A: {
      part: "3",
      title: "已廢除（電子方式交付）",
      enTitle: "(Repealed L.N. 222 of 2021)",
      headings: "已由 2021 年第 222 號法律公告廢除",
      entries: [["(1)", "原文註明第 6A 條已經喺 2021 年廢除，當年係為咗配合屋宇署電子呈交系統 ESH 分階段啟用而更新規例。"]],
      english: [["(1)", "(Repealed L.N. 222 of 2021)"]],
      principle: "已廢除條文。現行透過屋宇署電子呈交系統（ESH）交電子表格同圖則，係跟 2021 年修訂規例同《電子交易條例》（Cap. 553）喺 2022–2024 年分三階段全面推行。"
    },
    r7: {
      part: "3",
      title: "通知等的填寫及其上的簽署",
      enTitle: "Completion of notices, etc. and signature thereon",
      headings: "表格要填得清清楚楚同簽妥名",
      entries: [
        ["(1)", "為咗執行《建築物條例》同規例而交嘅每一份通知、表格、證明書或者其他文件，都要清清楚楚、準確咁填好全部所需資料，仲要正式簽妥名。"]
      ],
      english: [
        ["(1)", "Every notice, form, certificate or other document prescribed or specified for the purposes of the Ordinance and regulations shall be clearly and correctly completed to supply the information required therein and shall be duly signed."]
      ],
      principle: "呢條睇落簡單，其實直接影響 60／30／28 日審批死線！\n根據 BO §15(1) 同 §16(1)(c)、(2)(b)，如果你交份 BA5 或 BA8 漏填地段編號、錯漏資料，或者漏咗 AP、RSE、RC 簽名，份表就唔算妥善交齊，**視為批准／同意個時鐘根本唔會開動**，屋宇署仲可以直接用呢個理由拒批。",
      boRefs: ["§15", "§16", "§22"]
    },
    r8: {
      part: "3",
      title: "就建築工程訂明的圖則",
      enTitle: "Prescribed plans in respect of building works",
      headings: {
        "(1)": "一般建築工程要交邊幾類訂明圖則同報告？",
        "(2)": "便溺同廢水設備用語跟 Cap. 123I",
        "(3)": "拆卸工程要交邊 6 類圖則？",
        "(4)": "拆卸工程必附嘅 4 份穩定性報告同計算書"
      },
      entries: [
        ["(1)", "按《建築物條例》同規例，做建築工程申請批准嗰陣，要交齊以下幾類訂明圖則（Prescribed Plans）："],
        ["(1)(a)", "申請人要交每層樓面同天台嘅平面圖則，畫清楚尺寸、牆身厚度、窗戶、便溺污水同廢水設備、水缸位置，同埋每個部分打算做咩用途。"],
        ["(1)(b)", "申請人要交全部外牆方向嘅立面圖，標明鄰接街道水平基準、地盤高度同街道闊度；如果地盤有水井，亦要喺第 (iv) 項下標明水井深度同構造方法。"],
        ["(1)(ba)", "如果建築事務監督認為有需要並提出要求，就要補交一份岩土評估報告。"],
        ["(1)(bb)", "如果工程涉及地盤平整，就要交地盤平整工程圖則，畫清楚斜坡同地面排水、現況測量同地盤等高線、地下公用設施、暴雨安全措施、岩土設計假定附表同施工次序；喺附表 5 第 1 號地區亦要標明大型挖掘包絡面。\n遞交呢份圖則時，仲要夾齊 A 至 E 五份支持報告（包括萬一設計假定出錯時點變通工程嚟繼續符合 Cap. 123Q 第 21 條斜坡穩定標準嘅應變大綱），以及編好頁碼同總目錄嘅岩土計算書。"],
        ["(1)(bc)", "如果建築事務監督要求提交深層開挖設計（配 PNAP APP-57），就要交挖掘與側向承托（ELS）圖則，標明開挖、側向承托、灌漿同降水做法、鄰近樓宇地基同含水喉管嘅確實位置尺寸、岩土設計假定附表、地下施工次序同監測詳情。\n遞交 ELS 圖則時，同樣要夾齊 A 至 E 五份報告同假定出錯應變大綱，證明符合 Cap. 123Q 第 14 條要求，連同編好頁碼目錄嘅支撐結構同地下水影響計算書。"],
        ["(1)(c)", "申請人要交建築剖面圖，畫清楚地基、地盤同最低樓層水平、樓宇總高度同每層樓高、窗戶位置、隔離樓嘅樓層同屋頂水平、橫跨地盤最大坡度、最大開挖深度、最大填土厚度，同埋挖泥填土總體積。"],
        ["(1)(d)(i)", "一般情況下要交基礎圖則，畫清楚地基尺寸同位置，並夾埋完整地盤勘測（SI）報告同擬進行嘅地基灌漿詳情。"],
        ["(1)(d)(ii)", "如果地盤位於附表 5 第 2 號（半山區部分地段）或者第 4 號（馬鞍山）地區，交基礎圖則嗰陣仲要附上全套 A 至 E 岩土支持文件同基礎設計計算書。"],
        ["(1)(e)", "申請人要交排水圖則，畫清楚渠管尺寸同深度、點樣接駁公共污水渠或明渠，以及隔氣彎管同通風喉做法。"],
        ["(1)(f)", "申請人要交區劃圖（Block Plan），畫清楚地盤界線、擬建樓宇、貼住嘅鄰近樓宇同周邊街道位置。"],
        ["(1)(g)", "如果單靠區劃圖仲未清楚認到個地盤喺邊，就要補交一張大範圍嘅位置圖（Key Plan）。"],
        ["(1)(h)", "申請人要交圖解表（Diagrammatic Plan），標齊尺寸同計算數式，證明樓高、上蓋面積（SC）、地積比率（PR）同布局符合 Cap. 123F 第 19 至 21 條，空地亦符合第 25、27 同 28 條。"],
        ["(1)(i)", "申請人要交齊各項結構構件詳圖，並連同**一套結構計算書**。"],
        ["(1)(j)", "如果有任何伸出街道或者未批租政府地上空嘅簷篷、天橋等構築物，就要交埋相關詳圖。"],
        ["(1)(k)", "申請人要交資料圖則，列明按 Cap. 123I 計出嚟嘅實用樓面面積（UFA），同埋打算裝幾多、咩類型嘅便溺污水同廢水設備。"],
        ["(1)(l)", "如果地盤落喺附表 5 所列地區，入則時要交一份土地勘測圖則（GI Plan）。"],
        ["(1)(m)", "如果工程需要跟 Cap. 123F 第 72 條，就要交齊傷健人士無障礙通道同設施詳圖。"],
        ["(2)", "呢條講嘅「便溺污水設備（Soil Fitment）」同「廢水設備（Waste Fitment）」，意思同 Cap. 123I 入面定義嘅一樣。"],
        ["(3)", "申請拆樓（拆卸工程）嗰陣，要交齊下面六類圖則："],
        ["(3)(a)", "申請人要交現況建築構造圖，畫明待拆樓宇點樣興建、承托住邊幅斜坡，同埋有邊啲隔離樓宇同公用設施會受影響。"],
        ["(3)(b)", "申請人要交地盤現況測量圖，標明地面水平同所有等高線。"],
        ["(3)(c)", "申請人要交拆樓步驟圖，寫清楚所用重型機械類型同施工次序。"],
        ["(3)(d)", "申請人要交分階段臨時支撐圖，畫明拆樓期間每個階段點樣為待拆樓、斜坡同鄰近樓宇加裝臨時支撐（Shoring）。"],
        ["(3)(e)", "申請人要交公眾保護措施詳圖，畫明防塵網、斜柵、圍板同有蓋行人道等防護設計。"],
        ["(3)(f)", "如果有共用牆或者毗連樓宇等受影響構築物，就要交分階段支撐圖，說明拆樓各階段點樣托實呢啲構築物。"],
        ["(4)", "交上面第 (3) 款拆樓圖則嗰陣，必須同時附上以下四份報告同計算書："],
        ["(4)(a)", "要附上待拆樓、受承托斜坡同鄰近樓宇嘅穩定性報告。"],
        ["(4)(b)", "要附上各項臨時支撐結構嘅設計計算書。"],
        ["(4)(c)", "要附上穩定性報告同計算書，證明拆樓過程唔會令鄰樓、街道、土地同地下設施失穩或者失去足夠安全度。"],
        ["(4)(d)", "要附上報告同計算書，證明吊重機、挖泥機等動力機械設備放喺樓面運作嗰陣，唔會壓穿樓板或者危及結構安全。"]
      ],
      english: [
        ["(1)", "The plans set out hereunder are prescribed, for the purposes of the Ordinance and regulations, in respect of building works—"],
        ["(1)(a)", "plans of every floor and of the roof showing the dimensions and thickness of walls, windows, soil fitments, waste fitments, water storage tanks and the intended use of every part of the building;"],
        ["(1)(b)", "elevations of all sides, datum levels of adjoining streets and site levels, street widths, and (iv) the depth and construction of any well;"],
        ["(1)(ba)", "where required by the Building Authority, a geotechnical assessment;"],
        ["(1)(bb)", "a site formation plan showing slope and surface drainage, survey contours, underground utilities, storm precautions, a schedule of geotechnical design assumptions, construction sequence, bulk excavation envelope in Scheduled Area No. 1, accompanied by (A)-(E) reports including an outline of variations if a geotechnical design assumption proves erroneous to maintain compliance with section 21 of Cap. 123Q, and paginated geotechnical calculations;"],
        ["(1)(bc)", "if so required by the Building Authority, an excavation and lateral support plan showing excavation, lateral support, grouting, dewatering, adjacent foundations and water-bearing services, schedule of geotechnical design assumptions, underground sequence, instrumentation & monitoring details, accompanied by (A)-(E) reports and outline of variations proving compliance with section 14 of Cap. 123Q, together with structural support and groundwater effect calculations;"],
        ["(1)(c)", "sections showing foundation, site and lowest floor levels, building heights and storey heights, windows, floor and roof levels of adjoining buildings, maximum slope across the site, maximum excavation and fill depths, and total cut and fill volumes;"],
        ["(1)(d)(i)", "a foundation plan showing the size and position of foundations together with a full report of the site investigation work undertaken and details of any grouting work proposed;"],
        ["(1)(d)(ii)", "where the building works are in area number 2 or 4 of the scheduled areas, accompanied by supporting geotechnical documentation (A)-(E) and foundation design calculations;"],
        ["(1)(e)", "a drainage plan showing pipe sizes and depths, connection to public sewer or nullah, traps and means of ventilation;"],
        ["(1)(f)", "a block plan showing the site, adjoining buildings and streets;"],
        ["(1)(g)", "a key plan where the block plan does not clearly identify the site;"],
        ["(1)(h)", "a diagrammatic plan showing dimensions and calculations for height, site coverage, plot ratio, disposition and open spaces under Cap. 123F;"],
        ["(1)(i)", "plans showing structural details, together with one set of structural calculations for the structural works;"],
        ["(1)(j)", "plans showing details of any canopy, footbridge or other projection over a street or unleased Government land;"],
        ["(1)(k)", "plans showing usable floor area and the number and type of soil and waste fitments under Cap. 123I;"],
        ["(1)(l)", "in scheduled areas, a ground investigation plan;"],
        ["(1)(m)", "where Cap. 123F reg. 72 applies, plans showing barrier-free access facilities."],
        ["(2)", "In this regulation, soil fitment and waste fitment have the meanings assigned to them by the Building (Standards of Sanitary Fitments, Plumbing, Drainage Works and Latrines) Regulations (Cap. 123I)."],
        ["(3)", "The plans set out hereunder are prescribed in respect of demolition works—"],
        ["(3)(a)", "existing construction, supported slopes and adjoining buildings/utilities;"],
        ["(3)(b)", "site survey and contours;"],
        ["(3)(c)", "demolition sequence, mechanical plant and procedures;"],
        ["(3)(d)", "stage-by-stage temporary supports;"],
        ["(3)(e)", "public precautionary measures;"],
        ["(3)(f)", "stage-by-stage supports for affected structures."],
        ["(4)", "Plans under paragraph (3) shall be accompanied by—"],
        ["(4)(a)", "stability report for the building, slopes and adjoining buildings;"],
        ["(4)(b)", "structural calculations for supports;"],
        ["(4)(c)", "stability report and calculations demonstrating adequate margin of safety for adjoining buildings, land, streets and services;"],
        ["(4)(d)", "report and calculations demonstrating safe operation of mechanical plant."]
      ],
      principle: "第 8 條就係屋宇署審圖嘅「總清單（Master Checklist）」。面試官問你「做 BD SE 審一份樓宇／地基／ELS／拆樓 submission 要睇咩？」，照第 8 條拆開講就最穩陣：\n• **點解第 (1)(bb) 同 (bc) 款要指明 Cap. 123Q 第 21 條同第 14 條？** 2021 年政府將舊建造規例 Cap. 123B 改制做性能為本嘅 Cap. 123Q 後，規例就將程序同技術標準直接對口：ELS 穩唔穩睇 Cap. 123Q §14，地盤平整同斜坡穩唔穩睇 Cap. 123Q §21。\n• **點解交圖前就要寫定「假定出錯應變方案」？** 地下水位同泥層好多時開挖先見真章。規例要求 RGE 預早寫好「萬一實際狀況同假定唔同點樣改撐／灌漿」，地盤一有異樣就即刻有案可跟，日後交表現檢討亦可以對返。\n• **半山（第 2 號）同馬鞍山（第 4 號）特別嚴**：因為有半山岩土風險同馬鞍山大理岩溶洞，第 (1)(d)(ii) 段要求連打樁基礎圖都要交齊全套岩土報告，其他區反而唔使跟到咁盡。",
      clausePrinciples: {
        "(1)(bb)": "地盤平整圖要交足 5 份 A 至 E 報告加應變方案，確保開山削坡、填土同地下水引導符合 Cap. 123Q 第 21 條斜坡安全標準；如果地盤喺半山第 1 區，仲要按第 11A 條同基礎圖一併呈交。",
        "(1)(bc)": "深層開挖（ELS）極易牽連隔籬舊樓沉降或者爆地下大水喉（所以條文特別點名要標示含水喉管），審圖時要核對支撐次序、I&M 監測警界線（AAA triggers）同應變方案。",
        "(1)(d)": "一般地區交基礎圖主要交地基尺寸、SI 報告同灌漿詳情；但落入附表 5 第 2 號（半山區部分地段）或第 4 號（馬鞍山）地區，就即刻升級要 RGE 簽全套 A 至 E 岩土報告。",
        "(4)": "拆舊樓唔係逐層鑿爛咁簡單：好多舊樓靠樓板同間隔牆互相拉住，甚至頂住後面幅斜坡，再加上吊重型挖泥機上天台拆樓好容易壓冧樓板！所以第 (4)(a)–(d) 段強制拆樓圖一定要跟齊支撐計算同機械運作安全計算。"
      },
      forms: [
        ["BA5", "連同第 8 條訂明圖則同計算書一齊交去申請批圖（配 PNAP APP-57 / APP-53）", "works"]
      ],
      boRefs: ["§14", "§16", "§17", "Schedule 5"],
      otherRegRefs: ["cap123q", "cap123c", "cap123f", "cap123i"],
      quiz: [
        ["根據 Cap. 123A 第 8(1)(bc) 條，ELS 圖則連同岩土報告同計算書要證明符合《建築物（建造）規例》（Cap. 123Q）邊一條？", "Cap. 123Q 第 14 條（挖掘工程要求）", "Cap. 123Q 第 21 條（只限地盤平整）", "Cap. 123F 第 19 條（只限上蓋面積）", "第 8(1)(bc) 條講 ELS，對應 Cap. 123Q 第 14 條；第 8(1)(bb) 條講地盤平整同斜坡，先係對應 Cap. 123Q 第 21 條。", "(1)(bc)"],
        ["根據 Cap. 123A 第 8(1)(d)(ii) 條，邊兩個附表所列地區嘅基礎圖則一定要附上完整 A 至 E 岩土研究、勘測同監測支持文件？", "附表 5 第 2 號（半山區指定地段）同第 4 號地區（馬鞍山）", "只限附表 5 第 1 號地區（港島半山區）", "只限附表 5 第 3 號鐵路保護區", "第 8(1)(d)(ii) 條特別針對第 2 號及第 4 號地區嘅基礎圖則；第 1 號地區大型挖掘同基礎平整捆綁交圖則見第 8(1)(bb) 條及第 11A 條。", "(1)(d)"]
      ]
    },
    r9: {
      part: "3",
      title: "就街道工程訂明的圖則",
      enTitle: "Prescribed plans in respect of street works",
      headings: {
        "開頭段": "做私家街道或屋苑通路工程要交邊 6 類圖則？",
        "(a)": "街道位置圖（Key Plan）",
        "(b)": "平面配置圖（Layout Plan）",
        "(c)": "水平及垂直縱截面圖",
        "(d)": "橫截面圖",
        "(e)": "標準道路截面圖",
        "(f)": "街道基礎同結構圖則及計算書"
      },
      entries: [
        ["開頭段", "為私家街道或者屋苑通路入圖申請批准嗰陣，要跟足規例交齊以下六類圖則同計算書："],
        ["(a)", "申請人要交一張街道位置圖（Key Plan），畫清楚條私家街道或者屋苑通路喺邊個位置，比例最少 1:2 500。"],
        ["(b)", "申請人要交整條街道嘅平面配置圖（Layout Plan），比例最少 1:200。"],
        ["(c)", "申請人要交街道嘅水平同垂直縱截面圖，展示沿路走線同坡度變化。"],
        ["(d)", "申請人要交街道嘅橫截面圖（Cross Sections）。"],
        ["(e)", "申請人要交標準道路截面圖（Typical Road Sections），畫清楚路面結構層同排水細節，比例最少 1:50。"],
        ["(f)", "如果條街牽涉地基或者結構工程（例如要起橋台、高架車路或者擋土路基），就要交基礎圖、結構詳圖同一套結構計算書；基礎圖要標明尺寸、位置、完整地盤勘測報告同灌漿詳情，而且按第 12(2) 條要由 RSE 簽名負責。"]
      ],
      english: [
        ["開頭段", "The plans set out hereunder are prescribed, for the purposes of the Ordinance and regulations, in respect of street works—"],
        ["(a)", "a key plan showing the site of the private street or access road;"],
        ["(b)", "a layout plan;"],
        ["(c)", "longitudinal sections, both vertical and horizontal;"],
        ["(d)", "cross sections;"],
        ["(e)", "typical road sections; and"],
        ["(f)", "in respect of any foundation and structural works for a street, a foundation plan showing the size and position of foundations together with a full report of the site investigation work undertaken and details of any grouting work proposed, and plans showing structural details together with one set of calculations for the structural works."]
      ],
      principle: "屋苑發展如果會起私家街道或者通路，除咗要按第 8 條交樓宇圖則，仲要按第 9 條交齊 6 樣街道工程圖則（對應 BO §16(2) 同 Cap. 123G）。\n最常中伏係第 (f) 段：好多屋苑車路其實係起喺地下室頂板或者擋土牆上面，唔單止靠泥土承托，呢類街道結構同計算書就必須由 RSE 負責（Reg. 12(2)）；仲有如果新樓賴呢條私家街出入但條街到申請 OP 時仲未鋪好，BD 有權按 BO §21(6)(b) 拒發入伙紙！",
      forms: [["BA5", "交街道工程圖則申請批圖", "works"]],
      boRefs: ["§2", "§14", "§16", "§29"],
      otherRegRefs: ["cap123g"]
    },
    r10: {
      part: "3",
      title: "建築事務監督要求取得額外圖則等的權力",
      enTitle: "Power of Building Authority to require additional plans, etc.",
      headings: "屋宇署有權要求補交放大詳圖同特別物料資料",
      entries: [
        ["(1)", "第 8 同第 9 條只係基本清單；只要建築事務監督覺得審批有需要，都可以要求你額外補交其他圖則或者放大詳圖（Enlarged Details）、關於供水安排嘅補充文件同資料、任何特別物料嘅規格同用法說明，或者監督覺得要睇清楚嘅其他細節。"]
      ],
      english: [
        ["(1)", "The Building Authority may, where he considers it necessary, require additional plans, enlarged details, other documents and information regarding the supply of water, specifications of and the use of any special materials, or such other particulars as he may consider necessary."]
      ],
      principle: "BD SE 審圖日常極常用第 10 條！當遇到非一般做法——例如高強鋼筋機械接駁器、MiC 預製組件接縫、預應力錨頭區、結構玻璃幕牆五金配件、或者新型防火材料——標準圖紙唔夠睇清楚受力同細節，SE 就可以引用第 10 條要求顧問交放大接駁詳圖、廠方規格同測試報告，亦配合 BO §16(1)(i) 作為正式批准前要求補料嘅依據。",
      boRefs: ["§16"]
    },
    r11: {
      part: "3",
      title: "呈交圖則及相關文件",
      enTitle: "Submission of plans and related documents",
      headings: {
        "(1)": "交紙本就要一式兩份",
        "(2)": "就算行電子呈交，BD 仲可以叫你交多幾套紙本",
        "(3)": "咩叫做「相關文件」？"
      },
      entries: [
        ["(1)", "如果圖則或者相關文件係以紙本（即係法例講嘅印本形式）送去屋宇署審批，一定要交齊**一式兩份**。"],
        ["(2)", "無論份圖則定文件最初係交紙本定係經電子呈交系統（ESH）上載，只要建築事務監督覺得有需要，都可以要求你補交佢認為需要嘅額外紙本副本。"],
        ["(3)", "呢條講嘅「相關文件」（Related Document），係指下面兩樣文件之一："],
        ["(3)(a)", "第一，同份圖則有關嘅所有擬議地基改良或土地處理工程詳情。"],
        ["(3)(b)", "第二，同份圖則有關嘅地盤勘測報告（Site Investigation Report）。"]
      ],
      english: [
        ["(1)", "A plan or a related document that is submitted in hard copy form to the Building Authority for approval must be submitted in duplicate."],
        ["(2)", "If a plan or a related document is submitted (whether or not in hard copy form) to the Building Authority for approval, the Building Authority may require the submission of any additional copies of it in hard copy form that the Building Authority considers necessary."],
        ["(3)", "In this regulation— related document (相關文件), in relation to a plan, means—"],
        ["(3)(a)", "details of any ground treatment work proposed to be carried out in connection with the plan; or"],
        ["(3)(b)", "a site investigation report relating to the plan."]
      ],
      principle: "2021 年第 222 號法律公告改咗呢條，刪走以前「交咩都一定要交兩份紙本」嘅舊規矩，令到用 ESH 電子交圖只需上載一次 PDF／BIM 檔案就得；但同時保留兩道保險——交傳統紙本一樣要交兩份（一份 BD 留底、一份蓋印退回畀 AP），就算行電子系統，必要時（例如轉介其他部門或者地盤對圖）BD 一樣有權叫交額外印本。",
      boRefs: ["§14"]
    },
    r11A: {
      part: "3",
      title: "基礎圖則須與地盤平整工程圖則一併呈交",
      enTitle: "Foundation plan to be submitted with site formation plan",
      headings: "半山區（第 1 號地區）交地基圖一定要連埋平整圖一齊交",
      entries: [
        ["(1)", "如果地盤落喺附表 5 第 1 號地區（即港島半山區），交第 8(1)(d) 條嘅基礎圖則去批嗰陣，一定要連同第 8(1)(bb) 條嘅地盤平整工程圖則**打包一齊交**，唔可以分兩輪分開交。呢條正正限制咗第 29(2) 條原本准分開交圖嘅安排。"]
      ],
      english: [
        ["(1)", "In respect of building works in area number 1 of the scheduled areas, the foundation plan prescribed in regulation 8(1)(d) shall be submitted to the Building Authority for his approval with the site formation plan prescribed in regulation 8(1)(bb)."]
      ],
      principle: "正常其他地區起樓，可以先交地盤平整圖批咗郁泥先，遲幾個月再交基礎打樁圖（第 29(2) 條）。唯獨半山區（第 1 號地區）唔得！\n點解？因為半山斜坡陡、地下水多兼貼住大量高樓，一排大口徑樁柱落到泥土入面就好似地下牆咁會堵住地下水流、推高水壓影響整幅斜坡穩定（所以 BO §28A 亦專管呢區地下水排水）。RGE 同 RSE 一齊交、BD 一齊審，先睇到兩個系統點樣互相影響。",
      boRefs: ["Schedule 5", "§28A"]
    },
    r12: {
      part: "3",
      title: "圖則等須由製備的人簽署",
      enTitle: "Plans, etc. to be signed by person who prepared them",
      headings: {
        "(1)": "基本原則：一般圖則由 AP 畫同簽名承責",
        "(2)": "地基、結構詳圖同計算書由 RSE 簽名承責",
        "(3)": "符合簡易結構條件可改由 AP 簽名",
        "(4)": "豁免請 RSE 嘅「五關全中」條件",
        "(5)": "所有岩土圖則、評估同報告一律要 RGE 簽名"
      },
      entries: [
        ["(1)", "除咗第 (2) 同 (5) 款講明歸結構或岩土工程師簽嘅文件之外，交上屋宇署審批嘅所有圖則、詳圖同計算書，都要由認可人士（AP）製備同簽名。一簽名，法律就當佢**承擔晒嗰份圖則或計算書嘅全部責任**。"],
        ["(2)", "除咗第 (3) 款講嘅簡易結構例外之外，第 8(1)(d) 條規定嘅基礎圖則、第 8(1)(i) 條規定嘅結構詳圖同計算書，同埋第 9(f) 條規定嘅街道基礎同結構圖，都要由註冊結構工程師（RSE）製備同簽名；佢嘅簽名同樣當作承擔晒全部責任。"],
        ["(3)", "如果工程符合晒第 (4) 款列出嘅條件，第 8(1)(d) 同 (i) 條要求嘅基礎圖、結構詳圖同計算書，就可以改由 AP 自己製備同簽名，唔使另外委任 RSE。"],
        ["(4)", "想用第 (3) 款免請 RSE，工程**必須同時符合晒下面五個條件**（少一個都唔得）："],
        ["(4)(a)", "第一，成個建造物嘅高度唔超過 **10 米**。"],
        ["(4)(b)", "第二，入面任何結構構件嘅跨度唔超過 **6 米**。"],
        ["(4)(c)", "第三，所有結構構件只可以用木材、磚石、鋼材、素混凝土，或者鋼筋混凝土建造，唔包括預應力混凝土或結構玻璃。"],
        ["(4)(d)", "第四，地基一定要係**擴展基腳**，地面承載壓力唔超過 **300 kPa**，而且基腳底唔可以深過現有地面以下 **2 米**。"],
        ["(4)(e)", "第五，工程完全無對任何現有由 RSE 設計嘅結構構件做結構改動。"],
        ["(5)", "所有根據第 8 條提交嘅岩土圖則同報告——包括第 8(1)(b)(iv) 項水井深度同構造、(ba) 岩土評估、(bb) 地盤平整、(bc) ELS 開挖支撐、(d) 基礎同岩土文件、(l) 附表地區 GI 圖，以及第 8(3) 同 (4)(c) 款拆樓岩土穩定性報告——**一律要由註冊岩土工程師（RGE）製備同簽名**，簽名即承擔全部責任，而且**完全冇簡易結構豁免**。"]
      ],
      english: [
        ["(1)", "Subject to paragraphs (2) and (5), all plans, structural details and calculations submitted to the Building Authority for approval shall be prepared and signed by an authorized person, and his signature shall be deemed to be his assumption of all responsibility in respect of the plans, structural details or calculations, as the case may be."],
        ["(2)", "Subject to paragraph (3), all foundation plans, structural details and calculations required under regulations 8(1)(d) and (i) and 9(f) shall be prepared and signed by a registered structural engineer, and his signature shall be deemed to be his assumption of all responsibility in respect of the foundation plans, structural details or calculations, as the case may be."],
        ["(3)", "In the case of building works to which paragraph (4) applies, all foundation plans, structural details and calculations required under regulation 8(1)(d) and (i) may be prepared and signed by an authorized person, and his signature shall be deemed to be his assumption of all responsibility in respect of such foundation plans, structural details or calculations, as the case may be."],
        ["(4)", "Paragraph (3) applies to any building works where—"],
        ["(4)(a)", "the height of the construction does not exceed 10 m;"],
        ["(4)(b)", "the span of any structural element of the construction does not exceed 6 m;"],
        ["(4)(c)", "the structural elements are constructed of timber, masonry, steel, plain concrete or reinforced concrete;"],
        ["(4)(d)", "the foundations of the construction are of the spread footing type with a ground bearing pressure not exceeding 300 kPa and founded at not more than 2 m below existing ground level; and"],
        ["(4)(e)", "there is no structural alteration to any existing structural elements designed by a registered structural engineer."],
        ["(5)", "All geotechnical plans, geotechnical assessment, geotechnical details and calculations, geotechnical reports, site investigation reports or ground investigation reports required under or pursuant to regulation 8(1)(b)(iv), (ba), (bb), (bc), (d) and (l), (3) and (4)(c) shall be prepared and signed by a registered geotechnical engineer, and his signature shall be deemed to be his assumption of all responsibility in respect of them."]
      ],
      principle: "第 12 條係 BD 結構工程師面試第一必背條文！重點記三個：\n① **「簽名＝法律上食晒全部責任」**：就算張圖係公司初級工程師或者畫圖員畫、計算書係同事跑電腦出，只要 AP／RSE／RGE 簽咗個名，日後出事法律就追究簽名嗰位個人責任。\n② **第 (4) 款五道門檻要全中先免到 RSE**：例如舊商廈天台加個 3 米高、4 米跨度嘅鋼水箱架，雖然矮過 10 米、短過 6 米又用鋼做，但佢唔係第 (4)(d) 段要求、直接落喺泥地嘅擴展基腳，仲搭落現有由 RSE 設計嘅大廈主結構樑柱（踩中第 (4)(e) 段限制），所以 AP 絕對唔可以自簽，必須委任 RSE 簽圖同簽 BA6！\n③ **岩土（第 (5) 款）無免死金牌**：就算一間兩層高細屋，如果涉及按第 8(1)(bb) 條削斜坡或者按第 8(1)(bc) 條做開挖支撐 ELS，依然一定要另請 RGE 簽名，AP 同 RSE 都唔可以代簽。",
      clausePrinciples: {
        "(1)": "確立 AP 係整體圖則（例如 GBP、排水圖、非結構建築詳圖）嘅簽署同總負責人，亦呼應 BO 第 4(1)(a) 條統籌工程嘅定位。",
        "(2)": "把基礎同結構設計從 AP 抽起交由專業註冊結構工程師（RSE）簽名承責；記住第 9(f) 條嘅街道結構圖都要跟呢款由 RSE 簽。",
        "(4)": "五個條件係「AND（全中）」關係：高度 ≤ 10m、跨度 ≤ 6m、五類指定傳統物料（不包預應力、結構玻璃或 FRP）、承壓 ≤ 300 kPa 且深 ≤ 2m 嘅淺層擴展基腳、無改動 RSE 原設計構件。破任何一關就要委任 RSE。",
        "(5)": "2004 年引入 RGE 制度時寫入第 (5) 款，將斜坡、ELS、第 2／4 區地基報告、GI 同拆樓岩土報告全部鎖死由 RGE 簽名，防止結構工程師或建築師越界處理高風險泥土問題。"
      },
      forms: [["BA5", "連同各專業人士簽名嘅圖則及製備圖則合規證明一齊遞交", "works"]],
      boRefs: ["§4", "§14", "§16"],
      quiz: [
        ["某商廈業主想喺天台原有鋼筋混凝土主力樑上加一個高 3 米、跨度 4 米嘅鋼結構水箱架。AP 可唔可以引用 Cap. 123A 第 12(3)–(4) 條自己簽結構圖而唔請 RSE？", "唔可以；加荷同搭接落現有由 RSE 設計嘅構件（兼非擴展基腳）唔過第 12(4)(d)–(e) 關，一定要請 RSE 簽結構圖同 BA6", "可以，因為高唔過 10 米、跨度唔過 6 米又用鋼材就自動豁免", "只要業主出信同意就可以由 AP 自簽", "第 12(4)(a)–(e) 條必須五項全中先免 RSE。原有商廈主結構由 RSE 設計，搭落去就觸動第 (4)(e) 段，必須委任 RSE 簽名負責（亦見第 18(2) 條）。", "(3)-(4)"],
        ["根據 Cap. 123A 第 12(5) 條，深層開挖 ELS 圖則同土地勘測（GI）報告要由邊位專業人士簽名承擔全部責任？", "註冊岩土工程師（RGE）", "註冊結構工程師（RSE）可以單獨全權代簽", "認可人士（AP）用簡易結構豁免代簽", "第 12(5) 條規定所有落入第 8(1)(b)(iv)、(ba)、(bb)、(bc)、(d)、(l)、(3) 及 (4)(c) 條嘅岩土圖則同報告一定要由 RGE 製備同簽名，而且冇簡易豁免。", "(5)"]
      ]
    },
    r13: {
      part: "3",
      title: "圖則比例",
      enTitle: "Ratio of plans",
      headings: {
        "(1)": "建築圖則同剖面圖最低比例（1:100／1:200）",
        "(2)": "街道工程五類圖則最低比例",
        "(3)": "區劃圖最低比例（1:500）"
      },
      entries: [
        ["(1)", "建築工程圖則同剖面圖嘅比例最少要 **1:100**（即係唔可以縮到仲細過 1:100，例如 1:50 得，1:200 唔得）。\n不過如果項目非常龐大，建築事務監督可以破例接納 **1:200** 比例。"],
        ["(2)", "街道工程各類圖則嘅比例最少要達到下面各項標準："],
        ["(2)(a)", "位置圖（Key Plan）嘅比例最少要 **1:2 500**。"],
        ["(2)(b)", "平面配置圖（Layout Plan）嘅比例最少要 **1:200**。"],
        ["(2)(c)", "縱截面圖（Longitudinal Sections）嘅比例，水平方向最少要 **1:500**、垂直方向最少要 **1:200**。"],
        ["(2)(d)", "橫截面圖（Cross Sections）嘅比例最少要 **1:200**。"],
        ["(2)(e)", "標準道路截面圖（Typical Road Sections）嘅比例最少要 **1:50**。"],
        ["(3)", "每一份區劃圖（Block Plan）嘅比例最少要 **1:500**，包括按第 47 條交 Form BA15 通知重大更改用途時夾附嘅區劃圖亦要守呢個比例。"]
      ],
      english: [
        ["(1)", "Plans and sections of building works shall be drawn to a ratio of not less than 1:100: Provided that, in the case of very extensive building works, the Building Authority may accept plans drawn to a ratio of not less than 1:200."],
        ["(2)", "Plans and sections of street works shall be drawn to the following ratios—"],
        ["(2)(a)", "key plans, not less than 1:2 500;"],
        ["(2)(b)", "layout plans, not less than 1:200;"],
        ["(2)(c)", "longitudinal sections, not less than 1:500 horizontal and 1:200 vertical;"],
        ["(2)(d)", "cross sections, not less than 1:200;"],
        ["(2)(e)", "typical road sections, not less than 1:50."],
        ["(3)", "Every block plan shall be drawn to a ratio of not less than 1:500."]
      ],
      principle: "睇分數比例記住唔好撈亂方向：條文講「not less than 1:100」，意思係個分數（1/100）唔可以細過 1/100——即係話**分母唔可以大過 100**！\n所以畫放大啲（例如 1:50、1:20）合格，縮細到 1:250 或 1:500 就唔合格，因為圖太細根本睇唔清牆厚、門闊同結構細節。",
      boRefs: ["§14", "§25"]
    },
    r14: {
      part: "3",
      title: "圖則須清楚及在適當的物料上繪製或複製",
      enTitle: "Plans must be clear and drawn or reproduced on suitable material",
      headings: {
        "(1)": "圖則要清晰；交紙本就要用耐久紙料",
        "(2)": "唔准用舊式鐵氰藍圖",
        "(3)": "其中一份要上顏色分清現有同新做工程"
      },
      entries: [
        ["(1)", "交去屋宇署批嘅圖則必須做到以下兩點："],
        ["(1)(a)", "圖則一定要畫得或者印得清清楚楚、容易睇明。"],
        ["(1)(b)", "如果係交紙本，要用合適而且耐用唔易爛嘅紙料印製，因為批出後要存檔備查幾十年。"],
        ["(2)", "工程繪圖唔可以用舊式容易甩色嘅鐵氰藍圖（Ferro-prussic prints，即以前嘅藍底白線曬圖）複製遞交。"],
        ["(3)", "每一套圖則都要有**最少一份著色副本（Coloured Plan）**，用唔同顏色清楚區分邊啲係現有工程、邊啲係新做工程，以及新工程裡面唔同部分；實務上一般跟屋宇署 PNAP ADM-9 規格上色，例如粉紅或洋紅代表擬建、黃色代表擬拆。"]
      ],
      english: [
        ["(1)", "A plan submitted to the Building Authority for approval must be drawn or reproduced—"],
        ["(1)(a)", "in a clear and intelligible manner; and"],
        ["(1)(b)", "if submitted in hard copy form—on a suitable and durable material."],
        ["(2)", "Engineering drawings shall not be reproduced, for submission to the Building Authority, on ferro-prussic prints."],
        ["(3)", "One copy of every plan shall be so coloured as to clearly differentiate existing work from new work and one part of any new work from the other parts thereof."]
      ],
      principle: "做 A&A 審圖點解屋宇署一定要交「著色圖（Coloured Plan）」？\n如果張黑白圖密密麻麻幾百條線，BD 審圖工程師同地盤管工根本分唔清邊幅牆要留低、邊條樑要打拆、邊截係新加鋼樑，極易拆錯主力結構！第 14(3) 條規定一套圖要有著色分界，再配合 PNAP ADM-9 統一色碼，令所有人一眼睇明邊度改、邊度留。",
      boRefs: ["§14", "§16"]
    },
    r15: {
      part: "3",
      title: "建築事務監督拒絕接受圖則的權力",
      enTitle: "Power of Building Authority to refuse to accept plans",
      headings: "同一地方唔可以有兩組或以上專業人士同時入則",
      entries: [
        ["(1)", "如果同一個處所（same premises）有 2 個或者以上嘅 AP、RSE 或者 RGE 各自交圖則上嚟，建築事務監督有權拒收。"]
      ],
      english: [
        ["(1)", "The Building Authority may refuse to accept plans from 2 or more authorized persons, registered structural engineers or registered geotechnical engineers, in respect of works at the same premises."]
      ],
      principle: "呢條係防止「鬧雙胞」！試諗下如果同一幢商場或者同一層寫字樓，業主同租客各自請唔同嘅 AP 同 RSE 入兩套互相打架嘅圖則（一邊話拆呢幅牆、一邊話要加柱），屋宇署同承建商根本無從跟從。\n所以同一處所一定要由同一隊委任嘅專業人士統籌入圖，如果真係有兩單唔同工程（例如地舖同樓上寫字樓），就要先劃清處所邊界或者協調返同一位 AP 遞交。",
      boRefs: ["§14", "§16"]
    },
    r16: {
      part: "3",
      title: "已廢除（建築工程圖則之特別規定）",
      enTitle: "(Repealed L.N. 241 of 1976)",
      headings: "已由 1976 年第 241 號法律公告廢除",
      entries: [["(1)", "原文註明第 16 條已經喺 1976 年廢除。"]],
      english: [["(1)", "(Repealed L.N. 241 of 1976)"]],
      principle: "已廢除條文，無現行規定。"
    },
    r17: {
      part: "3",
      title: "已廢除（舊穩定性或安全證明）",
      enTitle: "(Repealed L.N. 438 of 1990)",
      headings: "已由 1990 年第 438 號法律公告廢除",
      entries: [["(1)", "原文註明第 17 條已經喺 1990 年廢除。"]],
      english: [["(1)", "(Repealed L.N. 438 of 1990)"]],
      principle: "已廢除條文；現行修葺同改建加建（A&A）嘅穩定性證明規定已經統一放喺第 18 條（Form BA6）。"
    },
    r18: {
      part: "3",
      title: "穩定性證明書",
      enTitle: "Stability certificate",
      headings: {
        "(1)": "交 A&A 或修葺圖嗰陣要同時交 BA6",
        "(2)": "原樓要 RSE 起嘅話，BA6 要 RSE 簽＋AP 副署"
      },
      entries: [
        ["(1)", "如果工程屬於對現有樓宇進行修葺、改動或加建（A&A），負責畫圖嘅 AP 喺遞交 Form BA5 申請批准嗰陣，要**同時**向屋宇署交埋一份穩定性證明書 Form BA6。\n呢份證明書要確認兩件事：第一，佢已經實地檢查過幢樓；第二，佢認為幢樓承受得住呢啲修葺或 A&A 工程可能增加或者改變嘅荷載同應力。"],
        ["(2)", "如果嗰幢現有樓宇本身嘅建造方式係需要註冊結構工程師（RSE）服務嘅（例如一般多層鋼筋混凝土大廈），咁份穩定性證明書就要由 **RSE 簽名**，再由就呢單工程獲委任嘅 **AP 副署（Countersign）**。"]
      ],
      english: [
        ["(1)", "Where any building works consist of repairs, alterations or additions to any building, the authorized person who has prepared the plans in respect of such building works shall, at the time such plans are submitted to the Building Authority for his approval, send to the Building Authority a certificate, in the specified form, that he has inspected such building and that it is, in his opinion, capable of bearing the loads and stresses which may be increased or altered in any way by reason of such repairs, alterations or additions."],
        ["(2)", "Where such building has been constructed in such a manner as to require the services of a registered structural engineer such certificate shall be signed by the registered structural engineer and countersigned by the authorized person appointed in respect of the building works."]
      ],
      principle: "Form BA6 係 BD SE 審批 A&A 圖則每日必對嘅關鍵文件，考點主要有三個：\n① **唔可以後補，交圖嗰刻就要齊**：第 (1) 款寫明交圖申請批准嗰陣就要同時交埋（即係跟 Form BA5 一齊交），唔係等批咗圖開工前先補交。\n② **唔係普通行政紙，代表實地檢查過**：簽 BA6 等同向屋宇署擔保已經親自去現場睇過幢舊樓（唔係淨係睇舊圖文件），確認就算加咗新荷載或者改咗受力路徑，幢樓都依然穩陣。\n③ **一定要雙簽（RSE 簽＋AP 副署）**：只要幢大廈當年設計係需要 RSE（幾乎全港多層石屎樓、工廈、商廈都係），就算今次 A&A 好似好簡單，BA6 都唔可以淨係由 AP 自己簽，一定要 RSE 簽名加 AP 副署！",
      clausePrinciples: {
        "(1)": "實務上面屋宇署亦提醒過（見 ADF 討論）：就算改動只係地下開坑改排水渠，只要屬於樓宇嘅改動加建工程，交圖時一樣要交 BA6 證明唔會影響樓宇結構穩定性。",
        "(2)": "點解要 RSE 簽＋AP 副署兩個人簽？因為 RSE 負責結構計算同評估荷載應力，AP 負責整體建築協調（兩份簽名互鎖，避免各自推卸責任）。"
      },
      forms: [["BA6", "A&A 或修葺工程交 BA5 批圖時同步提交之結構穩定性證明書（RSE 簽、AP 副署）", "works"]],
      boRefs: ["§4", "§14", "§16"],
      quiz: [
        ["為一幢 20 層高鋼筋混凝土商業大廈做 A&A 改建，按 Cap. 123A 第 18 條交穩定性證明書 Form BA6 嘅正確時間同簽署人係？", "用 Form BA5 交圖申請批准嗰陣一齊交；由 RSE 簽名同由 AP 副署", "等批咗圖、準備開工申請 BA8 先交，只由 AP 自己簽名就得", "開工前 7 日由承建商連同 BA10 一齊簽交", "第 18(1) 條規定交圖申請批准嗰陣同時交；第 (2) 款規定只要原樓建造方式須 RSE 服務，BA6 就一定要由 RSE 簽名同由 AP 副署。", "(1)-(2)"]
      ]
    },
    r18A: {
      part: "3",
      title: "認可人士等發出的證明書須與圖則一併呈交",
      enTitle: "Certificate by authorized person, etc. to be submitted with plans",
      headings: "交圖時要簽埋「圖則係我製備兼合例」證明（併入 BA5）",
      entries: [
        ["(1)", "每次交建築工程或街道工程圖則去屋宇署申請批准，都要夾埋一份聲明證明（已經併入 Form BA5 入面），由負責畫圖或者監督指導畫圖嘅 AP、RSE 或者 RGE 簽名核證下面兩件事："],
        ["(1)(a)", "第一，呢套圖則係由佢本人製備，或者喺佢嘅監督同指示之下製備。"],
        ["(1)(b)", "第二，盡佢所知所信，呢套圖則喺各方面都符合《建築物條例》同相關規例。"]
      ],
      english: [
        ["(1)", "Where plans of any building works or street works are submitted to the Building Authority for his approval there shall be submitted, together with the plans, a certificate, which shall be in the specified form, by the authorized person, registered structural engineer or registered geotechnical engineer, as the case may be, who prepared the plans or under whose supervision the plans were prepared, that—"],
        ["(1)(a)", "the plans were prepared by him or under his supervision or direction; and"],
        ["(1)(b)", "to the best of his knowledge and belief the plans comply in all respects with the Ordinance and the regulations made thereunder."]
      ],
      principle: "點解 Form BA5 個全名咁長，叫「批圖申請兼製備圖則證明書」？因為屋宇署將第 29 條申請批准同第 18A 條合規聲明放埋同一張 BA5 表格！\n簽 BA5 唔係例行公事：如果專業人士交無睇過嘅外判圖，或者明知有嚴重違規（例如故意報細荷載、隱瞞現有結構改動）照簽話合例，除咗會面臨紀律研訊（BO §7），如果喺聲明作嚴重失實陳述仲可能觸犯 BO §40(2A)(c) 刑事罪（最高罰款 $1,000,000 及監禁 3 年）！",
      forms: [["BA5", "批圖申請兼製備圖則及合規證明書", "works"]],
      boRefs: ["§14", "§40"]
    },
    r19: {
      part: "3",
      title: "製備呈交建築事務監督的圖則的認可人士、註冊結構工程師或註冊岩土工程師如不再受聘須通知建築事務監督",
      enTitle: "Authorized person, registered structural engineer or registered geotechnical engineer who has prepared plans submitted to Building Authority to notify Building Authority if he ceases to be engaged",
      headings: "入咗圖但未批／未開工時唔再跟進，7 日內要通知 BD",
      entries: [
        ["(1)", "已經畫好建築或街道工程圖則並交咗去屋宇署審批嘅 AP、RSE 或者 RGE，如果因為任何原因唔再代表業主跟呢單工程，就要喺唔再受聘之後 **7 日內**，用書面通知建築事務監督佢已經唔再行事。"]
      ],
      english: [
        ["(1)", "Where an authorized person, registered structural engineer or registered geotechnical engineer who has prepared any plans or other details of any building works or street works, which have been submitted to the Building Authority for his approval, ceases, for any reason, to act on behalf of the person for whom such building works or street works are to be carried out, he shall, in writing, within 7 days thereof, notify the Building Authority that he has so ceased to act."]
      ],
      principle: "好多考生會問第 19 條同第 23(1) 條有咩分別，兩條都要 7 日內書面報 BD？\n• **第 19 條**：專管「設計／入則階段」——圖則交咗上 BD 審批，仲未到開工或者業主中途換顧問，「畫圖嗰位」唔再受聘時，7 日內通知 BD 撇清關係；\n• **第 23(1) 條**：管根據 BO §4(1) 正式委任落場嘅整個工程 AP／RSE／RGE 離任（通常交咗 Form BA4 之後）。\n實務上，兩者都係為咗令屋宇署即時知道「而家份圖／個地盤無咗主事人」，唔會出現掛羊頭賣狗肉繼續審圖或開工嘅真空期。",
      boRefs: ["§4", "§14"]
    },
    r20: {
      part: "3",
      title: "在建築工程或街道工程展開前向建築事務監督發出通知",
      enTitle: "Notification to Building Authority before commencement of building works or street works",
      headings: {
        "(1)": "開工最少 7 日前交 BA10（報承建商、開工日＋承諾書）",
        "(2)": "開工最少 7 日前交專業團隊 TCP 資料",
        "(3)": "開工最少 7 日前交承建商 TCP 資料"
      },
      entries: [
        ["(1)", "喺任何建築工程或者街道工程開工前**最少 7 日**，獲委任嘅 AP 一定要用 Form BA10 向建築事務監督交齊兩部分資料。\n第一部分係由 AP 簽名嘅通知書，寫明已經為工程委任邊間 RGBC、RSC 或 RMWC 承建商，同埋打算幾時開工；第二部分係由該註冊承建商簽名確認接受委任同開工日期，並且承諾會負起責任嚴格遵守《建築物條例》同相關規例。"],
        ["(2)", "如果工程按 BO §14A 及 §39A 規定需要備有監工計劃書，獲委任嘅 AP、RSE 或者 RGE 都要喺開工前**最少 7 日**，用書面通知屋宇署自己按第 37 條委任咗邊位適任技術人員（TCP），並交齊該名 TCP 嘅個人資料、資格同工作經驗。"],
        ["(3)", "同樣道理，如果工程需要監工計劃書，獲委任嘅 RGBC 或者 RSC 都要喺開工前**最少 7 日**，用書面通知屋宇署自己按第 41 條委任咗邊位 TCP，並交齊該名 TCP 嘅個人資料、資格同工作經驗。"]
      ],
      english: [
        ["(1)", "Not less than 7 days before the commencement of any building works or street works, the authorized person appointed in respect of the building works or street works shall, in the specified form, furnish to the Building Authority— (a) a notification, signed by the authorized person, of the appointment of the registered general building contractor, registered specialist contractor or registered minor works contractor in respect thereof and of the date upon which the building works or street works are to be commenced; and (b) an acceptance of such appointment, a confirmation of the date upon which the building works or street works are to be commenced and an undertaking of responsibility for strict compliance with the provisions of the Ordinance and regulations, signed by the registered general building contractor, registered specialist contractor or registered minor works contractor."],
        ["(2)", "Not less than 7 days before the commencement of any building works or street works, the authorized person, registered structural engineer or registered geotechnical engineer appointed in respect of the building works or street works shall, where a supervision plan is required— (a) notify the Building Authority in writing of the appointment of any technically competent person under regulation 37; and (b) provide the Building Authority with the personal particulars, qualifications and experience of the technically competent person."],
        ["(3)", "Not less than 7 days before the commencement of any building works or street works, the registered general building contractor or registered specialist contractor appointed in respect of the building works or street works shall, where a supervision plan is required— (a) notify the Building Authority in writing of the appointment of any technically competent person under regulation 41; and (b) provide the Building Authority with the personal particulars, qualifications and experience of the technically competent person."]
      ],
      principle: "好多地盤新手以為「攞到 BA5 批圖同 BA8 開工同意書，聽朝就可以開機動工」——錯！仲要過第 20 條呢一關：\n① **開工前最少 7 日交 BA10**：由 AP 同承建商雙簽，等屋宇署知邊間公司落場起樓、邊日開工，兼攞埋承建商嘅守法承諾書。\n② **雙線報齊 TCP 資料**：只要工程要交 SP 或 SPA 監工計劃書，專業團隊（AP／RSE／RGE 嗰邊）同承建商嗰邊各自派邊幾個 T1–T5 級 TCP 睇場，一樣要喺開工最少 7 日前報齊（拆樓另外仲有專用表格 BA20）。\n記住時序方向：第 20 條係「事前 ≥7 日」，唔係事後 7 日！",
      clausePrinciples: {
        "(1)": "Form BA10 係將承建商綁入法定責任網嘅入場券：一日未交妥 BA10，就算攞咗 BA8 開工同意都仲未算通知開工，亦無正式記錄邊間承建商負起施工責任。",
        "(2)": "專業團隊（AP／RSE／RGE）同承建商嘅監工鏈係獨立分開嘅，所以 TCP 都要分兩條線呈報（第 (2) 款報專業方 TCP，第 (3) 款報承建商 TCP），等屋宇署審核雙方人手同資歷有冇重疊或不足。"
      },
      forms: [
        ["BA10", "開工前最少 7 日提交：承建商委任通知、開工日期及承建商守法承諾書", "works"],
        ["SP / SPA", "監工計劃書：申報 AP/RSE/RGE 同承建商兩邊委任嘅 TCP 資料", "works"],
        ["BA20", "通知委任監督拆卸工程嘅適任技術人員（TCP）", "works"]
      ],
      boRefs: ["§9", "§14", "§14A", "§39A"],
      quiz: [
        ["業主已經攞齊 BA5 批圖同 BA8 開工同意。按照 Cap. 123A 第 20(1) 條，Form BA10 最遲要幾時交到去屋宇署？", "展開工程前最少 7 日", "開工之後 7 日內補交", "等完工申請 BA14 先一齊補交", "第 20(1) 條寫明要喺開工前「最少 7 日」交妥 BA10（包括 AP 通知、開工日期同承建商接受委任兼守法承諾）。", "(1)"]
      ]
    },
    r21: {
      part: "3",
      title: "已廢除（舊街道工程通知）",
      enTitle: "(Repealed L.N. 438 of 1990)",
      headings: "已由 1990 年第 438 號法律公告廢除",
      entries: [["(1)", "原文註明第 21 條已經喺 1990 年廢除，街道工程開工前通知而家統一由第 20 條管轄。"]],
      english: [["(1)", "(Repealed L.N. 438 of 1990)"]],
      principle: "已廢除條文；街道工程而家同建築工程一樣，跟第 20 條喺開工前最少 7 日交 Form BA10。"
    },
    r22: {
      part: "3",
      title: "更換認可人士、註冊結構工程師、註冊岩土工程師、註冊承建商等時須通知建築事務監督",
      enTitle: "Building Authority to be notified on change of authorized person, registered structural engineer, registered geotechnical engineer, registered contractor, etc.",
      headings: {
        "(1)": "換新 AP／RSE／RGE／RC 後 7 日內書面通知 BD",
        "(2)": "原本嗰位唔做嗰刻即刻「自動停工」",
        "(3)": "專業團隊換 TCP 7 日內要報",
        "(4)": "承建商換 TCP 7 日內要報",
        "(5)": "專業方 TCP 離任要即停嗰部分工程",
        "(6)": "承建商 TCP 離任要即停嗰部分工程",
        "(7)": "拆樓換重型機械操作員 7 日內要報"
      },
      entries: [
        ["(1)", "如果業主就單工程另外委任咗新嘅 AP、RSE、RGE、RGBC、RSC 或者 RMWC 接手，業主（委託做工程嘅人）要喺委任新人士之後 **7 日內**，書面通知建築事務監督新人個名（專業人士用 Form BA4，承建商用 Form BA10）。"],
        ["(2)", "施工期間如果原本委任咗嘅人唔能夠或者唔肯再做，無須等屋宇署出命令，法律即刻要求對應嘅工程**自動停工**，直到搵到新人接替並按第 (1) 款通知咗監督先可以再開工。\n停工範圍按角色劃分：如果離任嘅係 AP，全部工程都要停；如果係 RSE 離任，任何結構工程都要停；如果係 RGE 離任，任何岩土工程都要停；如果係 RGBC、RSC 或者 RMWC 離任，就停止由佢負責做嗰批建築或者街道工程。"],
        ["(3)", "專業團隊（AP、RSE 或 RGE）如果更換咗按第 37 條委任嘅 TCP，要喺更改後 **7 日內**書面通知監督，並交埋新 TCP 嘅個人資料、資格同經驗。"],
        ["(4)", "負責工程嘅 RGBC、RSC 或 RMWC 承建商如果更換咗按第 41 條委任嘅 TCP，同樣要喺更改後 **7 日內**書面通知監督，並交新 TCP 嘅資料、資格同經驗。"],
        ["(5)", "只要專業團隊按第 37 條委任嘅 TCP 終止受委任，有關嘅 AP、RSE 或 RGE 必須即刻停止**由嗰位 TCP 負責監督嗰部分工程**，直至委任到新 TCP 頂上。"],
        ["(6)", "同樣道理，只要承建商按第 41 條委任嘅 TCP 終止受委任，有關嘅 RGBC、RSC 或 RMWC 承建商必須即刻停止**由嗰位 TCP 負責監督嗰部分工程**，直至委任到新 TCP 頂上。"],
        ["(7)", "做拆卸工程嗰陣，如果有改動使用動力機械裝置或裝備嘅操作員，負責拆樓嘅 RSC 要喺更換後 **7 日內**書面通知監督，並交埋新操作員嘅個人詳情、資格同經驗。"]
      ],
      english: [
        ["(1)", "Where another authorized person, registered structural engineer, registered geotechnical engineer, registered general building contractor, registered specialist contractor or registered minor works contractor is appointed in respect of any building works or street works, the person for whom the building works or street works are being carried out shall, in writing, notify the Building Authority of the name of the person so appointed within 7 days of his appointment."],
        ["(2)", "Where an authorized person, registered structural engineer, registered geotechnical engineer, registered general building contractor, registered specialist contractor or registered minor works contractor has, during the carrying out of any such works, become unable or unwilling to act, in the case of an RSE, any structural work, in the case of an RGE, any geotechnical work, in the case of an AP, all works, and in the case of an RGBC, RSC or RMWC, the building works or street works for which he is appointed, shall cease until another person has been appointed and the Building Authority has been notified in accordance with paragraph (1)."],
        ["(3)", "The AP, RSE or RGE shall notify the Building Authority in writing of any change in the appointment of any TCP under regulation 37 within 7 days of the change and provide personal particulars, qualifications and experience."],
        ["(4)", "The RGBC, RSC or RMWC shall notify the Building Authority in writing of any change in the appointment of any TCP under regulation 41 within 7 days of the change and provide personal particulars, qualifications and experience."],
        ["(5)", "An AP, RSE or RGE is required to cease that part of the works, which in accordance with the supervision plan, is under the supervision of the TCP appointed under regulation 37, on the cessation of such appointment until a new TCP is appointed."],
        ["(6)", "An RGBC, RSC or RMWC is required to cease that part of the works, which in accordance with the supervision plan, is under the supervision of the TCP appointed under regulation 41, on the cessation of such appointment until a new TCP is appointed."],
        ["(7)", "Where there is any change of operator of any powered mechanical plant or equipment used in demolition works, the RSC shall notify the Building Authority in writing within 7 days of the change with the new operator's personal particulars, qualifications and experience."]
      ],
      principle: "BD 面試超高頻情境題：「起緊一幢新樓，做緊石屎上蓋同時地下砌緊磚牆，RSE 突然辭職，個地盤要唔要全盤停工？」\n用第 22(2) 條答得精準就即刻加分：\n• **AP 唔做** → 總指揮冇咗，**全地盤所有工程**即停；\n• **RSE 唔做** → 停**所有結構工程**（砌磚牆、抹灰等純非結構如果本身唔靠 RSE 監督就另計，但紮鐵倒石屎搭鋼架一定即停）；\n• **RGE 唔做** → 停**所有岩土工程**（例如 ELS 開挖、打樁、斜坡工程）；\n• **承建商唔做** → 停由佢接手嗰批工程；\n• **TCP 唔做**（見第 (5)、(6) 款）→ 停**由嗰位 TCP 負責睇住嗰部分工程**！\n記住：呢條係**法定自動停工**，唔係等屋宇署出 BO §23 停工令先停！而且換人後新委任要 7 日內通知 BD（BA4／BA10），卸任承建商仲要按第 24 條經 AP 交 BA11。",
      clausePrinciples: {
        "(2)": "點解停工範圍按角色畫得咁細？因為法例既要守住無人監督唔准開工嘅安全底線，又唔想因為一個專科人員離任就無辜拖死無關嘅其他非結構／非岩土工序——AP 管全局所以停全部，RSE／RGE 管專科所以停專科。",
        "(5)": "TCP 離任一樣要即停嗰一截工程，堵塞「有 AP／RSE 掛名但實際落場監工嘅 T1–T5 走咗佬照起樓」嘅安全漏洞（無論 T1–T5 邊一級 TCP 離任都觸發）。"
      },
      forms: [
        ["BA4", "通知委任接手嘅新 AP、RSE 或 RGE 兼確認接受委任", "works"],
        ["BA10", "通知委任接手嘅新註冊承建商同交守法承諾書", "works"],
        ["BA11", "卸任承建商交畀 AP 轉交 BD，通報離任同核證已經做妥嘅部分", "works"]
      ],
      boRefs: ["§4", "§9", "§23"],
      quiz: [
        ["地盤施工期間原任 RSE 終止受委任，按 Cap. 123A 第 22(2) 條應該即刻停止邊類工程？", "停止任何結構工程，直至請到新 RSE 並按第 (1) 款於 7 日內通知監督", "只有 AP 離任先要停工，RSE 離任照樣倒石屎之後再補搵人", "就算 RGE 仲喺度，所有岩土工程都要永久停晒", "第 22(2) 條按角色分工自動停工：AP 離任停全部工程；RSE 離任停任何結構工程；RGE 離任停任何岩土工程；RC 離任停佢負責嗰批工程。", "(2)"],
        ["監工計劃書入面由承建商按第 41 條委任嘅某位 TCP 離任，按第 22(4) 同 (6) 條應點做？", "即刻停止由嗰位 TCP 監督嗰部分工程直到請到新 TCP，並喺更換後 7 日內書面通知監督新 TCP 詳情", "承建商可以口頭叫另一個師傅頂住先，等完工交 BA14 先報", "唔使停工，只要由 AP 自己兼睇就得", "第 22(6) 條要求停止由該 TCP 監督嗰部分工程直到委任新 TCP；第 (4) 款要求更換後 7 日內書面通知監督並交新 TCP 資料、資格同經驗。", "(4)-(6)"]
      ]
    },
    r23: {
      part: "3",
      title: "須就委任等向建築事務監督提供的資料",
      enTitle: "Information to be supplied to Building Authority respecting appointments, etc.",
      headings: {
        "開頭段": "委任 AP／RSE／RGE 要交 BA4 通知兼確認接受",
        "(1)": "AP／RSE／RGE 唔再受委任，7 日內要書面報 BD",
        "(2)": "因病或離港搵同業暫代，7 日內要交 BA21"
      },
      entries: [
        ["開頭段", "當業主（委託做工程嘅人）按 BO 第 4(1) 條為工程委任 AP、RSE 或 RGE 嗰陣，就要用 Form BA4 呢份指明表格通知建築事務監督，入面仲要有埋嗰位 AP、RSE 或 RGE 確認接受委任嘅簽署聲明。"],
        ["(1)", "已經受委任嘅 AP、RSE 或 RGE，之後如果因為任何原因唔再受委任，就要喺離任後 **7 日內**，書面通知建築事務監督佢已經唔再獲委任。"],
        ["(2)", "如果受委任嘅 AP、RSE 或 RGE 因為生病或者唔喺香港，按 BO 第 4(2) 條提名另一位同類註冊人士喺嗰段期間代佢頂檔，就要喺作出提名後**唔遲過 7 日**，用 Form BA21 呢份指明表格通知建築事務監督，並夾埋暫代人士確認接受提名嘅聲明。"]
      ],
      english: [
        ["開頭段", "Where an authorized person, registered structural engineer or registered geotechnical engineer is appointed in respect of any building works or street works under section 4(1) of the Ordinance, the person for whom the building works or street works, as the case may be, are to be carried out shall furnish to the Building Authority in the specified form, a notice of the appointment and the confirmation by the authorized person, registered structural engineer or registered geotechnical engineer of his acceptance of the appointment."],
        ["(1)", "Where an authorized person, registered structural engineer or registered geotechnical engineer who has been appointed in respect of any building works or street works ceases, for any reason, to be so appointed, he shall, within 7 days thereof, notify the Building Authority in writing that he has so ceased to be appointed."],
        ["(2)", "Where an authorized person, registered structural engineer or registered geotechnical engineer so appointed has nominated another authorized person, registered structural engineer or registered geotechnical engineer to act in his stead under section 4(2) of the Ordinance, he shall, not later than 7 days thereafter, notify the Building Authority in the specified form of such nomination and shall include in the notice the confirmation by such other authorized person, registered structural engineer or registered geotechnical engineer of his acceptance of the nomination."]
      ],
      principle: "分清「正式換人」同「病假／離港暫代」兩套手續：\n• **正式換人（第 (1) 款 ＋ 第 22 條）**：舊人 7 日內書面報離任；業主請新人交新 BA4（7 日內報 BD）；中間冇接上會觸發第 22(2) 條**自動停工**。\n• **短期暫代（第 (2) 款 ＋ BO §4(2)）**：由**原任專業人士本人**提名另一位同類註冊人士（AP 代 AP、RSE 代 RSE）短期代做，唔當作終止委任，所以**唔會觸發停工**，只要 7 日內交 **Form BA21**（連暫代人簽署確認）就得。",
      clausePrinciples: {
        "(1)": "要求離任者本人親自書面報 BD，唔好純靠業主單方面通知，避免業主炒咗原任 RSE 之後拖住唔報、照樣偷偷施工。",
        "(2)": "短期去外地公幹或入醫院做手術，只要搵同級註冊同業簽 Form BA21 頂上，地盤就唔使因為第 22(2) 條停工。"
      },
      forms: [
        ["BA4", "業主通知委任 AP、RSE 或 RGE 兼附對方接受確認", "works"],
        ["BA21", "原任 AP／RSE／RGE 因病或離港 7 日內交表提名暫代兼附接受確認", "works"]
      ],
      boRefs: ["§4"]
    },
    r24: {
      part: "3",
      title: "不再獲委任的註冊承建商的責任",
      enTitle: "Duties of registered contractor who ceases to be appointed",
      headings: "承建商卸任後 7 日內交 BA11 畀 AP，並核證自己做到嗰截工程合例",
      entries: [
        ["(1)", "受委任做建築或街道工程嘅 RGBC、RSC 或 RMWC 如果因為任何原因唔再做落去，要喺卸任後 **7 日內**，交 Form BA11 畀單工程嘅 **AP**（等 AP 按第 38 條喺收到後 7 日內轉交屋宇署）。\n承建商喺 Form BA11 入面要做兩件事：第一，通知自己唔再獲委任；第二，簽名核證截至離場為止由佢做嘅工程，係符合《建築物條例》同規例規定。"]
      ],
      english: [
        ["(1)", "Where a registered general building contractor, registered specialist contractor or registered minor works contractor appointed in respect of building works or street works ceases, for any reason, to be so appointed, he shall, within 7 days thereof, deliver to the authorized person appointed in respect of the building works or street works for submission to the Building Authority in accordance with the provisions of regulation 38 notice, in the specified form, that he has so ceased to be appointed, and shall, in such form, certify that the building works or street works, as the case may be, carried out by him have been carried out in accordance with the provisions of the Ordinance and regulations."]
      ],
      principle: "點解卸任承建商交 BA11 係**「先交畀 AP、唔係自己直接交畀 BD」**？\n呢度配第 38 條形成雙重把關（兩棒「7 日＋7 日」）：\n① **劃清責任界線**：舊承建商 7 日內交 Form BA11 畀 AP，講明「我做到呢步為止嗰截都合規」，免得以後新承建商接手出問題嗰陣兩邊互相推卸（例如基礎由舊承建商打、上蓋由新承建商起）；\n② **確保 AP 即時知情同停工**：AP 係統籌人，收到 BA11 起 **7 日內**要按第 38 條轉交 BD，同時確保地盤落實第 22(2) 條停工，等業主搵到新承建商交新 BA10 先復工。",
      forms: [["BA11", "卸任承建商 7 日內交 AP 通知離任及核證已做部分（AP 依第 38 條再 7 日內轉交 BD）", "works"]],
      boRefs: ["§9"]
    },
    r25: {
      part: "3",
      title: "註冊承建商及認可人士須在建築工程完成時發出證明書",
      enTitle: "Certificate to be given by registered contractor and authorized person on completion of building works",
      headings: {
        "(1)": "第一棒：承建商完工 7 日內交證明書畀專業團隊",
        "(2)": "無另交 RSE／RGE 嘅工程：AP 完工 14 日內交上 BD",
        "(3)": "涉及 RSE／RGE 嘅工程：7 日＋7 日接力交上 BD",
        "(4)": "拆卸工程：AP／RSE／RGE 完工 14 日內直接交 BD"
      },
      entries: [
        ["(1)", "任何建築工程一完工，負責嘅 RGBC、RSC 或 RMWC 承建商要喺 **7 日內**簽妥指明表格（視乎工程有冇產生新建築物而用 Form BA12/13，或者 BA14/14C），證明新樓係按條例、規例同已批准圖則起好（或工程已經合規做完），並喺嗰 **7 日內**將表格交畀單工程嘅 AP、RSE 或者 RGE。"],
        ["(2)", "除拆卸工程外，如果表格無交去 RSE 或 RGE 嗰度，AP 要喺建築工程完工後 **14 日內**，喺承建商交嚟嗰張表上面再核證兩件事：工程已經按條例、規例同已批准圖則做妥，同埋佢認為幢新樓或者該項工程喺**結構上安全**，然後喺同一 14 日限期內交去屋宇署。"],
        ["(3)", "除拆卸工程外，如果承建商將張表交咗畀 RSE 或 RGE，該位 **RSE 或 RGE** 要喺收到表格後 **7 日內**核證工程已經按條例、規例同已批准圖則做好，並確認喺結構上或者岩土方面安全，然後交畀 AP。\n**AP** 收到 RSE 或 RGE 份證明之後，要喺 **7 日內**交埋上屋宇署。"],
        ["(4)", "如果係**拆卸工程**，獲委任嘅 AP、RSE 同 RGE 要喺拆樓完工後 **14 日內**，交 Form BA14A（或精簡程序 BA14B）上屋宇署，核證以下三件事："],
        ["(4)(a)", "第一，要核證拆卸工程已經完全按照批准圖則做完。"],
        ["(4)(b)", "第二，要核證仲留喺地盤嘅任何構築物或者樓宇，喺結構上係安全嘅。"],
        ["(4)(c)", "第三，要核證受拆樓影響嘅任何土地或者街道，依然有足夠安全度（Adequate Margin of Safety）。"]
      ],
      english: [
        ["(1)", "Within 7 days of the completion of any building works (including building works resulting in a new building), the RGBC, RSC and RMWC appointed in respect thereof shall, in the form specified for building works resulting in a new building or not so resulting, certify that the new building has been erected or such building works carried out in accordance with the Ordinance, regulations and approved plans, and shall, within the said 7 days, deliver such certificate to the AP, RSE or RGE."],
        ["(2)", "Within 14 days of the completion of any building works, other than demolition works, the AP shall, in the form delivered to him under paragraph (1), certify that the new building or such building works are in his opinion structurally safe and carried out in accordance with the Ordinance, regulations and approved plans, and shall, within the said 14 days, send such certificate to the Building Authority."],
        ["(3)", "Where the form specified is delivered to the RSE or RGE under paragraph (1), the RSE or RGE shall within 7 days of the receipt thereof certify that the building works have been carried out in accordance with the Ordinance, regulations and approved plans and are in his opinion structurally or geotechnically (as the case may be) safe, and shall deliver such certificate to the AP who shall within 7 days of the receipt thereof send the same to the Building Authority."],
        ["(4)", "Within 14 days of the completion of any demolition works, the AP, RSE and RGE appointed in respect thereof shall, in the form specified for demolition works, certify to the Building Authority that—"],
        ["(4)(a)", "the demolition works have been completed in accordance with the approved plans;"],
        ["(4)(b)", "any structure or building remaining on the site is, in his opinion, structurally safe; and"],
        ["(4)(c)", "any land or street affected by the demolition works has an adequate margin of safety."]
      ],
      principle: "第 25 條係成部 Cap. 123A 最核心嘅「完工接力鏈」，考場最鍾意問三個問題：\n① **點解有 7 日 + 7 日 + 7 日接力？**\n承建商（RC）做完工程 7 日內交表。如果無 RSE／RGE 參與，AP 由完工計 14 日內核證交上 BD；如果有 RSE 或 RGE，就變成接力賽：RC 7 日內交 RSE／RGE → RSE／RGE 收到後 7 日內核證結構或岩土安全交 AP → AP 收到後 7 日內核證交 BD。\n② **新樓 BA13／BA12 同 A&A BA14 點揀？**\n只要結果產生咗 BO 第 2(1) 條講嘅「新建築物」（New Building），就交 BA13（申請 OP 入伙紙）或 BA12（申請 TOP 臨時入伙紙），跟住先會觸發 BO §21(7)/(8) 屋宇署 14 日批證時鐘；唔產生新樓嘅 A&A 用 BA14（或精簡程序 BA14C）。\n③ **拆樓 BA14A 要保三樣嘢**：唔係拆平就交功課，第 (4) 款要同時確認地盤內仲有嘅結構（例如保留嘅護土牆、地下室）安全，同埋隔籬地／馬路無因為拆樓卸荷而失穩。",
      clausePrinciples: {
        "(1)": "第一棒一定係落手起樓嘅承建商簽名交證，確認現場施工跟足條例、規例同已批圖則，唔可以由 AP 跳過承建商自己交。",
        "(3)": "要注意「7 日」嘅起計點：RSE／RGE 嗰 7 日係由「收到承建商份表嗰日」起計；AP 嗰 7 日係由「收到 RSE／RGE 份表嗰日」起計，而唔係一齊由完工嗰日開始倒數。",
        "(4)": "拆卸工程特別容易留低安全手尾（例如半拆危牆，或者拆走臨時支撐後斜坡同鄰樓受力改變），所以第 (4)(b) 同 (c) 段專登要求 AP、RSE 同 RGE 一齊向 BD 擔保剩餘結構同鄰地安全。"
      },
      forms: [
        ["BA13", "新建築物完工證明兼申請入伙紙（OP）", "works"],
        ["BA12", "臨時建築或新建築物局部完工證明兼申請臨時入伙紙（TOP）", "works"],
        ["BA14 / BA14C", "唔產生新建築物嘅工程或街道工程完工證明（一般／精簡）", "works"],
        ["BA14A / BA14B", "拆卸工程完工證明（一般／精簡程序）", "works"]
      ],
      boRefs: ["§2", "§4", "§9", "§21"],
      quiz: [
        ["涉及 RSE 監督嘅樓宇結構工程完工後，按 Cap. 123A 第 25(1) 同 (3) 條，由承建商到交上屋宇署嘅法定傳遞時間線係？", "RC 完工後 7 日內交證畀 RSE → RSE 收到後 7 日內核證結構安全交 AP → AP 收到後 7 日內交上 BD", "RC、RSE 同 AP 各自喺完工日起計 30 日內分開寄去 BD", "只須 AP 喺完工後 28 日內核證，唔使 RSE 或 RC 簽名", "第 25(1) 條要求 RC 7 日內交表；第 (3) 款要求 RSE／RGE 收到後 7 日內核證結構／岩土安全交 AP，AP 收到後 7 日內交 BD。", "(1)-(3)"],
        ["一幢舊樓拆完之後，按 Cap. 123A 第 25(4) 條，AP、RSE 同 RGE 喺 14 日內要向 BD 核證邊三件事？", "已按批圖完成拆樓、留喺地盤任何剩餘構築物結構安全、受影響任何土地或街道有足夠安全度", "只須證明廢料已經運走晒，唔使理鄰地或者馬路安全度", "只要交水務監督供水證明書就當拆完", "第 25(4)(a)–(c) 條列齊呢三大核證要求（對應表格 BA14A／BA14B），確保唔會留低危牆或者令鄰地失穩。", "(4)"]
      ]
    },
    r25A: {
      part: "3",
      title: "供水證明書",
      enTitle: "Certificates as to supply of water",
      headings: {
        "(1)": "新樓裝有廁所等便溺設備要交永久供水證",
        "(2)": "新樓裝有洗手盆／淋浴設備同樣要交供水證",
        "(3)": "水務監督收到申請後 10 日內要發證"
      },
      entries: [
        ["(1)", "如果新建樓宇按 Cap. 123I 裝有水廁、尿廁等便溺污水設備，AP 喺按第 25(2) 條交 Form BA13 完工證明書嗰陣，要一併交埋永久供水證明書。\n一般情況下，要交**水務監督**按 Cap. 123I 第 10A 條發出嘅證明書，證明已經由水務設施接駁永久供水；如果經建築事務監督批准改由地盤水井或者其他水源供水，就改由 AP 按第 10A 條出證明書。"],
        ["(2)", "如果新建樓宇按 Cap. 123I 裝有廢水設備或者淋浴設備，同樣要喺交 BA13 嗰陣一併夾附水務監督（或獲准例外下由 AP）發出嘅永久供水證明書。"],
        ["(3)", "水務監督收到書面申請之後，必須喺 **10 日內**發出呢條規定嘅供水證明書（實務上即水務署簽發嘅「水紙」／完工接駁證明）。"]
      ],
      english: [
        ["(1)", "On the completion of any new building in which any water closet fitment, slop sink or urinal has been provided in accordance with Cap. 123I, the AP shall send to the Building Authority together with the certificate referred to in regulation 25(2)— (a) a certificate by the water authority of permanent connexion of water supply under regulation 10A of Cap. 123I; or (b)-(c) AP's certificate where well or other source is permitted."],
        ["(2)", "On the completion of any new building in which any waste fitment or shower has been provided in accordance with Cap. 123I, the AP shall send together with the regulation 25(2) certificate a like water supply certificate."],
        ["(3)", "The water authority shall issue a certificate required under this regulation within 10 days of receiving an application in writing therefor."]
      ],
      principle: "點解新樓起好晒石屎裝好玻璃，無「水紙」一樣攞唔到入伙紙（OP）？\n就係因為 BO §21(6)(e) 授權屋宇署喺規例規定嘅供水仲未妥善接駁時，拒發 OP 或 TOP！而嗰條規例正正就係 Cap. 123A 第 25A 條聯同 Cap. 123I 第 10A 條。水務署出證有 10 日法定時限，AP 攞齊水紙同按 BO §21(6)(d) 取得嘅消防處證明先好連 BA13 遞上 BD。",
      forms: [["BA13", "申請新樓 OP 時須一併附交第 25A 條永久供水證明書", "works"]],
      boRefs: ["§21"],
      otherRegRefs: ["cap123i"]
    },
    r26: {
      part: "3",
      title: "註冊承建商及認可人士須在街道工程完成時發出證明書",
      enTitle: "Certificate to be given by registered contractor and authorized person on completion of street works",
      headings: {
        "(1)": "RC 街道工程完工 7 日內交證明畀 AP",
        "(2)": "AP 街道工程完工 14 日內交證明畀 BD"
      },
      entries: [
        ["(1)", "負責私家街道或屋苑通路工程嘅 RGBC 或 RSC，要喺街道工程做完後 **7 日內**，用 Form BA14 證明工程係跟足《建築物條例》同規例去做，並喺嗰 7 日內將張表交畀工程嘅 AP。"],
        ["(2)", "負責嗰單街道工程嘅 AP 要喺工程做完後 **14 日內**，喺承建商交嚟嗰張 BA14 上面核證工程係按照建築事務監督批准嘅圖則做好，並喺同一 14 日限期內交上屋宇署。"]
      ],
      english: [
        ["(1)", "Within 7 days of the completion of any street works, the RGBC or RSC appointed in respect thereof shall, in the specified form, certify that such works have been carried out in accordance with the provisions of the Ordinance and regulations and shall, within the said 7 days, deliver such certificate to the AP."],
        ["(2)", "Within 14 days of the completion of any street works, the AP appointed in respect thereof shall, in the specified form delivered to him under paragraph (1), certify that such works have been carried out in accordance with the plans approved in respect thereof by the Building Authority and shall, within the said 14 days, send such certificate to the Building Authority."]
      ],
      principle: "屋苑項目入面新起嘅私家街道或者屋苑通路做完一樣要交 Form BA14 核證！\n仲要記得配合 BO §21(6)(b) 一齊睇：如果屋苑大樓本身起好晒，但條必需經過嘅新私家街／通路仲未做完交 BA14 過關，屋宇署一樣有權唔批新樓嘅入伙紙！",
      forms: [["BA14", "街道工程完工證明書（RC 7 日交 AP；AP 14 日內交 BD）", "works"]],
      boRefs: ["§2", "§21", "§29"],
      otherRegRefs: ["cap123g"]
    },
    r27: {
      part: "3",
      title: "已廢除（舊通知送達）",
      enTitle: "(Repealed L.N. 438 of 1990)",
      headings: "已由 1990 年第 438 號法律公告廢除",
      entries: [["(1)", "原文註明第 27 條已經喺 1990 年廢除，通知同命令點樣送達已經統一寫喺《建築物條例》第 35 條。"]],
      english: [["(1)", "(Repealed L.N. 438 of 1990)"]],
      principle: "已廢除條文；送達通知同命令嘅規則去返主條例 BO 第 35 條睇。",
      boRefs: ["§35"]
    },
    r28: {
      part: "3",
      title: "就緊急工程聘用的認可人士、註冊結構工程師、註冊岩土工程師及註冊承建商須發出證明書",
      enTitle: "Certificate to be given by authorized person, registered structural engineer, registered geotechnical engineer and registered contractor engaged in respect of emergency work",
      headings: "緊急搶修受聘後 48 小時內要喺 BA7 確認",
      entries: [
        ["(1)", "遇到緊急事故要做搶修工程（BO §19），所有受聘負責監督嘅 AP、RSE、RGE，以及落手施工嘅 RGBC、RSC、RMWC，都要喺受聘後 **48 小時內**，喺 Form BA7 上面確認自己已經接咗呢單緊急工程。"]
      ],
      english: [
        ["(1)", "Every authorized person, registered structural engineer and registered geotechnical engineer engaged to supervise, and registered general building contractor, registered specialist contractor and registered minor works contractor engaged to carry out, any work of emergency shall, within 48 hours thereof, certify, on the form specified for the purposes of section 19 of the Ordinance, that he has been so engaged."]
      ],
      principle: "遇上 BO §19 講嘅緊急工程時，通報係兩條腿並行嘅機制：\n遇到山泥傾瀉、外牆或者護土牆就快冧落街等急事，法例准業主先落手搶險唔使等 BA8 開工同意，但同時要做到：\n① 業主或負責人士要按 BO §19(1)(b) 盡快交 Form BA7 通知屋宇署做咗咩緊急工程同原因；\n② 所有受聘睇場監督或者落手搶修嘅 AP／RSE／RGE 同承建商，必須喺 **48 小時內**按本條喺 Form BA7 簽名確認自己接手負責，之後仲要喺緊急情況完結後 14 日內向 BD 報備同補交圖則。",
      forms: [["BA7", "緊急工程報備，以及受聘 AP／RSE／RGE／RC 於 48 小時內核證受聘", "works"]],
      boRefs: ["§19"],
      quiz: [
        ["暴雨之後護土牆有即時倒塌危險，業主按 BO §19 展開緊急搶險。根據 Cap. 123A 第 28 條，受聘監督或施工嘅 AP、RSE、RGE 同註冊承建商幾耐內要喺 BA7 核證受聘？", "受聘後 48 小時內", "7 日內", "14 日內", "第 28 條規定所有就緊急工程受聘監督或施工嘅專業人士同承建商都要喺受聘後 48 小時內喺 Form BA7 核證。", "(1)"]
      ]
    },
    r29: {
      part: "4",
      title: "要求批准的申請",
      enTitle: "Application for approval",
      headings: {
        "(1)": "一般批圖申請要用 Form BA5",
        "(1A)": "交圖要一併交訂明費用",
        "(2)": "唔同類圖則一般可以分開逐批交",
        "(3)": "欠資料被拒之後補交，當作一項新申請"
      },
      entries: [
        ["(1)", "除咗第 33 條講嘅已開工工程改圖加建之外，申請批准建築工程或者街道工程圖則，都要用 Form BA5 遞交，並夾埋規例要交嘅文件（例如第 18 條嘅 Form BA6、第 18A 條嘅合規聲明、第 8 或第 9 條嘅計算書）。"],
        ["(1A)", "建築事務監督有權就呢份批圖申請收取訂明費用（見第 42 條第 7 及 7A 項）。"],
        ["(2)", "受第 11A 條半山區地基同平整圖必須一併呈交嘅規則規限之外，第 8 或第 9 條要求嘅任何一份或者幾份圖則（例如先交打樁地基圖、幾個月後再交上蓋結構圖），都可以分開逐次申請批准。"],
        ["(3)", "如果屋宇署之前因為圖則唔夠資料而按 BO §16(1)(i) 或 §16(2)(f) 拒批，之後你補交資料或者再入圖，法例會**當作你重新提出一份新申請**，唔會影響第 30(3) 條重新起計審批限期。"]
      ],
      english: [
        ["(1)", "Save as provided in regulation 33, application for approval of plans of building works or street works shall be made in the specified form and shall be accompanied by such documents as are required under these regulations."],
        ["(1A)", "The Building Authority may charge the prescribed fee in respect of the application."],
        ["(2)", "Subject to regulation 11A, any one or more of such plans may be submitted for approval separately."],
        ["(3)", "Without prejudice to regulation 30(3), the submission of further particulars or other plans consequent upon the refusal of the Building Authority to give his approval under section 16(1)(i) or (2)(f) of the Ordinance shall be deemed to be a fresh application for approval of the plans so refused."]
      ],
      principle: "實際起大廈點解成日「打樁圖先交、地庫 ELS 跟住交、上蓋結構圖過半年先交」？就係靠第 29(2) 條容許分階段入圖批核（唯獨半山第 1 號地區要跟第 11A 條地基連平整圖一齊交）。\n至於第 (3) 款亦好實際：如果入則因為缺料被 BD 按 BO §16(1)(i) 拒批，你補料再交嗰日就係「新申請」，重新按第 30(3) 條計 30 日或者 60 日審批時限，唔會繼續扣舊申請剩低嘅日數。",
      forms: [["BA5", "申請批准建築工程或街道工程圖則", "works"]],
      boRefs: ["§14", "§15", "§16"]
    },
    r30: {
      part: "4",
      title: "圖則的批准",
      enTitle: "Approval of plans",
      headings: {
        "(1)": "點樣先算屋宇署正式批咗圖？",
        "(1A)": "批好蓋印嘅圖要交返畀 AP／RSE／RGE",
        "(2)": "可以分開只批其中幾張圖",
        "(3)": "BO §15 視為批准期限（60 日／60 日／30 日）",
        "(4)": "BD 認為係重大修訂要 30 日內通知"
      },
      entries: [
        ["(1)", "屋宇署正式批准交嚟嘅圖則，必須做齊下面兩件事先算數："],
        ["(1)(a)", "第一，要向申請人送達書面批准通知。"],
        ["(1)(b)", "第二，要喺圖則上面蓋印、簽名同寫上日期，但結構計算書同岩土計算書除外（計算書本身唔會蓋批准印）。"],
        ["(1A)", "已經按第 (1)(b) 段蓋印簽妥批准嘅圖則，要退回或者提供畀有關嘅 AP、RSE 或 RGE。"],
        ["(2)", "只要申請人要求，建築事務監督可以只針對交上嚟嘅其中一份或者幾份圖則分開批出。"],
        ["(3)", "按 BO §15，如果屋宇署過咗限期都無發書面信拒批，法律就當批圖申請已經通過，唔同情況嘅限期如下："],
        ["(3)(a)", "**第一次交去批**嘅圖則，審批期限係由交圖嗰日起計 **60 日**。"],
        ["(3)(b)", "以前交過、今次改到極大範圍以致建築事務監督認為屬於**重大修訂（Major Revision）**而再交嘅圖則，審批期限係由最後交圖嗰日起計 **60 日**。"],
        ["(3)(c)", "其他情況再交嘅圖則，即係一般執漏重交（Resubmission）或者輕微修改，審批期限係由最後交圖嗰日起計 **30 日**。"],
        ["(4)", "如果建築事務監督認為再交嘅圖則構成重大修訂，必須喺最後交圖嗰日起計**唔遲過 30 日內**，書面通知獲委任嘅 AP、RSE 或 RGE。如果 30 日內無出聲話係 Major Revision，就即刻當一般重交跟 30 日限期計，唔可以過期先補話係 60 日。"]
      ],
      english: [
        ["(1)", "The approval by the Building Authority of a plan submitted to the Building Authority is to be signified by—"],
        ["(1)(a)", "a notice in writing served on the person applying for the approval; and"],
        ["(1)(b)", "the stamping, signing and dating of the plan (other than structural calculations or geotechnical calculations)."],
        ["(1A)", "A plan the approval of which is signified in accordance with paragraph (1)(b) must be returned or made available to the AP, RSE or RGE concerned."],
        ["(2)", "The Building Authority may, upon application, give his approval to any one or more of the plans submitted to him."],
        ["(3)", "For the purposes of section 15 of the Ordinance, the period after which the Building Authority shall be deemed to have given his approval of plans submitted to him shall be—"],
        ["(3)(a)", "in the case of plans submitted for the first time, 60 days from the date of submission;"],
        ["(3)(b)", "in the case of plans submitted again that have been so extensively revised as to constitute a major revision, 60 days from the date on which the plans were last submitted;"],
        ["(3)(c)", "in the case of any other plans submitted again, 30 days from the date on which the plans were last submitted."],
        ["(4)", "If the Building Authority is of the opinion that plans submitted again have been so extensively revised as to constitute a major revision, he shall notify the appointed AP, RSE or RGE accordingly, not later than 30 days from the date on which the plans were last submitted."]
      ],
      principle: "做 BD SE 每日都要盯緊嘅「審圖法定死線（Statutory Clock）」就喺第 30(3)–(4) 條！記住三個實務關鍵：\n① **點解 BD 唔會喺計數簿蓋批准印？** 第 (1)(b) 款括號寫明「結構計算書同岩土計算書除外」。屋宇署只會喺繪圖圖則（Plans）上面蓋批准印同簽名；計數紙錯漏責任永遠跟返簽名交圖嘅 RSE／RGE。\n② **60 日 vs 30 日紅線**：新圖 60 日；一般重交（Resubmission）只有 **30 日**！就算份重交圖真係改到面目全非屬於 Major Revision（原本有 60 日審批期兼要收 Major Revision 費），Case Officer 都必須喺收圖起計 **30 日內**發信通知 AP／RSE／RGE，過咗第 30 日先諗起就太遲，會觸發 BO §15 視為批准！\n③ 至於點判斷算唔算 Major Revision，通常要睇結構系統、主樑柱布局、荷載路徑或者地盤用途／面積係咪有大幅度改動（詳見 PNAP ADM-19 及 ADM-14）。",
      clausePrinciples: {
        "(1)": "只寄一封話「OK」嘅電郵唔算完成第 (1) 款；一定要同時發書面批准通知，同埋喺批出嘅圖則上蓋印、簽名同寫上日期（電子呈交 ESH 下就以系統電子蓋印簽署文本提供返畀專業人士）。",
        "(3)": "呢個 60／60／30 日只係屋宇署經 Form BA5 審核圖則嘅期限；批完圖之後再交 Form BA8 申請開工同意，限期另計第 32(3) 條嘅 28 日！",
        "(4)": "為咗防止部門第 58 日先突然同申請人講「其實你份圖算 Major Revision 所以唔計 30 日」，第 (4) 款強制要求 BD 必須喺 30 日內通知（呢點亦連住第 42 條第 7A 項收取 Major Revision 費用）。"
      },
      boRefs: ["§14", "§15", "§16"],
      quiz: [
        ["以前被拒批或需要修改嘅圖則再交去屋宇署，BD 認為改動太大屬於 Major Revision（重大修訂）。按 Cap. 123A 第 30(3)–(4) 條，BD 有幾多日審批？", "有 60 日審批期，但監督必須喺最後交圖日起計唔遲過 30 日內通知 AP／RSE／RGE 屬於重大修訂", "自動有 90 日審批期，唔使事先通知任何專業人士", "所有重交一律只有 28 日，無例外", "第 30(3)(b) 條畀重大修訂 60 日審批期，但第 (4) 款規定一定要喺 30 日內通知獲委任嘅 AP、RSE 或 RGE。", "(3)-(4)"]
      ]
    },
    r31: {
      part: "4",
      title: "要求同意展開工程的申請",
      enTitle: "Application for consent to commence",
      headings: {
        "(1)": "用 Form BA8／BA8A 申請開工同意",
        "(2)": "申請拆樓開工一定要附埋機械操作員資歷"
      },
      entries: [
        ["(1)", "除咗第 (2) 款對拆樓嘅額外規定之外，圖則獲批之後想申請建築事務監督同意開工，要用 Form BA8 呢份指明表格交申請；如果符合特定條件想將申請批准同開工同意一齊搞，可以用 Form BA8A。"],
        ["(2)", "申請同意展開任何**拆卸工程**嗰陣，一定要交齊將會喺地盤操作動力機械裝置或裝備（例如吊上樓面拆樓嘅挖泥機、破碎機）嘅操作員個人詳情、資格同經驗。"]
      ],
      english: [
        ["(1)", "Subject to paragraph (2), any application for the consent of the Building Authority for the commencement of any building works or street works shown on any approved plans shall be made in the specified form."],
        ["(2)", "The application for the consent of the Building Authority for the commencement of any demolition works must be accompanied by the personal particulars, qualifications and experience of the operators of any powered mechanical plant or equipment proposed to be used in the demolition works."]
      ],
      principle: "攞開工同意（Consent）一定要以「已經有批准圖則」做基礎，除咗符合 PNAP APP-97 / ADM-23 指定簡單項目可用 Form BA8A 同步審批。\n拆舊樓特別容易發生重型機器操作失誤壓穿樓板或者撞冧隔離牆嘅意外（見第 8(4)(d) 條機械運作安全報告），所以第 31(2) 條強制規定交 BA8 攞拆樓開工紙嗰陣就要交齊機械操作員資格同經驗（日後中途換人一樣要按第 22(7) 條 7 日內報 BD）。",
      forms: [
        ["BA8", "申請同意展開經批准圖則嘅建築工程或街道工程", "works"],
        ["BA8A", "符合條件時同時申請批准圖則及展開建築工程同意", "works"]
      ],
      boRefs: ["§14", "§16", "§17"],
      otherRegRefs: ["cap123c"]
    },
    r32: {
      part: "4",
      title: "同意展開工程",
      enTitle: "Consent to commencement",
      headings: {
        "(1)": "開工同意要用書面通知發出",
        "(2)": "可以分階段只批其中一部分工程開工",
        "(3)": "BO §15 視為同意開工期限：28 日"
      },
      entries: [
        ["(1)", "建築事務監督同意展開建築工程或者街道工程，必須向申請人送達書面通知先算數。"],
        ["(2)", "就算全幢樓嘅圖則都批晒，建築事務監督亦可以只批准當中**某一部分工程**開工，即係分階段開工同意（例如先批試樁、再批地庫、最後批上蓋）。"],
        ["(3)", "按 BO §15，過咗限期未發書面拒絕就當作已批開工同意嘅期限係 **28 日**，但呢條同時受 BO §14A 監工計劃書規定同 §16(3) 前置條件限制。"]
      ],
      english: [
        ["(1)", "The consent of the Building Authority to the commencement of any building works or street works shall be signified by notice in writing served on the person applying therefor."],
        ["(2)", "The Building Authority may give his consent to the commencement of any part of any building works the plans of which have been approved."],
        ["(3)", "The period referred to in section 15 of the Ordinance in connexion with consent being deemed to have been given shall be 28 days."]
      ],
      principle: "第 32 條要記清一個數字同兩個經典陷阱：\n• **數字**：申請審批新圖或大改係 60 日、一般重交係 30 日，但**審核開工同意一律係 28 日**！\n• **陷阱 1（BO §14A 監工計劃書紅線）**：如果呢單工程法例要交監工計劃書而申請人交 BA8 嗰陣仲未交妥，BO §14A(1) 明文阻止「視為同意」生效——就算屋宇署 28 日無覆，都**唔可以**當作獲批開工！\n• **陷阱 2（分階段同意範圍）**：第 (2) 款准 BD 分截批開工同意。攞到「第一階段打樁開工同意」唔代表可以順手開挖地庫或者起上蓋；未攞到涵蓋嗰一截嘅同意就搶閘動工，一樣可觸犯 BO §40(1AA)！",
      clausePrinciples: {
        "(2)": "大型地盤好少一張 Form BA8 批晒全盤開工，通常因為地基未完、ELS 監測基準未定好或者地契條件未清，所以會用第 (2) 款分階段批出同意，控制高風險工序順序進行。",
        "(3)": "呢個 28 日同時要過齊 BO §14A（交齊監工計劃書）同 §16(3)（已批圖則無過兩年、交妥規定文件同費用、履行晒開工前條件）；任何一項未過，BD 都有權拒批。"
      },
      forms: [["BA8 / BA8A", "申請開工同意（28 日法定處理期限）", "works"]],
      boRefs: ["§14", "§14A", "§15", "§16", "§17"]
    },
    r32A: {
      part: "4",
      title: "已廢除（舊地基特別同意）",
      enTitle: "(Repealed L.N. 233 of 1982)",
      headings: "已由 1982 年第 233 號法律公告廢除",
      entries: [["(1)", "原文註明第 32A 條已經喺 1982 年廢除。"]],
      english: [["(1)", "(Repealed L.N. 233 of 1982)"]],
      principle: "已廢除條文。"
    },
    r33: {
      part: "4",
      title: "建築工程及街道工程的改動或加建",
      enTitle: "Alterations or additions to building works and street works",
      headings: {
        "(1)": "已經獲批開工嘅工程要改圖，交改圖連原同意書",
        "(1A)": "要交訂明費用",
        "(2)": "BO §15 適用，28 日內視為批圖兼同意",
        "(3)": "批咗之後會蓋印加落原有同意書清單"
      },
      entries: [
        ["(1)", "如果一單工程已經攞咗開工同意，施工中途想改設計或者加建部分，就要書面向建築事務監督申請，並附上兩樣文件：第一，畫清楚改動或加建內容嘅新圖則；第二，原本按第 32(1) 條發畀你嗰份開工同意通知書。"],
        ["(1A)", "建築事務監督可以就呢個申請收取訂明費用（見第 42 條第 7 及 7A 項）。"],
        ["(2)", "呢類申請適用 BO 第 15 條，如果屋宇署無書面拒絕，**28 日內**就會視為同時批出修改圖則同同意展開修改部分。"],
        ["(3)", "建築事務監督批准改圖並同意開工嗰陣，會分兩步辦理：首先按第 30 條喺新改動圖則上面蓋印、簽名同寫日期，然後再將新改動圖則加埋落原本張開工同意通知書嘅圖則清單入面。"]
      ],
      english: [
        ["(1)", "Where it is desired to alter or add to any building works or street works for the commencement of which consent has been given, application shall be made in writing to the Building Authority and shall be accompanied by— (a) plans showing the alterations or additions; and (b) the notice of consent given under regulation 32(1) in respect of such building works or street works."],
        ["(1A)", "The Building Authority may charge the prescribed fee in respect of the application."],
        ["(2)", "The provisions of section 15 of the Ordinance shall apply to such an application, and the period within which consent is to be deemed to have been given shall be 28 days."],
        ["(3)", "Where the Building Authority approves plans submitted under this regulation and gives his consent to the commencement of the building works or street works shown thereon, he shall signify his approval and consent— (a) on the plans submitted in the manner prescribed by regulation 30; and (b) by adding such plans to the list of plans in the notice of consent."]
      ],
      principle: "地盤邊起邊改設計係常事（例如改地庫牆厚、調一調主力樑位置），呢條就係處理已批開工工程設計修訂嘅正式途徑，日常會用 Form BA5 或 BA8A 提交申請。\n點解第 (2) 款行 **28 日**唔係 60 日？因為當局將「批改動圖」同「將新圖加落原有開工同意書」兩步合一，快批快上馬。當然，如果改動範圍大到構成「重大修訂（Major Revision）」，一樣要跟第 30 同第 42 條核對時限同收費。",
      forms: [["BA5 / BA8A", "申請修改已獲同意展開嘅工程圖則，並納入原有開工同意清單", "works"]],
      boRefs: ["§14", "§15"]
    },
    r34: {
      part: "4",
      title: "同意恢復暫停的工程",
      enTitle: "Consent to the resumption of suspended work",
      headings: "停工滿 3 個月恢復同意時，喺原同意書上面批註",
      entries: [
        ["(1)", "如果攞咗開工同意後 3 個月都無開工，或者開咗工但停頓咗 3 個月，原本個同意按 BO 第 20 條會自動失效。當建築事務監督之後按 Form BA9 批准續期恢復，就會喺原本張開工同意通知書上面加寫續期批註。"]
      ],
      english: [
        ["(1)", "Where under the provisions of section 20 of the Ordinance the Building Authority renews his consent for the commencement of any building works or street works he shall endorse a note of such renewal on the notice of consent relating to the building works or street works."]
      ],
      principle: "對應 BO §20：攞到 BA8 開工紙後如果擺足 3 個月未動工，或者地盤中途停工滿 3 個月，張開工紙就依法自動撤銷！想復工唔可以「偷偷開機」，一定要交 **Form BA9** 連同原本份開工同意書申請恢復同意，等 BD 按第 34 條喺原紙批註返生效先開得工。",
      forms: [["BA9", "附上原本開工同意通知書，申請恢復已失效嘅開工同意", "works"]],
      boRefs: ["§20"]
    },
    r35: {
      part: "5",
      title: "本部所施加的職責對本條例或其他規例所施加的任何其他職責並無損害",
      enTitle: "Duties imposed by this Part not to prejudice any other duties imposed by Ordinance or other regulations",
      headings: "Part 5 監工職責係額外加上去，唔會減輕原有法定義務",
      entries: [
        ["(1)", "第 5 部（第 36 至 41 條）寫明嘅地盤監工同交圖職責係額外加上去嘅，唔會取代或者減輕 AP、RSE、RGE 同 RGBC、RSC、RMWC 喺 BO §4(3)、§9(5)–(6) 同 Cap. 123C 拆樓規定等《建築物條例》同其他規例下面嘅原有責任。"]
      ],
      english: [
        ["(1)", "The duties imposed, by the regulations in this Part, upon an authorized person, registered structural engineer, registered geotechnical engineer, registered general building contractor, registered specialist contractor or registered minor works contractor appointed in respect of building works or street works shall be without prejudice to any duties imposed upon such authorized person, registered structural engineer, registered geotechnical engineer, registered general building contractor, registered specialist contractor or registered minor works contractor by any other provision of the Ordinance or regulations made thereunder."]
      ],
      principle: "做齊 Part 5（例如派齊 TCP 駐場、保存監工紀錄 12 個月）唔等於甩晒身！如果地盤發現原本已經批准嘅圖則有錯，照起會違例，專業人士依然要按 BO §4(3)(b) 即刻通報 BD；做拆樓亦要繼續跟足 Cap. 123C 防護要求。主條例同其他規例嘅責任係全部一齊生效，唔會互相抵銷。",
      boRefs: ["§4", "§9"]
    },
    r36: {
      part: "5",
      title: "認可人士向註冊承建商提供建築工程或街道工程圖則文本的職責",
      enTitle: "Duty of authorized person to supply copy of plans of building works or street works to registered contractor",
      headings: {
        "(1)": "AP 要將蓋印批圖同監工計劃書交畀承建商",
        "(2)": "就算結構／岩土圖由 RSE／RGE 畫，AP 都要確保交到承建商手"
      },
      entries: [
        ["(1)", "獲委任嘅 AP 必須將兩樣文件交一套畀負責施工嘅 RGBC、RSC 或 RMWC 承建商：第一，每一份由屋宇署按第 30 條蓋印、簽名同寫上日期嘅**正式已批准圖則**副本；第二，如單工程備有監工計劃書，亦要交妥監工計劃書副本。"],
        ["(2)", "如果結構詳圖或岩土詳圖係由 RSE 或 RGE 製備並獲批，統籌人 AP 一樣有法定責任**確保**呢啲已批准圖則副本交到承建商手上。"]
      ],
      english: [
        ["(1)", "The authorized person appointed in respect of any building works or street works shall supply to the RGBC, RSC and RMWC appointed in respect thereof a copy, stamped, signed and dated, in accordance with regulation 30, by the Building Authority, of every plan approved by the Building Authority and a copy of any supervision plan in respect of the building works or street works."],
        ["(2)", "Where the structural details or geotechnical details have been prepared by an RSE or an RGE and approved by the Building Authority it shall be the responsibility of the authorized person to ensure that the RGBC, RSC and RMWC are supplied with a copy thereof."]
      ],
      principle: "點解地盤成日講「唔可以用未蓋印嘅 For Construction 草圖當批准圖開工」？\n第 36 條規定 AP 一定要畀「BD 按第 30 條正式蓋印簽妥日期」嘅圖則連監工計劃書畀承建商，承建商先可以跟第 40 條長擺喺地盤照圖開工！\n留意第 (2) 款係面試小細節：就算打樁圖同結構圖係 RSE 畫、ELS 圖係 RGE 畫，統籌者 AP 喺法律上一樣有責確保承建商真係收到晒呢批已批准圖則，唔可以話「結構圖唔關我事」。",
      boRefs: ["§4", "§39A"]
    },
    r37: {
      part: "5",
      title: "認可人士、註冊結構工程師或註冊岩土工程師的職責",
      enTitle: "Duty of authorized person, registered structural engineer or registered geotechnical engineer",
      headings: {
        "(1)": "AP 對整體工程做定期監督",
        "(2)": "RSE／RGE 對結構／岩土工程做定期監督",
        "(3)": "專業團隊各自按監工計劃書委任 TCP",
        "(4)": "屋宇署有權拒絕或者踢走唔合格嘅 TCP"
      },
      entries: [
        ["(1)", "獲委任嘅 AP 要作出所需嘅**定期監督（Periodical Supervision）**同實地檢查，確保整體建築或街道工程**大體上符合（in general accordance with）**《建築物條例》、規例、已批准圖則、屋宇署發出嘅任何命令或批文條件，以及如項目需要備有嘅監工計劃書。"],
        ["(2)", "獲委任嘅 RSE 或 RGE 要作出所需嘅定期監督同檢查，確保結構工程或者岩土工程**大體上符合**條例、規例、已批准圖則、屋宇署嘅命令或條件，以及如項目需要備有嘅監工計劃書。"],
        ["(3)", "如果工程規定要備有監工計劃書，AP、RSE 同 RGE 要各自喺每個地盤委任足夠數量嘅**適任技術人員（TCP）**，跟足計劃書要求落場監督。"],
        ["(4)", "如果建築事務監督唔信納獲委任 TCP 嘅資歷或者經驗足以勝任工作，有權**拒絕或者撤銷**呢項 TCP 委任。"]
      ],
      english: [
        ["(1)", "The authorized person appointed in respect of any building works or street works shall give such periodical supervision and make such inspections as may be necessary to ensure that the building works or street works are being carried out in general accordance with the provisions of the Ordinance and regulations, the plans approved in respect thereof by the Building Authority, the supervision plan (if required) and any order made or condition imposed by the Building Authority."],
        ["(2)", "The registered structural engineer or registered geotechnical engineer appointed in respect of any building works or street works shall give such periodical supervision and make such inspections as may be necessary to ensure that the structural works or geotechnical works, as the case may be, are being carried out in general accordance with the provisions of the Ordinance and regulations, the plans approved in respect thereof by the Building Authority, the supervision plan (if required) and any order made or condition imposed by the Building Authority."],
        ["(3)", "Where a supervision plan is required, the AP, the RSE and the RGE are each required to appoint such number of technically competent persons as appropriate to give such supervision as may be required under the supervision plan on each site where the building works or street works are being carried out."],
        ["(4)", "The Building Authority has the power to reject or revoke the appointment of any person as a technically competent person appointed under paragraph (3) if he is not satisfied that the person has the qualifications or experience required to carry out his duties."]
      ],
      principle: "BD SE 面試最經典必考對比題：第 37 條（AP／RSE／RGE）同第 41 條（承建商）嘅法定監工責任有咩唔同？\n① **監督密度**：專業團隊做 **定期監督（Periodical Supervision）**；承建商做 **持續監督（Continuous Supervision）**。\n② **合規字眼**：第 37 條寫 **in general accordance with（大體上符合）**；第 41 條寫 **in accordance with（嚴格按照）**！因為 AP／RSE／RGE 唔可能自己 24 小時企喺地盤望住每個工人紮每條鐵，佢哋係靠委任自己條線嘅 TCP（T3／T4／T5）巡查，加埋自己喺關鍵工序（Hold Points，例如驗鋼筋、打樁終止標準、預應力張拉、ELS 拆撐）親臨視察把關。\n③ **BD 踢人權（第 (4) 款）**：如果巡地盤發現個 TCP 係「掛名」或者經驗唔夠，BD 可以即場撤銷佢嘅 TCP 委任，從而觸發第 22(5) 條停咗嗰截工程！",
      clausePrinciples: {
        "(1)": "AP 負責宏觀協調同建築／走火／排水／無障礙等整體合規，亦要跟足監工計劃書同批圖附帶條件去監督。",
        "(2)": "RSE 同 RGE 專門對結構同岩土工程作定期監督——注意面試答法：「定期監督」唔等於唔落場，重要結構關鍵位同地盤異常必須親自去睇，並監督自己委任嘅 T4／T5 TCP。",
        "(3)": "《監工計劃書技術備忘錄》及《地盤監督作業守則》會按工程類別同風險（Site / Building Works Complexity），定明 AP／RSE／RGE 嗰邊要派幾多個邊幾級（T1–T5）TCP 駐場或定期巡視。"
      },
      forms: [["SP / Form A / B / C", "監工計劃書下 TCP 委任、特定工序檢查紀錄同不合格矯正報告", "works"]],
      boRefs: ["§4", "§14A", "§39A"],
      quiz: [
        ["比較 Cap. 123A 第 37 條（AP／RSE／RGE）同第 41 條（註冊承建商）嘅法定監工字眼，邊個講法最準？", "AP／RSE／RGE 要做定期監督確保「大體上符合（in general accordance with）」；RC 要做持續監督確保嚴格「按照（in accordance with）」", "兩者法律字眼一模一樣，全部要由 RSE 24 小時駐場", "只要委任咗 TCP，AP／RSE／RGE 就完全甩身唔使再檢查", "第 37(1)–(2) 條寫 Periodical Supervision 及 in general accordance with；第 41(1) 條要求承建商 Continuous Supervision 及 in accordance with。", "(1)-(3)"]
      ]
    },
    r38: {
      part: "5",
      title: "認可人士或註冊結構工程師將第 24 條所指的通知呈交建築事務監督的職責",
      enTitle: "Duty of authorized person or registered structural engineer to submit to Building Authority notice under regulation 24",
      headings: "AP 收到卸任承建商 BA11 後，7 日內要轉交 BD",
      entries: [
        ["(1)", "工程嘅認可人士（AP）收到卸任承建商按第 24 條交嚟嘅 Form BA11 之後，一定要喺 **7 日內**將份 BA11 轉交建築事務監督。\n留意條文英文標題沿用以前寫法提「AP or RSE」，但現行正文已經指明係由 AP 負責轉交。"]
      ],
      english: [
        ["(1)", "The authorized person appointed in respect of any building works or street works shall submit to the Building Authority, within 7 days of his receipt thereof, any notice to the Building Authority delivered to him under regulation 24."]
      ],
      principle: "呢條正正接住第 24 條形成兩棒「7 日＋7 日」交接：\n• 承建商卸任起 **7 日內**交 Form BA11 畀 AP（Reg. 24）；\n• AP 收到 BA11 起 **7 日內**轉交 BD（Reg. 38）。\n咁設計可以防止承建商偷偷離場或者 AP 收埋張表拖延，亦令 BD 第一時間知道地盤已經觸發第 22(2) 條停工。",
      forms: [["BA11", "AP 收到卸任承建商嘅 BA11 後 7 日內轉交屋宇署", "works"]],
      boRefs: ["§4", "§9"]
    },
    r39: {
      part: "5",
      title: "在建築工程或街道工程完成後進行額外檢查的費用",
      enTitle: "Fees in respect of additional inspection upon completion of building works or street works",
      headings: "因為違例或者錯資料要 BD 再巡查，每次可收 $2,420",
      entries: [
        ["(1)", "建築工程或街道工程做完交咗完工通知之後，如果建築事務監督因為發現有違例情況或者交咗唔正確資料，覺得有需要再去現場檢查多過一次，就有權向獲委任嘅 AP、RSE 或 RGE 收取訂明嘅額外檢查費（按第 42 條第 8 項現時係每次 **$2,420**）。"]
      ],
      english: [
        ["(1)", "Where, on the completion of any building works or street works, more than one inspection thereof is, in the opinion of the Building Authority, necessary by reason of any contravention of the provisions of the Ordinance or regulations or by any incorrect information, the authorized person, registered structural engineer or registered geotechnical engineer appointed in respect thereof may be required to pay the prescribed fee in respect of every such additional inspection."]
      ],
      principle: "屋宇署人員嚟做完工／入伙檢查（OP Inspection）嗰陣，如果現場同已批准圖則唔對辦（例如未裝好欄杆、走火門闊度唔夠、或者交上嚟嘅完工報告資料錯晒）要部門改期再嚟「翻睇」，唔係免費無限次重約——BD 有權用第 39 條配第 42 條第 8 項向專業人士逐次收 **$2,420**！",
      boRefs: ["§21"]
    },
    r40: {
      part: "5",
      title: "註冊承建商在地盤備存經批准圖則及監工計劃書的職責",
      enTitle: "Duty of registered contractor to keep approved plans and supervision plans on site",
      headings: "地盤一定要長期擺晒全套已批圖則同監工計劃書畀 BD 查",
      entries: [
        ["(1)", "獲委任嘅 RGBC、RSC 同 RMWC 承建商，一定要喺工程**地盤入面長期備存** AP、RSE 或 RGE 按第 36 條交畀佢嘅所有已批准圖則同監工計劃書，而且只要建築事務監督要求睇，就要即場攞出嚟畀監督查閱。"]
      ],
      english: [
        ["(1)", "The RGBC, RSC and RMWC appointed in respect of building works shall keep on the site of the building works or street works, and shall produce to the Building Authority at such times as he requires, all plans and supervision plans of the building works or street works supplied to him, in accordance with the provisions of regulation 36, by the AP, RSE or RGE appointed in respect thereof."]
      ],
      principle: "屋宇署突擊巡查地盤（Site Audit）第一件睇嘅嘢！去到地盤一定要搵到「BD 正式蓋印批准圖則（Approved Plans）」同「監工計劃書（Supervision Plan）」。\n唔好以為放喺寫字樓總部或者只睇施工草圖就算——現場攞唔出，點核對今日紮緊嗰條鐵係咪跟足批圖去做？擺喺公司寫字樓係唔算合規，一樣違反第 40 條。",
      boRefs: ["§9", "§22", "§39A"]
    },
    r41: {
      part: "5",
      title: "註冊承建商監督的職責",
      enTitle: "Duty of registered contractor to supervise",
      headings: {
        "(1)": "施工期間要做持續監督（Continuous Supervision）",
        "(2)": "承建商按監工計劃書委任自己條線 TCP",
        "(3)": "屋宇署有權拒絕或者撤銷承建商嘅 TCP",
        "(4)": "要記低監工活動同資料紀錄",
        "(5)": "屋宇署任何合理時間都可以查紀錄",
        "(6)": "交最後完工證後仲要保留紀錄最少 12 個月"
      },
      entries: [
        ["(1)", "獲委任嘅 RGBC、RSC 同 RMWC 承建商喺成個施工期間，必須給予**持續監督（Continuous Supervision）**，確保工程係**嚴格按照（in accordance with）**《建築物條例》、規例、已批准圖則、監督發出嘅命令或條件，以及如項目需要備有嘅監工計劃書進行。"],
        ["(2)", "如果工程規定要備有監工計劃書，按 BO §9 或 §9AA 獲委任嘅註冊承建商，要喺每個地盤委任適當數量嘅適任技術人員（TCP），負責計劃書要求承建商嗰邊做嘅監督工作。"],
        ["(3)", "如果建築事務監督唔信納承建商委任嘅 TCP 資歷或經驗足夠，有權拒絕或者撤銷嗰項委任。"],
        ["(4)", "註冊承建商必須好好備存關乎地盤工程監督活動同資料嘅紀錄（即係日常監工日誌、檢查表、不合格報告等）。"],
        ["(5)", "建築事務監督喺任何合理時間，都有權查閱承建商按第 (4) 款備存嘅監工紀錄同資料。"],
        ["(6)", "承建商交咗地盤工程嘅**最後階段完工證明書**之後，仲要將呢啲監工紀錄同資料**保留最少 12 個月**。"]
      ],
      english: [
        ["(1)", "The RGBC, RSC and RMWC appointed in respect of any building works or street works shall, during the carrying out thereof, give continuous supervision thereto to ensure that the building works or street works, as the case may be, are carried out in accordance with the provisions of the Ordinance and regulations, the plans approved in respect thereof by the Building Authority, any order made or condition imposed by the Building Authority and (if required) the supervision plan."],
        ["(2)", "Where a supervision plan is required, the RGBC, RSC and RMWC appointed under section 9 or 9AA of the Ordinance are each required to appoint such number of technically competent persons as appropriate to give such supervision as may be required under the supervision plan on each site where the building works or street works are being carried out."],
        ["(3)", "The Building Authority has the power to reject or revoke the appointment of any person as a technically competent person appointed under paragraph (2) if he is not satisfied that the person has the qualifications or experience required to carry out his duties."],
        ["(4)", "A RGBC, RSC and RMWC are required to keep records of activities and information relevant to the supervision of the building works or street works of any site for which they are appointed."],
        ["(5)", "The Building Authority may inspect the records and information required to be kept under paragraph (4) at any reasonable time."],
        ["(6)", "A RGBC, RSC and RMWC are required to retain the records and information required to be kept under paragraph (4) for at least 12 months after the submission of the certificate on completion of the final stage of the building works or street works of the site."]
      ],
      principle: "第 41 條係承建商駐場監督嘅「天條」：\n① **點樣先算持續監督？** 承建商係真正落手落腳施工嗰位，法例要求佢全天候睇實工人、物料、臨時撐架同工序，通常透過獲授權簽署人（AS）同 T1–T5 級 TCP（例如管工、安全及質量工程師）駐場做到，確保「嚴格按照（in accordance with）」已批准圖則施工——同第 37 條專業人士「大體上符合」明顯唔同。\n② **紀錄唔可以交完 BA13／BA14 就即刻碎紙！** 第 (6) 款強制承建商由交「最後階段完工證明」起計，將全部地盤監工紀錄保留最少 **12 個月**，方便大廈入伙頭一年萬一發現漏水、沉降或者結構問題時，屋宇署隨時可以翻查施工現場係咪真係有簽檢驗紀錄，唔可以「事後補簽」。",
      clausePrinciples: {
        "(1)": "留意字眼無咗「general」：承建商直接受僱施工，責任比專業人士更嚴，不能用「抽樣睇過大概似」做藉口。",
        "(4)": "單有地盤「人喺度」但無紀錄，BD 查場一樣過唔到第 (4) 同 (5) 款——地盤管理誌同檢查表（例如 Form A / B / C）係證明有做持續監督嘅法定證據。",
        "(6)": "就算成個地盤拆咗臨時寫字樓（Site Office）清場走人，12 個月保留期未滿之前，承建商都要喺總部留返齊全紙本或電子紀錄畀 BD 隨時查閱。"
      },
      forms: [["SP / Form A / B / C", "承建商 TCP 監工計劃及活動／不合格矯正紀錄", "works"]],
      boRefs: ["§9", "§9AA", "§14A", "§22", "§39A"]
    },
    r42: {
      part: "6",
      title: "費用",
      enTitle: "Fees",
      headings: {
        "第 1 項": "AP／RSE／RGE 入冊、續期同復名費",
        "第 1A 項": "註冊檢驗人員（RI）入冊、續期同復名費",
        "第 2 及 4A 項": "註冊承建商註冊、續期、復名同加代表費",
        "第 7 及 7A 項": "審批圖則收費（新樓按面積；無樓面／A&A 按 A1 圖計；重交免費）",
        "第 8 及 9 項": "額外完工檢查（$2,420）同排水測試（$925）",
        "第 10 至 12 項": "查閱樓宇紀錄同攞副本／核證副本收費"
      },
      entries: [
        ["第 1 項", "AP、RSE 同 RGE 專業名冊收費如下：申請列入每份名單或名冊收 **$6,200**，獲批後正式入冊收 **$485**，每 5 年申請續留名冊收 **$1,350**，除名後申請恢復登記收 **$210**。"],
        ["第 1A 項", "註冊檢驗人員（RI）名冊收費如下：經 BO §3(7AA) 免推薦途徑申請收 **$990**，一般經面試申請收 **$4,400**。獲批入冊 5 年收 **$1,580**，續留 5 年收 **$1,240**，而申請復名 5 年則收 **$1,550**。"],
        ["第 2 及 4A 項", "RGBC 同 RSC 承建商名冊收費如下：首次申請註冊基本費為 **$7,030**（包個人申請人或首位獲授權代表；每加多一名代表另加 **$5,800**），入冊 3 年收 **$1,460**，每 3 年續期收 **$2,460**，除名後復名收 **$1,220 加 $1,460**。\n另外，註冊期間如果想申請批准新增或更換 TD／AS，每名代表收 **$6,100**。"],
        ["第 7 及 7A 項", "按第 6(2)、29 同 33 條審批圖則嘅收費分兩級。屬第 7 項嘅一般重交或者修訂圖則，收費為**免費**。\n屬第 7A(a) 項嘅新建樓宇新圖或重大修訂按樓面面積分級計價：新工業樓 20,000 m² 或以下每 100 m² 收 **$2,740**（最低 **$10,400**），超過 20,000 m² 每 100 m² 收 **$2,200**（最低 **$547,100**）；新非工業樓 10,000 m² 或以下每 100 m² 收 **$4,340**（最低 **$10,350**），超過 10,000 m² 每 100 m² 收 **$3,480**（最低 **$434,400**）；至於變電站、貯油裝置、油站或碼頭等唔計總樓面面積嘅構築物，就按每張 **841 mm × 594 mm**（不足一張亦作一張計）收 **$14,200**。\n屬第 7A(b) 項、唔會產生新建築物嘅 A&A 新圖或重大修訂，同樣按每張 **841 mm × 594 mm** 或不足一張收 **$14,200**。"],
        ["第 8 及 9 項", "額外巡查同測試收費包括兩項：按第 39 條進行嘅額外完工檢查每次收 **$2,420**（由 AP、RSE 或 RGE 繳付），而按 Cap. 123I 第 73(5) 條進行嘅排水額外測試每次收 **$925**（由 RGBC 或 RSC 繳付）。"],
        ["第 10 至 12 項", "按 BO §36G 查閱同複印樓宇檔案紀錄收費如下：第 12 項現場查閱同一檔案編號紀錄，紙本收 **$80**、微縮菲林收 **$58**、電子紀錄收 **$36**。\n第 11 項索取普通副本，視乎格式同之前有冇查閱過，文件收 **$1.4 至 $38**、圖則收 **$24 至 $135**；第 10 項索取經核證真確副本，文件收 **$8.0 至 $45**、圖則收 **$42 至 $155**。"]
      ],
      english: [
        ["第 1 項", "AP / RSE / RGE fees: application $6,200 per list/register; inclusion $485; 5-year retention $1,350; restoration $210."],
        ["第 1A 項", "RI fees: application under BO s.3(7AA) $990; other application $4,400; 5-year inclusion $1,580; 5-year retention $1,240; 5-year restoration $1,550."],
        ["第 2 及 4A 項", "RGBC / RSC fees: basic registration application $7,030 (+ $5,800 each additional person); 3-year entry $1,460; 3-year renewal $2,460; restoration $1,220 + $1,460; approval of additional/replacement appointed person (TD/AS) $6,100 each."],
        ["第 7 及 7A 項", "Item 7: Resubmission/revision under reg. 6(2), 29 or 33 — Free. Item 7A: New building new/major revision plans charged by GFA tiers (industrial ≤20,000 m² $2,740/100m² min $10,400; >20,000 m² $2,200/100m² min $547,100; non-industrial ≤10,000 m² $4,340/100m² min $10,350; >10,000 m² $3,480/100m² min $434,400); non-GFA structures & A&A new/major revision plans $14,200 per 841 mm x 594 mm plan unit."],
        ["第 8 及 9 項", "Item 8 (Reg. 39 additional inspection): $2,420. Item 9 (Cap. 123I reg. 73(5) further drainage test): $925."],
        ["第 10 至 12 項", "BO s.36G building record inspection ($80 paper / $58 microfilm / $36 electronic), copies ($1.4–$38 docs / $24–$135 plans) and certified copies ($8.0–$45 docs / $42–$155 plans)."]
      ],
      principle: "做 SE 唔使死記全部碎銀碼，但一定要識背後三個設計邏輯：\n① **5 年 vs 3 年續牌周期**：專業人士（AP／RSE／RGE／RI）係 **5 年一續**；承建商（RGBC／RSC）風險高啲、人員變動多，係 **3 年一續**。\n② **點解 A&A 同特別構築物要逐張 A1 圖（841 mm × 594 mm）計 $14,200？** 因為改裝商場一幅牆或者起一個無總樓面面積嘅變電站／大型招牌（Signboard）結構架，根本無 GFA 可以計價，所以畫幾多張 A1 圖紙直接決定審圖費（仲令唔少顧問學識精簡排圖、唔好分太碎交圖）。\n③ **一般重交唔收錢，大改先再收費**：第 7 項定咗一般修正重交免費，但一旦踩入第 30(4) 條「Major Revision」，就會按第 7A 項重新收過整筆圖則費。",
      clausePrinciples: {
        "第 7 及 7A 項": "留意第 7A 項入面「新工業樓」同「新非工業樓」分界：非工業樓（住宅、寫字樓、商場）收費明顯貴過工業樓（例如 $4,340 vs $2,740），而且各有最低消費額；至於無樓面面積計算嘅設施或者一般 A&A 就統一每張 A1（不足一張亦當一張計）收 $14,200。"
      },
      boRefs: ["§3", "§8B", "§8C", "§8D", "§29", "§33", "§36G"]
    },
    r43: {
      part: "6",
      title: "已廢除（表格）",
      enTitle: "(Repealed L.N. 347 of 1993)",
      headings: "已由 1993 年第 347 號法律公告廢除",
      entries: [["(1)", "原文註明第 43 條同以前嘅表格附表已經喺 1993 年廢除。由嗰時開始，所有 BA 法定表格改由建築事務監督按 BO 第 22(4) 條喺憲報同屋宇署網頁指明，唔再寫死喺規例入面。"]],
      english: [["(1)", "(Repealed L.N. 347 of 1993)"]],
      principle: "好多同事揭勻整部 Cap. 123A 都搵唔到「Form BA5、BA10、BA14」呢啲編號，就係因為 1993 年廢除咗第 43 條同附表，改由屋宇署署長按 **BO §22(4)** 靈活更新表格格式同電子呈交系統（ESH）版本，唔使改一欄表格都交去立法會修例。",
      boRefs: ["§22"]
    },
    r44: {
      part: "7",
      title: "製備圖則的認可人士、註冊結構工程師或註冊岩土工程師向建築事務監督提供他所要求的資料的職責",
      enTitle: "Duty of authorized person, registered structural engineer or registered geotechnical engineer who has prepared plans to supply to Building Authority such information as he may require",
      headings: "畫圖嘅 AP／RSE／RGE 要按要求補交資料",
      entries: [
        ["(1)", "交咗建築或者街道工程圖則上去審批之後，負責畫圖嘅 AP、RSE 或者 RGE 必須應建築事務監督要求，提供監督就嗰套圖則或者圖上工程所需嘅資料。"]
      ],
      english: [
        ["(1)", "Every authorized person, registered structural engineer or registered geotechnical engineer who has prepared any plans which have been submitted to the Building Authority for his approval shall supply to the Building Authority such information as he may require with regard to such plans or to the building works or street works shown thereon."]
      ],
      principle: "BD 審圖工程師平時發 Query Letter（審圖查詢信）叫顧問解釋荷載傳遞路徑、結構假設或者施工順序，法理基礎就係呢條再加 BO §16(1)(i)。如果專業人士唔配合提供所需資料，BD 就可以依法拒絕批准圖則。",
      boRefs: ["§16"]
    },
    r45: {
      part: "7",
      title: "認可人士、註冊結構工程師、註冊岩土工程師、註冊檢驗人員、註冊承建商等就更改營業地址須通知建築事務監督的職責",
      enTitle: "Duty of authorized person, registered structural engineer, registered geotechnical engineer, registered inspector, registered contractor, etc. to notify Building Authority of change of business address",
      headings: "轉咗寫字樓地址，14 日內要報 BD（用 BA24 等）",
      entries: [
        ["(1)", "所有註冊名冊入面嘅 AP、RSE、RGE、RI、RGBC、RSC 同 RMWC，只要自己營業地址有改動，就一定要喺改地址後 **14 日內**用指明表格通知建築事務監督；專業人士用 **Form BA24**，承建商就交各自名冊嘅更新表格。"]
      ],
      english: [
        ["(1)", "Every authorized person, registered structural engineer, registered geotechnical engineer, registered inspector, registered general building contractor, registered specialist contractor and registered minor works contractor shall notify the Building Authority in the specified form of any change in the address at which he carries on business, within 14 days thereof."]
      ],
      principle: "點解改個辦公室地址都要立法限 14 日報備？\n因為 BO §35(1)(b) 規定，屋宇署將掛號信寄去名冊登記嘅「最後為人所知嘅營業地址」，就當作已經正式送達法定命令、停工令或者紀律研訊通知！保持地址最新，先唔會走漏重要法律文件而無辜錯失回應期。",
      forms: [["BA24", "AP／RSE／RGE／RI 更改營業地址或聯絡資料通知書（14 日內）", "professionals"]],
      boRefs: ["§3", "§8A", "§35"]
    },
    r46: {
      part: "7",
      title: "建築事務監督在某些情況下要求新圖則的權力",
      enTitle: "Power of Building Authority to require new plans in certain cases",
      headings: "改動過太多次之後，BD 可要求交全套竣工新圖（Record Plans）",
      entries: [
        ["(1)", "如果一幢建築物原本設計喺施工期間改過好多次，而且啲改動都反映喺分開交上嚟批嘅修訂圖則上面，建築事務監督有權要求交一套完整嘅新圖則，清楚顯示幢樓**最終實際建成嘅狀況**；實務上即係按 PNAP APP-13 提交竣工紀錄圖則。"]
      ],
      english: [
        ["(1)", "Where several alterations have been made to the original design of a building and such alterations have been shown on amended plans submitted to the Building Authority for his approval, the Building Authority may require new plans to be delivered to him showing the building as it has been completed."]
      ],
      principle: "起一幢大型商住項目，施工兩三年內經第 33 條交過十幾廿次修訂圖（Amended Plans），臨入伙時檔案夾一疊疊互相覆蓋好難查。第 46 條就係授權 BD 喺入伙前叫團隊整齊交返一套乾淨嘅「竣工紀錄圖則（Record Plans）」，方便日後入檔供業主同市民喺 BRAVO 查樓圖。",
      boRefs: ["§21", "§36C"]
    },
    r47: {
      part: "7",
      title: "根據本條例第 25 條發出的通知須附有圖則",
      enTitle: "Notice under section 25 of Ordinance to be accompanied by plan",
      headings: "交 BA15 通知重大更改用途，要夾埋 1:500 區劃圖",
      entries: [
        ["(1)", "按 BO 第 25 條發出重大更改樓宇用途通知（Form BA15）嗰陣，一定要夾附一份按第 13(3) 條畫成比例最少 1:500 嘅區劃圖（Block Plan），清楚顯示幢樓嘅尺寸同位置、所在地段編號，以及佢同鄰近建築物之間嘅關係。"]
      ],
      english: [
        ["(1)", "Every notice under section 25 of the Ordinance shall be accompanied by a block plan showing the size and position of the building, the number of the lot on which it is erected and its relationship to adjoining buildings."]
      ],
      principle: "當樓宇用途有重大改變，例如寫字樓轉做學校、酒樓或安老院，業主要按 BO §25 提早 1 個月交 BA15。第 47 條規定唔可以只交一張表格，仲要夾埋區劃圖標明地段同鄰樓位置，等 BD 可以即刻配對返舊檔案，核對樓面荷載、消防安全同逃生通道夠唔夠應付新用途。",
      forms: [["BA15", "打算重大改變樓宇用途前 1 個月通知（須附 1:500 區劃圖）", "works"]],
      boRefs: ["§25"]
    },
    r48: {
      part: "7",
      title: "規例不適用於根據簡化規定展開的小型工程",
      enTitle: "Regulations do not apply to minor works commenced under simplified requirements",
      headings: "Cap. 123A 同 Cap. 123N 小型工程規例嘅分界線",
      entries: [
        ["(1)", "如果一項小型工程係根據 BO §14AA 嘅簡化規定展開嘅，成套第 123A 章《建築物（管理）規例》都**唔適用**，全部改歸第 123N 章規管。"]
      ],
      english: [
        ["(1)", "These regulations do not apply in respect of minor works commenced under the simplified requirements."]
      ],
      principle: "第 48 條就係分隔一般工程同小型工程制度嘅「雙軌轉轍器」：\n• **行一般程序（BO §14(1) 路線）**：全程跟 **Cap. 123A**，按規定交 BA4、BA5、BA6、BA8、BA10 同 BA12–14，並受第 37 同 41 條監督及 12 個月紀錄規定管束。\n• **行簡化規定小型工程（BO §14AA 路線）**：第 48 條即時將成套 Cap. 123A 剔除，改為全套跟 **Cap. 123N**《建築物（小型工程）規例》，按工程級別交 MW01–MW05 同跟 Cap. 123N 監工規矩。\n⚠️ 記住：如果業主自己揀行 BO §14(1) 正式入圖申請批准一項小型工程，而唔行簡化規定，咁第 48 條就唔適用，依然要跟返 Cap. 123A 交 BA5、BA8、BA10 同 BA14！",
      boRefs: ["§2", "§14", "§14AA"],
      otherRegRefs: ["cap123n"],
      quiz: [
        ["業主請訂明註冊承建商按 BO §14AA 簡化規定喺外牆裝一個第 II 級簷篷。應唔應該按 Cap. 123A 交 BA10 同 BA14？", "唔適用；Cap. 123A 第 48 條訂明規例唔適用於按簡化規定做嘅小型工程，成套改按 Cap. 123N 交 MW03 同 MW04", "要交齊 BA10、BA14 同 MW03、MW04 兩套表", "免交 BA5，但完工仍然要按 Cap. 123A 第 25 條交 BA14", "第 48 條明文規定本規例唔適用於按簡化規定展開嘅小型工程，全套程序改由 Cap. 123N 處理。", "(1)"]
      ]
    },
    Schedule: {
      part: "Schedule",
      title: "附表（已廢除）",
      enTitle: "Schedule (Repealed L.N. 347 of 1993)",
      headings: "舊有訂明表格附表已經廢除",
      entries: [["(1)", "原文註明原本列載表格樣本嘅附表已經喺 1993 年廢除，改由建築事務監督按 BO 第 22(4) 條指明各款表格，詳細安排同第 43 條一樣。"]],
      english: [["(1)", "(Repealed L.N. 347 of 1993)"]],
      principle: "1993 年之後唔再喺法例附表寫死表格格式，改由屋宇署署長按 BO §22(4) 發布更新，令屋宇署可以配合 ESH 電子呈交系統靈活調整表格。",
      boRefs: ["§22"]
    }
  };

  // 3. Register complete Cap. 123A page module
  regModules[regId] = {
    id: regId,
    name: "Cap. 123A（管理規例）",
    eyebrow: "CAP. 123A · 《建築物（管理）規例》",
    title: "Cap. 123A《建築物（管理）規例》",
    intro: "如果話《建築物條例》係整套樓宇規管嘅骨架，Cap. 123A 就係教你點樣每日落手做嘅行政手冊：邊個夠資格考牌入冊、入則交幾多張圖同邊個簽名、幾多日內批、開工前同換人點報備、地盤要點樣監督，直到完工入伙同屋宇署收費，全部寫晒喺呢 48 條入面。",
    metrics: [
      ["Part 1–7（共 48 條）", "由考牌入冊、入則審批、地盤監工到完工收費一條龍"],
      ["60／30／28 日", "批圖（新交或大改 60、重交 30）同開工同意（28）法定時限"],
      ["BA1–BA24 ＋ SP", "一套規例串起 AP／RSE／RGE／RC 全週期表格"]
    ],
    provisions,
    framework: {
      heading: "Cap. 123A 目錄｜由考牌到入伙查邊一部？",
      columns: ["規例位置", "嗰部分講咩", "可以先睇", "其他條文"],
      rowRanges: {
        "Part 1": "第 1 至 2 條",
        "Part 2": "第 3 至 5A 條",
        "Part 3": "第 6 至 28 條",
        "Part 4": "第 29 至 34 條",
        "Part 5": "第 35 至 41 條",
        "Part 6": "第 42 至 43 條",
        "Part 7": "第 44 至 48 條及附表"
      },
      rows: [
        ["Part 1（導言）", "交代規例簡稱，同幾個成日考嘅專用詞彙，尤其係大型挖掘工程同 9 項岩土設計假定。", ["123A:r2"], {
          title: "Part 1｜導言條文",
          summary: "引稱同主要釋義",
          groups: [["Preliminary", [
            ["123A:r1", "交代規例正式叫《建築物（管理）規例》（Cap. 123A）。"],
            ["123A:r2", "界定大型挖掘工程、9 項岩土設計假定、印本形式、地盤平整圖同四份專業名冊。"]
          ]]],
          ref: "admin"
        }],
        ["Part 2（專業人士同承建商）", "講 AP／RSE／RGE／RI 同承建商點考牌入冊、要幾耐香港經驗，同點解唔可以暗中接工程或者收佣。", ["123A:r3", "123A:r5"], {
          title: "Part 2｜註冊同利益披露",
          summary: "入冊資格、面試同書面披露要求",
          groups: [["Registration & Conduct", [
            ["123A:r3", "AP／RSE／RGE 入冊要前 3 年內連續 1 年香港經驗；RI 另有 7 年或 1–3 年修葺經驗途徑。"],
            ["123A:r4", "專業人士入冊要交 BA1 證明文件同去見註冊事務委員會面試（免推薦 RI 除外）。"],
            ["123A:r4A", "承建商（RGBC／RSC）註冊要交公司、董事同 TD／AS 資歷文件兼面試。"],
            ["123A:r5", "AP／RSE／RGE 無先書面話畀業主知，唔可以兼任承建商、買賣建材或者收好處。"],
            ["123A:r5A", "RI 無先書面話畀委託人知，唔可以買賣建材或者收好處（另受 BO §30D(7) 禁任承建商限制）。"]
          ]]],
          ref: "admin"
        }],
        ["Part 3（圖則、證明書同通知）", "規例最大部分：交邊幾份圖、邊個簽名（Reg. 12 簡易結構五關）、BA6、開工前 BA10、離任自動停工（Reg. 22）同完工 7/14 日接力鏈。", ["123A:r8", "123A:r12", "123A:r18", "123A:r20", "123A:r22", "123A:r25"], {
          title: "Part 3｜圖則、證明書同通知全部條文",
          summary: "交圖清單、簽名權責、換人停工同完工核證",
          groups: [
            ["General（交件同填表）", [
              ["123A:r6", "郵寄或辦公時間親身交屋宇署；唔合例圖則重交可收費（誠實誤解除外）。"],
              ["123A:r6A", "已廢除（2021 年配合電子呈交系統 ESH 修例）。"],
              ["123A:r7", "所有表格同通知都要填清楚、填準確同簽妥名。"]
            ]],
            ["Plans（圖則清單、比例同簽名）", [
              ["123A:r8", "建築工程（13 類細項）同拆卸工程（6 圖＋4 報告）要交嘅訂明圖則同計算書。"],
              ["123A:r9", "私家街道同通路工程要交嘅 6 類街道圖則同計算書。"],
              ["123A:r10", "監督有權要求額外補交放大詳圖、供水資料同特別物料規格。"],
              ["123A:r11", "交紙本要一式兩份；就算用 ESH 電子交，監督必要時都可以追交紙本。"],
              ["123A:r11A", "半山區（附表第 1 號地區）交基礎圖則一定要連埋地盤平整圖一齊交。"],
              ["123A:r12", "簽圖分工：AP 一般圖／RSE 結構圖／RGE 岩土圖（無豁免），加簡易結構五個條件。"],
              ["123A:r13", "最低圖則比例：建築圖 1:100（特大 1:200）、街道圖 1:2500/1:200/1:500/1:50、區劃圖 1:500。"],
              ["123A:r14", "圖則要畫清楚、禁鐵氰藍圖，仲要有最少一份上顏色分清現有同新做工程。"],
              ["123A:r15", "同一個處所唔可以由兩個或以上專業人士各自交圖，監督有權拒收。"],
              ["123A:r16", "已廢除。"]
            ]],
            ["Certificates & Notices（證明書同各類期限通知）", [
              ["123A:r17", "已廢除。"],
              ["123A:r18", "修葺或 A&A 交圖時要同時交 BA6 穩定性證明（原 RSE 樓要 RSE 簽＋AP 副署）。"],
              ["123A:r18A", "交圖一併附 BA5 製備圖則及合規證明書。"],
              ["123A:r19", "遞咗圖但唔再代表業主跟進，7 日內要書面通知 BD。"],
              ["123A:r20", "開工前最少 7 日交 BA10，以及專業方同承建商雙方 TCP 資料。"],
              ["123A:r21", "已廢除。"],
              ["123A:r22", "換人／換 TCP／換拆樓機手 7 日內要報，兼一離任即自動停有關工程。"],
              ["123A:r23", "委任交 BA4；離任 7 日內書面報；病假或離港 7 日內交 BA21 提名暫代。"],
              ["123A:r24", "卸任承建商 7 日內交 BA11 畀 AP 核證已經做妥嘅部分。"],
              ["123A:r25", "完工證明鏈（RC 7 日 → RSE/RGE 7 日 → AP 7/14 日；拆樓 14 日）。"],
              ["123A:r25A", "新樓交 BA13 要附水務監督（10 日內發出）嘅永久供水證明書。"],
              ["123A:r26", "街道工程完工交 BA14（RC 7 日交 AP；AP 14 日交 BD）。"],
              ["123A:r27", "已廢除。"],
              ["123A:r28", "緊急搶險工程（BO §19）受聘監督或施工者 48 小時內喺 BA7 核證接手。"]
            ]]
          ],
          ref: "admin"
        }],
        ["Part 4（批圖同開工同意程序）", "講 60 日／30 日批圖、28 日開工同意、施工途中改圖加建（Reg. 33）同停工 3 個月復工（BA9）。", ["123A:r30", "123A:r32"], {
          title: "Part 4｜批圖同開工程序條文",
          summary: "BA5 申請、視為批核時限、施工改圖同復工批註",
          groups: [["Approval & Consent Procedure", [
            ["123A:r29", "用 BA5 申請批圖、分階段交圖，同埋欠資料被拒後補交當作新申請。"],
            ["123A:r30", "通知加蓋印簽名日期先算正式批准（計算書唔蓋印）；視為批准期為 60 日（首次或大改）或 30 日（重交）。"],
            ["123A:r31", "用 BA8／8A 申請開工同意；拆樓要交齊機械操作員詳情。"],
            ["123A:r32", "書面及分階段同意開工；視為同意期限 28 日（受 BO §14A 限制）。"],
            ["123A:r32A", "已廢除。"],
            ["123A:r33", "已獲同意工程改圖加建：交改圖連原同意書，28 日視為批核。"],
            ["123A:r34", "按 BO §20 停工失效後申請恢復同意（BA9），喺原同意書批註。"]
          ]]],
          ref: "admin"
        }],
        ["Part 5（專業人士同承建商監工職責）", "區分 AP/RSE/RGE 定期監督（Reg. 37）同承建商持續監督（Reg. 41），地盤擺圖同留紀錄 12 個月。", ["123A:r37", "123A:r40", "123A:r41"], {
          title: "Part 5｜地盤監工、交表同額外巡查費",
          summary: "Part 5 全 7 條地盤日常責任",
          groups: [["Duties on Site", [
            ["123A:r35", "本部監工責任係額外要求，唔影響條例同其他規例原有義務。"],
            ["123A:r36", "AP 要將蓋印已批圖則（包埋 RSE／RGE 圖則）同監工計劃書交畀承建商。"],
            ["123A:r37", "AP／RSE／RGE 做定期監督確保「大體上符合」，並按 SP 委任 TCP。"],
            ["123A:r38", "AP 收到卸任承建商份 BA11 後 7 日內轉交屋宇署。"],
            ["123A:r39", "因為違例或者錯資料要 BD 翻場檢查，可向專業人士收 $2,420。"],
            ["123A:r40", "承建商要喺地盤長期擺齊已批圖則同監工計劃書畀 BD 查。"],
            ["123A:r41", "承建商要做持續監督確保「嚴格按照」，委 TCP 同留紀錄最少 12 個月。"]
          ]]],
          ref: "admin"
        }],
        ["Part 6（收費同表格演變）", "列明專業人士（5 年）、承建商（3 年）、按面積或 A1 圖計批圖費，同查樓宇檔案紀錄收費。", ["123A:r42"], {
          title: "Part 6｜收費表同指明表格",
          summary: "第 42 條收費明細同第 43 條廢除說明",
          groups: [["Fees & Forms", [
            ["123A:r42", "全部有效收費項目：名冊入冊續期、批圖費、重交免費、額外巡查同查冊副本。"],
            ["123A:r43", "已廢除（1993 年起改由屋宇署署長按 BO §22(4) 指明表格）。"]
          ]]],
          ref: "admin"
        }],
        ["Part 7（雜項同小型工程分界）", "改地址 14 日交 BA24、交竣工新圖（Reg. 46）、BA15 夾區劃圖，同埋第 48 條踢走簡化小型工程。", ["123A:r48"], {
          title: "Part 7 & 附表｜雜項同小型工程轉轍",
          summary: "補料、改地址、竣工圖、改用途附圖同 Cap. 123N 分界",
          groups: [["Miscellaneous & Schedule", [
            ["123A:r44", "畫圖嘅 AP／RSE／RGE 要應屋宇署要求補交圖則或者工程資料。"],
            ["123A:r45", "更改營業地址後 14 日內要交 BA24 等指明表格通知屋宇署。"],
            ["123A:r46", "工程改動多次之後，監督可以要求提交一套反映實際完工狀況嘅新圖則。"],
            ["123A:r47", "按 BO §25 交 BA15 改用途通知，一定要夾附最少 1:500 區劃圖。"],
            ["123A:r48", "按 BO §14AA 簡化規定展開嘅小型工程唔適用 Cap. 123A，改由 Cap. 123N 規管。"],
            ["123A:Schedule", "已廢除（1993 年廢除舊表格附表）。"]
          ]]],
          ref: "admin"
        }]
      ],
      ref: "admin"
    },

    // Interactive Flowchart using boWorkflows DSL
    workflow: [
      { label: "業主委任專業團隊（BO §4／Reg. 23｜交 BA4）", path: "", section: "123A:r23", note: "業主出委任通知 ＋ AP／RSE／RGE 簽名確認接受" },
      { label: "畫齊訂明圖則同分好簽圖權責（Reg. 8–15）", path: "", section: "123A:r12", note: "對清楚 Reg. 12(4) 五關睇免唔免到 RSE；岩土一律要 RGE 簽" },
      { label: "入則批圖（BA5＋A&A 加 BA6｜Reg. 18, 18A, 29, 30）", path: "", section: "123A:r30", note: "首次／大改 60 日；一般重交 30 日（BO §15）" },
      { label: "攞開工同意（BA8/8A）＋開工 ≥7 日前交 BA10（Reg. 20, 31–32）", path: "", section: "123A:r20", note: "28 日同意時限（未交妥 BO §14A 監工計劃書就唔當批）" },
      {
        label: "施工期間遇到咩情況？",
        branches: [
          {
            label: "正常施工",
            steps: [
              { label: "AP 將蓋印已批圖則同監工計劃書交畀 RC（Reg. 36）", path: "", section: "123A:r36" },
              { label: "AP/RSE/RGE 定期監督（Reg. 37）＋ RC 地盤擺圖持續監督（Reg. 40–41）", path: "", section: "123A:r41" }
            ]
          },
          {
            label: "團隊或 TCP 離任／請假",
            steps: [
              { label: "一離任即自動停有關工程（Reg. 22）或病假離港交 BA21（Reg. 23(2)）", path: "", section: "123A:r22" },
              { label: "卸任 RC 7 日交 BA11 畀 AP → AP 7 日轉 BD（Reg. 24 & 38）；7 日報新人", path: "", section: "123A:r24" }
            ]
          },
          {
            label: "改圖／停工 3 月／急修",
            steps: [
              { label: "已同意工程改圖加建（Reg. 33｜28 日）或停工 3 月交 BA9 復工（Reg. 34）", path: "", section: "123A:r33" },
              { label: "緊急搶險：受聘 48 小時內交 BA7 確認接手（BO §19／Reg. 28）", path: "", section: "123A:r28" }
            ]
          }
        ]
      },
      {
        label: "工程做完，按工程類型走邊條完工鏈？",
        branches: [
          {
            label: "新建築物（OP/TOP）",
            steps: [
              { label: "RC 7 日 → RSE/RGE 7 日 → AP 7/14 日交 BA13/12 ＋ 供水證（Reg. 25, 25A）", path: "", section: "123A:r25", note: "水務監督 10 日出供水證；觸發 BO §21(7)/(8) 14 日批入伙紙" }
            ]
          },
          {
            label: "非新樓 A&A／街道工程",
            steps: [
              { label: "RC 7 日 → RSE/RGE 7 日 → AP 7/14 日交 BA14／BA14C（Reg. 25–26）", path: "", section: "123A:r26" }
            ]
          },
          {
            label: "拆卸工程",
            steps: [
              { label: "AP／RSE／RGE 14 日內交 BA14A／14B 核證剩餘結構同鄰地安全（Reg. 25(4)）", path: "", section: "123A:r25" }
            ]
          }
        ]
      },
      { label: "完工後留監工紀錄 ≥12 個月（Reg. 41(6)）＋按需交竣工新圖（Reg. 46）", path: "", section: "123A:r46", terminal: true }
    ],

    steps: [
      [
        "入冊同操守", "Part 2｜專業人士同承建商點考牌？點解唔可以暗中接工程？",
        "Cap. 123A 第 3、4 同 4A 條係 BO 第 3 同 8B 條嘅落地規則：考 AP、RSE 或 RGE，除咗要有相應香港註冊資格（建築師／土木或結構工程師／測量師），仲要喺交表前 3 年內有一段「連續 1 年」香港實務經驗（第 3(6) 條），交 BA1 連同證明去見委員會面試。\n承建商（RGBC／RSC）註冊按第 4A 條一樣要交公司、董事同獲授權代表（TD／AS）資料去見委員會面試。",
        "面試常問「AP 或 RSE 可唔可以自己做埋承建商或者賣建材？」根據第 5 條，如果無先用書面將實情話畀業主知，AP／RSE／RGE 一律唔可以兼任承建商、做建材買賣或者向承建商／供應商收好處。\n第 5A 條對 RI 一樣有呢層書面披露規矩；不過 BO 第 30D(7) 條對強制驗樓仲更嚴格——直接禁止監督修葺嘅 RI 兼任同一幢樓嘅訂明修葺承建商，就算書面披露咗都唔得。",
        "例子：一位 Civil RPE（土木界別）想考 RSE，第 3(4)(a) 條係准佢申請嘅，但佢一定要準備好足夠結構工程實務經驗去說服結構工程師註冊事務委員會。至於本身已經係 AP 或 RSE 嘅人想轉考 RI，只要交表前 7 年內有份參與過香港樓宇修葺保養項目，按第 3(4E) 同 (8) 條就可以免面試推薦直接入冊。",
        ["admin", "bo", "professionals"]
      ],
      [
        "訂明圖則", "Part 3｜入則究竟要交幾多種圖？比例同著色有咩要求？",
        "第 8 條（建築同拆樓）同第 9 條（街道）就係屋宇署嘅交圖清單，包括樓面圖、立面圖、剖面圖、區劃圖、圖解表同排水圖，仲有配齊計算書嘅結構詳圖。至於地盤平整圖要跟 Cap. 123Q §21 連同假定失效應變方案一齊交，ELS 圖要跟 Cap. 123Q §14 附監測同應變方案，第 2 或第 4 號區基礎圖要齊備 A 至 E 項岩土報告，而拆樓圖就一定要附上各階段撐架圖同 4 份穩定性報告。",
        "第 13 條規定最低比例：建築平面同剖面最少要 1:100（非常龐大項目 BD 先可能收 1:200）；區劃圖最少 1:500；街道圖就分別要求 1:2500（位置）、1:200（平面／橫截面）同 1:50（標準道路截面）。\n第 14 條仲規定唔准用舊式藍圖、紙本要夠耐用，而且一定要有一份「著色圖」分清邊啲係原有、邊啲係拆改或者新建；喺半山第 1 號地區，第 11A 條強制基礎圖一定要同地盤平整圖打包一齊交。",
        "例子：審一份舊唐樓拆樓圖則嗰陣，唔係望兩眼平面圖就批得，要跟第 8(3)–(4) 條逐樣對：有冇畫拆樓次序同重型機器點擺？有冇每層臨時撐柱圖？有冇圍板斜柵保護行人？最關鍵係有冇計算書證明架挖泥機上到天台唔會壓冧塊舊樓板，同埋拆完唔會拉冧隔離幢樓？",
        ["admin", "newWorks", "practice"]
      ],
      [
        "簽圖分工", "Reg. 12｜邊個簽邊份圖？邊五關過唔到就一定要請 RSE？",
        "第 12(1) 條講明一般圖則由 AP 畫同簽名，一簽就等於承擔晒全部設計責任；第 12(2) 條規定基礎圖（Reg. 8(1)(d)）、結構詳圖及計算書（Reg. 8(1)(i)）同街道結構圖（Reg. 9(f)）要交由 RSE 簽名承責；第 12(5) 條更將所有岩土圖則、地盤平整、ELS、第 2/4 區地基報告、GI 同拆樓岩土報告全部鎖死由 RGE 簽名，完全無豁免。",
        "只有符合晒第 12(4) 條全部五個條件，AP 先可以免請 RSE 自己簽結構同地基圖：\n① 高度 ≤ 10 米；② 結構構件跨度 ≤ 6 米；③ 只用木、磚石、鋼、素混凝土或鋼筋混凝土（唔包預應力／結構玻璃）；④ 地基係擴展基腳，承載壓力 ≤ 300 kPa 且深 ≤ 2 米；⑤ 完全無改動任何現有由 RSE 設計嘅結構構件。\n記住係「五關全中」，破一關就要另請 RSE！",
        "例子：業主想喺現有商場平台起一間 4 米高、5 米跨度嘅鋼結構保安室，點解 AP 唔可以自簽？因為個保安室起喺現有由 RSE 設計嘅石屎平台上面，一嚟唔係直接坐落泥地嘅擴展基腳（過唔到 (4)(d)），二嚟會加荷載落原本 RSE 設計嘅平台樑板（踩正 (4)(e)）！所以點都要請 RSE 簽圖同簽 BA6。",
        ["admin", "newWorks"]
      ],
      [
        "入則批圖", "Reg. 18–18A, 29–30｜BA5、BA6 同 60／30 日批圖時鐘點計？",
        "交圖申請批核要按第 29 條交 Form BA5（入面已經包埋第 18A 條畫圖合規證明）。如果做緊嘅係現有樓宇修葺或者 A&A，第 18 條要求交圖嗰陣要**同時**交埋 BA6 穩定性證明書——只要原樓本身係須要委任 RSE 興建嘅樓宇，BA6 就一定要由 RSE 簽名，再加 AP 副署。\n審圖期間 BD 可以按第 10 同 44 條發 Query 叫交放大詳圖或補料，亦可以按第 15 條拒收同一單位由兩班唔同 AP 各自交嘅圖。",
        "按第 30 條配 BO §15，屋宇署過期無書面拒批就視為批准：\n• 第一次入則：**60 日**；\n• 重交但改動極大構成 Major Revision（重大修訂）：**60 日**——但 BD Case Officer 必須喺收圖起 **30 日內**發信通知 AP／RSE／RGE 話佢算重大修訂（同時按第 42 條第 7A 項收費）；\n• 其他一般修改重交（Resubmission）：**30 日**（免費）。\n仲要記住第 30(1)(b) 條：BD 只會喺繪圖圖則上面蓋批准印，永遠唔會喺計算書上面蓋印！",
        "例子：顧問之前交嘅圖被按 BO §16(1)(i) 欠資料拒批，今次按第 29(3) 條重新交（即係當新申請），仲改埋整座大廈核心筒位置同加多兩層。BD 工程師必須喺收圖後 30 日內出信通知佢係 Major Revision，先可以行 60 日審批期同收 Major Revision 費用；過咗第 30 日無通知就即刻跌落 30 日視為批准限期！",
        ["admin", "newWorks", "practice"]
      ],
      [
        "開工同監工", "Reg. 20, 31–34, 36–41｜攞到 BA8 之後點解唔可以即刻開機？",
        "批完圖後，要先用第 31 條交 BA8（或同批同意 BA8A）申請開工同意（拆樓要附機械操作員資料），第 32 條畀 BD **28 日**審批（但按 BO §14A，法例要交監工計劃書而未交妥時，就算過 28 日都唔會當作同意開工）。\n就算攞到 BA8 開工紙，正式動工前**最少 7 日**，第 20 條仲要 AP 交 BA10（報承建商、開工日同承建商守法承諾書），以及專業團隊同承建商各自交齊 TCP 資料。",
        "開工後 Part 5 分清兩條監工鏈：\n• AP 按第 36 條要交齊蓋印已批圖則同監工計劃書畀承建商；\n• AP／RSE／RGE 按第 37 條做「定期監督（Periodical Supervision）」，確保工程「大體上符合」規定；\n• 承建商按第 40 條要喺地盤長擺已批圖則同監工計劃書，並按第 41 條做「持續監督（Continuous Supervision）」確保嚴格「按照」已批圖則、批文條件同監工計劃書施工，而且交最後階段完工證明書後要留紀錄**最少 12 個月**！",
        "例子：開工後想改地下室牆厚，要按第 33 條交改圖連原開工同意書（28 日批核並加落原同意清單）；如果攞咗 BA8 之後停工滿 3 個月，同意按 BO §20 自動失效，復工前要交 BA9 等 BD 按第 34 條喺原同意書批註；遇到山泥傾瀉緊急搶修，受聘者就要喺 48 小時內交 BA7 確認接手（第 28 條）。",
        ["admin", "newWorks", "supervision"]
      ],
      [
        "離任同換人", "Reg. 19, 22, 23, 24, 38｜邊個唔做要停工？BA4、BA11、BA21 點交？",
        "人員離任同接替環環相扣：\n• 遞咗圖未批前離任：畫圖 AP／RSE／RGE 7 日內書面報 BD（第 19 條）；\n• 正式委任或辭任：業主交 BA4 連接受確認，離任專業人士 7 日內書面報 BD（第 23 條）；\n• 病假或離港短期暫代：原任人士提名後 7 日內交 BA21 連暫代確認（第 23(2) 條）；\n• 承建商離場：7 日內交 BA11 畀 AP 核證已做部分（第 24 條），AP 收到後 7 日內轉交 BD（第 38 條）。",
        "最緊要記熟第 22(2)、(5)、(6) 條嘅**自動停工規矩**：施工期間一旦有人離任，無須等 BD 出停工令都要即停：\n• AP 唔做 → **全部工程**停；\n• RSE 唔做 → **任何結構工程**停；\n• RGE 唔做 → **任何岩土工程**停；\n• 承建商唔做 → 佢負責嗰批工程停；\n• TCP 唔做 → 由嗰位 TCP 負責睇實嗰部分工程停，\n直到請返新人並喺 7 日內通知 BD（BA4／BA10／新 TCP 資料）先准復工。",
        "例子：新樓地盤做緊地庫 ELS（RGE 監督）、主樓結構（RSE 監督）同室內批盪砌磚。如果 RSE 突然辭任，RSE 7 日內要報 BD，地盤必須**即刻停止所有結構工程**（紮鐵、落石屎、燒鋼結構全部要停），直到業主請到新 RSE 交新 BA4 報 BD 先可以再開返結構工程。",
        ["admin", "newWorks"]
      ],
      [
        "完工同雜項", "Reg. 25–26, 39, 45–48｜BA12/13/14/14A/15/24 點樣收尾？",
        "工程做完要跟實條時間鏈交完工證：\n• 承建商（RC）完工後 **7 日內**交證明書畀 AP／RSE／RGE（第 25(1) / 26(1) 條）；\n• 無另交 RSE／RGE 嘅工程：AP 完工後 **14 日內**交上 BD（BA13/12/14）；\n• 涉 RSE 或 RGE 嘅工程：RSE／RGE 收到表後 **7 日內**核證結構／岩土安全交 AP，AP 收到後 **7 日內**交上 BD（第 25(3) 條）；\n• 拆卸工程：AP／RSE／RGE 完工後 **14 日內**交 BA14A／14B（第 25(4) 條）；\n• 新樓交 BA13 仲要夾埋水務監督 10 日內出嘅第 25A 條永久供水證明書。",
        "收尾常見規則：\n• 完工檢驗因為違例或者錯資料要 BD 翻場檢查，按第 39 條每次可向專業人士收 **$2,420**；\n• 改動多次圖則之後，BD 可按第 46 條要求交全套竣工新圖（Record Plans）；\n• 重大改用途交 BA15 要按第 47 條附 ≥1:500 區劃圖；改營業地址要 14 日內交 BA24 等（第 45 條）；\n• 按 BO §14AA 簡化規定做嘅小型工程，按第 48 條全部唔受 Cap. 123A 規管！",
        "例子：A&A 工程做完，RC 交咗 BA14 畀 RSE，RSE 第 5 日簽妥安全證明交畀 AP，AP 喺收到後第 7 日內送去 BD。BD 派員巡查發現走火門淨闊唔夠要改過再複檢，除咗要求執妥先認收，仲可以按第 39 條向 AP 收 $2,420 額外檢查費。",
        ["admin", "op", "nbwForms"]
      ]
    ],

    diagrams: {
      heading: "Cap. 123A 四大視覺圖解（BA 表格串連 × 法定時限 × 簽圖門檻 × 監工停工）",
      note: "一圖睇通所有數字同責任鏈，撳上面流程圖或者條文都可以直接互跳",
      ids: [
        "reg123a-ba-forms-lifecycle",
        "reg123a-statutory-clocks",
        "reg123a-reg12-signing-matrix",
        "reg123a-part5-supervision-handover"
      ]
    },

    formsTable: {
      heading: "BA1–BA24 表格實戰全覽表（Cap. 123A × BO 條文 × 邊個交同幾時交）",
      columns: ["表格編號", "法定依據（Cap. 123A ／ BO）", "由邊個提交同簽名？", "法定時限同實際用途"],
      rows: [
        ["BA1 / BA1A / BA1B", "Reg. 3, 4, 42 ／ BO §3", "申請人／註冊專業人士", "申請入 AP／RSE／RGE／RI 名冊（BA1）、屆滿前 4 個月至 28 日續期 5 年（BA1A）、除名後 2 年內復名（BA1B）。"],
        ["BA2 / BA2A–C / RR2", "Reg. 4A, 42 ／ BO §8B–8D", "承建商（TD / AS）", "RGBC／RSC 首次申請註冊（BA2）、3 年續期（BA2A）、復名（BA2B）、申請批 TD／AS（BA2C）同紀錄聲明（RR2）。"],
        ["BA24", "Reg. 45 ／ BO §3", "AP / RSE / RGE / RI", "更改營業地址或聯絡資料之後 **14 日內**通知 BD。"],
        ["BA4", "Reg. 23, 22(1) ／ BO §4", "業主（委託人）＋專業人士確認", "通知委任 AP／RSE／RGE 兼簽名確認接受；換人時新委任要喺 **7 日內**通知 BD。"],
        ["BA5", "Reg. 18A, 29 ／ BO §14, §16", "畫圖嘅 AP / RSE / RGE", "申請批圖兼簽署製備及合規聲明（交妥先開始計 Reg. 30 嘅 60/30 日時限）。"],
        ["BA6", "Reg. 18 ／ BO §14, §16", "RSE 簽名＋AP 副署（無 RSE 樓由 AP）", "A&A 或修葺工程交 BA5 **同時**夾附嘅結構穩定性證明書。"],
        ["BA7", "Reg. 28 ／ BO §19", "業主／受聘 AP, RSE, RGE, RC", "緊急工程報備；受聘監督或施工者要喺受聘後 **48 小時內**喺表上確認接手。"],
        ["BA8 / BA8A", "Reg. 31, 32 ／ BO §14, §15", "AP", "申請開工同意（BA8）或批圖兼同意（BA8A）；拆樓要附機械操作員資料；**28 日**時限。"],
        ["BA9", "Reg. 34 ／ BO §20", "AP", "批咗同意後 3 個月無開工或者停工滿 3 個月失效，附原同意書申請恢復施工。"],
        ["BA10", "Reg. 20(1) ／ BO §9", "AP 通知＋RC 接受兼承諾", "開工前 **最少 7 日**交妥，報邊間承建商、幾時開工，同埋承建商守法承諾書。"],
        ["BA11", "Reg. 24 & 38 ／ BO §9", "卸任 RC 簽交 AP → AP 轉 BD", "卸任 RC **7 日內**交 AP 核證已經做妥部分；AP 收到後 **7 日內**轉交 BD。"],
        ["BA12 / BA13", "Reg. 25, 25A ／ BO §21", "RC → (RSE/RGE) → AP", "新樓局部（TOP：BA12）或整幢（OP：BA13）完工證兼申請入伙紙；BA13 要附 Reg. 25A 供水證。"],
        ["BA14 / BA14C", "Reg. 25, 26 ／ BO §14", "RC → (RSE/RGE) → AP", "唔產生新樓嘅工程或者街道工程完工證明（BA14C 係精簡程序版本）。"],
        ["BA14A / BA14B", "Reg. 25(4) ／ BO §14", "AP / RSE / RGE", "拆樓完工後 **14 日內**交 BD，核證剩餘結構安全同鄰近土地街道有足夠安全度。"],
        ["BA15 / BA16 / BA21", "Reg. 47, 23(2) ／ BO §25, §42, §4(2)", "業主／AP／RSE／RGE", "BA15 改用途前 1 個月通知（附 1:500 區劃圖）；BA16 申請 §42 變通；BA21 病假離港 **7 日內**提名暫代。"],
        ["SP / SPA / BA20", "Reg. 20(2)-(3), 37, 41 ／ BO §14A, §39A", "AP / RSE / RGE / RC", "開工前 **≥7 日**申報雙方 TCP 資料（拆樓另交 BA20）；漏交 SP 唔會視為同意開工（§14A）。"]
      ],
      note: "全部表格最新編號同網上呈交方式（ESH／RMWMS），可以去屋宇署官方表格頁 <a href=\"https://www.bd.gov.hk/en/resources/forms/form_nbw.html\" target=\"_blank\" rel=\"noopener noreferrer\">新建築及 A&amp;A 表格 ↗</a> 同 <a href=\"https://www.bd.gov.hk/en/resources/forms/form_regp.html\" target=\"_blank\" rel=\"noopener noreferrer\">專業人士註冊表格 ↗</a> 核對。",
      ref: "nbwForms"
    },

    boCrossMap: {
      heading: "雙向對照：Cap. 123A 規例 ↔ 《建築物條例》（Cap. 123）主條文",
      columns: ["工程階段／主題", "《建築物條例》（BO）主條文", "Cap. 123A 執行細則（點擊開條文視窗）"],
      rows: [
        ["專業人士註冊", "BO §3（4 本名冊、5 年保留、2 年復名）", "第 3 條（資格同本地經驗）、第 4 條（BA1 同面試）、第 42 條（收費）、第 45 條（BA24 改地址）。"],
        ["承建商註冊", "BO §8–8F（RGBC／RSC 名冊、3 年續期）", "第 4A 條（董事同 TD／AS 證明及面試）、第 42 條（基本及加代表收費）。"],
        ["專業團隊委任同替換", "BO §4（委任 AP／RSE／RGE 同病假暫代）", "第 5 條（書面利益披露）、第 19 條（遞圖離任 7 日）、第 22 條（換人同自動停工）、第 23 條（BA4／BA21）。"],
        ["承建商委任同替換", "BO §9（委任 RGBC／RSC 同持續監督）", "第 20(1) 條（開工前 ≥7 日交 BA10）、第 22 條（自動停工）、第 24 條＋第 38 條（BA11 7+7 日）。"],
        ["入則同批圖時限", "BO §14(1)(a)、§15、§16、§17", "第 8–15 條（訂明圖則、Reg. 12 簽圖權責、比例同著色）、第 18 條（BA6）、第 18A 條（BA5）、第 29–30 條（60／30 日）。"],
        ["開工同意同地盤監工", "BO §14(1)(b)、§14A、§15、§39A", "第 20(2)–(3) 條（TCP）、第 31–33 條（BA8/8A 28 日）、第 36–41 條（定期 vs 持續監督、留紀錄 12 個月）。"],
        ["停工復工同緊急工程", "BO §19（緊急工程）、BO §20（停工 3 個月）", "第 28 條（48 小時交 BA7 確認接手）、第 34 條（BA9 恢復同意批註）。"],
        ["完工、供水同入伙", "BO §21（OP／TOP、14／60 日、供水同表現檢討）", "第 25 條（7/7/14 日完工鏈同拆樓 BA14A）、第 25A 條（供水證 10 日）、第 26 條（街道 BA14）、第 39 條（$2,420 巡查費）、第 46 條（竣工新圖）。"],
        ["改用途同小型工程分界", "BO §14AA（小型工程）、BO §25（改用途）", "第 47 條（BA15 附 1:500 區劃圖）、第 48 條（Cap. 123A 唔適用於簡化小型工程，改歸 Cap. 123N）。"]
      ],
      note: "上面所有 BO 條號同 Cap. 123A 規例都可以喺上面目錄或者各個小節直接撳開彈窗對照睇。",
      ref: "admin"
    },

    extraTitle: "Cap. 123A 面試最常追問",
    extras: [
      ["點解成日將「BA5、BA6、BA8、BA10、BA14」串埋一齊講？各自對應邊條？", "按次序順住記就唔會亂：① 先用 BA4（Reg. 23／BO §4）通知委任 AP／RSE／RGE；② 用 BA5（Reg. 18A & 29／BO §14(1)(a)）入圖申請批圖，如果係 A&A 就同場交埋 BA6（Reg. 18）證明結構受得住改動；③ 用 BA8（Reg. 31–32／BO §14(1)(b)）申請開工同意；④ 開工最少 7 日前交 BA10（Reg. 20(1)／BO §9）報承建商同交承諾書；⑤ 做完交 BA13/12/14/14A（Reg. 25–26／BO §21）。"],
      ["AP 可唔可以自己簽晒成間細屋嘅結構同地基圖則（唔請 RSE）？", "要過晒 Cap. 123A 第 12(4) 條全部五個條件先得：高 ≤10 米、構件跨度 ≤6 米、只用木／磚石／鋼／素或鋼筋混凝土、擴展基腳承壓 ≤300 kPa 且深 ≤2 米、無改動原本由 RSE 設計嘅結構構件。但記住就算結構過晒呢五關，只要工程有做地盤平整斜坡或者 ELS 開挖，第 12(5) 條係完全無豁免嘅，一樣要另請 RGE 簽署。"],
      ["AP／RSE／RGE 嘅「定期監督」同承建商嘅「持續監督」喺法例點分？", "寫法同責任差好遠：第 37 條要求 AP／RSE／RGE 做定期監督（Periodical Supervision），確保工程「大體上符合（in general accordance with）」條例同已批圖則；第 41 條要求承建商做持續監督（Continuous Supervision，駐場睇實），確保工程嚴格「按照（in accordance with）」已批圖則、批文條件同監工計劃書施工，而且交完最後完工證後仲要保留監工紀錄最少 12 個月。"],
      ["攞咗 BA5 批圖同 BA8 開工紙之後，過幾個月先交 BA10 開工得唔得？會唔會過期？", "批圖同開工同意書批出之後唔會第二日即刻過期，因為開工前最少 7 日先交 BA10（Reg. 20(1)）確定承建商同實際動工日。但一定要小心 BO §20：由發出 BA8 開工同意書嗰日起計，如果滿 3 個月都無正式動工，個開工同意就自動失效，到時就要交 BA9 按第 34 條申請恢復同意先開得工。"],
      ["地盤做緊樓宇工程期間，RSE 或者承建商突然辭職唔做，現場要點做？", "按 Cap. 123A 第 22(2) 條，唔使等屋宇署出停工令，法律自動即刻要停有關工程（RSE 唔做停結構、RGE 唔做停岩土、AP 唔做停全部、RC 唔做停佢負責嗰批工程；TCP 唔做按第 (5)/(6) 款停佢負責監工嗰部分）。卸任 RC 7 日內交 BA11 畀 AP 核證已經完成嗰部分（Reg. 24），AP 7 日內轉交 BD（Reg. 38）；業主請到新人並 7 日內用 BA4／BA10 通知 BD（Reg. 22(1)）先准復工。"],
      ["做小型工程使唔使跟 Cap. 123A 交 BA10 同留監工紀錄 12 個月？", "要睇揀咗邊條法定路線：如果按 BO §14AA 簡化規定開展（交 MW01–MW05），Cap. 123A 第 48 條已經講明成套規例唔適用於呢類工程，改為跟 Cap. 123N《建築物（小型工程）規例》（例如第 I 級小型工程要跟 Cap. 123N 交監工計劃書，但唔係交 BA10／BA14）；但如果業主本身揀行 BO §14(1) 正式入則批圖，就依然歸 Cap. 123A 管。"]
    ],

    cases: [
      [
        "案例 1｜A&A 加個鋼結構夾層，AP 話唔使過 10 米高自己簽 BA5 同結構圖就得，唔使請 RSE？",
        "一幢 18 層高工業大廈業主想喺 3 樓加一個高 3.5 米、跨度 4 米嘅鋼結構夾層平台，鋼柱直接搭落現有 3 樓主力樑同樓板。AP 話工程細過 10 米高又唔過 6 米跨度，可以跟 Cap. 123A 第 12(4) 條自己簽結構圖同 BA6。身為 BD 結構工程師應點決定？",
        [
          "接納 AP 講法，因為高度 ≤10m、跨度 ≤6m 又用鋼材起",
          "唔接納：加荷載同接駁落現有 RSE 設計構件唔過第 12(4)(e) 關，亦唔係擴展基腳（(4)(d)），一定要請 RSE 簽圖同與 AP 副署 BA6",
          "叫業主改交 MW05 當第 III 級小型工程免批圖"
        ],
        1,
        "我會引用 Cap. 123A 第 12(3)–(4) 條指出五個條件必須全中先可以免請 RSE。呢幢工業大廈由 RSE 設計，鋼柱搭落主力樑同增加現有樓板荷載，唔符合第 12(4)(d) 條擴展基腳同第 12(4)(e) 條唔可以改動現有 RSE 設計構件嘅規定，所以必須委任 RSE 交 BA4、簽署第 8(1)(i) 條結構圖同計算書，再按第 18(2) 條由 RSE 簽名、AP 副署 Form BA6。",
        "雖然個鋼平台細過 10 米高同 6 米跨度，但佢直接承重喺大廈原本嘅石屎主結構上面，唔係獨立起喺泥地嘅矮屋，所以法例仍然要求搵註冊結構工程師計數簽圖，同埋由佢同認可人士一齊簽安全穩定證明書（BA6）。"
      ],
      [
        "案例 2｜主樓起緊上蓋期間，註冊承建商突然拆夥撤場",
        "一幢新商廈起緊主樓上蓋結構，原本嘅 RGBC 因商業糾紛突然撤出同終止受委任。現場問：(1) 而家紮鐵倒石屎可唔可以照做住先？(2) 舊承建商、AP 同業主各自要喺幾多日內交咩表格？",
        [
          "繼續照起，叫 AP 搵判頭頂住先，30 日內補交通知",
          "依法必須即刻停止佢負責嘅工程（第 22(2) 條）；舊 RC 7 日內交 BA11 畀 AP 核證已做部分（第 24 條），AP 收到後 7 日內轉交 BD（第 38 條）；業主請新 RC 並交 BA10 通知 BD 先可以復工",
          "只要 RSE 仲喺度，承建商辭職唔使停工，亦唔使交任何表"
        ],
        1,
        "按 Cap. 123A 第 22(2) 條，註冊承建商一旦唔能夠或者唔肯繼續做，佢受委任負責嘅建築工程必須即刻停止（呢個係法定自動停工，唔使等 BD 按 BO §23 出停工令）。卸任承建商要喺 7 日內按第 24 條向 AP 交 Form BA11 通報離任兼核證已經做妥部分合例；AP 要喺收到後 7 日內按第 38 條轉交 BD。業主請到新承建商後，要按第 22(1) 同 20(1) 條 7 日內通知 BD 並交齊 BA10 同新承建商 TCP 資料先可以復工（若停工滿 3 個月另須按 BO §20／第 34 條交 BA9）。",
        "原本間承建商唔做嗰一刻，地盤一定要即刻停工，唔可以隨便搵其他人接手照起住先。舊承建商要喺 7 日內交 BA11 證明自己已經做妥嗰部分符合條例同安全要求，由認可人士轉交屋宇署；等業主請到新承建商並交齊 BA10 同通知屋宇署之後先准復工。"
      ],
      [
        "案例 3｜交咗 BA8 申請開工同意但漏交監工計劃書，過咗 28 日可唔可以當批咗開工？",
        "一個深層地庫開挖項目批咗 ELS 同基礎圖則之後，AP 交咗 Form BA8 申請開工同意，但仲未交符合《技術備忘錄》嘅監工計劃書（SP）。到第 29 日地盤開機挖泥，AP 話 Cap. 123A 第 32(3) 條寫 28 日無覆就當作已批同意（Deemed Consent）。呢個講法啱唔啱？",
        [
          "啱，過咗 28 日自動當作批咗開工同意，無交 SP 都開得工",
          "錯！BO §14A(1) 明文封死漏交監工計劃書時唔可以當作同意開工，加上第 20(2)–(3) 條要開工 ≥7 日前交 BA10 同 TCP 資料，照動工可觸犯 BO §40(1AA)",
          "只要地盤有管工睇住，就唔使交 BA10 或者 SP"
        ],
        1,
        "講法錯誤。雖然 Cap. 123A 第 32(3) 條配合 BO §15 定咗 28 日視為同意嘅開工申請期限，但《建築物條例》第 14A(1) 條設有明文紅線：如果項目規定要交監工計劃書但仲未交妥，就絕對唔可以當作已經獲監督同意開工。再加上就算攞到開工同意，開工前最少 7 日仍要跟第 20(1)–(3) 條交妥 Form BA10 同兩邊 TCP 資料。未獲有效同意搶閘開工，可觸犯 BO §40(1AA)（最高罰款 $400,000、監禁 2 年及每日 $20,000）兼收 BO §23 停工令。",
        "雖然法例有「28 日無覆就當批」嘅規定，但條例寫明如果呢單工程要交監工計劃書（確保有合資格人員駐場睇實安全）而你未交齊，就唔會自動當批咗開工；再加上開工最少 7 日前要交 BA10 報邊間承建商開工，所以第 29 日直接開機係違例開工。"
      ],
      [
        "案例 4｜新樓落成想趕入伙，交 BA13 嗰陣發覺水紙未齊、RSE 又仲未簽名",
        "發展商想下星期交 BA13 申請入伙紙（OP），工程有 RSE 監督上蓋結構，亦裝好晒沖廁同淋浴設備。今日承建商啱啱簽交咗完工證明畀 RSE。由今日起計要點行先合例？",
        [
          "AP 今日可以跳過 RSE 自己簽 BA13 交上去 BD，水紙入伙之後再補",
          "跟第 25(3) 條由 RSE 收到 RC 證明後 7 日內核證結構安全交 AP，AP 收到後 7 日內連同第 25A 條永久供水證明書一齊交 BA13 上 BD，先會啟動 BO §21(7)/(8) 嘅 14 日批證時鐘",
          "新樓唔使交 BA13，淨係交 BA14 就入得伙"
        ],
        1,
        "必須跟足 Cap. 123A 第 25(3) 同 25A 條程序走：承建商按第 25(1) 條交表後，RSE 要喺收到後 7 日內核證新樓合規及結構安全交畀 AP；AP 收到後 7 日內連同第 25A 條永久供水證明書（水務監督收到書面申請後 10 日內發出）及消防處證明（BO §21(6)(d)）一齊交 BA13 上 BD。BD 收齊文件後（或受第 21(8) 條表現檢討 60 日計時規則影響），先會進入 BO §21(7) 嘅 14 日批發 OP 期。",
        "新樓申請入伙紙（BA13）唔可以跳步：一定要等承建商交證、註冊結構工程師確認結構安全，再由認可人士夾埋水務署張永久供水證明（水紙）同消防證明一齊交齊上屋宇署，署方先會正式審批同喺 14 日內決定批唔批入伙紙。"
      ]
    ],
    refs: ["admin", "bo", "nbwForms", "professionals", "newWorks", "supervision", "op", "practice"],
    next: ["cap123c", "下一條規例：Cap. 123C（拆卸工程規例）"]
  };
})();
