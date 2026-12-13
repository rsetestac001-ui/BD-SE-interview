// Visual SVG diagrams for BO principle windows and glossary definitions.
// Each catalog entry renders as a figure with caption, accessible SVG, and takeaway note.
function escapeDiagramText(value) {
  const entities = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  return String(value).replace(/[&<>"']/g, ch => entities[ch]);
}

const boDiagramCatalog = {
  "s39c-air-conditioner-frames": [{
    caption: "外牆冷氣機架｜第 39C(1) 同 (1A) 點揀？",
    ariaLabel: "2009 年裝嘅低位細架，冷氣機重 80 公斤、架高 2.5 米，在其餘條件符合時可查第 (1) 款，過唔到第 (1A) 款該項嘅高度要求。同樣係 2009 年裝嘅高位重架，冷氣機重 120 公斤、架為最多 150 公斤設計、架高 4 米，在其餘條件符合時可查第 (1A) 款。",
    viewBox: "0 0 360 548",
    svg: `
      <rect width="360" height="548" rx="14" fill="#eef5f6"/>
      <g font-family="'Noto Sans CJK TC', 'Microsoft JhengHei', sans-serif" fill="#15364a">
        <text x="16" y="30" font-size="21" font-weight="700">外牆冷氣機架點分 (1) 同 (1A)？</text>
        <text x="16" y="54" font-size="14">兩個例子假設伸出 ≤ 600 mm</text>

        <rect x="12" y="69" width="336" height="213" rx="11" fill="#fff" stroke="#a9c9bb"/>
        <text x="25" y="97" font-size="17" font-weight="700" fill="#19523e">低位細架｜2009 年裝</text>
        <path d="M36 121V229H141" fill="none" stroke="#466575" stroke-width="3"/>
        <path d="M38 177H95L38 207Z" fill="#c1dad0" stroke="#297158" stroke-width="2"/>
        <rect x="43" y="144" width="49" height="31" rx="4" fill="#eff7f3" stroke="#297158" stroke-width="2"/>
        <circle cx="67" cy="159" r="9" fill="none" stroke="#297158"/>
        <path d="M100 177h23M111 177v51m-6-45 6-6 6 6m-12 39 6 6 6-6" fill="none" stroke="#466575" stroke-width="1.5"/>
        <text x="128" y="209" font-size="13" font-weight="700">2.5 m</text>
        <text x="182" y="131" font-size="15" font-weight="700">冷氣機重 80 kg</text>
        <text x="182" y="154" font-size="13.5">冇伸出街道或公用部分</text>
        <text x="182" y="184" font-size="14" font-weight="700" fill="#19523e">可查 (1) 家居舊設施</text>
        <text x="182" y="208" font-size="13.5" fill="#803e25">(1A) 呢項要求高過 3 m</text>
        <text x="25" y="259" font-size="13.5">截數日｜2010 年 12 月 31 日前</text>

        <rect x="12" y="294" width="336" height="218" rx="11" fill="#fff" stroke="#abc4db"/>
        <text x="25" y="322" font-size="17" font-weight="700" fill="#184f78">高位重架｜同樣 2009 年裝</text>
        <path d="M36 345V461H141" fill="none" stroke="#466575" stroke-width="3"/>
        <path d="M38 395H95L38 427Z" fill="#c6dbec" stroke="#28638d" stroke-width="2"/>
        <rect x="43" y="353" width="49" height="40" rx="4" fill="#eef5fb" stroke="#28638d" stroke-width="2"/>
        <circle cx="67" cy="373" r="10" fill="none" stroke="#28638d"/>
        <path d="M100 395h23M111 395v65m-6-59 6-6 6 6m-12 53 6 6 6-6" fill="none" stroke="#466575" stroke-width="1.5"/>
        <text x="128" y="435" font-size="13" font-weight="700">4 m</text>
        <text x="182" y="354" font-size="15" font-weight="700">冷氣機重 120 kg</text>
        <text x="182" y="376" font-size="13.5">架為 150 kg 冷氣機設計</text>
        <text x="182" y="398" font-size="13.5">冇加荷載喺懸臂樓板</text>
        <text x="182" y="421" font-size="14" font-weight="700" fill="#184f78">可查 (1A) 外牆支架</text>
        <text x="182" y="446" font-size="13.5" fill="#803e25">(1) 超出重量限制</text>
        <text x="25" y="488" font-size="13.5">截數日｜2020 年 9 月 1 日前</text>

        <text x="16" y="533" font-size="12.5" fill="#405d6b">示意圖 · 高度由架最高點量起 · 須符合其他檢核條件</text>
      </g>`,
    note: "對外牆支架，(1) 睇冷氣設備重量，限 100 kg；(1A) 呢項睇支架為幾重嘅冷氣機設計，涵蓋不超過 100 kg 同超過 100 至 150 kg 兩類。最高點要離相鄰地面或屋頂超過 3 m。(1) 自 2010 年保留家居舊設施安排；(1A) 先用於舊招牌，2021 年再用嚟納入另一批指定支架，截數日按 2020 年小型工程清單擴展日期訂。合資格冷氣機架行 (1) 或 (1A) 都冇固定續檢期；5 年續檢要求適用於舊招牌。 <a href=\"https://www.bd.gov.hk/en/building-works/minor-works/minor-works-items/household-minor-works-validation-scheme/index.html\" target=\"_blank\" rel=\"noopener noreferrer\">睇 (1) 家居規格 ↗</a> · <a href=\"https://www.bd.gov.hk/en/building-works/minor-works/minor-amenity-feature-validation-scheme/minor-amenity-features-eligible-for-validation/index_mafvs_type3.html\" target=\"_blank\" rel=\"noopener noreferrer\">睇 (1A) 外牆支架規格 ↗</a>"
  }],

  "s21-aa-new-building": [
    {
      caption: "同一地盤已有 A 座 OP，之後想起 B 座",
      ariaLabel: "四個例子。第一，空地獨立起 B 座，B 座屬新建工程。第二，只改 A 座內部結構，無新增樓面，屬 A&A，一般用 BA14。第三，A 座加一層，新一層用 BA13 申請正式入伙紙。第四，新建 B 座並用天橋接到 A 座，B 座用 BA13；A 座另有無產生新建築物嘅改建工程就用 BA14。天橋同接駁歸邊份，對返核准圖則。",
      viewBox: "0 0 720 1234",
      svg: `<style>
.aa-new-building-figure text{font-family:'Noto Sans CJK HK','Noto Sans CJK TC','PingFang HK','Microsoft JhengHei',sans-serif;fill:#182743}
.aa-new-building-figure .title{font-size:38px;font-weight:800}
.aa-new-building-figure .subtitle{font-size:22px;fill:#475973}
.aa-new-building-figure .heading{font-size:27px;font-weight:800}
.aa-new-building-figure .label{font-size:22px;font-weight:700}
.aa-new-building-figure .light{fill:#fff}
.aa-new-building-figure .muted{fill:#475973}
.aa-new-building-figure .result{font-size:24px;font-weight:700}
.aa-new-building-figure .foot{font-size:19px;fill:#475973}
.aa-new-building-figure .site{fill:#f8fafd;stroke:#8090a9;stroke-width:2;stroke-dasharray:7 6}
.aa-new-building-figure .old{fill:#dce5f0;stroke:#60748f;stroke-width:2}
.aa-new-building-figure .new{fill:#126bcb}
.aa-new-building-figure .change{fill:#a45018}
.aa-new-building-figure .link{fill:#ede6f9;stroke:#7140a7;stroke-width:3}
.aa-new-building-figure .card{fill:#fff;stroke:#dce4ef;stroke-width:2}
</style>
        <g class="aa-new-building-figure">
<rect width="720" height="1234" rx="26" fill="#edf3fa"/>
<text x="32" y="65" class="title">同一地盤加建點分？</text>
<text x="32" y="105" class="subtitle">A 座已有 OP（入伙紙） · 每格虛線代表地盤範圍</text>
<g transform="translate(26 133)">
  <rect width="668" height="218" rx="18" class="card"/>
  <text x="24" y="42" class="heading">1　空地起獨立 B 座</text>
  <rect x="24" y="59" width="620" height="99" rx="10" class="site"/>
  <rect x="57" y="76" width="185" height="65" rx="5" class="old"/>
  <text x="149" y="116" class="label" text-anchor="middle">現有 A 座</text>
  <rect x="422" y="76" width="185" height="65" rx="5" class="new"/>
  <text x="514" y="116" class="label light" text-anchor="middle">新 B 座</text>
  <text x="24" y="194" class="result">B 座係新建築物 → BA13 申請 OP</text>
</g>
<g transform="translate(26 369)">
  <rect width="668" height="218" rx="18" class="card"/>
  <text x="24" y="42" class="heading">2　只改 A 座入面</text>
  <rect x="24" y="59" width="620" height="99" rx="10" class="site"/>
  <rect x="57" y="76" width="185" height="65" rx="5" class="old"/>
  <path d="M155 77v19m0 25v20" stroke="#a45018" stroke-width="6"/>
  <path d="M155 96v25" stroke="#a45018" stroke-width="3" stroke-dasharray="4 4"/>
  <text x="104" y="116" class="label" text-anchor="middle">A 座</text>
  <path d="M161 108h104" stroke="#a45018" stroke-width="2"/>
  <text x="276" y="116" class="label muted">局部開結構牆門口</text>
  <text x="24" y="194" class="result">A&amp;A，無產生新建築物 → 一般 BA14</text>
</g>
<g transform="translate(26 605)">
  <rect width="668" height="260" rx="18" class="card"/>
  <text x="24" y="42" class="heading">3　喺 A 座樓頂加一層</text>
  <rect x="24" y="59" width="620" height="99" rx="10" class="site"/>
  <rect x="57" y="103" width="185" height="43" rx="3" class="old"/>
  <rect x="57" y="69" width="185" height="35" rx="3" class="new"/>
  <text x="149" y="95" class="label light" text-anchor="middle">新一層</text>
  <text x="149" y="133" class="label" text-anchor="middle">現有 A 座</text>
  <text x="276" y="116" class="label muted">新增樓面同舊樓相連</text>
  <text x="24" y="194" class="result">新一層屬法定新建築物 → BA13 申請 OP</text>
  <text x="24" y="228" class="label muted">舊樓其他部分另有 A&amp;A → BA14*</text>
</g>
<g transform="translate(26 883)">
  <rect width="668" height="272" rx="18" class="card"/>
  <text x="24" y="42" class="heading">4　新 B 座用天橋接去 A 座</text>
  <rect x="24" y="59" width="620" height="99" rx="10" class="site"/>
  <rect x="57" y="76" width="185" height="65" rx="5" class="old"/>
  <rect x="422" y="76" width="185" height="65" rx="5" class="new"/>
  <rect x="242" y="94" width="180" height="30" class="link"/>
  <rect x="232" y="93" width="10" height="32" class="change"/>
  <text x="149" y="116" class="label" text-anchor="middle">現有 A 座</text>
  <text x="332" y="117" class="label" text-anchor="middle">新天橋</text>
  <text x="514" y="116" class="label light" text-anchor="middle">新 B 座</text>
  <text x="24" y="192" class="result">新 B 座 → BA13 申請 OP</text>
  <text x="24" y="224" class="label">A 座另做開口／加固 → BA14*</text>
  <text x="24" y="252" class="label muted">天橋同接駁位歸邊份，對返核准圖則</text>
</g>
<text x="32" y="1187" class="foot">* BA14 只適用於無產生新建築物嘅獨立改建範圍。</text>
<text x="32" y="1214" class="foot">依據　BO s.2(1)、s.21 · 屋宇署 2013 年 7 月 29 日通告 · APP-13</text>
        </g>`,
      note: `A&amp;A 係講改建或加建工程；New building 係睇工程有冇產生第 2(1) 條所指嘅新建築物。<a href="https://www.bd.gov.hk/doc/en/resources/codes-and-references/practice-notes-and-circular-letters/circular/CL_AABPe.pdf" target="_blank" rel="noopener noreferrer">屋宇署 2013 年 7 月 29 日通告 ↗</a>`
    }
  ],
  "s24-vs-s31-signboards": [{"caption":"同樣係拆招牌，點解要有 s.24 同 s.31？","ariaLabel":"三個案例：違例貼牆招牌用24；違例伸出街道且公眾利益需要拆改兩條可能重疊；合法伸出街道但因公共工程需拆改用31。","viewBox":"0 0 340 430","svg":"<rect width=\"340\" height=\"430\" rx=\"10\" fill=\"#f1f5f4\"/>\n<g font-family=\"sans-serif\" font-size=\"12\" fill=\"#173328\">\n<rect x=\"8\" y=\"8\" width=\"324\" height=\"125\" rx=\"8\" fill=\"#fff\" stroke=\"#a0b5af\"/>\n<rect x=\"8\" y=\"143\" width=\"324\" height=\"125\" rx=\"8\" fill=\"#fff\" stroke=\"#a0b5af\"/>\n<rect x=\"8\" y=\"278\" width=\"324\" height=\"144\" rx=\"8\" fill=\"#fff\" stroke=\"#a0b5af\"/>\n<g fill=\"#ced8df\" stroke=\"#607789\"><rect x=\"20\" y=\"35\" width=\"48\" height=\"78\"/><rect x=\"20\" y=\"170\" width=\"48\" height=\"78\"/><rect x=\"20\" y=\"306\" width=\"48\" height=\"91\"/></g>\n<g fill=\"#dde3e7\"><rect x=\"83\" y=\"35\" width=\"44\" height=\"78\"/><rect x=\"83\" y=\"170\" width=\"44\" height=\"78\"/><rect x=\"83\" y=\"306\" width=\"44\" height=\"91\"/></g>\n<g stroke=\"#7890a0\" stroke-dasharray=\"5 4\"><path d=\"M105 36v76M105 171v76M105 307v89\"/></g>\n<g stroke=\"#217154\" stroke-dasharray=\"4 3\"><path d=\"M76 35v78M76 170v78M76 306v91\"/></g>\n<g fill=\"#fee2e2\" stroke=\"#b94b42\"><rect x=\"28\" y=\"54\" width=\"32\" height=\"18\" rx=\"2\"/><rect x=\"62\" y=\"189\" width=\"54\" height=\"19\" rx=\"2\"/></g>\n<rect x=\"62\" y=\"326\" width=\"54\" height=\"19\" rx=\"2\" fill=\"#d9eee1\" stroke=\"#217154\"/>\n<g font-size=\"10\" text-anchor=\"middle\"><text x=\"44\" y=\"67\" fill=\"#952d2b\">招牌</text><text x=\"89\" y=\"202\" fill=\"#952d2b\">招牌</text><text x=\"89\" y=\"339\" fill=\"#17563d\">招牌</text><text x=\"104\" y=\"106\">街道</text><text x=\"104\" y=\"241\">街道</text><text x=\"104\" y=\"388\">街道</text></g>\n<g font-size=\"13\" font-weight=\"700\"><text x=\"139\" y=\"27\">A｜違例貼牆招牌</text><text x=\"139\" y=\"162\">B｜違例伸出式招牌</text><text x=\"139\" y=\"297\">C｜合法伸出式招牌</text></g>\n<text x=\"139\" y=\"49\">冇伸出街道</text><text x=\"139\" y=\"68\">但工程本身違例</text><rect x=\"138\" y=\"80\" width=\"179\" height=\"34\" rx=\"5\" fill=\"#dcebf6\"/><text x=\"149\" y=\"101\" font-size=\"13\" font-weight=\"700\" fill=\"#174b73\">s.24：糾正違例</text>\n<text x=\"139\" y=\"184\">工程違例，亦妨礙交通</text><text x=\"139\" y=\"203\">如公眾利益需要拆改</text><rect x=\"138\" y=\"214\" width=\"179\" height=\"34\" rx=\"5\" fill=\"#fff0d9\"/><text x=\"149\" y=\"235\" font-size=\"12\" font-weight=\"700\" fill=\"#89500b\">s.24／s.31 可能重疊</text>\n<text x=\"139\" y=\"320\">原本合法，政府要擴路</text><text x=\"139\" y=\"339\">單憑呢點唔能用 s.24</text><rect x=\"138\" y=\"350\" width=\"179\" height=\"44\" rx=\"5\" fill=\"#def1e6\"/><text x=\"149\" y=\"367\" font-size=\"12\" font-weight=\"700\" fill=\"#17563d\">s.31(2)：公眾利益</text><text x=\"149\" y=\"383\" font-size=\"11\" fill=\"#17563d\">另有 (3)(b) 法定補償</text>\n<text x=\"170\" y=\"411\" font-size=\"11\" text-anchor=\"middle\">圖例：綠色虛線＝示意樓宇地界</text></g>","note":"<strong>最重要：</strong>s.31(1) 訂街道空間嘅建造限制；s.24 係違例工程嘅一般執法機制；s.31(2) 係公眾利益所需嘅伸出物拆改權，唔要求工程本身違例。s.24(1A) 排除按簡化規定展開嘅小型工程，另睇 s.24AA。"}],
  "s31-leased-street": [{"caption":"政府批租街道係咩？｜地界平面示意圖","ariaLabel":"私人屋苑地契範圍以綠色虛線表示，屋苑大廈嘅簷篷伸到屋苑私家街道上空，右邊另一條公家馬路假設位於未批租政府土地。","viewBox":"0 0 340 258","svg":"<rect width=\"340\" height=\"258\" rx=\"10\" fill=\"#f1f5f4\"/>\n<rect x=\"10\" y=\"31\" width=\"218\" height=\"187\" rx=\"5\" fill=\"#e4f4e9\" stroke=\"#217154\" stroke-width=\"2\" stroke-dasharray=\"6 4\"/>\n<text x=\"119\" y=\"21\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#17563d\">私人屋苑 Lot Boundary</text>\n<rect x=\"23\" y=\"67\" width=\"78\" height=\"115\" rx=\"4\" fill=\"#cbd5df\" stroke=\"#64748b\"/>\n<rect x=\"120\" y=\"46\" width=\"92\" height=\"159\" rx=\"3\" fill=\"#e0e5e9\" stroke=\"#81929d\"/>\n<path d=\"M166 48V203\" stroke=\"#fff\" stroke-width=\"2\" stroke-dasharray=\"8 6\"/>\n<rect x=\"244\" y=\"31\" width=\"86\" height=\"187\" rx=\"3\" fill=\"#e0e5e9\" stroke=\"#81929d\"/>\n<path d=\"M287 34V215\" stroke=\"#fff\" stroke-width=\"2\" stroke-dasharray=\"8 6\"/>\n<rect x=\"101\" y=\"84\" width=\"47\" height=\"24\" rx=\"2\" fill=\"#f9c46a\" stroke=\"#a65b09\" stroke-width=\"1.5\"/>\n<text x=\"124\" y=\"76\" font-size=\"12\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#874704\">伸出物</text>\n<g text-anchor=\"middle\" fill=\"#173328\" font-size=\"13\" font-family=\"sans-serif\">\n<text x=\"62\" y=\"121\" font-weight=\"700\">屋苑</text><text x=\"62\" y=\"139\" font-weight=\"700\">大廈</text>\n<rect x=\"122\" y=\"123\" width=\"88\" height=\"58\" rx=\"5\" fill=\"#f8faf9\" stroke=\"#217154\"/>\n<text x=\"166\" y=\"141\" font-weight=\"700\">屋苑街道</text><text x=\"166\" y=\"158\">（私家街道）</text><text x=\"166\" y=\"174\" fill=\"#17563d\" font-size=\"12\">已批租土地</text>\n<rect x=\"247\" y=\"112\" width=\"80\" height=\"58\" rx=\"5\" fill=\"#f8faf9\" stroke=\"#81929d\"/>\n<text x=\"287\" y=\"132\" font-weight=\"700\">公家馬路</text><text x=\"287\" y=\"150\" font-size=\"12\">未批租</text><text x=\"287\" y=\"164\" font-size=\"12\">政府土地</text>\n<text x=\"119\" y=\"235\" font-size=\"12\" fill=\"#17563d\" font-weight=\"700\">Government Lease（政府地契）</text>\n<text x=\"170\" y=\"250\" font-size=\"11\">示意例子：實際土地身份須查地契及地界</text></g>","note":"<strong>重點：</strong>唔係睇條路有冇閘、邊個保養或者公眾可唔可以行；而係睇街道所在土地有冇政府地契。圖中假設屋苑街道屬地契範圍、公家馬路屬未批租土地；唔係所有私家街道都必然係已批租街道。"}],
  "s31-removal-cost-routes": [{"caption":"同一伸出物，兩條代拆追費路線｜s.31(2)／(2A)","ariaLabel":"為公眾利益拆伸出物，左邊直接按二款b段拆，已批租街道不可按本款追費，其他可追費；右邊先出命令，業主不遵從或找不到業主，按二A款可代做及追費。","viewBox":"0 0 340 310","svg":"<rect width=\"340\" height=\"310\" rx=\"10\" fill=\"#f1f5f4\"/>\n<rect x=\"49\" y=\"11\" width=\"242\" height=\"39\" rx=\"7\" fill=\"#d9e8f4\" stroke=\"#496d91\"/>\n<text x=\"170\" y=\"35\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#173b5a\">BD 為公眾利益要移走伸出物</text>\n<g fill=\"none\" stroke=\"#526575\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"><path d=\"M170 50V60H84V72M170 60H256V72\"/><path d=\"M80 68l4 5 4-5m164 0 4 5 4-5\"/><path d=\"M84 115V137m-4-5 4 5 4-5M256 115V137m-4-5 4 5 4-5M256 191V214m-4-5 4 5 4-5\"/></g>\n<g font-family=\"sans-serif\" text-anchor=\"middle\" fill=\"#173328\" font-size=\"13\">\n<rect x=\"8\" y=\"74\" width=\"152\" height=\"41\" rx=\"6\" fill=\"#fff\" stroke=\"#526575\"/><text x=\"84\" y=\"91\" font-weight=\"700\">(2)(b)</text><text x=\"84\" y=\"107\">BD 直接安排拆除</text>\n<rect x=\"180\" y=\"74\" width=\"152\" height=\"41\" rx=\"6\" fill=\"#fff\" stroke=\"#526575\"/><text x=\"256\" y=\"91\" font-weight=\"700\">(2)(a)</text><text x=\"256\" y=\"107\">BD 先出命令</text>\n<rect x=\"8\" y=\"139\" width=\"152\" height=\"63\" rx=\"6\" fill=\"#e0f1e8\" stroke=\"#217154\"/><text x=\"84\" y=\"158\" font-weight=\"700\">已批租街道上空</text><text x=\"84\" y=\"179\" font-weight=\"700\" fill=\"#17603f\">不可按本款追費</text>\n<rect x=\"8\" y=\"210\" width=\"152\" height=\"59\" rx=\"6\" fill=\"#fff0dd\" stroke=\"#ad691d\"/><text x=\"84\" y=\"229\" font-weight=\"700\">其他街道／</text><text x=\"84\" y=\"244\">未批租政府土地</text><text x=\"84\" y=\"260\" font-weight=\"700\" fill=\"#984313\">可按本款追費</text>\n<rect x=\"180\" y=\"139\" width=\"152\" height=\"52\" rx=\"6\" fill=\"#fff\" stroke=\"#526575\"/><text x=\"256\" y=\"158\">業主唔遵從命令</text><text x=\"256\" y=\"178\">或搵唔到業主</text>\n<rect x=\"180\" y=\"216\" width=\"152\" height=\"53\" rx=\"6\" fill=\"#fff0dd\" stroke=\"#ad691d\"/><text x=\"256\" y=\"232\" font-weight=\"700\">(2A) BD 代做</text><text x=\"256\" y=\"250\" font-weight=\"700\" fill=\"#984313\">可向業主追費</text><text x=\"256\" y=\"263\" font-size=\"10\">本款冇批租街道例外</text>\n<text x=\"170\" y=\"287\" font-size=\"11\" font-weight=\"700\">原本依法建造？另查 (3)(b) 法定補償</text><text x=\"170\" y=\"301\" font-size=\"11\">追費同補償係兩件事</text></g>","note":"<strong>分清權力來源：</strong>(2)(b) 係政府直接做，已批租街道有追費例外；(2A) 係業主唔遵從 (2)(a) 命令或搵唔到業主後代做，原文冇重複呢項例外。原本合法伸出物涉及 (3)(b) 補償，須另行判斷。"}],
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
  ],

  "registered-order-transfer": [
    {
      caption: "命令釘契後，代辦費追原業主定買家？",
      ariaLabel: "時間軸由發令畀業主 A、土地註冊處釘契、屋宇署代辦、A 賣樓畀 B 到代辦完工日。已釘契時屋宇署向完工日業主 B 追費；未釘契時向原收令人 A 追費。",
      viewBox: "0 0 360 228",
      svg: `
        <rect width="360" height="228" rx="12" fill="#f1f5f4"/>
        <rect x="194" y="10" width="152" height="22" rx="6" fill="#fdeceb" stroke="#b83b36" stroke-width="1.4"/>
        <text x="270" y="25" fill="#7a1f1c" text-anchor="middle" font-family="sans-serif" font-size="10.8" font-weight="700">關鍵日期（證明書表面證據）</text>
        <path d="M312 32v10m-4-4 4 4 4-4" fill="none" stroke="#b83b36" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
        <line x1="42" y1="54" x2="312" y2="54" stroke="#344c5e" stroke-width="3"/>
        <circle cx="42" cy="54" r="6" fill="#217154"/>
        <circle cx="110" cy="54" r="6" fill="#b7791f"/>
        <circle cx="178" cy="54" r="6" fill="#344c5e"/>
        <circle cx="246" cy="54" r="6" fill="#b7791f"/>
        <circle cx="312" cy="54" r="7" fill="#b83b36"/>
        <g font-family="sans-serif" text-anchor="middle" font-size="11">
          <text x="42" y="74" fill="#173328" font-weight="700">發令</text>
          <text x="42" y="90" fill="#48615b">業主 A</text>
          <text x="110" y="74" fill="#6b440c" font-weight="700">釘契</text>
          <text x="110" y="90" fill="#48615b">註冊摘要</text>
          <text x="178" y="74" fill="#173328" font-weight="700">BD 代辦</text>
          <text x="178" y="90" fill="#48615b">進場施工</text>
          <text x="246" y="74" fill="#6b440c" font-weight="700">轉手</text>
          <text x="246" y="90" fill="#48615b">A 賣畀 B</text>
          <text x="312" y="74" fill="#7a1f1c" font-weight="700">完工日</text>
          <text x="312" y="90" fill="#7a1f1c" font-weight="700">業主 B</text>
        </g>
        <rect x="14" y="104" width="332" height="38" rx="8" fill="#fdeceb" stroke="#b83b36" stroke-width="1.8"/>
        <text x="180" y="128" fill="#7a1f1c" text-anchor="middle" font-family="sans-serif" font-size="11.5" font-weight="700">已釘契：向「代辦完工當日」業主 B 追代辦費</text>
        <rect x="14" y="148" width="332" height="38" rx="8" fill="#e2f1fb" stroke="#256fa1" stroke-width="1.8"/>
        <text x="180" y="172" fill="#134263" text-anchor="middle" font-family="sans-serif" font-size="11.5" font-weight="700">未釘契：唔轉嫁買家，向原收令人 A 追費</text>
        <rect x="14" y="192" width="332" height="26" rx="7" fill="#fff" stroke="#667980" stroke-width="1.5" stroke-dasharray="5 4"/>
        <text x="180" y="209" fill="#48615b" text-anchor="middle" font-family="sans-serif" font-size="11">A 唔遵令嘅刑事檢控唔受賣樓或釘契影響</text>`,
      note: "已登記嘅命令／通知（第 24、24AA、26、26A、27A、27C、28、29A、30B、30C 條）喺代辦期間轉手，屋宇署一律向<strong>完工當日業主</strong>追費；若<strong>買賣合約寫明由賣家負責／彌償</strong>，買家找數後可按第 <strong>33(5)</strong> 條保留憑合約向賣家追討嘅權利（如合約寫明買家現狀自負則冇權向賣家追）。"
    }
  ],

  "s33-cost-charge": [
    {
      caption: "第 33 條：屋宇署點追代辦費？（附加費、利息、釘契排頭位同買家保障）",
      ariaLabel: "代辦完工後屋宇署簽發費用證明書，可加最多 20% 附加費，送達滿 1 個月計 10% 年息，並喺土地註冊處釘契成為優先過銀行按揭嘅第一押記，有權強制賣樓、出租或搵接管人收數；但如果正常買家喺工程完工後、屋宇署未釘契前買入並註冊，事後補釘契對佢無效，唔使幫上手找數；還清全數後屋宇署交文件解釘。",
      viewBox: "0 0 460 368",
      svg: `
        <rect width="460" height="368" rx="12" fill="#f1f5f4"/>
        <g font-family="sans-serif" text-anchor="middle">
          <rect x="14" y="14" width="96" height="56" rx="7" fill="#344c5e"/>
          <text x="62" y="36" fill="#fff" font-size="11" font-weight="700">① 代辦完工</text>
          <text x="62" y="54" fill="#fff" font-size="10.5">工＋料＋監工費</text>

          <rect x="120" y="14" width="104" height="56" rx="7" fill="#fef5de" stroke="#b7791f" stroke-width="1.8"/>
          <text x="172" y="36" fill="#6b440c" font-size="11" font-weight="700">② 發追費證明書</text>
          <text x="172" y="54" fill="#6b440c" font-size="10.5">加最多 20% 附加費</text>

          <rect x="234" y="14" width="104" height="56" rx="7" fill="#e2f1fb" stroke="#256fa1" stroke-width="1.8"/>
          <text x="286" y="36" fill="#134263" font-size="11" font-weight="700">③ 送達滿 1 個月</text>
          <text x="286" y="54" fill="#134263" font-size="10.5">未還起計 10% 年息</text>

          <rect x="348" y="14" width="98" height="56" rx="7" fill="#fdeceb" stroke="#b83b36" stroke-width="1.8"/>
          <text x="397" y="36" fill="#7a1f1c" font-size="11" font-weight="700">④ 土地處釘契</text>
          <text x="397" y="54" fill="#7a1f1c" font-size="10.5">設「第一押記」</text>
        </g>
        <path d="M110 42h10M224 42h10M338 42h10" stroke="#344c5e" stroke-width="2" stroke-linecap="round"/>

        <rect x="14" y="80" width="432" height="56" rx="8" fill="#fff" stroke="#b83b36" stroke-width="1.6"/>
        <g font-family="sans-serif">
          <text x="24" y="98" fill="#7a1f1c" font-size="11" font-weight="700">咩叫「第一押記」（§33(9)(b)）？＝ 釘契兼排最頭位（優先過銀行按揭！）</text>
          <text x="24" y="115" fill="#3a2322" font-size="10.5">政府享有同銀行按揭一樣嘅權力（可強制賣樓、出租或搵接管人收租還債），</text>
          <text x="24" y="130" fill="#3a2322" font-size="10.5">賣樓分錢時政府仲排喺銀行前面先攞返欠款；未還清就極難賣樓或轉按。</text>
        </g>

        <rect x="14" y="146" width="210" height="122" rx="9" fill="#ddf1e7" stroke="#217154" stroke-width="1.6"/>
        <rect x="236" y="146" width="210" height="122" rx="9" fill="#fdeceb" stroke="#b83b36" stroke-width="1.6"/>
        <g font-family="sans-serif" text-anchor="middle">
          <text x="119" y="166" fill="#173328" font-size="11.2" font-weight="700">買家幾時唔使幫上手還？</text>
          <text x="119" y="183" fill="#2d4f43" font-size="10.5">（第 33(9) 條新買家保障）</text>
          <rect x="24" y="191" width="190" height="36" rx="6" fill="#fff" stroke="#217154" stroke-width="1.2"/>
          <text x="119" y="206" fill="#173328" font-size="10.5" font-weight="700">完工後 → 未釘契前 買入註冊</text>
          <text x="119" y="221" fill="#2d4f43" font-size="10.5">畀足市價、查冊未見欠款</text>
          <text x="119" y="245" fill="#217154" font-size="10.6" font-weight="700">✓ 事後補釘契對佢無效</text>
          <text x="119" y="261" fill="#173328" font-size="10.5">✓ 唔使幫上手業主找數</text>

          <text x="341" y="166" fill="#7a1f1c" font-size="11.2" font-weight="700">買家幾時要食埋條數？</text>
          <text x="341" y="183" fill="#7a1f1c" font-size="10.5">（已經釘咗契先買樓）</text>
          <rect x="246" y="191" width="190" height="36" rx="6" fill="#fff" stroke="#b83b36" stroke-width="1.2"/>
          <text x="341" y="206" fill="#7a1f1c" font-size="10.5" font-weight="700">屋宇署釘契之後 先買入</text>
          <text x="341" y="221" fill="#7a1f1c" font-size="10.5">土地查冊明明見到欠款紀錄</text>
          <text x="341" y="245" fill="#7a1f1c" font-size="10.6" font-weight="700">✗ 層樓繼續背住第一押記</text>
          <text x="341" y="261" fill="#7a1f1c" font-size="10.5">✗ 可追新業主或賣樓收數</text>
        </g>

        <rect x="14" y="278" width="432" height="36" rx="8" fill="#e2f1fb" stroke="#256fa1" stroke-width="1.6"/>
        <text x="230" y="300" fill="#134263" text-anchor="middle" font-family="sans-serif" font-size="10.6" font-weight="700">§33(6)+(9) 兩手追數：直接告欠債人還錢 ＋ 釘住層樓收數（可同時用）</text>

        <rect x="14" y="322" width="432" height="36" rx="8" fill="#ddf1e7" stroke="#217154" stroke-width="1.6"/>
        <text x="230" y="344" fill="#173328" text-anchor="middle" font-family="sans-serif" font-size="10.6" font-weight="700">§33(10) 解釘：還清欠款、附加費同利息後，屋宇署向土地處交文件取消登記</text>`,
      note: "<strong>實例：</strong>屋宇署 1 月代拆完但 5 月先釘契，正常買家 3 月市價買入並辦妥註冊（當時查冊未見欠款），5 月張「第一押記」就釘唔到佢；但如果 2 月已釘契，3 月買入就要承受條數。另外，費用證明書（第 33(8) 條）係欠款事實嘅表面證據，除工料費外仲包<strong>監督費</strong>（第 33(2) 條）同最高 <strong>20% 附加費</strong>。"
    }
  ],

  "s33-private-recovery": [
    {
      caption: "第 33(5) 條：交咗錢畀屋宇署，點解有得追／點解冇得追？",
      ariaLabel: "第 33(5) 條分開公法與私法：屋宇署先按法例向法定對象收公帑；第 33(5) 條唔會憑空送追討權，只係保留原本合約、租約或公契嘅追討權。合約寫明賣家包底、租客違規僭建或公契共有人分攤時可追返；但買家明知有令並同意現狀自負時就無權向賣家追。",
      viewBox: "0 0 460 342",
      svg: `
        <rect width="460" height="342" rx="12" fill="#f1f5f4"/>

        <rect x="14" y="12" width="432" height="60" rx="8" fill="#e2f1fb" stroke="#256fa1" stroke-width="1.7"/>
        <text x="230" y="31" fill="#134263" text-anchor="middle" font-family="sans-serif" font-size="11.3" font-weight="700">公法（屋宇署追數）：只按法例搵法定對象先收公帑</text>
        <text x="230" y="48" fill="#1e496b" text-anchor="middle" font-family="sans-serif" font-size="10.5">已釘契命令 → 追完工日業主 B；租客僭建 → 照追業主</text>
        <text x="230" y="64" fill="#48615b" text-anchor="middle" font-family="sans-serif" font-size="10.5">（屋宇署唔會理買賣合約、租約或公契私底下點分帳）</text>

        <path d="M230 72v10m-4-4 4 4 4-4" fill="none" stroke="#b7791f" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>

        <rect x="14" y="84" width="432" height="46" rx="8" fill="#fdf1dc" stroke="#b7791f" stroke-width="1.8"/>
        <text x="230" y="103" fill="#6b440c" text-anchor="middle" font-family="sans-serif" font-size="11.3" font-weight="700">第 33(5) 條真正意思：唔係憑空送追討權！</text>
        <text x="230" y="121" fill="#6b440c" text-anchor="middle" font-family="sans-serif" font-size="10.5">只係保住原本合約／租約／公契下嘅民事追討權</text>

        <rect x="14" y="140" width="210" height="158" rx="8" fill="#ddf1e7" stroke="#217154" stroke-width="1.8"/>
        <g font-family="sans-serif" text-anchor="middle">
          <text x="119" y="160" fill="#173328" font-size="11.2" font-weight="700">✓ 幾時有權追返對方？</text>
          <text x="119" y="177" fill="#217154" font-size="10.5">（有合約／租約／公契依據）</text>
          <text x="119" y="200" fill="#173328" font-size="10.5" font-weight="700">① 合約寫明賣家包底／彌償</text>
          <text x="119" y="216" fill="#48615b" font-size="10.5">查冊見令，賣家簽承諾承擔</text>
          <text x="119" y="239" fill="#173328" font-size="10.5" font-weight="700">② 租客私自違規僭建</text>
          <text x="119" y="255" fill="#48615b" font-size="10.5">業主先交政府再憑租約追回</text>
          <text x="119" y="277" fill="#173328" font-size="10.5" font-weight="700">③ 公契（DMC）共有人分攤</text>
          <text x="119" y="292" fill="#48615b" font-size="10.5">墊支人按公契追法團或業主</text>
        </g>

        <rect x="236" y="140" width="210" height="158" rx="8" fill="#fdeceb" stroke="#b83b36" stroke-width="1.8"/>
        <g font-family="sans-serif" text-anchor="middle">
          <text x="341" y="160" fill="#7a1f1c" font-size="11.2" font-weight="700">✗ 幾時冇權向賣家 A 追？</text>
          <text x="341" y="177" fill="#b83b36" font-size="10.5">（買家自承風險、無合約依據）</text>
          <text x="341" y="206" fill="#7a1f1c" font-size="10.6" font-weight="700">明知查冊有拆改令</text>
          <text x="341" y="224" fill="#7a1f1c" font-size="10.5" font-weight="700">合約寫「現狀買入買家自負」</text>
          <text x="341" y="242" fill="#6e3633" font-size="10.5">（如賣家已經減價賣平層樓）</text>
          <text x="341" y="268" fill="#7a1f1c" font-size="10.6" font-weight="700">→ 買家 B 要自己硬食條數</text>
          <text x="341" y="286" fill="#6e3633" font-size="10.5">§33(5) 唔會變出追 A 權利</text>
        </g>

        <rect x="14" y="306" width="432" height="24" rx="6" fill="#fff" stroke="#667980" stroke-width="1.4"/>
        <text x="230" y="322" fill="#173328" text-anchor="middle" font-family="sans-serif" font-size="10.5" font-weight="700">口訣：公法對政府先找數止息；私法有冇得追，全睇合約點寫</text>`,
      note: "<strong>重點：</strong>第 33(5) 條原文係 <em>without prejudice to his right to recover</em>（不損害原有追討權）。買樓見到土地註冊處有令，如果買賣合約寫明「現狀買入、買家自負」，B 冇得追 A；只有合約另外寫明由賣家負責／彌償，B 先可以憑合約追返。"
    }
  ],

  "s33-9-cap-bonafide": [
    {
      caption: "第 33(9) 條兩大重點圖解：「樓價封頂上限」同「真誠買家」實例",
      ariaLabel: "上半部圖解第 33(9)(a) 條兩個封頂上限：50 萬爛地欠 80 萬時單靠此款最多追 50 萬且追足即解釘；200 萬聯名單位各佔一半時對乙封頂 100 萬。下半部對比真誠買家實例：普通市價買家或銀行於完工後未釘契前註冊受保障，而免費送契、1 蚊轉名避債、串謀接貨或釘契後先買均不受保障。",
      viewBox: "0 0 460 390",
      svg: `
        <rect width="460" height="390" rx="12" fill="#f1f5f4"/>

        <rect x="14" y="12" width="432" height="162" rx="9" fill="#e2f1fb" stroke="#256fa1" stroke-width="1.7"/>
        <text x="230" y="32" fill="#134263" text-anchor="middle" font-family="sans-serif" font-size="11.2" font-weight="700">① 咩叫「上限」（§33(9)(a)）？＝ 最多追到你嗰份樓價，唔使倒貼身家</text>

        <rect x="24" y="42" width="200" height="84" rx="7" fill="#fff" stroke="#256fa1" stroke-width="1.2"/>
        <g font-family="sans-serif" text-anchor="middle">
          <text x="124" y="60" fill="#134263" font-size="10.6" font-weight="700">例 A：爛地只值 50 萬、債欠 80 萬</text>
          <text x="124" y="78" fill="#1e496b" font-size="10.5">新業主接手 → 最多追 50 萬</text>
          <text x="124" y="95" fill="#48615b" font-size="10.5">唔會靠呢款逼佢倒貼 30 萬</text>
          <text x="124" y="113" fill="#217154" font-size="10.5" font-weight="700">追足 50 萬 → 第一押記即失效</text>
        </g>

        <rect x="236" y="42" width="200" height="84" rx="7" fill="#fff" stroke="#256fa1" stroke-width="1.2"/>
        <g font-family="sans-serif" text-anchor="middle">
          <text x="336" y="60" fill="#134263" font-size="10.6" font-weight="700">例 B：聯名單位 200 萬（各佔一半）</text>
          <text x="336" y="78" fill="#1e496b" font-size="10.5">甲乙各佔業權價值 100 萬</text>
          <text x="336" y="95" fill="#48615b" font-size="10.5">就算公用債欠 150 萬</text>
          <text x="336" y="113" fill="#134263" font-size="10.5" font-weight="700">靠 (9)(a) 追乙封頂 100 萬</text>
        </g>

        <rect x="24" y="134" width="412" height="30" rx="6" fill="#eef6fc" stroke="#9ec5e0" stroke-width="1"/>
        <text x="230" y="153" fill="#134263" text-anchor="middle" font-family="sans-serif" font-size="10.5">註：§33(6) 追原欠債人冇上限！如 900 萬債、500 萬樓 → 剩 400 萬照追佢身家</text>

        <rect x="14" y="186" width="432" height="28" rx="7" fill="#fdf1dc" stroke="#b7791f" stroke-width="1.6"/>
        <text x="230" y="204" fill="#6b440c" text-anchor="middle" font-family="sans-serif" font-size="11.1" font-weight="700">② 咩叫「真誠買家」？＝ 唔知情、冇夾埋避債 ＋ 真金白銀正價買樓</text>

        <rect x="14" y="222" width="210" height="156" rx="8" fill="#ddf1e7" stroke="#217154" stroke-width="1.7"/>
        <g font-family="sans-serif" text-anchor="middle">
          <text x="119" y="242" fill="#173328" font-size="11" font-weight="700">✓ 受保障（釘唔到佢）</text>
          <text x="119" y="260" fill="#217154" font-size="10.5">完工後、未釘契前註冊</text>
          <text x="119" y="283" fill="#173328" font-size="10.5" font-weight="700">例 1：普通買家市價買樓</text>
          <text x="119" y="299" fill="#48615b" font-size="10.5">1 月完工、3 月 600 萬買入</text>
          <text x="119" y="315" fill="#48615b" font-size="10.5">5 月先釘契 → 對買家無效</text>
          <text x="119" y="339" fill="#173328" font-size="10.5" font-weight="700">例 2：銀行正常批按揭</text>
          <text x="119" y="355" fill="#48615b" font-size="10.5">3 月查冊乾淨借 400 萬註冊</text>
        </g>

        <rect x="236" y="222" width="210" height="156" rx="8" fill="#fdeceb" stroke="#b83b36" stroke-width="1.7"/>
        <g font-family="sans-serif" text-anchor="middle">
          <text x="341" y="242" fill="#7a1f1c" font-size="11" font-weight="700">✗ 唔受保障（照釘照追）</text>
          <text x="341" y="260" fill="#b83b36" font-size="10.5">防範欠債人靠假轉名走數</text>
          <text x="341" y="283" fill="#7a1f1c" font-size="10.5" font-weight="700">例 3：免費送契／1 蚊轉名</text>
          <text x="341" y="299" fill="#6e3633" font-size="10.5">轉畀老婆或空殼公司避債</text>
          <text x="341" y="315" fill="#6e3633" font-size="10.5">冇真金白銀（非有值代價）</text>
          <text x="341" y="339" fill="#7a1f1c" font-size="10.5" font-weight="700">例 4：夾埋接貨／釘契後買</text>
          <text x="341" y="355" fill="#6e3633" font-size="10.5">2 月已釘契、3 月買要硬食</text>
        </g>`,
      note: "<strong>一句記住：</strong>(a) 段「上限」防止事後接手或小份業主倒貼身家；「真誠買家」保護真金白銀買樓或批按揭嘅無辜者，但攔截送契、1 蚊轉名或夾埋走數。另外，<strong>§33(6) 追原欠債人冇樓價上限</strong>：例 900 萬工程、樓只值 500 萬，剩低 400 萬屋宇署照按 §33(6) 向原欠債人追其他身家或申請破產，唔會因 (9)(a) 封頂白蝕。"
    }
  ],

  "s33-civil-vs-criminal": [
    {
      caption: "第 33(6) 條：點解要民事追討？比起刑事檢控有咩好？",
      ariaLabel: "左右對比第 40 條刑事檢控與第 33(6) 條民事追債：刑事只懲罰犯法，罰款入庫房唔抵工程費、舉證須毫無合理疑點、被告走佬審唔到、檢控時限 12 個月；民事追債可追足本金加附加費及 10% 年息、舉證只需相對可能性並配第 33(8) 條表面證據、失聯可缺席勝訴兼封戶口查封資產破產、時效一般 6 年且可與刑事及第 33(9) 條釘契並行。此外第 33(6) 條追原欠債人無第 33(9)(a) 條樓價上限：例做 900 萬工程但層樓值 500 萬，賣樓收 500 萬後，剩 400 萬仍可按第 33(6) 條追原欠債人其他身家或破產。",
      viewBox: "0 0 460 416",
      svg: `
        <rect width="460" height="416" rx="12" fill="#f1f5f4"/>

        <rect x="14" y="12" width="432" height="36" rx="8" fill="#fdf1dc" stroke="#b7791f" stroke-width="1.6"/>
        <text x="230" y="34" fill="#6b440c" text-anchor="middle" font-family="sans-serif" font-size="11.2" font-weight="700">刑事只係「罰犯法」，收唔返代墊公帑；民事先係「追返實數」</text>

        <rect x="14" y="58" width="210" height="252" rx="9" fill="#fdeceb" stroke="#b83b36" stroke-width="1.7"/>
        <g font-family="sans-serif" text-anchor="middle">
          <text x="119" y="79" fill="#7a1f1c" font-size="11.2" font-weight="700">刑事檢控（§40）</text>
          <text x="119" y="96" fill="#b83b36" font-size="10.5">目的：懲罰唔遵令、起阻嚇</text>

          <text x="119" y="122" fill="#7a1f1c" font-size="10.5" font-weight="700">① 罰款歸庫房，唔抵工程費</text>
          <text x="119" y="138" fill="#6e3633" font-size="10.5">判罰 2 萬，仍蝕代拆費 20 萬</text>

          <text x="119" y="165" fill="#7a1f1c" font-size="10.5" font-weight="700">② 舉證極嚴：毫無合理疑點</text>
          <text x="119" y="181" fill="#6e3633" font-size="10.5">被告可拗「合理辯解」脫罪</text>

          <text x="119" y="208" fill="#7a1f1c" font-size="10.5" font-weight="700">③ 被告走佬就審唔到</text>
          <text x="119" y="224" fill="#6e3633" font-size="10.5">就算坐完監，公帑依然無收</text>

          <text x="119" y="251" fill="#7a1f1c" font-size="10.5" font-weight="700">④ 檢控時限短（§40(8)）</text>
          <text x="119" y="267" fill="#6e3633" font-size="10.5">犯法或發現起 12 個月內告</text>

          <rect x="24" y="280" width="190" height="22" rx="5" fill="#fff" stroke="#b83b36" stroke-width="1.1"/>
          <text x="119" y="295" fill="#7a1f1c" font-size="10.5" font-weight="700">結果：留案底／罰款／坐監</text>
        </g>

        <rect x="236" y="58" width="210" height="252" rx="9" fill="#ddf1e7" stroke="#217154" stroke-width="1.7"/>
        <g font-family="sans-serif" text-anchor="middle">
          <text x="341" y="79" fill="#173328" font-size="11.2" font-weight="700">民事追債（§33(6)）</text>
          <text x="341" y="96" fill="#217154" font-size="10.5">目的：實實在在收返代墊公帑</text>

          <text x="341" y="122" fill="#173328" font-size="10.5" font-weight="700">① 追足本金＋20%＋10% 息</text>
          <text x="341" y="138" fill="#48615b" font-size="10.5">例：實收 24 萬代拆連附加費</text>

          <text x="341" y="165" fill="#173328" font-size="10.5" font-weight="700">② 門檻低：相對可能性衡量</text>
          <text x="341" y="181" fill="#48615b" font-size="10.5">配 §33(8) 證明書當表面證據</text>

          <text x="341" y="208" fill="#173328" font-size="10.5" font-weight="700">③ 失聯可缺席勝訴＋追資產</text>
          <text x="341" y="224" fill="#48615b" font-size="10.5">封戶口、查封資產、申請破產</text>

          <text x="341" y="251" fill="#173328" font-size="10.5" font-weight="700">④ 追討期長：一般 6 年</text>
          <text x="341" y="267" fill="#48615b" font-size="10.5">涉土地押記更可達 12 年</text>

          <rect x="246" y="280" width="190" height="22" rx="5" fill="#fff" stroke="#217154" stroke-width="1.1"/>
          <text x="341" y="295" fill="#173328" font-size="10.5" font-weight="700">結果：冇樓價上限、追到清數</text>
        </g>

        <rect x="14" y="320" width="432" height="26" rx="7" fill="#e2f1fb" stroke="#256fa1" stroke-width="1.6"/>
        <text x="230" y="337" fill="#134263" text-anchor="middle" font-family="sans-serif" font-size="10.5" font-weight="700">兩線並行：§40 刑事罰犯法 ＋ §33(6) 民事追債 ＋ §33(9) 釘契排頭位</text>

        <rect x="14" y="354" width="432" height="50" rx="8" fill="#eef6fc" stroke="#256fa1" stroke-width="1.5"/>
        <text x="230" y="374" fill="#134263" text-anchor="middle" font-family="sans-serif" font-size="10.8" font-weight="700">§33(6) 有冇跟 §33(9)(a) 樓價封頂？冇！（追原欠債人冇上限）</text>
        <text x="230" y="393" fill="#1e496b" text-anchor="middle" font-family="sans-serif" font-size="10.5">例：900 萬債、樓值 500 萬 → 賣樓收 500 萬，剩 400 萬按 §33(6) 照追原欠債人</text>`,
      note: "<strong>面試重點：</strong>刑事同民事唔係二選一，而係分工合作——<strong>第 40 條刑事</strong>負責懲罰唔遵令，<strong>第 33(6) 條民事</strong>負責用較低舉證門檻、較長時效兼直接郁資產嘅方式追回公帑。<strong>第 33(6) 條冇樓價封頂</strong>：就算做咗 900 萬工程而層樓只值 500 萬，賣樓收返 500 萬後，剩低 400 萬仍可按第 33(6) 條追原欠債人其他身家或破產（除非佢真係無力償還破產）。"
    }
  ],

  "bd-cost-recovery-who-pays": [
    {
      caption: "一圖分清：屋宇署（BD）代辦費究竟向邊個 Party 收錢？（業主 vs 租客／商戶 vs 佔用人）",
      ariaLabel: "兩步流程圖分清屋宇署代辦費向邊個收錢。第 1 步睇工程類別：一般僭建、危樓、斜坡、排水及驗樓驗窗一律追業主；招牌按三層次序先追豎牌商戶、次追收牌租人、最後先業主；非招牌簡化小型工程先追委託人如租客且走數唔轉業主；佔用人唔會單憑佔用人身份被追代辦費。第 2 步睇有冇釘契：未釘契或對象係租客商戶追原收令人，已釘契業主令則追代辦完工當日業主。",
      viewBox: "0 0 460 444",
      svg: `
        <rect width="460" height="444" rx="12" fill="#f1f5f4"/>

        <rect x="14" y="12" width="432" height="26" rx="6" fill="#344c5e"/>
        <text x="230" y="29" fill="#fff" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="700">第 1 步：先睇係邊類工程（決定 BD 向邊個 Party 收錢）</text>

        <rect x="14" y="46" width="432" height="68" rx="8" fill="#e2f1fb" stroke="#256fa1" stroke-width="1.7"/>
        <g font-family="sans-serif">
          <text x="24" y="64" fill="#134263" font-size="11" font-weight="700">① 一般僭建／危樓／斜坡／排水／驗樓驗窗 → 一律追「業主」</text>
          <text x="24" y="81" fill="#1e496b" font-size="10.5">包括：§24(2)(a)、§26/26A、§27A/C、§28、§29A、§30B、§30C、§31</text>
          <text x="24" y="98" fill="#48615b" font-size="10.5">附：§27A 地契斜坡追保養人；§29 追臨街業主；業主可按 §33(5) 追租客</text>
        </g>

        <rect x="14" y="122" width="432" height="64" rx="8" fill="#fdf1dc" stroke="#b7791f" stroke-width="1.7"/>
        <g font-family="sans-serif">
          <text x="24" y="140" fill="#6b440c" font-size="11" font-weight="700">② 招牌（§24(2)(c)／§24AA(4)(b)／§30B(6)）→ 三層追數次序</text>
          <text x="24" y="157" fill="#6b440c" font-size="10.5" font-weight="700">1. 豎牌人（商戶／租客） → 搵唔到 → 2. 收牌租人 → 再搵唔到 → 3. 業主</text>
          <text x="24" y="174" fill="#7a531a" font-size="10.5">註：追第 1、2 層時唔會釘業主契，亦唔會因商戶走數自動轉追業主</text>
        </g>

        <rect x="14" y="194" width="432" height="64" rx="8" fill="#efe9fb" stroke="#6b4bb8" stroke-width="1.7"/>
        <g font-family="sans-serif">
          <text x="24" y="212" fill="#3f2678" font-size="11" font-weight="700">③ 簡化小型工程非招牌違規（§24AA(4)(a)）→ 先追委託人</text>
          <text x="24" y="229" fill="#3f2678" font-size="10.5" font-weight="700">1. 委託工程人（可係租客） → 發令時搵唔到先後備 → 2. 業主</text>
          <text x="24" y="246" fill="#553c91" font-size="10.5">註：租客收令後走數唔會自動轉業主；§24B(18) 優先拆可追業主或授權人</text>
        </g>

        <rect x="14" y="266" width="432" height="54" rx="8" fill="#fdeceb" stroke="#b83b36" stroke-width="1.7"/>
        <g font-family="sans-serif">
          <text x="24" y="285" fill="#7a1f1c" font-size="11" font-weight="700">✗ 佔用人（Occupier）：BD 唔會單憑「佔用人」身份向佢追代辦費！</text>
          <text x="24" y="303" fill="#6e3633" font-size="10.5">條例提 Occupier 只係叫停用(§25)、送通知(§27/35) 或用來鎖定邊個業主</text>
        </g>

        <path d="M230 320v12m-4-4 4 4 4-4" fill="none" stroke="#344c5e" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>

        <rect x="14" y="334" width="432" height="98" rx="9" fill="#fff" stroke="#344c5e" stroke-width="1.6"/>
        <text x="230" y="353" fill="#173328" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="700">第 2 步：代辦期間如果賣咗樓，有冇「釘契」決定追上手定新買家</text>

        <rect x="24" y="362" width="200" height="60" rx="7" fill="#ddf1e7" stroke="#217154" stroke-width="1.4"/>
        <g font-family="sans-serif" text-anchor="middle">
          <text x="124" y="381" fill="#173328" font-size="10.6" font-weight="700">未釘契（或對象係租客／商戶）</text>
          <text x="124" y="398" fill="#217154" font-size="10.5">→ 追原本收令嗰個人</text>
          <text x="124" y="413" fill="#48615b" font-size="10.5">（配 §33(6) 民事追債）</text>
        </g>

        <rect x="236" y="362" width="200" height="60" rx="7" fill="#fdeceb" stroke="#b83b36" stroke-width="1.4"/>
        <g font-family="sans-serif" text-anchor="middle">
          <text x="336" y="381" fill="#7a1f1c" font-size="10.6" font-weight="700">已釘契（業主／地契責任人令）</text>
          <text x="336" y="398" fill="#b83b36" font-size="10.5">→ 追「代辦完工當日」業主</text>
          <text x="336" y="413" fill="#6e3633" font-size="10.5">（配 §33(9) 第一押記釘契）</text>
        </g>`,
      note: "<strong>點解唔會亂？</strong>記住兩條鐵律：① <strong>絕大多數情況追業主</strong>，只有「招牌」（§24(2)(c)／24AA(4)(b)／30B(6)）同「簡化小型工程」（§24AA(4)(a)）先會直接追商戶／委託租客（以及 §24B(18) 可追授權人）；② <strong>Occupier（佔用人）本身唔使畀代辦費</strong>，§24(2A)／§30B(5)／§30C(4) 提佔用人只係用來判斷個伸出物／窗歸邊個業主。"
    }
  ],


  "legislation-commencement": [
    {
      caption: "Ordinance、Regulation 同 TM｜訂立、刊憲同生效",
      ariaLabel: "三條時間線比較主體條例、先訂立後審議嘅規例同第39A條技術備忘錄，分別列明立法會有冇通過修訂決議、再刊憲文件同生效時間。",
      viewBox: "0 0 360 1475",
      svg: `
      <rect width="360" height="1475" rx="15" fill="#eff5f8"/>
      <g font-family="'Noto Sans CJK TC', 'Microsoft JhengHei', sans-serif">

        <text x="22" y="36" font-size="24" fill="#112f49" text-anchor="start" font-weight="700"><tspan x="22" dy="0">由訂立到生效</tspan></text>
        <text x="22" y="63" font-size="15" fill="#23405a" text-anchor="start"><tspan x="22" dy="0">立法會幾時介入？修訂後要刊登咩？</tspan></text>
        <rect x="10" y="82" width="340" height="381" rx="12" fill="#fff" stroke="#c2d1dd"/>
        <text x="22" y="111" font-size="19" fill="#153751" text-anchor="start" font-weight="700"><tspan x="22" dy="0">Ordinance｜主體條例</tspan></text>
        <text x="22" y="133" font-size="13" fill="#44627b" text-anchor="start"><tspan x="22" dy="0">《基本法》第 76 條 · Cap. 1 s.20</tspan></text>
        <rect x="22" y="145" width="316" height="56" rx="8" fill="#edf4fa" stroke="#a8bfd5"/>
        <text x="180" y="166" font-size="15" fill="#183d5b" text-anchor="middle" font-weight="700"><tspan x="180" dy="0">提交 Bill（條例草案）</tspan></text>
        <text x="180" y="188" font-size="14" fill="#183d5b" text-anchor="middle"><tspan x="180" dy="0">立法會審議</tspan></text>
        <path d="M180 201V212M98 212H262" fill="none" stroke="#55738a" stroke-width="1.5"/>
        <path d="M98 212V219" fill="none" stroke="#55738a" stroke-width="1.5"/>
        <path d="M94 218h8l-4 6z" fill="#55738a"/>
        <path d="M262 212V219" fill="none" stroke="#55738a" stroke-width="1.5"/>
        <path d="M258 218h8l-4 6z" fill="#55738a"/>
        <rect x="22" y="224" width="152" height="75" rx="8" fill="#edf4fa" stroke="#a8bfd5"/>
        <text x="98" y="245" font-size="15" fill="#183d5b" text-anchor="middle" font-weight="700"><tspan x="98" dy="0">冇通過修訂</tspan></text>
        <text x="98" y="267" font-size="14" fill="#183d5b" text-anchor="middle"><tspan x="98" dy="0">原文交三讀</tspan></text>
        <rect x="186" y="224" width="152" height="75" rx="8" fill="#edf4fa" stroke="#a8bfd5"/>
        <text x="262" y="245" font-size="15" fill="#183d5b" text-anchor="middle" font-weight="700"><tspan x="262" dy="0">通過修訂</tspan></text>
        <text x="262" y="267" font-size="14" fill="#183d5b" text-anchor="middle"><tspan x="262" dy="0">修訂後嘅草案交三讀</tspan></text>
        <path d="M98 299v11h164v-11" fill="none" stroke="#55738a" stroke-width="1.5"/>
        <path d="M180 310V318" fill="none" stroke="#55738a" stroke-width="1.5"/>
        <path d="M176 317h8l-4 6z" fill="#55738a"/>
        <rect x="22" y="323" width="316" height="56" rx="8" fill="#fff3dc" stroke="#cfad68"/>
        <text x="180" y="344" font-size="15" fill="#69420b" text-anchor="middle" font-weight="700"><tspan x="180" dy="0">三讀通過 → 行政長官簽署及公布</tspan></text>
        <text x="180" y="366" font-size="14" fill="#69420b" text-anchor="middle"><tspan x="180" dy="0">刊登通過嘅條例</tspan></text>
        <path d="M180 379V386" fill="none" stroke="#55738a" stroke-width="1.5"/>
        <path d="M176 385h8l-4 6z" fill="#55738a"/>
        <rect x="22" y="391" width="316" height="56" rx="8" fill="#e7f5ec" stroke="#9cbea9"/>
        <text x="180" y="412" font-size="15" fill="#18523b" text-anchor="middle" font-weight="700"><tspan x="180" dy="0">預設刊憲當日生效</tspan></text>
        <text x="180" y="434" font-size="14" fill="#18523b" text-anchor="middle"><tspan x="180" dy="0">另定生效日可寫入條例或另刊公告</tspan></text>
        <rect x="10" y="479" width="340" height="498" rx="12" fill="#fff" stroke="#c2d1dd"/>
        <text x="22" y="508" font-size="19" fill="#153751" text-anchor="start" font-weight="700"><tspan x="22" dy="0">Regulation｜規例</tspan></text>
        <text x="22" y="530" font-size="13" fill="#44627b" text-anchor="start"><tspan x="22" dy="0">先訂立後審議 · Cap. 1 ss.28、34</tspan></text>
        <rect x="22" y="542" width="316" height="56" rx="8" fill="#fff3dc" stroke="#cfad68"/>
        <text x="180" y="563" font-size="15" fill="#69420b" text-anchor="middle" font-weight="700"><tspan x="180" dy="0">獲授權者訂立 → 規例刊憲</tspan></text>
        <text x="180" y="585" font-size="14" fill="#69420b" text-anchor="middle"><tspan x="180" dy="0">預設刊憲當日生效，可另定日期</tspan></text>
        <path d="M180 598V611" fill="none" stroke="#55738a" stroke-width="1.5"/>
        <path d="M176 610h8l-4 6z" fill="#55738a"/>
        <rect x="22" y="616" width="316" height="76" rx="8" fill="#edf4fa" stroke="#a8bfd5"/>
        <text x="180" y="637" font-size="15" fill="#183d5b" text-anchor="middle" font-weight="700"><tspan x="180" dy="0">刊憲後下次會議提交立法會</tspan></text>
        <text x="180" y="659" font-size="14" fill="#183d5b" text-anchor="middle"><tspan x="180" dy="0">一般有 28 日審議期，可延展</tspan><tspan x="180" dy="20">規例可以已經生效</tspan></text>
        <path d="M180 692V707M98 707H262" fill="none" stroke="#55738a" stroke-width="1.5"/>
        <path d="M98 707V717" fill="none" stroke="#55738a" stroke-width="1.5"/>
        <path d="M94 716h8l-4 6z" fill="#55738a"/>
        <path d="M262 707V717" fill="none" stroke="#55738a" stroke-width="1.5"/>
        <path d="M258 716h8l-4 6z" fill="#55738a"/>
        <rect x="22" y="722" width="152" height="149" rx="8" fill="#e7f5ec" stroke="#9cbea9"/>
        <text x="98" y="743" font-size="15" fill="#18523b" text-anchor="middle" font-weight="700"><tspan x="98" dy="0">冇修訂決議</tspan></text>
        <text x="98" y="765" font-size="14" fill="#18523b" text-anchor="middle"><tspan x="98" dy="0">維持原定生效安排</tspan><tspan x="98" dy="20">如果已生效，照用</tspan><tspan x="98" dy="20">毋須因審議完</tspan><tspan x="98" dy="20">再刊憲</tspan></text>
        <rect x="186" y="722" width="152" height="149" rx="8" fill="#fff3dc" stroke="#cfad68"/>
        <text x="262" y="743" font-size="15" fill="#69420b" text-anchor="middle" font-weight="700"><tspan x="262" dy="0">通過修訂決議</tspan></text>
        <text x="262" y="765" font-size="14" fill="#69420b" text-anchor="middle"><tspan x="262" dy="0">再刊憲：修訂決議</tspan><tspan x="262" dy="20">規例自刊憲日起</tspan><tspan x="262" dy="20">視為已修訂</tspan><tspan x="262" dy="20">已按規例做嘅事</tspan><tspan x="262" dy="20">照受保障</tspan></text>
        <text x="22" y="902" font-size="14" fill="#23405a" text-anchor="start"><tspan x="22" dy="0">如果規例本身定咗較後生效日，</tspan><tspan x="22" dy="21">修訂決議刊憲後，規例仍按適用嘅</tspan><tspan x="22" dy="21">生效條文開始實施。</tspan></text>
        <rect x="10" y="993" width="340" height="466" rx="12" fill="#fff" stroke="#c2d1dd"/>
        <text x="22" y="1022" font-size="19" fill="#153751" text-anchor="start" font-weight="700"><tspan x="22" dy="0">Technical Memorandum｜TM</tspan></text>
        <text x="22" y="1044" font-size="13" fill="#44627b" text-anchor="start"><tspan x="22" dy="0">監工計劃技術備忘錄 · BO s.39A</tspan></text>
        <rect x="22" y="1056" width="316" height="56" rx="8" fill="#fff3dc" stroke="#cfad68"/>
        <text x="180" y="1077" font-size="15" fill="#69420b" text-anchor="middle" font-weight="700"><tspan x="180" dy="0">發展局局長發出 → TM 全文刊憲</tspan></text>
        <text x="180" y="1099" font-size="14" fill="#69420b" text-anchor="middle"><tspan x="180" dy="0">首次刊憲時仍未生效</tspan></text>
        <path d="M180 1112V1125" fill="none" stroke="#55738a" stroke-width="1.5"/>
        <path d="M176 1124h8l-4 6z" fill="#55738a"/>
        <rect x="22" y="1130" width="316" height="56" rx="8" fill="#edf4fa" stroke="#a8bfd5"/>
        <text x="180" y="1151" font-size="15" fill="#183d5b" text-anchor="middle" font-weight="700"><tspan x="180" dy="0">刊憲後下次會議提交立法會</tspan></text>
        <text x="180" y="1173" font-size="14" fill="#183d5b" text-anchor="middle"><tspan x="180" dy="0">一般有 28 日審議期，可延展</tspan></text>
        <path d="M180 1186V1201M98 1201H262" fill="none" stroke="#55738a" stroke-width="1.5"/>
        <path d="M98 1201V1211" fill="none" stroke="#55738a" stroke-width="1.5"/>
        <path d="M94 1210h8l-4 6z" fill="#55738a"/>
        <path d="M262 1201V1211" fill="none" stroke="#55738a" stroke-width="1.5"/>
        <path d="M258 1210h8l-4 6z" fill="#55738a"/>
        <rect x="22" y="1216" width="152" height="120" rx="8" fill="#e7f5ec" stroke="#9cbea9"/>
        <text x="98" y="1237" font-size="15" fill="#18523b" text-anchor="middle" font-weight="700"><tspan x="98" dy="0">冇修訂決議</tspan></text>
        <text x="98" y="1259" font-size="14" fill="#18523b" text-anchor="middle"><tspan x="98" dy="0">審議期完結時生效</tspan><tspan x="98" dy="20">如有延展就等延展期完</tspan><tspan x="98" dy="20">毋須為原文再刊憲</tspan></text>
        <rect x="186" y="1216" width="152" height="120" rx="8" fill="#fff3dc" stroke="#cfad68"/>
        <text x="262" y="1237" font-size="15" fill="#69420b" text-anchor="middle" font-weight="700"><tspan x="262" dy="0">通過修訂決議</tspan></text>
        <text x="262" y="1259" font-size="14" fill="#69420b" text-anchor="middle"><tspan x="262" dy="0">再刊憲：修訂決議</tspan><tspan x="262" dy="20">修訂後版本預設</tspan><tspan x="262" dy="20">決議刊憲當日生效</tspan></text>
        <text x="22" y="1364" font-size="14" fill="#23405a" text-anchor="start"><tspan x="22" dy="0">兩邊都可以由局長指定較後生效日</tspan><tspan x="22" dy="21">可以直接寫入 TM，或另發生效公告。</tspan><tspan x="22" dy="21">立法會通過延展決議，該決議亦要刊憲。</tspan></text>
      </g>
      `,
      note: "2009 年監工計劃 TM 首次刊憲後，立法會冇通過修訂決議。局長其後另刊生效公告，指定 2010 年 12 月 31 日生效。見 <a href=\"https://www.legco.gov.hk/yr10-11/english/hc/papers/hc0121cb2-852-e.pdf#page=24\" target=\"_blank\" rel=\"noopener noreferrer\">立法會文件</a>。法例依據係 <a href=\"https://www.elegislation.gov.hk/hk/cap1\" target=\"_blank\" rel=\"noopener noreferrer\">Cap. 1 ss.20、28、34</a> 同 <a href=\"https://www.elegislation.gov.hk/hk/cap123\" target=\"_blank\" rel=\"noopener noreferrer\">BO s.39A</a>。"
    }
  ],
  "s38-ordinance-vs-regulation": [
    {
      caption: "第 38 條：Cap. 123 主體條例 vs Cap. 123A–123Q 附屬規例（立法程序・刑事效力・§38(4) 封頂）",
      ariaLabel: "對比圖：香港法例第 123 章《建築物條例》係主體條例，須經立法會三讀；按第 38 條訂立嘅第 123A 至 123Q 章係附屬規例，由發展局局長經先訂立後審議更新，唔可以改主體條例。兩者同樣係成文法並有刑事法律效力，有別於非法定實務守則及作業備考。規例刑罰受第 38(4) 條封頂，最高第 6 級罰款 10 萬元、每日罰 5 千元及監禁 2 年，而第 38(1B) 條則係行會訂立上訴規例。",
      viewBox: "0 0 460 448",
      svg: `
        <rect width="460" height="448" rx="12" fill="#f1f5f4"/>

        <rect x="14" y="12" width="432" height="36" rx="8" fill="#173328"/>
        <text x="230" y="34" fill="#fff" text-anchor="middle" font-family="sans-serif" font-size="10.6" font-weight="700">Cap. 123 主體條例 (Ordinance) vs Cap. 123A–Q 附屬規例 (Regulations)</text>

        <rect x="14" y="58" width="210" height="244" rx="8" fill="#ddf1e7" stroke="#217154" stroke-width="1.8"/>
        <g font-family="sans-serif" text-anchor="middle">
          <text x="119" y="79" fill="#173328" font-size="11.3" font-weight="700">主體條例 Ordinance</text>
          <text x="119" y="96" fill="#217154" font-size="10.5" font-weight="700">香港法例第 123 章（Cap. 123）</text>
          <rect x="24" y="105" width="190" height="24" rx="5" fill="#fff" stroke="#217154" stroke-width="1.2"/>
          <text x="119" y="121" fill="#173328" font-size="10.5" font-weight="700">Primary Legislation（主體法例）</text>
          <text x="119" y="146" fill="#173328" font-size="10.5" font-weight="700">① 定法律骨架與基本權力</text>
          <text x="119" y="162" fill="#48615b" font-size="10.5">註冊名冊制度、執法及上訴架構</text>
          <text x="119" y="185" fill="#173328" font-size="10.5" font-weight="700">② 立法會「三讀」制定／修訂</text>
          <text x="119" y="201" fill="#48615b" font-size="10.5">逐條審議表決，程序嚴謹較慢</text>
          <text x="119" y="224" fill="#173328" font-size="10.5" font-weight="700">③ §38(1) 唔可以改主體條例</text>
          <text x="119" y="240" fill="#48615b" font-size="10.5">只能改下面附屬規例，不跨級</text>
          <text x="119" y="263" fill="#173328" font-size="10.5" font-weight="700">④ 刑事效力無規例封頂</text>
          <text x="119" y="279" fill="#48615b" font-size="10.5">例如 §40 最高罰 $100 萬／200 萬</text>
          <text x="119" y="295" fill="#217154" font-size="10.5">例：§3 註冊、§24 清拆令、§33 追數</text>
        </g>

        <rect x="236" y="58" width="210" height="244" rx="8" fill="#e2f1fb" stroke="#256fa1" stroke-width="1.8"/>
        <g font-family="sans-serif" text-anchor="middle">
          <text x="341" y="79" fill="#134263" font-size="11.3" font-weight="700">附屬規例 Regulations</text>
          <text x="341" y="96" fill="#256fa1" font-size="10.5" font-weight="700">第 123A–123Q 章（Cap. 123A–Q）</text>
          <rect x="246" y="105" width="190" height="24" rx="5" fill="#fff" stroke="#256fa1" stroke-width="1.2"/>
          <text x="341" y="121" fill="#134263" font-size="10.5" font-weight="700">Subsidiary Legislation（§38）</text>
          <text x="341" y="146" fill="#134263" font-size="10.5" font-weight="700">① 寫技術標準、圖則及程序</text>
          <text x="341" y="162" fill="#1e496b" font-size="10.5">表格、註冊細則、小型工程項目表</text>
          <text x="341" y="185" fill="#134263" font-size="10.5" font-weight="700">② 「先訂立後審議」更新</text>
          <text x="341" y="201" fill="#1e496b" font-size="10.5">局長訂立後交立法會省覽即可</text>
          <text x="341" y="224" fill="#134263" font-size="10.5" font-weight="700">③ §38(1) 原文授權句</text>
          <text x="341" y="240" fill="#1e496b" font-size="10.5">“The Secretary may by regulation…”</text>
          <text x="341" y="263" fill="#134263" font-size="10.5" font-weight="700">④ 同樣有刑事效力但受封頂</text>
          <text x="341" y="279" fill="#1e496b" font-size="10.5">上限受 §38(4) 限制，不可無限加刑</text>
          <text x="341" y="295" fill="#256fa1" font-size="10.5">例：123A 管理、123B 建造、123N 小型</text>
        </g>

        <rect x="14" y="312" width="432" height="54" rx="8" fill="#fdf1dc" stroke="#b7791f" stroke-width="1.7"/>
        <g font-family="sans-serif" text-anchor="middle">
          <text x="230" y="330" fill="#6b440c" font-size="11.0" font-weight="700">條例 &amp; 規例均屬法定成文法（有刑事效力）≠ CoP／PNAP</text>
          <text x="230" y="346" fill="#6b440c" font-size="10.5">實務守則（CoP）及作業備考（PNAP）只屬非法定指引，無直接刑事效力</text>
          <text x="230" y="361" fill="#6b440c" font-size="10.5">註冊制度「骨架」喺 Cap. 123 §3/8；申請細則及表格放喺 Cap. 123A/123N</text>
        </g>

        <rect x="14" y="374" width="432" height="62" rx="8" fill="#fff" stroke="#256fa1" stroke-width="1.6"/>
        <g font-family="sans-serif" text-anchor="middle">
          <text x="230" y="393" fill="#134263" font-size="11.0" font-weight="700">「主體條例封頂」與常見條文混淆位（睇實 §38(4) vs §38(1B)）</text>
          <text x="230" y="410" fill="#173328" font-size="10.5">✓ 第 38(4) 條：規例刑罰封頂 = 第 6 級罰款 $10 萬 ＋ 日罰 $5 千 ＋ 監禁 2 年</text>
          <text x="230" y="427" fill="#48615b" font-size="10.5">ⓘ 第 38(1B) 條：另係授權行政長官會同行政會議訂立上訴規例（Cap. 123L）</text>
        </g>`,
      note: "<strong>實戰記法：</strong>考試／面試被問點解第 123 章講咗註冊仲要規例？記住「<strong>條例寫骨架（權力／名冊），規例寫手腳（表格／細則／技術標準），CoP／PNAP 係非法定實務參考</strong>」。違反規例一樣可以刑事檢控，只係最高罰則受<strong>第 38(4) 條</strong>封頂（第 6 級 $100,000 ＋ 日罰 $5,000 ＋ 監禁 2 年）。"
    }
  ],

  "exco-structure": [
    {
      caption: "香港行政會議（ExCo）架構與運作｜點解 Cap. 123 要「行政長官會同行政會議」",
      ariaLabel: "香港行政會議架構與運作圖：根據基本法第54至56條，行政會議係協助行政長官決策嘅法定最高決策核心（內閣），並非私人智囊團（特首政策組）。標準38人架構包括主席行政長官1人、官守議員21人標準架構（3司3副司15局長）及非官守議員16人（設1位召集人）。實行保密及集體負責制，重要決策、法案及附屬法例必先徵詢行會意見。喺建築物條例中，發展局局長按第38(1)條訂一般技術規例，而收費規例第38(1A)、上訴規例第38(1B)及附表7定額罰款第40(1BG)條則由行政長官會同行政會議訂立。",
      viewBox: "0 0 460 444",
      svg: `
        <rect width="460" height="444" rx="12" fill="#f1f5f4"/>

        <rect x="14" y="12" width="432" height="36" rx="8" fill="#173328"/>
        <text x="230" y="34" fill="#fff" text-anchor="middle" font-family="sans-serif" font-size="10.8" font-weight="700">香港行政會議 (ExCo) 架構與運作｜《基本法》第 54–56 條</text>

        <rect x="14" y="56" width="432" height="44" rx="8" fill="#fdf1dc" stroke="#b7791f" stroke-width="1.7"/>
        <g font-family="sans-serif" text-anchor="middle">
          <text x="230" y="75" fill="#6b440c" font-size="11.0" font-weight="700">主席（1 人）：行政長官（每 5 年換屆，標準約 38 人，非公務員）</text>
          <text x="230" y="92" fill="#6b440c" font-size="10.5">法定「最高決策核心（內閣）」≠ 特首政策組（私人智囊團）｜通常每周開會</text>
        </g>

        <path d="M119 100v12 M341 100v12" fill="none" stroke="#667980" stroke-width="1.6"/>
        <polygon points="115,110 119,116 123,110" fill="#667980"/>
        <polygon points="337,110 341,116 345,110" fill="#667980"/>

        <rect x="14" y="116" width="210" height="122" rx="8" fill="#ddf1e7" stroke="#217154" stroke-width="1.8"/>
        <g font-family="sans-serif" text-anchor="middle">
          <text x="119" y="136" fill="#173328" font-size="11.1" font-weight="700">官守議員（21 人標準架構）</text>
          <rect x="24" y="144" width="190" height="22" rx="5" fill="#fff" stroke="#217154" stroke-width="1.2"/>
          <text x="119" y="159" fill="#217154" font-size="10.5" font-weight="700">問責官員（按實任／空缺微調）</text>
          <text x="119" y="184" fill="#173328" font-size="10.5" font-weight="700">• 3 司司長 ＋ 3 副司長</text>
          <text x="119" y="202" fill="#173328" font-size="10.5" font-weight="700">• 15 個政策局局長（含發展局）</text>
          <text x="119" y="224" fill="#48615b" font-size="10.5">職責：提出政策、解釋與執行</text>
        </g>

        <rect x="236" y="116" width="210" height="122" rx="8" fill="#e2f1fb" stroke="#256fa1" stroke-width="1.8"/>
        <g font-family="sans-serif" text-anchor="middle">
          <text x="341" y="136" fill="#134263" font-size="11.1" font-weight="700">非官守議員（現任 16 人）</text>
          <rect x="246" y="144" width="190" height="22" rx="5" fill="#fff" stroke="#256fa1" stroke-width="1.2"/>
          <text x="341" y="159" fill="#256fa1" font-size="10.5" font-weight="700">設 1 位非官守議員召集人</text>
          <text x="341" y="184" fill="#134263" font-size="10.5" font-weight="700">• 立法會議員、政黨及專業界代表</text>
          <text x="341" y="202" fill="#134263" font-size="10.5">• 無外國居留權之永久中國公民</text>
          <text x="341" y="224" fill="#1e496b" font-size="10.5">職責：反映政商界意見兼立會護航</text>
        </g>

        <rect x="14" y="248" width="432" height="88" rx="8" fill="#fff" stroke="#667980" stroke-width="1.6"/>
        <g font-family="sans-serif" text-anchor="middle">
          <text x="230" y="267" fill="#173328" font-size="10.9" font-weight="700">運作原則與現實制衡（《基本法》第 56 條）</text>
          <text x="230" y="286" fill="#173328" font-size="10.5">① 法定必經：重要決策、法案、附屬法例必先諮詢（人事／紀律／緊急例外）</text>
          <text x="230" y="304" fill="#173328" font-size="10.5">② 保密 &amp; 集體負責：閉門開會，個人身分發表意見，拍板後對外口徑一致</text>
          <text x="230" y="322" fill="#6b440c" font-size="10.5">③ 最終拍板 vs 現實：不採納多數須記理由；實戰求共識免辭職或立會死火</text>
        </g>

        <rect x="14" y="344" width="432" height="88" rx="8" fill="#f6f8fa" stroke="#256fa1" stroke-width="1.6"/>
        <g font-family="sans-serif" text-anchor="middle">
          <text x="230" y="363" fill="#134263" font-size="10.9" font-weight="700">與《建築物條例》（Cap. 123）分權：局長 vs 行政會議 vs 特首</text>
          <text x="230" y="382" fill="#217154" font-size="10.5">• 發展局局長（§38(1)）：一般建築技術、圖則、小型工程及驗樓規例</text>
          <text x="230" y="400" fill="#134263" font-size="10.5">• 特首會同行會：§38(1A)/(3A) 收費、§38(1B) 上訴 123L、§40(1BG) 附表 7</text>
          <text x="230" y="418" fill="#48615b" font-size="10.5">• 單獨「特首」（人事免經行會）：§5A／11A／45／48 委任委員及審裁團</text>
        </g>`,
      note: "<strong>法例定義：</strong>《釋義及通則條例》（第 1 章）第 3 條訂明，「行政長官會同行政會議」即<strong>行政長官經徵詢行政會議的意見而行事</strong>。因為公眾收費（§38(1A)）、上訴程序獨立性（§38(1B) Cap. 123L）同驗窗定額罰款（§40(1BG)）關乎全港利益與獨立性，法例刻意唔由單一政策局局長決定，而要上呈行政會議把關；詳見 <a href=\"https://www.ceo.gov.hk/exco/chi/\" target=\"_blank\" rel=\"noopener noreferrer\">行政長官辦公室：香港特別行政區行政會議 ↗</a>。"
    }
  ],

  "building-works-scope": [
    {
      caption: "第 2(1) 條：甚麼是「建築工程 (Building Works)」？法定範圍・BD/APSEC・真實案例",
      ariaLabel: "建築工程範圍與實例圖：第2(1)條包括建樓、地盤平整、附表5地區土地勘測、地基、修葺、拆卸、改動加建及排水工程，分流為第14(1)條入則、123N小型工程及第41(3)條受41(3D)約束之豁免。列出BD及APSEC討論論壇ADF 3/2026機電平台、1/2026有色地、2/2024豁免工程、2/2022地下改渠BA6、4/2023鐵路區及1/2024幕牆指引，以及終院Mariner案、日出康城、城大綠化屋頂同紅山半島實例。",
      viewBox: "0 0 460 450",
      svg: `
        <rect width="460" height="450" rx="12" fill="#f1f5f4"/>

        <rect x="14" y="12" width="432" height="36" rx="8" fill="#173328"/>
        <text x="230" y="34" fill="#fff" text-anchor="middle" font-family="sans-serif" font-size="10.7" font-weight="700">甚麼是「建築工程 (Building Works)」？法定範圍・APSEC・實例</text>

        <rect x="14" y="56" width="432" height="84" rx="8" fill="#ddf1e7" stroke="#217154" stroke-width="1.8"/>
        <g font-family="sans-serif" text-anchor="middle">
          <text x="230" y="75" fill="#173328" font-size="10.9" font-weight="700">第 2(1) 條開放式定義 ＋ 三層合規分流</text>
          <text x="230" y="94" fill="#173328" font-size="10.5">蓋括：建樓、平整、附表 5 地區土地勘測(GI)、地基、修葺、拆卸、改建、排水</text>
          <text x="230" y="112" fill="#217154" font-size="10.5" font-weight="700">① 一般：§14(1) 批圖同意 ｜ ② 小型：123N 簡化 ｜ ③ 豁免：§41(3)/(3B)/(3C)</text>
          <text x="230" y="130" fill="#7a1f1c" font-size="10.5" font-weight="700">紅線（§41(3D)）：即使非結構免批圖，工程亦絕不可違反任何《建築物規例》</text>
        </g>

        <rect x="14" y="148" width="432" height="132" rx="8" fill="#e2f1fb" stroke="#256fa1" stroke-width="1.8"/>
        <g font-family="sans-serif" text-anchor="middle">
          <text x="230" y="167" fill="#134263" font-size="10.9" font-weight="700">BD 會議／APSEC 討論論壇（ADF）及 PNAP 實務演繹</text>
          <text x="230" y="187" fill="#134263" font-size="10.5">• ADF 3/2026 機電檢修平台：非小型／豁免須 §14(1) 入則（可用 ADM-23 快審）</text>
          <text x="230" y="205" fill="#134263" font-size="10.5">• ADF 1/2026 地契有色地：§41(1)(ba) 業主須保養官地即使移交仍受 BO 管</text>
          <text x="230" y="223" fill="#1e496b" font-size="10.5">• ADF 2/2024 A&amp;A 夾豁免：除非阻礙施工，否則無須先完豁免才批 A&amp;A 同意</text>
          <text x="230" y="241" fill="#1e496b" font-size="10.5">• ADF 2/2022 地下改渠臨時開挖：仍屬 A&amp;A 建築工程，AP 須交 Form BA6</text>
          <text x="230" y="259" fill="#1e496b" font-size="10.5">• ADF 4/2023 &amp; 1/2024：鐵路區外深挖整體設條件；123Q §26 分幕牆與飾面</text>
        </g>

        <rect x="14" y="288" width="432" height="148" rx="8" fill="#fdeceb" stroke="#b83b36" stroke-width="1.7"/>
        <g font-family="sans-serif" text-anchor="middle">
          <text x="230" y="307" fill="#7a1f1c" font-size="10.9" font-weight="700">終審法院判例 ＋ 香港真實新聞／紀律實例</text>
          <text x="230" y="328" fill="#7a1f1c" font-size="10.5" font-weight="700">• 終院 Mariner (2007)：露天屋頂不屬「樓宇內」；涉結構失 §41(3)（催生 MWCS）</text>
          <text x="230" y="349" fill="#6e3633" font-size="10.5">• 日出康城拆結構牆（2023–25）：非豁免亦非小型，業主/承建/設計師共罰 $44 萬</text>
          <text x="230" y="370" fill="#6e3633" font-size="10.5">• 城大綠化屋頂倒塌（2017/20）：托盤連重鋪積水致塌；未批重鋪罰研訊費 $88 萬</text>
          <text x="230" y="391" fill="#6e3633" font-size="10.5">• 紅山半島獨立屋（2023–26）：花園/平台/花棚/泳池僭建，控 30 幢已 24 宗定罪</text>
          <rect x="24" y="402" width="412" height="24" rx="5" fill="#fff" stroke="#b83b36" stroke-width="1.2"/>
          <text x="230" y="418" fill="#7a1f1c" font-size="10.5" font-weight="700">口訣：唔止睇叫唔叫「裝修」或「可移動」——睇地點、荷載結構、排水同規例</text>
        </g>`,
      note: "<strong>面試重點：</strong>判斷係咪受管 <strong>Building Works</strong>，唔好只背「起樓拆牆」：① 露天屋頂／天台加建睇 <em>Mariner</em> (2007)；② 綠化屋頂重鋪睇城大案及 BD《樓宇綠化簡易指引》；③ 地契界外有色官地睇 ADF 1/2026（§41(1)(ba)）；④ 室內唔郁主力牆但封死走火門一樣被 §41(3D) 攔截；詳見屋宇署 <a href=\"https://www.bd.gov.hk/tc/resources/codes-and-references/practice-notes-and-circular-letters/index_pnap.html\" target=\"_blank\" rel=\"noopener noreferrer\">PNAP 及業界通告函件 ↗</a>。"
    }
  ],

  "street-works-scope": [
    {
      caption: "第 2(1) 條：甚麼是「街道工程 (Street Works)」？公私界線・APSEC・私家街實例",
      ariaLabel: "街道工程範圍與實例圖：對比第123G章屋宇署監管嘅私家街道、通路及第30(4)條街道出入口，同按第41(1)(c)條豁免嘅公眾道路或純發展內EVA車路。列出BD及APSEC討論論壇ADF 3/2016、3/2021、2/2022、PNAP APP-124指明街道、1/2024後巷阻塞，以及香港木星街與熙和街私家街實例、第29(7)條退地門檻同臨街業主按闊度及面積分攤追費。",
      viewBox: "0 0 460 458",
      svg: `
        <rect width="460" height="458" rx="12" fill="#f1f5f4"/>

        <rect x="14" y="12" width="432" height="36" rx="8" fill="#173328"/>
        <text x="230" y="34" fill="#fff" text-anchor="middle" font-family="sans-serif" font-size="10.7" font-weight="700">甚麼是「街道工程 (Street Works)」？公私界線・APSEC・私家街實例</text>

        <rect x="14" y="56" width="210" height="128" rx="8" fill="#ddf1e7" stroke="#217154" stroke-width="1.8"/>
        <g font-family="sans-serif" text-anchor="middle">
          <text x="119" y="76" fill="#173328" font-size="10.9" font-weight="700">受 BO 管（屋宇署 Cap. 123G）</text>
          <rect x="24" y="84" width="190" height="22" rx="5" fill="#fff" stroke="#217154" stroke-width="1.2"/>
          <text x="119" y="99" fill="#217154" font-size="10.5" font-weight="700">私家街道 / 通路 / §30(4) 出入口</text>
          <text x="119" y="124" fill="#173328" font-size="10.5">• 建造、平整、鋪路、排水、照明</text>
          <text x="119" y="142" fill="#173328" font-size="10.5">• 須按 §14(1) 委 AP + RGBC 批圖</text>
          <text x="119" y="160" fill="#173328" font-size="10.5">• 鑿牆開新車路（§30(4)）同屬街工</text>
          <text x="119" y="177" fill="#7a1f1c" font-size="10.5">• 配套街未起妥：§21(6)(b) 拒發 OP</text>
        </g>

        <rect x="236" y="56" width="210" height="128" rx="8" fill="#e2f1fb" stroke="#256fa1" stroke-width="1.8"/>
        <g font-family="sans-serif" text-anchor="middle">
          <text x="341" y="76" fill="#134263" font-size="10.9" font-weight="700">不屬 BO 街道工程（公眾／內路）</text>
          <rect x="246" y="84" width="190" height="22" rx="5" fill="#fff" stroke="#256fa1" stroke-width="1.2"/>
          <text x="341" y="99" fill="#256fa1" font-size="10.5" font-weight="700">公眾街 §41(1)(c) ／ 純內部 EVA</text>
          <text x="341" y="124" fill="#134263" font-size="10.5">• 政府擁有兼保養：路政署 HyD 管</text>
          <text x="341" y="142" fill="#134263" font-size="10.5">• 純屋苑內車路/EVA：免 123G §4</text>
          <text x="341" y="160" fill="#1e496b" font-size="10.5">• 政府收回鋪路多按 Cap. 370 辦理</text>
          <text x="341" y="177" fill="#6b440c" font-size="10.5">• 注意：公眾可行/掘頭路仍可屬私街</text>
        </g>

        <rect x="14" y="192" width="432" height="126" rx="8" fill="#fff" stroke="#667980" stroke-width="1.6"/>
        <g font-family="sans-serif" text-anchor="middle">
          <text x="230" y="211" fill="#173328" font-size="10.9" font-weight="700">BD 會議／APSEC（ADF）及 PNAP APP-124 實務演繹</text>
          <text x="230" y="231" fill="#173328" font-size="10.5">• ADF 3/2016 &amp; 3/2021：純 EVA 非私家街免 123G 行人路；兼作私街即必須跟</text>
          <text x="230" y="250" fill="#173328" font-size="10.5">• ADF 2/2022（NDA 未來街）：載於 OZP/刊憲兼有地契進出權可批圖，OP 前交 HyD</text>
          <text x="230" y="269" fill="#134263" font-size="10.5">• PNAP APP-124（指明街道）：未完工 §21(6) 拒 OP，建成後永久不可覆蓋取消</text>
          <text x="230" y="288" fill="#48615b" font-size="10.5">• ADF 1/2024（後巷）&amp; 4/2021：塞閘後巷不當 MoE/FSAP；EVA 下構造計足荷載</text>
          <text x="230" y="307" fill="#48615b" font-size="10.5">• ADF 2/2024：無高空墮物風險嘅建築／街道工程申請圍板可審視水馬替代</text>
        </g>

        <rect x="14" y="326" width="432" height="120" rx="8" fill="#fdf1dc" stroke="#b7791f" stroke-width="1.7"/>
        <g font-family="sans-serif" text-anchor="middle">
          <text x="230" y="345" fill="#6b440c" font-size="10.9" font-weight="700">香港私家街實例・§29(7) 退地門檻・臨街業主分攤追數</text>
          <text x="230" y="365" fill="#6b440c" font-size="10.5">• 立法會實例（木星街/熙和街）：外伸露台＋業權碎剔出收回，保養仍歸業主</text>
          <text x="230" y="384" fill="#6b440c" font-size="10.5">• 政府清潔 ≠ 接管：食環署約為 58 條私家街掃街，修路換渠仍係 §29 法定義務</text>
          <text x="230" y="403" fill="#6b440c" font-size="10.5">• §29(7) 難退地：須零按揭零限制交還路地＋先清妥 §29(2)(a) 令＋不令地積超標</text>
          <text x="230" y="422" fill="#7a1f1c" font-size="10.5" font-weight="700">• 追數（§24(2)(b)/§29(6)/§33）：私街按臨街闊度、通路按地段面積追臨街業主</text>
        </g>`,
      note: "<strong>實戰記法：</strong>遇到涉及行車道／巷仔／行人路嘅個案，先問三句：① 係咪<strong>政府地兼由政府保養</strong>（§41(1)(c) 豁免）？② 屋苑內條車路係<strong>純 EVA／內部車路</strong>定係法例所指<strong>私家街道／通路</strong>（ADF 3/2021）？③ 有冇未批准喺圍牆開新車口（§30(4) 視作街道工程）？詳見 <a href=\"https://www.bd.gov.hk/doc/en/resources/codes-and-references/practice-notes-and-circular-letters/pnap/APP/APP124.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">屋宇署 PNAP APP-124 ↗</a>。"
    }
  ],

  "op-top-timelines": [
    {
      caption: "第 21(7) vs (8) 條：14 日「視為批出」點樣計起？",
      ariaLabel: "一般入伙紙申請由收齊申請日起計 14 日未拒即視為已批；如須按第 17 條交表現檢討，60 日內入紙一律視作第 60 日先收到申請，即第 74 日先屆滿。",
      viewBox: "0 0 360 224",
      svg: `
        <rect width="360" height="224" rx="12" fill="#f1f5f4"/>
        <rect x="14" y="14" width="332" height="84" rx="9" fill="#ddf1e7" stroke="#217154" stroke-width="1.8"/>
        <text x="26" y="34" fill="#173328" font-family="sans-serif" font-size="12" font-weight="700">一般申請（§21(7)）</text>
        <rect x="24" y="42" width="124" height="42" rx="6" fill="#fff" stroke="#217154" stroke-width="1.5"/>
        <rect x="186" y="42" width="148" height="42" rx="6" fill="#fff" stroke="#217154" stroke-width="1.5"/>
        <path d="M148 63h38m-6-5 6 5-6 5" fill="none" stroke="#217154" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        <g font-family="sans-serif" text-anchor="middle" font-size="11">
          <text x="86" y="59" fill="#173328" font-weight="700">Day 0 收齊申請</text>
          <text x="86" y="75" fill="#48615b">（BA12／BA13）</text>
          <text x="167" y="54" fill="#217154" font-weight="700">14 日</text>
          <text x="260" y="59" fill="#217154" font-weight="700">Day 14 未書面拒</text>
          <text x="260" y="75" fill="#217154" font-weight="700">→ 視為已批</text>
        </g>
        <rect x="14" y="106" width="332" height="104" rx="9" fill="#fef5de" stroke="#b7791f" stroke-width="1.8"/>
        <text x="26" y="126" fill="#6b440c" font-family="sans-serif" font-size="12" font-weight="700">第 17 條要求交表現檢討（§21(8)）</text>
        <g font-family="sans-serif" text-anchor="middle" font-size="10.8">
          <rect x="22" y="134" width="84" height="40" rx="6" fill="#fff" stroke="#b7791f" stroke-width="1.5"/>
          <text x="64" y="152" fill="#6b440c" font-weight="700">Day 0</text>
          <text x="64" y="167" fill="#6b440c">收到表現檢討</text>
          <rect x="118" y="134" width="102" height="40" rx="6" fill="#fff" stroke="#b7791f" stroke-width="1.5"/>
          <text x="169" y="152" fill="#6b440c" font-weight="700">例 Day 20 入表</text>
          <text x="169" y="167" fill="#7a1f1c" font-weight="700">視作 Day 60 收件</text>
          <rect x="232" y="134" width="104" height="40" rx="6" fill="#fff" stroke="#217154" stroke-width="1.5"/>
          <text x="284" y="152" fill="#173328" font-weight="700">再計 14 日</text>
          <text x="284" y="167" fill="#217154" font-weight="700">Day 74 屆滿</text>
        </g>
        <path d="M106 154h12m102 0h12" stroke="#b7791f" stroke-width="2"/>
        <text x="180" y="197" fill="#6b440c" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="700">收到表現檢討後 60 日內入表，一律延至第 60 日先開始計 14 日</text>`,
      note: "監督按第 <strong>17</strong> 條要求交岩土「表現檢討」時，法律預留 60 日畀屋宇署核對施工及監測紀錄，先至開始計第 21(7) 條嘅 14 日。"
    },
    {
      caption: "第 21(4)–(5) 條：TOP 撤銷或期滿後點計？",
      ariaLabel: "批出正式 OP 後所有舊 TOP 自動視為撤銷；如果 TOP 期滿或違反條件被撤銷而又未有正式 OP，由期滿或撤銷日起計滿 7 日，佔用禁令即恢復適用。",
      viewBox: "0 0 360 184",
      svg: `
        <rect width="360" height="184" rx="12" fill="#f1f5f4"/>
        <rect x="14" y="64" width="96" height="54" rx="8" fill="#e2f1fb" stroke="#256fa1" stroke-width="1.8"/>
        <g font-family="sans-serif" text-anchor="middle" font-size="11.5">
          <text x="62" y="87" fill="#134263" font-weight="700">持有有效 TOP</text>
          <text x="62" y="105" fill="#134263" font-size="11">可佔用指定部分</text>
        </g>
        <path d="M110 82 L138 44 M110 100 L138 134" stroke="#344c5e" stroke-width="2.2"/>
        <rect x="138" y="18" width="208" height="52" rx="8" fill="#ddf1e7" stroke="#217154" stroke-width="1.8"/>
        <g font-family="sans-serif" text-anchor="middle" font-size="11.5">
          <text x="242" y="39" fill="#173328" font-weight="700">情境 ①：獲發正式 OP (§21(4))</text>
          <text x="242" y="57" fill="#217154">所有舊 TOP 即時自動撤銷</text>
        </g>
        <rect x="138" y="96" width="96" height="70" rx="8" fill="#fef5de" stroke="#b7791f" stroke-width="1.8"/>
        <rect x="246" y="96" width="100" height="70" rx="8" fill="#fdeceb" stroke="#b83b36" stroke-width="1.8"/>
        <path d="M234 131h12" stroke="#b83b36" stroke-width="2.2"/>
        <g font-family="sans-serif" text-anchor="middle" font-size="11">
          <text x="186" y="122" fill="#6b440c" font-weight="700">情境 ②：期滿</text>
          <text x="186" y="142" fill="#6b440c">或違條件被撤銷</text>
          <text x="296" y="117" fill="#7a1f1c" font-weight="700">7 日寬限期</text>
          <text x="296" y="136" fill="#7a1f1c">(§21(5))</text>
          <text x="296" y="155" fill="#7a1f1c" font-weight="700">滿後禁佔用</text>
        </g>`,
      note: "第 <strong>21(5)</strong> 條嘅 7 日寬限期畀業主同租戶安排續期、領取正式 OP 或遷出；滿 7 日仍佔用即觸犯第 <strong>40(1)</strong> 條罪行。"
    }
  ],

  "registration-renewal-timeline": [
    {
      caption: "路徑 A：準時申請續期（到期前 4 個月至 28 日內收件）",
      ariaLabel: "於註冊屆滿前 4 個月至 28 日內由監督收妥續期申請同費用，審批期間舊註冊繼續有效；獲批後新 5 年或 3 年期由舊屆滿日起計，被拒時除名日不可早於舊屆滿日。",
      viewBox: "0 0 360 198",
      svg: `
        <rect width="360" height="198" rx="12" fill="#f1f5f4"/>
        <rect x="68" y="14" width="224" height="40" rx="7" fill="#ddf1e7" stroke="#217154" stroke-width="1.8"/>
        <g font-family="sans-serif" text-anchor="middle" font-size="11">
          <text x="180" y="31" fill="#173328" font-weight="700">✓ 準時續期窗（按收件日計）</text>
          <text x="180" y="47" fill="#217154">到期前 4 個月 ↔ 到期前 28 日</text>
        </g>
        <rect x="14" y="64" width="206" height="32" rx="6" fill="#ddf1e7" stroke="#217154" stroke-width="1.8"/>
        <rect x="220" y="64" width="126" height="32" rx="6" fill="#e2f1fb" stroke="#256fa1" stroke-width="1.8"/>
        <line x1="220" y1="56" x2="220" y2="106" stroke="#344c5e" stroke-width="2.5"/>
        <g font-family="sans-serif" text-anchor="middle" font-size="11">
          <text x="117" y="84" fill="#173328" font-weight="700">原有效期（專業 5 年／承建 3 年）</text>
          <text x="283" y="84" fill="#134263" font-weight="700">審批中無縫有效</text>
          <text x="220" y="121" fill="#344c5e" font-weight="700">舊屆滿日</text>
        </g>
        <rect x="14" y="134" width="162" height="50" rx="8" fill="#ddf1e7" stroke="#217154" stroke-width="1.6"/>
        <rect x="184" y="134" width="162" height="50" rx="8" fill="#fef5de" stroke="#b7791f" stroke-width="1.6"/>
        <g font-family="sans-serif" text-anchor="middle" font-size="11">
          <text x="95" y="155" fill="#173328" font-weight="700">獲批續期 (§3(15)/8C(8))</text>
          <text x="95" y="173" fill="#217154">新期追溯由「舊屆滿日」起計</text>
          <text x="265" y="155" fill="#6b440c" font-weight="700">被拒續期 (§3/8C)</text>
          <text x="265" y="173" fill="#6b440c">除名日不可早於「舊屆滿日」</text>
        </g>`,
      note: "專業人士（第 <strong>3(9C)</strong> 條）同承建商（第 <strong>8C(2)</strong> 條）都係睇<strong>建築事務監督接獲申請嗰日</strong>，唔係寄出日；準時入表先有審批期間自動續效保障，即使被拒續期，第 <strong>3(11AB)</strong> 及 <strong>8C(6B)</strong> 條亦規定除名日不可早於舊屆滿日。"
    },
    {
      caption: "路徑 B：錯過到期前 28 日冇交合規申請",
      ariaLabel: "過咗到期前 28 日未有合規續期申請，會於舊屆滿日翌日自動除名，進入無註冊真空期；2 年內可申重新入冊且新期由入冊日起計，過 2 年須當全新申請面試。",
      viewBox: "0 0 360 198",
      svg: `
        <rect width="360" height="198" rx="12" fill="#f1f5f4"/>
        <text x="116" y="24" fill="#7a1f1c" text-anchor="middle" font-family="sans-serif" font-size="11.5" font-weight="700">舊屆滿日（翌日即除名）</text>
        <rect x="14" y="40" width="102" height="36" rx="6" fill="#fef5de" stroke="#b7791f" stroke-width="1.8"/>
        <rect x="116" y="40" width="126" height="36" rx="6" fill="#fdeceb" stroke="#b83b36" stroke-width="1.8"/>
        <rect x="242" y="40" width="104" height="36" rx="6" fill="#e2f1fb" stroke="#256fa1" stroke-width="1.8"/>
        <line x1="116" y1="30" x2="116" y2="86" stroke="#b83b36" stroke-width="2.5"/>
        <g font-family="sans-serif" text-anchor="middle" font-size="11">
          <text x="65" y="62" fill="#6b440c" font-weight="700">最後 28 日</text>
          <text x="179" y="62" fill="#7a1f1c" font-weight="700">無牌真空期</text>
          <text x="294" y="62" fill="#134263" font-weight="700">重新入冊日</text>
        </g>
        <rect x="14" y="92" width="332" height="36" rx="8" fill="#fdeceb" stroke="#b83b36" stroke-width="1.6"/>
        <text x="180" y="114" fill="#7a1f1c" text-anchor="middle" font-family="sans-serif" font-size="11.5" font-weight="700">✗ 真空期無註冊：唔受續期過渡保護，簽圖／施工無效</text>
        <rect x="14" y="136" width="164" height="48" rx="8" fill="#fef5de" stroke="#b7791f" stroke-width="1.6"/>
        <rect x="186" y="136" width="160" height="48" rx="8" fill="#fff" stroke="#b83b36" stroke-width="1.6" stroke-dasharray="5 4"/>
        <g font-family="sans-serif" text-anchor="middle" font-size="11">
          <text x="96" y="156" fill="#6b440c" font-weight="700">2 年內重入冊 (§3(12)/8D)</text>
          <text x="96" y="174" fill="#6b440c">免面試；由入冊日起計</text>
          <text x="266" y="156" fill="#7a1f1c" font-weight="700">超過 2 年限期</text>
          <text x="266" y="174" fill="#7a1f1c">須當全新申請排期面試</text>
        </g>`,
      note: "<strong>重新入冊唔會追溯洗白真空期：</strong> 新 5 年或 3 年由實際「重新列入名冊日」起計（第 <strong>3(15)(a)(i)</strong> 及 <strong>8F(1)(a)</strong> 條）；被紀律除名者亦唔適用 2 年重入冊捷徑。"
    }
  ],

  "signboard-cascade": [
    {
      caption: "招牌 3 層送達次序與釘契分界（§24(2)(c)／24AA(4)(b)／30B(6)）",
      ariaLabel: "招牌執法或強制驗樓分三層送達：第 1 層搵為其豎設嘅商戶，第 2 層搵收招牌租金嘅人，兩者都唔釘業主契；前兩層搵唔到先由第 3 層處所業主兜底並可釘契。",
      viewBox: "0 0 360 246",
      svg: `
        <rect width="360" height="246" rx="12" fill="#f1f5f4"/>
        <rect x="14" y="14" width="332" height="54" rx="8" fill="#e2f1fb" stroke="#256fa1" stroke-width="1.8"/>
        <rect x="14" y="84" width="332" height="54" rx="8" fill="#fef5de" stroke="#b7791f" stroke-width="1.8"/>
        <rect x="14" y="174" width="332" height="58" rx="8" fill="#ddf1e7" stroke="#217154" stroke-width="1.8"/>
        <path d="M180 68v16m-5-5 5 5 5-5" fill="none" stroke="#344c5e" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        <line x1="18" y1="156" x2="132" y2="156" stroke="#b83b36" stroke-width="2" stroke-dasharray="5 4"/>
        <line x1="228" y1="156" x2="342" y2="156" stroke="#b83b36" stroke-width="2" stroke-dasharray="5 4"/>
        <g font-family="sans-serif" text-anchor="middle">
          <text x="180" y="36" fill="#134263" font-size="12" font-weight="700">第 1 層：招牌已／正為其豎設嘅人（如租客商戶）</text>
          <text x="180" y="56" fill="#48615b" font-size="11">✗ 唔會釘業主契（但照可檢控＋追代辦費）</text>
          <text x="180" y="106" fill="#6b440c" font-size="12" font-weight="700">第 2 層：收招牌租金／代價嘅人（搵唔到第 1 層先用）</text>
          <text x="180" y="126" fill="#6b440c" font-size="11">✗ 唔會釘業主契（但照可檢控＋追代辦費）</text>
          <text x="180" y="160" fill="#7a1f1c" font-size="11" font-weight="700">釘契分界線</text>
          <text x="180" y="197" fill="#173328" font-size="12" font-weight="700">第 3 層：處所／土地擁有人（前兩層都搵唔到）</text>
          <text x="180" y="218" fill="#217154" font-size="11.5" font-weight="700">✓ 可於土地註冊處釘契（向完工日業主追費）</text>
        </g>`,
      note: "第 <strong>24(2B)</strong> 條將招牌由 (2)(a) 及 (2A) 抽離，必須嚴格按呢 3 層順序追人；只有去到第 3 層送達業主先可以釘契（強制驗樓第 <strong>30B(6)</strong> 條亦有同一條 3 層階梯）。"
    },
    {
      caption: "非招牌簡化小型工程 (§24AA(4)(a)) vs 一般僭建 (§24(2)(a))",
      ariaLabel: "一般違建直接向業主發令並可釘契；按簡化規定展開嘅非招牌小型工程，優先向委託人（如租客）發令，搵唔到先搵業主。業主係後備收令人，唔係租客債務擔保人。",
      viewBox: "0 0 360 190",
      svg: `
        <rect width="360" height="190" rx="12" fill="#f1f5f4"/>
        <rect x="14" y="14" width="160" height="114" rx="8" fill="#e2f1fb" stroke="#256fa1" stroke-width="1.8"/>
        <rect x="186" y="14" width="160" height="114" rx="8" fill="#ddf1e7" stroke="#217154" stroke-width="1.8"/>
        <g font-family="sans-serif" text-anchor="middle">
          <text x="94" y="38" fill="#134263" font-size="12" font-weight="700">一般僭建 §24(2)(a)</text>
          <text x="94" y="64" fill="#173328" font-size="11.5">直接向業主發拆改令</text>
          <text x="94" y="84" fill="#48615b" font-size="11">（唔論當年邊個搭）</text>
          <text x="94" y="110" fill="#217154" font-size="11.5" font-weight="700">✓ 可釘業主契</text>
          <text x="266" y="38" fill="#173328" font-size="12" font-weight="700">簡化小型工程 §24AA(4)</text>
          <text x="266" y="64" fill="#173328" font-size="11.5">① 先搵委託人（如租客）</text>
          <text x="266" y="84" fill="#173328" font-size="11.5">② 搵唔到先搵業主</text>
          <text x="266" y="110" fill="#217154" font-size="11.5" font-weight="700">（去到 ② 先可釘契）</text>
        </g>
        <rect x="14" y="136" width="332" height="40" rx="8" fill="#fef5de" stroke="#b7791f" stroke-width="1.6"/>
        <text x="180" y="154" fill="#6b440c" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="700">業主係「後備收令人」，唔係租客欠債「擔保人」</text>
        <text x="180" y="170" fill="#6b440c" text-anchor="middle" font-family="sans-serif" font-size="10.8">租客已按 (4)(a)(i) 收令但走數，代拆費照追租客唔自動轉業主</text>`,
      note: "簡化小型工程有申報紀錄可追委託人，所以第 <strong>24AA(4)(a)</strong> 條先追委託人；一旦租客已收令，唔會因為租客欠款或之後搬走而自動轉追業主。"
    }
  ],

  "inspection-cycle-start": [
    {
      caption: "第 30B(12)／30C(10) 條：下一次驗樓／驗窗從邊日計起？",
      ariaLabel: "例子顯示 2016 年 1 月發出驗樓通知、2019 年 1 月完工確認。10 年重複周期由 2016 年 1 月通知發出日起計去到 2026 年 1 月，唔係由 2019 年完工日起計。",
      viewBox: "0 0 360 206",
      svg: `
        <rect width="360" height="206" rx="12" fill="#f1f5f4"/>
        <rect x="52" y="12" width="256" height="26" rx="7" fill="#ddf1e7" stroke="#217154" stroke-width="1.6"/>
        <text x="180" y="29" fill="#173328" text-anchor="middle" font-family="sans-serif" font-size="11.5" font-weight="700">✓ 由發出日起計 +10 年 (§30B(12))</text>
        <path d="M58 64 Q170 30 282 60" fill="none" stroke="#217154" stroke-width="2.5"/>
        <path d="M276 62l7-1-3-7" fill="none" stroke="#217154" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
        <g font-family="sans-serif" text-anchor="middle">
          <rect x="14" y="64" width="88" height="46" rx="7" fill="#344c5e"/>
          <text x="58" y="83" fill="#fff" font-size="12" font-weight="700">2016-01</text>
          <text x="58" y="100" fill="#fff" font-size="10.8">發出驗樓通知</text>
          <rect x="114" y="64" width="90" height="46" rx="7" fill="#e2f1fb" stroke="#256fa1" stroke-width="1.8"/>
          <text x="159" y="83" fill="#134263" font-size="12" font-weight="700">2019-01</text>
          <text x="159" y="100" fill="#134263" font-size="10.8">修葺完工確認</text>
          <rect x="218" y="64" width="128" height="46" rx="7" fill="#ddf1e7" stroke="#217154" stroke-width="2"/>
          <text x="282" y="83" fill="#173328" font-size="12" font-weight="700">2026-01 ✓</text>
          <text x="282" y="100" fill="#217154" font-size="10.8" font-weight="700">可發下一次通知</text>
        </g>
        <path d="M159 110 Q218 122 282 110" fill="none" stroke="#b83b36" stroke-width="2" stroke-dasharray="5 4"/>
        <rect x="14" y="122" width="332" height="28" rx="7" fill="#fdeceb" stroke="#b83b36" stroke-width="1.6"/>
        <text x="180" y="140" fill="#7a1f1c" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="700">✗ 唔係由完工日計到 2029-01（拖耐咗唔會延長周期）</text>
        <rect x="14" y="158" width="332" height="36" rx="8" fill="#fef5de" stroke="#b7791f" stroke-width="1.6"/>
        <text x="180" y="180" fill="#6b440c" text-anchor="middle" font-family="sans-serif" font-size="11.5" font-weight="700">強制驗窗 §30C(10) 同理：已遵從後由「發出日」計 +5 年</text>`,
      note: "<strong>前提：上一份通知必須已獲遵從。</strong> 如果舊通知一直拖住冇做，屋宇署可以繼續執法或代辦，根本唔受 10 年（驗樓）或 5 年（驗窗）間隔限制。"
    }
  ],

  "ri-vs-qp-roles": [
    {
      caption: "第 30D vs 30E 條：驗樓 RI 同驗窗 QP 角色分工與暫代比較",
      ariaLabel: "強制驗樓 RI 可以同一人做檢驗同監督修葺，但嚴禁兼任修葺承建商；病假或離港時唔准找人代驗，只可就監修提名他人暫代。強制驗窗 QP 同樣可兼驗同監修，如屬註冊一般建築或小型工程承建商仲可兼任施工，但驗窗及監修一律唔准自行提名暫代。",
      viewBox: "0 0 360 274",
      svg: `
        <rect width="360" height="274" rx="12" fill="#f1f5f4"/>
        <rect x="14" y="14" width="332" height="118" rx="9" fill="#e2f1fb" stroke="#256fa1" stroke-width="1.8"/>
        <text x="26" y="34" fill="#134263" font-family="sans-serif" font-size="12" font-weight="700">強制驗樓 RI（§30D）</text>
        <g font-family="sans-serif" text-anchor="middle" font-size="11">
          <rect x="22" y="42" width="76" height="40" rx="6" fill="#fff" stroke="#256fa1" stroke-width="1.5"/>
          <text x="60" y="59" fill="#134263" font-weight="700">驗樓 RI</text>
          <text x="60" y="74" fill="#48615b" font-size="10.5">親自驗樓</text>
          <rect x="130" y="42" width="76" height="40" rx="6" fill="#fff" stroke="#256fa1" stroke-width="1.5"/>
          <text x="168" y="59" fill="#134263" font-weight="700">監修 RI</text>
          <text x="168" y="74" fill="#217154" font-size="10.5">可同一人</text>
          <rect x="242" y="42" width="94" height="40" rx="6" fill="#fdeceb" stroke="#b83b36" stroke-width="1.6"/>
          <text x="289" y="59" fill="#7a1f1c" font-weight="700">修葺承建商</text>
          <text x="289" y="74" fill="#7a1f1c" font-size="10.5" font-weight="700">✗ 嚴禁兼任</text>
        </g>
        <path d="M98 62h32M206 62h36" stroke="#344c5e" stroke-width="1.8"/>
        <text x="114" y="54" fill="#217154" text-anchor="middle" font-family="sans-serif" font-size="10.5" font-weight="700">可兼</text>
        <text x="224" y="54" fill="#7a1f1c" text-anchor="middle" font-family="sans-serif" font-size="10.5" font-weight="700">禁兼</text>
        <g font-family="sans-serif" text-anchor="middle" font-size="11" font-weight="700">
          <text x="180" y="102" fill="#7a1f1c">暫代規則：驗樓 ✗ 不可 (§30D(9))</text>
          <text x="180" y="119" fill="#134263">監修 ✓ 病假／離港可提名暫代 (§30D(10))</text>
        </g>
        <rect x="14" y="142" width="332" height="118" rx="9" fill="#ddf1e7" stroke="#217154" stroke-width="1.8"/>
        <text x="26" y="162" fill="#173328" font-family="sans-serif" font-size="12" font-weight="700">強制驗窗 QP（§30E）</text>
        <g font-family="sans-serif" text-anchor="middle" font-size="11">
          <rect x="22" y="170" width="76" height="40" rx="6" fill="#fff" stroke="#217154" stroke-width="1.5"/>
          <text x="60" y="187" fill="#173328" font-weight="700">驗窗 QP</text>
          <text x="60" y="202" fill="#48615b" font-size="10.5">親自／AS代表</text>
          <rect x="130" y="170" width="76" height="40" rx="6" fill="#fff" stroke="#217154" stroke-width="1.5"/>
          <text x="168" y="187" fill="#173328" font-weight="700">監修 QP</text>
          <text x="168" y="202" fill="#217154" font-size="10.5">可同一人</text>
          <rect x="242" y="170" width="94" height="40" rx="6" fill="#fff" stroke="#217154" stroke-width="1.6"/>
          <text x="289" y="187" fill="#173328" font-weight="700">修窗承建商</text>
          <text x="289" y="202" fill="#217154" font-size="10.5" font-weight="700">✓ RGBC/RMWC</text>
        </g>
        <path d="M98 190h32M206 190h36" stroke="#217154" stroke-width="1.8"/>
        <text x="114" y="182" fill="#217154" text-anchor="middle" font-family="sans-serif" font-size="10.5" font-weight="700">可兼</text>
        <text x="224" y="182" fill="#217154" text-anchor="middle" font-family="sans-serif" font-size="10.5" font-weight="700">可兼</text>
        <g font-family="sans-serif" text-anchor="middle" font-size="11" font-weight="700">
          <text x="180" y="230" fill="#7a1f1c">暫代規則：驗窗及監修 ✗</text>
          <text x="180" y="247" fill="#7a1f1c">一律唔准自行提名暫代 (§30E(9))</text>
        </g>`,
      note: "驗樓工程銀碼大，靠獨立 RI 制衡承建商；驗窗屬家居細工程，所以第 <strong>30E(6)</strong> 條容許合資格承建商「一條龍」做埋修窗，但第 <strong>30E(9)</strong> 條一律禁止私下找人暫代。"
    }
  ],

  "appeals-courts-routing": [
    {
      caption: "BO 各類爭議去邊個審裁處／法庭？",
      ariaLabel: "建築事務監督酌情決定 21 日內去上訴審裁小組，法律問題喺裁定前以案件呈述交上訴法庭；註冊委員會、監督註冊決定同紀律處分去原訟法庭法官；優先拆卸同封閉令去區域法院；撐柱及地下水排水補償去土地審裁處；第 31 條伸出物補償交仲裁。",
      viewBox: "0 0 360 272",
      svg: `
        <rect width="360" height="272" rx="12" fill="#f1f5f4"/>
        <g font-family="sans-serif" text-anchor="middle">
          <rect x="14" y="14" width="92" height="46" rx="7" fill="#ddf1e7" stroke="#217154" stroke-width="1.6"/>
          <text x="60" y="34" fill="#173328" font-size="11.5" font-weight="700">BA 酌情決定</text>
          <text x="60" y="50" fill="#217154" font-size="10.5">21 日內交秘書</text>
          <path d="M106 37h22" stroke="#217154" stroke-width="2"/>
          <rect x="128" y="14" width="118" height="46" rx="7" fill="#ddf1e7" stroke="#217154" stroke-width="1.8"/>
          <text x="187" y="34" fill="#173328" font-size="11.5" font-weight="700">上訴審裁小組</text>
          <text x="187" y="50" fill="#217154" font-size="10.5">§44, 48（非公職過半）</text>
          <path d="M246 37h20" stroke="#217154" stroke-width="2"/>
          <rect x="266" y="14" width="80" height="46" rx="7" fill="#344c5e"/>
          <text x="306" y="34" fill="#fff" font-size="11.5" font-weight="700">上訴法庭</text>
          <text x="306" y="50" fill="#fff" font-size="10.5">§53C 法律點</text>
          <rect x="14" y="70" width="222" height="46" rx="7" fill="#e2f1fb" stroke="#256fa1" stroke-width="1.6"/>
          <text x="125" y="90" fill="#134263" font-size="11" font-weight="700">註冊委會 (§9A)／註冊決定 (§13A)</text>
          <text x="125" y="106" fill="#134263" font-size="11">紀律處分命令 (§7(4)、§13(7))</text>
          <path d="M236 93h8" stroke="#256fa1" stroke-width="2"/>
          <rect x="244" y="70" width="102" height="46" rx="7" fill="#e2f1fb" stroke="#256fa1" stroke-width="1.8"/>
          <text x="295" y="97" fill="#134263" font-size="12" font-weight="700">原訟法庭法官</text>
          <rect x="14" y="126" width="222" height="44" rx="7" fill="#fef5de" stroke="#b7791f" stroke-width="1.6"/>
          <text x="125" y="145" fill="#6b440c" font-size="11.5" font-weight="700">優先拆卸令 (§24B)／封閉令 (§27)</text>
          <text x="125" y="161" fill="#6b440c" font-size="10.5">申請及更改／撤銷命令</text>
          <path d="M236 148h8" stroke="#b7791f" stroke-width="2"/>
          <rect x="244" y="126" width="102" height="44" rx="7" fill="#fef5de" stroke="#b7791f" stroke-width="1.8"/>
          <text x="295" y="152" fill="#6b440c" font-size="12" font-weight="700">區域法院</text>
          <rect x="14" y="180" width="222" height="40" rx="7" fill="#fff" stroke="#344c5e" stroke-width="1.6"/>
          <text x="125" y="204" fill="#173328" font-size="11.5" font-weight="700">撐柱補償 (§18A)／地下水補償 (§28D)</text>
          <path d="M236 200h8" stroke="#344c5e" stroke-width="2"/>
          <rect x="244" y="180" width="102" height="40" rx="7" fill="#fff" stroke="#344c5e" stroke-width="1.8"/>
          <text x="295" y="204" fill="#173328" font-size="12" font-weight="700">土地審裁處</text>
          <text x="180" y="240" fill="#48615b" font-size="11">註：第 31(3)-(4) 條合法街道伸出物拆改補償爭議</text>
          <text x="180" y="257" fill="#48615b" font-size="11">→ 按《仲裁條例》交付仲裁</text>
        </g>`,
      note: "<strong>唔好撈亂上訴路線：</strong> 對屋宇署行政決定（如第 24 條拆令）去上訴審裁小組；但挑戰紀律命令、註冊委員會決定或註冊拒批，係直上<strong>原訟法庭法官</strong>；第 <strong>53C</strong> 條案件呈述更喺最終裁定<strong>之前</strong>由主席簽署交上訴法庭。"
    },
    {
      caption: "第 44(2)–(4) 條：工程命令上訴會唔會暫緩執行？",
      ariaLabel: "按第 47 條交上訴通知針對要求進行工程嘅決定時，一般會自動暫緩執行；但如果屋宇署按第 44(3) 條送達書面緊急通知，仍可照常強制執行，而緊急決定本身不可按第 44 條上訴。",
      viewBox: "0 0 360 180",
      svg: `
        <rect width="360" height="180" rx="12" fill="#f1f5f4"/>
        <rect x="14" y="58" width="96" height="60" rx="8" fill="#e2f1fb" stroke="#256fa1" stroke-width="1.8"/>
        <g font-family="sans-serif" text-anchor="middle" font-size="11">
          <text x="62" y="83" fill="#134263" font-weight="700">交上訴通知</text>
          <text x="62" y="101" fill="#134263">§47（21 日內）</text>
        </g>
        <path d="M110 76 L138 46 M110 98 L138 128" stroke="#344c5e" stroke-width="2.2"/>
        <rect x="138" y="16" width="208" height="58" rx="8" fill="#ddf1e7" stroke="#217154" stroke-width="1.8"/>
        <rect x="138" y="88" width="208" height="76" rx="8" fill="#fdeceb" stroke="#b83b36" stroke-width="1.8"/>
        <g font-family="sans-serif" text-anchor="middle" font-size="11">
          <text x="242" y="38" fill="#173328" font-weight="700">一般工程決定：自動暫緩 (§44(2))</text>
          <text x="242" y="57" fill="#217154">暫停強制執行，直至上訴完結</text>
          <text x="242" y="109" fill="#7a1f1c" font-weight="700">緊急安全例外 (§44(3)-(4))</text>
          <text x="242" y="129" fill="#7a1f1c">送達書面緊急通知 → 照常即時執行</text>
          <text x="242" y="149" fill="#7a1f1c" font-weight="700">✗ 緊急決定本身不可按 §44 上訴</text>
        </g>`,
      note: "另外留意：第 <strong>49</strong> 條初步聆訊一旦裁定無「好的因由」駁回上訴，暫緩執行隨即終止；而第 <strong>24B</strong> 條優先拆卸同附表 7 第 <strong>19</strong> 條罰款通知書均不可用第 44 條上訴。"
    }
  ],

  "indoor-drainage-exemptions": [
    {
      caption: "第 41(3C) 條：室內排水工程豁免同 6 大排除紅線",
      ariaLabel: "建築物內進行非小型工程嘅排水工程，原則上獲豁免不受第 4、9 及 14(1) 條規管，但只要涉及結構、工商業油脂化學渠、接駁公共渠沙井、化糞池、額外接駁化糞池，或第 3 號鐵路保護區地下排水工程任何一項，即無豁免。",
      viewBox: "0 0 360 242",
      svg: `
        <rect width="360" height="242" rx="12" fill="#f1f5f4"/>
        <rect x="14" y="14" width="332" height="38" rx="8" fill="#ddf1e7" stroke="#217154" stroke-width="1.8"/>
        <text x="180" y="37" fill="#173328" text-anchor="middle" font-family="sans-serif" font-size="11.5" font-weight="700">✓ §41(3C) 室內換喉（非小型工程）：免 §4、9、14(1)</text>
        <text x="180" y="68" fill="#7a1f1c" text-anchor="middle" font-family="sans-serif" font-size="11.5" font-weight="700">只要觸及以下 6 類紅線之一，即失去豁免：</text>
        <g font-family="sans-serif" text-anchor="middle" font-size="11">
          <rect x="14" y="78" width="160" height="40" rx="7" fill="#fdeceb" stroke="#b83b36" stroke-width="1.6"/>
          <text x="94" y="102" fill="#7a1f1c" font-weight="700">(a) 涉及建築物結構</text>
          <rect x="186" y="78" width="160" height="40" rx="7" fill="#fdeceb" stroke="#b83b36" stroke-width="1.6"/>
          <text x="266" y="95" fill="#7a1f1c" font-weight="700">(b) 工商業／油脂／</text>
          <text x="266" y="111" fill="#7a1f1c">化學品或酸性污水渠</text>
          <rect x="14" y="124" width="160" height="40" rx="7" fill="#fdeceb" stroke="#b83b36" stroke-width="1.6"/>
          <text x="94" y="141" fill="#7a1f1c" font-weight="700">(c) 改動接駁公共</text>
          <text x="94" y="157" fill="#7a1f1c">污水渠嘅出口沙井</text>
          <rect x="186" y="124" width="160" height="40" rx="7" fill="#fdeceb" stroke="#b83b36" stroke-width="1.6"/>
          <text x="266" y="148" fill="#7a1f1c" font-weight="700">(d) 改動化糞池／污水池</text>
          <rect x="14" y="170" width="160" height="40" rx="7" fill="#fdeceb" stroke="#b83b36" stroke-width="1.6"/>
          <text x="94" y="187" fill="#7a1f1c" font-weight="700">(e) 新增接駁化糞池</text>
          <text x="94" y="203" fill="#7a1f1c">（直接或間接都計）</text>
          <rect x="186" y="170" width="160" height="40" rx="7" fill="#fdeceb" stroke="#b83b36" stroke-width="1.6"/>
          <text x="266" y="187" fill="#7a1f1c" font-weight="700">(f) 附表 5 第 3 號地區</text>
          <text x="266" y="203" fill="#7a1f1c">鐵路保護區地下排水</text>
        </g>
        <text x="180" y="229" fill="#48615b" text-anchor="middle" font-family="sans-serif" font-size="11">同時受 §41(3D) 約束：獲豁免施工仍不可違反任何規例</text>`,
      note: "室內「一般工程」豁免（第 <strong>41(3)</strong> 條）明確排除排水工程同小型工程；非小型室內排水工程必須逐項過晒第 <strong>41(3C)</strong> 條 6 道紅線先算豁免。"
    }
  ],

  "party-wall-underpinning": [
    {
      caption: "附表 2 舊例第 110 條：共用牆跨地界 vs 退回自己地起外牆",
      ariaLabel: "鄰居同意時可以喺地界線起共用牆，左右各佔一半並按使用分擔費用；鄰居拒絕時必須將外牆完全起喺自己地內，但發通知滿 1 個月後可伸出牆基到鄰地最低樓面水平下面並補償損毀。",
      viewBox: "0 0 360 194",
      svg: `
        <rect width="360" height="194" rx="12" fill="#f1f5f4"/>
        <rect x="14" y="14" width="160" height="166" rx="9" fill="#fff" stroke="#217154" stroke-width="1.8"/>
        <rect x="186" y="14" width="160" height="166" rx="9" fill="#fff" stroke="#b7791f" stroke-width="1.8"/>
        <line x1="94" y1="46" x2="94" y2="128" stroke="#344c5e" stroke-width="2" stroke-dasharray="5 3"/>
        <rect x="82" y="52" width="24" height="64" fill="#ddf1e7" stroke="#217154" stroke-width="2"/>
        <line x1="286" y1="46" x2="286" y2="132" stroke="#344c5e" stroke-width="2" stroke-dasharray="5 3"/>
        <rect x="266" y="52" width="20" height="58" fill="#fef5de" stroke="#b7791f" stroke-width="2"/>
        <rect x="260" y="110" width="48" height="14" fill="#e2f1fb" stroke="#256fa1" stroke-width="1.8"/>
        <g font-family="sans-serif" text-anchor="middle">
          <text x="94" y="34" fill="#173328" font-size="12" font-weight="700">鄰居同意：共用牆</text>
          <text x="50" y="88" fill="#48615b" font-size="11.5">甲地</text>
          <text x="138" y="88" fill="#48615b" font-size="11.5">乙地</text>
          <text x="94" y="145" fill="#217154" font-size="11" font-weight="700">跨地界各佔一半</text>
          <text x="94" y="164" fill="#48615b" font-size="10.8">按使用分擔費用 (5)</text>
          <text x="266" y="34" fill="#6b440c" font-size="12" font-weight="700">鄰居拒絕：自地外牆</text>
          <text x="228" y="88" fill="#48615b" font-size="11.5">甲地</text>
          <text x="318" y="88" fill="#48615b" font-size="11.5">乙地</text>
          <text x="266" y="144" fill="#134263" font-size="11" font-weight="700">滿 1 個月可伸牆基 (8)</text>
          <text x="266" y="164" fill="#6b440c" font-size="10.8">須補償造成嘅損毀</text>
        </g>`,
      note: "按第 <strong>54</strong> 條保留嘅《1935 年建築物條例》附表 2 條文：想跨界砌共用牆必須取得鄰居同意；牆身喺自己地內但想將凸出牆基伸入鄰地最低樓面以下，須跟第 <strong>110(8)</strong> 條程序。"
    },
    {
      caption: "附表 2 舊例第 116 條：貼鄰 3 米內深挖低過鄰樓基礎",
      ariaLabel: "建築物擁有人擬於毗鄰建築物 3 米範圍內施工，並深挖低過鄰樓基礎水平，須於最少 2 個月前附圖則剖面通知鄰居；鄰居可於 14 日內發反通知要求托換基礎，工程方須負責托換及補償不便或損失。",
      viewBox: "0 0 360 212",
      svg: `
        <rect width="360" height="212" rx="12" fill="#f1f5f4"/>
        <path d="M14 68h140v68h68V68h10v84H14Z" fill="#ebe2d0"/>
        <path d="M14 68h140v68h68V68h10" fill="none" stroke="#8a7356" stroke-width="2"/>
        <rect x="24" y="20" width="84" height="48" rx="6" fill="#fff" stroke="#344c5e" stroke-width="2"/>
        <rect x="32" y="68" width="68" height="14" fill="#344c5e"/>
        <rect x="36" y="82" width="60" height="40" rx="4" fill="#ddf1e7" stroke="#217154" stroke-width="2"/>
        <path d="M108 42h46" stroke="#b83b36" stroke-width="2"/>
        <rect x="236" y="18" width="110" height="134" rx="8" fill="#fef5de" stroke="#b7791f" stroke-width="1.8"/>
        <g font-family="sans-serif" text-anchor="middle">
          <text x="66" y="42" fill="#173328" font-size="12.5" font-weight="700">鄰樓</text>
          <text x="66" y="59" fill="#48615b" font-size="10.8">原有較淺基礎</text>
          <text x="131" y="34" fill="#7a1f1c" font-size="11.5" font-weight="700">≤ 3 m</text>
          <text x="66" y="106" fill="#173328" font-size="11" font-weight="700">托換基礎</text>
          <text x="188" y="114" fill="#7a1f1c" font-size="11.5" font-weight="700">深挖低過</text>
          <text x="188" y="129" fill="#7a1f1c" font-size="11">鄰樓基礎</text>
          <text x="291" y="42" fill="#6b440c" font-size="11.5" font-weight="700">法定程序</text>
          <text x="291" y="66" fill="#6b440c" font-size="10.8">① 提前 ≥ 2 個月</text>
          <text x="291" y="83" fill="#6b440c" font-size="10.8">通知＋圖則剖面</text>
          <text x="291" y="108" fill="#6b440c" font-size="10.8">② 14 日內反通知</text>
          <text x="291" y="125" fill="#6b440c" font-size="10.8">要求托換基礎</text>
          <text x="291" y="142" fill="#217154" font-size="10.8" font-weight="700">（有要求須托換）</text>
        </g>
        <rect x="14" y="160" width="332" height="38" rx="8" fill="#e2f1fb" stroke="#256fa1" stroke-width="1.6"/>
        <text x="180" y="183" fill="#134263" text-anchor="middle" font-family="sans-serif" font-size="11.5" font-weight="700">行使工程權引致不便／損失須賠償，唔免除損傷責任 (c)-(d)</text>`,
      note: "呢條係香港舊區重建貼鄰開挖嘅法定托換（<strong>Underpinning</strong>）機制：先附剖面圖畀鄰居評估，對方 14 日內提出反通知要求托換，如有爭議再按第 114 條交建築師裁決。"
    }
  ],

  "urgent-works-48h": [
    {
      caption: "第 19(1)(b) 條：緊急工程通知「以較早者為準」",
      ariaLabel: "緊急工程如事前預約授權進行，必須喺授權之前先交指明表格 BA7 通知監督；如屬突發即時開工搶險，則最遲於開工後 48 小時內交表。兩者以較早者為準。",
      viewBox: "0 0 360 198",
      svg: `
        <rect width="360" height="198" rx="12" fill="#f1f5f4"/>
        <rect x="14" y="14" width="332" height="34" rx="8" fill="#344c5e"/>
        <text x="180" y="35" fill="#fff" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="700">§19(1)(b) 交指明表格時限：兩者以「較早者」為準</text>
        <rect x="14" y="56" width="332" height="60" rx="8" fill="#ddf1e7" stroke="#217154" stroke-width="1.8"/>
        <text x="24" y="75" fill="#173328" font-family="sans-serif" font-size="11.5" font-weight="700">情境 A：提前決定委託（授權喺先）</text>
        <g font-family="sans-serif" text-anchor="middle" font-size="11">
          <rect x="24" y="82" width="102" height="26" rx="6" fill="#fff" stroke="#217154" stroke-width="1.6"/>
          <text x="75" y="99" fill="#217154" font-weight="700">先交 BA7 表 ✓</text>
          <rect x="138" y="82" width="96" height="26" rx="6" fill="#fff" stroke="#667980" stroke-width="1.4"/>
          <text x="186" y="99" fill="#173328">授權承建商</text>
          <rect x="246" y="82" width="90" height="26" rx="6" fill="#fff" stroke="#667980" stroke-width="1.4"/>
          <text x="291" y="99" fill="#173328">兩日後開工</text>
        </g>
        <path d="M126 95h12m96 0h12" stroke="#217154" stroke-width="2"/>
        <rect x="14" y="124" width="332" height="60" rx="8" fill="#fef5de" stroke="#b7791f" stroke-width="1.8"/>
        <text x="24" y="143" fill="#6b440c" font-family="sans-serif" font-size="11.5" font-weight="700">情境 B：突發情況即時搶險（開工喺先）</text>
        <g font-family="sans-serif" text-anchor="middle" font-size="11">
          <rect x="24" y="150" width="112" height="26" rx="6" fill="#fff" stroke="#b7791f" stroke-width="1.6"/>
          <text x="80" y="167" fill="#6b440c" font-weight="700">即時開工搶險</text>
          <rect x="182" y="150" width="154" height="26" rx="6" fill="#fff" stroke="#217154" stroke-width="1.6"/>
          <text x="259" y="167" fill="#217154" font-weight="700">開工後 48h 內交 BA7 ✓</text>
        </g>
        <path d="M136 163h46" stroke="#b7791f" stroke-width="2"/>`,
      note: "唔好誤以為一律「開工後 48 小時先交」：如果今日決定委託承建商兩日後入場搶修，<strong>「授權之前」</strong>早過「開工後 48 小時」，必須先交指明表格 <strong>BA7</strong> 先准動工。"
    }
  ],

  "consent-3month-lapse": [
    {
      caption: "第 20(1) 條：開工同意 3 個月自動「視為撤銷」",
      ariaLabel: "獲發開工同意後如果 3 個月內未開工，或者開工後停工足 3 個月，原本開工同意自動視為撤銷，須按第 20(2) 條重新申請同意，並可能按第 39(2) 條要求改跟新規例。",
      viewBox: "0 0 360 198",
      svg: `
        <rect width="360" height="198" rx="12" fill="#f1f5f4"/>
        <rect x="14" y="14" width="332" height="62" rx="8" fill="#fef5de" stroke="#b7791f" stroke-width="1.8"/>
        <text x="24" y="33" fill="#6b440c" font-family="sans-serif" font-size="11.5" font-weight="700">情境 ①：獲批開工同意但遲遲唔郁手</text>
        <g font-family="sans-serif" text-anchor="middle" font-size="11">
          <rect x="24" y="40" width="102" height="28" rx="6" fill="#fff" stroke="#217154" stroke-width="1.5"/>
          <text x="75" y="58" fill="#173328" font-weight="700">獲開工同意</text>
          <text x="179" y="53" fill="#6b440c" font-weight="700">3 個月未開工</text>
          <rect x="232" y="40" width="104" height="28" rx="6" fill="#fdeceb" stroke="#b83b36" stroke-width="1.6"/>
          <text x="284" y="58" fill="#7a1f1c" font-weight="700">自動視為撤銷</text>
        </g>
        <path d="M126 58h106" stroke="#b83b36" stroke-width="2" stroke-dasharray="4 3"/>
        <rect x="14" y="84" width="332" height="62" rx="8" fill="#fef5de" stroke="#b7791f" stroke-width="1.8"/>
        <text x="24" y="103" fill="#6b440c" font-family="sans-serif" font-size="11.5" font-weight="700">情境 ②：已經開工但中途長期停工</text>
        <g font-family="sans-serif" text-anchor="middle" font-size="11">
          <rect x="24" y="110" width="102" height="28" rx="6" fill="#fff" stroke="#217154" stroke-width="1.5"/>
          <text x="75" y="128" fill="#173328" font-weight="700">已經開工</text>
          <text x="179" y="123" fill="#6b440c" font-weight="700">停工足 3 個月</text>
          <rect x="232" y="110" width="104" height="28" rx="6" fill="#fdeceb" stroke="#b83b36" stroke-width="1.6"/>
          <text x="284" y="128" fill="#7a1f1c" font-weight="700">自動視為撤銷</text>
        </g>
        <path d="M126 128h106" stroke="#b83b36" stroke-width="2" stroke-dasharray="4 3"/>
        <rect x="14" y="154" width="332" height="32" rx="8" fill="#e2f1fb" stroke="#256fa1" stroke-width="1.6"/>
        <text x="180" y="174" fill="#134263" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="700">復工須按 §20(2) 重申同意，亦可觸發 §39(2) 跟新規例</text>`,
      note: "撤銷係法例自動發生，<strong>毋須等屋宇署出通知</strong>；未重領同意就偷步復工會違反第 14(1)(b) 條，而第 16(3)(d) 條亦容許批圖後逾 2 年未開工時拒批同意。"
    }
  ],

  "tm-legco-timeline": [
    {
      caption: "第 39A 條：技術備忘錄（TM）立法會審議及生效時間線",
      ariaLabel: "局長發出技術備忘錄後須刊憲並於下次立法會會議省覽，展開 28 日審議期。若撞正休會或解散順延至下會期第 2 次會議翌日，或藉決議延展至屆滿後第 21 日或之後首次會議。無修訂則審議期屆滿生效，有修訂則於修訂決議刊憲日生效。",
      viewBox: "0 0 360 256",
      svg: `
        <rect width="360" height="256" rx="12" fill="#f1f5f4"/>
        <g font-family="sans-serif" text-anchor="middle" font-size="11">
          <rect x="14" y="14" width="76" height="44" rx="7" fill="#344c5e"/>
          <text x="52" y="33" fill="#fff" font-weight="700">局長刊憲</text>
          <text x="52" y="49" fill="#fff" font-size="10.5">§39A(2)</text>
          <rect x="102" y="14" width="94" height="44" rx="7" fill="#e2f1fb" stroke="#256fa1" stroke-width="1.6"/>
          <text x="149" y="33" fill="#134263" font-weight="700">立法會省覽</text>
          <text x="149" y="49" fill="#134263" font-size="10.5">隨後一次會議</text>
          <rect x="208" y="14" width="138" height="44" rx="7" fill="#fef5de" stroke="#b7791f" stroke-width="1.8"/>
          <text x="277" y="33" fill="#6b440c" font-weight="700">28 日審議期</text>
          <text x="277" y="49" fill="#6b440c" font-size="10.5">§39A(3) 以開會日計</text>
        </g>
        <path d="M90 36h12m94 0h12" stroke="#344c5e" stroke-width="2"/>
        <g font-family="sans-serif" text-anchor="middle" font-size="11">
          <rect x="14" y="68" width="162" height="62" rx="8" fill="#fef5de" stroke="#b7791f" stroke-width="1.5"/>
          <text x="95" y="88" fill="#6b440c" font-weight="700">撞正休會／解散 (§39A(4))</text>
          <text x="95" y="106" fill="#6b440c">自動延至下會期</text>
          <text x="95" y="122" fill="#6b440c">第 2 次會議翌日</text>
          <rect x="184" y="68" width="162" height="62" rx="8" fill="#fef5de" stroke="#b7791f" stroke-width="1.5"/>
          <text x="265" y="88" fill="#6b440c" font-weight="700">通過延展決議 (§39A(5))</text>
          <text x="265" y="106" fill="#6b440c">原屆滿後 +21 日</text>
          <text x="265" y="122" fill="#6b440c">或之後首次會議</text>
          <rect x="14" y="138" width="162" height="48" rx="8" fill="#ddf1e7" stroke="#217154" stroke-width="1.8"/>
          <text x="95" y="158" fill="#173328" font-weight="700">無修訂決議 (§39A(9)(a))</text>
          <text x="95" y="176" fill="#217154" font-weight="700">審議期屆滿即生效</text>
          <rect x="184" y="138" width="162" height="48" rx="8" fill="#e2f1fb" stroke="#256fa1" stroke-width="1.8"/>
          <text x="265" y="158" fill="#134263" font-weight="700">有修訂決議 (§39A(9)(b))</text>
          <text x="265" y="176" fill="#134263" font-weight="700">決議刊憲當日生效</text>
        </g>
        <rect x="14" y="196" width="332" height="46" rx="8" fill="#fff" stroke="#344c5e" stroke-width="1.6"/>
        <text x="180" y="214" fill="#173328" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="700">§39A(7) 法律屬性：本身非附屬法例（無直接刑事罪）</text>
        <text x="180" y="231" fill="#48615b" text-anchor="middle" font-family="sans-serif" font-size="10.8">但經 §14A 拒同意、§23(2) 停工令及 §7／13 紀律發揮效力</text>`,
      note: "局長亦可在備忘錄或憲報另訂較後生效日期；計算「立法會會議」時，只計算議事程序表列有附屬法例嘅會議並以開始日作準（第 <strong>39A(8)</strong> 條）。"
    }
  ],

  "private-street-defects": [
    {
      caption: "私家街爆渠／失修點樣跨地界影響隔籬樓同公眾？",
      ariaLabel: "私家街道地下污水渠或排水渠爆裂滲水，會沖走泥沙形成地下空洞，跨地界掏空隔籬大廈淺地基引致牆裂沉降，並滲入下游物業或斜坡；路面塌陷積水亦直接危及行人同車輛。單一業主無權掘整條街亦迫唔到下游鄰居夾錢，所以必須由屋宇署介入。",
      viewBox: "0 0 360 254",
      svg: `
        <rect width="360" height="254" rx="12" fill="#f1f5f4"/>
        <path d="M14 96h100 Q180 107 246 96 L346 112 V186 H14 Z" fill="#ebe2d0"/>
        <path d="M14 96h100" stroke="#8a7356" stroke-width="2" fill="none"/>
        <path d="M114 96 Q180 107 246 96" stroke="#b83b36" stroke-width="2.5" fill="none"/>
        <path d="M246 96 L346 112" stroke="#8a7356" stroke-width="2" fill="none"/>
        <line x1="114" y1="16" x2="114" y2="184" stroke="#344c5e" stroke-width="2" stroke-dasharray="5 4"/>
        <line x1="246" y1="16" x2="246" y2="184" stroke="#344c5e" stroke-width="2" stroke-dasharray="5 4"/>
        <rect x="18" y="20" width="90" height="76" rx="6" fill="#fdeceb" stroke="#b83b36" stroke-width="1.8"/>
        <rect x="24" y="96" width="78" height="14" fill="#344c5e"/>
        <path d="M98 66 l-6 8 5 7 -5 10" fill="none" stroke="#b83b36" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
        <rect x="252" y="20" width="90" height="76" rx="6" fill="#fef5de" stroke="#b7791f" stroke-width="1.8"/>
        <path d="M122 118h46 M192 118h46" stroke="#256fa1" stroke-width="5" stroke-linecap="round"/>
        <path d="M174 121v9 M184 123v8" stroke="#b83b36" stroke-width="2.2" stroke-linecap="round"/>
        <ellipse cx="178" cy="155" rx="114" ry="26" fill="#e2f1fb" stroke="#b83b36" stroke-width="1.6" stroke-dasharray="5 3"/>
        <g font-family="sans-serif" text-anchor="middle">
          <text x="58" y="41" fill="#7a1f1c" font-size="12" font-weight="700">隔籬大廈</text>
          <text x="58" y="60" fill="#48615b" font-size="11">租客／住戶</text>
          <text x="58" y="79" fill="#7a1f1c" font-size="11" font-weight="700">牆裂沉降</text>
          <text x="180" y="34" fill="#173328" font-size="12" font-weight="700">私家街道</text>
          <text x="180" y="53" fill="#48615b" font-size="11">行人／車輛日常行經</text>
          <text x="180" y="75" fill="#7a1f1c" font-size="11" font-weight="700">↓ 路面塌陷積水</text>
          <text x="297" y="41" fill="#6b440c" font-size="12" font-weight="700">下游／鄰近</text>
          <text x="297" y="60" fill="#6b440c" font-size="11">其他樓或斜坡</text>
          <text x="297" y="79" fill="#7a1f1c" font-size="11" font-weight="700">無辜受波及</text>
          <text x="178" y="151" fill="#134263" font-size="11" font-weight="700">破渠滲水沖走泥沙（地下空洞）</text>
          <text x="178" y="168" fill="#7a1f1c" font-size="11" font-weight="700">跨地界掏空地基／滲入坡土</text>
        </g>
        <rect x="14" y="194" width="332" height="48" rx="8" fill="#fdeceb" stroke="#b83b36" stroke-width="1.6"/>
        <text x="180" y="213" fill="#7a1f1c" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="700">受影響唔止業主：行人、租客、鄰樓同下游坡地都會中招</text>
        <text x="180" y="231" fill="#6b440c" text-anchor="middle" font-family="sans-serif" font-size="10.8">單一業主往往無權掘整條街，亦迫唔到下游鄰居夾錢修渠</text>`,
      note: "Cap. 123 係<strong>事前預防公眾危險</strong>，唔會等到有人跌傷、地陷或冧樓先由無辜租客、途人同下游業主去打民事官司索償。"
    },
    {
      caption: "第 29(2)(b) 條：點解業主肯做，BD 仍可基於公眾利益統一施工？",
      ariaLabel: "各業主各自請承建商分段施工會造成重複掘路封街、水電煤電訊難夾位、臨時交通改道各自為政同下游唔夾錢渠仍塞。如屬私家街道而非通路，屋宇署可按第 29(2)(b) 條統一重鋪及駁渠，經第 29(3) 條 14 日反對程序施工，完工後按第 29(6)(a) 條臨街寬度向業主追費。",
      viewBox: "0 0 360 228",
      svg: `
        <rect width="360" height="228" rx="12" fill="#f1f5f4"/>
        <rect x="14" y="14" width="162" height="154" rx="9" fill="#fdeceb" stroke="#b83b36" stroke-width="1.8"/>
        <rect x="184" y="14" width="162" height="154" rx="9" fill="#ddf1e7" stroke="#217154" stroke-width="1.8"/>
        <g font-family="sans-serif" text-anchor="middle">
          <text x="95" y="38" fill="#7a1f1c" font-size="12" font-weight="700">各業主分段自做</text>
          <text x="95" y="66" fill="#7a1f1c" font-size="11">✗ 分段重複掘路封街</text>
          <text x="95" y="91" fill="#7a1f1c" font-size="11">✗ 水電煤電訊難夾位</text>
          <text x="95" y="116" fill="#7a1f1c" font-size="11">✗ TTA 改道各自為政</text>
          <text x="95" y="141" fill="#7a1f1c" font-size="11">✗ 下游唔夾錢渠仍塞</text>
          <text x="265" y="38" fill="#173328" font-size="12" font-weight="700">BD 統一施工 §29(2)(b)</text>
          <text x="265" y="66" fill="#173328" font-size="11">✓ 只限私家街（非通路）</text>
          <text x="265" y="91" fill="#173328" font-size="11">✓ 一次重鋪＋統一駁渠</text>
          <text x="265" y="116" fill="#173328" font-size="11">✓ 集中夾管線及 TTA</text>
          <text x="265" y="141" fill="#217154" font-size="11" font-weight="700">✓ 跟 §29(3) 14 日反對期</text>
        </g>
        <rect x="14" y="176" width="332" height="38" rx="8" fill="#e2f1fb" stroke="#256fa1" stroke-width="1.6"/>
        <text x="180" y="200" fill="#134263" text-anchor="middle" font-family="sans-serif" font-size="11.5" font-weight="700">完工後按 §29(6)(a) 臨街寬度分攤追費，唔係公帑包底</text>`,
      note: "<strong>兩道制衡：</strong> (1) 只適用於人流車流多嘅<strong>私家街道</strong>（唔包私家通路）；(2) 必須先按第 <strong>29(3)</strong> 條發通知及考慮 <strong>14 日</strong>內所有書面反對並答覆後先可動工。"
    }
  ],

  "private-street-surrender": [
    {
      caption: "第 29(7) 條：退地係淨係退「條街幅地」，唔係連棟樓退",
      ariaLabel: "第 29(7)(b)(i) 條所講退回政府嘅只係建有私家街道嗰幅道路土地，兩旁甲乙大廈地段仍由業主保留；但實際退地須過四關：零負擔放契退地、自費做妥第 29(2)(a) 條修路令、唔可以令現樓地盤面積或地積比率違例，同埋退地後會失去設閘收費管理權。",
      viewBox: "0 0 360 262",
      svg: `
        <rect width="360" height="262" rx="12" fill="#f1f5f4"/>
        <rect x="14" y="14" width="96" height="96" rx="8" fill="#ddf1e7" stroke="#217154" stroke-width="1.8"/>
        <rect x="118" y="14" width="124" height="96" rx="8" fill="#e2f1fb" stroke="#256fa1" stroke-width="1.8" stroke-dasharray="5 4"/>
        <rect x="250" y="14" width="96" height="96" rx="8" fill="#ddf1e7" stroke="#217154" stroke-width="1.8"/>
        <g font-family="sans-serif" text-anchor="middle">
          <text x="62" y="39" fill="#173328" font-size="12" font-weight="700">甲大廈地段</text>
          <text x="62" y="63" fill="#217154" font-size="11.5" font-weight="700">✓ 業主保留</text>
          <text x="62" y="85" fill="#48615b" font-size="10.8">（唔使交出）</text>
          <text x="180" y="39" fill="#134263" font-size="12" font-weight="700">私家街道地段</text>
          <text x="180" y="63" fill="#134263" font-size="11.5" font-weight="700">↑ 只退呢幅路地</text>
          <text x="180" y="85" fill="#134263" font-size="10.8">交政府變官地</text>
          <text x="298" y="39" fill="#173328" font-size="12" font-weight="700">乙大廈地段</text>
          <text x="298" y="63" fill="#217154" font-size="11.5" font-weight="700">✓ 業主保留</text>
          <text x="298" y="85" fill="#48615b" font-size="10.8">（唔使交出）</text>
        </g>
        <g font-family="sans-serif" text-anchor="middle" font-size="10.8">
          <rect x="14" y="122" width="162" height="60" rx="8" fill="#fdeceb" stroke="#b83b36" stroke-width="1.6"/>
          <text x="95" y="140" fill="#7a1f1c" font-size="11" font-weight="700">① 零負擔退地 (7)(b)(i)</text>
          <text x="95" y="157" fill="#7a1f1c">須業主＋按揭銀行放契</text>
          <text x="95" y="173" fill="#7a1f1c">清走對立權益同限制</text>
          <rect x="184" y="122" width="162" height="60" rx="8" fill="#fef5de" stroke="#b7791f" stroke-width="1.6"/>
          <text x="265" y="140" fill="#6b440c" font-size="11" font-weight="700">② 先自費遵令 (7)(b)(ii)</text>
          <text x="265" y="157" fill="#6b440c">須先做妥 §29(2)(a) 令</text>
          <text x="265" y="173" fill="#6b440c">政府唔會接手爛街</text>
          <rect x="14" y="188" width="162" height="60" rx="8" fill="#fef5de" stroke="#b7791f" stroke-width="1.6"/>
          <text x="95" y="206" fill="#6b440c" font-size="11" font-weight="700">③ 地盤面積／PR 限制</text>
          <text x="95" y="223" fill="#6b440c">若街地曾計入現樓地盤</text>
          <text x="95" y="239" fill="#6b440c">退地致超標即唔批</text>
          <rect x="184" y="188" width="162" height="60" rx="8" fill="#fff" stroke="#344c5e" stroke-width="1.6"/>
          <text x="265" y="206" fill="#173328" font-size="11" font-weight="700">④ 失管理權＋酌情批</text>
          <text x="265" y="223" fill="#48615b">變官地無得設閘收費</text>
          <text x="265" y="239" fill="#48615b">公眾用量不足可拒接</text>
        </g>`,
      note: "本條屬於 Cap. 123 <strong>第 29(7) 條</strong>（唔係第 19 條）。按《建築物(規劃)規例》（Cap. 123F）第 <strong>23(2)(a)</strong> 條，有第三者通行權嘅街道一般原本已不計入地盤面積；但若屋苑內街當年曾計入現樓地盤面積撐住地積比率，就唔能夠分割退地。"
    }
  ],

  "private-street-exemption": [
    {
      caption: "第 29(8) 條：兩邊冇樓點解仲會係「私家街道」？",
      ariaLabel: "按第 2(1) 條私家街道係睇租契或路權土地性質而非沿街有冇樓宇，所以吉地、待重建地皮、山坡綠化帶或露天用地之間一樣可以有私家街道。第 29(8) 條容許監督酌情全部或部分豁免第 29 條規定，免卻未發展前硬鋪污水渠及街燈嘅浪費。",
      viewBox: "0 0 360 238",
      svg: `
        <rect width="360" height="238" rx="12" fill="#f1f5f4"/>
        <rect x="14" y="14" width="162" height="108" rx="9" fill="#fff" stroke="#667980" stroke-width="1.8"/>
        <rect x="184" y="14" width="162" height="108" rx="9" fill="#fff" stroke="#217154" stroke-width="1.8"/>
        <g font-family="sans-serif" text-anchor="middle">
          <text x="95" y="33" fill="#173328" font-size="11.5" font-weight="700">場景 ①：吉地／拆樓待重建</text>
          <rect x="24" y="40" width="142" height="23" rx="5" fill="#fff" stroke="#667980" stroke-width="1.3" stroke-dasharray="4 3"/>
          <text x="95" y="55" fill="#48615b" font-size="10.5">吉地／露天泊車（無樓）</text>
          <rect x="24" y="66" width="142" height="22" rx="4" fill="#344c5e"/>
          <text x="95" y="81" fill="#fff" font-size="10.5" font-weight="700">地契已劃「私家街道」</text>
          <rect x="24" y="91" width="142" height="23" rx="5" fill="#fff" stroke="#667980" stroke-width="1.3" stroke-dasharray="4 3"/>
          <text x="95" y="106" fill="#48615b" font-size="10.5">未發展地皮（無樓）</text>
          <text x="265" y="33" fill="#173328" font-size="11.5" font-weight="700">場景 ②：山坡／空地旁引道</text>
          <rect x="194" y="40" width="142" height="23" rx="5" fill="#ddf1e7" stroke="#217154" stroke-width="1.3"/>
          <text x="265" y="55" fill="#173328" font-size="10.5">山坡／綠化帶（無建築物）</text>
          <rect x="194" y="66" width="142" height="22" rx="4" fill="#344c5e"/>
          <text x="265" y="81" fill="#fff" font-size="10.5" font-weight="700">租契／路權「私家街道」</text>
          <rect x="194" y="91" width="142" height="23" rx="5" fill="#fef5de" stroke="#b7791f" stroke-width="1.3"/>
          <text x="265" y="106" fill="#6b440c" font-size="10.5">花園／球場（遠離大廈）</text>
        </g>
        <rect x="14" y="130" width="332" height="44" rx="8" fill="#e2f1fb" stroke="#256fa1" stroke-width="1.6"/>
        <text x="180" y="149" fill="#134263" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="700">點解冇樓都算私家街？§2(1) 睇租契／路權而非有冇樓</text>
        <text x="180" y="166" fill="#134263" text-anchor="middle" font-family="sans-serif" font-size="10.8">原受 §29(1) 規管，但無樓硬鋪污水渠＋街燈唔切實際</text>
        <rect x="14" y="182" width="332" height="44" rx="8" fill="#ddf1e7" stroke="#217154" stroke-width="1.6"/>
        <text x="180" y="201" fill="#173328" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="700">✓ §29(8) 酌情豁免：BA 可「全部或部分」豁免 §29 規定</text>
        <text x="180" y="218" fill="#217154" text-anchor="middle" font-family="sans-serif" font-size="10.8">（例如暫免污水渠及街燈；日後兩邊起樓就須做返齊）</text>`,
      note: "按第 <strong>2(1)</strong> 條，「街道」泛指道路、巷、行人路或通道，只要位於私人租契土地或政府批出通道權土地就屬「私家街道」；第 <strong>29(8)</strong> 條令監督可按實際有冇樓宇同使用情況彈性豁免全部或部分工程。"
    }
  ],

  "prescribed-inspection-flow": [
    {
      caption: "MBIS 強制驗樓（§30B）：訂明檢驗流程 ＋ 5 大範圍",
      ariaLabel: "收到樓齡 30 年或以上大廈第 30B 條強制驗樓通知後，委任註冊檢驗人員 RI 並交 MBI1；RI 須親自檢驗外部構件、結構構件、消防安全構件、排水系統及識別違例建築工程五項範圍，有即時危險即通報屋宇署；毋須修葺交檢驗報告及 MBI3a 完結，須修葺則交報告及 MBI3、由註冊承建商施工及獨立 RI 監修後交 MBI4，若另聘 RI 監修則原 RI 交 MBI5。",
      viewBox: "0 0 360 308",
      svg: `
        <rect width="360" height="308" rx="12" fill="#f1f5f4"/>
        <rect x="14" y="12" width="332" height="42" rx="8" fill="#344c5e"/>
        <g font-family="sans-serif" text-anchor="middle" fill="#fff">
          <text x="180" y="29" font-size="11.5" font-weight="700">① 收 §30B 通知（樓齡 ≥ 30 年）→ 委任 RI</text>
          <text x="180" y="46" font-size="10.8">RI 須交 MBI1 通知屋宇署（公用 5m／個別 3m 內）</text>
        </g>
        <path d="M180 54v10m-4-4 4 4 4-4" fill="none" stroke="#344c5e" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        <rect x="14" y="64" width="332" height="94" rx="9" fill="#e2f1fb" stroke="#256fa1" stroke-width="1.8"/>
        <g font-family="sans-serif" text-anchor="middle">
          <text x="180" y="82" fill="#134263" font-size="11.5" font-weight="700">② RI 親自做訂明檢驗（Cap. 123P 5 大法定範圍）</text>
          <rect x="24" y="89" width="96" height="22" rx="5" fill="#fff" stroke="#256fa1" stroke-width="1.3"/>
          <text x="72" y="104" fill="#134263" font-size="10.5" font-weight="700">外部構件／招牌</text>
          <rect x="132" y="89" width="96" height="22" rx="5" fill="#fff" stroke="#256fa1" stroke-width="1.3"/>
          <text x="180" y="104" fill="#134263" font-size="10.5" font-weight="700">結構構件</text>
          <rect x="240" y="89" width="96" height="22" rx="5" fill="#fff" stroke="#256fa1" stroke-width="1.3"/>
          <text x="288" y="104" fill="#134263" font-size="10.5" font-weight="700">消防安全構件</text>
          <rect x="42" y="115" width="130" height="22" rx="5" fill="#fff" stroke="#256fa1" stroke-width="1.3"/>
          <text x="107" y="130" fill="#134263" font-size="10.5" font-weight="700">排水系統（渠管沙井）</text>
          <rect x="184" y="115" width="134" height="22" rx="5" fill="#fff" stroke="#b83b36" stroke-width="1.3"/>
          <text x="251" y="130" fill="#7a1f1c" font-size="10.5" font-weight="700">識別範圍內 UBW 違建</text>
          <text x="180" y="150" fill="#7a1f1c" font-size="10.5" font-weight="700">資料不足 → 詳細調查｜遇即時危險 → 即通報 BD</text>
        </g>
        <path d="M140 158 L94 170 M220 158 L266 170" stroke="#344c5e" stroke-width="2" stroke-linecap="round"/>
        <rect x="14" y="170" width="160" height="80" rx="8" fill="#ddf1e7" stroke="#217154" stroke-width="1.8"/>
        <rect x="186" y="170" width="160" height="80" rx="8" fill="#fef5de" stroke="#b7791f" stroke-width="1.8"/>
        <g font-family="sans-serif" text-anchor="middle">
          <text x="94" y="189" fill="#173328" font-size="11.5" font-weight="700">毋須修葺</text>
          <text x="94" y="208" fill="#173328" font-size="10.8">RI 交檢驗報告＋MBI3a</text>
          <text x="94" y="226" fill="#217154" font-size="11" font-weight="700">✓ 通知完結</text>
          <text x="94" y="243" fill="#48615b" font-size="10.5">公用 9m／個別 6m 內</text>
          <text x="266" y="189" fill="#6b440c" font-size="11.5" font-weight="700">需要修葺</text>
          <text x="266" y="208" fill="#6b440c" font-size="10.8">RI 交報告＋MBI3</text>
          <text x="266" y="226" fill="#6b440c" font-size="10.8">RC 施工＋獨立 RI 監修</text>
          <text x="266" y="243" fill="#7a1f1c" font-size="10.5" font-weight="700">完工交 MBI4／換人 MBI5</text>
        </g>
        <rect x="14" y="256" width="332" height="40" rx="8" fill="#fff" stroke="#344c5e" stroke-width="1.5"/>
        <text x="180" y="273" fill="#173328" text-anchor="middle" font-family="sans-serif" font-size="10.8" font-weight="700">限期（通知起）：公用 5m 搵人／9m 驗完／24m 修完</text>
        <text x="180" y="289" fill="#48615b" text-anchor="middle" font-family="sans-serif" font-size="10.5">個別處所（外牆／伸出物／招牌）：3m／6m／12m</text>`,
      note: "第 <strong>30D(7)</strong> 條規定 RI 嚴禁兼任修葺承建商，第 <strong>30D(9)</strong> 條規定驗樓必須 RI 親自進行。法定表格 <a href=\"https://www.bd.gov.hk/en/resources/forms/form_mbis.html\" target=\"_blank\" rel=\"noopener noreferrer\">MBI1–MBI5 ↗</a> 見屋宇署網頁。"
    },
    {
      caption: "MWIS 強制驗窗（§30C）：訂明檢驗流程 ＋ 表格分流",
      ariaLabel: "收到樓齡 10 年或以上樓宇第 30C 條強制驗窗通知後，業主委任合資格人士 QP 親自或由公司指明代表逐扇檢查窗框、窗扇、窗鉸、鉚釘、螺絲、撐桿及玻璃；毋須修葺或由同一 QP 驗窗兼監修交 WI1；若分開兩位 QP 則驗窗交 WI2、監修修葺交 WI3。單位 6 個月內、公用窗 9 個月內須完成檢驗連修葺。",
      viewBox: "0 0 360 256",
      svg: `
        <rect width="360" height="256" rx="12" fill="#f1f5f4"/>
        <rect x="14" y="12" width="332" height="42" rx="8" fill="#344c5e"/>
        <g font-family="sans-serif" text-anchor="middle" fill="#fff">
          <text x="180" y="29" font-size="11.5" font-weight="700">① 收 §30C 驗窗通知（樓齡 ≥ 10 年）→ 委任 QP</text>
          <text x="180" y="46" font-size="10.8">AP／RSE／RI 或合資格 RGBC／RMWC</text>
        </g>
        <path d="M180 54v10m-4-4 4 4 4-4" fill="none" stroke="#344c5e" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        <rect x="14" y="64" width="332" height="48" rx="9" fill="#e2f1fb" stroke="#256fa1" stroke-width="1.8"/>
        <text x="180" y="84" fill="#134263" text-anchor="middle" font-family="sans-serif" font-size="11.5" font-weight="700">② QP 親自（或公司指明代表）逐扇驗窗</text>
        <text x="180" y="102" fill="#134263" text-anchor="middle" font-family="sans-serif" font-size="10.8">檢查窗框、窗扇、窗鉸、鉚釘、螺絲、撐桿及玻璃</text>
        <path d="M140 112 L94 124 M220 112 L266 124" stroke="#344c5e" stroke-width="2" stroke-linecap="round"/>
        <rect x="14" y="124" width="160" height="80" rx="8" fill="#ddf1e7" stroke="#217154" stroke-width="1.8"/>
        <rect x="186" y="124" width="160" height="80" rx="8" fill="#fef5de" stroke="#b7791f" stroke-width="1.8"/>
        <g font-family="sans-serif" text-anchor="middle">
          <text x="94" y="143" fill="#173328" font-size="11.5" font-weight="700">毋須修 或 同一 QP</text>
          <text x="94" y="162" fill="#173328" font-size="10.8">毋須修葺直接交表</text>
          <text x="94" y="180" fill="#173328" font-size="10.8">或同一 QP 驗兼監修</text>
          <text x="94" y="197" fill="#217154" font-size="11" font-weight="700">✓ 完工後交 WI1 完結</text>
          <text x="266" y="143" fill="#6b440c" font-size="11.5" font-weight="700">需修葺（分兩位 QP）</text>
          <text x="266" y="162" fill="#6b440c" font-size="10.8">驗窗 QP 交 WI2</text>
          <text x="266" y="180" fill="#6b440c" font-size="10.8">註冊承建商施工修窗</text>
          <text x="266" y="197" fill="#7a1f1c" font-size="11" font-weight="700">監修 QP 完工交 WI3</text>
        </g>
        <rect x="14" y="212" width="332" height="32" rx="8" fill="#fef5de" stroke="#b7791f" stroke-width="1.6"/>
        <text x="180" y="232" fill="#6b440c" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="700">驗＋修同一限期（通知起）：單位 6 個月／公用窗 9 個月</text>`,
      note: "第 <strong>30E(6)</strong> 條容許合資格 RGBC／RMWC 身份嘅 QP「一條龍」兼任修窗，但第 <strong>30E(9)</strong> 條一律禁止自行提名他人暫代。法定表格 <a href=\"https://www.bd.gov.hk/en/resources/forms/form_mwis.html\" target=\"_blank\" rel=\"noopener noreferrer\">WI1–WI3 ↗</a> 見屋宇署網頁。"
    }
  ],

  "signboard-powers-combo": [
    {
      caption: "招牌規管 6 條例組合拳：違建拆改 vs 伸出街道 vs 合法舊牌體檢 vs 檢核保留",
      ariaLabel: "同一塊招牌視乎違法與否、有否伸出街道及樓齡分為四類處理：違規拆改令用第 24(2)(c) 條及第 24AA(4)(b) 條並依商戶、收租人、業主三層送達；伸出街道用第 31(1)(aa) 及 (2) 條；先警告釘契用第 24C 條；樓齡 30 年以上合法舊牌用第 30B(6) 條發訂明檢驗及修葺通知以安全留用；訂明舊招牌亦可按第 39C(1A) 條及附表 8 定期檢核免因違第 14(1) 條被清拆。",
      viewBox: "0 0 440 296",
      svg: `
        <rect width="440" height="296" rx="12" fill="#f1f5f4"/>
        <rect x="12" y="10" width="416" height="34" rx="8" fill="#344c5e"/>
        <text x="220" y="31" fill="#fff" text-anchor="middle" font-family="sans-serif" font-size="11.5" font-weight="700">同一塊招牌，屋宇署視乎「合法性 × 位置 × 樓齡」動用邊條？</text>
        <rect x="12" y="52" width="202" height="96" rx="8" fill="#fde8e8" stroke="#b83b36" stroke-width="1.8"/>
        <rect x="226" y="52" width="202" height="96" rx="8" fill="#fef5de" stroke="#b7791f" stroke-width="1.8"/>
        <rect x="12" y="158" width="202" height="96" rx="8" fill="#f1eafa" stroke="#6b4b8f" stroke-width="1.8"/>
        <rect x="226" y="158" width="202" height="96" rx="8" fill="#ddf1e7" stroke="#217154" stroke-width="1.8"/>
        <g font-family="sans-serif" text-anchor="middle">
          <text x="113" y="72" fill="#7a1f1c" font-size="11.5" font-weight="700">① 違規拆改令（Order）</text>
          <text x="113" y="91" fill="#173328" font-size="10.8">§24(2)(c) 一般僭建招牌</text>
          <text x="113" y="108" fill="#173328" font-size="10.8">§24AA(4)(b) 小型工程違規</text>
          <text x="113" y="125" fill="#48615b" font-size="10.5">三層送達：設牌 → 收租 → 業主</text>
          <text x="113" y="141" fill="#7a1f1c" font-size="10.5" font-weight="700">不遵令：§40(1BA) / (1BB)</text>
          <text x="327" y="72" fill="#6b440c" font-size="11.5" font-weight="700">② 伸出街道與警告釘契</text>
          <text x="327" y="91" fill="#173328" font-size="10.8">§31(1)(aa) 影響交通消防等</text>
          <text x="327" y="108" fill="#173328" font-size="10.8">§31(2) 為公眾利益令移或改</text>
          <text x="327" y="125" fill="#48615b" font-size="10.5">§24C 警告通知：先限期自拆</text>
          <text x="327" y="141" fill="#6b440c" font-size="10.5" font-weight="700">逾期須釘契 §24C(4)（非代拆）</text>
          <text x="113" y="178" fill="#4a247a" font-size="11.5" font-weight="700">③ 合法舊牌定期體檢（Notice）</text>
          <text x="113" y="197" fill="#173328" font-size="10.8">§30B(6) 樓齡 ≥ 30 年大廈</text>
          <text x="113" y="214" fill="#4a247a" font-size="10.8" font-weight="700">毋須違法或爛咗！可發通知</text>
          <text x="113" y="231" fill="#48615b" font-size="10.5">委 RI 驗與修（§40(1BC) 罰則）</text>
          <text x="113" y="247" fill="#4a247a" font-size="10.5" font-weight="700">目的：留低塊牌，每 10 年續驗</text>
          <text x="327" y="178" fill="#173328" font-size="11.5" font-weight="700">④ 舊違規牌檢核留用（§39C）</text>
          <text x="327" y="197" fill="#173328" font-size="10.8">§39C(1A) ＋ 附表 8 第 1 項</text>
          <text x="327" y="214" fill="#173328" font-size="10.8">截數日前已設牌，定期核證</text>
          <text x="327" y="231" fill="#48615b" font-size="10.5">按需要由承建商加固後保留</text>
          <text x="327" y="247" fill="#217154" font-size="10.5" font-weight="700">免憑違 §14(1) 發 §24／§24C</text>
        </g>
        <rect x="12" y="262" width="416" height="24" rx="6" fill="#fff" stroke="#344c5e" stroke-width="1.4"/>
        <text x="220" y="278" fill="#173328" text-anchor="middle" font-family="sans-serif" font-size="10.5" font-weight="700">一眼分：§24/24AA/31 拆改令｜§30B(6) 30年體檢｜§39C(1A) 檢核保留</text>`,
      note: "<strong>關鍵對比：</strong><code>§24</code>、<code>§24AA</code>、<code>§31</code> 針對違規或妨礙街道；<code>§30B(6)</code> 即使招牌當年完全合法、無破損，只要大廈滿 30 年便可發通知搵 RI 檢查保養；<code>§39C(1A)</code> 則讓合資格舊招牌檢核後免因無批圖被清拆。"
    }
  ],

  "occupation-use-combo": [
    {
      caption: "新樓入伙、改用途同現存樓宇組合拳（§14 → §21 → §25／§41(2)／§24／§26）",
      ariaLabel: "樓宇生命週期順序：先由第 14 條批圖及開工同意建造，完工後經第 21 條發出 OP 或 TOP 始可佔用；投入使用後分三線：現存合法樓宇受第 41(2) 條保障毋須單因新例改建，重大改用途或不適合現行用途用第 25 條禁止或勒令 1 個月內中止，涉違建改動或危險則疊加第 24 條及第 26 條。",
      viewBox: "0 0 440 304",
      svg: `
        <rect width="440" height="304" rx="12" fill="#f1f5f4"/>
        <rect x="12" y="12" width="194" height="58" rx="8" fill="#e2f1fb" stroke="#256fa1" stroke-width="1.8"/>
        <rect x="234" y="12" width="194" height="58" rx="8" fill="#f1eafa" stroke="#6b4b8f" stroke-width="1.8"/>
        <path d="M206 41h24m-6-5 6 5-6 5" fill="none" stroke="#344c5e" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
        <g font-family="sans-serif" text-anchor="middle">
          <text x="109" y="32" fill="#134263" font-size="11.5" font-weight="700">① 動工前：§14（兩關制）</text>
          <text x="109" y="49" fill="#173328" font-size="10.8">書面批圖 ＋ 書面開工同意</text>
          <text x="109" y="63" fill="#48615b" font-size="10.5">無批施工：§40(1AA) $40萬＋2年</text>
          <text x="331" y="32" fill="#4a247a" font-size="11.5" font-weight="700">② 完工入伙：§21（OP／TOP）</text>
          <text x="331" y="49" fill="#173328" font-size="10.8">交 BA13（OP）／BA12（TOP）</text>
          <text x="331" y="63" fill="#7a1f1c" font-size="10.5">無證佔用：§40(1) 第6級＋2年</text>
        </g>
        <path d="M331 70v14m-4-4 4 4 4-4" fill="none" stroke="#344c5e" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        <rect x="12" y="88" width="416" height="48" rx="8" fill="#ddf1e7" stroke="#217154" stroke-width="1.7"/>
        <rect x="12" y="144" width="416" height="62" rx="8" fill="#fef5de" stroke="#b7791f" stroke-width="1.8"/>
        <rect x="12" y="214" width="416" height="48" rx="8" fill="#fde8e8" stroke="#b83b36" stroke-width="1.8"/>
        <g font-family="sans-serif" text-anchor="middle">
          <text x="220" y="107" fill="#173328" font-size="11.5" font-weight="700">③A 現存合法樓宇：§41(2) ＋ 非結構改動 §41(3)</text>
          <text x="220" y="125" fill="#217154" font-size="10.8">已合法建成樓宇毋須單因條例改建（但一旦變危險仍受 §26 危樓令規管）</text>
          <text x="220" y="163" fill="#6b440c" font-size="11.5" font-weight="700">③B 冇起僭建但用途唔啱：§25（重大用途更改／唔適合用途）</text>
          <text x="220" y="181" fill="#173328" font-size="10.5">§25(3) 假設今日建樓會違例或中 §16(1)(g) → 早 1 個月交 BA15；§25(2)(a) 禁新用途</text>
          <text x="220" y="198" fill="#7a1f1c" font-size="10.5" font-weight="700">工廈改住用等現行唔適合：§25(2)(b) 勒令 1 個月內中止（違令罰則睇 §40(1B)）</text>
          <text x="220" y="233" fill="#7a1f1c" font-size="11.5" font-weight="700">③C 順帶違建或阻塞走火／超荷：§24 拆改令 ＋ §26 危樓令</text>
          <text x="220" y="251" fill="#173328" font-size="10.5">改間格涉結構／走火或建僭建物 → §24 拆改 ＋ §26 加固或 §27 封樓，與 §25 並用</text>
        </g>
        <rect x="12" y="270" width="416" height="24" rx="5" fill="#fff" stroke="#344c5e" stroke-width="1.2"/>
        <text x="220" y="286" fill="#173328" text-anchor="middle" font-family="sans-serif" font-size="10.5" font-weight="700">面試重點：§14 管建造、§21 管入伙、§25 管「改用途但未必要起牆」</text>`,
      note: "工廈轉住宅或劏房就算冇加建構建物，仍可觸發第 <strong>25</strong> 條（用途重大改變／現行用途不適合）；如同時影響走火逃生或結構荷載，屋宇署可並發第 <strong>26</strong> 條危樓令。"
    }
  ],

  "building-risk-ladder": [
    {
      caption: "老舊樓宇風險光譜：預防體檢 → 欠妥令 → 危樓令 → 封閉／優先拆卸",
      ariaLabel: "按樓宇風險由低至高分為四級：第一級樓齡達 30 或 10 年用第 30B 或 30C 條發強制驗樓或驗窗通知委任 RI 或 QP 預防體檢；第二級發現破舊欠妥未達危險用第 26A 條發命令先委任 AP 勘測再施工；第三級已危險或可變危險用第 26 條危樓令兼有第 26(4) 條緊急免通知搶修權；第四級需法庭強行封樓或迫切拆卸違建用第 27 條封閉令或第 24B 條優先拆卸令。",
      viewBox: "0 0 440 294",
      svg: `
        <rect width="440" height="294" rx="12" fill="#f1f5f4"/>
        <rect x="12" y="10" width="416" height="54" rx="8" fill="#ddf1e7" stroke="#217154" stroke-width="1.8"/>
        <rect x="12" y="72" width="416" height="54" rx="8" fill="#e2f1fb" stroke="#256fa1" stroke-width="1.8"/>
        <rect x="12" y="134" width="416" height="54" rx="8" fill="#fef5de" stroke="#b7791f" stroke-width="1.8"/>
        <rect x="12" y="196" width="416" height="54" rx="8" fill="#fde8e8" stroke="#b83b36" stroke-width="1.8"/>
        <g font-family="sans-serif" text-anchor="middle">
          <text x="220" y="30" fill="#173328" font-size="11.5" font-weight="700">① 預防體檢（按樓齡，毋須見爛）｜§30B（30年）／§30C（10年）通知</text>
          <text x="220" y="48" fill="#173328" font-size="10.5">法定 Notice · 委 RI（樓）／QP（窗）· 完工後 10／5 年可再發（§40(1BC)/(1BD)）</text>
          <text x="220" y="92" fill="#134263" font-size="11.5" font-weight="700">② 破舊或欠妥（未達危險）｜§26A 欠妥建築物命令（Order）</text>
          <text x="220" y="110" fill="#173328" font-size="10.5">檢查發現欠妥 · 常先令委任 AP 勘測交建議再發施工令 · 無緊急免通知搶修權</text>
          <text x="220" y="154" fill="#6b440c" font-size="11.5" font-weight="700">③ 已危險或可變得危險｜§26 危險建築物命令（Order）</text>
          <text x="220" y="172" fill="#7a1f1c" font-size="10.5">令拆、加固、撐柱或封樓 · §26(4) 緊急可免通知搶修（最終決定，不可上訴）</text>
          <text x="220" y="216" fill="#7a1f1c" font-size="11.5" font-weight="700">④ 法庭強制清場或繞過拖延｜§27 封閉令 ／ §24B 優先拆卸令</text>
          <text x="220" y="234" fill="#173328" font-size="10.5">向區院申請 · §27 警方協助封樓 · §24B 張貼即凍結施工且不可按 §44 上訴</text>
        </g>
        <rect x="12" y="258" width="416" height="26" rx="6" fill="#fff" stroke="#344c5e" stroke-width="1.3"/>
        <text x="220" y="275" fill="#173328" text-anchor="middle" font-family="sans-serif" font-size="10.5" font-weight="700">風險遞進：主動體檢 §30B/C → 欠妥 §26A → 危樓 §26 → 法庭 §27/24B</text>`,
      note: "<strong>專業人手分界：</strong>主動體檢搵 <code>RI</code>（§30B）或 <code>QP</code>（§30C）；發現欠妥要交補救建議通常搵 <code>AP</code>（§26A）；唯有已達或可達危險先觸發第 <strong>26(4)</strong> 條免通知即時搶修權。"
    }
  ],

  "streets-access-combo": [
    {
      caption: "街道、私家路、EVA、出入口同伸出物組合拳（§29／§29A／§30／§31）",
      ariaLabel: "按物業外圍道路同街道設施分為四條：第 29 條管私家街道及通路嘅鋪設、排水、照明同保養，由臨街業主負責；第 29A 條管緊急車輛通道 EVA 保養，由通道擁有人負責；第 30 條管新建或改動通向街道嘅出入口，須先取監督書面同意；第 31 條管伸出街道或街道上空嘅構築物同招牌，確保不危及安全及消防救援通道。",
      viewBox: "0 0 440 278",
      svg: `
        <rect width="440" height="278" rx="12" fill="#f1f5f4"/>
        <rect x="12" y="10" width="202" height="106" rx="8" fill="#ddf1e7" stroke="#217154" stroke-width="1.8"/>
        <rect x="226" y="10" width="202" height="106" rx="8" fill="#fde8e8" stroke="#b83b36" stroke-width="1.8"/>
        <rect x="12" y="126" width="202" height="106" rx="8" fill="#e2f1fb" stroke="#256fa1" stroke-width="1.8"/>
        <rect x="226" y="126" width="202" height="106" rx="8" fill="#fef5de" stroke="#b7791f" stroke-width="1.8"/>
        <g font-family="sans-serif" text-anchor="middle">
          <text x="113" y="30" fill="#173328" font-size="11.5" font-weight="700">§29｜私家街道及通路保養</text>
          <text x="113" y="49" fill="#217154" font-size="10.8" font-weight="700">責任人：臨街業主 Frontagers</text>
          <text x="113" y="67" fill="#173328" font-size="10.5">鋪設、排水、照明、修理命令</text>
          <text x="113" y="84" fill="#173328" font-size="10.5">(2)(b) 私家街道可直接施工追費</text>
          <text x="113" y="101" fill="#48615b" font-size="10.5">(7)(b)(i) 退地｜(8) 無樓豁免</text>
          <text x="327" y="30" fill="#7a1f1c" font-size="11.5" font-weight="700">§29A｜緊急車輛通道（EVA）</text>
          <text x="327" y="49" fill="#7a1f1c" font-size="10.8" font-weight="700">責任人：EVA 通道擁有人</text>
          <text x="327" y="67" fill="#173328" font-size="10.5">破舊改動致消防車入唔到出令 (2)</text>
          <text x="327" y="84" fill="#173328" font-size="10.5">緊急情況可免通知搶修 (4)</text>
          <text x="327" y="101" fill="#48615b" font-size="10.5">代辦追費睇有冇釘契：(3)/(6)</text>
          <text x="113" y="146" fill="#134263" font-size="11.5" font-weight="700">§30｜通向街道之出入口</text>
          <text x="113" y="165" fill="#134263" font-size="10.8" font-weight="700">關口：開工前取 BD 書面同意</text>
          <text x="113" y="183" fill="#173328" font-size="10.5">新建或改動出入口均受規管 (1)</text>
          <text x="113" y="200" fill="#173328" font-size="10.5">危險或妨礙交通行人可拒 (2)</text>
          <text x="113" y="217" fill="#48615b" font-size="10.5">此工程法律上當作街道工程 (4)</text>
          <text x="327" y="146" fill="#6b440c" font-size="11.5" font-weight="700">§31｜街道上／上空伸出物</text>
          <text x="327" y="165" fill="#6b440c" font-size="10.8" font-weight="700">原則：禁止伸出，除符合規定</text>
          <text x="327" y="183" fill="#173328" font-size="10.5">招牌位置尺寸準則見 (1)(aa)</text>
          <text x="327" y="200" fill="#173328" font-size="10.5">公眾利益可令 3 月內移改 (2)</text>
          <text x="327" y="217" fill="#48615b" font-size="10.5">禁阻消防救援闊度高度 (v)</text>
        </g>
        <rect x="12" y="242" width="416" height="24" rx="6" fill="#fff" stroke="#344c5e" stroke-width="1.3"/>
        <text x="220" y="258" fill="#173328" text-anchor="middle" font-family="sans-serif" font-size="10.5" font-weight="700">一圖分清：成條路面 §29｜消防車路 §29A｜出入口 §30｜街上空招牌簷篷 §31</text>`,
      note: "四條都關「樓宇同街道交界」事，但送令／責任對象唔同：<code>§29</code> 搵臨街業主按寬度或面積分攤（§29(6)）；<code>§29A</code> 搵 EVA 擁有人；<code>§30</code> 管開口批准；<code>§31</code> 管上空伸出紅線。"
    }
  ],

  "entry-warrants-obstruction": [
    {
      caption: "強制入場、手令、封樓同阻礙執法組合拳（§22／§18／§28B–C／§27／§39B）",
      ariaLabel: "唔開門或阻礙施工點處理按對象分四組：屋宇署人員視察按第 22 條，被拒或 2 日入唔到申請裁判官手令，緊急可免令，阻礙犯第 40(2AAA) 條；鄰樓臨時撐柱按第 18 條憑監督授權申附表 3 手令，賠償交土地審裁處第 18A 條；半山跨界地下水排水按第 28B 條授權後受阻申附表 6 手令第 28C 條，賠償睇第 28D 條；需強行封樓由區域法院批第 27 條封閉令，大廈法團遵令時業主不得阻礙入場或拒夾公用費見第 39B 條。",
      viewBox: "0 0 440 294",
      svg: `
        <rect width="440" height="294" rx="12" fill="#f1f5f4"/>
        <rect x="12" y="10" width="202" height="108" rx="8" fill="#e2f1fb" stroke="#256fa1" stroke-width="1.8"/>
        <rect x="226" y="10" width="202" height="108" rx="8" fill="#fef5de" stroke="#b7791f" stroke-width="1.8"/>
        <rect x="12" y="128" width="202" height="108" rx="8" fill="#ddf1e7" stroke="#217154" stroke-width="1.8"/>
        <rect x="226" y="128" width="202" height="108" rx="8" fill="#f1eafa" stroke="#6b4b8f" stroke-width="1.8"/>
        <g font-family="sans-serif" text-anchor="middle">
          <text x="113" y="30" fill="#134263" font-size="11.5" font-weight="700">① BD 視察測試｜§22</text>
          <text x="113" y="49" fill="#173328" font-size="10.5">先求同意；緊急可免手令 (1A)</text>
          <text x="113" y="67" fill="#134263" font-size="10.8" font-weight="700">被拒或 2 日入唔到 → 裁判官手令</text>
          <text x="113" y="85" fill="#173328" font-size="10.5">手令表內不含額外附表編號 (1B)</text>
          <text x="113" y="103" fill="#7a1f1c" font-size="10.5" font-weight="700">§40(2AAA) 第 3 級，監禁最多 6 個月</text>
          <text x="327" y="30" fill="#6b440c" font-size="11.5" font-weight="700">② 鄰樓臨時撐柱｜§18–18A</text>
          <text x="327" y="49" fill="#173328" font-size="10.5">地盤施工方為鄰樓架設撐柱</text>
          <text x="327" y="67" fill="#6b440c" font-size="10.8" font-weight="700">受阻憑授權 → 附表 3 手令 (6)</text>
          <text x="327" y="85" fill="#173328" font-size="10.5">警員在場可破門（張貼中英文本）</text>
          <text x="327" y="103" fill="#6b440c" font-size="10.5" font-weight="700">修復及賠償：3年土地審裁處 18A</text>
          <text x="113" y="148" fill="#173328" font-size="11.5" font-weight="700">③ 跨界地下水｜§28B–28D</text>
          <text x="113" y="167" fill="#173328" font-size="10.5">附表 5 第 1 區 · 刊憲 30 日反對後授權</text>
          <text x="113" y="185" fill="#217154" font-size="10.8" font-weight="700">受阻入鄰地 → 附表 6 手令 (28C)</text>
          <text x="113" y="203" fill="#173328" font-size="10.5">督察或以上警員可陪入及用必需武力</text>
          <text x="113" y="221" fill="#217154" font-size="10.5" font-weight="700">修復及賠償：3年土地審裁處 28D</text>
          <text x="327" y="148" fill="#4a247a" font-size="11.5" font-weight="700">④ 封樓 §27 ＋ 撐法團 §39B</text>
          <text x="327" y="167" fill="#173328" font-size="10.5">§27 區域法院封閉令（警方協助）</text>
          <text x="327" y="185" fill="#4a247a" font-size="10.8" font-weight="700">§39B(1) 禁業主阻法團入場遵令</text>
          <text x="327" y="203" fill="#173328" font-size="10.5">§39B(1A) 禁拒夾公用命令費用</text>
          <text x="327" y="221" fill="#7a1f1c" font-size="10.5" font-weight="700">(4B) 最多監禁 6 個月｜(4C) 只訂罰款</text>
        </g>
        <rect x="12" y="246" width="416" height="38" rx="6" fill="#fff" stroke="#344c5e" stroke-width="1.3"/>
        <text x="220" y="262" fill="#173328" text-anchor="middle" font-family="sans-serif" font-size="10.5" font-weight="700">手令分三途：§22（無附表）／§18（附表 3）／§28C（附表 6）</text>
        <text x="220" y="277" fill="#4a247a" text-anchor="middle" font-family="sans-serif" font-size="10.5" font-weight="700">區院封樓 §27｜保法團遵令入場及追費 §39B</text>`,
      note: "同一句「業主唔開門／唔合作」有 5 種完全唔同解決機制，切忌將 <code>§22</code>（BD 入場）、<code>§18</code>（附表 3 撐柱）、<code>§28C</code>（附表 6 地下水）、<code>§27</code>（封樓）同 <code>§39B</code>（保護法團遵令）撈亂。"
    }
  ],

  "s40-penalty-guide": [section40PenaltyLadder()],
  "minor-works-order-penalties": [minorWorksOrderPenalties()],

  "fine-levels-scale": [
    {
      caption: "第 1 至 6 級最高罰款同個別罪行嘅監禁上限",
      ariaLabel: "第 1 至 6 級只表示最高罰款。法庭按個別罪行嘅罰則決定可唔可以判監。第 1 級最高罰款 $2,000。§40(1C) 例如無合理辯解而唔跟門牌令，最多可判監 6 個月。 第 2 級最高罰款 $5,000。§40(1A) 例如擅自進入已封閉樓宇，最多可判監 6 個月。 第 3 級最高罰款 $10,000。§40(2AAA) 例如阻礙屋宇署執法，最多可判監 6 個月。§40(1D)、§40(4B)、§53B，最多可判監 6 個月。 第 4 級最高罰款 $25,000。§40(1BD) 無合理辯解而唔跟驗窗通知，最多可判監 3 個月。§40(4C) 無合理辯解而拒付指定法團費用，只訂罰款。 第 5 級最高罰款 $50,000。§40(1B) 例如唔跟危樓令，最多可判監 1 年。§40(1BC) 無合理辯解而唔跟驗樓通知，最多可判監 1 年。§40(1BB) 無合理辯解而唔跟 §24AA 命令，最多可判監 3 個月。 第 6 級最高罰款 $100,000。§40(1) 例如未有入伙紙就佔用新樓，最多可判監 2 年。§40(1AB) 知未委任所需人員仍安排施工，只訂罰款。",
      viewBox: "0 0 460 416",
      svg: `
        <rect width="460" height="416" rx="12" fill="#f1f5f4"/>
        <rect x="10" y="9" width="440" height="32" rx="7" fill="#173328"/>
        <text x="230" y="29" fill="#fff" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="700">罰款級數只話你知最多罰幾多錢</text>
        <g font-family="sans-serif" font-size="11.5" fill="#173328">
        <g font-weight="700">
          <text x="40" y="59" text-anchor="middle">級數</text>
          <text x="104" y="59" text-anchor="middle">最高罰款</text>
          <text x="142" y="59">《建築物條例》罪行例子</text>
          <text x="406" y="59" text-anchor="middle">監禁上限</text>
        </g>

        <rect x="10" y="71" width="440" height="34" rx="7" fill="#edf4f7" stroke="#628397"/>
        <rect x="16" y="77" width="49" height="22" rx="5" fill="#46687c"/>
        <text x="40" y="92" fill="#fff" text-anchor="middle" font-weight="700">第 1 級</text>
        <text x="104" y="92" fill="#234357" text-anchor="middle" font-weight="700">$2,000</text>
        <text x="142" y="92">§40(1C) 例如無合理辯解而唔跟門牌令</text>
        <text x="406" y="92" fill="#234357" text-anchor="middle" font-weight="700">6 個月</text>

        <rect x="10" y="111" width="440" height="34" rx="7" fill="#ddf1e7" stroke="#217154"/>
        <rect x="16" y="117" width="49" height="22" rx="5" fill="#1a5c44"/>
        <text x="40" y="132" fill="#fff" text-anchor="middle" font-weight="700">第 2 級</text>
        <text x="104" y="132" fill="#144d39" text-anchor="middle" font-weight="700">$5,000</text>
        <text x="142" y="132">§40(1A) 例如擅自進入已封閉樓宇</text>
        <text x="406" y="132" fill="#144d39" text-anchor="middle" font-weight="700">6 個月</text>

        <rect x="10" y="151" width="440" height="54" rx="7" fill="#e2f1fb" stroke="#256fa1"/>
        <rect x="16" y="167" width="49" height="22" rx="5" fill="#1a567f"/>
        <text x="40" y="182" fill="#fff" text-anchor="middle" font-weight="700">第 3 級</text>
        <text x="104" y="182" fill="#134263" text-anchor="middle" font-weight="700">$10,000</text>
        <text x="142" y="172">§40(2AAA) 例如阻礙屋宇署執法</text>
        <text x="406" y="172" fill="#134263" text-anchor="middle" font-weight="700">6 個月</text>
        <text x="142" y="192">§40(1D)、§40(4B)、§53B</text>
        <text x="406" y="192" fill="#134263" text-anchor="middle" font-weight="700">6 個月</text>

        <rect x="10" y="211" width="440" height="54" rx="7" fill="#f1eafa" stroke="#6b4b8f"/>
        <rect x="16" y="227" width="49" height="22" rx="5" fill="#5b3b83"/>
        <text x="40" y="242" fill="#fff" text-anchor="middle" font-weight="700">第 4 級</text>
        <text x="104" y="242" fill="#462b69" text-anchor="middle" font-weight="700">$25,000</text>
        <text x="142" y="232">§40(1BD) 無合理辯解而唔跟驗窗通知</text>
        <text x="406" y="232" fill="#462b69" text-anchor="middle" font-weight="700">3 個月</text>
        <text x="142" y="252">§40(4C) 無合理辯解而拒付指定法團費用</text>
        <text x="406" y="252" fill="#462b69" text-anchor="middle" font-weight="700">只訂罰款</text>

        <rect x="10" y="271" width="440" height="74" rx="7" fill="#fef5de" stroke="#b7791f"/>
        <rect x="16" y="297" width="49" height="22" rx="5" fill="#925e12"/>
        <text x="40" y="312" fill="#fff" text-anchor="middle" font-weight="700">第 5 級</text>
        <text x="104" y="312" fill="#6e4409" text-anchor="middle" font-weight="700">$50,000</text>
        <text x="142" y="292">§40(1B) 例如唔跟危樓令</text>
        <text x="406" y="292" fill="#6e4409" text-anchor="middle" font-weight="700">1 年</text>
        <text x="142" y="312">§40(1BC) 無合理辯解而唔跟驗樓通知</text>
        <text x="406" y="312" fill="#6e4409" text-anchor="middle" font-weight="700">1 年</text>
        <text x="142" y="332">§40(1BB) 無合理辯解而唔跟 §24AA 命令</text>
        <text x="406" y="332" fill="#6e4409" text-anchor="middle" font-weight="700">3 個月</text>

        <rect x="10" y="351" width="440" height="54" rx="7" fill="#fde8e8" stroke="#b83b36"/>
        <rect x="16" y="367" width="49" height="22" rx="5" fill="#7a1f1c"/>
        <text x="40" y="382" fill="#fff" text-anchor="middle" font-weight="700">第 6 級</text>
        <text x="104" y="382" fill="#7a1f1c" text-anchor="middle" font-weight="700">$100,000</text>
        <text x="142" y="372">§40(1) 例如未有入伙紙就佔用新樓</text>
        <text x="406" y="372" fill="#7a1f1c" text-anchor="middle" font-weight="700">2 年</text>
        <text x="142" y="392">§40(1AB) 知未委任所需人員仍安排施工</text>
        <text x="406" y="392" fill="#7a1f1c" text-anchor="middle" font-weight="700">只訂罰款</text>
        </g>`,
      note: "<strong>罰款級數只話你知最多罰幾多錢。可唔可以判監、最多判幾耐，要睇嗰項罪行嘅條文。</strong><br><br>例如唔跟驗窗通知同拒付指定法團費用，都係第 4 級罰款（最高 $25,000）。驗窗嗰條另外訂明最高監禁 3 個月。拒付指定法團費用嗰條只訂罰款。<br><br>條文寫「可處罰款及監禁」時，定罪後法庭可只判罰款、只判監，或者兩樣一齊判。個別罪行如另訂持續違例嘅每日罰款，要再睇返嗰條。<br><br><a href=\"https://www.elegislation.gov.hk/hk/cap123\" target=\"_blank\" rel=\"noopener noreferrer\">《建築物條例》第 40、53B 條 ↗</a> · <a href=\"https://www.elegislation.gov.hk/hk/cap221\" target=\"_blank\" rel=\"noopener noreferrer\">《刑事訴訟程序條例》第 101H、113B 條及附表 8 ↗</a>"
    }
  ],

  "five-orders-matrix": [
    {
      caption: "五大核心命令逐條對照｜第 23、24、24A、26、26A 條（可同時並發）",
      ariaLabel: "五大命令唔係五揀一，可就同一幢樓重疊使用：第 23 條停工令針對施工中違例或出現法定危險而叫停，送承建商或施工者；第 24 條拆改令針對違反 BO 工程令拆改，一般送業主；第 24A 條補救令針對施工或已完工程致傷亡財損風險，要求做補救工程且重罰最高一百萬及三年；第 26 條危樓令針對已危險或可變危險樓宇，獨有緊急搶修權；第 26A 條欠妥令針對檢查發現破舊或缺陷，可指定修葺或要求 AP 勘測同提交方案。",
      viewBox: "0 0 440 282",
      svg: `
        <rect width="440" height="282" rx="12" fill="#f1f5f4"/>
        <rect x="12" y="10" width="416" height="42" rx="7" fill="#e2f1fb" stroke="#256fa1" stroke-width="1.6"/>
        <rect x="12" y="58" width="416" height="42" rx="7" fill="#fde8e8" stroke="#b83b36" stroke-width="1.6"/>
        <rect x="12" y="106" width="416" height="42" rx="7" fill="#f1eafa" stroke="#6b4b8f" stroke-width="1.6"/>
        <rect x="12" y="154" width="416" height="42" rx="7" fill="#fef5de" stroke="#b7791f" stroke-width="1.6"/>
        <rect x="12" y="202" width="416" height="42" rx="7" fill="#ddf1e7" stroke="#217154" stroke-width="1.6"/>
        <g font-family="sans-serif">
          <text x="24" y="29" fill="#134263" font-size="11.5" font-weight="700">§23 停工令｜施工中急煞車</text>
          <text x="24" y="45" fill="#173328" font-size="10.5">送承建商／施工者 · 違例或有法定危險 → 盡快安全停工</text>
          <text x="24" y="77" fill="#7a1f1c" font-size="11.5" font-weight="700">§24 拆改令｜糾正違例工程（UBW）</text>
          <text x="24" y="93" fill="#173328" font-size="10.5">一般送業主（小型工程改 §24AA）· 拆改回復合規（$20萬＋1年）</text>
          <text x="24" y="125" fill="#4a247a" font-size="11.5" font-weight="700">§24A 補救令｜工程致傷亡財損風險</text>
          <text x="24" y="141" fill="#173328" font-size="10.5">未完送委託人／代理人、已完送業主 · 就算已批圖亦可用（重罰 $100萬＋3年）</text>
          <text x="24" y="173" fill="#6b440c" font-size="11.5" font-weight="700">§26 危樓令｜樓宇已危險或可變危險</text>
          <text x="24" y="189" fill="#173328" font-size="10.5">送樓宇業主 · 可令拆、加固、撐柱或封樓 · 獨有 (4) 緊急免通知搶修（不可上訴）</text>
          <text x="24" y="221" fill="#173328" font-size="11.5" font-weight="700">§26A 欠妥令｜檢查發現破舊或缺陷</text>
          <text x="24" y="237" fill="#173328" font-size="10.5">送樓宇業主 · 可指定修葺，或要求 AP 勘測同提交修葺方案</text>
        </g>
        <rect x="12" y="250" width="416" height="22" rx="6" fill="#344c5e"/>
        <text x="220" y="265" fill="#fff" text-anchor="middle" font-family="sans-serif" font-size="10.5" font-weight="700">§26 要處理危險；§26A 可查缺陷及要求修葺。出令冇固定先後。</text>`,
      note: "地庫開挖後，鄰樓牆身有裂縫而成因未明，可用 <code>§26A</code> 要求勘測。現場資料已顯示鄰樓危險或可能變危險，可直接用 <code>§26</code> 要求令樓宇回復安全。"
    }
  ],

  "works-routes-combo": [
    {
      caption: "工程入閘、豁免、逐宗放寬同檢核組合拳（§14／§14AA／§41／§42／§39C）",
      ariaLabel: "做工程前先分三條主要入閘路線：第 14 條一般工程先批圖後開工同意，配第 15 條逾期視同批准、第 14A 條欠監工計劃書鎖死、第 16 條拒批、第 17 條加條件及第 17A 條污水隧道撤回；第 14AA 條簡化小型工程免第 14(1) 條批圖同意；第 41 條為政府樓、現存合法樓、非結構改動及指定豁免工程提供法定自動豁免。唔符自動豁免則可按第 42 條交 BA16 逐宗申請變通或豁免但不可豁免第 14 條；已建成舊小型設施或招牌可按第 39C 條檢核保留免按第 24 或 24C 條清拆。",
      viewBox: "0 0 440 310",
      svg: `
        <rect width="440" height="310" rx="12" fill="#f1f5f4"/>
        <rect x="12" y="10" width="416" height="48" rx="8" fill="#e2f1fb" stroke="#256fa1" stroke-width="1.7"/>
        <rect x="12" y="66" width="416" height="44" rx="8" fill="#f1eafa" stroke="#6b4b8f" stroke-width="1.7"/>
        <rect x="12" y="118" width="416" height="48" rx="8" fill="#ddf1e7" stroke="#217154" stroke-width="1.7"/>
        <rect x="12" y="174" width="202" height="80" rx="8" fill="#fef5de" stroke="#b7791f" stroke-width="1.7"/>
        <rect x="226" y="174" width="202" height="80" rx="8" fill="#fde8e8" stroke="#b83b36" stroke-width="1.7"/>
        <g font-family="sans-serif">
          <text x="22" y="29" fill="#134263" font-size="11.5" font-weight="700">① 一般工程：§14 批圖＋同意（配 §14A、15、16、17、17A）</text>
          <text x="22" y="47" fill="#173328" font-size="10.5">BA5→BA8｜§15 逾期視同批｜欠監工計劃書鎖 §14A｜§17A 可撤回</text>
          <text x="22" y="85" fill="#4a247a" font-size="11.5" font-weight="700">② 小型工程簡化規定：§14AA（免 §14(1) 批圖及同意）</text>
          <text x="22" y="102" fill="#173328" font-size="10.5">委訂明專業人士 (§4A/4B) 及承建商 (§9AA) 交通知，違規改用 §24AA</text>
          <text x="22" y="137" fill="#173328" font-size="11.5" font-weight="700">③ 法定自動豁免：§41（符合範圍直接豁免，毋須向監督申請）</text>
          <text x="22" y="155" fill="#217154" font-size="10.5">(1) 政府樓（斜坡喉仍管 §41(1A)）｜(2) 現存｜(3) 非結構｜(3B) 指定豁免</text>
        </g>
        <g font-family="sans-serif" text-anchor="middle">
          <text x="113" y="194" fill="#6b440c" font-size="11.5" font-weight="700">④ §42 逐宗申請放寬／變通</text>
          <text x="113" y="212" fill="#173328" font-size="10.5">特殊情況交 BA16 申請（不受先例約）</text>
          <text x="113" y="229" fill="#7a1f1c" font-size="10.5" font-weight="700">紅線 (5)：絕不可豁免 §14 審批！</text>
          <text x="113" y="246" fill="#7a1f1c" font-size="10.5" font-weight="700">紅線 (4)：不可削弱結構或衞生</text>
          <text x="327" y="194" fill="#7a1f1c" font-size="11.5" font-weight="700">⑤ §39C 舊小型設施／招牌檢核</text>
          <text x="327" y="212" fill="#173328" font-size="10.5">截數日前已建之訂明項目／附表 8</text>
          <text x="327" y="229" fill="#173328" font-size="10.5">合資格人士檢核及承建商按需鞏固</text>
          <text x="327" y="246" fill="#217154" font-size="10.5" font-weight="700">免憑違 §14(1) 發 §24／§24C 令</text>
        </g>
        <rect x="12" y="262" width="416" height="38" rx="6" fill="#344c5e"/>
        <text x="220" y="277" fill="#fff" text-anchor="middle" font-family="sans-serif" font-size="10.5" font-weight="700">常見陷阱：§41 唔使申請｜§42 交 BA16 亦放寬唔到 §14</text>
        <text x="220" y="292" fill="#d9e8fa" text-anchor="middle" font-family="sans-serif" font-size="10.5">§39C 唔會令物件變合法，只係檢核後免因無批圖被拆</text>`,
      note: "<strong>三者別混：</strong><code>§41</code> 係法例先天劃出免管區；<code>§42</code> 係對合資格申請個案批出技術變通（Mod/Exemption）；<code>§39C</code> 係對歷史遺留小型違建／舊招牌提供檢核免拆保護網（但有其他安全問題監督仍可按 <code>§39C(5)</code> 執法）。"
    }
  ],

  "s30d-ubw-zones": [
    {
      caption: "第 30D(5)(b) 條：驗公用部分 (§30B(3)) 時 RI 須申報 4 區 UBW 一圖看清",
      ariaLabel: "第 30D(5)(b) 條示意圖展示註冊檢驗人員進行第 30B(3) 條公用部分訂明檢驗時須識別並向屋宇署申報的四個區域僭建物：A 區公用部分如梯間儲物櫃、走廊鐵閘或公用天台屋；B 區公用部分以外之外牆、屋頂或平台如私契天台玻璃屋或私人平台／商場外牆僭建；C 區毗鄰庭院或斜坡如後院圍封廚房或私家斜坡建構物；D 區樓宇面向或緊連街道如伸出街上空大簷篷、花籠或後巷貯物棚。私人單位室內隔間改動並不要求逐戶入屋搜查。遇到即時危險須即時按第 30D(5)(a) 條通報屋宇署。",
      viewBox: "0 0 440 336",
      svg: `
        <rect width="440" height="336" rx="12" fill="#f1f5f4"/>
        <rect x="12" y="10" width="416" height="30" rx="7" fill="#344c5e"/>
        <text x="220" y="29" fill="#fff" text-anchor="middle" font-family="sans-serif" font-size="11.2" font-weight="700">§30D(5)(b)｜驗公用 (§30B(3))：RI 須申報 4 區 UBW</text>

        <rect x="12" y="46" width="96" height="122" rx="8" fill="#fef5de" stroke="#b7791f" stroke-width="1.6"/>
        <rect x="114" y="46" width="206" height="122" rx="8" fill="#fff" stroke="#344c5e" stroke-width="1.6"/>
        <rect x="120" y="52" width="194" height="30" rx="6" fill="#fde8e8" stroke="#b83b36" stroke-width="1.5"/>
        <rect x="120" y="88" width="92" height="74" rx="6" fill="#e2f1fb" stroke="#256fa1" stroke-width="1.5"/>
        <rect x="218" y="88" width="96" height="74" rx="6" fill="#f3f4f6" stroke="#64748b" stroke-width="1.4" stroke-dasharray="4 3"/>
        <rect x="326" y="46" width="102" height="122" rx="8" fill="#ddf1e7" stroke="#217154" stroke-width="1.6"/>
        <rect x="74" y="92" width="42" height="14" rx="3" fill="#fde68a" stroke="#b7791f" stroke-width="1.3"/>
        <path d="M332 104 L422 92" stroke="#217154" stroke-width="1.6" stroke-dasharray="3 2"/>

        <g font-family="sans-serif" text-anchor="middle">
          <text x="60" y="64" fill="#6b440c" font-size="10.8" font-weight="700">(D) 臨連街道</text>
          <text x="60" y="82" fill="#173328" font-size="10.5">馬路／後巷</text>
          <text x="60" y="126" fill="#7a1f1c" font-size="10.5" font-weight="700">伸出簷篷/花籠</text>
          <text x="60" y="143" fill="#173328" font-size="10.5">佔後巷貯物房</text>
          <text x="60" y="159" fill="#6b440c" font-size="10.5" font-weight="700">↑ 必報</text>

          <text x="217" y="71" fill="#7a1f1c" font-size="10.5" font-weight="700">(B) 非公用天台／平台／外牆僭建物</text>
          <text x="166" y="103" fill="#134263" font-size="10.5" font-weight="700">(A) 公用部分</text>
          <text x="166" y="120" fill="#173328" font-size="10.5">梯間櫃／鐵閘</text>
          <text x="166" y="137" fill="#173328" font-size="10.5">公用天台／天井</text>
          <text x="166" y="152" fill="#134263" font-size="10.5" font-weight="700">↑ 必報</text>

          <text x="266" y="106" fill="#475569" font-size="10.5" font-weight="700">私人單位室內</text>
          <text x="266" y="125" fill="#64748b" font-size="10.5">如房內拆間牆</text>
          <text x="266" y="146" fill="#475569" font-size="10.5" font-weight="700">✗ 不逐戶入屋查</text>

          <text x="377" y="64" fill="#173328" font-size="10.8" font-weight="700">(C) 庭院斜坡</text>
          <text x="377" y="82" fill="#173328" font-size="10.5">毗鄰後院／斜坡</text>
          <text x="377" y="126" fill="#7a1f1c" font-size="10.5" font-weight="700">後院封廚房沙井</text>
          <text x="377" y="143" fill="#173328" font-size="10.5">斜坡起露台花槽</text>
          <text x="377" y="159" fill="#217154" font-size="10.5" font-weight="700">↑ 必報</text>
        </g>

        <rect x="12" y="176" width="202" height="48" rx="7" fill="#e2f1fb" stroke="#256fa1" stroke-width="1.5"/>
        <rect x="226" y="176" width="202" height="48" rx="7" fill="#fde8e8" stroke="#b83b36" stroke-width="1.5"/>
        <rect x="12" y="232" width="202" height="48" rx="7" fill="#ddf1e7" stroke="#217154" stroke-width="1.5"/>
        <rect x="226" y="232" width="202" height="48" rx="7" fill="#fef5de" stroke="#b7791f" stroke-width="1.5"/>
        <g font-family="sans-serif" text-anchor="middle">
          <text x="113" y="194" fill="#134263" font-size="10.8" font-weight="700">(A) 公用部分（法團共管）</text>
          <text x="113" y="213" fill="#173328" font-size="10.5">梯間雜物室、走廊鐵閘、公用天台屋</text>
          <text x="327" y="194" fill="#7a1f1c" font-size="10.8" font-weight="700">(B) 外牆／屋頂／平台（非公用）</text>
          <text x="327" y="213" fill="#173328" font-size="10.5">私契天台玻璃屋、私人平台／商場外牆</text>
          <text x="113" y="250" fill="#173328" font-size="10.8" font-weight="700">(C) 毗鄰庭院或斜坡</text>
          <text x="113" y="269" fill="#173328" font-size="10.5">後院圍封蓋渠井、私家斜坡起混凝土台</text>
          <text x="327" y="250" fill="#6b440c" font-size="10.8" font-weight="700">(D) 面向或緊連任何街道</text>
          <text x="327" y="269" fill="#173328" font-size="10.5">地舖大簷篷、伸街花籠、佔後巷棚架</text>
        </g>

        <rect x="12" y="288" width="416" height="38" rx="6" fill="#344c5e"/>
        <text x="220" y="304" fill="#fff" text-anchor="middle" font-family="sans-serif" font-size="10.5" font-weight="700">前提：只限 §30B(3) 驗公用 ＋ 檢驗期間識別（隨 MBI3/3a 申報）</text>
        <text x="220" y="319" fill="#d9e8fa" text-anchor="middle" font-family="sans-serif" font-size="10.5">RI 負責「識別並通知 BD」；遇即時危險須按 §30D(5)(a) 急報</text>`,
      note: "法定表格 <a href=\"https://www.bd.gov.hk/en/resources/forms/form_mbis.html\" target=\"_blank\" rel=\"noopener noreferrer\">MBI3／MBI3a ↗</a> 由 RI 喺完成檢驗後 7 日內連同檢驗報告交屋宇署。主動目視查找嘅要求見屋宇署<a href=\"https://www.bd.gov.hk/doc/en/resources/codes-and-references/code-and-design-manuals/CoP_MBIS_MWISe.pdf#page=38\" target=\"_blank\" rel=\"noopener noreferrer\">《驗樓及驗窗守則》第 3.7.2(A) ↗</a>。"
    }
  ],

  "mbis-4parts-5scopes": [
    {
      caption: "MBIS 強制驗樓（§30B）：4 大檢驗部位 × 5 大技術範疇（連實例與豁免邊界）",
      ariaLabel: "圖表分兩部分：第一部分列出強制驗樓第 30B 條發出通知的四類部位與收件人，包括第 3 條款公用部分由法團或業主負責、第 4 條款非公用外牆由外牆業主負責、第 5 條款單位附連訂明伸出物如非圍封露台陽台或業主自裝支架花槽由單位業主負責，以及第 6 條款招牌按三層次序追人；並標明唔包私人單位室內裝修及窗戶。第二部分按建築物檢驗及修葺規例列出須檢驗的五大技術範疇實例：外部構件、結構構件、消防構件、排水系統，以及只限第 30B(3) 條通知須通報之四區違例建築工程；並註明 10 年為合規後最短冷卻期，須待屋宇署揀樓送達通知方再次觸發。",
      viewBox: "0 0 440 468",
      svg: `
        <rect width="440" height="468" rx="12" fill="#f1f5f4"/>
        <rect x="12" y="10" width="416" height="30" rx="7" fill="#344c5e"/>
        <text x="220" y="29" fill="#fff" text-anchor="middle" font-family="sans-serif" font-size="11.2" font-weight="700">MBIS 強制驗樓（§30B）：4 大檢驗部位 × 5 大技術範疇</text>

        <text x="14" y="56" fill="#173328" font-family="sans-serif" font-size="11.2" font-weight="700">一、邊 4 類部位會收 §30B 通知？（唔係個個私宅業主都收！）</text>

        <rect x="12" y="64" width="202" height="62" rx="7" fill="#ddf1e7" stroke="#217154" stroke-width="1.5"/>
        <rect x="226" y="64" width="202" height="62" rx="7" fill="#fef5de" stroke="#b7791f" stroke-width="1.5"/>
        <rect x="12" y="134" width="202" height="62" rx="7" fill="#e2f1fb" stroke="#256fa1" stroke-width="1.5"/>
        <rect x="226" y="134" width="202" height="62" rx="7" fill="#f1eafa" stroke="#6b4b8f" stroke-width="1.5"/>
        <g font-family="sans-serif" text-anchor="middle">
          <text x="113" y="81" fill="#173328" font-size="10.8" font-weight="700">① 公用部分｜§30B(3) → 法團／業主</text>
          <text x="113" y="99" fill="#173328" font-size="10.5">走廊、梯間、大堂、公用天台及渠管</text>
          <text x="113" y="116" fill="#217154" font-size="10.5">公用外牆及附著伸出物 (PNBI 6)</text>

          <text x="327" y="81" fill="#6b440c" font-size="10.8" font-weight="700">② 非公用外牆｜§30B(4) → 外牆業主</text>
          <text x="327" y="99" fill="#173328" font-size="10.5">公契劃歸商場大業主或發展商獨有</text>
          <text x="327" y="116" fill="#6b440c" font-size="10.5">如：商場基座外牆、私契外牆飾面</text>

          <text x="113" y="151" fill="#134263" font-size="10.8" font-weight="700">③ 訂明伸出物｜§30B(5) → 單位業主</text>
          <text x="113" y="169" fill="#173328" font-size="10.5">非圍封露台／陽台、業主自裝支架</text>
          <text x="113" y="186" fill="#134263" font-size="10.5">花槽、晾衣架、窗簷篷、冷氣架</text>

          <text x="327" y="151" fill="#4a247a" font-size="10.8" font-weight="700">④ 外牆招牌｜§30B(6) → 三層追人</text>
          <text x="327" y="169" fill="#173328" font-size="10.5">設牌商戶 → 收租人 → 處所擁有人</text>
          <text x="327" y="186" fill="#4a247a" font-size="10.5">如：舊酒樓／診所外牆合法舊招牌</text>
        </g>

        <rect x="12" y="204" width="416" height="28" rx="6" fill="#fff" stroke="#64748b" stroke-width="1.4" stroke-dasharray="4 3"/>
        <text x="220" y="222" fill="#7a1f1c" text-anchor="middle" font-family="sans-serif" font-size="10.5" font-weight="700">✗ 唔包：私人單位室內裝修（廳房廚廁）｜窗戶（歸 §30C 驗窗，5年周期）</text>

        <text x="14" y="248" fill="#173328" font-family="sans-serif" font-size="11.2" font-weight="700">二、RI 落場要驗邊 5 大技術範疇？（Cap. 123P 實例）</text>

        <rect x="12" y="256" width="416" height="30" rx="6" fill="#e2f1fb" stroke="#256fa1" stroke-width="1.4"/>
        <rect x="12" y="292" width="416" height="30" rx="6" fill="#fde8e8" stroke="#b83b36" stroke-width="1.4"/>
        <rect x="12" y="328" width="416" height="30" rx="6" fill="#fef5de" stroke="#b7791f" stroke-width="1.4"/>
        <rect x="12" y="364" width="416" height="30" rx="6" fill="#ddf1e7" stroke="#217154" stroke-width="1.4"/>
        <rect x="12" y="400" width="416" height="30" rx="6" fill="#f1eafa" stroke="#6b4b8f" stroke-width="1.4"/>
        <g font-family="sans-serif">
          <rect x="18" y="260" width="82" height="22" rx="5" fill="#1a567f"/>
          <text x="59" y="275" fill="#fff" text-anchor="middle" font-size="10.5" font-weight="700">① 外部構件</text>
          <text x="108" y="275" fill="#173328" font-size="10.5">外牆批盪瓷磚空鼓、幕牆、露台欄杆、簷篷、招牌架</text>

          <rect x="18" y="296" width="82" height="22" rx="5" fill="#7a1f1c"/>
          <text x="59" y="311" fill="#fff" text-anchor="middle" font-size="10.5" font-weight="700">② 結構構件</text>
          <text x="108" y="311" fill="#173328" font-size="10.5">主柱、橫樑、樓板、結構牆裂縫、鋼筋鏽蝕、懸臂結構</text>

          <rect x="18" y="332" width="82" height="22" rx="5" fill="#925e12"/>
          <text x="59" y="347" fill="#fff" text-anchor="middle" font-size="10.5" font-weight="700">③ 消防構件</text>
          <text x="108" y="347" fill="#173328" font-size="10.5">走火通道(MoE)、防煙門耐火結構(FRC)、救援道(MoA)</text>

          <rect x="18" y="368" width="82" height="22" rx="5" fill="#1a5c44"/>
          <text x="59" y="383" fill="#fff" text-anchor="middle" font-size="10.5" font-weight="700">④ 排水系統</text>
          <text x="108" y="383" fill="#173328" font-size="10.5">公用污雨水渠管、喉碼鏽蝕鬆脫、外牆滲漏、地下沙井</text>

          <rect x="18" y="404" width="82" height="22" rx="5" fill="#5b3b83"/>
          <text x="59" y="419" fill="#fff" text-anchor="middle" font-size="10.5" font-weight="700">⑤ 識別 UBW</text>
          <text x="108" y="419" fill="#173328" font-size="10.5">限 §30B(3) 公用通知：通報 4 區違建（天台屋／花籠／後院）</text>
        </g>

        <rect x="12" y="436" width="416" height="24" rx="6" fill="#344c5e"/>
        <text x="220" y="452" fill="#fff" text-anchor="middle" font-family="sans-serif" font-size="10.5" font-weight="700">「10 年」= 合規後最短冷卻期 (§30B(12))，須等 BD 揀樓出信先觸發</text>`,
      note: "詳見《建築物（檢驗及修葺）規例》（<code>Cap. 123P</code>）、屋宇署 <a href=\"https://www.bd.gov.hk/en/safety-inspection/mbis/registered-inspectors-and-registered-contractors/index_mbis_rirc_scope_inspection.html\" target=\"_blank\" rel=\"noopener noreferrer\">MBIS 檢驗範圍 ↗</a>、<a href=\"https://www.bd.gov.hk/doc/en/resources/codes-and-references/practice-notes-and-circular-letters/pnbi/PNBI006.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">PNBI 6 ↗</a> 及表格 <a href=\"https://www.bd.gov.hk/en/resources/forms/form_mbis.html\" target=\"_blank\" rel=\"noopener noreferrer\">MBI1–MBI5 ↗</a>。"
    }
  ],

  "mbis-repair-forms-order": [
    {
      caption: "MBIS 修葺表格關係與次序：MBI 主線 × BA 正式入則 × MW 小型工程",
      ariaLabel: "圖表分三階段說明強制驗樓表格關係及次序：第一階段主線開頭，業主委任註冊檢驗人員於七日內交 MBI1，驗完七日內交檢驗報告及 MBI3 須修葺或 MBI3a 毋須修葺結案，若換另一位註冊檢驗人員監修則交新 MBI1。第二階段進入三條可並行施工支線：支線 A 屬超出小型工程及豁免範圍之正式入則工程，須按第 14(1) 條另委認可人士及適用時註冊結構工程師與註冊岩土工程師及承建商，依序交 BA4、BA5 批圖、BA8 或 BA8A 開工同意、開工前不少於七日交 BA10，完工後十四日內交 BA14 或 BA14C；註冊檢驗人員不可純以該身分簽交 BA5。支線 B 屬第 14AA 條小型工程，免批圖及同意，第 I 級開工前不少於七日交 MW01、完工十四日內交 MW02，且按建築物小型工程規例第 27 條由註冊檢驗人員擔當認可人士職能；第 II 級由承建商開工前交 MW03、完工十四日內交 MW04；第 III 級完工十四日內交 MW05。支線 C 屬第 41 條豁免建築工程，免交 BA 及 MW 表格。第三階段主線結案，全部訂明修葺完工後十四日內由監修註冊檢驗人員交 MBI4 及完工報告，按作業備考 PNBI 8 匯總小型工程編號、BA 檔號及 BA14 認收日與劃界圖；若驗樓與監修不同人，原驗樓註冊檢驗人員於完工十四日內另交 MBI5 無業務關連證明書。單交 BA14 或 MW02 至 MW05 並未自動解除第 30B 條通知，必須交 MBI4 方算結案。",
      viewBox: "0 0 440 548",
      svg: `
        <rect width="440" height="548" rx="12" fill="#f1f5f4"/>
        <rect x="12" y="10" width="416" height="30" rx="7" fill="#344c5e"/>
        <text x="220" y="29" fill="#fff" text-anchor="middle" font-family="sans-serif" font-size="11.2" font-weight="700">MBIS 修葺表格關係與次序：MBI 主線 × BA × MW</text>

        <rect x="12" y="48" width="416" height="82" rx="7" fill="#ddf1e7" stroke="#217154" stroke-width="1.5"/>
        <g font-family="sans-serif">
          <text x="22" y="65" fill="#173328" font-size="11" font-weight="700">① 主線開頭｜先按 §30B 通知委任 RI 驗樓定範圍</text>
          <text x="22" y="84" fill="#173328" font-size="10.5">1. 委任 RI → 交 MBI1（獲委任 7 日內；另聘 RI 監修交新 MBI1）</text>
          <text x="22" y="102" fill="#173328" font-size="10.5">2. 驗完 7 日內交報告＋ MBI3（須修葺）或 MBI3a（毋須即結案）</text>
          <text x="22" y="120" fill="#217154" font-size="10.5" font-weight="700">3. MBI3 列明修葺項目 → 按性質分流三條施工支線（可並行）：</text>
        </g>

        <line x1="220" y1="130" x2="220" y2="140" stroke="#344c5e" stroke-width="1.8"/>
        <polygon points="215,139 225,139 220,145" fill="#344c5e"/>

        <rect x="12" y="146" width="416" height="92" rx="7" fill="#fde8e8" stroke="#b83b36" stroke-width="1.5"/>
        <g font-family="sans-serif">
          <text x="22" y="164" fill="#7a1f1c" font-size="10.8" font-weight="700">支線 A｜正式入則（§14(1)：超出小型工程／改原設計加固）</text>
          <text x="22" y="182" fill="#173328" font-size="10.5">• 另委 AP(+RSE/RGE) 交 BA4 → BA5 批圖 → BA8/8A 開工同意</text>
          <text x="22" y="199" fill="#173328" font-size="10.5">• 批圖兼同意後 → BA10（開工前 ≥7 日）→ RGBC/RSC 施工</text>
          <text x="22" y="216" fill="#173328" font-size="10.5">• 該截完工 14 日內交 BA14（或 BA14C）等 BD 認收</text>
          <text x="22" y="232" fill="#7a1f1c" font-size="10.5" font-weight="700">⚠ RI 不可純以 RI 身分簽 BA5；常見：改原設計加固、掘渠 &gt;3m</text>
        </g>

        <rect x="12" y="246" width="416" height="104" rx="7" fill="#e2f1fb" stroke="#256fa1" stroke-width="1.5"/>
        <g font-family="sans-serif">
          <text x="22" y="264" fill="#134263" font-size="10.8" font-weight="700">支線 B｜小型工程簡化規定（§14AA：免 BA5/BA8 批圖同意）</text>
          <text x="22" y="282" fill="#173328" font-size="10.5">• 第 I 級（1.17/1.25 等）：開工 ≥7 日前 MW01 → 完工 14 日內 MW02</text>
          <text x="22" y="299" fill="#134263" font-size="10.5" font-weight="700">  ★ 按 B(MW)R 第 27 條，MBIS 第 I 級修葺 RI 可頂替 AP 簽交</text>
          <text x="22" y="316" fill="#173328" font-size="10.5">• 第 II 級（2.17/2.34 等）：PRC ≥7 日前 MW03 → 14 日內 MW04</text>
          <text x="22" y="333" fill="#173328" font-size="10.5">• 第 III 級（3.12/3.23 等）：免開工前表 → 完工 14 日內 MW05</text>
        </g>

        <rect x="12" y="358" width="416" height="46" rx="7" fill="#fef5de" stroke="#b7791f" stroke-width="1.5"/>
        <g font-family="sans-serif">
          <text x="22" y="376" fill="#6b440c" font-size="10.8" font-weight="700">支線 C｜豁免工程（§41(3)/(3B)/(3C)：如室內普通批盪油漆）</text>
          <text x="22" y="394" fill="#173328" font-size="10.5">免交 BA／MW 表；由合資格承建商於 RI 監督下施工並寫入報告</text>
        </g>

        <line x1="220" y1="404" x2="220" y2="414" stroke="#344c5e" stroke-width="1.8"/>
        <polygon points="215,413 225,413 220,419" fill="#344c5e"/>

        <rect x="12" y="420" width="416" height="86" rx="7" fill="#f1eafa" stroke="#6b4b8f" stroke-width="1.5"/>
        <g font-family="sans-serif">
          <text x="22" y="438" fill="#4a247a" font-size="10.8" font-weight="700">③ 主線結案｜全部訂明修葺完工後 14 日內</text>
          <text x="22" y="456" fill="#173328" font-size="10.5">• 監修 RI 交 MBI4＋完工報告（PNBI 8：免重複交已批圖則，但</text>
          <text x="22" y="473" fill="#173328" font-size="10.5">  須列齊 MW 編號、BA 檔號/BA14 認收日、豁免項目及劃界圖）</text>
          <text x="22" y="491" fill="#4a247a" font-size="10.5" font-weight="700">• 若驗樓 RI ≠ 監修 RI：原驗樓 RI 於完工 14 日內另交 MBI5</text>
        </g>

        <rect x="12" y="514" width="416" height="24" rx="6" fill="#344c5e"/>
        <text x="220" y="530" fill="#fff" text-anchor="middle" font-family="sans-serif" font-size="10.5" font-weight="700">先交完 BA14 / MW02-05，再交 MBI4 銷案（唔交 MBI4 未算遵從）</text>`,
      note: "詳見屋宇署 <a href=\"https://www.bd.gov.hk/en/safety-inspection/mbis/registered-inspectors-and-registered-contractors/index_mbis_rirc_scope_repair.html\" target=\"_blank\" rel=\"noopener noreferrer\">MBIS 修葺範圍與標準 ↗</a>、<a href=\"https://www.bd.gov.hk/doc/en/resources/codes-and-references/practice-notes-and-circular-letters/pnbi/PNBI008.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">PNBI 8（完工報告）↗</a>、表格 <a href=\"https://www.bd.gov.hk/tc/resources/forms/form_mbis.html\" target=\"_blank\" rel=\"noopener noreferrer\">MBI1–MBI5 ↗</a>、<a href=\"https://www.bd.gov.hk/en/resources/forms/form_nbw.html\" target=\"_blank\" rel=\"noopener noreferrer\">BA4–BA14 ↗</a> 及 <a href=\"https://www.bd.gov.hk/tc/resources/forms/form_mw.html\" target=\"_blank\" rel=\"noopener noreferrer\">MW01–MW05 ↗</a>。"
    }
  ],

  "qp-qualification-natural-person": [
    {
      caption: "點成為合資格人士（QP）？｜BO §2(1) 名冊與自然人／公司分工",
      ariaLabel: "建築物條例冇獨立合資格人士名冊。須先名列認可人士、註冊結構工程師、註冊檢驗人員、註冊一般建築承建商或關乎窗戶項目嘅註冊小型工程承建商名冊之一，並冇受第 7 條或第 13 條紀律禁止命令規限。獲委任時，自然人 QP 無代表機制，須本人親自驗窗；非自然人即公司 QP 下，第 30E(4) 條嘅訂明代表按第 123P 章第 10 條唯一指定就係該承建商嘅獲授權簽署人（AS），兩者係同一人，必須由該 AS 本人親自驗窗，違反者可罰款 25 萬元。",
      viewBox: "0 0 460 472",
      svg: `
        <rect width="460" height="472" rx="12" fill="#f1f5f4"/>
        <rect x="14" y="12" width="432" height="44" rx="9" fill="#e2f1fb" stroke="#256fa1" stroke-width="1.8"/>
        <text x="230" y="30" fill="#134263" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="700">點成為合資格人士（QP）？｜BO 第 2(1) 條</text>
        <text x="230" y="47" fill="#2d4f69" text-anchor="middle" font-family="sans-serif" font-size="10.5">冇獨立「QP 名冊」——必須同時符合名冊資格＋冇受紀律禁令</text>

        <rect x="14" y="64" width="432" height="134" rx="9" fill="#fff" stroke="#256fa1" stroke-width="1.6"/>
        <text x="24" y="81" fill="#134263" font-family="sans-serif" font-size="10.8" font-weight="700">① 名列屋宇署以下 5 份現有名冊之一：</text>

        <g font-family="sans-serif" text-anchor="middle">
          <rect x="22" y="88" width="132" height="40" rx="6" fill="#f4f8fc" stroke="#256fa1" stroke-width="1.2"/>
          <text x="88" y="104" fill="#134263" font-size="11" font-weight="700">AP 名冊（§3(1)）</text>
          <text x="88" y="119" fill="#48615b" font-size="10.5">建築/工程/測量師</text>

          <rect x="164" y="88" width="132" height="40" rx="6" fill="#f4f8fc" stroke="#256fa1" stroke-width="1.2"/>
          <text x="230" y="104" fill="#134263" font-size="11" font-weight="700">RSE 名冊（§3(3)）</text>
          <text x="230" y="119" fill="#48615b" font-size="10.5">註冊結構工程師</text>

          <rect x="306" y="88" width="132" height="40" rx="6" fill="#f4f8fc" stroke="#256fa1" stroke-width="1.2"/>
          <text x="372" y="104" fill="#134263" font-size="11" font-weight="700">RI 名冊（§3(3B)）</text>
          <text x="372" y="119" fill="#48615b" font-size="10.5">註冊檢驗人員</text>

          <rect x="22" y="135" width="202" height="54" rx="6" fill="#f4f8fc" stroke="#256fa1" stroke-width="1.2"/>
          <text x="123" y="151" fill="#134263" font-size="10.8" font-weight="700">RGBC 一般承建商（§8A）</text>
          <text x="123" y="166" fill="#48615b" font-size="10.5">PNRC 38：管理架構＋TD/AS</text>
          <text x="123" y="181" fill="#48615b" font-size="10.5">經承建商註冊委會面試</text>

          <rect x="234" y="135" width="204" height="54" rx="6" fill="#f4f8fc" stroke="#256fa1" stroke-width="1.2"/>
          <text x="336" y="151" fill="#134263" font-size="10.8" font-weight="700">RMWC 關乎窗戶項目（§8A）</text>
          <text x="336" y="166" fill="#48615b" font-size="10.5">公司(設AS) 或 個人第 III 級</text>
          <text x="336" y="181" fill="#48615b" font-size="10.5">PNRC 69／Cap. 123N §11</text>
        </g>

        <rect x="14" y="206" width="432" height="44" rx="8" fill="#fef5de" stroke="#b7791f" stroke-width="1.6"/>
        <text x="230" y="224" fill="#6b440c" text-anchor="middle" font-family="sans-serif" font-size="10.8" font-weight="700">② 冇受紀律禁令規限（§7(2)(bb)/(d) 或 §13(4)(d)/(e)）</text>
        <text x="230" y="241" fill="#6b440c" text-anchor="middle" font-family="sans-serif" font-size="10.5">兩關齊 → 成法定 QP，可向 BD 申領「QP 驗窗卡」（離職須交還）</text>

        <path d="M119 250 V267 M341 250 V267" stroke="#256fa1" stroke-width="2" fill="none"/>
        <polygon points="114,263 119,271 124,263" fill="#256fa1"/>
        <polygon points="336,263 341,271 346,263" fill="#256fa1"/>

        <rect x="14" y="272" width="210" height="140" rx="9" fill="#ddf1e7" stroke="#217154" stroke-width="1.6"/>
        <g font-family="sans-serif" text-anchor="middle">
          <text x="119" y="291" fill="#173328" font-size="11.2" font-weight="700">自然人（個人）QP｜§30E(3)</text>
          <text x="119" y="309" fill="#2d4f43" font-size="10.5">AP／RSE／RI／個人 RMWC</text>
          <rect x="24" y="318" width="190" height="38" rx="6" fill="#fff" stroke="#217154" stroke-width="1.2"/>
          <text x="119" y="334" fill="#173328" font-size="10.6" font-weight="700">無「代表」機制</text>
          <text x="119" y="350" fill="#2d4f43" font-size="10.5">由 QP 本人直接負責</text>
          <text x="119" y="376" fill="#217154" font-size="10.6" font-weight="700">✓ 必須本人親自上門驗窗</text>
          <text x="119" y="398" fill="#7a1f1c" font-size="10.5">✗ 不可派助手或學徒影相代簽</text>
        </g>

        <rect x="236" y="272" width="210" height="140" rx="9" fill="#e2f1fb" stroke="#256fa1" stroke-width="1.6"/>
        <g font-family="sans-serif" text-anchor="middle">
          <text x="341" y="291" fill="#134263" font-size="11.2" font-weight="700">非自然人（公司）QP｜§30E(4)</text>
          <text x="341" y="309" fill="#2d4f69" font-size="10.5">有限公司 RGBC／公司 RMWC</text>
          <rect x="246" y="318" width="190" height="38" rx="6" fill="#fff" stroke="#256fa1" stroke-width="1.2"/>
          <text x="341" y="334" fill="#134263" font-size="10.5" font-weight="700">訂明代表 ＝ 獲授權簽署人(AS)</text>
          <text x="341" y="350" fill="#2d4f69" font-size="10.5">Cap. 123P 第 10 條唯一指定</text>
          <text x="341" y="376" fill="#134263" font-size="10.6" font-weight="700">✓ 同一人：由該 AS 本人親自驗</text>
          <text x="341" y="398" fill="#7a1f1c" font-size="10.5">✗ 不可派非 AS 職員或董事頂包</text>
        </g>

        <rect x="14" y="421" width="432" height="40" rx="7" fill="#fdeceb" stroke="#b83b36" stroke-width="1.6"/>
        <text x="230" y="438" fill="#7a1f1c" text-anchor="middle" font-family="sans-serif" font-size="10.6" font-weight="700">冇親自驗窗 → 自然人 QP 或公司 AS 罰 $250,000（§40(2AD)）</text>
        <text x="230" y="454" fill="#7a1f1c" text-anchor="middle" font-family="sans-serif" font-size="10.5">公司犯法而董事／高級人員同意、縱容或疏忽 → 按 §40(6) 一併入罪</text>`,
      note: "<strong>重點（唔係二選一）：</strong>BO 第 30E(4) 條講嘅「訂明代表」<strong>就係</strong>該承建商嘅獲授權簽署人（AS）（Cap. 123P 第 10 條唯一指明），兩者係同一人，公司唔可自派非 AS 職員或董事代表驗窗。詳見屋宇署 <a href=\"https://www.bd.gov.hk/tc/safety-inspection/mwis/qualified-persons-and-registered-contractors/index.html\" target=\"_blank\" rel=\"noopener noreferrer\">MWIS 合資格人士及註冊承建商 ↗</a>、<a href=\"https://www.bd.gov.hk/tc/resources/faq/index_registration_guides.html\" target=\"_blank\" rel=\"noopener noreferrer\">註冊指引常見問題 ↗</a> 及 <a href=\"https://www.bd.gov.hk/tc/resources/registration-guides/index_RMWC_individual.html\" target=\"_blank\" rel=\"noopener noreferrer\">個人註冊小型工程承建商（第 III 級）↗</a>。"
    }
  ],
};

const boProvisionDiagramMap = {
  "§2": {
    "(1)building works（建築工程）": ["building-works-scope"],
    "(1)street works（街道工程）": ["street-works-scope"],
    "(1)frontagers（臨街處所擁有人）": ["frontagers"],
    "(1)private street（私家街道）": ["frontagers"],
    "(1)access road（通路）": ["frontagers"],
    "(1)drain（排水渠）": ["drain-vs-sewer"],
    "(1)sewer（污水渠）": ["drain-vs-sewer"],
    "(1)owner（擁有人）": ["owner-vs-occupier"],
    "(1)occupier（佔用人）": ["owner-vs-occupier"],
    "(1)new building（新建築物）": ["new-building-threshold"],
    "(1)hand-dug caisson（人工挖掘沉箱）": ["hand-dug-caisson"],
    "(1)groundwater drainage works（地下水排水工程）": ["groundwater-drainage"],
    "(1)合資格人士": ["qp-qualification-natural-person"]
  },
  "§3": {
    "(9B)": ["registration-renewal-timeline"],
    "(9C)": ["registration-renewal-timeline"],
    "(9E)": ["registration-renewal-timeline"],
    "(11A)": ["registration-renewal-timeline"],
    "(11AA)": ["registration-renewal-timeline"],
    "(11AB)": ["registration-renewal-timeline"],
    "(12)": ["registration-renewal-timeline"],
    "(15)": ["registration-renewal-timeline"]
  },
  "§7": {
    "(4)": ["appeals-courts-routing"]
  },
  "§8C": {
    "": ["registration-renewal-timeline"],
    "(2)": ["registration-renewal-timeline"],
    "(3)": ["registration-renewal-timeline"],
    "(6)": ["registration-renewal-timeline"],
    "(6A)": ["registration-renewal-timeline"],
    "(6B)": ["registration-renewal-timeline"],
    "(8)": ["registration-renewal-timeline"]
  },
  "§8D": {
    "": ["registration-renewal-timeline"],
    "(1)": ["registration-renewal-timeline"],
    "(5)": ["registration-renewal-timeline"]
  },
  "§8F": {
    "": ["registration-renewal-timeline"],
    "(1)": ["registration-renewal-timeline"]
  },
  "§9A": {
    "": ["appeals-courts-routing"],
    "(1)": ["appeals-courts-routing"]
  },
  "§13": {
    "(7)": ["appeals-courts-routing"]
  },
  "§13A": {
    "": ["appeals-courts-routing"],
    "(1)": ["appeals-courts-routing"]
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
  "§19": {
    "": ["urgent-works-48h"],
    "(1)": ["urgent-works-48h"],
    "(1)(b)": ["urgent-works-48h"]
  },
  "§20": {
    "": ["consent-3month-lapse"],
    "(1)": ["consent-3month-lapse"]
  },
  "§21": {
    "": ["s21-aa-new-building", "op-top-timelines"],
    "(1)": ["s21-aa-new-building", "op-top-timelines"],
    "(2)": ["op-top-timelines"],
    "(4)": ["op-top-timelines"],
    "(5)": ["op-top-timelines"],
    "(6)(f)": ["op-top-timelines"],
    "(7)": ["op-top-timelines"],
    "(8)": ["op-top-timelines"]
  },
  "§23": {
    "(1)(b)": ["stop-work-hazards"],
    "(1)(b)(i)": ["stop-work-hazards"],
    "(1)(b)(ii)": ["stop-work-hazards"],
    "(1)(b)(iii)": ["stop-work-hazards"]
  },
  "§24": {
    "": ["s24-vs-s31-signboards"],
    "(1)": ["s24-vs-s31-signboards"],
    "(2)": ["signboard-cascade"],
    "(2)(a)": ["connected-premises", "signboard-cascade"],
    "(2)(b)": ["frontagers"],
    "(2)(c)": ["s24-vs-s31-signboards", "signboard-cascade", "signboard-powers-combo"],
    "(2A)": ["connected-premises"],
    "(2B)": ["signboard-cascade"],
    "(2C)": ["registered-order-transfer"],
    "(4)": ["registered-order-transfer"],
    "(4A)": ["registered-order-transfer"],
    "(4B)": ["street-apportionment"]
  },
  "§24A": {
    "(1)": ["minor-works-order-penalties"]
  },
  "§24AA": {
    "(1)": ["minor-works-order-penalties"],
    "(4)": ["signboard-cascade"],
    "(4)(a)(i)": ["signboard-cascade"],
    "(4)(a)(ii)": ["signboard-cascade"],
    "(4)(b)": ["signboard-cascade", "signboard-powers-combo"],
    "(5)": ["connected-premises"],
    "(6)": ["registered-order-transfer"],
    "(8)": ["registered-order-transfer"],
    "(9)": ["registered-order-transfer"]
  },
  "§24C": {
    "(3)": ["connected-premises"],
    "(4)": ["registered-order-transfer"]
  },
  "§26": {
    "(2A)": ["registered-order-transfer"],
    "(3A)": ["registered-order-transfer"]
  },
  "§26A": {
    "(4A)": ["registered-order-transfer"],
    "(6)": ["registered-order-transfer"]
  },
  "§27": {
    "(10)": ["owner-vs-occupier"]
  },
  "§27A": {
    "": ["slope-registration"],
    "(1)": ["slope-registration"],
    "(2D)": ["slope-registration"],
    "(2D)(a)": ["slope-registration"],
    "(2D)(b)": ["slope-registration"],
    "(3A)": ["registered-order-transfer"]
  },
  "§27B": {
    "": ["well-drawdown"],
    "(1)": ["well-drawdown"],
    "(2)": ["well-drawdown"],
    "(3)": ["well-drawdown"]
  },
  "§27C": {
    "": ["slope-pipes"],
    "(1)": ["slope-pipes"],
    "(6)": ["registered-order-transfer"],
    "(8)": ["registered-order-transfer"]
  },
  "§28": {
    "": ["drain-vs-sewer"],
    "(1)": ["drain-vs-sewer"],
    "(6A)": ["registered-order-transfer"],
    "(7A)": ["registered-order-transfer"]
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
    "(2)": ["private-street-defects"],
    "(2)(a)": ["private-street-defects"],
    "(2)(b)": ["private-street-defects"],
    "(6)": ["street-apportionment"],
    "(7)": ["private-street-surrender"],
    "(7)(a)": ["private-street-surrender"],
    "(7)(b)": ["private-street-surrender"],
    "(7)(b)(i)": ["private-street-surrender"],
    "(7)(b)(ii)": ["private-street-surrender"],
    "(8)": ["private-street-exemption"]
  },
  "§29A": {
    "(5)": ["registered-order-transfer"],
    "(6)": ["registered-order-transfer"]
  },
  "§30A": {
    "": ["mbis-mwis-targets"]
  },
  "§30B": {
    "": ["mbis-4parts-5scopes", "mbis-mwis-targets"],
    "(1)": ["mbis-4parts-5scopes"],
    "(3)": ["mbis-4parts-5scopes", "mbis-mwis-targets"],
    "(4)": ["mbis-4parts-5scopes", "mbis-mwis-targets"],
    "(5)": ["mbis-4parts-5scopes", "mbis-mwis-targets"],
    "(6)": ["mbis-mwis-targets", "signboard-cascade", "signboard-powers-combo"],
    "(7)": ["prescribed-inspection-flow", "mbis-repair-forms-order"],
    "(7)(c)": ["mbis-repair-forms-order"],
    "(8)": ["mbis-repair-forms-order"],
    "(9)": ["registered-order-transfer"],
    "(11)": ["registered-order-transfer"],
    "(12)": ["inspection-cycle-start"]
  },
  "§30C": {
    "": ["mbis-mwis-targets"],
    "(3)": ["mbis-mwis-targets"],
    "(4)": ["mbis-mwis-targets"],
    "(5)": ["prescribed-inspection-flow"],
    "(7)": ["registered-order-transfer"],
    "(9)": ["registered-order-transfer"],
    "(10)": ["inspection-cycle-start"]
  },
  "§30D": {
    "": ["ri-vs-qp-roles", "mbis-repair-forms-order"],
    "(1)": ["mbis-repair-forms-order"],
    "(2)": ["ri-vs-qp-roles"],
    "(4)": ["mbis-repair-forms-order"],
    "(5)": ["s30d-ubw-zones"],
    "(5)(b)": ["s30d-ubw-zones"],
    "(5)(b)(i)": ["s30d-ubw-zones"],
    "(5)(b)(i)(A)": ["s30d-ubw-zones"],
    "(5)(b)(i)(B)": ["s30d-ubw-zones"],
    "(5)(b)(i)(C)": ["s30d-ubw-zones"],
    "(5)(b)(i)(D)": ["s30d-ubw-zones"],
    "(5)(b)(ii)": ["s30d-ubw-zones"],
    "(7)": ["ri-vs-qp-roles"],
    "(9)": ["ri-vs-qp-roles"],
    "(10)": ["ri-vs-qp-roles"]
  },
  "§30E": {
    "": ["ri-vs-qp-roles"],
    "(1)": ["qp-qualification-natural-person"],
    "(2)": ["ri-vs-qp-roles"],
    "(3)": ["qp-qualification-natural-person"],
    "(4)": ["qp-qualification-natural-person"],
    "(4)(a)": ["qp-qualification-natural-person"],
    "(6)": ["ri-vs-qp-roles"],
    "(9)": ["ri-vs-qp-roles"]
  },
  "§30F": {
    "": ["mbis-repair-forms-order"]
  },
  "§31": {
    "": ["s24-vs-s31-signboards", "street-projections", "s31-leased-street", "s31-removal-cost-routes"],
    "(1)": ["s24-vs-s31-signboards", "street-projections"],
    "(1)(aa)": ["s24-vs-s31-signboards", "street-projections", "signboard-powers-combo"],
    "(2)": ["s24-vs-s31-signboards", "s31-leased-street", "s31-removal-cost-routes"],
    "(2)(a)": ["s24-vs-s31-signboards", "s31-removal-cost-routes"],
    "(2)(b)": ["s31-leased-street", "s31-removal-cost-routes"],
    "(2A)": ["s31-removal-cost-routes"]
  },
  "§33": {
    "": ["bd-cost-recovery-who-pays", "s33-cost-charge"],
    "(1)": ["bd-cost-recovery-who-pays", "s33-cost-charge"],
    "(4)": ["s33-cost-charge"],
    "(5)": ["s33-private-recovery", "bd-cost-recovery-who-pays"],
    "(6)": ["s33-civil-vs-criminal"],
    "(9)": ["s33-9-cap-bonafide", "s33-cost-charge"],
    "(9)(a)": ["s33-9-cap-bonafide"],
    "(9)(b)": ["s33-cost-charge"],
    "(10)": ["s33-cost-charge"]
  },
  "§38": {
    "": ["legislation-commencement", "s38-ordinance-vs-regulation"],
    "(1)": ["legislation-commencement", "s38-ordinance-vs-regulation"],
    "(1)(a)": ["s38-ordinance-vs-regulation"],
    "(1A)": ["exco-structure", "s38-ordinance-vs-regulation"],
    "(1B)": ["exco-structure", "s38-ordinance-vs-regulation"],
    "(3A)": ["exco-structure"],
    "(4)": ["s38-ordinance-vs-regulation"]
  },
  "§39A": {
    "": ["legislation-commencement", "tm-legco-timeline"],
    "(2)": ["legislation-commencement", "tm-legco-timeline"],
    "(3)": ["legislation-commencement", "tm-legco-timeline"],
    "(4)": ["tm-legco-timeline"],
    "(5)": ["tm-legco-timeline"],
    "(9)": ["legislation-commencement", "tm-legco-timeline"],
    "(6)": ["legislation-commencement"],
    "(9)(a)": ["legislation-commencement"],
    "(9)(b)": ["legislation-commencement"]
  },
  "§39C": {
    "": ["s39c-air-conditioner-frames"],
    "(1)": ["s39c-air-conditioner-frames"],
    "(1A)": ["s39c-air-conditioner-frames", "signboard-powers-combo"]
  },
  "§40": {
    "": ["s40-penalty-guide", "minor-works-order-penalties", "fine-levels-scale"],
    "(1BB)": ["minor-works-order-penalties"],
    "(2C)(b)": ["minor-works-order-penalties"],
    "(1BG)": ["exco-structure"]
  },
  "§41": {
    "(1)(ba)": ["slope-registration"],
    "(1A)": ["slope-pipes"],
    "(3C)": ["indoor-drainage-exemptions"]
  },
  "§44": {
    "": ["appeals-courts-routing"],
    "(1)": ["appeals-courts-routing"],
    "(2)": ["appeals-courts-routing"],
    "(3)": ["appeals-courts-routing"],
    "(4)": ["appeals-courts-routing"]
  },
  "§53C": {
    "": ["appeals-courts-routing"],
    "(1)": ["appeals-courts-routing"],
    "(2)": ["appeals-courts-routing"],
    "(3)": ["appeals-courts-routing"]
  },
  "Schedule 2": {
    "": ["party-wall-underpinning"],
    "舊例第 110 條": ["party-wall-underpinning"],
    "舊例第 110 條(3)": ["party-wall-underpinning"],
    "舊例第 110 條(6)": ["party-wall-underpinning"],
    "舊例第 110 條(8)": ["party-wall-underpinning"],
    "舊例第 116 條": ["party-wall-underpinning"],
    "舊例第 116 條(a)": ["party-wall-underpinning"],
    "舊例第 116 條(b)": ["party-wall-underpinning"]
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
  "owner": ["owner-vs-occupier", "bd-cost-recovery-who-pays"],
  "occupier": ["owner-vs-occupier", "bd-cost-recovery-who-pays"],
  "new building": ["new-building-threshold"],
  "land registration": ["registered-order-transfer"],
  "recovery of costs": ["bd-cost-recovery-who-pays", "s33-cost-charge"],
  "surcharge": ["s33-cost-charge"],
  "memorial": ["s33-cost-charge"],
  "first charge": ["s33-cost-charge"],
  "bona fide purchaser": ["s33-9-cap-bonafide"],
  "valuable consideration": ["s33-9-cap-bonafide"],
  "debt due to the government": ["s33-civil-vs-criminal"],
  "performance review": ["op-top-timelines"],
  "occupation permit": ["op-top-timelines"],
  "temporary occupation permit": ["op-top-timelines"],
  "appeal": ["appeals-courts-routing"],
  "case stated": ["appeals-courts-routing"],
  "underpinning": ["party-wall-underpinning"],
  "technical memorandum": ["tm-legco-timeline"],
  "prescribed inspection": ["prescribed-inspection-flow"],
  "prescribed repair": ["prescribed-inspection-flow"],
  "mandatory building inspection scheme": ["prescribed-inspection-flow"],
  "mandatory window inspection scheme": ["prescribed-inspection-flow"],
  "qualified person": ["qp-qualification-natural-person"],
  "natural person": ["qp-qualification-natural-person"],
  "body corporate": ["qp-qualification-natural-person"],
  "ordinance": ["s38-ordinance-vs-regulation"],
  "buildings ordinance": ["s38-ordinance-vs-regulation"],
  "regulations": ["s38-ordinance-vs-regulation"],
  "subsidiary legislation": ["s38-ordinance-vs-regulation"],
  "executive council": ["exco-structure"],
  "chief executive in council": ["exco-structure"],
  "building works": ["building-works-scope"],
  "street works": ["street-works-scope"],
  "level 1 fine": ["fine-levels-scale"],
  "level 2 fine": ["fine-levels-scale"],
  "level 3 fine": ["fine-levels-scale"],
  "level 4 fine": ["fine-levels-scale"],
  "level 5 fine": ["fine-levels-scale"],
  "level 6 fine": ["fine-levels-scale"]
};

function minorWorksOrderPenalties() {
  const caption = "同一項小型工程，點解差十倍？";
  const cases = [
    {
      y: 90, ink: "#943425", fill: "#fff0ea",
      fine: "$50 萬", order: "第 24A 條  危險工程補救令",
      question: "施工做法會唔會整傷人或整壞嘢？",
      example: ["冷氣機架固定失當，有跌落街嘅風險。", "屋宇署可限期要求加固，消除危險。"],
      sentence: "最多監禁 18 個月｜每日再罰最高 $10 萬",
      offence: "違令罰則  第 40(2C)(b) 條",
    },
    {
      y: 286, ink: "#23487a", fill: "#ebf3ff",
      fine: "$5 萬", order: "第 24AA 條  違例小型工程拆改令",
      question: "按簡化規定開工，但有冇違規？",
      example: ["同款機架夠穩，但欠法定完工文件。", "屋宇署可按情況要求拆走或改正。"],
      sentence: "最多監禁 3 個月｜每日再罰最高 $5,000",
      offence: "違令罰則  第 40(1BB) 條｜第 5 級",
    },
  ];
  return {
    caption,
    ariaLabel: [caption, "同一款冷氣機架。無合理辯解而唔遵從命令，定罪後先適用以下上限。",
      ...cases.map(item => [item.order, item.question, ...item.example, "最高罰款 " + item.fine, item.sentence, item.offence].join("。")),
      "第 24A 條針對施工造成嘅傷人或損物風險，違令罰則較重。兩種命令可以同時適用。",
    ].join("。"),
    viewBox: "0 0 400 573",
    svg: `<rect width="400" height="573" rx="14" fill="#f5f7fa"/>
      <g font-family="Noto Sans CJK HK, PingFang HK, Microsoft JhengHei, sans-serif">
        <rect x="8" y="8" width="384" height="68" rx="10" fill="#152b40"/>
        <text x="21" y="34" fill="#fff" font-size="19" font-weight="700">同一項小型工程，點解差十倍？</text>
        <text x="21" y="59" fill="#e3eef9" font-size="13">冷氣機架例子｜以下係無合理辯解違令嘅罰則</text>
        ${cases.map(({ y, ink, fill, fine, order, question, example, sentence, offence }) => `
        <g transform="translate(8 ${y})">
          <rect width="384" height="184" rx="11" fill="${fill}" stroke="${ink}"/>
          <path d="M11 0h362a11 11 0 0 1 11 11v31H0V11A11 11 0 0 1 11 0Z" fill="${ink}"/>
          <text x="13" y="27" fill="#fff" font-size="15" font-weight="700">${order}</text>
          <text x="371" y="28" text-anchor="end" fill="#fff" font-size="22" font-weight="700">${fine}</text>
          <text x="13" y="66" fill="${ink}" font-size="16" font-weight="700">${question}</text>
          <text x="13" y="91" fill="#152b40" font-size="15">${example[0]}</text>
          <text x="13" y="114" fill="#152b40" font-size="15">${example[1]}</text>
          <path d="M13 129H371" stroke="${ink}" stroke-opacity=".28"/>
          <text x="13" y="150" fill="${ink}" font-size="14" font-weight="700">${sentence}</text>
          <text x="13" y="171" fill="#152b40" font-size="13">${offence}</text>
        </g>`).join("")}
        <rect x="8" y="485" width="384" height="79" rx="10" fill="#e4ebf2"/>
        <text x="21" y="508" fill="#152b40" font-size="15" font-weight="700">危險工程補救令要消除傷人或損物風險。</text>
        <text x="21" y="530" fill="#152b40" font-size="14">同一工程又違規、又致危，可以同時出兩種令。</text>
        <text x="21" y="551" fill="#334b62" font-size="12.5">金額及監禁係定罪後上限。每日另罰須證明違令持續。</text>
      </g>`,
    references: ["(2C)(b)", "(1BB)"],
    note: "先睇命令寫第 24A 定第 24AA 條。第 24A 條睇施工做法帶來嘅傷人或損物風險，做完嘅工程亦適用。第 24AA 條睇按簡化規定展開嘅小型工程有冇違規，毋須等到有危險先出令。圖中兩款罰則都要已送達相應命令，兼無合理辯解而唔遵從。階梯入面同屬 $50 萬嘅第 40(2B)(d) 條，係另一項關於危險施工等行為嘅罪行，可以按本身要件追究，毋須先出第 24A 條命令。<br><a href=\"https://www.bd.gov.hk/doc/tc/resources/codes-and-references/code-and-design-manuals/MW/MWGGc.pdf#page=45\" target=\"_blank\" rel=\"noopener\">屋宇署《小型工程監管制度一般指引》第 9.1.4–9.1.5 段</a>"
  };
}

function section40PenaltyLadder() {
  const tiers = [
    ["$100 萬", null, "#fde8e8", "#8c312a", [
      ["(2C)(a)", "唔跟 §24A 補救令（非小型／街道）", "3 年", "$20 萬"],
      ["(2A)(d)", "假料／大偏離圖／失實（非小型）", "3 年"],
      ["(2B)(c)", "施工／驗樓致傷亡財損危（非小型）", "3 年"],
      ["(2AF)(a)", "訂明修葺安全違責（非小型）", "3 年"]
    ]],
    ["$75 萬", null, "#fdebe6", "#933925", [
      ["(2AC)(a)", "違 §17(1) 第7項地基開挖（非小型）", "3 年"]
    ]],
    ["$50 萬", null, "#feece4", "#99451e", [
      ["(2C)(b)", "唔跟 §24A 補救令（小型工程）", "18 個月", "$10 萬"],
      ["(2A)(e)", "假料／偏離小型圖／失實（小型／窗）", "18 個月"],
      ["(2B)(d)", "施工／驗窗致傷亡財損危（小型）", "18 個月"],
      ["(2AF)(b)", "訂明修葺安全違責（小型工程）", "18 個月"]
    ]],
    ["$40 萬", null, "#fff0d7", "#875412", [
      ["(1AA)", "明知違 §14(1) 無批圖同意施工", "2 年", "$2 萬"]
    ]],
    ["$35 萬", null, "#fdf0da", "#825415", [
      ["(2AC)(b)", "違 §17(1) 第7項地基開挖（小型）", "18 個月"]
    ]],
    ["$25 萬", null, "#fbf0d8", "#7d5616", [
      ["(2D)", "§27C(2)(c) 水管報告明知失實陳述", "3 年"],
      ["(2AA)", "AP/RSE/RGE/承建商違通報責任", "只訂罰款"],
      ["(2AD)", "RI／QP／代表違 §30D/30E 冇親驗", "只訂罰款"],
      ["(2AE)(a)", "RI／QP 監督訂明修葺違責（非小型）", "只訂罰款"]
    ]],
    ["$20 萬", null, "#f9efd7", "#795817", [
      ["(1BA)", "無合理辯解唔跟 §24(1) 一般拆改令", "1 年", "$2 萬"]
    ]],
    ["$15 萬", null, "#f5eef6", "#6b477e", [
      ["(2AB)(a)", "違 §17(1) 項 1–6 條件／令（非小型）", "1 年"],
      ["(2AE)(b)", "RI／QP 監督訂明修葺違責（小型）", "只訂罰款"]
    ]],
    ["$10 萬", 6, "#f1eafa", "#624182", [
      ["(1)", "違 §21(1) 無入伙紙佔用新樓", "2 年", "$5,000"],
      ["(2)", "漏交 §25(1) 改用途／違 §42 條件", "2 年"],
      ["(2AAAC)", "違 §7/§13 紀律委員會禁止命令", "6 個月", "$5,000"],
      ["(2E)", "RMWC/RSC 越級做或核證小型", "6 個月", "$5,000"],
      ["(2F)", "非訂明專業人士核證小型工程", "6 個月", "$5,000"],
      ["(2G)", "無牌承建商做或核證小型工程", "6 個月", "$5,000"],
      ["(2H)", "非 RI 核證驗樓或核證／監修修葺", "6 個月", "$5,000"],
      ["(2I)", "非 QP 核證驗窗或核證／監修修窗", "6 個月", "$5,000"],
      ["(1AB)", "明知未按 §4A/9AA 委任小型人員", "只訂罰款"]
    ]],
    ["$5 萬", 5, "#e6edf9", "#3a5484", [
      ["(1B)", "違 §30(1)/31(1) 或停工／危樓等令", "1 年", "$5,000¹"],
      ["(1BC)", "無合理辯解唔跟 §30B 強制驗樓", "1 年", "$5,000"],
      ["(1E)", "違 §24B(6) 優先拆卸令期間干擾", "1 年", "$5,000"],
      ["(3A)", "無合理辯解唔跟 §28A 保養排水", "1 年", "$5,000"],
      ["(3)", "惡意拆毀或干擾 §18 撐柱／§28A", "1 年"],
      ["(4)", "阻礙已張貼 §18(6) 撐柱入場手令", "1 年"],
      ["(4A)", "阻礙已張貼 §28C 地下水排水手令", "1 年"],
      ["(1BB)", "無合理辯解唔跟 §24AA 小型令", "3 個月", "$5,000"],
      ["(2AAAA)", "專業人士／承建商違小型通報責任", "只訂罰款"]
    ]],
    ["$35,000", null, "#e4eff8", "#2b5983", [
      ["(2AB)(b)", "違 §17(1) 項 1–6 條件／令（小型）", "3 個月"]
    ]],
    ["$25,000", 4, "#e2eef9", "#205d82", [
      ["(1BD)", "無合理辯解唔跟 §30C 強制驗窗", "3 個月", "$2,000"],
      ["(4C)", "無合理辯解拒付 §39B(1A) 法團費", "只訂罰款"]
    ]],
    ["$10,000", 3, "#dff1e9", "#26644d", [
      ["(1D)", "封閉令解封未按 §27(10) 通知／證書", "6 個月"],
      ["(2AAA)", "阻礙屋宇署或公職人員行使權力", "6 個月"],
      ["(4B)", "無合理辯解阻法團 §39B(1) 入場", "6 個月"]
    ]],
    ["$5,000", 2, "#e6f2ed", "#2b6955", [
      ["(1A)", "違 §22(2)(a)/24B(14)/27(5)(a) 闖封樓", "6 個月"]
    ]],
    ["$2,000", 1, "#edf3ef", "#426454", [
      ["(1C)", "唔跟 §32(2) 門牌令或違 §24B(8)/32(3)", "6 個月"]
    ]]
  ];

  const rowStep = 27;
  let y = 118;
  const groups = tiers.map(([fine, level, fill, ink, rows]) => {
    const height = 26 + rowStep * rows.length + 6;
    const group = `<g transform="translate(8 ${y})">
      <rect width="444" height="${height}" rx="8" fill="${fill}" stroke="${ink}" stroke-opacity=".65"/>
      <rect x="2" y="2" width="440" height="24" rx="6" fill="${ink}"/>
      <text x="10" y="18" fill="#fff" font-size="13.5" font-weight="700">最高罰款 ${escapeDiagramText(fine)}</text>
      <text x="434" y="18" text-anchor="end" fill="#fff" font-size="12.5" font-weight="700">${level ? "第 " + level + " 級" : "條文直接列金額"}</text>
      ${rows.map(([path, label, custody, daily], index) => {
        const rowTop = 29 + rowStep * index;
        const baseline = rowTop + 17;
        const divider = index > 0
          ? `<line x1="10" y1="${rowTop - 1}" x2="434" y2="${rowTop - 1}" stroke="${ink}" stroke-opacity="0.14" stroke-width="1"/>`
          : "";
        return `${divider}<g class="penalty-row-trigger" role="button" tabindex="0" aria-haspopup="dialog" data-principle-section="§40" data-principle-path="${escapeDiagramText(path)}" aria-label="睇第 40${escapeDiagramText(path)} 條實例同背後原理：${escapeDiagramText(label)}" font-size="12">
          <rect class="penalty-row-hit" x="3" y="${rowTop}" width="438" height="${rowStep - 2}" rx="5" fill="transparent"/>
          <text x="10" y="${baseline}" fill="#173328">${escapeDiagramText(label)}</text>
          <text x="278" y="${baseline}" text-anchor="middle" fill="${ink}" font-size="11.5" font-weight="700">${escapeDiagramText(path)}</text>
          <text x="348" y="${baseline}" text-anchor="middle" fill="#173328" font-weight="700">${escapeDiagramText(custody)}</text>
          <text x="424" y="${baseline}" text-anchor="end" fill="#173328">${escapeDiagramText(daily || "—")}</text>
          <text x="436" y="${baseline}" text-anchor="middle" fill="${ink}" font-size="13" font-weight="700" aria-hidden="true">›</text>
        </g>`;
      }).join("")}
    </g>`;
    y += height + 6;
    return group;
  }).join("");

  const nonPenaltyItems = [
    ["(1BE)", "驗窗先發罰款書"],
    ["(1BF)", "附表 7 定額罰款效力"],
    ["(1BG)", "行會憲報修附表 7"],
    ["(2AAAB)", "小型通報免責辯護"],
    ["(5)", "直接人士容許犯罪"],
    ["(6)", "公司董事經理刑責"],
    ["(6A)", "合夥人同意疏忽刑責"],
    ["(7)", "聯名建築物業主辯護"],
    ["(7A)", "土地／斜坡業主辯護"],
    ["(8)", "發覺後 12 個月檢控"]
  ];

  const nonPenaltyPills = nonPenaltyItems.map(([npPath, npLabel], idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const px = col === 0 ? 16 : 232;
    const py = y + 126 + row * 28;
    return `<g class="penalty-row-trigger penalty-pill-trigger" role="button" tabindex="0" aria-haspopup="dialog" data-principle-section="§40" data-principle-path="${escapeDiagramText(npPath)}" aria-label="睇第 40${escapeDiagramText(npPath)} 條實例同背後原理：${escapeDiagramText(npLabel)}">
      <rect class="penalty-pill-bg" x="${px}" y="${py}" width="212" height="24" rx="5" fill="#ffffff" stroke="#8ea3b5" stroke-opacity="0.7"/>
      <rect class="penalty-row-hit" x="${px}" y="${py}" width="212" height="24" rx="5" fill="transparent"/>
      <text x="${px + 7}" y="${py + 16}" fill="#1c3b52" font-size="11" font-weight="700">${escapeDiagramText(npPath)}</text>
      <text x="${px + 66}" y="${py + 16}" fill="#173328" font-size="11">${escapeDiagramText(npLabel)}</text>
      <text x="${px + 203}" y="${py + 16}" text-anchor="middle" fill="#3a5484" font-size="12.5" font-weight="700" aria-hidden="true">›</text>
    </g>`;
  }).join("");

  const height = y + 280;
  return {
    interactive: true,
    caption: "第 40 條罰則完整總表｜全 37 個罰則款次（由高到低）",
    viewBox: `0 0 460 ${height}`,
    ariaLabel: "第 40 條完整總表涵蓋全數 37 個有罰則款次共 44 檔，按最高罰款由高至低及監禁上限排列。按任何一行或底部任何一格，可開啟獨立視窗查看實例同背後原理。罰款同監禁均為定罪後法定上限。" + tiers.map(([fine, level, , , rows]) =>
      `最高罰款 ${fine}，${level ? "第 " + level + " 級" : "超過第 6 級上限或條文直接列明金額"}。` + rows.map(([path, label, custody, daily]) =>
        `第 40${path} 條，${label}，${custody === "只訂罰款" ? custody : "監禁上限 " + custody}${daily ? "，最高額外每日罰款 " + daily : ""}。`
      ).join(" ")
    ).join(" ") + "MWIS 交咗一千五百元定額罰款仍然要驗窗、有需要就修葺、由合資格人士交表。其餘 10 個非獨立罰則款次為第 (1BE) 至 (1BG) 款定額罰款程序、第 (2AAAB) 款免責辯護、第 (5) 款容許犯罪、第 (6) 及 (6A) 款董事合夥人責任、第 (7) 及 (7A) 款聯名業主免責辯護，及第 (8) 款十二個月檢控期限。",
    svg: `
      <rect width="460" height="${height}" rx="12" fill="#f1f5f4"/>
      <g font-family="sans-serif">
        <rect x="8" y="8" width="444" height="82" rx="8" fill="#173328"/>
        <text x="230" y="29" text-anchor="middle" fill="#fff" font-size="14.5" font-weight="700">第 40 條罰則完整總表｜由高至低（全 37 款／44 檔）</text>
        <text x="230" y="49" text-anchor="middle" fill="#e1f1e8" font-size="11.5">按最高罰款及監禁上限排｜第 1–6 級見第 221 章附表 8</text>
        <text x="230" y="71" text-anchor="middle" fill="#ffe69c" font-size="12" font-weight="700">▸ 按任何一行，彈出獨立視窗睇該款實例同背後原理</text>
        <g font-size="11.5" fill="#173328" font-weight="700">
          <text x="18" y="108">罪行內容</text>
          <text x="286" y="108" text-anchor="middle">§40 款次</text>
          <text x="356" y="108" text-anchor="middle">監禁上限</text>
          <text x="432" y="108" text-anchor="end">每日罰款</text>
        </g>
        ${groups}
        <g class="penalty-row-trigger penalty-card-trigger" role="button" tabindex="0" aria-haspopup="dialog" data-principle-section="§40" data-principle-path="(1BE)" aria-label="睇第 40(1BE) 條 MWIS 定額罰款實例同背後原理">
          <rect class="penalty-card-bg" x="8" y="${y}" width="444" height="88" rx="8" fill="#def1e6" stroke="#2d6b54"/>
          <rect class="penalty-row-hit" x="9" y="${y + 1}" width="442" height="86" rx="7" fill="transparent"/>
          <g fill="#173328" font-size="12">
            <text x="18" y="${y + 20}" font-size="13" font-weight="700">MWIS 交咗 $1,500 定額罰款，仍然要跟原本張通知</text>
            <text x="442" y="${y + 20}" text-anchor="end" fill="#205d45" font-size="11.5" font-weight="700" aria-hidden="true">睇實例 ›</text>
            <text x="18" y="${y + 41}">驗窗 → 有需要就修葺 → 由 QP 交 WI 證明書或完工表格</text>
            <text x="18" y="${y + 60}">繼續無合理辯解唔跟，可再發 $1,500 罰款通知或轉按 (1BD) 檢控</text>
            <text x="18" y="${y + 79}">由罰款通知書日期起計 21 日內繳款或以書面通知監督爭議法律責任</text>
          </g>
        </g>
        <rect x="8" y="${y + 96}" width="444" height="176" rx="8" fill="#edf2f7" stroke="#4a6378"/>
        <text x="18" y="${y + 116}" font-size="12" font-weight="700" fill="#1c3b52">其餘 10 個非獨立罰則款次（全 47 款｜按任何一格睇實例）</text>
        ${nonPenaltyPills}
      </g>`,
    references: [...tiers.flatMap(([, , , , rows]) => rows.map(([path]) => path)), "(1BE)", "(1BF)", "(1BG)", "(2AAAB)", "(5)", "(6)", "(6A)", "(7)", "(7A)", "(8)"],
    note: "<strong>直接按表內任何一行（或底部任何一格）均可彈出獨立視窗睇該款實例同背後原理</strong>；本表已收錄《建築物條例》<strong>第 40 條全部 37 個有罰則款次（共 44 檔）</strong>，連同底部 <strong>10 個程序／免責／責任延伸款次＝第 40 條全 47 款</strong>（亦納入先前遺漏嘅 <code>(1D)</code>、<code>(1E)</code>、<code>(2)</code>、<code>(2AA)–(2AE)</code>、<code>(2D)–(2I)</code>、<code>(3)–(4A)</code>）。第 1 至 6 級按《刑事訴訟程序條例》（Cap. 221）附表 8 換算，<code>$35,000</code>（(2AB)(b)）及 <code>$15 萬–$100 萬</code>則由第 40 條直接列明。罰款與監禁均為定罪後法定上限（法庭可單判或並判）；每日罰款須證實罪行持續；第 <code>(2AA)</code> 款設不知情但書、第 <code>(2AAAB)</code> 款設免責辯護；MWIS 檢控前須先按第 <code>(1BE)</code> 款送 $1,500 定額罰款通知書。¹ 第 40(1B) 條嘅每日 $5,000 罰款只適用於第 (ii) 段列明嘅命令。"
  };
}

function renderDiagramEntries(ids) {
  if (!ids?.length) return "";
  const figures = [];
  const seen = new Set();
  for (const id of ids) {
    if (seen.has(id)) continue;
    seen.add(id);
    const list = boDiagramCatalog[id];
    if (!list) continue;
    for (const { caption, ariaLabel, viewBox, svg, note, references, interactive } of list) {
      figures.push(`<figure>
      <figcaption>${escapeDiagramText(caption)}</figcaption>
      <svg viewBox="${escapeDiagramText(viewBox)}" role="${interactive ? "group" : "img"}" aria-label="${escapeDiagramText(ariaLabel)}">${svg}</svg>
      ${note ? `<p>${note}</p>` : ""}
      ${references?.length ? `<details class="penalty-diagram-references"><summary>睇相關條文</summary>
        <div>${references.map(path => renderReferenceButton("§40" + path, "第 40" + path + " 條", "§40", "")).join("")}</div>
      </details>` : ""}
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
