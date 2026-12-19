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

  // 1. Register 7 main + 5 RGE specialized colorful SVG diagrams in boDiagramCatalog
  Object.assign(boDiagramCatalog, {
    "reg123a-ba-forms-lifecycle": [{
      caption: "Cap. 123A 全週期 BA Form 實戰串連圖｜由入冊、委任、入則批圖、開工監工到完工入伙",
      ariaLabel: "Cap. 123A 各階段法定表格流程：一、註冊與改地址用 BA1、BA1A、BA1B、BA2、BA2A 至 C、BA24（AP/RSE/RGE/RI 與 RGBC/RSC/RMWC 均於 14 日內報改地址）；二、委任專業人士用 BA4（病假暫代用 BA21）；三、入則批圖用 BA5 連製備證明，修葺或改建加建用 BA6 穩定性證明；四、開工同意用 BA8 或 BA8A（復工用 BA9）；五、開工前最少七日交 BA10（ESH 數碼簽署可申請 §42 變通縮至 1 日）及監工計劃書 SP 或 BA20；六、中途換人承建商七日內交 BA11 畀 AP 轉交 BD，緊急搶修四十八小時內交 BA7；七、完工交 BA12 臨時入伙紙、BA13 入伙紙連供水證明、BA14（非新樓或街道工程）或 BA14C（只限非新樓精簡程序）、BA14A 或 BA14B 拆卸工程；八、改用途 BA15 連區劃圖，變通申請用 BA16。",
      viewBox: "0 0 720 626",
      svg: `
        <rect width="720" height="626" rx="16" fill="#f3f7f4"/>
        <g font-family="'Noto Sans HK','PingFang HK','Microsoft JhengHei',sans-serif">
          <rect x="16" y="14" width="688" height="58" rx="10" fill="#102820"/>
          <text x="360" y="39" text-anchor="middle" fill="#ffffff" font-size="18" font-weight="800">Cap. 123A 法定表格全週期｜一圖串連 BA1–BA24 同監工計劃書</text>
          <text x="360" y="59" text-anchor="middle" fill="#cde3d6" font-size="12.5">《建築物（管理）規例》Part 2 至 Part 7 · 第 48 條唔適用於按 Cap. 123N 簡化規定做嘅小型工程</text>

          <!-- Row 1: Stage 1 & 2 -->
          <rect x="16" y="86" width="332" height="114" rx="10" fill="#e8f3ee" stroke="#2f7058" stroke-width="1.8"/>
          <rect x="28" y="96" width="96" height="22" rx="6" fill="#175b47"/>
          <text x="76" y="111" text-anchor="middle" fill="#fff" font-size="11.5" font-weight="700">① 入冊與委任</text>
          <text x="134" y="112" fill="#12382c" font-size="13.5" font-weight="800">考牌入冊（Reg. 3–4A）及搵團隊</text>
          <text x="28" y="136" fill="#1f3b31" font-size="12" font-weight="700">BA1 / BA1A / BA1B｜AP/RSE/RGE/RI 入冊·續期·復名</text>
          <text x="28" y="155" fill="#1f3b31" font-size="12" font-weight="700">BA2 / BA2A–C / RR2 / BA27｜RGBC/RSC 入冊及人事</text>
          <text x="28" y="174" fill="#175b47" font-size="12" font-weight="800">BA24（Reg. 45）｜專業人士及承建商 14 日內報改地址</text>
          <text x="28" y="191" fill="#175b47" font-size="12" font-weight="800">BA4（Reg. 23）｜業主委任 AP/RSE/RGE ＋ 接受確認</text>

          <path d="M348 143 H370" stroke="#426356" stroke-width="2.5" fill="none"/>
          <polygon points="372,143 364,138 364,148" fill="#426356"/>

          <rect x="372" y="86" width="332" height="114" rx="10" fill="#eaf2fb" stroke="#35689b" stroke-width="1.8"/>
          <rect x="384" y="96" width="96" height="22" rx="6" fill="#215387"/>
          <text x="432" y="111" text-anchor="middle" fill="#fff" font-size="11.5" font-weight="700">② 入則與批圖</text>
          <text x="490" y="112" fill="#17385c" font-size="13.5" font-weight="800">交圖同簽名（Reg. 8–18A, 29–30）</text>
          <text x="384" y="136" fill="#1b3a5c" font-size="12.5" font-weight="700">BA5｜入則批圖申請 ＋ Reg. 18A 畫圖合規聲明</text>
          <text x="384" y="156" fill="#1b3a5c" font-size="12.5" font-weight="700">BA6（Reg. 18）｜A&amp;A／修葺交原樓穩定性證明</text>
          <text x="384" y="176" fill="#215387" font-size="12" font-weight="700">時限：首次／大改 60 日 · 一般重交 30 日（Reg. 30(3)）</text>
          <text x="384" y="192" fill="#215387" font-size="11.5">※ 階段二（Stage 3 ESH 2024-06-30 全面適用電子入則）</text>

          <!-- Down arrow -->
          <path d="M538 200 V216 H182 V228" stroke="#426356" stroke-width="2.5" fill="none"/>
          <polygon points="182,230 177,222 187,222" fill="#426356"/>

          <!-- Row 2: Stage 3 & 4 -->
          <rect x="16" y="230" width="332" height="118" rx="10" fill="#fdf6e6" stroke="#b37819" stroke-width="1.8"/>
          <rect x="28" y="240" width="96" height="22" rx="6" fill="#9c620a"/>
          <text x="76" y="255" text-anchor="middle" fill="#fff" font-size="11.5" font-weight="700">③ 開工前把關</text>
          <text x="134" y="256" fill="#593706" font-size="13.5" font-weight="800">攞開工同意同交開工紙（Reg. 20, 31–32）</text>
          <text x="28" y="280" fill="#5c3a08" font-size="12" font-weight="700">BA8 / BA8A｜申請開工同意（Reg. 31–32｜28 日時限）</text>
          <text x="28" y="299" fill="#5c3a08" font-size="12" font-weight="700">BA10（Reg. 20(1)）｜開工 ≥7 日前（ESH 可申請 ≥1 日）</text>
          <text x="28" y="318" fill="#824d07" font-size="12" font-weight="700">SP / SPA / BA20（Reg. 20(2)-(3)）｜TCP 仍須 ≥7 日前</text>
          <text x="28" y="336" fill="#824d07" font-size="11.5">※ 漏交監工計劃書，過咗 28 日都唔當批開工（BO §14A）</text>

          <path d="M348 289 H370" stroke="#426356" stroke-width="2.5" fill="none"/>
          <polygon points="372,289 364,284 364,294" fill="#426356"/>

          <rect x="372" y="230" width="332" height="118" rx="10" fill="#fceeee" stroke="#b3443c" stroke-width="1.8"/>
          <rect x="384" y="240" width="96" height="22" rx="6" fill="#9c2b24"/>
          <text x="432" y="255" text-anchor="middle" fill="#fff" font-size="11.5" font-weight="700">④ 施工換人／應變</text>
          <text x="490" y="256" fill="#631b16" font-size="13.5" font-weight="800">監督、停工換人同搶修（Reg. 22–28, 33–41）</text>
          <text x="384" y="280" fill="#631b16" font-size="12" font-weight="700">BA11（Reg. 24、38）｜卸任 RC 7 日交 AP→AP 7 日轉 BD</text>
          <text x="384" y="299" fill="#631b16" font-size="12" font-weight="700">BA21（Reg. 23(2)）｜病假離港指定暫代 7 日內通知</text>
          <text x="384" y="318" fill="#631b16" font-size="12" font-weight="700">BA9（Reg. 34｜停 3 月復工）· BA7（Reg. 28｜48h 急修）</text>
          <text x="384" y="336" fill="#7c201b" font-size="11.5">※ Reg. 22(2),(5)-(6)：AP/RSE/RGE/RC/TCP 一離任即停</text>

          <!-- Down arrow -->
          <path d="M538 348 V364 H360 V376" stroke="#426356" stroke-width="2.5" fill="none"/>
          <polygon points="360,378 355,370 365,370" fill="#426356"/>

          <!-- Row 3: Stage 5 Completion (Full width) -->
          <rect x="16" y="378" width="688" height="132" rx="10" fill="#f3eefb" stroke="#6a489c" stroke-width="1.8"/>
          <rect x="28" y="388" width="110" height="22" rx="6" fill="#523082"/>
          <text x="83" y="403" text-anchor="middle" fill="#fff" font-size="11.5" font-weight="700">⑤ 完工交接鏈</text>
          <text x="148" y="404" fill="#321857" font-size="14" font-weight="800">Reg. 25、25A、26｜分清完工日同收表日，再計交表期限</text>

          <rect x="28" y="420" width="214" height="78" rx="8" fill="#ffffff" stroke="#c3b1e2"/>
          <text x="38" y="440" fill="#462275" font-size="13" font-weight="800">新建築物（OP / TOP）</text>
          <text x="38" y="460" fill="#2d1d47" font-size="12" font-weight="700">BA13（OP） / BA12（TOP）</text>
          <text x="38" y="478" fill="#4a3869" font-size="11.5">要夾埋 Reg. 25A 供水證明</text>
          <text x="38" y="492" fill="#4a3869" font-size="11.5">（水務監督 10 日內出紙）</text>

          <rect x="253" y="420" width="214" height="78" rx="8" fill="#ffffff" stroke="#c3b1e2"/>
          <text x="263" y="440" fill="#462275" font-size="13" font-weight="800">非新樓 A&amp;A · 街道工程</text>
          <text x="263" y="460" fill="#2d1d47" font-size="11.5" font-weight="700">BA14｜BA14C（僅限 A&amp;A）</text>
          <text x="263" y="478" fill="#4a3869" font-size="11.5">RC 7 日交證；AP 完工 14 日內</text>
          <text x="263" y="492" fill="#4a3869" font-size="11.5">（或收 RSE/RGE 後 7 日）</text>

          <rect x="478" y="420" width="214" height="78" rx="8" fill="#ffffff" stroke="#c3b1e2"/>
          <text x="488" y="440" fill="#462275" font-size="13" font-weight="800">拆卸工程（Reg. 25(4)）</text>
          <text x="488" y="460" fill="#2d1d47" font-size="12" font-weight="700">BA14A / BA14B（精簡）</text>
          <text x="488" y="478" fill="#4a3869" font-size="11.5">AP/RSE/RGE 14 日內交 BD</text>
          <text x="488" y="492" fill="#4a3869" font-size="11.5">確認剩餘結構同鄰地安全</text>

          <!-- Row 4: Stage 6 Other & Records -->
          <rect x="16" y="524" width="688" height="86" rx="10" fill="#ffffff" stroke="#a6bab0" stroke-width="1.5"/>
          <text x="30" y="548" fill="#175b47" font-size="13.5" font-weight="800">⑥ 完工留底同其他專用表格（Part 5 &amp; Part 7）</text>
          <text x="30" y="570" fill="#223b32" font-size="12.5" font-weight="700">• Reg. 41(6)：RC 交最後完工證明後留監工紀錄 ≥12 個月　• Reg. 46：改過好多次圖後 BD 可索竣工新圖</text>
          <text x="30" y="592" fill="#223b32" font-size="12.5" font-weight="700">• BA15（Reg. 47）：改用途前 1 個月通知＋1:500 區劃圖　• BA16：§42 變通　• BA17–19：臨時樓／棚架／圍板　• BA22–23：排水／油缸</text>
        </g>`,
      note: "按第 48 條，以 BO §14AA 簡化程序展開嘅小型工程，改按小型工程制度辦理。另可參閱 APP-60 指明表格清單。"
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

          <rect x="16" y="80" width="688" height="40" rx="8" fill="#fdecec" stroke="#c04740"/>
          <rect x="24" y="87" width="88" height="26" rx="6" fill="#a82c25"/>
          <text x="68" y="105" text-anchor="middle" fill="#fff" font-size="13" font-weight="800">48 小時內</text>
          <text x="124" y="105" fill="#5e1b17" font-size="13" font-weight="700">Reg. 28｜緊急工程（BO §19）：受聘嘅 AP / RSE / RGE / RC 要喺 BA7 簽紙確認接手</text>

          <rect x="16" y="128" width="688" height="40" rx="8" fill="#fef4df" stroke="#c2841d"/>
          <rect x="24" y="135" width="88" height="26" rx="6" fill="#a1650a"/>
          <text x="68" y="153" text-anchor="middle" fill="#fff" font-size="13" font-weight="800">開工 ≥7 日前</text>
          <text x="124" y="153" fill="#5c3804" font-size="12.5" font-weight="700">Reg. 20(1)-(3)｜AP 交 BA10（ESH 數碼簽可申請 §42 變通縮至 ≥1 日）＋ 雙方 TCP 仍須 ≥7 日前</text>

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
          <text x="462" y="270" fill="#183b61" font-size="12" font-weight="700">Reg. 25(2),(4) &amp; 26(2)｜無 RSE/RGE 時完工 14 日</text>
          <text x="462" y="289" fill="#183b61" font-size="12" font-weight="700">Reg. 45｜全部註冊人士及承建商 BA24 改地址</text>

          <rect x="16" y="308" width="336" height="54" rx="8" fill="#f3eefb" stroke="#6d4b9c"/>
          <rect x="24" y="322" width="76" height="26" rx="6" fill="#523082"/>
          <text x="62" y="340" text-anchor="middle" fill="#fff" font-size="13" font-weight="800">28 日</text>
          <text x="110" y="330" fill="#321857" font-size="12.5" font-weight="700">Reg. 32(3) &amp; 33(2)｜開工同意同</text>
          <text x="110" y="349" fill="#321857" font-size="12" font-weight="700">施工改圖視為批出（受 BO §14A 監工計劃限）</text>

          <rect x="368" y="308" width="336" height="54" rx="8" fill="#f3eefb" stroke="#6d4b9c"/>
          <rect x="376" y="322" width="76" height="26" rx="6" fill="#523082"/>
          <text x="414" y="340" text-anchor="middle" fill="#fff" font-size="13" font-weight="800">30 日</text>
          <text x="462" y="330" fill="#321857" font-size="12.5" font-weight="700">Reg. 30(3)(c) &amp; (4)｜一般重交圖則視為批</text>
          <text x="462" y="349" fill="#321857" font-size="12" font-weight="700">；BD 當作重大修訂要 30 日內通知</text>

          <rect x="16" y="370" width="688" height="44" rx="8" fill="#fff0e3" stroke="#bf6422"/>
          <rect x="24" y="379" width="88" height="26" rx="6" fill="#a14811"/>
          <text x="68" y="397" text-anchor="middle" fill="#fff" font-size="13" font-weight="800">60 日</text>
          <text x="124" y="397" fill="#5e2a07" font-size="12.5" font-weight="700">Reg. 30(3)(a)–(b)｜第一次入則或重大修訂視為批准（BO §15；Stage 2 樁基首交計 60 日）</text>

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
      note: "批圖睇第 30(3) 條，開工同意睇第 32(3) 條。兩者都要配合 BO §15 同 ADM-17 翌日起計曆日規則判斷。"
    }],

    "reg123a-reg12-signing-matrix": [{
      caption: "Reg. 12 簽圖權責矩陣｜AP vs RSE vs RGE（加 Reg. 12(4) 簡易結構 5 大門檻）",
      ariaLabel: "Cap. 123A 第 12 條簽圖權責分三欄：AP 簽一般建築圖則，同埋只限建築工程（唔包第 9(f) 條街道結構）符合 Reg. 12(4) 全部五個條件嘅簡易結構圖同計算；RSE 簽一般地基圖、結構詳圖、結構計算書及街道基礎結構圖（Reg. 8(1)(d)、8(1)(i) 同 9(f)）；RGE 簽第 12(5) 條指定八組岩土文件，包括水井、Reg. 8(1)(ba) 岩土評估、Reg. 8(1)(bb) 地盤平整岩土圖則（Part A）、Reg. 8(1)(bc) ELS >4.5m 岩土文件、Reg. 8(1)(d) 地基岩土文件、Reg. 8(1)(l) 附表地區 GI 圖、及 Reg. 8(3),(4)(c) 拆樓岩土報告。",
      viewBox: "0 0 720 492",
      svg: `
        <rect width="720" height="492" rx="16" fill="#f4f6f9"/>
        <g font-family="'Noto Sans HK','PingFang HK','Microsoft JhengHei',sans-serif">
          <rect x="16" y="14" width="688" height="52" rx="10" fill="#1b3a5c"/>
          <text x="360" y="37" text-anchor="middle" fill="#ffffff" font-size="17.5" font-weight="800">Cap. 123A Reg. 12｜邊個負責畫圖同簽名？（簽名＝承擔全部設計責任）</text>
          <text x="360" y="56" text-anchor="middle" fill="#cce0f5" font-size="12">Reg. 12(1) 原則：AP 統籌簽一般圖 → Reg. 12(2) 結構歸 RSE（Reg. 12(3)-(4) 例外）→ Reg. 12(5) 岩土一律歸 RGE</text>

          <!-- Three columns -->
          <rect x="16" y="80" width="218" height="218" rx="10" fill="#e8f3ee" stroke="#2c7358" stroke-width="1.8"/>
          <rect x="28" y="92" width="194" height="28" rx="6" fill="#175b47"/>
          <text x="125" y="111" text-anchor="middle" fill="#fff" font-size="13.5" font-weight="800">AP（認可人士）</text>
          <text x="28" y="140" fill="#12382c" font-size="12" font-weight="700">• 一般建築圖則 GBP（Reg. 12(1)）</text>
          <text x="28" y="160" fill="#12382c" font-size="12" font-weight="700">• 平面、立面、剖面、排水及</text>
          <text x="38" y="177" fill="#12382c" font-size="11.5">  街道工程一般圖則（Reg. 9(a)-(e)）</text>
          <text x="28" y="198" fill="#12382c" font-size="12" font-weight="700">• Reg. 12(3)-(4) 簡易結構</text>
          <text x="38" y="215" fill="#175b47" font-size="11.5" font-weight="700">  必須全中下面 5 關（只限建築工程）</text>
          <text x="28" y="236" fill="#12382c" font-size="12" font-weight="700">• Reg. 18 BA6 穩定性證明</text>
          <text x="38" y="253" fill="#12382c" font-size="11.5">  （原 RSE 樓須 RSE 簽 ＋ AP 副署）</text>
          <text x="28" y="276" fill="#9c2b24" font-size="11.5" font-weight="800">※ 唔可以代簽 Reg. 12(5) 岩土文件</text>

          <rect x="251" y="80" width="218" height="218" rx="10" fill="#eaf2fb" stroke="#2f6699" stroke-width="1.8"/>
          <rect x="263" y="92" width="194" height="28" rx="6" fill="#215387"/>
          <text x="360" y="111" text-anchor="middle" fill="#fff" font-size="13.5" font-weight="800">RSE（註冊結構工程師）</text>
          <text x="263" y="140" fill="#18385c" font-size="12" font-weight="700">Reg. 12(2) 指定要由 RSE 簽：</text>
          <text x="263" y="160" fill="#18385c" font-size="12" font-weight="700">• Reg. 8(1)(d)：地基圖則</text>
          <text x="263" y="179" fill="#18385c" font-size="12" font-weight="700">• Reg. 8(1)(i)：結構詳圖及計算書</text>
          <text x="263" y="198" fill="#18385c" font-size="12" font-weight="700">• Reg. 9(f)：街道基礎及結構圖</text>
          <text x="263" y="217" fill="#18385c" font-size="12" font-weight="700">• ELS 圖則及支撐計算（APP-57）</text>
          <text x="263" y="238" fill="#9c2b24" font-size="11.5" font-weight="800">※ Trap：Reg. 12(3)-(4) 例外唔包</text>
          <text x="263" y="255" fill="#9c2b24" font-size="11.5" font-weight="800">   Reg. 9(f) 街道基礎及結構圖！</text>
          <text x="263" y="276" fill="#215387" font-size="11.5" font-weight="700">※ 地盤平整純結構詳圖（ADM-15 Part B）</text>

          <rect x="486" y="80" width="218" height="218" rx="10" fill="#fef5e7" stroke="#b5771b" stroke-width="1.8"/>
          <rect x="498" y="92" width="194" height="28" rx="6" fill="#9c620a"/>
          <text x="595" y="111" text-anchor="middle" fill="#fff" font-size="13.5" font-weight="800">RGE（註冊岩土工程師）</text>
          <text x="498" y="138" fill="#5c3804" font-size="12" font-weight="700">Reg. 12(5) 指定八類條文：</text>
          <text x="498" y="156" fill="#5c3804" font-size="11.5" font-weight="700">• Reg. 8(1)(b)(iv)：水井岩土詳圖／計算</text>
          <text x="498" y="174" fill="#5c3804" font-size="11.5" font-weight="700">• Reg. 8(1)(ba)：GBP 岩土評估（APP-25）</text>
          <text x="498" y="192" fill="#5c3804" font-size="11.5" font-weight="700">• Reg. 8(1)(bb)：地盤平整圖（Part A）</text>
          <text x="498" y="210" fill="#5c3804" font-size="11.5" font-weight="700">• Reg. 8(1)(bc)：ELS &gt;4.5m 岩土文件</text>
          <text x="498" y="228" fill="#5c3804" font-size="11.5" font-weight="700">• Reg. 8(1)(d)：地基 GI/SI 及第 2/4 區檔</text>
          <text x="498" y="246" fill="#5c3804" font-size="11.5" font-weight="700">• Reg. 8(1)(l)：附表地區 GI 圖則</text>
          <text x="498" y="264" fill="#5c3804" font-size="11.5" font-weight="700">• Reg. 8(3), (4)(c)：拆樓岩土報告</text>
          <text x="498" y="284" fill="#9c2b24" font-size="11.5" font-weight="800">※ ELS 圖歸 RSE；岩土報告歸 RGE</text>

          <!-- Bottom box: 5 gates of Reg 12(4) -->
          <rect x="16" y="312" width="688" height="164" rx="12" fill="#ffffff" stroke="#2c7358" stroke-width="2"/>
          <rect x="28" y="324" width="664" height="28" rx="6" fill="#e0f0e6"/>
          <text x="360" y="343" text-anchor="middle" fill="#12382c" font-size="13.5" font-weight="800">Reg. 12(4) 容許 AP 自簽結構及基礎圖則（免請 RSE）嘅「五關全中條件」（僅限建築工程）</text>

          <g font-size="12" font-weight="700" fill="#173328">
            <rect x="28" y="364" width="124" height="96" rx="8" fill="#f6faf7" stroke="#a6c4b5"/>
            <text x="90" y="386" text-anchor="middle" fill="#175b47" font-size="14" font-weight="800">① 高度</text>
            <text x="90" y="412" text-anchor="middle" font-size="16" font-weight="800" fill="#102820">≤ 10 m</text>
            <text x="90" y="438" text-anchor="middle" fill="#466156" font-size="11">成個建造物高度</text>
            <text x="90" y="452" text-anchor="middle" fill="#466156" font-size="11">唔多過 10 米（(4)(a)）</text>

            <rect x="163" y="364" width="124" height="96" rx="8" fill="#f6faf7" stroke="#a6c4b5"/>
            <text x="225" y="386" text-anchor="middle" fill="#175b47" font-size="14" font-weight="800">② 跨度</text>
            <text x="225" y="412" text-anchor="middle" font-size="16" font-weight="800" fill="#102820">≤ 6 m</text>
            <text x="225" y="438" text-anchor="middle" fill="#466156" font-size="11">任何結構構件</text>
            <text x="225" y="452" text-anchor="middle" fill="#466156" font-size="11">跨度唔多過 6 米（(4)(b)）</text>

            <rect x="298" y="364" width="124" height="96" rx="8" fill="#f6faf7" stroke="#a6c4b5"/>
            <text x="360" y="386" text-anchor="middle" fill="#175b47" font-size="14" font-weight="800">③ 五類物料</text>
            <text x="360" y="410" text-anchor="middle" font-size="12.5" font-weight="800" fill="#102820">木／磚石／鋼／</text>
            <text x="360" y="427" text-anchor="middle" font-size="12.5" font-weight="800" fill="#102820">素或鋼筋混凝土</text>
            <text x="360" y="450" text-anchor="middle" fill="#466156" font-size="11">唔包預應力／鋁／玻璃</text>

            <rect x="433" y="364" width="124" height="96" rx="8" fill="#f6faf7" stroke="#a6c4b5"/>
            <text x="495" y="386" text-anchor="middle" fill="#175b47" font-size="14" font-weight="800">④ 基礎類型</text>
            <text x="495" y="408" text-anchor="middle" font-size="12.5" font-weight="800" fill="#102820">擴展基腳</text>
            <text x="495" y="425" text-anchor="middle" font-size="12" font-weight="800" fill="#102820">≤ 300 kPa · ≤ 2 m</text>
            <text x="495" y="446" text-anchor="middle" fill="#466156" font-size="11">唔可打樁，亦唔可</text>
            <text x="495" y="458" text-anchor="middle" fill="#466156" font-size="11">深過現有地面 2 米</text>

            <rect x="568" y="364" width="124" height="96" rx="8" fill="#fdecec" stroke="#c88782"/>
            <text x="630" y="386" text-anchor="middle" fill="#9c2b24" font-size="14" font-weight="800">⑤ 無改 RSE 構件</text>
            <text x="630" y="410" text-anchor="middle" font-size="12.5" font-weight="800" fill="#631b16">唔可以結構改動</text>
            <text x="630" y="427" text-anchor="middle" font-size="12.5" font-weight="800" fill="#631b16">現有 RSE 構件</text>
            <text x="630" y="450" text-anchor="middle" fill="#7a2520" font-size="11">例：切走原有石屎樑</text>
            <text x="630" y="462" text-anchor="middle" fill="#7a2520" font-size="11">另查 Reg. 18(2) BA6</text>
          </g>
        </g>`,
      note: "第 12(3) 條只涵蓋 Reg. 8(1)(d) 及 (i) 之建築工程（唔包 Reg. 9(f) 街道結構）。第 12(5) 條列明嘅岩土文件仍由 RGE 負責。"
    }],

    "reg123a-part5-supervision-handover": [{
      caption: "Part 5 監工分工 × Reg. 22 離任自動停工機制（SE 面試必問責任鏈）",
      ariaLabel: "左欄比較 Reg. 37 AP、RSE、RGE 定期監督同委任 TCP，右欄講 Reg. 40 同 41 註冊承建商地盤存圖、持續監督、委任 TCP 同留紀錄十二個月；下方顯示 Reg. 22(2)、(5) 同 (6)：只要 AP、RSE、RGE、RC 或者 TCP 離任，對應嗰截工程就自動要即停，專業人士或承建商要委任新人兼通知 BA，TCP 要委任新人，另按要求報變更（Reg. 22(7) 拆樓機手 7 日通報）。",
      viewBox: "0 0 720 460",
      svg: `
        <rect width="720" height="460" rx="16" fill="#f2f6f4"/>
        <g font-family="'Noto Sans HK','PingFang HK','Microsoft JhengHei',sans-serif">
          <rect x="16" y="14" width="688" height="48" rx="10" fill="#102820"/>
          <text x="360" y="36" text-anchor="middle" fill="#fff" font-size="17.5" font-weight="800">地盤監工責任鏈（Part 5）× 離任自動停工（Reg. 22）</text>
          <text x="360" y="54" text-anchor="middle" fill="#cde3d6" font-size="12">定期監督（Periodical）≠ 持續監督（Continuous）｜邊個唔做，邊截工程要即停？</text>

          <rect x="16" y="76" width="336" height="196" rx="10" fill="#e8f3ee" stroke="#2c7358" stroke-width="1.8"/>
          <rect x="28" y="88" width="312" height="26" rx="6" fill="#175b47"/>
          <text x="184" y="106" text-anchor="middle" fill="#fff" font-size="13.5" font-weight="800">專業團隊：定期監督 Periodical Supervision</text>
          <text x="28" y="132" fill="#12382c" font-size="12.5" font-weight="700">• Reg. 36：AP 要交晒蓋印批圖＋監工計劃書畀 RC</text>
          <text x="28" y="152" fill="#12382c" font-size="12.5" font-weight="700">• Reg. 37(1)：AP 定期監督整體建築同街道工程</text>
          <text x="28" y="172" fill="#12382c" font-size="12.5" font-weight="700">• Reg. 37(2)：RSE／RGE 定期監督結構／岩土工程</text>
          <text x="28" y="192" fill="#12382c" font-size="12.5" font-weight="700">• Reg. 37(3)-(4)：各自按 SP 委任 TCP（不可兼任 RC 團隊）</text>
          <text x="28" y="212" fill="#12382c" font-size="12.5" font-weight="700">• Reg. 38：AP 收 RC 卸任 BA11 後 7 日內交上 BD</text>
          <text x="28" y="232" fill="#9c2b24" font-size="12.5" font-weight="800">• Reg. 39：違例／報錯料要翻檢，可收 $2,420 額外費</text>
          <text x="28" y="254" fill="#175b47" font-size="11.5">目的：確保「大體上符合」BO、批圖、SP 同批文條件</text>

          <rect x="368" y="76" width="336" height="196" rx="10" fill="#fef5e7" stroke="#b5771b" stroke-width="1.8"/>
          <rect x="380" y="88" width="312" height="26" rx="6" fill="#9c620a"/>
          <text x="536" y="106" text-anchor="middle" fill="#fff" font-size="13.5" font-weight="800">註冊承建商：持續監督 Continuous Supervision</text>
          <text x="380" y="132" fill="#5c3804" font-size="12.5" font-weight="700">• Reg. 40：地盤要長擺晒所有已批圖同 SP 隨時畀 BD 睇</text>
          <text x="380" y="152" fill="#5c3804" font-size="12.5" font-weight="700">• Reg. 41(1)：施工期間要做「持續監督」（駐場睇實）</text>
          <text x="380" y="172" fill="#5c3804" font-size="12.5" font-weight="700">• Reg. 41(2)-(3)：按 SP 委任 TCP（BA 可拒／撤）</text>
          <text x="380" y="192" fill="#5c3804" font-size="12.5" font-weight="700">• Reg. 41(4)-(5)：記低監工活動紀錄，BD 隨時查得</text>
          <text x="380" y="212" fill="#824d07" font-size="12.5" font-weight="800">• Reg. 41(6)：交最後完工證後，紀錄仲要留 ≥12 個月</text>
          <text x="380" y="232" fill="#5c3804" font-size="12.5" font-weight="700">• Reg. 24：卸任 7 日內經 AP 交 BA11，確認做到邊</text>
          <text x="380" y="254" fill="#824d07" font-size="11.5">目的：確保施工嚴格（in accordance with）跟足合規</text>

          <rect x="16" y="286" width="688" height="158" rx="12" fill="#fdecec" stroke="#b3443c" stroke-width="2"/>
          <text x="30" y="310" fill="#7c1e18" font-size="13.5" font-weight="800">Reg. 22(2), (5), (6) 自動停工規則｜一有人或 TCP 離任即停（TM SP 突發急病 48h 補位＋7 日通報）：</text>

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
      note: "第 37 條講專業人士定期監督（T4-T5 工程安全／T1-T3 常規安全），第 41 條講承建商持續監督。顧問 TCP 與承建商 TCP 不可互兼（TM SP 第 6.7 條）。"
    }],

    "reg123a-reg3-registration-routes": [{
      caption: "Reg. 3 專業名冊入冊資格 × 年資計法比較圖（連續 1 年 vs 回望 7 年 vs 累積 1 年／3 年）",
      ariaLabel: "Cap. 123A 第 3 條名冊資格比較：AP 建築師／土木或結構 RPE／無分組別限制之註冊專業測量師、RSE 結構或獲認可經驗之土木 RPE、RGE 岩土 RPE 均須於申請日期前 3 年內具備連續 1 年香港實務經驗（Reg. 3(6)）並經委員會面試（Reg. 4）；RI 則按第 3(7) 條豁除第 3(6) 條，分為三條經驗計算途徑：Reg. 3(8) 建築師／工程師／測量師名單 AP 及 RSE 只須申請日前 7 年內曾有合適香港樓宇維修經驗（並依 Reg. 3(4E) 及 BO §3(7AA)(a) 免 IRC 推薦直交 BA 審批）；Reg. 3(9) RA／建造或結構 RPE／BS 組別測量師須申請日前 3 年內累積 ≥1 年香港建築、修葺及保養經驗；Reg. 3(10) 屋宇裝備（建造）／土木／材料（建造）RPE 及 QS 組別測量師須累積 ≥3 年經驗，且其中至少 1 年在申請日前 3 年內（AND 條件）。",
      viewBox: "0 0 720 368",
      svg: `
        <rect width="720" height="368" rx="16" fill="#f3f6f9"/>
        <g font-family="'Noto Sans HK','PingFang HK','Microsoft JhengHei',sans-serif">
          <rect x="16" y="14" width="688" height="48" rx="10" fill="#17385c"/>
          <text x="360" y="36" text-anchor="middle" fill="#fff" font-size="17" font-weight="800">Cap. 123A Reg. 3｜AP／RSE／RGE vs RI 入冊資格及香港經驗計法</text>
          <text x="360" y="54" text-anchor="middle" fill="#c8dff5" font-size="12">所有年期均由「申請日期（date of application）」向前推算｜睇清楚連續（Continuous）vs 累積（Aggregate）</text>

          <!-- Left column: AP / RSE / RGE -->
          <rect x="16" y="74" width="236" height="226" rx="10" fill="#e8f3ee" stroke="#2c7358" stroke-width="1.8"/>
          <rect x="26" y="84" width="216" height="26" rx="6" fill="#175b47"/>
          <text x="134" y="102" text-anchor="middle" fill="#fff" font-size="13" font-weight="800">AP · RSE · RGE（Reg. 3(1)-(4A)）</text>
          <text x="28" y="128" fill="#12382c" font-size="12" font-weight="700">• AP：RA ／ 土木或結構 RPE ／</text>
          <text x="36" y="144" fill="#12382c" font-size="11.5">  RPS（無限定測量組別）</text>
          <text x="28" y="164" fill="#12382c" font-size="12" font-weight="700">• RSE：結構 RPE（或土木 RPE</text>
          <text x="36" y="180" fill="#12382c" font-size="11.5">  ＋委員會認可結構實務經驗）</text>
          <text x="28" y="200" fill="#12382c" font-size="12" font-weight="700">• RGE：岩土工程界別 RPE</text>
          <rect x="26" y="214" width="216" height="76" rx="8" fill="#ffffff" stroke="#8dc2aa"/>
          <text x="134" y="234" text-anchor="middle" fill="#9c2b24" font-size="12.5" font-weight="800">Reg. 3(6) 統一經驗紅線：</text>
          <text x="134" y="254" text-anchor="middle" fill="#102820" font-size="12.5" font-weight="800">申請日期前 3 年內「連續 1 年」</text>
          <text x="134" y="272" text-anchor="middle" fill="#466156" font-size="11.5">香港實務經驗（斷開即唔算）</text>
          <text x="134" y="286" text-anchor="middle" fill="#175b47" font-size="11">＋ 須委員會（RC）推薦及面試</text>

          <!-- Right column: RI 3 pathways -->
          <rect x="264" y="74" width="440" height="226" rx="10" fill="#eaf2fb" stroke="#2f6699" stroke-width="1.8"/>
          <rect x="274" y="84" width="420" height="26" rx="6" fill="#215387"/>
          <text x="484" y="102" text-anchor="middle" fill="#fff" font-size="13" font-weight="800">RI 註冊檢驗人員（Reg. 3(7) 唔適用連續 1 年；分 3 條路）</text>

          <rect x="274" y="118" width="420" height="54" rx="8" fill="#ffffff" stroke="#97b9db"/>
          <text x="284" y="136" fill="#175b47" font-size="12.5" font-weight="800">途徑① Reg. 3(8)｜AP（三組皆可）或 RSE（免 IRC 推薦！）</text>
          <text x="284" y="153" fill="#1b3a5c" font-size="11.5" font-weight="700">申請日前 7 年內有合適香港樓宇修葺保養項目經驗 → 按 Reg. 3(4E) &amp;</text>
          <text x="284" y="167" fill="#1b3a5c" font-size="11.5">Reg. 4(1A)（BO §3(7AA)(a)）免 IRC 推薦，直接令 BA 信納即可（亦見法定提名）</text>

          <rect x="274" y="178" width="420" height="54" rx="8" fill="#ffffff" stroke="#97b9db"/>
          <text x="284" y="196" fill="#215387" font-size="12.5" font-weight="800">途徑② Reg. 3(9)｜RA · 建造/結構 RPE · 建築測量師 RPS(BS)</text>
          <text x="284" y="213" fill="#1b3a5c" font-size="11.5" font-weight="700">申請日前 3 年內「累積不少於 1 年」香港建築、修葺及保養實務經驗</text>
          <text x="284" y="227" fill="#1b3a5c" font-size="11.5">※ 容許兩段斷開經驗合計 ≥ 1 年；需經 IRC 評審推薦（及可被要求面試）</text>

          <rect x="274" y="238" width="420" height="54" rx="8" fill="#fff5eb" stroke="#cf9342"/>
          <text x="284" y="256" fill="#9c2b24" font-size="12.5" font-weight="800">途徑③ Reg. 3(10)｜土木/屋宇裝備/材料(建造) RPE · 工料測量師(QS)</text>
          <text x="284" y="273" fill="#5c3804" font-size="11.5" font-weight="700">「累積 ≥ 3 年」香港建築/修葺/保養經驗 AND 其中「≥ 1 年喺申請日前 3 年內」</text>
          <text x="284" y="287" fill="#824d07" font-size="11.5">※ 兩項必須同時成立（注意與 AP 測量師不同：RI 測量師限 BS 或 QS 組別）</text>

          <!-- Footer: BA1 / BA1A / BA1B -->
          <rect x="16" y="310" width="688" height="44" rx="8" fill="#ffffff" stroke="#a6bab0"/>
          <text x="360" y="329" text-anchor="middle" fill="#102820" font-size="12.5" font-weight="800">APP-7 註冊管理：入冊交 BA1（有效 5 年）｜續期 BA1A 須於屆滿前 4 個月至 28 日內遞交（BO §3(9C)(b) 逾期不予受理）</text>
          <text x="360" y="346" text-anchor="middle" fill="#466156" font-size="11.5">除名後可於屆滿日起計 2 年內交 BA1B 申請恢復登記（BO §3(12)–(13)）｜RC 面板評審：IRC 須含同專業及不同專業代表</text>
        </g>`,
      note: "依據 Cap. 123A Reg. 3–4、BO §3 及 PNAP APP-7（2011 年 12 月修訂）。AP 測量師名單不限組別，而 RI 測量師名單僅限 BS 或 QS。"
    }],

    "reg123a-scheduled-areas-gi-matrix": [{
      caption: "BO 附表 5（第 1–5 號地區）× 北大嶼山指定地區 × APP-18 延後 GI 四條件總覽",
      ariaLabel: "對比《建築物條例》附表 5 五個附表所列地區與北大嶼山指定地區及 APP-18（2026年2月）附錄 C 延後個別地盤 GI 條件：一、第 1 號地區半山區（APP-30）須交 GI 圖、定大量挖掘限制 BEL、Reg. 11A 地盤平整連地基同步批圖、BO §28A 地下水排水及表現檢討；二、第 2 號新界西北及第 4 號馬鞍山（APP-61）屬溶洞大理岩，須附 Reg. 8(1)(d)(ii) A 至 F 支持文件、建議貫入穩固大理岩 ≥20m、開工前 ≥2 星期通知 GEO 總土力工程師及表現檢討；三、第 3 號鐵路保護區（APP-24）約 30m 保護帶，GI 須批圖及同意，地下排水唔獲豁免（合格小型工程除外）；四、第 5 號污水隧道保護區（APP-62）100m 審查區及 3m 淨空；五、北大嶼山指定地區（APP-134）非附表 5 地區，但地基圖須交 4 份岩土文件及表現檢討。APP-18 附錄 C 第 15 至 16 段准許非指定區及第 3、5 區地基入則延後個別地盤 GI，但必須倚靠地界 20m 內現有 GI 資料、批圖後按批准鑽孔計劃做實測、連 BA8 開工申請提交核證報告，若實測不符須先批准修訂地基圖否則依 BO §16(3)(ba) 拒發同意。",
      viewBox: "0 0 720 400",
      svg: `
        <rect width="720" height="400" rx="16" fill="#f3f6f8"/>
        <g font-family="'Noto Sans HK','PingFang HK','Microsoft JhengHei',sans-serif">
          <rect x="16" y="14" width="688" height="46" rx="10" fill="#102820"/>
          <text x="360" y="35" text-anchor="middle" fill="#fff" font-size="16.5" font-weight="800">附表所列地區（BO 附表 5 第 1–5 號）vs 北大嶼山指定地區 × APP-18 延後 GI</text>
          <text x="360" y="52" text-anchor="middle" fill="#cde3d6" font-size="11.5">全港第 1–5 號附表地區 GI Plan 一律屬 Reg. 8(1)(l) 訂明圖則（RGE 簽）｜但並非個個地區都可按 APP-18 延後 GI！</text>

          <!-- Top 3 cards: Areas 1, 2&4, Northshore Lantau -->
          <rect x="16" y="70" width="222" height="122" rx="8" fill="#fceeee" stroke="#b3443c" stroke-width="1.6"/>
          <text x="127" y="90" text-anchor="middle" fill="#9c2b24" font-size="13" font-weight="800">第 1 號：半山區（APP-30）</text>
          <text x="24" y="110" fill="#4f1612" font-size="11.5" font-weight="700">• Reg. 8(1)(l) GI 圖 ＋ 多交 1 套圖</text>
          <text x="24" y="127" fill="#4f1612" font-size="11.5" font-weight="700">• Reg. 11A：平整＋地基圖必須同步交</text>
          <text x="24" y="144" fill="#4f1612" font-size="11.5" font-weight="700">• Cap. 123Q 第 25 條：標 BEL（mPD）</text>
          <text x="24" y="161" fill="#4f1612" font-size="11.5" font-weight="700">• BO §28A 地下水排水 · §21(6)(f) PR</text>
          <text x="127" y="182" text-anchor="middle" fill="#9c2b24" font-size="11" font-weight="800">✕ 不可用 APP-18 延後 GI</text>

          <rect x="249" y="70" width="222" height="122" rx="8" fill="#fceeee" stroke="#b3443c" stroke-width="1.6"/>
          <text x="360" y="90" text-anchor="middle" fill="#9c2b24" font-size="12.5" font-weight="800">第 2（新界西北）＆ 4（馬鞍山）號</text>
          <text x="257" y="110" fill="#4f1612" font-size="11.5" font-weight="700">• 溶洞大理岩（APP-61）· GI 圖 Reg. 8(1)(l)</text>
          <text x="257" y="127" fill="#4f1612" font-size="11.5" font-weight="700">• Reg. 8(1)(d)(ii) A–F 六類岩土文件</text>
          <text x="257" y="144" fill="#4f1612" font-size="11.5" font-weight="700">• 建議貫入穩固大理岩 ≥20m · PR 檢討</text>
          <text x="257" y="161" fill="#4f1612" font-size="11.5" font-weight="700">• GI 須預早 ≥2 星期通知 GEO CGE</text>
          <text x="360" y="182" text-anchor="middle" fill="#9c2b24" font-size="11" font-weight="800">✕ 不可用 APP-18 延後 GI</text>

          <rect x="482" y="70" width="222" height="122" rx="8" fill="#fef5e7" stroke="#b5771b" stroke-width="1.6"/>
          <text x="593" y="90" text-anchor="middle" fill="#9c620a" font-size="12.5" font-weight="800">北大嶼山指定地區（APP-134）</text>
          <text x="490" y="110" fill="#5c3804" font-size="11.5" font-weight="700">• 【留意】並非 BO 附表 5 地區！</text>
          <text x="490" y="127" fill="#5c3804" font-size="11.5" font-weight="700">• 複雜變質岩／陡峭岩面／局部溶洞</text>
          <text x="490" y="144" fill="#5c3804" font-size="11.5" font-weight="700">• 雖免交 Reg. 8(1)(l) 法定 GI 圖，但地基圖</text>
          <text x="490" y="161" fill="#5c3804" font-size="11.5" font-weight="700">  必須交齊 4 份 RGE 岩土文件（APP-141 5A）</text>
          <text x="593" y="182" text-anchor="middle" fill="#824d07" font-size="11" font-weight="800">常設 PR 表現檢討（BO §16(3)(ba)）</text>

          <!-- Middle 2 cards: Areas 3 & 5 -->
          <rect x="16" y="202" width="336" height="92" rx="8" fill="#e8f3ee" stroke="#2c7358" stroke-width="1.6"/>
          <text x="184" y="222" text-anchor="middle" fill="#175b47" font-size="12.5" font-weight="800">第 3 號：鐵路保護區（APP-24 · 約 30m 帶）</text>
          <text x="26" y="241" fill="#12382c" font-size="11.5" font-weight="700">• GI 須 Reg. 8(1)(l) 批圖＆開工同意（ADM-16 第 32 日後可同步）</text>
          <text x="26" y="258" fill="#12382c" font-size="11.5" font-weight="700">• 地下排水唔獲 BO §41 豁免（合資格小型工程除外）；須送港鐵</text>
          <text x="26" y="275" fill="#12382c" font-size="11.5" font-weight="700">• 基準限制：3m 淨空 ／ ≤20 kPa ／ ≤20 mm ／ 1:1000 傾斜</text>
          <text x="184" y="290" text-anchor="middle" fill="#175b47" font-size="11" font-weight="800">✓ 2026 年 2 月 APP-18 准有條件延後個別地盤 GI</text>

          <rect x="368" y="202" width="336" height="92" rx="8" fill="#e8f3ee" stroke="#2c7358" stroke-width="1.6"/>
          <text x="536" y="222" text-anchor="middle" fill="#175b47" font-size="12.5" font-weight="800">第 5 號：污水隧道保護區（APP-62 · BO §17A）</text>
          <text x="378" y="241" fill="#12382c" font-size="11.5" font-weight="700">• GI 屬建築工程，須 Reg. 8(1)(l) 批圖＆開工同意</text>
          <text x="378" y="258" fill="#12382c" font-size="11.5" font-weight="700">• 中心線 100m 審查區 · 3m 禁鑽禁樁禁錨 · 10m 交施工方案</text>
          <text x="378" y="275" fill="#12382c" font-size="11.5" font-weight="700">• 水壓上限：土壤 20 kPa ／ 岩石 50 kPa（BO §17A 防衝突）</text>
          <text x="536" y="290" text-anchor="middle" fill="#175b47" font-size="11" font-weight="800">✓ 2026 年 2 月 APP-18 准有條件延後個別地盤 GI</text>

          <!-- Bottom Banner: APP-18 Deferred GI -->
          <rect x="16" y="304" width="688" height="84" rx="10" fill="#eaf2fb" stroke="#2f6699" stroke-width="1.8"/>
          <text x="360" y="324" text-anchor="middle" fill="#18385c" font-size="12.5" font-weight="800">APP-18（2026年2月）附錄 C 第 15–16 段｜延後個別地盤 GI 嘅 4 大嚴格條件（僅限非指定區 及 第 3、5 區）：</text>
          <text x="28" y="343" fill="#1b3a5c" font-size="11.5" font-weight="700">① 先依據地界 20m 內現有 GI 資料（GIU／舊發展）初步設計　② 批地基圖後按圖上擬議鑽孔位置進行實地 GI（RSC(GIFW) + RGE）</text>
          <text x="28" y="361" fill="#1b3a5c" font-size="11.5" font-weight="700">③ 實地 GI ＋ 核證設計假設報告須與開工同意（BA8）一併呈交　④ 若實測不符設計假設，必須先批准修訂地基圖方可獲開工同意，</text>
          <text x="28" y="379" fill="#9c2b24" font-size="11.5" font-weight="800">   否則建築事務監督可按 BO §16(3)(ba) 拒絕發出開工同意！（唔係免做 GI，亦唔減免 RGE 簽署及監督責任）</text>
        </g>`,
      note: "依據 BO 附表 5、APP-18（2026 年 2 月）、APP-24、APP-30、APP-61、APP-62、APP-134、APP-49（2025 年 9 月）及 ADM-16。"
    }],

    "reg123a-completion-relay-chains": [{
      caption: "Reg. 25, 25A, 26 完工交證接力鏈 × 供水證明書（BA12／BA13／BA14／BA14A–C）",
      ariaLabel: "四條完工交表時間線比較：一、Reg. 25(2) 非拆卸直接交 AP（如無委任 RSE/RGE）：RC（含 RGBC/RSC/RMWC）於完工後 7 日內交 AP，AP 於完工後 14 日內連證明及 Reg. 25A 供水證明交 BD；二、Reg. 25(3) 非拆卸經 RSE/RGE 接力：RC 於完工後 7 日內交 RSE/RGE，RSE/RGE 於收件後 7 日內核證安全交 AP，AP 於收件後 7 日內轉交 BD（最長 7 加 7 加 7 共 21 日）；三、Reg. 25(4) 拆卸工程：AP、RSE 及 RGE 於完工後 14 日內向 BD 核證（BA14A/B）；四、Reg. 26 街道工程：僅限 RGBC 或 RSC（不包 RMWC，亦無 RSE/RGE 中轉），RC 7 日內交 AP，AP 完工 14 日內交 BA14 予 BD。同時展示 Reg. 25A 新樓供水證明三來源及水務署 10 日期限，以及 APP-13 擴展基腳 ≤4.5m 合併完工證明與 BD 回覆時限（BA14 28日、BA14C 14/28日、OP 14日）。",
      viewBox: "0 0 720 382",
      svg: `
        <rect width="720" height="382" rx="16" fill="#f5f3f9"/>
        <g font-family="'Noto Sans HK','PingFang HK','Microsoft JhengHei',sans-serif">
          <rect x="16" y="14" width="688" height="46" rx="10" fill="#321857"/>
          <text x="360" y="35" text-anchor="middle" fill="#fff" font-size="16.5" font-weight="800">Reg. 25, 25A, 26｜四條完工接力鏈 × 供水證明書（記清「完工日起計」vs「收件日起計」）</text>
          <text x="360" y="52" text-anchor="middle" fill="#dfd4f2" font-size="11.5">Reg. 25 涵蓋 RGBC／RSC／RMWC（按 §14(1) 正式途徑時）；Reg. 26 街道工程僅限 RGBC／RSC</text>

          <!-- Lane 1: 25(2) Direct -->
          <rect x="16" y="70" width="688" height="48" rx="8" fill="#e8f3ee" stroke="#2c7358"/>
          <text x="26" y="90" fill="#175b47" font-size="12.5" font-weight="800">① Reg. 25(2) 無 RSE/RGE 樓宇／A&amp;A</text>
          <text x="26" y="108" fill="#12382c" font-size="11.5">（RC 直接交 AP）</text>
          <rect x="240" y="79" width="130" height="30" rx="6" fill="#ffffff" stroke="#8dc2aa"/>
          <text x="305" y="99" text-anchor="middle" fill="#12382c" font-size="11.5" font-weight="700">RC 完工 7 日內交 AP</text>
          <text x="382" y="99" fill="#175b47" font-weight="800">→</text>
          <rect x="398" y="79" width="294" height="30" rx="6" fill="#175b47"/>
          <text x="545" y="99" text-anchor="middle" fill="#fff" font-size="12" font-weight="800">AP 喺「完工日起 14 日內」交 BD（非收件日起計！）</text>

          <!-- Lane 2: 25(3) RSE/RGE relay -->
          <rect x="16" y="124" width="688" height="52" rx="8" fill="#eaf2fb" stroke="#2f6699"/>
          <text x="26" y="145" fill="#215387" font-size="12.5" font-weight="800">② Reg. 25(3) 有 RSE／RGE 接力</text>
          <text x="26" y="164" fill="#18385c" font-size="11.5">（新樓主體、地基、ELS、平整等）</text>
          <rect x="228" y="135" width="128" height="30" rx="6" fill="#ffffff" stroke="#97b9db"/>
          <text x="292" y="155" text-anchor="middle" fill="#18385c" font-size="11.5" font-weight="700">RC 完工 7 日內交師</text>
          <text x="364" y="155" fill="#215387" font-weight="800">→</text>
          <rect x="380" y="135" width="146" height="30" rx="6" fill="#ffffff" stroke="#97b9db"/>
          <text x="453" y="155" text-anchor="middle" fill="#18385c" font-size="11.5" font-weight="700">RSE/RGE 收件 7 日交 AP</text>
          <text x="534" y="155" fill="#215387" font-weight="800">→</text>
          <rect x="550" y="135" width="142" height="30" rx="6" fill="#215387"/>
          <text x="621" y="155" text-anchor="middle" fill="#fff" font-size="11.5" font-weight="800">AP 收件 7 日內交 BD</text>

          <!-- Lane 3: 25(4) Demolition + 26 Street -->
          <rect x="16" y="182" width="336" height="54" rx="8" fill="#fceeee" stroke="#b3443c"/>
          <text x="26" y="202" fill="#9c2b24" font-size="12.5" font-weight="800">③ Reg. 25(4) 拆卸工程（BA14A / BA14B）</text>
          <text x="26" y="220" fill="#5e1b17" font-size="11.5" font-weight="700">AP ＋ RSE ＋ RGE 完工 14 日內向 BD 核證三安全</text>

          <rect x="368" y="182" width="336" height="54" rx="8" fill="#fef5e7" stroke="#b5771b"/>
          <text x="378" y="202" fill="#9c620a" font-size="12.5" font-weight="800">④ Reg. 26 街道工程（BA14｜只限 RGBC/RSC）</text>
          <text x="378" y="220" fill="#5c3804" font-size="11.5" font-weight="700">RC 完工 7 日內交 AP → AP 完工 14 日內交 BD</text>

          <!-- Bottom Left: Reg 25A Water Supply -->
          <rect x="16" y="244" width="368" height="124" rx="8" fill="#ffffff" stroke="#7892ae" stroke-width="1.6"/>
          <text x="26" y="264" fill="#18385c" font-size="12.5" font-weight="800">Reg. 25A｜新樓有沖廁設備 或 廢水／淋浴設備（連 BA12/13）</text>
          <text x="26" y="283" fill="#1b3a5c" font-size="11.5" font-weight="700">• (a) 公共水務設施（Cap. 102 第 2 條）：水務監督於收到書面申請後</text>
          <text x="36" y="298" fill="#9c2b24" font-size="11.5" font-weight="800">  10 日內發出永久供水證明書（Reg. 25A(3)）</text>
          <text x="26" y="317" fill="#1b3a5c" font-size="11.5" font-weight="700">• (b) 獲 BA 准許地盤井水（Cap. 123I 第 10A(3)(b) 條）：AP 交兩張證</text>
          <text x="36" y="332" fill="#1b3a5c" font-size="11.5">  ① 永久接駁證明 ＋ ② Cap. 123I 第 10A(7) 條水井足夠適宜證明</text>
          <text x="26" y="351" fill="#1b3a5c" font-size="11.5" font-weight="700">• (c) 其他獲准水源（Cap. 123I 第 10A(3)(c) 條）：AP 交永久接駁證明</text>

          <!-- Bottom Right: APP-13 Practical Notes -->
          <rect x="396" y="244" width="308" height="124" rx="8" fill="#ffffff" stroke="#a6bab0" stroke-width="1.6"/>
          <text x="406" y="264" fill="#175b47" font-size="12.5" font-weight="800">APP-13 實務要點與 BD 審核時間</text>
          <text x="406" y="284" fill="#12382c" font-size="11.5" font-weight="700">• 同一承建商做淺層擴展基腳（深 ≤4.5m）加</text>
          <text x="416" y="299" fill="#12382c" font-size="11.5">  上蓋：可合併於單張 BA12/13 或 BA14 核證</text>
          <text x="406" y="318" fill="#12382c" font-size="11.5" font-weight="700">• 法定 OP/TOP（BA12/13）：BO §21 限 14 日回覆</text>
          <text x="406" y="336" fill="#12382c" font-size="11.5" font-weight="700">• 非新樓：BA14 / 14A（一般 28 日內覆）</text>
          <text x="406" y="354" fill="#12382c" font-size="11.5" font-weight="700">• 精簡完工 BA14B / 14C：14 日覆（抽查 28 日）</text>
        </g>`,
      note: "依據 Cap. 123A 第 25、25A、26 條、Cap. 123I 第 10A 條、Cap. 102 第 2 條、BO §21 及 PNAP APP-13（2023 年 2 月修訂）。"
    }]
  });

  mapDiagram("r3", "reg123a-reg3-registration-routes");
  mapDiagram("r11A", "reg123a-scheduled-areas-gi-matrix");
  mapDiagram("r12", "reg123a-reg12-signing-matrix");
  mapDiagram("r20", "reg123a-ba-forms-lifecycle");
  mapDiagram("r22", "reg123a-part5-supervision-handover");
  mapDiagram("r25", "reg123a-ba-forms-lifecycle");
  mapDiagram("r25", "reg123a-completion-relay-chains");
  mapDiagram("r25A", "reg123a-completion-relay-chains");
  mapDiagram("r26", "reg123a-completion-relay-chains");
  mapDiagram("r30", "reg123a-statutory-clocks");
  mapDiagram("r32", "reg123a-statutory-clocks");
  mapDiagram("r37", "reg123a-part5-supervision-handover");
  mapDiagram("r41", "reg123a-part5-supervision-handover");

  // 2. All 56 statutory entries (Reg. 1-48 + Repealed Schedule) verified against Cap. 123A (2024-06-30) & BD PNAPs

  Object.assign(boDiagramCatalog, {
    "reg123a-rge-audit-0": [{
      caption: "APP-25 第 2(a) ① & ②｜GBP 坡度與附近大斜坡門檻（OR 關係）",
      ariaLabel: "APP-25 第 2(a) 段岩土評估圖解：條件一，地盤界線至界線最大坡度大於 15 度（大型地盤計任何 50 米長帶）；或條件二，地盤內或距地盤界線 7.5 米內有坡度大於 30 度而且總高度大於 7.5 米的斜坡，高度包括坡頂或坡腳擋土牆。兩項為 OR 關係，中任何一項即須交由 RGE 簽署之岩土評估（Reg. 8(1)(ba)），欠交可被 BO §16(1)(a) 拒批。",
      viewBox: "0 0 420 225",
      svg: `<rect width="420" height="225" rx="10" fill="#f7fafc"/><g font-size="11.5" fill="#17324c" font-family="'Noto Sans HK',sans-serif"><rect x="10" y="8" width="400" height="26" rx="6" fill="#17385c"/><text x="210" y="25" text-anchor="middle" fill="#fff" font-weight="800">APP-25 第 2(a) 段 ① &amp; ②：符合① OR ② 即須交岩土評估</text><path d="M16 142 L130 112 L226 112 L226 88 L272 42 L338 42 L338 160 H16Z" fill="#dfcaa4" stroke="#795b37" stroke-width="2"/><rect x="226" y="76" width="12" height="36" fill="#65758a"/><text x="208" y="98" font-size="10.5" font-weight="700" fill="#4f1612">擋土牆</text><path d="M16 142 H130" stroke="#245b9b" stroke-dasharray="4 3"/><text x="32" y="106" font-weight="800" fill="#215387">① 地界間最大坡度 &gt;15°</text><text x="32" y="122" font-size="10.5" fill="#215387">（大盤睇任何 50m 長帶）</text><rect x="148" y="42" width="42" height="22" rx="6" fill="#a82c25"/><text x="169" y="57" text-anchor="middle" fill="#fff" font-weight="800">OR</text><path d="M130 112 V176 M226 112 V176" stroke="#2c7358" stroke-dasharray="3 3"/><text x="178" y="174" text-anchor="middle" font-weight="700" fill="#175b47">距地盤 ≤7.5m</text><path d="M352 42 V112 M346 42 H358 M346 112 H358" stroke="#ad531b" stroke-width="2"/><text x="362" y="74" font-weight="800" fill="#ad531b">總高</text><text x="362" y="90" font-weight="800" fill="#ad531b">&gt;7.5m</text><text x="275" y="70" font-weight="800" fill="#9c2b24">&gt;30°</text><text x="16" y="196" font-size="10.5" font-weight="800">② 斜坡 &gt;30° AND 總高 &gt;7.5m（連坡頂／坡腳牆）｜地盤內或 ≤7.5m</text><text x="16" y="213" font-size="10.5" fill="#466156">由 RGE 簽評估（Reg. 8(1)(ba), 12(5)）；欠交可依 BO §16(1)(a) 拒批 GBP</text></g>`,
      note: "示意圖，非按比例；①（大於 15 度／50m 長帶）OR ②（大於 30 度且高大於 7.5m 計埋牆高）以 APP-25 第 2(a) 段為準。"
    }],
    "reg123a-rge-audit-1": [{
      caption: "APP-25 第 2(a) ③ & ④｜大型挖掘（AND/OR）與高擋土牆門檻（已修正 45° 投影方向）",
      ariaLabel: "APP-25 第 2(a) ③ 及 ④ 岩土評估圖解：右側為現有擋土牆，其牆趾向坑底方向（向左下）投射 45 度影響面；當挖掘面長度大於 10 米，且同時出現深過 7.5 米、挖入任何擋土牆趾向下 45 度平面以下、或於沿海填海地挖至主水平基準面負 1 米以下任何一項，即觸發 ③；條件 ④ 為地盤內擋土高度大於 6 米之擋土牆，或該牆有至少 6 米長部分位於地盤界線 6 米範圍內（OR 條件）；另加條件 ⑤ 特殊地質如舊山泥傾瀉、泥石流或危險巨石墮石。",
      viewBox: "0 0 420 250",
      svg: `<rect width="420" height="250" rx="10" fill="#f7fafc"/><g font-size="11" fill="#17324c" font-family="'Noto Sans HK',sans-serif"><rect x="10" y="8" width="400" height="26" rx="6" fill="#17385c"/><text x="210" y="25" text-anchor="middle" fill="#fff" font-weight="800">APP-25 第 2(a) 段 ③ 大型挖掘 ＋ ④ 高擋土牆（Reg. 8(1)(ba)）</text><path d="M16 74 H88 V152 H222 V74 H314 V168 H16Z" fill="#dfcaa4" stroke="#795b37" stroke-width="2"/><path d="M74 74 V152 M68 74 H80 M68 152 H80" stroke="#245b9b" stroke-width="2"/><text x="18" y="114" font-weight="800" fill="#215387">深 &gt;7.5m</text><text x="155" y="64" text-anchor="middle" font-weight="800" fill="#17385c">挖掘面長 &gt;10m（AND 以下任一 OR）</text><rect x="256" y="42" width="16" height="44" fill="#5e6d80"/><text x="280" y="60" font-weight="800" fill="#4f1612">擋土牆</text><text x="280" y="74" font-size="10.5" fill="#4f1612">牆趾</text><line x1="256" y1="86" x2="176" y2="166" stroke="#c04740" stroke-width="2" stroke-dasharray="5 3"/><path d="M214 128 H256" stroke="#c04740" stroke-dasharray="2 2"/><text x="200" y="144" font-weight="800" fill="#9c2b24">45° 牆趾投影面</text><text x="155" y="108" text-anchor="middle" font-size="10.5" font-weight="700" fill="#9c2b24">挖入牆趾 45° 下方</text><text x="155" y="138" text-anchor="middle" font-size="10.5" font-weight="700" fill="#215387">或填海地 &lt; -1m HKPD</text><rect x="10" y="176" width="400" height="64" rx="8" fill="#fef5e7" stroke="#c2841d"/><text x="20" y="194" font-weight="800" fill="#824d07">③ 公式：長 &gt;10m AND (深 &gt;7.5m OR 入牆趾 45° 以下 OR 沿海填海 &lt;-1m HKPD)</text><text x="20" y="212" font-weight="800" fill="#9c2b24">④ 高擋土牆（OR）：地盤內擋土高 &gt;6m OR 至少 6m 長部分喺地盤 6m 內</text><text x="20" y="230" font-size="10.5" fill="#5c3804">⑤ 特殊地質（山泥傾瀉／泥石流／危險巨石墮石）；A&amp;A 重大影響斜坡牆或觸及③同須交評估</text></g>`,
      note: "已依 APP-25 第 2(a)(iii)(2) 段修正 45° 平面由牆趾斜下伸入開挖區方向，並補全第 2(a)(iv) 條 6m 擋土牆條件。"
    }],
    "reg123a-rge-audit-2": [{
      caption: "APP-57（2026年7月）｜ELS 入圖三項 AND 門檻 × 1.5m 初期挖掘 × 4.5m RGE 分界",
      ariaLabel: "PNAP APP-57 ELS 圖則與 RGE 門檻圖解：一般須交 ELS 圖則須同時符合三項 AND 條件，包括深超過 2.5 米、長度超過 5 米，以及坑底向上 45 度影響範圍內可能影響任何道路、建築物、構築物、陡於 30 度的斜坡或直徑不少於 75 毫米的水管。若深度在 1.5 米以內之初期 ELS 可與地基同步；大於 2.5 米至 4.5 米（含剛好 4.5 米）由 RSE 簽 ELS 圖、結構計算及結構影響評估報告；深度嚴格大於 4.5 米則須同時由 RGE 簽署配套岩土文件（GFM 與 PFM 不可混用，>4.5m 設計報告須 RSE 與 RGE 共同核證）。",
      viewBox: "0 0 420 245",
      svg: `<rect width="420" height="245" rx="10" fill="#f7fafc"/><g font-size="11" fill="#17324c" font-family="'Noto Sans HK',sans-serif"><rect x="10" y="8" width="400" height="26" rx="6" fill="#17385c"/><text x="210" y="25" text-anchor="middle" fill="#fff" font-weight="800">APP-57（2026年7月）｜ELS Reg. 8(1)(bc) × 4.5m RGE 分界</text><path d="M12 72 H120 V172 H260 V72 H408 V186 H12Z" fill="#dfcaa4" stroke="#795b37" stroke-width="2"/><rect x="120" y="72" width="140" height="24" fill="#d9efe3" opacity="0.8"/><rect x="120" y="96" width="140" height="36" fill="#dcebf7" opacity="0.8"/><rect x="120" y="132" width="140" height="40" fill="#fde3dd" opacity="0.85"/><path d="M120 72 V172 H260 V72" stroke="#53657a" stroke-width="4" fill="none"/><line x1="120" y1="172" x2="20" y2="72" stroke="#c04740" stroke-width="2" stroke-dasharray="4 3"/><line x1="260" y1="172" x2="360" y2="72" stroke="#c04740" stroke-width="2" stroke-dasharray="4 3"/><rect x="26" y="40" width="38" height="32" fill="#7892ae"/><text x="45" y="60" text-anchor="middle" fill="#fff" font-size="10" font-weight="700">鄰樓</text><circle cx="315" cy="86" r="7" fill="#215387"/><text x="326" y="89" font-size="10" font-weight="700" fill="#18385c">≥75mm 水管</text><text x="292" y="132" font-weight="800" fill="#9c2b24">45° 影響線</text><text x="190" y="88" text-anchor="middle" font-size="10.5" font-weight="700" fill="#175b47">≤1.5m：初期 ELS 可伴地基</text><text x="190" y="118" text-anchor="middle" font-size="10.5" font-weight="800" fill="#18385c">&gt;2.5m 至 ≤4.5m：RSE 簽圖＋評估</text><text x="190" y="156" text-anchor="middle" font-size="11" font-weight="800" fill="#9c2b24">&gt;4.5m：RSE ＋ RGE（=4.5m 唔觸發）</text><rect x="10" y="192" width="400" height="44" rx="8" fill="#ffffff" stroke="#a6bab0"/><text x="20" y="210" font-weight="800" fill="#102820">入圖 AND：深 &gt;2.5m AND 長 &gt;5m AND 45° 內影響路/樓/構築物/&gt;30°坡/≥75mm管</text><text x="20" y="227" font-size="10.5" fill="#466156">GFM（被動 FoS 1.5/2.0，水壓不折減）vs PFM（不可混用）；&gt;4.5m 設計報告由 RSE＋RGE 核證</text></g>`,
      note: "依據 PNAP APP-57（2026 年 7 月修訂）第 3、5–9 段及附錄 A；初期 1.5m ELS 見附注 1 及 APP-18 附錄 C。"
    }],
    "reg123a-rge-audit-3": [{
      caption: "APP-56｜新界村屋地盤平整豁免（Cap. 121 第 6(a) 條：上區現況 4 關 AND ＋ 下區新造限制）",
      ariaLabel: "PNAP APP-56 新界豁免管制屋宇地盤平整豁免條件圖解（畫以 ≤15° 緩和地形示意）：地政專員考慮根據 Cap. 121 第 6(a) 條發平整豁免證明書前，必須同時符合第 3 段全部 4 項現況準則：一、地段地界之間最大坡度不超過 15 度；二、地界外擴 10 米範圍內任何方向整體坡度嚴格小於 15 度；三、地界外擴 10 米範圍內沒有陡於 30 度或高於 1.5 米的斜坡；四、地段內及地界外擴 10 米範圍內均無高於 1.5 米的擋土牆或護土牆。第 4 段新造限制規定：新造牆不超過 1.5 米且新牆與新坡合計高度 ≤1.5 米、牆高闊比 ≤2 且用磚石或混凝土建成、新坡 ≤30 度及 ≤1.5 米。附錄 A 並註明所有擋土牆均不屬建築工程豁免範圍。",
      viewBox: "0 0 440 250",
      svg: `<rect width="440" height="250" rx="10" fill="#f7fafc"/><g font-size="11" fill="#17324c" font-family="'Noto Sans HK',sans-serif"><rect x="10" y="8" width="420" height="26" rx="6" fill="#175b47"/><text x="220" y="25" text-anchor="middle" fill="#fff" font-weight="800">APP-56｜新界村屋平整豁免（Cap. 121 第 6(a) 條 · 須先領豁免書）</text><path d="M16 118 L110 100 L330 68 L424 54 V142 H16Z" fill="#dfcaa4" stroke="#795b37" stroke-width="2"/><line x1="110" y1="42" x2="110" y2="142" stroke="#245b9b" stroke-dasharray="4 3"/><line x1="330" y1="42" x2="330" y2="142" stroke="#245b9b" stroke-dasharray="4 3"/><line x1="110" y1="100" x2="330" y2="100" stroke="#175b47" stroke-dasharray="3 2"/><text x="62" y="58" text-anchor="middle" font-weight="800" fill="#9c2b24">外擴 10m</text><text x="62" y="74" text-anchor="middle" font-size="10.5" fill="#9c2b24">整體 &lt;15°</text><text x="220" y="58" text-anchor="middle" font-weight="800" fill="#175b47">地段內：地界間最大坡度 ≤15°</text><text x="377" y="58" text-anchor="middle" font-weight="800" fill="#9c2b24">外擴 10m</text><text x="377" y="74" text-anchor="middle" font-size="10.5" fill="#9c2b24">無 &gt;30°/1.5m 坡</text><rect x="10" y="148" width="420" height="92" rx="8" fill="#ffffff" stroke="#8dc2aa"/><text x="20" y="166" font-weight="800" fill="#175b47">【第 3 段現況 4 關 AND】</text><text x="20" y="182" font-size="10.5" fill="#12382c">① 地段最大 ≤15° ② 外擴 10m 整體 &lt;15°（嚴格小於）③ 外擴 10m 無 &gt;30° 或 &gt;1.5m 坡 ④ 地段內外 10m 無 &gt;1.5m 牆</text><text x="20" y="202" font-weight="800" fill="#215387">【第 4 段新造限制】</text><text x="20" y="218" font-size="10.5" fill="#18385c">新牆＋新坡合計 ≤1.5m · 新坡 ≤30° 且 ≤1.5m · 牆高闊比 H/B ≤2（磚石或混凝土）</text><text x="20" y="234" font-size="10.5" font-weight="800" fill="#9c2b24">※ 附錄 A：所有擋土牆均不屬建築工程豁免而歸類為地盤平整；唔達標須正常向 BD 入則！</text></g>`,
      note: "已修正繪圖坡度至緩和角度（≤15°）並明確分開 APP-56 第 3 段（現況準則）與第 4 段（新造工程條件）。"
    }],
    "reg123a-rge-audit-4": [{
      caption: "APP-141｜RGE 7 項主責（Executive）vs 7 項岩土支援（Advisory）職責矩陣",
      ariaLabel: "PNAP APP-141 附錄 B 全套 14 項岩土任務分工圖：左欄為 7 項 Executive 主責項目，包括 2A 附表地區 GI、2B 非附表地區 GI（免法定批圖但仍須簽 GI 報告、定期監督及核證完工）、4 地盤平整（AP 簽總圖及公渠接駁，RSE 簽純結構詳圖，RGE 簽其餘平整圖及監督/表現檢討）、7A 第 1 號地區地下水排水 BO §28A、7B 水井工程、10 危險斜坡修葺令 BO §27A（AP 僅於越界或涉非岩土結構工程時委任）、11 OP 後地錨／水平排水管長期監測（按批圖條件）；右欄為 7 項 Advisory 岩土支援項目，包括 1 影響斜坡擋土牆拆卸、3 GBP 岩土評估、5A 附表 1/2/4 區及北大嶼山指定區地基、5B 影響斜坡擋土牆地基、6 ELS、8 上蓋岩土參數報告、12 影響斜坡擋土牆之圍板有蓋通道門架（APP-23 附錄 E/F/G）；下方四步核對：BO §4 委任 BA4 → Reg. 8/12 簽圖 BA5 → SP 監工 → Reg. 25 完工。",
      viewBox: "0 0 720 360",
      svg: `<rect width="720" height="360" rx="14" fill="#f4f6f9"/><g font-family="'Noto Sans HK',sans-serif"><rect x="16" y="14" width="688" height="46" rx="10" fill="#102820"/><text x="360" y="35" text-anchor="middle" fill="#fff" font-size="16.5" font-weight="800">APP-141 附錄 B｜RGE「主責 Executive 7 項」vs「支援 Advisory 7 項」全表</text><text x="360" y="52" text-anchor="middle" fill="#cde3d6" font-size="11.5">RGE 非一律包簽全套圖或所有完工表；先辨認主責定支援，再按 Reg. 12(5) 與 BO §4 核對</text><rect x="16" y="70" width="336" height="226" rx="10" fill="#e8f3ee" stroke="#2c7358" stroke-width="1.8"/><rect x="28" y="80" width="312" height="26" rx="6" fill="#175b47"/><text x="184" y="98" text-anchor="middle" fill="#fff" font-size="12.5" font-weight="800">Executive 主責角色（7 項）｜一般包簽圖、監督及岩土完工</text><text x="28" y="124" fill="#12382c" font-size="11.5" font-weight="700">• 2A：附表地區 GI（Reg. 8(1)(l) GI 圖＋監督＋完工）</text><text x="28" y="144" fill="#12382c" font-size="11.5" font-weight="700">• 2B：非附表地區 GI（無須法定批 GI 圖，仍須簽報告及監督）</text><text x="28" y="164" fill="#12382c" font-size="11.5" font-weight="700">• 4：地盤平整（ADM-15；AP 簽總局/接駁，RSE 簽結構詳圖）</text><text x="28" y="184" fill="#12382c" font-size="11.5" font-weight="700">• 7A：第 1 號地區地下水排水 BO §28A（越地界方須加 AP）</text><text x="28" y="204" fill="#12382c" font-size="11.5" font-weight="700">• 7B：供水及水井（AP 簽總圖，RGE 簽井圖/抽水測試影響）</text><text x="28" y="224" fill="#12382c" font-size="11.5" font-weight="700">• 10：危險斜坡令 BO §27A（AP 僅於越界或涉非岩土/結構須要）</text><text x="28" y="244" fill="#12382c" font-size="11.5" font-weight="700">• 11：OP 後長期監測（APP-12 地錨／APP-51 水平排水管，按批圖條件）</text><text x="28" y="276" fill="#175b47" font-size="11" font-weight="800">※ 留意：2B 非附表區雖免交 GI Plan，RGE 仍要監督及核證報告！</text><rect x="368" y="70" width="336" height="226" rx="10" fill="#fef5e7" stroke="#b5771b" stroke-width="1.8"/><rect x="380" y="80" width="312" height="26" rx="6" fill="#9c620a"/><text x="536" y="98" text-anchor="middle" fill="#fff" font-size="12.5" font-weight="800">Advisory 支援角色（7 項）｜簽岩土報告/支援及合資格監督</text><text x="380" y="124" fill="#5c3804" font-size="11.5" font-weight="700">• 1：影響斜坡／擋土牆拆卸（AP/RSE 簽圖＋完工；RGE 簽岩土報告）</text><text x="380" y="144" fill="#5c3804" font-size="11.5" font-weight="700">• 3：GBP 岩土評估 Reg. 8(1)(ba)（僅簽報告；不涉監督／完工）</text><text x="380" y="164" fill="#5c3804" font-size="11.5" font-weight="700">• 5A：附表 1/2/4 區及北大嶼山指定區地基（RSE 簽圖＋AP/RSE 完工）</text><text x="380" y="184" fill="#5c3804" font-size="11.5" font-weight="700">• 5B：影響斜坡／擋土牆地基（RSE 簽圖＋AP/RSE 完工）</text><text x="380" y="204" fill="#5c3804" font-size="11.5" font-weight="700">• 6：ELS 工程 Reg. 8(1)(bc)（&gt;4.5m RGE 簽岩土文件；RSE 簽圖）</text><text x="380" y="224" fill="#5c3804" font-size="11.5" font-weight="700">• 8：上蓋工程（RSE 簽結構；有需要時 RGE 簽岩土參數報告）</text><text x="380" y="244" fill="#5c3804" font-size="11.5" font-weight="700">• 12：影響斜坡／牆圍板門架（APP-23 附錄 E/G RGE 核證穩定）</text><text x="380" y="276" fill="#9c2b24" font-size="11" font-weight="800">※ 第 I 級小型工程如涉岩土設計/報告，亦須按 BO §4A 委任 RGE！</text><rect x="16" y="306" width="688" height="40" rx="8" fill="#ffffff" stroke="#a6bab0"/><text x="360" y="331" text-anchor="middle" fill="#18385c" font-size="12" font-weight="800">實戰次序：BO §4 委任（BA4, Reg. 23）→ Reg. 8/12 分文件簽圖（BA5）→ 監督（SP＋合資格監督）→ Reg. 25 適用完工表</text></g>`,
      note: "依據 PNAP APP-141（2009 年 2 月修訂）第 4–6 段及附錄 A–B、APP-12、APP-23（2025 年 4 月）及 APP-51。"
    }]
  });
  for (const [k, ids] of Object.entries({
    "r8|(1)(ba)": ["reg123a-rge-audit-0", "reg123a-rge-audit-1"],
    "r8|(1)(bb)": ["reg123a-rge-audit-3"],
    "r8|(1)(bc)": ["reg123a-rge-audit-2"],
    "r8|(1)(d)(ii)": ["reg123a-scheduled-areas-gi-matrix"],
    "r8|(1)(l)": ["reg123a-scheduled-areas-gi-matrix"],
    "r12|(5)": ["reg123a-rge-audit-0", "reg123a-rge-audit-1", "reg123a-rge-audit-2", "reg123a-rge-audit-3", "reg123a-rge-audit-4", "reg123a-scheduled-areas-gi-matrix"]
  })) {
    const [r, p] = k.split("|");
    const f = prefix + r;
    regProvisionDiagramMap[f] = regProvisionDiagramMap[f] || {};
    regProvisionDiagramMap[f][p] = [...new Set([...(regProvisionDiagramMap[f][p] || []), ...ids])];
  }
  const provisions = {
    r1: {
      "part": "1",
      "title": "規例叫咩名？點樣接駁主體《建築物條例》？",
      "enTitle": "Citation",
      "headings": {},
      "entries": [
        [
          "正文",
          "本規例名為《建築物（管理）規例》（Building (Administration) Regulations，簡稱 B(A)R），香港法例第 123A 章（Cap. 123A），依據 BO §38 授權訂立，專門規範註冊資格、圖則內容與簽署、開工／完工／更改通知、審批時限、監工職責及法定收費（合資格小型工程按 BO §14AA 走簡化規定時見第 48 條豁除）。"
        ]
      ],
      "english": [
        [
          "",
          "These regulations may be cited as the Building (Administration) Regulations."
        ]
      ],
      "principle": "**立法原意**：BO 主體條例定出「先批圖、後開工、完工拿紙」等大框架，而程序細節（幾日前交表、邊份圖點畫、邊個簽邊份、收幾多錢）隨時代演變較頻密，故藉 BO §38 授權制定 Cap. 123A 規例統一規管，避免同條文編號在主體條例同附屬規例之間混淆。\n**正例**：睇「完工通知 7 日定 14 日」或「改地址交 BA24 限 14 日」時，先確認引用嘅係 Cap. 123A 第 25 條 同 第 45 條；若涉《建築物條例》第 25 條，則係更改建築物用途。\n**反例**：誤以為「BO 第 25 條」同「Cap. 123A 第 25 條」講同一件事，或者以為做緊 BO §14AA 第 I 級小型工程但實際改咗行 BO §14(1) 正式入則卻唔跟 Cap. 123A 交 BA10／BA14，即時違反第 48 條適用界線。",
      "boRefs": [
        "§38",
        "§14AA"
      ],
      "otherRegRefs": [
        "cap123n"
      ],
      "clausePrinciples": {
        "正文": "**立法原意**：確立規例官方名稱及程序定位，將技術行政細節集中於 Cap. 123A，與其他第 123 附屬規例（如 Cap. 123F 規劃、Cap. 123Q 建造、Cap. 123N 小型工程）各司其職。\n**正例**：寫給 BD 嘅法定函件正確標註「Building (Administration) Regulations regulation 20(1)」，清楚對應 BA10 開工通知。\n**反例**：喺 BO §14(1) 正式改動加建工程入則時，誤用 Cap. 123N 小型工程 MW01／MW02 替代第 20 條 BA10／第 25 條 BA14，會因唔符合第 48 條適用條件而變相無通知開工或漏交完工證明。"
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
          "Bulk excavation 指所有挖掘工程，但為土地勘測（GI）、公用設施坑道、排水渠、污水渠、樁或沉箱而進行嘅挖掘除外。（留意與 Cap. 123Q 第 25 條定義只列 5 項豁除、唔包沉箱唔同，但實務上第 8(1)(bb)(vii) 條與第 11A 條於半山區仍一併審查。）"
        ],
        [
          "岩土設計假定",
          "Geotechnical design assumption 指在向 BA 呈交嘅文件中，用嚟證明任何建築物、街道或天然／經平整／人工土地有足夠安全度所依賴嘅 9 類基本前提，涵蓋地質、地下水與地面水、地盤歷史、公用管線與渠務、現有地盤平整、現有（地盤內及鄰近）建築物基礎、物料抗剪強度、擬議工程影響及其他岩土事宜。"
        ],
        [
          "印本",
          "Hard copy form（2021 年第 222 號法律公告新增）指紙張形式，或毋須藉電子設備輔助即可直接閱讀嘅實體形式；用以與透過 ESH／e-Counter／EFSS／RMWMS 遞交嘅電子紀錄區分。"
        ],
        [
          "地盤平整圖",
          "Site formation plans 指根據第 8 條（具體為第 8(1)(bb) 條）訂明呈交批准嘅地盤平整工程圖則。"
        ],
        [
          "名冊",
          "AP、RSE、RGE 及 RI 名冊分別對應依據 BO §3(1)（AP）、BO §3(3)（RSE）、BO §3(3A)（RGE）及 BO §3(3B)（RI）備存嘅法定專業名冊。"
        ],
        [
          "水務",
          "Water authority（水務監督）及 waterworks（水務設施）直接採用 Cap. 102 第 2 條給予該兩詞嘅法定涵義（供第 25A 條新樓供水證明銜接）。"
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
      "principle": "**立法原意**：先把全份規例反覆出現嘅關鍵詞定義鎖死，令各條文之間嘅「觸發門檻」同「法定責任」唔會各說各話，特別係「大型挖掘」、「岩土設計假定」同 2021 年電子化新增嘅「印本形式」，直接決定要交幾多份文件、駛唔駛 RGE 介入及現場遇突發地質時點樣修訂圖則。\n**正例**：半山區（第 1 號附表地區）同一地盤內，承建商為打樁而開挖嘅樁孔唔屬本條「大型挖掘工程」，但接住落底挖 3 層地庫就屬於「大型挖掘」，必須按第 8(1)(bb)(vii) 條於平整圖標明 BEL 範圍，並按第 11A 條與地基圖同步入則。\n**反例**：以地庫開挖為「只係臨時基坑」為由忽略本條「岩土設計假定」定義，施工時發現實際地下水高過假定 2 米但仍照舊圖硬挖，無按第 8(1)(bb)(E)/(bc)(E) 條啟動應變修圖。",
      "boRefs": [
        "§2",
        "§3",
        "§21"
      ],
      "otherRegRefs": [
        "cap123q"
      ],
      "clausePrinciples": {
        "大型挖掘工程": "**立法原意**：區分一般大規模削坡開挖地庫土方與針對性公用溝槽、勘探及樁基礎開挖，避免每次挖一條排水坑都被迫套用第 8(1)(bb)(vii) 條半山 BEL 審批。\n**正例**：於現有大廈後巷開挖 1.2 m 闊污水渠坑，屬明文除外項目，毋須當作大型挖掘。\n**反例**：以為半山區連做人手挖孔樁（caissons）都一定唔使管；雖然 Cap. 123A 第 2 條列明沉箱除外，但 Cap. 123Q 第 25 條嘅大型挖掘定義並無豁除 caissons，半山開挖仍受第 25 條累積不利影響規管。",
        "岩土設計假定": "**立法原意**：岩土設計永遠建基於有限鑽孔資料同假設；法律強制將「設計所依賴嘅全部地質／水文／荷載前提」列成清單（Schedule of Geotechnical Design Assumptions），方便監督同現場一旦實測推翻假設時，即刻知道幾時屬於「假設失效、必須停改」。\n**正例**：ELS 圖則附同假定表寫明最高地下水位為 +10.0 mPD、風化岩面 c'=5 kPa；現場見 +12.5 mPD 時即時比對清單並停改支撐。\n**反例**：報告只寫安全系數合格但無列出對應水壓同土層參數假定，到現場湧水時就無法分辨設計係咪仲安全。",
        "印本": "**立法原意**：配合 2021 年第 222 號法律公告全面推行電子入則，清清楚楚劃定「紙本（印本）」同「電子紀錄」界線，免得一式兩份規則（第 11(1) 條）同耐久紙張規則（第 14(1)(b) 條）卡住網上呈交。\n**正例**：透過 ESH 網上提交具數碼簽署嘅圖則 PDF，只需 1 套電子檔，毋須夾硬印兩份紙本。\n**反例**：將數碼繪圖檔抄落 USB 手指就以為符合第 11(1) 條「印本形式」或第 14(1)(b) 條要求，忽略無設備協助下讀唔到嘅檔案並唔係印本。",
        "地盤平整圖": "**立法原意**：令地盤平整定義掛鈎到第 8(1)(bb) 條全套岩土繪圖與支持報告要求，而非單指一幅標明完工地形等高線嘅簡單平面圖。\n**正例**：項目需修整斜坡並建擋土牆，AP／RGE 按第 8(1)(bb) 條連同排水設計、暴雨措施及 (A)–(F) 報告呈交地盤平整圖。\n**反例**：只交一張建築地面標高清單平面圖就想當成「地盤平整圖」，缺水文與穩定性分析必然被 BD 拒絕。",
        "名冊": "**立法原意**：香港建築業有多個獨立專業學會資格，但只有根據 BO 第 3 條列入對應法定名冊嘅人士，先具備法定權限同法律責任簽署圖則及表格。\n**正例**：結構界別 RPE 必須通過委員會評核並正式列入 RSE 名冊，方可在第 12(2) 條簽署地基同結構圖。\n**反例**：誤以為持有英國或香港學會會員（如 MHKIE／MIStructE）甚至一般 RPE 資格，未入 BD 對應名冊就可以直接簽 BA5 或 BA14。",
        "水務": "**立法原意**：統一建築規例與水務法例對公共水務設施及水務監督（即水務署署長）嘅理解，確保新樓批出入伙紙（OP）前有穩妥合規格供水接駁。\n**正例**：大廈接入政府公共街喉時，由水務監督按第 25A(1)(a) 條／(2)(a) 條發出永久供水證明書。\n**反例**：屋苑私家井水或海水系統誤當作 Cap. 102 第 2 條公共 waterworks，而漏咗向 BA 申請 Cap. 123I 第 10A(3)(b)/(c) 條書面准許及第 10A(7) 條抽水測試證明。"
      }
    },
    r3: {
      "part": "2",
      "title": "邊啲資格同經驗可以申請列入 AP、RSE、RGE 或 RI 名冊？",
      "enTitle": "Qualification for inclusion in register",
      "headings": {},
      "entries": [
        [
          "(1)",
          "申請列入認可人士名冊（AP）建築師名單，必須係註冊建築師，並符合第 3(6) 條實務經驗要求。"
        ],
        [
          "(2)",
          "申請列入認可人士名冊（AP）工程師名單，必須係土木或結構工程界別嘅註冊專業工程師（RPE），並符合第 3(6) 條實務經驗要求。"
        ],
        [
          "(3)",
          "申請列入認可人士名冊（AP）測量師名單，必須係註冊專業測量師（RPS；本款並無限死測量組別，與第 3(4D) 條 RI 測量師名單不同），並符合第 3(6) 條實務經驗要求。"
        ],
        [
          "(4)",
          "申請列入結構工程師名冊（RSE），須同時具備結構工程資格同最近香港經驗。"
        ],
        [
          "(4)(a)",
          "必須係結構或土木工程界別嘅 RPE；如屬土木界別 RPE，仲必須在結構工程方面具備獲結構工程師註冊事務委員會認可嘅實際經驗。"
        ],
        [
          "(4)(b)",
          "兩類申請人都須符合第 3(6) 條連續 1 年香港實務經驗。"
        ],
        [
          "(4A)",
          "申請列入岩土工程師名冊（RGE），須同時符合以下兩項規定。"
        ],
        [
          "(4A)(a)",
          "必須係岩土工程界別（Geotechnical Engineering Discipline）嘅 RPE。"
        ],
        [
          "(4A)(b)",
          "須符合第 3(6) 條申請日期前 3 年內連續 1 年香港實務經驗。"
        ],
        [
          "(4B)",
          "申請列入檢驗人員名冊（RI）建築師名單，須經以下三條路之一。"
        ],
        [
          "(4B)(a)",
          "現為 AP 名冊建築師名單內嘅認可人士，並符合第 3(8) 條（免經 IRC 推薦）。"
        ],
        [
          "(4B)(b)",
          "係註冊建築師，並符合第 3(9) 條（須經 IRC 評審推薦）。"
        ],
        [
          "(4B)(c)",
          "按 BO §3(7AA)(b)(i) 獲得適當團體／機構法定提名（免經 IRC 推薦）。"
        ],
        [
          "(4C)",
          "申請列入檢驗人員名冊（RI）工程師名單，按現有資格經以下四條路之一。"
        ],
        [
          "(4C)(a)",
          "現為 AP 名冊工程師名單內嘅 AP 或註冊結構工程師（RSE），並符合第 3(8) 條（免經 IRC 推薦）。"
        ],
        [
          "(4C)(b)",
          "係建造（Building）或結構工程界別嘅 RPE，並符合第 3(9) 條。"
        ],
        [
          "(4C)(c)",
          "係屋宇裝備（建造）、土木或材料（建造）工程界別嘅 RPE，並符合第 3(10) 條。"
        ],
        [
          "(4C)(d)",
          "按 BO §3(7AA)(b)(ii) 獲得法定提名（免經 IRC 推薦）。"
        ],
        [
          "(4D)",
          "申請列入檢驗人員名冊（RI）測量師名單，僅限以下途徑（留意非 AP 途徑只限建築測量 BS 或工料測量 QS 兩個組別）。"
        ],
        [
          "(4D)(a)",
          "現為 AP 名冊測量師名單內嘅 AP，並符合第 3(8) 條（免經 IRC 推薦）。"
        ],
        [
          "(4D)(b)",
          "係建築測量（BS）組別嘅註冊專業測量師，並符合第 3(9) 條。"
        ],
        [
          "(4D)(c)",
          "係工料測量（QS）組別嘅註冊專業測量師，並符合第 3(10) 條。"
        ],
        [
          "(4D)(d)",
          "按 BO §3(7AA)(b)(iii) 獲得法定提名（免經 IRC 推薦）。"
        ],
        [
          "(4E)",
          "符合 BO §3(7AA)(a)／以下指明資格嘅申請人，無須經檢驗人員註冊事務委員會（IRC）推薦即可列入 RI 名冊相關名單，但仍須按第 4(1A) 條向建築事務監督出示文件證明（亦受表格 BA1 及 APP-7 所載 5 年有效期與續期規限）。"
        ],
        [
          "(4E)(a)",
          "第 3(4B)(a) 條（AP 建築師）或第 3(4B)(c) 條（法定提名建築師）。"
        ],
        [
          "(4E)(b)",
          "第 3(4C)(a) 條（AP 工程師或 RSE）或第 3(4C)(d) 條（法定提名工程師）。"
        ],
        [
          "(4E)(c)",
          "第 3(4D)(a) 條（AP 測量師）或第 3(4D)(d) 條（法定提名測量師）。"
        ],
        [
          "(6)",
          "除第 3(7) 條另有規定外，每名申請列入 AP、RSE 或 RGE 名冊嘅人士，須於申請日期前 3 年內，有「連續 1 年」嘅期間在香港具備相關註冊事務委員會認為就該申請而言屬適當嘅實際經驗（日期一經斷開便不符本款）。"
        ],
        [
          "(7)",
          "第 3(6) 條嘅連續 1 年經驗規定不適用於申請列入 RI 名冊嘅人士；RI 申請人須按所屬途徑分別符合第 3(8) 條、第 3(9) 條或第 3(10) 條。"
        ],
        [
          "(8)",
          "根據第 3(4B)(a)、(4C)(a) 或 (4D)(a) 條申請列入 RI 名冊嘅現任 AP／RSE，須令 BA 信納該申請人已於申請日期前 7 年內，在香港取得適當嘅樓宇修葺及保養項目實務經驗（身份為 AP、RSE、註冊建築師、RPE 或註冊專業測量師；法例無死規定必須做滿 1 年連續期，重在項目性質與參與程度）。"
        ],
        [
          "(9)",
          "根據第 3(4B)(b)、(4C)(b) 或 (4D)(b) 條申請列入 RI 名冊嘅人士，須於申請日期前 3 年內，取得最少 1 年（或合計最少 1 年，容許累積多段經驗）在香港興建、修葺及保養建築物嘅實務經驗，並獲 IRC 認為就該申請而言屬適當。"
        ],
        [
          "(10)",
          "根據第 3(4C)(c) 或 (4D)(c) 條申請列入 RI 名冊嘅人士，須取得最少 3 年（或合計最少 3 年）在香港興建、修葺及保養建築物嘅實務經驗，且當中必須有最少 1 年係位於申請日期前 3 年內，並獲 IRC 認為屬適當。"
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
      "principle": "**立法原意**：專業入冊門檻並非「睇張學會牌就放行」，而係按風險確保熟悉香港獨特環境、法規及近期現場實務。AP／RSE／RGE 須承擔新發展與結構／岩土設計審批重責，故用第 3(6) 條規定「申請日前 3 年內連續 1 年香港經驗」；RI 針對舊樓強制驗樓保養，專業背景較多元，因此第 3(7)–(10) 條改用「7 年回望／累積 1 年／累積 3 年＋近期 1 年」分流。\n**日常管理（APP-7／BO §3）**：註冊有效期為 5 年；續期用表格 BA1A，須於屆滿前 4 個月至 28 日內遞交（BO §3(9C)(b) 逾期一概唔受）；除名或屆滿後 2 年內可用 BA1B 申請復名（BO §3(12)–(13)）。\n**正例**：一名持有 AP（工程師）資格並曾於申請日前第 4 年完成香港一幢商業大廈外牆石屎修葺監督嘅申請人，可用第 3(4C)(a) 條配合第 3(8) 條及第 3(4E) 條免 IRC 面試推薦，直接交 BA1 令 BA 信納即列入 RI 名冊。\n**反例**：一名結構界別 RPE 打算交 BA1 考 RSE，但申請日前 3 年內只在兩份工作各做過 6 個月本地結構工程、中間停工進修咗 4 個月——因經驗唔符合第 3(6) 條「連續 1 年」，委員會唔會計為達標；或工料測量師誤用一般 AP 名單不限組別嘅思維，以為產業測量（GP）可直接經第 3(4D) 條當非 AP 途徑入 RI（第 3(4D) 條只認 BS 同 QS）。",
      "clausePrinciples": {
        "(1)": "**立法原意**：建築師擔綱 AP 時總協調《建築物條例》規劃、消防及地盤事務，除持有香港《建築師註冊條例》資格外，仍須透過第 3(6) 條確認近期熟悉香港實務。\n**正例**：註冊建築師在申請日前 2 年持續於香港樓宇發展項目任項目建築師超過 15 個月。\n**反例**：取得海外及本地註冊建築師牌後長期在新加坡做商場、申請日前 3 年只返港做咗 5 個月工程，唔夠第 3(6) 條連續 1 年香港實務經驗。",
        "(2)": "**立法原意**：工程師途徑 AP 只開放予土木或結構工程界別 RPE，因為佢哋最常處理地盤、結構與地基座標、排水及與 BD 聯絡嘅協調工作。\n**正例**：土木界別 RPE 過去 2 年連續於香港負責私人住宅地盤統籌與法定入則，可申請 AP（工程師名單）。\n**反例**：屋宇裝備（BSE）或岩土界別 RPE 想直接用本款申請 AP（岩土工程師可經 第 3(4A) 條 申請 RGE，但不屬本款 AP 工程師界別）。",
        "(3)": "**立法原意**：測量師途徑 AP 只寫「註冊專業測量師（RPS）」，無限定只收建築測量或工料測量，體現只要符合 RPS 法定註冊並具備委員會認可嘅建築及法規統籌實務，都有機會入冊。\n**正例**：建築測量師申請日前 3 年內有連續 1 年以上香港樓宇改動加建及統籌實務。\n**反例**：雖然法例無寫死 RPS 組別，但若申請人多年來純做物業估值而從無參與樓宇設計、建築或改建法例事務，仍難滿足委員會按第 3(6) 條要求嘅「適當實際經驗」。",
        "(4)": "**立法原意**：RSE 為樓宇結構安全把關，結構界別 RPE 本身受過專科評審；若由土木界別 RPE 跨界申請 RSE，必須先獲委員會認可其結構工程經驗，確保結構能力同等嚴格。\n**正例**：土木 RPE 曾主導香港高層鋼筋混凝土上蓋與轉移層設計，符合第 3(4)(a) 條認可實務經驗及第 3(6) 條連續 1 年本地經驗。\n**反例**：土木 RPE 只做過機場跑道瀝青鋪設或道路交通規劃，欠缺結構工程設計往績，無法通過第 3(4)(a) 條。",
        "(4A)": "**立法原意**：1972 年後香港建立獨立岩土規管，2004 年修例增設 RGE 名冊，確保第 12(5) 條各項高風險斜坡、深開挖與附表地區勘測只由受過專門訓練嘅岩土工程師簽核。\n**正例**：岩土界別 RPE 於申請日前連續 18 個月在香港主持 ELS 與斜坡鞏固項目。\n**反例**：土木 RPE 主力做上蓋結構而未曾註冊為岩土界別 RPE，就算做過簡單淺基腳，亦唔可以入 RGE 名冊。",
        "(4B)": "**立法原意**：為強制驗樓制度（MBIS）提供多元但具修葺經驗嘅建築師人選，分開已熟悉法例嘅 AP 建築師（7 年內項目免推薦）、註冊建築師（3 年內累積 1 年，經 IRC）及法定提名。\n**正例**：註冊建築師過去 3 年分兩段共完成 14 個月香港大廈翻新與外牆檢修工程，可依第 3(4B)(b)＋(9) 條經 IRC 申請。\n**反例**：畢業未入註冊建築師名冊嘅建築助理，即使做足 5 年修葺管理，仍欠基本法定註冊資格。",
        "(4C)": "**立法原意**：將工程界別按與樓宇構造／保養貼近度分級：現職 AP／RSE 最熟（(4C)(a)）、建造／結構 RPE 次之（1 年累積，(4C)(b)）、屋宇裝備／土木／材料（建造）需累積 3 年＋近期 1 年（(4C)(c)）。\n**正例**：屋宇裝備（建造）RPE 共有 4 年香港舊樓保養維修經驗，且近 3 年內做滿 15 個月，完全符合 (4C)(c)＋(10)。\n**反例**：土木（Civil）RPE 直接按 (4C)(b) 只準備 1 年經驗交表——其實土木屬於 (4C)(c) 必須足 3 年累積經驗！",
        "(4D)": "**立法原意**：非 AP 測量師要直接驗樓簽安全報告，法例限定只接受建築測量（BS）或工料測量（QS）兩個與建築保養修葺構造最密切嘅組別。\n**正例**：BS 組別 RPS 於申請日前 3 年累積 13 個月舊樓修葺及驗樓經驗，按 (4D)(b)＋(9) 條申請。\n**反例**：GP（產業測量）RPS 只持有 GP 資格、並非 AP，按 (4D) 條並無對應申請途徑。",
        "(4E)": "**立法原意**：現任 AP／RSE 及法定機構按 BO §3(7AA)(b) 提名人士已經過嚴格專業把關，第 3(4E) 條同 BO §3(7AA)(a) 令佢哋免經 IRC 推薦，減低入冊行政重疊，提升 MBIS 初期市場人手。\n**正例**：RSE 符合 (4C)(a) 條件，按第 4(1A) 條交 BA1 與維修項目證明予 BA 審批即可，收費亦適用第 42 條表第 1A(a)(i) 項（$990 而非 $4,400）。\n**反例**：結構 RPE 以為自己準備緊考 RSE 而唔需要交 IRC——未成 RSE 前仍屬於 (4C)(b)，必須經 IRC 評審推薦，不可援引第 3(4E) 條免推薦。",
        "(6)": "**立法原意**：要求「申請日期前 3 年內連續 1 年香港實務經驗」，係防止技術斷層或只做零碎短期工作便取得簽名大權，同時確保貼近最新香港法規與 PNAP。\n**正例**：由 2025 年 1 月至 2026 年 3 月在同一或無間斷接續項目全職取得經驗後立即交表。\n**反例**：前 6 個月做滿後離職放假 4 個月，再做另外 6 個月，合計雖有 12 個月但因唔「連續」，全數失效。",
        "(7)": "**立法原意**：舊樓修葺工程多屬階段性工程，要求 RI 申請人符合連續 1 年並無必要，故藉本款豁除第 3(6) 條，由第 (8)–(10) 款度身訂造靈活年資門檻。\n**正例**：建築測量師喺 3 年內斷斷續續完成 3 宗共 14 個月公屋或私人大廈維修工程，仍可按第 3(9) 條申請。\n**反例**：AP／RSE／RGE 申請人誤以為第 3(7) 條都適用自己，嘗試用兩段斷開嘅 6 個月經驗湊 AP 資格。",
        "(8)": "**立法原意**：已身為 AP 或 RSE 嘅從業者對法例同結構已具充分能力，第 (8) 款只需核證於申請日期前 7 年內有涉足任何香港樓宇修葺及保養項目實務，令 BA 信納便可，毋須死計連續月數。\n**正例**：AP（建築師）2 年前曾親手主持商廈幕牆翻新及結構混凝土修葺入則與監督工程。\n**反例**：AP 過去 7 年只做全新地塊上蓋新樓發展，從未處理任何樓宇修葺或保養項目，即使新樓經驗再豐富，仍未符第 3(8) 條。",
        "(9)": "**立法原意**：註冊建築師、建造／結構 RPE 及建築測量師本業正對口樓宇建造與維修，故容許喺申請日前 3 年內以累積方式計滿至少 1 年經驗，減輕工期起伏影響。\n**正例**：申請日前第 28 個月至第 20 個月做了 8 個月樓宇維修，申請日前第 8 個月至第 4 個月再做了 4 個月，合計剛滿 12 個月且全數落於申請前 3 年內。\n**反例**：申請日前第 4 年做了 10 個月，近 3 年只做了 6 個月——近 3 年內不足 1 年，未符第 3(9) 條。",
        "(10)": "**立法原意**：屋宇裝備（建造）、土木或材料（建造）RPE 及工料測量師原先主力未必在樓宇整體維修檢查，故透過「總累積 ≥3 年 AND 近 3 年內至少 1 年」雙重門檻保障實戰深度。\n**正例**：工料測量師累計做咗 4 年香港舊樓維修合約工程實務，且近 3 年內佔 1 年半。\n**反例**：近年全職轉做維修滿 1 年半但總年資只有 2 年，或者 6 年前做足 4 年但近 3 年內完全無參與任何工程，兩個AND條件中只要缺一項即失敗。",
        "(4)(a)": "**立法原意**：土木界別 RPE 跨科申請 RSE 時，由結構委員會審視過往結構經驗，避免只做公路水務工程嘅工程師隨便簽核高層大樓結構。\n**正例**：土木 RPE 具備香港多層建築、深地庫及樁帽結構設計同計算經驗。\n**反例**：土木 RPE 過去經驗只有斜坡排水槽或純路面鋪設。",
        "(4)(b)": "**立法原意**：即使具備結構設計履歷，仍要通過第 3(6) 條檢查最近 3 年內有無連續 1 年本地實務。\n**正例**：結構 RPE 回流香港連續處理結構項目滿 14 個月後申請 RSE。\n**反例**：結構 RPE 一直外駐英國超過 4 年後未再在港實務就直接遞表。",
        "(4A)(a)": "**立法原意**：限定岩土界別 RPE 資格，確保申請 RGE 者經過專業學會岩土門檻篩選。\n**正例**：先考取香港工程師學會岩土界別法定註冊（RPE(Geotechnical)），再具備本地連續經驗交表。\n**反例**：結構 RPE 雖曾參與樁基設計，但無岩土 RPE 註冊便唔符合 (4A)(a)。",
        "(4A)(b)": "**立法原意**：確保 RGE 對香港近期邊坡／基坑作業常規、GeoGuide 及 BD 最新 PNAP（如 APP-18／57）有緊貼經驗。\n**正例**：岩土 RPE 過去兩年連續在港參與多項大型地庫及斜坡工程。\n**反例**：五年前曾做兩年斜坡後轉任學術行政超過 4 年無再實務。",
        "(4B)(a)": "**立法原意**：給予具維修項目經驗嘅 AP（建築師）免面試推薦快速通道。\n**正例**：建築師 AP 呈交過往 7 年內公用部分維修實錄與完成通知。\n**反例**：純做新建物設計而不涉保養維修，難符合此快速通道。",
        "(4B)(b)": "**立法原意**：讓未當 AP 但具備紮實建築保養背景嘅註冊建築師進入 RI 隊伍。\n**正例**：註冊建築師於 3 年內完成兩項合計 13 個月樓宇維修工程，透過 IRC 評審入冊。\n**反例**：用海外裝修經驗充數（條文訂明須在香港取得）。",
        "(4B)(c)": "**立法原意**：預留法定團體／機構按 BO §3(7AA)(b)(i) 提名經驗豐富但未必行傳統註冊路線嘅資深建築師。\n**正例**：獲相關機構依據 BO §3(7AA)(b)(i) 法定程序發出正式提名信。\n**反例**：私人顧問行董事私人推薦信或僱主證明書，並唔等同 BO 法定提名。",
        "(4C)(a)": "**立法原意**：現職 AP（工程師）或 RSE 已經具備高級法定建築經驗，按 7 年維修參與即可快速入冊。\n**正例**：RSE 在近 7 年曾處理樓宇懸臂式簷篷或外牆結構修葺，直接交 BA 審批。\n**反例**：RSE 近 7 年只有新建商業樓宇總結構經驗、無維修保養往績。",
        "(4C)(b)": "**立法原意**：建造及結構 RPE 具備直接針對結構老化同構築維修嘅專業底蘊，1 年累積即可入 IRC。\n**正例**：建造 RPE 喺近 3 年斷續完成 3 項住宅樓宇翻新項目合計滿 1 年。\n**反例**：過去 3 年合計不足 12 個月。\n",
        "(4C)(c)": "**立法原意**：土木、屋宇裝備及材料工程師如涉足樓宇保養，需用較長（3 年累積）嘅樓宇專項往績證明轉換跑道能力。\n**正例**：土木 RPE 具備 3 年以上舊樓結構檢測修葺管理，其中 14 個月在近 3 年取得。\n**反例**：土木工程師只有大型橋樑／隧道修葺而毫無《建築物條例》樓宇維修經驗。",
        "(4C)(d)": "**立法原意**：工程界別法定提名路徑與 (4E) 免 IRC 推薦接軌。\n**正例**：依 BO §3(7AA)(b)(ii) 獲合資格團體提名入工程師名單。\n**反例**：以其他工程項目獲獎狀代替法定提名文件。",
        "(4D)(a)": "**立法原意**：測量師 AP 具備近 7 年樓宇維修項目經驗同樣享免 IRC 推薦。\n**正例**：測量師 AP 主辦大廈公用部分消防同結構混凝土修復工程。\n**反例**：僅曾做土地測界（Land Surveying），無建築維修實務。",
        "(4D)(b)": "**立法原意**：建築測量師專長樓宇勘察保養，1 年累積即可申請。\n**正例**：BS 測量師近年完成兩棟舊式商住樓 MBIS 預驗同修葺工程管理滿 1 年。\n**反例**：非建築測量界別卻企圖用 1 年累積規則申請（如 QS 必須跟 第 3(10) 條 3 年門檻）。",
        "(4D)(c)": "**立法原意**：工料測量師熟悉合約造價與維修規格，滿足「3 年累積＋近 3 年 ≥1 年」後可由 IRC 評審納入。\n**正例**：QS 測量師 5 年來參與多個樓宇大維修工程技術標書及現場工程管理（近 3 年佔 18 個月）。\n**反例**：總維修實務僅得 2 年，未達 3 年總累積要求。",
        "(4D)(d)": "**立法原意**：測量界別依 BO §3(7AA)(b)(iii) 獲法定提名通道。\n**正例**：具規定團體正式提名文件連 BA1 交 BA 審批。\n**反例**：無法定提名權機構發出的協會委任信。",
        "(4E)(a)": "**立法原意**：劃定建築師入 RI 免除 IRC 推薦嘅精確範圍。\n**正例**：現任 AP（建築師）按 (4B)(a) 免 IRC 推薦。\n**反例**：一般註冊建築師按 (4B)(b) 申請，必須行 IRC 審核（收費亦唔適用第 42 條 表 1A(a)(i) $990）。",
        "(4E)(b)": "**立法原意**：劃定工程師入 RI 免除 IRC 推薦嘅精確範圍。\n**正例**：RSE 按 (4C)(a) 申請，交 BA 直接核對 7 年項目。\n**反例**：建造或結構 RPE 按 (4C)(b) 申請時誤以為同樣免交 IRC 面試或評核。",
        "(4E)(c)": "**立法原意**：劃定測量師入 RI 免除 IRC 推薦嘅精確範圍。\n**正例**：AP（測量師）按 (4D)(a) 申請可免 IRC。\n**反例**：BS 或 QS 按 (4D)(b) 或 (4D)(c) 申請仍必須由 IRC 審批及有機會面試。"
      },
      "forms": [
        [
          "BA1",
          "首次申請加入 AP、RSE、RGE 或 RI 名冊（APP-7；註冊有效 5 年）",
          "professionals"
        ],
        [
          "BA1A",
          "申請保留姓名（續期 5 年）— BO §3(9C)(b) 須於屆滿前 4 個月至 28 日內遞交",
          "professionals"
        ],
        [
          "BA1B",
          "除名後申請恢復名冊登記 — BO §3(12)–(13) 須於註冊到期日起計 2 年內遞交",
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
          "要有委員會批准嘅結構工程實務經驗，同埋申請日期前 3 年內有連續 1 年合適香港實務經驗",
          "土木界別絕對唔可以考 RSE，淨係結構界別 RPE 先得",
          "只要有 1 年海外高層建築經驗就唔使香港本地經驗",
          "第 3(4)(a) 條准許土木界別 RPE 申請，條件係有委員會批准嘅結構工程經驗；第 3(6) 條同時要求於申請日期前 3 年內有連續 1 年香港實務經驗。",
          "(4)-(6)"
        ],
        [
          "現職 AP 或 RSE 想申請做註冊檢驗人員（RI），按第 3(4E) 條同第 3(8) 條有咩特別安排？",
          "按適用途徑直接向 BA 證明申請日期前 7 年內有合適香港樓宇修葺保養實務經驗，毋須 IRC 推薦",
          "無論點都要再考多一次專業面試，而且 7 年內必須全職連續做修葺",
          "自動免費列入 RI 名冊，連 BA1 都唔使交",
          "第 3(4E) 條（配 BO §3(7AA)(a)）豁免 IRC 推薦，第 3(8) 條核對申請前 7 年內香港修葺保養實務，第 4(1A) 條列明直接向 BA 提交文件，表格 BA1 仍須遞交並繳交 第 42 條表 1A(a)(i) $990。",
          "(4E)-(8)"
        ]
      ]
    },
    r4: {
      "part": "2",
      "title": "申請人交文件俾委員會定建築事務監督？專業面試點考？",
      "enTitle": "Requirements upon application for inclusion in register",
      "headings": {},
      "entries": [
        [
          "(1)",
          "除第 3(4B)(a)/(c)、(4C)(a)/(d) 或 (4D)(a)/(d) 條所述享免推薦快速途徑嘅 RI 申請人改行第 4(1A) 條外，所有申請列入 AP、RSE、RGE 或 RI 名冊嘅人士，須向相關註冊事務委員會履行下列程序。"
        ],
        [
          "(1)(a)",
          "向相關註冊事務委員會出示文件證據（學歷、專業會員／RPE／RPS 證明及由僱主或導師簽核嘅香港項目經驗詳細列表），證明符合第 3 條規定。"
        ],
        [
          "(1)(b)",
          "須令委員會信納其適合列入有關名冊；如委員會提出要求，必須親身出席委員會主持嘅專業面試（APP-7 指出委員會小組通常兼顧同專業界別代表及至少一名其他專業代表，考核實戰法例、作業備考、圖則審查及專業操守判斷）。"
        ],
        [
          "(1A)",
          "第 3(4E) 條免經 IRC 推薦嘅 RI 申請人（即現任 AP／RSE 或法定提名者），改為直接向建築事務監督（BA）出示文件證據，證明符合第 3 條。"
        ],
        [
          "(2)",
          "每次法定專業面試均須由有關註冊事務委員會主持及評核。"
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
      "principle": "**立法原意**：單睇履歷紙面年資未足以分辨「只負責繪圖」同「真係識獨立作法定安全決定」，因此透過註冊事務委員會同業＋跨專業面試（APP-7），即場考核申請人對本地實務、法定責任及緊急／突發地質安全應變嘅真實掌握；同時透過第 4(1A) 條讓資深 AP／RSE 經 BA 快速審核，節省委員會資源。\n**正例**：結構 RPE 交 BA1 並附上詳細簽名經驗紀錄與主要計算實績，出席委員會面試清晰交代如何依據 Cap. 123Q 同 APP-18 處理鄰近地基影響，成功獲推薦列入 RSE 名冊。\n**反例**：申請人自恃已在某大顧問公司通過內部考核，收到註冊事務委員會面試通知後只交書面補充材料而缺席，或者把過往項目交由老闆一筆過寫「協助結構分析」而毫無具體日期與職務佐證，均會被委員會拒絕。",
      "forms": [
        [
          "BA1",
          "連同經驗、學歷及專業註冊證明提交入冊申請（配 PNAP APP-7 辦理）",
          "professionals"
        ]
      ],
      "boRefs": [
        "§3"
      ],
      "clausePrinciples": {
        "(1)": "**立法原意**：將標準申請流程交由法定同行委員會（RC／IRC）把關，同時為第 3(4E) 條免推薦群組明確導向 BA 審批通道。\n**正例**：普通建築師按 第 3(4B)(b) 條向 IRC 提交文件及履歷清單。\n**反例**：現職 RSE 申請 RI 卻誤向 IRC 秘書處排期要求面試，浪費時間（應改行第 4(1A) 條交 BA）。",
        "(1)(a)": "**立法原意**：確保經驗唔只係口頭申報，而有客觀項目年期、地段／地址及實際扮演角色紀錄。\n**正例**：每段經驗均列出項目起迄月份、參與工程種類、直屬主管簽署核證。\n**反例**：履歷只寫「2023–2025 負責多項斜坡工程」，無列具體年期斷點或簽證人，委員會無法核實是否符合第 3(6) 條連續 1 年。",
        "(1)(b)": "**立法原意**：書面年資達標亦唔代表「必然入冊」；委員會須就實際工程判斷力及安全意識把關。\n**正例**：面試中面對假設地盤湧水情況，申請人能準確講出如何按 第 8(1)(bc) 條 同 第 37 條 啟動安全停改。\n**反例**：面試未能解釋其聲稱由自己設計嘅結構構件點解採用有關荷載係數，反映實際並未真正掌握責任工作。",
        "(1A)": "**立法原意**：免經 IRC 推薦並唔等於「自動無條件入冊」，仍須由 BA 核對其現時 AP／RSE 身分同過去 7 年修葺項目證明。\n**正例**：AP（測量師）附交過去 7 年經手嘅大廈外牆修葺 BA5／BA14 檔案編號予 BA 查核。\n**反例**：現職 RSE 僅附註冊證書副本就當合格，全無列明過往 7 年在香港曾參與樓宇修葺保養項目。",
        "(2)": "**立法原意**：法定專業面試屬公法職能，必須由法定註冊事務委員會（按 APP-7 含跨專業成員）直接主持，不可外判。\n**正例**：由依法組成嘅 APRC／SERC／GERC／IRC 委員會小組正式進行面試評審。\n**反例**：申請人聲稱已考取海外學會資深會員或公司內部考試合格，要求豁免第 4(2) 條法定委員會面試。"
      }
    },
    r4A: {
      "part": "2",
      "title": "承建商公司入冊（RGBC／RSC）要審邊啲人同邊啲表格？",
      "enTitle": "Requirements for inclusion in registers of general building contractors and specialist contractors",
      "headings": {},
      "entries": [
        [
          "(1)",
          "凡申請列入一般建築承建商名冊（RGBC）或專門承建商名冊（RSC，包括拆卸、地基、現場土地勘測 GIFW、地盤平整及通風工程等 5 個分冊），須向相關承建商註冊事務委員會（CRC）出示以下資料（每次註冊或續期一般有效期 3 年，見 BO §8B–8D）。"
        ],
        [
          "(1)(a)",
          "提交文件證據，證明申請人就資格、經驗及適任程度而言，適宜在有關名冊或分冊註冊（須連同過往定罪、紀律或停牌紀錄聲明書 RR2／RR3 一併核實）。"
        ],
        [
          "(1)(b)",
          "如申請人係法人團體（公司或合夥法團），必須同時提交該公司董事、其他高級人員（Other Officers，OO）以及任何獲委任代其就 BO 行事人士——即獲授權簽署人（AS）同技術董事（TD）——嘅資格、經驗及適任程度證明文件。"
        ],
        [
          "(1)(c)",
          "必須令有關承建商註冊事務委員會信納申請人適宜在有關名冊或分冊註冊。"
        ],
        [
          "(2)",
          "如相關承建商註冊事務委員會要求面試，個人申請人必須出席；法人團體申請人則所有有關董事、其他高級人員（OO）及獲委任代公司就 BO 行事嘅人士（TD／AS）均須按要求出席（註冊後新增或更換 AS／TD／OO 交 BA2C，事前通知刪除須用 BA27）。"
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
      "principle": "**立法原意**：法團「公司」本身只係法律外殼，實際在地盤管理施工安全、調配人手及資源、簽署 BA10 開工與 BA14 完工書嘅，係背後嘅技術董事（TD）、獲授權簽署人（AS）及其他高級人員。法律因此直接透視管理層，將公司技術資格、現場指揮資歷同企業財力／管治資源一併審查，防止有人用「買殼公司」頂包借牌接工程。\n**正例**：建築公司交 BA2 申請註冊 RSC（地基分冊）並經 RMWMS 提交，除附上公司地基工程往績及財務／資源證明外，仲完整遞交 TD、AS 及 OO 嘅履歷及聲明表 RR1、RR2、RR3、RR4，並安排指定管理層出席 CRC 面試。\n**反例**：某已註冊 RGBC 公司原本嘅唯一 AS 突然離職，公司管理層卻以為自己係「老牌公司」而照常簽署新盤 BA10 開工或唔交 BA2C／BA27 補辦批准及刪除申報；缺乏合資格核准代表時，公司無法有效履行法定承建商職能。",
      "forms": [
        [
          "BA2 / BA2A / BA2B",
          "首次註冊（BA2）、3 年到期續期（BA2A）或除名後復名（BA2B）成為 RGBC／RSC（配 CL-BA2 等清單及 RR2 聲明；可經 RMWMS／EFSS 呈交）",
          "contractors"
        ],
        [
          "BA2C / BA27",
          "註冊後申請批准新增或更換 TD／AS／OO（BA2C，收費第 42 條項 2(e)/4A(e) $6,100）；事前通知刪除 AS／TD／OO 用 BA27（2026 年 9 月起適用，現須紙本遞交）",
          "contractors"
        ]
      ],
      "boRefs": [
        "§8",
        "§8B"
      ],
      "clausePrinciples": {
        "(1)": "**立法原意**：確立 RGBC 同五大專冊 RSC 嘅統一註冊審査門檻（配 第 42 條 表第 2 及 4A 項收費）。\n**正例**：按擬接工程類別選擇申請 RGBC 或 RSC（現場土地勘測分冊）。\n**反例**：以一般小型工程承建商（RMWC）或未列入對應 RSC 分冊嘅公司資格投標承接大型斜坡樁基或拆卸工程。",
        "(1)(a)": "**立法原意**：確保承建商管理與執行能力同擬申請名冊／分冊嘅高風險工程相稱。\n**正例**：申請 RSC（拆卸工程分冊）時詳列市區多層建築拆卸及機械防護經驗（另配 RR1／RR2／RR3 聲明）。\n**反例**：只做過室內裝修油漆工程，卻想直接申請 RSC（地基工程）。",
        "(1)(b)": "**立法原意**：防止公司靠外聘顧問名單充撐門面，規定必須審核實際董事、OO 及代表公司負法定責任嘅 TD／AS。\n**正例**：清楚列明邊位董事任 TD 統籌管理，邊位資深註冊工程人任 AS 簽法定表格及出席面試（配 第 42 條 額外獲委任人每位 $5,800）。\n**反例**：法人團體申請只交公司商業登記證同公司介紹小冊子，欠缺董事及 AS 個人學歷同現場施工經驗證明。",
        "(1)(c)": "**立法原意**：由法定委員會全面考量合資格與誠信紀錄後作實質適任裁斷，而非純粹核對文件清單。\n**正例**：面試中 AS 同 TD 能清楚展示工地安全監工方案、TCP 調配架構及過往事故整改紀錄。\n**反例**：過往有嚴重工業安全定罪紀錄但無提出可信改進架構及管理人選，未能令 CRC 信納適宜註冊。",
        "(2)": "**立法原意**：委員會必須直接盤問負責實際工程監督同法定簽署嘅人選，確認唔係「掛名借牌人頭」。\n**正例**：CRC 通知面試時，公司委任嘅 TD、AS 及相關董事親身出席並能即場回答工程與法例問題。\n**反例**：派一名行政文員或外聘顧問代為出席 CRC 面試，獲委任嘅 AS 全程缺席。"
      }
    },
    r5: {
      "part": "2",
      "title": "AP、RSE、RGE 有承建或建材利益關係時點處理？",
      "enTitle": "Authorized person, registered structural engineer or registered geotechnical engineer not to act as contractor, etc. without disclosure to client",
      "headings": {},
      "entries": [
        [
          "正文",
          "任何 AP、RSE 或 RGE，除非事先或於相關關係出現時已以書面向其委託人妥為披露該事實，否則嚴禁兼任該工程承建商、經營建築物料，或直接／間接從任何承建商、次承建商、建材供應商或建築／街道工程貨品供應商收取任何款項、佣金、利益或任何形式得益。"
        ]
      ],
      "english": [
        [
          "",
          "No authorized person, registered structural engineer or registered geotechnical engineer shall act as a contractor or deal in building materials or receive any payment, commission, advantage or benefit of any kind whatsoever, either directly or indirectly, from any contractor, sub-contractor or supplier of building materials or other goods used in or in connexion with any building works or street works without disclosing the fact, in writing, to his client."
        ]
      ],
      "principle": "**立法原意**：AP、RSE 同 RGE 喺《建築物條例》下獲賦予獨立專業判斷與監督職責（包括核證圖則及第 25 條完工安全）。如果佢地暗中同承建商或建材商有利益輸送，就可能為慳成本而放鬆驗收或指定貴價物料，損害業主利益甚至危及結構安全。法例因此強制建立「書面全面披露」透明防火牆（同時須嚴守《防止賄賂條例》同專業守則）。\n**正例**：發展商與同一集團旗下承建商合作，AP 在受聘時即正式發書面披露函件向委託人申報集團關聯同可能顧問費／利益安排，獲得委託人書面知悉後按法定及獨立監督指引行事（注意仍須遵守 TM-Supervision-Plans s.6.7 唔可混用顧問與承建商 TCP 團隊）。\n**反例**：RSE 推薦業主採用某品牌預應力鋼筋或外牆石材，而有關代理透過 RSE 配偶名下關聯公司向該 RSE 支付介紹費，RSE 僅在飯局口頭講一句「我識得代理」、毫無書面披露，已即屬違反本條並可能涉及廉政／紀律後果。",
      "boRefs": [
        "§4",
        "§7",
        "§30D"
      ],
      "clausePrinciples": {
        "正文": "**立法原意**：消除專業人士私下雙重利益對工程獨立把關構成嘅隱瞞衝突，以「書面披露予委託人」作為最低法定要求（並無免除監工獨立性及防貪法規）。\n**正例**：建築材料供應商為 RGE 親屬持有時，RGE 在簽批相關物料規格或岩土建議前向業主發出正式書面披露信確認。\n**反例**：AP 私下兼任該地盤工程承建商股東分紅，誤以為只要工程「做到規格齊備」就唔需要用書面向業主披露。"
      }
    },
    r5A: {
      "part": "2",
      "title": "RI 驗樓修葺有利益衝突點處理？第 5A 條 vs BO §30D(7) 點分？",
      "enTitle": "Registered inspector not to deal in building materials etc. without disclosure to client",
      "headings": {},
      "entries": [
        [
          "正文",
          "任何註冊檢驗人員（RI），除非事先以書面向其委託人披露該事實，否則不得從事建築物料交易，或直接／間接從任何承建商、次承建商、建材供應商或與建築工程相關之貨品供應商收取任何款項、佣金、利益或得益。（重大界線：根據 BO §30D(7)，獲委任監督訂明修葺嘅 RI 絕對不可同時出任該修葺工程嘅承建商——呢一點連書面披露都唔可以豁免！）"
        ]
      ],
      "english": [
        [
          "",
          "A registered inspector must not deal in building materials or receive any payment, commission, advantage or benefit of any kind, whether directly or indirectly, from any contractor, sub-contractor or supplier of building materials or other goods used in or in connection with any building works without disclosing the fact, in writing, to the registered inspector’s client."
        ]
      ],
      "principle": "**立法原意**：強制驗樓／驗窗（MBIS／MWIS）業主往往係缺乏工程知識嘅大廈法團或小業主，極依賴 RI 客觀指出邊啲位置須修葺。故第 5A 條規定 RI 如有任何建材貿易或供應商利益須作書面披露（原則同 第 5 條）。但法例同時用 BO §30D(7) 劃出更嚴格紅線：檢驗及監督修葺嘅 RI 絕對唔可以同時「球員兼球證」擔任同一訂明修葺嘅承建商，唔似 第 5 條 AP/RSE/RGE 寫完書面披露就可兼任承建商。\n**正例**：業主立案法團委任 RI 進行 MBIS 訂明檢驗並建議外牆批盪修復用某防水砂漿，RI 若與該砂漿分銷商有股權關聯，事前書面披露予法團知悉並記錄於會議紀錄（同時法團另外招標委任獨立 RGBC／RMWC 施工）。\n**反例**：RI 向大廈法團寫咗一張「書面利益披露同意書」，聲稱由自己名下承建公司一併負責監工同施工訂明修葺；這直接違反 BO §30D(7) 絕對禁令，就算業主簽同意都無效，該修葺完工無效並面臨紀律研訊。",
      "boRefs": [
        "§30D",
        "§7"
      ],
      "otherRegRefs": [
        "cap123p"
      ],
      "clausePrinciples": {
        "正文": "**立法原意**：建立透明披露防線，同時必須同 BO §30D(7) 聯讀，分清「書面披露可處理建材／回佣關聯」同「書面披露都絕不容許由監督修葺嘅 RI 自己做承建商」。\n**正例**：RI 僅就推薦某供應商檢測設備收受樣本補貼一事向業主書面披露，由獨立第三者承建商進行修葺。\n**反例**：以為只要填咗第 5A 條書面披露，RI 就可以像第 5 條 AP 咁順便兼任訂明修葺承建商，或者僅用口頭通知代替書面披露。"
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
          "凡《建築物條例》或規例要求送交 BA 嘅通知、表格、證明書、圖則或其他文件，傳統上須郵寄，或者喺辦公時間親身送到 BA 辦事處（配合《電子交易條例》Cap. 553 同電子呈交系統 ESH 亦可按指定電子方式遞交）。"
        ],
        [
          "(2)",
          "交去審批嘅圖則（或圖上建築／街道工程）若唔符合條例或規例，之後每次重交，BA 都可以按第 42 條收取訂明費用；但如果 BA 信納重交係出於申請人對法例條文嘅真誠誤解，就唔可以收呢筆費用。"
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
      "principle": "**立法原意**：第 6(1) 條確立法定「交收時鐘」同實體送達基準，並透過 Cap. 553 第 5 條、Cap. 553 第 5A 條、Cap. 553 第 6 條、Cap. 553 第 19(2) 條同 Cap. 553 附表 3 及 ADM-17 銜接屋宇署電子系統（ESH、e-Counter、EFSS 及 2026 年 5 月 29 日啟用之 RMWMS）；第 6(2) 條授權 BA 向不合規重交收費以防試錯濫交，同時保護真誠誤解法例嘅申請人。\n**正例**：按 ADM-17（2026 年 5 月版）經 ESH 全年 24/7 遞交 1 套電子檔案（訂明圖則單張 PDF ≤25 MB 並留右下角 90×150 mm 蓋印位；其他訂明文件 ≤500 MB 留 100×65 mm 蓋印位；補充 CAD/BIM 各 ≤500 MB）。按第 18–19 段，紙本或 ESH 均無時鐘差異，法定時限一律由收到日翌日起計（即使翌日為公眾假期、烈風或黑雨警告，例如星期六 23:59 交由星期日起計，星期日 00:00 交由星期一起計）。另 e-Counter（總電郵連附件 ≤25 MB、PDF ≤A3）及 EFSS（總檔案 ≤25 MB）收 Form BA8／Form BA15 僅限辦公時間，RMWMS 則限每張表 ≤25 MB。\n**反例**：以為星期六晚 23:59 經 ESH 交圖可以順延到下星期一先至起計法定審批日數，或者經 EFSS／e-Counter 於非辦公時間遞交 Form BA8／Form BA15，又或者以為自稱「一時畫漏尺寸」即可自動免除第 6(2) 條重交費權責（須對照第 42 條第 7 項 $0 及第 7A 項，並僅限 BA 信納真誠誤解法例先豁免）。",
      "boRefs": [
        "§14",
        "§16",
        "§22"
      ],
      "clausePrinciples": {
        "(1)": "**立法原意**：確保各種實體及電子遞交渠道均具明確受領機制與法定期限起算點（Cap. 553 第 5 條、Cap. 553 第 5A 條、Cap. 553 第 6 條、Cap. 553 第 19(2) 條、Cap. 553 附表 3 及 ADM-17）。\n**正例**：經 ESH 全年 24/7 交圖（訂明圖則單圖 ≤25 MB、其他文件及 CAD/BIM ≤500 MB；法定時限從翌日曆日起計，不受公眾假期或風雨警告推遲），而經 EFSS（≤25 MB）及 e-Counter（總電郵 ≤25 MB）交 Form BA8／Form BA15 則遵守 APP-60「僅限辦公時間」限制；RMWMS 則限每表 ≤25 MB。\n**反例**：趕截止當晚辦公時間完結後才將紙本投入門外投遞箱或非辦公時間經 EFSS 交 Form BA8，卻誤計作當日送達。",
        "(2)": "**立法原意**：賦權徵費以維持入則質素，但分清「法例有權收」同「現行收費表訂幾錢」兩回事。\n**正例**：建築圖首次批圖按第 42 條第 7A 項收費，其後因不合規重交須對照第 42 條第 7 項（目前費用為 $0）或最新收費表；若因申請人與署方對條文真誠有唔同理解而重交，BA 不得收取重交費。\n**反例**：誤以為重交被拒圖則一定要再交全額第 7A 項費用，或者誤以為第 6(2) 條免費但書保障一切繪圖錯誤。"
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
          "第 6A 條已由《2021 年建築物（管理）（修訂）規例》（2021 年第 222 號法律公告）廢除；現行電子交表同交圖安排改由《電子交易條例》（Cap. 553 第 5 條、Cap. 553 第 5A 條、Cap. 553 第 6 條、Cap. 553 第 19(2) 條及 Cap. 553 附表 3）同屋宇署指明條件規範。"
        ]
      ],
      "english": [
        [
          "(1)",
          "(Repealed L.N. 222 of 2021)"
        ]
      ],
      "principle": "**已廢除條文**：原第 6A 條由 2021 年第 222 號法律公告廢除。現行透過 ESH、EFSS（e-Counter）同 RMWMS（2026 年 5 月 29 日起）呈交電子表格及圖則，係依循 Cap. 553 第 5 條、Cap. 553 第 5A 條、Cap. 553 第 6 條、Cap. 553 第 19(2) 條、Cap. 553 附表 3 同 ADM-17 執行（2022–2024 年分三階段全面推行）。"
    },
    r7: {
      "part": "3",
      "title": "交表要做到咩先合規？",
      "enTitle": "Completion of notices, etc. and signature thereon",
      "headings": {},
      "entries": [
        [
          "正文",
          "凡條例或規例訂明或指明嘅通知、表格、證明書或其他文件，都必須清晰同正確咁填妥所需資料，並由適當人士妥為簽署。"
        ]
      ],
      "english": [
        [
          "",
          "Every notice, form, certificate or other document prescribed or specified for the purposes of the Ordinance and regulations shall be clearly and correctly completed to supply the information required therein and shall be duly signed."
        ]
      ],
      "principle": "**立法原意**：每份法定表格同證明書都涉及人身問責，所以內容要能準確辨認工程同責任人，亦要防範遞交未經授權修改或格式過時嘅文件（須同時遵守 BO §22(4) 同 APP-60：不得擅自修改指明表格法定字句）。\n**正例**：從屋宇署官網下載 APP-60 指定最新版 Form BA10（或經 ESH／EFSS 電子填報），完整準確填寫地段、同意書編號、擬定開工日期及承建商註冊編號，不改動任何表格條款並由妥為獲授權嘅註冊承建商簽署。\n**反例**：沿用已作廢舊版表格、為方便排版自行刪改指明表格內嘅法定聲明字眼，或者 Form BA10 雖有簽署但寫錯開工日期或工程地址——均不符合第 7 條，署方可退件或要求更正重交。",
      "boRefs": [
        "§15",
        "§16",
        "§22"
      ],
      "clausePrinciples": {
        "正文": "**立法原意**：確保法定通知與證明書內容準確無誤、表格版本合符 BO §22(4) 與 APP-60 指定格式，並鎖定簽署人法律責任。\n**正例**：用最新 APP-60 版本 Form BA10 清楚填齊地段資料、開工日期及監工詳情，保留表格全文不變，再由適當註冊人簽署。\n**反例**：只簽咗名但寫錯開工日期或地段編號，或擅自修改指明表格聲明段落，均屬欠妥文件。"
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
          "附表 5 第 1 號地區（港島半山區）要用橫截面同水平平面圖標出所有大型挖掘範圍，高度以香港主水平基準（mPD）標示。"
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
          "**先問要唔要交 ELS 圖。** 按 APP-57（2026 年 7 月）第 3 段，工程須同時符合三項才一般須交 ELS 圖：\n① 挖掘深度超過 2.5 米；\n② 挖掘長度超過 5 米；\n③ 坑底向外斜上 45° 至地面範圍內，有可能受影響嘅道路、建築物、構築物、斜度超過 30° 嘅斜坡，或直徑不少於 75 mm 嘅水管。\n**再問兩階段同邊個簽。** APP-57 第 6 段容許兩階段交圖（其中初期 ELS 施工限於首層支撐底至多離現有地面 1.5 米深，≤1.5 m）；須入則時一概由 RSE 簽 ELS 圖、結構計算及鄰近影響評估，而挖深**超過 4.5 米**按第 5 段另須由 RGE 簽岩土支持文件（第 12(5) 條）。"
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
      "principle": "**立法原意**：第 8 條將建築圖、結構圖同岩土支援文件明確拆分，等屋宇署審批時唔單止睇到「起成點」，仲可以從平面（第 8(1)(a) 條）、立面（第 8(1)(b) 條）、剖面（第 8(1)(c) 條）同各類岩土、地基、排水、面積、無障礙同拆卸計算去驗證「點解安全合規」（配合 APP-53 同 ADM-19 附錄 B1 核對清單提交）；之後第 12 條再按每份圖則與文件分配簽署責任。\n**正例**：興建連兩層地庫新商廈，AP 交一般建築圖及排水/面積計算（同時附上 APP-25 岩土評估需求檢核），RSE 交基樁同 ELS 結構圖與計算，RGE 負責地基勘測報告同超過 4.5 米深基坑嘅岩土支持文件，全部經第 8 條對應子目清晰分類呈交。\n**反例**：起一層地庫時以為淨交建築平面圖同結構樑柱圖就夠，遺漏按 APP-57 第 3 段觸發嘅第 8(1)(bc) 條 ELS 圖則、開挖降水對鄰樓影響評估或地基與地形高程核對，會被署方按 BO §16 拒批。",
      "clausePrinciples": {
        "(1)(a)": "**立法原意**：鎖定各層平面尺寸、牆厚、用途、門窗與衛生設備，方便核對消防、通風採光及荷載用途。\n**正例**：天台機械房、水箱位置與各層實際擬定用途均於第 8(1)(a) 條平面圖標示清楚。\n**反例**：入則寫「儲物室」或留空天台位置，日後想改作冷氣水塔或工場但無荷載及設備紀錄。",
        "(1)(b)": "**立法原意**：單睇室內樓面圖睇唔出外牆採光通風面貌、同四周街道高差及井口影響，須用立面、街闊同基準水平線（mPD）補齊立體對照。\n**正例**：斜坡兩端有出入口嘅商廈，於四面立面圖準確標出相鄰兩條街嘅 mPD 高度與闊度。\n**反例**：只畫前門主街平面高差，漏標後巷斜路地面水平，令審批無法核對逃生出口及地庫埋深。",
        "(1)(ba)": "**立法原意**：將重大岩土風險評估提前至一般建築圖（GBP）階段審視，唔好等到地基或 ELS 入則先發現成個地盤受滑坡或深開挖掣肘而推倒重來（第 12(5) 條；欠交可按 BO §16(1)(a) 拒批）。\n**準則（APP-25 第 2 段）**：新樓（含形成新樓嘅 A&A）符合以下**任何一項**即須附由 RGE 簽署之岩土評估：① 地界至地界最大坡度 >15°（大型地盤睇任何 50 米長帶）；② 地盤內或距地界 7.5 米內有坡度 >30° 且總高 >7.5 米斜坡（含坡頂／坡腳擋土牆）；③ 挖掘面長 >10 米且同時深 >7.5 米、或挖入擋土牆趾向下 45° 平面以下、或沿海填海地挖至 -1 mHKPD 以下；④ 擋土牆支撐高度 >6 米並位於地盤內或至少 6 米牆長喺地盤外 6 米內；⑤ 特殊地質災害（古山泥傾瀉、泥石流、危險巨石或墮石）。非新樓 A&A 若重大影響現有岩土設施／鄰近地基或符合條件③亦適用（ADM-19 附錄 B1 亦作檢查）。\n**正例**：空地建新樓，擬定基坑開挖面長 20 米、深 10 米，即使四周無受影響建築物而暫未觸發 APP-57 第 3 段 ELS 入圖，GBP 階段仍已觸發 APP-25 條件③，須由 RGE 簽岩土評估連第 8(1)(ba) 條圖則。\n**反例**：以為 GBP 階段只交建築師設計圖就夠，忽略地盤後山有 9 米高陡坡，結果被 BD 按 BO §16(1)(a) 同 APP-25 第 4 段直接拒批。",
        "(1)(bb)": "**立法原意**：規管削坡、填土同擋土牆等改變地形與地下水路徑工程（證明符合 Cap. 123Q 第 21 條），避免因開挖或暴雨排水失當誘發山泥傾瀉。\n**分拆與分工（ADM-15 及 APP-141 附錄 B 4）**：可按 ADM-15 分 **Part A**（地形平整、斜坡及排水細節＋擋土牆總體布局與尺寸，由 AP 簽總局與公渠接駁、RGE 簽其餘平整圖與岩土文件）同 **Part B**（擋土牆結構詳圖，由 RSE 簽）平行呈交；簡單工程無須分拆。\n**新界豁免檢核（Cap. 121 第 6(a) 條；APP-56 第 3–5 段及附錄 A）**：須先有主體建築豁免並申請地政處豁免證明書（非自行判定），且**四項現況條件全中**（第 3 段）：① 地段最大坡度 ≤15°；② 地界外擴 10 米整體坡度 <15°；③ 該 10 米範圍內無 >30° 或 >1.5 米高斜坡；④ 地段內及外擴 10 米內無 >1.5 米高擋土牆。新造工程另須（第 4 段）：牆及坡合計高 ≤1.5 米、新牆用磚石或混凝土且高厚比 H/B ≤ 2、新坡 ≤30° 及 ≤1.5 米；按附錄 A，伴隨平整建造嘅擋土牆亦當作地盤平整審查。\n**正例**：私家斜坡地盤採 ADM-15 雙軌呈交：RGE 簽 Part A 削坡同排水平整圖，RSE 同步交 Part B 擋土牆鋼筋詳圖，AP 負責總布局圖同接駁公共雨水渠。\n**反例**：新界村屋已獲建築工程豁免，便自行喺邊界起一幅 2 米高擋土牆或以為 1.5 米規則可通用於市區工程（實屬違例，須正式入則或按適用小型工程辦理）。",
        "(1)(bc)": "**立法原意**：規管深開挖引發鄰近樓宇沉降、爆水管同基坑倒塌風險（證明符合 Cap. 123Q 第 14 條），並以 2026 年 7 月新版 APP-57 統一 GFM 與 PFM 兩套極限設計規範。\n**兩道門檻與技術要點（APP-57，2026 年 7 月版）**：\n① **何時交圖（第 3 段三項齊中）**：深 >2.5 米 **AND** 長 >5 米 **AND** 坑底向外斜上 45° 範圍內可能影響道路、樓宇、構築物、坡度 >30° 斜坡或直徑 ≥75 mm 水管。\n② **何時分簽（第 5 段）**：須交圖時一概由 **RSE** 簽 ELS 圖、結構計算及開挖／降水影響評估；開挖深 **>4.5 米**（剛 4.5 米未超過）按第 12(5) 條另須由 **RGE** 簽岩土支持文件。\n③ **兩階段與設計規範（第 6–9 段及附錄 A）**：第 6 段容許兩階段交圖，註腳 1 界定「初期 ELS 工程」只限挖至首層支撐底且距現有地面 **≤1.5 米** 並架設首層圍檁支撐（可配合地基同期展開）。整體穩定可用 **GFM**（被動土壓力最小安全係數 FoS 有效應力 1.5／總應力 2.0，**水壓力絕不計折減係數**）或 **PFM**（按 GEO 刊物 1/2023 作 SLS＋ULS 土結相互作用分析，超載分項係數 1.5、結構設計內力 ×1.4），第 9 段嚴禁混用兩法；基底隆起及水力破壞 FoS ≥ 1.5；深 >4.5 米須 RGE 參與時，設計報告由 **RSE 及 RGE** 共同核證（APP-57 附錄 A 2.4.1）。\n**正例**：市區 6 米深商業地庫，RSE 簽署採用全 GFM（被動係數 1.5、水壓不加係數、抗隆起 ≥1.5）嘅 ELS 結構圖及影響評估，同時由 RGE 按第 12(5) 條簽妥岩土勘測與穩定報告並聯同 RSE 共同核證設計報告。\n**反例**：同一份 ELS 計算將 GFM 嘅總體穩定配搭 PFM 嘅 1.4 結構分項係數混用，或者空地挖深 10 米（長 >10 米）見無鄰近建築物未觸發 APP-57 第 3 段，就以為唔使交第 8(1)(ba) 條 APP-25 GBP 岩土評估或 BA 仍可按第 8(1)(bc) 條索取 ELS 資料。",
        "(1)(c)": "**立法原意**：立體揭示建築高度、鄰樓窗戶遮擋與挖填平衡，確保樓高採光、基礎埋深及土方規模可由圖面垂直核實。\n**正例**：山地斜坡項目同時標出前街地基水平、後山最大坡度、最深挖掘面及總挖填土方量。\n**反例**：只寫「淨挖土量為正數」而無剖面顯示局部深挖及高額填土，令審批遺漏深坑穩定或填土壓實問題。",
        "(1)(d)": "**立法原意**：把結構荷載設計（RSE 簽地基圖，受第 12(2) 條規管，除建築工程符合第 12(3) 條外）同岩土地質承托評估（RGE 簽 GI/岩土文件，第 12(5) 條）分線把關，並針對附表 5 高風險溶洞／陡坡地區及特殊地質區設加強審查。\n**關鍵規範（APP-18，2026 年 2 月版；APP-61；APP-24；APP-62；APP-134；APP-141 5A/5B）**：\n• **APP-18（2026 年 2 月）附錄 C**：① 兩階段打樁圖則（第 11 段註腳 1）第 2 階段樁圖首交適用第 30(3)(a) 條 **60 日**處理期，同期審批及開工同意（第 18 段）不得早於遞交地基圖後**第 32 日**呈交；② **延後特定工地 GI 的 4 項條件**（第 15–16 段）：僅限**非附表地區**或**附表 5 第 3、第 5 號地區**；先依據地界 **20 米**內現有可用 GI 資料初步設計；批圖後須按核准鑽孔位作實地 GI 並隨施工同意申請（BA8）提交評估報告；若實測不符假定須先批准修訂地基圖，否則 BA 按 BO §16(3)(ba) 拒發開工同意；③ 位於**地界 10 米範圍內之嵌岩工字樁**（第 17 段），須先交妥相關樁牆及灌漿紀錄圖與評估報告（可隨 BA8 同期交），方獲發開工同意；④ **大口徑鑽孔樁完成最少 85% 已完工樁之混凝土與基岩介面驗證鑽探**（第 27 段）後，AP 可先交 Form BA14 讓 BD 提早選代表樁取芯（但須全部合格方獲確認 BA14）；⑤ BD 收到地基 Form BA14 及足夠紀錄圖／報告後 **14 日**內通知 AP/RSE 選定作驗證測試之代表樁（第 23 段；打入樁試樁報告則於測試完成後 14 日內呈交，第 19 段）；⑥ 若**竣工樁長與批准暫定樁長相差超 ±5%**（或相鄰樁長差異致荷載顯著重新分佈／陡峭岩面，第 24 段），須作反分析並修訂樁荷載表圖則。\n• **附表地區 vs 北大嶼山**：附表 5 第 1 號（APP-30 及第 11A 條）、第 2 及第 4 號（第 8(1)(d)(ii) 條及 APP-61）、第 3 號（鐵路保護區，APP-24）及第 5 號（污水隧道保護區，APP-62）屬法定附表地區；而北大嶼山指定地區屬 APP-134 及 APP-141 附錄 B Task 5A 行政安排，**唔屬於**第 8(1)(l) 條或第 8(1)(d)(ii) 條所指法定附表地區，但地基仍須由 RGE 簽署岩土支持文件及作表現檢討。\n**正例**：附表 3 號鐵路保護區（適用 APP-24，非 1/2/4 區）新建商廈，憑地界 20 米內現有 GI 資料按 APP-18 附錄 C 交第一階段地基圖，其後實測 GI 並連 BA8 呈交核證報告；若有嵌岩工字樁落於地界 10 米內則隨 BA8 補齊樁牆及灌漿紀錄；大口徑鑽孔樁達 ≥85% 介面驗證鑽探後交 BA14 等 BD 14 日內選驗證樁，遇樁長偏差超 ±5% 即做反分析。\n**反例**：附表 2 號（元朗溶洞）或第 4 號（馬鞍山，屬 APP-61 非 APP-24）地區企圖套用 APP-18 附錄 C 延後交 GI，或者誤當大口徑鑽孔樁只做完 85% 介面鑽探就能永久免交餘下 15% 及全部試磚合格證明（BD 未收齊全部合格結果不會確認 BA14）。",
        "(1)(e)": "**立法原意**：確保每條污水、廢水及雨水渠由屋宇設備順暢排至認可接駁點，防止倒灌或非法排放至未批排水系統。\n**正例**：第 8(1)(e) 條圖則將新設隔氣彎、通風管、沙井斜率一直畫至政府污水沙井接駁位，標明管徑及坡度。\n**反例**：排水線畫到屋苑地界內沙井即停，無標示最終接入點及地界高程，令署方無法核對排水出路。",
        "(1)(f)": "**立法原意**：提供即時環境脈絡，確認擬建或改建建築與同地段／鄰近樓宇之間距及緊急車道關係。\n**正例**：同一地段建有 A、B、C 三座時，於 1:500 或以上區劃圖清晰圈出是次申請涉及邊一座。\n**反例**：只畫單幢樓宇形狀卻漏標同地段隔籬大廈同相鄰街名，審圖人無法分辨工程位置與防煙距離。",
        "(1)(g)": "**立法原意**：當地盤處於偏遠、新發展或缺乏可辨識大廈門牌嘅位置時，確保執法及救援人員能快速鎖定地理坐標。\n**正例**：新界無街名地段除 1:500 區劃圖外，另附較小比例索引圖標明連接最近主幹道嘅路口及測量控制點。\n**反例**：鄉郊斜坡或露天停車場工程只附局部放大圖，四周全白無街名或交匯處，署方實地巡查根本搵唔到入口。",
        "(1)(h)": "**立法原意**：強制申請人以獨立尺寸化圖表逐項交代上蓋面積、地積比、建築高度與空地，防範發展強度超標或採光通風空間縮水。\n**正例**：於第 8(1)(h) 條核對簡圖分色標出計入及獲豁免 GFA 範圍，並附 Cap. 123F 第 19 條、Cap. 123F 第 20 條、Cap. 123F 第 21 條及空地（Cap. 123F 第 25 條、Cap. 123F 第 27 條、Cap. 123F 第 28 條）面積計算表。\n**反例**：只喺文字表格寫個總地積比數字，但簡圖冇標出扣除平台、後巷或斜坡面積嘅具體尺寸範圍。",
        "(1)(i)": "**立法原意**：確保建築物主體骨架擁有可重現驗證嘅結構圖及完整計算書（第 12(2) 條除第 12(3) 條簡易建築工程外由 RSE 負責）。\n**正例**：懸臂露台嘅鋼筋配筋詳圖、錨固長度及混凝土等級，與計算書所設荷載組合完全一致。\n**反例**：設計修改加大窗洞或將機械荷載搬位，只交更新平面建築圖而未按第 8(1)(i) 條呈交相應結構詳圖及覆核計算。",
        "(1)(j)": "**立法原意**：監管伸出行人路、行車路或未批租政府土地上空嘅突出物，防範撞車、遮光、滴水或侵占公共空域。\n**正例**：商場外牆伸出行人路上空嘅廣告牌或玻璃簷篷，於圖則標清淨空高度（mPD 及離地淨高）、伸出長度與距路邊石線距離。\n**反例**：立面圖僅畫出一個裝飾雨篷輪廓而無尺寸註明是否超出地界線伸向政府街道上空。",
        "(1)(k)": "**立法原意**：建立樓面面積同衛生設備數量嘅比例檢核基礎，防止樓宇落成後廁所同排水設施唔夠用。\n**正例**：商業改裝申請同步交出按 Cap. 123I 第 3 條定義計出嘅實用樓面面積明細，以及男女廁格同洗手盆數目對照表。\n**反例**：寫字樓改建為大型補習社或食肆後，只改隔間牆無更新衛生設備與實用面積統計，導致設備不足違例。",
        "(1)(l)": "**立法原意**：喺附表 5 高地質風險地區強制事前將工地勘測（GI Plan）納為法定批圖項目（按地區配合 APP-30／APP-61／APP-24／APP-62 及 ADM-16），並透過註冊及數碼提交機制保證勘探質量（見第 12(5) 條）。\n**分界同實務（APP-141 附錄 B 2A/2B；APP-49 2025 年 9 月版第 4、6、8 段；APP-96；APP-64；APP-18 附錄 C）**：\n• **附表地區 1–5 號**（見 BO 附表 5）：第 8(1)(l) 條 GI 圖為**法定須批圖則**（RGE 簽圖並監督），並由註冊專門承建商（土地勘測工程）**RSC(GIFW)** 按 APP-96 執行所有實地鑽探及保存鑽孔岩芯樣本直至工程獲確認完成；現場密度與樣本實驗室測試須交由 HOKLAS 或認可實驗室進行（APP-64）。\n• **數碼提交標準（APP-49 第 8 段）**：GI 及實驗室測試報告須以數碼形式連同 **PDF**（個別探孔／試坑／岩芯點連照片設獨立檔名）及不得分拆之 **AGS ASCII** 文字格式數據檔案呈交。\n• **非附表地區及北大嶼山指定區（APP-134）**：雖免於為鑽探本身呈交獨立第 8(1)(l) 條 GI 圖審批（APP-141 Task 2B），但實地 GI 工作仍屬 RGE 主責，後續地基／平整／ELS 交出嘅 GI 報告與核證仍須由 **RGE** 簽署（非由 RSE 代簽）。\n• **有條件延後（APP-18 附錄 C 第 15–16 段）**：非附表地區及第 3、第 5 號地區符合 4 項條件時（憑 20 米內現存 GI 初步設計、批圖後按核准孔位補做實測、隨 BA8 交報告、受 BO §16(3)(ba) 規管），可延後個別地盤實測以交第一階段地基圖，**並非**豁免 RGE 責任。\n**正例**：馬鞍山附表 4 號區展開鑽孔前，RGE 簽署並呈交第 8(1)(l) 條 GI 圖及監督計劃（配合 ADM-16 第 32 日同期申辦施工同意及 APP-61 預早 ≥2 星期通知 GEO CGE），委聘 RSC(GIFW) 鑽探並保留岩芯，由認可實驗室做測試後交齊獨立探孔 PDF 與完整未分拆 AGS ASCII 數據。\n**反例**：誤將北大嶼山指定區（APP-134）當作附表地區而以為受第 8(1)(l) 條規管，或者以為非附表地區免交法定 GI 圖即代表 GI 報告可交由無註冊承建商鑽探、丟棄岩芯或只交 PDF 唔交 AGS ASCII 格式。",
        "(1)(m)": "**立法原意**：落實暢通無阻通道條例政策（Cap. 123F 第 72 條），喺批圖階段確保輪椅、視障及行動不便人士可由街道無障礙通行至大廈各專用部分。\n**正例**：新商廈平面及剖面連貫標示 1:12 以下斜道、觸覺引路徑、暢通易達廁所位置及大堂升降機接駁。\n**反例**：門口畫咗級階梯而無交接駁無障礙斜道或升降台詳圖，僅用文字附註「日後研究」就交 GBP。",
        "(2)": "**立法原意**：統一引用《建築物（衛生設備標準、水管裝置、排水工程及廁所）規例》（Cap. 123I）定義，避免各類排污同廢水設備名稱混淆導致誤設計算。\n**正例**：明確區分需排入污水渠嘅坐廁／小便器（soil fitment）同可經隔氣彎排入廢水系統嘅洗手盆／浴缸（waste fitment）。\n**反例**：圖表僅寫「衛浴設備共 6 件」，無區分屬污水定廢水設備，令署方無法核對兩套排水管負荷。",
        "(3)": "**立法原意**：規管拆卸過程中結構失穩、砂石墮街及切走主力牆後對相鄰斜坡或建築構成危險，要求於動工前透過 6 類詳圖交代「先拆邊、點托住、點圍封」（APP-141 附錄 B 1；ADM-19 附錄 B1 亦列出檢查項目）。\n**專業分工（APP-141 附錄 B 1）**：AP／RSE 簽拆卸圖，RSE 簽支撐計算與結構評估；**只有當拆卸影響斜坡或擋土牆穩定時**，先由 RGE 按第 12(5) 條簽署岩土報告及支持文件（RSE 須將 RGE 建議落實入圖）。\n**正例**：拆卸緊鄰泥坡舊地庫外牆時，第 8(3) 條圖逐階段畫出後坡臨時斜撐次序與鄰樓保護架，RGE 交岩土穩定報告，RSE 負責結構圖與計算並落實該等岩土建議。\n**反例**：拆一幢完全不涉及斜坡或擋土牆嘅市區獨立矮屋，誤當所有第 8(3) 條拆卸圖都要交由 RGE 簽署；或者只交最終清空地盤圖，漏畫每層拆解過渡期如何保護相鄰共牆樓宇。",
        "(3)(d)": "**立法原意**：專責處理被拆除結構本來承托緊嘅斜坡或相鄰土體，防範一旦拆走支點即引致後土崩塌。\n**正例**：拆前交階段性臨時支撐平面及剖面，展示拆除原有地庫牆前點先架設臨時托牆橫撐。\n**反例**：圖面只畫最後拆除範圍，無列明拆除邊一刻接駁斜坡失去抗滑承托。",
        "(3)(f)": "**立法原意**：把保護視野由待拆建築擴展至受影響嘅毗鄰樓宇、街道同地下管線，補全第 8(3)(d) 條以外嘅周邊保障。\n**正例**：共牆拆卸前為隔籬大廈外牆逐層加設鋼支架或護牆支撐詳圖並標明實施時間表。\n**反例**：只設計咗保護地盤內剩餘牆身嘅支撐，完全無視緊貼地盤邊線嘅鄰居結構與行人路底下高壓電纜。",
        "(4)": "**立法原意**：淨係圖面畫出拆卸步驟唔夠，第 8(4) 條要求以獨立計算同評估報告證明成套拆卸同重型機械運行係結構上安全可行。\n**正例**：頂層吊運小型挖機拆樓時，同時交樓板載重驗算及各階段剩餘結構穩定性報告。\n**反例**：只繪製第 8(3) 條拆樓平面圖卻欠缺第 8(4) 條計算書，無法核實機重會否壓穿現有樓面。",
        "(4)(c)": "**立法原意**：確保專業評估對準真實風險範疇，由適當專業簽署對周邊建物與土體嘅安全性論證（APP-141 附錄 B 1）。\n**正例**：拆走兼作擋土功能嘅地庫牆，RSE 交結構與鄰樓支撐計算報告，同時 RGE 按第 12(5) 條交對相鄰斜坡及泥土影響嘅岩土評估報告。\n**反例**：一般不涉斜坡與泥土支承嘅普通室內拆卸工程，將所有第 8(4)(c) 條結構報告都逼令必須交由 RGE 簽署。",
        "(4)(d)": "**立法原意**：鎖定實際進場機械嘅型號與動荷載（機重、震動、重心移動），避免臨時換重機而壓塌正在減弱中嘅現有樓板。\n**正例**：清楚列出 8 噸級挖機行車路線同臨時加鋪分佈墊板計算，並限定每跨樓板同時只准容納一部機械。\n**反例**：圖紙按 5 噸機驗算但承建商臨時吊上 14 噸拆樓機開工，卻無重新按第 8(4)(d) 條補交機械安全性計算書。",
        "(1)": "**立法原意**：把建築物安全拆解成規劃布局、結構承載、地形穩定與環境衛生四大圖則組別，令不同部門與專業人手可並行審核並透過第 12 條問責。\n**正例**：新發展同時遞交涵蓋第 8(1)(a)–(m) 條全套建築、結構及岩土適用文件，配合 APP-53／ADM-19 核對錶確保零遺漏。\n**反例**：入則時遺漏對應子目圖則（如水箱位置或地下管線調查），只口頭稱「開工後補畫」要求先批主樓。",
        "(1)(b)(i)": "要從大廈所有外立面確認窗洞、外伸物與高度。\n**例子**：大廈後面及側牆有窗及冷氣機位，四個方向立面圖均須逐一交代。",
        "(1)(b)(ii)": "統一以香港主水平基準（mPD）核對地面同街道高差。\n**例子**：斜路兩側入口處於唔同平台層高，必須以已知基準面將街面同最低層平水並排比較。",
        "(1)(b)(iii)": "轉角或雙面鄰街地盤每條街闊度可以直接左右上蓋比率同樓高計算。\n**例子**：正門闊街與後面狹窄服務里巷均要逐條實測並標示寬度。",
        "(1)(b)(iv)": "**立法原意**：水井抽水會改變地下水位並造成地層沉降，所以無論井身有幾深（第 8(1)(b)(iv) 條及 APP-141 附錄 B 7B 並無設定 4.5 米或 ELS 深度豁免門檻），都要事前繪圖連同抽水影響評估一併受控。\n**正例**：地盤擬鑿 3 米深淺水井供抽取地下水，仍須由 AP 簽總布局及抽水率／日數資料，並由 RGE 按第 12(5) 條簽署水井詳圖、鄰近設施標示、抽水測試方案與抽水影響計算書。\n**反例**：誤以為井深得 3 米、低於 APP-57 ELS 4.5 米門檻，就可以直接挖井抽水而毋須畫入圖則或邀請 RGE 評估鄰近沉降風險。",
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
        "§27A",
        "§28A",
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
          "導言",
          "私家街道或通路工程嘅訂明圖則，包括以下六類圖則及相關結構／勘測文件——"
        ],
        [
          "(a)",
          "索引圖：標示擬建私家街道或通路嘅地盤位置。"
        ],
        [
          "(b)",
          "布局平面圖：交代整條路嘅走線、闊度同平面安排。"
        ],
        [
          "(c)",
          "縱截面圖（包括水平及垂直方向）：沿路標出距離同起伏高差。"
        ],
        [
          "(d)",
          "橫截面圖：打橫切開條路，顯示路面、路肩同渠道各部分水平。"
        ],
        [
          "(e)",
          "標準道路截面圖：畫出典型路段路床同鋪築做法。"
        ],
        [
          "(f)",
          "凡涉及任何街道地基及結構工程，須交顯示地基大小同位置嘅地基圖、完整地盤勘測報告、擬議土地灌漿詳圖，以及結構詳圖連一套結構工程計算書。"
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
      "principle": "**立法原意**：私家街道同通路承載公眾車輛、緊急消防車及地下公用渠道，必須透過路線幾何（索引、平面、縱橫截面）確保行車坡度、視距及排水暢順，並為道路下方箱形暗渠或行車橋涵確立結構把關。要特別留意：第 12(3) 條至第 12(4) 條容許 AP 自簽簡易結構嘅豁免**僅限建築工程，不適用於第 9(f) 條街道工程**（按第 12(2) 條須由 RSE 製備及簽署）。\n**正例**：大型屋苑修建連接公共道路嘅私家車路並包含跨明渠橋板，AP 負責第 9(a)–(e) 條路線與各類截面圖則（比例跟第 13(2) 條），同時由 RSE 按第 12(2) 條簽署第 9(f) 條跨渠結構詳圖、地基圖、計算書及夾附完整勘測與灌漿資料。\n**反例**：條跨渠私家路橋板只高 2.5 米、跨度 4 米，AP 卻誤以為可以套用第 12(3) 條–第 12(4) 條簡易建築工程例外由自己代 RSE 簽署第 9(f) 條結構圖，或者只交平面圖而漏交縱橫截面與典型道路結構層截面。",
      "forms": [
        [
          "BA5",
          "連同第 9 條街道圖則及適用計算書交去申請批圖",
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
        "導言": "**立法原意**：將私家街道同通路工程獨立列入第 9 條（而非混入第 8 條建築圖），清晰區分街道工程審批清單及適用比例（見第 13(2) 條），並作為第 12(2) 條及第 26 條街道完工制度嘅基礎。\n**正例**：獨立私家道路或跨渠車道工程按第 9 條連同 Form BA5 呈交批圖，完工後依第 26 條交 Form BA14。\n**反例**：誤用第 8 條建築工程清單、擬引用第 12(3) 條代簽街道結構，或誤將建築工程精簡表 Form BA14C 用於第 26 條街道完工證明。",
        "(a)": "**立法原意**：令審圖人員一眼定位私家街道喺周邊公共街道網絡嘅位置與路口接駁。\n**正例**：以 1:2500 以上比例（第 13(2)(a) 條）標示新路如何由現有政府路轉入。\n**反例**：只畫一條無標示相鄰道路名稱或地段邊界嘅路段。",
        "(b)": "**立法原意**：顯示道路走線、轉彎半徑、闊度及同建築物出入口或緊急車輛通道嘅配合（見 Cap. 123G 相關街道設計基準）。\n**正例**：以至少 1:200 標明路面闊度、行車方向、迴車處與大廈入口距離。\n**反例**：只喺大廈總圖畫出車路輪廓而欠缺道路設施同路緣尺寸。",
        "(c)": "**立法原意**：沿着道路中心線全面檢視水平走勢與垂直起伏坡度，核對會否過斜或出現盲點。\n**正例**：斜路接平路交界於縱截面（水平 1:500／垂直 1:200）標出縱坡百分比、豎曲線與雨水沙井高低。\n**反例**：漏交縱截面圖，單靠平面圖無法得知斜道斜率或低窪積水點。",
        "(d)": "**立法原意**：橫切道路檢查橫向坡度（路拱）、行人路高低差與路邊排水溝接駁。\n**正例**：於各關鍵里程繪製 1:200 橫截面，並列路中心、路肩及兩側排水槽 mPD 高程。\n**反例**：以為標準路段剖面已足夠，無按地形變化繪製橫截面顯示填坡或護土肩狀況。",
        "(e)": "**立法原意**：交代典型路段結構分層（路基、底層、瀝青或混凝土鋪面厚度），方便現場核對施工標準。\n**正例**：用至少 1:50 比例畫出車行道、路緣石及行人路鋪面層厚度與配筋詳圖。\n**反例**：只寫「重型車路鋪面」而無圖示標準截面各層厚度與材質規格。",
        "(f)": "**立法原意**：只要道路工程附設地基、灌漿或橋涵／擋土承重結構，便須與建築結構同等嚴格——按第 12(2) 條由 RSE 全責簽圖計數（且不獲第 12(3)–(4) 條豁免）。\n**正例**：私家車路跨越既有雨水暗渠，由 RSE 製備並簽署橋台地基圖（標示大小與位置）、灌漿詳情、橋板結構詳圖及計算書，並附完整工地勘測報告。\n**反例**：以橋身低於 10 米、跨度細過 6 米為由，讓 AP 引用第 12(3) 條自行簽署第 9(f) 條街道結構圖。"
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
          "只要 BA 認為有需要，可以隨時要求補交額外圖則、放大詳圖、其他文件同關於供水嘅資料、特別物料嘅規格同用法，或 BA 認為必要嘅任何其他詳情。"
        ]
      ],
      "english": [
        [
          "",
          "The Building Authority may, where he considers it necessary, require additional plans, enlarged details, other documents and information regarding the supply of water, specifications of and the use of any special materials, or such other particulars as he may consider necessary."
        ]
      ],
      "principle": "**立法原意**：第 8 條同第 9 條只列出一套標準最低圖則清單，無可能涵蓋每幅地盤嘅特殊環境風險或新建築技術；第 10 條賦權 BA 針對特定個案補索放大詳圖、額外剖面、特殊物料規格及供水資料，防止申請人以「標準清單交齊咗」為由迴避審查關鍵風險（BO §16 審批基礎）。\n**正例**：新建兩層深地庫緊貼高齡舊樓淺基礎時，即使已交齊第 8 條一般圖則，BA 仍按第 10 條要求補交多張穿過新舊兩邊地基及鄰樓牆身嘅 1:20 放大節點剖面及特種高強灌漿物料規格，第 44 條則規定該等補充資料須由原本製圖專業人士遞交。\n**反例**：地盤使用新型預製組合結構節點（MiC）或特種消防塗層被要求交補充放大圖及規格時，申請人推說第 8 條條文冇列出呢類圖則而拒絕提供（BA 可依法不予批核）。",
      "boRefs": [
        "§16"
      ],
      "clausePrinciples": {
        "正文": "**立法原意**：確保標準清單以外嘅地盤特異風險、非典型接駁節點及新材料應用都受 BA 實質審查覆蓋。\n**正例**：採特種無收縮防滲防水劑或緊貼舊牆施工時，按第 10 條補交 1:20 放大防水結構節點及產品認證規格。\n**反例**：以「法例第 8 條無講要交 1:20 節點圖」為由拒交關鍵接駁詳圖。"
      }
    },
    r11: {
      "part": "3",
      "title": "交幾多份？紙本 vs 電子呈交",
      "enTitle": "Submission of plans and related documents",
      "headings": {},
      "entries": [
        [
          "(1)",
          "凡以**紙本**方式交俾 BA 審批嘅圖則或相關文件，必須一式交**兩份**（電子方式按屋宇署 ADM-17 規定一般只交 1 套電子檔案）。"
        ],
        [
          "(2)",
          "無論有關圖則或相關文件最初用咩方式（紙本或電子）遞交審批，BA 只要認為有需要，都可以要求申請人補交任何數目嘅額外紙本副本。"
        ],
        [
          "(3)",
          "本條所指嘅「相關文件」界定為以下兩類。"
        ],
        [
          "(3)(a)",
          "就圖則涉及嘅任何擬進行土地處理工程（ground treatment work）嘅全部詳情。"
        ],
        [
          "(3)(b)",
          "同圖則有關嘅地盤勘測報告（site investigation report）。"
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
      "principle": "**立法原意**：平衡數碼呈交減省紙張（配 ESH / e-Counter 按 ADM-17 只需 1 套電子檔案）同實地跨部門傳閱／地盤檢驗嘅實務需要——2021 年第 222 號法律公告修訂第 11 條，把「一式兩份」明確局限於紙本提交，但第 11(2) 條保留不論最初是否電子遞交，BA 仍可索取額外紙本副本。\n**正例**：透過 ESH 上載一套電子地基圖則連同地盤勘測報告（1 套電子檔即符合第 11(1) 條）；其後因須傳閱水務／路政跨部門實地對照或現場派發批圖，BA 按第 11(2) 條通知 AP 補交指定套數蓋印核證紙本，AP 配合送達。\n**反例**：以紙本交地基圖連土地灌漿處理詳圖及 GI 報告入櫃位時只交一套（漏咗第 11(1) 條要求嘅第二份副本），或者以為經 ESH 電子遞交後 BA 便無權要求補印紙本副本供跨部門會審。",
      "boRefs": [
        "§14"
      ],
      "clausePrinciples": {
        "(1)": "**立法原意**：只喺遞交實體紙本時保留「正副一式兩份」（一份留署存案／跨部審圖，一份作批出後歸還申請人或地盤存底），避免阻礙 1 套過電子呈交。\n**正例**：交實體紙本審批時交足 2 套圖則同 2 份灌漿／GI 相關文件；改經 ESH 或 e-Counter（ADM-17）電子遞交則只交 1 套數碼檔案。\n**反例**：以紙本呈交時只交一份正本圖紙及一份 GI 報告，遭櫃位拒收。",
        "(2)": "**立法原意**：防止電子呈交後遇上大型複雜圖紙、跨部門（如路政、渠務、水務、運輸）或實地查核不便純看電腦熒幕時陷入無法批注或帶往地盤嘅僵局。\n**正例**：經 ESH 上載巨型綜合地庫 ELS 圖後，BA 按第 11(2) 條要求補交兩份 A1 紙本以便聯同多部門比對管線及留底。\n**反例**：主張「法例已經廢除第 6A 條轉電子化」，拒絕按 BA 依第 11(2) 條發出嘅補印紙本要求。",
        "(3)": "**立法原意**：明確限定邊啲附件歸入「相關文件」受同套份數及補本權力規管。\n**正例**：GI 報告同地質灌漿詳情屬第 11(3) 條相關文件，紙本要交兩份亦受第 11(2) 條補本規管。\n**反例**：把合約價單或承建商商業標書當作第 11(3) 條法定相關文件而要求一式兩份隨批圖遞交。",
        "(3)(a)": "**立法原意**：地基或開挖安全往往建基於滲透灌漿、深層水泥攪拌或冷凍止水等土地處理方案，因此與圖則同樣列為「相關文件」。\n**正例**：ELS 圖依賴周邊注漿止水帷幕，該套土地處理工程施工參數及詳情隨圖提交時，紙本須一式兩份。\n**反例**：僅遞交擋土牆圖則而扣起土地處理詳情一份或遺漏補充副份。",
        "(3)(b)": "**立法原意**：GI 報告係審批地基及岩土計算嘅一手基礎證據，必須隨同圖則一併按規定份數備案。\n**正例**：紙本呈交第 8(1)(d) 條地基圖時，隨附兩份已簽署嘅地盤勘測報告。\n**反例**：只交兩份地基圖但僅附一份 GI 報告正本，違反第 11(1) 條要求。"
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
          "就附表 5 所列第 1 號地區（港島半山區）進行嘅建築工程，第 8(1)(d) 條規定嘅地基圖則必須連同第 8(1)(bb) 條規定嘅地盤平整圖則一併呈交 BA 審批。"
        ]
      ],
      "english": [
        [
          "",
          "In respect of building works in area number 1 of the scheduled areas, the foundation plan prescribed in regulation 8(1)(d) shall be submitted to the Building Authority for his approval with the site formation plan prescribed in regulation 8(1)(bb)."
        ]
      ],
      "principle": "**立法原意**：港島半山區（BO 附表 5 第 1 號地區，詳見 APP-30）地勢陡峭、高地下水位兼歷史曾發生嚴重山泥傾瀉（配 BO §28A 地下水排水管制）。如果發展商先分開批地盤平整圖、日後先補交地基樁柱圖，樁位、樁帽挖掘同阻水地庫牆極易切斷原有地下水路徑或削弱剛平整好嘅斜坡，因此第 11A 條設下「捆綁同步入則」要求，構成第 29(2) 條分階段遞交嘅明確例外。\n**正例**：半山區重建住宅項目（同時涉及削坡護土及打樁地基），AP、RSE 與 RGE 統籌一併呈交第 8(1)(bb) 條地盤平整圖同第 8(1)(d) 條地基圖（以及按 APP-30 配備完善勘測與水文評估），兩邊同步檢視地下水位及邊坡荷載。\n**反例**：誤用第 29 條分期入則慣例，喺附表 1 號區先獨立交地盤平整圖要求先行批圖同開工削坡，打算留待半年後先另外交地基圖（違反第 11A 條及第 29(2) 條限制，署方可拒絕審批）。",
      "boRefs": [
        "Schedule 5",
        "§28A"
      ],
      "clausePrinciples": {
        "正文": "**立法原意**：強制半山區（附表 5 第 1 號地區，配合 APP-30 及 BO §28A）將平整、削坡同地基影響置於同一審查視窗，避免分階段審批製造斜坡及地下水盲點，同時係第 29(2) 條嘅例外。\n**正例**：提交第 1 號地區平整方案時同步附上完整地基樁位、灌漿同水文評估，一次性核對樁群截水及荷載效應。\n**反例**：以「設計未定案」為由只交平整圖要求先行批圖，留待上蓋階段先遞交第 8(1)(d) 條地基圖。"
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
        "(5)": "同一份入則申請，邊啲文件要 RGE 簽？"
      },
      "entries": [
        [
          "(1)",
          "在受第 12(2) 條同第 12(5) 條規限下，凡呈交 BA 審批嘅圖則、結構詳圖及計算，須由 AP 製備及簽署；簽署即當作 AP 就該圖則、結構詳圖或計算承擔全部責任。"
        ],
        [
          "(2)",
          "在受第 12(3) 條規限下，第 8(1)(d) 條及第 8(1)(i) 條規定嘅所有地基圖、結構詳圖及計算，連同第 9(f) 條規定嘅街道地基圖、結構詳圖及計算，須由 RSE 製備及簽署，並負全責。"
        ],
        [
          "(3)",
          "就第 12(4) 條適用嘅**建築工程**（不適用於第 9(f) 條街道工程，亦不包括第 12(5) 條岩土文件），第 8(1)(d) 條及第 8(1)(i) 條規定嘅地基圖、結構詳圖及計算可改由 AP 製備及簽署，並負全責。"
        ],
        [
          "(4)",
          "只有當建築工程同時符合以下**五項全部條件**時，第 12(3) 條例外方告適用——"
        ],
        [
          "(4)(a)",
          "整項構築物（construction）嘅高度不超過 10 米；"
        ],
        [
          "(4)(b)",
          "該構築物任何結構構件嘅跨度均不超過 6 米；"
        ],
        [
          "(4)(c)",
          "所有結構構件均以木、磚石、鋼、素混凝土或鋼筋混凝土建造；"
        ],
        [
          "(4)(d)",
          "該構築物嘅地基屬擴展基腳（spread footing）類別，地面承載壓力不超過 300 kPa，且建基深度在現有地面以下不超過 2 米；及"
        ],
        [
          "(4)(e)",
          "對由 RSE 設計嘅任何現有結構構件，均**不作結構改動**（但涉及加載／改建現有樓宇時，仍須另查第 18(2) 條須否由 RSE 簽 Form BA6 核證穩定性，以及第 12(4)(d) 條是否受阻於無新造擴展基腳）。"
        ],
        [
          "(5)",
          "凡根據或依據以下條文規定須呈交嘅所有岩土圖則、岩土評估、岩土詳圖及計算、岩土報告、地盤勘測報告或土地勘測報告，必須由 **RGE** 製備及簽署，並負全責（第 12(3) 條豁免不適用）：\n第 8(1)(b)(iv) 條　第 8(1)(ba) 條　第 8(1)(bb) 條　第 8(1)(bc) 條　第 8(1)(d) 條　第 8(1)(l) 條　第 8(3) 條　第 8(4)(c) 條"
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
      "principle": "**立法原意**：第 12 條係全條規例嘅「法律責任分配表」——圖則上邊一個專業簽名，法例就推定邊位就嗰份文件承擔全部設計及合規法律責任（Deemed assumption of all responsibility），防止出事時 AP、RSE、RGE 之間互相推卸。一般建築及總統籌由 AP 負責；地基及承重結構由 RSE 負責（只有建築工程同時符合第 12(4) 條 5 項嚴格條件先至交俾 AP 兼簽）；而 8 類法定岩土文件由 RGE 簽署。\n**正例**：興建 6 米深商業地庫，AP 簽 Form BA5 附上一般建築及排水圖則（第 12(1) 條），RSE 簽地基樁圖、上蓋結構詳圖同 ELS 圖則與結構計算（第 12(2) 條及 APP-57 第 5 段），RGE 簽地盤勘測報告及 >4.5 米深基坑嘅岩土評估／計算報告（第 12(5) 條），各自為自己簽署部分負全責。\n**反例**：業主同 AP 見附屬構築物得 4 米高，想慳委任 RSE 費用由 AP 引用第 12(3) 條自行簽圖，點知構築物起喺原有天台樑上（唔符合第 12(4)(d) 條擴展基腳規定）或者同時要切走舊樓牆，又或者以為第 12(3) 條都可以免卻由 RGE 簽第 12(5) 條指定岩土報告，均屬越權錯簽。",
      "clausePrinciples": {
        "(1)": "**立法原意**：確立 AP 作為整體建築項目統籌人同兜底簽署責任——除結構同指定岩土文件外，其餘所有呈交圖則同相關文件都由 AP 簽署並負責協調三方介面。\n**正例**：商場加建項目由 AP 簽署第 8(1)(a)–(c)、(e)–(h)、(k)、(m) 條平面、立面、面積及無障礙圖則，並確保 RSE 結構牆柱位置同建築間隔吻合。\n**反例**：AP 見某張屋宇設備或天台冷氣平台建築平面由外判顧問畫完後，只交圖冇簽署或主張應由結構師代簽建築圖則。",
        "(2)": "**立法原意**：任何關乎樓宇或街道受力安全嘅地基圖同承重結構（含第 8(1)(d)、(i) 條及第 9(f) 條街道橋涵結構），必須由具備結構專業資格嘅 RSE 簽署把關。\n**關鍵分界**：第 12(3) 條豁免**只提建築工程（第 8(1)(d)、(i) 條）**，並唔適用於第 9(f) 條街道地基及結構。\n**正例**：屋苑興建跨越明渠嘅私家車路橋面，由 RSE 製備並簽署第 9(f) 條橋樑地基圖、配筋詳圖及計算書。\n**反例**：誤以為條私家路橋跨度得 4.5 米就可以用第 12(3) 條交俾 AP 自簽第 9(f) 條結構圖，或者只交結構圖而漏由 RSE 簽計算書。",
        "(3)": "**立法原意**：避免極簡單獨立小型矮構築物都要強制請 RSE 帶來過度合規成本；但條件極緊，**只能免去「RSE 簽第 8(1)(d)、(i) 條建築結構及地基文件」**，絕不覆蓋第 9(f) 條街道工程或第 12(5) 條岩土文件。\n**正例**：空地建一層高 4.5 米、樑跨 4 米、鋼骨結構並坐在地下 1 米深獨立擴展基腳（承載壓 180 kPa）嘅單層看更亭，無影響現有 RSE 構件，符合全套第 12(4) 條後由 AP 簽結構同地基圖（負全責）。\n**反例**：建築物雖矮但地盤坐於陡坡邊需要 RGE 交第 8(1)(ba)／(bb) 條岩土報告，AP 以第 12(3) 條為由拒委 RGE 或企圖自簽岩土計算（第 12(3) 條不豁免第 12(5) 條）。",
        "(4)": "**立法原意**：採取「五項全部成立（AND）否則不豁免」設計，只要構築物規模、材料、地基承托或牽動舊樓結構其中一關唔過，就即刻交返 RSE 把關。\n**正例**：AP 逐條核對高度（≤10m）、最大構件跨度（≤6m）、材料（五選一）、擴展基腳（≤300 kPa 及 ≤2m 深）以及有否改動舊有 RSE 構件並無觸發第 18(2) 條穩妥證明。\n**反例**：高 3 米嘅天台小型鋼架棚屋單睇高度跨度好似細小，但承托喺原有大廈屋面鋼筋混凝土樑上而無獨立地面擴展基腳——單憑第 12(4)(d) 條已經即時不合資格。",
        "(4)(a)": "**立法原意**：限制整座構築物總高度 ≤10 米，控制風荷載傾覆矩及結構累積風險。\n**正例**：兩層矮屋各層淨高 3.8 米，連斜屋頂脊總高 9.2 米（≤10m），通過此關。\n**反例**：兩層工場每層 5.5 米、總高 11 米，即使單層少於 10 米依然超出整體高度上限。",
        "(4)(b)": "**立法原意**：將單跨長度限制喺 6 米以內，防止大跨度撓度、預應力及剪切屈曲風險。\n**正例**：倉庫屋頂所有主次樑與桁架最大跨度為 5.8 米（≤6m）。\n**反例**：10 條樑中 9 條跨 5 米，唯獨門口橫樑跨 6.2 米——成項工程即刻失格。",
        "(4)(c)": "**立法原意**：只許用經驗公式成熟可靠嘅 5 種傳統材料（木、磚石、鋼、素混凝土、鋼筋混凝土），排除預應力混凝土、結構玻璃、鋁合金複合或 FRP 等高敏感材料。\n**正例**：全鋼骨配鋼筋混凝土柱墩嘅獨立單層小屋。\n**反例**：雖然高度跨度細小，但採鋁合金空間網架、後張預應力樓板或結構玻璃承重樑。",
        "(4)(d)": "**立法原意**：把第 12(3) 條嚴格局限於地面淺層擴展基腳（spread footing，承壓 ≤300 kPa 且埋深 ≤2 米），排除打樁、深層地基或靠現有大廈樓板／樑柱加載傳力（所以屋頂／樓層上加建幾乎必過唔到呢關）。\n**正例**：平地開挖至現有地面下 1.4 米深岩石風化土，澆築承受 220 kPa 嘅獨立混凝土擴展基腳。\n**反例**：基腳底需落至 2.3 米深避開鬆土，即使地面壓力只係 180 kPa 依然超深；或者想把鋼架直接栓喺大廈原有天台樑柱上面，因為根本冇地面擴展基腳，即使冇切走原有樑（唔觸犯第 12(4)(e) 條）都已喺第 12(4)(d) 條出局，且另有第 18(2) 條 BA6 要求！",
        "(4)(e)": "**立法原意**：避免 AP 擅自切割或改變原先由 RSE 設計嘅大廈承重構件而打亂原設計受力體系；同時提醒就算工程「冇切開或改動原有結構（表面過到第 12(4)(e) 條）」，只要喺現有樓宇加添荷載或改建並受第 18(2) 條規管，依然可能需要 RSE 簽署 Form BA6 穩定性證明及過唔到第 12(4)(d) 條擴展基腳規定。\n**正例**：獨立平地小屋無接駁任何現有由 RSE 設計嘅結構。\n**反例**：改建大廈時開穿原有主力牆或切除部分樓面主樑（觸犯第 12(4)(e) 條），或者誤以為「淨係喺現有柱上加載、沒改動構件外形」就可由 AP 套用第 12(3) 條（忽略第 12(4)(d) 條沒有擴展基腳及第 18(2) 條 BA6 由 RSE 簽證要求）。",
        "(5)": "**立法原意**：先查「邊個條件規定要交呢份文件」，再查第 12(5) 條由 **RGE** 簽邊幾份——第 12(5) 條只規範 8 款條文下指定嘅岩土圖則、評估、詳圖及計算、報告與勘測報告，而唔係每單工程所有圖則一刀切交由 RGE 簽。\n\n• **第 8(1)(b)(iv) 條｜水井及抽水影響**：條文本身**無最低井深門檻**（唔受 ELS 4.5 米基準限制）。按 APP-141 附錄 B 7B（Executive 主責）：AP 簽總布局圖及擬定抽水率／日數；RGE 簽水井詳圖、鄰近公用設施標示、抽水試驗方案與抽水影響計算，並監督及參與完工核證。\n• **第 8(1)(ba) 條｜GBP 階段岩土評估**：按 APP-25 第 2 段（APP-141 附錄 B 3 Advisory），新樓（或形成新樓嘅 A&A）中以下**任何一項 OR 條件**：① 地界最大坡度 >15°（大型地盤睇任何 50 米長帶）；② 地盤內或 7.5 米內有 >30° 且 >7.5 米高斜坡（含頂/腳擋土牆）；③ 挖掘面長 >10 米且同時深 >7.5 米、或挖入擋土牆趾向下 45° 平面下、或沿海填海地挖至 -1 mHKPD 以下；④ 擋土牆支撐高度 >6 米並位於地盤內或至少 6 米牆長喺地盤 6 米內；⑤ 特殊地質（古山泥傾瀉、泥石流、危險巨石/墮石）。不形成新樓嘅 A&A 倘重大影響現有岩土設施/鄰近地基或中條件③亦須交。RGE 簽該岩土評估，缺交可按 BO §16(1)(a) 同 APP-25 第 4 段拒批。\n• **第 8(1)(bb) 條｜地盤平整（ADM-15、APP-56、APP-141 Task 4）**：屬 Executive 主責。可依 ADM-15 分 **Part A**（地形平整、排水細節＋擋土牆總體布局尺寸，由 AP 簽總局及公渠接駁、RGE 簽其餘平整圖及報告，證明符合 Cap. 123Q 第 21 條）與 **Part B**（擋土牆結構詳圖與計算，由 RSE 簽）雙軌提交；新界村屋豁免須依 Cap. 121 第 6(a) 條及 APP-56 第 3–5 段與附錄 A（全中 4 項現況條件＋新牆坡合計 ≤1.5 米、牆 H/B ≤2 並獲發地政處豁免證明書，唔係自行豁免）。\n• **第 8(1)(bc) 條｜ELS 深開挖（APP-57 2026 年 7 月版）**：第 3 段 **3 項 AND 條件**齊中一般須交圖（深 >2.5 米、長 >5 米、坑底向上 45° 內可能影響道路／建物／構築物／>30° 斜坡／≥75 mm 水管）；第 5 段一律由 RSE 簽圖、結構計算及對鄰構影響評估，深 **>4.5 米**方另由 RGE 簽岩土支持文件（Cap. 123Q 第 14 條）。第 6 段容許兩階段交圖（初期 ELS 限首層支撐底距地 ≤1.5 米）；第 7–9 段嚴禁混用 GFM（被動 FoS 1.5／2.0，水壓不加係數）與 PFM（GEO 1/2023，超載 1.5，結構 ×1.4），基底隆起/水力破壞 FoS ≥1.5，深 >4.5 米須 RGE 參與時，設計報告由 RSE 與 RGE 共同核證（APP-57 附錄 A 2.4.1）。\n• **第 8(1)(d) 條｜地基與特殊地區（APP-18 2026 年 2 月版；APP-61；APP-24；APP-62；APP-134；第 11A 條）**：RSE 簽地基圖（第 12(2) 條除建築第 12(3) 條外），RGE 簽岩土報告與支援（第 12(5) 條）。附表 5 第 1 號見第 11A 條＋APP-30（平地基雙則同交）；第 2、4 號見第 8(1)(d)(ii) 條＋APP-61（6 類支持文件）；第 3 號見 APP-24；第 5 號見 APP-62；北大嶼山指定區依 APP-134（非附表地區但屬 APP-141 5A 須 RGE 支援）。APP-18（2026 年 2 月）訂明第 2 階段樁圖首交適用第 30(3)(a) 條 60 日（同期同意不得早於交地基圖後第 32 日），附錄 C 4 項延後特定工地 GI 條件（僅限非附表及第 3/5 區、20 米內有現存 GI、隨 BA8 交核證報告、受 BO §16(3)(ba) 規管），另設地界 10 米內嵌岩 H 樁先交樁牆及灌漿紀錄圖與評估報告、大口徑鑽孔樁 ≥85% 介面驗證鑽探方可先交 Form BA14（須全合格方確認）、BD 收齊 BA14 及紀錄後 14 日選驗證樁（打入樁試樁報告於測試完 14 日內交）及竣工樁長偏差超 ±5% 須反分析修訂荷載表。\n• **第 8(1)(l) 條｜土地勘測 GI（APP-30；APP-61；APP-24；APP-62；ADM-16；APP-49；APP-96；APP-64）**：附表 5 第 1–5 號區須法定批 GI 圖（可跟 ADM-16 第 32 日同期申辦施工同意），由 RGE 簽圖監督（第 2A 類），聘 RSC(GIFW) 按 APP-96/APP-64 施鑽並保存岩芯至完工確認，數碼報告須齊備個別探孔 PDF（連相片）及完整未分拆 AGS ASCII 格式；非附表區免交法定批 GI 圖但 RGE 仍須簽實際報告、監督及完工（第 2B 類，非由 RSE 代簽）。\n• **第 8(3) 條及第 8(4)(c) 條｜影響斜坡／牆之拆卸（APP-141 B 1；ADM-19 B1）**：一般拆樓由 AP/RSE 負責，僅當影響斜坡或擋土牆時始由 RGE 簽岩土報告及督導（Advisory），RSE 落實其建議入圖。\n• **其他 RGE 角色與特殊規例**：\n  - 第 1 區地下水排水（BO §28A、APP-51）：RGE 主責；若越出地界始須 AP 統籌。\n  - 危險斜坡修葺令（BO §27A、APP-141 附錄 B Task 10 **AP 例外**）：RGE 主責（RSE 簽純結構詳圖）；**只有當工程越入政府土地或鄰近私人地段，或者同時涉及非岩土與結構以外工程時**，始須委任 AP！\n  - OP 後長期監測（APP-12 預應力地錨／APP-51 水平排水管，Task 11）：屬非法定一般提交（除有 BO §27A／批圖條件要求），提交時由 RGE 簽署詮釋。\n  - 圍板／有蓋行人道／門架（APP-23 2025 年 4 月版附錄 E–G，Task 12）：影響鄰近斜坡或擋土牆時由 RGE 簽附錄 E／G 斜坡穩定證明及配合監督。\n  - 第 I 級小型工程（Cap. 123N、APP-147 及 BO §4A）：如包含岩土圖則、評估、計算或報告，仍須委任 RGE（唔會因屬小型工程而自動豁免）。\n**實戰次序**：先依 BO §4／BO §4A 委任專業人士（Form BA4，見第 23 條）→ 按第 8 條及各相關 PNAP 分清所需圖表與豁免 → 依第 12 條分工簽署連 Form BA5 交審批 → 依第 35 條–第 41 條及技術備忘錄執行定期／合資格監督 → 按第 25 條遞交適用完工證明（分清支援與主責誰簽完工）。"
      },
      "forms": [
        [
          "BA5",
          "連同各專業人士簽署嘅圖則、計算書及製備圖則合規證明一齊遞交",
          "works"
        ]
      ],
      "boRefs": [
        "§4",
        "§4A",
        "§14",
        "§16",
        "§27A",
        "§28A",
        "Schedule 5"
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
          "超過 4.5 米，RGE 要簽配套岩土文件。淨係望張圖嘅簽名欄，判斷唔到成套文件齊唔齊。",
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
      "principle": "**立法原意**：圖則比例直接決定尺寸、牆厚、樓梯級深同配筋細節能否準確閱讀與於地盤覆尺，所以一般建築圖下限定 1:100（只在非常龐大工程下 BA 酌情接受最低 1:200），並為區劃圖及各類街道縱橫圖訂明不同精度基準。要注意分母愈大、圖上畫出嚟愈細。\n**正例**：標準住宅層平面圖採用 1:100（10 米長外牆於紙上畫 10 厘米）、區劃圖用 1:500、標準道路截面用 1:50 繪製，確保每面窗闊與路邊去水井清楚易量。\n**反例**：普通單幢商廈未獲 BA 按極廣大工程但書同意，便擅自將主平面圖縮至 1:200，或者把本應至少 1:500 嘅區劃圖畫成 1:1000（圖面積縮細四分之三，導致鄰近建築間距難以檢核）。",
      "boRefs": [
        "§14",
        "§25"
      ],
      "clausePrinciples": {
        "(1)": "**立法原意**：保證一般建築平面同剖面夠大去清楚顯示門窗、樓梯與結構輪廓；僅在大型基建或超廣佔地項目容許 BA 放寬至最低 1:200。\n**正例**：大型機場客運大樓綜合地盤經申請獲 BA 接受 1:200 整體平面，核心筒與樓梯另配 1:50／1:100 放大圖。\n**反例**：一般市區單幢重建地盤無問准 BA 就自把主層平面畫 1:150。",
        "(2)": "**立法原意**：街道工程跨度長、對坡度與斷面各處敏感度唔同，故將大範圍定位（1:2500）、走線（1:200）、垂直誇張縱坡（水平 1:500／垂直 1:200）同細節結構層（1:50）分設獨立下限。\n**正例**：私家路全長 400 米，同時交 1:2500 索引圖、1:200 平面及橫截面、水平 1:500 配垂直 1:200 縱截面同 1:50 標準截面。\n**反例**：將街道橫截面縮至 1:500 或縱截面垂直方向只用 1:1000，令路拱同路面斜率肉眼完全睇唔出。",
        "(3)": "**立法原意**：Form BA5 或 BO §25 改用途連同呈交嘅區劃圖（Block Plan）須準確標示緊鄰建築距離與街道關係，故設 1:500 底線（見第 47 條）。\n**正例**：Form BA15 通知更改地下商舖用途時，附上至少 1:500 區劃圖清晰圈出處所所在樓宇及街道。\n**反例**：只夾附 1:1000 地政測量地界縮圖作為區劃圖呈交。",
        "(2)(a)": "索引圖睇大範圍接駁公共道路位置（250 米實地畫 10 厘米）。\n**例子**：偏遠屋苑私家車路需清楚標示接駁政府幹道位置，不得低於 1:2500。",
        "(2)(b)": "布局平面圖睇路線彎位、闊度及同建築關係（20 米畫 10 厘米）。\n**例子**：迴車處與行人路邊石布局不得小於 1:200。",
        "(2)(c)": "縱截面容許垂直方向比水平放大，方便突出坡度升跌。\n**例子**：同一張縱截面圖水平與垂直分別採用 1:500 同 1:200。",
        "(2)(c)(i)": "縱截面水平比例計沿路總長（50 米畫 10 厘米）。\n**例子**：沿路沙井間距標註須以至少 1:500 繪畫。",
        "(2)(c)(ii)": "縱截面垂直方向要夠大以分辨路坡高差（2 米畫 1 厘米）。\n**例子**：斜道與平台接駁位起伏應以至少 1:200 表達。",
        "(2)(d)": "橫截面要對照路中線與兩側路面／路肩高差（8 米闊路畫 4 厘米）。\n**例子**：沿路關鍵里程點橫切標明橫水坡度及邊溝，不得小於 1:200。",
        "(2)(e)": "標準道路截面要睇清面層與底層構造厚度（1 米畫 2 厘米）。\n**例子**：瀝青或混凝土路床分層厚度詳圖須以至少 1:50 繪製。"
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
          "凡呈交 BA 審批嘅圖則，必須以清楚同易於理解嘅方式繪製或複製；若屬紙本遞交，仲要印喺合適同耐用嘅物料上。"
        ],
        [
          "(1)(a)",
          "繪畫或複製必須清晰明確、易於辨識及理解；及"
        ],
        [
          "(1)(b)",
          "（由 2021 年第 222 號法律公告修訂）**如以紙本形式呈交**——須用合適、耐用嘅物料印製（經 ESH 電子遞交另有 ADM-17 附錄 B 電子圖則規格要求）。"
        ],
        [
          "(2)",
          "呈交 BA 嘅工程圖，絕對唔可以用鐵氰藍圖（ferro-prussic prints）複製。"
        ],
        [
          "(3)",
          "每份呈交圖則必須有一個**上色版本**，以顏色清晰區分現有工程（existing work）同新工程（new work），以及新工程入面唔同部分（one part of new work from other parts）。"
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
      "principle": "**立法原意**：核准圖則係法定存檔兼日後屋宇署執法、清拆僭建或發改建對照嘅永久法律依據，所以要求圖像清晰（(1)(a)）、紙本耐用及禁易褪色鐵氰藍圖（(1)(b) 及 (2)），並透過分色令新加建、改動與原有部分一目了然（(3)）。2021 年第 222 號法律公告刻意將耐用物料限制收窄至「紙本呈交」（(1)(b)），以配合 ADM-17 附錄 B 電子呈交 PDF（單層、掃描圖須至少 300 dpi 及 24-bit 彩色）。\n**正例**：舊式商場進行 A&A 時，經 ESH 上載無密碼單層高解像（≥300 dpi、24-bit 彩色）分色圖則：原有建築保留灰／黑色，拆除牆身用黃色虛線，新加鋼樑用藍色，新砌耐火磚牆用粉紅色（同時分清新舊同新工程各部分）。\n**反例**：將紙本縮印到線條文字重疊睇唔清、用紙質易脆變黃嘅熱感或藍圖複製、或者成張 A&A 圖全部只用紅筆油一種色而睇唔出邊部分屬新隔間定新結構牆。",
      "boRefs": [
        "§14",
        "§16"
      ],
      "clausePrinciples": {
        "(1)": "**立法原意**：保證審圖人員及地盤監督即時閱讀尺寸標註同細則，同時把實體紙張壽命規定準確限制喺紙本遞交（2021 年第 222 號法律公告修訂）。\n**正例**：紙本圖則印於優質繪圖白紙（≥100 gsm 等級），字體及線條分明；電子呈交則跟 ADM-17 附錄 B 提交單層彩色 PDF。\n**反例**：文字重疊模糊或字高過細（縮印至無法辨認尺寸或鋼筋符號）而被拒審。",
        "(1)(a)": "**立法原意**：任何不清楚、重疊、自相矛盾或缺乏圖例嘅圖紙都會令審批同施工出錯。\n**正例**：圖例、剖面符號及文字標註全部整齊分明、毫無遮蓋尺寸線。\n**反例**：多層 CAD 圖層疊印一團黑或細字縮成墨點，審圖人員無法核實尺寸。",
        "(1)(b)": "**立法原意**：紙本核准圖須長期存於屋宇署記錄室及日後供公眾查閱複製（見第 42 條），故必須耐用（L.N. 222 of 2021 將此條文改為限於紙本形式，電子版則循 ADM-17 附錄 B 數碼保存）。\n**正例**：實體遞交採用耐用白紙正本印製，經多年翻閱或掃描仍墨色穩定；電子掃描則採 ≥300 dpi 24-bit 彩色單層 PDF。\n**反例**：實體呈交用易甩碳粉嘅劣質影印紙或極易撕爛脆化嘅薄描圖紙。",
        "(2)": "**立法原意**：禁用傳統遇光極易褪色變白嘅鐵氰藍圖（藍晒圖），避免幾年內樓宇結構與地下渠道紀錄報廢。\n**正例**：工程圖以現代 CAD 彩色／黑白激光繪圖或清晰標準複印本呈交。\n**反例**：翻出舊晒圖機印製鐵氰藍圖呈交結構或排水修訂圖。",
        "(3)": "**立法原意**：防止「全黑線」或「只油一種紅色」令原有樓宇結構同新加各工種／期數工程混淆。\n**正例**：A&A 圖則將保留原有部分留白／灰、新結構鋼架著綠色、新磚牆著粉紅及新排水管道著藍色（滿足「分清新舊」同「分清新增工程各部分」兩項要求）。\n**反例**：成張圖將新建築物主體與新室外排水工程全部塗成同一顏色，或完全冇上色副本（違反第 14(3) 條）。"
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
          "若就同一處所（same premises）嘅工程，有 2 名或以上 AP、RSE 或 RGE 分別向 BA 提交圖則，BA 有酌情權拒絕接受該等圖則。"
        ]
      ],
      "english": [
        [
          "",
          "The Building Authority may refuse to accept plans from 2 or more authorized persons, registered structural engineers or registered geotechnical engineers, in respect of works at the same premises."
        ]
      ],
      "principle": "**立法原意**：防止業主與租客衝突、業權轉讓期間或同時聘用多名對立顧問時出現兩套互不相容甚至自相矛盾嘅設計同時要求審批，造成建築物施工同執法混亂。留意條文用「可（may）」字，賦予 BA 酌情權視乎是否真有重複衝突而決定拒收。\n**正例**：同一地舖同時有前租客未解約嘅 AP 同新租客新委聘嘅 AP 各自遞交唔同門面及地台開洞改建圖則，BA 按第 15 條行使酌情權拒收重疊申請；相對地，同一項目入面一位 AP、一位 RSE 同 一位 RGE 各自提交第 12 條分工下不同專業嘅圖則，屬正常協作而非重疊衝突。\n**反例**：業主同地庫租客爭執期間各自請 AP 同時向屋宇署入兩套衝突方案，卻以為屋宇署有法定義務按第 30(3) 條對兩套圖都於 60 日內批出；或者誤以為同一工程中有 AP 交建築圖、RSE 交結構圖就觸發第 15 條拒收。",
      "boRefs": [
        "§14",
        "§16"
      ],
      "clausePrinciples": {
        "正文": "**立法原意**：賦權 BA 喺同一個處所出現「多於一個相同角色專業團隊互入衝突圖則」時拒收，確保每項處所工程得一套清晰單一嘅審批主線。\n**正例**：業主同時交接兩間顧問公司時若出現前後兩個 AP 重複交圖爭批同單位 A&A，BA 可依第 15 條拒收其中重複申請直至先處理退任（第 19 條／第 22 條）。\n**反例**：誤解第 15 條禁制一單工程同時有 AP 交第 8(1)(a) 條建築圖、RSE 交第 8(1)(i) 條結構圖及 RGE 交第 8(1)(bb) 條平整圖。"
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
          "凡建築工程屬於對任何建築物進行修葺、改動或加建（A&A），負責製圖嘅 AP 須於將該等圖則呈交 BA 審批**同一時間**，向 BA 送交指明證明書（Form BA6），證明自己已視察該建築物，並認為該建築物能夠承受因該等修葺、改動或加建以任何方式增加或改變嘅荷載及應力。"
        ],
        [
          "(2)",
          "若該原有建築物本身係**以須要聘用 RSE 服務嘅方式建造**（例如多層鋼筋混凝土、鋼結構或大跨度樓宇），上述 Form BA6 證明書**必須由 RSE 簽署**，並由獲委任負責該等建築工程嘅 AP **副署（countersigned）**。"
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
      "principle": "**立法原意**：喺舊樓加建或改建（就算唔係拆主結構、或者看似「總重量差唔多」）只要改動荷載位置或應力分佈（例如水箱或重型冷氣機由柱頭搬去樑跨中），都會令舊樓構件承受新彎矩或剪力；第 18 條強制入則批圖同時附上實地視察兼結構穩妥證明（Form BA6），並按第 18(2) 條把原屬 RSE 構造樓宇嘅專業核證交由 RSE 簽署、AP 副署。要注意此條亦常與第 12(4)(d) 條（無獨立擴展基腳）及第 12(4)(e) 條互相呼應。\n**正例**：一幢 20 層鋼筋混凝土商廈平台加裝重型冷卻水塔，AP 提交 Form BA5 入則時一併透過 ESH 夾交 Form BA6：由於原樓屬須要 RSE 服務嘅結構建造，Form BA6 由 RSE 簽署核證原有樑柱承載足夠，再由 AP 副署。\n**反例**：誤以為「只加不拆（沒有切割原有樑柱，看似過到第 12(4)(e) 條）」或者「等開工攞 BA8 時先補交 BA6」就能只由 AP 自簽 BA6（忽略第 18(1) 條必須喺交圖時送交，及第 18(2) 條只睇「原樓有否需要 RSE 服務嘅構造」——只要係鋼筋混凝土多層舊樓 A&A 增改荷載就必須 RSE 簽＋AP 副署）。",
      "clausePrinciples": {
        "(2)": "**立法原意**：防止單靠建築／測量背景 AP 就大型鋼筋混凝土或複雜結構原有大廈獨力簽發受力承托證明；法律觸發標準係「原有建築物是否以須要 RSE 服務嘅方式建造」，而唔只睇新加工程本身大細。\n**正例**：於現有商業大廈天台加設鋼結構廣告牌架或冷水機組（荷載改變），即使不切割原有柱樑，仍因原有樓宇屬須 RSE 構造而必須由 RSE 簽 Form BA6、AP 副署。\n**反例**：將天台重物支承喺既有商廈石屎天台樑上，以為無改動舊樑就套用第 12(3) 條＋只由 AP 單獨簽 Form BA6（同時違反第 12(4)(d) 條與第 18(2) 條）。",
        "(1)": "**立法原意**：將「實地檢查現況」＋「承擔增加／改變荷載與應力安全」兩件事綁入入則當刻（隨 Form BA5 一併送交），避免審圖期間發現舊樓根本托唔起或靠紙上談兵。\n**正例**：舊式唐樓進行住宅加建並改動間隔及樓面荷載，AP 視察現場裂縫與鋼筋況狀後於交 BA5 圖時同步呈交簽妥嘅 Form BA6。\n**反例**：總重量無增加但把水箱由柱位搬到懸臂樑末端（明顯改變應力），卻聲稱「無增重就唔使交 BA6」，或者打算等到批出圖紙後開工前先補交。"
      },
      "forms": [
        [
          "BA6",
          "修葺、改動或加建交圖時附交穩定性證明；原樓屬須 RSE 構造時由 RSE 簽名及 AP 副署",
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
      "title": "BA5 交圖順便證明邊兩件事？",
      "enTitle": "Certificate by authorized person, etc. to be submitted with plans",
      "headings": {},
      "entries": [
        [
          "正文",
          "凡將建築或街道工程圖則呈交 BA 審批，必須連同圖則一併呈交一份指明證明書（即 Form BA5 內之合規證明），由製備圖則或在其監督下製備該圖則嘅 AP、RSE 或 RGE（視屬何情況而定）核證以下兩點——"
        ],
        [
          "(a)",
          "該等圖則係由其本人製備，或者在其監督或指示下製備；及"
        ],
        [
          "(b)",
          "就其所知及所信，該等圖則在各方面均符合《建築物條例》及依據該條例訂立之規例。"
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
      "principle": "**立法原意**：屋宇署採用「專業人士事前把關制」而非代畫設計，第 18A 條結合 BO §14 同 BO §40 將「專業問責」刻入入則表格 Form BA5：一方面追溯製圖來源（防止賣名簽空圖），一方面強制 AP／RSE／RGE 聲明圖則就其所知所信全面合規；第 18 條則專管舊樓結構穩妥性，好多項目兩份都要同時具備。\n**正例**：商廈項目由執業事務所有資格工程師按 RSE 直接指導繪出地基圖後，RSE 核對全套計算與圖面並依第 12(2) 條簽圖，連同 Form BA5 內載之第 18A 條聲明書一併遞交。\n**反例**：設計師未經註冊專業人士監督便自行繪製整套圖紙再「搵個掛名 AP／RSE 純簽名蓋印交 Form BA5」（俗稱賣簽名），或者入則時明知部分樓層逃生梯寬度唔合規仍簽署第 18A(b) 條合規聲明——兩者均可招致嚴重紀律處分及 BO §40 刑事責任。",
      "forms": [
        [
          "BA5",
          "批圖申請連同第 18A 條製備圖則及全面合規證明書",
          "works"
        ]
      ],
      "boRefs": [
        "§14",
        "§40"
      ],
      "clausePrinciples": {
        "正文": "**立法原意**：把批圖責任同「自己或親自督導製圖＋盡知確信合規」兩項專業承諾緊密連結，配 BO §40 刑責阻止不負責任入則。\n**正例**：舊樓加建入則時，Form BA5（第 18A 條，證明圖則製備與全面合規）同 Form BA6（第 18 條，證明舊樓受力穩妥）同步備齊。\n**反例**：遞交修訂圖或地基圖時漏簽 Form BA5 內設之第 18A 條證明欄，只遞交圖則本體。",
        "(a)": "**立法原意**：打擊「純借名簽圖」行為——雖然法例容許由助手或繪圖員繪製 CAD，但必須全程喺 AP／RSE／RGE 實質監督或指示下進行。\n**正例**：助理按 RSE 指導計算參數繪圖，RSE 逐張審閱校對後簽署確認喺自己監督指示下完成。\n**反例**：建築師未曾參與審閱外判商圖紙就純粹收費蓋章交 Form BA5。",
        "(b)": "**立法原意**：強制簽署專業人士主動覆核建築規劃、防火、排水、結構與岩土規例，唔好抱「交上去等 BD 幫我睇錯咩」心態試圖闖關。\n**正例**：AP 按清單自行核對 Cap. 123F 地積比、空地及照明通風等規例無誤後始作合規確認。\n**反例**：明知圖則唔合規卻抱着「BD 審唔出就過骨」心態交 BA5。"
      }
    },
    r19: {
      "part": "3",
      "title": "交咗圖未批期間離任，邊個要報？",
      "enTitle": "Authorized person, registered structural engineer or registered geotechnical engineer who has prepared plans submitted to Building Authority to notify Building Authority if he ceases to be engaged",
      "headings": {},
      "entries": [
        [
          "正文",
          "凡製備已呈交 BA 審批嘅建築或街道工程圖則（或其他詳情）之 AP、RSE 或 RGE，不論任何原因不再代表委託人行事時，必須於停止代表後 **7 日內** 以書面通知 BA 其已停止代表。"
        ]
      ],
      "english": [
        [
          "",
          "Where an authorized person, registered structural engineer or registered geotechnical engineer who has prepared any plans or other details of any building works or street works, which have been submitted to the Building Authority for his approval, ceases, for any reason, to act on behalf of the person for whom such building works or street works are to be carried out, he shall, in writing, within 7 days thereof, notify the Building Authority that he has so ceased to act."
        ]
      ],
      "principle": "**立法原意**：喺審圖期間（即使尚未領取開工同意甚至尚未正式按第 22 條開工停工），BA 必須即刻知道原本在圖則簽名把關嘅設計師係咪已經停止代表委託人，防止 BA 向已退場顧問發批准／拒批通知或由無人監督項目自動視為批准（留意如屬經已開工後離任或換人，除本人按本條及第 23(1) 條於 7 日內報離任外，委託人仲要另跟第 22 條即時停工及於新委任 7 日內通知）。\n**正例**：RSE 交完第 8(1)(d) 條地基圖入 BD 審批期間因合約終止離任，雖地盤未動工，RSE 仍於停任當日起計 7 日內去信通知 BD 其不再代表業主行事。\n**反例**：顧問見地盤未攞 BA8 開工紙就覺得「未開工唔使交第 19 條離任通知」，由得 BD 繼續向自己發審批函件；或者誤以為只有業主通知新接任人（BA4）先算，退任設計師唔使自己通報。",
      "boRefs": [
        "§4",
        "§14"
      ],
      "clausePrinciples": {
        "正文": "**立法原意**：補齊「審圖中、未動工」階段嘅離任通報漏洞——責任落喺製備及提交圖則本人（AP/RSE/RGE）身上，時限為停止代表起計 7 日內。\n**正例**：地基圖呈交第 15 日與發展商解約，退任 RSE 於第 20 日內（7 日限期內）正式書面通報 BD 已終止代表。\n**反例**：以「又未開始打樁，唔關第 22 條事」為由唔通報已不再代表，令圖則審批紀錄同實際團隊脫節。"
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
          "於展開建築或街道工程前**不少於 7 日**（除非獲批按 ADM-17 經 ESH 交 BA10 之 1 日變通），AP 須用指明表格 Form BA10 向 BA 提交以下兩份由各方簽署嘅文件（明確涵蓋 **RGBC、RSC 及 RMWC**）——"
        ],
        [
          "(1)(a)",
          "由 AP 簽署嘅通知，列明獲委任之註冊一般建築承建商（RGBC）、註冊專門承建商（RSC）或註冊小型工程承建商（RMWC），以及該工程擬展開之日期；及"
        ],
        [
          "(1)(b)",
          "由該獲委任承建商（RGBC、RSC 或 RMWC）簽署之接受委任確認書、開工日期確認，以及嚴格遵守《建築物條例》及規例規定之責任承諾書。"
        ],
        [
          "(2)",
          "凡規定須呈交監工計劃書（SP），獲委任嘅 AP、RSE 或 RGE 各自須於工程展開前**不少於 7 日**辦妥以下兩項（此 7 日期限**不會**因 BA10 變通而縮短）——"
        ],
        [
          "(2)(a)",
          "書面通知 BA 根據第 37 條所委任之適任技術人員（TCP）；及"
        ],
        [
          "(2)(b)",
          "向 BA 提供該等根據第 37 條委任之 TCP 個人資料、資格及經驗。"
        ],
        [
          "(3)",
          "凡規定須呈交監工計劃書（SP），獲委任嘅 **RGBC 或 RSC**（注意本款法例條文只列 RGBC／RSC，未列入 RMWC；而第 22(4)、(6) 及第 41 條則三類均列）亦須於工程展開前**不少於 7 日**辦妥以下兩項——"
        ],
        [
          "(3)(a)",
          "書面通知 BA 根據第 41 條所委任之 TCP；及"
        ],
        [
          "(3)(b)",
          "向 BA 提供該等根據第 41 條委任之 TCP 個人資料、資格及經驗。"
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
      "principle": "**立法原意**：第 31 條開工同意（Form BA8）批出嘅係「准許動工內容」，而第 20 條則確立動工前最後「落實人馬＋確定開工日」把關（Form BA10 及 SP TCP 名單）。要緊記條文內幾個常考細節：① 第 20(1) 條明確涵蓋 RGBC、RSC 及 RMWC，而第 20(3) 條法例原文只寫明 RGBC 及 RSC（未列 RMWC）；② 依 ADM-17（2026 年 5 月版）第 20–21 段，經 ESH 遞交數碼簽署 Form BA10 時，BD 可批予 BO §42 變通將第 20(1) 條縮短至開工前**不少於 1 日**（可隨開工同意申請同期遞交），但必附帶須經 ESH 交 BA10 之條件，且 **第 20(2) 條及第 20(3) 條（TCP 及監工計劃書）仍嚴格維持開工前不少於 7 日**；③ 在附表 5 第 2、4 號地區做土地勘測（GI），按 APP-61 亦要於動工前至少 **2 星期**通知土力工程處總土力工程師（GEO CGE）。\n**正例**：承建商已批第 32 條開工同意並提早於動工前第 10 日交妥 SP 及 AP/RSE/RC 雙方 TCP 資料（滿足第 20(2)–(3) 條 ≥7 日要求）；同時申請並獲批 ADM-17 變通，趕於擬定開工日前 2 日經 ESH 遞交數碼簽署 Form BA10。\n**反例**：誤以為批出 ADM-17 的 1 日變通後連雙方 TCP 名單都可等到開工前 1 日先交（違反第 20(2)–(3) 條 7 日期限及 BO §14A），或者未攞第 32 條書面開工同意便以為提早交咗 BA10 就已經獲授權開工。",
      "clausePrinciples": {
        "(2)": "**立法原意**：確保顧問專業團隊一方嘅定期監督人員喺開工前不少於 7 日已經核實資歷並有專人就位；**本款不受 ADM-17 BA10 的 1 日變通縮短**。\n**正例**：地基工程開工前第 9 日，AP、RSE 與 RGE 透過監工計劃書向 BD 報齊各自按第 37 條委任之 TCP 名單及履歷（另留意附表 2/4 區 GI 須跟 APP-61 早 ≥2 星期通知 GEO CGE）。\n**反例**：以為獲批第 20(1) 條 1 日交 BA10 變通，便拖到開工前 2 日先呈交 RSE/RGE 團隊 TCP 資料（或只靠承建商名單頂替）。",
        "(3)": "**立法原意**：確立承建商駐場監督團隊之事前申報及獨立審查，防止承建商在缺乏合資格前線監工時動工。**核對陷阱**：條文本身只列明 RGBC 或 RSC，並無列出 RMWC（同第 20(1) 條、第 22(4)、第 22(6) 條及第 41 條三類並列略有差異）。\n**正例**：地基 RSC 喺打樁前至少 7 日提交按第 41 條委任之 TCP 個人資料及打樁監督年資；即使主體交 Form BA10 已獲准用 1 日變通，承建商 TCP 名單依然趕早 ≥7 日交妥。\n**反例**：總承建商話「交咗 BA10 先至慢慢搵齊地盤 T1/T3 級 TCP 再後補」，屬違反第 20(3) 條 ≥7 日規定。",
        "(1)": "**立法原意**：於實際破土前至少 7 日把發展商聘定嘅註冊承建商、精確動工日期與承建商法定守法承諾綁定（涵蓋 RGBC、RSC 及 RMWC）；按 ADM-17 第 20–21 段，經 ESH 交數碼簽署 Form BA10 可申請 BO §42 變通放寬至不少於 1 日前。\n**正例**：計劃 20 號動工，按傳統 7 日要求最遲 13 號（或先獲批 ADM-17 變通後於 18 號經 ESH）交妥 AP 與承建商雙方簽署之 BA10；交 BA10 同時須已持有 BA8 開工同意書。\n**反例**：未申請任何 BO §42 變通卻於開工前 3 日先遞交紙本 BA10，或者單靠遞交咗 BA10 就當獲得未曾批准嘅開工同意。",
        "(1)(a)": "**立法原意**：確保 AP 正式具名確認工程幾時由邊間註冊承建商啟動，對應其後一切工程責任及 BO §20 三個月未開工期限起點。\n**正例**：Form BA10 上由 AP 簽名清楚填妥 RGBC 註冊編號、核准開工同意書編號及擬定開工曆日。\n**反例**：表上寫齊承建商公司名稱但留空開工日期（不符合第 7 條及第 20(1)(a) 條要求）。",
        "(1)(b)": "**立法原意**：阻止 AP 單方面「寫咗承建商名上去」而承建商事後抵賴無接手或唔知情——必須由承建商親自簽署接任、確認開工日並作嚴格遵守條例承諾（涵蓋 RGBC、RSC 及 RMWC）。\n**正例**：承建商獲授權簽署人（AS）親筆或於 ESH 數碼簽署接受委任兼確認開工日期與守法承諾。\n**反例**：AP 自己簽署（a）部卻忘記安排承建商簽妥（b）部即寄出 BA10，或者簽名後開工日期填寫互相矛盾。",
        "(2)(a)": "**立法原意**：區分「私底下搵咗顧問」同「正式向 BA 申報註冊地盤監督人員」兩道關口。\n**正例**：RGE 選定啱資格土力 TCP 後，至少早 7 日在監工計劃書相關部分書面通知 BA 委任詳情。\n**反例**：只喺公司內部派位電郵調動工程師駐場而無喺開工前 7 日書面報備 BA。",
        "(2)(b)": "**立法原意**：讓 BA 按技術備忘錄表 1 及表 2 事前核實每個 TCP 嘅學歷及特定工種實務經驗。\n**正例**：RSE 為深層地庫項目提交 T5 級工程師之註冊資格及過往類似深基坑經驗明細。\n**反例**：只報 TCP 姓名與身分證號碼，遺漏其資歷及相關工種經驗紀錄。",
        "(3)(a)": "**立法原意**：確保承建商持續監督系統（第 41 條）喺開工前已分配好獨立於顧問團隊嘅駐場 TCP（TM SP 第 6.7 條嚴禁兩邊互兼）。\n**正例**：專門承建商就拆卸或地基工序於開工 ≥7 日前遞交第 41 條 TCP 委任通知。\n**反例**：承建商想用 AP／RSE 團隊委任嘅監工名單頂當自己嘅第 20(3)(a) 條申報。",
        "(3)(b)": "**立法原意**：令 BA 可以按第 41(3) 條在開工前篩走資歷不足嘅承建商監工人員。\n**正例**：地基承建商交齊 T1／T2／T4 級人員從事打樁工程之過往經驗供 BA 對照 TM SP 表 2。\n**反例**：安排只做過室內裝修嘅人員報稱監督複雜鑽孔樁工程而交唔出相關經驗。"
      },
      "forms": [
        [
          "BA10",
          "開工前 ≥7 日交承建商委任、開工日期及守法承諾；經 ESH 數碼簽可依 ADM-17 申請 §42 變通縮至 ≥1 日",
          "works"
        ],
        [
          "SP / SPA",
          "監工計劃書：AP/RSE/RGE 及承建商 TCP 申報仍須開工前 ≥7 日",
          "works"
        ],
        [
          "BA20",
          "委任監督拆卸工程適任技術人員（TCP）通知（Cap. 123C B(DW)R 第 8 條）",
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
          "在進行建築或街道工程期間，當事人（委託人）另委任另一位 AP、RSE、RGE 或註冊承建商（RGBC／RSC／RMWC）接手，委託人須於**新委任後 7 日內**以書面通知 BA 新接任人姓名或公司名稱。"
        ],
        [
          "(2)",
          "施工期間一旦原來獲委任之專業人士或註冊承建商因任何原因**無能力或不願行事**，相關工程必須**立即停工**（7 日只是換人通報期，絕非寬限期）：\n• AP 離任 → **全部工程**停工；\n• RSE 離任 → **任何結構工程**停工；\n• RGE 離任 → **任何岩土工程**停工；\n• 註冊承建商（RGBC／RSC／RMWC）離任 → 佢負責嘅**建築或街道工程**停工。\n必須另行委任接替人並已按第 22(1) 條通知 BA，方可符合本款復工條件。"
        ],
        [
          "(3)",
          "按第 37 條委任之顧問方 TCP 委任有變時，相關 AP、RSE 或 RGE 須於**更改後 7 日內**書面通知 BA 並提供新 TCP 個人資料、資格及經驗（配 TM SP 2009 第 8.3 條更新監工計劃書相關部分）。"
        ],
        [
          "(4)",
          "按第 41 條委任之承建商方 TCP 委任有變時，相關 **RGBC、RSC 或 RMWC**（注意此處明確三類承建商齊列）須於**更改後 7 日內**書面通知 BA 並提供新 TCP 個人資料、資格及經驗。"
        ],
        [
          "(5)",
          "當按第 37 條委任之 TCP 終止受委任時，相關 AP、RSE 或 RGE 須**即時停止**監工計劃書下由該 TCP 監督嘅嗰部分工程，直至委任新 TCP 接手（遇意外、疾病或緊急缺勤可按 TM SP 2009 第 9.1 條於 48 小時內派同級或更高級替補 TCP 駐場並記於工地紀錄冊，再於 7 日內通知 BA）。"
        ],
        [
          "(6)",
          "當按第 41 條委任之 TCP 終止受委任時，相關 RGBC、RSC 或 RMWC 須**即時停止**監工計劃書下由該 TCP 監督嘅嗰部分工程，直至委任新 TCP 接手。"
        ],
        [
          "(7)",
          "拆卸工程中使用之動力機械或設備（powered mechanical plant or equipment）操作員委任有變時，有關 **RSC** 須於**更改後 7 日內**書面通知 BA 並提供新操作員資料、資格及經驗（此乃更新第 31(2) 條名單，與 Cap. 123C B(DW)R 第 8 條 Form BA20 拆卸 TCP 屬兩回事）。"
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
      "principle": "**立法原意**：地盤換人最危險嘅瞬間係出現「監督真空期」——無監工但地盤照灌漿、拆牆或挖泥。所以第 22 條將「幾時停工（即時停止，唔存在 7 日寬限）」同「幾耐內通知 BA（7 日內交書面／修訂 SP／Form BA4／BA10）」嚴格分開，並按監督角色精準切出受停工限制範圍：第 22(1)–(2) 條管法定團隊，第 22(3)–(6) 條管 SP TCP，第 22(7) 條管拆卸機械操作員。\n**正例**：RSE 於星期一辭職，當日結構工程（如紮鐵落石屎）立即停工（唔影響純非結構建築裝修倘另有 AP 監督）；業主於星期四另聘新 RSE 並於 7 日內交 Form BA4 通知 BD 後，結構工程方可恢復；另地盤承建商 T3 TCP 因意外急性缺勤，承建商按《2009 年監工計劃書技術備忘錄》（TM SP 2009）第 9.1 條於 48 小時內安排資歷同級或以上替補 TCP 到場並登記於工地紀錄冊，再於 7 日內交通知（第 22(4) 條）。\n**反例**：以為第 22(1) 條「7 日內通知」等如「離任後仲可以繼續開工 7 日慢慢搵人頂替」，照常倒石屎；或者拆樓更換持牌挖機手後淨交咗一份更換 TCP 的 Form BA20 而漏報第 22(7) 條動力機械操作員變更。",
      "clausePrinciples": {
        "(1)": "**立法原意**：確保 BA 檔案庫即時更新接任負責人名單；7 日期限由**新接任人獲委任之日**（並非舊人離職日）起計。\n**正例**：原 RSE 星期一離任、工程停工，發展商星期四簽署委聘新 RSE，委託人須於下星期四或之前用 Form BA4 通知 BD。\n**反例**：由新承建商已實際簽約進場後拖到 3 星期先補交 BA10，錯過新委任起計 7 日上限。",
        "(2)": "**立法原意**：強制「真空即停工」防線，依失位角色決定影響邊一塊：AP 走就全面停；RSE 走就停結構；RGE 走就停岩土；RC（RGBC／RSC／RMWC）走就停其承造工程。**無委任＋通知好新人並無任何 7 日繼續施工寬限**。\n**正例**：RGE 離任當日立即暫停深開挖及補孔注漿等岩土工序，直至新 RGE 接任兼按第 22(1) 條通知 BD 先復工。\n**反例**：RSE 辭職當日，地盤認為「反正仲有 AP 同總承建商喺度，照倒頂層天台樑等下禮拜先搵新 RSE」——屬無授權違規施工。",
        "(3)": "**立法原意**：第 22(3) 條對應顧問方第 37 條 TCP 人手替換，配合 TM SP 2009 第 8.3 條須於 7 日內呈交經修訂之監工計劃書相關部分。\n**正例**：RSE 更換地盤專責 T3 適任技術人員時，於更換起 7 日內書面報備 BD 並附上新人員學歷同過往結構監督經驗及 SP 修訂頁。\n**反例**：只叫承建商於工地例會寫入會議紀錄而無向 BD 交正式書面通知及資格經驗。",
        "(4)": "**立法原意**：第 22(4) 條對應承建商方第 41 條 TCP 人手替換（明確列出 RGBC、RSC、RMWC 三類），同顧問方分開申報。\n**正例**：地基 RSC 更換 T1／T4 級監工後 7 日內向 BD 呈報新 TCP 資料、資格與打樁監督經驗（如屬意外病假急缺則跟 TM SP 第 9.1 條 48 小時派同級或以上代班並記工地簿，7 日內通報）。\n**反例**：以為由 AP 幫手通知或等下期申請延續同意先報，拖過更換後第 7 日。",
        "(5)": "**立法原意**：將第 22(2) 條嘅「停工邏輯」落實至基層 TCP——只要 SP 列明由某位第 37 條 TCP 負責某部分工程檢查，該 TCP 一離任（除依 TM SP 9.1 條 48 小時妥為代班），有關工程就須暫停直至新 TCP 到位。\n**正例**：專責深基坑監測之 RGE T3 離任而未安排同級人員即時代班，現場停止開挖下一層泥土及待測驗收工作，等新 T3 委妥才恢復。\n**反例**：監督鋼筋驗收嘅 RSE TCP 辭任後，工人照綁紮兼落石屎，打算 5 日後請到新 TCP 先補簽。",
        "(6)": "**立法原意**：確保承建商持續監督唔會因為地盤負責技術員或工程師離場而中斷，未獲替代前相關施工部分必須停頓。\n**正例**：專責拆卸結構保護棚架及切割工程之承建商 TCP 調職離場，承建商先停相關工序直至新 TCP 接任並依第 22(4) 條通報。\n**反例**：地盤只剩未獲 SP 登記嘅工頭睇工，繼續照常施工。",
        "(7)": "**立法原意**：高危大型機械（如天台小挖機、長臂拆樓機）操作員技術錯失可引致整幅外牆塌向街道，所以第 22(7) 條專責針對 RSC 拆卸機械操作員換人設 7 日書面通報連履歷要求，補上第 31(2) 條審前把關後嘅施工更新（**注意**：操作機械員並非 Cap. 123C B(DW)R 第 8 條用 Form BA20 委任嘅拆卸 TCP）。\n**正例**：拆樓 RSC 調換原先於 BA8 申報嘅持牌大型破碎機手後，於 7 日內向 BD 提交新機手身份資料及操作資格證明。\n**反例**：誤以為交咗 Form BA20 通知拆卸 TCP 換人就自動涵蓋咗新來嘅外判挖機司機，或者以為更換普通手提電鑽工人都要交第 22(7) 條。"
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
      "title": "委任（BA4）、離任同短期暫代（BA21）點分？",
      "enTitle": "Information to be supplied to Building Authority respecting appointments, etc.",
      "headings": {},
      "entries": [
        [
          "(1A)",
          "凡根據 BO §4(1) 就建築或街道工程委任 AP、RSE 或 RGE，**工程委託人（業主）**須用 Form BA4 向 BA 呈交委任通知，連同受委人簽署確認接受委任。"
        ],
        [
          "(1)",
          "當獲委任嘅 AP、RSE 或 RGE 因任何原因**停止受委任**，**其本人**須於停止受委任起計 **7 日內**以書面通知 BA。"
        ],
        [
          "(2)",
          "當獲委任嘅 AP、RSE 或 RGE 根據 BO §4(2) 提名另一名 AP、RSE 或 RGE 短期暫代其行事時，**原任人**須於提名後不遲於 **7 日**以 Form BA21 通知 BA，並附上代行人簽署確認接受提名。"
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
      "principle": "**立法原意**：將「業主委聘新人（BA4）」、「顧問本人離任（第 23(1) 條書面報告）」及「因病或暫時離港短暫找同專業代班（BA21）」三種唔同人交表嘅動作完全切清，確保無人擅自頂替又或者推卸離場責任。注意 BO §4(2) 下之短期暫代須屬病假、不在香港或其他合法臨時缺勤情況並經署方接納，並非永久轉讓工程。\n**正例**：發展商開盤委任 AP、RSE 及 RGE 時用 Form BA4（雙方簽確認）；原 RSE 離職除業主跟第 22 條辦新委任外，原 RSE 本人亦按第 23(1) 條於 7 日內書面通報；原 AP 因赴海外公幹兩星期，按 BO §4(2) 提名同為 AP 嘅合夥人代為簽表，並於 7 日內交 Form BA21 附代行人接受確認。\n**反例**：原 AP 出國放假一個月只口頭叫同事代為處理地盤事務卻無喺 7 日內交 Form BA21，或者業主已同舊 RSE 解約，舊 RSE 誤以為只要業主遲下會交 BA4 委新人，自己便無須履行第 23(1) 條 7 日內書面報離任責任。",
      "clausePrinciples": {
        "(1A)": "**立法原意**：強制業主與受聘專業人士「雙簽互認」（Offer + Acceptance），杜絕發展商單方面借名報稱有專業顧問。\n**正例**：工程動工前業主遞交填妥且由 AP／RSE／RGE 分別簽署確認接納之 Form BA4。\n**反例**：發展商只寫上顧問名字單方面入表而未取得顧問本人簽署確認。",
        "(1)": "**立法原意**：令法定監督人員喺任何階段解任都可以主動向 BA「脫責留痕」（第 19 條聚焦交圖期間製圖人停代表，第 23(1) 條聚焦正式獲委任期間停任）。\n**正例**：獲業主用 BA4 正式委聘但仲未正式交開工紙就終止聘約，AP 仍於解任後 7 日內親筆去信 BD 通報停任。\n**反例**：因為仲未遞交 BA5 圖則就以為無需報停任（或靠等業主交新人 BA4 代勞）。",
        "(2)": "**立法原意**：喺 BO §4(2) 容許因病、暫離香港等合理理由作短期暫代（視乎署方按 BO §4(2) 接納）時，要求原任人於 7 日內交 Form BA21 並由代行人書面確認接受，分清短期暫代與永久換人。\n**正例**：AP 因手術住院兩星期，按 BO §4(2) 提名另一名 AP 暫代並於 7 日內透過 Form BA21 交雙方簽署通知 BD。\n**反例**：AP 已完全離職退休，卻濫用 Form BA21 找人無限期「代簽」代替業主依 BO §4(1) 同第 22 條正式更換委任。"
      },
      "forms": [
        [
          "BA4",
          "委託人通知委任 AP、RSE 或 RGE 兼附受委人接受確認",
          "works"
        ],
        [
          "BA21",
          "原任 AP／RSE／RGE 短期離港或病假時，7 日內交表提名暫代兼附接受確認",
          "works"
        ]
      ],
      "boRefs": [
        "§4"
      ]
    },
    r24: {
      "part": "3",
      "title": "承建商離任：BA11 交俾邊個、核證咩？",
      "enTitle": "Duties of registered contractor who ceases to be appointed",
      "headings": {},
      "entries": [
        [
          "正文",
          "凡就建築或街道工程獲委任之註冊一般建築承建商（RGBC）、註冊專門承建商（RSC）或註冊小型工程承建商（RMWC）因任何原因停止受委任時，**必須於停止受委任後 7 日內**向獲委任之 **AP** 送交 Form BA11（以便 AP 按第 38 條轉交 BA），通知已停止受委任，並於表內核證其已經完成嘅嗰部分建築或街道工程乃按照《建築物條例》及規例規定進行。"
        ]
      ],
      "english": [
        [
          "",
          "Where a registered general building contractor, registered specialist contractor or registered minor works contractor appointed in respect of building works or street works ceases, for any reason, to be so appointed, he shall, within 7 days thereof, deliver to the authorized person appointed in respect of the building works or street works for submission to the Building Authority in accordance with the provisions of regulation 38 notice, in the specified form, that he has so ceased to be appointed, and shall, in such form, certify that the building works or street works, as the case may be, carried out by him have been carried out in accordance with the provisions of the Ordinance and regulations."
        ]
      ],
      "principle": "**立法原意**：工程做到一半換承建商時，最忌新舊兩間承建商日後出事互相卸責話「係上一手／下一手做得唔合規」。第 24 條設下「交棒前自我結算」機制：卸任承建商於 7 日內向 **AP**（唔係直接交 BD！）呈交 Form BA11 劃清責任界線兼核證已完成部分合規；之後 AP 再依第 38 條於收到 Form BA11 起計 7 日內轉交 BA（並配第 22(1)–(2) 條停工同換新承建商規則）。\n**正例**：打樁公司完成 30 支預鑽工字樁後因商業終止合約，於離任日起計 7 日內將 Form BA11 送抵項目 AP 辦事處，寫明已完成之 30 支樁編號並核證合規；AP 收表後依第 38 條再於 7 日內轉呈 BD。\n**反例**：舊承建商聲稱「被業主迫走唔交紙」，拒絕在 7 日內出 Form BA11，或者將 Form BA11 直接寄去屋宇署而繞過項目 AP（違反第 24 條必須先交俾 AP 以便經第 38 條轉交之法定路徑）。",
      "forms": [
        [
          "BA11",
          "卸任承建商 7 日內交予 AP 通知離任及核證已施工部分（AP 再依第 38 條收件後 7 日內轉交 BD）",
          "works"
        ]
      ],
      "boRefs": [
        "§9"
      ],
      "clausePrinciples": {
        "正文": "**立法原意**：用兩段 7 日接力（第 24 條 RC 7 日內交 AP → 第 38 條 AP 收表 7 日內交 BA）鎖死卸任承建商半途完工部分嘅法律責任，保障繼任承建商同業主唔會為舊工種負盲責。\n**正例**：地基中途離任嘅 RSC 於 7 日內向 AP 遞交 BA11 確認 1 至 20 號樁符合 BO 及規例；AP 核對後再於收到第 5 日（7 日內）經第 38 條呈交 BD。\n**反例**：未由卸任承建商向 AP 提交 BA11 就直接搵新承建商接手復工，或者 AP 扣住 BA11 兩星期先轉上 BD。"
      }
    },
    r25: {
      "part": "3",
      "title": "建築或拆樓完工後邊個簽名？限期由邊日計？",
      "enTitle": "Certificate to be given by registered contractor and authorized person on completion of building works",
      "headings": {
        "(1)": "第一棒：承建商完工 7 日內核證並交付專業團隊",
        "(2)": "無 RSE／RGE 嘅非拆卸工程：AP 同樣由完工日起計 14 日內交 BD",
        "(3)": "有 RSE／RGE 嘅非拆卸工程：7 日＋7 日接力收件期",
        "(4)": "拆卸工程：AP／RSE／RGE 完工 14 日內核證三項安全（BA14A／B）"
      },
      "entries": [
        [
          "(1)",
          "就任何建築工程受委任嘅註冊承建商，必須喺完工後 7 日內，用指明表格核證工程已按《建築物條例》、規例及屋宇署署長（BA）批准圖則完成，並喺同一 7 日期限內交付予獲委任嘅 AP、RSE 或 RGE。"
        ],
        [
          "(2)",
          "非拆卸建築工程如果由承建商將第 (1) 款證明直接交畀 AP，AP 就必須核證工程合例、按批准圖進行及結構安全，並喺「完工後 14 日內」將該證明書連同承建商證明送交屋宇署署長（BA）。"
        ],
        [
          "(3)",
          "非拆卸建築工程如果承建商將第 (1) 款證明交畀 RSE 或 RGE，該名 RSE 或 RGE 要喺「收到後 7 日內」核證工程合例、按批准圖進行及就結構或岩土方面而言屬安全並交予 AP；AP 隨後須喺「收到該證明後 7 日內」，核證工程按批准圖及規定完成並送交 BA。"
        ],
        [
          "(4)",
          "凡涉及任何拆卸工程，就該拆樓工程獲委任嘅 AP、RSE 同 RGE 必須喺完工後 14 日內向屋宇署署長（BA）核證以下全部三點（一般用 BA14A／精簡程序用 BA14B）："
        ],
        [
          "(4)(a)",
          "工程已經按照屋宇署署長批准圖則妥善拆除；"
        ],
        [
          "(4)(b)",
          "拆卸後仍留喺地盤範圍內嘅任何建築物或構築物，喺結構上均屬安全；"
        ],
        [
          "(4)(c)",
          "受拆卸工程影響嘅任何鄰近土地或街道，仍然具有足夠安全度。"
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
      "principle": "第 25 條係整項建築工程「完工問責交棒鏈」核心條文：未經驗收核證而交樓入住，或者拆完樓留下半危牆影響鄰街，都會造成嚴重公眾安全風險，所以法例喺收工一刻透過接力限期鎖緊承建商、RSE／RGE 同 AP 三層責任。學習同考試最關鍵係分清 4 條唔同時間線：第 (2) 款無 RSE／RGE 嘅工程，RC 同 AP 同樣由「完工日」起計（RC ≤7 日交 AP；AP ≤14 日交 BD）；第 (3) 款涉及 RSE／RGE 接力，RC 完工 7 日內交 RSE／RGE，之後 RSE／RGE「收件後 7 日」交 AP，AP「收件後 7 日」交 BD（理論最長 7+7+7＝21 日，但必須各自跟足收表日起計）；第 (4) 款拆樓由 AP／RSE／RGE 完工 14 日內交 BA14A／BA14B；街道工程則另跟第 26 條，只限 RGBC／RSC 用 BA14（唔包 RMWC 亦冇 BA14C）。\n實務配合 PNAP APP-13：淺基礎（如獨立或連帶擴展基腳，開挖深度 ≤4.5 米）若地基與上蓋屬同一承建商，可將地基一併納入最後 BA12／BA13／BA14 而唔使分開交地基完工表；BD 一般回覆目標方面，BA12／BA13（配合 BO §21 OP）約 14 日，BA14／BA14A 約 28 日，BA14B／BA14C 非審計 14 日／抽查審計 28 日（14 日內通知抽查）。呈交渠道按 PNAP APP-60：BA12、BA13、BA14B、BA14C 網上僅經 ESH，BA14、BA14A 則可用 EFSS／e-Counter 或 ESH。\n**正例**　有 RSE 監督上蓋結構嘅新樓完工，RGBC 喺完工第 4 日將 BA13 交 RSE，RSE 喺第 10 日（收件後第 6 日）簽好交 AP，AP 再於第 15 日（收件後第 5 日）夾齊第 25A 條水紙上載 ESH 交 BD，三段全部趕及各自 7 日上限。\n**反例**　無 RSE 介入嘅簡單裝修 A&A，RGBC 到完工第 7 日交 BA14 畀 AP，AP 誤以為自己照第 (3) 款仲有完整 7 日可以拖到第 14+1＝15 日先交（第 (2) 款由完工日計 14 日，已經逾期）；或者拆樓完工以為只需搬走泥頭就交 BA14 而唔交 BA14A 核證剩餘結構安全。",
      "clausePrinciples": {
        "(1)": "第 (1) 款係所有非拆卸建築工程接力鏈嘅第一棒：承建商唔單止要喺 7 日內簽名，仲要喺同一 7 日內「實際交付」到對應專業人士手上，防止拖到第 13 日先遞表逼顧問喺未覆核前急急代簽。\n**正例**　地盤完工後第 5 日，RGBC 簽妥 BA14／BA13 施工合規證明並正式送達 RSE（或無 RSE／RGE 時送達 AP）。\n**反例**　承建商喺第 7 日簽好名放喺地盤辦公室夾萬，第 10 日先派快遞送到 RSE 手上，已經違反第 (1) 款 7 日交付期。",
        "(2)": "無須交 RSE／RGE 簽圖嘅非拆卸建築工程（例如僅由 AP 按規定主導嘅一般建築工程或第 12(4) 條合資格小型構築物），RC 同 AP 共用同一條「完工起計 14 日」總死線：RC 用 7 日，AP 實際只剩返餘下日數完成核對並送交 BA。\n**正例**　小型獨立保安室完工後，RC 第 5 日交 BA13 予 AP，AP 於第 12 日前核證按批准圖及結構安全交到 BD。\n**反例**　承建商第 7 日交到 AP 手上，AP 誤套用第 (3) 款覺得「自己由收表日起仲有 7 日」，第 16 日先寄出 BA14（已超出第 (2) 款由完工日起計 14 日上限）。",
        "(3)": "有 RSE 或 RGE 介入監督嘅複雜結構／岩土工程，先改為三級「收件計 7 日」接力機制（RC 完工後 7 日 → RSE／RGE 收件後 7 日 → AP 收件後 7 日），等工程師有真實完整 7 日抽查施工紀錄與測試報告，唔會被承建商延遲交表壓縮審查時間。\n**正例**　深層地庫樁帽工程完工後，RC 3 號交 BA14 予 RSE，RSE 8 號（5 日內）核證結構安全轉交 AP，AP 13 號（5 日內）連同地基資料交予 BA（並按 APP-13 核對 ≤4.5 米淺基礎同一承建商可合併規定）。\n**反例**　RSE 6 號已經收到並同日電郵警告通知 AP，但 AP 見 RSE 要第 11 日先交出紙本，以為成條線必然自動拉長到 21 日而拖到 20 號先交上 BD。",
        "(4)": "拆卸工程雖然無新建築物「入伙」，但風險極高，所以第 (4) 款強制獲委任嘅 AP、RSE 同 RGE 喺拆樓完工後 14 日內向 BA 提交 BA14A／BA14B 同時核證三大核心安全要點，確保無後患。\n**正例**　舊廠房按批准拆卸順序清拆後，AP、RSE 及 RGE 於完工後 14 日內遞交 BA14A，連同邊坡或鄰樓監測收尾報告一併核證安全。\n**反例**　拆完主樓見地庫仲有幾幅舊擋土牆留作永久保留，只簡單出信通知地盤清拆完畢，未按第 (4)(b) 同 (4)(c) 款做全面結構及鄰地安全核證。",
        "(4)(a)": "必須逐項對照批准拆卸圖則同拆樓次序，確認應拆已拆、應留未拆、冇漏低未經批准留置嘅懸空構件或危牆。\n**正例**　照批准圖則核實頂層至地面各樓板、懸臂露台同機房全部拆清並運走廢料。\n**反例**　為慳時間私下保留原批准圖標明必須拆除嘅高身女兒牆，令完工狀況與批准拆卸圖不符。",
        "(4)(b)": "拆樓期間結構系統往往大幅改變，留喺地盤任何建築物或構築物（包括局部保留立面、地庫底板或分期拆卸剩餘部分）必須在結構上獨立安全穩定。\n**正例**　清拆上蓋但保留舊地庫外牆連永久支撐撐柱，RSE 覆核永久支撐受力同現場實況穩妥先至簽認 BA14A。\n**反例**　只拆清中間柱位留低一幅三層高磚石外牆失去樓板側向支撐，既冇臨時／永久斜撐穩固又照簽完工證。",
        "(4)(c)": "拆樓卸載會影響周圍泥土回彈、地下水壓同鄰近道路地基，所以必須一併核證鄰近受影響土地同公眾街道仍有足夠安全度。\n**正例**　毗鄰斜坡及舊行車路喺拆走地下室前按要求回填夯實，經 RGE 檢查傾側及沉降監測讀數均符合安全限度先至簽認 BA14A。\n**反例**　地庫拆完未做妥回填或保護工程，隔籬行人路已出現沉降裂縫仍照出完工證明。"
      },
      "forms": [
        [
          "BA13",
          "新建築物完工證明兼申請入伙紙（OP，網上經 ESH；一般需同時夾第 25A 條水紙）",
          "works"
        ],
        [
          "BA12",
          "新臨時建築物、整幢新樓或新樓一部分完工，申請臨時入伙紙（TOP，網上經 ESH）",
          "works"
        ],
        [
          "BA14 / BA14C",
          "冇建成新樓一般用 BA14（EFSS／e-Counter 或 ESH）；適用精簡程序建築工程用 BA14C（ESH）。街道工程只用 BA14。",
          "works"
        ],
        [
          "BA14A / BA14B",
          "拆卸工程完工證明：一般程序 BA14A（EFSS／e-Counter 或 ESH）／精簡程序 BA14B（ESH），14 日內交 BD",
          "works"
        ]
      ],
      "boRefs": [
        "§2",
        "§4",
        "§9",
        "§21"
      ],
      "otherRegRefs": [
        "cap123c"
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
      "title": "新樓完工申請入伙，供水證明邊個出？",
      "enTitle": "Certificates as to supply of water",
      "headings": {},
      "entries": [
        [
          "(1)",
          "凡新建築物完工，而且根據《建築物(衞生設備標準、水管裝置、排水工程及廁所)規例》（Cap. 123I）裝設任何水廁設備、槽式水廁、廁所設備或尿廁，就該建築工程獲委任嘅 AP 必須將第 25(2) 條完工證明書連同以下適用嘅供水證明一併送交屋宇署署長（BA）："
        ],
        [
          "(1)(a)",
          "如接駁《水務設施條例》（Cap. 102）下嘅公共供水系統，須由水務監督（WSD）發證，證明已按 Cap. 123I 第 10A 條作出永久供水接駁；"
        ],
        [
          "(1)(b)",
          "如係根據 Cap. 123I 第 10A(3)(b) 條獲准使用地盤範圍內水井供水，須由 AP 發出以下兩份證明："
        ],
        [
          "(1)(b)(i)",
          "證明已經按 Cap. 123I 第 10A 條規定作出該項井水永久接駁；"
        ],
        [
          "(1)(b)(ii)",
          "同時另行根據 Cap. 123I 第 10A(7) 條發出有關水井供水足夠及合規嘅證明；"
        ],
        [
          "(1)(c)",
          "如屋宇署署長按 Cap. 123I 第 10A(3)(c) 條准許或指示採用公共水源及場內水井以外嘅任何其他水源，須由 AP 發證證明已按 Cap. 123I 第 10A 條作出永久接駁。"
        ],
        [
          "(2)",
          "凡新建築物完工，而且根據 Cap. 123I 裝設任何廢水設備（如洗手盆、洗滌盆）或淋浴花灑，獲委任嘅 AP 亦必須將第 25(2) 條完工證明書連同以下適用嘅供水證明一併送交屋宇署署長（BA）："
        ],
        [
          "(2)(a)",
          "如接駁《水務設施條例》（Cap. 102）下嘅公共供水系統，須由水務監督（WSD）發證證明已按 Cap. 123I 第 10A 條作出永久接駁；"
        ],
        [
          "(2)(b)",
          "如係根據 Cap. 123I 第 10A(3)(b) 條獲准使用地盤範圍內水井供水，須由 AP 發出以下兩份證明："
        ],
        [
          "(2)(b)(i)",
          "證明已經按 Cap. 123I 第 10A 條作出永久接駁；"
        ],
        [
          "(2)(b)(ii)",
          "同時另行根據 Cap. 123I 第 10A(7) 條發出水井證明；"
        ],
        [
          "(2)(c)",
          "如屋宇署署長按 Cap. 123I 第 10A(3)(c) 條准許或指示採用其他指定水源，須由 AP 發證證明已按 Cap. 123I 第 10A 條作出永久接駁。"
        ],
        [
          "(3)",
          "水務監督收到要求發出本條所需證明嘅書面申請後，必須喺收到申請當日起計 10 日內發出該份證明。"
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
      "principle": "新樓批出入伙紙前，一定要確保住戶同使用人唔只「有樓入」，仲已經駁好「合法、永久、衛生」嘅供水系統，先可以防止大廈未接駁正式沖廁同飲用水喉就靠地盤臨時水供人居住。法例將水喉證明按設備分兩類（第 (1) 款沖廁便溺設備 vs 第 (2) 款廢水設備及淋浴花灑），再按水源分三條出證路線：駁公共水務設施（《水務設施條例》Cap. 102）由水務監督（WSD）出證並受第 (3) 款 10 日回覆期限約束；獲准用井水（Cap. 123I 第 10A(3)(b) 條）要 AP 同時交齊駁口同水井供水兩張證；用 BA 准許嘅其他水源則由 AP 出永久接駁證。\n**正例**　新住宅大廈申請 BA13 入伙紙，花灑駁 WSD 公共食水、座廁駁 WSD 海水沖廁；AP 預早向水務監督提交書面申請（第 (3) 款限 WSD 10 日內發出），收妥兩類永久供水「水紙」連同完工證明一併交上 BD。\n**反例**　承建商喺地盤仲用緊臨時供水喉管通水試廁，發展商想先交臨時水紙申請入伙；或者淨係交咗食水喉水紙而漏交座廁沖廁供水證明，屋宇署按第 25A 條及 BO §21 唔會視作齊件批 OP。",
      "forms": [
        [
          "BA12 / BA13",
          "申請新樓 TOP／OP 時須按第 25A 條一併附交第 25(2) 條完工證明書及適用永久供水證明書（「水紙」）",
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
        "(1)": "第 (1) 款涵蓋全部水廁、槽式水廁、廁所設備同尿廁：冇可靠永久供水去沖廁，入伙後會即時變成嚴重環境衛生隱患，所以必須連同第 25(2) 條完工證明一齊遞交。\n**正例**　新商業大廈裝有水廁及尿廁，AP 喺遞交 BA13 時附上由水務監督發出嘅永久沖廁供水證明。\n**反例**　以為屋苑洗手間只須證明「接通食水花灑」，忘記提交沖廁供水永久接駁證明。",
        "(2)": "第 (2) 款涵蓋廢水設備（如洗手盆、洗滌盆）及淋浴花灑；由於沖廁系統同食水／潔淨水系統往往分屬唔同水源（例如海水沖廁加食水花灑），第 (1) 同 (2) 款必須各自對號入座核對證明。\n**正例**　商場新翼設有更衣室花灑同洗手盆，AP 夾附 WSD 發出嘅永久食水接駁證明配對第 (2) 款要求。\n**反例**　住宅項目只有水廁用屋苑再生水，誤以為只出再生水證明就蓋過第 (2) 款花灑所需嘅食水永久接駁證。",
        "(3)": "法例對水務監督（WSD）設立 10 日出證時限，但係由「收到書面申請」起計，唔係由地盤竣工或者 AP 入紙 BA13 當日自動起計。\n**正例**　AP 喺完工前預早完成《水務設施條例》（Cap. 102）驗收，正式向水務監督遞交書面申請取證（並留存收件日期以追蹤 10 日限期），趕及配合 BA13 遞交。\n**反例**　拖到交 BA13 前兩日先去信 WSD 要求開水紙，反而指望 WSD 同日即發。",
        "(1)(a)": "駁公共水務設施供水畀水廁及尿廁，由於公共水管控制權歸水務監督，必須由水務監督核證已按 Cap. 123I 第 10A 條永久接駁。\n**正例**　收到水務署就永久沖廁供水發出嘅完工水紙，附入 BA13 遞交包。\n**反例**　AP 自己出信話「我哋承建商已經接好公共水喉」，欠缺水務監督發出嘅證明。",
        "(1)(b)": "若極罕有獲准以地盤內水井供水畀沖廁設備，監管責任就轉去 AP，而且要分開證實「駁通」同「水源充足合規」兩件事。\n**正例**　偏遠無政府沖廁水供應嘅獨立地盤，獲准按 Cap. 123I 第 10A(3)(b) 條用井水，AP 按規定發出兩份獨立證明交 BD。\n**反例**　有資格用井水但只提交水井抽水報告，漏交第 (i) 段永久喉管接駁證明。",
        "(1)(b)(i)": "確認地盤內部水井喉管至水廁及尿廁系統已完成永久連接，符合 Cap. 123I 第 10A 條規定。\n**正例**　AP 實地驗收井水泵房至各樓層廁所水箱嘅永久喉管後簽發接駁證明。\n**反例**　水泵仲接住臨時軟喉抽水試水，就先行簽發永久接駁證。",
        "(1)(b)(ii)": "除喉管接通外，水井本身水質與水量都必須達標，所以 AP 要另按 Cap. 123I 第 10A(7) 條出井水證明。\n**正例**　根據水質化驗及抽水測試結果，按 Cap. 123I 第 10A(7) 條發出妥善供水證明。\n**反例**　淨係證明井水喉管駁通，但未核對旱季水井有否足夠水壓同清潔度。",
        "(1)(c)": "當獲屋宇署署長（BA）按 Cap. 123I 第 10A(3)(c) 條准許或指示改用公共水源及場內井水以外嘅第三類水源（例如特定中水或私人合規供水），由 AP 證明已按 Cap. 123I 第 10A 條永久接駁。\n**正例**　獲 BA 書面批准以區域中水供水系統作沖廁後，AP 出證確認永久駁通該獲准系統。\n**反例**　未取得 BA 根據 Cap. 123I 第 10A(3)(c) 條嘅批准文件，擅自駁私人蓄水池就由 AP 出證明。",
        "(2)(a)": "駁公共水源供給廢水設備或淋浴花灑，同樣必須取得水務監督發出嘅永久接駁證明。\n**正例**　新樓每個住宅單位洗手盆與花灑皆接駁公共食水，由水務監督核發永久供水證。\n**反例**　只拎到水務署接駁施工水錶嘅紙張，未拎正式樓宇食水紙就呈交 BA13。",
        "(2)(b)": "廢水設備或花灑獲准用地盤內井水（Cap. 123I 第 10A(3)(b) 條），一樣要 AP 提交「永久接駁」加「井水達標」兩份證明，保護飲用與洗浴衛生。\n**正例**　偏遠村屋級獲批項目接駁場內合規井水，AP 一併備妥第 (i) 及第 (ii) 兩份證明。\n**反例**　以為淋浴花灑只係「沖洗用水」唔需要第 (ii) 段水井證明。",
        "(2)(b)(i)": "核證由井水系統連接至廢水設備同淋浴花灑嘅永久給水喉管已經按 Cap. 123I 第 10A 條接妥。\n**正例**　完成水喉水壓測試同永久接入花灑設備後，AP 簽妥接駁證明。\n**反例**　浴室花灑位只封喉頭未裝妥永久接駁配件就預先出證。",
        "(2)(b)(ii)": "廢水與淋浴設備更關係人身健康，AP 必須另依 Cap. 123I 第 10A(7) 條發出水井證明。\n**正例**　確認水井供水量、水質及過濾處理均符合 Cap. 123I 第 10A(7) 條要求後出證。\n**反例**　未做齊井水微生物及清澈度測試就出證明。",
        "(2)(c)": "廢水設備或花灑經 BA 按 Cap. 123I 第 10A(3)(c) 條准許或指示採用其他指定水源時，由 AP 出證明確認已依 Cap. 123I 第 10A 條永久接駁。\n**正例**　離島項目獲 BA 指示接駁專用認可私營水廠淨水，AP 喺驗收永久接駁後發出證明書。\n**反例**　擅自改駁未經 BA 批准嘅雨水收集缸至室內花灑後由 AP 出證。"
      }
    },
    r26: {
      "part": "3",
      "title": "私人街道工程完工點報？（只可用 BA14，唔包 RMWC）",
      "enTitle": "Certificate to be given by registered contractor and authorized person on completion of street works",
      "headings": {},
      "entries": [
        [
          "(1)",
          "就任何街道工程受委任嘅註冊一般建築承建商（RGBC）或註冊專門承建商（RSC，留意法定唔包括 RMWC），必須喺街道工程完工日起計 7 日內，用指明表格（BA14）核證該工程已按《建築物條例》及規例進行，並喺同一 7 日內交付予獲委任嘅 AP。"
        ],
        [
          "(2)",
          "獲委任嘅 AP 必須喺街道工程完工日起計 14 日內，喺承建商按第 (1) 款交嚟嗰同一份指明表格（BA14）上核證工程已按屋宇署署長（BA）批准圖則完成，並喺同一 14 日內將該證明書交予 BA。"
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
      "principle": "私人街道工程影響公共行車、排水同鄰近公用通道，所以法例同一般建築工程第 25 條分開處理，並且特別收緊兩點：第一，第 26(1) 條法定只准註冊一般建築承建商（RGBC）或註冊專門承建商（RSC）核證施工，原文並唔包括 RMWC，亦冇 RSE／RGE 中途接力環節；第二，AP 必須同承建商一齊由「街道工程完工日」起計，14 日內用同一份 Form BA14（留意街道工程只用 BA14，唔可以用簡化 A&A 嘅 BA14C）交上屋宇署。\n**正例**　新屋苑內私家街道連街渠及路面完工，負責施工嘅 RGBC 喺完工後第 5 日簽妥 BA14 交畀 AP，AP 核對完與批准街道圖一致後，趕及喺完工日起計第 12 日將同一份 BA14 交到屋宇署（未過 14 日限期）。\n**反例**　承建商遲至完工後第 12 日先交表，AP 以為可以跟第 25(3) 條錯計「收表後再加 7 日」拖到第 19 日先交；又或者用錯小型工程或簡化程序表格 BA14C 去報私人街道完工。",
      "forms": [
        [
          "BA14",
          "街道工程完工證明書（只可用 BA14，唔適用 BA14C；RC 完工後 7 日交 AP；AP 完工後 14 日內交 BD；EFSS／e-Counter 或 ESH 呈交）",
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
        "(1)": "街道工程由負責施工嘅註冊一般建築承建商（RGBC）或註冊專門承建商（RSC）核證符合法例、批准圖及條件，喺完工日起計 7 日內交畀 AP；條文冇寫 RMWC，亦唔經 RSE／RGE 轉交。\n**正例**　私人通道鋪面同路邊渠工程完工後第 4 日，RGBC 簽署證明施工合例並送達 AP。\n**反例**　叫 RMWC 代簽第 26(1) 條街道工程完工證明，或者拖過完工後第 8 日先交畀 AP。",
        "(2)": "AP 必須喺「同一份」BA14 表格上核證工程按批准圖則完成，並由「街道工程完工日」起計 14 日內交到屋宇署；並無 BA14C 簡化路線。\n**正例**　AP 收到 RGBC 嘅 BA14 後實地對照已批准街道圖則（Cap. 123G 要點如路面斜度、路緣、排水口位置），於完工後第 14 日前遞交 BD。\n**反例**　只遞交承建商自己簽好嗰頁、漏咗 AP 喺同一份表格核對批准圖；或者誤填 BA14C 提交。"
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
      "title": "緊急工程嘅 48 小時核證由幾時計？邊個要簽？",
      "enTitle": "Certificate to be given by authorized person, registered structural engineer, registered geotechnical engineer and registered contractor engaged in respect of emergency work",
      "headings": {},
      "entries": [
        [
          "正文",
          "每位獲聘監督任何緊急工程嘅 AP、RSE、RGE，以及每位獲聘進行緊急工程嘅註冊一般建築承建商（RGBC）、註冊專門承建商（RSC）或註冊小型工程承建商（RMWC），都必須各自喺受聘後 48 小時內，用 BO §19 所指明嘅表格（BA7）簽署核證自己已獲如此聘用。"
        ]
      ],
      "english": [
        [
          "",
          "Every authorized person, registered structural engineer and registered geotechnical engineer engaged to supervise, and registered general building contractor, registered specialist contractor and registered minor works contractor engaged to carry out, any work of emergency shall, within 48 hours thereof, certify, on the form specified for the purposes of section 19 of the Ordinance, that he has been so engaged."
        ]
      ],
      "principle": "緊急事故或者建築物、斜坡有即時危險時，BO §19 容許承建商同業主「先搶險、後補則」，唔使等齊第 29–31 條批圖同開工同意；正因為開工門檻放寬咗，第 28 條設下「48 小時緊急問責機制」——每位獲聘監督或施工嘅 AP、RSE、RGE 同註冊承建商（包括 RGBC、RSC、RMWC），都必須喺受聘後 48 小時內喺 Form BA7 簽署核證自己已經接手，等屋宇署第一時間掌握地盤由邊個睇實安全。\n要分清三個並存嘅 48 小時機制：BO §19 管緊急工程報備本身；第 28 條管受聘專業人士同承建商喺受聘後 48 小時內簽交 BA7 確認接手；而《2009 年監工計劃書技術備忘錄》（TM-SP 2009）第 10.1 條就規定如因緊急需要偏離既定監工計劃，偏離最多只限 48 小時、必須喺 48 小時內通知屋宇署，並隨即補交修訂監工計劃書。\n**正例**　黑雨後護土牆出現裂縫同傾側風險，業主星期一下午 3 點急聘 RSE、RGE 同 RGBC 或 RSC(SF) 即場做臨時加撐，各受聘人分別喺星期三下午 3 點前透過 ESH 或 EFSS／e-Counter 喺 BA7 核證受聘，並同步按需要補交緊急監工通知。\n**反例**　AP 以為自己喺星期一打過電話口頭通知屋宇署急搶坡就夠，成個團隊到兩星期後做完搶險先順手交 BA7，甚至漏咗要 RSE 同實際施工嘅專門承建商（RSC）各自喺 48 小時內核證受聘。",
      "forms": [
        [
          "BA7",
          "緊急工程報備，以及受聘 AP／RSE／RGE／RGBC／RSC／RMWC 於受聘後 48 小時內核證受聘（EFSS／e-Counter 或 ESH 呈交）",
          "works"
        ]
      ],
      "boRefs": [
        "§19",
        "§39A"
      ],
      "quiz": [
        [
          "暴雨之後護土牆有即時倒塌危險，業主按 BO §19 展開緊急搶險。根據 Cap. 123A 第 28 條，受聘監督或施工嘅 AP、RSE、RGE 同註冊承建商幾耐內要喺 BA7 核證受聘？",
          "受聘後 48 小時內",
          "7 日內",
          "14 日內",
          "第 28 條規定所有就緊急工程受聘監督（AP／RSE／RGE）或施工（RGBC／RSC／RMWC）嘅人都要喺受聘後 48 小時內喺 Form BA7 核證。",
          "正文"
        ]
      ],
      "clausePrinciples": {
        "正文": "第 28 條逐人獨立計時：唔係睇工程幾時出事，亦唔係只由業主或 AP 一人代簽，而係每一位受聘監督或施工嘅註冊專業人士同註冊承建商（RGBC、RSC 或 RMWC），由自己實際受聘起計 48 小時內簽交 BA7 確認。\n**正例**　斜坡急搶中 RSE 星期一中午受聘、RSC 星期一下午 5 點受聘，RSE 趕星期三中午之前核證，RSC 趕星期三下午 5 點之前核證，而且若屬緊急偏離既有監工計劃亦遵照 TM-SP 第 10.1 條 48 小時通知同盡快補交修訂 SP。\n**反例**　業主交咗 BO §19 緊急通知書但冇叫承建商簽確認，RSC 拖到工程做完第 10 日先簽返 BA7；或者將超過 48 小時嘅永久性擋土工程全程當「緊急工程」做而唔補辦第 29 條批圖手續。"
      }
    },
    r29: {
      "part": "4",
      "title": "點樣申請批圖？圖則可唔可以分批交？",
      "enTitle": "Application for approval",
      "headings": {},
      "entries": [
        [
          "(1)",
          "除受第 33 條規管（已經獲得開工同意後先改圖或加建）嘅情況外，凡申請批准建築工程或街道工程圖則，必須以指明表格（BA5）提出，並附上本規例要求嘅所有文件。"
        ],
        [
          "(1A)",
          "屋宇署署長（BA）可就根據第 (1) 款提出嘅批圖申請，向申請人收取第 42 條訂明嘅費用。"
        ],
        [
          "(2)",
          "除第 11A 條另有規定（須同期呈交指定關聯圖則）外，申請人可以將任何一份或多份上述圖則分開遞交申請批准。"
        ],
        [
          "(3)",
          "喺唔損害第 30(3) 條施行嘅前提下，如果屋宇署署長按 BO §16(1)(i)（建築圖資料不足）或 BO §16(2)(f)（街道圖資料不足）拒絕批圖，之後再遞交進一步詳情或其他圖則，就之前被拒嘅圖則而言，須當作重新提出申請（實際 30 日／60 日審批期限仍依第 30(3) 條釐定）。"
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
      "principle": "第 29 條確立咗屋宇署「入則申請」（BA5）嘅基本程序，一方面容許大型項目按工程進度分開入則（例如先批一般建築圖同地基，後批上蓋），但同時設下兩道防線：第一，涉及第 11A 條指定情況時（例如第 1 號附表地區）唔可以偷步拆開遞圖而甩開必需嘅地盤平整或勘測圖；第二，如果因為「資料不足」被 BA 按 BO §16(1)(i) 或 §16(2)(f) 拒批，之後補交返嚟嘅圖則會當作「全新申請」處理（而非單靠零碎補充附件處理）；不過第 29(3) 條同時寫明「喺唔損害第 30(3) 條施行嘅前提下」，所以具體審批時限依然按第 30(3) 條決定（一般重交為 30 日；如 BA 依第 30(4) 條於 30 日內通知構成重大修訂則為 60 日）。\n**正例**　新樓設計分階段進行，AP 先交 BA5 送審一般建築圖及地基圖（已符合第 11A 條及交妥岩土評估），等上蓋詳圖完成後再分開入 BA5 申請批核。\n**反例**　第 1 號附表地區項目未按第 11A 條同步處理地盤平整／勘測關聯圖就單獨強交地基圖；或者因資料不足依 BO §16(1)(i) 被拒批後，只遞散頁補充資料而唔按重新申請辦理 BA5 及圖則重交手續。",
      "forms": [
        [
          "BA5",
          "申請批准建築工程或街道工程圖則（兼載第 18A 條製圖及合規證明；A&A 工程須同時按第 18 條附交 BA6）",
          "works"
        ]
      ],
      "boRefs": [
        "§14",
        "§15",
        "§16"
      ],
      "clausePrinciples": {
        "(1)": "未攞開工同意之前嘅第一次入則同改圖重交，均用第 29 條交 BA5；若已經批出開工同意先想改設計，就要轉跟第 33 條一併交新圖同原開工同意書。\n**正例**　業主未申請任何開工同意，只係為修葺及改建工程申請批圖，AP 交 BA5 並按第 18 條附妥 BA6 結構穩定性證明書。\n**反例**　已經拎咗 BA8 開工同意並正在打樁，想改樁帽設計卻只交普通第 29 條申請而唔交原開工同意通知書更新清單。",
        "(1A)": "第 29(1A) 條賦權 BA 就批圖申請按第 42 條收取訂明費用；如果唔屬於第 42 條第 7 項豁免收費重交，就要計清楚樓面面積或圖紙張數繳費。\n**正例**　入則前按第 42 條第 7A 項計準非工業樓面面積對應費用（或 A&A 按每張 841×594 毫米計 $14,200）連同 BA5 一併繳交。\n**反例**　提交新樓或獨立加建圖則卻誤以為任何改圖都跟第 7 項一律免費，未繳訂明申請費令受理延誤。",
        "(2)": "分期設計分批入則可以加快開展前期工程，但必須先過第 11A 條等捆綁交圖關卡；而且分開批咗部分圖亦唔代表全個地盤一齊批。\n**正例**　先交地盤平整及 ELS 圖申請審批，而第 11A 條要求同時遞交嘅報告或關聯圖則已經準備齊全並一併呈交。\n**反例**　第 1 號附表地區項目企圖只交地基圖而扣起必需一併處理嘅地盤平整或勘測圖則，抵觸第 11A 條。",
        "(3)": "法例寫明「喺唔損害第 30(3) 條施行嘅前提下（Without prejudice to regulation 30(3)）」：因 BO §16(1)(i) 或 §16(2)(f) 資料不足被拒批後再交詳情或其他圖則，雖然手續上就之前被拒圖則當作「重新申請」（須重新經正式交圖程序及核對第 42 條適用費用，而非零碎附頁補交），但 BO §15 嘅批圖期限依然按第 30(3) 條計算——普通重交屬 30 日，如 BD 按第 30(4) 條於 30 日內通知屬重大修訂先會轉用 60 日。\n**正例**　因 BO §16(1)(i) 資料不足被拒後，顧問重新遞交完整圖則及相關詳情作為重新申請，並按第 30(3)–(4) 條判斷適應 30 日抑或 60 日（若 BD 通知重大修訂）。\n**反例**　圖則因資料不足按 BO §16(1)(i) 被拒批之後，唔重入正式圖則只寄一封散裝補充函要求當場復批；或者一律假設第 29(3) 條必定自動改寫第 30(3) 條期限。"
      }
    },
    r30: {
      "part": "4",
      "title": "屋宇署批圖限期：幾時計 60 日，幾時計 30 日？",
      "enTitle": "Approval of plans",
      "headings": {
        "(1)": "點樣先算屋宇署正式批咗圖？",
        "(1A)": "批好蓋印嘅圖要交返畀 AP／RSE／RGE",
        "(2)": "可以應要求分開只批部分圖則",
        "(3)": "BO §15 視為批准期限（60 日／60 日／30 日）",
        "(4)": "BD 認為係重大修訂必須 30 日內通知"
      },
      "entries": [
        [
          "(1)",
          "屋宇署署長（BA）正式批出圖則批准時，必須同時做到以下兩件事作實："
        ],
        [
          "(1)(a)",
          "以書面通知申請人已經批核；"
        ],
        [
          "(1)(b)",
          "喺批准嘅圖則上面蓋印、簽署同註明批准日期（但隨附嘅結構及岩土計算資料唔需要蓋印）。"
        ],
        [
          "(1A)",
          "蓋妥印嘅批准圖則必須交付或者提供返畀相關獲委任嘅 AP、RSE 或 RGE。"
        ],
        [
          "(2)",
          "如果申請人提出要求，屋宇署署長（BA）可以應要求分開批准提交嘅其中一份或多份圖則。"
        ],
        [
          "(3)",
          "根據 BO §15 規定「當作已給予批准」嘅情形（只要符合該條其他先決條件），屋宇署嘅法定審批時限按交圖性質如下："
        ],
        [
          "(3)(a)",
          "首次呈交圖則：由提交日期起計 60 日內；"
        ],
        [
          "(3)(b)",
          "再次呈交圖則，且屋宇署署長認為改動構成先前交圖嘅重大修訂：由最近一次提交日期起計 60 日內；"
        ],
        [
          "(3)(c)",
          "其他一般再次呈交圖則：由最近一次提交日期起計 30 日內。"
        ],
        [
          "(4)",
          "如果屋宇署署長（BA）認為再次呈交嘅圖則構成重大修訂，必須唔遲過最近一次提交日期起計 30 日內通知有關獲委任嘅 AP、RSE 或 RGE。"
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
      "principle": "第 30 條為審批圖則訂出明確版本認證同「視為批准」（Deemed Approval）倒數時鐘，防止屋宇署審批無限期拖延，亦同時防止設計方喺最後一日大幅改圖卻只給 BD 30 日重審：首次呈交（連同 PNAP APP-18 第 2 階段樁基詳圖首次入則）同構成「重大修訂」嘅重交都畀 60 日，而一般重交則限 30 日；而且 BA 想主張屬於重大修訂，必須喺重交後 30 日內主動通知 AP／RSE／RGE。\n實務時序須留意 PNAP ADM-17 以遞交翌日為第 1 個曆日起計；另外 PNAP ADM-19（2024 年 10 月版）推行精簡審批制度（Curtailed Check System，針對第 II 階段一般建築圖／上蓋結構／渠務圖則重點核查），設 4 星期查詢回覆機制，並為合資格簡單非結構 A&A（附錄 H）及非結構幕牆維修（附錄 J）提供 30 日快速同步批圖及開工同意渠道。批圖還未等於同意開工，開工同意另外睇第 31–32 條。\n**正例**　RSE 首次遞交新樓結構設計圖則（包括 APP-18 第 2 階段詳細打樁圖），按第 30(3)(a) 條適用 60 日；其後按 BD 意見局部調整幾支樑配筋並只作普通重交，就適用第 30(3)(c) 條嘅 30 日。\n**反例**　重交圖則時將筏基改晒做大口徑鑽孔樁，以為任何重交都只有 30 日而喺第 32 日自行當作獲批（BA 早喺第 18 日已通知屬重大修訂，實際適用 60 日）；或者第 22 日已收到拒批通知書，仍照數第 60 日當自動批咗圖。",
      "clausePrinciples": {
        "(1)": "第 30(1) 條要求正式批准必須兼具「書面通知」同「蓋印簽註圖則」兩重認證，等法律決定同現場核對依據一致。\n**正例**　收到 BD 書面批准信連同已蓋印簽署註明日期嘅批准圖則（或 ESH 電子認證批核圖）。\n**反例**　圖則啱啱上載送審系統只得收件回條，未見正式批圖信同蓋印圖就當獲批。",
        "(1)(a)": "書面批准通知明確交代究竟批咗邊幾份圖號同附帶邊啲條件。\n**正例**　逐張核對批准通知書上所列圖則編號同審批附帶條件。\n**反例**　淨係見到「批圖信」抬頭，冇核對通知內有冇踢走其中幾張附條件處理嘅圖。",
        "(1)(b)": "蓋印、簽署同寫上批准日期係圖則成為「法定批准版本」嘅標記；至於計算書由於唔直接用作施工放線核對，規例豁免喺計算書上蓋印。\n**正例**　施工前核對結構圖上 BD 印章日期，確保地盤放樣用緊最新獲批圖版本。\n**反例**　拎住未蓋印無日期嘅設計草圖交畀地盤師傅施工。",
        "(1A)": "屋宇署批准圖則之後，必須將蓋好印嘅批准圖送返或者經電子平台提供畀專責執行嘅 AP、RSE 或 RGE，方便第 36 條轉交承建商。\n**正例**　RSE 下載／收妥已認證批准結構圖，核對版本無誤後交由 AP 派發地盤。\n**反例**　顧問公司同事保留舊版工作圖做施工對照，冇核對 BD 實際交返嚟嗰套蓋印版本。",
        "(2)": "大型項目上蓋同地基進度唔同，只要申請人提出要求，BD 可以單獨先行批出其中一份或多份圖則（如先批地盤平整或地基圖），唔使拖慢整個地盤。\n**正例**　申請將地庫 ELS 及樁基礎圖分開優先審批，早日部署下階段開工。\n**反例**　見到地基圖獲批通知，誤以為連同一份入紙嘅上蓋結構圖都已自動一齊批埋。",
        "(3)": "第 30(3) 條嘅 60 日／30 日唔係無條件自動批：必須同時滿足 BO §15 嘅前提，即係喺時限內未收到拒批通知，亦冇第 29(3) 條重新呈交等中斷情況。\n**正例**　每次交圖都記低遞交日期，按 ADM-17 翌日作第 1 日曆日排期追蹤，並預留時間處理 BD 查詢（如 ADM-19 下 4 星期內回覆）。\n**反例**　第 25 日已收到書面拒批信，依然照等滿 60 日話「超時視為已批」。",
        "(3)(a)": "第一次呈交涉及全面審查地盤規劃、荷載假設同基本結構系統（包括 APP-18 第 2 階段詳細樁圖首次交則），所以給予較充裕嘅 60 日。\n**正例**　全新商業大廈首次遞交一般建築圖（GBP）或樁基詳圖，按遞交翌日起計 60 日曆日追蹤批核期。\n**反例**　首次交 GBP 就用「30 日會自動批」去同發展商排工期。",
        "(3)(b)": "如果重交圖則改動幅度太大（重大修訂，例如更改主結構體系或核心筒布置），BD 要重新從頭審查設計安全性，所以重交日重新計 60 日，前提係按第 (4) 款喺 30 日內通知。\n**正例**　重交圖將原本無樑樓板結構大改成轉力桁架加後張預應力樑，預期 BD 按重大修訂於 30 日內出信通知改用 60 日。\n**反例**　自行重劃成個地庫挖掘次序同支撐體系，卻預設只需等 30 日。",
        "(3)(c)": "如果只係按 BD 評語修正局部細節、補尺寸或輕微改筋而唔構成重大修訂，重交就只需 30 日審批（簡單合資格非結構 A&A 或幕牆維修另可按 ADM-19 走 30 日快速同步通道）。\n**正例**　按 BD 審圖評語補回消防門門檻詳圖或局部改粗 4 條角柱縱筋，重交後按 30 日審查進度。\n**反例**　重交圖則時改動結構主樑受力傳遞路徑而被 BA 依第 (4) 款於 30 日內通知屬重大修訂，仍誤以為凡屬再次交圖必定只需等 30 日。",
        "(4)": "為免 BD 拖到第 50 幾日先突然改口話「重交屬於重大修訂」令申請人失去預算，法例強制 BD 若認為重交屬重大修訂，必須喺最近提交日起計 30 日內通知有關 AP／RSE／RGE。\n**正例**　AP 喺重交後第 19 日收到 BD 通知屬於重大修訂，即場更新法定時鐘由重交日起計 60 日，而非 30 日。\n**反例**　重交已經過咗 35 日 BD 都冇發出重大修訂通知亦冇拒批，卻喺第 40 日先追補主張應有 60 日（超出第 (4) 款 30 日通知限期）。"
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
          "第 30(3)(b) 條畀重大修訂 60 日審批期，但第 (4) 款規定一定要喺最後重交日起計 30 日內通知獲委任嘅 AP、RSE 或 RGE。",
          "(3)-(4)"
        ]
      ]
    },
    r31: {
      "part": "4",
      "title": "批圖之後，點樣申請開工同意？",
      "enTitle": "Application for consent to commence",
      "headings": {},
      "entries": [
        [
          "(1)",
          "除受第 (2) 款（拆卸工程特別規定）規限外，凡想申請開工同意，展開已批准圖則所示嘅建築或街道工程，必須用指明表格提出申請（一般用 BA8；合資格建築工程同步同意可用 BA8A，但街道工程唔適用 BA8A）。"
        ],
        [
          "(2)",
          "涉及拆卸工程嘅開工同意申請，必須同時附上擬於拆樓時使用任何動力機械或設備嘅操作員個人資料、資格同經驗。"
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
      "principle": "「批咗圖」（Approval）同「批開工」（Consent）喺《建築物條例》下係兩個獨立關口，即使圖則安全合例，未經第 31 條遞交開工同意申請，屋宇署仲未確認先決條件（例如監工計劃書、測試規定、鄰近保護、指定操作員資格）之前都唔可以展開工程；另外第 20 條嘅 BA10 係「開工前最少 7 日通知」，兩者缺一不可。\n實務按 PNAP APP-60，Form BA8 同時適用於建築工程同街道工程（網上經 EFSS／e-Counter 遞交限辦公時間內，經 ESH 則無時間限制）；至於 Form BA8A 同步開工同意申請（可配合 PNAP ADM-16 同 APP-18 第 18 段最早於首交圖後第 32 日提交）只適用於建築工程（經 ESH 呈交），並唔適用於街道工程。\n**正例**　地基圖批妥而且已備妥監工計劃書及相關先決文件後，AP 經 ESH 遞交 BA8 申請開展地基工程；獲發書面開工同意後，再至少早 7 日按第 20 條交 BA10 先至打樁。\n**反例**　業主見私人街道工程圖則批咗，就遞 BA8A 誤以為可以申請同步開工；或者拆卸舊樓交 BA8 嗰陣只寫咗挖機型號而漏交機械操作員資歷，申請會被退回。",
      "forms": [
        [
          "BA8",
          "申請同意展開經批准圖則嘅建築工程或街道工程（EFSS／e-Counter 僅限辦公時間內，或經 ESH 呈交）",
          "works"
        ],
        [
          "BA8A",
          "申請同步開工同意（僅限建築工程，經 ESH 呈交；唔適用於街道工程）",
          "works"
        ]
      ],
      "boRefs": [
        "§14",
        "§14A",
        "§16",
        "§17"
      ],
      "otherRegRefs": [
        "cap123c"
      ],
      "clausePrinciples": {
        "(1)": "第 31(1) 條規範點樣用指明表格就「已經批咗嘅圖」申請開工同意（原則上先批圖後申請，除非符合同步申請條件）；一定要分清批圖（第 29 條 BA5）、申請開工同意（第 31 條 BA8／BA8A）同實際開工通知（第 20 條 BA10）。\n**正例**　地庫 ELS 圖剛獲批而上蓋仲審緊，AP 先用 BA8 申請淨係開展 ELS 挖掘階段。\n**反例**　圖則仲未獲批（又唔符合同步申請門檻）就遞 BA8，或者搞混以為交咗 BA8 就唔使交 BA10。",
        "(2)": "拆樓用重型動力機械一旦操作出錯，隨時令外牆棚架或剩餘結構失穩波及街外途人，所以法例喺批出開工同意之前，就要求事前審查實際機械操作員嘅個人資料、資格同經驗。\n**正例**　拆卸 15 層舊廈申請 BA8 時，連同液壓破碎機同長臂挖機操作員嘅身分、訓練證書同同類拆樓經驗清單，一併配合 Cap. 123C 及 BA20 遞交。\n**反例**　申請 BA8 拆樓同意嗰陣「待定」機械操作員人選，話等開咗工先補交名單。"
      }
    },
    r32: {
      "part": "4",
      "title": "收到開工同意，邊啲工程可以開得工？",
      "enTitle": "Consent to commencement",
      "headings": {},
      "entries": [
        [
          "(1)",
          "屋宇署署長（BA）同意展開任何建築工程或街道工程時，必須向申請人送達書面同意通知書作實。"
        ],
        [
          "(2)",
          "只要建築工程中某部分嘅圖則已經獲得批准，屋宇署署長（BA）就可以單獨同意先展開嗰部分工程。"
        ],
        [
          "(3)",
          "就 BO §15 規定「當作已給予開工同意」而言，相關法定審批時限為 28 日（實務須同時核對 BO §14A 監工計劃書規定有冇符合）。"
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
      "principle": "批咗圖只代表設計過關，仲要等第 32 條嘅書面開工同意通知書發出，先至正式授權落地盤施工，避免圖則已經改版、欠交監工計劃書或者地基施工條件未清就開工。\n按現行實務，除第 32(3) 條所指 28 日（ADM-17 明確由遞交翌日作第 1 日曆日計）視為同意期限外，BO §14A 規定未交妥所需監工計劃書唔會視為同意開工；PNAP ADM-16 同 APP-18 第 18 段亦訂明同步申請最早須喺第 32 日或以後呈交。另按 PNAP APP-97（2023 年 5 月版），開工同意分第一類（Type I 正常 BA8 審查）同第二類（Type II 快速通道於通知書右下角加批，但唔適用於重大修訂或實質偏離）；若批圖超過 2 年仲未攞到開工同意，BA 會按 BO §16(3)(d) 覆核有冇違反新修訂《建築物條例》同規例（留意並唔會用批圖後新改分區計劃大綱圖去阻批開工同意），亦須配合 BO §39(2) 同 BO §21(6) 唔批入伙紙嘅把關。\n**正例**　樁基礎圖則已批、SP 同所有開工前先決條件交齊，AP 遞交 BA8 並收到 BD 書面發出包含該批樁圖編號嘅同意通知書，之後按第 20 條至少早 7 日交 BA10 先至打樁。\n**反例**　BA5 地基同上蓋圖都批晒，但開工同意通知書只列出地基圖號而未批上蓋開工；承建商喺未收到上蓋同意前搶先搭棚倒上蓋大樑，屬於未獲同意施工，違反 BO §14(1)(b)。",
      "clausePrinciples": {
        "(1)": "開工同意必須以屋宇署正式送達申請人嘅書面通知書作實，先至有清晰法律效力同可核對清單。\n**正例**　保留 BD 蓋章或 ESH 發出嘅第 32(1) 條書面開工同意通知，交一份放地盤備存。\n**反例**　只聽同事講「署方口頭話無問題」，未見到書面同意通知就安排機械入場施工。",
        "(2)": "大型工程可以分階段拆開批圖同批開工，批出邊部分先准做邊部分，唔使等成幢樓上蓋批晒先做平整或打樁。\n**正例**　地盤平整同 ELS 圖批准後，先攞第一張同意通知做地下工程，之後先再申請上蓋部分開工同意。\n**反例**　攞咗「地盤平整及圍板」開工同意之後，順手打埋永久大口徑鑽孔樁，超出同意通知所列範圍。",
        "(3)": "第 32(3) 條將 BO §15 「當作已同意開工」嘅期限訂為 28 日，但絕對唔係凡等夠 28 日就一定開得工：必須先交妥所需監工計劃書（否則被 BO §14A 鎖死），亦要留意批圖同開工各自期限。\n**正例**　SP 已按時交妥、圖則又早批滿且申請符合 ADM-17 翌日計日起計條件，AP 仍會向 BD 覆核通知狀況先落實開工日。\n**反例**　地庫挖掘工程需要交 SP 而未交妥，遞交 BA8 滿 29 日就以為自動當作同意而擅自挖泥。"
      },
      "forms": [
        [
          "BA8 / BA8A",
          "申請開工同意：BA8 適用建築及街道工程（EFSS／e-Counter 僅限辦公時間內，或 ESH 全天候）；BA8A 同步同意僅限建築工程並於 ESH 呈交。須配合 BO §15 嘅 28 日同 BO §14A 判斷。",
          "works"
        ]
      ],
      "boRefs": [
        "§14",
        "§14A",
        "§15",
        "§16",
        "§17",
        "§21",
        "§39"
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
      "title": "獲開工同意後想改圖或加建點做？",
      "enTitle": "Alterations or additions to building works and street works",
      "headings": {},
      "entries": [
        [
          "(1)",
          "已經拎咗開工同意嘅建築或街道工程，如果之後想改動或加建，要書面向屋宇署署長（BA）提出申請（實務一般附交 BA5），並要夾齊以下兩樣文件。"
        ],
        [
          "(1)(a)",
          "顯示有關改動或加建內容嘅圖則。"
        ],
        [
          "(1)(b)",
          "對應嗰批建築或街道工程根據第 32(1) 條獲發嘅原開工同意通知書。"
        ],
        [
          "(1A)",
          "屋宇署署長（BA）可就根據第 (1) 款提出嘅申請，收取第 42 條訂明嘅費用。"
        ],
        [
          "(2)",
          "BO §15 適用於呢類申請，而該條所指「當作已同意開工」嘅時限為 28 日。"
        ],
        [
          "(3)",
          "屋宇署署長（BA）可以批准根據本條提交嘅改動或加建圖則，並同時同意展開圖上所示工程；批出批准同同意時，會藉以下兩件事作出示明。"
        ],
        [
          "(3)(a)",
          "按第 30 條訂明嘅方式，喺所提交圖則上面蓋印、簽署同註明批准日期（計算書除外）。"
        ],
        [
          "(3)(b)",
          "將該等新批准圖則加入原有開工同意通知書所列嘅圖則清單內。"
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
      "principle": "第 33 條專門處理「已經拎到開工同意，但施工途中或者臨開工前想改設計」嘅情況，同第 29 條最大分別在於佢要將「改圖批准」同「開工同意更新」掛鉤：法例規定交新圖嗰陣一定要交埋原本張第 32(1) 條開工同意通知書，令屋宇署可以一面喺新圖蓋印批准，一面順手將新圖號加落原同意書嘅圖則清單，確保地盤唔會拿住舊版開工紙做新版設計。\n**正例**　地庫已批開工同意，承建商打樁前因遇石層要修改樁位同樁帽尺寸；AP 書面連同 BA5 遞交修訂樁基圖同原 BA8 開工同意通知書，屋宇署按第 30 條喺新圖蓋印，並將新圖編號加入原同意書清單後，地盤先按新圖施工。\n**反例**　RSE 已經交咗修訂樁帽圖等批，但仲未等到屋宇署批准，亦冇將新圖編號加入第 32(1) 條同意書清單，承建商就偷步按新圖落石屎，即屬未獲同意改動已批准工程，可違反 BO §14(1) 同第 33 條。",
      "forms": [
        [
          "BA5",
          "修訂圖則申請（按第 33(1) 條須另附第 32(1) 條原開工同意通知書）",
          "works"
        ]
      ],
      "boRefs": [
        "§14",
        "§14A",
        "§15",
        "§16"
      ],
      "clausePrinciples": {
        "(1)": "開工前未有同意書就跟第 29 條入則；一旦已經拎咗開工同意先嚟改設計或加建，就要跟第 33 條一併交圖同交原同意書，避免圖紙同開工授權脫節。\n**正例**　上蓋已拎開工同意，想修改個別轉換層大樑配筋，由 AP 連同修訂結構圖同原同意通知書一齊申請。\n**反例**　只入新圖紙而唔夾原第 32(1) 條同意通知書，屋宇署無從更新原本授權清單。",
        "(1)(a)": "修訂圖則必須清楚標示所有改動或加建位置（一般以雲線圈出修訂），等審批官員唔使逐張重新猜測改過邊度。\n**正例**　將 C3 至 C5 號樁移位 600 毫米並加雲線標記，連同新計算書一併遞交。\n**反例**　淨係寄全套未標明改動處嘅新平面圖，會拖慢審核甚至被拒批。",
        "(1)(b)": "夾附原開工同意通知書，先可以核對原同意到底涵蓋邊一階段、邊啲圖紙。\n**正例**　同時附上早前地基工程嘅第 32(1) 條書面同意通知。\n**反例**　錯交上蓋批圖回條當作開工同意通知書，無法更新對應開工清單。",
        "(1A)": "因應申請性質，屋宇署可按第 42 條徵收訂明費用。\n**正例**　提交申請前先按第 42 條核對修訂屬免收費重交抑或須按面積／圖紙收費。\n**反例**　涉及新增樓面或獨立改建而漏交所需費用，會影響受理時間。",
        "(2)": "第 33(2) 條寫明 BO §15 適用，同意期限係 28 日；但前提係相關修訂圖則亦獲批准，且冇觸犯 BO §14A 等阻塞條件。\n**正例**　監工計劃書早已經交妥、修訂又只屬普通調整而無重大違例，遞交後計滿規定日數仍要主動向 BD 確認批圖同清單更新狀態。\n**反例**　新圖未批出或漏交修訂後所需監工計劃資料，單憑過咗 28 日就開工，唔當作已獲同意。",
        "(3)": "第 33(3) 條一次過做兩件事：既批准改動圖則，又擴大原本張開工同意嘅有效範圍。\n**正例**　收到蓋印修訂圖連同附有新增圖號清單嘅更新同意通知先展開改動工序。\n**反例**　只拎返電話確認「圖睇過冇問題」，未等清單正式加回圖號就施工。",
        "(3)(a)": "新圖同樣要跟足第 30 條規定蓋印、簽署同註明日期，先成為正式批准圖版本。\n**正例**　核對新圖上 BD 蓋印同簽署日期後，按第 36 條及第 40 條換走地盤舊圖。\n**反例**　用未蓋印嘅送審草圖放喺地盤當批准圖做。",
        "(3)(b)": "將新圖加入同意通知書嘅圖則清單，先至完成法律授權串連。\n**正例**　地盤檔案內嘅同意通知清單清楚見到新修訂圖號已經加註。\n**反例**　圖紙蓋咗印，但發現唔屬於原本該張開工同意清單所列範圍而未通知 BD 更正。"
      }
    },
    r34: {
      "part": "4",
      "title": "暫停或逾期未開工，恢復同意點記？",
      "enTitle": "Consent to the resumption of suspended work",
      "headings": {},
      "entries": [
        [
          "正文",
          "屋宇署署長（BA）根據 BO §20 批准恢復先前已失效或暫停嘅建築或街道工程開工同意時，必須喺原本嗰份開工同意通知書上面加註確認續期或復工。"
        ]
      ],
      "english": [
        [
          "",
          "Where under the provisions of section 20 of the Ordinance the Building Authority renews his consent for the commencement of any building works or street works he shall endorse a note of such renewal on the notice of consent relating to the building works or street works."
        ]
      ],
      "principle": "呢條配《建築物條例》BO §20 一齊用：開工同意並唔係永久有效，如果拎咗同意之後超過 3 個月都未動工，又或者工程停低超過 3 個月，原本張同意書就會自動失效；訂立第 34 條加註規定，係為咗喺同一份法律文件上面留低明確復工批註，令屋宇署、顧問同承建商對照同一個有效版本，避免用舊同意紙繼續施工。\n**正例**　地基獲批同意後因為收地延誤半年未開工，AP 喺復工前用 BA9 連同原本張開工同意通知書一併交上屋宇署申請續期；獲批並喺原通知書加蓋復工批註之後，先提前最少 7 日交 BA10 開工。\n**反例**　承建商以為批咗 BA8 就隨時開得工，地盤停工 5 個月之後冇交 BA9 亦冇批註就照起回棚架復工，屬無有效同意開工，可觸犯 BO §14(1)(b) 同 BO §40(1AA)。",
      "forms": [
        [
          "BA9",
          "AP 附上原本開工同意通知書正本，按 BO §20 申請恢復已失效嘅開工同意（開工同意 3 個月內未展開或停工滿 3 個月後適用）",
          "works"
        ]
      ],
      "boRefs": [
        "§14",
        "§20",
        "§40"
      ],
      "clausePrinciples": {
        "正文": "批註必須落喺原本嗰份同意通知書上面，先可以將失效紀錄同重新生效嘅日期連埋一齊睇。\n**正例**　收到 BA9 復工批准之後，AP 按第 36 條將帶有續期批註嘅同意書副本交畀承建商備存地盤。\n**反例**　只憑地盤會議口頭話已經入咗表等批復工，未收到加註通知書就開機施工，地盤冇有效復工同意。"
      }
    },
    r35: {
      "part": "5",
      "title": "做足第 5 部監工責任，仲要遵守其他法例同規例嗎？",
      "enTitle": "Duties imposed by this Part not to prejudice any other duties imposed by Ordinance or other regulations",
      "headings": {},
      "entries": [
        [
          "正文",
          "第 5 部各條規例對獲委任就建築工程或街道工程執行職務嘅 AP、RSE、RGE、RGBC、RSC 及 RMWC 所施加嘅監督與備存紀錄職責，均屬疊加性質，並唔損害或取代《建築物條例》或任何其他規例條文向佢哋施加嘅其他法定職責。"
        ]
      ],
      "english": [
        [
          "",
          "The duties imposed, by the regulations in this Part, upon an authorized person, registered structural engineer, registered geotechnical engineer, registered general building contractor, registered specialist contractor or registered minor works contractor appointed in respect of building works or street works shall be without prejudice to any duties imposed upon such authorized person, registered structural engineer, registered geotechnical engineer, registered general building contractor, registered specialist contractor or registered minor works contractor by any other provision of the Ordinance or regulations."
        ]
      ],
      "principle": "Part 5 寫咗第 36–41 條呢套地盤監督同保存文件職責，係為咗防止有專業人士或者承建商喺訴訟或出事時抗辯話「條例只講第 37／41 條，其他規例責任已經被取代」。第 35 條因此明確「所有法定責任係疊加而非互相取代」——做足監工計劃書同定期檢查，仍然要遵守 BO 主條文、Cap. 123A 其他部分（例如完工報表）以及《建築物(拆卸工程)規例》（Cap. 123C）、《建築物(衞生設備標準、水管裝置、排水工程及廁所)規例》（Cap. 123I）等獨立安全要求。\n**正例**　拆卸舊廈期間，AP 同承建商唔只跟足 Part 5 交齊 SP、擺放批准圖地盤同每日派 TCP 巡檢，同時喺工程期間遵照 Cap. 123C 圍封防護棚安全規定，完工後 14 日內再依第 25(4) 條交 BA14A。\n**反例**　工程地盤做完並交齊全部第 37 及 41 條監工紀錄，就推說「已經履行 Part 5 監督責任」而拒按第 25 條交完工證明，或者忽視 Cap. 123I 排水試漏規定。",
      "boRefs": [
        "§4",
        "§9",
        "§14",
        "§39A"
      ],
      "otherRegRefs": [
        "cap123c",
        "cap123i"
      ],
      "clausePrinciples": {
        "正文": "「並不損害（without prejudice to）」喺法律草擬中意思係「原有其他責任繼續全面有效」：BO §4、BO §9 同所有相關附屬規例下嘅法定職責，與 Part 5 監工責任並存。\n**正例**　RSE 做足第 37 條結構定期巡檢之餘，仍按第 22 條離任停工規定及第 25(3) 條 7 日接力核證規定行事。\n**反例**　以為委任咗足額 T1–T5 執行 SP 就可免除承建商按 BO §40 就明顯危險施工承擔刑事責任。"
      }
    },
    r36: {
      "part": "5",
      "title": "邊個負責將批准圖則同 SP 送到承建商手上？",
      "enTitle": "Duty of authorized person to supply copy of plans of building works or street works to registered contractor",
      "headings": {},
      "entries": [
        [
          "(1)",
          "就任何建築工程或街道工程獲委任嘅 AP，必須向獲委任施工嘅註冊一般建築承建商（RGBC）、註冊專門承建商（RSC）及註冊小型工程承建商（RMWC），提供每份已按第 30 條由屋宇署署長（BA）蓋印、簽署及註明日期嘅批准圖則副本（按 ADM-17 第 13 段，地盤可清楚閱覽之電子批准本亦可），連同每份適用監工計劃書副本。"
        ],
        [
          "(2)",
          "若結構詳圖或岩土詳圖由 RSE 或 RGE 製備並經屋宇署署長（BA）批准，AP 亦負有法定責任確保有關 RGBC、RSC 及 RMWC 收到該等批准詳圖副本。"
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
      "principle": "如果結構工程師、建築師同地盤承建商各自睇緊唔同版本嘅圖則——例如設計室已經跟 BD 評語改過鋼筋尺寸或者地庫撐距，但地盤管工仲揸住未批核嘅初版施工——現場好容易做成無可挽回嘅結構錯漏。因此第 36 條將「將第 30 條蓋印批核版交付或確保交付承建商」嘅統籌責任交由 AP 一手承擔，令圖則無論嚟自 AP 本身、RSE 抑或 RGE，最終都只經同一個官方批准版本落場。\n配合 PNAP ADM-17 第 13 段，經 ESH 批核嘅電子批准圖則及電子 SP，只要 AP 確保承建商獲得及於現場有足夠設施隨時清楚閱覽，亦屬符合第 36 條規定；第 40 條則負責要承建商喺地盤長備查閱。\n**正例**　BD 按第 30 條批出地庫 ELS 圖（RGE 製備）、樁帽圖（RSE 製備）同 GBP（AP 製備）後，AP 將全套帶有 BD 簽印註明日期嘅批准本及 SP 副本（或 ESH 電子正式批准本）點齊清單移交 RGBC 及 RSC(SF) 駐場團隊。\n**反例**　結構圖啱啱喺 ESH 獲批並經第 33 條加咗新修訂版，但 RSE 同 AP 都淨係傳之前未批蓋印嘅「送審草圖 PDF」畀承建商紮鐵，令現場搭錯鋼筋尺寸。",
      "boRefs": [
        "§4",
        "§14",
        "§39A"
      ],
      "clausePrinciples": {
        "(1)": "第 (1) 款規定 AP 必須提供「每份按第 30 條經 BA 蓋印、簽署同註明日期嘅批准圖則副本」連同「每份監工計劃書副本」予受委任嘅 RGBC、RSC 及 RMWC（按 ADM-17 第 13 段，可閱覽電子批核版本亦適用）。\n**正例**　發出施工指令前，AP 團隊逐份核對圖號及批准印章日期交齊予總承建商及專項承建商（如樁基 RSC），並留存簽收或系統發放紀錄。\n**反例**　AP 只交一般建築圖副本予承建商，漏咗將監工計劃書（SP）交給承建商駐場團隊，令第 41 條 TCP 無從按 SP 執行監督。",
        "(2)": "即使結構詳圖或岩土詳圖由 RSE 或 RGE 製備（而非 AP 親手畫），第 (2) 款依然明確將「確保承建商收到該等批准詳圖副本」嘅統籌責任放喺 AP 身上，避免跨顧問之間出現交接真空。\n**正例**　RSE 收到 BD 批妥蓋印嘅預應力轉換樑詳圖後即時轉發 AP，AP 即日登記發放予承建商並抄送駐場監工查核。\n**反例**　AP 話「嗰張大樑圖係 RSE 畫，唔關我事」而冇確認承建商有否收到最新版批准詳圖。"
      }
    },
    r37: {
      "part": "5",
      "title": "AP、RSE 同 RGE 點樣監工？同承建商有咩分別？",
      "enTitle": "Duty of authorized person, registered structural engineer or registered geotechnical engineer",
      "headings": {
        "(1)": "AP：定期監督整體工程（大體上符合規定）",
        "(2)": "RSE／RGE：各自定期監督結構同岩土工程",
        "(3)": "每個須交 SP 嘅地盤須委任足夠適任技術人員（TCP）",
        "(4)": "BD 可因資格或經驗不足拒絕／撤銷 TCP 委任"
      },
      "entries": [
        [
          "(1)",
          "就任何建築工程或街道工程獲委任嘅 AP，必須進行「定期監督及檢查」（Periodical Supervision），確保整體工程「大體上符合」（in general accordance with）《建築物條例》、規例、屋宇署署長（BA）批准圖則、所作出命令及施加條件，以及按 BO §39A 技術備忘錄訂立嘅適用監工計劃書進行。"
        ],
        [
          "(2)",
          "獲委任嘅 RSE 必須為結構工程進行「定期監督及檢查」，而 RGE 則須為岩土工程進行「定期監督及檢查」，同樣須確保該等工程「大體上符合」《建築物條例》、規例、批准圖則、適用監工計劃書，以及 BA 所作出命令及施加條件。"
        ],
        [
          "(3)",
          "根據 BO §4 獲委任嘅 AP、RSE 或 RGE，喺需要備有監工計劃書嘅每個地盤，都必須各自委任足夠數量及合資格嘅適任技術人員（TCP），按監工計劃書執行監督。"
        ],
        [
          "(4)",
          "如果屋宇署署長（BA）認為按第 (3) 款獲委任嘅適任技術人員資格或經驗不足以執行該項監工計劃下嘅職責，有權拒絕或隨時撤銷有關委任。"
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
      "principle": "喺香港建造制度下，AP、RSE 同 RGE 係業主委任嘅專業監管團隊，所以第 37 條要求佢哋進行「定期監督及檢查」（Periodical Supervision），確保整體、結構同岩土工程「大體上符合」（in general accordance with）法例、批准圖則、BA 命令條件及 SP——同第 41 條註冊承建商嘅「持續監督＋嚴格按照」各自把關、缺一不可。\n配合 BO §39A《2009 年監工計劃書技術備忘錄》（TM-SP 2009）：顧問團與承建商兩邊各自委任 T1–T5 五級適任技術人員（T1–T3 主管常規檢查與施工品質，T4–T5 主管專業工程師級結構／岩土關鍵查驗）；第 6.7 條嚴格實施「防火牆（Chinese Wall）」禁止同一人同時兼任顧問 TCP 同承建商 TCP；第 5.21 條要求 AP 一旦發現即時危險或者重要安全／合規事項經警告仍未獲承建商矯正，必須發出不符合規定通知書（NCR）呈報 BD；第 9.1 條規範 TCP 暫缺替補與地盤登記冊及 48 小時／7 日報備要求；第 11 條則列明低風險豁免項目（如深度 ＜2.5 米挖掘，或總樓面 ＜500 m² 且高 ≤10 米／跨度 ≤6 米嘅簡單鋼筋混凝土上蓋結構）。\n**正例**　興建深層地庫期間，AP 按時委任自己派系 TCP 協調總體工期與圍板防火，RSE 委任 T5 定期檢查大樑及撐柱焊接、RGE 委任 T5 覆核地下水位與鄰近樓宇沉降讀數，發現支撐出現超警戒移位但承建商未即時加減預壓荷載時即按 TM-SP 第 5.21 條發 NCR 通知 BD。\n**反例**　RSE 收取費用簽署接受委任同交妥 SP 之後，成半年完全冇派 T4／T5 團隊到地盤定期巡檢鋼筋與試樁，淨係一句「承建商自己有管工睇住咪得」或者搵同一位承建商僱員掛名兼任顧問 TCP。",
      "clausePrinciples": {
        "(1)": "AP 負責監督整體工程「大體上符合」規定同跨專業配合（建築佈局、防火隔牆、走火通道、設備開孔及排水等），並要確保各項專業監工順利協作。\n**正例**　機電分判想喺主結構剪力牆新開通風洞，AP 協調 RSE 核圖修正後先批准開孔並記錄定期檢查。\n**反例**　AP 以為「結構同岩土各有 RSE／RGE 睇」，全盤唔巡檢消防安全門牆同排水坡度有冇跟批准圖做。",
        "(2)": "RSE 同 RGE 各司其職：RSE 專責定期監督結構工程（樁帽、轉力樑、柱網、預應力系統），RGE 專責定期監督岩土工程（斜坡、擋土牆、開挖與地工監測），兩者須互相同步對照地面水位與鄰近建築荷載。\n**正例**　深挖地庫遇上滲水及旁邊舊樓輕微傾斜，RGE 檢查滲水壓及支撐水平位變形後，即時聯同 RSE 覆核內支撐受力同加固。\n**反例**　RSE 只睇上蓋結構而對地庫開挖臨時鋼撐一概唔理，或者 RGE 批完岩石開挖後完全冇跟進泥釘拉拔試驗檢查。",
        "(3)": "但凡工程需要擬備監工計劃書，獲委任嘅 AP、RSE 及 RGE 都要為每個獨立地盤分別委任足夠 T1–T5 級別顧問 TCP 執行定期檢驗（與承建商按照第 41 條委任嘅駐場 TCP 完全獨立，見 TM-SP 2009 第 6.7 條）。\n**正例**　同時負責 3 個商業項目的 RSE，按每個地盤面積及地庫深度風險為 3 個地盤分別委任專責 T4／T5 TCP 並登記於各地盤監工冊。\n**反例**　只委任一位剛畢業未具 SP 所需資歷嘅工程師同時掛名頂幾個高風險深層地庫地盤嘅顧問 T5。",
        "(4)": "屋宇署就專業團隊委任嘅 TCP 同樣保留最終審查權：如果發現相關人員資格、執業或同類地盤監督經驗不足，BA 可以拒絕接受或中途撤銷其 TCP 委任，要求換入勝任人選。\n**正例**　委任前核實顧問 T5 擁有規定年資及對應高危工序經驗，免被 BD 拒絕阻延開工同意。\n**反例**　搵完全冇岩石錨桿或深層鑽孔樁監管經驗嘅人員申請擔任第 1 號附表地區關鍵岩土工地顧問 TCP，遭 BD 按第 (4) 款拒批或撤銷。"
      },
      "forms": [
        [
          "SP / Form A / B / C",
          "監工計劃書下專業人士 TCP 委任（開工前 ≥7 日）、特定工序定期檢查及不符合規定報告（NCR）",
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
          "第 37(1) 條同第 37(2) 條寫 Periodical Supervision 及 in general accordance with；第 41(1) 條要求承建商 Continuous Supervision 及嚴格 in accordance with。",
          "(1)-(3)"
        ]
      ]
    },
    r38: {
      "part": "5",
      "title": "AP 收到離任承建商交嚟嘅 BA11，幾時必須轉交 BD？",
      "enTitle": "Duty of authorized person or registered structural engineer to submit to Building Authority notice under regulation 24",
      "headings": {},
      "entries": [
        [
          "正文",
          "就任何建築工程或街道工程獲委任嘅 AP，喺收到根據第 24 條送交佢手嘅致屋宇署署長（BA）離任通知（BA11）後，必須喺收件日起計 7 日內呈交予 BA（留意法例條文標題雖載有 AP 或 RSE，但條文正文法定呈交責任只針對 AP）。"
        ]
      ],
      "english": [
        [
          "",
          "The authorized person appointed in respect of any building works or street works shall submit to the Building Authority, within 7 days of his receipt thereof, any notice to the Building Authority delivered to him under regulation 24."
        ]
      ],
      "principle": "承建商中途離任，如果淨係自己交份表或者口頭講聲就走，屋宇署難以追實 AP 團隊有冇知情兼切斷相關安全風險；所以法例設下第 24 條（卸任承建商 7 日內交 BA11 畀 AP）＋ 第 38 條（AP 收到後 7 日內轉交屋宇署）嘅雙重接力鎖。特別要注意一條經典法例細節：第 38 條嘅條文標題寫住「AP or RSE」（認可人士或註冊結構工程師），但正文實際只向「獲委任嘅認可人士（AP）」施加 7 日內轉交 BA 嘅法定責任；AP 嘅 7 日係由「收到 BA11 當日起計」，唔係由承建商離任日計。\n**正例**　主樓承建商 6 月 1 日終止受委任，按第 24 條喺 6 月 5 日將已簽 BA11 交予 AP；AP 核對收件後於 6 月 11 日（收件後 6 日內）經 EFSS／e-Counter 或 ESH 轉交 BD，同步確認第 22(2) 條下已停止相關施工。\n**反例**　AP 喺 6 月 5 日收到卸任承建商交嚟嘅 BA11 後，因為未搵到新承建商接手就扣住份表唔轉交，拖到 6 月 25 日新承建商上場先一併遞（已經違反第 38 條收件後 7 日內轉交責任）；或者以為只由 RSE 收住就夠唔交經 AP 轉送 BD。",
      "forms": [
        [
          "BA11",
          "AP 收到卸任承建商依第 24 條送交嘅 BA11 後 7 日內轉交屋宇署（EFSS／e-Counter 或 ESH 呈交）",
          "works"
        ]
      ],
      "boRefs": [
        "§4",
        "§9"
      ],
      "clausePrinciples": {
        "正文": "實務要緊記三點：(1) 第 38 條正文法定轉交責任人只係 AP（儘管標題提及 AP／RSE）；(2) 時限由 AP「收到該第 24 條通知當日起計 7 日」；(3) 就算業主仲未請到新承建商，AP 都唔可以扣起 BA11 唔轉交。\n**正例**　AP 收妥卸任承建商簽署嘅 BA11 並記錄收件日期後，第 4 日轉呈 BD。\n**反例**　承建商 1 號離任、4 號交 BA11 畀 AP，AP 見未覓得接任承建商就留起份 BA11 等齊 BA10 先一齊交。"
      }
    },
    r39: {
      "part": "5",
      "title": "完工後 BD 要再覆檢，邊個可能要畀 $2,420 巡查費？",
      "enTitle": "Fees in respect of additional inspection upon completion of building works or street works",
      "headings": {},
      "entries": [
        [
          "正文",
          "建築工程或街道工程完工後，如果屋宇署署長（BA）認為因為違反《建築物條例》或規例條文，或者因為提交資料唔正確而需要巡查多過一次，就有權要求獲委任嘅 AP、RSE 或 RGE 就每一次額外檢查繳付訂明費用（按第 42 條第 8 項為每次 $2,420）。"
        ]
      ],
      "english": [
        [
          "",
          "Where, on the completion of any building works or street works, more than one inspection thereof is, in the opinion of the Building Authority, necessary by reason of any contravention of the provisions of the Ordinance or regulations or by any incorrect information, the authorized person, registered structural engineer or registered geotechnical engineer appointed in respect thereof may be required to pay the prescribed fee in respect of every such additional inspection."
        ]
      ],
      "principle": "屋宇署喺項目完工核驗 OP／完工證明時只係派員檢查一次；但如果因為專業團隊未清走明顯違規項目或者交上嚟嘅竣工資料錯漏（例如欄河高度唔足、走火門方向寫錯、現場構築與申報不符），逼使屋宇署額外派人覆檢多過一次，納稅人唔應該為專業失誤埋單，所以第 39 條授權 BA 向獲委任嘅 AP、RSE 或 RGE 按第 42 條第 8 項逐次徵收額外檢查費 $2,420。要留意佢同 Cap. 123I 第 73(5) 條（向承建商收 $925 排水工程覆檢費）付款人同適用範疇都唔同。\n**正例**　新樓交 BA13 申請入伙紙驗樓嗰日，BD 發現多處樓梯扶手高度未達標且逃生路線圖尺寸標錯，要求修正後再度覆驗；第二次起每次額外巡查費 $2,420 由 AP（或涉事結構／岩土項由 RSE／RGE）承擔。\n**反例**　屋苑分兩期收樓或者地盤面積太大，BD 按正常流程分成兩日進行初次全面完工視察（並非由違規或資料錯誤引發），就唔符合第 39 條懲罰性額外巡查收費前提。",
      "boRefs": [
        "§21",
        "§38"
      ],
      "clausePrinciples": {
        "正文": "要齊備三個條件先可以收每次 $2,420（第 42 條第 8 項）：(1) 屬完工階段多於一次檢查；(2) 因違反條例／規例或錯誤資料所致；(3) 付款人係獲委任嘅 AP、RSE 或 RGE（而非承建商）。\n**正例**　AP 報稱「已拆清所有臨時樓面搭建」但 BD 現場驗樓見仲有違規結構未清，BD 完成複檢後向 AP 徵收 $2,420。\n**反例**　將承建商排水重測所涉 Cap. 123I 第 73(5) 條（$925）收費錯引為第 39 條向 RSE 收錢。"
      }
    },
    r40: {
      "part": "5",
      "title": "批准圖則同 SP 放喺公司寫字樓得唔得？",
      "enTitle": "Duty of registered contractor to keep approved plans and supervision plans on site",
      "headings": {},
      "entries": [
        [
          "正文",
          "獲委任嘅註冊一般建築承建商（RGBC）、註冊專門承建商（RSC）同註冊小型工程承建商（RMWC），必須將 AP、RSE 或 RGE 按第 36 條向佢提供嘅全部批准圖則及監工計劃書，備存於該建築工程或街道工程嘅「地盤現場」（按 ADM-17 第 13 段，現場可即時清楚閱覽之電子批准本亦可），並須於屋宇署署長（BA）要求時隨時交出查閱。"
        ]
      ],
      "english": [
        [
          "",
          "The registered general building contractor, registered specialist contractor and registered minor works contractor appointed in respect of building works shall keep on the site of the building works or street works, and shall produce to the Building Authority at such times as he requires, all plans and supervision plans of the building works or street works supplied to him, in accordance with the provisions of regulation 36, by the authorized person, registered structural engineer or registered geotechnical engineer appointed in respect thereof."
        ]
      ],
      "principle": "如果最新批出嘅批准圖只收喺總公司寫字樓或者顧問公司伺服器，地盤管工同紮鐵師傅只能憑「舊版送審圖」或者記憶施工，出錯同未經批準擅改幾乎無可避免；另外屋宇署巡查官員（或按 BO §22 巡查人員）隨時落場檢查，亦要即場攞到法定批准圖同 SP 對照。所以第 40 條規定承建商必須喺「地盤現場」備存並喺 BA 要求時即時交出所有按第 36 條獲發嘅批准圖則同監工計劃書。\n配合 PNAP ADM-17 第 13 段（電子呈交實務），只要經批准嘅電子圖則及電子監工計劃書能喺地盤現場通過合適電腦或流動裝置清晰查閱，亦視為符合第 36 條及第 40 條備存規定；但任何時候都不能只靠「公司寫字樓先有」。\n**正例**　承建商地盤辦公室長期擺妥全套第 36 條提供帶有 BD 印章日期嘅批准建築、結構、岩土圖則同 SP（並於地盤電腦平板設有最新版本嘅官方電子批核檔供隨時放大閱覽），屋宇署人員巡查時即時開出查對。\n**反例**　屋宇署突擊檢查地下室地樑箍筋間距時，地盤現場只有顧問「IFC 送審圖」而無 BD 蓋章版本，管工答「正式批圖同 SP 鎖咗喺九龍灣總公司夾萬」，已經違反第 40 條。",
      "boRefs": [
        "§9",
        "§22",
        "§39A"
      ],
      "clausePrinciples": {
        "正文": "第 36 條講 AP 「交到承建商手上」，第 40 條就規定承建商（RGBC、RSC、RMWC）必須「長放地盤並應 BA 要求隨時出示」；按 ADM-17 第 13 段，現場提供可隨時清楚閱覽嘅電子批核版本亦可。\n**正例**　按第 33 條獲批新修訂柱筋圖後，承建商即時將更新版批核電子檔／紙本印章副本擺入地盤檔案並撤換舊圖，隨時供巡查對照。\n**反例**　地盤擺放早三輪已經失效嘅批准圖版本施工，最新批准修改版只放喺寫字樓電郵信箱內無落場同步更新。"
      }
    },
    r41: {
      "part": "5",
      "title": "承建商要持續監督到幾時？紀錄留幾耐？",
      "enTitle": "Duty of registered contractor to supervise",
      "headings": {
        "(1)": "持續監督責任：嚴格「按照」圖則、命令及監工計劃書施工",
        "(2)": "每個須交 SP 嘅地盤均須委任足夠適任技術人員（TCP）",
        "(3)": "BD 可因資格或經驗不足拒絕／撤銷 TCP 委任",
        "(4)": "保存監督紀錄同資料",
        "(5)": "BD 有權於合理時間查閱紀錄",
        "(6)": "最後階段完工證明交出後保留紀錄最少 12 個月"
      },
      "entries": [
        [
          "(1)",
          "就任何建築或街道工程受委任嘅註冊一般建築承建商（RGBC）、註冊專門承建商（RSC）或註冊小型工程承建商（RMWC），喺工程進行期間必須一直提供「持續監督」（Continuous Supervision），確保工程嚴格「按照」（in accordance with）《建築物條例》、規例、屋宇署署長（BA）批准圖則、所作出命令及施加條件，以及按 BO §39A 技術備忘錄訂立嘅監工計劃書進行。"
        ],
        [
          "(2)",
          "喺任何需要備有監工計劃書嘅地盤，根據 BO §9 或 BO §9AA 獲委任嘅註冊承建商，必須各自為該地盤委任足夠數量同合資格嘅適任技術人員（TCP），按監工計劃書規定執行現場監督。"
        ],
        [
          "(3)",
          "如果屋宇署署長（BA）認為某名承建商按第 (2) 款委任嘅適任技術人員資格或經驗不足以執行該項監工計劃下嘅職責，有權拒絕或隨時撤銷有關委任。"
        ],
        [
          "(4)",
          "註冊一般建築承建商（RGBC）、註冊專門承建商（RSC）同註冊小型工程承建商（RMWC），必須保存地盤上進行監督活動嘅完整紀錄同資料。"
        ],
        [
          "(5)",
          "屋宇署署長（BA）有權喺任何合理時間要求查閱承建商按第 (4) 款備存嘅監工紀錄同資料。"
        ],
        [
          "(6)",
          "該等承建商必須喺就整個地盤「最後階段建築工程或街道工程」提交完工證明書之後，將第 (4) 款備存嘅監工紀錄同資料再保留最少 12 個月。"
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
      "principle": "專業顧問（第 37 條）唔會 24 小時企喺地盤睇住每個工序，所以第 41 條將「持續監督」（Continuous Supervision）同「嚴格按照批准圖施工（in accordance with）」嘅法定責任寫死喺註冊承建商身上。分清兩邊紅線：專業人士要「定期監督＋大致符合」，承建商就要「持續監督＋嚴格按照批准圖、法例、BA 命令條件及 BO §39A《2009 年監工計劃書技術備忘錄》（TM-SP 2009）進行」。\n實務配 TM-SP 2009 核對幾個高危位：TCP 分 T1–T5 五級（T1–T3 主管日常施工質素與安全巡查，T4–T5 主管工程設計與關鍵安全核查）；第 6.7 條「防火牆（Chinese Wall）」禁止承建商派系 TCP 同顧問派系 TCP 由同一人兼任；第 9.1 條訂明 TCP 短期缺勤逾規定須安排合資格替補並記於地盤監工登記冊（如超過 48 小時離任／更換須通知 BD）；第 11 條列出部分豁免交完整 SP 嘅低風險工程（如深度 ＜2.5 米開挖，或總樓面 ＜500 m² 且高 ≤10 米／跨度 ≤6 米嘅簡單鋼筋混凝土上蓋工程）；而且按第 41(6) 條，全盤紀錄須喺「最後階段完工證明交出後」保存最少 12 個月。\n**正例**　RSE 嘅 T5 檢查完地基鋼筋籠離場，承建商嘅 T3 同 T1 TCP 全程駐場持續監督吊放、清孔同落石屎過程，記錄每車石屎坍落度與震搗紀錄並妥善保留至全盤上蓋最終完工交 BA13 後滿 12 個月。\n**反例**　以為朝早 RSE 巡完地盤就「安全過關」，下午落石屎時地盤完全冇承建商 TCP 在場導致移位或漏震；又或者工程一交完第一期地基 BA14 就將全套地基監工日誌撕毀棄置（第 41(6) 條要等到最後一期上蓋交完工證明後先開始計 12 個月）。",
      "clausePrinciples": {
        "(1)": "「持續監督」同「嚴格按照（in accordance with）」意味住只要工程仲做緊，承建商就唔可以離場放任分判施工，哪怕當日顧問團隊無預約巡查。\n**正例**　承建商日常派駐合適 TCP 按批准圖與 SP 檢查模板撐架、焊口及安全施工步驟。\n**反例**　將工程「判上判」畀三判之後完全抽起總承建商駐場監督責任。",
        "(2)": "每個規定須交 SP 嘅獨立地盤，均須各自委任足夠數量及級別（T1–T5）嘅 TCP，唔可以用一個總監工同時「掛名」頂幾個遠距離地盤；同時遵守 TM-SP 2009 第 6.7 條顧問與承建商 TCP 分離規定（見 BO §9／BO §9AA／BO §14A）。\n**正例**　同時承接 A、B 兩個深層地庫項目嘅 RGBC，分別為兩個地盤各自委任專職 T3／T4 TCP 駐場。\n**反例**　搵同一位資深 T4 同時兼任顧問派系同承建商派系 TCP，違反獨立監督精神及 TM-SP 防火牆規定。",
        "(3)": "就算承建商已經簽表報咗人名，只要屋宇署認為該名 TCP 資格或經驗唔足以應付該類複雜工程，BA 有權拒絕或隨時撤銷委任。\n**正例**　預應力後張或深挖支撐工程，委任具備對應專科經驗嘅合資格 TCP 並備妥履歷紀錄。\n**反例**　硬派只有普通室內裝修經驗而無地下開挖資格嘅人士充當深基坑 T3／T4 TCP，被 BD 拒絕委任。",
        "(4)": "有監督而冇白紙黑字紀錄（包括現場登記冊、檢查表、T1–T5 簽署紀錄及不合格矯正紀錄 Form A／B／C），出事後無法追查責任亦算違反第 41(4) 條。\n**正例**　每日逐項填妥 SP 檢查表、簽署確認合規，發現偏差即發不合格矯正報告（Form B／C）並追蹤還原（含電子紀錄亦可）。\n**反例**　地盤由頭到尾淨係口頭交代「師傅做緊架喇」，完全冇系統保存任何檢查日誌。",
        "(5)": "監工紀錄唔係收埋喺公司夾萬等完工先拎出嚟——屋宇署隨時喺合理時間都有權上地盤查閱（包括經現場電子設備查閱合規電子紀錄）。\n**正例**　BD 巡查官員突擊檢查上週地基鋼筋檢查紀錄與 TCP 到場簽到簿，地盤辦事處 5 分鐘內交出查閱。\n**反例**　BD 到場要求查閱上月沉降及支撐檢查表，地盤經理推搪話「全部文件喺分判老闆車尾箱下星期先拎返嚟」。",
        "(6)": "保存紀錄最少 12 個月嘅時鐘，並唔係由地基、平頂或者某座大廈先行完工起計，而係由整個發展項目「最後階段工程」嘅相關完工證明書送交後先起計 12 個月。\n**正例**　地盤分三期落成，第 1 期地基早喺 2025 年 6 月完，第 3 期主樓到 2027 年 8 月先交齊最後一張 BA13；承建商將由頭到尾全部 SP 監工紀錄保存至少至 2028 年 8 月後。\n**反例**　第 1 期完工攞到地基 BA14 回條之後第 13 個月就銷毀地基期間所有監工資料，無視上蓋工程仍未交最後完工證明。"
      },
      "forms": [
        [
          "SP / Form A / B / C",
          "承建商 TCP 委任聲明（SP）、現場檢查及不合格矯正紀錄（至少保存至最終階段完工後 12 個月）",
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
      "title": "各項申請、批圖同查閱檔案邊個畀錢？法定收幾多？",
      "enTitle": "Fees",
      "headings": {
        "專業人士": "第 1 項｜AP／RSE／RGE 註冊收費（5 年期）",
        "檢驗人員": "第 1A 項｜註冊檢驗人員 RI 收費（5 年期）",
        "承建商": "第 2 及 4A 項｜RGBC／RSC 註冊收費（3 年期，RSC 按分冊計）",
        "交圖": "第 7 及 7A 項｜重交免費 vs 新圖／重大修訂按面積及 A1 圖幅計費",
        "額外檢查": "第 8 及 9 項｜完工額外巡查費及排水重檢費",
        "查閱及副本": "第 10 至 12 項｜按 BO §36G 查閱及索取副本／核證本"
      },
      "entries": [
        [
          "專業人士",
          "第 1 項涵蓋 AP（各名單）、RSE 及 RGE（每份名冊名單分開計）：申請入冊 $6,200、成功列名 $485、保留姓名 5 年 $1,350、申請復名 $210。"
        ],
        [
          "檢驗人員",
          "第 1A 項涵蓋註冊檢驗人員（RI）：由 BO §3(7AA) 指明人士（如已具 AP／RSE 資格者）申請入冊 $990，一般申請 $4,400；成功列名 5 年 $1,580、保留 5 年續期 $1,240、恢復姓名 5 年 $1,550。"
        ],
        [
          "承建商",
          "第 2 項（RGBC）及第 4A 項（RSC，按每個指定分冊計）：申請註冊基本費 $7,030（包個人申請人或合夥／公司首名獲委任代表），合夥／公司每多 1 名額外代表加 $5,800；首次入冊 3 年 $1,460；續期 3 年 $2,460；復名費 $1,220 加 3 年註冊 $1,460（共 $2,680）；3 年註冊期內就替換或新增每名獲委任代表申請批准每次 $6,100。"
        ],
        [
          "交圖",
          "第 7 項訂明免費重交（$0）：指按第 6(2) 條再交／修訂圖則，或依第 29／33 條遞交已批建築圖之修訂圖則。第 7A 項（新圖或重大修訂）由申請人按以下準則繳費：(a) 新工業樓（工廠／工場／貨倉）GFA ≤20,000 m² 每 100 m²（或其不足部分）$2,740（最低 $10,400），>20,000 m² 每 100 m² $2,200（最低 $547,100）；無計費樓面之新樓或構築物（如變電站、油站、碼頭）每張 841×594 mm（不足亦作一張計）$14,200；新非工業樓 GFA ≤10,000 m² 每 100 m² $4,340（最低 $10,350），>10,000 m² 每 100 m² $3,480（最低 $434,400）。(b) A&A 或不會產生新建築物嘅建築工程新圖／重大修訂：每張 841×594 mm $14,200。"
        ],
        [
          "額外檢查",
          "第 8 項：按第 39 條因違規或錯誤資料引致完工後須額外巡查，每次向獲委任嘅 AP、RSE 或 RGE 收 $2,420。第 9 項：按 Cap. 123I 第 73(5) 條（排水／水喉工程重檢），向 RGBC 或 RSC 收 $925。"
        ],
        [
          "查閱及副本",
          "第 10 至 12 項（按 BO §36G 由申請人繳付）：第 12(a) 項查閱同一檔案編號文件或紀錄（紙本 $80／縮微 $58／電子 $36）。第 10(a) 項核證文件副本：未緊接查閱前領取一律 $45；已緊接查閱後領取（紙本 $8.5／縮微 $8.5／電子 $8.0）。第 10(b) 項核證圖則：未查閱（紙本 $155／縮微 $125／電子 $93）；已查閱（紙本 $58／縮微 $52／電子 $42）。第 11(a) 項普通文件副本：未查閱一律 $38；已查閱（紙本 $1.6／縮微 $1.6／電子 $1.4）。第 11(b) 項普通圖則副本：未查閱（紙本 $135／縮微 $110／電子 $74）；已查閱（紙本 $40／縮微 $34／電子 $24）。"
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
          "",
          "By whom payable  ·  Amount"
        ],
        [
          "",
          "1.  ·  (a)  ·  (i)  ·  For each application for inclusion of name in each list of the authorized persons’ register or in the structural engineers’ register or geotechnical engineers’ register.  ·  Person applying for inclusion in register.  ·  $6,200"
        ],
        [
          "",
          "(ii)  ·  For each inclusion of name in each list of the authorized persons’ register or in the structural engineers’ register or geotechnical engineers’ register.  ·  Successful applicant seeking inclusion in register.  ·  $485"
        ],
        [
          "",
          "(b)  ·  For each application for retention of name in each list of the authorized persons’ register or in the structural engineers’ register or geotechnical engineers’ register.  ·  Authorized person or registered structural engineer or registered geotechnical engineer seeking retention in register.  ·  $1,350 for retention for a period of 5 years."
        ],
        [
          "",
          "(c)  ·  For each application for restoration of name in each list of the authorized persons’ register or in the structural engineers’ register or geotechnical engineers’ register.  ·  Person seeking restoration to register.  ·  $210"
        ],
        [
          "",
          ""
        ],
        [
          "",
          ""
        ],
        [
          "",
          "1A.  ·  (a)  ·  (i)  ·  For each application for inclusion of name in each list of the inspectors’ register by a person referred to in section 3(7AA).  ·  Person applying for inclusion in register.  ·  $990"
        ],
        [
          "",
          "(ii)  ·  For each application for inclusion of name in each list of the inspectors’ register other than that referred to in subparagraph (i).  ·  Person applying for inclusion in register.  ·  $4,400"
        ],
        [
          "",
          "(iii)  ·  For each inclusion of name in each list of the inspectors’ register.  ·  Successful applicant seeking inclusion in register.  ·  $1,580 for inclusion for a period of 5 years."
        ],
        [
          "",
          "(b)  ·  For each application for retention of name in each list of the inspectors’ register.  ·  Registered inspector seeking retention in register.  ·  $1,240 for retention for a period of 5 years."
        ],
        [
          "",
          "(c)  ·  For each application for restoration of name in each list of the inspectors’ register.  ·  Person seeking restoration to register.  ·  $1,550 for restoration for a period of 5 years."
        ],
        [
          "",
          ""
        ],
        [
          "",
          ""
        ],
        [
          "",
          "2.  ·  (a)  ·  For application for registration as a general building contractor—  ·  Person seeking registration."
        ],
        [
          "",
          "(i)  ·  a basic fee shall be payable, covering the applicant as an individual or, where the applicant is a partnership or a corporation, the first person appointed by the applicant to act for it;  ·  $7,030"
        ],
        [
          "",
          "(ii)  ·  in addition to the basic fee, where the applicant is a partnership or a corporation, for each additional person appointed in the application to act for it.  ·  $5,800"
        ],
        [
          "",
          "(b)  ·  For entry of name in the register of general building contractors.  ·  Person seeking entry in the register.  ·  $1,460 for registration for a period of 3 years."
        ],
        [
          "",
          "(c)  ·  For renewal of registration in the register of general building contractors.  ·  Person seeking renewal.  ·  $2,460 for renewal of registration for a period of 3 years."
        ],
        [
          "",
          "(d)  ·  For application for restoration of name to the register from which the name of the general building contractor has been removed.  ·  Person seeking restoration to the register.  ·  $1,220 for restoration and $1,460 for registration for a period of 3 years."
        ],
        [
          "",
          "(e)  ·  If at any time prior to the expiry of its registration (including a registration that has been renewed or restored), a registered general building contractor which is a partnership or a corporation makes any appointment of a person to act for it, regardless of whether such appointment results in the replacement of, or is in addition to, persons already appointed, then for an application for the approval of each person so appointed.  ·  Registered general building contractor.  ·  $6,100"
        ],
        [
          "",
          ""
        ],
        [
          "",
          ""
        ],
        [
          "",
          "3-4."
        ],
        [
          "",
          ""
        ],
        [
          "",
          "4A.  ·  (a)  ·  For application for registration as a specialist contractor, for each sub-register in the register of specialist contractors specified in the application—  ·  Person seeking registration."
        ],
        [
          "",
          "(i)  ·  a basic fee shall be payable, covering the applicant as an individual or, where the applicant is a partnership or a corporation, the first person appointed by the applicant to act for it;  ·  $7,030"
        ],
        [
          "",
          "(ii)  ·  in addition to the basic fee, where the applicant is a partnership or a corporation, for each additional person appointed in the application to act for it.  ·  $5,800"
        ],
        [
          "",
          "(b)  ·  For entry of name in each sub-register in the register of specialist contractors specified in the application.  ·  Person seeking entry in the sub-register.  ·  $1,460 for registration for a period of 3 years."
        ],
        [
          "",
          "(c)  ·  For renewal of registration in each sub-register in the register of specialist contractors.  ·  Person seeking renewal.  ·  $2,460 for renewal of registration for a period of 3 years."
        ],
        [
          "",
          "(d)  ·  For application for restoration of name to each sub-register in the register of specialist contractors from which the name of the specialist contractor has been removed.  ·  Person seeking restoration to the sub-register.  ·  $1,220 for restoration and $1,460 for registration for a period of 3 years."
        ],
        [
          "",
          "(e)  ·  If at any time prior to the expiry of its registration (including a registration that has been renewed or restored), a registered specialist contractor which is a partnership or a corporation makes any appointment of a person to act for it, regardless of whether such appointment results in the replacement of, or is in addition to, persons already appointed, then for an application for the approval of each person so appointed.  ·  Registered specialist contractor.  ·  $6,100"
        ],
        [
          "",
          ""
        ],
        [
          "",
          ""
        ],
        [
          "",
          "5."
        ],
        [
          "",
          ""
        ],
        [
          "",
          "6."
        ],
        [
          "",
          ""
        ],
        [
          "",
          "7.  ·  For the purposes of regulations 6(2), 29 and 33—"
        ],
        [
          "",
          "for any resubmission  ·  —  ·  Free"
        ],
        [
          "",
          "For the purposes of this item, a resubmission means—"
        ],
        [
          "",
          "(i)  ·  a further submission of a plan of building works or an amendment plan of an approved plan under regulation 6(2); or"
        ],
        [
          "",
          "(ii)  ·  a submission of an amendment plan of an approved plan of building works under regulation 29 or 33."
        ],
        [
          "",
          ""
        ],
        [
          "",
          ""
        ],
        [
          "",
          "7A.  ·  For the purposes of regulations 29 and 33—"
        ],
        [
          "",
          "(a)  ·  for a new plan or a major revision of such plan of building works in respect of—"
        ],
        [
          "",
          "(i)  ·  a proposed new industrial building of a gross floor area of 20 000 square metres or less  ·  Applicant  ·  $2,740 for every 100 square metres or part thereof, subject to a minimum charge of $10,400"
        ],
        [
          "",
          "(ii)  ·  a proposed new industrial building of a gross floor area of more than 20 000 square metres  ·  Applicant  ·  $2,200 for every 100 square metres or part thereof, subject to a minimum charge of $547,100"
        ],
        [
          "",
          "(iii)  ·  a proposed new building for which there is no accountable gross floor area, such as a transformer station, an oil storage installation, a petrol filling station, a jetty or similar structure  ·  Applicant  ·  $14,200 for each size of 841 mm by 594 mm or part thereof of the plan"
        ],
        [
          "",
          "(iv)"
        ],
        [
          "",
          "(v)  ·  a proposed new non-industrial building of a gross floor area of 10 000 square metres or less  ·  Applicant  ·  $4,340 for every 100 square metres or part thereof, subject to a minimum charge of $10,350"
        ],
        [
          "",
          "(vi)  ·  a proposed new non-industrial building of a gross floor area of more than 10 000 square metres  ·  Applicant  ·  $3,480 for every 100 square metres or part thereof, subject to a minimum charge of $434,400"
        ],
        [
          "",
          "For the purposes of this paragraph, industrial building (工業建築物) includes a factory, a workshop and a godown."
        ],
        [
          "",
          "(b)  ·  for a new plan or a major revision of such plan of alteration and addition works or other building works not resulting in a new building.  ·  Applicant  ·  $14,200 for each size of 841 mm by 594 mm or part thereof of the plan"
        ],
        [
          "",
          ""
        ],
        [
          "",
          "8.  ·  For the purposes of regulation 39.  ·  Authorized person or registered structural engineer or registered geotechnical engineer.  ·  $2,420"
        ],
        [
          "",
          ""
        ],
        [
          "",
          ""
        ],
        [
          "",
          "9.  ·  For the purposes of regulation 73(5) of the Building (Standards of Sanitary Fitments, Plumbing, Drainage Works and Latrines) Regulations (Cap. 123 sub. leg. I).  ·  Registered general building contractor or registered specialist contractor.  ·  $925"
        ],
        [
          "",
          ""
        ],
        [
          "",
          "By whom payable  ·  Amount"
        ],
        [
          "",
          "10.  ·  (a)  ·  For issue under section 36G(2) of the Ordinance of a certified copy, print or extract of or from a document made, issued or given under or for the purposes of the Ordinance or the Buildings Ordinance 1935 (18 of 1935), or a certified copy, print or extract of or from a specified document record that is made from the document, that is in—"
        ],
        [
          "",
          "(i)  ·  paper form  ·  Applicant  ·  $45  ·  }  ·  for applicants who have not inspected the document or record pursuant to section 36G(3) of the Ordinance immediately before the issue  ·  $8.5  ·  }  ·  for applicants who have inspected the document or record pursuant to section 36G(3) of the Ordinance immediately before the issue"
        ],
        [
          "",
          "(ii)  ·  microfilm form  ·  Applicant  ·  $45  ·  $8.5"
        ],
        [
          "",
          "(iii)  ·  electronic form  ·  Applicant  ·  $45  ·  $8.0"
        ],
        [
          "",
          "(b)  ·  For issue under section 36G(2) of the Ordinance of a certified copy, print or extract of or from a plan submitted to or approved by the Building Authority under or for the purposes of the Ordinance or the Buildings Ordinance 1935 (18 of 1935), or a certified copy, print or extract of or from a specified document record that is made from the plan, that is in—"
        ],
        [
          "",
          "(i)  ·  paper form  ·  Applicant  ·  $155  ·  }  ·  for applicants who have not inspected the plan or record pursuant to section 36G(3) of the Ordinance immediately before the issue  ·  $58  ·  }  ·  for applicants who have inspected the plan or record pursuant to section 36G(3) of the Ordinance immediately before the issue"
        ],
        [
          "",
          "(ii)  ·  microfilm form  ·  Applicant  ·  $125  ·  $52"
        ],
        [
          "",
          "(iii)  ·  electronic form  ·  Applicant  ·  $93  ·  $42"
        ],
        [
          "",
          ""
        ],
        [
          "",
          ""
        ],
        [
          "",
          "11.  ·  (a)  ·  For issue under section 36G(1) of the Ordinance of a copy, a print or an extract of or from a document made, issued or given under or for the purposes of the Ordinance or the Buildings Ordinance 1935 (18 of 1935), or a copy, a print or an extract of or from a specified document record that is made from the document, that is in—"
        ],
        [
          "",
          "(i)  ·  paper form  ·  Applicant  ·  $38  ·  }  ·  for applicants who have not inspected the document or record pursuant to section 36G(3) of the Ordinance immediately before the issue  ·  $1.6  ·  }  ·  for applicants who have inspected the document or record pursuant to section 36G(3) of the Ordinance immediately before the issue"
        ],
        [
          "",
          "(ii)  ·  microfilm form  ·  Applicant  ·  $38  ·  $1.6"
        ],
        [
          "",
          "(iii)  ·  electronic form  ·  Applicant  ·  $38  ·  $1.4"
        ],
        [
          "",
          "(b)  ·  For issue under section 36G(1) of the Ordinance of a copy, a print or an extract of or from a plan submitted to or approved by the Building Authority under or for the purposes of the Ordinance or the Buildings Ordinance 1935 (18 of 1935), or a copy, a print or an extract of or from a specified document record that is made from the plan, that is in—"
        ],
        [
          "",
          "(i)  ·  paper form  ·  Applicant  ·  $135  ·  }  ·  for applicants who have not inspected the plan or record pursuant to section 36G(3) of the Ordinance immediately before the issue  ·  $40  ·  }  ·  for applicants who have inspected the plan or record pursuant to section 36G(3) of the Ordinance immediately before the issue"
        ],
        [
          "",
          "(ii)  ·  microfilm form  ·  Applicant  ·  $110  ·  $34"
        ],
        [
          "",
          "(iii)  ·  electronic form  ·  Applicant  ·  $74  ·  $24"
        ],
        [
          "",
          ""
        ],
        [
          "",
          ""
        ],
        [
          "",
          "12.  ·  (a)  ·  For inspection under section 36G(3) of the Ordinance of a specified document or a specified document record, that is in—"
        ],
        [
          "",
          "(i)  ·  paper form  ·  Applicant  ·  $80 for one or more specified documents or specified document records kept in the same file in paper form"
        ],
        [
          "",
          "(ii)  ·  microfilm form  ·  Applicant  ·  $58 for one or more specified documents or specified document records originally kept in the same file in paper form"
        ],
        [
          "",
          "(iii)  ·  electronic form  ·  Applicant  ·  $36 for one or more specified documents or specified document records originally kept in the same file in paper form"
        ],
        [
          "",
          "For the purposes of this item, 2 or more files are regarded as the same file if they bear the same file reference number."
        ],
        [
          "",
          ""
        ]
      ],
      "principle": "屋宇署審批專業資格、審查大型發展圖則、復查違規地盤同保存樓宇檔案都要投入專業審核人力，所以第 42 條以「用者自付、按工作量同級數分層」原則寫死法定收費表。做題同實務最緊要核對四點：第一，誰人付款（AP／RSE／RGE vs RI vs RGBC／RSC vs 申請人）；第二，期限長短（專業人士同 RI 一期 5 年，RGBC／RSC 一期 3 年）；第三，RSC 按每個分冊分開計費；第四，交圖費先分辨係第 7 項免費重交，定第 7A 項按 GFA（有最低收費同 20,000／10,000 平方米分界）或 841×594 毫米 A1 圖幅數計費，以及查圖索取副本前有冇先依 BO §36G(3) 查閱（差價極大）。另須注意規例收費會偶爾藉立法會修訂調整，實際交錢前應核對現行法例附表。\n**正例**　一間合夥建築公司首次申請入冊 RGBC，除咗第 1 名獲委任代表包喺基本費 $7,030 外，再多委任 1 名代表加 $5,800（合共申請費 $12,830），獲批後再按第 2(b) 項繳 $1,460 取 3 年註冊；另外就 2,500 平方米無需計樓面或僅屬第 7A(b) 項 A&A 提交 3 張 A1 重大修訂圖，按 $14,200×3＝$42,600 計算（按第 6(2)、29 或 33 條普通修訂批准圖重交則可援引第 7 項免費）。\n**反例**　業主見設計公司新交一個細規模 120 平方米非工業新樓（按每 100 平方米 $4,340×2 僅 $8,680）只帶一張 $8,680 支票交表（低過第 7A(a)(v) 項最低收費 $10,350 而被拒收）；或者索取 10 張電子圖則未先做 $36 查閱而直接訂購，每張畀 $74 而唔係先查閱後每張 $24。",
      "clausePrinciples": {
        "專業人士": "第 1 項拆開「申請審查費」（$6,200）、「成功入冊錄名費」（$485）、「5 年保留續期」（$1,350）同「復名申請」（$210）；就算同一個人申請多過一張名冊名單，亦按每份名單計。\n**正例**　結構工程師首次申請入冊 RSE，遞 BA1 先交 $6,200，面試過關後交 $485 列名（兩項共 $6,685），5 年後交 BA1A 續期付 $1,350。\n**反例**　以為交一次 $6,200 就可以免費同時申請加入 AP List I 同 RSE 兩份名單（條文指明「in each list」每份名單分別計）。",
        "檢驗人員": "第 1A 項將 RI 分成「已具備 AP／RSE 資格而依 BO §3(7AA) 申請」（$990）同「其他一般申請人」（$4,400），反映審核工作量唔同；列名（$1,580）、續期（$1,240）同復名（$1,550）全部均以 5 年為一期。\n**正例**　現任 RSE 按 BO §3(7AA) 途徑交 BA1 申請加入 RI 名冊（List of Registered Inspectors），只需繳申請費 $990，獲批再交 $1,580 列名 5 年。\n**反例**　資深屋宇測量師未曾列入 AP 名冊卻誤填 $990（必須符合 BO §3(7AA) 指定資格，否則須繳 $4,400）。",
        "承建商": "第 2 項（RGBC）同第 4A 項（RSC，留意每個專門工程分冊獨立收費）收費結構一樣，均以 3 年為註冊期；核心係公司代表人數會直接加價——基本費 $7,030 只包首名代表，每多一名加 $5,800；如果註冊有效期內（3 年之間）先至中途換人或新增代表，每名申請批核收 $6,100。\n**正例**　專門承建商同時申請地基同拆卸兩個 RSC 分冊、各委任兩名 AS／TD，申請時按兩個分冊各計 $7,030＋$5,800。\n**反例**　公司獲註冊 1 年後有兩名授權簽署人同時離職並換兩位新人，交 BA2C 時忘記按第 (e) 段就每位新獲委任代表各繳 $6,100（共 $12,200）。",
        "交圖": "第 7 項同第 7A 項截然不同：第 7 項指按第 6(2) 條補交／修訂圖則，或依第 29／33 條就「已獲批圖則」遞交修訂圖則時免費；第 7A 項則針對「新圖則」或「重大修訂」，工業樓按 20,000 m² 分界（≤$2,740／>$2,200 每 100 m²，最低 $10,400／$547,100），非工業樓按 10,000 m² 分界（≤$4,340／>$3,480 每 100 m²，最低 $10,350／$434,400），無計費 GFA 構築物或 A&A／非新樓則按每張 841×594 mm 圖幅（不足亦當一張）收 $14,200。\n**正例**　寫字樓新項目 8,500 m² 首交一般建築圖，進位為 85 個 100 m² 單位 × $4,340 ＝ $368,900（高過最低收費 $10,350，照交 $368,900）。\n**反例**　將有 22,000 m² 嘅新建貨倉誤當成非工業樓計 $3,480 每 100 m²，或者將兩張特大 A0 超過 A1（841×594 mm）大小嘅 A&A 圖當兩張 A1 只交 $28,400（超面積部分計另一張 $14,200）。",
        "額外檢查": "第 8 項（$2,420）係配合第 39 條因違例或錯誤資料引致完工後多過一次巡查，問有關專業人士（AP／RSE／RGE）逐次收費；第 9 項（$925）則係配合 Cap. 123I 第 73(5) 條排水或水喉工程額外複檢，向承建商（RGBC／RSC）收取。\n**正例**　住宅排水按命令修妥後申請 BD 依 Cap. 123I 重檢，由 RGBC 按第 9 項繳付 $925；若是完工報告尺寸錯漏令 AP 再陪屋宇署多去一次核實建築工程，由 AP 按第 8 項付 $2,420。\n**反例**　將排水重檢嘅 $925 錯誤向 RGE 收取，或者大型屋苑分期正常巡檢兩次未有違規時濫用第 8 項要求收 $2,420。",
        "查閱及副本": "第 10 至 12 項反映 BO §36G 實務：先畀錢申請查閱檔案（第 12(a) 項同一檔案編號紙本 $80／縮微 $58／電子 $36），之後緊接訂購副本同只係拎無核證定有核證版本，收費差好遠（例如核證圖則先查閱後電子每張 $42 vs 唔先查閱 $93；普通電子圖則 $24 vs $74）。\n**正例**　RSE 查驗舊樓檔案時，先繳 $36 查閱電子檔案紀錄確定要邊 5 張結構圖，隨即按已查閱價訂購 5 張電子普通副本（$36＋5×$24＝$156），平過直接不查閱叫價（5×$74＝$370）。\n**反例**　唔記得「緊接查閱前」時限要求，一個月前查過檔案今日先返嚟申請印圖，想用減價檔次 $1.6／$24 領取副本。"
      },
      "boRefs": [
        "§3",
        "§8B",
        "§8C",
        "§8D",
        "§14",
        "§36G",
        "§38"
      ]
    },
    r43: {
      "part": "6",
      "title": "已廢除（表格）",
      "enTitle": "(Repealed L.N. 347 of 1993)",
      "headings": "已由 1993 年第 347 號法律公告廢除",
      "entries": [
        [
          "(1)",
          "原文註明第 43 條同以前嘅表格附表已經喺 1993 年廢除。由嗰時開始，所有 BA 法定表格改由建築事務監督按 BO 第 22(4) 條喺憲報同屋宇署網頁指明，唔再寫死喺規例入面。"
        ]
      ],
      "english": [
        [
          "(1)",
          "(Repealed L.N. 347 of 1993)"
        ]
      ],
      "principle": "好多同事揭勻整部 Cap. 123A 都搵唔到「Form BA5、BA10、BA14」呢啲編號，就係因為 1993 年藉第 347 號法律公告廢除咗第 43 條同附表，改由屋宇署署長按 BO §22(4) 指明同透過 PNAP APP-60 靈活更新表格目錄同網上呈交系統（ESH、EFSS／e-Counter 同 RMWMS），唔使改一欄表格都要提交立法會修例。",
      "boRefs": [
        "§22"
      ]
    },
    r44: {
      "part": "7",
      "title": "BD 追問已交圖則嘅細節，邊個必須作答？",
      "enTitle": "Duty of authorized person, registered structural engineer or registered geotechnical engineer who has prepared plans to supply to Building Authority such information as he may require",
      "headings": {},
      "entries": [
        [
          "正文",
          "每位製備並已遞交屋宇署署長（BA）審批圖則嘅 AP、RSE 或 RGE，都必須按 BA 要求提供與該等圖則或圖上所示建築或街道工程有關嘅任何資料。"
        ]
      ],
      "english": [
        [
          "",
          "Every authorized person, registered structural engineer or registered geotechnical engineer who has prepared any plans which have been submitted to the Building Authority for his approval shall supply to the Building Authority such information as he may require with regard to such plans or to the building works or street works shown thereon."
        ]
      ],
      "principle": "第 10 條係授予 BA「主動索取額外圖則或資料」嘅權力，而第 44 條就將法定責任直接落喺「製圖個位 AP、RSE 或 RGE」身上：無論係咪業主已經換咗顧問或者工程接近收尾，當初親手簽名製備送審圖則嘅專業人士都唔可以推卸責任，必須配合回答圖則設計依據或工程細節。實務亦常配合 PNAP APP-13 核對建築物料及竣工核實資料（當中附錄 A「認可建築物料及產品清單」分工：A 部由 AP 填、B 部由承建商填、C 部如防火閘消防裝置按《2011 年最低限度之消防裝置及設備守則》第 E8.3 條由註冊通風系統專門承建商 RSC(V) 簽核）。\n**正例**　RSE 提交轉換層大樑設計後，屋宇署審圖時索取風荷載動力分析模型參數同非線性支座假設，製圖 RSE 喺限期內提供完整技術說明及計算補充資料（配合 BO §16 審批）。\n**反例**　BD 要求製圖 AP 就建築圖中走火通道闊度計算提供說明，AP 回覆叫屋宇署「自己問總承建商現場度」拒絕交料。",
      "boRefs": [
        "§14",
        "§16",
        "§21"
      ],
      "clausePrinciples": {
        "正文": "責任跟「製備送審圖則嘅專責人士」掛鉤（AP 負責一般建築圖、RSE 負責結構圖、RGE 負責岩土圖），而唔係籠統交畀承建商應付。\n**正例**　RGE 應 BD 要求提交邊坡泥釘抗拔設計滲流參數及地質剖面解釋，助署方完成第 10 條及 BO §16 審查。\n**反例**　RSE 轉工後冇人就早前自己製備並正待批核嘅結構圖回答 BD 查詢，導致圖則因資料不足被依 BO §16(1)(i) 拒批。"
      }
    },
    r45: {
      "part": "7",
      "title": "搬寫字樓幾時要交 BA24？（專業人士同全部承建商都要報）",
      "enTitle": "Duty of authorized person, registered structural engineer, registered geotechnical engineer, registered inspector, registered contractor, etc. to notify Building Authority of change of business address",
      "headings": {},
      "entries": [
        [
          "正文",
          "每位 AP、RSE、RGE、RI，以及每位註冊一般建築承建商（RGBC）、註冊專門承建商（RSC）同註冊小型工程承建商（RMWC），如營業地址有任何更改，必須於更改後 14 日內用指明表格（Form BA24）通知屋宇署署長（BA）（網上經 EFSS／e-Counter 或 RMWMS 呈交）。"
        ]
      ],
      "english": [
        [
          "",
          "Every authorized person, registered structural engineer, registered geotechnical engineer, registered inspector, registered general building contractor, registered specialist contractor and registered minor works contractor shall notify the Building Authority in the specified form of any change in the address at which he carries on business, within 14 days thereof."
        ]
      ],
      "principle": "屋宇署送達法定命令、檢控傳票、停工令或拒絕批圖通知（見 BO §35）全靠名冊上嘅營業地址。如果建築專業人士或者註冊承建商搬咗寫字樓卻唔報更正，法定文件會彈回或者送到舊地址，隨時影響公眾安全同執法程序。第 45 條因此強制涵蓋全部「七類註冊人」——AP、RSE、RGE、RI、RGBC、RSC 同 RMWC（包括公司及個人）——改營業地址後 14 日內遞交 Form BA24 通知 BA。\n按 PNAP APP-60 實務渠道，BA24 網上可以經 EFSS／e-Counter 或屋宇署註冊及小型工程管理系統（RMWMS）呈交，並唔經 ESH 電子呈交系統；另外注意即使手頭上完全冇在地盤施工，只要仲喺名冊內就依然受第 45 條約束。\n**正例**　一間小型工程註冊承建商公司（RMWC）兼有兩位獲授權簽署人（AS），寫字樓於 11 月 1 日由觀塘搬去荃灣，雖然地盤全部停緊，公司仍於 11 月 14 日內（14 日限期前）透過 RMWMS 或 EFSS／e-Counter 交妥 BA24 報改新營業地址。\n**反例**　以為第 45 條「只關 AP／RSE 事」、承建商改寫字樓唔使交 BA24；或者將 BA24 搵唔到地方上載去 ESH 就拖過 14 日先後補；又或者只喺網站網頁改通訊資料而冇正式入 BA24。",
      "forms": [
        [
          "BA24",
          "專業人士（AP／RSE／RGE／RI）更改營業地址或聯絡資料通知書（14 日內；經 EFSS／e-Counter 或 RMWMS，不經 ESH）",
          "professionals"
        ],
        [
          "BA24",
          "註冊一般建築／專門承建商（RGBC／RSC）更改營業地址或聯絡資料通知書（14 日內；EFSS／e-Counter 或 RMWMS）",
          "contractors"
        ],
        [
          "BA24",
          "註冊小型工程承建商（公司）（RMWC Co.）更改營業地址或聯絡資料通知書（14 日內；EFSS／e-Counter 或 RMWMS）",
          "mwContractorsCo"
        ],
        [
          "BA24",
          "註冊小型工程承建商（個人）（RMWC Ind.）更改營業地址或聯絡資料通知書（14 日內；EFSS／e-Counter 或 RMWMS）",
          "mwContractorsInd"
        ]
      ],
      "boRefs": [
        "§3",
        "§8A",
        "§8B",
        "§35"
      ],
      "clausePrinciples": {
        "正文": "要記實三個重點：涵蓋所有專業人士（AP／RSE／RGE／RI）同三類承建商（RGBC／RSC／RMWC）、14 日內通知（搬址日起計）、同埋統一用 Form BA24 經 EFSS／e-Counter 或 RMWMS 遞交。\n**正例**　RSE 個人事務所搬遷後第 8 日，經 EFSS／e-Counter 遞交 BA24 更新營業地址及聯絡資料。\n**反例**　地盤無改地址但承建商總寫字樓已搬走一個月，等有下單工程遞 BA10 先至填新地址，已經違反第 45 條 14 日通報規定。"
      }
    },
    r46: {
      "part": "7",
      "title": "圖則改過幾次之後，點解 BD 仲可以要一套新竣工圖？",
      "enTitle": "Power of Building Authority to require new plans in certain cases",
      "headings": {},
      "entries": [
        [
          "正文",
          "只要建築物原本設計曾經進行過多次改動，而且嗰啲改動已經藉修訂圖則遞交予屋宇署署長（BA）審批，BA 就有權要求申請人另行交出一套完整顯示該建築物「最終竣工狀況」嘅全新圖則。"
        ]
      ],
      "english": [
        [
          "",
          "Where several alterations have been made to the original design of a building and such alterations have been shown on amended plans submitted to the Building Authority for his approval, the Building Authority may require new plans to be delivered to him showing the building as it has been completed."
        ]
      ],
      "principle": "一幢樓由起圖到落成往往改過幾次設計，如果檔案庫只疊滿五六套局部修改嘅修訂圖，將來業主做 A&A、政府查樓宇安全紀錄或者消防驗收好容易睇漏或睇錯被覆蓋嗰層。第 46 條因此授權 BA 喺圖則經過多次改動後，要求提交一套完整顯示「最終完工狀況」嘅新圖作為乾淨底本。\n實務上配合 PNAP APP-13 交「竣工紀錄圖則」（Record Plans）時，須留意兩點：第一，紀錄圖原則上只收錄最終獲批准圖則內容（避免夾雜未經審批嘅現場筆記）；第二，須同時按 APP-13 備妥符合差餉物業估價署（RVD）要求嘅數碼光碟檔案（DVD-ROM，支援 AutoCAD 或 MicroStation 格式）。\n**正例**　商場項目施工期間先後按第 33 條改過核心筒剪力牆開孔、扶手電梯井位及外牆出口，完工前 BD 依第 46 條要求交綜合反映最新批准狀況嘅竣工新圖連同符合 APP-13 規格嘅紀錄圖碟，AP／RSE 逐一合併覆核無誤後遞交。\n**反例**　樓宇期間大幅修改過三次佈局，交申請入伙紙嗰陣只將五張前後重疊嘅雲線局部修正頁釘埋當交差；又或者擅自喺 Record Plans 入面塞入未經 BA 批准嘅現場改動。",
      "boRefs": [
        "§14",
        "§21",
        "§36C"
      ],
      "clausePrinciples": {
        "正文": "觸發第 46 條有三個法定條件：「原本設計經多次改動」＋「該等修訂圖曾交 BA 審批」＋「BA 要求提交顯示樓宇竣工狀況嘅新圖」，目的是令最終樓宇檔案（配合 BO §36C 指定文件紀錄）清晰準確、前後無矛盾。\n**正例**　RSE 將第 1 至 4 次修訂結構圖中全部最新樓板洞口同加厚區域整合入一套乾淨竣工圖則，連同符合 APP-13 RVD 格式嘅 CAD／DGN 光碟遞交 BD。\n**反例**　隨手把地盤施工圖（Construction Drawings）印個完工印上去當竣工圖則交，當中包含未交 BA 審批嘅修改內容。"
      }
    },
    r47: {
      "part": "7",
      "title": "更改樓宇用途（BA15）通知要夾咩圖？",
      "enTitle": "Notice under section 25 of Ordinance to be accompanied by plan",
      "headings": {},
      "entries": [
        [
          "正文",
          "每份根據 BO §25 遞交嘅更改建築物用途通知（BA15），都必須隨附一份區劃圖（比例須符合第 13(3) 條唔細於 1:500），清楚顯示該建築物嘅大小同位置、佢所處土地嘅地段編號，以及佢同鄰近建築物之間嘅關係。"
        ]
      ],
      "english": [
        [
          "",
          "Every notice under section 25 of the Ordinance shall be accompanied by a block plan showing the size and position of the building, the number of the lot on which it is erected and its relationship to adjoining buildings."
        ]
      ],
      "principle": "BO §25 規定重大更改樓宇用途前最少 1 個月要用 BA15 書面通知屋宇署，而第 47 條就補足圖紙規定：單靠寫地址同文字描述唔夠清楚，同一個地段或屋苑入面可能有多座大廈、唔同平台或者各自擁有獨立走火距離與鄰樓通道，所以必須附交合規格區劃圖（比例按第 13(3) 條唔細於 1:500），令署方準確識別改用途涉及邊一幢樓、對應地段編號同周邊鄰接樓宇嘅相對關係。另外按 PNAP APP-60，BA15 網上除 ESH 全天候外，若經 EFSS／e-Counter 呈交僅限辦公時間內。\n**正例**　同一大型地段有第 1 至第 3 座，業主擬將第 2 座地下原本商業舖位改成學校／安老院用途；通知前 1 個月交 BA15，夾附符合第 13(3) 條比例唔細於 1:500 嘅區劃圖，清楚標示地段號數、第 2 座位置大小及毗鄰建築物與街道關係。\n**反例**　淨係喺 BA15 寫「九龍 XX 道 88 號地下改作補習社」而冇交 1:500 區劃圖，或者只交咗張冇地段編號同鄰樓位置嘅室內間格平面圖。",
      "forms": [
        [
          "BA15",
          "打算重大改變樓宇用途前 1 個月通知，須附第 47 條區劃圖（第 13(3) 條比例 ≥1:500；EFSS／e-Counter 僅限辦公時間內，或 ESH 全天候）",
          "works"
        ]
      ],
      "boRefs": [
        "§25"
      ],
      "clausePrinciples": {
        "正文": "交 BA15 時一定要核對第 47 條列明嘅四個必畫元素——樓宇大小、位置、所在土地地段編號、與鄰近建築物關係——加上符合第 13(3) 條唔細於 1:500 嘅比例。\n**正例**　經 ESH 提交 BA15 並夾附 1:500 地段區劃圖，清楚標示目標樓宇與相鄰樓宇間隔及緊急車輛通道方向。\n**反例**　只截圖上網地圖交 1:5000 縮略圖，睇唔出清楚樓宇大小同鄰樓關係。"
      }
    },
    r48: {
      "part": "7",
      "title": "小型工程幾時先可以豁免唔跟 Cap. 123A？",
      "enTitle": "Regulations do not apply to minor works commenced under simplified requirements",
      "headings": {},
      "entries": [
        [
          "正文",
          "整套《建築物（管理）規例》（Cap. 123A），均唔適用於根據《建築物條例》簡化規定（BO §14AA 及 Cap. 123N）正式展開嘅小型工程（但改走正常批圖申請或超標工程仍受本規例規管）。"
        ]
      ],
      "english": [
        [
          "",
          "These regulations do not apply in respect of minor works commenced under the simplified requirements."
        ]
      ],
      "principle": "第 48 條係成部 Cap. 123A 同《建築物（小型工程）規例》（Cap. 123N）之間嘅「分岔轉轍器」：為咗唔好令換冷氣機架、拆細簷篷等小工程都要走成套 BA5 入則批圖同派 BA10／BA14 流程，法例訂明只要係「根據簡化規定展開」嘅小型工程，整套 Cap. 123A 規例都唔適用。\n關鍵紅線在於「真係按 BO §14AA 簡化規定展開」：如果工程項目本身屬於小型工程但業主選擇改走正常入則批圖（BO §14），又或者工程尺寸／類型超出 Cap. 123N 簡化表上限，就依然受 Cap. 123A 約束；另外承建商（包括 RMWC）更改營業地址依然要跟第 45 條 14 日內交 BA24。\n**正例**　業主委任訂明建築專業人士同訂明註冊承建商，按 BO §14AA 簡化規定裝設第 II 級外牆簷篷並提交 MW03（開工）及 MW04（完工）；成套 Cap. 123A（包括 BA10、BA14、第 41 條 12 個月監工紀錄）全部唔適用，改依 Cap. 123N 程序處理。\n**反例**　搭出超過 3 米深嘅大型玻璃花棚遠超小型工程項目限制，或者雖然可作第 I 級小型工程但業主連同大型改建一齊遞 BA5／BA8 走傳統 BO §14 審批，承建商以為「工程睇落細細單」就可以引用第 48 條免交 BA10 同 BA14。",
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
          "唔適用；Cap. 123A 第 48 條訂明規例唔適用於按簡化規定展開嘅小型工程，成套改按 Cap. 123N 交 MW03 同 MW04",
          "要交齊 BA10、BA14 同 MW03、MW04 兩套表",
          "免交 BA5，但完工仍然要按 Cap. 123A 第 25 條交 BA14",
          "第 48 條明文規定本規例唔適用於按簡化規定展開嘅小型工程，全套程序改由 Cap. 123N 處理。",
          "正文"
        ]
      ],
      "clausePrinciples": {
        "正文": "要同時驗證「工程符合 BO §14AA 及 Cap. 123N 指定級別項目」同「實際依簡化規定展開（交 MW 開工／完工表）」兩個條件，缺一不可引用第 48 條。\n**正例**　單位更換符合第 II／III 級小型工程項目嘅鋁窗，已依 Cap. 123N 委任註冊小型工程承建商按簡化規定展開，全套依 MW03／MW04 或 MW05 辦理。\n**反例**　同一單工程已經拎咗 BA5 批圖同 BA8 開工同意（唔係按簡化規定展開），施工完之後唔可以用第 48 條拒絕按第 25 條交 BA14。"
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
          "原文註明原本列載表格樣本嘅附表已經喺 1993 年藉第 347 號法律公告廢除，改由建築事務監督按 BO §22(4) 條指明各款表格（現行目錄見 PNAP APP-60），安排同第 43 條一致。"
        ]
      ],
      "english": [
        [
          "(1)",
          "(Repealed L.N. 347 of 1993)"
        ]
      ],
      "principle": "1993 年之後唔再喺法例附表寫死表格格式，改由屋宇署署長按 BO §22(4) 指明同透過 PNAP APP-60 更新（現涵蓋 BA1–BA27、MW 及 SC 系列表格），令屋宇署可以配合 ESH、EFSS／e-Counter 同 RMWMS 電子系統靈活調整表格。",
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
    intro: "由申請入冊、交圖、開工到報完工，逐條睇邊個負責、要交咩、由邊日計。白話解釋配工程正反例子，英文原文按 2024 年 6 月 30 日版本整理。",
    metrics: [
      ["Part 1–7（48 條生效）", "共 56 條目（48 生效＋8 廢除），涵蓋入冊、入則、監工到完工收費"],
      ["60／30／28 日", "批圖（新交或大改 60、重交 30）同開工同意（28）法定時限"],
      ["BA1–BA27 ＋ SP", "一套規例串起 AP／RSE／RGE／RI／RGBC／RSC／RMWC 全週期表格"]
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
        ["Part 6（收費同表格演變）", "列明專業人士（5 年）、承建商（3 年）、按面積或 A1 圖計批圖費，同查樓宇檔案紀錄收費。", ["123A:r42"], {
          title: "Part 6｜收費表同指明表格",
          summary: "第 42 條收費明細同第 43 條廢除說明",
          groups: [["Fees & Forms", [
            ["123A:r42", "邊個畀錢？收幾多？"],
            ["123A:r43", "已廢除（1993 年起改由屋宇署署長按 BO §22(4) 指明表格）。"]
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
      heading: "Cap. 123A 七大視覺圖解（表格串連 × 法定時限 × 簽圖門檻 × 監工交接 × 入冊途徑 × 附表地區 × 完工鏈）",
      note: "撳圖上有底線嘅條文編號，可以開另一個視窗對照；第 12(5) 條另附 5 幅 RGE 觸發條件詳圖。",
      ids: [
        "reg123a-ba-forms-lifecycle",
        "reg123a-statutory-clocks",
        "reg123a-reg12-signing-matrix",
        "reg123a-part5-supervision-handover",
        "reg123a-reg3-registration-routes",
        "reg123a-scheduled-areas-gi-matrix",
        "reg123a-completion-relay-chains"
      ]
    },

    formsTable: {
      heading: "BA1–BA27 表格及監工計劃書實戰全覽表（Cap. 123A × BO 條文 × 邊個交同幾時交）",
      columns: ["表格編號", "法定依據（Cap. 123A ／ BO）", "由邊個提交同簽名？", "法定時限同實際用途"],
      rows: [
        ["BA1 / BA1A / BA1B", "Reg. 3, 4, 42 ／ BO §3", "申請人／註冊專業人士（AP / RSE / RGE / RI）", "申請入名冊（BA1）、屆滿前 4 個月至 28 日內續期 5 年（BA1A）、除名後 2 年內復名（BA1B）；可經 EFSS／e-Counter 或 RMWMS（不經 ESH）。"],
        ["BA2 / BA2A–C / RR2", "Reg. 4A, 42 ／ BO §8B、§8C、§8D", "RGBC / RSC（TD / AS）", "首次申請註冊（BA2）、3 年續期（BA2A）、復名（BA2B）、申請批 TD／AS（BA2C）同紀錄聲明（RR2）；可經 EFSS／e-Counter 或 RMWMS（不經 ESH）。"],
        ["BA27", "BO §8B、§8C（承建商註冊管理）", "RGBC / RSC", "預先通知刪除獲授權簽署人（AS）、技術董事（TD）或其他高級人員（OO）；僅設紙本遞交（2026 年 9 月版，EFSS 及 RMWMS 均不支援）。"],
        ["BA24", "Reg. 45 ／ BO §3、§8A–8D", "AP / RSE / RGE / RI / RGBC / RSC / RMWC（所有專業人士及承建商）", "更改營業地址或聯絡資料後 14 日內通知 BD；可經 EFSS／e-Counter 或 RMWMS 呈交（不經 ESH）。"],
        ["BA4", "Reg. 23, 22(1) ／ BO §4", "業主（委託人）＋ AP / RSE / RGE 確認", "通知委任 AP／RSE／RGE 兼簽名確認接受；離任換人時新委任須喺 7 日內通知 BD（EFSS／e-Counter 或 ESH）。"],
        ["BA5", "Reg. 18A, 29, 33 ／ BO §14, §16", "製圖嘅 AP / RSE / RGE", "申請批圖（經 ESH 呈交）兼簽署製備及合規聲明；交妥先開始計 Reg. 30 嘅 60／30 日（翌日作第 1 個曆日）。"],
        ["BA6", "Reg. 18 ／ BO §14, §16", "RSE 簽名＋AP 副署（僅無須委任 RSE 嘅現有樓宇由 AP 簽）", "A&A 或修葺工程交 BA5 時同時夾附嘅結構穩定性證明書（經 ESH 呈交）。"],
        ["BA7", "Reg. 28 ／ BO §19", "業主／受聘 AP, RSE, RGE, RGBC, RSC, RMWC", "緊急工程報備；每位受聘監督或施工者須於受聘後 48 小時內喺表上確認接手（EFSS／e-Counter 或 ESH）。"],
        ["BA8 / BA8A", "Reg. 31, 32 ／ BO §14, §15", "AP", "申請開工同意用 BA8（建築及街道工程；EFSS／e-Counter 限辦公時間內，或 ESH 全天候）；BA8A 同步同意僅限建築工程（不包街道工程，經 ESH）；拆樓附機械操作員資歷；28 日法定時限。"],
        ["BA9", "Reg. 34 ／ BO §20", "AP", "獲開工同意後 3 個月無開工或停工滿 3 個月失效，附原開工同意通知書申請恢復同意（經 ESH）。"],
        ["BA10", "Reg. 20(1) ／ BO §9", "AP 通知＋RGBC / RSC / RMWC 承諾", "一般開工前最少 7 日交妥；經 ESH 呈交可按 ADM-17 第 20–21 段憑 BO §42 變通縮至開工前 1 日（惟 SP／TCP 仍須早最少 7 日）；APP-61 附表地區須早 ≥2 星期通知 GEO。"],
        ["BA11", "Reg. 24 同 Reg. 38 ／ BO §9", "卸任 RC 簽交 AP → AP 轉 BD", "卸任 RC 7 日內交 AP 核證已完工部分；AP 收到後 7 日內轉交 BD（EFSS／e-Counter 或 ESH）。"],
        ["BA12 / BA13", "Reg. 25, 25A ／ BO §21", "RC → (RSE / RGE) → AP", "BA12 申請 TOP（整幢新樓、部分新樓或新臨時建築物）；BA13 申請 OP（新樓一般須夾第 25A 條永久供水證明）；網上僅經 ESH 呈交。"],
        ["BA14 / BA14C", "Reg. 25, 26 ／ BO §14", "街道工程：RGBC/RSC → AP（BA14）；其他按分工", "BA14 用於冇建成新樓嘅建築工程（EFSS／e-Counter 或 ESH）或街道工程（僅可用 BA14，唔包 RMWC）；BA14C 僅適用精簡程序 A&A 建築工程（ESH）。"],
        ["BA14A / BA14B", "Reg. 25(4) ／ BO §14", "AP / RSE / RGE", "拆樓完工後 14 日內交 BD（一般 BA14A 可經 EFSS／e-Counter 或 ESH；精簡 BA14B 經 ESH），核證按圖拆清、剩餘結構安全及鄰地街道安全度。"],
        ["BA15 / BA16 / BA21", "Reg. 47, 23(2) ／ BO §25, §42, §4(2)", "業主／AP / RSE / RGE", "BA15 改用途前 1 個月通知附 1:500 區劃圖（EFSS／e-Counter 限辦公時間內或 ESH）；BA16 申請 §42 變通；BA21 病假離港 7 日內提名暫代（EFSS／e-Counter 或 ESH）。"],
        ["SP / SPA / BA20", "Reg. 20(2)-(3), 37, 41 ／ BO §14A, §39A", "AP / RSE / RGE / RC", "開工前最少 7 日申報雙方 TCP（拆樓另交 BA20）；漏交 SP 不會視為同意開工（BO §14A）；SP 按 BO §39A 技術備忘錄訂立。"]
      ],
      note: "全部表格最新編號同網上呈交方式（ESH／EFSS／RMWMS，對應 PNAP APP-60），可於屋宇署官方表格頁 <a href=\"https://www.bd.gov.hk/en/resources/forms/form_nbw.html\" target=\"_blank\" rel=\"noopener noreferrer\">新建築及 A&amp;A 表格 ↗</a>、<a href=\"https://www.bd.gov.hk/en/resources/forms/form_regp.html\" target=\"_blank\" rel=\"noopener noreferrer\">專業人士註冊表格 ↗</a> 及 <a href=\"https://www.bd.gov.hk/en/resources/forms/form_regc.html\" target=\"_blank\" rel=\"noopener noreferrer\">承建商註冊表格 ↗</a> 核對。",
      ref: "nbwForms"
    },

    boCrossMap: {
      heading: "雙向對照：Cap. 123A 規例 ↔ 《建築物條例》（Cap. 123）主條文",
      columns: ["工程階段／主題", "《建築物條例》（BO）主條文", "Cap. 123A 執行細則（點擊開條文視窗）"],
      rows: [
        ["專業人士註冊", "BO §3（4 本名冊、5 年保留、2 年復名）", "第 3 條（資格同本地經驗）、第 4 條（BA1 同面試）、第 42 條（收費）、第 45 條（BA24 14 日內報改營業地址）。"],
        ["承建商註冊", "BO §8、§8A、§8B、§8C、§8D、§8E、§8F（RGBC／RSC 名冊、3 年續期、BA27 報刪高級人員）", "第 4A 條（董事同 TD／AS 證明及面試）、第 42 條（基本及加代表收費）、第 45 條（RGBC／RSC／RMWC 均須 14 日內報改營業地址）。"],
        ["專業團隊委任同替換", "BO §4（委任 AP／RSE／RGE 同病假暫代）", "第 5 條（書面利益披露）、第 19 條（遞圖離任 7 日）、第 22 條（換人同自動停工）、第 23 條（BA4／BA21）。"],
        ["承建商委任同替換", "BO §9（委任 RGBC／RSC／RMWC 同持續監督）", "第 20(1) 條（開工前 ≥7 日交 BA10，經 ESH 按 ADM-17 可縮至 1 日）、第 22 條（自動停工）、第 24 條＋第 38 條（BA11 7+7 日）。"],
        ["入則同批圖時限", "BO §14(1)(a)、§15、§16、§17", "第 8–15 條（訂明圖則、Reg. 12 簽圖權責、比例同著色）、第 18 條（BA6）、第 18A 條（BA5）、第 29–30 條（60／30 日及 ADM-19 快速通道）。"],
        ["開工同意同地盤監工", "BO §14(1)(b)、§14A、§15、§39A", "第 20(2) 條同第 20(3) 條（TCP ≥7 日）、第 31–33 條（BA8/8A 28 日）、第 36–41 條（定期 vs 持續監督、電子或紙本備存、留紀錄 ≥12 個月）。"],
        ["停工復工同緊急工程", "BO §19（緊急工程）、BO §20（停工 3 個月）", "第 28 條（受聘後 48 小時交 BA7 確認接手）、第 34 條（BA9 恢復同意批註）。"],
        ["完工、供水同入伙", "BO §21（OP／TOP、14／60 日、供水同表現檢討）", "第 25 條（7/7/14 日完工鏈同拆樓 BA14A/B）、第 25A 條（供水證 WSD 10 日）、第 26 條（街道限 RGBC/RSC 用 BA14）、第 39 條（$2,420 巡查費）、第 46 條（竣工新圖）。"],
        ["改用途同小型工程分界", "BO §14AA（小型工程）、BO §25（改用途）", "第 47 條（BA15 附 1:500 區劃圖）、第 48 條（Cap. 123A 唔適用於簡化小型工程，改歸 Cap. 123N）。"]
      ],
      note: "上面所有 BO 條號同 Cap. 123A 規例都可以喺上面目錄或者各個小節直接撳開彈窗對照睇。",
      ref: "admin"
    },

    extraTitle: "Cap. 123A 面試最常追問",
    extras: [
      ["點解成日將「BA5、BA6、BA8、BA10、BA14」串埋一齊講？各自對應邊條？", "委任團隊用 BA4（第 23 條）；入則批圖用 BA5（第 18A 條及第 29 條），如屬 A&A 或修葺再睇第 18 條嘅 BA6 結構穩定性證明；批圖後用 BA8 申請開工同意（第 31–32 條）；落場開工前用 BA10 通知（第 20 條）；完工則按第 25–26 條分別揀 BA12、BA13、BA14／BA14A–C。"],
      ["AP 可唔可以自己簽晒成間細屋嘅結構同地基圖則（唔請 RSE）？", "必須先核對第 12(4) 條全部五項門檻（≤10 米高、≤6 米跨度、唔用預應力／長懸臂構件、用擴展基腳直接落地承托、唔改動無害以外嘅現有結構）。即使五項全過，第 12(3) 條都只讓 AP 簽指定建築結構文件；凡觸及第 12(5) 條指定岩土工程（如 APP-25、APP-56、APP-141、APP-18／附表地區地工文件），仍須 RGE 簽署。"],
      ["AP／RSE／RGE 嘅「定期監督」同承建商嘅「持續監督」喺法例點分？", "第 37 條要求 AP、RSE、RGE 定期監督及檢查，核對工程大致符合批准圖、法例及監工計劃書；第 41 條則要求註冊承建商施工期間持續監督，確保嚴格按照批准圖及 SP 進行，並委任 TCP 同於最終階段完工後保留監工紀錄最少 12 個月。"],
      ["攞咗 BA5 批圖同 BA8 開工紙之後，過幾個月先交 BA10 開工得唔得？會唔會過期？", "先按 BO §20 核對開工同意是否仲有效：批同意後 3 個月內無開工或停工滿 3 個月即失效，須用 BA9（第 34 條）附原同意書申請恢復批註。另留意批圖超過 2 年先申請開工同意，會觸發 BO §16(3)(d) 覆核新例；實際開工前仍須交妥第 20 條嘅 BA10 同 SP／TCP 申報。"],
      ["地盤做緊樓宇工程期間，RSE 或者承建商突然辭職唔做，現場要點做？", "按第 22(2) 條立即停止原受委任人負責嗰部分工程（包括相關開挖或支撐後續風險保護），直至委任合資格接手人、按第 22(1) 條 7 日內通知 BA 及交妥 BA4／BA10 承諾。卸任承建商須於 7 日內按第 24 條交 BA11 畀 AP，AP 收到後 7 日內按第 38 條轉交 BD。"],
      ["做小型工程或改寫字樓地址，使唔使跟 Cap. 123A 交表？", "按 BO §14AA 簡化規定展開嘅小型工程，第 48 條訂明整套 Cap. 123A 唔適用，成套程序改歸 Cap. 123N（例如交 MW01–MW05）。但若註冊承建商（包括 RGBC、RSC 同 RMWC）或專業人士更改營業地址，第 45 條規定一律要喺 14 日內交 BA24 通知屋宇署。"]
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
