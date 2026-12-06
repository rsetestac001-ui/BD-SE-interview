// Visual SVG diagrams for BO principle windows and glossary definitions.
// Each catalog entry renders as a figure with caption, accessible SVG, and takeaway note.
function escapeDiagramText(value) {
  const entities = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  return String(value).replace(/[&<>"']/g, ch => entities[ch]);
}

const boDiagramCatalog = {
  frontagers: [
    {
      caption: "私家街道（Private Street）",
      ariaLabel: "A 面向私家街道，B 接駁私家街道，C 側邊緊貼私家街道。A、B、C 嘅業主都係臨街業主。D 只係喺附近，佢嘅業主唔算。",
      viewBox: "0 0 320 222",
      svg: `
        <rect width="320" height="222" rx="12" fill="#f1f5f4"/>
        <rect x="12" y="103" width="296" height="39" rx="6" fill="#344c5e"/>
        <path d="M54 75v28m106-28v28" fill="none" stroke="#217154" stroke-width="5"/>
        <g fill="#ddf1e7" stroke="#217154" stroke-width="2">
          <rect x="15" y="17" width="78" height="58" rx="7"/>
          <rect x="121" y="17" width="78" height="58" rx="7"/>
          <rect x="227" y="45" width="78" height="58" rx="7"/>
        </g>
        <rect x="227" y="157" width="78" height="52" rx="7" fill="#fff" stroke="#667980" stroke-width="2" stroke-dasharray="5 4"/>
        <g fill="#173328" text-anchor="middle" font-family="sans-serif" font-size="16">
          <text x="54" y="43" font-weight="700">A 大廈</text>
          <text x="54" y="64">面向</text>
          <text x="160" y="43" font-weight="700">B 大廈</text>
          <text x="160" y="64">接駁</text>
          <text x="266" y="71" font-weight="700">C 大廈</text>
          <text x="266" y="92">側邊貼住</text>
          <text x="160" y="129" fill="#fff" font-weight="700">私家街道</text>
          <text x="266" y="179" font-weight="700">D 大廈</text>
          <text x="266" y="199">只在附近</text>
        </g>`,
      note: "<strong>A、B、C 大廈業主都算。</strong> C 座就算正門喺另一條路，側邊貼住私家街道都可以算。D 座只係喺附近，佢嘅業主唔算。"
    },
    {
      caption: "屋苑通路（Access Road）",
      ariaLabel: "由屋苑入口沿通路入去，兩旁分支通往 A、B 座，路尾通往 C 座。呢條通路通往三座。",
      viewBox: "0 0 320 232",
      svg: `
        <rect width="320" height="232" rx="12" fill="#f1f5f4"/>
        <path d="M160 64v124M100 111h120" fill="none" stroke="#344c5e" stroke-width="22" stroke-linecap="round"/>
        <path d="M153 82l7-7 7 7m-53 23-6 6 6 6m92-12 6 6-6 6m-53 48 7-7 7 7" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
        <g fill="#ddf1e7" stroke="#217154" stroke-width="2">
          <rect x="18" y="88" width="81" height="46" rx="7"/>
          <rect x="221" y="88" width="81" height="46" rx="7"/>
          <rect x="119" y="18" width="82" height="46" rx="7"/>
        </g>
        <g fill="#173328" text-anchor="middle" font-family="sans-serif" font-size="16" font-weight="700">
          <text x="58" y="117">A 座</text>
          <text x="261" y="117">B 座</text>
          <text x="160" y="47">C 座</text>
          <text x="95" y="160">屋苑通路</text>
          <text x="160" y="213">屋苑入口</text>
        </g>`,
      note: "如果條路符合第 2(1) 條嘅「通路」定義，<strong>A、B、C 三座業主都算。</strong> 條路通到 C 座，C 座唔貼住入口嗰段路都算。"
    }
  ],

  "shoring-zones": [
    {
      caption: "第 18 條：臨時撐柱可以固定喺邊度？",
      ariaLabel: "B 樓夾喺街道同 A 地盤之間，C 樓喺右邊。撐柱可依法固定喺 B 樓及 A 或 B 擁有嘅土地，固定喺街道要先獲屋宇署容許，唔可以借力撐落無關嘅 C 樓或第三者土地。",
      viewBox: "0 0 360 246",
      svg: `
        <rect width="360" height="246" rx="12" fill="#f1f5f4"/>
        <rect x="12" y="12" width="150" height="42" rx="8" fill="#fef5de" stroke="#b7791f" stroke-width="1.8"/>
        <rect x="198" y="12" width="150" height="42" rx="8" fill="#fdeceb" stroke="#b83b36" stroke-width="1.8"/>
        <g text-anchor="middle" font-family="sans-serif" font-size="11.5">
          <text x="87" y="29" fill="#6b440c" font-weight="700">⚠ 街道 §18(3)</text>
          <text x="87" y="47" fill="#6b440c">須先獲屋宇署容許</text>
          <text x="273" y="29" fill="#7a1f1c" font-weight="700">✗ 第三者樓／地 §18(2)</text>
          <text x="273" y="47" fill="#7a1f1c">禁止固定撐柱</text>
        </g>
        <path d="M166 152h10v32h68v-32h104v38H166Z" fill="#ebe2d0"/>
        <path d="M84 152h92v32h68v-32h104" fill="none" stroke="#8a7356" stroke-width="2"/>
        <rect x="12" y="152" width="72" height="32" rx="5" fill="#344c5e"/>
        <text x="48" y="173" fill="#fff" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="700">街道</text>
        <rect x="92" y="66" width="74" height="86" rx="6" fill="#ddf1e7" stroke="#217154" stroke-width="2"/>
        <rect x="268" y="72" width="76" height="80" rx="6" fill="#fff" stroke="#667980" stroke-width="2" stroke-dasharray="5 4"/>
        <path d="M44 152 L92 96" stroke="#b7791f" stroke-width="5" stroke-linecap="round"/>
        <path d="M226 182 L166 96" stroke="#217154" stroke-width="5" stroke-linecap="round"/>
        <path d="M166 114 L268 114" stroke="#b83b36" stroke-width="4" stroke-dasharray="6 4"/>
        <circle cx="256" cy="114" r="10" fill="#fdeceb" stroke="#b83b36" stroke-width="1.8"/>
        <path d="M251 109l10 10m0-10l-10 10" stroke="#b83b36" stroke-width="2.2" stroke-linecap="round"/>
        <g text-anchor="middle" font-family="sans-serif" fill="#173328">
          <text x="129" y="100" font-size="14" font-weight="700">B 樓</text>
          <text x="129" y="120" font-size="11.5">受承托鄰樓</text>
          <text x="210" y="82" font-size="12.5" font-weight="700">A 地盤</text>
          <text x="210" y="100" font-size="11">開挖／拆樓</text>
          <text x="306" y="104" font-size="13.5" font-weight="700">C 樓</text>
          <text x="306" y="124" font-size="11">無關第三者</text>
        </g>
        <rect x="12" y="198" width="336" height="36" rx="8" fill="#ddf1e7" stroke="#217154" stroke-width="1.8"/>
        <text x="180" y="220" fill="#173328" text-anchor="middle" font-family="sans-serif" font-size="11.5" font-weight="700">✓ §18(1)：固定於 B 樓，或 A／B 擁有嘅非街道地</text>`,
      note: "<strong>第 18(1) 條唔授權波及無關第三者。</strong> 撐柱只可以固定喺受承托嘅 B 樓本身，或工程方 A／B 擁有人擁有嘅土地；伸入街道要先經屋宇署按第 (3) 款容許。"
    }
  ],

  "slope-registration": [
    {
      caption: "(a) 斜坡喺私家地界內（§27A(2D)(a)）",
      ariaLabel: "地界線包圍住屋苑同斜坡，兩者都喺私家地段內。發出危險斜坡修葺令後，釘斜坡所屬地段嘅契。",
      viewBox: "0 0 360 194",
      svg: `
        <rect width="360" height="194" rx="12" fill="#f1f5f4"/>
        <rect x="14" y="14" width="332" height="122" rx="10" fill="#fff" stroke="#217154" stroke-width="2" stroke-dasharray="6 4"/>
        <text x="180" y="33" fill="#217154" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="700">私家地段界線（業主擁有斜坡）</text>
        <rect x="28" y="48" width="102" height="72" rx="7" fill="#ddf1e7" stroke="#217154" stroke-width="2"/>
        <path d="M150 120 L150 74 L214 74 L326 120 Z" fill="#ebe2d0" stroke="#8a7356" stroke-width="2"/>
        <path d="M148 72 L156 72 L162 120 L148 120 Z" fill="#344c5e"/>
        <g text-anchor="middle" font-family="sans-serif" fill="#173328">
          <text x="79" y="78" font-size="13.5" font-weight="700">屋苑樓宇</text>
          <text x="79" y="99" font-size="11.5">地界之內</text>
          <text x="236" y="106" font-size="12.5" font-weight="700">危險斜坡／擋土牆</text>
        </g>
        <rect x="14" y="146" width="332" height="36" rx="8" fill="#ddf1e7" stroke="#217154" stroke-width="1.8"/>
        <text x="180" y="168" fill="#173328" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="700">✓ 釘契對象：斜坡所屬地段（§27A(2D)(a)）</text>`,
      note: "業主以<strong>斜坡擁有人</strong>身分收令，命令直接登記喺斜坡所屬私家地段或構築物嘅土地紀錄。"
    },
    {
      caption: "(b) 斜坡喺政府地，地契要屋苑保養（§27A(2D)(b)）",
      ariaLabel: "地界線分開左邊屋苑私家地同右邊政府地斜坡。因屋苑地契規定要保養政府斜坡，命令釘屋苑物業嘅契，唔係釘政府地。",
      viewBox: "0 0 360 198",
      svg: `
        <rect width="360" height="198" rx="12" fill="#f1f5f4"/>
        <line x1="176" y1="16" x2="176" y2="140" stroke="#344c5e" stroke-width="2.5" stroke-dasharray="6 4"/>
        <rect x="14" y="16" width="154" height="122" rx="9" fill="#fff" stroke="#217154" stroke-width="1.8"/>
        <rect x="184" y="16" width="162" height="122" rx="9" fill="#fff" stroke="#667980" stroke-width="1.8"/>
        <rect x="28" y="48" width="126" height="72" rx="7" fill="#ddf1e7" stroke="#217154" stroke-width="2"/>
        <path d="M200 120 L200 74 L256 74 L332 120 Z" fill="#ebe2d0" stroke="#8a7356" stroke-width="2"/>
        <path d="M138 64 Q176 38 214 68" fill="none" stroke="#b7791f" stroke-width="2.5"/>
        <path d="M208 69l8-1-2-8" fill="none" stroke="#b7791f" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
        <rect x="122" y="24" width="112" height="22" rx="6" fill="#fef5de" stroke="#b7791f" stroke-width="1.5"/>
        <g text-anchor="middle" font-family="sans-serif">
          <text x="178" y="39" fill="#6b440c" font-size="11" font-weight="700">地契寫明要保養</text>
          <text x="91" y="80" fill="#173328" font-size="13.5" font-weight="700">屋苑物業</text>
          <text x="91" y="100" fill="#173328" font-size="11.5">地契負保養責</text>
          <text x="268" y="106" fill="#173328" font-size="12.5" font-weight="700">政府地斜坡</text>
          <text x="268" y="132" fill="#48615b" font-size="11">地界之外</text>
        </g>
        <rect x="14" y="148" width="162" height="36" rx="8" fill="#ddf1e7" stroke="#217154" stroke-width="1.8"/>
        <rect x="184" y="148" width="162" height="36" rx="8" fill="#fdeceb" stroke="#b83b36" stroke-width="1.8"/>
        <g text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="700">
          <text x="95" y="170" fill="#173328">✓ 釘屋苑物業嘅契</text>
          <text x="265" y="170" fill="#7a1f1c">✗ 唔係釘政府地</text>
        </g>`,
      note: "斜坡唔喺地界內，屋宇署依然可向地契負保養義務一方發令，並<strong>釘承擔保養義務嘅屋苑契</strong>，等買家查冊知悉（亦可向完工日責任人追代辦費）。"
    }
  ],

  "connected-premises": [
    {
      caption: "大廈公用外牆連住個別單位（如 11C 晾衫架）",
      ariaLabel: "晾衫架裝喺大廈公用外牆，實物連住 11C 單位並由 11C 業主或住戶使用。命令送達及登記都針對 11C 業主，唔係法團。",
      viewBox: "0 0 360 206",
      svg: `
        <rect width="360" height="206" rx="12" fill="#f1f5f4"/>
        <text x="122" y="22" fill="#173328" text-anchor="middle" font-family="sans-serif" font-size="11.5" font-weight="700">公用外牆</text>
        <rect x="16" y="32" width="96" height="114" rx="7" fill="#ddf1e7" stroke="#217154" stroke-width="2"/>
        <rect x="112" y="28" width="20" height="120" rx="4" fill="#344c5e"/>
        <rect x="132" y="72" width="58" height="28" rx="5" fill="#fdeceb" stroke="#b83b36" stroke-width="2"/>
        <path d="M100 86h32" stroke="#217154" stroke-width="3" stroke-linecap="round"/>
        <rect x="200" y="32" width="146" height="114" rx="8" fill="#fff" stroke="#217154" stroke-width="1.8"/>
        <g font-family="sans-serif" fill="#173328" text-anchor="middle">
          <text x="64" y="74" font-size="14" font-weight="700">11C 單位</text>
          <text x="64" y="96" font-size="11.5">業主／住戶使用</text>
          <text x="161" y="90" fill="#7a1f1c" font-size="11.5" font-weight="700">晾衫架</text>
          <text x="273" y="56" font-size="12" font-weight="700">兩個條件齊備：</text>
          <text x="273" y="78" font-size="11.5">① 實物連住 11C</text>
          <text x="273" y="98" font-size="11.5">② 11C 佔用或使用</text>
          <text x="273" y="126" fill="#217154" font-size="12" font-weight="700">→ 送令 &amp; 釘 11C 契</text>
        </g>
        <rect x="14" y="156" width="332" height="36" rx="8" fill="#fdeceb" stroke="#b83b36" stroke-width="1.8"/>
        <text x="180" y="178" fill="#7a1f1c" text-anchor="middle" font-family="sans-serif" font-size="11.5" font-weight="700">✗ 唔因黐喺公用牆就送畀法團（個案 287-2023）</text>`,
      note: "按第 <strong>24(2A)、24AA(5)、24C(3)</strong> 條，邊個安裝唔係重點；只要<strong>連住該單位</strong>並<strong>由其佔用或使用</strong>，命令同釘契就對準該單位業主。"
    },
    {
      caption: "跨界伸出（平台伸到隔籬甲地上方）",
      ariaLabel: "違規平台伸出到甲地上方，但實物連住乙舖並由乙舖使用。命令同釘契都針對乙舖業主，唔睇下方甲地。",
      viewBox: "0 0 360 202",
      svg: `
        <rect width="360" height="202" rx="12" fill="#f1f5f4"/>
        <line x1="176" y1="16" x2="176" y2="146" stroke="#344c5e" stroke-width="2" stroke-dasharray="5 4"/>
        <rect x="16" y="102" width="152" height="40" rx="7" fill="#fff" stroke="#667980" stroke-width="2" stroke-dasharray="5 4"/>
        <rect x="184" y="34" width="160" height="108" rx="7" fill="#ddf1e7" stroke="#217154" stroke-width="2"/>
        <rect x="44" y="60" width="140" height="28" rx="5" fill="#fdeceb" stroke="#b83b36" stroke-width="2"/>
        <g text-anchor="middle" font-family="sans-serif">
          <text x="114" y="78" fill="#7a1f1c" font-size="11.5" font-weight="700">伸出平台（乙舖用）</text>
          <text x="92" y="126" fill="#48615b" font-size="12" font-weight="700">甲地（下方土地）</text>
          <text x="264" y="72" fill="#173328" font-size="13.5" font-weight="700">乙舖處所</text>
          <text x="264" y="94" fill="#173328" font-size="11.5">連住並使用平台</text>
          <text x="264" y="124" fill="#217154" font-size="12" font-weight="700">✓ 送令 &amp; 釘乙舖契</text>
        </g>
        <rect x="14" y="154" width="332" height="36" rx="8" fill="#fef5de" stroke="#b7791f" stroke-width="1.8"/>
        <text x="180" y="176" fill="#6b440c" text-anchor="middle" font-family="sans-serif" font-size="11.5" font-weight="700">就算平台由乙舖租客使用，收令對象仍係乙舖業主</text>`,
      note: "跨界伸建物連住相連處所並由其業主或佔用人使用時，法律直接將收令、釘契及完工日追費轉去<strong>相連處所業主</strong>（招牌除外，見第 24(2B) 條）。"
    }
  ],

  "street-apportionment": [
    {
      caption: "私家街道：兩條文一律按「臨街寬度」比例分攤",
      ariaLabel: "A 舖臨街闊 10 米分攤三分一，B 舖臨街闊 20 米分攤三分二。第 29(6)(a) 條同第 24(4B)(a) 條算法相同。",
      viewBox: "0 0 360 202",
      svg: `
        <rect width="360" height="202" rx="12" fill="#f1f5f4"/>
        <rect x="14" y="14" width="332" height="34" rx="6" fill="#344c5e"/>
        <text x="180" y="36" fill="#fff" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="700">私家街道（Private Street）</text>
        <rect x="14" y="62" width="106" height="76" rx="7" fill="#ddf1e7" stroke="#217154" stroke-width="2"/>
        <rect x="128" y="62" width="218" height="76" rx="7" fill="#ddf1e7" stroke="#217154" stroke-width="2"/>
        <path d="M14 55h106M128 55h218" stroke="#217154" stroke-width="3"/>
        <g text-anchor="middle" font-family="sans-serif" fill="#173328">
          <text x="67" y="86" font-size="13.5" font-weight="700">A 舖</text>
          <text x="67" y="106" font-size="11.5">臨街闊 10 m</text>
          <text x="67" y="126" fill="#217154" font-size="12" font-weight="700">負擔 1/3</text>
          <text x="237" y="86" font-size="13.5" font-weight="700">B 舖</text>
          <text x="237" y="106" font-size="11.5">臨街闊 20 m（兩倍）</text>
          <text x="237" y="126" fill="#217154" font-size="12" font-weight="700">負擔 2/3</text>
        </g>
        <rect x="14" y="150" width="332" height="38" rx="8" fill="#e2f1fb" stroke="#256fa1" stroke-width="1.8"/>
        <text x="180" y="173" fill="#134263" text-anchor="middle" font-family="sans-serif" font-size="11.5" font-weight="700">§29(6)(a) 修路 ＝ §24(4B)(a) 拆建：同按臨街闊度</text>`,
      note: "私家街道無論係屋宇署按第 <strong>29 條</strong>代鋪修路，定按第 <strong>24 條</strong>代拆違規街道工程，都係按各物業<strong>臨街寬度比例</strong>拆數。"
    },
    {
      caption: "通路（Access Road）：留意 §29(6)(b) 同 §24(4B)(b) 分別",
      ariaLabel: "通路通往面積分別為 100、200、300 平方米嘅 A、B、C 三幅地段。第 29(6)(b) 條修路費按地段面積 1 比 2 比 3 分攤，但第 24(4B)(b) 條違建代拆費由各業主 1 比 1 比 1 平均分。",
      viewBox: "0 0 360 226",
      svg: `
        <rect width="360" height="226" rx="12" fill="#f1f5f4"/>
        <path d="M16 42h328" fill="none" stroke="#344c5e" stroke-width="24" stroke-linecap="round"/>
        <text x="180" y="47" fill="#fff" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="700">屋苑通路（通往 A、B、C 地段）</text>
        <g fill="#ddf1e7" stroke="#217154" stroke-width="2">
          <rect x="14" y="72" width="78" height="58" rx="7"/>
          <rect x="102" y="72" width="106" height="58" rx="7"/>
          <rect x="218" y="72" width="128" height="58" rx="7"/>
        </g>
        <g text-anchor="middle" font-family="sans-serif" fill="#173328">
          <text x="53" y="96" font-size="13" font-weight="700">A 地段</text>
          <text x="53" y="116" font-size="11.5">100 m²</text>
          <text x="155" y="96" font-size="13" font-weight="700">B 地段</text>
          <text x="155" y="116" font-size="11.5">200 m²</text>
          <text x="282" y="96" font-size="13" font-weight="700">C 地段</text>
          <text x="282" y="116" font-size="11.5">300 m²</text>
        </g>
        <rect x="14" y="142" width="332" height="32" rx="8" fill="#e2f1fb" stroke="#256fa1" stroke-width="1.8"/>
        <rect x="14" y="180" width="332" height="32" rx="8" fill="#fef5de" stroke="#b7791f" stroke-width="1.8"/>
        <g text-anchor="middle" font-family="sans-serif" font-size="11.5" font-weight="700">
          <text x="180" y="162" fill="#134263">§29(6)(b) 修路保養：按地段面積比例 → 1 : 2 : 3</text>
          <text x="180" y="200" fill="#6b440c">§24(4B)(b) 違建代拆：各業主平均分 → 1 : 1 : 1</text>
        </g>`,
      note: "<strong>面試常考分別：</strong> 同一條通路，第 <strong>29(6)(b)</strong> 條修路保養費跟<strong>地段面積比例</strong>；第 <strong>24(4B)(b)</strong> 條違規街道工程代拆費則由各臨街業主<strong>平均分攤</strong>。"
    }
  ],

  "stop-work-hazards": [
    {
      caption: "(i) 施工直接引致鄰樓／土地倒塌（§23(1)(b)(i)）",
      ariaLabel: "地盤深挖直接挖走鄰樓地基承托泥土，令鄰樓直接面臨倒塌風險，無須等真係倒塌即可發停工令。",
      viewBox: "0 0 360 164",
      svg: `
        <rect width="360" height="164" rx="12" fill="#f1f5f4"/>
        <path d="M16 98h114v46h90V98h16v52H16Z" fill="#ebe2d0"/>
        <path d="M16 98h114v46h90V98h16" fill="none" stroke="#8a7356" stroke-width="2"/>
        <rect x="26" y="26" width="82" height="72" rx="6" fill="#fff" stroke="#344c5e" stroke-width="2"/>
        <rect x="36" y="98" width="62" height="12" fill="#344c5e"/>
        <path d="M98 106 Q128 118 130 144" fill="none" stroke="#b83b36" stroke-width="3" stroke-dasharray="5 3"/>
        <rect x="234" y="24" width="112" height="116" rx="8" fill="#fdeceb" stroke="#b83b36" stroke-width="1.8"/>
        <g text-anchor="middle" font-family="sans-serif">
          <text x="67" y="56" fill="#173328" font-size="13.5" font-weight="700">鄰樓</text>
          <text x="67" y="76" fill="#48615b" font-size="11">地基失承托</text>
          <text x="175" y="84" fill="#173328" font-size="12.5" font-weight="700">深挖地盤</text>
          <text x="175" y="132" fill="#7a1f1c" font-size="11" font-weight="700">挖走泥土</text>
          <text x="290" y="54" fill="#7a1f1c" font-size="12" font-weight="700">直接引致倒塌</text>
          <text x="290" y="78" fill="#7a1f1c" font-size="11">地基直接失穩</text>
          <text x="290" y="98" fill="#7a1f1c" font-size="11">相當可能坍塌</text>
          <text x="290" y="122" fill="#7a1f1c" font-size="11" font-weight="700">→ 可發停工令</text>
        </g>`,
      note: "唔使等到鄰樓真係倒塌；只要施工<strong>會或相當可能直接導致</strong>鄰樓、街道或土地整體／局部坍塌，屋宇署即可停工。"
    },
    {
      caption: "(ii) 先令鄰樓變危險 → 繼而相當可能倒塌（§23(1)(b)(ii)）",
      ariaLabel: "地盤抽地下水令鄰樓不均勻沉降同結構開裂，先令鄰樓變得危險，繼而相當可能倒塌。",
      viewBox: "0 0 360 164",
      svg: `
        <rect width="360" height="164" rx="12" fill="#f1f5f4"/>
        <path d="M16 102h208v46H16Z" fill="#ebe2d0"/>
        <line x1="16" y1="112" x2="224" y2="112" stroke="#256fa1" stroke-width="1.5" stroke-dasharray="4 3"/>
        <path d="M16 114 Q120 118 206 144" fill="none" stroke="#256fa1" stroke-width="2.5"/>
        <g transform="rotate(-4 68 72)">
          <rect x="24" y="24" width="88" height="78" rx="6" fill="#fef5de" stroke="#b7791f" stroke-width="2"/>
          <path d="M34 84l14 8-5 8" fill="none" stroke="#b83b36" stroke-width="2.2"/>
        </g>
        <rect x="148" y="102" width="58" height="44" fill="#f1f5f4" stroke="#344c5e" stroke-width="1.8"/>
        <rect x="234" y="24" width="112" height="116" rx="8" fill="#fef5de" stroke="#b7791f" stroke-width="1.8"/>
        <g text-anchor="middle" font-family="sans-serif">
          <text x="68" y="52" fill="#6b440c" font-size="13" font-weight="700">鄰樓傾斜</text>
          <text x="68" y="72" fill="#7a1f1c" font-size="11">柱樑嚴重開裂</text>
          <text x="177" y="128" fill="#134263" font-size="11.5" font-weight="700">抽水沉降</text>
          <text x="290" y="52" fill="#6b440c" font-size="12" font-weight="700">兩步因果鏈</text>
          <text x="290" y="74" fill="#6b440c" font-size="11">① 先令鄰樓變危險</text>
          <text x="290" y="94" fill="#6b440c" font-size="11">② 繼而相當可能塌</text>
          <text x="290" y="120" fill="#7a1f1c" font-size="11" font-weight="700">→ 普通細裂未算</text>
        </g>`,
      note: "重點係施工先造成<strong>危險狀態</strong>，再由該狀態引致<strong>倒塌風險</strong>（同 (i) 亦可重疊，但普通微裂唔一定達標）。"
    },
    {
      caption: "(iii) 地盤本身處於危險狀況（§23(1)(b)(iii)）",
      ariaLabel: "地盤內臨時支撐同模板架失穩有倒塌危險，即使完全無影響鄰樓，屋宇署仍可發停工令。",
      viewBox: "0 0 360 164",
      svg: `
        <rect width="360" height="164" rx="12" fill="#f1f5f4"/>
        <rect x="20" y="34" width="76" height="96" rx="6" fill="#fff" stroke="#667980" stroke-width="2" stroke-dasharray="5 4"/>
        <rect x="114" y="24" width="108" height="106" rx="6" fill="#ebe2d0" stroke="#8a7356" stroke-width="2"/>
        <path d="M132 126 L142 50 L196 58 L184 126" fill="none" stroke="#b83b36" stroke-width="3.5" stroke-linejoin="round"/>
        <path d="M138 86 L192 94" stroke="#b83b36" stroke-width="3"/>
        <rect x="234" y="24" width="112" height="116" rx="8" fill="#fdeceb" stroke="#b83b36" stroke-width="1.8"/>
        <g text-anchor="middle" font-family="sans-serif">
          <text x="58" y="76" fill="#48615b" font-size="13" font-weight="700">鄰樓</text>
          <text x="58" y="96" fill="#48615b" font-size="11">未受波及</text>
          <text x="168" y="42" fill="#173328" font-size="12" font-weight="700">地盤內部</text>
          <text x="168" y="148" fill="#7a1f1c" font-size="11.5" font-weight="700">臨時支撐失穩</text>
          <text x="290" y="54" fill="#7a1f1c" font-size="12" font-weight="700">地盤自身危險</text>
          <text x="290" y="78" fill="#7a1f1c" font-size="11">棚架／撐柱／基坑</text>
          <text x="290" y="98" fill="#7a1f1c" font-size="11">在工程地盤內危險</text>
          <text x="290" y="122" fill="#7a1f1c" font-size="11" font-weight="700">→ 毋須波及鄰樓</text>
        </g>`,
      note: "只要地盤內工程本身（例如臨時支撐或承托架失穩）<strong>處於危險狀況</strong>，毋須證明影響鄰樓或公眾街道都可發停工令。"
    }
  ],

  "well-drawdown": [
    {
      caption: "第 27B 條：第 2 號地區水井抽水引發鄰樓危險",
      ariaLabel: "第 2 號地區內嘅農地水井抽水，令地下水位形成下降漏斗，引致鄰近樓宇沉降開裂。第 27B 條命令係送達水井擁有人要求永久停抽並由屋宇署封井，同時唔限制屋宇署用第 26 條處理受影響樓宇。",
      viewBox: "0 0 360 218",
      svg: `
        <rect width="360" height="218" rx="12" fill="#f1f5f4"/>
        <path d="M14 88h332v62H14Z" fill="#ebe2d0"/>
        <line x1="14" y1="88" x2="346" y2="88" stroke="#8a7356" stroke-width="2"/>
        <line x1="14" y1="102" x2="346" y2="102" stroke="#256fa1" stroke-width="1.5" stroke-dasharray="5 3"/>
        <path d="M14 108 Q62 116 78 146 M94 146 Q138 114 346 104" fill="none" stroke="#256fa1" stroke-width="2.5"/>
        <rect x="78" y="74" width="16" height="74" fill="#e2f1fb" stroke="#256fa1" stroke-width="2"/>
        <path d="M86 66V38m-6 7 6-7 6 7" fill="none" stroke="#256fa1" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
        <g transform="rotate(-3 268 54)">
          <rect x="220" y="16" width="96" height="70" rx="6" fill="#fdeceb" stroke="#b83b36" stroke-width="2"/>
          <path d="M230 68l12 8-5 8" fill="none" stroke="#b83b36" stroke-width="2.2"/>
        </g>
        <g font-family="sans-serif" text-anchor="middle">
          <text x="90" y="28" fill="#134263" font-size="12" font-weight="700">水井抽水（第 2 號地區）</text>
          <text x="158" y="140" fill="#134263" font-size="11">地下水位下降</text>
          <text x="268" y="42" fill="#7a1f1c" font-size="13" font-weight="700">鄰樓沉降</text>
          <text x="268" y="61" fill="#7a1f1c" font-size="11">變得危險</text>
        </g>
        <rect x="14" y="158" width="194" height="46" rx="8" fill="#ddf1e7" stroke="#217154" stroke-width="1.8"/>
        <rect x="216" y="158" width="130" height="46" rx="8" fill="#fef5de" stroke="#b7791f" stroke-width="1.8"/>
        <g text-anchor="middle" font-family="sans-serif" font-size="11">
          <text x="111" y="177" fill="#173328" font-weight="700">§27B(2) 送達水井擁有人</text>
          <text x="111" y="195" fill="#173328">永久停抽 ＋ BA 封閉水井</text>
          <text x="281" y="177" fill="#6b440c" font-weight="700">受損鄰樓另用 §26</text>
          <text x="281" y="195" fill="#6b440c">下令修葺或保護</text>
        </g>`,
      note: "受損鄰樓業主冇權走入人哋幅地封井，所以第 <strong>27B 條</strong>直接向<strong>水井擁有人</strong>發令切斷源頭，同時保留第 <strong>26 條</strong>處理受影響樓宇。"
    }
  ],

  "slope-pipes": [
    {
      caption: "第 27C 條 ＋ 第 41(1A) 條：斜坡埋地喉管滲漏",
      ariaLabel: "私家樓宇嘅水管或污水渠穿過地界進入未批租政府土地或街道下嘅斜坡，一旦滲漏會令斜坡泥土滑落。按第 41(1A) 條，私樓業主唔會因為喉管位於政府地而獲豁免，仍可收第 27C 條命令。",
      viewBox: "0 0 360 222",
      svg: `
        <rect width="360" height="222" rx="12" fill="#f1f5f4"/>
        <path d="M14 78h134l180 76H14Z" fill="#ebe2d0" stroke="#8a7356" stroke-width="2"/>
        <line x1="148" y1="16" x2="148" y2="156" stroke="#344c5e" stroke-width="2" stroke-dasharray="5 4"/>
        <rect x="24" y="20" width="94" height="58" rx="6" fill="#ddf1e7" stroke="#217154" stroke-width="2"/>
        <path d="M71 78v22h116" fill="none" stroke="#256fa1" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
        <ellipse cx="192" cy="122" rx="48" ry="18" fill="#e2f1fb" stroke="#256fa1" stroke-width="1.5" stroke-dasharray="4 3"/>
        <path d="M170 90 Q224 104 264 146" fill="none" stroke="#b83b36" stroke-width="3" stroke-dasharray="6 4"/>
        <g font-family="sans-serif" text-anchor="middle">
          <text x="71" y="44" fill="#173328" font-size="13" font-weight="700">私家樓宇</text>
          <text x="71" y="64" fill="#173328" font-size="11">（業主收令）</text>
          <text x="244" y="34" fill="#48615b" font-size="11.5" font-weight="700">未批租政府地／房委會／街道</text>
          <text x="192" y="126" fill="#134263" font-size="11.5" font-weight="700">滲漏推高水壓</text>
          <text x="296" y="114" fill="#7a1f1c" font-size="11.5" font-weight="700">滑坡風險</text>
        </g>
        <rect x="14" y="164" width="332" height="44" rx="8" fill="#fef5de" stroke="#b7791f" stroke-width="1.8"/>
        <text x="180" y="182" fill="#6b440c" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="700">§27C：私家水管（水務署保養除外）／排水／污水渠</text>
        <text x="180" y="200" fill="#6b440c" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="700">§41(1A)：就算段喉穿過政府地或街道，仍唔豁免</text>`,
      note: "要分清<strong>第 27A 條</strong>（管斜坡或擋土牆本身穩定）同<strong>第 27C 條</strong>（管可能浸軟斜坡泥土嘅私家喉渠）；兩者都可先勘測、交方案再發修葺令並釘契。"
    }
  ],

  "groundwater-drainage": [
    {
      caption: "第 28A–28D 條：第 1 號地區跨地界地下水排水工程",
      ariaLabel: "半山區 A 地盤嘅橫向地下水排水管穿過地界伸入隔籬 B 業主地底。屋宇署批圖可顯示跨界工程並附保養規定，遇反對經 30 日通知可按第 28B(4) 條強制授權入地，受阻可按第 28C 條申請裁判官手令，完工後須按第 28D 條修復及賠償。",
      viewBox: "0 0 360 242",
      svg: `
        <rect width="360" height="242" rx="12" fill="#f1f5f4"/>
        <path d="M14 68h332v72H14Z" fill="#ebe2d0"/>
        <line x1="156" y1="16" x2="156" y2="144" stroke="#344c5e" stroke-width="2.5" stroke-dasharray="6 4"/>
        <rect x="20" y="18" width="124" height="50" rx="6" fill="#ddf1e7" stroke="#217154" stroke-width="2"/>
        <rect x="140" y="54" width="14" height="72" fill="#344c5e"/>
        <rect x="196" y="42" width="118" height="26" rx="5" fill="#fff" stroke="#667980" stroke-width="1.8" stroke-dasharray="4 3"/>
        <path d="M154 96h126M154 114h108" stroke="#256fa1" stroke-width="5" stroke-linecap="round"/>
        <g font-family="sans-serif" text-anchor="middle">
          <text x="82" y="38" fill="#173328" font-size="12.5" font-weight="700">A 地盤（半山區）</text>
          <text x="82" y="57" fill="#173328" font-size="11">新地基／擋土牆</text>
          <text x="255" y="59" fill="#48615b" font-size="11.5" font-weight="700">B 鄰地花園／車路</text>
          <text x="236" y="133" fill="#134263" font-size="11.5" font-weight="700">伸入鄰地嘅水平排水管</text>
        </g>
        <g font-family="sans-serif" font-size="11" text-anchor="middle">
          <rect x="14" y="148" width="162" height="38" rx="7" fill="#e2f1fb" stroke="#256fa1" stroke-width="1.5"/>
          <text x="95" y="164" fill="#134263" font-weight="700">① §28A(2)-(3)</text>
          <text x="95" y="180" fill="#134263">跨界批圖 ＋ 保養規定</text>
          <rect x="184" y="148" width="162" height="38" rx="7" fill="#ddf1e7" stroke="#217154" stroke-width="1.5"/>
          <text x="265" y="164" fill="#173328" font-weight="700">② §28B(4)</text>
          <text x="265" y="180" fill="#173328">30 日通知 → 強迫入地</text>
          <rect x="14" y="192" width="162" height="38" rx="7" fill="#fef5de" stroke="#b7791f" stroke-width="1.5"/>
          <text x="95" y="208" fill="#6b440c" font-weight="700">③ §28C(1)</text>
          <text x="95" y="224" fill="#6b440c">受阻申手令（附表 6）</text>
          <rect x="184" y="192" width="162" height="38" rx="7" fill="#fff" stroke="#344c5e" stroke-width="1.5"/>
          <text x="265" y="208" fill="#173328" font-weight="700">④ §28D(1)-(2)</text>
          <text x="265" y="224" fill="#173328">修復損毀 ＋ 補償損失</text>
        </g>`,
      note: "<strong>第 14(2) 條嘅唯一明文例外：</strong> 一般批圖唔准入鄰地，但第 1 號地區（半山區）按第 <strong>28B(4)</strong> 條獲授權後可依法入地施工及日後保養，惟須按第 <strong>28D</strong> 條修復同賠實際損失。"
    }
  ],

  "street-projections": [
    {
      caption: "第 31(1) 條：街道上方伸出物與招牌 7 項檢查點",
      ariaLabel: "街道原則上禁止建築或構築物伸出其上方，除符合規劃規例、第 42 條豁免或招牌同時符合結構、交通、火警、不遮交通燈、不阻逃生或消防通道、不損採光通風及不危及公眾 7 項條件外。",
      viewBox: "0 0 360 274",
      svg: `
        <rect width="360" height="274" rx="12" fill="#f1f5f4"/>
        <rect x="14" y="18" width="42" height="136" fill="#344c5e"/>
        <rect x="23" y="28" width="24" height="22" rx="2" fill="#e2f1fb"/>
        <rect x="23" y="108" width="24" height="46" rx="2" fill="#ddf1e7"/>
        <rect x="56" y="140" width="132" height="14" fill="#cbd5d0"/>
        <rect x="188" y="140" width="158" height="14" fill="#344c5e"/>
        <rect x="56" y="48" width="128" height="28" rx="5" fill="#fef5de" stroke="#b7791f" stroke-width="2"/>
        <rect x="198" y="76" width="70" height="64" rx="5" fill="#fff" stroke="#667980" stroke-width="1.8"/>
        <rect x="304" y="44" width="14" height="38" rx="3" fill="#344c5e"/>
        <line x1="311" y1="82" x2="311" y2="140" stroke="#344c5e" stroke-width="3"/>
        <circle cx="311" cy="52" r="4" fill="#b83b36"/>
        <circle cx="311" cy="63" r="4" fill="#b7791f"/>
        <circle cx="311" cy="74" r="4" fill="#217154"/>
        <circle cx="152" cy="110" r="5.5" fill="#344c5e"/>
        <path d="M152 115v16m-7-10h14m-7 10-5 8m5-8 5 8" stroke="#344c5e" stroke-width="2" stroke-linecap="round"/>
        <g font-family="sans-serif" text-anchor="middle" font-size="11" font-weight="700">
          <text x="120" y="66" fill="#6b440c" font-size="12">招牌 ①支點 ③防火</text>
          <text x="104" y="34" fill="#134263">⑥ 鄰窗採光</text>
          <text x="148" y="96" fill="#7a1f1c">⑦ 途人淨空</text>
          <text x="98" y="132" fill="#217154">⑤ 逃生／消防</text>
          <text x="233" y="112" fill="#173328">② 車道淨空</text>
          <text x="311" y="34" fill="#7a1f1c">④ 交通燈</text>
        </g>
        <rect x="14" y="162" width="332" height="50" rx="8" fill="#fff" stroke="#667980" stroke-width="1.5"/>
        <g font-family="sans-serif" font-size="11" fill="#173328" text-anchor="middle">
          <text x="180" y="182">招牌例外 §31(1)(aa) 過 7 關：①結構 ②交通 ③火警</text>
          <text x="180" y="201">④交通燈　⑤逃生／消防　⑥採光通風　⑦公眾危險</text>
        </g>
        <rect x="14" y="218" width="332" height="44" rx="8" fill="#fdeceb" stroke="#b83b36" stroke-width="1.6"/>
        <text x="180" y="236" fill="#7a1f1c" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="700">原則全面禁止伸入／伸出街道（含租契街道）</text>
        <text x="180" y="253" fill="#7a1f1c" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="700">僅 3 例外：(a) 123F 第 II 部｜(aa) 招牌｜(b) §42 豁免</text>`,
      note: "即使街道建於私人租契土地上，第 <strong>31(1)</strong> 條同樣適用；招牌只係其中一個位置移動（如遮交通燈或壓低消防車淨空）都可以跌出豁免。"
    }
  ],

  "mbis-mwis-targets": [
    {
      caption: "第 30B／30C 條：一幢樓唔同部位，邊個收驗樓／驗窗通知？",
      ariaLabel: "公用部分同公用窗通知送交法團或全體業主；單位獨用窗同附連訂明伸出物送交該單位業主；外牆招牌按三層次序追人；非公用基座外牆送交外牆擁有人；三層或以下住用樓按第 30A 條豁免。",
      viewBox: "0 0 360 278",
      svg: `
        <rect width="360" height="278" rx="12" fill="#f1f5f4"/>
        <rect x="16" y="18" width="124" height="198" rx="7" fill="#fff" stroke="#344c5e" stroke-width="2"/>
        <rect x="24" y="26" width="108" height="32" rx="4" fill="#ddf1e7" stroke="#217154" stroke-width="1.5"/>
        <rect x="24" y="64" width="108" height="32" rx="4" fill="#e2f1fb" stroke="#256fa1" stroke-width="1.5"/>
        <rect x="24" y="102" width="108" height="32" rx="4" fill="#fef5de" stroke="#b7791f" stroke-width="1.5"/>
        <rect x="24" y="140" width="108" height="32" rx="4" fill="#fdeceb" stroke="#b83b36" stroke-width="1.5"/>
        <rect x="24" y="178" width="108" height="32" rx="4" fill="#ebe2d0" stroke="#8a7356" stroke-width="1.5"/>
        <path d="M132 42h34M132 80h34M132 118h34M132 156h34M132 194h34" stroke="#344c5e" stroke-width="2"/>
        <g font-family="sans-serif" text-anchor="middle" font-size="11.5" font-weight="700" fill="#173328">
          <text x="78" y="46">公用部分／公用窗</text>
          <text x="78" y="84">單位室內獨用窗</text>
          <text x="78" y="122">附連單位伸出物</text>
          <text x="78" y="160">大廈外牆招牌</text>
          <text x="78" y="198">非公用基座外牆</text>
        </g>
        <g font-family="sans-serif" text-anchor="middle" font-size="11.5">
          <rect x="168" y="24" width="176" height="36" rx="7" fill="#ddf1e7" stroke="#217154" stroke-width="1.6"/>
          <text x="256" y="40" fill="#173328" font-weight="700">法團／全體業主</text>
          <text x="256" y="55" fill="#173328" font-size="10.5">§30B(3) 驗樓｜§30C(3) 驗窗</text>
          <rect x="168" y="64" width="176" height="36" rx="7" fill="#e2f1fb" stroke="#256fa1" stroke-width="1.6"/>
          <text x="256" y="80" fill="#134263" font-weight="700">該單位業主</text>
          <text x="256" y="95" fill="#134263" font-size="10.5">§30C(4) 獨用窗（就算已出租）</text>
          <rect x="168" y="104" width="176" height="30" rx="7" fill="#fef5de" stroke="#b7791f" stroke-width="1.6"/>
          <text x="256" y="123" fill="#6b440c" font-weight="700">§30B(5) 該單位業主</text>
          <rect x="168" y="140" width="176" height="32" rx="7" fill="#fdeceb" stroke="#b83b36" stroke-width="1.6"/>
          <text x="256" y="160" fill="#7a1f1c" font-weight="700">§30B(6) 設牌 → 收租 → 業主</text>
          <rect x="168" y="176" width="176" height="36" rx="7" fill="#fff" stroke="#8a7356" stroke-width="1.6"/>
          <text x="256" y="192" fill="#173328" font-weight="700">該外牆擁有人</text>
          <text x="256" y="207" fill="#48615b" font-size="10.5">§30B(4) 如商場大業主</text>
        </g>
        <rect x="14" y="224" width="332" height="42" rx="8" fill="#fff" stroke="#667980" stroke-width="1.8" stroke-dasharray="5 4"/>
        <text x="180" y="242" fill="#48615b" text-anchor="middle" font-family="sans-serif" font-size="11.5" font-weight="700">§30A 豁免：樓高 3 層或以下住用建築物</text>
        <text x="180" y="258" fill="#48615b" text-anchor="middle" font-family="sans-serif" font-size="11.5" font-weight="700">（如典型村屋）強制驗樓及驗窗都免</text>`,
      note: "同一幢舊樓可以同時收到多張通知，分別針對法團、單位業主、外牆業主同招牌負責人；而<strong>樓高 3 層或以下住用樓</strong>整部第 2A 部獲豁免。"
    }
  ],

  "hand-dug-caisson": [
    {
      caption: "第 16(1A) 條：人工挖掘沉箱批圖兩項尺寸門檻",
      ariaLabel: "人工挖掘沉箱圖則原則上必須拒絕批准，除非同時符合深度不超逾 3 米同埋內接圓面直徑最少 1.5 米，或者屬地盤唯一實際或安全建造方法。",
      viewBox: "0 0 360 220",
      svg: `
        <rect width="360" height="220" rx="12" fill="#f1f5f4"/>
        <rect x="14" y="14" width="160" height="140" rx="9" fill="#fff" stroke="#217154" stroke-width="1.8"/>
        <rect x="186" y="14" width="160" height="140" rx="9" fill="#fff" stroke="#217154" stroke-width="1.8"/>
        <line x1="28" y1="54" x2="154" y2="54" stroke="#8a7356" stroke-width="2"/>
        <rect x="52" y="54" width="52" height="54" fill="#ddf1e7" stroke="#217154" stroke-width="2"/>
        <rect x="52" y="108" width="52" height="26" fill="#fdeceb" stroke="#b83b36" stroke-width="1.6" stroke-dasharray="4 3"/>
        <path d="M114 54v54" stroke="#217154" stroke-width="2"/>
        <rect x="236" y="46" width="60" height="60" rx="4" fill="#ebe2d0" stroke="#344c5e" stroke-width="2"/>
        <circle cx="266" cy="76" r="25" fill="#ddf1e7" stroke="#217154" stroke-width="2.2"/>
        <line x1="241" y1="80" x2="291" y2="80" stroke="#217154" stroke-width="2"/>
        <g font-family="sans-serif" text-anchor="middle">
          <text x="94" y="34" fill="#173328" font-size="12.5" font-weight="700">剖面：深度限制</text>
          <text x="136" y="84" fill="#217154" font-size="11.5" font-weight="700">≤ 3 m</text>
          <text x="78" y="125" fill="#7a1f1c" font-size="11" font-weight="700">&gt; 3 m ✗</text>
          <text x="266" y="34" fill="#173328" font-size="12.5" font-weight="700">平面：最小空間</text>
          <text x="266" y="72" fill="#173328" font-size="11" font-weight="700">≥ 1.5 m</text>
          <text x="266" y="125" fill="#173328" font-size="11" font-weight="700">內接圓直徑 ≥ 1.5 m</text>
          <text x="266" y="143" fill="#217154" font-size="11" font-weight="700">兩項須同時達標</text>
        </g>
        <rect x="14" y="162" width="332" height="44" rx="8" fill="#fdeceb" stroke="#b83b36" stroke-width="1.8"/>
        <text x="180" y="180" fill="#7a1f1c" text-anchor="middle" font-family="sans-serif" font-size="11.5" font-weight="700">§16(1A) 強制「須拒絕」批圖</text>
        <text x="180" y="198" fill="#7a1f1c" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="700">除非尺寸雙達標，或屬唯一實際／安全方法 (§16(1A)(b))</text>`,
      note: "留意第 <strong>16(1A)</strong> 條係強制「<strong>須拒絕</strong>」（唔同第 (1) 款「可以拒絕」）；只要深度超過 3 米而又有其他可行安全機械工法，監督無權批圖。"
    }
  ],

  "sewage-tunnel-conflict": [
    {
      caption: "第 17A 條：打樁／深挖同受保護污水隧道衝突",
      ariaLabel: "私人地盤打樁或深挖逼近地底受第 438 章保護嘅污水隧道範圍。建築事務監督可拒批圖則、撤回已批圖則或開工同意（包括視為已批），或限制打樁深度與施工法。",
      viewBox: "0 0 360 222",
      svg: `
        <rect width="360" height="222" rx="12" fill="#f1f5f4"/>
        <path d="M14 68h332v94H14Z" fill="#ebe2d0"/>
        <line x1="14" y1="68" x2="346" y2="68" stroke="#8a7356" stroke-width="2"/>
        <rect x="24" y="18" width="124" height="50" rx="6" fill="#ddf1e7" stroke="#217154" stroke-width="2"/>
        <rect x="44" y="68" width="14" height="72" fill="#344c5e"/>
        <rect x="82" y="68" width="14" height="80" fill="#344c5e"/>
        <rect x="120" y="68" width="14" height="82" fill="#b83b36"/>
        <circle cx="202" cy="120" r="42" fill="none" stroke="#b83b36" stroke-width="2" stroke-dasharray="5 4"/>
        <circle cx="202" cy="120" r="20" fill="#e2f1fb" stroke="#256fa1" stroke-width="2.5"/>
        <rect x="132" y="102" width="48" height="24" rx="6" fill="#fdeceb" stroke="#b83b36" stroke-width="1.6"/>
        <g font-family="sans-serif" text-anchor="middle">
          <text x="86" y="39" fill="#173328" font-size="13" font-weight="700">私人地盤</text>
          <text x="86" y="58" fill="#173328" font-size="11">打樁／深挖／地基</text>
          <text x="156" y="118" fill="#7a1f1c" font-size="11" font-weight="700">衝突區</text>
          <text x="296" y="102" fill="#134263" font-size="12" font-weight="700">污水隧道</text>
          <text x="296" y="121" fill="#134263" font-size="11">第 438 章</text>
          <text x="296" y="140" fill="#7a1f1c" font-size="11">涵蓋擬建刊憲隧道</text>
        </g>
        <rect x="14" y="168" width="332" height="42" rx="8" fill="#fdeceb" stroke="#b83b36" stroke-width="1.8"/>
        <text x="180" y="185" fill="#7a1f1c" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="700">§17A(1)：就算已批圖（含 §15 視為已批）</text>
        <text x="180" y="202" fill="#7a1f1c" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="700">監督仍可拒批、撤回批准，或限制施工法</text>`,
      note: "即使樓宇設計完全符合一般《建築物條例》標準，只要工程同現有或已刊憲擬建<strong>污水隧道工程</strong>不相容，第 <strong>17A</strong> 條凌駕一般審批程序。"
    }
  ],

  "drain-vs-sewer": [
    {
      caption: "第 2(1) 條：排水渠（Drain）vs 污水渠（Sewer）",
      ariaLabel: "A 座同附屬庭院所用嘅去水管道係 Drain 排水渠；同 B 座嘅管道喺沙井匯合後，供多於一幢建築物排水嘅就係 Sewer 污水渠。",
      viewBox: "0 0 360 202",
      svg: `
        <rect width="360" height="202" rx="12" fill="#f1f5f4"/>
        <rect x="16" y="20" width="94" height="52" rx="7" fill="#ddf1e7" stroke="#217154" stroke-width="2"/>
        <rect x="16" y="88" width="94" height="52" rx="7" fill="#ddf1e7" stroke="#217154" stroke-width="2"/>
        <path d="M110 46 L172 80 M110 114 L172 80" fill="none" stroke="#256fa1" stroke-width="4" stroke-linecap="round"/>
        <path d="M188 80h148" fill="none" stroke="#134263" stroke-width="8" stroke-linecap="round"/>
        <circle cx="178" cy="80" r="10" fill="#e2f1fb" stroke="#134263" stroke-width="2.5"/>
        <g font-family="sans-serif" text-anchor="middle">
          <text x="63" y="42" fill="#173328" font-size="13" font-weight="700">A 座</text>
          <text x="63" y="61" fill="#173328" font-size="11">及其附屬庭院</text>
          <text x="63" y="110" fill="#173328" font-size="13" font-weight="700">B 座</text>
          <text x="63" y="129" fill="#173328" font-size="11">及其附屬庭院</text>
          <text x="148" y="34" fill="#256fa1" font-size="12" font-weight="700">Drain 排水渠</text>
          <text x="178" y="112" fill="#134263" font-size="11" font-weight="700">匯合沙井</text>
          <text x="266" y="64" fill="#134263" font-size="13" font-weight="700">Sewer 污水渠</text>
          <text x="266" y="102" fill="#134263" font-size="11.5">供多於一幢樓排水</text>
        </g>
        <rect x="14" y="148" width="332" height="42" rx="8" fill="#e2f1fb" stroke="#256fa1" stroke-width="1.6"/>
        <text x="180" y="165" fill="#134263" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="700">關鍵分界：單幢樓及其庭院 ＝ Drain（排水渠）</text>
        <text x="180" y="182" fill="#134263" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="700">兩幢或以上匯合排水 ＝ Sewer（污水渠）</text>`,
      note: "日常講「污水渠／雨水渠」會按水質分，但第 <strong>2(1) 條</strong>主要按<strong>服務一幢樓定多於一幢樓</strong>區分 Drain 同 Sewer。"
    }
  ],

  "owner-vs-occupier": [
    {
      caption: "第 2(1) 條：擁有人（Owner）vs 佔用人（Occupier）",
      ariaLabel: "文氏圖顯示 Owner 包括純收租業主、管有承按人及代理人；Occupier 包括普通住宅租客、同住家人及商舖全職員工；交集包括自住業主同自住兼分租二房東；商舖顧客兩者皆非。",
      viewBox: "0 0 360 236",
      svg: `
        <rect width="360" height="236" rx="12" fill="#f1f5f4"/>
        <ellipse cx="120" cy="92" rx="106" ry="72" fill="#e2f1fb" fill-opacity="0.72" stroke="#256fa1" stroke-width="2"/>
        <ellipse cx="240" cy="92" rx="106" ry="72" fill="#ddf1e7" fill-opacity="0.72" stroke="#217154" stroke-width="2"/>
        <g font-family="sans-serif" text-anchor="middle">
          <text x="74" y="54" fill="#134263" font-size="12.5" font-weight="700">純 Owner</text>
          <text x="70" y="76" fill="#134263" font-size="11.5">收租唔住業主</text>
          <text x="70" y="96" fill="#134263" font-size="11.5">管有承按人</text>
          <text x="70" y="116" fill="#134263" font-size="11.5">法定收租代理</text>
          <text x="180" y="72" fill="#173328" font-size="11.5" font-weight="700">兩者皆是</text>
          <text x="180" y="92" fill="#173328" font-size="11.5" font-weight="700">自住業主</text>
          <text x="180" y="112" fill="#173328" font-size="11.5">自住兼分租</text>
          <text x="180" y="130" fill="#173328" font-size="11.5">二房東</text>
          <text x="286" y="54" fill="#173328" font-size="12.5" font-weight="700">純 Occupier</text>
          <text x="290" y="76" fill="#173328" font-size="11.5">普通住宅租客</text>
          <text x="290" y="96" fill="#173328" font-size="11.5">同住家人</text>
          <text x="290" y="116" fill="#173328" font-size="11.5">商舖全職員工</text>
        </g>
        <rect x="14" y="176" width="332" height="44" rx="8" fill="#fff" stroke="#667980" stroke-width="1.8" stroke-dasharray="5 4"/>
        <text x="180" y="194" fill="#48615b" text-anchor="middle" font-family="sans-serif" font-size="11.5" font-weight="700">兩者皆非：商舖一般顧客</text>
        <text x="180" y="211" fill="#48615b" text-anchor="middle" font-family="sans-serif" font-size="11">（無業權、無收租、非住客、非全職員工）</text>`,
      note: "<strong>Owner</strong> 睇持有土地、管有按揭或收租等法定身分；<strong>Occupier</strong> 睇居住或非住用處所全職工作，第 27(10) 條封閉令期滿通知就係保障前佔用人（含租客）。"
    }
  ],

  "new-building-threshold": [
    {
      caption: "第 2(1) 條：「新建築物」嘅兩項 50% 重建門檻",
      ariaLabel: "現有樓宇只要按體積計最少一半重建，或者改動令主牆表面面積最少一半要重建，其中一項成立即當作新建築物。",
      viewBox: "0 0 360 208",
      svg: `
        <rect width="360" height="208" rx="12" fill="#f1f5f4"/>
        <rect x="14" y="14" width="160" height="132" rx="9" fill="#fff" stroke="#217154" stroke-width="1.8"/>
        <rect x="186" y="14" width="160" height="132" rx="9" fill="#fff" stroke="#217154" stroke-width="1.8"/>
        <rect x="44" y="48" width="50" height="62" fill="#ddf1e7" stroke="#217154" stroke-width="2"/>
        <rect x="94" y="48" width="50" height="62" fill="#fff" stroke="#667980" stroke-width="1.8" stroke-dasharray="4 3"/>
        <rect x="206" y="48" width="120" height="62" fill="#fff" stroke="#667980" stroke-width="1.8"/>
        <path d="M206 48v62M326 48v62M206 48h60" stroke="#217154" stroke-width="5" stroke-linecap="square"/>
        <g font-family="sans-serif" text-anchor="middle">
          <text x="94" y="34" fill="#173328" font-size="12.5" font-weight="700">條件 ①：重建體積</text>
          <text x="69" y="83" fill="#173328" font-size="12" font-weight="700">≥ 50%</text>
          <text x="119" y="83" fill="#48615b" font-size="11.5">保留</text>
          <text x="94" y="132" fill="#217154" font-size="11.5" font-weight="700">或</text>
          <text x="266" y="34" fill="#173328" font-size="12.5" font-weight="700">條件 ②：主牆表面面積</text>
          <text x="266" y="83" fill="#217154" font-size="11.5" font-weight="700">主牆重建 ≥ 50%</text>
          <text x="266" y="132" fill="#48615b" font-size="11">唔使體積過半都中</text>
        </g>
        <rect x="14" y="154" width="332" height="42" rx="8" fill="#ddf1e7" stroke="#217154" stroke-width="1.8"/>
        <text x="180" y="172" fill="#173328" text-anchor="middle" font-family="sans-serif" font-size="11.5" font-weight="700">中任何一項 → 法律上當作「新建築物」</text>
        <text x="180" y="188" fill="#173328" text-anchor="middle" font-family="sans-serif" font-size="11">（可觸發 §17(1) 表第 1 項要求舊部分配合改動）</text>`,
      note: "大改建即使保留大半樓板面積，只要拆換嘅<strong>主牆表面面積達到一半</strong>，一樣會當作「新建築物」，令原有部分亦可能被第 17(1) 條表第 1 項要求改動配合。"
    }
  ]
};

const boProvisionDiagramMap = {
  "§2": {
    "(1)frontagers（臨街處所擁有人）": ["frontagers"],
    "(1)private street（私家街道）": ["frontagers"],
    "(1)access road（通路）": ["frontagers"],
    "(1)drain（排水渠）": ["drain-vs-sewer"],
    "(1)sewer（污水渠）": ["drain-vs-sewer"],
    "(1)owner（擁有人）": ["owner-vs-occupier"],
    "(1)occupier（佔用人）": ["owner-vs-occupier"],
    "(1)new building（新建築物）": ["new-building-threshold"],
    "(1)hand-dug caisson（人工挖掘沉箱）": ["hand-dug-caisson"],
    "(1)groundwater drainage works（地下水排水工程）": ["groundwater-drainage"]
  },
  "§14": {
    "(2)": ["groundwater-drainage"]
  },
  "§16": {
    "(1A)": ["hand-dug-caisson"],
    "(1A)(a)": ["hand-dug-caisson"]
  },
  "§17A": {
    "": ["sewage-tunnel-conflict"],
    "(1)": ["sewage-tunnel-conflict"]
  },
  "§18": {
    "": ["shoring-zones"],
    "(1)": ["shoring-zones"],
    "(2)": ["shoring-zones"],
    "(3)": ["shoring-zones"]
  },
  "§23": {
    "(1)(b)": ["stop-work-hazards"],
    "(1)(b)(i)": ["stop-work-hazards"],
    "(1)(b)(ii)": ["stop-work-hazards"],
    "(1)(b)(iii)": ["stop-work-hazards"]
  },
  "§24": {
    "(2)(a)": ["connected-premises"],
    "(2)(b)": ["frontagers"],
    "(2A)": ["connected-premises"],
    "(4B)": ["street-apportionment"]
  },
  "§24AA": {
    "(5)": ["connected-premises"]
  },
  "§24C": {
    "(3)": ["connected-premises"]
  },
  "§27": {
    "(10)": ["owner-vs-occupier"]
  },
  "§27A": {
    "": ["slope-registration"],
    "(1)": ["slope-registration"],
    "(2D)": ["slope-registration"],
    "(2D)(a)": ["slope-registration"],
    "(2D)(b)": ["slope-registration"]
  },
  "§27B": {
    "": ["well-drawdown"],
    "(1)": ["well-drawdown"],
    "(2)": ["well-drawdown"],
    "(3)": ["well-drawdown"]
  },
  "§27C": {
    "": ["slope-pipes"],
    "(1)": ["slope-pipes"]
  },
  "§28": {
    "": ["drain-vs-sewer"],
    "(1)": ["drain-vs-sewer"]
  },
  "§28A": {
    "": ["groundwater-drainage"],
    "(2)": ["groundwater-drainage"],
    "(3)": ["groundwater-drainage"]
  },
  "§28B": {
    "": ["groundwater-drainage"],
    "(1)": ["groundwater-drainage"],
    "(4)": ["groundwater-drainage"],
    "(6)": ["groundwater-drainage"]
  },
  "§28C": {
    "": ["groundwater-drainage"],
    "(1)": ["groundwater-drainage"]
  },
  "§28D": {
    "": ["groundwater-drainage"],
    "(1)": ["groundwater-drainage"],
    "(2)": ["groundwater-drainage"]
  },
  "§29": {
    "": ["frontagers"],
    "(1)": ["frontagers"],
    "(6)": ["street-apportionment"]
  },
  "§30A": {
    "": ["mbis-mwis-targets"]
  },
  "§30B": {
    "": ["mbis-mwis-targets"],
    "(3)": ["mbis-mwis-targets"],
    "(4)": ["mbis-mwis-targets"],
    "(5)": ["mbis-mwis-targets"],
    "(6)": ["mbis-mwis-targets"]
  },
  "§30C": {
    "": ["mbis-mwis-targets"],
    "(3)": ["mbis-mwis-targets"],
    "(4)": ["mbis-mwis-targets"]
  },
  "§31": {
    "": ["street-projections"],
    "(1)": ["street-projections"],
    "(1)(aa)": ["street-projections"]
  },
  "§41": {
    "(1)(ba)": ["slope-registration"],
    "(1A)": ["slope-pipes"]
  }
};

const boGlossaryDiagramMap = {
  "frontagers": ["frontagers"],
  "private street": ["frontagers"],
  "access road": ["frontagers"],
  "shoring": ["shoring-zones"],
  "earth-retaining structure": ["slope-registration"],
  "landslip": ["slope-pipes"],
  "groundwater drainage": ["groundwater-drainage"],
  "signboard": ["street-projections"],
  "hand-dug caisson": ["hand-dug-caisson"],
  "sewage tunnel works": ["sewage-tunnel-conflict"],
  "drain": ["drain-vs-sewer"],
  "sewer": ["drain-vs-sewer"],
  "owner": ["owner-vs-occupier"],
  "occupier": ["owner-vs-occupier"],
  "new building": ["new-building-threshold"]
};

function renderDiagramEntries(ids) {
  if (!ids?.length) return "";
  const figures = [];
  const seen = new Set();
  for (const id of ids) {
    if (seen.has(id)) continue;
    seen.add(id);
    const list = boDiagramCatalog[id];
    if (!list) continue;
    for (const { caption, ariaLabel, viewBox, svg, note } of list) {
      figures.push(`<figure>
      <figcaption>${escapeDiagramText(caption)}</figcaption>
      <svg viewBox="${escapeDiagramText(viewBox)}" role="img" aria-label="${escapeDiagramText(ariaLabel)}">${svg}</svg>
      <p>${note}</p>
    </figure>`);
    }
  }
  return figures.length ? `<div class="principle-diagrams">${figures.join("")}</div>` : "";
}

function renderProvisionDiagrams(section, path = "") {
  return renderDiagramEntries(boProvisionDiagramMap[section]?.[path]);
}

function renderGlossaryDiagrams(english = "") {
  return renderDiagramEntries(boGlossaryDiagramMap[String(english).toLowerCase()]);
}
