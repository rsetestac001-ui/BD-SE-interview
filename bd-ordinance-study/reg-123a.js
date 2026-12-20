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
      ariaLabel: "Cap. 123A 各階段法定表格流程：一、註冊與改地址用 BA1、BA1A、BA1B、BA2、BA2A 至 C、BA24；二、委任專業人士用 BA4（病假暫代用 BA21）；三、入則批圖用 BA5 連製備證明，修葺或改建加建用 BA6 穩定性證明；四、開工同意用 BA8 或 BA8A（連同監工計劃書 SP，復工用 BA9）；五、開工前最少七日交 BA10、TCP 個人資料或 BA20；六、中途換人承建商七日內交 BA11 畀 AP 轉交 BD，緊急搶修四十八小時內交 BA7；七、完工交 BA12 臨時入伙紙、BA13 入伙紙連供水證明、BA14 或 BA14C 非新樓或街道工程、BA14A 或 BA14B 拆卸工程；八、改用途 BA15 連區劃圖，變通申請用 BA16。",
      viewBox: "0 0 720 620",
      svg: `
        <rect width="720" height="620" rx="16" fill="#f3f7f4"/>
        <g font-family="'Noto Sans HK','PingFang HK','Microsoft JhengHei',sans-serif">
          <rect x="16" y="14" width="688" height="58" rx="10" fill="#102820"/>
          <text x="360" y="39" text-anchor="middle" fill="#ffffff" font-size="18" font-weight="800">Cap. 123A 法定表格全週期｜一圖串連 BA1–BA24 同監工計劃書</text>
          <text x="360" y="59" text-anchor="middle" fill="#cde3d6" font-size="12.5">《建築物（管理）規例》Part 2 至 Part 7 · 第 48 條唔適用於按 Cap. 123N 簡化規定做嘅小型工程</text>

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
          <text x="384" y="158" fill="#1b3a5c" font-size="12.5" font-weight="700">BA6（Reg. 18）｜改建前檢查原樓承載力</text>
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
          <text x="384" y="276" fill="#631b16" font-size="12.5" font-weight="700">BA11（Reg. 24、38）｜卸任 RC 7 日交 AP→AP 7 日轉 BD</text>
          <text x="384" y="296" fill="#631b16" font-size="12.5" font-weight="700">BA21（Reg. 23(2)）｜指定暫代後 7 日內通知</text>
          <text x="384" y="316" fill="#631b16" font-size="12.5" font-weight="700">BA9（Reg. 34｜停 3 月復工）· BA7（Reg. 28｜48h 急修）</text>
          <text x="384" y="332" fill="#7c201b" font-size="11.5">※ Reg. 22(2)：AP/RSE/RGE/RC 一離任即自動停有關工程</text>

          <!-- Down arrow -->
          <path d="M538 340 V358 H360 V370" stroke="#426356" stroke-width="2.5" fill="none"/>
          <polygon points="360,372 355,364 365,364" fill="#426356"/>

          <!-- Row 3: Stage 5 Completion (Full width) -->
          <rect x="16" y="372" width="688" height="132" rx="10" fill="#f3eefb" stroke="#6a489c" stroke-width="1.8"/>
          <rect x="28" y="382" width="110" height="22" rx="6" fill="#523082"/>
          <text x="83" y="397" text-anchor="middle" fill="#fff" font-size="11.5" font-weight="700">⑤ 完工交接鏈</text>
          <text x="148" y="398" fill="#321857" font-size="14" font-weight="800">Reg. 25、25A、26｜分清完工日同收表日，再計交表期限</text>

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
      note: "按第 48 條，以 BO §14AA 簡化程序展開嘅小型工程，改按小型工程制度辦理。"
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
          <text x="124" y="197" fill="#12382c" font-size="12.5" font-weight="700">• 離任／換人／暫代：Reg. 19 遞圖離任 · Reg. 22 換人/換 TCP/拆樓機手 · Reg. 23 BA21 · Reg. 24→Reg. 38 BA11</text>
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
      note: "批圖睇第 30(3) 條，開工同意睇第 32(3) 條。兩者都要配合 BO §15 判斷。"
    }],

    "reg123a-reg12-signing-matrix": [{
      caption: "Reg. 12 簽圖權責矩陣｜AP vs RSE vs RGE（加 Reg. 12(4) 簡易結構 5 大門檻）",
      ariaLabel: "Cap. 123A 第 12 條簽圖權責分三欄：AP 簽一般建築圖則，同埋符合 Reg. 12(4) 全部五個條件嘅簡易結構圖同計算；RSE 簽一般地基圖、結構詳圖同結構計算書（Reg. 8(1)(d)、8(1)(i) 同 9(f)），簽名就等於承擔全部責任；RGE 簽指定岩土文件。以挖深 6 米嘅地庫為例，RSE 簽 ELS 圖則，RGE 簽岩土報告。",
      viewBox: "0 0 720 470",
      svg: `
        <rect width="720" height="470" rx="16" fill="#f4f6f9"/>
        <g font-family="'Noto Sans HK','PingFang HK','Microsoft JhengHei',sans-serif">
          <rect x="16" y="14" width="688" height="52" rx="10" fill="#1b3a5c"/>
          <text x="360" y="37" text-anchor="middle" fill="#ffffff" font-size="17.5" font-weight="800">Cap. 123A Reg. 12｜邊個負責畫圖同簽名？（簽名＝承擔全部設計責任）</text>
          <text x="360" y="56" text-anchor="middle" fill="#cce0f5" font-size="12">Reg. 12(1) 原則：AP 統籌簽一般圖 → Reg. 12(2) 結構歸 RSE（Reg. 12(3)-(4) 例外）→ Reg. 12(5) 指定岩土文件歸 RGE</text>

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
          <text x="498" y="161" fill="#5c3804" font-size="12" font-weight="700">• 水井相關岩土文件</text>
          <text x="498" y="179" fill="#5c3804" font-size="12" font-weight="700">• 適建性評估、地盤平整岩土文件</text>
          <text x="498" y="197" fill="#5c3804" font-size="12" font-weight="700">• ELS 要入則兼深逾 4.5 米嘅岩土文件</text>
          <text x="498" y="215" fill="#5c3804" font-size="12" font-weight="700">• 地基岩土資料、SI 報告、指定區 GI 圖</text>
          <text x="498" y="233" fill="#5c3804" font-size="12" font-weight="700">• 拆卸岩土資料及穩定報告</text>
          <text x="498" y="257" fill="#9c2b24" font-size="12" font-weight="800">ELS 圖則由 RSE 簽</text>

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
            <text x="630" y="440" text-anchor="middle" fill="#7a2520" font-size="11">例：切走原有樑身</text>
          </g>
        </g>`,
      note: "第 12(3) 條只涉及指定結構文件。第 12(5) 條列明嘅岩土文件仍由 RGE 負責。"
    }],

    "reg123a-part5-supervision-handover": [{
      caption: "Part 5 監工分工 × Reg. 22 離任自動停工機制（SE 面試必問責任鏈）",
      ariaLabel: "左欄比較 Reg. 37 AP、RSE、RGE 定期監督同委任 TCP，右欄講 Reg. 40 同 41 註冊承建商地盤存圖、持續監督、委任 TCP 同留紀錄十二個月；下方顯示 Reg. 22(2)、(5) 同 (6)：只要 AP、RSE、RGE、RC 或者 TCP 離任，對應嗰截工程就自動要即停，專業人士或承建商要委任新人兼通知 BA，TCP 要委任新人，另按要求報變更。",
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
      note: "第 37 條講專業人士定期監督，第 41 條講承建商持續監督。有人離任就按第 22 條判斷停工範圍。"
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

  Object.assign(boDiagramCatalog, {"reg123a-rge-audit-0":[{"caption":"① 地盤本身有斜度","ariaLabel":"剖面例子一：兩條地界之間係一幅 20 度緩坡，超過 15 度，符合 APP-25 2(a)(i)。","viewBox":"0 0 340 163","svg":"<g font-family=\"sans-serif\" font-size=\"13\" fill=\"#17324c\">\n<rect width=\"340\" height=\"163\" rx=\"8\" fill=\"#f5f8fb\"/>\n<rect x=\"52\" y=\"22\" width=\"226\" height=\"123\" fill=\"#e7f3ef\"/>\n<path d=\"M52 132 L278 49.7 V145 H52Z\" fill=\"#d8c4a4\"/>\n<path d=\"M52 132 L278 49.7\" fill=\"none\" stroke=\"#765130\" stroke-width=\"3\"/>\n<path d=\"M52 24 V145 M278 24 V145\" stroke=\"#24516d\" stroke-width=\"1.5\" stroke-dasharray=\"4 3\"/>\n<path d=\"M52 132 H162\" stroke=\"#24516d\" stroke-dasharray=\"4 3\"/>\n<path d=\"M99 132 A47 47 0 0 0 96.2 115.9\" fill=\"none\" stroke=\"#24516d\" stroke-width=\"1.5\"/>\n<text x=\"52\" y=\"19\" text-anchor=\"middle\">地界</text><text x=\"278\" y=\"19\" text-anchor=\"middle\">地界</text>\n<text x=\"165\" y=\"52\" text-anchor=\"middle\" font-weight=\"bold\">地盤範圍</text>\n<text x=\"120\" y=\"124\" font-weight=\"bold\">20°</text>\n</g>","note":"地界到地界係 20°，超過 15°。單憑呢項，總建築圖則已應附岩土評估。"}],"reg123a-rge-audit-1":[{"caption":"③ 挖掘面長度與深度","ariaLabel":"第③點挖掘條件，標示挖掘面長度、挖深同由牆趾向下 45° 嘅斜面","viewBox":"0 0 340 195","svg":"<g font-size=\"11.5\" fill=\"#17324c\" font-family=\"sans-serif\"><rect width=\"340\" height=\"195\" rx=\"8\" fill=\"#f7fafc\"/><path d=\"M12 40 H80 V135 H230 V40 H325 V155 H12Z\" fill=\"#d6bf9a\"/><path d=\"M80 40 V135 H230 V40\" fill=\"none\" stroke=\"#795b37\" stroke-width=\"3\"/><path d=\"M66 40 V135 M60 40 H72 M60 135 H72\" stroke=\"#245b9b\" stroke-width=\"2\"/><text x=\"85\" y=\"90\">深 &gt;7.5m</text><text x=\"90\" y=\"25\">挖掘面長 &gt;10m（平面）</text><path d=\"M245 15 V40 H285\" stroke=\"#65758a\" stroke-width=\"6\" fill=\"none\"/><path d=\"M245 40 L320 115\" stroke=\"#ad531b\" stroke-dasharray=\"4 3\"/><text x=\"270\" y=\"70\">45°</text><text x=\"12\" y=\"175\">另查牆趾45°下方或填海地 -1mHKPD</text></g>","note":"示意圖，非按比例。門檻及 AND/OR 以背後原理文字為準。"}],"reg123a-rge-audit-2":[{"caption":"ELS：長度、深度、影響範圍","ariaLabel":"ELS：長度、深度、影響範圍","viewBox":"0 0 340 195","svg":"<g font-size=\"11.5\" fill=\"#17324c\" font-family=\"sans-serif\"><rect width=\"340\" height=\"195\" rx=\"8\" fill=\"#f7fafc\"/><path d=\"M8 55 H100 V145 H220 V55 H330 V166 H8Z\" fill=\"#d6bf9a\"/><path d=\"M100 55 V145 H220 V55\" stroke=\"#65758a\" stroke-width=\"4\" fill=\"none\"/><path d=\"M100 145 L10 55 M220 145 L310 55\" stroke=\"#ad531b\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><rect x=\"22\" y=\"20\" width=\"40\" height=\"35\" fill=\"#7892ae\"/><text x=\"20\" y=\"15\">舊樓</text><text x=\"115\" y=\"78\">深 &gt;2.5m</text><text x=\"115\" y=\"100\">深 &gt;4.5m</text><text x=\"115\" y=\"120\">另查 RGE</text><text x=\"230\" y=\"100\">45°</text><text x=\"8\" y=\"185\">平面長 &gt;5m；三條件 AND</text></g>","note":"示意圖，非按比例。門檻及 AND/OR 以背後原理文字為準。"}],"reg123a-rge-audit-3":[{"caption":"APP-56 第 3 段｜地段內同外圍 10 米帶","ariaLabel":"綠色係地段，藍色係地界外 10 米帶。第②項計綠加藍嘅整體坡度，第③項只查藍色帶嘅現有坡，第④項查綠色或藍色範圍嘅舊牆。","viewBox":"0 0 360 227","svg":"<g font-family=\"Noto Sans CJK TC, Microsoft JhengHei, sans-serif\" font-size=\"14\" fill=\"#183347\"><rect x=\"1\" y=\"1\" width=\"358\" height=\"225\" rx=\"10\" fill=\"#f7fafc\" stroke=\"#dbe7ee\"/><rect x=\"25\" y=\"24\" width=\"249\" height=\"100\" fill=\"#e8f2fa\"/><path d=\"M25 24 H274 V124 H25Z\" stroke=\"#6a7e8b\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\" fill=\"none\"/><rect x=\"105\" y=\"52\" width=\"121\" height=\"45\" fill=\"#d3ebe0\"/><path d=\"M105 52 H226 V97 H105Z\" stroke=\"#334e60\" stroke-width=\"2\" fill=\"none\"/><text x=\"164\" y=\"80\" text-anchor=\"middle\" font-weight=\"bold\">地段</text><path d=\"M25 73 H105 M25 67 V79 M105 67 V79\" stroke=\"#9a441a\" stroke-width=\"2\" fill=\"none\"/><text x=\"38\" y=\"64\" >10 米</text><text x=\"232\" y=\"48\" >外圍</text><text x=\"16\" y=\"151\" >① 地段最大坡度 &gt;15°</text><text x=\"16\" y=\"172\" >② 綠＋藍｜整體坡度 ≥15°</text><text x=\"16\" y=\"193\" >③ 只睇藍色帶｜舊坡 &gt;30° 或高 &gt;1.5 米</text><text x=\"16\" y=\"214\" >④ 綠或藍｜舊牆高 &gt;1.5 米</text></g>","note":"第②項量虛線圍住嘅整個範圍。第③項量地界外嘅藍色帶。平面示意，非按比例。"}],"reg123a-rge-audit-4":[{"caption":"RGE 文件責任判斷","ariaLabel":"RGE 文件責任判斷","viewBox":"0 0 340 195","svg":"<g font-size=\"11.5\" fill=\"#17324c\" font-family=\"sans-serif\"><rect width=\"340\" height=\"195\" rx=\"8\" fill=\"#f7fafc\"/><rect x=\"35\" y=\"10\" width=\"270\" height=\"35\" rx=\"6\" fill=\"#dcebf7\"/><text x=\"170\" y=\"32\" text-anchor=\"middle\">先查工程及適用入則條件</text><path d=\"M170 45 V65\" stroke=\"#54677b\" stroke-width=\"2\"/><rect x=\"35\" y=\"65\" width=\"270\" height=\"35\" rx=\"6\" fill=\"#e1efe4\"/><text x=\"170\" y=\"87\" text-anchor=\"middle\">有指定岩土文件？</text><path d=\"M170 100 V115 H85 V130 M170 115 H255 V130\" stroke=\"#54677b\" fill=\"none\"/><rect x=\"8\" y=\"130\" width=\"155\" height=\"45\" rx=\"6\" fill=\"#f6e3c8\"/><rect x=\"177\" y=\"130\" width=\"155\" height=\"45\" rx=\"6\" fill=\"#e1efe4\"/><text x=\"85\" y=\"150\" text-anchor=\"middle\">有：RGE 簽岩土</text><text x=\"85\" y=\"166\" text-anchor=\"middle\">其他文件按分工簽</text><text x=\"255\" y=\"150\" text-anchor=\"middle\">冇：第 12(5) 條不適用</text><text x=\"255\" y=\"166\" text-anchor=\"middle\">查其他適用要求</text></g>","note":"呢張圖只講簽文件。監工同完工核證按個別工程分工。"}],"reg123a-app25-nearby-slope":[{"caption":"② 地盤平坦，地界外有又高又陡嘅坡","ariaLabel":"剖面例子二：地盤本身 0 度。地界外 3 米有一幅 35 度、高 8 米嘅斜坡，符合 APP-25 2(a)(ii)。","viewBox":"0 0 340 176","svg":"<g font-family=\"sans-serif\" font-size=\"13\" fill=\"#17324c\">\n<rect width=\"340\" height=\"176\" rx=\"8\" fill=\"#f5f8fb\"/>\n<rect x=\"28\" y=\"24\" width=\"123\" height=\"102\" fill=\"#e7f3ef\"/>\n<path d=\"M28 112 H177.4 L277.95 41.6 H314 V128 H28Z\" fill=\"#d8c4a4\"/>\n<path d=\"M28 112 H177.4 L277.95 41.6 H314\" fill=\"none\" stroke=\"#765130\" stroke-width=\"3\"/>\n<path d=\"M28 24 V125 M151 24 V153\" stroke=\"#24516d\" stroke-width=\"1.5\" stroke-dasharray=\"4 3\"/>\n<path d=\"M177.4 112 H298 M278 41.6 H298\" stroke=\"#24516d\" stroke-dasharray=\"4 3\"/>\n<path d=\"M298 41.6 V112 M294 41.6 H302 M294 112 H302\" stroke=\"#a04e20\" stroke-width=\"1.8\"/>\n<path d=\"M177.4 115 V148 M151 145 H177.4 M151 141 V149 M177.4 141 V149\" fill=\"none\" stroke=\"#24516d\" stroke-width=\"1.5\"/>\n<path d=\"M229 112 A51.6 51.6 0 0 0 219.7 82.4\" fill=\"none\" stroke=\"#24516d\" stroke-width=\"1.5\"/>\n<text x=\"28\" y=\"19\" text-anchor=\"middle\">地界</text><text x=\"151\" y=\"19\" text-anchor=\"middle\">地界</text>\n<text x=\"89\" y=\"70\" text-anchor=\"middle\" font-weight=\"bold\">地盤 0°</text>\n<text x=\"192\" y=\"104\" font-weight=\"bold\">35°</text>\n<text x=\"305\" y=\"82\" font-weight=\"bold\">8 米</text>\n<text x=\"164\" y=\"166\" text-anchor=\"middle\" font-weight=\"bold\">地界至坡腳 3 米</text>\n</g>","note":"3 米係離地盤有幾近。8 米係斜坡有幾高。呢個例子符合第②項，所以總建築圖則應附岩土評估。"}],"reg123a-app25-retaining-wall":[{"caption":"④ 擋土牆三個尺寸點量","ariaLabel":"剖面例子顯示牆兩邊地面高差 7 米。平面例子顯示地盤外有一段長 8 米、離地界 4 米嘅牆，成段位於距地盤 6 米範圍。","viewBox":"0 0 360 385","svg":"<g font-family=\"Noto Sans CJK TC, Microsoft JhengHei, sans-serif\" font-size=\"14\" fill=\"#172f3e\">\n  <rect x=\"1\" y=\"1\" width=\"358\" height=\"383\" rx=\"12\" fill=\"#f7fafc\" stroke=\"#dbe6ed\"/>\n  <text x=\"20\" y=\"29\" font-size=\"16\" font-weight=\"bold\">剖面｜先量擋土高度</text>\n  <path d=\"M24 66 H161 V150 H24Z\" fill=\"#ddc8a4\"/>\n  <path d=\"M171 144 H337 V150 H171Z\" fill=\"#ddc8a4\"/>\n  <path d=\"M24 66 H161 M171 144 H337\" stroke=\"#745736\" stroke-width=\"2\"/>\n  <path d=\"M166 56 V152\" stroke=\"#334e60\" stroke-width=\"10\"/>\n  <path d=\"M172 66 H228 M172 144 H228\" stroke=\"#647e90\" stroke-dasharray=\"4 3\"/>\n  <path d=\"M219 66 V144 M214 66 H224 M214 144 H224\" stroke=\"#ad531b\" stroke-width=\"2\"/>\n  <text x=\"233\" y=\"110\" fill=\"#8a4218\" font-weight=\"bold\">7 米</text>\n  <text x=\"39\" y=\"59\">牆後地面</text>\n  <text x=\"258\" y=\"138\">牆前地面</text>\n  <path d=\"M20 167 H340\" stroke=\"#dbe6ed\"/>\n  <text x=\"20\" y=\"193\" font-size=\"16\" font-weight=\"bold\">平面｜地盤外嘅牆要量兩樣</text>\n  <rect x=\"25\" y=\"221\" width=\"225\" height=\"84\" fill=\"#e8f2fc\"/>\n  <path d=\"M25 221 H250\" stroke=\"#5988ae\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\"/>\n  <text x=\"255\" y=\"225\" fill=\"#245377\">距地盤 6 米</text>\n  <rect x=\"25\" y=\"305\" width=\"225\" height=\"59\" fill=\"#e5f2ea\" stroke=\"#507c61\" stroke-width=\"1.5\"/>\n  <text x=\"139\" y=\"337\" text-anchor=\"middle\" font-weight=\"bold\">地盤</text>\n  <text x=\"255\" y=\"310\" fill=\"#3d654e\">地界</text>\n  <path d=\"M83 249 H195\" stroke=\"#334e60\" stroke-width=\"6\" stroke-linecap=\"round\"/>\n  <path d=\"M83 255 V265 M195 255 V265 M83 261 H195\" stroke=\"#ad531b\" stroke-width=\"1.5\"/>\n  <text x=\"139\" y=\"282\" fill=\"#8a4218\" text-anchor=\"middle\" font-weight=\"bold\">牆段長 8 米</text>\n  <path d=\"M207 249 V305 M202 249 H212 M202 305 H212\" stroke=\"#245377\" stroke-width=\"1.7\"/>\n  <text x=\"215\" y=\"281\" fill=\"#245377\" font-weight=\"bold\">離地界 4 米</text>\n</g>","note":"幅牆擋土高 7 米，離地界 4 米。圖中 8 米長嘅牆段都喺距地盤 6 米內，所以新樓入則應附岩土評估。"}],"reg123a-app56-new-wall-slope":[{"caption":"APP-56 第 4 段｜新造坡牆超標位","ariaLabel":"剖面標示新牆高超過 1.5 米、新坡斜過 30 度或者高過 1.5 米、牆加坡總高超過 1.5 米、擋土高度除以牆闊大過 2，以及牆用磚石或混凝土以外物料時，會超出豁免條件。","viewBox":"0 0 360 213","svg":"<g font-family=\"Noto Sans CJK TC, Microsoft JhengHei, sans-serif\" font-size=\"13\" fill=\"#183347\">\n<rect x=\"1\" y=\"1\" width=\"358\" height=\"211\" rx=\"10\" fill=\"#f7fafc\" stroke=\"#dbe7ee\"/>\n<text x=\"14\" y=\"24\" font-size=\"15\" font-weight=\"bold\">剖面｜由牆腳低地面量到坡頂</text>\n<path d=\"M50 133 H105 V91 H135 L210 55 H290 V139 H50Z\" fill=\"#dfd2b9\"/>\n<path d=\"M50 133 H85 M105 91 H135 L210 55 H290\" fill=\"none\" stroke=\"#334e60\" stroke-width=\"2\"/>\n<rect x=\"85\" y=\"90\" width=\"20\" height=\"45\" fill=\"#628095\"/>\n<path d=\"M46 91 H84 M46 133 H85 M210 55 H308 M105 133 H308 M135 91 H223\" fill=\"none\" stroke=\"#69808f\" stroke-dasharray=\"4 3\"/>\n<path d=\"M46 91 V133 M42 91 H50 M42 133 H50 M306 55 V133 M302 55 H310 M302 133 H310 M85 142 V152 M105 142 V152 M85 147 H105\" fill=\"none\" stroke=\"#9a441a\" stroke-width=\"1.7\"/>\n<text x=\"13\" y=\"77\">牆高 &gt;1.5 米</text>\n<text x=\"139\" y=\"85\">坡度 &gt;30°</text><text x=\"214\" y=\"77\">或坡高 &gt;1.5 米</text>\n<text x=\"65\" y=\"168\">牆闊</text>\n<text x=\"327\" y=\"96\" text-anchor=\"middle\" fill=\"#8a4218\">牆＋坡</text>\n<text x=\"327\" y=\"112\" text-anchor=\"middle\" fill=\"#8a4218\">&gt;1.5 米</text>\n<text x=\"14\" y=\"197\" font-weight=\"bold\">高闊比 &gt;2 或用磚石、混凝土以外物料</text>\n</g>","note":"圖上任何一項超標，就過唔到 APP-56 新造工程條件。剖面非按比例。"}]});
  const reg123aSiteFormationGuide = [
    "**村屋平整幾時超出豁免？** 以下任何一項出現，就過唔到 APP-56 嘅平整豁免條件。",
    "**現況（APP-56 第 3 段）**",
    "① 地段由地界到地界，最大坡度**超過 15°**。",
    "② **整體坡度包地段內。** 由地界向外擴 10 米，量外圍線圈住嘅成個範圍（地段內加外圍帶）。整體坡度**達到 15° 或以上**就超標。",
    "③ **舊斜坡只查地界外 10 米帶。** 呢項唔包完全喺地段內嘅斜坡。外圍帶有斜坡**斜過 30° 或者高過 1.5 米**就超標。",
    "④ 地段內或地界外 10 米內，有現有擋土牆或平台牆**高過 1.5 米**。",
    "[[diagram:reg123a-rge-audit-3]]",
    "**擬建工程（APP-56 第 4 段）**",
    "⑤ 新擋土牆或平台牆**高過 1.5 米**，或者新擋土牆嘅**擋土高度 ÷ 牆闊大過 2**，或者牆用咗磚石、混凝土以外嘅物料。",
    "⑥ 新斜坡**斜過 30° 或者高過 1.5 米**。",
    "⑦ 新擋土牆同相接新坡加埋**高過 1.5 米**。",
    "[[diagram:reg123a-app56-new-wall-slope]]",
    "**過唔到豁免但仍要做平整。** 開工前要交平整圖畀屋宇署批（APP-56 第 5 段，BA5 見 APP-60）。",
    "**AP 簽總布局圖（General Layout Plan）。** 圖上標明地盤位置、工程範圍，同地面排水點樣接駁公共排水渠（APP-141 附錄 B 第 4 項）。",
    "**要交岩土圖或計算，就要委任 RGE。** 由 RGE 製備同簽署第 8(1)(bb) 條要求嘅岩土圖同計算。"
  ].join("\n");

  const provisions = {
    r1: {
      "part": "1",
      "title": "規例叫咩名？",
      "enTitle": "Citation",
      "headings": {},
      "entries": [
        [
          "正文",
          "《建築物（管理）規例》英文簡稱 B(A)R，章號係 Cap. 123A。"
        ]
      ],
      "english": [
        [
          "",
          "These regulations may be cited as the Building (Administration) Regulations."
        ]
      ],
      "principle": "查法例要分清楚章號。\n**例子**　BO 第 25 條講改用途，管理規例第 25 條講完工。",
      "boRefs": [
        "§38",
        "§14AA"
      ],
      "otherRegRefs": [
        "cap123n"
      ],
      "clausePrinciples": {
        "正文": "查法例要分清楚章號。\n**例子**　BO 第 25 條講改用途，管理規例第 25 條講完工。"
      }
    },
    r2: {
      "part": "1",
      "title": "日常用語同法例定義有咩分別？",
      "enTitle": "Interpretation",
      "headings": {},
      "entries": [
        [
          "大型挖掘工程",
          "Bulk excavation 一般包括挖泥。做 GI、公用設施坑道、排水渠、污水渠、樁或沉箱而挖嘅泥除外。"
        ],
        [
          "岩土設計假定",
          "Geotechnical design assumption 係用嚟證明樓宇、街道或土地安全嘅設計前提。包括地質、水況、地盤歷史、管線、現有平整工程、附近地基、抗剪強度、施工影響同其他岩土因素。"
        ],
        [
          "印本",
          "Hard copy 係紙本，或者其他直接用眼就睇到嘅實體文件。"
        ],
        [
          "地盤平整圖",
          "Site formation plans 指第 8(1)(bb) 條列明嘅圖則。"
        ],
        [
          "名冊",
          "AP、RSE、RGE、RI 分別對應 BO §3(1)、BO §3(3)、BO §3(3A)、BO §3(3B) 嘅名冊。"
        ],
        [
          "水務",
          "用 Cap. 102 第 2 條嘅定義理解 water authority 同 waterworks。"
        ]
      ],
      "english": [
        [
          "",
          "In these regulations, unless the context otherwise requires—"
        ],
        [
          "",
          "authorized persons’ register (認可人士名冊) means the register kept under section 3(1) of the Ordinance;"
        ],
        [
          "",
          "bulk excavation (大型挖掘工程) means all excavation except excavation for ground investigation, public utility trenches, drains, sewers, piles or caissons;"
        ],
        [
          "",
          "geotechnical design assumption (岩土設計假定) means an assumption regarding— (a)geological conditions; (b)groundwater and surfacewater conditions; (c)site history; (d)location and nature of services, utilities, drains and sewers; (e)existing site formation; (f)foundations of existing buildings (whether on the site or adjacent or nearby); (g)shear strength of materials; (h)effect of the proposed works; and (i)any other geotechnical matters, on the basis of which the margin of safety of any building, street or natural, formed or man-made land is demonstrated to be adequate in a submission to the Building Authority;"
        ],
        [
          "",
          "geotechnical engineers’ register (岩土工程師名冊) means the register kept under section 3(3A) of the Ordinance;"
        ],
        [
          "",
          "hard copy form (印本形式) means a paper form or similar form capable of being read without the aid of any equipment;"
        ],
        [
          "",
          "inspectors’ register (檢驗人員名冊) means the register kept under section 3(3B) of the Ordinance;"
        ],
        [
          "",
          "site formation plans (地盤平整工程圖則) means the site formation plans prescribed in regulation 8;"
        ],
        [
          "",
          "structural engineers’ register (結構工程師名冊) means the register kept under section 3(3) of the Ordinance;"
        ],
        [
          "",
          "water authority (水務監督) and waterworks (水務設施) have the meaning assigned to them by section 2 of the Waterworks Ordinance (Cap. 102)."
        ]
      ],
      "principle": "工程叫咩名會影響要交邊份圖。\n**例子**　同一地盤先鑽孔再挖地庫，兩次挖泥嘅分類可以唔同。",
      "boRefs": [
        "§2",
        "§3",
        "§21"
      ],
      "clausePrinciples": {
        "大型挖掘工程": "分類睇用途。\n**例子**　挖一個深樁孔，單憑深度唔會變成大型挖掘。",
        "岩土設計假定": "計算結果取決於輸入資料。\n**例子**　假設地下水位喺坑底以下，開挖時發現水位更高，就要重新評估原設計。",
        "印本": "份數要求取決於交件形式。\n**例子**　USB 入面嘅 PDF 要用設備開，唔算印本。",
        "地盤平整圖": "法例要求交代施工影響。\n**例子**　只畫完工後地面高度，睇唔到施工期間點排水。",
        "名冊": "每份名冊對應唔同職責。\n**例子**　有工程師專業資格，仍要查 RSE 名冊先知道可否以 RSE 身份簽圖。",
        "水務": "水源影響由邊個出證明。\n**例子**　用公共供水同用獲准嘅井水，要按第 25A 條準備唔同文件。"
      }
    },
    r3: {
      "part": "2",
      "title": "邊啲資格同經驗可以申請入冊？",
      "enTitle": "Qualification for inclusion in register",
      "headings": {},
      "entries": [
        [
          "(1)",
          "申請 AP 建築師名單，要係註冊建築師，再符合第 3(6) 條。"
        ],
        [
          "(2)",
          "申請 AP 工程師名單，要係土木或結構界別嘅註冊專業工程師（RPE），再符合第 3(6) 條。"
        ],
        [
          "(3)",
          "申請 AP 測量師名單，要係註冊專業測量師，再符合第 3(6) 條。"
        ],
        [
          "(4)",
          "申請 RSE 要兼顧專業資格同香港經驗。"
        ],
        [
          "(4)(a)",
          "結構 RPE 可以申請。土木 RPE 亦可以，但結構工程師註冊事務委員會要認可佢嘅結構實務經驗。"
        ],
        [
          "(4)(b)",
          "兩類申請人都要符合第 3(6) 條。"
        ],
        [
          "(4A)",
          "申請 RGE 要具備以下兩項。"
        ],
        [
          "(4A)(a)",
          "係岩土界別嘅 RPE。"
        ],
        [
          "(4A)(b)",
          "符合第 3(6) 條。"
        ],
        [
          "(4B)",
          "申請 RI 建築師名單，以下三條路揀一條。"
        ],
        [
          "(4B)(a)",
          "建築師名單嘅 AP，跟第 3(8) 條。"
        ],
        [
          "(4B)(b)",
          "註冊建築師，跟第 3(9) 條。"
        ],
        [
          "(4B)(c)",
          "按 BO §3(7AA)(b)(i) 獲提名。"
        ],
        [
          "(4C)",
          "申請 RI 工程師名單，按資格揀以下其中一條路。"
        ],
        [
          "(4C)(a)",
          "工程師名單嘅 AP 或 RSE，跟第 3(8) 條。"
        ],
        [
          "(4C)(b)",
          "建造或結構 RPE，跟第 3(9) 條。"
        ],
        [
          "(4C)(c)",
          "屋宇裝備（建造）、土木或材料（建造）RPE，跟第 3(10) 條。"
        ],
        [
          "(4C)(d)",
          "按 BO §3(7AA)(b)(ii) 獲提名。"
        ],
        [
          "(4D)",
          "申請 RI 測量師名單，按資格揀以下其中一條路。"
        ],
        [
          "(4D)(a)",
          "測量師名單嘅 AP，跟第 3(8) 條。"
        ],
        [
          "(4D)(b)",
          "建築測量組別嘅註冊專業測量師，跟第 3(9) 條。"
        ],
        [
          "(4D)(c)",
          "工料測量組別嘅註冊專業測量師，跟第 3(10) 條。"
        ],
        [
          "(4D)(d)",
          "按 BO §3(7AA)(b)(iii) 獲提名。"
        ],
        [
          "(4E)",
          "以下申請人可以省卻 RI 註冊事務委員會推薦呢一步。仍要按第 4(1A) 條交證明。"
        ],
        [
          "(4E)(a)",
          "第 3(4B)(a) 條或第 3(4B)(c) 條。"
        ],
        [
          "(4E)(b)",
          "第 3(4C)(a) 條或第 3(4C)(d) 條。"
        ],
        [
          "(4E)(c)",
          "第 3(4D)(a) 條或第 3(4D)(d) 條。"
        ],
        [
          "(6)",
          "AP、RSE、RGE 申請人，過去 3 年內要有連續 1 年香港實務經驗，並獲相關委員會認可。"
        ],
        [
          "(7)",
          "RI 另有經驗要求，按申請途徑睇第 3(8) 條、第 3(9) 條或第 3(10) 條。"
        ],
        [
          "(8)",
          "用上述 AP 或 RSE 途徑，要向 BA 證明過去 7 年內，曾以 AP、RSE、註冊建築師、RPE 或註冊專業測量師身份，在香港取得合適嘅樓宇修葺保養實務經驗。"
        ],
        [
          "(9)",
          "適用嘅註冊建築師、建造或結構 RPE、建築測量師，過去 3 年要累積至少 1 年獲委員會認可嘅香港樓宇興建、修葺及保養經驗。"
        ],
        [
          "(10)",
          "其餘指定工程界別同工料測量師，要累積至少 3 年獲委員會認可嘅香港樓宇興建、修葺及保養經驗，當中至少 1 年喺申請前 3 年內。"
        ]
      ],
      "english": [
        [
          "(1)",
          "A person shall not be included in the list of architects in the authorized persons’ register unless he is a registered architect and complies with paragraph (6)."
        ],
        [
          "(2)",
          "A person shall not be included in the list of engineers in the authorized persons’ register unless he is a registered professional engineer in the civil or structural engineering discipline and complies with paragraph (6)."
        ],
        [
          "(3)",
          "A person shall not be included in the list of surveyors in the authorized persons’ register unless he is a registered professional surveyor and complies with paragraph (6)."
        ],
        [
          "(4)",
          "A person shall not be included in the structural engineers’ register unless he—"
        ],
        [
          "(4)(a)",
          "is a registered professional engineer in the structural or the civil engineering discipline, and in the latter case unless he has such practical experience in structural engineering as may be approved by the Structural Engineers Registration Committee; and"
        ],
        [
          "(4)(b)",
          "complies with paragraph (6)."
        ],
        [
          "(4A)",
          "A person shall not be included in the geotechnical engineers’ register unless he—"
        ],
        [
          "(4A)(a)",
          "is a registered professional engineer in the geotechnical engineering discipline; and"
        ],
        [
          "(4A)(b)",
          "complies with paragraph (6)."
        ],
        [
          "(4B)",
          "A person must not be included in the list of architects in the inspectors’ register unless—"
        ],
        [
          "(4B)(a)",
          "the person is an authorized person in the list of architects in the authorized persons’ register and complies with paragraph (8);"
        ],
        [
          "(4B)(b)",
          "the person is a registered architect and complies with paragraph (9); or"
        ],
        [
          "(4B)(c)",
          "the person is nominated in accordance with section 3(7AA)(b)(i) of the Ordinance."
        ],
        [
          "(4C)",
          "A person must not be included in the list of engineers in the inspectors’ register unless—"
        ],
        [
          "(4C)(a)",
          "the person is an authorized person in the list of engineers in the authorized persons’ register, or a registered structural engineer, and complies with paragraph (8);"
        ],
        [
          "(4C)(b)",
          "the person is a registered professional engineer in the building or structural engineering discipline and complies with paragraph (9);"
        ],
        [
          "(4C)(c)",
          "the person is a registered professional engineer in the building services (building), civil or materials (building) engineering discipline and complies with paragraph (10); or"
        ],
        [
          "(4C)(d)",
          "the person is nominated in accordance with section 3(7AA)(b)(ii) of the Ordinance."
        ],
        [
          "(4D)",
          "A person must not be included in the list of surveyors in the inspectors’ register unless—"
        ],
        [
          "(4D)(a)",
          "the person is an authorized person in the list of surveyors in the authorized persons’ register and complies with paragraph (8);"
        ],
        [
          "(4D)(b)",
          "the person is a registered professional surveyor in the building surveying division and complies with paragraph (9);"
        ],
        [
          "(4D)(c)",
          "the person is a registered professional surveyor in the quantity surveying division and complies with paragraph (10); or"
        ],
        [
          "(4D)(d)",
          "the person is nominated in accordance with section 3(7AA)(b)(iii) of the Ordinance."
        ],
        [
          "(4E)",
          "A person falling within—"
        ],
        [
          "(4E)(a)",
          "subparagraph (a) or (c) of paragraph (4B);"
        ],
        [
          "(4E)(b)",
          "subparagraph (a) or (d) of paragraph (4C); or"
        ],
        [
          "(4E)(c)",
          "subparagraph (a) or (d) of paragraph (4D),"
        ],
        [
          "(4E)",
          "may be included, as provided in that paragraph, in the list of architects, the list of engineers or the list of surveyors in the inspectors’ register without recommendation by an Inspectors Registration Committee."
        ],
        [
          "(6)",
          "Subject to paragraph (7), every applicant under this regulation shall, for a continuous period of 1 year within the 3 years preceding the date of his application, have had such practical experience gained in Hong Kong as the Registration Committee considers appropriate in the case of his application."
        ],
        [
          "(7)",
          "Paragraph (6) does not apply to an applicant for inclusion in the inspectors’ register."
        ],
        [
          "(8)",
          "An applicant for inclusion in the inspectors’ register under paragraph (4B)(a), (4C)(a) or (4D)(a) must satisfy the Building Authority that, within the 7 years preceding the date of application, the applicant has had appropriate practical experience gained in Hong Kong in any building repair and maintenance project as an authorized person, registered structural engineer, registered architect, registered professional engineer or registered professional surveyor."
        ],
        [
          "(9)",
          "An applicant for inclusion in the inspectors’ register under paragraph (4B)(b), (4C)(b) or (4D)(b) must, for a period or periods in aggregate of not less than 1 year within the 3 years preceding the date of application, have had the practical experience in building construction, repair and maintenance gained in Hong Kong that the Inspectors Registration Committee considers appropriate in the case of the application."
        ],
        [
          "(10)",
          "An applicant for inclusion in the inspectors’ register under paragraph (4C)(c) or (4D)(c) must, for a period or periods in aggregate of not less than 3 years and of which at least 1 year falls within the 3 years preceding the date of application, have had the practical experience in building construction, repair and maintenance gained in Hong Kong that the Inspectors Registration Committee considers appropriate in the case of the application."
        ]
      ],
      "principle": "先揀名冊，再睇自己屬於邊條申請途徑。連續年資同累積年資有分別。\n**例子**　同樣做過兩段半年工程，申請 AP 同申請 RI 嘅計法可以唔同。",
      "clausePrinciples": {
        "(1)": "已有專業註冊，仍要證明熟悉香港實務。\n**例子**　海外工作多年，返港只做咗半年，未夠指定年期。",
        "(2)": "界別同實務經驗要分開查。\n**例子**　土木 RPE 可以用呢條路申請 AP，申請 RSE 就要另睇第 3(4) 條。",
        "(3)": "名冊按專業分組。\n**例子**　有測量學位，仍要先取得專業註冊。",
        "(4)": "結構設計需要相關實務。\n**例子**　土木 RPE 申請時要交代自己做過邊啲結構設計。",
        "(4A)": "岩土工作有獨立名冊。\n**例子**　做過斜坡工程嘅土木 RPE，仍要核對自己嘅註冊界別。",
        "(4B)": "現任 AP 同其他建築師要交嘅經驗證明唔同。\n**例子**　已經係建築師名單嘅 AP，可以用香港樓宇維修項目證明經驗。",
        "(4C)": "即使同樣係工程師，年資要求都可以唔同。\n**例子**　結構 RPE 同 RSE 申請 RI，要分開睇。",
        "(4D)": "不同組別嘅實務範圍有差異。\n**例子**　工料測量師要睇三年累積經驗嗰條路。",
        "(4E)": "免推薦只係少一個程序。\n**例子**　RSE 申請 RI，仍要向 BA 證明相關經驗。",
        "(6)": "連續即係中間冇斷開。\n**例子**　兩段各半年，中間停工三個月，加埋一年都唔符合。",
        "(7)": "三條路嘅計時方法唔同。\n**例子**　申請 RI 前先睇自己用 RSE 定 RPE 身份申請。",
        "(8)": "7 年係回望期。\n**例子**　兩年前監督過外牆維修，可以提交資料俾 BA 評估，毋須做足七年。",
        "(9)": "呢度容許累積。\n**例子**　兩段各半年，時間都喺過去三年內，可以合計。",
        "(10)": "同時睇總年資同近期經驗。\n**例子**　以前有五年經驗，近三年只有半年，近期經驗仍然未夠。",
        "(4)(a)": "要分清專業界別同親手做過嘅工作。\n**例子**　土木 RPE 只交道路排程，委員會未必睇到結構設計經驗。",
        "(4)(b)": "實務年期係另一個門檻。\n**例子**　結構 RPE 一直喺外地工作，仍要核對最近三年嘅本地年資。",
        "(4A)(a)": "註冊界別要配合申請嘅名冊。\n**例子**　即使曾負責地基項目，亦要有岩土 RPE 資格。",
        "(4A)(b)": "要有近期本地實務經驗。\n**例子**　岩土 RPE 五年前做過兩年香港工程，單靠嗰兩年過唔到第 3(6) 條。",
        "(4B)(a)": "AP 可以用近期維修經驗申請。\n**例子**　建築師 AP 做過外牆翻新，交代自己點檢查同跟進。",
        "(4B)(b)": "註冊建築師有獨立途徑。\n**例子**　未係 AP，可以按第 3(9) 條計累積經驗。",
        "(4B)(c)": "提名係法例指定嘅另一條途徑。\n**例子**　一般僱主推薦信本身唔等同法定提名。",
        "(4C)(a)": "工程師名單 AP 同 RSE 都可以用呢項。\n**例子**　RSE 可交舊樓混凝土修葺經驗俾 BA 評估。",
        "(4C)(b)": "結構 RPE 可以用累積經驗。\n**例子**　兩年內先後做咗八個月同四個月合資格工程，可合計一年。",
        "(4C)(c)": "呢幾個界別要兼顧總年資同近期年資。\n**例子**　土木 RPE 過去三年做足一年，總共只得兩年，仍欠一年。",
        "(4C)(d)": "委員會推薦同法定提名係兩套程序。\n**例子**　有人聲稱獲提名，就核對 BO §3(7AA)(b)(ii) 嘅條件。",
        "(4D)(a)": "已列入 AP 測量師名單，可以用維修經驗。\n**例子**　測量師 AP 做過大廈修葺，就交代實際參與部分。",
        "(4D)(b)": "建築測量同工料測量年期要求唔同。\n**例子**　建築測量師近三年有一年合適經驗，可以按第 3(9) 條申請。",
        "(4D)(c)": "工料測量師要證明有足夠建築實務。\n**例子**　只做咗一年合適本地項目，仍未夠三年。",
        "(4D)(d)": "要睇提名係咪符合法定途徑。\n**例子**　測量師有客戶推薦信，仍要核對 BO §3(7AA)(b)(iii)。",
        "(4E)(a)": "建築師名單只有指定途徑免推薦。\n**例子**　只按第 3(4B)(b) 條申請，就唔屬於呢項。",
        "(4E)(b)": "工程師要核對自己係用邊個身份。\n**例子**　用 RSE 身份跟第 3(4C)(a) 條申請，可直接向 BA 交證明。",
        "(4E)(c)": "測量師要分申請途徑。\n**例子**　只按第 3(4D)(c) 條申請嘅工料測量師仍要經一般程序。"
      },
      "forms": [
        [
          "BA1",
          "申請加入 AP、RSE、RGE 或 RI 名冊",
          "professionals"
        ],
        [
          "BA1A",
          "註冊到期前申請保留姓名（續期 5 年）",
          "professionals"
        ],
        [
          "BA1B",
          "被除名後 2 年內申請恢復名冊登記",
          "professionals"
        ]
      ],
      "boRefs": [
        "§3",
        "§30D"
      ],
      "quiz": [
        [
          "一名土木界別註冊專業工程師（RPE Civil）想申請加入結構工程師名冊（RSE），按 Cap. 123A 第 3(4) 條同第 3(6) 條要符合咩條件？",
          "要有委員會批准嘅結構工程實務經驗，同埋交表前 3 年內有連續 1 年合適香港實務經驗",
          "土木界別絕對唔可以考 RSE，淨係結構界別 RPE 先得",
          "只要有 1 年海外高層建築經驗就唔使香港本地經驗",
          "第 3(4)(a) 條准許土木界別 RPE 申請，條件係有委員會批准嘅結構工程經驗。第 (6) 款同時要求申請前 3 年內有連續 1 年香港實務經驗。",
          "(4)-(6)"
        ],
        [
          "現職 AP 或 RSE 想申請做註冊檢驗人員（RI），按第 3(4E) 條同第 3(8) 條有咩特別安排？",
          "按適用途徑向 BA 證明近 7 年香港樓宇修葺保養實務經驗，毋須委員會推薦",
          "無論點都要再考多一次專業面試",
          "自動免費列入 RI 名冊，連 BA1 都唔使交",
          "第 3(4E) 條處理免推薦，第 3(8) 條講經驗，第 4(1A) 條講交證明俾邊個。",
          "(4E)-(8)"
        ]
      ]
    },
    r4: {
      "part": "2",
      "title": "申請人交證明俾邊個？",
      "enTitle": "Requirements upon application for inclusion in register",
      "headings": {},
      "entries": [
        [
          "(1)",
          "一般 AP、RSE、RGE 同 RI 申請人向註冊事務委員會申請。第 3(4E) 條列出嘅 RI 申請人改跟第 4(1A) 條。"
        ],
        [
          "(1)(a)",
          "用文件證明符合第 3 條嘅資格同經驗。"
        ],
        [
          "(1)(b)",
          "要令委員會確認你適合入冊。委員會要求面試就必須出席。"
        ],
        [
          "(1A)",
          "第 3(4E) 條列出嘅 RI 申請人直接向 BA 交文件，證明符合第 3 條。"
        ],
        [
          "(2)",
          "專業面試由註冊事務委員會主持。"
        ]
      ],
      "english": [
        [
          "(1)",
          "Every person (other than a person mentioned in regulation 3(4B)(a) or (c), (4C)(a) or (d) or (4D)(a) or (d)) applying for inclusion in the authorized persons’ register, structural engineers’ register, geotechnical engineers’ register or inspectors’ register must—"
        ],
        [
          "(1)(a)",
          "produce, to the Registration Committee, documentary evidence to prove compliance with the requirements of regulation 3; and"
        ],
        [
          "(1)(b)",
          "satisfy the Registration Committee of his suitability for inclusion in the authorized persons’ register, structural engineers’ register, geotechnical engineers’ register or inspectors’ register and, if required by the Registration Committee, attend a professional interview before the Registration Committee."
        ],
        [
          "(1A)",
          "A person mentioned in regulation 3(4B)(a) or (c), (4C)(a) or (d) or (4D)(a) or (d) applying for inclusion in the inspectors’ register must produce to the Building Authority documentary evidence to prove compliance with the requirements of regulation 3."
        ],
        [
          "(2)",
          "Every professional interview shall be conducted by the Registration Committee."
        ]
      ],
      "principle": "資格同審核程序分兩步。\n**例子**　結構 RPE 申請 RSE 要經委員會，合資格 RSE 申請 RI 可以直接向 BA 交證明。",
      "forms": [
        [
          "BA1",
          "連同經驗及學歷證明向有關註冊事務委員會秘書提交入冊申請（配 PNAP APP-7）",
          "professionals"
        ]
      ],
      "boRefs": [
        "§3"
      ],
      "clausePrinciples": {
        "(1)": "資格同審核程序分兩步。\n**例子**　結構 RPE 申請 RSE 要經委員會，合資格 RSE 申請 RI 可以直接向 BA 交證明。",
        "(1)(a)": "文件要證明時間同工作性質。\n**例子**　履歷寫做過三年工程，附項目日期同職責先容易核對。",
        "(1)(b)": "委員會可以追問申請人實際點判斷。\n**例子**　面試要求解釋點處理設計改動，申請人要出席作答。",
        "(1A)": "免推薦仍要證明資格。\n**例子**　RSE 申請 RI 要交維修項目資料俾 BA。",
        "(2)": "公司內部面試唔會代替正式專業面試。\n**例子**　公司已經考核過，委員會仍可安排面試。"
      }
    },
    r4A: {
      "part": "2",
      "title": "承建商公司入冊，要睇邊啲人？",
      "enTitle": "Requirements for inclusion in registers of general building contractors and specialist contractors",
      "headings": {},
      "entries": [
        [
          "(1)",
          "申請一般建築承建商或專門承建商註冊，向相關承建商註冊事務委員會交以下資料。"
        ],
        [
          "(1)(a)",
          "用文件證明資格、經驗同能力適合所申請嘅名冊或分冊。"
        ],
        [
          "(1)(b)",
          "公司仲要交董事、其他高級人員同獲委任代表公司處理 BO 事務嘅人嘅資格、經驗同能力證明。"
        ],
        [
          "(1)(c)",
          "委員會要確認申請人適合入冊。"
        ],
        [
          "(2)",
          "委員會要求面試，個人申請人要出席。公司申請就由上述董事、高級人員同獲委任嘅代表出席。"
        ]
      ],
      "english": [
        [
          "(1)",
          "Every person making application to be included in the register of general building contractors or the register of specialist contractors shall—"
        ],
        [
          "(1)(a)",
          "produce to the relevant Contractors Registration Committee documentary evidence to prove that he is suitable for registration in the relevant register or sub-register in terms of qualifications, experience and competence;"
        ],
        [
          "(1)(b)",
          "in the case where the applicant is a body corporate, produce to the relevant Contractors Registration Committee documentary evidence relating to the directors, other officers and any person appointed by the applicant to act for it for the purposes of the Ordinance to show the qualifications, experience and competence of those persons; and"
        ],
        [
          "(1)(c)",
          "satisfy the relevant Contractors Registration Committee that he or it is suitable to be registered in the relevant register or sub-register."
        ],
        [
          "(2)",
          "An applicant, or if the applicant is a body corporate, the directors, other officers and any person appointed by the applicant to act for it for the purposes of the Ordinance, shall attend an interview before the relevant Contractors Registration Committee if the Committee requires him or it to attend."
        ]
      ],
      "principle": "公司靠實際負責嘅人管理工程，所以要連人員資料一齊審。\n**例子**　地基公司申請專門承建商註冊，除咗公司往績，仲要交代代表公司做決定嘅人有咩經驗。",
      "forms": [
        [
          "BA2",
          "首次申請註冊做一般建築承建商（RGBC）或專門承建商（RSC）",
          "contractors"
        ],
        [
          "BA2C",
          "註冊後申請批准新增或更換技術董事（TD）或獲授權簽署人（AS）",
          "contractors"
        ]
      ],
      "boRefs": [
        "§8",
        "§8B"
      ],
      "clausePrinciples": {
        "(1)": "公司靠實際負責嘅人管理工程，所以要連人員資料一齊審。\n**例子**　地基公司申請專門承建商註冊，除咗公司往績，仲要交代代表公司做決定嘅人有咩經驗。",
        "(1)(a)": "經驗要同分冊相符。\n**例子**　申請地基工程分冊，應交代做過嘅地基工程。",
        "(1)(b)": "公司決策靠具體人員。\n**例子**　公司成立十年，仍要交現任董事同代表嘅經驗。",
        "(1)(c)": "交齊文件後仲要判斷是否勝任。\n**例子**　有項目清單，仍可能要解釋點管理地盤。",
        "(2)": "委員會要直接評估相關負責人。\n**例子**　通知指定公司代表出席，單派行政同事交文件未夠。"
      }
    },
    r5: {
      "part": "2",
      "title": "AP、RSE、RGE 有生意或利益關係，點處理？",
      "enTitle": "Authorized person, registered structural engineer or registered geotechnical engineer not to act as contractor, etc. without disclosure to client",
      "headings": {},
      "entries": [
        [
          "正文",
          "AP、RSE、RGE 要先書面通知委託人，先可以兼任承建商、經營建築物料，或直接或間接收取承建商、分判商、建材商或建築及街道工程相關貨品供應商嘅款項、佣金或其他利益。"
        ]
      ],
      "english": [
        [
          "",
          "No authorized person, registered structural engineer or registered geotechnical engineer shall act as a contractor or deal in building materials or receive any payment, commission, advantage or benefit of any kind whatsoever, either directly or indirectly, from any contractor, sub-contractor or supplier of building materials or other goods used in or in connexion with any building works or street works without disclosing the fact, in writing, to his client."
        ]
      ],
      "principle": "委託人要知道專業建議會唔會令提供建議嘅人得益。\n**例子**　RSE 推薦某鋼材供應商，對方透過另一間公司向佢回佣，間接收取都要書面披露。披露後仍要遵守其他法例同專業要求。",
      "boRefs": [
        "§4",
        "§7",
        "§30D"
      ],
      "clausePrinciples": {
        "正文": "委託人要知道專業建議會唔會令提供建議嘅人得益。\n**例子**　RSE 推薦某鋼材供應商，對方透過另一間公司向佢回佣，間接收取都要書面披露。披露後仍要遵守其他法例同專業要求。"
      }
    },
    r5A: {
      "part": "2",
      "title": "RI 驗樓時有利益關係，幾時要講？",
      "enTitle": "Registered inspector not to deal in building materials etc. without disclosure to client",
      "headings": {},
      "entries": [
        [
          "正文",
          "RI 要先向委託人書面披露，先可以做建材買賣，或直接或間接收取承建商、分判商、建材商或建築工程相關貨品供應商嘅款項、佣金或其他利益。"
        ]
      ],
      "english": [
        [
          "",
          "A registered inspector must not deal in building materials or receive any payment, commission, advantage or benefit of any kind, whether directly or indirectly, from any contractor, sub-contractor or supplier of building materials or other goods used in or in connection with any building works without disclosing the fact, in writing, to the registered inspector’s client."
        ]
      ],
      "principle": "業主要判斷維修建議有冇受供應商利益影響。\n**例子**　RI 建議全幢換窗，窗料商承諾每隻窗畀回佣。口頭提過仍然欠書面披露。",
      "boRefs": [
        "§30D",
        "§7"
      ],
      "otherRegRefs": [
        "cap123p"
      ],
      "clausePrinciples": {
        "正文": "業主要判斷維修建議有冇受供應商利益影響。\n**例子**　RI 建議全幢換窗，窗料商承諾每隻窗畀回佣。口頭提過仍然欠書面披露。"
      }
    },
    r6: {
      "part": "3",
      "title": "點交件？重交會唔會收費？",
      "enTitle": "Delivery of notices, plans, etc.",
      "headings": {},
      "entries": [
        [
          "(1)",
          "法例要求交俾 BA 嘅文件，可以郵寄，或者辦公時間送到 BA 辦事處。"
        ],
        [
          "(2)",
          "圖則或工程唔合規，每次重交 BA 都可以按第 42 條收費。BA 確認係真誠誤解法例而要重交，就唔可以收呢筆費。"
        ]
      ],
      "english": [
        [
          "(1)",
          "Every notice, form, certificate, plan or other document required by the Ordinance or regulations made thereunder to be sent to the Building Authority shall be sent to him by post or by delivering the same to his office during office hours."
        ],
        [
          "(2)",
          "Where any plans submitted to the Building Authority for his approval or the building works or street works shown thereon do not comply with the provisions of the Ordinance or regulations, the Building Authority may charge the applicant the prescribed fee in respect of every further submission to the Building Authority of such plans: Provided that such fee shall not be chargeable where the Building Authority is satisfied that a further submission of any plans was occasioned by a bona fide misinterpretation of the provisions of the Ordinance or regulations."
        ]
      ],
      "principle": "送件方式同收費係兩回事。\n**例子**　交過一次圖，下一次交之前要查清楚重交原因同收費表。",
      "boRefs": [
        "§14",
        "§16",
        "§22"
      ],
      "clausePrinciples": {
        "(1)": "要留意收件安排。\n**例子**　用電子交件就要另外核對屋宇署 APP-60 對嗰份表嘅安排。",
        "(2)": "有權收費同實際金額要分開睇。\n**例子**　普通重交如果落入收費表第 7 項，該項金額係零。"
      }
    },
    r6A: {
      "part": "3",
      "title": "已廢除（電子方式交付）",
      "enTitle": "(Repealed L.N. 222 of 2021)",
      "headings": "已由 2021 年第 222 號法律公告廢除",
      "entries": [
        [
          "(1)",
          "原文註明第 6A 條已經喺 2021 年廢除，當年係為咗配合屋宇署電子呈交系統 ESH 分階段啟用而更新規例。"
        ]
      ],
      "english": [
        [
          "(1)",
          "(Repealed L.N. 222 of 2021)"
        ]
      ],
      "principle": "已廢除條文。現行透過屋宇署電子呈交系統（ESH）交電子表格同圖則，係跟 2021 年修訂規例同《電子交易條例》（Cap. 553）喺 2022–2024 年分三階段全面推行。"
    },
    r7: {
      "part": "3",
      "title": "交表要做到啲咩？",
      "enTitle": "Completion of notices, etc. and signature thereon",
      "headings": {},
      "entries": [
        [
          "正文",
          "通知、表格、證明書同其他指定文件都要填齊、填啱、寫清楚，並由適當人士簽署。"
        ]
      ],
      "english": [
        [
          "",
          "Every notice, form, certificate or other document prescribed or specified for the purposes of the Ordinance and regulations shall be clearly and correctly completed to supply the information required therein and shall be duly signed."
        ]
      ],
      "principle": "簽名確認係邊個提供資料，資料本身亦要足夠辨認工程。\n**例子**　BA10 有簽名但填錯開工日期，仍要更正。",
      "boRefs": [
        "§15",
        "§16",
        "§22"
      ],
      "clausePrinciples": {
        "正文": "簽名確認係邊個提供資料，資料本身亦要足夠辨認工程。\n**例子**　BA10 有簽名但填錯開工日期，仍要更正。"
      }
    },
    r8: {
      "part": "3",
      "title": "入則時要畫咩、交咩計算？",
      "enTitle": "Prescribed plans in respect of building works",
      "headings": {},
      "entries": [
        [
          "(1)",
          "按工程內容揀適用圖則。拆卸另睇第 8(3) 條同第 8(4) 條。"
        ],
        [
          "(1)(a)",
          "每層連天台都要畫。標齊尺寸、牆厚、用途、窗、污水及廢水設備同水箱位置。"
        ],
        [
          "(1)(b)",
          "畫齊外觀、相鄰街道同水井資料。"
        ],
        [
          "(1)(b)(i)",
          "畫齊大廈每一面嘅立面圖。"
        ],
        [
          "(1)(b)(ii)",
          "用已知基準面標出鄰街高度，對照地盤同建築物水平。"
        ],
        [
          "(1)(b)(iii)",
          "每條貼住地盤嘅街都要標闊度。"
        ],
        [
          "(1)(b)(iv)",
          "有水井就畫位置、深度同構造。"
        ],
        [
          "(1)(ba)",
          "BA 要求時，喺平面、立面、剖面或規劃計算圖附上岩土評估，講明地盤適唔適合擬建工程。要包括平整同地基嘅平面及剖面圖。"
        ],
        [
          "(1)(bb)",
          "**地盤平整圖**要交代點改地形、點排水同點施工。下面先列圖上資料，再列配套文件。"
        ],
        [
          "(1)(bb)(i)",
          "畫齊平整同地面排水工程，落實第 8(1)(bb)(E) 條報告嘅要求。"
        ],
        [
          "(1)(bb)(ii)",
          "畫現況、等高線、地質同水況，標示地盤內外相鄰構築物、地基、管線、排水渠、污水渠同其他設施。"
        ],
        [
          "(1)(bb)(iii)",
          "列明雨季預防措施。"
        ],
        [
          "(1)(bb)(iv)",
          "列出岩土設計假定。"
        ],
        [
          "(1)(bb)(v)",
          "交代施工次序同方法。"
        ],
        [
          "(1)(bb)(vi)",
          "BA 要求時補交規格同其他有關詳情。"
        ],
        [
          "(1)(bb)(vii)",
          "附表所列第 1 號地區要用平面同剖面標出所有大型挖掘範圍，高度用香港主水平基準（mPD）。"
        ],
        [
          "(1)(bb)(A)",
          "文件導讀，交代資料點樣編排。"
        ],
        [
          "(1)(bb)(B)",
          "研究報告要列地形、地質、地面水、地下水、地盤歷史、岩土紀錄、管線、渠道同設施。"
        ],
        [
          "(1)(bb)(C)",
          "土地勘測報告，列明設備同程序。"
        ],
        [
          "(1)(bb)(D)",
          "地下水監測結果報告。"
        ],
        [
          "(1)(bb)(E)",
          "綜合分析上述資料，列出設計假定、預期岩土問題、設計及施工要求，包括測試、檢查同保養。若施工揭示假定有誤，導致未能證明符合 Cap. 123Q 第 21 條，要預先交代工程可以點改。"
        ],
        [
          "(1)(bb)(F)",
          "交穩定性分析同平整設計計算，評估對地下水、地盤、建築物、構築物及土地嘅影響，涵蓋其他相關岩土問題。分析同計算要編頁碼，前面附完整索引。"
        ],
        [
          "(1)(bc)",
          "**先問要唔要交 ELS 圖。** APP-57 第 3 段要同時睇三樣。\n① 深度超過 2.5 米。\n② 長度超過 5 米。\n③ 坑底向外斜上 45° 至地面嘅範圍內，有可能受影響嘅道路、建築物、構築物、斜度超過 30° 嘅斜坡，或直徑至少 75 mm 嘅水管。\n三樣齊就要交圖。其他情況要再查 BA 有冇要求。\n**再問邊個簽。** RSE 簽 ELS 圖。挖深超過 4.5 米，按 APP-57 第 5 段另由 RGE 簽岩土支持文件。見第 12(5) 條。"
        ],
        [
          "(1)(bc)(i)",
          "畫齊挖掘、承托、土地處理同降水工程，落實第 8(1)(bc)(E) 條報告要求。"
        ],
        [
          "(1)(bc)(ii)",
          "畫現況、等高線、地質、水況、街道、構築物、管線同各種設施。用尺寸標清地盤內同相鄰輸水設施及基礎位置。"
        ],
        [
          "(1)(bc)(iii)",
          "列出岩土設計假定。"
        ],
        [
          "(1)(bc)(iv)",
          "列明全部地下工程嘅次序同做法。"
        ],
        [
          "(1)(bc)(v)",
          "交代點監測樓宇同地層移動，以及測壓管水位變化。"
        ],
        [
          "(1)(bc)(vi)",
          "交其他規格同相關詳情。"
        ],
        [
          "(1)(bc)(A)",
          "文件導讀，交代資料點樣編排。"
        ],
        [
          "(1)(bc)(B)",
          "研究報告要列地形、地質、地面水、地下水、地盤歷史、岩土紀錄、管線、渠道同設施。包括總水管。"
        ],
        [
          "(1)(bc)(C)",
          "地盤勘測同實驗室測試報告，列明設備同程序。"
        ],
        [
          "(1)(bc)(D)",
          "地下水監測結果報告。"
        ],
        [
          "(1)(bc)(E)",
          "綜合分析上述資料，列出設計假定、預期岩土問題、設計及施工要求，包括測試、檢查同監測。若施工揭示假定有誤，導致未能證明符合 Cap. 123Q 第 14 條，要預先交代工程可以點改。"
        ],
        [
          "(1)(bc)(F)",
          "交側向承托系統設計同合規分析，計算對街道、設施、地下水、地盤、建築物、構築物及土地嘅影響，涵蓋其他相關岩土問題。分析同計算要編頁碼，前面附完整索引。"
        ],
        [
          "(1)(c)",
          "剖面圖要標出地基、地面同最低樓面水平、樓高、每層淨高、鄰樓窗戶及樓面位置、屋頂水平、地界之間最大坡度、最深挖掘、最厚填土同挖填總量。"
        ],
        [
          "(1)(d)",
          "地基圖要有一般資料。第 2、4 號地區再加支持文件。"
        ],
        [
          "(1)(d)(i)",
          "標清地基大小、位置，夾齊詳細地盤勘測報告同擬做嘅灌漿詳圖。"
        ],
        [
          "(1)(d)(ii)",
          "附表所列第 2 或第 4 號地區，仲要交以下六類文件。"
        ],
        [
          "(1)(d)(ii)(A)",
          "文件導讀，交代資料點樣編排。"
        ],
        [
          "(1)(d)(ii)(B)",
          "研究報告要列地形、地質、地面水、地下水、地盤歷史、岩土紀錄、管線、渠道同設施。"
        ],
        [
          "(1)(d)(ii)(C)",
          "土地勘測報告，列明設備同程序。"
        ],
        [
          "(1)(d)(ii)(D)",
          "地下水監測結果報告。"
        ],
        [
          "(1)(d)(ii)(E)",
          "綜合分析上述資料，列出設計假定、預期岩土問題、設計及施工要求，包括測試、檢查同保養。"
        ],
        [
          "(1)(d)(ii)(F)",
          "地基設計計算書。"
        ],
        [
          "(1)(e)",
          "排水圖要標渠管大小、深度、接駁或其他排放方法、隔氣彎位置同通風做法。"
        ],
        [
          "(1)(f)",
          "區劃圖（Block Plan）要畫本樓同緊鄰樓宇嘅大小、位置及附近街道。"
        ],
        [
          "(1)(g)",
          "區劃圖睇唔出地盤喺邊，就補交索引圖（Key Plan）。"
        ],
        [
          "(1)(h)",
          "用有齊尺寸同計算嘅簡圖核對規劃要求。"
        ],
        [
          "(1)(h)(i)",
          "樓高、上蓋面積、地積比同布局要對照 Cap. 123F 第 19 條、Cap. 123F 第 20 條同 Cap. 123F 第 21 條。"
        ],
        [
          "(1)(h)(ii)",
          "畫出 Cap. 123F 第 25 條、Cap. 123F 第 27 條同 Cap. 123F 第 28 條要求嘅空地。"
        ],
        [
          "(1)(i)",
          "交結構詳圖同成套結構計算書。"
        ],
        [
          "(1)(j)",
          "簷篷、橋或其他物件伸到街道或未批租政府土地上空，要畫清楚係咩同有幾大。"
        ],
        [
          "(1)(k)",
          "要有樓面面積同衞生設備詳圖。"
        ],
        [
          "(1)(k)(i)",
          "實用樓面面積按 Cap. 123I 第 3 條定義。"
        ],
        [
          "(1)(k)(ii)",
          "列出污水同廢水設備嘅數量、種類。"
        ],
        [
          "(1)(l)",
          "附表所列地區要交土地勘測（GI）圖則。"
        ],
        [
          "(1)(l)(i)",
          "畫勘探位置、大小、深度或決定準則。列明鑽探、測試、儀器、量度同取樣嘅設備及程序。"
        ],
        [
          "(1)(l)(ii)",
          "列明實驗室測試設備、程序同選樣準則。"
        ],
        [
          "(1)(l)(iii)",
          "BA 要求時補規格、報告格式同其他相關詳情。"
        ],
        [
          "(1)(m)",
          "Cap. 123F 第 72 條適用時，要畫清楚無障礙設施。"
        ],
        [
          "(2)",
          "污水設備（soil fitment）同廢水設備（waste fitment）跟 Cap. 123I 定義。"
        ],
        [
          "(3)",
          "**拆卸要交六類圖**，由現況、次序、承托一路睇到公眾保護。"
        ],
        [
          "(3)(a)",
          "畫待拆樓嘅結構同狀況、佢托住嘅斜坡及土地剖面，同所有受影響樓宇、構築物、街道、土地及設施。"
        ],
        [
          "(3)(b)",
          "畫現況測量圖、等高線、受承托斜坡及土地剖面，列出所需移土工程。"
        ],
        [
          "(3)(c)",
          "畫拆卸次序、用咩機械同點做。"
        ],
        [
          "(3)(d)",
          "逐階段畫待拆樓同佢托住嘅斜坡、土地點支撐，標出受影響嘅地方同設施。"
        ],
        [
          "(3)(e)",
          "畫出隔塵網、防護柵、圍板、有蓋行人道等公眾保護措施。"
        ],
        [
          "(3)(f)",
          "逐階段畫所有受影響樓宇、構築物、街道、土地及設施需要嘅承托。"
        ],
        [
          "(4)",
          "拆卸圖則要附以下報告同計算。"
        ],
        [
          "(4)(a)",
          "報告評估待拆樓及所有受影響嘅建築物、構築物、街道、土地同設施穩定性。"
        ],
        [
          "(4)(b)",
          "BA 認為需要時，交承托結構計算書。"
        ],
        [
          "(4)(c)",
          "用報告同計算證明拆卸期間各處仍有足夠安全度，亦會避免損壞。"
        ],
        [
          "(4)(d)",
          "另用報告同計算證明所用機械設備對上述各處安全，亦會避免損壞。"
        ]
      ],
      "english": [
        [
          "(1)",
          "The plans and details set out hereunder are prescribed, for the purposes of the Ordinance and regulations, in respect of building works—"
        ],
        [
          "(1)(a)",
          "plans of every floor and of the roof of the building, on which there shall be shown full dimensions, the thickness of walls, the position of all windows, soil fitments, waste fitments and water storage tanks, and the intended use of every part of the building;"
        ],
        [
          "(1)(b)",
          "plans showing—"
        ],
        [
          "(1)(b)(i)",
          "all elevations of the building;"
        ],
        [
          "(1)(b)(ii)",
          "the level of adjacent streets in relation to a known datum and to the levels of the site and the building;"
        ],
        [
          "(1)(b)(iii)",
          "the width of every street adjacent to the site; and"
        ],
        [
          "(1)(b)(iv)",
          "the position, depth and construction of any well;"
        ],
        [
          "(1)(ba)",
          "if so required by the Building Authority, a geotechnical assessment of the adequacy of the site for the proposed building works shall accompany the plans prescribed in subparagraph (a), (b), (c) or (h) and the geotechnical assessment shall include plans and sections of the proposed site formation works and foundation works;"
        ],
        [
          "(1)(bb)",
          "a site formation plan showing—"
        ],
        [
          "(1)(bb)(i)",
          "all site formation works and associated surfacewater drainage works incorporating the requirements of the report prescribed in sub-sub-paragraph (E);"
        ],
        [
          "(1)(bb)(ii)",
          "the existing nature of the site and the surrounds (including accurate survey plan with ground level contours, geological conditions, groundwater conditions and surfacewater conditions) and particulars of structures, foundations, public utilities, drains and sewers and other services on and adjacent to the site;"
        ],
        [
          "(1)(bb)(iii)",
          "safety precautions to be taken whilst carrying out the building works during periods of heavy rainfall;"
        ],
        [
          "(1)(bb)(iv)",
          "a schedule of the geotechnical design assumptions;"
        ],
        [
          "(1)(bb)(v)",
          "the sequence of the building works and methods to be employed;"
        ],
        [
          "(1)(bb)(vi)",
          "if so required by the Building Authority, specifications and any other relevant particulars;"
        ],
        [
          "(1)(bb)(vii)",
          "in area number 1 of the scheduled areas, the envelope of all bulk excavation by means of cross-sections and horizontal plan drawings marked up with levels above the Hong Kong Principal Datum,"
        ],
        [
          "(1)(bb)",
          "and the site formation plan shall be accompanied by supporting documentation including—"
        ],
        [
          "(1)(bb)(A)",
          "an explanatory guide to the submission;"
        ],
        [
          "(1)(bb)(B)",
          "a report containing the results of a study including topography, geology, groundwater, surfacewater, site history, public utilities, drains and sewers and other services, and local geotechnical records;"
        ],
        [
          "(1)(bb)(C)",
          "a report containing the results of ground investigation including comprehensive details of equipment and procedures used;"
        ],
        [
          "(1)(bb)(D)",
          "a report containing the results of site monitoring of groundwater conditions;"
        ],
        [
          "(1)(bb)(E)",
          "a report containing critical examination and interpretation of sub-sub-paragraphs (B), (C) and (D), a schedule of the geotechnical design assumptions, discussion of anticipated geotechnical problems and an outline of variations of the works which should be adopted if, during the carrying out of the building works, a geotechnical design assumption is revealed as being erroneous so that compliance with section 21 of the Building (Construction) Regulation (Cap. 123 sub. leg. Q) could no longer be demonstrated and containing geotechnical requirements for the design and construction of the site formation works including testing, inspecting and maintenance requirements;"
        ],
        [
          "(1)(bb)(F)",
          "stability analyses sufficient to demonstrate compliance with section 21 of the Building (Construction) Regulation (Cap. 123 sub. leg. Q); design calculations for site formation works; calculations of the effect of the building works on groundwater conditions, the site and any building, structure and land; and calculations for and consideration of all other relevant geotechnical matters. All such analyses and calculations shall be paginated and prefaced by a comprehensive index;"
        ],
        [
          "(1)(bc)",
          "if so required by the Building Authority, an excavation and lateral support plan showing—"
        ],
        [
          "(1)(bc)(i)",
          "all excavation and lateral support work (including any ground treatment and any dewatering) incorporating the requirements of the report prescribed in sub-sub-paragraph (E);"
        ],
        [
          "(1)(bc)(ii)",
          "the existing nature of the site and the surrounds (including an accurate survey plan with ground level contours, geological conditions, groundwater conditions and surface water conditions) and particulars of streets, structures, foundations, public utilities, water mains, drains, sewers and other services and the dimensioned location of water carrying services and foundations on and adjacent to the site;"
        ],
        [
          "(1)(bc)(iii)",
          "a schedule of the geotechnical design assumptions;"
        ],
        [
          "(1)(bc)(iv)",
          "the sequence of all sub-surface building works and methods to be employed;"
        ],
        [
          "(1)(bc)(v)",
          "the particulars of the monitoring to be carried out for building and ground movements and variations in piezometric levels; and"
        ],
        [
          "(1)(bc)(vi)",
          "other specifications and relevant particulars,"
        ],
        [
          "(1)(bc)",
          "and the excavation and lateral support plan shall be accompanied by supporting documentation including—"
        ],
        [
          "(1)(bc)(A)",
          "an explanatory guide to the submission;"
        ],
        [
          "(1)(bc)(B)",
          "a report containing the results of a study including topography, geology, groundwater, surface water, site history, public utilities, water mains, drains and sewers and other services, and local geotechnical records;"
        ],
        [
          "(1)(bc)(C)",
          "a report containing the results of site investigation and laboratory testing including comprehensive details of equipment and procedures used;"
        ],
        [
          "(1)(bc)(D)",
          "a report containing the results of site monitoring of groundwater conditions;"
        ],
        [
          "(1)(bc)(E)",
          "a report containing critical examination and interpretation of sub-sub-paragraphs (B), (C) and (D), a schedule of the geotechnical design assumptions, discussion of anticipated geotechnical problems, and an outline of variations of the works which should be adopted if, during the carrying out of the building works, a geotechnical design assumption is revealed as being erroneous so that compliance with section 14 of the Building (Construction) Regulation (Cap. 123 sub. leg. Q) could no longer be demonstrated and containing geotechnical requirements for the design and construction of the excavation and lateral support works including testing, inspecting and monitoring requirements; and"
        ],
        [
          "(1)(bc)(F)",
          "analyses sufficient to demonstrate compliance with section 14 of the Building (Construction) Regulation (Cap. 123 sub. leg. Q), design calculations for the lateral support systems, calculations of the effect of the building works on groundwater conditions, the site and any building, structure, street, land or services, and calculations for and consideration of all other relevant geotechnical matters, all such analyses and calculations being paginated and prefaced by a comprehensive index;"
        ],
        [
          "(1)(c)",
          "one or more sections showing the foundations, the levels of the site and the lowest floor of the building, the height of the building, the clear height of every storey, the position of windows and of the floors and the level of the roof of every adjoining or adjacent building, the maximum gradient boundary-to-boundary across the site, the maximum depth of excavation, the maximum thickness of filling and the volume of all excavation and all filling;"
        ],
        [
          "(1)(d)",
          "a foundation plan—"
        ],
        [
          "(1)(d)(i)",
          "showing the size and position of foundations together with a full report of the site investigation work undertaken and details of any grouting work to the ground proposed to be carried out; and"
        ],
        [
          "(1)(d)(ii)",
          "in area number 2 or 4 of the scheduled areas, accompanied by supporting documentation including—"
        ],
        [
          "(1)(d)(ii)(A)",
          "an explanatory guide to the submission;"
        ],
        [
          "(1)(d)(ii)(B)",
          "a report containing the results of a study including topography, geology, groundwater, surfacewater, site history, public utilities, drains and sewers and other services, and local geotechnical records;"
        ],
        [
          "(1)(d)(ii)(C)",
          "a report containing the results of ground investigation including comprehensive details of equipment and procedures used;"
        ],
        [
          "(1)(d)(ii)(D)",
          "a report containing the results of site monitoring of groundwater conditions;"
        ],
        [
          "(1)(d)(ii)(E)",
          "a report containing critical examination and interpretation of sub-sub-paragraphs (B), (C) and (D), a schedule of the geotechnical design assumptions, discussion of anticipated geotechnical problems and containing geotechnical requirements for the design and construction of the foundation works including testing, inspecting and maintenance requirements;"
        ],
        [
          "(1)(d)(ii)(F)",
          "design calculations for foundation works;"
        ],
        [
          "(1)(e)",
          "a drainage plan, showing the size and depth of drains or sewers; connexions to a public sewer or drain or nullah, any other method for the disposal of drainage, the position of disconnecting traps, and the means of ventilation;"
        ],
        [
          "(1)(f)",
          "a block plan, showing the size and position of the building and of other buildings in the immediate vicinity, and neighbouring streets;"
        ],
        [
          "(1)(g)",
          "where the position of the site is not clearly identifiable from such block plan, a key plan showing the position of the site;"
        ],
        [
          "(1)(h)",
          "a diagrammatic plan, with full dimensions and calculations, showing—"
        ],
        [
          "(1)(h)(i)",
          "the height, site coverage, plot ratio and disposition of the building in accordance with regulations 19, 20 and 21 of the Building (Planning) Regulations (Cap. 123 sub. leg. F); and"
        ],
        [
          "(1)(h)(ii)",
          "any open space required, by regulations 25, 27 and 28 of the Building (Planning) Regulations (Cap. 123 sub. leg. F), for the building;"
        ],
        [
          "(1)(i)",
          "plans showing structural details, together with one set of structural calculations for the structural works;"
        ],
        [
          "(1)(j)",
          "in respect of any canopy, bridge or other projection over a street or unleased Government land, plans showing clearly the nature and dimension of such projection;"
        ],
        [
          "(1)(k)",
          "details showing—"
        ],
        [
          "(1)(k)(i)",
          "the usable floor area, which expression has the meaning given by regulation 3 of the Building (Standards of Sanitary Fitments, Plumbing, Drainage Works and Latrines) Regulations (Cap. 123 sub. leg. I); and"
        ],
        [
          "(1)(k)(ii)",
          "the number and type of soil fitments and waste fitments to be provided in the building;"
        ],
        [
          "(1)(l)",
          "in the scheduled areas, a ground investigation plan showing—"
        ],
        [
          "(1)(l)(i)",
          "the location, size and depth, or the criteria for determining them, of all exploratory works including boring, drilling, probing, testing, installation of and measurement by instruments and sampling of soil and rock, and the equipment and procedures for carrying out the exploratory works;"
        ],
        [
          "(1)(l)(ii)",
          "the equipment and procedures for carrying out laboratory testing and the criteria for selecting test samples; and"
        ],
        [
          "(1)(l)(iii)",
          "if so required by the Building Authority, specifications, reporting format and any other relevant particulars;"
        ],
        [
          "(1)(m)",
          "where regulation 72 of the Building (Planning) Regulations (Cap. 123 sub. leg. F) applies, plans showing in detail the provision made for persons with a disability in accordance with that regulation."
        ],
        [
          "(2)",
          "In this regulation, the expressions soil fitment (便溺污水設備) and waste fitment (廢水設備) have the meaning assigned to them by the Building (Standards of Sanitary Fitments, Plumbing, Drainage Works and Latrines) Regulations (Cap. 123 sub. leg. I)."
        ],
        [
          "(3)",
          "The plans set out hereunder are prescribed, for the purposes of the Ordinance and regulations, in respect of demolition works—"
        ],
        [
          "(3)(a)",
          "a plan showing the construction and condition of the building to be demolished, including sections showing slopes and ground supported by it, and all affected buildings, structures, streets, land and services;"
        ],
        [
          "(3)(b)",
          "a plan showing the existing nature of the site and surrounds (including an accurate survey plan with ground level contours and sections showing slopes and ground supported by the building to be demolished) and all necessary removal of ground;"
        ],
        [
          "(3)(c)",
          "a plan showing the sequence, equipment and procedures for the demolition works;"
        ],
        [
          "(3)(d)",
          "a plan showing the support to be provided to the building to be demolished and any slopes and ground supported by it and all affected buildings, structures, streets, land and services at each stage of the demolition works;"
        ],
        [
          "(3)(e)",
          "a plan showing all precautionary measures for the protection of the public including dust screens, catch fans, hoardings and covered walkways;"
        ],
        [
          "(3)(f)",
          "a plan showing the support to be provided to all affected buildings, structures, streets, land and services at each stage of the demolition works."
        ],
        [
          "(4)",
          "The prescribed plans for demolition works must be accompanied by—"
        ],
        [
          "(4)(a)",
          "a stability report of the building to be demolished and all affected buildings, structures, streets, land and services;"
        ],
        [
          "(4)(b)",
          "structural calculations for supports where the Building Authority considers it appropriate;"
        ],
        [
          "(4)(c)",
          "a stability report with calculations demonstrating that the demolition works will not render inadequate the margin of safety of, or cause damage to, any building, structure, street, land and services;"
        ],
        [
          "(4)(d)",
          "a stability report with calculations demonstrating that the proposed use of equipment or mechanical plant will not render inadequate the margin of safety of, or cause damage to, any building, structure, street, land and services."
        ]
      ],
      "principle": "圖則交代做法，報告同計算交代點解安全。第 12 條再分邊個簽。\n**例子**　起一層地庫，平面圖只見到車位。要知道挖幾深、點撐住鄰地、抽水會唔會影響隔籬樓，就要一齊睇剖面、ELS 同岩土資料。",
      "clausePrinciples": {
        "(1)(a)": "平面圖要畀人核對實際用途。\n**例子**　天台有水箱，就要畫出位置。",
        "(1)(b)": "單睇樓面圖睇唔出樓同條街嘅高差。\n**例子**　斜路兩端嘅入口可以喺唔同樓層。",
        "(1)(ba)": "**15° 量跨地盤嘅坡度。30° 量一幅斜坡本身有幾斜。** 地盤可以完全平坦，附近一幅又高又陡嘅斜坡仍然可能影響起樓。\n按 APP-25 第 2(a) 段，新樓（包括形成新樓嘅 A&A）符合以下任何一項，總建築圖則（GBP）就應附岩土評估。\n**① 由一邊地界量到另一邊**　跨地盤嘅最大坡度超過 15° 就符合。大型地盤睇任何一條 50 米長嘅地帶。呢項只設坡度門檻。\n[[diagram:reg123a-rge-audit-0]]\n**② 逐幅睇地盤內或附近嘅斜坡**　斜坡喺地盤內，或者距離地盤 7.5 米內，而且**坡面超過 30° 同垂直坡高超過 7.5 米**，先符合。坡頂或坡腳有擋土牆，高度要計埋。\n**兩個 7.5 米點分？** 距離嗰個係問斜坡離地盤有幾近。坡高嗰個係問由坡腳到坡頂嘅垂直高差。同樣 35°，1 米高嘅小土坡同 8 米高嘅坡，可能影響地盤嘅程度唔同。高度條件就係用嚟篩出較高嘅陡坡。\n[[diagram:reg123a-app25-nearby-slope]]\n③ 挖掘面長 >10m，而且以下任何一項成立：任何階段任何位置深 >7.5m；挖入擋土牆趾向下 45° 平面以下；沿海填海地挖至 -1mHKPD 以下。\n[[diagram:reg123a-rge-audit-1]]\n\n**④ 有高擋土牆，幾時入則要交岩土評估？** APP-25 第 2(a)(iv) 段講新樓入則時點處理地盤內或附近嘅高擋土牆。\n**幅牆喺地盤入面。** 如果牆後同牆前嘅地面高差**超過 6 米**，交總建築圖則（GBP）時就應附岩土評估。呢個垂直高差就係擋土高度（retained height）。\n**幅牆喺地盤出面。** 擋土高度同樣要超過 6 米。再喺平面圖由地界向外量 6 米，沿住幅牆量有幾多留喺呢個範圍。嗰段牆有 **6 米長或以上**，交 GBP 時就應附岩土評估。\n[[diagram:reg123a-app25-retaining-wall]]\n**例子。** 幅牆擋土高 7 米，離地界 4 米，有 8 米長喺範圍內。呢單新樓入則應附岩土評估。如果範圍內得 5 米長，第④點嘅牆長門檻就未到。\n**點解要睇幅牆？** 就算牆喺地界出面，新樓施工都可能影響幅牆後面嘅泥土、地下水或者幅牆承受嘅壓力。岩土評估要交代呢啲影響。\n⑤ 特殊地質，例如舊山泥傾瀉、泥石流、危險巨石或墮石。\n不形成新樓嘅 A&A：可能重大影響現有岩土設施及鄰近地基，或符合③。\n**例子** 空地挖深 10m、挖掘面長 20m，即使 APP-57 第 3 段未觸發 ELS 入圖，GBP 仍符合 APP-25 ③。RGE 簽評估，第 12(5) 條；AP 統籌 GBP。APP-25 第 4 段：欠評估可按 BO s.16(1)(a) 拒批。",
        "(1)(bb)": reg123aSiteFormationGuide,
        "(1)(bc)": "**兩個獨立門檻：** APP-57（2026年7月）第 3 段：深 >2.5m、長 >5m、坑底向上 45° 範圍內可能影響道路、樓宇、構築物、坡度 >30° 嘅斜坡或直徑 ≥75mm 水管，三項同時成立先觸發一般入則要求。第 5 段：RSE 簽圖、結構計算及開挖降水對鄰近結構影響評估；須入則而深 >4.5m，RGE 簽配套岩土文件。正好 4.5m 未超過門檻。\n[[diagram:reg123a-rge-audit-2]]\n**例子** 3m 深、10m 長、舊樓距坑邊 2m 並可能受影響：要入圖，單憑深度未觸發 RGE 門檻。6m 深同類情況：RSE 簽圖兼 RGE 簽岩土文件。\n**空地挖 10m 呢？** 如完全冇第 3 段指定受影響設施，未自動觸發該段，但 BA 仍可按第 8(1)(bc) 條要求，安全設計仍要做；如新樓挖掘面長 >10m，另觸發 APP-25 GBP 岩土評估，第 8(1)(ba) 條。唔係全面豁免。\n分兩階段入圖：APP-57 第 6 段第一階段證明整體可行、交岩土支持文件；第二階段通常交圍檁及支撐詳圖。第 12(5) 條。",
        "(1)(c)": "要睇垂直方向嘅影響。\n**例子**　一邊挖泥一邊填土，只報淨挖量會漏咗兩邊嘅規模。",
        "(1)(d)": "**地基圖同岩土文件分開。** 第 12(2) 條一般由 RSE 簽地基圖及結構計算（第 12(3) 條指定例外）；第 12(5) 條指定 GI/SI 報告及岩土資料由 RGE 簽。APP-141 附錄 B 5A、5B 特別列 Scheduled Areas 1、2、4、北大嶼山指定區及影響斜坡/擋土牆嘅地基。第 8(1)(d)(ii) 條係第 2、4 區額外文件；第 11A 條係第 1 區同步入圖。例子：斜坡旁打樁，RSE 計樁身及承載設計，RGE 評估斜坡穩定。非指定區唔代表所需岩土報告可由 RSE 代簽。",
        "(1)(e)": "要由排水點一路追到出口。\n**例子**　新廁所條渠畫到地界就停，仍睇唔出接去邊。",
        "(1)(f)": "審圖要睇相對位置。\n**例子**　同一地段有兩幢樓，畫清楚邊幢做加建。",
        "(1)(g)": "索引圖睇大範圍位置。\n**例子**　偏遠地盤附近冇街名，可畫埋通往主要道路嘅路線。",
        "(1)(h)": "數字要有圖則可以覆核。\n**例子**　報咗地積比，亦要畀人睇到用邊個地盤面積計。",
        "(1)(i)": "要對照設計同實際做法。\n**例子**　樑配筋圖要同計算書用嘅跨度、荷載對得上。",
        "(1)(j)": "關鍵係伸到邊度。\n**例子**　簷篷伸到行人路上方，圖上要標尺寸。",
        "(1)(k)": "面積同設備數量要可以互相核對。\n**例子**　辦公室改布局，要睇廁所設備有冇一併改。",
        "(1)(l)": "**GI Plan 同 GI Report 係兩樣。** Scheduled Areas：第 8(1)(l) 條 GI Plan 屬 prescribed plans，RGE 簽；非 Scheduled Areas：APP-141 附錄 B 2B 指 GI Plan 本身不屬法定批圖要求，但 RGE 仍負責 GI 專業工作，呈交嘅岩土報告及支持文件由 RGE 簽。例子：普通地盤鑽孔唔使獨立批 GI Plan，唔代表之後地基入則嘅 GI Report 可由 RSE 代簽。第 12(5) 條。\n**例外** APP-18 附錄C 允許符合條件嘅非指定區及第3、5區地基入則延後個別地盤GI，並非取消GI或RGE責任。",
        "(1)(m)": "要睇條路線實際可唔可以用。\n**例子**　入口有斜道，要畫埋接上大堂嗰段。",
        "(2)": "兩種設備分開列先核對到排水設計。\n**例子**　座廁同洗手盆分開點算。",
        "(3)": "**拆樓唔一定涉及岩土。** APP-141 附錄 B 1：拆卸影響斜坡或擋土牆時，AP/RSE 簽拆卸圖，RSE 簽結構支撐計算及結構評估，RGE 簽岩土報告及支持文件，RSE 要將 RGE 建議落實入圖。例子：拆去舊地庫牆會令後方泥土失去承托。普通拆樓冇指定岩土文件，唔會單憑第 12(5) 條要求 RGE 簽整套圖。",
        "(3)(d)": "要處理原本由大廈承托嘅部分。\n**例子**　拆地庫外牆之前，要交代背後泥土靠咩承托。",
        "(3)(f)": "第 8(3)(d) 條集中睇待拆樓，呢項再睇周邊。\n**例子**　隔籬樓共用一幅牆，拆到嗰層之前要安排承托。",
        "(4)": "畫咗支撐位置，仲要證明成個拆卸過程安全。\n**例子**　機械行上樓板，樓板要承受到機重。",
        "(4)(c)": "**拆卸對周邊影響嘅報告要按專業內容分工。** 例如拆走原本支撐斜坡嘅地庫牆：RGE 評估泥土及坡體穩定，RSE 評估結構及臨時支撐。APP-141 附錄 B 1；第 12(5) 條只規管指定岩土文件，唔係所有拆卸報告。",
        "(4)(d)": "同一拆法換一部機，荷載會改。\n**例子**　改用較重挖機，要核對機身行走位置嘅樓板。",
        "(1)": "圖則交代做法，報告同計算交代點解安全。第 12 條再分邊個簽。\n**例子**　起一層地庫，平面圖只見到車位。要知道挖幾深、點撐住鄰地、抽水會唔會影響隔籬樓，就要一齊睇剖面、ELS 同岩土資料。",
        "(1)(b)(i)": "平面圖睇唔到各面開口嘅高度。\n**例子**　大廈後面有窗，要喺後立面表達。",
        "(1)(b)(ii)": "同一基準先比較到高低。\n**例子**　車路入口高過街道，要睇兩個水平點樣接。",
        "(1)(b)(iii)": "轉角地盤兩邊街闊可以唔同。\n**例子**　正門闊街同後巷要分別標尺寸。",
        "(1)(b)(iv)": "**水井唔係睇 ELS 嘅深度門檻。** 第 8(1)(b)(iv) 條要求標示井位、井深同構造，冇最低井深數字。APP-141 附錄 B 7B：AP 簽總布局及抽水安排；RGE 簽井嘅詳圖、附近設施資料、抽水測試方案及抽水影響計算。例子：抽水令地下水下降，鄰樓地基可能沉降。第 12(5) 條。",
        "(1)(bb)(i)": "報告建議要落到圖則。\n**例子**　報告要求坡頂截水渠，施工圖要畫到位置。",
        "(1)(bb)(ii)": "現況係判斷受影響範圍嘅起點。\n**例子**　削坡頂有舊渠，先標明先可以安排保護。",
        "(1)(bb)(iii)": "暴雨可以喺永久排水完成之前出現。\n**例子**　先做臨時截水同導流，避免雨水沖刷泥面。",
        "(1)(bb)(iv)": "假定列齊先可以現場覆核。\n**例子**　開挖見到厚填土，對照原來假設嘅土層厚度。",
        "(1)(bb)(v)": "施工先後會影響穩定性。\n**例子**　先起擋土牆再回填，同先填泥再起牆受力唔同。",
        "(1)(bb)(vi)": "BA 可以追問圖上交代唔到嘅做法。\n**例子**　填料有特別要求，BA 可以要求補交物料規格。",
        "(1)(bb)(vii)": "要睇挖掘喺三維空間嘅範圍。\n**例子**　同樣挖深三米，由唔同地面開始，坑底嘅 mPD 都會唔同。",
        "(1)(bb)(A)": "文件要方便逐項核對。\n**例子**　做削坡工程時，用文件導讀搵返原始鑽孔紀錄。",
        "(1)(bb)(B)": "歷史資料可以揭示圖上睇唔到嘅風險。\n**例子**　做削坡工程時，舊圖顯示地盤曾經填海，設計就要核對填土情況。",
        "(1)(bb)(C)": "實測資料要可以追溯。\n**例子**　做削坡工程時，鑽孔遇到軟弱層，要交代位置、深度同取樣方法。",
        "(1)(bb)(D)": "一次量度未必反映水位變化。\n**例子**　做削坡工程時，比較雨季同旱季監測數據，核對設計水位。",
        "(1)(bb)(E)": "要將觀察資料轉成設計依據。\n**例子**　做削坡工程時，勘測見到軟弱層，解釋點揀設計參數同點處理。",
        "(1)(bb)(F)": "結論要有計算支持。\n**例子**　做削坡工程時，按設計參數核算斜坡穩定。",
        "(1)(bc)(i)": "計算假定嘅做法要反映喺施工圖。\n**例子**　報告假定先止水再挖，圖上要交代止水安排。",
        "(1)(bc)(ii)": "尺寸令審圖人核對影響距離。\n**例子**　只畫一條水管線，睇唔出佢距離坑邊幾遠。",
        "(1)(bc)(iii)": "施工期間要核對設計用嘅條件。\n**例子**　現場地下水高過假定值，就要檢視支護受力。",
        "(1)(bc)(iv)": "開挖深度同支撐安裝次序互相影響。\n**例子**　下一層支撐未裝，擋土牆嘅受力會同完成後唔同。",
        "(1)(bc)(v)": "唔同儀器反映唔同變化。\n**例子**　樓宇沉降點睇位移，測壓管睇水位，兩組紀錄可以一齊分析。",
        "(1)(bc)(vi)": "設計要求要具體到可以施工同驗收。\n**例子**　支撐接駁有特別要求，就要列出相關規格。",
        "(1)(bc)(A)": "文件要方便逐項核對。\n**例子**　做開挖工程時，用文件導讀搵返原始鑽孔紀錄。",
        "(1)(bc)(B)": "歷史資料可以揭示圖上睇唔到嘅風險。\n**例子**　做開挖工程時，舊圖顯示地盤曾經填海，設計就要核對填土情況。",
        "(1)(bc)(C)": "實測資料要可以追溯。\n**例子**　做開挖工程時，鑽孔遇到軟弱層，要交代位置、深度同取樣方法。",
        "(1)(bc)(D)": "一次量度未必反映水位變化。\n**例子**　做開挖工程時，比較雨季同旱季監測數據，核對設計水位。",
        "(1)(bc)(E)": "要將觀察資料轉成設計依據。\n**例子**　做開挖工程時，勘測見到軟弱層，解釋點揀設計參數同點處理。",
        "(1)(bc)(F)": "結論要有計算支持。\n**例子**　做開挖工程時，按設計參數核算支撐受力。",
        "(1)(d)(i)": "地基尺寸要有地質資料支持。\n**例子**　擬建樁位附近有軟弱層，要對照鑽孔紀錄。",
        "(1)(d)(ii)": "指定地區要交代設計依據。\n**例子**　第 4 號地區交咗樁位圖，仲要有勘測、分析同設計計算。",
        "(1)(d)(ii)(A)": "文件要方便逐項核對。\n**例子**　做地基工程時，用文件導讀搵返原始鑽孔紀錄。",
        "(1)(d)(ii)(B)": "歷史資料可以揭示圖上睇唔到嘅風險。\n**例子**　做地基工程時，舊圖顯示地盤曾經填海，設計就要核對填土情況。",
        "(1)(d)(ii)(C)": "實測資料要可以追溯。\n**例子**　做地基工程時，鑽孔遇到軟弱層，要交代位置、深度同取樣方法。",
        "(1)(d)(ii)(D)": "一次量度未必反映水位變化。\n**例子**　做地基工程時，比較雨季同旱季監測數據，核對設計水位。",
        "(1)(d)(ii)(E)": "要將觀察資料轉成設計依據。\n**例子**　做地基工程時，勘測見到軟弱層，解釋點揀設計參數同點處理。",
        "(1)(d)(ii)(F)": "結論要有計算支持。\n**例子**　做地基工程時，按設計參數核算地基承載力。",
        "(1)(h)(i)": "要核對面積同高度計法。\n**例子**　改動平台範圍，重新計上蓋面積。",
        "(1)(h)(ii)": "空地要有位置同尺寸。\n**例子**　兩幢樓之間留位，畫清楚邊段計入空地。",
        "(1)(k)(i)": "唔同法例嘅面積定義有差異。\n**例子**　計衞生設備前，先查樓梯面積點處理。",
        "(1)(k)(ii)": "要知道有幾多件、屬於邊類。\n**例子**　同樣四件設備，兩個座廁加兩個洗手盆，同四個洗手盆用途唔同。",
        "(1)(l)(i)": "勘探位置要配合地質疑問。\n**例子**　懷疑岩面起伏，交代點決定鑽孔位置同深度。",
        "(1)(l)(ii)": "樣本選擇會影響測試結果。\n**例子**　有幾層唔同泥土，要講清楚揀邊層做剪切測試。",
        "(1)(l)(iii)": "統一紀錄方便覆核。\n**例子**　BA 指定鑽孔紀錄格式，提交時就要配合。",
        "(3)(a)": "先識別拆除後邊啲地方會失去承托。\n**例子**　舊地庫牆擋住後巷泥土，剖面要顯示兩者關係。",
        "(3)(b)": "現況地面影響拆樓同移土安排。\n**例子**　前街同後巷相差一層高，要畫實測水平。",
        "(3)(c)": "拆卸過程受力會逐步改變。\n**例子**　先拆樓板定先拆樑，餘下結構狀態唔同。",
        "(3)(e)": "地盤以外嘅行人都受影響。\n**例子**　臨街拆樓要畫清楚有蓋行人道範圍。",
        "(4)(a)": "先掌握現有結構同周邊狀況。\n**例子**　隔籬樓已有裂縫，要納入穩定性評估。",
        "(4)(b)": "畫咗支撐位置，仲要核對承載力。\n**例子**　BA 要求時要交臨時鋼架受力計算。"
      },
      "forms": [
        [
          "BA5",
          "連同第 8 條訂明圖則同計算書一齊交去申請批圖（配 PNAP APP-57 / APP-53）",
          "works"
        ]
      ],
      "boRefs": [
        "§14",
        "§16",
        "§17",
        "Schedule 5"
      ],
      "otherRegRefs": [
        "cap123q",
        "cap123c",
        "cap123f",
        "cap123i"
      ],
      "quiz": [
        [
          "根據 Cap. 123A 第 8(1)(bc) 條，ELS 圖則連同岩土報告同計算書要證明符合《建築物（建造）規例》（Cap. 123Q）邊一條？",
          "Cap. 123Q 第 14 條（強度及正常使用）",
          "Cap. 123Q 第 21 條（只限地盤平整）",
          "Cap. 123F 第 19 條（只限上蓋面積）",
          "第 8(1)(bc) 條講 ELS，對應 Cap. 123Q 第 14 條。第 8(1)(bb) 條講地盤平整同斜坡，先係對應 Cap. 123Q 第 21 條。",
          "(1)(bc)"
        ],
        [
          "第 8(1)(d)(ii) 條要求邊兩個地區嘅地基圖附加勘測、監測、岩土分析同設計計算？",
          "第 2 號（新界西北部）同第 4 號（馬鞍山）",
          "只限附表 5 第 1 號地區（港島半山區）",
          "只限附表 5 第 3 號鐵路保護區",
          "按 BO 附表 5 同 APP-61 核對地界。第 8(1)(d)(ii) 條講第 2 號新界西北部同第 4 號馬鞍山嘅地基支持文件。第 1 號半山區要另睇第 11A 條。",
          "(1)(d)"
        ]
      ]
    },
    r9: {
      "part": "3",
      "title": "私家街道同通路要交咩圖？",
      "enTitle": "Prescribed plans in respect of street works",
      "headings": {},
      "entries": [
        [
          "(a)",
          "索引圖標出私家街道或通路喺邊。"
        ],
        [
          "(b)",
          "布局平面圖畫路線同安排。"
        ],
        [
          "(c)",
          "縱截面圖沿路畫水平距離同高低變化。"
        ],
        [
          "(d)",
          "橫截面圖打橫切開條路，顯示各部分。"
        ],
        [
          "(e)",
          "標準道路截面圖畫典型路段做法。"
        ],
        [
          "(f)",
          "有地基或結構工程，交地基尺寸同位置、詳細勘測報告、灌漿詳圖、結構詳圖同計算書。"
        ]
      ],
      "english": [
        [
          "",
          "The plans set out hereunder are prescribed, for the purposes of the Ordinance and regulations, in respect of street works—"
        ],
        [
          "(a)",
          "a key plan showing the site of the private street or access road;"
        ],
        [
          "(b)",
          "a layout plan;"
        ],
        [
          "(c)",
          "longitudinal sections, both vertical and horizontal;"
        ],
        [
          "(d)",
          "cross sections;"
        ],
        [
          "(e)",
          "typical road sections; and"
        ],
        [
          "(f)",
          "in respect of any foundation and structural works for a street, a foundation plan showing the size the position of foundations together with a full report of the site investigation work undertaken and details of any grouting work to the ground proposed to be carried out and plans showing structural details together with one set of calculations for the structural works."
        ]
      ],
      "principle": "平面圖睇走線，剖面睇坡度同路面形狀，結構資料就睇承托。\n**例子**　屋苑車路跨過明渠，除咗路線同高低，仲要交跨渠結構資料。",
      "forms": [
        [
          "BA5",
          "交街道工程圖則申請批圖",
          "works"
        ]
      ],
      "boRefs": [
        "§2",
        "§14",
        "§16",
        "§29"
      ],
      "otherRegRefs": [
        "cap123g"
      ],
      "clausePrinciples": {
        "(a)": "要令審圖人搵到入口。\n**例子**　私家路由邊條街轉入去，索引圖要見到。",
        "(b)": "要睇行車路線同周邊關係。\n**例子**　彎位同大廈入口有冇重疊，平面圖睇得清。",
        "(c)": "沿路方向先睇到升跌。\n**例子**　斜路接平路，要睇接駁位高差。",
        "(d)": "同一里程左右可以唔同高。\n**例子**　路中心同兩邊渠口水平要用橫截面比較。",
        "(e)": "標準截面交代重複使用嘅構造。\n**例子**　多段路採用相同路面分層，可以用典型截面表達。",
        "(f)": "路下面有結構就要驗算。\n**例子**　跨渠路板要交配筋詳圖同計算。"
      }
    },
    r10: {
      "part": "3",
      "title": "交齊清單，BA 仲可以要咩？",
      "enTitle": "Power of Building Authority to require additional plans, etc.",
      "headings": {},
      "entries": [
        [
          "正文",
          "BA 認為有需要，可以要求補圖、放大詳圖、文件或資料，交代供水、特別物料嘅規格同用法，或其他所需細節。"
        ]
      ],
      "english": [
        [
          "",
          "The Building Authority may, where he considers it necessary, require additional plans, enlarged details, other documents and information regarding the supply of water, specifications of and the use of any special materials, or such other particulars as he may consider necessary."
        ]
      ],
      "principle": "每個地盤嘅風險唔同，標準圖則未必解答到所有問題。\n**例子**　新地庫貼住舊樓，BA 可以要求多一張穿過兩邊地基嘅剖面。",
      "boRefs": [
        "§16"
      ],
      "clausePrinciples": {
        "正文": "每個地盤嘅風險唔同，標準圖則未必解答到所有問題。\n**例子**　新地庫貼住舊樓，BA 可以要求多一張穿過兩邊地基嘅剖面。"
      }
    },
    r11: {
      "part": "3",
      "title": "紙本交幾份？",
      "enTitle": "Submission of plans and related documents",
      "headings": {},
      "entries": [
        [
          "(1)",
          "紙本圖則同相關文件要各交兩份。"
        ],
        [
          "(2)",
          "無論原本用咩方式交，BA 都可以要求額外紙本。"
        ],
        [
          "(3)",
          "呢條講嘅相關文件包括以下兩類。"
        ],
        [
          "(3)(a)",
          "圖則涉及嘅擬建土地處理工程全部詳圖。"
        ],
        [
          "(3)(b)",
          "同圖則有關嘅地盤勘測報告。"
        ]
      ],
      "english": [
        [
          "(1)",
          "A plan or a related document that is submitted in hard copy form to the Building Authority for approval must be submitted in duplicate."
        ],
        [
          "(2)",
          "If a plan or a related document is submitted (whether or not in hard copy form) to the Building Authority for approval, the Building Authority may require the submission of any additional copies of it in hard copy form that the Building Authority considers necessary."
        ],
        [
          "(3)",
          "In this regulation—"
        ],
        [
          "(3)",
          "related document (相關文件) means—"
        ],
        [
          "(3)(a)",
          "all details of ground treatment work proposed in connection with a plan; or"
        ],
        [
          "(3)(b)",
          "a site investigation report in connection with a plan."
        ]
      ],
      "principle": "交件形式同 BA 需要幾多參考副本係兩件事。\n**例子**　即使用電子方式交咗圖，BA 仍可以要求補紙本。",
      "boRefs": [
        "§14"
      ],
      "clausePrinciples": {
        "(1)": "一式兩份適用於紙本。\n**例子**　一套圖連一份勘測報告，要準備兩套圖同兩份報告。",
        "(2)": "初次提交方式唔限制補印要求。\n**例子**　電子交圖後，BA 可以要求提供需要嘅紙本。",
        "(3)": "相關文件有特定範圍。\n**例子**　GI 報告屬於呢條，工程報價單就唔係列明嗰兩類。",
        "(3)(a)": "地下處理影響設計基礎。\n**例子**　圖則假設先灌漿改善地層，相關詳圖都要計份數。",
        "(3)(b)": "勘測資料支持設計。\n**例子**　地基圖隨附嘅地盤勘測報告，紙本都要交兩份。"
      }
    },
    r11A: {
      "part": "3",
      "title": "第 1 號地區邊兩份圖要一齊交？",
      "enTitle": "Foundation plan to be submitted with site formation plan",
      "headings": {},
      "entries": [
        [
          "正文",
          "附表所列第 1 號地區，第 8(1)(d) 條地基圖同第 8(1)(bb) 條地盤平整圖必須一齊交 BA 審批。"
        ]
      ],
      "english": [
        [
          "",
          "In respect of building works in area number 1 of the scheduled areas, the foundation plan prescribed in regulation 8(1)(d) shall be submitted to the Building Authority for his approval with the site formation plan prescribed in regulation 8(1)(bb)."
        ]
      ],
      "principle": "地基位置會影響挖泥範圍同地下水流，兩套設計要對得上。\n**例子**　擬建樁排穿過削坡位置，分開睇兩張圖容易漏咗兩者互相影響。第 29(2) 條講分開交圖時要留意呢個例外。",
      "boRefs": [
        "Schedule 5",
        "§28A"
      ],
      "clausePrinciples": {
        "正文": "地基位置會影響挖泥範圍同地下水流，兩套設計要對得上。\n**例子**　擬建樁排穿過削坡位置，分開睇兩張圖容易漏咗兩者互相影響。第 29(2) 條講分開交圖時要留意呢個例外。"
      }
    },
    r12: {
      "part": "3",
      "title": "同一單工程，邊個負責簽邊份圖？",
      "enTitle": "Plans, etc. to be signed by person who prepared them",
      "headings": {
        "(1)": "基本原則：一般圖則由 AP 負責",
        "(2)": "地基、結構詳圖同計算書由 RSE 簽名承責",
        "(3)": "符合簡易結構條件可改由 AP 簽名",
        "(4)": "AP 要符合邊五個條件先可以簽？",
        "(5)": "邊啲岩土文件必須由 RGE 製備同簽名？"
      },
      "entries": [
        [
          "(1)",
          "一般圖則、詳圖同計算由 AP 製備同簽署。結構文件睇第 12(2) 條，岩土文件睇第 12(5) 條。"
        ],
        [
          "(2)",
          "RSE 製備同簽署第 8(1)(d) 條嘅地基圖、第 8(1)(i) 條嘅結構詳圖同計算，以及第 9(f) 條嘅街道地基同結構文件。建築工程有第 12(3) 條嘅例外。"
        ],
        [
          "(3)",
          "符合第 12(4) 條全部條件，AP 可以製備同簽署第 8(1)(d) 條地基圖及第 8(1)(i) 條結構詳圖同計算，並負全責。"
        ],
        [
          "(4)",
          "五項要全部符合，AP 先可以用第 12(3) 條。"
        ],
        [
          "(4)(a)",
          "整個構築物最高 10 米。"
        ],
        [
          "(4)(b)",
          "每件結構構件嘅跨度都要喺 6 米以內。"
        ],
        [
          "(4)(c)",
          "結構物料只限木、磚石、鋼、素混凝土或鋼筋混凝土。"
        ],
        [
          "(4)(d)",
          "要用擴展基腳（spread footing）。地面承載壓力最高 300 kPa，基底最深喺現有地面以下 2 米。"
        ],
        [
          "(4)(e)",
          "由 RSE 設計嘅現有結構構件，要保持原有結構。"
        ],
        [
          "(5)",
          "**下面八個情況，如果第 8 條要求交岩土文件，就必須由註冊岩土工程師（RGE）製備同簽署。** 文件可以係岩土圖、評估、詳圖、計算或報告，包括工地勘探（SI）同地質勘探（GI）報告。RGE 簽咗，就對嗰份文件負全責。\n**水井**　AP 喺總布局標井位同抽水安排。RGE 簽井身詳圖，交代深度同構造，並簽所需嘅抽水影響評估。第 8(1)(b)(iv) 條。\n**地盤適建性評估**　建築事務監督（BA）要求時，RGE 喺總建築圖則（GBP）入則階段簽岩土評估，交代個地盤點樣先可以安全起樓，例如附近斜坡會唔會受影響。評估要附擬建平整工程同地基嘅平面圖及剖面圖。地盤平坦都要留意附近又高又陡嘅坡。撳第 8(1)(ba) 條睇兩種坡度點量。\n**地盤平整（Site Formation）**　例如削坡。RGE 簽岩土圖則同斜坡穩定計算。總布局由 AP 簽，純結構詳圖由 RSE 簽。第 8(1)(bb) 條。\n**挖掘及側向承托（ELS）**　要入則嘅 ELS 由 RSE 簽圖同結構設計。按 APP-57 第 5 段，挖深超過 4.5 米，RGE 要簽埋隨圖交嘅岩土支持文件。第 8(1)(bc) 條。\n**地基（Foundation）**　例如打樁。RSE 一般簽地基圖，RGE 簽按規例要求提交嘅勘探報告及其他岩土資料。第 2、4 指定地區有額外岩土資料要求。第 8(1)(d) 條。\n**指定地區地質勘探（GI）**　RGE 簽 GI Plan，交代喺邊度鑽孔、點取樣同做咩測試。呢份係開展勘探嘅方案。勘探後嘅結果同分析另載於 GI Report。第 8(1)(l) 條。\n**拆卸圖則**　例如拆走托住泥土嘅地庫牆。AP 同 RSE 簽拆卸圖，RGE 簽有關岩土文件，例如拆牆期間點樣保持泥土穩定。第 8(3) 條。\n**拆卸對周邊嘅影響**　要用報告同計算交代拆卸會唔會令周邊樓宇、構築物、街道、土地或設施受損或失去足夠安全度。譬如拆牆會唔會令隔籬斜坡失穩，岩土部分由 RGE 簽。第 8(4)(c) 條。"
        ]
      ],
      "english": [
        [
          "(1)",
          "Subject to paragraphs (2) and (5), all plans, structural details and calculations submitted to the Building Authority for approval shall be prepared and signed by an authorized person, and his signature shall be deemed to be his assumption of all responsibility for the plan, structural details or calculations, as the case may be."
        ],
        [
          "(2)",
          "Subject to paragraph (3), all foundation plans, structural details and calculations required under regulations 8(1)(d) and (i) and 9(f) shall be prepared and signed by a registered structural engineer, and his signature shall be deemed to be his assumption of all responsibility for the plans, structural details or calculations, as the case may be."
        ],
        [
          "(3)",
          "In the case of building works to which paragraph (4) applies, all foundation plans, structural details and calculations required under regulation 8(1)(d) and (i) may be prepared and signed by an authorized person, and his signature shall be deemed to be his assumption of all responsibility for the plans, structural details or calculations, as the case may be."
        ],
        [
          "(4)",
          "Paragraph (3) applies to any building works where—"
        ],
        [
          "(4)(a)",
          "the height of the construction does not exceed 10 m;"
        ],
        [
          "(4)(b)",
          "the span of any structural element of the construction does not exceed 6 m;"
        ],
        [
          "(4)(c)",
          "the structural elements are constructed of timber, masonry, steel, plain concrete or reinforced concrete;"
        ],
        [
          "(4)(d)",
          "the foundations of the construction are of the spread footing type with a ground bearing pressure not exceeding 300 kPa and founded at not more than 2 m below existing ground level; and"
        ],
        [
          "(4)(e)",
          "there is no structural alteration to any existing structural elements designed by a registered structural engineer."
        ],
        [
          "(5)",
          "All geotechnical plans, geotechnical assessment, geotechnical details and calculations, geotechnical reports, site investigation reports or ground investigation reports required under or pursuant to regulation 8(1)(b)(iv), (ba), (bb), (bc), (d) and (l), (3) and (4)(c) shall be prepared and signed by a registered geotechnical engineer, and his signature shall be deemed to be his assumption of all responsibility for the geotechnical plans, geotechnical assessment, geotechnical details and calculations, geotechnical reports, site investigation reports or ground investigation reports, as the case may be."
        ]
      ],
      "principle": "責任跟文件走。每位簽署人對自己簽嘅文件負全責。\n**例子**　地庫挖深 6 米，RSE 簽 ELS 圖則同支撐結構計算，RGE 簽岩土報告。兩份文件可以一齊交。",
      "clausePrinciples": {
        "(1)": "要分清統籌同個別文件責任。\n**例子**　AP 簽建築平面圖，結構樑配筋圖另由 RSE 負責。",
        "(2)": "街道亦可以有承重結構。\n**例子**　私家路跨過明渠，路面下面嘅承托結構都涉及結構設計。",
        "(3)": "例外只列出兩類文件。\n**例子**　第 9(f) 條嘅街道結構圖仍按第 12(2) 條處理。",
        "(4)": "樓矮都可能涉及複雜地基或者原有結構。\n**例子**　天台鋼架高 3 米，但靠原有屋面樑承托，單係地基條件已經過唔到。",
        "(4)(a)": "睇整體高度。\n**例子**　兩層各 5.5 米，合計 11 米已經超出。",
        "(4)(b)": "最長嗰件都要合格。\n**例子**　九條樑跨度 5 米，一條 6.2 米，成項工程就唔適用。",
        "(4)(c)": "逐件睇承重物料。\n**例子**　鋼架上嘅飾面玻璃同用玻璃做承重樑，判斷唔同。",
        "(4)(d)": "地基種類、壓力同深度都要睇。\n**例子**　基底深 2.3 米，就算壓力得 200 kPa 都超過深度上限。",
        "(4)(e)": "要問工程會點改動原有構件。\n**例子**　要切走原有主樑一部分，就唔符合。單憑增加荷載，未足以判斷構件本身有結構改動。",
        "(5)": "**先睇分工。第 12(5) 條管指定岩土文件由邊個製備同簽署。** APP-141 第 5–6 段同附錄 A／B 再按工作分角色。**Advisory（岩土支援）**由 RGE 簽岩土評估同支持文件，AP／RSE 按分工簽工程圖。批圖條件可以要求 RGE 做岩土監督。**Executive（岩土工程主責）**由 RGE 負責岩土工作本身，簽指定岩土圖同報告，監督工程同做適用嘅岩土完工核證。\n\n**1. 水井｜Executive（岩土工程主責）｜第 8(1)(b)(iv) 條**\n擬建水井要交指定岩土文件時，RGE 簽井身詳圖、抽水測試方案同抽水影響評估，並監督岩土工作。AP 簽總布局及抽水安排，完工由 AP 同 RGE 核證。譬如抽水令地下水位下降，RGE 要評估鄰樓地基會唔會沉降。分工見 APP-141 附錄 B 第 7B 項。\n\n**2. 地盤適建性評估｜Advisory（岩土支援）｜第 8(1)(ba) 條**\n總建築圖則（GBP）入則時，如 BA 要求岩土評估，RGE 簽評估及支持文件，AP 統籌 GBP。呢一步係要早啲知道地形、地質同附近斜坡會點影響起樓方案。分工見 APP-141 附錄 B 第 3 項。\n\n**新樓幾時要附評估？** 按 APP-25 第 2(a) 段，新樓同改建後構成新樓嘅 A&A，以下五項中了任何一項，GBP 就應附岩土評估。\n① 跨地盤最大坡度超過 15°。量地界到地界，大地盤睇任何 50 米長地帶。\n[[diagram:reg123a-rge-audit-0]]\n② 地盤內或距地盤 7.5 米內有坡度超過 30°、垂直坡高超過 7.5 米嘅斜坡。坡頂或坡腳擋土牆嘅高度要計埋。地盤 0° 都可以因為附近有高陡坡而中呢項。\n[[diagram:reg123a-app25-nearby-slope]]\n\n**③ 挖掘面長超過 10 米，再符合以下任何一種情況。**\n• 任何施工階段、任何位置，挖深超過 7.5 米。\n• 挖入由擋土牆牆趾向下 45° 延伸嘅斜面以下。\n• 喺沿海填海地挖到香港主水平基準以下 1 米，即低過 −1 mHKPD。呢個係標高。\n[[diagram:reg123a-rge-audit-1]]\n\n**④ 有高擋土牆，幾時入則要交岩土評估？** APP-25 第 2(a)(iv) 段講新樓入則時點處理地盤內或附近嘅高擋土牆。\n**幅牆喺地盤入面。** 如果牆後同牆前嘅地面高差**超過 6 米**，交總建築圖則（GBP）時就應附岩土評估。呢個垂直高差就係擋土高度（retained height）。\n**幅牆喺地盤出面。** 擋土高度同樣要超過 6 米。再喺平面圖由地界向外量 6 米，沿住幅牆量有幾多留喺呢個範圍。嗰段牆有 **6 米長或以上**，交 GBP 時就應附岩土評估。\n[[diagram:reg123a-app25-retaining-wall]]\n**例子。** 幅牆擋土高 7 米，離地界 4 米，有 8 米長喺範圍內。呢單新樓入則應附岩土評估。如果範圍內得 5 米長，第④點嘅牆長門檻就未到。\n**點解要睇幅牆？** 就算牆喺地界出面，新樓施工都可能影響幅牆後面嘅泥土、地下水或者幅牆承受嘅壓力。岩土評估要交代呢啲影響。\n**⑤ 有特殊地質。** 例如地盤有舊山泥傾瀉、泥石流、可能跌落嚟嘅大石，或者有墮石風險。\n\n**A&A 做完仍然係原有建築，要唔要附評估？** APP-25 第 2(b) 段有兩個情況。工程可能明顯影響現有岩土設施（例如斜坡或擋土牆）及鄰近地基，或者涉及上面③所講嘅挖掘，就應附評估。例如改建冇形成新樓，但要挖 8 米深、挖掘面長 12 米，已符合③。\n\n**評估要交代啲咩？** RGE 要用地形、地質同地下水資料，講清楚地盤同鄰近斜坡、擋土牆及地基點樣互相影響，並說明施工方法同次序。要附擬建平整同地基嘅示意平面圖及剖面圖，交代勘探範圍同需要研究嘅加固措施。見 APP-25 第 3 段。\n\n**3. 地盤平整｜Executive（岩土工程主責）｜第 8(1)(bb) 條**\n" + reg123aSiteFormationGuide + "\n\n**4. 挖掘及側向承托（ELS）｜Advisory（岩土支援）｜第 8(1)(bc) 條**\n先查要唔要入則。按 APP-57 第 3 段，挖深超過 2.5 米、長超過 5 米，兼可能影響坑底向上 45° 線包住嘅道路、樓宇、構築物、斜過 30° 嘅斜坡，或者直徑 75 毫米或以上嘅供水幹管。三樣都中就要交 ELS 圖。\n再查邊個簽。按 APP-57 第 5 段，要入則嘅 ELS 由 RSE 簽圖、支撐設計同結構影響評估。挖深超過 4.5 米，就要 RGE 簽埋岩土支持文件。譬如 3 米深、10 米長，旁邊舊樓可能受影響，要交 ELS 圖，但深度未觸發第 5 段嘅 RGE 簽署門檻。換成 6 米深，RGE 評估泥土移動及地下水，RSE 將適用建議落入設計。按批圖條件查 RGE 監督，ELS 完工由 AP 同 RSE 核證。分工見 APP-141 附錄 B 第 6 項。\n[[diagram:reg123a-rge-audit-2]]\n**兩階段交 ELS 圖。** APP-57 第 6 段容許先用圍護牆、支撐布局及施工次序證明整體可行。應隨圖交嘅岩土文件要喺第一階段交。第二階段一般再交圍檁同支撐詳圖。\n\n**5. 地基｜Advisory（岩土支援）｜第 8(1)(d) 條**\n先記住最基本分工：\n• **RSE**：簽地基圖、結構計算書同結構評估。\n• **RGE**：簽岩土報告同支持文件（例如勘測報告、地層灌漿岩土資料）。\n• **施工監督**：RSE 睇結構；批圖有要求嘅話，RGE 睇岩土部分。\n• **完工核證**：由 **AP 同 RSE** 簽（RGE 喺地基屬支援角色）。\n\n**邊兩種情況特別要 RGE？（見 APP-141 附錄 B 第 5A／5B 項）**\n• **第 5A 項｜喺特殊地區打地基**：包附表 5 **第 1、2、4 號區**，同埋**北大嶼山指定範圍**。\n  – 第 1 區：地基圖按 **第 11A 條**，要同平整圖一齊交。\n  – 第 2、4 區：要附埋岩土設計假設同預計岩土問題等文件。\n  – 第 1、2、4 區完工後：RGE 仲要簽表現檢討報告。\n• **第 5B 項｜地基影響斜坡或擋土牆**：例如喺斜坡旁打樁，RGE 要出報告，交代打地基會唔會影響附近個坡或牆。\n\n**備註**：至於鑽孔等 GI 工程本身，睇下面第 6 項。\n\n**6. 地質勘探（GI）｜Executive（岩土工程主責）｜第 8(1)(l) 條**\n指定地區嘅 GI Plan 要入則，RGE 簽圖，交代鑽孔、取樣同測試安排，並負責勘探監督同核證。非指定地區一般毋須獨立交 GI Plan 批圖。APP-141 附錄 B 第 2A／2B 項將兩種 GI 工程都列為 RGE 主責，所需呈交嘅勘探報告仍由 RGE 簽。\n**地基圖可否先用現有勘探資料？（APP-18，2026 年 2 月版，附錄 C 第 15–16 段）**\n可以，但要**同時符合**以下條件：\n• **地區限制**：只限**非指定區**，或者附表 5 **第 3、5 號區**（第 1、2、4 號區同北大嶼山指定範圍唔用得）。\n• **資料範圍同來源**：既有勘探資料要喺**地界 20 米內**，而且嚟自 CEDD 土力工程處土力資料組（GIU）或者同一地盤嘅舊發展項目；《地盤監督作業守則》頒布前後做落嘅既有勘探都可以用（註腳 3）。\n• **預先畫好鑽孔位**：地盤專屬勘探可以等批咗地基圖之後先做，但要跟足**已批地基圖上標明嘅建議鑽孔位置**去鑽。\n• **開工同意時補交核對**：RSE 用 **BA8** 申請地基開工同意嗰陣，要一齊交返**地盤專屬勘探資料**，同埋一份**核對原設計假設嘅評估報告**。\n• **唔夾就要先改圖**：如果新勘探報告同已批地基圖唔夾，必須喺申請開工同意之前**重交修訂地基圖畀 BA 批**；否則 BA 會按 **BO 第 16(3)(ba) 條**拒批開工同意。（表格見 APP-60。）\n\n**7. 拆卸圖則｜Advisory（岩土支援）｜第 8(3) 條**\n如果拆卸會影響斜坡或擋土牆，而且要交指定岩土文件，RGE 簽岩土報告同支持文件。AP 同 RSE 簽拆卸圖，RSE 要將適用岩土建議落入拆卸方案。譬如拆走舊地庫牆前，要交代原本靠幅牆托住嘅泥土點樣維持穩定。分工見 APP-141 附錄 B 第 1 項。\n\n**8. 拆卸對周邊嘅穩定性報告｜Advisory（岩土支援）｜第 8(4)(c) 條**\n同一單拆卸，呢項睇報告同計算有冇解釋周邊會唔會失穩或者受損。譬如拆牆後附近斜坡會唔會滑移，由 RGE 簽岩土分析。鄰樓結構同臨時承托，由 RSE 簽結構評估同計算。批圖條件可以要求 RGE 做岩土監督，拆卸完工由 AP 同 RSE 核證。分工見 APP-141 附錄 B 第 1 項。\n\n**核對簽名。** 即使 AP 符合第 12(3) 條同第 12(4) 條，可以簽指定地基或結構文件，第 12(5) 條指定岩土文件仍由 RGE 簽。\n[[diagram:reg123a-rge-audit-4]]"
      },
      "forms": [
        [
          "BA5",
          "連同各專業人士簽名嘅圖則及製備圖則合規證明一齊遞交",
          "works"
        ]
      ],
      "boRefs": [
        "§4",
        "§14",
        "§16"
      ],
      "quiz": [
        [
          "某商廈業主想喺天台原有鋼筋混凝土主力樑上加一個高 3 米、跨度 4 米嘅鋼結構水箱架。AP 可唔可以引用 Cap. 123A 第 12(3)–(4) 條自己簽結構圖而唔請 RSE？",
          "唔可以。水箱架靠原有樑承托，唔符合擴展基腳要求。",
          "可以，因為高唔過 10 米、跨度唔過 6 米又用鋼材就自動豁免",
          "只要業主出信同意就可以由 AP 自簽",
          "第 12(4)(d) 條已經過唔到。第 12(4)(e) 條要另查原有構件有冇結構改動。",
          "(3)-(4)"
        ],
        [
          "要入則嘅地庫挖深 6 米，ELS 圖只有 RSE 簽名。按 APP-57 第 5 段，應該點查？",
          "RSE 簽圖，另查 RGE 有冇簽岩土支持文件",
          "兩份都由 RGE 簽",
          "兩份都由 RSE 簽",
          "呢單 ELS 已經要入則，而且挖深 6 米，超過 APP-57 第 5 段嘅 4.5 米門檻。RSE 簽 ELS 圖同結構設計。RGE 另簽岩土支持文件。",
          "(5)"
        ]
      ]
    },
    r13: {
      "part": "3",
      "title": "圖則最細可以畫到幾多？",
      "enTitle": "Ratio of plans",
      "headings": {},
      "entries": [
        [
          "(1)",
          "建築圖同剖面一般至少 1:100。工程範圍極廣，BA 可以接受最低 1:200。"
        ],
        [
          "(2)",
          "街道圖按用途定最低比例。"
        ],
        [
          "(2)(a)",
          "索引圖 1:2500。"
        ],
        [
          "(2)(b)",
          "布局平面圖 1:200。"
        ],
        [
          "(2)(c)",
          "縱截面分兩個方向。"
        ],
        [
          "(2)(c)(i)",
          "水平 1:500。"
        ],
        [
          "(2)(c)(ii)",
          "垂直 1:200。"
        ],
        [
          "(2)(d)",
          "橫截面圖 1:200。"
        ],
        [
          "(2)(e)",
          "標準道路截面圖 1:50。"
        ],
        [
          "(3)",
          "區劃圖至少 1:500。"
        ]
      ],
      "english": [
        [
          "(1)",
          "Plans and sections of building works shall be drawn to a ratio of not less than 1:100: Provided that, in the case of very extensive building works, the Building Authority may accept plans drawn to a ratio of not less than 1:200."
        ],
        [
          "(2)(a)",
          "Every key plan submitted in respect of street works shall be drawn to a ratio of not less than 1:2 500."
        ],
        [
          "(2)(b)",
          "Every layout plan so submitted shall be drawn to a ratio of not less than 1:200."
        ],
        [
          "(2)(c)",
          "Longitudinal sections so submitted shall—"
        ],
        [
          "(2)(c)(i)",
          "if horizontal, be drawn to a ratio of not less than 1:500; and"
        ],
        [
          "(2)(c)(ii)",
          "if vertical, be drawn to a ratio of not less than 1:200."
        ],
        [
          "(2)(d)",
          "Cross sections so submitted shall be drawn to a ratio of not less than 1:200."
        ],
        [
          "(2)(e)",
          "Typical road sections so submitted shall be drawn to a ratio of not less than 1:50."
        ],
        [
          "(3)",
          "Every block plan shall be drawn to a ratio of not less than 1:500."
        ]
      ],
      "principle": "同一段實物，比例分母愈大，畫出嚟愈細。\n**例子**　10 米長嘅牆，1:100 畫 10 厘米，1:200 只畫 5 厘米。",
      "boRefs": [
        "§14",
        "§25"
      ],
      "clausePrinciples": {
        "(1)": "縮細要有條件。\n**例子**　一般平面圖用 1:50 夠大，用 1:150 就要先睇例外適唔適用。",
        "(2)": "搵路同睇構造需要唔同精度。\n**例子**　索引圖睇成區，標準截面要睇到路面細節。",
        "(3)": "要睇得清樓宇相對位置。\n**例子**　用 1:1000 只達要求一半大小。",
        "(2)(a)": "索引圖要睇大範圍。\n**例子**　250 米實地距離，按最低比例畫 10 厘米。",
        "(2)(b)": "布局要睇到路線同闊度。\n**例子**　20 米長路段，按最低比例畫 10 厘米。",
        "(2)(c)": "縱截面可以放大垂直方向，方便睇高差。\n**例子**　同一張圖橫向同直向可以用兩個比例。",
        "(2)(c)(i)": "水平用嚟量沿路距離。\n**例子**　實際 50 米，1:500 畫 10 厘米。",
        "(2)(c)(ii)": "垂直方向要睇到細微起伏。\n**例子**　實際高差 2 米，1:200 畫 1 厘米。",
        "(2)(d)": "橫截面要睇不同位置嘅水平。\n**例子**　實際路闊 8 米，1:200 畫 4 厘米。",
        "(2)(e)": "標準道路截面要睇細節。\n**例子**　實際 1 米，1:50 畫 2 厘米。"
      }
    },
    r14: {
      "part": "3",
      "title": "點樣令審圖人一眼分到新舊工程？",
      "enTitle": "Plans must be clear and drawn or reproduced on suitable material",
      "headings": {},
      "entries": [
        [
          "(1)",
          "所有圖則要清楚，印本另有物料要求。"
        ],
        [
          "(1)(a)",
          "繪圖同複印都要容易睇明。"
        ],
        [
          "(1)(b)",
          "紙本要用合適、耐用嘅物料。"
        ],
        [
          "(2)",
          "工程圖唔可以用鐵氰藍圖複製。"
        ],
        [
          "(3)",
          "每份圖要有一個上色版本，分清新舊工程，同埋新工程入面唔同部分。"
        ]
      ],
      "english": [
        [
          "(1)",
          "A plan submitted to the Building Authority for approval must be drawn or reproduced—"
        ],
        [
          "(1)(a)",
          "in a clear and intelligible manner; and"
        ],
        [
          "(1)(b)",
          "if submitted in hard copy form—on a suitable and durable material."
        ],
        [
          "(2)",
          "Engineering drawings shall not be reproduced, for submission to the Building Authority, on ferro-prussic prints."
        ],
        [
          "(3)",
          "One copy of every plan shall be so coloured as to clearly differentiate existing work from new work and one part of any new work from the other parts thereof."
        ]
      ],
      "principle": "同一張圖要講清楚邊啲保留、邊啲新做。\n**例子**　舊舖加閣樓，等人睇得出邊條樑係原有、邊條係新加。",
      "boRefs": [
        "§14",
        "§16"
      ],
      "clausePrinciples": {
        "(1)": "同一張圖要講清楚邊啲保留、邊啲新做。\n**例子**　舊舖加閣樓，等人睇得出邊條樑係原有、邊條係新加。",
        "(1)(a)": "可讀性會影響核對尺寸。\n**例子**　縮印後兩個數字疊埋，就要重整標註。",
        "(1)(b)": "印本要經得起翻閱同存放。\n**例子**　容易甩色嘅物料，可能令尺寸睇唔清。",
        "(2)": "呢款直接限制複製方式。\n**例子**　即使圖線清楚，都要避開鐵氰藍圖。",
        "(3)": "顏色幫人分清工程範圍。\n**例子**　新樑同新樓板都要分辨到，單係分新舊未必足夠。"
      }
    },
    r15: {
      "part": "3",
      "title": "同一處所有兩批人交圖，BA 可以點做？",
      "enTitle": "Power of Building Authority to refuse to accept plans",
      "headings": {},
      "entries": [
        [
          "正文",
          "同一處所嘅工程有兩名或以上 AP、RSE 或 RGE 提交圖則，BA 有權拒收。是否行使呢個權力由 BA 決定。"
        ]
      ],
      "english": [
        [
          "",
          "The Building Authority may refuse to accept plans from 2 or more authorized persons, registered structural engineers or registered geotechnical engineers, in respect of works at the same premises."
        ]
      ],
      "principle": "避免重疊嘅提交令人分唔清應該跟邊套設計。\n**例子**　兩個 AP 各自為同一舖位交唔同改建圖，BA 可以拒收。正常 AP 同 RSE 分工交圖，情況有別。",
      "boRefs": [
        "§14",
        "§16"
      ],
      "clausePrinciples": {
        "正文": "避免重疊嘅提交令人分唔清應該跟邊套設計。\n**例子**　兩個 AP 各自為同一舖位交唔同改建圖，BA 可以拒收。正常 AP 同 RSE 分工交圖，情況有別。"
      }
    },
    r16: {
      "part": "3",
      "title": "已廢除（建築工程圖則之特別規定）",
      "enTitle": "(Repealed L.N. 241 of 1976)",
      "headings": "已由 1976 年第 241 號法律公告廢除",
      "entries": [
        [
          "(1)",
          "原文註明第 16 條已經喺 1976 年廢除。"
        ]
      ],
      "english": [
        [
          "(1)",
          "(Repealed L.N. 241 of 1976)"
        ]
      ],
      "principle": "已廢除條文，無現行規定。"
    },
    r17: {
      "part": "3",
      "title": "已廢除（舊穩定性或安全證明）",
      "enTitle": "(Repealed L.N. 438 of 1990)",
      "headings": "已由 1990 年第 438 號法律公告廢除",
      "entries": [
        [
          "(1)",
          "原文註明第 17 條已經喺 1990 年廢除。"
        ]
      ],
      "english": [
        [
          "(1)",
          "(Repealed L.N. 438 of 1990)"
        ]
      ],
      "principle": "已廢除條文；現行修葺同改建加建（A&A）嘅穩定性證明規定已經統一放喺第 18 條（Form BA6）。"
    },
    r18: {
      "part": "3",
      "title": "加建之前，舊樓承唔承受到？",
      "enTitle": "Stability certificate",
      "headings": {},
      "entries": [
        [
          "(1)",
          "修葺、改動或加建入則時，製圖 AP 要交 BA6，證明已檢查原有建築物，認為佢承受到工程增加或改變嘅荷載同應力。"
        ],
        [
          "(2)",
          "樓宇構造需要 RSE 參與，就由 RSE 簽 BA6，AP 加簽。"
        ]
      ],
      "english": [
        [
          "(1)",
          "Where any building works consist of repairs, alterations or additions to any building, the authorized person who has prepared the plans in respect of such building works shall, at the time such plans are submitted to the Building Authority for his approval, send to the Building Authority a certificate, in the specified form, that he has inspected such building and that it is, in his opinion, capable of bearing the loads and stresses which may be increased or altered in any way by reason of such repairs, alterations or additions."
        ],
        [
          "(2)",
          "Where such building has been constructed in such a manner as to require the services of a registered structural engineer such certificate shall be signed by the registered structural engineer and countersigned by the authorized person appointed in respect of the building works."
        ]
      ],
      "principle": "就算總重量差唔多，改咗傳力位置都可以令某條樑受力增加。\n**例子**　水箱由柱頂搬去樑跨中，重量一樣，樑嘅彎矩可以增加。",
      "clausePrinciples": {
        "(2)": "AP 同 RSE 各有角色。\n**例子**　舊商廈加建涉及結構設計，RSE 簽完穩定性證明，AP 亦要加簽。",
        "(1)": "就算總重量差唔多，改咗傳力位置都可以令某條樑受力增加。\n**例子**　水箱由柱頂搬去樑跨中，重量一樣，樑嘅彎矩可以增加。"
      },
      "forms": [
        [
          "BA6",
          "修葺、改動或加建交圖時附穩定性證明。需要 RSE 嘅情況由 RSE 簽、AP 加簽。",
          "works"
        ]
      ],
      "boRefs": [
        "§4",
        "§14",
        "§16"
      ],
      "quiz": [
        [
          "為一幢 20 層高鋼筋混凝土商業大廈做 A&A 改建，按 Cap. 123A 第 18 條交穩定性證明書 Form BA6 嘅正確時間同簽署人係？",
          "用 Form BA5 交圖申請批准嗰陣一齊交；由 RSE 簽名同由 AP 副署",
          "等批咗圖、準備開工申請 BA8 先交，只由 AP 自己簽名就得",
          "開工前 7 日由承建商連同 BA10 一齊簽交",
          "第 18(1) 條規定交圖申請批准嗰陣同時交。第 (2) 款規定只要原樓建造方式須 RSE 服務，BA6 就一定要由 RSE 簽名同由 AP 副署。",
          "(1)-(2)"
        ]
      ]
    },
    r18A: {
      "part": "3",
      "title": "BA5 證明咩？",
      "enTitle": "Certificate by authorized person, etc. to be submitted with plans",
      "headings": {},
      "entries": [
        [
          "正文",
          "建築或街道工程入則時，由負責製圖或監督製圖嘅 AP、RSE 或 RGE 一併交指明證明書。"
        ],
        [
          "(a)",
          "確認係自己製圖，或者由自己監督或指示製圖。"
        ],
        [
          "(b)",
          "確認按自己所知同所信，圖則各方面符合 BO 同相關規例。"
        ]
      ],
      "english": [
        [
          "",
          "Where plans of any building works or street works are submitted to the Building Authority for his approval there shall be submitted, together with the plans, a certificate, which shall be in the specified form, by the authorized person, registered structural engineer or registered geotechnical engineer, as the case may be, who prepared the plans or under whose supervision the plans were prepared, that—"
        ],
        [
          "(a)",
          "the plans were prepared by him or under his supervision or direction; and"
        ],
        [
          "(b)",
          "to the best of his knowledge and belief the plans comply in all respects with the Ordinance and the regulations made thereunder."
        ]
      ],
      "principle": "第 18 條睇舊樓承載力，呢條追溯圖則由邊個負責同有冇合規。\n**例子**　舊樓加建入則，BA5 交代圖則，BA6 交代原有結構，有機會兩張都要交。",
      "forms": [
        [
          "BA5",
          "批圖申請兼製備圖則及合規證明書",
          "works"
        ]
      ],
      "boRefs": [
        "§14",
        "§40"
      ],
      "clausePrinciples": {
        "正文": "第 18 條睇舊樓承載力，呢條追溯圖則由邊個負責同有冇合規。\n**例子**　舊樓加建入則，BA5 交代圖則，BA6 交代原有結構，有機會兩張都要交。",
        "(a)": "要追溯邊個指導製圖。\n**例子**　助理繪圖，負責監督嘅 RSE 要確認份圖係按佢指示製備。",
        "(b)": "簽署人要就合規作專業確認。\n**例子**　AP 要核對圖則適用要求，簽名唔止確認張圖係自己團隊畫。"
      }
    },
    r19: {
      "part": "3",
      "title": "交咗圖之後離任，邊個要通知？",
      "enTitle": "Authorized person, registered structural engineer or registered geotechnical engineer who has prepared plans submitted to Building Authority to notify Building Authority if he ceases to be engaged",
      "headings": {},
      "entries": [
        [
          "正文",
          "製備已提交圖則或詳圖嘅 AP、RSE、RGE，一停止代表委託人，就要喺 7 日內書面通知 BA。"
        ]
      ],
      "english": [
        [
          "",
          "Where an authorized person, registered structural engineer or registered geotechnical engineer who has prepared any plans or other details of any building works or street works, which have been submitted to the Building Authority for his approval, ceases, for any reason, to act on behalf of the person for whom such building works or street works are to be carried out, he shall, in writing, within 7 days thereof, notify the Building Authority that he has so ceased to act."
        ]
      ],
      "principle": "審圖期間 BA 要知原來嘅設計人仲有冇代表業主。\n**例子**　RSE 交完地基圖後辭任，即使未開工，都要自己書面通知 BA。接任安排另睇第 22 條。",
      "boRefs": [
        "§4",
        "§14"
      ],
      "clausePrinciples": {
        "正文": "審圖期間 BA 要知原來嘅設計人仲有冇代表業主。\n**例子**　RSE 交完地基圖後辭任，即使未開工，都要自己書面通知 BA。接任安排另睇第 22 條。"
      }
    },
    r20: {
      "part": "3",
      "title": "開工前至少 7 日，要交邊幾樣？",
      "enTitle": "Notification to Building Authority before commencement of building works or street works",
      "headings": {},
      "entries": [
        [
          "(1)",
          "AP 至少早 7 日用 BA10 向 BA 交齊雙方簽署嘅資料。"
        ],
        [
          "(1)(a)",
          "AP 簽名列明獲委任承建商同開工日期。"
        ],
        [
          "(1)(b)",
          "承建商簽名接受委任、確認日期，並承諾遵守 BO 同規例。"
        ],
        [
          "(2)",
          "如果該工程需要提交監工計劃書（SP）（SP 本身係申請 BA8 時交），AP、RSE、RGE 各自要喺開工前至少 7 日辦妥以下兩件事。"
        ],
        [
          "(2)(a)",
          "書面通知 BA 按第 37 條委任咗邊位 TCP。"
        ],
        [
          "(2)(b)",
          "交 TCP 個人資料、資格同經驗。"
        ],
        [
          "(3)",
          "如果該工程需要提交 SP，註冊一般建築承建商同註冊專門承建商亦要喺開工前至少 7 日辦妥以下兩件事。"
        ],
        [
          "(3)(a)",
          "書面通知 BA 按第 41 條委任咗邊位 TCP。"
        ],
        [
          "(3)(b)",
          "交 TCP 個人資料、資格同經驗。"
        ]
      ],
      "english": [
        [
          "(1)",
          "Not less than 7 days before the commencement of any building works or street works, the authorized person appointed in respect of the building works or street works shall, in the specified form, furnish to the Building Authority—"
        ],
        [
          "(1)(a)",
          "a notification, signed by the authorized person, of the appointment of the registered general building contractor, registered specialist contractor or registered minor works contractor in respect thereof and of the date upon which the building works or street works are to be commenced; and"
        ],
        [
          "(1)(b)",
          "an acceptance of such appointment, a confirmation of the date upon which the building works or street works are to be commenced and an undertaking of responsibility for strict compliance with the provisions of the Ordinance and regulations, signed by the registered general building contractor, registered specialist contractor or registered minor works contractor."
        ],
        [
          "(2)",
          "Not less than 7 days before the commencement of any building works or street works, the authorized person, the registered structural engineer or the registered geotechnical engineer appointed in respect of the building works or street works shall, where a supervision plan is required—"
        ],
        [
          "(2)(a)",
          "notify the Building Authority in writing of the appointment of any technically competent person under regulation 37; and"
        ],
        [
          "(2)(b)",
          "provide the Building Authority with the personal particulars, qualifications and experience of the technically competent person appointed under regulation 37."
        ],
        [
          "(3)",
          "Not less than 7 days before the commencement of any building works or street works, the registered general building contractor or the registered specialist contractor appointed in respect of the building works or street works shall, where a supervision plan is required—"
        ],
        [
          "(3)(a)",
          "notify the Building Authority in writing of the appointment of any technically competent person under regulation 41; and"
        ],
        [
          "(3)(b)",
          "provide the Building Authority with the personal particulars, qualifications and experience of the technically competent person appointed under regulation 41."
        ]
      ],
      "principle": "第 31 條係申請開工同意（BA8）；呢條係正式開工前至少 7 日通知實際開工日期、承建商同 TCP 人選。\n• **TCP 個人資料唔洗喺 BA8 時交**：交 BA8 時係交 **SP（監工計劃書）**，交代工程背景、風險特徵、監督級別、兩邊需要嘅 TCP 人數／T1–T5 級別／巡查頻率，以及安全管理架構同通報機制。實際委任咗邊位 TCP 嘅個人資料、資格同經驗，係喺**開工前至少 7 日**按呢條 (2)–(3) 款交。\n• **承建商未委任可唔可以報 BA8？** 可以。BA8 係 AP 申請開工同意（Consent）；**BA10** 先必須已經搵到承建商，由 AP 同承建商雙方簽名確定開工日，再交齊 TCP 資料先開得工。\n**例子**　預定 20 號開工，最遲 13 號交妥 BA10 同兩邊 TCP 資料；單憑交 BA10 亦唔會授權開工（仲要已經有 BA8 同意）。",
      "clausePrinciples": {
        "(2)": "各方要按自己負責嘅部分安排人手。\n**分清時間**：SP 本身係申請 **BA8** 時交；開工前 ≥7 日先交「實際委任咗邊位 **TCP**」嘅名單同個人資料、資格及經驗。\n**例子**　RSE 嘅 TCP 名單唔會代替承建商嗰份。",
        "(3)": "承建商有獨立監工責任。\n**例子**　專門承建商要交自己負責工序嘅監工人員資料。",
        "(1)": "第 31 條係申請開工同意（BA8）；呢條係**實際開工前至少 7 日**通知邊個承建商開工同幾時開工。\n**承建商未委任可報 BA8，但報唔到 BA10**：BA10 必須由 AP 同已委任嘅註冊承建商雙方簽名，確定開工日期。\n**例子**　預定 20 號開工，最遲 13 號辦妥 BA10。交 BA10 本身唔會授權開工。",
        "(1)(a)": "BA 要知道邊個接手同幾時開工。\n**例子**　有承建商名但漏填日期，資料仍未齊。",
        "(1)(b)": "承建商要自己確認承擔。\n**例子**　AP 寫咗開工日，承建商仲要簽名確認。",
        "(2)(a)": "受聘同通知 BA 係兩步。\n**例子**　RGE 揀好 TCP，仲要向 BA 書面報委任。",
        "(2)(b)": "有名單仲要核對能力。\n**例子**　RSE 一方列出 TCP 做過嘅結構工程，方便核對經驗。",
        "(3)(a)": "承建商要對自己嘅人員安排負責。\n**例子**　地基承建商向 BA 報自己委任嘅 TCP。",
        "(3)(b)": "要有資料判斷指定工作是否勝任。\n**例子**　交埋打樁經驗，先知道人選有冇做過同類監督。"
      },
      "forms": [
        [
          "BA10",
          "開工前最少 7 日提交：承建商委任通知、開工日期及承建商守法承諾書",
          "works"
        ],
        [
          "SP / SPA",
          "監工計劃書：申報 AP/RSE/RGE 同承建商兩邊委任嘅 TCP 資料",
          "works"
        ],
        [
          "BA20",
          "通知委任監督拆卸工程嘅適任技術人員（TCP）",
          "works"
        ]
      ],
      "boRefs": [
        "§9",
        "§14",
        "§14A",
        "§39A"
      ],
      "quiz": [
        [
          "業主已經攞齊 BA5 批圖同 BA8 開工同意。按照 Cap. 123A 第 20(1) 條，Form BA10 最遲要幾時交到去屋宇署？",
          "展開工程前最少 7 日",
          "開工之後 7 日內補交",
          "等完工申請 BA14 先一齊補交",
          "第 20(1) 條寫明要喺開工前「最少 7 日」交妥 BA10（包括 AP 通知、開工日期同承建商接受委任兼守法承諾）。",
          "(1)"
        ]
      ]
    },
    r21: {
      "part": "3",
      "title": "已廢除（舊街道工程通知）",
      "enTitle": "(Repealed L.N. 438 of 1990)",
      "headings": "已由 1990 年第 438 號法律公告廢除",
      "entries": [
        [
          "(1)",
          "原文註明第 21 條已經喺 1990 年廢除，街道工程開工前通知而家統一由第 20 條管轄。"
        ]
      ],
      "english": [
        [
          "(1)",
          "(Repealed L.N. 438 of 1990)"
        ]
      ],
      "principle": "已廢除條文；街道工程而家同建築工程一樣，跟第 20 條喺開工前最少 7 日交 Form BA10。"
    },
    r22: {
      "part": "3",
      "title": "換人要停邊部分？幾時可以再做？",
      "enTitle": "Building Authority to be notified on change of authorized person, registered structural engineer, registered geotechnical engineer, registered contractor, etc.",
      "headings": {},
      "entries": [
        [
          "(1)",
          "業主等委託人換咗 AP、RSE、RGE 或註冊承建商，要喺新委任後 7 日內書面通知 BA 新人姓名或公司名。"
        ],
        [
          "(2)",
          "施工期間有人無法或唔願繼續做，立即按職責停工。\nAP 離任，全部停。\nRSE 離任，停結構工程。\nRGE 離任，停岩土工程。\n承建商離任，停佢負責嘅工程。\n必須有人接任，並按第 22(1) 條通知 BA，先符合呢款復工條件。"
        ],
        [
          "(3)",
          "第 37 條嘅 TCP 有變，相關 AP、RSE 或 RGE 要喺更改後 7 日內書面通知 BA，附新人資料、資格同經驗。"
        ],
        [
          "(4)",
          "第 41 條嘅 TCP 有變，由相關註冊承建商喺更改後 7 日內書面通知 BA，附新人資料、資格同經驗。"
        ],
        [
          "(5)",
          "專業人士委任嘅 TCP 離任，相關 AP、RSE 或 RGE 要停低 SP 指定由佢監督嘅工序，直至委任新 TCP。"
        ],
        [
          "(6)",
          "承建商嘅 TCP 離任，承建商要停低 SP 指定由佢監督嘅工序，直至委任新 TCP。"
        ],
        [
          "(7)",
          "拆卸工程換動力機械操作員，註冊專門承建商要喺更改後 7 日內書面通知 BA，附新人資料、資格同經驗。"
        ]
      ],
      "english": [
        [
          "(1)",
          "Where, in accordance with the provisions of the Ordinance, another authorized person, registered structural engineer, registered geotechnical engineer, registered general building contractor, registered specialist contractor or registered minor works contractor is appointed in respect of building works or street works, the person for whom the building works or street works, as the case may be, are being carried out shall, in writing, notify the Building Authority of the name of such authorized person, registered structural engineer, registered geotechnical engineer, registered general building contractor, registered specialist contractor or registered minor works contractor within 7 days of his appointment."
        ],
        [
          "(2)",
          "Where an authorized person, registered structural engineer, registered geotechnical engineer, registered general building contractor, registered specialist contractor or registered minor works contractor appointed in respect of building works or street works has, during the carrying out of any such works, become unable or unwilling to act, in the case of a registered structural engineer, any structural work, in the case of a registered geotechnical engineer, any geotechnical work, in the case of an authorized person, all works, and in the case of a registered general building contractor, registered specialist contractor or registered minor works contractor, the building works or street works for which he is appointed, shall cease until another authorized person, registered structural engineer, registered geotechnical engineer, registered general building contractor, registered specialist contractor or registered minor works contractor, has been appointed and the Building Authority has been notified in accordance with paragraph (1)."
        ],
        [
          "(3)",
          "An authorized person, registered structural engineer or registered geotechnical engineer is required to notify the Building Authority in writing of a change in the appointment of any technically competent person appointed under regulation 37 within 7 days of the change and to provide the Building Authority with the personal particulars, qualifications and experience of the new technically competent person appointed under that regulation."
        ],
        [
          "(4)",
          "A registered general building contractor, registered specialist contractor or registered minor works contractor is required to notify the Building Authority in writing of a change in the appointment of any technically competent person appointed under regulation 41 within 7 days of the change and to provide the Building Authority with the personal particulars, qualifications and experience of the new technically competent person appointed under that regulation."
        ],
        [
          "(5)",
          "An authorized person, registered structural engineer or registered geotechnical engineer is required to cease that part of the works, which in accordance with the supervision plan, is under the supervision of the technically competent person appointed under regulation 37, on the cessation of such appointment until a new technically competent person is appointed."
        ],
        [
          "(6)",
          "A registered general building contractor, registered specialist contractor or registered minor works contractor is required to cease that part of the works, which in accordance with the supervision plan, is under the supervision of the technically competent person appointed under regulation 41, on the cessation of such appointment until a new technically competent person is appointed."
        ],
        [
          "(7)",
          "Where any operator of powered mechanical plant or equipment used or proposed to be used in demolition works is appointed, a registered specialist contractor is required to notify the Building Authority in writing of a change in the appointment of the operator within 7 days of the change and to provide the Building Authority with the personal particulars, qualifications and experience of the new operator of the plant or equipment."
        ]
      ],
      "principle": "通知期限同可以施工嘅時間分開計。先決定邊部分失去監督，再睇接任條件。\n**例子**　RSE 今日辭任，結構工程即停。即使業主聽日請到人，第 22(2) 條仍要求通知 BA。",
      "clausePrinciples": {
        "(1)": "由新委任起計。\n**例子**　星期一舊人走，星期四新人接受委任，呢款由星期四嗰次委任起計。",
        "(2)": "要防止工程喺冇法定負責人期間繼續。\n**例子**　RSE 走咗，當日原定嘅樑板澆築要停。7 日係報新委任嘅期限，唔係寬限期。",
        "(3)": "要由委任嗰方報。\n**例子**　RSE 換自己嘅 TCP，由 RSE 報。",
        "(4)": "兩邊監督人員分開管理。\n**例子**　承建商換人，要自己報，唔可以只叫 AP 改名單。",
        "(5)": "先查 SP 界定嘅工作範圍。\n**例子**　離任 TCP 負責鋼筋檢查，受影響工序要等新人接手。換人通知另跟第 22(3) 條。",
        "(6)": "停工範圍按 SP 劃分。\n**例子**　負責打樁嘅 TCP 離任，相關打樁工序要停。換人通知另跟第 22(4) 條。",
        "(7)": "操機人選係拆卸申請嘅一部分。\n**例子**　原本申報嘅挖機手被調走，要更新第 31(2) 條交過嘅人員資料。"
      },
      "forms": [
        [
          "BA4",
          "通知委任接手嘅新 AP、RSE 或 RGE 兼確認接受委任",
          "works"
        ],
        [
          "BA10",
          "通知委任接手嘅新註冊承建商同交守法承諾書",
          "works"
        ],
        [
          "BA11",
          "卸任承建商交畀 AP 轉交 BD，通報離任同核證已經做妥嘅部分",
          "works"
        ]
      ],
      "boRefs": [
        "§4",
        "§9",
        "§23"
      ],
      "quiz": [
        [
          "地盤施工期間原任 RSE 終止受委任，按 Cap. 123A 第 22(2) 條應該即刻停止邊類工程？",
          "停止任何結構工程，直至請到新 RSE 並按第 (1) 款於 7 日內通知監督",
          "只有 AP 離任先要停工，RSE 離任照樣倒石屎之後再補搵人",
          "就算 RGE 仲喺度，所有岩土工程都要永久停晒",
          "第 22(2) 條按角色分工自動停工：AP 離任停全部工程。RSE 離任停任何結構工程。RGE 離任停任何岩土工程。RC 離任停佢負責嗰批工程。",
          "(2)"
        ],
        [
          "監工計劃書入面由承建商按第 41 條委任嘅某位 TCP 離任，按第 22(4) 同 (6) 條應點做？",
          "即刻停止由嗰位 TCP 監督嗰部分工程直到請到新 TCP，並喺更換後 7 日內書面通知監督新 TCP 詳情",
          "承建商可以口頭叫另一個師傅頂住先，等完工交 BA14 先報",
          "唔使停工，只要由 AP 自己兼睇就得",
          "第 22(6) 條要求停止由該 TCP 監督嗰部分工程直到委任新 TCP。第 (4) 款要求更換後 7 日內書面通知監督並交新 TCP 資料、資格同經驗。",
          "(4)-(6)"
        ]
      ]
    },
    r23: {
      "part": "3",
      "title": "正式委任、離任同暫代點分？",
      "enTitle": "Information to be supplied to Building Authority respecting appointments, etc.",
      "headings": {},
      "entries": [
        [
          "(1A)",
          "按 BO §4(1) 委任 AP、RSE 或 RGE，委託人用 BA4 通知 BA，附上對方接受委任嘅確認。"
        ],
        [
          "(1)",
          "AP、RSE 或 RGE 離任，本人要喺離任後 7 日內書面通知 BA。"
        ],
        [
          "(2)",
          "按 BO §4(2) 指定人暫代，由原任專業人士喺指定後 7 日內用 BA21 通知 BA，附暫代人接受嘅確認。"
        ]
      ],
      "english": [
        [
          "(1A)",
          "Where an authorized person, registered structural engineer or registered geotechnical engineer is appointed in respect of any building works or street works under section 4(1) of the Ordinance, the person for whom the building works or street works, as the case may be, are to be carried out shall furnish to the Building Authority in the specified form, a notice of the appointment and the confirmation by the authorized person, registered structural engineer or registered geotechnical engineer of his acceptance of the appointment."
        ],
        [
          "(1)",
          "Where an authorized person, registered structural engineer or registered geotechnical engineer who has been appointed in respect of any building works or street works ceases, for any reason, to be so appointed, he shall, within 7 days thereof, notify the Building Authority in writing that he has so ceased to be appointed."
        ],
        [
          "(2)",
          "Where an authorized person, registered structural engineer or registered geotechnical engineer so appointed has nominated another authorized person, registered structural engineer or registered geotechnical engineer to act in his stead under section 4(2) of the Ordinance, he shall, not later than 7 days thereafter, notify the Building Authority in the specified form of such nomination and shall include in the notice the confirmation by such other authorized person, registered structural engineer or registered geotechnical engineer of his acceptance of the nomination."
        ]
      ],
      "principle": "三個動作由唔同人負責通知。\n**例子**　業主請 AP 用 BA4。原 AP 短期由另一位 AP 暫代，就睇 BA21。",
      "clausePrinciples": {
        "(1A)": "要雙方確認。\n**例子**　業主填咗顧問名，亦要有顧問接受委任嘅紀錄。",
        "(1)": "第 19 條聚焦交過圖嘅人，呢款睇委任本身。\n**例子**　剛受聘仲未交圖就離任，仍要按呢款通知。",
        "(2)": "暫代同永久換人程序唔同。\n**例子**　原任人短期離港，符合暫代條件時按呢款辦理。"
      },
      "forms": [
        [
          "BA4",
          "業主通知委任 AP、RSE 或 RGE 兼附對方接受確認",
          "works"
        ],
        [
          "BA21",
          "原任 AP／RSE／RGE 因病或離港 7 日內交表提名暫代兼附接受確認",
          "works"
        ]
      ],
      "boRefs": [
        "§4"
      ]
    },
    r24: {
      "part": "3",
      "title": "承建商離任，已做嗰部分邊個負責？",
      "enTitle": "Duties of registered contractor who ceases to be appointed",
      "headings": {},
      "entries": [
        [
          "正文",
          "原註冊承建商離任後 7 日內，要將 BA11 交俾 AP，通知離任兼證明自己完成嘅部分符合 BO 同規例。"
        ]
      ],
      "english": [
        [
          "",
          "Where a registered general building contractor, registered specialist contractor or registered minor works contractor appointed in respect of building works or street works ceases, for any reason, to be so appointed, he shall, within 7 days thereof, deliver to the authorized person appointed in respect of the building works or street works for submission to the Building Authority in accordance with the provisions of regulation 38 notice, in the specified form, that he has so ceased to be appointed, and shall, in such form, certify that the building works or street works, as the case may be, carried out by him have been carried out in accordance with the provisions of the Ordinance and regulations."
        ]
      ],
      "principle": "新承建商接手前，要劃清舊承建商做到邊。\n**例子**　打完一半樁就換公司，原公司要核證自己做過嘅部分。AP 收到後再按第 38 條轉交。",
      "forms": [
        [
          "BA11",
          "卸任承建商 7 日內交 AP 通知離任及核證已做部分（AP 依第 38 條再 7 日內轉交 BD）",
          "works"
        ]
      ],
      "boRefs": [
        "§9"
      ],
      "clausePrinciples": {
        "正文": "新承建商接手前，要劃清舊承建商做到邊。\n**例子**　打完一半樁就換公司，原公司要核證自己做過嘅部分。AP 收到後再按第 38 條轉交。"
      }
    },
    r25: {
      "part": "3",
      "title": "完工後邊個簽？限期由邊日計？",
      "enTitle": "Certificate to be given by registered contractor and authorized person on completion of building works",
      "headings": {
        "(1)": "第一棒：承建商完工 7 日內交證明書畀專業團隊",
        "(2)": "無另交 RSE／RGE 嘅工程：AP 完工 14 日內交上 BD",
        "(3)": "涉及 RSE／RGE 嘅工程：7 日＋7 日接力交上 BD",
        "(4)": "拆卸工程：AP／RSE／RGE 完工 14 日內直接交 BD"
      },
      "entries": [
        [
          "(1)",
          "註冊承建商要喺完工後 7 日內，用適用表格證明按法例同批准圖完成，並喺同一期限內交俾相關 AP、RSE 或 RGE。"
        ],
        [
          "(2)",
          "非拆卸工程，承建商直接交表俾 AP，AP 要核證合規、按批准圖施工同結構安全，喺完工後 14 日內交 BA。"
        ],
        [
          "(3)",
          "非拆卸工程，承建商交表俾 RSE 或 RGE，工程師要喺收表後 7 日內核證合規、符合批准圖同相關結構或岩土安全，交俾 AP。AP 再喺收到證明後 7 日內交 BA。"
        ],
        [
          "(4)",
          "拆卸工程由獲委任嘅 AP、RSE、RGE 喺完工後 14 日內向 BA 證明以下三點。"
        ],
        [
          "(4)(a)",
          "已按批准圖拆完。"
        ],
        [
          "(4)(b)",
          "地盤剩低嘅建築物同構築物結構安全。"
        ],
        [
          "(4)(c)",
          "受影響土地同街道仍有足夠安全度。"
        ]
      ],
      "english": [
        [
          "(1)",
          "Within 7 days of the completion of any building works in respect of which he has been appointed, the registered general building contractor, registered specialist contractor and registered minor works contractor shall, in the form specified for building works resulting in a new building or not so resulting, as the case may be, certify that the new building has been erected or the building works carried out in accordance with the provisions of the Ordinance and regulations, and the plans approved in respect of the new building and the building works by the Building Authority, and shall, within the said 7 days, deliver such certificate to the authorized person, registered structural engineer or registered geotechnical engineer, as the case may be, appointed in respect of the building works."
        ],
        [
          "(2)",
          "Within 14 days of the completion of any building works, other than demolition works, in respect of which he has been appointed, the authorized person shall, in the form specified for building works resulting in a new building or not so resulting, as the case may be, delivered to him, in accordance with the provisions of paragraph (1), by the registered general building contractor, registered specialist contractor and registered minor works contractor appointed in respect thereof, certify that the new building has been erected or the building works carried out in accordance with the provisions of the Ordinance and regulations, and the plans approved in respect of the new building and the building works by the Building Authority, and that the new building or such building works, as the case may be, are in his opinion structurally safe and shall, within the said 14 days, send such certificate to the Building Authority."
        ],
        [
          "(3)",
          "Where the form specified for building works, other than demolition works, resulting in a new building or not so resulting, as the case may be, is delivered to the registered structural engineer or registered geotechnical engineer appointed in respect of the building works, in accordance with the provisions of paragraph (1), by the registered general building contractor, registered specialist contractor and registered minor works contractor appointed in respect thereof, the registered structural engineer or registered geotechnical engineer shall within 7 days of the receipt thereof certify that the new building has been erected or the building works carried out in accordance with the provisions of the Ordinance and regulations, and the plans approved in respect of the new building and the building works by the Building Authority, and that the new building or such building works, as the case may be, are in his opinion structurally or geotechnically (as the case may be) safe, and shall deliver such certificate to the authorized person who shall within 7 days of the receipt thereof send the same to the Building Authority."
        ],
        [
          "(4)",
          "Within 14 days of the completion of any demolition works in respect of which he has been appointed, the authorized person, registered structural engineer and registered geotechnical engineer shall, in the form specified for demolition works, certify to the Building Authority that—"
        ],
        [
          "(4)(a)",
          "the demolition works have been completed in accordance with the approved plans;"
        ],
        [
          "(4)(b)",
          "any structure or building remaining on the site is, in his opinion, structurally safe; and"
        ],
        [
          "(4)(c)",
          "any land or street affected by the demolition works has an adequate margin of safety."
        ]
      ],
      "principle": "先睇係咪拆卸，再睇承建商將表交俾邊個。有人由完工日起計，有人由收到份表起計。\n**例子**　新樓一般用 BA13，冇建成新樓嘅工程一般用 BA14。拆卸另用 BA14A 或適用嘅簡化表格。",
      "clausePrinciples": {
        "(1)": "要核證兼交出。\n**例子**　第 7 日簽好但第 9 日先交出去，就趕唔切。",
        "(2)": "AP 同承建商由同一個完工日起計。\n**例子**　承建商用咗 7 日先交，AP 餘下約 7 日處理。",
        "(3)": "兩個收件日期分開記。\n**例子**　RSE 3 號收到，6 號交到 AP 手上，AP 由 6 號收件嗰次計，唔可以預設有足 21 日。",
        "(4)": "拆完仲要睇留低嘅部分。\n**例子**　清咗上蓋，留下地庫牆繼續擋土，仍要核對牆同附近路面安全。",
        "(4)(a)": "要對照批准拆卸範圍。\n**例子**　圖上要求保留嘅牆，要核實仍然保留。",
        "(4)(b)": "拆完一部分可能改變剩餘結構受力。\n**例子**　保留外牆失去樓板側向承托，要確認佢仍然穩定。",
        "(4)(c)": "要檢查對鄰地嘅影響。\n**例子**　拆走地庫後，旁邊街道仲要有足夠承托。"
      },
      "forms": [
        [
          "BA13",
          "新建築物完工證明兼申請入伙紙（OP）",
          "works"
        ],
        [
          "BA12",
          "新臨時建築物、整幢新樓或新樓一部分完工，申請臨時入伙紙（TOP）",
          "works"
        ],
        [
          "BA14 / BA14C",
          "冇建成新樓一般用 BA14，適用精簡程序嘅建築工程用 BA14C。",
          "works"
        ],
        [
          "BA14A / BA14B",
          "拆卸工程完工證明（一般／精簡程序）",
          "works"
        ]
      ],
      "boRefs": [
        "§2",
        "§4",
        "§9",
        "§21"
      ],
      "quiz": [
        [
          "涉及 RSE 監督嘅樓宇結構工程完工後，按 Cap. 123A 第 25(1) 同 (3) 條，由承建商到交上屋宇署嘅法定傳遞時間線係？",
          "RC 完工後 7 日內交證畀 RSE → RSE 收到後 7 日內核證結構安全交 AP → AP 收到後 7 日內交上 BD",
          "RC、RSE 同 AP 各自喺完工日起計 30 日內分開寄去 BD",
          "只須 AP 喺完工後 28 日內核證，唔使 RSE 或 RC 簽名",
          "第 25(1) 條要求 RC 7 日內交表。第 (3) 款要求 RSE／RGE 收到後 7 日內核證結構／岩土安全交 AP，AP 收到後 7 日內交 BD。",
          "(1)-(3)"
        ],
        [
          "一幢舊樓拆完之後，按 Cap. 123A 第 25(4) 條，AP、RSE 同 RGE 喺 14 日內要向 BD 核證邊三件事？",
          "已按批圖完成拆樓、留喺地盤任何剩餘構築物結構安全、受影響任何土地或街道有足夠安全度",
          "只須證明廢料已經運走晒，唔使理鄰地或者馬路安全度",
          "只要交水務監督供水證明書就當拆完",
          "第 25(4)(a) 條、第 25(4)(b) 條同第 25(4)(c) 條列齊呢三大核證要求（對應表格 BA14A／BA14B），確保唔會留低危牆或者令鄰地失穩。",
          "(4)"
        ]
      ]
    },
    r25A: {
      "part": "3",
      "title": "新樓完工，供水證明邊個出？",
      "enTitle": "Certificates as to supply of water",
      "headings": {},
      "entries": [
        [
          "(1)",
          "新樓按 Cap. 123I 設有水廁、槽式水廁、廁所設備或尿廁，AP 要將適用供水證明同第 25(2) 條完工證明一齊交 BA。"
        ],
        [
          "(1)(a)",
          "公共供水（水務署）已永久接駁入棟樓，由水務監督按 Cap. 123I 第 10A 條發證明。"
        ],
        [
          "(1)(b)",
          "無公共水、獲 BA 按 Cap. 123I 第 10A(3)(b) 條准許用地盤內井水（同 (a)、(c) 三選一），AP 要出兩份證明。"
        ],
        [
          "(1)(b)(i)",
          "證明水井嘅永久喉管／水泵系統已按 Cap. 123I 第 10A 條接駁入棟樓（唔係接去公共水喉）。"
        ],
        [
          "(1)(b)(ii)",
          "另按 Cap. 123I 第 10A(7) 條出水井證明。"
        ],
        [
          "(1)(c)",
          "如唔用公共水亦唔用地盤內井水，改用 BA 按 Cap. 123I 第 10A(3)(c) 條准許或指示嘅其他水源（例如海水或中水／再生水系統），由 AP 證明已按 Cap. 123I 第 10A 條永久接駁入棟樓。"
        ],
        [
          "(2)",
          "新樓按 Cap. 123I 設有廢水設備或淋浴花灑，AP 亦要將適用供水證明同第 25(2) 條完工證明一齊交 BA。"
        ],
        [
          "(2)(a)",
          "公共供水（水務署）已永久接駁入棟樓，由水務監督按 Cap. 123I 第 10A 條發證明。"
        ],
        [
          "(2)(b)",
          "無公共水、獲 BA 按 Cap. 123I 第 10A(3)(b) 條准許用地盤內井水（同 (a)、(c) 三選一），AP 要出兩份證明。"
        ],
        [
          "(2)(b)(i)",
          "證明水井嘅永久喉管／水泵系統已按 Cap. 123I 第 10A 條接駁入棟樓（唔係接去公共水喉）。"
        ],
        [
          "(2)(b)(ii)",
          "另按 Cap. 123I 第 10A(7) 條出水井證明。"
        ],
        [
          "(2)(c)",
          "如唔用公共水亦唔用地盤內井水，改用 BA 按 Cap. 123I 第 10A(3)(c) 條准許或指示嘅其他水源（例如海水或中水／再生水系統），由 AP 證明已按 Cap. 123I 第 10A 條永久接駁入棟樓。"
        ],
        [
          "(3)",
          "水務監督收到書面申請後，要喺 10 日內發出本條規定由佢發嘅證明。"
        ]
      ],
      "english": [
        [
          "(1)",
          "On the completion of any new building in which any water closet fitment, trough water closet, latrine fitment or urinal has been provided in accordance with the Building (Standards of Sanitary Fitments, Plumbing, Drainage Works and Latrines) Regulations (Cap. 123 sub. leg. I), the authorized person appointed in respect of the building works shall send to the Building Authority together with the certificate referred to in regulation 25(2)—"
        ],
        [
          "(1)(a)",
          "a certificate by the water authority to the effect that a permanent connexion to the building of a supply of water from the waterworks has been made in accordance with regulation 10A of the Building (Standards of Sanitary Fitments, Plumbing, Drainage Works and Latrines) Regulations (Cap. 123 sub. leg. I);"
        ],
        [
          "(1)(b)",
          "where the Building Authority has under regulation 10A(3)(b) of the Building (Standards of Sanitary Fitments, Plumbing, Drainage Works and Latrines) Regulations (Cap. 123 sub. leg. I) permitted the connexion to the building of a supply of water from a well within the site of the building—"
        ],
        [
          "(1)(b)(i)",
          "a certificate by the authorized person appointed in respect of the building works to the effect that a permanent connexion to the building of a supply of water from a well within the site of the building has been made in accordance with regulation 10A of the Building (Standards of Sanitary Fitments, Plumbing, Drainage Works and Latrines) Regulations (Cap. 123 sub. leg. I); and"
        ],
        [
          "(1)(b)(ii)",
          "a certificate by the authorized person appointed in respect of the building works in respect of such well in accordance with regulation 10A(7) of the Building (Standards of Sanitary Fitments, Plumbing, Drainage Works and Latrines) Regulations (Cap. 123 sub. leg. I); or"
        ],
        [
          "(1)(c)",
          "where the Building Authority has under regulation 10A(3)(c) of the Building (Standards of Sanitary Fitments, Plumbing, Drainage Works and Latrines) Regulations (Cap. 123 sub. leg. I) permitted or directed the connexion to the building of a supply of water other than a supply of water from the waterworks or from a well within the site of the building, a certificate from the authorized person appointed in respect of the building works to the effect that a permanent connexion to the building of such supply has been made in accordance with regulation 10A of the Building (Standards of Sanitary Fitments, Plumbing, Drainage Works and Latrines) Regulations (Cap. 123 sub. leg. I)."
        ],
        [
          "(2)",
          "On the completion of any new building in which any waste fitment or shower has been provided in accordance with the Building (Standards of Sanitary Fitments, Plumbing, Drainage Works and Latrines) Regulations (Cap. 123 sub. leg. I), the authorized person appointed in respect of the building works shall send to the Building Authority together with the certificate referred to in regulation 25(2)—"
        ],
        [
          "(2)(a)",
          "a certificate from the water authority to the effect that a permanent connexion to the building of a supply of water from the waterworks has been made in accordance with regulation 10A of the Building (Standards of Sanitary Fitments, Plumbing, Drainage Works and Latrines) Regulations (Cap. 123 sub. leg. I);"
        ],
        [
          "(2)(b)",
          "where the Building Authority has under regulation 10A(3)(b) of the Building (Standards of Sanitary Fitments, Plumbing, Drainage Works and Latrines) Regulations (Cap. 123 sub. leg. I) permitted the connexion to the building of a supply of water from a well within the site of the building—"
        ],
        [
          "(2)(b)(i)",
          "a certificate by the authorized person appointed in respect of the building works to the effect that a permanent connexion to the building of a supply of water from a well within the site of the building has been made in accordance with regulation 10A of the Building (Standards of Sanitary Fitments, Plumbing, Drainage Works and Latrines) Regulations (Cap. 123 sub. leg. I); and"
        ],
        [
          "(2)(b)(ii)",
          "a certificate by the authorized person appointed in respect of the building works in respect of such well in accordance with regulation 10A(7) of the Building (Standards of Sanitary Fitments, Plumbing, Drainage Works and Latrines) Regulations (Cap. 123 sub. leg. I); or"
        ],
        [
          "(2)(c)",
          "where the Building Authority has under regulation 10A(3)(c) of the Building (Standards of Sanitary Fitments, Plumbing, Drainage Works and Latrines) Regulations (Cap. 123 sub. leg. I) permitted or directed the connexion to the building of a supply of water other than a supply of water from the waterworks or from a well within the site of the building, a certificate by the authorized person appointed in respect of the building works to the effect that a permanent connexion to the building of such supply has been made in accordance with regulation 10A of the Building (Standards of Sanitary Fitments, Plumbing, Drainage Works and Latrines) Regulations (Cap. 123 sub. leg. I)."
        ],
        [
          "(3)",
          "The water authority shall issue a certificate required under this regulation within 10 days of receiving an application in writing therefor."
        ]
      ],
      "principle": "睇兩樣嘢：裝咗咩設備，同水由邊度嚟。臨時工地水喉唔算永久供水。\n• **第 (1) 款 vs 第 (2) 款（唔係寫死「鹹水對淡水」）**：法例係按**設備類別**分兩組核對——第 **(1)** 款管**沖廁／便溺污水設備**（soil fitment：座廁、槽式水廁、廁所設備、尿廁，含大小便）；第 **(2)** 款管**廢水設備**（waste fitment：洗手盆、浴缸、廚房鋅盤等唔含大小便嘅日常用水「灰水」設備）加**淋浴花灑**。市區新樓通常沖廁用鹹水、洗手沖涼用淡水，但兩款一樣可以各自揀 (a)／(b)／(c)。\n• **(a)、(b)、(c) 係三選一（OR）**：市區有街喉就駁 **(a) 公共供水**（由水務署 10 日內發證明）；偏遠郊區／離島冇公共水、獲 BA 准許先用 **(b) 地盤內井水**；其他獲准水源（例如海水或再生水）就走 **(c)**。\n• **「永久接駁」係接駁入棟樓**：講緊裝妥永久水泵、水喉同水箱系統駁入廁所／花灑，**唔係**叫井水接去公共水喉。\n**例子**　新樓有座廁同花灑，要核對兩類設備。若全部用公共供水，就向水務監督申請相關證明。",
      "forms": [
        [
          "BA13",
          "申請新樓 OP 時須一併附交第 25A 條永久供水證明書",
          "works"
        ]
      ],
      "boRefs": [
        "§21"
      ],
      "otherRegRefs": [
        "cap123i"
      ],
      "clausePrinciples": {
        "(1)": "管**便溺污水／沖廁設備**（soil fitment：水廁、槽式水廁、廁所設備、尿廁），要確認沖廁水源已永久接駁。\n**唔一定係鹹水**：市區多數用鹹水，部分區用淡水，亦可以用獲准井水或其他水源。\n**例子**　開到臨時水掣，仍要睇永久接駁證明。",
        "(2)": "管**廢水設備**（waste fitment：洗手盆、浴缸、廚房鋅盤等唔含大小便嘅日常用水「灰水」設備）加**淋浴花灑**。\n**唔一定係淡水**：法例按設備分開核對，因為沖廁同洗浴可以用唔同水源，唔可以交咗淡水紙就當齊晒。\n**例子**　花灑接公共食水，就要核對該供水系統嘅證明。",
        "(3)": "限期由收到申請開始。\n**例子**　星期一完工，星期四先收到書面申請，睇星期四。",
        "(1)(a)": "水源決定邊個負責核證同要交幾份文件。\n**例子**　新樓座廁駁公共供水，由水務監督確認永久接駁。",
        "(1)(b)": "水源決定邊個負責核證同要交幾份文件。\n**例子**　新樓座廁用獲准井水，要核對永久接駁同井水供應兩件事。",
        "(1)(b)(i)": "水源決定邊個負責核證同要交幾份文件。\n**例子**　新樓座廁用井水，先要確認水管已永久接駁。",
        "(1)(b)(ii)": "水源決定邊個負責核證同要交幾份文件。\n**例子**　新樓座廁水喉接通，亦要核對水井能否按規定供水。",
        "(1)(c)": "水源決定邊個負責核證同要交幾份文件。\n**例子**　新樓座廁改用第三種水源，要核對 BA 准許或指示同 AP 證明。",
        "(2)(a)": "水源決定邊個負責核證同要交幾份文件。\n**例子**　新樓花灑駁公共供水，由水務監督確認永久接駁。",
        "(2)(b)": "水源決定邊個負責核證同要交幾份文件。\n**例子**　新樓花灑用獲准井水，要核對永久接駁同井水供應兩件事。",
        "(2)(b)(i)": "水源決定邊個負責核證同要交幾份文件。\n**例子**　新樓花灑用井水，先要確認水管已永久接駁。",
        "(2)(b)(ii)": "水源決定邊個負責核證同要交幾份文件。\n**例子**　新樓花灑水喉接通，亦要核對水井能否按規定供水。",
        "(2)(c)": "水源決定邊個負責核證同要交幾份文件。\n**例子**　新樓花灑改用第三種水源，要核對 BA 准許或指示同 AP 證明。"
      }
    },
    r26: {
      "part": "3",
      "title": "街道工程完工點報？",
      "enTitle": "Certificate to be given by registered contractor and authorized person on completion of street works",
      "headings": {},
      "entries": [
        [
          "(1)",
          "註冊一般建築承建商或專門承建商要喺完工後 7 日內，核證工程合規並交表俾 AP。"
        ],
        [
          "(2)",
          "AP 喺同一份表證明工程按批准圖完成，完工後 14 日內交 BA。"
        ]
      ],
      "english": [
        [
          "(1)",
          "Within 7 days of the completion of any street works in respect of which he has been appointed, the registered general building contractor or the registered specialist contractor shall, in the specified form, certify that such works have been carried out in accordance with the provisions of the Ordinance and regulations and shall, within the said 7 days, deliver such certificate to the authorized person appointed in respect of the street works."
        ],
        [
          "(2)",
          "Within 14 days of the completion of any street works in respect of which he has been appointed, the authorized person shall, in the specified form delivered to him, in accordance with paragraph (1), by the registered general building contractor or the registered specialist contractor appointed in respect thereof, certify that such works have been carried out in accordance with the plans approved in respect thereof by the Building Authority and shall, within the said 14 days, send such certificate to the Building Authority."
        ]
      ],
      "principle": "承建商核證合規，AP 核對批准圖。兩個期限由同一日計。\n**例子**　屋苑私家街道完工，承建商第 6 日交 BA14，AP 仍要趕及完工後第 14 日。",
      "forms": [
        [
          "BA14",
          "街道工程完工證明書（RC 7 日交 AP；AP 14 日內交 BD）",
          "works"
        ]
      ],
      "boRefs": [
        "§2",
        "§21",
        "§29"
      ],
      "otherRegRefs": [
        "cap123g"
      ],
      "clausePrinciples": {
        "(1)": "承建商先核證施工合規。\n**例子**　私家路做完，承建商喺完工 7 日內交表畀 AP。",
        "(2)": "AP 負責對照批准圖。\n**例子**　承建商第 5 日交表，AP 仍按完工日計 14 日。"
      }
    },
    r27: {
      "part": "3",
      "title": "已廢除（舊通知送達）",
      "enTitle": "(Repealed L.N. 438 of 1990)",
      "headings": "已由 1990 年第 438 號法律公告廢除",
      "entries": [
        [
          "(1)",
          "原文註明第 27 條已經喺 1990 年廢除，通知同命令點樣送達已經統一寫喺《建築物條例》第 35 條。"
        ]
      ],
      "english": [
        [
          "(1)",
          "(Repealed L.N. 438 of 1990)"
        ]
      ],
      "principle": "已廢除條文；送達通知同命令嘅規則去返主條例 BO 第 35 條睇。",
      "boRefs": [
        "§35"
      ]
    },
    r28: {
      "part": "3",
      "title": "緊急工程嘅 48 小時由幾時計？",
      "enTitle": "Certificate to be given by authorized person, registered structural engineer, registered geotechnical engineer and registered contractor engaged in respect of emergency work",
      "headings": {},
      "entries": [
        [
          "正文",
          "受聘監督緊急工程嘅 AP、RSE、RGE，同受聘施工嘅註冊承建商，各自要喺受聘後 48 小時內用 BA7 證明已受聘。"
        ]
      ],
      "english": [
        [
          "",
          "Every authorized person, registered structural engineer and registered geotechnical engineer engaged to supervise, and registered general building contractor, registered specialist contractor and registered minor works contractor engaged to carry out, any work of emergency shall, within 48 hours thereof, certify, on the form specified for the purposes of section 19 of the Ordinance, that he has been so engaged."
        ]
      ],
      "principle": "呢條要求每位受聘人確認自己受聘。BO §19 另有緊急工程通知要求，要分開計。\n**例子**　RSE 星期一下午 3 點受聘，按呢條要喺星期三下午 3 點前辦妥受聘證明。",
      "forms": [
        [
          "BA7",
          "緊急工程報備，以及受聘 AP／RSE／RGE／RC 於 48 小時內核證受聘",
          "works"
        ]
      ],
      "boRefs": [
        "§19"
      ],
      "quiz": [
        [
          "暴雨之後護土牆有即時倒塌危險，業主按 BO §19 展開緊急搶險。根據 Cap. 123A 第 28 條，受聘監督或施工嘅 AP、RSE、RGE 同註冊承建商幾耐內要喺 BA7 核證受聘？",
          "受聘後 48 小時內",
          "7 日內",
          "14 日內",
          "第 28 條規定所有就緊急工程受聘監督或施工嘅專業人士同承建商都要喺受聘後 48 小時內喺 Form BA7 核證。",
          "(1)"
        ]
      ],
      "clausePrinciples": {
        "正文": "呢條要求每位受聘人確認自己受聘。BO §19 另有緊急工程通知要求，要分開計。\n**例子**　RSE 星期一下午 3 點受聘，按呢條要喺星期三下午 3 點前辦妥受聘證明。"
      }
    },
    r29: {
      "part": "4",
      "title": "點申請批圖？可以分開交嗎？",
      "enTitle": "Application for approval",
      "headings": {},
      "entries": [
        [
          "(1)",
          "建築或街道工程申請批圖，用 BA5 連同所需文件提交。已獲開工同意後想改工程，睇第 33 條。"
        ],
        [
          "(1A)",
          "BA 可以按第 42 條收申請費。"
        ],
        [
          "(2)",
          "可以分開交一份或多份圖則。第 11A 條要求一齊交嘅圖要照辦。"
        ],
        [
          "(3)",
          "BA 按 BO §16(1)(i) 或 BO §16(2)(f) 拒批後，再交詳情或其他圖則，當重新申請。審批期限仍按第 30(3) 條判斷。"
        ]
      ],
      "english": [
        [
          "(1)",
          "Save as provided in regulation 33, application for approval of plans of building works or street works shall be made in the specified form and shall be accompanied by such documents as are required under these regulations."
        ],
        [
          "(1A)",
          "The Building Authority may charge the applicant the prescribed fee in respect of an application made under paragraph (1)."
        ],
        [
          "(2)",
          "Subject to regulation 11A, any one or more of such plans may be submitted for approval separately."
        ],
        [
          "(3)",
          "Without prejudice to regulation 30(3), the submission of further particulars or other plans consequent upon the refusal of the Building Authority to give his approval under section 16(1)(i) or (2)(f) of the Ordinance shall be deemed to be a fresh application in respect of the plans which the Building Authority had refused to approve."
        ]
      ],
      "principle": "批圖申請同開工申請分開處理。\n**例子**　工程分階段設計，除咗第 11A 條（第 1 號半山區須連平整圖同交）外，可以先交地基圖；但 GBP 布局永遠優先，詳見第 (2) 款背後原理。",
      "forms": [
        [
          "BA5",
          "申請批准建築工程或街道工程圖則",
          "works"
        ]
      ],
      "boRefs": [
        "§14",
        "§15",
        "§16"
      ],
      "clausePrinciples": {
        "(2)": "設計進度可以唔同——除咗 **第 11A 條**（附表 5 第 1 號區／半山區，地基圖必須連埋平整圖一齊交）外，**就算 GBP 未入或未批，法例上都准先獨立交地基圖**（亦可配合 **APP-18** Stage 1 兩階段地基圖搶時間）。\n• **實務紅線（ADM-19 第 2–3 段）**：① **GBP 係所有圖則嘅總基準**，建築布局以最新已批 GBP 為準；② **批咗地基圖 ≠ 批咗建築布局**（唔會視為默認批核上蓋布局）；③ **申請 OP／TOP 前全部圖則必須對得埋**——如果日後 GBP 改咗柱位、核筒位或荷載，就要改地基圖再批。\n**例子**　上蓋設計未完成，非第 1 號區盤可以先交地基圖搶時間，但要承擔日後 GBP 改布局而須改地基圖再批嘅風險。",
        "(3)": "重新申請同首次呈交係兩個判斷。\n**例子**　拒批後補交資料，唔可以一律當首次交圖計 60 日。",
        "(1)": "申請表同支持資料一齊審。\n**例子**　交 BA5 申請結構圖批准，仲要交相關計算。",
        "(1A)": "收費要對照適用項目。\n**例子**　新樓交圖要查用途同總樓面面積。"
      }
    },
    r30: {
      "part": "4",
      "title": "批圖限期點揀，60 日定 30 日？",
      "enTitle": "Approval of plans",
      "headings": {
        "(1)": "點樣先算屋宇署正式批咗圖？",
        "(1A)": "批好蓋印嘅圖要交返畀 AP／RSE／RGE",
        "(2)": "可以分開只批其中幾張圖",
        "(3)": "BO §15 視為批准期限（60 日／60 日／30 日）",
        "(4)": "BD 認為係重大修訂要 30 日內通知"
      },
      "entries": [
        [
          "(1)",
          "BA 正式批圖會做以下兩件事。"
        ],
        [
          "(1)(a)",
          "書面通知申請人。"
        ],
        [
          "(1)(b)",
          "在圖上蓋印、簽署同寫日期。結構及岩土計算資料除外。"
        ],
        [
          "(1A)",
          "批好嘅圖交還或提供俾相關 AP、RSE 或 RGE。"
        ],
        [
          "(2)",
          "申請人提出要求，BA 可以分開批准一份或多份圖則。"
        ],
        [
          "(3)",
          "BO §15 講明幾時可以當作已批准。符合該條條件先用以下期限。"
        ],
        [
          "(3)(a)",
          "首次交圖，由提交日起計 60 日。"
        ],
        [
          "(3)(b)",
          "重交而 BA 認為有重大修訂，由最近提交日起計 60 日。"
        ],
        [
          "(3)(c)",
          "其他重交，由最近提交日起計 30 日。"
        ],
        [
          "(4)",
          "BA 認為係重大修訂，要喺最近提交後 30 日內通知有關 AP、RSE 或 RGE。"
        ]
      ],
      "english": [
        [
          "(1)",
          "The approval by the Building Authority of a plan submitted to the Building Authority is to be signified by—"
        ],
        [
          "(1)(a)",
          "a notice in writing served on the person applying for the approval; and"
        ],
        [
          "(1)(b)",
          "the stamping, signing and dating of the plan (other than structural calculations or geotechnical calculations)."
        ],
        [
          "(1A)",
          "A plan the approval of which is signified in accordance with paragraph (1)(b) must be returned or made available to the authorized person, registered structural engineer or registered geotechnical engineer concerned."
        ],
        [
          "(2)",
          "The Building Authority may, upon application therefor, give separate approval for any one or more of the plans submitted."
        ],
        [
          "(3)",
          "For the purposes of section 15 of the Ordinance, the period after which the Building Authority shall be deemed to have given his approval of plans submitted to him shall be—"
        ],
        [
          "(3)(a)",
          "in relation to plans which are submitted for the first time to the Building Authority for approval, 60 days from the date on which the plans were submitted;"
        ],
        [
          "(3)(b)",
          "in relation to plans which, having been previously submitted to the Building Authority for approval, are submitted to him again for approval so extensively revised as to constitute, in the opinion of the Building Authority, a major revision of such plans, 60 days from the date on which the plans were last submitted;"
        ],
        [
          "(3)(c)",
          "in relation to any other plans which, having been previously submitted to the Building Authority for approval, are submitted to him again for approval, 30 days from the date on which the plans were last submitted."
        ],
        [
          "(4)",
          "If the Building Authority is of the opinion that plans submitted to him again for approval constitute a major revision of any plans previously submitted to him for approval, he shall notify the appointed authorized person, registered structural engineer or registered geotechnical engineer accordingly, not later than 30 days from the date on which the plans were last submitted."
        ]
      ],
      "principle": "先睇首次定重交（包拒批後再交同已批後修訂圖）。重交再睇 BA 有冇喺 30 日內判斷為重大修訂。開工同意另睇第 32 條。\n• **PNAP ADM-2 第 8 段（新樓入則「第 45 日」查詢）**：交咗新建築圖則後去到**第 45 日**，AP／RSE／RGE 可以主動向負責嘅 BS／SE（或經 ESH）查詢份圖基本原則係咪可接受，亦可喺發拒批信前要求傾唔合規項目；如果份圖喺 60 日內被拒批兼寫明理由，一般情況下之後重交唔會再新加其他拒批項目。\n• **唔好撈亂「45 日」同法定拒批（disapprove）死線**：法定最遲拒批期係 **60／60／30 日**（過期冇書面拒批就按 BO §15 視為批准）；**ADM-2 第 45 日**只係入則後摸底查詢（唔係 reject／disapprove 死線）；**ADM-19 第 4 段「45 日內」**就係正式入則前查詢（Pre-submission Enquiry）發保證信嘅一般目標時間。\n**例子**　第二次交圖只改少量標註，一般睇 30 日。如果成個結構布局改過，BA 視為重大修訂就睇 60 日。",
      "clausePrinciples": {
        "(2)": "批咗邊部分要逐份核對。\n**例子**　地基圖批咗，唔代表上蓋圖同時獲批。",
        "(3)": "要查 BA 有冇喺限期內通知拒批（過期冇書面拒批就按 BO §15 當作視為批准，但唔會令違例部分變合法）。\n• **PNAP ADM-2 第 8(a) 段（第 45 日查詢）**：新建築圖則呈交第 45 日，AP／RSE／RGE 可主動查詢基本係咪可接受，並提前傾唔合規項目（唔係法定拒批 disapprove 死線）。\n• **PNAP ADM-2 第 8(b) 段（鎖定拒批項）**：若 60 日內書面拒批，一般情況下之後重交唔會再新加拒批項目。\n**例子**　第 25 日收到拒批通知，等到第 60 日亦唔會自動變成批准。",
        "(4)": "通知期限同批圖期限同時起計。\n**例子**　第 20 日通知重大修訂，60 日仍由重交日計。",
        "(1)": "先睇首次定重交。重交再睇 BA 有冇判斷為重大修訂。開工同意另睇第 32 條。\n**例子**　第二次交圖只改少量標註，一般睇 30 日。如果成個結構布局改過，BA 視為重大修訂就睇 60 日。",
        "(1)(a)": "書面通知交代決定。\n**例子**　收到收件回條，仍要分清有冇批准通知。",
        "(1)(b)": "圖上認證用嚟識別版本。\n**例子**　兩張平面圖日期唔同，要核對 BA 簽署日期。",
        "(1A)": "批准版本要交到執行人手上。\n**例子**　RSE 收到有認證嘅圖，再核對地盤使用嘅版本。",
        "(3)(a)": "首次申請要審成套新資料。\n**例子**　新地基圖第一次提交，適用 60 日。",
        "(3)(b)": "重大修訂要重新評估設計。\n**例子**　由筏基改做樁基，BA 判斷係重大修訂，就由重交日計 60 日。",
        "(3)(c)": "普通重交沿用先前審核基礎。\n**例子**　按意見補尺寸，BA 冇視為重大修訂，就由重交日計 30 日。"
      },
      "boRefs": [
        "§14",
        "§15",
        "§16"
      ],
      "quiz": [
        [
          "以前被拒批或需要修改嘅圖則再交去屋宇署，BD 認為改動太大屬於 Major Revision（重大修訂）。按 Cap. 123A 第 30(3)–(4) 條，BD 有幾多日審批？",
          "有 60 日審批期，但監督必須喺最後交圖日起計唔遲過 30 日內通知 AP／RSE／RGE 屬於重大修訂",
          "自動有 90 日審批期，唔使事先通知任何專業人士",
          "所有重交一律只有 28 日，無例外",
          "第 30(3)(b) 條畀重大修訂 60 日審批期，但第 (4) 款規定一定要喺 30 日內通知獲委任嘅 AP、RSE 或 RGE。",
          "(3)-(4)"
        ]
      ]
    },
    r31: {
      "part": "4",
      "title": "批圖之後點申請開工？",
      "enTitle": "Application for consent to commence",
      "headings": {},
      "entries": [
        [
          "(1)",
          "就批准圖所示嘅建築或街道工程，用指明表格申請開工同意（Consent），一般用 BA8。"
        ],
        [
          "(2)",
          "拆卸工程仲要附上將會操作動力機械或裝備嘅人嘅個人資料、資格同經驗。"
        ]
      ],
      "english": [
        [
          "(1)",
          "Subject to paragraph (2), any application for the consent of the Building Authority for the commencement of any building works or street works shown on any approved plans shall be made in the specified form."
        ],
        [
          "(2)",
          "The application for the consent of the Building Authority for the commencement of any demolition works must be accompanied by the personal particulars, qualifications and experience of the operators of any powered mechanical plant or equipment proposed to be used in the demolition works."
        ]
      ],
      "principle": "BA 要知打算開邊部分工程。第 20 條嘅開工通知（BA10）係另一個步驟。\n• **一般工程交 BA8 時要交 SP（監工計劃書），唔洗交 TCP 個人資料**：SP 交代工程背景、風險特徵、監督級別、兩邊需要嘅 TCP 人數／T1–T5 級別／巡查頻率，以及安全管理架構同通報機制。實際委任咗邊位 TCP 嘅個人資料、資格同經驗，留到**開工前至少 7 日**按第 20(2)–(3) 條交。\n• **承建商未委任可唔可以報 BA8？** 一般工程可以。BA8 係 AP 申請開工同意；等到搵好承建商，先由 AP 同承建商雙方簽 BA10 通知實際開工日期。\n• **拆卸工程例外（第 31(2) 條）**：拆卸工程風險高，**動力機械操作員資料要跟 BA8 交**（唔係等 BA10 先交），否則 BA 可按 BO §16(3)(b) 拒批；PNAP APP-21 附錄 B 第 2 部亦列明首份拆卸 BA8 需一併交 Form BA20 同操作員資料。**實務上業主須喺入 BA8 前已請好拆卸專門承建商 RSC(D)**，由承建商提供操作員資料；BA10 只係臨實際開工前 ≥7 日先正式向 BD 報開工日同承建商承諾書。\n**例子**　地基圖批咗，就算未判好標，都可以先入 BA8（連 SP）申請開工同意；確定承建商同實際開工日後，再至少早 7 日交 BA10 同 TCP 資料。",
      "forms": [
        [
          "BA8",
          "一般開工同意：圖則**已批之後**，另行申請展開建築工程或街道工程（Reg. 32(3) 嘅 28 日由收到 BA8 起計）。",
          "works"
        ],
        [
          "BA8A",
          "同步開工同意（Concurrent Consent）：**交圖批核（BA5）嘅同時**一齊申請，只限符合 **PNAP ADM-19** 第 33–39 段條件嘅建築工程（如 A&A、排水、次要結構構件等，唔包街道工程）。正常會喺**批圖當日同一日出埋 Consent**（快軌 30／45 日），唔係批圖自動生效；若圖批得但未能同步批開工，28 日先由**批圖當日**起計。",
          "works"
        ]
      ],
      "boRefs": [
        "§14",
        "§16",
        "§17"
      ],
      "otherRegRefs": [
        "cap123c"
      ],
      "clausePrinciples": {
        "(2)": "拆卸工程風險高，屋宇署唔會等你臨開工前 7 日（BA10）先知邊個揸機，而係喺 **BA8 批開工同意呢一關**就要預先審核（vet）操作員資格。\n• **幾時交？跟 BA8，唔係等 BA10**：本款原文講明「application for consent… must be accompanied by…」，即申請開工同意（Form BA8）時已要附交（PNAP APP-21 Apr 2025 第 13–14、26 段）。附錄 B 第 2 部清單亦列明首份拆卸 BA8 需連 Form BA20（拆卸 TCP 通知）及操作員資料一併交。\n• **操作員屬於承建商，點解會早過 BA10 交？** 唔好撈亂「**私下請咗承建商**」同「**入 BA10 報開工**」：實務上業主係**先判標請好 RSC(D)（拆卸專門承建商）** → 由 RSC(D) 提供持證操作員同 BA20 名單 → AP 入 **BA8** 連操作員資料預審 → 批出 Consent 後，臨實際開機前 **≥7 日**先由 AP＋RSC(D) 雙簽入 **BA10** 報開工日同承諾書。\n• **要交咩？** 中英文姓名、香港身份證號碼、出生日期、地址、電話，以及符合 B(DW)R Reg. 9(3) 嘅資歷同經驗（例如 HKIC 拆卸機械操作員課程證書）；冇交齊 BA 可按 **BO §16(3)(b)** 拒批 consent。\n• **之後換人點算？** 如更換操作員，須於更換後 **7 日內**通知 BA 並補交新操作員資料（APP-21 第 15 段）。\n**例子**　列咗挖機型號未夠，交拆卸 BA8 時要交埋由 RSC(D) 提供嘅持證操作員資料；日後如中途換司機，要喺 7 日內補報。",
        "(1)": "BA 要知打算開邊部分工程。第 20 條嘅開工通知（BA10）係另一個步驟。\n• **交 BA8 時要交 SP（監工計劃書），唔洗交 TCP 個人資料**：SP 交代工程背景、風險特徵、監督級別、兩邊需要嘅 TCP 人數／T1–T5 級別／巡查頻率，以及安全管理架構同通報機制。實際委任咗邊位 TCP 嘅個人資料、資格同經驗，留到**開工前至少 7 日**按第 20(2)–(3) 條交。\n• **承建商未委任可唔可以報 BA8？** 可以。BA8 係 AP 申請開工同意；等到搵好承建商，先由 AP 同承建商雙方簽 BA10 通知實際開工日期。\n**例子**　地基圖批咗，就算未判好標，都可以先入 BA8（連 SP）申請開工同意；確定承建商同實際開工日後，再至少早 7 日交 BA10 同 TCP 資料。"
      }
    },
    r32: {
      "part": "4",
      "title": "收到開工同意，邊啲工程可以做？",
      "enTitle": "Consent to commencement",
      "headings": {},
      "entries": [
        [
          "(1)",
          "BA 用書面通知申請人已同意開工。"
        ],
        [
          "(2)",
          "部分建築工程嘅圖則已批，BA 可以只同意嗰部分開工。"
        ],
        [
          "(3)",
          "BO §15 嘅當作已同意期限係 28 日。要先核對該條條件。"
        ]
      ],
      "english": [
        [
          "(1)",
          "The consent of the Building Authority to the commencement of any building works or street works shall be signified by notice in writing served on the person applying therefor."
        ],
        [
          "(2)",
          "The Building Authority may give his consent to the commencement of any part of any building works the plans of which have been approved."
        ],
        [
          "(3)",
          "The period referred to in section 15 of the Ordinance in connexion with consent being deemed to have been given shall be 28 days."
        ]
      ],
      "principle": "先睇同意書涵蓋邊幾張圖，再核對條件。\n**例子**　只批地基開工，上蓋即使已批圖，仍要有相應開工同意。",
      "clausePrinciples": {
        "(3)": "28 日講開工同意，但 **BA8 同 BA8A 起計日同運作唔同**：\n• **BA8（圖則已批先交）**：由 BD 收到 BA8 起計 28 日；若無書面拒批，一般當作已批（但按 **BO §14A(1)**，要交 SP 而未交妥就**永遠唔會**觸發當作已同意）。\n• **BA8A（同步申請，ADM-19 第 39 段）**：**唔係**「批圖自動變 Consent」，正常情況亦**唔洗額外再等 28 日**——BD 審圖時同步睇埋開工申請，目標喺**批圖當日一次過出齊批圖＋開工紙**（慳返重新入表同第二次排隊；快軌簡單 A&A 30 日、兩層倉庫 45 日）。\n• **點解第 39(c) 段仲寫「批圖日起計 28 日」？** 因為未批圖唔可以批開工，如果圖批得但開工條件未齊／未能同一日同步批 Consent，法例需要定死計時起點——就由**圖則獲批（或視為批准）當日**起計 28 日（唔洗再另交 BA8；唔批圖就唔會處理 BA8A）。\n**例子**　等緊批圖（BA5）要睇第 30(3) 條（60／60／30 日），唔好套用呢款 28 日。",
        "(1)": "要有可以核對範圍嘅正式紀錄。\n**例子**　一般口頭答覆唔等同書面同意通知。",
        "(2)": "一個項目可以分階段動工。\n**例子**　獲同意做地基，要再核對上蓋有冇列入。"
      },
      "forms": [
        [
          "BA8",
          "一般開工同意：圖則**已批之後**申請（適用建築工程或街道工程）；28 日由收到 BA8 起計（須配合 BO §15 及 §14A）。",
          "works"
        ],
        [
          "BA8A",
          "同步開工同意（Concurrent Consent）：**交圖批核同時**一齊入，只限符合 **PNAP ADM-19** 第 33–39 段條件嘅建築工程（如簡單 A&A、排水、次要結構構件、兩層倉庫等；唔涉及地基除非擴展基腳深 ≤4.5 m、唔需先完成預防工程）。正常會喺**批圖當日同步批埋 Consent**（快軌 30／45 日），唔係批圖自動生效；只喺**未能同步批開工**時，28 日先由批圖當日起計（唔批圖唔會處理）。",
          "works"
        ]
      ],
      "boRefs": [
        "§14",
        "§14A",
        "§15",
        "§16",
        "§17"
      ]
    },
    r32A: {
      "part": "4",
      "title": "已廢除（舊地基特別同意）",
      "enTitle": "(Repealed L.N. 233 of 1982)",
      "headings": "已由 1982 年第 233 號法律公告廢除",
      "entries": [
        [
          "(1)",
          "原文註明第 32A 條已經喺 1982 年廢除。"
        ]
      ],
      "english": [
        [
          "(1)",
          "(Repealed L.N. 233 of 1982)"
        ]
      ],
      "principle": "已廢除條文。"
    },
    r33: {
      "part": "4",
      "title": "已獲開工同意，之後改設計點做？",
      "enTitle": "Alterations or additions to building works and street works",
      "headings": {},
      "entries": [
        [
          "(1)",
          "書面向 BA 申請，夾齊以下兩樣。"
        ],
        [
          "(1)(a)",
          "畫出改動或加建嘅圖則。"
        ],
        [
          "(1)(b)",
          "第 32(1) 條發出嘅原開工同意通知。"
        ],
        [
          "(1A)",
          "BA 可以按第 42 條收費。"
        ],
        [
          "(2)",
          "BO §15 適用，當作已同意嘅期限係 28 日。"
        ],
        [
          "(3)",
          "BA 可以批准新圖同同意展開圖上工程，並要做以下兩件事。"
        ],
        [
          "(3)(a)",
          "按第 30 條喺圖上標明批准。"
        ],
        [
          "(3)(b)",
          "將新圖加入同意通知書嘅圖則清單。"
        ]
      ],
      "english": [
        [
          "(1)",
          "Where it is desired to alter or add to any building works or street works for the commencement of which consent has been given, application shall be made in writing to the Building Authority and shall be accompanied by—"
        ],
        [
          "(1)(a)",
          "plans showing the alterations or additions; and"
        ],
        [
          "(1)(b)",
          "the notice of consent given under regulation 32(1) relating to the building works or street works."
        ],
        [
          "(1A)",
          "The Building Authority may charge the applicant the prescribed fee in respect of an application made under paragraph (1)."
        ],
        [
          "(2)",
          "The provisions of section 15 of the Ordinance shall apply to such an application, and the period within which consent is to be deemed to have been given shall be 28 days."
        ],
        [
          "(3)",
          "The Building Authority may give his approval of plans submitted under this regulation and may consent to the commencement of the building works or street works shown therein, and he shall signify such approval and consent—"
        ],
        [
          "(3)(a)",
          "on the plans submitted in the manner prescribed by regulation 30; and"
        ],
        [
          "(3)(b)",
          "by adding such plans to the list of plans in the notice of consent."
        ]
      ],
      "principle": "已批圖同開工同意清單要反映同一版本。\n**例子**　地基已獲同意開工，之後想改樁位，申請時要交埋原同意通知。",
      "boRefs": [
        "§14",
        "§15"
      ],
      "clausePrinciples": {
        "(2)": "要分開看待批准圖則同同意施工。\n**例子**　改圖未獲批准，單憑等咗 28 日唔可以假定所有手續完成。",
        "(1)": "已批圖同開工同意清單要反映同一版本。\n**例子**　地基已獲同意開工，之後想改樁位，申請時要交埋原同意通知。",
        "(1)(a)": "要睇到改動位置。\n**例子**　樁位由 A 移到 B，要畫清楚新位置。",
        "(1)(b)": "要同原先獲准開工嘅範圍對照。\n**例子**　原同意書只涵蓋地基，BA 可以查返相應圖號。",
        "(1A)": "改動類型影響收費。\n**例子**　對照第 42 條分辨普通修訂同重大修訂。",
        "(3)": "已批圖同開工同意清單要反映同一版本。\n**例子**　地基已獲同意開工，之後想改樁位，申請時要交埋原同意通知。",
        "(3)(a)": "要識別獲批嘅新版本。\n**例子**　新圖要按第 30 條標明批准。",
        "(3)(b)": "施工範圍要同新圖對應。\n**例子**　核對同意書清單有冇新樁位圖嘅圖號。"
      }
    },
    r34: {
      "part": "4",
      "title": "暫停後重新取得同意，點樣留紀錄？",
      "enTitle": "Consent to the resumption of suspended work",
      "headings": {},
      "entries": [
        [
          "正文",
          "BA 按 BO §20 重新同意開工，要喺原有同意通知書加註。"
        ]
      ],
      "english": [
        [
          "",
          "Where under the provisions of section 20 of the Ordinance the Building Authority renews his consent for the commencement of any building works or street works he shall endorse a note of such renewal on the notice of consent relating to the building works or street works."
        ]
      ],
      "principle": "現場要分到原同意同更新後嘅同意。\n**例子**　涉及 BO §20 嘅續期申請用 BA9。復工前核對 BA 喺原同意書加嘅附註。",
      "forms": [
        [
          "BA9",
          "附上原本開工同意通知書，申請恢復已失效嘅開工同意",
          "works"
        ]
      ],
      "boRefs": [
        "§20"
      ],
      "clausePrinciples": {
        "正文": "現場要分到原同意同更新後嘅同意。\n**例子**　涉及 BO §20 嘅續期申請用 BA9。復工前核對 BA 喺原同意書加嘅附註。"
      }
    },
    r35: {
      "part": "5",
      "title": "做足呢一部嘅監工要求，仲有咩責任？",
      "enTitle": "Duties imposed by this Part not to prejudice any other duties imposed by Ordinance or other regulations",
      "headings": {},
      "entries": [
        [
          "正文",
          "AP、RSE、RGE 同註冊承建商要同時履行本部、BO 同其他規例訂明嘅職責。"
        ]
      ],
      "english": [
        [
          "",
          "The duties imposed, by the regulations in this Part, upon an authorized person, registered structural engineer, registered geotechnical engineer, registered general building contractor, registered specialist contractor or registered minor works contractor appointed in respect of building works or street works shall be without prejudice to any duties imposed upon such authorized person, registered structural engineer, registered geotechnical engineer, registered general building contractor, registered specialist contractor or registered minor works contractor by any other provision of the Ordinance or regulations."
        ]
      ],
      "principle": "唔同程序可以同時適用。\n**例子**　AP 定期巡查做足第 37 條，完工時仍要按第 25 條交證明。",
      "boRefs": [
        "§4",
        "§9"
      ],
      "clausePrinciples": {
        "正文": "唔同程序可以同時適用。\n**例子**　AP 定期巡查做足第 37 條，完工時仍要按第 25 條交證明。"
      }
    },
    r36: {
      "part": "5",
      "title": "邊個負責將批准圖送到承建商手上？",
      "enTitle": "Duty of authorized person to supply copy of plans of building works or street works to registered contractor",
      "headings": {},
      "entries": [
        [
          "(1)",
          "AP 要提供每份按第 30 條蓋印、簽署及註明日期嘅批准圖副本，同每份監工計劃書副本俾承建商。"
        ],
        [
          "(2)",
          "結構或岩土詳圖由 RSE 或 RGE 製備，批咗之後 AP 亦要確保承建商收到副本。"
        ]
      ],
      "english": [
        [
          "(1)",
          "The authorized person appointed in respect of any building works or street works shall supply to the registered general building contractor, registered specialist contractor and registered minor works contractor appointed in respect thereof a copy, stamped, signed and dated, in accordance with regulation 30, by the Building Authority, of every plan approved by the Building Authority and a copy of any supervision plan in respect of the building works or street works, as the case may be."
        ],
        [
          "(2)",
          "Where the structural details or geotechnical details have been prepared by a registered structural engineer or a registered geotechnical engineer, as the case may be, and approved by the Building Authority it shall be the responsibility of the authorized person to ensure that the registered general building contractor, registered specialist contractor and registered minor works contractor are supplied with a copy thereof."
        ]
      ],
      "principle": "現場要用返 BA 批准嘅版本。\n**例子**　設計部門有更新圖，現場仍用舊詳圖，施工就可能同批准圖有出入。",
      "boRefs": [
        "§4",
        "§39A"
      ],
      "clausePrinciples": {
        "(2)": "製圖人同負責交齊文件嘅人可以唔同。\n**例子**　RSE 出樑詳圖，AP 要確認承建商已收到批准版本。",
        "(1)": "現場要用返 BA 批准嘅版本。\n**例子**　設計部門有更新圖，現場仍用舊詳圖，施工就可能同批准圖有出入。"
      }
    },
    r37: {
      "part": "5",
      "title": "AP、RSE、RGE 點樣監工？",
      "enTitle": "Duty of authorized person, registered structural engineer or registered geotechnical engineer",
      "headings": {},
      "entries": [
        [
          "(1)",
          "AP 定期監督同檢查整體工程，確保大致符合法例同批准圖，遵守 BA 命令、條件同適用嘅監工計劃書（SP）。SP 按 BO §39A 嘅技術備忘錄制訂。"
        ],
        [
          "(2)",
          "RSE 定期監督及檢查結構工程，RGE 負責岩土工程。各自核對法例、批准圖、適用 SP、BA 命令同條件。"
        ],
        [
          "(3)",
          "BO §4 委任嘅 AP、RSE、RGE，喺需要 SP 嘅每個地盤都要各自委任足夠適任技術人員（TCP），按 SP 監督。"
        ],
        [
          "(4)",
          "BA 認為 TCP 資格或經驗不足，可以拒絕或撤銷委任。"
        ]
      ],
      "english": [
        [
          "(1)",
          "The authorized person appointed in respect of any building works or street works shall give such periodical supervision and make such inspections as may be necessary to ensure that the building works or street works are being carried out in general accordance with the provisions of the Ordinance and regulations, the plans approved in respect thereof by the Building Authority, the supervision plan prepared in compliance with the technical memorandum issued under section 39A of the Ordinance (if required) and any order made or condition imposed, pursuant to any provision of the Ordinance or regulations in that behalf, by the Building Authority."
        ],
        [
          "(2)",
          "The registered structural engineer or the registered geotechnical engineer appointed in respect of any building works or street works shall give such periodical supervision and make such inspections as may be necessary to ensure that the structural works or geotechnical works, as the case may be, are being carried out in general accordance with the provisions of the Ordinance and regulations, the plans approved in respect thereof by the Building Authority, the supervision plan prepared in compliance with the technical memorandum issued under section 39A of the Ordinance (if required) and any order made or condition imposed, pursuant to any provision of the Ordinance or regulations in that behalf, by the Building Authority."
        ],
        [
          "(3)",
          "Where a supervision plan is required, the authorized person, the registered structural engineer and the registered geotechnical engineer are each required to appoint such number of technically competent persons as appropriate to give such supervision as may be required under the supervision plan on each site for which the authorized person, the registered structural engineer and the registered geotechnical engineer are appointed under section 4 of the Ordinance."
        ],
        [
          "(4)",
          "The Building Authority has the power to reject or revoke the appointment of any person as a technically competent person appointed under paragraph (3) if the Building Authority is not satisfied that the qualifications or experience of the person appointed are sufficient for him to carry out the duties required of him."
        ]
      ],
      "principle": "專業人士定期監督及檢查。第 41 條另要求承建商持續監督。兩邊都要做。\n**例子**　澆築樓板前，RSE 團隊按要求檢查鋼筋。承建商仍要監督實際施工，避免鋼筋移位。",
      "clausePrinciples": {
        "(1)": "整體工程要有人處理工種之間嘅配合。\n**例子**　設備喉管穿過結構樑，AP 要協調核對建築同結構圖。",
        "(2)": "同一工序會有兩種風險。\n**例子**　開挖時 RSE 睇支撐結構，RGE 睇地下水同地層反應。",
        "(3)": "監工計劃要有人實際執行。\n**例子**　承建商已安排 TCP，RSE 仍要安排自己一方所需人手。",
        "(4)": "要按實際職責評估能力。\n**例子**　有一般建築經驗，未必足以監督指定嘅複雜工序。"
      },
      "forms": [
        [
          "SP / Form A / B / C",
          "監工計劃書下 TCP 委任、特定工序檢查紀錄同不合格矯正報告",
          "works"
        ]
      ],
      "boRefs": [
        "§4",
        "§14A",
        "§39A"
      ],
      "quiz": [
        [
          "比較 Cap. 123A 第 37 條（AP／RSE／RGE）同第 41 條（註冊承建商）嘅法定監工字眼，邊個講法最準？",
          "AP／RSE／RGE 要做定期監督確保「大體上符合（in general accordance with）」；RC 要做持續監督確保嚴格「按照（in accordance with）」",
          "兩者法律字眼一模一樣，全部要由 RSE 24 小時駐場",
          "只要委任咗 TCP，AP／RSE／RGE 就完全甩身唔使再檢查",
          "第 37(1) 條同第 37(2) 條寫 Periodical Supervision 及 in general accordance with。第 41(1) 條要求承建商 Continuous Supervision 及 in accordance with。",
          "(1)-(3)"
        ]
      ]
    },
    r38: {
      "part": "5",
      "title": "AP 收到離任承建商嘅 BA11，幾時轉交？",
      "enTitle": "Duty of authorized person or registered structural engineer to submit to Building Authority notice under regulation 24",
      "headings": {},
      "entries": [
        [
          "正文",
          "AP 收到第 24 條嘅通知後，必須喺 7 日內交 BA。"
        ]
      ],
      "english": [
        [
          "",
          "The authorized person appointed in respect of any building works or street works shall submit to the Building Authority, within 7 days of his receipt thereof, any notice to the Building Authority delivered to him under regulation 24."
        ]
      ],
      "principle": "兩棒接力（**7 日＋7 日**）：\n• **第 24 條（第一棒）**：卸任承建商要喺**離任後 7 日內**將 BA11 交俾 AP。\n• **第 38 條（第二棒）**：AP 收到後要喺**收件起 7 日內**轉交 BA。\n**例子**　承建商 1 號離任（最遲 8 號交俾 AP）；若 AP 5 號收到，AP 嘅 7 日由 5 號收件嗰日計（最遲 12 號交 BA）。",
      "forms": [
        [
          "BA11",
          "AP 收到卸任承建商嘅 BA11 後 7 日內轉交屋宇署",
          "works"
        ]
      ],
      "boRefs": [
        "§4",
        "§9"
      ],
      "clausePrinciples": {
        "正文": "兩棒接力（**7 日＋7 日**）：\n• **第 24 條（第一棒）**：卸任承建商要喺**離任後 7 日內**將 BA11 交俾 AP。\n• **第 38 條（第二棒）**：AP 收到後要喺**收件起 7 日內**轉交 BA。\n**例子**　承建商 1 號離任（最遲 8 號交俾 AP）；若 AP 5 號收到，AP 嘅 7 日由 5 號收件嗰日計（最遲 12 號交 BA）。"
      }
    },
    r39: {
      "part": "5",
      "title": "完工後 BA 再巡查，邊個可能要畀錢？",
      "enTitle": "Fees in respect of additional inspection upon completion of building works or street works",
      "headings": {},
      "entries": [
        [
          "正文",
          "因違規或資料錯誤，BA 認為完工後要檢查多過一次，可以向獲委任嘅 AP、RSE 或 RGE 按第 42 條逐次收額外檢查費。"
        ]
      ],
      "english": [
        [
          "",
          "Where, on the completion of any building works or street works, more than one inspection thereof is, in the opinion of the Building Authority, necessary by reason of any contravention of the provisions of the Ordinance or regulations or by any incorrect information, the authorized person, registered structural engineer or registered geotechnical engineer appointed in respect thereof may be required to pay the prescribed fee in respect of every such additional inspection."
        ]
      ],
      "principle": "要睇多次檢查嘅原因。\n**例子**　完工資料寫錯令 BA 要再去核實，BA 可以收額外檢查費。單憑去過兩次未夠判斷。",
      "boRefs": [
        "§21"
      ],
      "clausePrinciples": {
        "正文": "要睇多次檢查嘅原因。\n**例子**　完工資料寫錯令 BA 要再去核實，BA 可以收額外檢查費。單憑去過兩次未夠判斷。"
      }
    },
    r40: {
      "part": "5",
      "title": "批准圖放喺公司寫字樓得唔得？",
      "enTitle": "Duty of registered contractor to keep approved plans and supervision plans on site",
      "headings": {},
      "entries": [
        [
          "正文",
          "註冊承建商要喺地盤備存第 36 條交畀佢嘅全部圖則同 SP。BA 要求時要交出。"
        ]
      ],
      "english": [
        [
          "",
          "The registered general building contractor, registered specialist contractor and registered minor works contractor appointed in respect of building works shall keep on the site of the building works or street works, and shall produce to the Building Authority at such times as he requires, all plans and supervision plans of the building works or street works supplied to him, in accordance with the provisions of regulation 36, by the authorized person, registered structural engineer or registered geotechnical engineer appointed in respect thereof."
        ]
      ],
      "principle": "現場要隨時核對批准版本。\n**例子**　BA 到地盤查樑配筋，承建商只話總公司有圖，未符合地盤備存要求。",
      "boRefs": [
        "§9",
        "§22",
        "§39A"
      ],
      "clausePrinciples": {
        "正文": "現場要隨時核對批准版本。\n**例子**　BA 到地盤查樑配筋，承建商只話總公司有圖，未符合地盤備存要求。"
      }
    },
    r41: {
      "part": "5",
      "title": "承建商要監督到幾時？紀錄留幾耐？",
      "enTitle": "Duty of registered contractor to supervise",
      "headings": {},
      "entries": [
        [
          "(1)",
          "註冊承建商施工期間要持續監督，確保工程按法例、批准圖、BA 命令同條件，以及適用 SP 進行。SP 按 BO §39A 嘅技術備忘錄制訂。"
        ],
        [
          "(2)",
          "按 BO §9 或 BO §9AA 獲委任嘅註冊承建商，喺需要 SP 嘅每個地盤，都要各自委任足夠 TCP 執行監督。"
        ],
        [
          "(3)",
          "BA 覺得 TCP 資格或經驗不足，可以拒絕或撤銷委任。"
        ],
        [
          "(4)",
          "承建商要保存地盤監督活動嘅紀錄同資料。"
        ],
        [
          "(5)",
          "BA 可以喺合理時間查閱第 41(4) 條嘅紀錄同資料。"
        ],
        [
          "(6)",
          "最後階段完工嘅相關證明書提交後，監督紀錄同資料至少再保存 12 個月。"
        ]
      ],
      "english": [
        [
          "(1)",
          "The registered general building contractor, registered specialist contractor and registered minor works contractor appointed in respect of building works or street works shall, during the carrying out thereof, give continuous supervision thereto to ensure that the building works or street works, as the case may be, are carried out in accordance with the provisions of the Ordinance and regulations and with the plans approved in respect thereof and with any order made or condition imposed, pursuant to any provision of the Ordinance or regulations in that behalf, by the Building Authority and the supervision plan prepared in compliance with the technical memorandum issued under section 39A of the Ordinance (if required)."
        ],
        [
          "(2)",
          "Where a supervision plan is required, the registered general building contractor, registered specialist contractor and registered minor works contractor are each required to appoint such number of technically competent persons as appropriate to give such supervision as may be required under the supervision plan on each site for which the registered general building contractor, registered specialist contractor and registered minor works contractor are appointed under section 9 or 9AA of the Ordinance."
        ],
        [
          "(3)",
          "The Building Authority has the power to reject or revoke the appointment of any person as a technically competent person appointed under paragraph (2) if the Building Authority is not satisfied that the qualifications or experience of the person appointed are sufficient for him to carry out the duties required of him."
        ],
        [
          "(4)",
          "A registered general building contractor, registered specialist contractor and registered minor works contractor are required to keep records of activities and information relevant to the supervision of the building works or street works of any site for which they are appointed."
        ],
        [
          "(5)",
          "The Building Authority may inspect the records and information required to be kept under paragraph (4) at any reasonable time."
        ],
        [
          "(6)",
          "The registered general building contractor, registered specialist contractor and registered minor works contractor are required to retain the records and information required to be kept under paragraph (4) for at least 12 months after the submission of the certificate on completion of the final stage of the building works or street works of the site."
        ]
      ],
      "principle": "第 37 條要求專業人士定期巡查，施工期間日常連續監督就由承建商負責。\n**例子**　RSE 朝早檢查完鋼筋，下午落石屎時鋼筋移位，承建商仍要跟進同記錄。",
      "clausePrinciples": {
        "(4)": "要追溯實際做過咩檢查。\n**例子**　可以用檢查日期、範圍、發現同跟進紀錄交代過程。",
        "(6)": "由提交最後階段嘅完工證明起計。\n**例子**　地基先完，上蓋遲一年完，唔可以單用地基完成日期決定幾時掉紀錄。",
        "(1)": "第 37 條要求專業人士定期巡查，施工期間日常連續監督就由承建商負責。\n**例子**　RSE 朝早檢查完鋼筋，下午落石屎時鋼筋移位，承建商仍要跟進同記錄。",
        "(2)": "每個地盤需要足夠實際監督人手。\n**例子**　同一承建商有兩個地盤，要各自按 SP 安排 TCP。",
        "(3)": "委任後仍可以覆核能力。\n**例子**　發現 TCP 欠缺指定工序經驗，BA 可以撤銷委任。",
        "(5)": "紀錄要可以俾 BA 核查。\n**例子**　BA 喺合理時間要求睇上月檢查紀錄，承建商要備妥。"
      },
      "forms": [
        [
          "SP / Form A / B / C",
          "承建商 TCP 監工計劃及活動／不合格矯正紀錄",
          "works"
        ]
      ],
      "boRefs": [
        "§9",
        "§9AA",
        "§14A",
        "§22",
        "§39A"
      ]
    },
    r42: {
      "part": "6",
      "title": "收費表（邊個畀、點計）",
      "enTitle": "Fees",
      "headings": {
        "第 1 項": "AP／RSE／RGE 名冊",
        "第 1A 項": "RI（註冊檢驗人員）名冊",
        "第 2 項": "一般建築承建商（RGBC）",
        "第 3 至 4 項": "已廢除",
        "第 4A 項": "專門承建商（RSC）",
        "第 5 項": "已廢除",
        "第 6 項": "已廢除",
        "第 7 項": "重交圖則（Resubmission）免費",
        "第 7A 項": "新圖或重大修訂（Major revision）",
        "第 8 項": "完工後額外檢查",
        "第 9 項": "排水工程整改後重驗",
        "第 10 項": "申請核證副本（Certified copy）",
        "第 11 項": "申請普通副本（Non-certified copy）",
        "第 12 項": "查閱樓宇紀錄（Inspection）"
      },
      "entries": [
        [
          "",
          "第 42 條訂明下表各項法定費用。每項先睇做緊咩、邊個畀，再睇係按申請、按分冊、按面積，定按文件或圖則計。"
        ],
        [
          "第 1 項",
          "**(a)(i) 申請入冊**　申請人交 BA1，每個申請加入嘅名冊或分表收 $6,200。\n**(a)(ii) 成功入冊**　成功申請人每個名冊或分表另付 $485 入冊費。\n**(b) 保留名冊登記 5 年**　已註冊人士到期前交 BA1A，每個名冊或分表 $1,350。\n**(c) 重新列入名冊**　除名後，申請人交 BA1B，每個名冊或分表嘅申請費 $210。"
        ],
        [
          "第 1A 項",
          "**(a)(i) AP／RSE 指定途徑**　申請人交 BA1。符合 BO §3(7AA) 指定經驗，可免經檢驗人員註冊事務委員會（IRC）推薦，申請費 $990。\n**(a)(ii) 其他申請**　申請人交 BA1，申請費 $4,400。\n**(a)(iii) 成功入冊**　成功申請人另付 $1,580，登記 5 年。\n**(b) 保留名冊登記**　RI 到期前交 BA1A，保留 5 年收 $1,240。\n**(c) 重新列入名冊**　除名後，申請人交 BA1B，重新列入 5 年收 $1,550。"
        ],
        [
          "第 2 項",
          "**(a)(i) 申請註冊**　個人、合夥或公司交 BA2。基本費 $7,030，已包括個人申請人或合夥／公司嘅首名代表（原文：*person appointed to act for it*，實務上通常係 **AS 獲授權簽署人**）。\n**(a)(ii) 額外代表**　合夥或公司喺同一份申請每多一名代表（**AS**），加 $5,800。\n**(b) 成功入冊**　成功申請人畀 $1,460，註冊 3 年。\n**(c) 續期**　承建商到期前交 BA2A，續 3 年收 $2,460。\n**(d) 重新列入名冊**　除名後交 BA2B，復名費 $1,220，再加 3 年註冊費 $1,460。\n**(e) 有效註冊期內換人或加人**　合夥或公司交 BA2C 申請批准（如更換／新增 **AS** 或 **TD 技術董事**），每名新委任代表收 $6,100。"
        ],
        [
          "第 3 至 4 項",
          "原文第 3 至 4 項已廢除。"
        ],
        [
          "第 4A 項",
          "**(a)(i) 申請註冊**　個人、合夥或公司交 BA2。每個申請嘅專門工程分冊基本費 $7,030，已包括個人申請人或合夥／公司嘅首名代表（實務上通常係 **AS 獲授權簽署人**）。\n**(a)(ii) 額外代表**　合夥或公司喺同一份申請每多一名代表（**AS**），每個分冊加 $5,800。\n**(b) 成功入冊**　成功申請人每個分冊畀 $1,460，註冊 3 年。\n**(c) 續期**　承建商到期前交 BA2A，每個分冊續 3 年收 $2,460。\n**(d) 重新列入名冊**　除名後交 BA2B，每個分冊復名費 $1,220，再加 3 年註冊費 $1,460。\n**(e) 有效註冊期內換人或加人**　合夥或公司交 BA2C 申請批准（如更換／新增 **AS** 或 **TD 技術董事**），每名新委任代表收 $6,100。"
        ],
        [
          "第 5 項",
          "原文第 5 項已廢除。"
        ],
        [
          "第 6 項",
          "原文第 6 項已廢除。"
        ],
        [
          "第 7 項",
          "**(i)** 按第 6(2) 條再交建築工程圖，或者再交已批准圖則嘅修訂圖。\n**(ii)** 按第 29 條或第 33 條提交已批准建築工程圖則嘅修訂圖。修訂屬重大修訂（Major revision）就按第 7A 項計。"
        ],
        [
          "第 7A 項",
          "申請人按第 29 條或第 33 條交新圖或重大修訂時，按以下類別畀費用。首次申請批圖或交重大修訂用 BA5，由 AP 用 BD 24 計費，連圖則一齊交。\n**(a) 新樓**\n**(i) 新工業樓，GFA（總樓面面積）不多於 20,000 m²**　每 100 m² 或不足 100 m² 收 $2,740，最低 $10,400。\n**(ii) 新工業樓，GFA 超過 20,000 m²**　每 100 m² 或不足 100 m² 收 $2,200，最低 $547,100。\n**(iii) 冇須計入 GFA 嘅新樓或構築物**　例如變電站或油站，每張圖按 A1（841 × 594 mm）為單位計，每個單位或不足一個收 $14,200。\n**(iv)** 已廢除。\n**(v) 新非工業樓，GFA 不多於 10,000 m²**　每 100 m² 或不足 100 m² 收 $4,340，最低 $10,350。\n**(vi) 新非工業樓，GFA 超過 10,000 m²**　每 100 m² 或不足 100 m² 收 $3,480，最低 $434,400。\n呢度嘅工業樓包括工廠、工場同貨倉。\n**(b) 改動及加建（A&A）或其他唔會建成新樓嘅工程**　每張圖按 A1 為單位計，每個單位或不足一個收 $14,200。"
        ],
        [
          "第 8 項",
          "第 39 條所講嘅完工後額外檢查，係因違規或資料有誤而需要再檢查。建築事務監督（BA）可向相關 AP、RSE 或 RGE 收 $2,420。"
        ],
        [
          "第 9 項",
          "BA 發出排水整改命令後，每次按 Cap. 123I 第 73(5) 條收費嘅再檢查同測試，由負責該排水工程嘅註冊一般建築承建商或註冊專門承建商畀 $925。"
        ],
        [
          "第 10 項",
          "按 BO §36G(2) 申請核證副本、印本或摘錄，由申請人畀錢。每行前面係直接索取嘅價錢，後面係按 BO §36G(3) 查閱同一份文件或紀錄後、緊接索取嘅價錢。\n**(a) 文件（例如入伙紙）**　(i) 紙本 $45／$8.50　(ii) 微縮膠卷 $45／$8.50　(iii) 電子 $45／$8。\n**(b) 圖則**　(i) 紙本 $155／$58　(ii) 微縮膠卷 $125／$52　(iii) 電子 $93／$42。"
        ],
        [
          "第 11 項",
          "按 BO §36G(1) 申請普通副本、印本或摘錄，由申請人畀錢。每行前面係直接索取嘅價錢，後面係按 BO §36G(3) 查閱同一份文件或紀錄後、緊接索取嘅價錢。\n**(a) 文件（例如入伙紙）**　(i) 紙本 $38／$1.60　(ii) 微縮膠卷 $38／$1.60　(iii) 電子 $38／$1.40。\n**(b) 圖則**　(i) 紙本 $135／$40　(ii) 微縮膠卷 $110／$34　(iii) 電子 $74／$24。"
        ],
        [
          "第 12 項",
          "按 BO §36G(3) 查閱同一檔案入面一份或多份指明文件或指明文件紀錄，由申請人畀查閱費。\n**(a)** (i) 紙本 $80　(ii) 原以微縮膠卷保存 $58　(iii) 原以電子格式保存 $36。\n有相同檔案編號嘅檔案，計呢項費用時當同一個檔案。"
        ]
      ],
      "english": [
        [
          "",
          "The fees set out in the Table hereunder are prescribed for the purposes of the Ordinance and regulations—"
        ],
        [
          "",
          "Table of Fees"
        ],
        [
          "第 1 項",
          "(a)  ·  (i)  ·  For each application for inclusion of name in each list of the authorized persons’ register or in the structural engineers’ register or geotechnical engineers’ register.  ·  Person applying for inclusion in register.  ·  $6,200"
        ],
        [
          "第 1 項",
          "(ii)  ·  For each inclusion of name in each list of the authorized persons’ register or in the structural engineers’ register or geotechnical engineers’ register.  ·  Successful applicant seeking inclusion in register.  ·  $485"
        ],
        [
          "第 1 項",
          "(b)  ·  For each application for retention of name in each list of the authorized persons’ register or in the structural engineers’ register or geotechnical engineers’ register.  ·  Authorized person or registered structural engineer or registered geotechnical engineer seeking retention in register.  ·  $1,350 for retention for a period of 5 years."
        ],
        [
          "第 1 項",
          "(c)  ·  For each application for restoration of name in each list of the authorized persons’ register or in the structural engineers’ register or geotechnical engineers’ register.  ·  Person seeking restoration to register.  ·  $210"
        ],
        [
          "第 1A 項",
          "(a)  ·  (i)  ·  For each application for inclusion of name in each list of the inspectors’ register by a person referred to in section 3(7AA).  ·  Person applying for inclusion in register.  ·  $990"
        ],
        [
          "第 1A 項",
          "(ii)  ·  For each application for inclusion of name in each list of the inspectors’ register other than that referred to in subparagraph (i).  ·  Person applying for inclusion in register.  ·  $4,400"
        ],
        [
          "第 1A 項",
          "(iii)  ·  For each inclusion of name in each list of the inspectors’ register.  ·  Successful applicant seeking inclusion in register.  ·  $1,580 for inclusion for a period of 5 years."
        ],
        [
          "第 1A 項",
          "(b)  ·  For each application for retention of name in each list of the inspectors’ register.  ·  Registered inspector seeking retention in register.  ·  $1,240 for retention for a period of 5 years."
        ],
        [
          "第 1A 項",
          "(c)  ·  For each application for restoration of name in each list of the inspectors’ register.  ·  Person seeking restoration to register.  ·  $1,550 for restoration for a period of 5 years."
        ],
        [
          "第 2 項",
          "(a)  ·  For application for registration as a general building contractor—  ·  Person seeking registration."
        ],
        [
          "第 2 項",
          "(i)  ·  a basic fee shall be payable, covering the applicant as an individual or, where the applicant is a partnership or a corporation, the first person appointed by the applicant to act for it;  ·  $7,030"
        ],
        [
          "第 2 項",
          "(ii)  ·  in addition to the basic fee, where the applicant is a partnership or a corporation, for each additional person appointed in the application to act for it.  ·  $5,800"
        ],
        [
          "第 2 項",
          "(b)  ·  For entry of name in the register of general building contractors.  ·  Person seeking entry in the register.  ·  $1,460 for registration for a period of 3 years."
        ],
        [
          "第 2 項",
          "(c)  ·  For renewal of registration in the register of general building contractors.  ·  Person seeking renewal.  ·  $2,460 for renewal of registration for a period of 3 years."
        ],
        [
          "第 2 項",
          "(d)  ·  For application for restoration of name to the register from which the name of the general building contractor has been removed.  ·  Person seeking restoration to the register.  ·  $1,220 for restoration and $1,460 for registration for a period of 3 years."
        ],
        [
          "第 2 項",
          "(e)  ·  If at any time prior to the expiry of its registration (including a registration that has been renewed or restored), a registered general building contractor which is a partnership or a corporation makes any appointment of a person to act for it, regardless of whether such appointment results in the replacement of, or is in addition to, persons already appointed, then for an application for the approval of each person so appointed.  ·  Registered general building contractor.  ·  $6,100"
        ],
        [
          "第 3 至 4 項",
          "(Repealed)"
        ],
        [
          "第 4A 項",
          "(a)  ·  For application for registration as a specialist contractor, for each sub-register in the register of specialist contractors specified in the application—  ·  Person seeking registration."
        ],
        [
          "第 4A 項",
          "(i)  ·  a basic fee shall be payable, covering the applicant as an individual or, where the applicant is a partnership or a corporation, the first person appointed by the applicant to act for it;  ·  $7,030"
        ],
        [
          "第 4A 項",
          "(ii)  ·  in addition to the basic fee, where the applicant is a partnership or a corporation, for each additional person appointed in the application to act for it.  ·  $5,800"
        ],
        [
          "第 4A 項",
          "(b)  ·  For entry of name in each sub-register in the register of specialist contractors specified in the application.  ·  Person seeking entry in the sub-register.  ·  $1,460 for registration for a period of 3 years."
        ],
        [
          "第 4A 項",
          "(c)  ·  For renewal of registration in each sub-register in the register of specialist contractors.  ·  Person seeking renewal.  ·  $2,460 for renewal of registration for a period of 3 years."
        ],
        [
          "第 4A 項",
          "(d)  ·  For application for restoration of name to each sub-register in the register of specialist contractors from which the name of the specialist contractor has been removed.  ·  Person seeking restoration to the sub-register.  ·  $1,220 for restoration and $1,460 for registration for a period of 3 years."
        ],
        [
          "第 4A 項",
          "(e)  ·  If at any time prior to the expiry of its registration (including a registration that has been renewed or restored), a registered specialist contractor which is a partnership or a corporation makes any appointment of a person to act for it, regardless of whether such appointment results in the replacement of, or is in addition to, persons already appointed, then for an application for the approval of each person so appointed.  ·  Registered specialist contractor.  ·  $6,100"
        ],
        [
          "第 5 項",
          "(Repealed)"
        ],
        [
          "第 6 項",
          "(Repealed)"
        ],
        [
          "第 7 項",
          "For the purposes of regulations 6(2), 29 and 33—"
        ],
        [
          "第 7 項",
          "for any resubmission  ·  —  ·  Free"
        ],
        [
          "第 7 項",
          "For the purposes of this item, a resubmission means—"
        ],
        [
          "第 7 項",
          "(i)  ·  a further submission of a plan of building works or an amendment plan of an approved plan under regulation 6(2); or"
        ],
        [
          "第 7 項",
          "(ii)  ·  a submission of an amendment plan of an approved plan of building works under regulation 29 or 33."
        ],
        [
          "第 7A 項",
          "For the purposes of regulations 29 and 33—"
        ],
        [
          "第 7A 項",
          "(a)  ·  for a new plan or a major revision of such plan of building works in respect of—"
        ],
        [
          "第 7A 項",
          "(i)  ·  a proposed new industrial building of a gross floor area of 20 000 square metres or less  ·  Applicant  ·  $2,740 for every 100 square metres or part thereof, subject to a minimum charge of $10,400"
        ],
        [
          "第 7A 項",
          "(ii)  ·  a proposed new industrial building of a gross floor area of more than 20 000 square metres  ·  Applicant  ·  $2,200 for every 100 square metres or part thereof, subject to a minimum charge of $547,100"
        ],
        [
          "第 7A 項",
          "(iii)  ·  a proposed new building for which there is no accountable gross floor area, such as a transformer station, an oil storage installation, a petrol filling station, a jetty or similar structure  ·  Applicant  ·  $14,200 for each size of 841 mm by 594 mm or part thereof of the plan"
        ],
        [
          "第 7A 項",
          "(iv) (Repealed)"
        ],
        [
          "第 7A 項",
          "(v)  ·  a proposed new non-industrial building of a gross floor area of 10 000 square metres or less  ·  Applicant  ·  $4,340 for every 100 square metres or part thereof, subject to a minimum charge of $10,350"
        ],
        [
          "第 7A 項",
          "(vi)  ·  a proposed new non-industrial building of a gross floor area of more than 10 000 square metres  ·  Applicant  ·  $3,480 for every 100 square metres or part thereof, subject to a minimum charge of $434,400"
        ],
        [
          "第 7A 項",
          "For the purposes of this paragraph, industrial building (工業建築物) includes a factory, a workshop and a godown."
        ],
        [
          "第 7A 項",
          "(b)  ·  for a new plan or a major revision of such plan of alteration and addition works or other building works not resulting in a new building.  ·  Applicant  ·  $14,200 for each size of 841 mm by 594 mm or part thereof of the plan"
        ],
        [
          "第 8 項",
          "For the purposes of regulation 39.  ·  Authorized person or registered structural engineer or registered geotechnical engineer.  ·  $2,420"
        ],
        [
          "第 9 項",
          "For the purposes of regulation 73(5) of the Building (Standards of Sanitary Fitments, Plumbing, Drainage Works and Latrines) Regulations (Cap. 123 sub. leg. I).  ·  Registered general building contractor or registered specialist contractor.  ·  $925"
        ],
        [
          "第 10 項",
          "(a)  ·  For issue under section 36G(2) of the Ordinance of a certified copy, print or extract of or from a document made, issued or given under or for the purposes of the Ordinance or the Buildings Ordinance 1935 (18 of 1935), or a certified copy, print or extract of or from a specified document record that is made from the document, that is in—"
        ],
        [
          "第 10 項",
          "(i)  ·  paper form  ·  Applicant  ·  $45  ·  }  ·  for applicants who have not inspected the document or record pursuant to section 36G(3) of the Ordinance immediately before the issue  ·  $8.5  ·  }  ·  for applicants who have inspected the document or record pursuant to section 36G(3) of the Ordinance immediately before the issue"
        ],
        [
          "第 10 項",
          "(ii)  ·  microfilm form  ·  Applicant  ·  $45  ·  $8.5"
        ],
        [
          "第 10 項",
          "(iii)  ·  electronic form  ·  Applicant  ·  $45  ·  $8.0"
        ],
        [
          "第 10 項",
          "(b)  ·  For issue under section 36G(2) of the Ordinance of a certified copy, print or extract of or from a plan submitted to or approved by the Building Authority under or for the purposes of the Ordinance or the Buildings Ordinance 1935 (18 of 1935), or a certified copy, print or extract of or from a specified document record that is made from the plan, that is in—"
        ],
        [
          "第 10 項",
          "(i)  ·  paper form  ·  Applicant  ·  $155  ·  }  ·  for applicants who have not inspected the plan or record pursuant to section 36G(3) of the Ordinance immediately before the issue  ·  $58  ·  }  ·  for applicants who have inspected the plan or record pursuant to section 36G(3) of the Ordinance immediately before the issue"
        ],
        [
          "第 10 項",
          "(ii)  ·  microfilm form  ·  Applicant  ·  $125  ·  $52"
        ],
        [
          "第 10 項",
          "(iii)  ·  electronic form  ·  Applicant  ·  $93  ·  $42"
        ],
        [
          "第 11 項",
          "(a)  ·  For issue under section 36G(1) of the Ordinance of a copy, a print or an extract of or from a document made, issued or given under or for the purposes of the Ordinance or the Buildings Ordinance 1935 (18 of 1935), or a copy, a print or an extract of or from a specified document record that is made from the document, that is in—"
        ],
        [
          "第 11 項",
          "(i)  ·  paper form  ·  Applicant  ·  $38  ·  }  ·  for applicants who have not inspected the document or record pursuant to section 36G(3) of the Ordinance immediately before the issue  ·  $1.6  ·  }  ·  for applicants who have inspected the document or record pursuant to section 36G(3) of the Ordinance immediately before the issue"
        ],
        [
          "第 11 項",
          "(ii)  ·  microfilm form  ·  Applicant  ·  $38  ·  $1.6"
        ],
        [
          "第 11 項",
          "(iii)  ·  electronic form  ·  Applicant  ·  $38  ·  $1.4"
        ],
        [
          "第 11 項",
          "(b)  ·  For issue under section 36G(1) of the Ordinance of a copy, a print or an extract of or from a plan submitted to or approved by the Building Authority under or for the purposes of the Ordinance or the Buildings Ordinance 1935 (18 of 1935), or a copy, a print or an extract of or from a specified document record that is made from the plan, that is in—"
        ],
        [
          "第 11 項",
          "(i)  ·  paper form  ·  Applicant  ·  $135  ·  }  ·  for applicants who have not inspected the plan or record pursuant to section 36G(3) of the Ordinance immediately before the issue  ·  $40  ·  }  ·  for applicants who have inspected the plan or record pursuant to section 36G(3) of the Ordinance immediately before the issue"
        ],
        [
          "第 11 項",
          "(ii)  ·  microfilm form  ·  Applicant  ·  $110  ·  $34"
        ],
        [
          "第 11 項",
          "(iii)  ·  electronic form  ·  Applicant  ·  $74  ·  $24"
        ],
        [
          "第 12 項",
          "(a)  ·  For inspection under section 36G(3) of the Ordinance of a specified document or a specified document record, that is in—"
        ],
        [
          "第 12 項",
          "(i)  ·  paper form  ·  Applicant  ·  $80 for one or more specified documents or specified document records kept in the same file in paper form"
        ],
        [
          "第 12 項",
          "(ii)  ·  microfilm form  ·  Applicant  ·  $58 for one or more specified documents or specified document records originally kept in the same file in paper form"
        ],
        [
          "第 12 項",
          "(iii)  ·  electronic form  ·  Applicant  ·  $36 for one or more specified documents or specified document records originally kept in the same file in paper form"
        ],
        [
          "第 12 項",
          "For the purposes of this item, 2 or more files are regarded as the same file if they bear the same file reference number."
        ]
      ],
      "principle": "第 42 條開首先訂明收費表有法定效力。查費用時，要跟相應項目睇付款人、收費條件、計費單位同最低收費。",
      "clausePrinciples": {
        "第 1 項": "申請 fee、入冊 fee 同保留 fee 係三筆。\n**例子**　首次成功註冊 RSE，交 BA1 時畀 $6,200。屋宇署收費表列明，成功後入冊 $485 同首 5 年保留費 $1,350 一齊收，共 $1,835。兩個階段合共 $8,035。",
        "第 1A 項": "兩個申請價錢對應兩條入冊途徑。APP-7 第 4(b) 段講，AP／RSE 要喺申請前 7 年內有指定嘅香港樓宇修葺及保養項目經驗。\n**例子**　符合 BO §3(7AA) 嘅 AP 先畀 $990，成功再畀 $1,580，合共 $2,570。其他申請成功嘅兩項費用共 $5,980。",
        "第 2 項": "呢度嘅「代表」法例原文寫 *person appointed by the applicant to act for it*（按 **BO §8B** 獲委任代公司／合夥行事嘅人），實務上通常就係 **AS（獲授權簽署人）**；註冊有效期間交 **BA2C** 新增或更換，就會涉及 **AS** 或 **TD（技術董事）**（兩者可由同一人兼任）。計費時要數公司喺首次申請派幾多名代表。\n**例子**　BA2 同時列兩名 AS 代表，申請費係 $7,030 + $5,800 = $12,830，成功入冊再付 $1,460。日後註冊仍然有效，先至換人或加人，就按第 2(e) 項每位計 $6,100。",
        "第 4A 項": "同樣地，「代表」即按 **BO §8B** 獲委任代公司行事嘅人（實務上通常係 **AS 獲授權簽署人**；交 **BA2C** 換人或加人時亦涉及 **TD 技術董事**）。計費時要先數申請幾多個專門工程分冊。\n**例子**　同一間公司用同一名代表，申請地基同拆卸兩個分冊，基本申請費係 2 × $7,030 = $14,060。兩個分冊都批，入冊費再按兩冊計。",
        "第 7 項": "\n**例子**　AP 跟拒批信改正原方案，再按第 6(2) 條重交。符合第 7 項嘅定義，就免費。如果改到要重新全面審查，例如加多一層地庫，就按 PNAP APP-55 判斷係咪屬第 7A 項嘅重大修訂。",
        "第 7A 項": "\n**例子**　新非工業樓 GFA 250 m² 屬第 7A(a)(v) 項，當 3 個 100 m² 單位計，3 × $4,340 = $13,020，已高過最低 $10,350。冇須計入 GFA 嘅新樓，或者 A&A，就按圖紙計。例子　A&A 交三張 A3 圖，每張都按一個 A1 單位收 $14,200，三張共 $42,600。付款程序見 PNAP APP-55。",
        "第 8 項": "\n**例子**　完工證明入面嘅資料有誤，令 BA 要額外巡查，BA 可按第 39 條向相關專業人士收費。",
        "第 9 項": "\n**例子**　排水管試漏唔合格，BA 書面要求整改。BA 按規例再檢查同試漏，負責嘅註冊承建商每次畀 $925。",
        "第 10 項": "\n**例子**　直接向 BD 索取核證電子圖則係 $93。先付查閱費睇咗同一張圖，再緊接索取，核證電子副本係 $42。查閱費另見第 12 項。",
        "第 11 項": "\n**例子**　直接索取普通電子圖則係 $74。先查閱同一張圖再緊接索取，普通電子副本係 $24，另計查閱費。",
        "第 12 項": "\n**例子**　查閱同一個電子檔案內兩張圖，呢項查閱費仍係 $36。之後要攞副本，再睇第 10 項或第 11 項。"
      },
      "forms": {
        "第 1 項": [
          [
            "BA1",
            "申請入冊時交。",
            "professionals"
          ],
          [
            "BA1A",
            "喺註冊到期前 4 個月至 28 日之間申請續留。",
            "professionals"
          ],
          [
            "BA1B",
            "因註冊期滿被除名後，由到期日起計 2 年內申請重新列入。",
            "professionals"
          ]
        ],
        "第 1A 項": [
          [
            "BA1",
            "申請入冊時交。",
            "professionals"
          ],
          [
            "BA1A",
            "喺註冊到期前 4 個月至 28 日之間申請續留。",
            "professionals"
          ],
          [
            "BA1B",
            "因註冊期滿被除名後，由到期日起計 2 年內申請重新列入。",
            "professionals"
          ]
        ],
        "第 2 項": [
          [
            "BA2",
            "申請註冊時交。",
            "contractors"
          ],
          [
            "BA2A",
            "喺註冊到期前 4 個月至 28 日之間申請續期。",
            "contractors"
          ],
          [
            "BA2B",
            "因註冊期滿被除名後，由到期日起計 2 年內申請重新列入。",
            "contractors"
          ],
          [
            "BA2C",
            "註冊仍有效時，由合夥或公司申請批准新委任代表。",
            "contractors"
          ]
        ],
        "第 4A 項": [
          [
            "BA2",
            "申請註冊時交。",
            "contractors"
          ],
          [
            "BA2A",
            "喺註冊到期前 4 個月至 28 日之間申請續期。",
            "contractors"
          ],
          [
            "BA2B",
            "因註冊期滿被除名後，由到期日起計 2 年內申請重新列入。",
            "contractors"
          ],
          [
            "BA2C",
            "註冊仍有效時，由合夥或公司申請批准新委任代表。",
            "contractors"
          ]
        ],
        "第 7A 項": [
          [
            "BA5",
            "交新圖或重大修訂申請批圖時，由負責嘅 AP／RSE／RGE 按圖則類別提交。",
            "works"
          ],
          [
            "BD 24",
            "由 AP 填寫批圖費計算表，隨首次交圖或重大修訂提交。見 PNAP APP-55 附錄 A。",
            "https://www.bd.gov.hk/en/resources/forms/form_pnap.html"
          ]
        ]
      },
      "boRefs": [
        "§3",
        "§8B",
        "§8C",
        "§8D",
        "§36G"
      ]
    },
    r43: {
      "part": "6",
      "title": "舊表格條文已廢除",
      "enTitle": "(Repealed L.N. 347 of 1993)",
      "entries": [
        [
          "",
          "第 43 條同舊表格附表已由 1993 年第 347 號法律公告廢除。現行指明表格由建築事務監督按 BO §22(4) 指明。"
        ]
      ],
      "english": [
        [
          "",
          "(Repealed L.N. 347 of 1993)"
        ]
      ],
      "principle": "規例指明幾時要交表。實際要用邊份表，由建築事務監督按 BO §22(4) 指明。屋宇署喺 PNAP APP-60 附錄 A 列出指明表格。\n**例子**　申請批圖時，負責交圖嘅 AP／RSE／RGE 按第 29 條用 BA5，表格由屋宇署提供。",
      "forms": [
        [
          "BA5",
          "開屋宇署新建工程及改動加建工程指明表格頁。",
          "works"
        ]
      ],
      "boRefs": [
        "§22"
      ]
    },
    r44: {
      "part": "7",
      "title": "BA 問已交圖嘅細節，邊個要答？",
      "enTitle": "Duty of authorized person, registered structural engineer or registered geotechnical engineer who has prepared plans to supply to Building Authority such information as he may require",
      "headings": {},
      "entries": [
        [
          "正文",
          "製圖嘅 AP、RSE 或 RGE 要按 BA 要求，提供圖則或圖上建築及街道工程嘅資料。"
        ]
      ],
      "english": [
        [
          "",
          "Every authorized person, registered structural engineer or registered geotechnical engineer who has prepared any plans which have been submitted to the Building Authority for his approval shall supply to the Building Authority such information as he may require with regard to such plans or to the building works or street works shown thereon."
        ]
      ],
      "principle": "第 10 條講 BA 可以要求補資料，呢條指定製圖人要回應。\n**例子**　BA 問地基圖嘅設計依據，製圖 RSE 要提供相關資料。",
      "boRefs": [
        "§16"
      ],
      "clausePrinciples": {
        "正文": "第 10 條講 BA 可以要求補資料，呢條指定製圖人要回應。\n**例子**　BA 問地基圖嘅設計依據，製圖 RSE 要提供相關資料。"
      }
    },
    r45: {
      "part": "7",
      "title": "搬寫字樓幾時要報？",
      "enTitle": "Duty of authorized person, registered structural engineer, registered geotechnical engineer, registered inspector, registered contractor, etc. to notify Building Authority of change of business address",
      "headings": {},
      "entries": [
        [
          "正文",
          "AP、RSE、RGE、RI 同註冊承建商更改營業地址後，要喺 14 日內用指明表格通知 BA。專業人士用 BA24。"
        ]
      ],
      "english": [
        [
          "",
          "Every authorized person, registered structural engineer, registered geotechnical engineer, registered inspector, registered general building contractor, registered specialist contractor and registered minor works contractor shall notify the Building Authority in the specified form of any change in the address at which he carries on business, within 14 days thereof."
        ]
      ],
      "principle": "BA 需要有效營業地址聯絡註冊人。\n**例子**　公司搬去新辦公室，即使地盤地址冇變，仍要報新營業地址。",
      "forms": [
        [
          "BA24",
          "AP／RSE／RGE／RI 更改營業地址或聯絡資料通知書（14 日內）",
          "professionals"
        ]
      ],
      "boRefs": [
        "§3",
        "§8A",
        "§35"
      ],
      "clausePrinciples": {
        "正文": "BA 需要有效營業地址聯絡註冊人。\n**例子**　公司搬去新辦公室，即使地盤地址冇變，仍要報新營業地址。"
      }
    },
    r46: {
      "part": "7",
      "title": "點解改過幾次圖，BA 仲可以要一套新圖？",
      "enTitle": "Power of Building Authority to require new plans in certain cases",
      "headings": {},
      "entries": [
        [
          "正文",
          "原設計經多次改動，修訂圖已交 BA 審批，BA 可以再要求提交顯示完工狀況嘅新圖。"
        ]
      ],
      "english": [
        [
          "",
          "Where several alterations have been made to the original design of a building and such alterations have been shown on amended plans submitted to the Building Authority for his approval, the Building Authority may require new plans to be delivered to him showing the building as it has been completed."
        ]
      ],
      "principle": "分散喺幾張修訂圖嘅資料容易互相遮蓋。\n**例子**　先改樓梯，再改走廊，最後改出口，BA 可以要求一張睇到最終布局嘅新圖。",
      "boRefs": [
        "§21",
        "§36C"
      ],
      "clausePrinciples": {
        "正文": "分散喺幾張修訂圖嘅資料容易互相遮蓋。\n**例子**　先改樓梯，再改走廊，最後改出口，BA 可以要求一張睇到最終布局嘅新圖。"
      }
    },
    r47: {
      "part": "7",
      "title": "改用途通知要夾咩圖？",
      "enTitle": "Notice under section 25 of Ordinance to be accompanied by plan",
      "headings": {},
      "entries": [
        [
          "正文",
          "按 BO §25 交 BA15 時，附區劃圖標明樓宇大小、位置、地段編號同鄰樓關係。比例睇第 13(3) 條。"
        ]
      ],
      "english": [
        [
          "",
          "Every notice under section 25 of the Ordinance shall be accompanied by a block plan showing the size and position of the building, the number of the lot on which it is erected and its relationship to adjoining buildings."
        ]
      ],
      "principle": "BO §25 管改用途通知，呢條要求指出涉及邊幢樓。\n**例子**　同一地段有 A、B 座，只改 B 座用途，區劃圖要睇到 B 座同 A 座嘅相對位置。",
      "forms": [
        [
          "BA15",
          "打算重大改變樓宇用途前 1 個月通知（須附 1:500 區劃圖）",
          "works"
        ]
      ],
      "boRefs": [
        "§25"
      ],
      "clausePrinciples": {
        "正文": "BO §25 管改用途通知，呢條要求指出涉及邊幢樓。\n**例子**　同一地段有 A、B 座，只改 B 座用途，區劃圖要睇到 B 座同 A 座嘅相對位置。"
      }
    },
    r48: {
      "part": "7",
      "title": "小型工程幾時可以唔跟呢套規例？",
      "enTitle": "Regulations do not apply to minor works commenced under simplified requirements",
      "headings": {},
      "entries": [
        [
          "正文",
          "按簡化規定展開嘅小型工程，整套 Cap. 123A 都唔適用。仍要遵守適用嘅小型工程規定。"
        ]
      ],
      "english": [
        [
          "",
          "These regulations do not apply in respect of minor works commenced under the simplified requirements."
        ]
      ],
      "principle": "關鍵係實際採用嘅法定程序。\n**例子**　換窗工程符合小型工程項目並按簡化規定展開，就查相應小型工程程序。單憑師傅話工程好細，未足以引用呢條。",
      "boRefs": [
        "§2",
        "§14",
        "§14AA"
      ],
      "otherRegRefs": [
        "cap123n"
      ],
      "quiz": [
        [
          "業主請訂明註冊承建商按 BO §14AA 簡化規定喺外牆裝一個第 II 級簷篷。應唔應該按 Cap. 123A 交 BA10 同 BA14？",
          "唔適用；Cap. 123A 第 48 條訂明規例唔適用於按簡化規定做嘅小型工程，成套改按 Cap. 123N 交 MW03 同 MW04",
          "要交齊 BA10、BA14 同 MW03、MW04 兩套表",
          "免交 BA5，但完工仍然要按 Cap. 123A 第 25 條交 BA14",
          "第 48 條明文規定本規例唔適用於按簡化規定展開嘅小型工程，全套程序改由 Cap. 123N 處理。",
          "(1)"
        ]
      ],
      "clausePrinciples": {
        "正文": "關鍵係實際採用嘅法定程序。\n**例子**　換窗工程符合小型工程項目並按簡化規定展開，就查相應小型工程程序。單憑師傅話工程好細，未足以引用呢條。"
      }
    },
    Schedule: {
      "part": "Schedule",
      "title": "附表（已廢除）",
      "enTitle": "Schedule (Repealed L.N. 347 of 1993)",
      "headings": "舊有訂明表格附表已經廢除",
      "entries": [
        [
          "(1)",
          "原文註明原本列載表格樣本嘅附表已經喺 1993 年廢除，改由建築事務監督按 BO 第 22(4) 條指明各款表格，詳細安排同第 43 條一樣。"
        ]
      ],
      "english": [
        [
          "(1)",
          "(Repealed L.N. 347 of 1993)"
        ]
      ],
      "principle": "1993 年之後唔再喺法例附表寫死表格格式，改由屋宇署署長按 BO §22(4) 發布更新，令屋宇署可以配合 ESH 電子呈交系統靈活調整表格。",
      "boRefs": [
        "§22"
      ]
    }
  };

  // 3. Register complete Cap. 123A page module
  regModules[regId] = {
    id: regId,
    name: "Cap. 123A（管理規例）",
    eyebrow: "CAP. 123A · 《建築物（管理）規例》",
    title: "Cap. 123A《建築物（管理）規例》",
    intro: "由申請入冊、交圖、開工到報完工，逐條睇邊個負責、要交咩、由邊日計。白話解釋配工程例子，英文原文按 2024 年 6 月 30 日版本整理。",
    metrics: [
      ["Part 1–7（48 條生效條文）", "由考牌入冊、入則審批、地盤監工到完工收費一條龍"],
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
            ["123A:r1", "規例叫咩名？"],
            ["123A:r2", "日常用語同法例定義有咩分別？"]
          ]]],
          ref: "admin"
        }],
        ["Part 2（專業人士同承建商）", "講 AP／RSE／RGE／RI 同承建商點考牌入冊、要幾耐香港經驗，同點解唔可以暗中接工程或者收佣。", ["123A:r3", "123A:r5"], {
          title: "Part 2｜註冊同利益披露",
          summary: "入冊資格、面試同書面披露要求",
          groups: [["Registration & Conduct", [
            ["123A:r3", "邊啲資格同經驗可以申請入冊？"],
            ["123A:r4", "申請人交證明俾邊個？"],
            ["123A:r4A", "承建商公司入冊，要睇邊啲人？"],
            ["123A:r5", "AP、RSE、RGE 有生意或利益關係，點處理？"],
            ["123A:r5A", "RI 驗樓時有利益關係，幾時要講？"]
          ]]],
          ref: "admin"
        }],
        ["Part 3（圖則、證明書同通知）", "規例最大部分：交邊幾份圖、邊個簽名（Reg. 12 簡易結構五關）、BA6、開工前 BA10、離任自動停工（Reg. 22）同完工申報期限。", ["123A:r8", "123A:r12", "123A:r18", "123A:r20", "123A:r22", "123A:r25"], {
          title: "Part 3｜圖則、證明書同通知全部條文",
          summary: "交圖清單、簽名權責、換人停工同完工核證",
          groups: [
            ["General（交件同填表）", [
              ["123A:r6", "點交件？重交會唔會收費？"],
              ["123A:r6A", "已廢除（2021 年配合電子呈交系統 ESH 修例）。"],
              ["123A:r7", "交表要做到啲咩？"]
            ]],
            ["Plans（圖則清單、比例同簽名）", [
              ["123A:r8", "入則時要畫咩、交咩計算？"],
              ["123A:r9", "私家街道同通路要交咩圖？"],
              ["123A:r10", "交齊清單，BA 仲可以要咩？"],
              ["123A:r11", "紙本交幾份？"],
              ["123A:r11A", "第 1 號地區邊兩份圖要一齊交？"],
              ["123A:r12", "同一單工程，邊個負責簽邊份圖？"],
              ["123A:r13", "圖則最細可以畫到幾多？"],
              ["123A:r14", "點樣令審圖人一眼分到新舊工程？"],
              ["123A:r15", "同一處所有兩批人交圖，BA 可以點做？"],
              ["123A:r16", "已廢除。"]
            ]],
            ["Certificates & Notices（證明書同各類期限通知）", [
              ["123A:r17", "已廢除。"],
              ["123A:r18", "加建之前，舊樓承唔承受到？"],
              ["123A:r18A", "BA5 證明咩？"],
              ["123A:r19", "交咗圖之後離任，邊個要通知？"],
              ["123A:r20", "開工前至少 7 日，要交邊幾樣？"],
              ["123A:r21", "已廢除。"],
              ["123A:r22", "換人要停邊部分？幾時可以再做？"],
              ["123A:r23", "正式委任、離任同暫代點分？"],
              ["123A:r24", "承建商離任，已做嗰部分邊個負責？"],
              ["123A:r25", "完工後邊個簽？限期由邊日計？"],
              ["123A:r25A", "新樓完工，供水證明邊個出？"],
              ["123A:r26", "街道工程完工點報？"],
              ["123A:r27", "已廢除。"],
              ["123A:r28", "緊急工程嘅 48 小時由幾時計？"]
            ]]
          ],
          ref: "admin"
        }],
        ["Part 4（批圖同開工同意程序）", "講 60 日／30 日批圖、28 日開工同意、施工途中改圖加建（Reg. 33）同停工 3 個月復工（BA9）。", ["123A:r30", "123A:r32"], {
          title: "Part 4｜批圖同開工程序條文",
          summary: "BA5 申請、視為批核時限、施工改圖同復工批註",
          groups: [["Approval & Consent Procedure", [
            ["123A:r29", "點申請批圖？可以分開交嗎？"],
            ["123A:r30", "批圖限期點揀，60 日定 30 日？"],
            ["123A:r31", "批圖之後點申請開工？"],
            ["123A:r32", "收到開工同意，邊啲工程可以做？"],
            ["123A:r32A", "已廢除。"],
            ["123A:r33", "已獲開工同意，之後改設計點做？"],
            ["123A:r34", "暫停後重新取得同意，點樣留紀錄？"]
          ]]],
          ref: "admin"
        }],
        ["Part 5（專業人士同承建商監工職責）", "區分 AP/RSE/RGE 定期監督（Reg. 37）同承建商持續監督（Reg. 41），地盤擺圖同留紀錄 12 個月。", ["123A:r37", "123A:r40", "123A:r41"], {
          title: "Part 5｜地盤監工、交表同額外巡查費",
          summary: "Part 5 全 7 條地盤日常責任",
          groups: [["Duties on Site", [
            ["123A:r35", "做足呢一部嘅監工要求，仲有咩責任？"],
            ["123A:r36", "邊個負責將批准圖送到承建商手上？"],
            ["123A:r37", "AP、RSE、RGE 點樣監工？"],
            ["123A:r38", "AP 收到離任承建商嘅 BA11，幾時轉交？"],
            ["123A:r39", "完工後 BA 再巡查，邊個可能要畀錢？"],
            ["123A:r40", "批准圖放喺公司寫字樓得唔得？"],
            ["123A:r41", "承建商要監督到幾時？紀錄留幾耐？"]
          ]]],
          ref: "admin"
        }],
        ["Part 6（收費及表格）", "第 42 條按原文項號解釋每項收費。第 43 條記錄舊表格條文已廢除。", ["123A:r42", "123A:r43"], {
          title: "Part 6｜收費及表格",
          summary: "第 42 條收費表 · 第 43 條已廢除",
          groups: [["收費及表格", [
            ["123A:r42", "逐項睇邊個畀、畀幾多、點計。"],
            ["123A:r43", "睇舊表格條文廢除後，現行表格由邊個指明。"]
          ]]],
          ref: "admin"
        }],
        ["Part 7（雜項同小型工程分界）", "改地址 14 日交 BA24、交竣工新圖（Reg. 46）、BA15 夾區劃圖，同埋第 48 條講明邊類小型工程可以按簡化規定處理。", ["123A:r48"], {
          title: "Part 7 & 附表｜雜項同小型工程轉轍",
          summary: "補料、改地址、竣工圖、改用途附圖同 Cap. 123N 分界",
          groups: [["Miscellaneous & Schedule", [
            ["123A:r44", "BA 問已交圖嘅細節，邊個要答？"],
            ["123A:r45", "搬寫字樓幾時要報？"],
            ["123A:r46", "點解改過幾次圖，BA 仲可以要一套新圖？"],
            ["123A:r47", "改用途通知要夾咩圖？"],
            ["123A:r48", "小型工程幾時可以唔跟呢套規例？"],
            ["123A:Schedule", "已廢除（1993 年廢除舊表格附表）。"]
          ]]],
          ref: "admin"
        }]
      ],
      ref: "admin"
    },

    // Interactive Flowchart using boWorkflows DSL
    workflow: [
      { label: "業主委任顧問，交 BA4 同接受委任確認", path: "(1A)", section: "123A:r23" },
      { label: "按工程揀圖則同計算書", path: "", section: "123A:r8" },
      { label: "按文件分清 AP、RSE、RGE 邊個簽", path: "", section: "123A:r12" },
      { label: "入則用 BA5，修葺、改動或加建要核對 BA6", path: "", section: "123A:r29" },
      { label: "核對批圖期限同批准版本", path: "", section: "123A:r30" },
      { label: "申請開工同意，一般用 BA8", path: "", section: "123A:r31" },
      { label: "核對獲准開工範圍同條件", path: "", section: "123A:r32" },
      { label: "開工前至少 7 日交 BA10，按需要申報 TCP", path: "", section: "123A:r20" },
      { label: "施工期間要處理咩？", branches: [
        { label: "監工", steps: [
          { label: "AP 交批准圖同 SP 畀承建商", path: "", section: "123A:r36" },
          { label: "專業人士定期監督", path: "", section: "123A:r37" },
          { label: "承建商持續監督", path: "(1)", section: "123A:r41" }
        ] },
        { label: "換人", steps: [
          { label: "睇邊個離任，停低有關工程", path: "", section: "123A:r22" },
          { label: "原承建商離任後 7 日內交 BA11 畀 AP", path: "", section: "123A:r24" },
          { label: "AP 收到後 7 日內轉交 BA", path: "", section: "123A:r38" }
        ] },
        { label: "其他情況", steps: [
          { label: "改設計要更新圖則清單", path: "", section: "123A:r33" },
          { label: "原同意失效，復工前用 BA9 申請續期", path: "", section: "123A:r34" },
          { label: "緊急工程受聘後 48 小時內用 BA7 確認", path: "", section: "123A:r28" }
        ] }
      ] },
      { label: "完工時屬於邊類工程？", branches: [
        { label: "一般建築工程", steps: [
          { label: "新樓一般用 BA13，冇建成新樓一般用 BA14", path: "", section: "123A:r25" },
          { label: "新樓另按設備同水源核對供水證明", path: "", section: "123A:r25A" }
        ] },
        { label: "街道工程", steps: [
          { label: "承建商 7 日交 AP，AP 14 日交 BA。兩個都由完工日計", path: "", section: "123A:r26" }
        ] },
        { label: "拆卸工程", steps: [
          { label: "完工後 14 日內核證拆卸範圍同剩餘結構、周邊安全", path: "(4)", section: "123A:r25" }
        ] }
      ] },
      { label: "交最後階段完工證明後，承建商保留監工紀錄至少 12 個月", path: "(6)", section: "123A:r41", terminal: true }
    ],

    steps: [
    [
        "入冊同操守",
        "有 RPE，仲要交咩證明？",
        "第 3 條講資格，第 4 條講文件同面試。承建商入冊睇第 4A 條，利益披露睇第 5 條同第 5A 條。",
        "先認清申請身份，同一個人用唔同資格申請 RI，經驗要求可以唔同。",
        "土木 RPE 想申請 RSE，要證明有獲認可嘅結構實務經驗，再核對第 3(6) 條嘅連續年資。",
        [
            "admin",
            "bo",
            "professionals"
        ]
    ],
    [
        "訂明圖則",
        "地庫入則要交咩？",
        "第 8 條講建築同拆卸，第 9 條講街道。紙本份數、比例同著色分別睇第 11 條、第 13 條同第 14 條。",
        "剖面交代挖掘範圍。ELS 圖交代點支撐。報告用數據驗證做法。",
        "地庫隔籬有舊樓，BA 要求交 ELS 圖時，要標明鄰近地基位置同監測安排。見第 8(1)(bc) 條。",
        [
            "admin",
            "newWorks",
            "practice"
        ]
    ],
    [
        "簽圖分工",
        "細屋可以由 AP 簽晒嗎？",
        "第 12 條按文件分工。一般圖則 AP 簽，地基圖同結構計算通常由 RSE 簽，指定岩土文件由 RGE 簽。",
        "第 12(4) 條五項全部符合，AP 先可以按第 12(3) 條簽指定結構文件。第 12(5) 條仍然適用。",
        "商場平台上面加鋼架保安室，就算只高四米，靠原有平台承托已經唔符合擴展基腳要求。",
        [
            "admin",
            "newWorks"
        ]
    ],
    [
        "入則批圖",
        "批圖要等 60 日定 30 日？",
        "申請批圖睇第 29 條。BA5 包括第 18A 條嘅製圖證明。修葺、改動或加建另睇第 18 條嘅 BA6。",
        "第 30(3) 條訂出首次交圖、重大修訂同一般重交嘅期限。要配合 BO §15 判斷。",
        "BA 喺重交後第 20 日通知屬重大修訂，60 日由重交日期計。見第 30(4) 條。",
        [
            "admin",
            "newWorks",
            "practice"
        ]
    ],
    [
        "開工同監工",
        "有開工同意，仲要做咩？",
        "第 31 條申請開工，第 32 條核對同意範圍。第 20 條要求至少早 7 日通知開工。",
        "按第 37 條，專業人士定期監督。第 41 條要求承建商持續監督。",
        "RSE 巡完地盤，承建商仍要監督餘下工序。批准圖由 AP 按第 36 條提供，承建商按第 40 條喺現場備存。",
        [
            "admin",
            "newWorks",
            "supervision"
        ]
    ],
    [
        "離任同換人",
        "有人辭任，即時停邊部分？",
        "第 22 條分清停工範圍、接任同通知。專業人士離任亦要睇第 19 條同第 23 條。",
        "離任同新委任係兩件事。要分開記錄兩個日期。",
        "承建商離任後 7 日內按第 24 條交 BA11 畀 AP。AP 收件後再按第 38 條喺 7 日內轉交 BA。",
        [
            "admin",
            "newWorks"
        ]
    ],
    [
        "完工同雜項",
        "完工後由邊日開始計？",
        "建築工程睇第 25 條，新樓供水證明睇第 25A 條，街道工程睇第 26 條。",
        "承建商由完工日起計。工程師經手核證嗰條路，要再記低每次交表日期。",
        "BA14 先交 RSE，RSE 收到後 7 日內核證交 AP。AP 再由收到證明起計 7 日內交 BA。見第 25(3) 條。",
        [
            "admin",
            "op",
            "nbwForms"
        ]
    ]
],
    diagrams: {
      heading: "Cap. 123A 四大視覺圖解（BA 表格串連 × 法定時限 × 簽圖門檻 × 監工停工）",
      note: "撳圖上有底線嘅條文編號，可以開另一個視窗對照。",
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
        ["BA2 / BA2A–C / RR2", "Reg. 4A, 42 ／ BO §8B、§8C、§8D", "承建商（TD / AS）", "RGBC／RSC 首次申請註冊（BA2）、3 年續期（BA2A）、復名（BA2B）、申請批 TD／AS（BA2C）同紀錄聲明（RR2）。"],
        ["BA24", "Reg. 45 ／ BO §3", "AP / RSE / RGE / RI", "更改營業地址或聯絡資料之後 **14 日內**通知 BD。"],
        ["BA4", "Reg. 23, 22(1) ／ BO §4", "業主（委託人）＋專業人士確認", "通知委任 AP／RSE／RGE 兼簽名確認接受；換人時新委任要喺 **7 日內**通知 BD。"],
        ["BA5", "Reg. 18A, 29 ／ BO §14, §16", "畫圖嘅 AP / RSE / RGE", "申請批圖兼簽署製備及合規聲明（交妥先開始計 Reg. 30 嘅 60/30 日時限）。"],
        ["BA6", "Reg. 18 ／ BO §14, §16", "RSE 簽名＋AP 副署（無 RSE 樓由 AP）", "A&A 或修葺工程交 BA5 **同時**夾附嘅結構穩定性證明書。"],
        ["BA7", "Reg. 28 ／ BO §19", "業主／受聘 AP, RSE, RGE, RC", "緊急工程報備；受聘監督或施工者要喺受聘後 **48 小時內**喺表上確認接手。"],
        ["BA8 / BA8A", "Reg. 31, 32 ／ BO §14, §15", "AP", "申請開工同意用 BA8。適用嘅建築工程申請同步開工同意用 BA8A；拆樓要附機械操作員資料；**28 日**時限。"],
        ["BA9", "Reg. 34 ／ BO §20", "AP", "批咗同意後 3 個月無開工或者停工滿 3 個月失效，附原同意書申請恢復施工。"],
        ["BA10", "Reg. 20(1) ／ BO §9", "AP 通知＋RC 接受兼承諾", "開工前 **最少 7 日**交妥，報邊間承建商、幾時開工，同埋承建商守法承諾書。"],
        ["BA11", "Reg. 24 同 Reg. 38 ／ BO §9", "卸任 RC 簽交 AP → AP 轉 BD", "卸任 RC **7 日內**交 AP 核證已經做妥部分；AP 收到後 **7 日內**轉交 BD。"],
        ["BA12 / BA13", "Reg. 25, 25A ／ BO §21", "RC → (RSE/RGE) → AP", "BA12 申請 TOP，可涵蓋整幢新樓或部分新樓，亦包括新臨時建築物。BA13 申請 OP。按第 25A 條核對所需供水證明。"],
        ["BA14 / BA14C", "Reg. 25, 26 ／ BO §14", "街道工程由 RC 交 AP。其他按工程分工", "BA14 用於冇建成新樓嘅工程或街道工程。BA14C 適用於指定精簡程序嘅建築工程。"],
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
        ["承建商註冊", "BO §8、§8A、§8B、§8C、§8D、§8E、§8F（RGBC／RSC 名冊、3 年續期）", "第 4A 條（董事同 TD／AS 證明及面試）、第 42 條（基本及加代表收費）。"],
        ["專業團隊委任同替換", "BO §4（委任 AP／RSE／RGE 同病假暫代）", "第 5 條（書面利益披露）、第 19 條（遞圖離任 7 日）、第 22 條（換人同自動停工）、第 23 條（BA4／BA21）。"],
        ["承建商委任同替換", "BO §9（委任 RGBC／RSC 同持續監督）", "第 20(1) 條（開工前 ≥7 日交 BA10）、第 22 條（自動停工）、第 24 條＋第 38 條（BA11 7+7 日）。"],
        ["入則同批圖時限", "BO §14(1)(a)、§15、§16、§17", "第 8–15 條（訂明圖則、Reg. 12 簽圖權責、比例同著色）、第 18 條（BA6）、第 18A 條（BA5）、第 29–30 條（60／30 日）。"],
        ["開工同意同地盤監工", "BO §14(1)(b)、§14A、§15、§39A", "第 20(2) 條同第 20(3) 條（TCP）、第 31–33 條（BA8/8A 28 日）、第 36–41 條（定期 vs 持續監督、留紀錄 12 個月）。"],
        ["停工復工同緊急工程", "BO §19（緊急工程）、BO §20（停工 3 個月）", "第 28 條（48 小時交 BA7 確認接手）、第 34 條（BA9 恢復同意批註）。"],
        ["完工、供水同入伙", "BO §21（OP／TOP、14／60 日、供水同表現檢討）", "第 25 條（7/7/14 日完工鏈同拆樓 BA14A）、第 25A 條（供水證 10 日）、第 26 條（街道 BA14）、第 39 條（$2,420 巡查費）、第 46 條（竣工新圖）。"],
        ["改用途同小型工程分界", "BO §14AA（小型工程）、BO §25（改用途）", "第 47 條（BA15 附 1:500 區劃圖）、第 48 條（Cap. 123A 唔適用於簡化小型工程，改歸 Cap. 123N）。"]
      ],
      note: "上面所有 BO 條號同 Cap. 123A 規例都可以喺上面目錄或者各個小節直接撳開彈窗對照睇。",
      ref: "admin"
    },

    extraTitle: "Cap. 123A 面試最常追問",
    extras: [
      ["點解成日將「BA5、BA6、BA8、BA10、BA14」串埋一齊講？各自對應邊條？", "委任用 BA4，見第 23 條。入則用 BA5，見第 18A 條同第 29 條。修葺、改動或加建再睇第 18 條嘅 BA6。開工同意用 BA8，實際開工通知用 BA10。完工按第 25 條揀表格。"],
      ["AP 可唔可以自己簽晒成間細屋嘅結構同地基圖則（唔請 RSE）？", "先核對第 12(4) 條全部五項。即使全部符合，第 12(3) 條只適用於指定地基同結構文件。第 12(5) 條指定岩土文件仍由 RGE 簽。"],
      ["AP／RSE／RGE 嘅「定期監督」同承建商嘅「持續監督」喺法例點分？", "第 37 條要求 AP、RSE、RGE 定期監督同檢查。第 41 條要求承建商持續監督。例如顧問檢查完鋼筋離場，承建商仍要監督落石屎。"],
      ["攞咗 BA5 批圖同 BA8 開工紙之後，過幾個月先交 BA10 開工得唔得？會唔會過期？", "先按 BO §20 核對開工同意仲有效嗎。需要續期就睇第 34 條同 BA9。實際開工前至少 7 日，仍要按第 20 條交 BA10。"],
      ["地盤做緊樓宇工程期間，RSE 或者承建商突然辭職唔做，現場要點做？", "按第 22(2) 條即停相關工程。委任接手人，並按第 22(1) 條通知 BA。承建商離任要另按第 24 條交 BA11。"],
      ["做小型工程使唔使跟 Cap. 123A 交 BA10 同留監工紀錄 12 個月？", "按 BO §14AA 簡化規定展開嘅小型工程，第 48 條排除呢套規例。仍要檢查 Cap. 123N 適用嘅程序同紀錄要求。"]
    ],

    cases: [
      [
        "案例 1｜A&A 加個鋼結構夾層，AP 話唔使過 10 米高自己簽 BA5 同結構圖就得，唔使請 RSE？",
        "一幢 18 層高工業大廈業主想喺 3 樓加一個高 3.5 米、跨度 4 米嘅鋼結構夾層平台，鋼柱直接搭落現有 3 樓主力樑同樓板。AP 話工程細過 10 米高又唔過 6 米跨度，可以跟 Cap. 123A 第 12(4) 條自己簽結構圖同 BA6。身為 BD 結構工程師應點決定？",
        [
          "接納 AP 講法，因為高度 ≤10m、跨度 ≤6m 又用鋼材起",
          "唔接納。鋼柱由原有樑板承托，已經過唔到擴展基腳嗰項。",
          "叫業主改交 MW05 當第 III 級小型工程免批圖"
        ],
        1,
        "按第 12(4)(d) 條，平台由原有樑板承托，用唔到第 12(3) 條嘅 AP 簽圖安排。第 12(4)(e) 條另睇有冇改動原有構件。荷載改變要評估，見第 18 條。",
        "雖然個鋼平台細過 10 米高同 6 米跨度，但佢直接承重喺大廈原本嘅石屎主結構上面，唔係獨立起喺泥地嘅矮屋，所以法例仍然要求搵註冊結構工程師計數簽圖，同埋由佢同認可人士一齊簽安全穩定證明書（BA6）。"
      ],
      [
        "案例 2｜主樓起緊上蓋期間，註冊承建商突然拆夥撤場",
        "一幢新商廈起緊主樓上蓋結構，原本嘅 RGBC 因商業糾紛突然撤出同終止受委任。現場問：(1) 而家紮鐵倒石屎可唔可以照做住先？(2) 舊承建商、AP 同業主各自要喺幾多日內交咩表格？",
        [
          "繼續照起，叫 AP 搵判頭頂住先，30 日內補交通知",
          "立即停低原承建商負責嘅工程，辦理離任、接任同通知手續。",
          "只要 RSE 仲喺度，承建商辭職唔使停工，亦唔使交任何表"
        ],
        1,
        "第 22(2) 條要求停低原承建商負責嘅工程。委任新人同通知 BA 後先符合呢款復工條件。原承建商按第 24 條交 BA11，AP 按第 38 條轉交。",
        "原本間承建商唔做嗰一刻，地盤一定要即刻停工，唔可以隨便搵其他人接手照起住先。舊承建商要喺 7 日內交 BA11 證明自己已經做妥嗰部分符合條例同安全要求，由認可人士轉交屋宇署；等業主請到新承建商並交齊 BA10 同通知屋宇署之後先准復工。"
      ],
      [
        "案例 3｜交咗 BA8 申請開工同意但漏交監工計劃書，過咗 28 日可唔可以當批咗開工？",
        "一個深層地庫開挖項目批咗 ELS 同基礎圖則之後，AP 交咗 Form BA8 申請開工同意，但仲未交符合《技術備忘錄》嘅監工計劃書（SP）。到第 29 日地盤開機挖泥，AP 話 Cap. 123A 第 32(3) 條寫 28 日無覆就當作已批同意（Deemed Consent）。呢個講法啱唔啱？",
        [
          "啱，過咗 28 日自動當作批咗開工同意，無交 SP 都開得工",
          "唔可以。先核對監工計劃書是否已提交，同埋開工前通知有冇做齊。",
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
          "要等相關工程師核證，並備妥所需供水證明再交。",
          "新樓唔使交 BA13，淨係交 BA14 就入得伙"
        ],
        1,
        "第 25(1) 條講承建商交表。第 25(3) 條講 RSE 同 AP 各自收件後嘅 7 日期限。第 25A 條再按設備同水源決定要附邊份供水證明。",
        "新樓申請入伙紙（BA13）唔可以跳步：一定要等承建商交證、註冊結構工程師確認結構安全，再由認可人士夾埋水務署張永久供水證明（水紙）同消防證明一齊交齊上屋宇署，署方先會正式審批同喺 14 日內決定批唔批入伙紙。"
      ]
    ],
    refs: ["admin", "bo", "nbwForms", "professionals", "newWorks", "supervision", "op", "practice"],
    next: ["cap123c", "下一條規例：Cap. 123C（拆卸工程規例）"]
  };
})();
