// Clean cross-section SVG diagrams for Cap. 123N (L.N. 60 of 2020)
// Exempted Work (Schedule 2) vs Minor Work (Schedule 1) vs Full Approval (BO §14) limits.
(() => {
  const arrowDefs = `<defs>
    <marker id="ubw-arr-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1L10 5L0 9z" fill="#15803d"/></marker>
    <marker id="ubw-arr-a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1L10 5L0 9z" fill="#b45309"/></marker>
    <marker id="ubw-arr-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1L10 5L0 9z" fill="#b91c1c"/></marker>
    <marker id="ubw-arr-d" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1L10 5L0 9z" fill="#334155"/></marker>
  </defs>`;

  globalThis.commonUbwDiagrams = [
    {
      id: "ac",
      codes: ["A/C(e)", "A/C(a)"],
      code: "A/C(e)・A/C(a)",
      title: "冷氣機支架尺寸／高度分界圖",
      caption: "共通紅線：唔可以伸出街道／公用部分（#13 豁免），唔可以加重懸臂板荷載。拆除舊架：≤ 750 mm 行 3.26（III 級）；> 750 mm 行 2.31(a)（II 級）。",
      svg: `<svg viewBox="0 0 420 265" role="img" aria-label="冷氣機支架豁免與小型工程尺寸分界圖" xmlns="http://www.w3.org/2000/svg">
        ${arrowDefs}
        <!-- Background bands above/below 3m -->
        <rect x="64" y="20" width="146" height="106" fill="#fef3c7" opacity="0.65"/>
        <rect x="210" y="20" width="60" height="106" fill="#fde68a" opacity="0.65"/>
        <rect x="270" y="20" width="134" height="106" fill="#fee2e2" opacity="0.6"/>
        <rect x="64" y="126" width="146" height="96" fill="#dcfce7" opacity="0.7"/>
        <rect x="210" y="126" width="60" height="96" fill="#fde68a" opacity="0.65"/>
        <rect x="270" y="126" width="134" height="96" fill="#fee2e2" opacity="0.6"/>

        <!-- External wall & Ground/Roof -->
        <rect x="28" y="16" width="36" height="214" fill="#475569"/>
        <text x="46" y="124" fill="#f8fafc" font-size="11" font-weight="700" text-anchor="middle" transform="rotate(-90 46 124)">外牆 External Wall</text>
        <line x1="16" y1="222" x2="404" y2="222" stroke="#1e293b" stroke-width="2.5"/>
        <text x="200" y="238" fill="#1e293b" font-size="11" font-weight="700" text-anchor="middle">地面 / 毗鄰屋頂 Ground / Roof</text>

        <!-- Vertical boundary lines: 600mm, 750mm -->
        <line x1="210" y1="18" x2="210" y2="222" stroke="#15803d" stroke-width="1.8" stroke-dasharray="5 3"/>
        <line x1="270" y1="18" x2="270" y2="222" stroke="#b91c1c" stroke-width="1.8" stroke-dasharray="5 3"/>
        <!-- Horizontal boundary line: 3m -->
        <line x1="64" y1="126" x2="404" y2="126" stroke="#334155" stroke-width="1.5" stroke-dasharray="4 4"/>
        <text x="398" y="121" fill="#334155" font-size="10.5" font-weight="700" text-anchor="end">離地 / 屋頂 3 m</text>

        <!-- A/C box icon (exempt zone) -->
        <rect x="74" y="148" width="66" height="36" rx="3" fill="#ffffff" stroke="#15803d" stroke-width="2"/>
        <circle cx="94" cy="166" r="10" fill="none" stroke="#15803d" stroke-width="1.5"/>
        <line x1="64" y1="184" x2="146" y2="184" stroke="#15803d" stroke-width="2.5"/>
        <line x1="64" y1="202" x2="112" y2="184" stroke="#15803d" stroke-width="2"/>

        <!-- Labels inside zones -->
        <text x="137" y="48" fill="#92400e" font-size="11" font-weight="700" text-anchor="middle">3.27（III 級）≤ 100 kg</text>
        <text x="137" y="67" fill="#92400e" font-size="11" font-weight="700" text-anchor="middle">2.49（II 級）≤ 150 kg</text>
        <text x="137" y="88" fill="#78350f" font-size="10" text-anchor="middle">伸出 ≤ 600 mm・高 &gt; 3 m</text>

        <text x="137" y="141" fill="#166534" font-size="11.5" font-weight="700" text-anchor="middle">豁免 #13</text>
        <text x="137" y="201" fill="#166534" font-size="10" text-anchor="middle">≤ 600 mm・≤ 3 m</text>
        <text x="137" y="215" fill="#166534" font-size="10" text-anchor="middle">≤ 100 kg・唔出街</text>

        <text x="240" y="96" fill="#92400e" font-size="11" font-weight="700" text-anchor="middle">1.28</text>
        <text x="240" y="112" fill="#92400e" font-size="9.5" text-anchor="middle">I 級</text>
        <text x="240" y="160" fill="#78350f" font-size="9.5" text-anchor="middle">600–</text>
        <text x="240" y="173" fill="#78350f" font-size="9.5" text-anchor="middle">750 mm</text>

        <text x="337" y="70" fill="#991b1b" font-size="11.5" font-weight="700" text-anchor="middle">新裝 BO §14</text>
        <text x="337" y="88" fill="#991b1b" font-size="10.5" text-anchor="middle">要正式批圖</text>
        <text x="337" y="162" fill="#991b1b" font-size="10" text-anchor="middle">伸出 &gt; 750 mm</text>
        <text x="337" y="179" fill="#991b1b" font-size="9.5" text-anchor="middle">拆舊架：2.31(a)</text>

        <!-- Dimension arrows at bottom -->
        <line x1="66" y1="252" x2="208" y2="252" stroke="#15803d" stroke-width="1.5" marker-start="url(#ubw-arr-g)" marker-end="url(#ubw-arr-g)"/>
        <text x="137" y="262" fill="#15803d" font-size="10" font-weight="700" text-anchor="middle">600 mm</text>
        <line x1="212" y1="252" x2="268" y2="252" stroke="#b45309" stroke-width="1.5" marker-start="url(#ubw-arr-a)" marker-end="url(#ubw-arr-a)"/>
        <text x="240" y="262" fill="#b45309" font-size="10" font-weight="700" text-anchor="middle">750</text>
        <line x1="272" y1="252" x2="398" y2="252" stroke="#b91c1c" stroke-width="1.5" marker-end="url(#ubw-arr-r)"/>
        <text x="335" y="262" fill="#b91c1c" font-size="10" font-weight="700" text-anchor="middle">&gt; 750 mm</text>
      </svg>`
    },
    {
      id: "canopy",
      codes: ["PC(e)", "PC(a)", "PC(r)"],
      code: "PC(e)・PC(r)",
      title: "非混凝土簷篷 & 伸縮簷篷分界圖",
      caption: "所有石屎實心簷篷 PC(s) 絕不可豁免。非混凝土固定簷篷拆除：≤ 750 mm 行 3.26／3.25，> 750 mm 行 2.31(a)。伸縮篷拆除：3.43（無尺寸上限）。",
      svg: `<svg viewBox="0 0 420 272" role="img" aria-label="非混凝土簷篷與伸縮簷篷尺寸分界圖" xmlns="http://www.w3.org/2000/svg">
        ${arrowDefs}
        <!-- Wall & ground -->
        <rect x="28" y="14" width="34" height="218" fill="#475569"/>
        <text x="45" y="122" fill="#f8fafc" font-size="11" font-weight="700" text-anchor="middle" transform="rotate(-90 45 122)">外牆 External Wall</text>
        <line x1="16" y1="228" x2="404" y2="228" stroke="#1e293b" stroke-width="2.5"/>
        <text x="220" y="244" fill="#1e293b" font-size="10.5" font-weight="700" text-anchor="middle">地面 / 屋頂（非懸臂板）</text>

        <!-- Upper: Retractable awning (2.43) -->
        <rect x="62" y="20" width="336" height="84" rx="6" fill="#fffbeb" stroke="#f59e0b" stroke-width="1.2" stroke-dasharray="4 3"/>
        <text x="72" y="37" fill="#92400e" font-size="11" font-weight="700">伸縮活動簷篷 PC(r) — 第 II 級 2.43（最高 ≤ 5.5 m）</text>
        <line x1="62" y1="54" x2="128" y2="54" stroke="#15803d" stroke-width="4"/>
        <text x="95" y="69" fill="#166534" font-size="9.5" font-weight="700" text-anchor="middle">收合 ≤ 500 mm</text>
        <path d="M62 56 L296 82" stroke="#b45309" stroke-width="3.2" stroke-linecap="round"/>
        <line x1="62" y1="90" x2="296" y2="90" stroke="#b45309" stroke-width="1.4" marker-start="url(#ubw-arr-a)" marker-end="url(#ubw-arr-a)"/>
        <text x="179" y="100" fill="#92400e" font-size="9.5" font-weight="700" text-anchor="middle">展開：屋頂上 ≤ 2 m ／ 其他 ≤ 2.5 m</text>
        <line x1="296" y1="50" x2="296" y2="100" stroke="#b91c1c" stroke-width="1.5" stroke-dasharray="4 3"/>
        <text x="348" y="68" fill="#991b1b" font-size="10.5" font-weight="700" text-anchor="middle">超限 BO §14</text>
        <text x="348" y="83" fill="#991b1b" font-size="9.5" text-anchor="middle">拆舊：3.43 (III)</text>

        <!-- Lower: Fixed non-concrete canopy -->
        <rect x="62" y="118" width="90" height="110" fill="#dcfce7" opacity="0.72"/>
        <rect x="152" y="118" width="144" height="110" fill="#fef3c7" opacity="0.7"/>
        <rect x="296" y="118" width="102" height="110" fill="#fee2e2" opacity="0.62"/>

        <path d="M62 152 L152 162" stroke="#15803d" stroke-width="3.5" stroke-linecap="round"/>
        <line x1="152" y1="118" x2="152" y2="228" stroke="#15803d" stroke-width="1.8" stroke-dasharray="4 3"/>
        <line x1="296" y1="118" x2="296" y2="228" stroke="#b91c1c" stroke-width="1.8" stroke-dasharray="4 3"/>
        <line x1="62" y1="146" x2="398" y2="146" stroke="#334155" stroke-width="1.2" stroke-dasharray="3 4"/>
        <text x="394" y="141" fill="#334155" font-size="9.5" font-weight="700" text-anchor="end">離地 3 m</text>

        <text x="107" y="136" fill="#92400e" font-size="10" font-weight="700" text-anchor="middle">3.25 (&gt;3m)</text>
        <text x="107" y="185" fill="#166534" font-size="11" font-weight="700" text-anchor="middle">豁免 #14</text>
        <text x="107" y="201" fill="#166534" font-size="9.5" text-anchor="middle">≤ 500 mm</text>
        <text x="107" y="214" fill="#166534" font-size="9.5" text-anchor="middle">≤ 3 m・唔出街</text>

        <text x="224" y="170" fill="#92400e" font-size="11" font-weight="700" text-anchor="middle">1.27（I 級）</text>
        <text x="224" y="186" fill="#78350f" font-size="9.5" text-anchor="middle">限建築物入口上方</text>
        <text x="224" y="200" fill="#78350f" font-size="9.5" text-anchor="middle">伸出 ≤ 2 m</text>
        <text x="224" y="216" fill="#78350f" font-size="9.2" text-anchor="middle">拆：3.26 (≤750) / 2.31(a)</text>

        <text x="347" y="178" fill="#991b1b" font-size="11" font-weight="700" text-anchor="middle">BO §14</text>
        <text x="347" y="194" fill="#991b1b" font-size="9.5" text-anchor="middle">&gt; 2 m 要批圖</text>
        <text x="347" y="210" fill="#991b1b" font-size="9" text-anchor="middle">非入口 &gt; 500 亦要</text>

        <line x1="64" y1="258" x2="150" y2="258" stroke="#15803d" stroke-width="1.5" marker-start="url(#ubw-arr-g)" marker-end="url(#ubw-arr-g)"/>
        <text x="107" y="269" fill="#15803d" font-size="9.5" font-weight="700" text-anchor="middle">500 mm</text>
        <line x1="154" y1="258" x2="294" y2="258" stroke="#b45309" stroke-width="1.5" marker-start="url(#ubw-arr-a)" marker-end="url(#ubw-arr-a)"/>
        <text x="224" y="269" fill="#b45309" font-size="9.5" font-weight="700" text-anchor="middle">2 m（入口）</text>
        <line x1="298" y1="258" x2="396" y2="258" stroke="#b91c1c" stroke-width="1.5" marker-end="url(#ubw-arr-r)"/>
        <text x="347" y="269" fill="#b91c1c" font-size="9.5" font-weight="700" text-anchor="middle">&gt; 2 m</text>
      </svg>`
    },
    {
      id: "racks",
      codes: ["DR", "FR"],
      code: "DR・FR",
      title: "晾衣架 DR & 外牆花架 FR 對比圖",
      caption: "兩者最易撈亂：晾衣架豁免伸出上限係 750 mm（#15），而花架／種植物金屬支架只得 300 mm（#26，連植物 ≤ 100 kg/m²）。",
      svg: `<svg viewBox="0 0 420 236" role="img" aria-label="晾衣架與外牆花架豁免尺寸對比圖" xmlns="http://www.w3.org/2000/svg">
        ${arrowDefs}
        <!-- Left panel: Drying rack -->
        <rect x="8" y="8" width="198" height="220" rx="8" fill="#f8fbf9" stroke="#cbd9d1"/>
        <text x="107" y="27" fill="#102820" font-size="11.5" font-weight="700" text-anchor="middle">晾衣架 DR</text>
        <rect x="20" y="38" width="16" height="148" fill="#475569"/>
        <line x1="16" y1="186" x2="196" y2="186" stroke="#1e293b" stroke-width="2"/>
        <rect x="36" y="42" width="102" height="72" fill="#fef3c7" opacity="0.72"/>
        <rect x="138" y="42" width="56" height="144" fill="#fee2e2" opacity="0.62"/>
        <rect x="36" y="114" width="102" height="72" fill="#dcfce7" opacity="0.75"/>
        <line x1="36" y1="114" x2="194" y2="114" stroke="#334155" stroke-width="1.2" stroke-dasharray="3 3"/>
        <text x="190" y="110" fill="#334155" font-size="9" text-anchor="end">3 m</text>
        <line x1="36" y1="142" x2="128" y2="142" stroke="#15803d" stroke-width="2.5"/>
        <line x1="68" y1="142" x2="68" y2="152" stroke="#15803d" stroke-width="1.5"/>
        <line x1="100" y1="142" x2="100" y2="152" stroke="#15803d" stroke-width="1.5"/>
        <text x="87" y="72" fill="#92400e" font-size="10.5" font-weight="700" text-anchor="middle">3.29 (III 級)</text>
        <text x="87" y="88" fill="#78350f" font-size="9.5" text-anchor="middle">&gt; 3 m・≤ 750</text>
        <text x="87" y="166" fill="#166534" font-size="10.5" font-weight="700" text-anchor="middle">豁免 #15</text>
        <text x="87" y="180" fill="#166534" font-size="9" text-anchor="middle">≤ 750・≤ 3 m</text>
        <text x="166" y="148" fill="#991b1b" font-size="9.5" font-weight="700" text-anchor="middle">新裝</text>
        <text x="166" y="161" fill="#991b1b" font-size="9" text-anchor="middle">&gt; 750</text>
        <text x="166" y="174" fill="#991b1b" font-size="8.5" text-anchor="middle">BO §14</text>
        <line x1="38" y1="200" x2="136" y2="200" stroke="#15803d" stroke-width="1.4" marker-start="url(#ubw-arr-g)" marker-end="url(#ubw-arr-g)"/>
        <text x="87" y="212" fill="#15803d" font-size="9.5" font-weight="700" text-anchor="middle">≤ 750 mm</text>
        <text x="107" y="224" fill="#475569" font-size="8.8" text-anchor="middle">純拆任何尺寸：3.30 (III 級)</text>

        <!-- Right panel: Flower rack -->
        <rect x="214" y="8" width="198" height="220" rx="8" fill="#f8fbf9" stroke="#cbd9d1"/>
        <text x="313" y="27" fill="#102820" font-size="11.5" font-weight="700" text-anchor="middle">外牆花架 FR</text>
        <rect x="226" y="38" width="16" height="148" fill="#475569"/>
        <line x1="222" y1="186" x2="402" y2="186" stroke="#1e293b" stroke-width="2"/>
        <rect x="242" y="42" width="60" height="72" fill="#fee2e2" opacity="0.58"/>
        <rect x="302" y="42" width="98" height="144" fill="#fee2e2" opacity="0.58"/>
        <rect x="242" y="114" width="60" height="72" fill="#dcfce7" opacity="0.78"/>
        <line x1="242" y1="114" x2="400" y2="114" stroke="#334155" stroke-width="1.2" stroke-dasharray="3 3"/>
        <text x="396" y="110" fill="#334155" font-size="9" text-anchor="end">3 m</text>
        <rect x="244" y="140" width="46" height="18" rx="2" fill="#ffffff" stroke="#15803d" stroke-width="1.8"/>
        <circle cx="258" cy="134" r="6" fill="#22c55e" opacity="0.75"/>
        <circle cx="274" cy="132" r="7" fill="#16a34a" opacity="0.75"/>
        <text x="272" y="170" fill="#166534" font-size="10" font-weight="700" text-anchor="middle">豁免 #26</text>
        <text x="272" y="182" fill="#166534" font-size="8.5" text-anchor="middle">≤100kg/m²</text>
        <text x="351" y="96" fill="#991b1b" font-size="10" font-weight="700" text-anchor="middle">超限新裝</text>
        <text x="351" y="110" fill="#991b1b" font-size="9" text-anchor="middle">無通用 MW 項</text>
        <text x="351" y="124" fill="#991b1b" font-size="9" text-anchor="middle">多須 BO §14</text>
        <text x="351" y="156" fill="#92400e" font-size="9" font-weight="700" text-anchor="middle">拆除舊架：</text>
        <text x="351" y="170" fill="#92400e" font-size="8.8" text-anchor="middle">≤750 → 3.26 (III)</text>
        <text x="351" y="182" fill="#92400e" font-size="8.8" text-anchor="middle">&gt;750 → 2.31(a) (II)</text>
        <line x1="244" y1="200" x2="300" y2="200" stroke="#15803d" stroke-width="1.4" marker-start="url(#ubw-arr-g)" marker-end="url(#ubw-arr-g)"/>
        <text x="272" y="212" fill="#15803d" font-size="9.5" font-weight="700" text-anchor="middle">≤ 300 mm</text>
        <text x="313" y="224" fill="#475569" font-size="8.8" text-anchor="middle">唔得出街／唔加重懸臂板</text>
      </svg>`
    },
    {
      id: "signboard",
      codes: ["SF(B/H)"],
      code: "SF(B/H)",
      title: "招牌／輕質燈箱伸出與高度分界圖",
      caption: "由下而上按離地高度排列。靠牆招牌 3.17（III 級）面積上限 ≤ 5 m²、離地 ≤ 6 m；拆除伸出式招牌 2.24（II 級）面積上限 ≤ 20 m²；純換布／膠面（#30）豁免。",
      svg: `<svg viewBox="0 0 460 248" role="img" aria-label="招牌與燈箱豁免及小型工程伸出與高度分界圖" xmlns="http://www.w3.org/2000/svg">
        ${arrowDefs}
        <!-- Height bands -->
        <rect x="54" y="18" width="390" height="58" fill="#fef9c3" opacity="0.28"/>
        <rect x="54" y="76" width="390" height="54" fill="#fef3c7" opacity="0.32"/>
        <rect x="54" y="130" width="390" height="78" fill="#dcfce7" opacity="0.32"/>

        <!-- External wall -->
        <rect x="26" y="18" width="28" height="190" fill="#475569"/>
        <text x="40" y="114" fill="#f8fafc" font-size="10.5" font-weight="700" text-anchor="middle" transform="rotate(-90 40 114)">外牆 External Wall</text>

        <!-- Dashed height reference lines -->
        <line x1="54" y1="76" x2="444" y2="76" stroke="#b45309" stroke-width="1.3" stroke-dasharray="5 3"/>
        <text x="442" y="72" fill="#92400e" font-size="9.5" font-weight="700" text-anchor="end">離地 6 m 上限線</text>
        <line x1="54" y1="130" x2="444" y2="130" stroke="#15803d" stroke-width="1.3" stroke-dasharray="5 3"/>
        <text x="442" y="126" fill="#166534" font-size="9.5" font-weight="700" text-anchor="end">離地 3 m 上限線</text>

        <!-- Top band (> 6m allowed): 2.18 (Class II, <= 4.2m) -->
        <text x="62" y="30" fill="#92400e" font-size="9.2" font-weight="700">高過 6 m 亦適用（無高度上限）</text>
        <rect x="54" y="36" width="256" height="28" rx="3" fill="#fde68a" stroke="#b45309" stroke-width="1.8"/>
        <text x="182" y="54" fill="#78350f" font-size="9.8" font-weight="700" text-anchor="middle">2.18（II 級）：≤ 4.2 m（≤ 10 m²・厚 ≤ 600）</text>
        <rect x="316" y="36" width="122" height="28" rx="3" fill="#fee2e2" stroke="#b91c1c" stroke-width="1.8"/>
        <text x="377" y="54" fill="#991b1b" font-size="9.8" font-weight="700" text-anchor="middle">&gt; 4.2 m → BO §14</text>

        <!-- Middle band (<= 6m): 3.16 (Class III, <= 1m) -->
        <rect x="54" y="90" width="126" height="28" rx="3" fill="#fef3c7" stroke="#b45309" stroke-width="1.8"/>
        <text x="117" y="108" fill="#92400e" font-size="9.8" font-weight="700" text-anchor="middle">3.16（III 級）≤ 1 m</text>
        <text x="190" y="101" fill="#92400e" font-size="9.8" font-weight="700">伸出式小型工程（III 級）</text>
        <text x="190" y="116" fill="#78350f" font-size="9.5">≤ 1 m²・厚 ≤ 300 mm・離地 ≤ 6 m</text>

        <!-- Bottom band (<= 3m): #11 removal (<= 600mm) above #10 erection (<= 150mm) -->
        <rect x="54" y="140" width="84" height="26" rx="3" fill="#dcfce7" stroke="#15803d" stroke-width="1.8" stroke-dasharray="4 2"/>
        <text x="148" y="157" fill="#166534" font-size="9.8" font-weight="700">豁免 #11 拆除：≤ 600 mm（≤ 1 m²・無 LED）</text>

        <rect x="54" y="174" width="38" height="26" rx="3" fill="#dcfce7" stroke="#15803d" stroke-width="1.8"/>
        <text x="102" y="191" fill="#166534" font-size="9.8" font-weight="700">豁免 #10 新裝：≤ 150 mm（≤ 1 m²・無 LED）</text>

        <!-- Ground line -->
        <line x1="16" y1="208" x2="444" y2="208" stroke="#1e293b" stroke-width="2.5"/>
        <text x="230" y="224" fill="#1e293b" font-size="10.2" font-weight="700" text-anchor="middle">地面 Ground Level（0 m）</text>
        <text x="230" y="240" fill="#475569" font-size="9.5" text-anchor="middle">（示意比例，非嚴格按比例尺；所有項目均不得加重懸臂板荷載）</text>
      </svg>`
    },
    {
      id: "single-storey",
      codes: ["FRS", "YS", "RTS", "UU"],
      code: "FRS・YS・RTS・UU",
      title: "單層違例構築物「拆除」分界圖",
      caption: "新裝／保留全部要正式批圖 BO §14。下面尺寸只限「拆除」單層、位於地面或非懸臂板上、非無梁板／預應力／轉移樑／擋土結構之違例構築物。",
      svg: `<svg viewBox="0 0 420 226" role="img" aria-label="單層違例構築物拆除第 III 與 II 級分界圖" xmlns="http://www.w3.org/2000/svg">
        ${arrowDefs}
        <!-- Slab -->
        <rect x="20" y="184" width="380" height="18" fill="#475569"/>
        <text x="210" y="197" fill="#f8fafc" font-size="10" font-weight="700" text-anchor="middle">地面 / 普通樓板（嚴禁懸臂板！）</text>

        <!-- Class II 2.39 outer box -->
        <rect x="44" y="42" width="234" height="142" fill="#fef3c7" stroke="#b45309" stroke-width="2.2" stroke-dasharray="6 3"/>
        <text x="161" y="61" fill="#92400e" font-size="11.5" font-weight="700" text-anchor="middle">2.39（II 級拆除）：高 ≤ 5 m・跨度 ≤ 6 m</text>

        <!-- Class III 3.32 inner box -->
        <rect x="44" y="102" width="174" height="82" fill="#fde68a" stroke="#b45309" stroke-width="2"/>
        <text x="131" y="132" fill="#78350f" font-size="11" font-weight="700" text-anchor="middle">3.32（III 級拆除）</text>
        <text x="131" y="149" fill="#78350f" font-size="10" text-anchor="middle">高 ≤ 2.5 m・跨度 ≤ 4.5 m</text>
        <text x="131" y="165" fill="#78350f" font-size="10" text-anchor="middle">有蓋面積 ≤ 20 m²</text>

        <!-- Red zone: > 5m or 2-storey UU -->
        <rect x="292" y="24" width="108" height="160" rx="4" fill="#fee2e2" stroke="#b91c1c" stroke-width="1.8" stroke-dasharray="4 3"/>
        <line x1="292" y1="104" x2="400" y2="104" stroke="#b91c1c" stroke-width="1.4" stroke-dasharray="3 3"/>
        <text x="346" y="66" fill="#991b1b" font-size="10.5" font-weight="700" text-anchor="middle">兩層高 / 僭建</text>
        <text x="346" y="82" fill="#991b1b" font-size="10.5" font-weight="700" text-anchor="middle">疊僭建 UU</text>
        <text x="346" y="132" fill="#991b1b" font-size="10" font-weight="700" text-anchor="middle">或 &gt; 5 m 高</text>
        <text x="346" y="148" fill="#991b1b" font-size="10" font-weight="700" text-anchor="middle">或 &gt; 6 m 跨</text>
        <text x="346" y="168" fill="#991b1b" font-size="9.5" text-anchor="middle">須 AP/RSE 批圖</text>

        <!-- Height arrow on left -->
        <line x1="30" y1="44" x2="30" y2="182" stroke="#b45309" stroke-width="1.5" marker-start="url(#ubw-arr-a)" marker-end="url(#ubw-arr-a)"/>
        <text x="20" y="114" fill="#92400e" font-size="9.5" font-weight="700" text-anchor="middle" transform="rotate(-90 20 114)">≤ 5 m</text>

        <!-- Span arrow at bottom -->
        <line x1="46" y1="214" x2="276" y2="214" stroke="#b45309" stroke-width="1.5" marker-start="url(#ubw-arr-a)" marker-end="url(#ubw-arr-a)"/>
        <text x="161" y="224" fill="#92400e" font-size="10" font-weight="700" text-anchor="middle">最大跨度 ≤ 6 m（III 級 ≤ 4.5 m）</text>
      </svg>`
    }
  ];
})();
