// Complete study module for Cap. 123A Building (Administration) Regulations (effective 2024-06-30).
// Integrates with reg-catalog.js, boDiagramCatalog, and app.js unified provision dialogs.
(() => {
  const regId = "cap123a";
  const prefix = "123A:";
  const hkelUrl = "https://www.elegislation.gov.hk/hk/cap123A";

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
      ariaLabel: "Cap. 123A 七大階段法定表格流程：一、註冊與改地址用 BA1、BA1A、BA1B、BA2、BA2A–C、BA24；二、委任專業人士用 BA4（病假暫代用 BA21）；三、入則批圖用 BA5 連製備證明及 A&A 用 BA6 穩定性證明；四、開工同意用 BA8 或 BA8A（復工用 BA9）；五、開工前最少七日交 BA10 及監工計劃書 SP／BA20；六、中途換人承建商七日交 BA11 予 AP 轉交 BD，緊急搶修四十八小時交 BA7；七、完工交 BA12 TOP、BA13 OP 連供水證明、BA14／BA14C 非新樓或街道、BA14A／BA14B 拆卸；八、改用途 BA15 連區劃圖及變通 BA16。",
      viewBox: "0 0 720 620",
      svg: `
        <rect width="720" height="620" rx="16" fill="#f3f7f4"/>
        <g font-family="'Noto Sans HK','PingFang HK','Microsoft JhengHei',sans-serif">
          <rect x="16" y="14" width="688" height="58" rx="10" fill="#102820"/>
          <text x="360" y="39" text-anchor="middle" fill="#ffffff" font-size="18" font-weight="800">Cap. 123A 法定表格全生命週期｜一圖串連 BA1–BA24 與 SP</text>
          <text x="360" y="59" text-anchor="middle" fill="#cde3d6" font-size="12.5">按《建築物（管理）規例》Part 2 至 Part 7 · 另除外按第 48 條交由 Cap. 123N 處理之簡化小型工程</text>

          <!-- Row 1: Stage 1 & 2 -->
          <rect x="16" y="88" width="332" height="106" rx="10" fill="#e8f3ee" stroke="#2f7058" stroke-width="1.8"/>
          <rect x="28" y="98" width="96" height="22" rx="6" fill="#175b47"/>
          <text x="76" y="113" text-anchor="middle" fill="#fff" font-size="11.5" font-weight="700">① 資格與委任</text>
          <text x="134" y="114" fill="#12382c" font-size="13.5" font-weight="800">名冊註冊（Reg. 3–4A）及委任團隊</text>
          <text x="28" y="138" fill="#1f3b31" font-size="12.5" font-weight="700">BA1 / BA1A / BA1B｜AP/RSE/RGE/RI 入冊·續期·復名</text>
          <text x="28" y="158" fill="#1f3b31" font-size="12.5" font-weight="700">BA2 / BA2A–C｜RGBC/RSC 入冊（Reg. 4A）· BA24 改地址(14日)</text>
          <text x="28" y="178" fill="#175b47" font-size="12.5" font-weight="800">BA4（Reg. 23）｜業主委任 AP/RSE/RGE ＋ 接受確認</text>

          <path d="M348 141 H370" stroke="#426356" stroke-width="2.5" fill="none"/>
          <polygon points="372,141 364,136 364,146" fill="#426356"/>

          <rect x="372" y="88" width="332" height="106" rx="10" fill="#eaf2fb" stroke="#35689b" stroke-width="1.8"/>
          <rect x="384" y="98" width="96" height="22" rx="6" fill="#215387"/>
          <text x="432" y="113" text-anchor="middle" fill="#fff" font-size="11.5" font-weight="700">② 入則與批圖</text>
          <text x="490" y="114" fill="#17385c" font-size="13.5" font-weight="800">製備圖則與簽署（Reg. 8–18A, 29–30）</text>
          <text x="384" y="138" fill="#1b3a5c" font-size="12.5" font-weight="700">BA5｜批圖申請 ＋ Reg. 18A 製備圖則合規證明</text>
          <text x="384" y="158" fill="#1b3a5c" font-size="12.5" font-weight="700">BA6（Reg. 18）｜A&amp;A 穩定性證明（RSE 簽＋AP 副署）</text>
          <text x="384" y="178" fill="#215387" font-size="12" font-weight="700">時限：首次／大改 60 日 · 一般重交 30 日（Reg. 30(3)）</text>

          <!-- Down arrow -->
          <path d="M538 194 V212 H182 V224" stroke="#426356" stroke-width="2.5" fill="none"/>
          <polygon points="182,226 177,218 187,218" fill="#426356"/>

          <!-- Row 2: Stage 3 & 4 -->
          <rect x="16" y="226" width="332" height="114" rx="10" fill="#fdf6e6" stroke="#b37819" stroke-width="1.8"/>
          <rect x="28" y="236" width="96" height="22" rx="6" fill="#9c620a"/>
          <text x="76" y="251" text-anchor="middle" fill="#fff" font-size="11.5" font-weight="700">③ 開工前把關</text>
          <text x="134" y="252" fill="#593706" font-size="13.5" font-weight="800">同意開工與開工通知（Reg. 20, 31–32）</text>
          <text x="28" y="276" fill="#5c3a08" font-size="12.5" font-weight="700">BA8 / BA8A｜申請開工同意（Reg. 31–32｜28 日時限）</text>
          <text x="28" y="296" fill="#5c3a08" font-size="12.5" font-weight="700">BA10（Reg. 20(1)）｜開工前 ≥7 日：AP 報承建商承諾</text>
          <text x="28" y="316" fill="#824d07" font-size="12" font-weight="700">SP / SPA / BA20（Reg. 20(2)-(3)）｜開工前 ≥7 日交 TCP</text>
          <text x="28" y="332" fill="#824d07" font-size="11.5">※ 未交所需監工計劃書不得視為同意（BO §14A）</text>

          <path d="M348 283 H370" stroke="#426356" stroke-width="2.5" fill="none"/>
          <polygon points="372,283 364,278 364,288" fill="#426356"/>

          <rect x="372" y="226" width="332" height="114" rx="10" fill="#fceeee" stroke="#b3443c" stroke-width="1.8"/>
          <rect x="384" y="236" width="96" height="22" rx="6" fill="#9c2b24"/>
          <text x="432" y="251" text-anchor="middle" fill="#fff" font-size="11.5" font-weight="700">④ 施工異動應變</text>
          <text x="490" y="252" fill="#631b16" font-size="13.5" font-weight="800">監督、停工換人與緊急（Reg. 22–28, 33–41）</text>
          <text x="384" y="276" fill="#631b16" font-size="12.5" font-weight="700">BA11（Reg. 24 &amp; 38）｜卸任 RC 7 日交 AP→AP 7 日轉 BD</text>
          <text x="384" y="296" fill="#631b16" font-size="12.5" font-weight="700">BA21（Reg. 23(2)）｜病假／離港 7 日內提名暫代</text>
          <text x="384" y="316" fill="#631b16" font-size="12.5" font-weight="700">BA9（Reg. 34｜停工 3 月復工） · BA7（Reg. 28｜48h 急修）</text>
          <text x="384" y="332" fill="#7c201b" font-size="11.5">※ Reg. 22(2)：AP/RSE/RGE/RC 離任即自動停相關工程</text>

          <!-- Down arrow -->
          <path d="M538 340 V358 H360 V370" stroke="#426356" stroke-width="2.5" fill="none"/>
          <polygon points="360,372 355,364 365,364" fill="#426356"/>

          <!-- Row 3: Stage 5 Completion (Full width) -->
          <rect x="16" y="372" width="688" height="132" rx="10" fill="#f3eefb" stroke="#6a489c" stroke-width="1.8"/>
          <rect x="28" y="382" width="110" height="22" rx="6" fill="#523082"/>
          <text x="83" y="397" text-anchor="middle" fill="#fff" font-size="11.5" font-weight="700">⑤ 完工核證鏈</text>
          <text x="148" y="398" fill="#321857" font-size="14" font-weight="800">Reg. 25, 25A &amp; 26｜RC（7 日）→ RSE/RGE（7 日）→ AP（7/14 日）→ BD</text>

          <rect x="28" y="414" width="214" height="78" rx="8" fill="#ffffff" stroke="#c3b1e2"/>
          <text x="38" y="434" fill="#462275" font-size="13" font-weight="800">新建築物（OP / TOP）</text>
          <text x="38" y="454" fill="#2d1d47" font-size="12" font-weight="700">BA13（OP） / BA12（TOP）</text>
          <text x="38" y="472" fill="#4a3869" font-size="11.5">須附 Reg. 25A 供水證明</text>
          <text x="38" y="486" fill="#4a3869" font-size="11.5">（水務監督 10 日內發出）</text>

          <rect x="253" y="414" width="214" height="78" rx="8" fill="#ffffff" stroke="#c3b1e2"/>
          <text x="263" y="434" fill="#462275" font-size="13" font-weight="800">非新樓 A&amp;A / 街道工程</text>
          <text x="263" y="454" fill="#2d1d47" font-size="12" font-weight="700">BA14 / BA14C（精簡）</text>
          <text x="263" y="472" fill="#4a3869" font-size="11.5">RC 7 日交核證；AP 14 日交 BD</text>
          <text x="263" y="486" fill="#4a3869" font-size="11.5">（或收 RSE/RGE 後 7 日）</text>

          <rect x="478" y="414" width="214" height="78" rx="8" fill="#ffffff" stroke="#c3b1e2"/>
          <text x="488" y="434" fill="#462275" font-size="13" font-weight="800">拆卸工程（Reg. 25(4)）</text>
          <text x="488" y="454" fill="#2d1d47" font-size="12" font-weight="700">BA14A / BA14B（精簡）</text>
          <text x="488" y="472" fill="#4a3869" font-size="11.5">AP/RSE/RGE 14 日內交 BD</text>
          <text x="488" y="486" fill="#4a3869" font-size="11.5">核證剩餘結構及鄰地街道安全</text>

          <!-- Row 4: Stage 6 Other & Records -->
          <rect x="16" y="518" width="688" height="86" rx="10" fill="#ffffff" stroke="#a6bab0" stroke-width="1.5"/>
          <text x="30" y="542" fill="#175b47" font-size="13.5" font-weight="800">⑥ 完工後備存與專項表格（Part 5 &amp; Part 7）</text>
          <text x="30" y="564" fill="#223b32" font-size="12.5" font-weight="700">• Reg. 41(6)：RC 交最終階段完工證明後保留監工紀錄 ≥12 個月　• Reg. 46：多輪修訂後 BA 可索竣工新圖</text>
          <text x="30" y="586" fill="#223b32" font-size="12.5" font-weight="700">• BA15（Reg. 47）：改用途前 1 月通知＋1:500 區劃圖　• BA16：§42 變通申請　• BA17–19：臨時建築／棚架／圍板　• BA22–23：地下水／油缸</text>
        </g>`,
      note: "本圖根據《建築物（管理）規例》（Cap. 123A）及屋宇署現行指明表格清單編製。按第 48 條，循第 14AA 條簡化規定開展之小型工程不適用 Cap. 123A，改交 MW01–MW05（見 <a href=\"#cap123n\">Cap. 123N 專頁</a>）。"
    }],

    "reg123a-statutory-clocks": [{
      caption: "Cap. 123A 法定時限總尺｜由 48 小時到 12 個月（BD 面試數字題精準對照）",
      ariaLabel: "Cap. 123A 九大法定時限：四十八小時急修交 BA7；七日前開工通知 BA10 及 TCP；七日內報離任停工換人、BA11 交 AP 再轉 BD、RC 交完工證、RSE 或 RGE 轉交 AP、AP 收後轉 BD；十日水務監督發供水證；十四日建築或街道或拆卸完工證直接交 BD 及專業人士 RC 報改地址 BA24；二十八日開工同意及改圖視為批出；三十日一般重交批圖或通知重大修訂；六十日首次或重大修訂批圖視為批准；三個月停工同意自動撤銷；十二個月 RC 保留地盤監工紀錄。",
      viewBox: "0 0 720 490",
      svg: `
        <rect width="720" height="490" rx="16" fill="#f2f6f8"/>
        <g font-family="'Noto Sans HK','PingFang HK','Microsoft JhengHei',sans-serif">
          <rect x="16" y="14" width="688" height="52" rx="10" fill="#18364e"/>
          <text x="360" y="38" text-anchor="middle" fill="#ffffff" font-size="18" font-weight="800">Cap. 123A 關鍵法定時限一覽尺（連 BO §15／§20 連動）</text>
          <text x="360" y="56" text-anchor="middle" fill="#c8dceb" font-size="12">緊記「邊個出發」、「向邊個交」同「起計點」：開工前 vs 事件後 vs 接獲後</text>

          <!-- Timeline blocks -->
          <!-- 48h -->
          <rect x="16" y="80" width="688" height="40" rx="8" fill="#fdecec" stroke="#c04740"/>
          <rect x="24" y="87" width="88" height="26" rx="6" fill="#a82c25"/>
          <text x="68" y="105" text-anchor="middle" fill="#fff" font-size="13" font-weight="800">48 小時內</text>
          <text x="124" y="105" fill="#5e1b17" font-size="13" font-weight="700">Reg. 28｜緊急工程（BO §19）受聘 AP / RSE / RGE / RC 須以 BA7 核證受聘</text>

          <!-- >= 7 days before -->
          <rect x="16" y="128" width="688" height="40" rx="8" fill="#fef4df" stroke="#c2841d"/>
          <rect x="24" y="135" width="88" height="26" rx="6" fill="#a1650a"/>
          <text x="68" y="153" text-anchor="middle" fill="#fff" font-size="13" font-weight="800">開工 ≥7 日前</text>
          <text x="124" y="153" fill="#5c3804" font-size="13" font-weight="700">Reg. 20(1)-(3)｜AP 交 BA10（委任 RC＋開工日＋承諾）＋ 專業方及 RC 呈報 TCP 資料</text>

          <!-- within 7 days -->
          <rect x="16" y="176" width="688" height="64" rx="8" fill="#eaf5ef" stroke="#2c7559"/>
          <rect x="24" y="195" width="88" height="26" rx="6" fill="#175b47"/>
          <text x="68" y="213" text-anchor="middle" fill="#fff" font-size="13" font-weight="800">7 日內</text>
          <text x="124" y="197" fill="#12382c" font-size="12.5" font-weight="700">• 離任／換人／暫代：Reg. 19 遞圖離任 · Reg. 22 委新人/換 TCP/拆樓機手 · Reg. 23(1)-(2) BA21 · Reg. 24→38 BA11</text>
          <text x="124" y="217" fill="#12382c" font-size="12.5" font-weight="700">• 完工連鎖（Reg. 25(1),(3) &amp; 26(1)）：RC 完工 7 日內交證予 AP/RSE/RGE</text>
          <text x="124" y="233" fill="#175b47" font-size="12" font-weight="700">  → RSE/RGE 收後 7 日內核證安全交 AP → AP 收後 7 日內呈交 BD</text>

          <!-- 10 days & 14 days -->
          <rect x="16" y="248" width="336" height="52" rx="8" fill="#e9f2fb" stroke="#3a72a8"/>
          <rect x="24" y="261" width="76" height="26" rx="6" fill="#215387"/>
          <text x="62" y="279" text-anchor="middle" fill="#fff" font-size="13" font-weight="800">10 日內</text>
          <text x="110" y="270" fill="#183b61" font-size="12.5" font-weight="700">Reg. 25A(3)｜水務監督收書面申請</text>
          <text x="110" y="289" fill="#183b61" font-size="12" font-weight="700">後須發出永久供水證明書</text>

          <rect x="368" y="248" width="336" height="52" rx="8" fill="#e9f2fb" stroke="#3a72a8"/>
          <rect x="376" y="261" width="76" height="26" rx="6" fill="#215387"/>
          <text x="414" y="279" text-anchor="middle" fill="#fff" font-size="13" font-weight="800">14 日內</text>
          <text x="462" y="270" fill="#183b61" font-size="12.5" font-weight="700">Reg. 25(2),(4) &amp; 26(2)｜AP/RSE/RGE 完工交表</text>
          <text x="462" y="289" fill="#183b61" font-size="12" font-weight="700">Reg. 45｜改營業地址交 BA24</text>

          <!-- 28 days & 30 days -->
          <rect x="16" y="308" width="336" height="54" rx="8" fill="#f3eefb" stroke="#6d4b9c"/>
          <rect x="24" y="322" width="76" height="26" rx="6" fill="#523082"/>
          <text x="62" y="340" text-anchor="middle" fill="#fff" font-size="13" font-weight="800">28 日</text>
          <text x="110" y="330" fill="#321857" font-size="12.5" font-weight="700">Reg. 32(3) &amp; 33(2)｜開工同意及</text>
          <text x="110" y="349" fill="#321857" font-size="12" font-weight="700">改圖加建視為同意（受 §14A 監工計劃限）</text>

          <rect x="368" y="308" width="336" height="54" rx="8" fill="#f3eefb" stroke="#6d4b9c"/>
          <rect x="376" y="322" width="76" height="26" rx="6" fill="#523082"/>
          <text x="414" y="340" text-anchor="middle" fill="#fff" font-size="13" font-weight="800">30 日</text>
          <text x="462" y="330" fill="#321857" font-size="12.5" font-weight="700">Reg. 30(3)(c) &amp; (4)｜一般重交圖則視為批</text>
          <text x="462" y="349" fill="#321857" font-size="12" font-weight="700">；BA 認定屬重大修訂須 30 日內通知</text>

          <!-- 60 days -->
          <rect x="16" y="370" width="688" height="44" rx="8" fill="#fff0e3" stroke="#bf6422"/>
          <rect x="24" y="379" width="88" height="26" rx="6" fill="#a14811"/>
          <text x="68" y="397" text-anchor="middle" fill="#fff" font-size="13" font-weight="800">60 日</text>
          <text x="124" y="397" fill="#5e2a07" font-size="13" font-weight="700">Reg. 30(3)(a)–(b)｜首次入則或重大修訂圖則，無書面拒絕時視為批准（BO §15）</text>

          <!-- 3 months & 12 months -->
          <rect x="16" y="422" width="336" height="52" rx="8" fill="#edf2f5" stroke="#536b7d"/>
          <rect x="24" y="435" width="76" height="26" rx="6" fill="#334c5e"/>
          <text x="62" y="453" text-anchor="middle" fill="#fff" font-size="12.5" font-weight="800">3 個月</text>
          <text x="110" y="444" fill="#1e3240" font-size="12.5" font-weight="700">BO §20 ＋ Reg. 34｜獲同意後無開工</text>
          <text x="110" y="462" fill="#1e3240" font-size="12">或停工 3 個月視為撤銷（BA9 續期）</text>

          <rect x="368" y="422" width="336" height="52" rx="8" fill="#edf2f5" stroke="#536b7d"/>
          <rect x="376" y="435" width="76" height="26" rx="6" fill="#334c5e"/>
          <text x="414" y="453" text-anchor="middle" fill="#fff" font-size="12.5" font-weight="800">≥12 個月</text>
          <text x="462" y="444" fill="#1e3240" font-size="12.5" font-weight="700">Reg. 41(6)｜RC 提交最終完工證明後</text>
          <text x="462" y="462" fill="#1e3240" font-size="12">仍須在地盤以外保留監工紀錄供查閱</text>
        </g>`,
      note: "提示：Reg. 30(3) 嘅 60/30 日同 Reg. 32(3) 嘅 28 日係配 BO §15 運作；但如未按 BO §14A 交監工計劃書，即使過咗 28 日都<strong>唔可以</strong>當作已獲開工同意。"
    }],

    "reg123a-reg12-signing-matrix": [{
      caption: "Reg. 12 簽圖權責矩陣｜AP vs RSE vs RGE（加 Reg. 12(4) 簡易結構 5 大門檻）",
      ariaLabel: "Cap. 123A 第 12 條簽圖權責分為三欄：AP 簽一般圖則及符合 Reg. 12(4) 全部五項條件之簡易結構圖與計算；RSE 簽一般地基圖、結構詳圖與結構計算（Reg. 8(1)(d)、8(1)(i) 及 9(f)），簽名視作承擔全部責任；RGE 簽全部岩土圖則、評估、地基報告及地下勘測報告（Reg. 8(1)(b)(iv)、(ba)、(bb)、(bc)、(d)、(l)、(3) 及 (4)(c)），亦無簡易結構豁免。",
      viewBox: "0 0 720 470",
      svg: `
        <rect width="720" height="470" rx="16" fill="#f4f6f9"/>
        <g font-family="'Noto Sans HK','PingFang HK','Microsoft JhengHei',sans-serif">
          <rect x="16" y="14" width="688" height="52" rx="10" fill="#1b3a5c"/>
          <text x="360" y="37" text-anchor="middle" fill="#ffffff" font-size="17.5" font-weight="800">Cap. 123A Reg. 12｜圖則邊個製備同簽名？（簽名＝法定承擔全部責任）</text>
          <text x="360" y="56" text-anchor="middle" fill="#cce0f5" font-size="12">Reg. 12(1) 原則：AP 總領 → Reg. 12(2) 結構歸 RSE（Reg. 12(3)-(4) 例外）→ Reg. 12(5) 岩土歸 RGE</text>

          <!-- Three columns -->
          <rect x="16" y="80" width="218" height="196" rx="10" fill="#e8f3ee" stroke="#2c7358" stroke-width="1.8"/>
          <rect x="28" y="92" width="194" height="28" rx="6" fill="#175b47"/>
          <text x="125" y="111" text-anchor="middle" fill="#fff" font-size="13.5" font-weight="800">AP（認可人士）</text>
          <text x="28" y="140" fill="#12382c" font-size="12.5" font-weight="700">• 一般建築圖則 GBP（Reg. 12(1)）</text>
          <text x="28" y="160" fill="#12382c" font-size="12.5" font-weight="700">• 平面、立面、剖面、排水及</text>
          <text x="38" y="177" fill="#12382c" font-size="12">  街道工程一般圖則（Reg. 9）</text>
          <text x="28" y="198" fill="#12382c" font-size="12.5" font-weight="700">• Reg. 12(3)-(4) 簡易結構</text>
          <text x="38" y="215" fill="#175b47" font-size="12" font-weight="700">  必須全中下方 5 項門檻</text>
          <text x="28" y="236" fill="#12382c" font-size="12.5" font-weight="700">• BA6 穩定性證明（原 RSE 樓須</text>
          <text x="38" y="253" fill="#12382c" font-size="12">  RSE 簽 ＋ AP 副署，Reg. 18(2)）</text>

          <rect x="251" y="80" width="218" height="196" rx="10" fill="#eaf2fb" stroke="#2f6699" stroke-width="1.8"/>
          <rect x="263" y="92" width="194" height="28" rx="6" fill="#215387"/>
          <text x="360" y="111" text-anchor="middle" fill="#fff" font-size="13.5" font-weight="800">RSE（註冊結構工程師）</text>
          <text x="263" y="140" fill="#18385c" font-size="12.5" font-weight="700">Reg. 12(2) 強制由 RSE 簽：</text>
          <text x="263" y="162" fill="#18385c" font-size="12.5" font-weight="700">• Reg. 8(1)(d)：基礎圖則</text>
          <text x="263" y="182" fill="#18385c" font-size="12.5" font-weight="700">• Reg. 8(1)(i)：結構詳圖及計算書</text>
          <text x="263" y="202" fill="#18385c" font-size="12.5" font-weight="700">• Reg. 9(f)：街道基礎及結構圖</text>
          <text x="263" y="226" fill="#215387" font-size="12" font-weight="700">※ 超出 Reg. 12(4) 任何一項</text>
          <text x="263" y="244" fill="#215387" font-size="12" font-weight="700">   或改動 RSE 原設計構件 →</text>
          <text x="263" y="262" fill="#9c2b24" font-size="12.5" font-weight="800">   必委 RSE（BO §4(1)(b)）</text>

          <rect x="486" y="80" width="218" height="196" rx="10" fill="#fef5e7" stroke="#b5771b" stroke-width="1.8"/>
          <rect x="498" y="92" width="194" height="28" rx="6" fill="#9c620a"/>
          <text x="595" y="111" text-anchor="middle" fill="#fff" font-size="13.5" font-weight="800">RGE（註冊岩土工程師）</text>
          <text x="498" y="140" fill="#5c3804" font-size="12.5" font-weight="700">Reg. 12(5) 強制由 RGE 簽：</text>
          <text x="498" y="161" fill="#5c3804" font-size="12" font-weight="700">• Reg. 8(1)(b)(iv) 井深度及構造</text>
          <text x="498" y="179" fill="#5c3804" font-size="12" font-weight="700">• Reg. 8(1)(ba) 岩土評估</text>
          <text x="498" y="197" fill="#5c3804" font-size="12" font-weight="700">• Reg. 8(1)(bb)/(bc) 地盤平整及 ELS</text>
          <text x="498" y="215" fill="#5c3804" font-size="12" font-weight="700">• Reg. 8(1)(d)/(l) 第2/4區及 GI 報告</text>
          <text x="498" y="233" fill="#5c3804" font-size="12" font-weight="700">• Reg. 8(3),(4)(c) 拆樓岩土穩定報告</text>
          <text x="498" y="257" fill="#9c2b24" font-size="12" font-weight="800">※ Reg. 12(5) 冇簡易結構豁免！</text>

          <!-- Bottom box: 5 gates of Reg 12(4) -->
          <rect x="16" y="290" width="688" height="164" rx="12" fill="#ffffff" stroke="#2c7358" stroke-width="2"/>
          <rect x="28" y="302" width="664" height="28" rx="6" fill="#e0f0e6"/>
          <text x="360" y="321" text-anchor="middle" fill="#12382c" font-size="13.5" font-weight="800">Reg. 12(4) 容許 AP 自行簽署結構及基礎圖則（免委 RSE）的「五項必齊條件」</text>

          <g font-size="12" font-weight="700" fill="#173328">
            <rect x="28" y="342" width="124" height="96" rx="8" fill="#f6faf7" stroke="#a6c4b5"/>
            <text x="90" y="364" text-anchor="middle" fill="#175b47" font-size="14" font-weight="800">① 高度</text>
            <text x="90" y="390" text-anchor="middle" font-size="16" font-weight="800" fill="#102820">≤ 10 m</text>
            <text x="90" y="416" text-anchor="middle" fill="#466156" font-size="11">建造物高度不超</text>
            <text x="90" y="430" text-anchor="middle" fill="#466156" font-size="11">過 10 米（(4)(a)）</text>

            <rect x="163" y="342" width="124" height="96" rx="8" fill="#f6faf7" stroke="#a6c4b5"/>
            <text x="225" y="364" text-anchor="middle" fill="#175b47" font-size="14" font-weight="800">② 跨度</text>
            <text x="225" y="390" text-anchor="middle" font-size="16" font-weight="800" fill="#102820">≤ 6 m</text>
            <text x="225" y="416" text-anchor="middle" fill="#466156" font-size="11">任何結構構件跨</text>
            <text x="225" y="430" text-anchor="middle" fill="#466156" font-size="11">度不超 6 米（(4)(b)）</text>

            <rect x="298" y="342" width="124" height="96" rx="8" fill="#f6faf7" stroke="#a6c4b5"/>
            <text x="360" y="364" text-anchor="middle" fill="#175b47" font-size="14" font-weight="800">③ 五類物料</text>
            <text x="360" y="388" text-anchor="middle" font-size="12.5" font-weight="800" fill="#102820">木／磚石／鋼／</text>
            <text x="360" y="405" text-anchor="middle" font-size="12.5" font-weight="800" fill="#102820">素或鋼筋混凝土</text>
            <text x="360" y="428" text-anchor="middle" fill="#466156" font-size="11">不包預應力／玻璃</text>

            <rect x="433" y="342" width="124" height="96" rx="8" fill="#f6faf7" stroke="#a6c4b5"/>
            <text x="495" y="364" text-anchor="middle" fill="#175b47" font-size="14" font-weight="800">④ 基礎類型</text>
            <text x="495" y="386" text-anchor="middle" font-size="12.5" font-weight="800" fill="#102820">擴展基腳</text>
            <text x="495" y="403" text-anchor="middle" font-size="12" font-weight="800" fill="#102820">≤ 300 kPa · ≤ 2 m</text>
            <text x="495" y="424" text-anchor="middle" fill="#466156" font-size="11">不可以是樁基或深</text>
            <text x="495" y="436" text-anchor="middle" fill="#466156" font-size="11">過現有地面 2 米</text>

            <rect x="568" y="342" width="124" height="96" rx="8" fill="#fdecec" stroke="#c88782"/>
            <text x="630" y="364" text-anchor="middle" fill="#9c2b24" font-size="14" font-weight="800">⑤ 無改 RSE 構件</text>
            <text x="630" y="388" text-anchor="middle" font-size="12.5" font-weight="800" fill="#631b16">不得改動現有</text>
            <text x="630" y="405" text-anchor="middle" font-size="12.5" font-weight="800" fill="#631b16">RSE 設計構件</text>
            <text x="630" y="428" text-anchor="middle" fill="#7a2520" font-size="11">喺石屎大廈開孔或</text>
            <text x="630" y="440" text-anchor="middle" fill="#7a2520" font-size="11">接駁主樑即失效</text>
          </g>
        </g>`,
      note: "面試必考陷阱：就算一層高、跨度得 3 米，只要係<strong>掛接落現有由 RSE 設計嘅樓宇主結構樑柱／樓板</strong>（唔符第 (4)(e) 段），或者用玻璃結構／打樁／地基承壓 > 300 kPa，AP 就唔可以用 Reg. 12(3) 自簽，必須另委 RSE！"
    }],

    "reg123a-part5-supervision-handover": [{
      caption: "Part 5 監工分工 × Reg. 22 離任自動停工機制（SE 面試必問責任鏈）",
      ariaLabel: "左欄比較 Reg. 37 AP、RSE、RGE 定期監督及適任技術人員，同右欄 Reg. 40 及 41 註冊承建商地盤存圖、持續監督、TCP 及保留紀錄十二個月；下方顯示 Reg. 22(2)、(5) 及 (6) 一旦 AP、RSE、RGE、RC 或 TCP 離任時哪一部分工程必須立即停止直至委任新人並通知監督。",
      viewBox: "0 0 720 460",
      svg: `
        <rect width="720" height="460" rx="16" fill="#f2f6f4"/>
        <g font-family="'Noto Sans HK','PingFang HK','Microsoft JhengHei',sans-serif">
          <rect x="16" y="14" width="688" height="48" rx="10" fill="#102820"/>
          <text x="360" y="36" text-anchor="middle" fill="#fff" font-size="17.5" font-weight="800">地盤監工責任鏈（Part 5）× 離任自動停工（Reg. 22）</text>
          <text x="360" y="54" text-anchor="middle" fill="#cde3d6" font-size="12">定期監督（Periodical）≠ 持續監督（Continuous）｜誰離任，停哪一截？</text>

          <!-- Left: Professionals -->
          <rect x="16" y="76" width="336" height="196" rx="10" fill="#e8f3ee" stroke="#2c7358" stroke-width="1.8"/>
          <rect x="28" y="88" width="312" height="26" rx="6" fill="#175b47"/>
          <text x="184" y="106" text-anchor="middle" fill="#fff" font-size="13.5" font-weight="800">專業團隊：定期監督 Periodical Supervision</text>
          <text x="28" y="132" fill="#12382c" font-size="12.5" font-weight="700">• Reg. 36：AP 須向 RC 供全部蓋印批圖＋監工計劃書</text>
          <text x="28" y="152" fill="#12382c" font-size="12.5" font-weight="700">• Reg. 37(1)：AP 對整體建築／街道工程定期監督</text>
          <text x="28" y="172" fill="#12382c" font-size="12.5" font-weight="700">• Reg. 37(2)：RSE／RGE 對結構／岩土工程定期監督</text>
          <text x="28" y="192" fill="#12382c" font-size="12.5" font-weight="700">• Reg. 37(3)-(4)：各自按 SP 委 TCP（BA 可拒／撤）</text>
          <text x="28" y="212" fill="#12382c" font-size="12.5" font-weight="700">• Reg. 38：AP 收 RC 卸任 BA11 後 7 日內轉交 BD</text>
          <text x="28" y="232" fill="#9c2b24" font-size="12.5" font-weight="800">• Reg. 39：違例／錯料致額外完工巡查可罰收 $2,420</text>
          <text x="28" y="254" fill="#175b47" font-size="11.5">目的：確保工程一般符合 BO、已批圖、SP 及批條件</text>

          <!-- Right: Contractor -->
          <rect x="368" y="76" width="336" height="196" rx="10" fill="#fef5e7" stroke="#b5771b" stroke-width="1.8"/>
          <rect x="380" y="88" width="312" height="26" rx="6" fill="#9c620a"/>
          <text x="536" y="106" text-anchor="middle" fill="#fff" font-size="13.5" font-weight="800">註冊承建商：持續監督 Continuous Supervision</text>
          <text x="380" y="132" fill="#5c3804" font-size="12.5" font-weight="700">• Reg. 40：地盤長備全部已批圖及監工計劃書並出示</text>
          <text x="380" y="152" fill="#5c3804" font-size="12.5" font-weight="700">• Reg. 41(1)：施工期間給予「持續監督」（駐地盤）</text>
          <text x="380" y="172" fill="#5c3804" font-size="12.5" font-weight="700">• Reg. 41(2)-(3)：按 SP 委 TCP（BA 可拒／撤）</text>
          <text x="380" y="192" fill="#5c3804" font-size="12.5" font-weight="700">• Reg. 41(4)-(5)：備存監工活動紀錄，BD 可隨時查閱</text>
          <text x="380" y="212" fill="#824d07" font-size="12.5" font-weight="800">• Reg. 41(6)：交最終完工證明後保留紀錄 ≥12 個月</text>
          <text x="380" y="232" fill="#5c3804" font-size="12.5" font-weight="700">• Reg. 24：卸任 7 日內經 AP 交 BA11 並核證已做部分</text>
          <text x="380" y="254" fill="#824d07" font-size="11.5">目的：確保每步施工嚴格（in accordance with）合規</text>

          <!-- Bottom: Reg. 22 Automatic Stop Matrix -->
          <rect x="16" y="286" width="688" height="158" rx="12" fill="#fdecec" stroke="#b3443c" stroke-width="2"/>
          <text x="30" y="310" fill="#7c1e18" font-size="14" font-weight="800">Reg. 22(2), (5), (6) 法定自動停工機制｜一有人或 TCP 離任，唔等 BD 發 §23 停工令已須即停：</text>

          <g font-size="12" fill="#4f1612">
            <rect x="28" y="324" width="128" height="106" rx="8" fill="#fff" stroke="#d89d98"/>
            <text x="92" y="346" text-anchor="middle" font-size="13" font-weight="800" fill="#9c2b24">AP 離任</text>
            <text x="92" y="370" text-anchor="middle" font-weight="700">全部工程</text>
            <text x="92" y="388" text-anchor="middle" font-weight="700">立即停工</text>
            <text x="92" y="414" text-anchor="middle" font-size="11" fill="#6d4340">委新 AP ＋ 7 日報</text>

            <rect x="162" y="324" width="128" height="106" rx="8" fill="#fff" stroke="#d89d98"/>
            <text x="226" y="346" text-anchor="middle" font-size="13" font-weight="800" fill="#9c2b24">RSE 離任</text>
            <text x="226" y="370" text-anchor="middle" font-weight="700">任何結構工程</text>
            <text x="226" y="388" text-anchor="middle" font-weight="700">立即停工</text>
            <text x="226" y="414" text-anchor="middle" font-size="11" fill="#6d4340">上蓋飾面可另睇</text>

            <rect x="296" y="324" width="128" height="106" rx="8" fill="#fff" stroke="#d89d98"/>
            <text x="360" y="346" text-anchor="middle" font-size="13" font-weight="800" fill="#9c2b24">RGE 離任</text>
            <text x="360" y="370" text-anchor="middle" font-weight="700">任何岩土工程</text>
            <text x="360" y="388" text-anchor="middle" font-weight="700">立即停工</text>
            <text x="360" y="414" text-anchor="middle" font-size="11" fill="#6d4340">ELS / 地基 / 斜坡停</text>

            <rect x="430" y="324" width="128" height="106" rx="8" fill="#fff" stroke="#d89d98"/>
            <text x="494" y="346" text-anchor="middle" font-size="13" font-weight="800" fill="#9c2b24">RC 離任</text>
            <text x="494" y="370" text-anchor="middle" font-weight="700">其受委工程</text>
            <text x="494" y="388" text-anchor="middle" font-weight="700">立即停工</text>
            <text x="494" y="414" text-anchor="middle" font-size="11" fill="#6d4340">另交 BA11＋新 BA10</text>

            <rect x="564" y="324" width="128" height="106" rx="8" fill="#fff" stroke="#d89d98"/>
            <text x="628" y="346" text-anchor="middle" font-size="13" font-weight="800" fill="#9c2b24">TCP 離任</text>
            <text x="628" y="370" text-anchor="middle" font-weight="700">由該 TCP 監督</text>
            <text x="628" y="388" text-anchor="middle" font-weight="700">嗰部分工程即停</text>
            <text x="628" y="414" text-anchor="middle" font-size="11" fill="#6d4340">Reg. 22(5)-(6)｜補位前</text>
          </g>
        </g>`,
      note: "面試關鍵字眼：BO §4/Reg. 37 用「in general accordance with（大體符合）＋定期監督」；BO §9/Reg. 41 要求承建商「in accordance with（嚴格按照）＋持續監督」。一有人員斷層，Reg. 22 自動停工直至委任接任人並通知監督（7 日內交表）。"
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
      headings: "規例正式名稱",
      entries: [
        ["(1)", "本規例正式引稱為 Building (Administration) Regulations（《建築物（管理）規例》），屬《建築物條例》（第 123 章）第 38 條下訂立嘅附屬法例（Cap. 123A）。"]
      ],
      english: [["(1)", "These regulations may be cited as the Building (Administration) Regulations."]],
      principle: "認清《建築物（管理）規例》（Cap. 123A）嘅定位：BO 本體定「權力同大原則」，Cap. 123A 就管「入冊點審、圖則要交邊幾份、邊個簽名、幾多日內批、開工完工點交表同收幾多錢」。\n要注意本規例第 48 條：按《建築物條例》第 14AA 條簡化規定展開嘅小型工程，唔適用 Cap. 123A（改歸 Cap. 123N 管）。",
      boRefs: ["§38", "§14AA"],
      otherRegRefs: ["cap123n"]
    },
    r2: {
      part: "1",
      title: "釋義",
      enTitle: "Interpretation",
      headings: "規例專用詞彙定義",
      entries: [
        ["(1)｜bulk excavation（大型挖掘工程）", "指所有挖掘工程，但為土地勘測（Ground Investigation）、公用設施坑道、排水渠、污水渠、樁或沉箱而進行嘅挖掘工程除外。"],
        ["(1)｜geotechnical design assumption（岩土設計假定）", "指就以下 (a)–(i) 事項所作、並喺呈交屋宇署文件中用以證明任何建築物、街道或天然／經平整／人工土地有足夠安全度（Margin of Safety）嘅假設：(a) 地質狀況；(b) 地下水及地面水狀況；(c) 地盤歷史；(d) 服務設施、公用設施、排水渠及污水渠位置與性質；(e) 現有地盤平整；(f) 地盤內及毗鄰／附近現有樓宇基礎；(g) 物料剪切強度（Shear Strength）；(h) 擬議工程影響；(i) 其他岩土事宜。"],
        ["(1)｜hard copy form（印本形式）", "2021 年為配合電子呈交（ESH）新增：指紙張形式，或能夠喺無設備輔助下閱讀嘅相類形式。"],
        ["(1)｜site formation plans（地盤平整工程圖則）", "指在第 8 條訂明嘅地盤平整工程圖則。"],
        ["(1)｜四份專業名冊定義", "分別指按《建築物條例》第 3(1) 條備存嘅認可人士名冊、第 3(3) 條嘅結構工程師名冊、第 3(3A) 條嘅岩土工程師名冊，以及第 3(3B) 條嘅檢驗人員名冊。"],
        ["(1)｜water authority / waterworks（水務監督／水務設施）", "分別採用《水務設施條例》（第 102 章）第 2 條給予嘅涵義（銜接第 25A 條新樓供水證明）。"]
      ],
      english: [
        ["(1)｜bulk excavation", "bulk excavation (大型挖掘工程) means all excavation except excavation for ground investigation, public utility trenches, drains, sewers, piles or caissons."],
        ["(1)｜geotechnical design assumption", "geotechnical design assumption (岩土設計假定) means an assumption regarding— (a) geological conditions; (b) groundwater and surfacewater conditions; (c) site history; (d) location and nature of services, utilities, drains and sewers; (e) existing site formation; (f) foundations of existing buildings (whether on the site or adjacent or nearby); (g) shear strength of materials; (h) effect of the proposed works; and (i) any other geotechnical matters, on the basis of which the margin of safety of any building, street or natural, formed or man-made land is demonstrated to be adequate in a submission to the Building Authority."],
        ["(1)｜hard copy form", "hard copy form (印本形式) means a paper form or similar form capable of being read without the aid of any equipment."]
      ],
      principle: "SE 面試最易中伏係 Geotechnical Design Assumption（岩土設計假定）：唔單止計土質（(g) shear strength）同地下水（(b)），仲包括（(c) 地盤歷史、(d) 地下公用設施及水渠位置、(f) 鄰樓基礎及 (h) 擬議工程影響）！\n實際工程例子：開挖旁邊有百年歷史水務主喉，如果當年假定喉管無滲漏或距離遠，開挖期間發覺實際位置偏近（屬 (d) 項假定不成立），AP／RGE 就必須按第 8(1)(bc) 條預案應變，並在申請 OP 前喺表現檢討（Performance Review，BO §2(1) & §21(6)(f)）交代！",
      boRefs: ["§2", "§3", "§21"]
    },
    r3: {
      part: "2",
      title: "名列於名冊的資格",
      enTitle: "Qualification for inclusion in register",
      headings: {
        "(1)-(3)": "認可人士（AP）三類名單資格",
        "(4)-(4A)": "註冊結構工程師（RSE）與註冊岩土工程師（RGE）資格",
        "(4B)-(4E)": "註冊檢驗人員（RI）三類名單資格及免推薦途徑",
        "(6)-(10)": "香港本地實務經驗年資要求"
      },
      entries: [
        ["(1)-(3)｜AP 三類名單", "列入認可人士名冊須屬相應法定註冊專業人士並符合第 (6) 款本地經驗：(1) 建築師名單須為註冊建築師（RA）；(2) 工程師名單須為土木或結構界別註冊專業工程師（RPE Civil/Structural）；(3) 測量師名單須為註冊專業測量師（RPS）。"],
        ["(4)｜RSE 資格", "列入結構工程師名冊須：(a) 為結構界別或土木界別註冊專業工程師（土木界別須同時具有結構工程師註冊事務委員會批准嘅結構工程實務經驗）；及 (b) 符合第 (6) 款。"],
        ["(4A)｜RGE 資格", "列入岩土工程師名冊須：(a) 為岩土界別註冊專業工程師（RPE Geotechnical）；及 (b) 符合第 (6) 款。"],
        ["(4B)-(4D)｜RI 三類名單", "列入檢驗人員名冊（建築師／工程師／測量師名單）：除既有 AP 或 RSE 途徑外，亦可由相應界別註冊建築師、結構／屋宇／屋宇裝備／土木／材料（建築）界別 RPE，或建築測量（BS）／工料測量（QS）組 RPS 配合第 (8)–(10) 款修葺保養經驗入冊。"],
        ["(4E)｜RI 免 IRC 推薦途徑", "已屬相應名單嘅 AP 或 RSE 配合第 (8) 款 7 年內有香港修葺保養項目經驗（或過渡提名者），毋須經檢驗人員註冊事務委員會推薦即可入冊（配合《建築物條例》第 3(7AA) 條）。"],
        ["(6)-(7)｜AP/RSE/RGE 經驗門檻", "申請人須喺申請日前 3 年內，有一段連續 1 年（Continuous period of 1 year）委員會認為合適嘅香港本地實務經驗；第 (6) 款不適用於 RI 申請（RI 改用第 (8)–(10) 款）。"],
        ["(8)-(10)｜RI 經驗門檻", "(8) 既有 AP/RSE：申請前 7 年內曾任 AP/RSE/RA/RPE/RPS 參與香港樓宇修葺保養項目；(9) RA / 結構或屋宇 RPE / BS RPS：前 3 年內累計 ≥1 年香港建造修葺保養經驗；(10) 屋宇裝備／土木／材料 RPE 或 QS RPS：累計 ≥3 年且至少 1 年喺前 3 年內。"]
      ],
      english: [
        ["(1)-(3)", "A person shall not be included in the list of architects / engineers / surveyors in the authorized persons' register unless he is a registered architect / registered professional engineer in the civil or structural engineering discipline / registered professional surveyor and complies with paragraph (6)."],
        ["(4)", "A person shall not be included in the structural engineers' register unless he— (a) is a registered professional engineer in the structural or the civil engineering discipline, and in the latter case unless he has such practical experience in structural engineering as may be approved by the Structural Engineers Registration Committee; and (b) complies with paragraph (6)."],
        ["(4A)", "A person shall not be included in the geotechnical engineers' register unless he— (a) is a registered professional engineer in the geotechnical engineering discipline; and (b) complies with paragraph (6)."],
        ["(6)", "Subject to paragraph (7), every applicant under this regulation shall, for a continuous period of 1 year within the 3 years preceding the date of his application, have had such practical experience gained in Hong Kong as the Registration Committee considers appropriate in the case of his application."]
      ],
      principle: "第 3 條講清楚「點樣考牌入冊」同常見面試疑問：\n① 土木界別 RPE（RPE Civil）都可以考 AP（工程師名單）同 RSE，但考 RSE 仲要結構工程師註冊事務委員會批准佢嘅結構工程實務經驗。\n② AP/RSE/RGE 都要「申請前 3 年內至少連續 1 年香港實務經驗」（唔可以全靠海外經驗）；但 RI 制度（2011 年引入）睇更長嘅修葺保養經驗——如果本身係 AP/RSE，7 年內參與過一單香港修葺項目就可以免經委員會推薦直入 RI 名冊（第 (4E) 款）。\n表格連結：交 BA1 申請加入名冊、BA1A 5 年續期、BA1B 復名。",
      forms: [
        ["BA1", "申請加入 AP、RSE、RGE 或 RI 名冊", "professionals"],
        ["BA1A", "每 5 年申請保留姓名於專業名冊（續期）", "professionals"],
        ["BA1B", "除名後 2 年內申請恢復名冊登記", "professionals"]
      ],
      boRefs: ["§3", "§30D"],
      quiz: [
        ["一名土木界別註冊專業工程師（RPE Civil）想申請加入結構工程師名冊（RSE），按 Cap. 123A 第 3(4) 及 (6) 條須符合咩要求？", "須具委員會批准嘅結構工程實務經驗，且申請前 3 年內有連續 1 年適當香港實務經驗", "土木界別絕對唔可以申請 RSE，只有結構界別 RPE 先得", "只要有 1 年海外高層結構經驗就無須香港本地經驗", "第 3(4)(a) 條准許土木界別 RPE 申請，但須具委員會批准之結構工程經驗；第 (6) 款同時要求申請前 3 年內有連續 1 年香港實務經驗。", "(4)-(6)"],
        ["現有 AP 或 RSE 申請加入檢驗人員名冊（RI）時，按第 3(4E) 及 (8) 條有何特別安排？", "若申請前 7 年內有香港修葺保養項目經驗，可毋須檢驗人員註冊事務委員會推薦入冊", "任何情況下都要再考多一次專業面試", "自動免費列入 RI 名冊而無須提交 BA1 或繳費", "第 3(4E) 條配第 3(8) 條及 BO §3(7AA)(a) 免除 IRC 推薦，但仍須提交 BA1 及按第 42 條繳費。", "(4E)-(8)"]
      ]
    },
    r4: {
      part: "2",
      title: "對申請列入名冊所作的規定",
      enTitle: "Requirements upon application for inclusion in register",
      headings: "證明文件及註冊事務委員會專業面試",
      entries: [
        ["(1)", "除第 3 條免推薦嘅 RI 申請人外，申請列入 AP、RSE、RGE 或 RI 名冊嘅人必須：(a) 向註冊事務委員會出示證明符合第 3 條規定嘅文件證據；及 (b) 令委員會信納佢適合入冊，並按要求出席由委員會主持嘅專業面試（Professional Interview）。"],
        ["(1A)", "屬第 3(4B)(a)/(c)、(4C)(a)/(d) 或 (4D)(a)/(d) 條免推薦嘅 RI 申請人，須直接向建築事務監督出示證明符合第 3 條規定嘅文件證據。"],
        ["(2)", "所有專業面試須由有關註冊事務委員會進行。"]
      ],
      english: [
        ["(1)", "Every person (other than a person mentioned in regulation 3(4B)(a) or (c), (4C)(a) or (d) or (4D)(a) or (d)) applying for inclusion in the authorized persons' register, structural engineers' register, geotechnical engineers' register or inspectors' register must— (a) produce, to the Registration Committee, documentary evidence to prove compliance with the requirements of regulation 3; and (b) satisfy the Registration Committee of his suitability for inclusion in the register and, if required by the Registration Committee, attend a professional interview before the Registration Committee."]
      ],
      principle: "第 4 條落實《建築物條例》第 3(5A) 條委員會評核權力：交齊 BA1 同年資證明只是第一關，申請人還要令委員會信納適合入冊並通過專業面試（除非屬免推薦嘅 AP/RSE 轉 RI 途徑）。委員會嘅推薦意見會交畀建築事務監督作最終批核。",
      forms: [["BA1", "向有關註冊事務委員會秘書提交入冊申請（配 APP-7）", "professionals"]],
      boRefs: ["§3"]
    },
    r4A: {
      part: "2",
      title: "關於列入一般建築承建商名冊及專門承建商名冊的規定",
      enTitle: "Requirements for inclusion in registers of general building contractors and specialist contractors",
      headings: "RGBC／RSC 申請證明及董事、獲授權簽署人面試",
      entries: [
        ["(1)", "申請列入一般建築承建商（RGBC）名冊或專門承建商（RSC）名冊／分冊嘅人須：(a) 向相關承建商註冊事務委員會出示資格、經驗及能力文件證據；(b) 如申請人係法人團體（Body Corporate），出示各董事、其他高級人員及代其行事人士（如技術董事 TD、獲授權簽署人 AS）之資格、經驗及能力文件；及 (c) 令委員會信納其適合註冊。"],
        ["(2)", "如委員會要求，申請人（或法人團體之董事、高級人員及代其行事人士）須出席委員會面試。"]
      ],
      english: [
        ["(1)", "Every person making application to be included in the register of general building contractors or the register of specialist contractors shall— (a) produce to the relevant Contractors Registration Committee documentary evidence to prove that he is suitable for registration in terms of qualifications, experience and competence; (b) in the case where the applicant is a body corporate, produce documentary evidence relating to the directors, other officers and any person appointed by the applicant to act for it for the purposes of the Ordinance...; and (c) satisfy the relevant Contractors Registration Committee that he or it is suitable to be registered."]
      ],
      principle: "呢條解釋點解公司承建商註冊時唔係淨係睇公司有幾多資產或機器——根據第 4A(1)(b) 及 (2) 條，法人團體必須派出具備實戰能力嘅代表（即 Technical Director 技術董事及 Authorized Signatory 獲授權簽署人）連同董事資料接受承建商註冊事務委員會面試（配合 BO §8B）。\n表格對應：BA2 申請註冊、BA2C 申請批准新增／更換 TD 或 AS、BA2A 續期連 RR2 紀錄聲明。",
      forms: [
        ["BA2", "申請註冊一般建築承建商（RGBC）或註冊專門承建商（RSC）", "contractors"],
        ["BA2C", "申請批准技術董事（TD）或獲授權簽署人（AS）", "contractors"]
      ],
      boRefs: ["§8", "§8B"]
    },
    r5: {
      part: "2",
      title: "認可人士、註冊結構工程師或註冊岩土工程師不得沒有向委託人披露而以承建商等身分行事",
      enTitle: "Authorized person, registered structural engineer or registered geotechnical engineer not to act as contractor, etc. without disclosure to client",
      headings: "利益衝突防線（書面披露原則）",
      entries: [
        ["(1)", "任何認可人士（AP）、註冊結構工程師（RSE）或註冊岩土工程師（RGE），如果沒有先將事實以書面（in writing）向其委託人披露，不得：(a) 擔任承建商；(b) 從事建築物料買賣交易；或 (c) 直接或間接從任何建築工程或街道工程嘅承建商、分包商、建築物料或其他貨品供應商收取任何款項、佣金、利益或好處。"]
      ],
      english: [
        ["(1)", "No authorized person, registered structural engineer or registered geotechnical engineer shall act as a contractor or deal in building materials or receive any payment, commission, advantage or benefit of any kind whatsoever, either directly or indirectly, from any contractor, sub-contractor or supplier of building materials or other goods used in or in connexion with any building works or street works without disclosing the fact, in writing, to his client."]
      ],
      principle: "面試高頻題！要同 BO 第 30D(7) 條（強制驗樓 RI）同 Cap. 123A 第 5A 條一齊背清楚：\n• 一般工程（第 5 條）：AP/RSE/RGE 原則上係業主請嚟制衡承建商嘅專業監督者；但條文採用「強制書面披露」模式——只要事先書面通知業主並獲知悉，條文唔完全禁止兼任承建商或有商業關連（當然仍受防賄條例及專業操守規範）。\n• 強制驗樓（第 5A 條＋BO §30D(7)）：RI 按 BO §30D(7) **絕對禁止**兼任同樓訂明修葺承建商（就算業主同意都唔得）；至於買賣建材／收佣，第 5A 條亦要求書面披露。",
      boRefs: ["§4", "§7", "§30D"]
    },
    r5A: {
      part: "2",
      title: "註冊檢驗人員不得沒有向委託人披露而從事建築物料交易等",
      enTitle: "Registered inspector not to deal in building materials etc. without disclosure to client",
      headings: "RI 不得隱瞞建材交易或收佣",
      entries: [
        ["(1)", "註冊檢驗人員（RI）沒有先將事實以書面（in writing）向委託人披露，不得從事建築物料買賣交易，亦不得直接或間接從任何建築工程嘅承建商、分包商或建材供應商收取任何款項、佣金、利益或好處。"]
      ],
      english: [
        ["(1)", "A registered inspector must not deal in building materials or receive any payment, commission, advantage or benefit of any kind, whether directly or indirectly, from any contractor, sub-contractor or supplier of building materials or other goods used in or in connection with any building works without disclosing the fact, in writing, to the registered inspector's client."]
      ],
      principle: "點解第 5A 條標題無寫「act as contractor（擔任承建商）」，而第 5 條有寫？因為《建築物條例》第 30D(7) 條已經喺主條例直接**絕對禁止**監督強制驗樓修葺嘅 RI 兼任該項訂明修葺承建商（亦不得同承建商有指明業務關連，見 MBI5 聲明）！所以第 5A 條專補「賣料同收佣金利益」嘅書面披露禁令。",
      boRefs: ["§30D", "§7"],
      otherRegRefs: ["cap123p"]
    },
    r6: {
      part: "3",
      title: "通知、圖則等的交付",
      enTitle: "Delivery of notices, plans, etc.",
      headings: {
        "(1)": "郵寄或辦公時間遞交屋宇署",
        "(2)": "重交圖則收費與真誠誤解豁免但書"
      },
      entries: [
        ["(1)", "《建築物條例》或規例規定送交建築事務監督嘅每份通知、表格、證明書、圖則或其他文件，須以郵遞（post）或於辦公時間內親自送交其辦事處（連同經電子呈交系統 ESH 安排）。"],
        ["(2)", "如呈交批准嘅圖則或其上顯示嘅工程不符合條例或規例規定，建築事務監督可就該等圖則嘅每一次再行呈交向申請人收取訂明費用（Prescribed Fee）；但如監督信納再交圖則係出於對條例或規例規定嘅真誠誤解（bona fide misinterpretation），則唔收費。"]
      ],
      english: [
        ["(1)", "Every notice, form, certificate, plan or other document required by the Ordinance or regulations made thereunder to be sent to the Building Authority shall be sent to him by post or by delivering the same to his office during office hours."],
        ["(2)", "Where any plans submitted to the Building Authority for his approval or the building works or street works shown thereon do not comply with the provisions of the Ordinance or regulations, the Building Authority may charge the applicant the prescribed fee in respect of every further submission to the Building Authority of such plans: Provided that such fee shall not be chargeable where the Building Authority is satisfied that a further submission of any plans was occasioned by a bona fide misinterpretation of the provisions of the Ordinance or regulations."]
      ],
      principle: "睇呢條要連第 42 條收費表第 7 項一齊讀！第 6(2) 條授權 BD 可以就唔合規圖則嘅「再行呈交」收費（防止人亂交半製成品「試水溫」耗費審圖資源），但同時設「真誠誤解（bona fide misinterpretation）」豁免；而喺實務上，第 42 條第 7 項現行把根據 Reg. 6(2) 再呈交（Resubmission）嘅收費定為免費（Free），真正要大筆收費嘅係新圖則或重大修訂（Major Revision，第 7A 項）。",
      boRefs: ["§14", "§16", "§22"]
    },
    r6A: {
      part: "3",
      title: "已廢除（電子方式交付）",
      enTitle: "(Repealed L.N. 222 of 2021)",
      headings: "已由 2021 年第 222 號法律公告廢除",
      entries: [["(1)", "原文註明第 6A 條已由 2021 年第 222 號法律公告廢除（配合屋宇署電子呈交系統 ESH 分階段推行）。"]],
      english: [["(1)", "(Repealed L.N. 222 of 2021)"]],
      principle: "已廢除條文。現行透過屋宇署 Electronic Submission Hub (ESH) 呈交電子表格及圖則係按 2021 年《建築物（管理）（修訂）規例》及《電子交易條例》分三階段（2022–2024 年）實施。"
    },
    r7: {
      part: "3",
      title: "通知等的填寫及其上的簽署",
      enTitle: "Completion of notices, etc. and signature thereon",
      headings: "表格必須清楚準確填妥並妥為簽署",
      entries: [
        ["(1)", "為施行《建築物條例》及規例而訂明或指明嘅每份通知、表格、證明書或其他文件，必須清楚及準確地填寫以提供所需資料，並且須妥為簽署（Duly signed）。"]
      ],
      english: [
        ["(1)", "Every notice, form, certificate or other document prescribed or specified for the purposes of the Ordinance and regulations shall be clearly and correctly completed to supply the information required therein and shall be duly signed."]
      ],
      principle: "點解呢條短但重要？因為根據 BO §15(1) 及 §16(3)，如果申請人交嘅表格資料唔齊、填錯門牌地段、或者漏咗 AP/RSE/RC 簽名（例如 BA5、BA8、BA10），該表格就唔算妥善呈交，**60/30/28 日嘅「視為批准／同意」時鐘根本唔會開始計**，屋宇署亦可以據此拒批！",
      boRefs: ["§15", "§16", "§22"]
    },
    r8: {
      part: "3",
      title: "就建築工程訂明的圖則",
      enTitle: "Prescribed plans in respect of building works",
      headings: {
        "(1)(a)-(c)": "樓面、立面、剖面及地盤岩土評估／地盤平整／ELS 圖則",
        "(1)(d)-(g)": "基礎圖則、排水圖則、區劃圖及位置圖",
        "(1)(h)-(m)": "圖解表（SC/PR/空地）、結構詳圖與計算、伸出物、衞生設備、GI 及無障礙",
        "(2)-(4)": "拆卸工程訂明圖則及三大穩定性報告"
      },
      entries: [
        ["(1)(a)-(b)｜樓面圖、立面圖與周邊高度", "(a) 每層樓面及屋頂圖則（示明尺寸、牆厚、窗戶、便溺污水及廢水設備、貯水箱及各部分擬議用途）；(b) 所有立面圖、鄰接街道水平對比基準面及地盤水平、街道闊度，以及 (iv) 任何井之深度及構造。"],
        ["(1)(ba)-(bb)｜岩土評估與地盤平整圖（Site Formation Plan）", "(ba) 監督要求時提交岩土評估；(bb) 地盤平整圖示明斜坡及地面排水、現況測量及等高線、地下公用設施、暴雨安全措施、岩土設計假定附表（Geotechnical Design Assumptions）、施工順序、附表第 1 區大型挖掘包絡面；並須附 (A) 說明指南、(B) 地形地質水文及地盤歷史研究報告、(C) 土地勘測報告、(D) 地下水監測報告、(E) 審視報告＋設計假定＋一旦假定錯誤點變通以符合 Cap. 123Q 第 21 條（斜坡／地盤平整穩定）之應變方案，以及穩定性與岩土計算書（須編頁碼及附總目錄）。"],
        ["(1)(bc)｜挖掘與側向承托圖則（ELS Plan）", "監督要求時提交 ELS 圖則（配 PNAP APP-57），示明挖掘、側向承托、灌漿及降水工程、周邊樓宇基礎及含水喉管確實尺寸位置、岩土設計假定附表、地下施工順序及分階段步驟、樓宇及地面移動與水位壓監測（Instrumentation & Monitoring）詳情；並附 (A)–(E) 報告及應變變通方案，證明符合 Cap. 123Q 第 14 條，連同分頁編碼之支撐結構及地下水影響計算書。"],
        ["(1)(c)｜剖面圖（Sections）", "示明基礎、地盤及最低樓層水平、樓宇總高及每層淨高、窗戶及鄰接建築物樓層及屋頂水平、橫跨地盤最大坡度、最大挖掘深度、最大填土厚度以及挖泥填土總體積。"],
        ["(1)(d)｜基礎圖則（Foundation Plan）", "(i) 示明基礎尺寸及位置、完整地盤勘測報告（Site Investigation Report）及任何擬進行地基灌漿詳情；(ii) 位於附表所列地區第 2 號或第 4 號地區（Scheduled Areas No. 2 / No. 4）須額外附 (A)–(E) 完整岩土支持文件及基礎設計計算書。"],
        ["(1)(e)-(g)｜排水圖、區劃圖與位置圖", "(e) 排水圖則（渠管尺寸深度、接駁公共污水渠／明渠、隔氣彎管及通風方法）；(f) 區劃圖（Block Plan）示明本樓、緊鄰建築及街道位置；(g) 區劃圖未能清楚辨認時須附位置圖（Key Plan）。"],
        ["(1)(h)-(i)｜圖解表（Diagrammatic Plan）與結構詳圖及計算書", "(h) 全尺寸及計算之圖解表，示明符合 Cap. 123F Reg. 19–21 嘅樓高、上蓋面積（SC）、地積比率（PR）及布局，以及 Reg. 25, 27, 28 嘅空地；(i) 結構詳圖連同**一套結構計算書**（Structural Calculations）。"],
        ["(1)(j)-(m)｜街道伸出物、衞生設備、GI 與無障礙", "(j) 伸出街道或未批租政府地上空之簷篷、天橋等伸出物詳圖；(k) Cap. 123I 實用樓面面積（UFA）及便溺污水／廢水設備數量類型；(l) 附表所列地區須交土地勘測圖則（GI Plan）；(m) 適用 Cap. 123F Reg. 72 時之無障礙設施詳圖。"],
        ["(2)｜名詞援引", "本條所用「便溺污水設備（soil fitment）」及「廢水設備（waste fitment）」具 Cap. 123I 賦予嘅涵義。"],
        ["(3)-(4)｜拆卸工程訂明圖則與報告", "拆卸圖則須包括：(3)(a) 待拆樓構件、受承托斜坡及受影響鄰樓／設施狀況圖；(b) 地盤現況及等高線測量；(c) 拆卸順序、機械設備及程序；(d) 各階段向待拆樓、斜坡及鄰樓提供之臨時支撐圖；(e) 防塵網、斜柵、圍板及有蓋行人道等公眾防護；(f) 受影響構築物各階段支撐。第 (4) 款強制隨圖附：(a) 待拆樓及鄰近樓宇斜坡穩定性報告；(b) 適當支撐結構計算；(c) 證明拆卸不損害鄰近建築、街道、土地及設施安全度之穩定性報告連計算；(d) 證明機械設備運作不危及安全度之報告連計算。"]
      ],
      english: [
        ["(1)(bb) & (bc)", "a site formation plan ... and an outline of variations of the works which should be adopted if, during the carrying out of the building works, a geotechnical design assumption is revealed as being erroneous so that compliance with section 21 of the Building (Construction) Regulation (Cap. 123 sub. leg. Q) could no longer be demonstrated... / (bc) if so required by the Building Authority, an excavation and lateral support plan ... compliance with section 14 of Cap. 123Q ..."],
        ["(1)(d) & (i)", "(d) a foundation plan showing the size and position of foundations together with a full report of the site investigation work undertaken and details of any grouting work ... and (ii) in area number 2 or 4 of the scheduled areas, accompanied by supporting documentation ... design calculations for foundation works; (i) plans showing structural details, together with one set of structural calculations for the structural works;"],
        ["(3)-(4)", "Prescribed plans for demolition works (a)-(f) showing construction, survey contours, sequence/equipment, stage-by-stage supports and public precautionary measures; accompanied by stability reports and calculations demonstrating adequate margin of safety for the building, adjoining buildings, land, streets, services and use of mechanical plant."]
      ],
      principle: "第 8 條係整個 BD 審圖制度嘅「總目錄（Checklist）」！面試官問你「審一份結構／地基／ELS／拆樓 submission 要睇咩」，答得出 Reg. 8 對應條目就即刻顯出專業功底：\n• 為何 Cap. 123A 寫「compliance with section 14 / section 21 of Cap. 123Q」？呢個係 2021 年修例將舊 Cap. 123B 升級做性能為本 Cap. 123Q 後嘅直接對口：ELS 跟 Cap. 123Q §14、地盤平整跟 Cap. 123Q §21。\n• 留意第 (1)(bc)(E) 同 (1)(bb)(E) 要求「假設出錯時嘅應變變通大綱（Outline of Variations）」——施工時發現實際水位或地質同設計假定唔同，可以即時跟預案應變並納入日後 Performance Review（BO §2(1)）。\n• 第 (1)(d)(ii) 條點解特別針對附表第 2 區（半山）及第 4 區（馬鞍山）？因為該兩區有複雜溶洞／大理岩或半山岩土風險！",
      forms: [
        ["BA5", "連同 Reg. 8 訂明圖則及計算書申請批圖（配 APP-57 / APP-53）", "works"]
      ],
      boRefs: ["§14", "§16", "§17", "Schedule 5"],
      otherRegRefs: ["cap123q", "cap123c", "cap123f", "cap123i"],
      quiz: [
        ["根據 Cap. 123A 第 8(1)(bc) 條，ELS 圖則連同岩土報告及計算書須證明符合《建築物（建造）規例》（Cap. 123Q）哪一條？", "Cap. 123Q 第 14 條（挖掘工程要求）", "Cap. 123Q 第 21 條（只限地盤平整）", "Cap. 123F 第 19 條（只限上蓋面積）", "Reg. 8(1)(bc) 針對 ELS 須證明符合 Cap. 123Q §14；Reg. 8(1)(bb) 針對地盤平整斜坡則對應 Cap. 123Q §21。", "(1)(bc)"],
        ["根據 Cap. 123A 第 8(1)(d)(ii) 條，哪兩個附表所列地區嘅基礎圖則必須附上完整 (A)–(E) 岩土研究、勘測及監測支持文件？", "附表 5 第 2 號（半山區）及第 4 號地區（馬鞍山）", "只有附表 5 第 1 號地區（西半山）", "只有附表 5 第 3 號鐵路保護區", "第 8(1)(d)(ii) 條明確適用於 Scheduled Areas No. 2 或 No. 4；第 1 號地區大型挖掘則見第 8(1)(bb)(vii) 條及第 11A 條。", "(1)(d)"]
      ]
    },
    r9: {
      part: "3",
      title: "就街道工程訂明的圖則",
      enTitle: "Prescribed plans in respect of street works",
      headings: "私家街道及通路六大必交圖則",
      entries: [
        ["(a)-(e)｜測量及截面圖則", "就《建築物條例》及規例而言，街道工程（私家街道或通路）須呈交：(a) 顯示地盤位置嘅位置圖（Key Plan）；(b) 平面配置圖（Layout Plan）；(c) 水平及垂直縱截面圖（Longitudinal Sections）；(d) 橫截面圖（Cross Sections）；(e) 標準道路截面圖（Typical Road Sections）。"],
        ["(f)｜街道基礎及結構圖則", "如街道涉及任何基礎及結構工程（例如架空路台、擋土路基），須呈交顯示基礎尺寸位置之基礎圖則、完整地盤勘測報告、灌漿詳情、結構詳圖及一套結構計算書（須按 Reg. 12(2) 由 RSE 簽署）。"]
      ],
      english: [
        ["(a)-(f)", "The plans set out hereunder are prescribed, for the purposes of the Ordinance and regulations, in respect of street works— (a) a key plan showing the site of the private street or access road; (b) a layout plan; (c) longitudinal sections, both vertical and horizontal; (d) cross sections; (e) typical road sections; and (f) in respect of any foundation and structural works for a street, a foundation plan ... and plans showing structural details together with one set of calculations for the structural works."]
      ],
      principle: "第 9 條係 BO §16(2) 同 §21(6)(b) 背後嘅圖則清單：起新屋苑如果牽涉私家街道或通路，除咗樓宇圖則（Reg. 8），仲要按第 9 條交街道圖則（比例見 Reg. 13(2)）。如果條街起喺斜坡或擋土牆上面，Reg. 9(f) 嘅結構計算仲必須由 RSE 負責（Reg. 12(2)）。",
      forms: [["BA5", "呈交街道工程圖則申請批准", "works"]],
      boRefs: ["§2", "§14", "§16", "§29"],
      otherRegRefs: ["cap123g"]
    },
    r10: {
      part: "3",
      title: "建築事務監督要求取得額外圖則等的權力",
      enTitle: "Power of Building Authority to require additional plans, etc.",
      headings: "要求擴大詳圖、特殊物料規格及供水資料",
      entries: [
        ["(1)", "建築事務監督如認為有需要，可要求提交額外圖則（Additional Plans）、擴大詳圖（Enlarged Details）、有關供水嘅其他文件及資料、任何特殊物料（Special Materials）嘅規格與使用資料，或監督認為有需要嘅其他詳情。"]
      ],
      english: [
        ["(1)", "The Building Authority may, where he considers it necessary, require additional plans, enlarged details, other documents and information regarding the supply of water, specifications of and the use of any special materials, or such other particulars as he may consider necessary."]
      ],
      principle: "喺實務審圖中，Reg. 8 只是基本門檻；當遇到預應力系統、高強鋼筋、MiC 接駁、玻璃結構或特別防火封堵等「特殊物料或做法」時，SE 可以引用 Reg. 10 要求呈交放大接駁詳圖（Enlarged Details）、物料規格及測試資料，作為批圖前核對依據（亦可配合 BO §16(1)(i) 要求進一步資料）。",
      boRefs: ["§16"]
    },
    r11: {
      part: "3",
      title: "呈交圖則及相關文件",
      enTitle: "Submission of plans and related documents",
      headings: "印本一式兩份及電子呈交之額外印本權力",
      entries: [
        ["(1)", "凡以**印本形式（Hard Copy Form）**向建築事務監督呈交批准嘅圖則或相關文件，必須一式兩份（in duplicate）呈交。"],
        ["(2)", "無論圖則或相關文件係咪以印本形式呈交（即包括透過 ESH 電子呈交），建築事務監督均可要求呈交其認為必要嘅額外印本副本。"],
        ["(3)", "「相關文件（Related Document）」指：(a) 與圖則有關連嘅所有擬議地基改良／土地處理工程（Ground Treatment Work）詳情；或 (b) 與圖則有關連嘅地盤勘測報告（Site Investigation Report）。"]
      ],
      english: [
        ["(1)-(2)", "(1) A plan or a related document that is submitted in hard copy form to the Building Authority for approval must be submitted in duplicate. (2) If a plan or a related document is submitted (whether or not in hard copy form) to the Building Authority for approval, the Building Authority may require the submission of any additional copies of it in hard copy form that the Building Authority considers necessary."]
      ],
      principle: "2021 年第 222 號法律公告修訂咗呢條，刪除「一定要全交紙本一式兩份」嘅限制，令電子呈交（ESH）PDF/BIM 可以單次上載；但保留如果交紙本就須交兩份，且即使行 ESH，BD 必要時（例如要轉介其他部門或地盤核對）仍可要求補交額外印本。",
      boRefs: ["§14"]
    },
    r11A: {
      part: "3",
      title: "基礎圖則須與地盤平整工程圖則一併呈交",
      enTitle: "Foundation plan to be submitted with site formation plan",
      headings: "附表第 1 號地區（半山區）須同時交齊地基與平整圖",
      entries: [
        ["(1)", "凡喺附表所列地區第 1 號地區（Area No. 1，即港島半山區）進行建築工程，第 8(1)(d) 條訂明嘅基礎圖則必須連同第 8(1)(bb) 條訂明嘅地盤平整工程圖則，**一併呈交**建築事務監督批准（亦限制 Reg. 29(2) 分開提交圖則）。"]
      ],
      english: [
        ["(1)", "In respect of building works in area number 1 of the scheduled areas, the foundation plan prescribed in regulation 8(1)(d) shall be submitted to the Building Authority for his approval with the site formation plan prescribed in regulation 8(1)(bb)."]
      ],
      principle: "點解其他地區可以按 Reg. 29(2) 分開先交地盤平整圖、後交基礎圖，唯獨半山區（Scheduled Area No. 1）一定要「打包一齊交」？因為半山斜坡陡峭兼地下水位高（BO §28A 亦專門管此區地下水排水），地基樁柱位置會阻擋或改變地下水流並影響斜坡整體穩定性，必須由 RGE 同 RSE 同場一併審視兩者互動影響！",
      boRefs: ["Schedule 5", "§28A"]
    },
    r12: {
      part: "3",
      title: "圖則等須由製備的人簽署",
      enTitle: "Plans, etc. to be signed by person who prepared them",
      headings: {
        "(1)": "原則：AP 製備及簽署所有圖則",
        "(2)": "基礎及結構圖則／計算書由 RSE 製備及簽署",
        "(3)-(4)": "豁免委任 RSE 嘅簡易結構五項條件",
        "(5)": "全部岩土圖則、評估及報告須由 RGE 製備及簽署"
      },
      entries: [
        ["(1)｜AP 簽署及承擔責任", "除第 (2) 及 (5) 款另有規定外，所有呈交建築事務監督批准嘅圖則、結構詳圖及計算書，須由認可人士（AP）製備及簽署；佢嘅簽名依法當作承擔該圖則、結構詳圖或計算書嘅**全部責任**。"],
        ["(2)｜RSE 簽署及承擔責任", "除第 (3) 款另有規定外，第 8(1)(d) 條（基礎圖則）、第 8(1)(i) 條（結構詳圖及計算書）及第 9(f) 條（街道基礎及結構）規定嘅所有圖則、詳圖及計算書，須由註冊結構工程師（RSE）製備及簽署，其簽名當作承擔全部責任。"],
        ["(3)-(4)｜AP 可自簽簡易結構嘅 5 項必齊條件", "如建築工程同時符合第 (4) 款**全部 5 項條件**，第 8(1)(d) 及 (i) 條所指基礎及結構圖則及計算書可由 AP 製備及簽署（豁免另委 RSE）：\n(a) 建造物高度不超過 10 米（≤ 10 m）；\n(b) 任何結構構件跨度不超過 6 米（≤ 6 m）；\n(c) 結構構件僅以木材、磚石、鋼材、素混凝土（Plain Concrete）或鋼筋混凝土（Reinforced Concrete）建造；\n(d) 基礎屬擴展基腳（Spread Footing）類型，地面承載壓力不超過 300 kPa（≤ 300 kPa），且坐落深度於現有地面以下不超過 2 米（≤ 2 m）；及\n(e) 並無對任何現有由 RSE 設計嘅結構構件作出結構改動。"],
        ["(5)｜RGE 簽署及承擔責任", "根據或依據第 8(1)(b)(iv)（井構造）、(ba)（岩土評估）、(bb)（地盤平整）、(bc)（ELS）、(d)（基礎/岩土文件）、(l)（附表區 GI 圖）、(3) 及 (4)(c)（拆樓穩定性報告）規定嘅所有岩土圖則、岩土評估、岩土詳圖及計算書、岩土報告、地盤勘測或土地勘測報告，須由註冊岩土工程師（RGE）製備及簽署，其簽名當作承擔全部責任。"]
      ],
      english: [
        ["(1)-(2)", "(1) Subject to paragraphs (2) and (5), all plans, structural details and calculations submitted to the Building Authority for approval shall be prepared and signed by an authorized person, and his signature shall be deemed to be his assumption of all responsibility ... (2) Subject to paragraph (3), all foundation plans, structural details and calculations required under regulations 8(1)(d) and (i) and 9(f) shall be prepared and signed by a registered structural engineer..."],
        ["(3)-(4)", "(3) In the case of building works to which paragraph (4) applies, all foundation plans, structural details and calculations required under regulation 8(1)(d) and (i) may be prepared and signed by an authorized person... (4) Paragraph (3) applies to any building works where— (a) the height of the construction does not exceed 10 m; (b) the span of any structural element of the construction does not exceed 6 m; (c) the structural elements are constructed of timber, masonry, steel, plain concrete or reinforced concrete; (d) the foundations of the construction are of the spread footing type with a ground bearing pressure not exceeding 300 kPa and founded at not more than 2 m below existing ground level; and (e) there is no structural alteration to any existing structural elements designed by a registered structural engineer."],
        ["(5)", "All geotechnical plans, geotechnical assessment, geotechnical details and calculations, geotechnical reports, site investigation reports or ground investigation reports required under or pursuant to regulation 8(1)(b)(iv), (ba), (bb), (bc), (d) and (l), (3) and (4)(c) shall be prepared and signed by a registered geotechnical engineer, and his signature shall be deemed to be his assumption of all responsibility..."]
      ],
      principle: "Reg. 12 係 BD 結構工程師面試第一大必背條文！重點有三個：\n① 「簽名＝法定承擔全部責任（Deemed assumption of all responsibility）」：即使圖則係由寫字樓設計員或工程師助手畫，一經 AP／RSE／RGE 簽名，法例就視作佢本人負起全部設計責任。\n② Reg. 12(4) 五項簡易結構豁免條件要「全中（AND 邏輯）」先免委 RSE：例如想喺舊唐樓天台加建 2.5 米高鋼架水箱房，雖然高度 ≤ 10m、跨度 ≤ 6m、用鋼材，但只要支撐喺現有樓宇（當年有 RSE 設計之結構樑柱／天台板），就會觸動第 (4)(e) 段「改動或加荷於 RSE 設計結構構件」，或者無擴展基腳坐落土地（(4)(d)），就唔可以由 AP 自簽，必須委任 RSE 簽 BA5 及 BA6！（注意獨立村屋或無 RSE 樓面時如何套用 (e) 段亦常被追問；預應力混凝土或結構玻璃亦唔喺 (c) 項五類物料內！）\n③ Reg. 12(5) 係「無簡易豁免」嘅——凡落入該列岩土文件（例如 ELS 或斜坡），一律要 RGE 簽。",
      forms: [["BA5", "提交各專業人士簽署之圖則並連同製備證明", "works"]],
      boRefs: ["§4", "§14", "§16"],
      quiz: [
        ["某商廈業主擬喺天台原有鋼筋混凝土主力樑上加裝一個高 3 米、跨度 4 米嘅鋼結構水箱架。AP 可否引用 Cap. 123A 第 12(3)–(4) 條自行簽署結構圖則而唔委任 RSE？", "唔可以；加荷於現有由 RSE 設計嘅結構構件（及未符擴展基腳規定）違反第 12(4)(e) 條，須由 RSE 簽署結構圖則及 BA6", "可以，因為高度唔過 10 米、跨度唔過 6 米又用鋼材就自動豁免", "只要業主書面同意就可以由 AP 簽署", "第 12(4)(a)–(e) 條必須五項全中。原有商廈主結構由 RSE 設計，涉及其結構改動或支撐傳力時須委任 RSE 負責（亦見 Reg. 18(2)）。", "(3)-(4)"],
        ["根據 Cap. 123A 第 12(5) 條，以下邊類人士負責簽署深層開挖 ELS 圖則及土地勘測（GI）報告並承擔全部岩土責任？", "Registered Geotechnical Engineer（註冊岩土工程師，RGE）", "Registered Structural Engineer（註冊結構工程師，RSE）可單獨全權代簽", "Authorized Person（認可人士，AP）按簡易結構規定代簽", "第 12(5) 條規定 Reg. 8(1)(ba)、(bb)、(bc)、(d)、(l)、(3) 及 (4)(c) 等岩土圖則及報告須由 RGE 製備及簽署，且並無簡易豁免。", "(5)"]
      ]
    },
    r13: {
      part: "3",
      title: "圖則比例",
      enTitle: "Ratio of plans",
      headings: {
        "(1)": "建築圖則與剖面最小比例",
        "(2)": "街道工程圖則最小比例",
        "(3)": "區劃圖最小比例"
      },
      entries: [
        ["(1)｜建築圖則", "建築工程嘅圖則及剖面圖須以不小於（not less than，即唔可以縮到仲細過）**1:100** 比例繪製；但如屬規模非常龐大（Very Extensive）嘅建築工程，建築事務監督可接納 **1:200** 比例。"],
        ["(2)｜街道工程圖則", "(a) 街道位置圖（Key Plan）：不小於 **1:2 500**；(b) 平面配置圖（Layout Plan）：不小於 **1:200**；(c) 縱截面圖（Longitudinal Sections）：水平不小於 **1:500**、垂直不小於 **1:200**；(d) 橫截面圖（Cross Sections）：不小於 **1:200**；(e) 標準道路截面圖（Typical Road Sections）：不小於 **1:50**。"],
        ["(3)｜區劃圖", "每份區劃圖（Block Plan）須以不小於 **1:500** 比例繪製。"]
      ],
      english: [
        ["(1)-(3)", "(1) Plans and sections of building works shall be drawn to a ratio of not less than 1:100: Provided that, in the case of very extensive building works, the Building Authority may accept plans drawn to a ratio of not less than 1:200. (2) Street works: (a) key plan ≥ 1:2 500; (b) layout plan ≥ 1:200; (c) longitudinal sections ≥ 1:500 horizontal, ≥ 1:200 vertical; (d) cross sections ≥ 1:200; (e) typical road sections ≥ 1:50. (3) Every block plan shall be drawn to a ratio of not less than 1:500."]
      ],
      principle: "法例寫「not less than 1:100」意思係「比例數字分母唔可以大過 100」（即 1:50、1:100 可以，1:500 唔得，因為 1/100 > 1/500）。呢條亦直接管住第 47 條交 BA15 改用途通知時附交嘅 Block Plan（至少 1:500）。",
      boRefs: ["§14", "§25"]
    },
    r14: {
      part: "3",
      title: "圖則須清楚及在適當的物料上繪製或複製",
      enTitle: "Plans must be clear and drawn or reproduced on suitable material",
      headings: "清晰度、禁鐵氰藍圖及著色區分新舊工程",
      entries: [
        ["(1)-(2)｜清晰、耐久與禁藍圖", "(1) 呈交批准嘅圖則須：(a) 以清楚及易於理解嘅方式繪製或複製；(b) 如以印本形式呈交——須繪製或複製於適當及耐久嘅物料上。(2) 工程繪圖不得複製喺鐵氰藍圖（Ferro-prussic prints）上。"],
        ["(3)｜著色區分（Colouring）", "每份圖則須有一份文本填上顏色，以清楚區別**現有工程**（Existing Work）與**新工程**（New Work），以及清楚區別新工程嘅某一部分與其他部分（實務按 PNAP ADM-9 著色規格，例如粉紅／洋紅表示擬建工程、黃色表示擬拆工程、藍色或特定色表示其他部分）。"]
      ],
      english: [
        ["(1)-(3)", "(1) A plan submitted to the Building Authority for approval must be drawn or reproduced— (a) in a clear and intelligible manner; and (b) if submitted in hard copy form—on a suitable and durable material. (2) Engineering drawings shall not be reproduced, for submission to the Building Authority, on ferro-prussic prints. (3) One copy of every plan shall be so coloured as to clearly differentiate existing work from new work and one part of any new work from the other parts thereof."]
      ],
      principle: "點解做 A&A 審圖一定要睇「著色圖（Coloured Plan）」？因為只有一份清楚用顏色分開「現有、擬拆、擬改／新建」嘅圖則，屋宇署人員、結構工程師同地盤承建商先唔會睇錯邊幅係要留低嘅結構牆、邊幅係要拆嘅部分！實務顏色標準見 PNAP ADM-9。",
      boRefs: ["§14", "§16"]
    },
    r15: {
      part: "3",
      title: "建築事務監督拒絕接受圖則的權力",
      enTitle: "Power of Building Authority to refuse to accept plans",
      headings: "同一處所不得由兩批以上專業團隊同時入則",
      entries: [
        ["(1)", "如同一處所（same premises）有 2 名或多於 2 名認可人士、註冊結構工程師或註冊岩土工程師分別呈交圖則，建築事務監督可拒絕接受。"]
      ],
      english: [
        ["(1)", "The Building Authority may refuse to accept plans from 2 or more authorized persons, registered structural engineers or registered geotechnical engineers, in respect of works at the same premises."]
      ],
      principle: "防止「鬧雙胞」或業主／租客兩邊同時搵唔同 AP 入互相矛盾嘅圖則！如果同一單位或同一幢樓有兩宗獨立工程（例如地面商場裝修＋樓上住宅改建），須分清各自處所範圍（Premises Boundary）或由同一 AP 協調，避免 Reg. 15 拒收。",
      boRefs: ["§14", "§16"]
    },
    r16: {
      part: "3",
      title: "已廢除（建築工程圖則之特別規定）",
      enTitle: "(Repealed L.N. 241 of 1976)",
      headings: "已由 1976 年第 241 號法律公告廢除",
      entries: [["(1)", "原文註明第 16 條已廢除。"]],
      english: [["(1)", "(Repealed L.N. 241 of 1976)"]],
      principle: "已廢除條文，無現行規定。"
    },
    r17: {
      part: "3",
      title: "已廢除（舊穩定性或安全證明）",
      enTitle: "(Repealed L.N. 438 of 1990)",
      headings: "已由 1990 年第 438 號法律公告廢除",
      entries: [["(1)", "原文註明第 17 條已廢除。"]],
      english: [["(1)", "(Repealed L.N. 438 of 1990)"]],
      principle: "已廢除條文；現行修葺及改建加建工程之穩定性證明見第 18 條（BA6）。"
    },
    r18: {
      part: "3",
      title: "穩定性證明書",
      enTitle: "Stability certificate",
      headings: {
        "(1)": "A&A／修葺遞圖時必須附上 BA6 穩定性證明書",
        "(2)": "原樓須 RSE 參與時須由 RSE 簽署並由 AP 副署"
      },
      entries: [
        ["(1)｜何時要交 BA6", "凡建築工程屬對任何建築物進行**修葺、改動或加建（Repairs, Alterations or Additions，即 A&A）**，製備有關圖則嘅認可人士須喺將圖則呈交建築事務監督批准**之時（at the time such plans are submitted）**，以指明表格（BA6）向監督送交一份證明書，證明佢已檢查（inspected）該建築物，並認為該建築物能夠承受因該等修葺、改動或加建而可能以任何方式增加或改變嘅荷載及應力（Loads and Stresses）。"],
        ["(2)｜邊個簽同副署", "如該建築物嘅建造方式係需要註冊結構工程師（RSE）服務嘅（例如鋼筋混凝土多層大廈），該穩定性證明書須由**註冊結構工程師簽署**，並由就該建築工程委任嘅**認可人士副署（countersigned）**。"]
      ],
      english: [
        ["(1)", "Where any building works consist of repairs, alterations or additions to any building, the authorized person who has prepared the plans in respect of such building works shall, at the time such plans are submitted to the Building Authority for his approval, send to the Building Authority a certificate, in the specified form, that he has inspected such building and that it is, in his opinion, capable of bearing the loads and stresses which may be increased or altered in any way by reason of such repairs, alterations or additions."],
        ["(2)", "Where such building has been constructed in such a manner as to require the services of a registered structural engineer such certificate shall be signed by the registered structural engineer and countersigned by the authorized person appointed in respect of the building works."]
      ],
      principle: "BA6 係 BD SE 審理 A&A（改動及加建）每日必睇嘅法定文件！注意三個實務考點：\n① **遞交時間**：唔係開工先交，而係喺「呈交圖則申請批准（交 BA5）**同時**」一併呈交！\n② **實質責任**：簽 BA6 代表 RSE 同 AP 確認「已經實地視察（inspected）現有樓宇」，並核實「樓宇受得住改變後嘅荷載及應力」——就算只係地下開坑改渠、唔見新增大型結構，只要屬改動加建，實務上（見 ADF 討論）仍須交 BA6！\n③ **雙重簽署**：只要原有大廈本身需要 RSE（幾乎所有現代多層石屎或鋼結構樓宇都係），BA6 就**必須由 RSE 簽＋AP 副署**（唔可以得 AP 自己簽）。",
      forms: [["BA6", "A&A 或修葺圖則呈交時提交之結構穩定性證明書（RSE 簽署、AP 副署）", "works"]],
      boRefs: ["§4", "§14", "§16"],
      quiz: [
        ["為一幢 20 層高鋼筋混凝土商業大廈做改動及加建（A&A），按 Cap. 123A 第 18 條提交穩定性證明書（Form BA6）嘅正確時機及簽署人係？", "喺呈交圖則申請批准（BA5）時一併呈交；由 RSE 簽署並由 AP 副署", "等圖則獲批、臨近開工申請 BA8 時先交，單由 AP 簽署即可", "只須由註冊一般建築承建商喺開工前 7 日連同 BA10 一併簽交", "第 18(1) 條要求呈交圖則批准之時送交；第 (2) 款規定凡原有樓宇建造方式須 RSE 服務，BA6 須由 RSE 簽署並由 AP 副署。", "(1)-(2)"]
      ]
    },
    r18A: {
      part: "3",
      title: "認可人士等發出的證明書須與圖則一併呈交",
      enTitle: "Certificate by authorized person, etc. to be submitted with plans",
      headings: "製備圖則及合規聲明（併入 Form BA5）",
      entries: [
        ["(1)", "凡將建築工程或街道工程圖則呈交建築事務監督批准，須隨圖則一併呈交一份由製備該圖則（或在其監督或指示下製備）嘅 AP、RSE 或 RGE 以指明表格（即 Form BA5 內之證明書）發出嘅證明書，核證：\n(a) 該等圖則由佢製備或喺佢監督或指示下製備；及\n(b) 盡佢所知所信，該等圖則喺各方面均符合《建築物條例》及根據該條例訂立嘅規例。"]
      ],
      english: [
        ["(1)", "Where plans of any building works or street works are submitted to the Building Authority for his approval there shall be submitted, together with the plans, a certificate, which shall be in the specified form, by the authorized person, registered structural engineer or registered geotechnical engineer, as the case may be, who prepared the plans or under whose supervision the plans were prepared, that— (a) the plans were prepared by him or under his supervision or direction; and (b) to the best of his knowledge and belief the plans comply in all respects with the Ordinance and the regulations made thereunder."]
      ],
      principle: "點解 Form BA5 全名係「Application for Approval of Plans... and Certificate of Preparation of Plans」？就係因為第 29 條批圖申請同第 18A 條製備合規證明合二為一！\n簽呢份證明代表 AP／RSE／RGE 唔單止負責自己畫（或親手監督下屬畫），仲要聲明圖則全面合規（如果明知失實作出嚴重失實陳述，可能觸犯 BO §40(2A)(c) 最高罰款 $100 萬及監禁 3 年或受紀律處分）。",
      forms: [["BA5", "批圖申請兼製備圖則及合規證明書", "works"]],
      boRefs: ["§14", "§40"]
    },
    r19: {
      part: "3",
      title: "製備呈交建築事務監督的圖則的認可人士、註冊結構工程師或註冊岩土工程師如不再受聘須通知建築事務監督",
      enTitle: "Authorized person, registered structural engineer or registered geotechnical engineer who has prepared plans submitted to Building Authority to notify Building Authority if he ceases to be engaged",
      headings: "遞圖後、未開工或撤換期間離任須 7 天內通知 BD",
      entries: [
        ["(1)", "凡已製備建築工程或街道工程圖則或其他詳情並呈交建築事務監督批准嘅 AP、RSE 或 RGE，因任何理由不再代表委託人行事，佢須喺不再受聘後 **7 天內**，以書面通知建築事務監督佢已不再行事。"]
      ],
      english: [
        ["(1)", "Where an authorized person, registered structural engineer or registered geotechnical engineer who has prepared any plans or other details of any building works or street works, which have been submitted to the Building Authority for his approval, ceases, for any reason, to act on behalf of the person for whom such building works or street works are to be carried out, he shall, in writing, within 7 days thereof, notify the Building Authority that he has so ceased to act."]
      ],
      principle: "區分第 19 條同第 23(1) 條：兩條都係 7 天內書面通知 BD！第 19 條專管「圖則已經呈交咗但仲喺審圖階段（或者未去到委任施工監督階段）」製圖者不再受聘；第 23(1) 條則管根據 BO §4(1) 獲委任嘅整個建築／街道工程 AP/RSE/RGE 離任。實務上一旦無咗原任 AP/RSE/RGE，審批或工程進度都唔可以喺無人負責之下推進。",
      boRefs: ["§4", "§14"]
    },
    r20: {
      part: "3",
      title: "在建築工程或街道工程展開前向建築事務監督發出通知",
      enTitle: "Notification to Building Authority before commencement of building works or street works",
      headings: {
        "(1)": "開工前最少 7 天交 BA10（AP 通知委任 RC＋開工日＋RC 承諾書）",
        "(2)": "開工前最少 7 天呈報專業方 TCP（SP）",
        "(3)": "開工前最少 7 天呈報承建商 TCP（SP）"
      },
      entries: [
        ["(1)｜開工前 ≥7 天交 BA10", "喺任何建築工程或街道工程展開前**不少於 7 天**，獲委任嘅認可人士（AP）須以指明表格（Form BA10）向建築事務監督呈交：\n(a) 由 AP 簽署，通知已就工程委任註冊一般建築承建商（RGBC）、註冊專門承建商（RSC）或註冊小型工程承建商（RMWC），以及工程擬展開日期；及\n(b) 由該註冊承建商簽署，表示接受該項委任、確認擬開工日期，並承諾（Undertaking）負上責任嚴格遵從《建築物條例》及規例嘅規定。"],
        ["(2)｜專業團隊 TCP 申報", "如工程須備有監工計劃書（Supervision Plan，見 BO §14A & §39A），獲委任嘅 AP、RSE 或 RGE 須喺開工前**不少於 7 天**：(a) 書面通知監督根據 Reg. 37 委任之適任技術人員（TCP）；及 (b) 提供該 TCP 之個人資料、資格及經驗。"],
        ["(3)｜承建商 TCP 申報", "如須備有監工計劃書，獲委任嘅 RGBC 或 RSC 亦須喺開工前**不少於 7 天**：(a) 書面通知監督根據 Reg. 41 委任之 TCP；及 (b) 提供該 TCP 之個人資料、資格及經驗。"]
      ],
      english: [
        ["(1)", "Not less than 7 days before the commencement of any building works or street works, the authorized person appointed in respect of the building works or street works shall, in the specified form, furnish to the Building Authority— (a) a notification, signed by the authorized person, of the appointment of the registered general building contractor, registered specialist contractor or registered minor works contractor in respect thereof and of the date upon which the building works or street works are to be commenced; and (b) an acceptance of such appointment, a confirmation of the date upon which the building works or street works are to be commenced and an undertaking of responsibility for strict compliance with the provisions of the Ordinance and regulations, signed by the registered general building contractor, registered specialist contractor or registered minor works contractor."],
        ["(2)-(3)", "Not less than 7 days before the commencement of any building works or street works, the AP/RSE/RGE (para (2)) and the RGBC/RSC (para (3)) shall, where a supervision plan is required— (a) notify the Building Authority in writing of the appointment of any technically competent person under regulation 37 / 41; and (b) provide the Building Authority with the personal particulars, qualifications and experience of the technically competent person."]
      ],
      principle: "好多新手以為「攞到 BA5 批圖同 BA8 開工同意書，聽朝就可以即刻開工」——錯！仲要過第 20 條呢一關：\n① 至少喺正式開工日 **7 天前**，AP 必須交妥由 AP 同承建商雙方簽署嘅 **Form BA10**，等 BD 知道邊個 RGBC/RSC 落場施工、幾時開工同已作守法承諾；\n② 如果要交監工計劃書（SP / SPA），兩條流（專業方 Reg. 37 同承建商 Reg. 41）嘅 **TCP 資料**（拆樓另外仲有 BA20）同樣要至少喺開工 7 天前交齊（否則按 BO §14A 甚至拿唔到開工同意或視作無效監督）。",
      forms: [
        ["BA10", "開工前 ≥7 日提交：承建商委任通知、開工日期通知及承建商承諾書", "works"],
        ["SP / SPA", "監工計劃書及附表：申報 AP/RSE/RGE 及 RC 兩流 TCP 資料", "works"],
        ["BA20", "通知委任監督拆卸工程嘅適任技術人員（TCP）", "works"]
      ],
      boRefs: ["§9", "§14", "§14A", "§39A"],
      quiz: [
        ["業主已取得 BA5 批圖同 BA8 開工同意。按照 Cap. 123A 第 20(1) 條，Form BA10 最遲幾時要送交建築事務監督？", "展開工程前不少於 7 天", "開工後 7 天內補交", "只須喺申請 BA14 完工證明時一併補交", "第 20(1) 條明確要求喺展開任何建築或街道工程前「不少於 7 天」呈交 BA10（連 AP 簽署通知及承建商接受委任與承諾）。", "(1)"]
      ]
    },
    r21: {
      part: "3",
      title: "已廢除（舊街道工程通知）",
      enTitle: "(Repealed L.N. 438 of 1990)",
      headings: "已由 1990 年第 438 號法律公告廢除",
      entries: [["(1)", "原文註明第 21 條已廢除（街道工程開工前通知現已統一歸入第 20 條）。"]],
      english: [["(1)", "(Repealed L.N. 438 of 1990)"]],
      principle: "已廢除條文；街道工程與建築工程同受第 20 條開工前 ≥7 天通知（BA10）管轄。"
    },
    r22: {
      part: "3",
      title: "更換認可人士、註冊結構工程師、註冊岩土工程師、註冊承建商等時須通知建築事務監督",
      enTitle: "Building Authority to be notified on change of authorized person, registered structural engineer, registered geotechnical engineer, registered contractor, etc.",
      headings: {
        "(1)": "另行委任新 AP/RSE/RGE/RC 後 7 天內書面通知 BD",
        "(2)": "一旦離任即自動停工，直至委任新人及通知監督",
        "(3)-(6)": "TCP 更換 7 天內通知及離任自動停該部分工程",
        "(7)": "拆卸動力機械操作員更換須 7 天內通知"
      },
      entries: [
        ["(1)｜更換通知（7 天內）", "如按《建築物條例》就工程另行委任另一名 AP、RSE、RGE、RGBC、RSC 或 RMWC，工程委託人須喺委任後 **7 天內**以書面通知建築事務監督新任人士姓名或名稱（專業人士用 BA4；承建商用 BA10）。"],
        ["(2)｜法定自動停工範圍", "施工期間如已委任人員變得不能或不願意行事：\n• 如係 **RSE**：任何**結構工程**須停止；\n• 如係 **RGE**：任何**岩土工程**須停止；\n• 如係 **AP**：**所有工程**須停止；\n• 如係 **RGBC／RSC／RMWC**：其受委任進行嘅**建築工程或街道工程**須停止，\n直至已委任另一人接替並已按第 (1) 款通知監督為止。"],
        ["(3)-(4)｜更換 TCP（7 天內）", "專業方（第 (3) 款，Reg. 37 TCP）及承建商（第 (4) 款，Reg. 41 TCP）須喺更改委任任何 TCP 後 **7 天內**書面通知監督，並提供新 TCP 個人資料、資格及經驗。"],
        ["(5)-(6)｜TCP 離任亦自動停嗰部分工程", "一旦根據 Reg. 37 或 Reg. 41 委任嘅 TCP 終止受委任，AP/RSE/RGE（第 (5) 款）及 RGBC/RSC/RMWC（第 (6) 款）必須停止由該 TCP 監督嘅嗰部分工程，直至委任新 TCP 為止。"],
        ["(7)｜更換拆卸機械操作員（7 天內）", "拆卸工程動力機械裝置操作員如有更改，RSC 須喺更改後 **7 天內**書面通知監督，並附上新操作員個人詳情、資格及經驗。"]
      ],
      english: [
        ["(1)-(2)", "(1) Where another AP, RSE, RGE, RGBC, RSC or RMWC is appointed ... the person for whom the works are being carried out shall, in writing, notify the Building Authority of the name ... within 7 days of his appointment. (2) Where an AP, RSE, RGE, RGBC, RSC or RMWC has, during the carrying out of any such works, become unable or unwilling to act, in the case of an RSE, any structural work, in the case of an RGE, any geotechnical work, in the case of an AP, all works, and in the case of an RGBC/RSC/RMWC, the building works or street works for which he is appointed, shall cease until another ... has been appointed and the Building Authority has been notified in accordance with paragraph (1)."],
        ["(5)-(6)", "An AP, RSE or RGE (para (5)) / An RGBC, RSC or RMWC (para (6)) is required to cease that part of the works, which in accordance with the supervision plan, is under the supervision of the technically competent person appointed under regulation 37 / 41, on the cessation of such appointment until a new technically competent person is appointed."]
      ],
      principle: "BD 面試超高頻情境題：「地盤做緊上蓋同時做緊非結構幕牆或裝修，RSE 突然辭職，成個地盤係咪全停？定停邊部分？」\n按 Reg. 22(2) 精準回答：\n• **AP 離任** → 統籌人無咗，**所有工程**停；\n• **RSE 離任** → 只停**任何結構工程**（Structural Work）；\n• **RGE 離任** → 只停**任何岩土工程**（Geotechnical Work）；\n• **RC 離任** → 停其受委任進行嘅建築／街道工程；\n• **某級別 TCP 離任** → 按第 (5)/(6) 款停**由該 TCP 負責監督嗰部分工程**！\n而且呢個停工係**法定自動停工**，唔等屋宇署出 §23 停工令先停；同時新委任要用 BA4（專業人士）或 BA10（承建商）於 7 天內通知，舊承建商還要按 Reg. 24 經 AP 交 BA11！",
      forms: [
        ["BA4", "通知委任接任之 AP、RSE 或 RGE 並確認接受委任", "works"],
        ["BA10", "通知委任接任之註冊承建商及承諾書", "works"],
        ["BA11", "卸任承建商通知停止受委任及核證已做部分工程", "works"]
      ],
      boRefs: ["§4", "§9", "§23"],
      quiz: [
        ["地盤施工期間原任 RSE 終止受委任，按 Cap. 123A 第 22(2) 條須立即停止哪類工程？", "停止任何結構工程（Structural Work），直至委任新 RSE 並按第 (1) 款於 7 天內通知監督", "只有 AP 離任先要停工，RSE 離任可照樣倒石屎之後補委任", "所有岩土開挖即使另有 RGE 在任亦一律必須永久停止", "第 22(2) 條按職責精準停工：AP 離任停所有工程；RSE 離任停任何結構工程；RGE 離任停任何岩土工程；RC 離任停該承建商負責之工程。", "(2)"],
        ["若監工計劃書內某一名由承建商按 Reg. 41 委任嘅 TCP 離任，按第 22(4) 及 (6) 條應點做？", "立即停止由該 TCP 監督嗰部分工程直至委任新 TCP，並於更換後 7 天內書面通知監督新 TCP 詳情", "承建商可口頭指派工人頂替，等完工交 BA14 先一次申報", "無須停工，只要由 AP 自己睇住就得", "第 22(6) 條規定須停止由該 TCP 監督嘅嗰部分工程直至委任新 TCP；第 22(4) 條規定更換 TCP 後 7 天內通知監督並交個人資料、資格及經驗。", "(4)-(6)"]
      ]
    },
    r23: {
      part: "3",
      title: "須就委任等向建築事務監督提供的資料",
      enTitle: "Information to be supplied to Building Authority respecting appointments, etc.",
      headings: {
        "開頭段": "委任 AP/RSE/RGE 須交 BA4（含接受委任確認）",
        "(1)": "不再獲委任須 7 天內書面通知 BD",
        "(2)": "因病或離港暫代須於不遲於 7 天交 BA21"
      },
      entries: [
        ["開頭段｜交 BA4 通知委任", "根據《建築物條例》第 4(1) 條就建築工程或街道工程委任 AP、RSE 或 RGE 時，委託人（工程為其進行嘅人）須以指明表格（Form BA4）向建築事務監督提供委任通知，以及該 AP、RSE 或 RGE 確認接受委任（Confirmation of Acceptance）嘅聲明。"],
        ["(1)｜離任 7 天內通知", "已受委任嘅 AP、RSE 或 RGE 如因任何理由不再獲委任，須喺不再獲委任後 **7 天內**，以書面通知建築事務監督其已不再獲委任。"],
        ["(2)｜暫時不能行事交 BA21", "如受委任嘅 AP、RSE 或 RGE 根據《建築物條例》第 4(2) 條因患病或不在香港，提名另一名同類 AP、RSE 或 RGE 喺該期間代其行事，須喺作出指定後**不遲於 7 天**，以指明表格（Form BA21）通知建築事務監督，並附上獲指定者接受該項指定嘅確認書。"]
      ],
      english: [
        ["Lead-in", "Where an AP, RSE or RGE is appointed in respect of any building works or street works under section 4(1) of the Ordinance, the person for whom the building works or street works, as the case may be, are to be carried out shall furnish to the Building Authority in the specified form, a notice of the appointment and the confirmation by the AP, RSE or RGE of his acceptance of the appointment."],
        ["(1)-(2)", "(1) Where an AP, RSE or RGE who has been appointed ... ceases, for any reason, to be so appointed, he shall, within 7 days thereof, notify the Building Authority in writing that he has so ceased to be appointed. (2) Where an AP, RSE or RGE so appointed has nominated another AP, RSE or RGE to act in his stead under section 4(2) of the Ordinance, he shall, not later than 7 days thereafter, notify the Building Authority in the specified form of such nomination and shall include in the notice the confirmation by such other AP, RSE or RGE of his acceptance of the nomination."]
      ],
      principle: "分清「辭任／換人（Reg. 23(1)＋Reg. 22）」同「因病或離港暫代（Reg. 23(2)＋BO §4(2)）」：\n• **正式換人**：業主（委託人）按 Reg. 22(1) 7 日內報新人＋交新 BA4；原任人士按 Reg. 23(1) 7 日內書面報離任；中途觸發 Reg. 22(2) 自動停工。\n• **短期暫代（因病／離港）**：由**原任專業人士本人**提名另一位同類註冊人士暫代，唔算終止委任（所以唔觸發自動停工），原任者須於提名後不遲於 7 日交 **Form BA21**（連暫代人確認接受聲明）。",
      forms: [
        ["BA4", "通知委任 AP、RSE 或 RGE 及接受委任確認", "works"],
        ["BA21", "原任 AP/RSE/RGE 因病或不在香港提名另一位暫代並附接受確認", "works"]
      ],
      boRefs: ["§4"]
    },
    r24: {
      part: "3",
      title: "不再獲委任的註冊承建商的責任",
      enTitle: "Duties of registered contractor who ceases to be appointed",
      headings: "卸任 7 天內交 BA11 予 AP 並核證已做部分工程",
      entries: [
        ["(1)", "凡就任何建築工程或街道工程委任嘅 RGBC、RSC 或 RMWC 因任何理由不再獲委任，佢須喺不再獲委任後 **7 天內**，以指明表格（Form BA11）向就該工程委任嘅**認可人士（AP）**交付通知，述明佢已不再獲委任（以便 AP 按第 38 條於接獲後 7 天內轉交監督），並須喺表格內證明（Certify）由佢所進行嘅建築工程或街道工程已按照《建築物條例》及規例條文進行。"]
      ],
      english: [
        ["(1)", "Where a registered general building contractor, registered specialist contractor or registered minor works contractor appointed in respect of building works or street works ceases, for any reason, to be so appointed, he shall, within 7 days thereof, deliver to the authorized person appointed in respect of the building works or street works for submission to the Building Authority in accordance with the provisions of regulation 38 notice, in the specified form, that he has so ceased to be appointed, and shall, in such form, certify that the building works or street works, as the case may be, carried out by him have been carried out in accordance with the provisions of the Ordinance and regulations."]
      ],
      principle: "點解卸任承建商交 BA11 要「先交畀 AP、唔係直接交畀 BD」？呢條配第 38 條構成雙重把關：\n① 舊承建商「有手尾跟」：7 日內交 BA11 畀 AP，核證「自己做到呢度為止嗰截工程合規」，劃清前後兩任承建商責任邊界（例如樁柱由舊 RC 打、上蓋由新 RC 起）；\n② AP 作為統籌者收到 BA11 後，必須按 Reg. 38 喺 **7 日內**轉交 BD（確保 AP 知悉換人及協調停復工），同時業主按 Reg. 22(1) 及 Reg. 20 搵新承建商交新 BA10。",
      forms: [["BA11", "卸任承建商 7 日內交 AP 通知離任及核證已做工程（AP 依 Reg. 38 再 7 日交 BD）", "works"]],
      boRefs: ["§9"]
    },
    r25: {
      part: "3",
      title: "註冊承建商及認可人士須在建築工程完成時發出證明書",
      enTitle: "Certificate to be given by registered contractor and authorized person on completion of building works",
      headings: {
        "(1)": "RC 完工後 7 天內交證予 AP / RSE / RGE",
        "(2)": "非拆卸且無另交 RSE/RGE 者：AP 14 天內核證結構安全交 BD",
        "(3)": "涉 RSE / RGE 者：接獲後 7 天核證交 AP → AP 7 天交 BD",
        "(4)": "拆卸工程：AP / RSE / RGE 14 天內直接交證予 BD"
      },
      entries: [
        ["(1)｜承建商第一關（7 天內）", "喺建築工程完成後 **7 天內**，RGBC、RSC 及 RMWC 須用指明表格（視乎是否建成新建築物而用 BA12/13 或 BA14/14C），證明新樓係按《建築物條例》、規例及已批准圖則建立或進行，並喺上述 **7 天內**將證明書交付就該工程委任嘅 AP、RSE 或 RGE。"],
        ["(2)｜無 RSE/RGE 分流之建築工程（14 天內）", "（拆卸工程除外）AP 須喺建築工程完成後 **14 天內**，喺承建商按第 (1) 款交付嘅指明表格上，證明工程已按條例、規例及已批圖則進行，且佢認為該新樓或工程喺**結構上安全（structurally safe）**，並喺 14 天內將證明書送交建築事務監督。"],
        ["(3)｜涉 RSE 或 RGE 之接力鏈（7 天＋7 天）", "（拆卸工程除外）如承建商將指明表格交付予獲委任嘅 **RSE 或 RGE**，該 RSE 或 RGE 須喺接獲表格後 **7 天內**，證明工程合規及合乎已批圖則，且佢認為喺結構上或岩土方面（structurally or geotechnically）安全，並交付有關 AP；該 AP 須喺接獲證明書後 **7 天內**將證明書送交建築事務監督。"],
        ["(4)｜拆卸工程完結（14 天內）", "就任何拆卸工程委任嘅 AP、RSE 及 RGE 須喺拆卸工程完成後 **14 天內**，以指定表格（BA14A／精簡程序 BA14B）向建築事務監督證明：\n(a) 拆卸工程已按照經批准圖則完成；\n(b) 佢認為留喺地盤嘅任何構築物或建築物喺結構上係安全嘅；及\n(c) 受該拆卸工程影響嘅任何土地或街道有足夠安全度（Adequate Margin of Safety）。"]
      ],
      english: [
        ["(1)-(2)", "(1) Within 7 days of the completion of any building works ... the RGBC, RSC and RMWC shall, in the form specified for building works resulting in a new building or not so resulting ... certify ... and deliver such certificate to the AP, RSE or RGE. (2) Within 14 days of the completion of any building works, other than demolition works ... the AP shall ... certify that ... the new building or such building works are in his opinion structurally safe and shall, within the said 14 days, send such certificate to the Building Authority."],
        ["(3)", "Where the form specified ... is delivered to the RSE or RGE ... the RSE or RGE shall within 7 days of the receipt thereof certify that ... are in his opinion structurally or geotechnically (as the case may be) safe, and shall deliver such certificate to the AP who shall within 7 days of the receipt thereof send the same to the Building Authority."],
        ["(4)", "Within 14 days of the completion of any demolition works ... the AP, RSE and RGE shall, in the form specified for demolition works, certify to the Building Authority that— (a) the demolition works have been completed in accordance with the approved plans; (b) any structure or building remaining on the site is, in his opinion, structurally safe; and (c) any land or street affected by the demolition works has an adequate margin of safety."]
      ],
      principle: "Reg. 25 係成張表格架構最重要嘅「完工證明連鎖」！面試官最鍾意考你三條數字題：\n① **點解有 7 日 + 7 日（共約 14 日）接力？**\n如果只係普通建築（無涉 RSE/RGE），RC 7 日交畀 AP，AP 14 日內（由完工計）交 BD；如果涉及結構或岩土，RC 7 日交畀 RSE/RGE → RSE/RGE 收表起 **7 日內**核證結構／岩土安全交畀 AP → AP 收表起 **7 日內**連同自己份核證交 BD（記住新建築物係靠交 BA13/BA12 兼申請 OP/TOP，接住觸發 BO §21(7)/(8) 嘅 14 日計時！）。\n② **BA13 vs BA14 點分？** 只要產生法定《建築物條例》第 2(1) 條「New Building（新建築物）」就用 BA13（OP）或 BA12（TOP）；純 A&A 唔產生新建築物用 BA14（或精簡程序 BA14C）；拆卸用 BA14A（或精簡程序 BA14B）。\n③ **拆樓 BA14A 特別在要核證乜？** 唔止話「拆完」，Reg. 25(4)(b)–(c) 要同時核證「剩低嘅結構安全」同「受影響鄰地或街道有足夠安全度」（例如拆完樓後臨時擋土支撐拆走／永久支撐妥當）。",
      forms: [
        ["BA13", "新建築物完工證明兼申請入伙紙（OP）", "works"],
        ["BA12", "臨時建築或新建築物局部完工證明兼申請臨時入伙紙（TOP）", "works"],
        ["BA14 / BA14C", "不產生新建築物之工程或街道工程完工證明（一般／精簡）", "works"],
        ["BA14A / BA14B", "拆卸工程完工證明（一般／精簡程序）", "works"]
      ],
      boRefs: ["§2", "§4", "§9", "§21"],
      quiz: [
        ["涉及註冊結構工程師（RSE）監督嘅建築工程完工後，按 Cap. 123A 第 25(1) 及 (3) 條，由承建商到交上屋宇署嘅法定傳遞時間線係？", "RC 完工後 7 日內交證予 RSE → RSE 接獲後 7 日內核證結構安全交 AP → AP 接獲後 7 日內送交 BD", "RC、RSE 及 AP 各自喺完工當日起計 30 日內分開寄交 BD", "只須由 AP 自己喺完工後 28 日內核證，無須 RSE 或 RC 簽名", "第 25(1) 條規定 RC 7 日內交付；第 (3) 款規定 RSE/RGE 接獲後 7 日內核證結構／岩土安全交 AP，AP 接獲後 7 日內送交 BD。", "(1)-(3)"],
        ["一幢舊樓完成拆卸工程，按 Cap. 123A 第 25(4) 條，獲委任嘅 AP、RSE 及 RGE 須喺 14 日內向 BD 核證邊三件事？", "已按批圖完成拆樓、留喺地盤任何剩餘構築物結構安全、受影響任何土地或街道有足夠安全度", "只須證明廢料已經全部運離地盤，無須理會鄰地或街道安全度", "只需提交水務監督供水證明書即可當作完成拆卸", "第 25(4)(a)–(c) 條列明三大核證要件，確保拆完樓後唔會留低危樓、殘牆或失穩鄰近斜坡／街道（對應表格 BA14A / BA14B）。", "(4)"]
      ]
    },
    r25A: {
      part: "3",
      title: "供水證明書",
      enTitle: "Certificates as to supply of water",
      headings: {
        "(1)-(2)": "隨 BA13 呈交永久供水接駁證明書",
        "(3)": "水務監督接獲書面申請後 10 天內發出證明書"
      },
      entries: [
        ["(1)-(2)｜連同 Reg. 25(2) 完工證呈交", "凡按照 Cap. 123I 設有水廁、尿廁等便溺污水設備（第 (1) 款）或廢水設備／淋浴設備（第 (2) 款）嘅新建築物落成時，AP 須將以下證明書連同 Reg. 25(2) 完工證明書一併送交 BD：\n(a) **水務監督（Water Authority）**發出嘅證明書，表明已按 Cap. 123I 第 10A 條由水務設施永久接駁供水；或\n(b)-(c) 如經 BD 准許由地盤水井或其他水源供水，則由 AP 依 Cap. 123I 第 10A 條發出相關證明書。"],
        ["(3)｜水務署發證時限", "水務監督須喺接獲書面申請後 **10 天內**發出本條規定嘅供水證明書。"]
      ],
      english: [
        ["(1)-(3)", "(1)/(2) On the completion of any new building in which any water closet fitment ... or waste fitment or shower has been provided ... the AP shall send to the Building Authority together with the certificate referred to in regulation 25(2)— (a) a certificate by the water authority to the effect that a permanent connexion to the building of a supply of water from the waterworks has been made in accordance with regulation 10A of Cap. 123I... (3) The water authority shall issue a certificate required under this regulation within 10 days of receiving an application in writing therefor."]
      ],
      principle: "點解冇水紙就攞唔到 OP（入伙紙）？睇 BO §21(6)(e)：當局可就「規例規定之供水未妥為接駁」拒發 OP 或 TOP！呢個規例規定正正就係 Cap. 123A 第 25A 條聯同 Cap. 123I 第 10A 條。由水務署出紙（10 日內發出，實務即 WSD 合格證明），AP 連同 BA13 一齊遞上 BD。",
      forms: [["BA13", "申請 OP 時須夾附 Cap. 123A Reg. 25A 永久供水證明書", "works"]],
      boRefs: ["§21"],
      otherRegRefs: ["cap123i"]
    },
    r26: {
      part: "3",
      title: "註冊承建商及認可人士須在街道工程完成時發出證明書",
      enTitle: "Certificate to be given by registered contractor and authorized person on completion of street works",
      headings: {
        "(1)": "RC 街道工程完工後 7 天內交付證明書予 AP",
        "(2)": "AP 完工後 14 天內核證符合已批圖則並交 BD"
      },
      entries: [
        ["(1)", "就任何街道工程委任嘅 RGBC 或 RSC，須喺該街道工程完成後 **7 天內**，以指明表格（Form BA14）證明工程已按《建築物條例》及規例進行，並喺 7 天內將證明書交付有關 AP。"],
        ["(2)", "就該街道工程委任嘅 AP 須喺工程完成後 **14 天內**，喺承建商按第 (1) 款交付嘅指明表格上，證明工程已按建築事務監督批准嘅圖則進行，並喺 14 天內送交建築事務監督。"]
      ],
      english: [
        ["(1)-(2)", "(1) Within 7 days of the completion of any street works ... the RGBC or RSC shall, in the specified form, certify that such works have been carried out in accordance with the provisions of the Ordinance and regulations and shall, within the said 7 days, deliver such certificate to the AP. (2) Within 14 days of the completion of any street works ... the AP shall, in the specified form delivered to him ... certify that such works have been carried out in accordance with the plans approved in respect thereof by the Building Authority and shall, within the said 14 days, send such certificate to the Building Authority."]
      ],
      principle: "做完新私家街道或屋苑通路，都要交 BA14 完成街道工程核證！留意喺新樓發展項目，如果配套私家街道或通路未完成（未過 Reg. 26），屋宇署有權按 BO §21(6)(b) 條拒發新樓嘅入伙紙（OP）！",
      forms: [["BA14", "街道工程完工證明書（RC 7 日交 AP；AP 14 日內交 BD）", "works"]],
      boRefs: ["§2", "§21", "§29"],
      otherRegRefs: ["cap123g"]
    },
    r27: {
      part: "3",
      title: "已廢除（舊通知送達）",
      enTitle: "(Repealed L.N. 438 of 1990)",
      headings: "已由 1990 年第 438 號法律公告廢除",
      entries: [["(1)", "原文註明第 27 條已廢除（通知及命令送達現統一規定於《建築物條例》第 35 條）。"]],
      english: [["(1)", "(Repealed L.N. 438 of 1990)"]],
      principle: "已廢除條文；送達規定見主條例 BO §35。",
      boRefs: ["§35"]
    },
    r28: {
      part: "3",
      title: "就緊急工程聘用的認可人士、註冊結構工程師、註冊岩土工程師及註冊承建商須發出證明書",
      enTitle: "Certificate to be given by authorized person, registered structural engineer, registered geotechnical engineer and registered contractor engaged in respect of emergency work",
      headings: "緊急搶險受聘後 48 小時內交 BA7 核證",
      entries: [
        ["(1)", "每名受聘監督緊急工程嘅 AP、RSE 及 RGE，以及每名受聘進行任何緊急工程（Work of Emergency）嘅 RGBC、RSC 及 RMWC，須喺受聘後 **48 小時內**，喺為施行《建築物條例》第 19 條而指明嘅表格（Form BA7）上，證明其已受如此聘用。"]
      ],
      english: [
        ["(1)", "Every authorized person, registered structural engineer and registered geotechnical engineer engaged to supervise, and registered general building contractor, registered specialist contractor and registered minor works contractor engaged to carry out, any work of emergency shall, within 48 hours thereof, certify, on the form specified for the purposes of section 19 of the Ordinance, that he has been so engaged."]
      ],
      principle: "記住 BO §19 雙線通報：遇到山泥傾瀉、樓宇即時倒塌危險等緊急事故，業主可以先施工搶險唔使等 BA8 開工同意，但：\n① 業主／負責人須按 BO §19(1)(b) 盡快交 BA7 報備緊急工程及原因；\n② 同時受聘去監督或施工嘅 AP／RSE／RGE 及承建商，必須喺 **48 小時內**按 Cap. 123A 第 28 條喺 BA7 上核證自己已受聘，並要喺緊急狀態結束後 14 日內向 BD 報備及按規補圖！",
      forms: [["BA7", "緊急工程通知及 AP/RSE/RGE/RC 於 48 小時內核證受聘", "works"]],
      boRefs: ["§19"],
      quiz: [
        ["因暴雨引致護土牆有即時坍塌危險而按 BO §19 展開緊急搶險工程。根據 Cap. 123A 第 28 條，受聘監督或施工嘅 AP、RSE、RGE 及註冊承建商須於幾耐內在 BA7 核證已受聘？", "受聘後 48 小時內", "7 天內", "14 天內", "第 28 條規定所有就緊急工程受聘監督或施工嘅專業人士及承建商均須於 48 小時內喺 Form BA7 核證已受聘。", "(1)"]
      ]
    },
    r29: {
      part: "4",
      title: "要求批准的申請",
      enTitle: "Application for approval",
      headings: {
        "(1)-(1A)": "以 BA5 申請批圖及收費",
        "(2)": "分開呈交圖則（受 Reg. 11A 限制）",
        "(3)": "被 BO §16(1)(i)/(2)(f) 拒絕後補交視作新申請"
      },
      entries: [
        ["(1)-(1A)｜用 BA5 申請並收費", "(1) 除 Reg. 33（已獲同意工程改圖加建）另有規定外，申請批准建築工程或街道工程圖則須以指明表格（Form BA5）提出，並附同規例所需文件（如 Reg. 18 BA6、Reg. 18A 證明、Reg. 8/9 計算書）。(1A) 監督可收取訂明費用（見 Reg. 42 第 7/7A 項）。"],
        ["(2)｜可分階段入則", "受 Reg. 11A（半山區基礎與平整圖須一併交）規限下，任何一份或多於一份訂明圖則（例如先交地基圖、後交上蓋結構圖）可分開呈交申請批准。"],
        ["(3)｜拒批欠資料後補交當作新申請", "凡監督因 BO §16(1)(i) 或 §16(2)(f)（未有提供所需進一步圖則、計算或資料）拒絕批圖後，申請人其後補交進一步詳情或其他圖則，須**視為就該等曾遭拒絕嘅圖則提出一項新申請（Fresh Application）**。"]
      ],
      english: [
        ["(1)-(3)", "(1) Save as provided in regulation 33, application for approval of plans of building works or street works shall be made in the specified form and shall be accompanied by such documents as are required under these regulations. (2) Subject to regulation 11A, any one or more of such plans may be submitted for approval separately. (3) Without prejudice to regulation 30(3), the submission of further particulars or other plans consequent upon the refusal of the Building Authority to give his approval under section 16(1)(i) or (2)(f) of the Ordinance shall be deemed to be a fresh application..."]
      ],
      principle: "點解實際工程會「打樁圖（Foundation Plan）先交、上蓋（Superstructure）幾個月後先交」？就係因為 Reg. 29(2) 容許不同訂明圖則分開申請批准（除咗附表第 1 區要跟 Reg. 11A 地基連平整圖齊交）！\n另外 Reg. 29(3) 話你知：如果圖則因為欠缺資料畀 BD 按 BO §16(1)(i) 拒批，之後補交再審時係「新申請」，重新按 Reg. 30(3) 起計 30 或 60 日！",
      forms: [["BA5", "建築或街道工程批圖申請表格", "works"]],
      boRefs: ["§14", "§15", "§16"]
    },
    r30: {
      part: "4",
      title: "圖則的批准",
      enTitle: "Approval of plans",
      headings: {
        "(1)-(2)": "書面批准通知＋圖則蓋印簽署日期；可分開批准",
        "(3)": "BO §15 視為批准時限：60 日／60 日／30 日",
        "(4)": "BD 認為屬重大修訂須 30 日內通知"
      },
      entries: [
        ["(1)-(1A)｜點先算正式批准（Approval）", "建築事務監督批准呈交嘅圖則，須藉以下兩者示明：\n(a) 向申請批准嘅人送達書面通知；及\n(b) 喺圖則上蓋印、簽署及註明日期（結構計算書及岩土計算書除外）。\n(1A) 已如此示明批准嘅圖則須退回或提供予有關 AP、RSE 或 RGE。"],
        ["(2)｜分開批准", "經申請後，監督可就呈交嘅任何一份或多於一份圖則分開給予批准。"],
        ["(3)｜BO §15 視為批准期限（60 / 60 / 30 日）", "就《建築物條例》第 15 條而言，監督如未有以書面拒絕而須當作已批圖嘅期限為：\n(a) **首次呈交**監督批准嘅圖則：由呈交圖則當日起計 **60 天**；\n(b) 曾呈交批准嘅圖則，經極大範圍修改以致監督認為構成**重大修訂（Major Revision）**而再次呈交：由最後呈交當日起計 **60 天**；\n(c) 任何其他再次呈交批准嘅圖則（一般重交／輕微修改）：由最後呈交當日起計 **30 天**。"],
        ["(4)｜認定重大修訂須通知", "如監督認為再次呈交批准嘅圖則構成重大修訂，須喺最後呈交圖則當日起計 **不遲於 30 天**，通知獲委任嘅 AP、RSE 或 RGE（否則就跟 (3)(c) 30 日算，唔可以拖過第 30 日先突然話係 Major Revision 變 60 日！）。"]
      ],
      english: [
        ["(1)-(1A)", "(1) The approval by the Building Authority of a plan submitted to the Building Authority is to be signified by— (a) a notice in writing served on the person applying for the approval; and (b) the stamping, signing and dating of the plan (other than structural calculations or geotechnical calculations). (1A) A plan the approval of which is signified in accordance with paragraph (1)(b) must be returned or made available to the AP, RSE or RGE concerned."],
        ["(3)-(4)", "(3) For the purposes of section 15 of the Ordinance, the period after which the Building Authority shall be deemed to have given his approval of plans submitted to him shall be— (a) first time: 60 days; (b) extensively revised so as to constitute a major revision: 60 days; (c) any other plans submitted again: 30 days. (4) If the Building Authority is of the opinion that plans submitted again constitute a major revision, he shall notify the appointed AP, RSE or RGE accordingly, not later than 30 days from the date on which the plans were last submitted."]
      ],
      principle: "BD SE 最緊要守住嘅「審圖法定死線（Statutory Processing Clock）」就喺 Reg. 30(3)–(4)！\n① **點解計算書唔使蓋印？** Reg. 30(1)(b) 括號明言「結構計算書及岩土計算書除外（other than structural/geotechnical calculations）」——BD 只會蓋印及簽署批准繪圖圖則（Plans），唔會喺計算書本身蓋批准印！\n② **60 日 vs 30 日**：新入圖 60 日；如果係「Major Revision」都有 60 日，但 BD Case Officer 必須喺收圖 **30 日內**發信通知 AP/RSE/RGE 該批圖已被歸類為 Major Revision（同時涉及按第 42 條第 7A 項收費），否則第 30 日一過就會觸發 BO §15 視為批准！\n③ 留意輕微修訂（Minor Amendments，PNAP ADM-14）喺開工或完工前後之處理亦以唔構成 Major Revision 為前提。",
      boRefs: ["§14", "§15", "§16"],
      quiz: [
        ["以前已入則並曾被拒或需修改嘅圖則，今次再交屋宇署，BD 認為修改幅度極大構成 Major Revision（重大修訂）。按 Cap. 123A 第 30(3)–(4) 條，BD 有幾多日處理？", "有 60 日審批期，但監督必須喺最後交圖日起計不遲於 30 日內通知 AP/RSE/RGE 屬重大修訂", "自動有 90 日審批期，無須事先通知任何專業人士", "重交一律只有 28 日，絕無例外", "第 30(3)(b) 條給予重大修訂 60 日期，但第 30(4) 條強制規定須於 30 日內通知已委任之 AP、RSE 或 RGE。", "(3)-(4)"]
      ]
    },
    r31: {
      part: "4",
      title: "要求同意展開工程的申請",
      enTitle: "Application for consent to commence",
      headings: {
        "(1)": "以指明表格 BA8／BA8A 申請開工同意",
        "(2)": "拆卸工程開工申請必須附上動力機械操作員詳情"
      },
      entries: [
        ["(1)", "除第 (2) 款另有規定外，凡申請建築事務監督同意展開任何**經批准圖則（Approved Plans）**所顯示嘅建築工程或街道工程，必須以指明表格提出（一般用 Form BA8；符合條件同時批圖並申請開工同意用 Form BA8A）。"],
        ["(2)", "申請監督同意展開任何**拆卸工程**時，必須附同將會喺該拆卸工程中使用任何動力機械裝置或裝備（Powered Mechanical Plant or Equipment）嘅操作員之個人詳情、資格及經驗。"]
      ],
      english: [
        ["(1)-(2)", "(1) Subject to paragraph (2), any application for the consent of the Building Authority for the commencement of any building works or street works shown on any approved plans shall be made in the specified form. (2) The application for the consent of the Building Authority for the commencement of any demolition works must be accompanied by the personal particulars, qualifications and experience of the operators of any powered mechanical plant or equipment proposed to be used in the demolition works."]
      ],
      principle: "開工同意（Consent）必須建基於「已批准圖則」之上（或者行 APP-97 / BA8A 同時批圖＋同意安排如指定簡單基礎或 A&A）。拆樓工程由於重型機械（例如履帶挖掘機上樓頂拆樓）一旦操作不當極易造成樓板穿塌（亦見 Reg. 8(4)(d) 機械穩定報告），Reg. 31(2) 強制交 BA8 時就一定要交齊機械操作員資格及經驗（之後換人仲要按 Reg. 22(7) 7 日內報 BD）！",
      forms: [
        ["BA8", "申請同意展開建築工程或街道工程（Reg. 31）", "works"],
        ["BA8A", "申請一併給予圖則批准及展開建築工程同意", "works"]
      ],
      boRefs: ["§14", "§16", "§17"],
      otherRegRefs: ["cap123c"]
    },
    r32: {
      part: "4",
      title: "同意展開工程",
      enTitle: "Consent to commencement",
      headings: {
        "(1)": "以書面通知示明開工同意",
        "(2)": "可只就已批圖則中某部分給予開工同意",
        "(3)": "BO §15 視為同意展開工程時限：28 天"
      },
      entries: [
        ["(1)", "建築事務監督對展開建築工程或街道工程嘅同意，須藉向申請人送達**書面通知（Notice in Writing）**示明。"],
        ["(2)", "建築事務監督可同意展開圖則已獲批准嘅建築工程中**任何部分**（分階段同意，例如先發樁基試樁或某層動工同意）。"],
        ["(3)", "就《建築物條例》第 15 條而言，與當作已給予開工同意有關嘅期限為 **28 天**（必須同時受 BO §14A 監工計劃書規定及 §16(3) 前置條件限制）。"]
      ],
      english: [
        ["(1)-(3)", "(1) The consent of the Building Authority to the commencement of any building works or street works shall be signified by notice in writing served on the person applying therefor. (2) The Building Authority may give his consent to the commencement of any part of any building works the plans of which have been approved. (3) The period referred to in section 15 of the Ordinance in connexion with consent being deemed to have been given shall be 28 days."]
      ],
      principle: "記清三大數位同兩大陷阱：\n• 審圖（Reg. 30）：60 日（新／大改）或 30 日（重交）；**批開工同意（Reg. 32）一律 28 日**！\n• 陷阱 1（BO §14A）：如果工程規定要交監工計劃書（Supervision Plan）但申請開工同意時仲未交妥，第 14A(1) 條明文封死「視為同意」——就算過咗 28 日都唔當已獲同意開工！\n• 陷阱 2（Reg. 32(2)）：攞咗「Part 1 樁柱同意」唔等於可以開挖地庫或起上蓋，未取得涵蓋嗰一截嘅同意即開工可觸犯 BO §40(1AA)！",
      forms: [["BA8 / BA8A", "開工同意申請表格（28 日法定處理期）", "works"]],
      boRefs: ["§14", "§14A", "§15", "§16", "§17"]
    },
    r32A: {
      part: "4",
      title: "已廢除（舊地基特別同意）",
      enTitle: "(Repealed L.N. 233 of 1982)",
      headings: "已由 1982 年第 233 號法律公告廢除",
      entries: [["(1)", "原文註明第 32A 條已廢除。"]],
      english: [["(1)", "(Repealed L.N. 233 of 1982)"]],
      principle: "已廢除條文。"
    },
    r33: {
      part: "4",
      title: "建築工程及街道工程的改動或加建",
      enTitle: "Alterations or additions to building works and street works",
      headings: {
        "(1)-(1A)": "已獲開工同意工程如欲改圖加建須交書面申請＋改圖＋原同意書",
        "(2)": "BO §15 適用，28 天內視為同時給予批准及同意",
        "(3)": "喺改圖蓋印及將改圖加入原同意通知清單"
      },
      entries: [
        ["(1)-(1A)｜交改圖連原同意書", "(1) 如欲對已獲開工同意嘅建築工程或街道工程作出改動或加建，須以書面向監督申請，並附同：(a) 顯示該等改動或加建嘅圖則；及 (b) 根據 Reg. 32(1) 就該等工程發出嘅開工同意通知書。(1A) 監督可就該申請收取訂明費用（Reg. 42 第 7/7A 項）。"],
        ["(2)｜28 天時限", "《建築物條例》第 15 條適用於本申請，視為已給予同意嘅期限為 **28 天**。"],
        ["(3)｜批核示明方法", "監督批准根據本條呈交嘅圖則並同意展開當中所示工程時，須：(a) 按 Reg. 30 喺該等圖則蓋印簽署註明日期；及 (b) 將該等圖則加入原本開工同意通知書內嘅圖則清單。"]
      ],
      english: [
        ["(1)-(3)", "(1) Where it is desired to alter or add to any building works or street works for the commencement of which consent has been given, application shall be made in writing to the Building Authority and shall be accompanied by— (a) plans showing the alterations or additions; and (b) the notice of consent given under regulation 32(1)... (2) The provisions of section 15 of the Ordinance shall apply to such an application, and the period within which consent is to be deemed to have been given shall be 28 days. (3) ... (a) on the plans submitted in the manner prescribed by regulation 30; and (b) by adding such plans to the list of plans in the notice of consent."]
      ],
      principle: "實地盤施工中想改設計點行？用 Reg. 33（亦即日常喺 BA5/BA8 勾選對已有 Consent 工程之修訂或加建）！注意呢個「一站式修訂」正正解釋點解第 (2) 款審批期限係 **28 日**（唔係 60 日）——同時批准改動圖則並將新圖加入原有開工同意通知書（Reg. 33(3)(b)）！但若屬「重大修訂」亦會相應牽涉 Reg. 30 及 Reg. 42 核對。",
      forms: [["BA5 / BA8A", "申請修改已獲同意展開之工程圖則並納入原同意清單", "works"]],
      boRefs: ["§14", "§15"]
    },
    r34: {
      part: "4",
      title: "同意恢復暫停的工程",
      enTitle: "Consent to the resumption of suspended work",
      headings: "按 BO §20 恢復已撤銷同意時喺原同意通知批註",
      entries: [
        ["(1)", "凡建築事務監督根據《建築物條例》第 20 條（開工同意後 3 個月無開工或工程暫停滿 3 個月導致同意自動撤銷後），續期／恢復（renews）展開任何建築工程或街道工程嘅同意時，須喺有關嘅開工同意通知書上批註（Endorse a note）該項續期（實務配合 Form BA9 提交）。"]
      ],
      english: [
        ["(1)", "Where under the provisions of section 20 of the Ordinance the Building Authority renews his consent for the commencement of any building works or street works he shall endorse a note of such renewal on the notice of consent relating to the building works or street works."]
      ],
      principle: "對應 BO §20：攞咗 BA8 開工同意後如果 3 個月都無開工，又或者開咗工但地盤停頓咗 3 個月，原來個 Consent 依法當作撤銷！復工前唔可以「偷雞開機」，要交 **Form BA9**（附上原有開工同意書）申請續期恢復，等 BD 按 Reg. 34 批註（Endorse）先可復工。",
      forms: [["BA9", "申請恢復原本嘅開工同意（須附上原有開工同意通知書）", "works"]],
      boRefs: ["§20"]
    },
    r35: {
      part: "5",
      title: "本部所施加的職責對本條例或其他規例所施加的任何其他職責並無損害",
      enTitle: "Duties imposed by this Part not to prejudice any other duties imposed by Ordinance or other regulations",
      headings: "Part 5 職責疊加而不取代 BO 或其他規例責任",
      entries: [
        ["(1)", "第 5 部（Reg. 36–41）向 AP、RSE、RGE、RGBC、RSC 或 RMWC 施加嘅各項職責，並無損害《建築物條例》或其他規例（例如 BO §4(3)、§9(5)–(6)、Cap. 123C 拆樓規例）向佢哋施加嘅任何其他職責。"]
      ],
      english: [
        ["(1)", "The duties imposed, by the regulations in this Part, upon an AP, RSE, RGE, RGBC, RSC or RMWC appointed in respect of building works or street works shall be without prejudice to any duties imposed ... by any other provision of the Ordinance or regulations."]
      ],
      principle: "唔好以為做足 Reg. 36–41 就唔使理 BO §4(3)（例如發現已批圖則有錯一旦施工會違反規例時通報 BD）或 Cap. 123C 拆樓安全規定——所有法定義務全部係累積（Cumulative），兩者並存！",
      boRefs: ["§4", "§9"]
    },
    r36: {
      part: "5",
      title: "認可人士向註冊承建商提供建築工程或街道工程圖則文本的職責",
      enTitle: "Duty of authorized person to supply copy of plans of building works or street works to registered contractor",
      headings: {
        "(1)": "AP 須向承建商提供全部蓋印已批圖則及監工計劃書",
        "(2)": "確保 RSE/RGE 製備並獲批之結構／岩土圖則亦交予承建商"
      },
      entries: [
        ["(1)", "獲委任嘅認可人士（AP）須向就工程獲委任嘅 RGBC、RSC 及 RMWC 提供：(a) 建築事務監督按 Reg. 30 **蓋印、簽署及註明日期嘅每一份已批准圖則**副本；及 (b) 該工程任何**監工計劃書**（Supervision Plan）副本。"],
        ["(2)", "凡結構詳圖或岩土詳圖係由 RSE 或 RGE 製備並獲監督批准，AP 有責任**確保（ensure）**向該等註冊承建商提供有關副本。"]
      ],
      english: [
        ["(1)-(2)", "(1) The AP appointed ... shall supply to the RGBC, RSC and RMWC appointed in respect thereof a copy, stamped, signed and dated, in accordance with regulation 30, by the Building Authority, of every plan approved by the Building Authority and a copy of any supervision plan... (2) Where the structural details or geotechnical details have been prepared by an RSE or an RGE and approved by the Building Authority it shall be the responsibility of the AP to ensure that the RGBC, RSC and RMWC are supplied with a copy thereof."]
      ],
      principle: "點解地盤成日講「唔可以用 For Construction 非批准草圖當批准圖開工」？Reg. 36 規定 AP 交畀承建商嘅圖，必須係 BD 按 Reg. 30 蓋印簽署註明日期嘅「正式已批准圖則文本（Approved Plans）」加監工計劃書，先至方便承建商按 Reg. 40 長期放喺地盤照圖施工！即使結構圖係 RSE 畫、岩土圖係 RGE 畫，統籌人 AP 喺 Reg. 36(2) 下仍然有法律責任確保承建商收到！",
      boRefs: ["§4", "§39A"]
    },
    r37: {
      part: "5",
      title: "認可人士、註冊結構工程師或註冊岩土工程師的職責",
      enTitle: "Duty of authorized person, registered structural engineer or registered geotechnical engineer",
      headings: {
        "(1)": "AP 定期監督（Periodical Supervision）整體工程",
        "(2)": "RSE／RGE 定期監督結構／岩土工程",
        "(3)-(4)": "按監工計劃書委任 TCP；監督有權拒絕或撤銷 TCP 委任"
      },
      entries: [
        ["(1)｜AP 定期監督", "獲委任嘅 AP 須作出所需嘅**定期監督（Periodical Supervision）**及檢查，以確保建築工程或街道工程**大體上符合（in general accordance with）**《建築物條例》、規例、已批准圖則、監工計劃書（如需要）及監督施加嘅任何命令或條件。"],
        ["(2)｜RSE / RGE 定期監督", "獲委任嘅 RSE 或 RGE 須作出所需嘅**定期監督**及檢查，以確保結構工程或岩土工程**大體上符合**條例、規例、已批准圖則、監工計劃書（如需要）及監督施加嘅任何命令或條件。"],
        ["(3)-(4)｜專業團隊 TCP 委任與把關", "(3) 凡須備有監工計劃書，AP、RSE 及 RGE 須各自按規定喺每個地盤委任適當數目嘅**適任技術人員（Technically Competent Persons，TCP）**作所需監督（T1–T5 級別見《地盤監督作業守則》）。\n(4) 監督如唔信納所委任 TCP 嘅資歷或經驗足以執行職責，有權**拒絕或撤銷（reject or revoke）**該項 TCP 委任。"]
      ],
      english: [
        ["(1)-(2)", "(1) The AP ... shall give such periodical supervision and make such inspections as may be necessary to ensure that the building works or street works are being carried out in general accordance with the provisions of the Ordinance and regulations, the plans approved ... the supervision plan ... and any order made or condition imposed ... (2) The RSE or RGE ... shall give such periodical supervision and make such inspections as may be necessary to ensure that the structural works or geotechnical works ... are being carried out in general accordance with..."],
        ["(3)-(4)", "(3) Where a supervision plan is required, the AP, the RSE and the RGE are each required to appoint such number of technically competent persons as appropriate to give such supervision as may be required under the supervision plan on each site... (4) The Building Authority has the power to reject or revoke the appointment of any person as a technically competent person appointed under paragraph (3)..."]
      ],
      principle: "BD SE 面試最經典必考對比題：AP/RSE/RGE（Reg. 37）同註冊承建商（Reg. 41）監工責任有咩唔同？\n① **監督密度**：專業團隊係 **Periodical Supervision（定期監督）**；承建商係 **Continuous Supervision（持續監督）**。\n② **合規標準**：Reg. 37 寫「in **general** accordance with（大體上符合）」；Reg. 41 寫「in accordance with（嚴格按照）」！因為 AP/RSE/RGE 唔可能親自企足 24 小時望實每個工人紮每條鐵，但有責任派駐 TCP（如 T3/T4/T5）同親臨視察關鍵工序（例如驗鋼筋、打樁終止標準、試壓、ELS 支撐拆裝）！\n③ 留意 Reg. 37(4)：如果地盤發現 TCP 無經驗或「掛名（Ghost TCP）」，BD 可以直接撤銷該 TCP 委任，從而觸發 Reg. 22(5) 自動停工！",
      forms: [["SP / Form A / B / C", "監工計劃書 TCP 委任、特定工作紀錄及不合格矯正報告", "works"]],
      boRefs: ["§4", "§14A", "§39A"],
      quiz: [
        ["比較 Cap. 123A 第 37 條（AP/RSE/RGE）同第 41 條（註冊承建商）嘅法定監工標準，邊個說法最精準？", "AP/RSE/RGE 須給予 Periodical Supervision（定期監督）以確保「大體上符合（in general accordance with）」；RC 須給予 Continuous Supervision（持續監督）以確保「按照（in accordance with）」", "兩者法律字眼完全一樣，全部都須由 RSE 24 小時在場", "只要已經委任 TCP，AP/RSE/RGE 就完全免除任何監督及檢查責任", "第 37(1)–(2) 條用 Periodical Supervision 及 in general accordance with；第 41(1) 條要求承建商 Continuous Supervision 及 in accordance with。", "(1)-(3)"]
      ]
    },
    r38: {
      part: "5",
      title: "認可人士或註冊結構工程師將第 24 條所指的通知呈交建築事務監督的職責",
      enTitle: "Duty of authorized person or registered structural engineer to submit to Building Authority notice under regulation 24",
      headings: "AP 收到卸任承建商 BA11 後 7 天內呈交 BD",
      entries: [
        ["(1)", "獲委任嘅認可人士（AP）須喺接獲根據 Reg. 24 向佢交付嘅卸任承建商通知書（Form BA11）後 **7 天內**，將該通知書呈交建築事務監督。（註：英文條文標題曾沿用歷史提述「AP or RSE」，現行正文責成 AP 呈交。）"]
      ],
      english: [
        ["(1)", "The authorized person appointed in respect of any building works or street works shall submit to the Building Authority, within 7 days of his receipt thereof, any notice to the Building Authority delivered to him under regulation 24."]
      ],
      principle: "呢條正正接住第 24 條形成兩棒「7 日＋7 日」：\n• 承建商停止受委任起 **7 日內**交 BA11 予 AP（Reg. 24）；\n• AP 收到 BA11 起 **7 日內**轉交 BD（Reg. 38）——確保承建商無得悄悄離場而隱瞞，亦確保 AP 知情並落實 Reg. 22(2) 停工！",
      forms: [["BA11", "AP 收到卸任承建商之 BA11 後 7 日內轉交屋宇署", "works"]],
      boRefs: ["§4", "§9"]
    },
    r39: {
      part: "5",
      title: "在建築工程或街道工程完成後進行額外檢查的費用",
      enTitle: "Fees in respect of additional inspection upon completion of building works or street works",
      headings: "違例或資料出錯引致額外完工巡查可向 AP/RSE/RGE 收費（$2,420）",
      entries: [
        ["(1)", "凡於任何建築工程或街道工程完成後，建築事務監督認為由於任何違反《建築物條例》或規例條文嘅情況，或者任何**不正確資料（Incorrect Information）**，以致有需要進行多於一次檢查，則監督可要求獲委任嘅 AP、RSE 或 RGE 就每一次額外檢查繳付訂明費用（按第 42 條第 8 項現為 **$2,420**）。"]
      ],
      english: [
        ["(1)", "Where, on the completion of any building works or street works, more than one inspection thereof is, in the opinion of the Building Authority, necessary by reason of any contravention of the provisions of the Ordinance or regulations or by any incorrect information, the AP, RSE or RGE appointed in respect thereof may be required to pay the prescribed fee in respect of every such additional inspection."]
      ],
      principle: "BD 派隊嚟做 OP Inspection（完工檢查，接住 BA13/BA14）時，如果發現現場同已批圖則不符（例如未做好欄杆、改咗結構未批、資料報錯）要 BD 人員再「翻啅（Re-inspection）」，唔係免費重新約期——BD 有法定權力按 Reg. 39 連同 Reg. 42 第 8 項向專業人士每次額外巡查收取 **$2,420**！",
      boRefs: ["§21"]
    },
    r40: {
      part: "5",
      title: "註冊承建商在地盤備存經批准圖則及監工計劃書的職責",
      enTitle: "Duty of registered contractor to keep approved plans and supervision plans on site",
      headings: "地盤長備全套已批圖則及監工計劃書供 BD 查閱",
      entries: [
        ["(1)", "獲委任嘅 RGBC、RSC 及 RMWC 須喺建築工程或街道工程嘅**地盤內備存（keep on the site）**由 AP、RSE 或 RGE 按 Reg. 36 向佢提供嘅所有已批准圖則及監工計劃書，並須於建築事務監督要求嘅時間向監督出示。"]
      ],
      english: [
        ["(1)", "The RGBC, RSC and RMWC appointed in respect of building works shall keep on the site of the building works or street works, and shall produce to the Building Authority at such times as he requires, all plans and supervision plans of the building works or street works supplied to him, in accordance with the provisions of regulation 36, by the AP, RSE or RGE appointed in respect thereof."]
      ],
      principle: "地盤審核（Site Audit）最基本檢查項目！BD 人員突擊巡查地盤時，有權要求即場睇「BD 蓋印簽署嘅已批准圖則（Approved Plans）」同「監工計劃書（Supervision Plan）」。地盤只擺無蓋印工作圖或電子草圖而攞唔出已批圖則副本，即違反 Reg. 40！",
      boRefs: ["§9", "§22", "§39A"]
    },
    r41: {
      part: "5",
      title: "註冊承建商監督的職責",
      enTitle: "Duty of registered contractor to supervise",
      headings: {
        "(1)": "施工期間持續監督（Continuous Supervision）",
        "(2)-(3)": "按監工計劃書委任承建商 TCP；BD 可拒絕或撤銷",
        "(4)-(6)": "備存監工紀錄供隨時查閱；最終完工證提交後保留至少 12 個月"
      },
      entries: [
        ["(1)｜持續監督", "獲委任嘅 RGBC、RSC 及 RMWC 須喺進行工程期間，給予**持續監督（Continuous Supervision）**，以確保工程係按照《建築物條例》、規例、已批准圖則、監督發出或施加嘅任何命令或條件，以及監工計劃書（如需要）進行。"],
        ["(2)-(3)｜承建商 TCP 委任", "(2) 凡須備有監工計劃書，按 BO §9 或 §9AA 獲委任嘅 RGBC、RSC 及 RMWC 須各自按規定喺每個地盤委任適當數目之 TCP。\n(3) 監督如唔信納受委 TCP 資歷或經驗足夠，有權拒絕或撤銷該項委任。"],
        ["(4)-(6)｜監工紀錄與 12 個月保留期", "(4) RGBC、RSC 及 RMWC 須備存與監督其受委地盤工程相關嘅活動及資料紀錄。\n(5) 建築事務監督可喺任何合理時間查閱第 (4) 款須備存嘅紀錄及資料。\n(6) 承建商須喺提交該地盤工程**最後階段完工證明書（Certificate on Completion of the Final Stage）後，將上述紀錄及資料保留至少 12 個月**。"]
      ],
      english: [
        ["(1)-(3)", "(1) The RGBC, RSC and RMWC ... shall, during the carrying out thereof, give continuous supervision thereto to ensure that the building works or street works, as the case may be, are carried out in accordance with ... (2) Where a supervision plan is required ... appoint such number of technically competent persons ... (3) The Building Authority has the power to reject or revoke..."],
        ["(4)-(6)", "(4) A RGBC, RSC and RMWC are required to keep records of activities and information relevant to the supervision of the building works or street works of any site for which they are appointed. (5) The Building Authority may inspect the records and information required to be kept under paragraph (4) at any reasonable time. (6) ... retain the records and information required to be kept under paragraph (4) for at least 12 months after the submission of the certificate on completion of the final stage of the building works or street works of the site."]
      ],
      principle: "第 41 條定義承建商駐地盤把關核心：\n① 承建商係做「Continuous Supervision（持續監督）」（通常透過註冊獲授權簽署人 AS 同 T1–T5 TCP 如地盤總管／安全及質量工程師全日駐場）。\n② Reg. 41(6) 常被問「做完交咗 BA13/BA14 可唔可以即刻銷毀地盤日誌（Site Supervision Log / Form A/B）？」——唔可以！法例規定由**提交最後階段完工證明書起計保留至少 12 個月**（方便入伙初期發現結構／防水或安全問題時追溯查閱施工紀錄）。",
      forms: [["SP / Form A / B / C", "承建商 TCP 監工計劃及活動／不合格矯正紀錄", "works"]],
      boRefs: ["§9", "§9AA", "§14A", "§22", "§39A"]
    },
    r42: {
      part: "6",
      title: "費用",
      enTitle: "Fees",
      headings: {
        "第 1–1A 項": "專業人士（AP/RSE/RGE/RI）入冊、保留及復名費",
        "第 2–4A 項": "承建商（RGBC/RSC）註冊、續期、復名及加添人士費",
        "第 7–7A 項": "批圖及重交圖則收費（新樓按面積；無樓面／A&A 按 A1 圖計）",
        "第 8–12 項": "額外完工巡查、排水測試及樓宇紀錄查閱／核證副本費"
      },
      entries: [
        ["第 1 項｜AP / RSE / RGE 收費", "• (a)(i) 申請列入每份名單／名冊：**$6,200**；(ii) 獲批後正式入冊：**$485**；\n• (b) 申請保留姓名（5 年）：**$1,350**；\n• (c) 申請重新列入名冊（復名）：**$210**。"],
        ["第 1A 項｜RI 收費", "• (a)(i) 免推薦申請人（§3(7AA)）申請費：**$990**；(ii) 一般 RI 申請費：**$4,400**；(iii) 獲批入冊（5 年）：**$1,580**；\n• (b) 申請續留（5 年）：**$1,240**；(c) 申請復名（5 年）：**$1,550**。"],
        ["第 2 & 4A 項｜RGBC / RSC 收費", "• 註冊申請基本費：**$7,030**（包個人或首名獲授權代表；每加一名代表另加 **$5,800**）；\n• 入冊（3 年）：**$1,460**；續期（3 年）：**$2,460**；除名後復名：**$1,220 ＋ $1,460**；\n• 註冊期內申請批准新增或更換代為行事人士（AS/TD）：每名 **$6,100**。"],
        ["第 7 & 7A 項｜批圖費用（Reg. 6(2), 29, 33）", "• 第 7 項：依 Reg. 6(2)、29 或 33 呈交之一般**再行呈交或修訂圖則（Resubmission）**：**免費**；\n• 第 7A(a) 新建築物新圖或重大修訂（Major Revision）：\n  – 新工業樓（≤20,000 m²）：每 100 m² **$2,740**（最低 **$10,400**）；>20,000 m²：每 100 m² **$2,200**（最低 **$547,100**）；\n  – 無須計算總樓面面積構築物（如變電站、貯油裝置、油站、碼頭）：每幅 **841 mm × 594 mm（A1）**或不足該面積 **$14,200**；\n  – 新非工業樓（≤10,000 m²）：每 100 m² **$4,340**（最低 **$10,350**）；>10,000 m²：每 100 m² **$3,480**（最低 **$434,400**）；\n• 第 7A(b) 不產生新建築物之 A&A 新圖或重大修訂：每幅 **841 mm × 594 mm** 或不足該面積 **$14,200**。"],
        ["第 8 & 9 項｜額外巡查及排水測試", "• 第 8 項（Reg. 39 額外完工檢查）：每次 **$2,420**（由 AP/RSE/RGE 繳付）；\n• 第 9 項（Cap. 123I Reg. 73(5) 排水額外測試）：**$925**（由 RGBC/RSC 繳付）。"],
        ["第 10–12 項｜查閱及核證樓宇紀錄（BO §36G）", "• 第 12 項（現場查閱同一檔案編號紀錄）：紙本 **$80**、微縮菲林 **$58**、電子紀錄 **$36**；\n• 第 11 項（普通副本）：視乎紙本／菲林／電子及之前曾否查閱收 **$1.4–$38**（文件）或 **$24–$135**（圖則）；\n• 第 10 項（經核證真確副本 Certified Copy）：文件收 **$8.0–$45**；圖則收 **$42–$155**。"]
      ],
      english: [
        ["Items 1–4A", "Prescribed fees for AP/RSE/RGE ($6,200 application, $485 inclusion, $1,350 5-yr retention, $210 restoration), RI ($990/$4,400 app, $1,580 5-yr inclusion, $1,240 retention, $1,550 restoration), and RGBC/RSC ($7,030 basic + $5,800 additional person, $1,460 3-yr entry, $2,460 renewal, $1,220+$1,460 restoration, $6,100 approval of appointed person)."],
        ["Items 7–12", "Item 7: Resubmission Free. Item 7A: New industrial/non-industrial GFA rates or $14,200 per 841 mm x 594 mm plan unit for non-GFA structures and A&A new/major revision plans. Item 8: Reg. 39 additional inspection $2,420. Item 9: Cap. 123I reg. 73(5) $925. Items 10–12: BO s.36G inspection ($80/$58/$36) and copy/certified copy fees."]
      ],
      principle: "雖然日常唔使死背所有銀碼，但做 SE 要明三件事：\n① 專業人士（AP/RSE/RGE/RI）註冊係 **5 年一續**；承建商（RGBC/RSC）係 **3 年一續**；\n② 點解 A&A 同沒有 GFA 嘅特別結構物（如變電站、大型招牌架、碼頭、貯油缸）要計「841 mm × 594 mm（即標準 A1 圖紙尺寸）」數目去收 **$14,200/張**？因為呢類圖沒辦法用樓面面積 m² 計價，所以畫幾多張圖紙（或分幾多張圖幅）就直接決定批圖費；\n③ 一般修訂重交（Resubmission，第 7 項）唔收錢，所以除非係 Major Revision（第 7A 項），否則打回頭補料或修改唔使再交圖則費（對應 Reg. 6(2)）。",
      boRefs: ["§3", "§8B", "§8C", "§8D", "§29", "§33", "§36G"]
    },
    r43: {
      part: "6",
      title: "已廢除（表格）",
      enTitle: "(Repealed L.N. 347 of 1993)",
      headings: "已由 1993 年第 347 號法律公告廢除（改由 BO §22(4) 指明表格）",
      entries: [["(1)", "原文註明第 43 條（連同附表）已廢除。自 1993 年起，各項 BA 法定表格不再寫死於規例附表內，改為由建築事務監督按《建築物條例》第 22(4) 條不時於憲報及屋宇署網站指明（Specified Forms）。"]],
      english: [["(1)", "(Repealed L.N. 347 of 1993)"]],
      principle: "點解規例入面成日寫「in the specified form（以指明表格）」，但翻勻成部 Cap. 123A 都搵唔到「BA4、BA5、BA14」呢啲字眼？就係因為 1993 年修例廢除第 43 條及附表，改由屋宇署署長按 **BO §22(4)** 靈活更新指明表格，無須每次改表格欄位都要經過立法會修例！",
      boRefs: ["§22"]
    },
    r44: {
      part: "7",
      title: "製備圖則的認可人士、註冊結構工程師或註冊岩土工程師向建築事務監督提供他所要求的資料的職責",
      enTitle: "Duty of authorized person, registered structural engineer or registered geotechnical engineer who has prepared plans to supply to Building Authority such information as he may require",
      headings: "製圖人士須按要求提供與圖則及工程有關資料",
      entries: [
        ["(1)", "凡製備任何已呈交建築事務監督批准嘅圖則嘅 AP、RSE 或 RGE，必須向監督提供佢就該等圖則或其上所示建築或街道工程所要求嘅資料。"]
      ],
      english: [
        ["(1)", "Every AP, RSE or RGE who has prepared any plans which have been submitted to the Building Authority for his approval shall supply to the Building Authority such information as he may require with regard to such plans or to the building works or street works shown thereon."]
      ],
      principle: "授權審圖人員（如 BD SE）發出審圖查詢或書面補料信（Query / Request for Further Information）要求製圖嘅 AP/RSE/RGE 解釋荷載路徑、結構假設或施工細節。配合 BO §16(1)(i)：如果無提供充分資料，BD 可以拒絕批圖。",
      boRefs: ["§16"]
    },
    r45: {
      part: "7",
      title: "認可人士、註冊結構工程師、註冊岩土工程師、註冊檢驗人員、註冊承建商等就更改營業地址須通知建築事務監督的職責",
      enTitle: "Duty of authorized person, registered structural engineer, registered geotechnical engineer, registered inspector, registered contractor, etc. to notify Building Authority of change of business address",
      headings: "更改營業地址須 14 天內以指明表格（BA24 等）通知 BD",
      entries: [
        ["(1)", "每名 AP、RSE、RGE、RI、RGBC、RSC 及 RMWC，如其營業地址有任何更改，須喺更改後 **14 天內**以指明表格（建築專業人士用 **Form BA24**；承建商按各自註冊更新表格）通知建築事務監督。"]
      ],
      english: [
        ["(1)", "Every authorized person, registered structural engineer, registered geotechnical engineer, registered inspector, registered general building contractor, registered specialist contractor and registered minor works contractor shall notify the Building Authority in the specified form of any change in the address at which he carries on business, within 14 days thereof."]
      ],
      principle: "點解改地址都要立法規管限 14 日報備？因為《建築物條例》第 35(1)(b) 條容許 BD 將法定通知、命令或紀律傳票用掛號郵遞寄往「最後為人所知嘅營業地點或住址」即視作送達！保持名冊地址準確，確保關鍵時刻搵得到責任人。",
      forms: [["BA24", "AP / RSE / RGE / RI 更改營業地址或聯絡資料通知書（14 日內）", "professionals"]],
      boRefs: ["§3", "§8A", "§35"]
    },
    r46: {
      part: "7",
      title: "建築事務監督在某些情況下要求新圖則的權力",
      enTitle: "Power of Building Authority to require new plans in certain cases",
      headings: "多次修訂原設計後可要求呈交竣工新圖（As-built / Record Plans）",
      entries: [
        ["(1)", "凡建築物原有設計曾經作出數次改動，且該等改動已顯示喺呈交監督批准嘅修訂圖則上，建築事務監督可要求向其交付顯示該建築物**已竣工狀況（as it has been completed）**嘅新圖則（對應 PNAP APP-13 呈交紀錄圖則 Record Plans）。"]
      ],
      english: [
        ["(1)", "Where several alterations have been made to the original design of a building and such alterations have been shown on amended plans submitted to the Building Authority for his approval, the Building Authority may require new plans to be delivered to him showing the building as it has been completed."]
      ],
      principle: "地盤邊起樓邊經 Reg. 33 交咗十幾次修訂圖則（Amended Plans），到申請入伙紙 OP 時成套圖則東拼西湊好難查閱；第 46 條授權 BD 喺呢種情況要求整合交一套乾淨嘅「竣工紀錄圖則（Record Plans）」，日後透過 BO §36C–36G 存檔供業主同市民喺 BRAVO（百樓圖網）查閱！",
      boRefs: ["§21", "§36C"]
    },
    r47: {
      part: "7",
      title: "根據本條例第 25 條發出的通知須附有圖則",
      enTitle: "Notice under section 25 of Ordinance to be accompanied by plan",
      headings: "交 BA15 重大更改用途通知須附 1:500 區劃圖（Block Plan）",
      entries: [
        ["(1)", "每份根據《建築物條例》第 25 條發出嘅通知（Form BA15），必須附同一份區劃圖（Block Plan，按 Reg. 13(3) 比例不少於 1:500），示明該建築物嘅尺寸與位置、建於其上之地段編號，以及其與毗連建築物之間嘅關係。"]
      ],
      english: [
        ["(1)", "Every notice under section 25 of the Ordinance shall be accompanied by a block plan showing the size and position of the building, the number of the lot on which it is erected and its relationship to adjoining buildings."]
      ],
      principle: "對應 BO §25（樓宇用途重大改變，例如商廈樓層改作學校或會所，須提早 1 個月交 BA15）：BA15 唔可以淨交一張表，必須按 Reg. 47 附交區劃圖示明地段編號同鄰樓關係，畀 BD 快速搵出檔案、查舊批准圖荷載及消防規格。",
      forms: [["BA15", "擬重大改變樓宇用途通知書（須附 Reg. 47 區劃圖）", "works"]],
      boRefs: ["§25"]
    },
    r48: {
      part: "7",
      title: "規例不適用於根據簡化規定展開的小型工程",
      enTitle: "Regulations do not apply to minor works commenced under simplified requirements",
      headings: "Cap. 123A vs Cap. 123N 雙軌分界線",
      entries: [
        ["(1)", "本規例（Cap. 123A）**不適用於**根據簡化規定（Simplified Requirements，見 BO §14AA）展開嘅小型工程（Minor Works）。"]
      ],
      english: [
        ["(1)", "These regulations do not apply in respect of minor works commenced under the simplified requirements."]
      ],
      principle: "呢條係 Cap. 123A 同 Cap. 123N 嘅「法律轉轍器（Legal Switch）」！\n• 如果做大型或一般工程（走 BO §14(1)）：全程跟 **Cap. 123A**（BA4/BA5/BA6/BA8/BA10/BA12–14、Reg. 37 定期監督、Reg. 41 持續監督及 12 個月紀錄）；\n• 如果工程符合 Cap. 123N 附表 1 並選擇按 BO §14AA 簡化規定展開：Cap. 123A 第 48 條即時將整部 Cap. 123A 剔除，全部委任、表格（MW01–MW05）、監工及豁免規則轉去 **Cap. 123N**《建築物（小型工程）規例》處理！\n⚠️ 注意：如果一項小型工程項目本身選擇行 BO §14(1) 入則批圖（而唔行簡化規定），就仍然適用 Cap. 123A（例如照交 BA5/BA8/BA10/BA14）！",
      boRefs: ["§2", "§14", "§14AA"],
      otherRegRefs: ["cap123n"],
      quiz: [
        ["業主聘用訂明註冊承建商，按《建築物條例》第 14AA 條簡化規定安裝一個第 II 級外牆簷篷。該工程應否跟從 Cap. 123A 提交 BA10 及 BA14？", "唔適用；Cap. 123A 第 48 條明文不適用於按簡化規定展開之小型工程，改按 Cap. 123N 提交 MW03 及 MW04", "必須同時交 BA10、BA14 同 MW03、MW04 兩套表格", "只須免交 BA5，但完工仍須按 Cap. 123A 第 25 條交 BA14", "Cap. 123A 第 48 條將按簡化規定展開之小型工程完全轉歸 Cap. 123N 規管。", "(1)"]
      ]
    },
    Schedule: {
      part: "Schedule",
      title: "附表（已廢除）",
      enTitle: "Schedule (Repealed L.N. 347 of 1993)",
      headings: "舊有訂明表格附表已廢除",
      entries: [["(1)", "原文註明原訂明表格附表已由 1993 年第 347 號法律公告廢除，改由建築事務監督根據《建築物條例》第 22(4) 條指明（見第 43 條附註）。"]],
      english: [["(1)", "(Repealed L.N. 347 of 1993)"]],
      principle: "自 1993 年起指明表格改由屋宇署署長按 BO §22(4) 發布，確保表格版本及電子呈交（ESH）格式可與時並進而無須修訂法例附表。",
      boRefs: ["§22"]
    }
  };

  // 3. Register complete Cap. 123A page module
  regModules[regId] = {
    id: regId,
    name: "Cap. 123A（管理規例）",
    eyebrow: "CAP. 123A · 《建築物（管理）規例》",
    title: "Cap. 123A《建築物（管理）規例》",
    intro: "全港建築工程從「入冊考牌、委任團隊、入則批圖、開工監工、換人停工到完工入伙」嘅行政心臟。掌握呢 48 條規例，就會徹底打通 BA1–BA24 所有表格同 AP／RSE／RGE／RC 嘅法責連鎖。",
    metrics: [
      ["Part 1–7（共 48 條）", "貫穿入冊、圖則、通知、審批、監工與收費"],
      ["60／30／28 日", "批圖（首次／重交）與開工同意法定死線"],
      ["BA1–BA24 ＋ SP", "一套規例串連專業人士與承建商全週期表格"]
    ],
    provisions,
    framework: {
      heading: "Cap. 123A 目錄｜由入冊到完工查邊一部？",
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
        ["Part 1（導言）", "交代規例名稱同專用詞彙，特別係 Bulk Excavation 同 9 項 Geotechnical Design Assumption。", ["123A:r2"], {
          title: "Part 1｜導言條文",
          summary: "引稱及釋義",
          groups: [["Preliminary", [
            ["123A:r1", "正式引稱為《建築物（管理）規例》（Cap. 123A）。"],
            ["123A:r2", "界定大型挖掘工程、岩土設計假定 (a)–(i)、印本形式、地盤平整圖及名冊等用語。"]
          ]]],
          ref: "admin"
        }],
        ["Part 2（專業人士及承建商）", "點考牌入冊（AP/RSE/RGE/RI/RGBC/RSC）、幾多年香港經驗，同點解要書面披露利益？", ["123A:r3", "123A:r5"], {
          title: "Part 2｜註冊與操守條文",
          summary: "入冊資格、面試及利益披露",
          groups: [["Registration & Conduct", [
            ["123A:r3", "AP、RSE、RGE 及 RI 入冊資格及香港本地實務經驗年資（3 年內連續 1 年／RI 7 年或 1–3 年）。"],
            ["123A:r4", "專業人士交 BA1 及出席註冊事務委員會面試規定（含 RI 免推薦途徑）。"],
            ["123A:r4A", "RGBC／RSC 申請註冊文件、董事及獲授權人士資料與委員會面試。"],
            ["123A:r5", "AP／RSE／RGE 須書面披露才可任承建商、買賣建材或收佣。"],
            ["123A:r5A", "RI 須書面披露不可暗中買賣建材或收佣（另受 BO §30D(7) 絕對禁任承建商限制）。"]
          ]]],
          ref: "admin"
        }],
        ["Part 3（圖則、證明書及通知）", "要交邊幾份圖、邊個簽（Reg. 12 簡易結構 5 門檻）、A&A BA6、開工前 BA10、離任停工（Reg. 22）、完工 7/14 日鏈！", ["123A:r8", "123A:r12", "123A:r18", "123A:r20", "123A:r22", "123A:r25"], {
          title: "Part 3｜圖則、證明書及通知全部條文",
          summary: "入則清單、簽圖分工、離任停工與完工核證",
          groups: [
            ["General（交付與填寫）", [
              ["123A:r6", "郵寄或辦公時間遞交 BD；不合規重交可收費（真誠誤解豁免）。"],
              ["123A:r6A", "已廢除（2021 年第 222 號法律公告）。"],
              ["123A:r7", "指明表格須清楚準確填妥並妥為簽署。"]
            ]],
            ["Plans（圖則清單、比例與簽圖）", [
              ["123A:r8", "建築工程（(1)(a)–(m)）及拆卸工程（(3)–(4)）訂明圖則、計算書及報告清單。"],
              ["123A:r9", "私家街道及通路街道工程訂明圖則（(a)–(f)）。"],
              ["123A:r10", "監督有權要求額外圖則、擴大詳圖及特殊物料規格。"],
              ["123A:r11", "印本圖則及相關文件須一式兩份；電子呈交亦可被要求補交印本。"],
              ["123A:r11A", "附表第 1 區（半山）基礎圖則須與地盤平整圖一併呈交。"],
              ["123A:r12", "AP / RSE / RGE 簽圖承責，及 Reg. 12(4) AP 自簽簡易結構五項條件。"],
              ["123A:r13", "建築圖 1:100（特大 1:200）、街道圖 1:2500/1:200/1:500/1:50 及區劃圖 1:500。"],
              ["123A:r14", "清楚繪製、禁鐵氰藍圖、一份文本著色區分新舊工程。"],
              ["123A:r15", "監督可拒收同一處所由 2 名或以上專業人士各自呈交之圖則。"],
              ["123A:r16", "已廢除。"]
            ]],
            ["Certificates & Notices（證明書與開工、換人、完工、急修）", [
              ["123A:r17", "已廢除。"],
              ["123A:r18", "A&A 遞圖同時交 BA6 穩定性證明（RSE 簽＋AP 副署）。"],
              ["123A:r18A", "隨圖交 BA5 製備圖則及合規證明書。"],
              ["123A:r19", "製圖 AP/RSE/RGE 不再受聘 7 日內書面通知 BD。"],
              ["123A:r20", "開工前 ≥7 日交 BA10 及申報專業方與承建商 TCP 資料。"],
              ["123A:r21", "已廢除。"],
              ["123A:r22", "換人／換 TCP／換拆樓機手 7 日內通知，及原任離任自動停工範圍。"],
              ["123A:r23", "BA4 委任確認；離任 7 日通知；因病離港 7 日內交 BA21 提名暫代。"],
              ["123A:r24", "卸任承建商 7 日內交 BA11 予 AP 並核證已做工程。"],
              ["123A:r25", "建築完工證明鏈（RC 7 日 → RSE/RGE 7 日 → AP 7/14 日；拆卸 14 日）。"],
              ["123A:r25A", "新樓 BA13 須附永久供水證明書（水務監督 10 日內發出）。"],
              ["123A:r26", "街道工程完工證明 BA14（RC 7 日交 AP；AP 14 日交 BD）。"],
              ["123A:r27", "已廢除。"],
              ["123A:r28", "BO §19 緊急工程受聘 AP/RSE/RGE/RC 須 48 小時內交 BA7 核證。"]
            ]]
          ],
          ref: "admin"
        }],
        ["Part 4（批圖及開工同意程序）", "60 日／30 日批圖、28 日開工同意、施工改圖（Reg. 33）同停工 3 月復工（BA9）！", ["123A:r30", "123A:r32"], {
          title: "Part 4｜批圖與同意程序條文",
          summary: "BA5 申請、視為批准／同意時限、改圖加建及復工批註",
          groups: [["Approval & Consent Procedure", [
            ["123A:r29", "BA5 批圖申請、分開呈交及被 §16(1)(i)/(2)(f) 拒後重交作新申請。"],
            ["123A:r30", "通知＋蓋印簽署批圖；BO §15 視為批准 60 日（首次／大改）或 30 日（重交）。"],
            ["123A:r31", "BA8/8A 開工同意申請；拆卸須附機械操作員詳情。"],
            ["123A:r32", "書面及分階段同意開工；BO §15 視為同意 28 日（受 §14A 限）。"],
            ["123A:r32A", "已廢除。"],
            ["123A:r33", "已獲同意工程改動加建：附改圖＋原同意書，28 日視為批核。"],
            ["123A:r34", "依 BO §20 恢復暫停工程同意時於原同意通知批註（BA9）。"]
          ]]],
          ref: "admin"
        }],
        ["Part 5（專業人士及承建商職責）", "定期監督（Reg. 37）vs 持續監督（Reg. 41）、地盤備存已批圖及保留監工紀錄 12 個月。", ["123A:r37", "123A:r40", "123A:r41"], {
          title: "Part 5｜監督、交表及額外巡查費",
          summary: "Part 5 全 7 條法定監工責任",
          groups: [["Duties on Site", [
            ["123A:r35", "本部職責無損條例及其他規例施加之其他職責。"],
            ["123A:r36", "AP 須向 RC 提供蓋印已批圖及 SP（包確保提供 RSE/RGE 圖則）。"],
            ["123A:r37", "AP/RSE/RGE 定期監督（in general accordance）及委任 TCP。"],
            ["123A:r38", "AP 收到 Reg. 24 卸任承建商 BA11 後 7 日內呈交 BD。"],
            ["123A:r39", "違例或錯資料致額外完工檢查可向 AP/RSE/RGE 收 $2,420。"],
            ["123A:r40", "RC 須於地盤備存所有已批圖及監工計劃書並應要求出示。"],
            ["123A:r41", "RC 持續監督（in accordance with）、委 TCP 及完工後保留紀錄 ≥12 個月。"]
          ]]],
          ref: "admin"
        }],
        ["Part 6（費用及表格）", "專業名冊（5 年）、承建商（3 年）、按面積或 A1 圖計批圖費及查閱樓宇紀錄收費。", ["123A:r42"], {
          title: "Part 6｜收費與指明表格演變",
          summary: "第 42 條收費表及已廢除第 43 條說明",
          groups: [["Fees & Forms", [
            ["123A:r42", "全部 12 類法定收費（名冊、批圖、重交免費、額外巡查、查冊副本）。"],
            ["123A:r43", "已廢除（指明表格改依 BO §22(4) 由監督訂明）。"]
          ]]],
          ref: "admin"
        }],
        ["Part 7（雜項及附表）", "改地址 14 日交 BA24、交竣工新圖（Reg. 46）、BA15 附區劃圖及第 48 條排除小型工程！", ["123A:r48"], {
          title: "Part 7 & 附表｜雜項與小型工程分界",
          summary: "補交資料、改地址、竣工圖、改用途區劃圖及排除簡化小型工程",
          groups: [["Miscellaneous & Schedule", [
            ["123A:r44", "製圖 AP/RSE/RGE 須應監督要求提供圖則或工程資料。"],
            ["123A:r45", "更改營業地址須 14 日內交指明表格（如 BA24）通知監督。"],
            ["123A:r46", "多次修改設計後監督可要求呈交竣工狀況新圖則。"],
            ["123A:r47", "BO §25 改用途通知（BA15）須附 ≥1:500 區劃圖示明地段及鄰樓。"],
            ["123A:r48", "本規例不適用於按 BO §14AA 簡化規定展開之小型工程（轉歸 Cap. 123N）。"],
            ["123A:Schedule", "已廢除（原舊版表格附表）。"]
          ]]],
          ref: "admin"
        }]
      ],
      ref: "admin"
    },

    // Interactive Flowchart using boWorkflows DSL
    workflow: [
      { label: "業主委任專業團隊（BO §4／Reg. 23｜BA4）", path: "", section: "123A:r23", note: "業主提交委任通知 ＋ AP/RSE/RGE 確認接受" },
      { label: "製備訂明圖則與簽圖分工（Reg. 8–15｜AP/RSE/RGE）", path: "", section: "123A:r12", note: "核對 Reg. 12(4) 五門檻決定可否免 RSE；岩土一律歸 RGE" },
      { label: "入則批圖＋BA5 製備證明＋A&A BA6 穩定性證明（Reg. 18, 18A, 29, 30）", path: "", section: "123A:r30", note: "首次／大改 60 日；一般重交 30 日（BO §15）" },
      { label: "申請開工同意（Reg. 31–32｜BA8／BA8A）＋開工前 ≥7 日交 BA10（Reg. 20）", path: "", section: "123A:r20", note: "28 日開工同意時限（受 BO §14A 監工計劃書及 TCP 申報限制）" },
      {
        label: "施工期間出現邊種情況？",
        branches: [
          {
            label: "正常推進工程",
            steps: [
              { label: "AP 供應蓋印已批圖及監工計劃書予 RC（Reg. 36）", path: "", section: "123A:r36" },
              { label: "AP/RSE/RGE 定期監督（Reg. 37）＋ RC 地盤存圖及持續監督（Reg. 40–41）", path: "", section: "123A:r41" }
            ]
          },
          {
            label: "團隊或 TCP 離任／病假",
            steps: [
              { label: "即刻自動停相關工程（Reg. 22(2)/(5)/(6)）或病假離港交 BA21（Reg. 23(2)）", path: "", section: "123A:r22" },
              { label: "卸任 RC 7 日內交 BA11 予 AP → AP 7 日轉 BD（Reg. 24 & 38）；7 日報新委任", path: "", section: "123A:r24" }
            ]
          },
          {
            label: "改圖／停工 3 月／急修",
            steps: [
              { label: "已同意工程改動加建（Reg. 33｜28 日）或停工 ≥3 月續同意（Reg. 34｜BA9）", path: "", section: "123A:r33" },
              { label: "緊急搶險：受聘 48 小時內交 BA7 核證（BO §19／Reg. 28）", path: "", section: "123A:r28" }
            ]
          }
        ]
      },
      {
        label: "工程完工，按類別走邊條證明鏈？",
        branches: [
          {
            label: "新建築物（OP/TOP）",
            steps: [
              { label: "RC 7 日 → RSE/RGE 7 日 → AP 7/14 日交 BA13/BA12 ＋ 供水證（Reg. 25, 25A）", path: "", section: "123A:r25", note: "水務監督 10 日內出供水證；觸發 BO §21(7)/(8) 14 日批證鐘" }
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
              { label: "AP/RSE/RGE 14 日內交 BA14A／BA14B 核證剩餘結構及鄰地安全（Reg. 25(4)）", path: "", section: "123A:r25" }
            ]
          }
        ]
      },
      { label: "最終完工後保留監工紀錄 ≥12 個月（Reg. 41(6)）＋按需交竣工新圖（Reg. 46）", path: "", section: "123A:r46", terminal: true }
    ],

    steps: [
      [
        "入冊同操守", "Part 2｜AP、RSE、RGE、RI 同承建商點樣考牌兼避開利益衝突？",
        "Cap. 123A 第 3、4 及 4A 條將 BO 第 3 同 8B 條嘅註冊程序具體化：AP（建築師／土木或結構 RPE／RPS）、RSE（結構 RPE 或獲委員會批准結構經驗嘅土木 RPE）同 RGE（岩土 RPE）都要具備申請前 3 年內「連續 1 年」香港實務經驗（第 3(6) 條），交 BA1 連同證明見註冊事務委員會面試。\n承建商（RGBC/RSC）按第 4A 條要交齊董事及獲授權代表（TD/AS）資格文件並接受面試。",
        "面試常問專業人士可唔可以兼做承建商或買賣建材？按第 5 條，AP/RSE/RGE 如果無以「書面」向委託人披露，就唔可以擔任承建商、做建材買賣或收任何佣金利益。第 5A 條對 RI 作同類建材／佣金披露要求；但更嚴格嘅係 BO 第 30D(7) 條直接絕對禁止監修 RI 兼任該驗樓修葺承建商。",
        "例子：土木界別 RPE（RPE Civil）想考 RSE，除咗有連續 1 年香港經驗外，仲要說服結構工程師註冊事務委員會佢具備足夠「結構工程」經驗。至於現職 AP/RSE 轉考 RI，只要前 7 年內有做過香港樓宇修葺保養項目，按第 3(4E) 及 (8) 條可免經 IRC 面試推薦入冊。",
        ["admin", "bo", "professionals"]
      ],
      [
        "訂明圖則", "Part 3｜入則究竟要交邊幾份圖？比例同著色有咩規矩？",
        "第 8 條（建築及拆卸工程）同第 9 條（街道工程）列出法定「訂明圖則清單」：包括樓面圖、立面、剖面、地盤平整圖（含 Cap. 123Q §21 穩定分析及設計假定出錯應變方案）、ELS 圖（含 Cap. 123Q §14 分析及監測）、基礎圖（附表第 2、4 區須附完整 A–E 岩土文件）、排水圖、區劃圖、圖解表、結構詳圖連一套計算書，以及拆樓各階段支撐同三份穩定性報告。",
        "第 13 條鎖死最低比例：建築圖及剖面至少 1:100（特大項目 BD 可接受 1:200）；區劃圖至少 1:500；街道位置圖 1:2500、平面及橫截面 1:200、標準道路截面 1:50。\n第 14 條要求印本用耐久物料、禁鐵氰藍圖，而且必須有一份「著色圖」清楚區分現有工程、新工程同新工程各部分；第 11A 條更規定半山區（附表第 1 區）基礎圖必須同地盤平整圖一齊呈交。",
        "例子：審理拆舊唐樓申請時，唔係淨睇幾張平面圖就算，你要按第 8(3)–(4) 條逐項核對有冇「拆樓順序圖、每層臨時撐柱圖、斜柵圍板安全措施、保護鄰樓及地底公共喉管報告」以及「重型機器放上樓面運作唔會壓冧樓板嘅穩定性計算書」。",
        ["admin", "newWorks", "practice"]
      ],
      [
        "簽圖分工", "Reg. 12｜AP、RSE 同 RGE 點分簽圖？邊五關唔過就一定要 RSE？",
        "第 12(1) 條確立 AP 簽署一般圖則並承擔全部責任；第 12(2) 條把「基礎圖（Reg. 8(1)(d)）、結構詳圖及計算（Reg. 8(1)(i)）同街道基礎結構（Reg. 9(f)）」強制歸 RSE；第 12(5) 條把一切岩土評估、地盤平整、ELS、第 2/4 區地基報告、GI 同拆樓岩土報告強制歸 RGE（毫無簡易豁免）。\n第 12(3)–(4) 條只喺五項條件全部符合下容許 AP 自簽基礎及結構圖。",
        "第 12(4) 條五項必齊條件（錯一項即要搵 RSE）：\n① 高度 ≤ 10 米；② 任何結構構件跨度 ≤ 6 米；③ 只用木、磚石、鋼、素混凝土或鋼筋混凝土；④ 基礎屬擴展基腳（Spread Footing），承載壓力 ≤ 300 kPa 且深 ≤ 2 米；⑤ 並無對任何現有由 RSE 設計嘅結構構件作出結構改動。",
        "例子：想喺現有屋苑平台上面起一間 4 米高、5 米跨度嘅單層鋼結構保安室，點解 AP 唔可以引用第 12(3) 條自簽？第一，保安室坐落喺現有由 RSE 設計嘅平台結構樓板上，唔係獨立坐落地泥之擴展基腳（不符 (d)）；第二，荷載傳落原 RSE 結構板或涉及接駁改動（觸及 (e)）！所以一樣要委任 RSE 簽 BA5 及 BA6。",
        ["admin", "newWorks"]
      ],
      [
        "入則批圖", "Reg. 18–18A, 29–30｜BA5、BA6 同 60／30 日審批時鐘點計？",
        "申請批圖要按第 29 條交 BA5（並含第 18A 條製備及合規證明）。如果屬於現有樓宇嘅修葺或 A&A，第 18 條要求喺「交圖則批准之時」同時提交 BA6 穩定性證明書——凡原樓須 RSE 者，必須 RSE 簽＋AP 副署。\n審圖時，第 10 條及第 44 條容許 BD 要求額外詳圖、物料規格及補料，第 15 條容許拒收同一處所 2 名以上 AP/RSE/RGE 各自交圖。",
        "根據第 30 條配 BO §15：\n• 首次入則：60 日；\n• 曾被拒／重交但大幅修改構成 Major Revision（重大修訂）：60 日（但 BD 必須於收圖 30 日內通知已委任專業人士，見第 30(4) 條，且按第 42 條第 7A 項收批圖費）；\n• 其他一般重交（Resubmission）：30 日（免費，見第 42 條第 7 項）。\n注意第 30(1)(b) 條指明 BD 只會喺繪圖圖則蓋印簽署，唔會在計算書本身蓋印！",
        "例子：有顧問公司遞交一份被按 BO §16(1)(i) 拒批過嘅圖則（按 Reg. 29(3) 屬新申請），今次改咗整幢大廈核心筒位置及樓層數目。Case Officer 必須喺收圖日起計 30 日內發信通知 AP/RSE 呢份屬於 Major Revision，先至可以引用 60 日審圖時限同按第 42 條追收 Major Revision 費用。",
        ["admin", "newWorks", "practice"]
      ],
      [
        "開工同監工", "Reg. 20, 31–34, 36–41｜BA8／BA10／SP／TCP 點運作？",
        "批圖後，第 31 條用 BA8（或同批同意 BA8A）申請開工同意（拆樓須交機械操作員資歷），第 32 條設定 28 日視為同意期限（但受 BO §14A 監工計劃書限制，未交計劃書唔會當作同意開工）。\n正式動工前**不少於 7 天**，第 20 條要求 AP 交 BA10（承建商委任通知、開工日及承建商承諾書），以及專業團隊及承建商各自交齊 TCP 資料。",
        "開工後 Part 5 分工：\n• AP 按 Reg. 36 交齊已蓋印批准圖及 SP 予承建商；\n• AP/RSE/RGE 按 Reg. 37 作「定期監督（Periodical Supervision）」以確保「大體上符合（in general accordance）」；\n• RC 按 Reg. 40 地盤備存全套已批圖及 SP，並按 Reg. 41 作「持續監督（Continuous Supervision）」確保嚴格「按照」規定，且須於提交最終完工證後保留監工紀錄**至少 12 個月**！",
        "例子：地盤開工後想改地下室牆厚，須按 Reg. 33 附原同意書交改圖（28 日批核，加入同意圖則清單）；如果獲批 BA8 後停工滿 3 個月，同意按 BO §20 撤銷，復工前須交 BA9 讓 BD 按 Reg. 34 於原同意書批註；遇緊急事故搶險則須於 48 小時內交 BA7 核證受聘（Reg. 28）。",
        ["admin", "newWorks", "supervision"]
      ],
      [
        "離任同換人", "Reg. 19, 22, 23, 24, 38｜誰辭職要停邊度？BA4、BA11、BA21 點交？",
        "人員更替制度環環相扣：\n• 遞圖階段離任：製圖 AP/RSE/RGE 7 日內書面報 BD（Reg. 19）；\n• 委任／離任：業主交 BA4 並附接受確認，離任專業人士 7 日內書面報 BD（Reg. 23）；\n• 病假或離港暫代：原任專業人士於提名後 7 日內交 BA21 連暫代確認（Reg. 23(2)）；\n• 承建商卸任：7 日內交 BA11 予 AP 核證已做部分（Reg. 24），AP 7 日內轉交 BD（Reg. 38）。",
        "最致命後果係第 22(2)、(5)、(6) 條嘅**自動停工機制**：施工期間一旦離任，AP 離任停「全部工程」、RSE 離任停「任何結構工程」、RGE 離任停「任何岩土工程」、RC 離任停「其負責工程」，TCP 離任則停「該 TCP 監督之部分」，直至委託人聘妥接任人並喺 7 日內書面通知 BD（BA4/BA10/TCP 通知）為止。",
        "例子：一幢新建大樓同時進行緊地庫 ELS（RGE 監督）、主樓結構（RSE 監督）同內部磚牆砌築。如果 RSE 突然辭職，RSE 須 7 日內通知 BD，地盤必須**即時停止所有結構工程**，直到業主委任新 RSE 交新 BA4 通知 BD 後先可復工；無關嘅非結構清拆雜物則另作別論。",
        ["admin", "newWorks"]
      ],
      [
        "完工同雜項", "Reg. 25–26, 39, 45–48｜BA12/13/14/14A/15/24 點收尾？",
        "完工核證實行明確時間鏈：\n• 承建商（RC）完工後 **7 日內**交完工證予 AP/RSE/RGE（Reg. 25(1)/26(1)）；\n• 無 RSE/RGE 者，AP 完工後 **14 日內**交 BD（BA13/BA12/BA14）；\n• 涉 RSE/RGE 者，RSE/RGE 收表後 **7 日內**核證結構／岩土安全交 AP，AP 收後 **7 日內**送交 BD（Reg. 25(3)）；\n• 拆卸工程由 AP/RSE/RGE 完工後 **14 日內**交 BA14A/14B（Reg. 25(4)）；\n• 新樓交 BA13 須附水務監督 10 日內發出之 Reg. 25A 供水證。",
        "收尾常見細節：\n• 完工巡查因違例或錯報資料要 BD 再巡查，可按 Reg. 39 每次向 AP/RSE/RGE 收 **$2,420**；\n• 歷經多次改圖後，BD 可按 Reg. 46 要求交整合竣工新圖（Record Plans）；\n• 改用途交 BA15 須按 Reg. 47 附 ≥1:500 Block Plan；專業人士及承建商改營業地址須 14 日內交 BA24 等（Reg. 45）；\n• 按 BO §14AA 簡化規定進行之小型工程，按 Reg. 48 完全唔適用 Cap. 123A！",
        "例子：A&A 工程現場完工，RSE 於 RC 交 BA14 後第 5 日核證結構安全交予 AP，AP 於第 12 日（即收到後第 7 日內）交上 BD。BD 派員檢驗發現走火門淨闊不足要再複檢，除要求修正外，亦可以引用 Reg. 39 向 AP 收取 $2,420 額外檢查費。",
        ["admin", "op", "nbwForms"]
      ]
    ],

    diagrams: {
      heading: "Cap. 123A 四大視覺圖解（BA 表格串連 × 法定時限 × 簽圖門檻 × 監工停工）",
      note: "一圖睇通所有數字同責任鏈，點擊上方流程圖或條文可直接互跳",
      ids: [
        "reg123a-ba-forms-lifecycle",
        "reg123a-statutory-clocks",
        "reg123a-reg12-signing-matrix",
        "reg123a-part5-supervision-handover"
      ]
    },

    formsTable: {
      heading: "BA1–BA24 表格實戰全覽表（Cap. 123A × BO 條文 × 提交人及時限）",
      columns: ["表格編號", "法定依據（Cap. 123A ／ BO）", "由邊個提交及簽署？", "法定時限與核心用途"],
      rows: [
        ["BA1 / BA1A / BA1B", "Reg. 3, 4, 42 ／ BO §3", "申請人／專業人士", "申請加入 AP/RSE/RGE/RI 名冊（BA1）、屆滿前 4 個月至 28 日申請 5 年保留（BA1A）、除名後 2 年內復名（BA1B）。"],
        ["BA2 / BA2A–C / RR2", "Reg. 4A, 42 ／ BO §8B–8D", "承建商（TD / AS）", "RGBC/RSC 首次申請註冊（BA2）、3 年續期（BA2A）、復名（BA2B）、批准 TD/AS（BA2C）及紀錄聲明（RR2）。"],
        ["BA24", "Reg. 45 ／ BO §3", "AP / RSE / RGE / RI", "更改營業地址或聯絡資料後 **14 日內**通知 BD。"],
        ["BA4", "Reg. 23, 22(1) ／ BO §4", "委託人（業主）＋專業人士確認", "通知委任 AP/RSE/RGE 及確認接受；換人時新委任於 **7 日內**通知 BD。"],
        ["BA5", "Reg. 18A, 29 ／ BO §14, §16", "製圖之 AP / RSE / RGE", "批圖申請兼製備及合規證明書（啟動 Reg. 30 60/30 日時限）。"],
        ["BA6", "Reg. 18 ／ BO §14, §16", "RSE 簽署＋AP 副署（無 RSE 樓由 AP）", "A&A 或修葺工程交 BA5 **同時**呈交之結構穩定性證明書。"],
        ["BA7", "Reg. 28 ／ BO §19", "業主／受聘 AP, RSE, RGE, RC", "緊急工程報備；受聘監督及施工者須於受聘後 **48 小時內**核證受聘。"],
        ["BA8 / BA8A", "Reg. 31, 32 ／ BO §14, §15", "AP", "申請開工同意（BA8）或同時批圖同意（BA8A）；拆樓須附機械操作員資歷；**28 日**時限。"],
        ["BA9", "Reg. 34 ／ BO §20", "AP", "獲同意後 3 個月未開工或停工 3 個月致同意撤銷，附原同意書申請恢復施工。"],
        ["BA10", "Reg. 20(1) ／ BO §9", "AP 通知＋RC 接受與承諾", "開工前 **不少於 7 日**提交承建商委任通知、開工日期及嚴格守法承諾書。"],
        ["BA11", "Reg. 24 & 38 ／ BO §9", "卸任 RC 簽交 AP → AP 轉 BD", "卸任 RC **7 日內**交 AP 核證已做部分；AP 接獲後 **7 日內**轉交 BD。"],
        ["BA12 / BA13", "Reg. 25, 25A ／ BO §21", "RC → (RSE/RGE) → AP", "新樓局部（TOP：BA12）或整幢（OP：BA13）完工證兼入伙申請；須附 Reg. 25A 供水證。"],
        ["BA14 / BA14C", "Reg. 25, 26 ／ BO §14", "RC → (RSE/RGE) → AP", "非產生新建築物之工程或街道工程完工證明（BA14C 為精簡程序）。"],
        ["BA14A / BA14B", "Reg. 25(4) ／ BO §14", "AP / RSE / RGE", "拆卸工程完工 **14 日內**交 BD，核證剩餘構築物安全及鄰地街道有足夠安全度。"],
        ["BA15 / BA16 / BA21", "Reg. 47, 23(2) ／ BO §25, §42, §4(2)", "業主／AP／RSE／RGE", "BA15 改用途前 1 月通知（附 1:500 Block Plan）；BA16 申請 §42 變通；BA21 病假離港 **7 日內**提名暫代。"],
        ["SP / SPA / BA20", "Reg. 20(2)-(3), 37, 41 ／ BO §14A, §39A", "AP / RSE / RGE / RC", "開工前 **≥7 日**呈報 TCP 資料（拆樓另交 BA20）；漏交 SP 不得視為同意開工（§14A）。"]
      ],
      note: "全部表格編號及最新線上提交途徑（ESH／RMWMS），可於屋宇署官方表格頁 <a href=\"https://www.bd.gov.hk/en/resources/forms/form_nbw.html\" target=\"_blank\" rel=\"noopener noreferrer\">新建築及 A&amp;A 表格 ↗</a> 及 <a href=\"https://www.bd.gov.hk/en/resources/forms/form_regp.html\" target=\"_blank\" rel=\"noopener noreferrer\">專業人士註冊表格 ↗</a> 核對。",
      ref: "nbwForms"
    },

    boCrossMap: {
      heading: "雙向互連對照：Cap. 123A 規例 ↔ 《建築物條例》（Cap. 123）主條文",
      columns: ["工程管理環節", "《建築物條例》（BO）授權或原則", "Cap. 123A 執行細則（點擊開條文視窗）"],
      rows: [
        ["專業人士註冊", "BO §3（設立 4 本名冊、5 年保留、2 年復名）", "第 3 條（資格與經驗）、第 4 條（BA1 面試）、第 42 條（收費）、第 45 條（BA24 改地址）。"],
        ["承建商註冊", "BO §8–8F（RGBC/RSC 名冊、3 年續期）", "第 4A 條（董事及 TD/AS 文件與面試）、第 42 條（基本及額外代表收費）。"],
        ["專業委任與替換", "BO §4（委任 AP/RSE/RGE 及病假暫代）", "第 5 條（利益書面披露）、第 19 條（遞圖離任 7 日）、第 22 條（換人與自動停工）、第 23 條（BA4/BA21）。"],
        ["承建商委任與替換", "BO §9（委任 RGBC/RSC 及持續監督）", "第 20(1) 條（開工前 ≥7 日交 BA10）、第 22 條（停工）、第 24 條＋第 38 條（BA11 7+7 日）。"],
        ["入則與審批時限", "BO §14(1)(a)、§15、§16、§17", "第 8–15 條（訂明圖則、Reg. 12 簽圖權責、比例著色）、第 18 條（BA6）、第 18A 條（BA5）、第 29–30 條（60/30 日）。"],
        ["開工同意與監工", "BO §14(1)(b)、§14A、§15、§39A", "第 20(2)-(3) 條（TCP）、第 31–33 條（BA8/8A 28 日）、第 36–41 條（定期 vs 持續監督、12 月紀錄）。"],
        ["復工與緊急工程", "BO §19（緊急工程）、BO §20（停工 3 月）", "第 28 條（48 小時交 BA7 核證受聘）、第 34 條（BA9 恢復同意批註）。"],
        ["完工、供水與入伙", "BO §21（OP/TOP、14/60 日、供水與表現檢討）", "第 25 條（7/7/14 日完工鏈及拆樓 BA14A）、第 25A 條（供水證 10 日）、第 26 條（街道 BA14）、第 39 條（巡查費）、第 46 條（竣工新圖）。"],
        ["改用途與小型工程分界", "BO §14AA（小型工程）、BO §25（改用途）", "第 47 條（BA15 附 1:500 Block Plan）、第 48 條（Cap. 123A 排除簡化小型工程 → 歸 Cap. 123N）。"]
      ],
      note: "上面列出嘅 BO 條號同 Cap. 123A 規例均可喺「逐款查閱全部條文」或各個小節直接點擊彈出對照閱讀。",
      ref: "admin"
    },

    extraTitle: "Cap. 123A 面試最常追問",
    extras: [
      ["點解成日將「BA5、BA6、BA8、BA10、BA14」連埋講？邊個管邊一條？", "一條線順住記：① BA4（Reg. 23／BO §4）先通知委任 AP/RSE/RGE；② BA5（Reg. 18A & 29／BO §14(1)(a)）入圖申請批圖兼核證合規，A&A 要同場加 BA6（Reg. 18）證明結構受得住改動荷載；③ BA8（Reg. 31–32／BO §14(1)(b)）拎開工同意；④ BA10（Reg. 20(1)／BO §9）開工前至少 7 日通知委任承建商兼交承諾書；⑤ 完工交 BA13/12/14/14A（Reg. 25–26／BO §21）。"],
      ["AP 可唔可以自己簽晒成幢小型屋宇嘅結構同地基圖則（唔請 RSE）？", "要同時過晒 Cap. 123A 第 12(4) 條全部五道門檻先得：高 ≤10 m、跨度 ≤6 m、只用木/磚石/鋼/素或鋼筋混凝土、擴展基腳 ≤300 kPa 且深 ≤2 m、無改動原由 RSE 設計之結構構件。但留意就算結構過到第 12(4) 條，只要工程觸及地盤平整或 ELS 等岩土工程，第 12(5) 條無任何簡易豁免，仍須另委 RGE 簽署。"],
      ["AP/RSE/RGE 嘅「定期監督」同承建商嘅「持續監督」喺法例點分？", "寫法截然不同：Reg. 37 要專業人士給予 Periodical Supervision（定期監督）以確保工程「in general accordance with（大體上符合）」條例及已批圖；Reg. 41 要承建商給予 Continuous Supervision（持續監督，駐場監管）以確保工程「in accordance with（嚴格按照）」條例、已批圖、條件及監工計劃書，且交完最終完工證後要保留紀錄至少 12 個月。"],
      ["點解有時攞咗 BA5 同 BA8，過咗幾個月先至可以交 BA10？會唔會過期？", "唔會即刻過期，因為開工同意（BA8）由「實際開工日期」之前至少 7 日先交 BA10（Reg. 20(1)）確定承建商同動工日。但要小心 BO §20：由發出 BA8 開工同意書嗰日起計滿 3 個月仲未正式開工，個 Consent 就會自動視作撤銷，到時就要再交 BA9 按 Reg. 34 申請恢復同意！"],
      ["如果地盤做緊樓宇工程期間，RSE 或者承建商突然唔做，工程點算？", "根據 Cap. 123A 第 22(2) 條，無須等 BD 發停工令，法律自動即停相關工程（RSE 停結構、RGE 停岩土、AP 停全部、RC 停其受委工程；TCP 離任則按第 (5)/(6) 款停該部分）。卸任 RC 7 日內交 BA11 予 AP 核證已做工程（Reg. 24），AP 7 日轉交 BD（Reg. 38）；業主須委任接任人並 7 日內以 BA4/BA10 通知 BD（Reg. 22(1)）後方可復工。"],
      ["如果做小型工程，洗唔洗跟 Cap. 123A 交 BA10 同留監工紀錄 12 個月？", "要睇揀邊條法定路線！如果按 BO §14AA「簡化規定」開展（交 MW01–MW05），Cap. 123A 第 48 條明文不適用，改為跟從 Cap. 123N《建築物（小型工程）規例》（例如第 I 級小型工程仍須備 SP 並按 Cap. 123N 呈報，但唔用 BA10/BA14）；但如果業主選擇行 BO §14(1) 一般程序入則做，就仍受 Cap. 123A 規管。"]
    ],

    cases: [
      [
        "案例 1｜A&A 加設鋼平台，AP 話自己簽 BA5 同結構圖就得，RSE 都唔使請？",
        "某 18 層高工業大廈業主想喺 3 樓加一個高 3.5 米、跨度 4 米嘅鋼結構夾層平台，鋼柱接駁落現有 3 樓主力樑及樓板。AP 話工程細過 10 米高又唔過 6 米跨度，可按 Cap. 123A Reg. 12(4) 由自己簽結構圖及 BA6。身為 BD 結構工程師應點判斷？",
        [
          "接納 AP 說法，因為高 ≤10m、跨度 ≤6m 且用鋼材",
          "拒絕接納：加荷及接駁現有 RSE 設計構件違反 Reg. 12(4)(e) 且非獨立擴展基腳，須委 RSE 簽圖及與 AP 副署 BA6",
          "要求業主改交 MW05 當第 III 級小型工程免批圖"
        ],
        1,
        "我會引用 Cap. 123A 第 12(3)–(4) 條指明五項條件須全部符合方可免委 RSE。該工業大廈由 RSE 設計，鋼柱接駁主力樑並增加現有結構荷載，不符合第 12(4)(d) 條擴展基腳及第 12(4)(e) 條不得改動現有 RSE 設計構件之條件，因此必須委任 RSE 交 BA4、簽署第 8(1)(i) 條結構圖則與計算書，並依第 18(2) 條由 RSE 簽署及 AP 副署 Form BA6。",
        "雖然個平台細過 10 米高同 6 米跨度，但佢直接棟喺原有由結構工程師計出嚟嘅大廈樓面同大樑上面，唔係獨立起喺泥地上面嘅細屋，所以法例仍然要求請一位註冊結構工程師（RSE）簽計數紙同埋同 AP 一齊簽穩固證明書（BA6）。"
      ],
      [
        "案例 2｜地盤施工中途，註冊承建商辭任兼停工",
        "一幢新商業樓做緊主樓上蓋結構，原本嘅 RGBC 因商業糾紛突然撤出並終止受委任。現場問：(1) 而家結構工程可唔可以繼續？(2) 原承建商、AP 同業主各自要喺幾多日內交咩表格？",
        [
          "繼續照起，只要由 AP 搵分判商頂住，30 日內補交通知",
          "依法必須立即停止其受委任嘅工程（Reg. 22(2)）；原 RC 7 日內交 BA11 予 AP 核證已做部分（Reg. 24），AP 接獲後 7 日內轉交 BD（Reg. 38）；業主委新 RC 並交 BA10 通知 BD 後方可復工",
          "只要 RSE 仍然在任，承建商辭職無需停工，亦無須交任何表格"
        ],
        1,
        "根據 Cap. 123A 第 22(2) 條，該承建商一旦變得不能或不願意行事，其受委任進行嘅建築工程必須立即停止（法定自動停工，無須等 BD 依 BO §23 出令）。卸任承建商須於 7 日內按第 24 條向 AP 提交 Form BA11 通知離任及核證已做工程合規；AP 須於接獲後 7 日內依第 38 條轉交 BD。業主另委新承建商後須依第 22(1) 及 20(1) 條於 7 日內通知 BD 並交齊 BA10 及 TCP 資料後方可復工（若停工逾 3 個月另須依 BO §20／Reg. 34 交 BA9）。",
        "當原承建商唔再負責呢單工程時，地盤必須即時停落嚟，唔可以搵其他人「接手直接做住先」。舊承建商要喺 7 日內交 BA11 證明自己做到嗰步為止都合資格合安全，交畀認可人士轉交屋宇署；業主請到新承建商並交妥 BA10 同通知屋宇署之後先可以復工。"
      ],
      [
        "案例 3｜收到 BA8 開工同意但監工計劃書仲未交，過咗 28 日當唔當同意開工？",
        "某深層地庫開挖項目已獲批 ELS 及基礎圖則，AP 隨後提交 Form BA8 申請開工同意，但仲未呈交符合《技術備忘錄》嘅監工計劃書（SP）。第 29 日地盤動工，AP 辯稱 Cap. 123A 第 32(3) 條寫 28 日未有書面拒絕即視為已同意（Deemed Consent）。呢個說法啱唔啱？",
        [
          "啱，28 日自動當作已批同意，就算無交 SP 都可開工",
          "唔啱！BO §14A(1) 明文阻止喺漏交所需監工計劃書時當作已獲開工同意，且 Reg. 20(2)-(3) 須開工前 ≥7 日交 BA10 及 TCP 資料，動工可觸犯 BO §40(1AA)",
          "只要現場有承建商工頭睇住，無須交 BA10 或 SP"
        ],
        1,
        "錯誤。雖然 Cap. 123A 第 32(3) 條配合 BO §15 訂明開工同意嘅視為批出期限為 28 天，但《建築物條例》第 14A(1) 條設有明文但書：如工程須提交監工計劃書而未交妥，不得當作已獲監督同意展開工程。此外，就算有開工同意，仍須依 Reg. 20(1)–(3) 於開工前不少於 7 天提交 Form BA10 及雙方 TCP 詳情。未獲同意動工可觸犯 BO §40(1AA)（最高罰款 $400,000、監禁 2 年及每日 $20,000）並招致 §23 停工令。",
        "法例雖然有「28 日無覆當批開工」嘅規定，但同時寫明如果項目本身要交監工計劃書（確保邊個駐場睇實安全）而未交齊，就唔會自動當批開工；再加上開工前最少 7 日要交 BA10 報邊間承建商幾時開工，所以第 29 日直接開機係違例開工。"
      ],
      [
        "案例 4｜新樓落成想盡快入伙，交 BA13 時發現未有水務署證明及 RSE 仲未簽證",
        "發展商想下星期交 BA13 申請入伙紙（OP），工程涉及 RSE 監督上蓋結構及已設衝廁淋浴設施。RC 今日剛向 RSE 交出完工證。由今日計起點交表先合法合規？",
        [
          "AP 今日可以即刻跳過 RSE 自己簽 BA13 交 BD，水紙入伙後先補交",
          "須依 Reg. 25(3) 由 RSE 於接獲 RC 證明後 7 日內核證結構安全交 AP，AP 收後 7 日內連同 Reg. 25A 永久供水證明書一併呈交 BA13 予 BD，從而啟動 BO §21(7)/(8) 嘅 14 日批證鐘",
          "新樓無須交 BA13，只須交 BA14 即可合法入伙"
        ],
        1,
        "須嚴格依循 Cap. 123A 第 25(3) 及 25A 條程序：RC 按第 25(1) 條交妥後，RSE 須於接獲後 7 日內核證新樓已按條例、規例及已批圖建成並於結構上安全，交付 AP；AP 於接獲後 7 日內連同第 25A 條規定之永久供水證明書（由水務監督接獲書面申請後 10 日內發出）及消防處證明（BO §21(6)(d)）一併呈交 BA13 予 BD。BD 收妥申請後（或受第 21(8) 條表現檢討 60 日起計規則規範），按 BO §21(7) 進入 14 日批發 OP 期。",
        "新樓申請入伙紙（BA13）唔可以跳步驟：要等承建商交證、註冊結構工程師確認結構安全、再由認可人士夾埋水務署嘅永久供水證明（Reg. 25A）同消防證明一齊遞交，屋宇署先會正式處理並喺規定 14 日內決定批出佔用許可證。"
      ]
    ],
    refs: ["admin", "bo", "nbwForms", "professionals", "newWorks", "supervision", "op", "practice"],
    next: ["cap123c", "下一條規例：Cap. 123C（拆卸工程規例）"]
  };
})();
