// Common UBW reference table grounded in BD PNBI-7 Sample Inspection Report (PDF p.16)
// and statutory framework: BO §41(3), Cap. 123N Schedule 2 (Designated Exempted Works) & Schedule 1 (Minor Works).
(() => {
  const PNBI7_PDF = "https://www.bd.gov.hk/doc/en/resources/codes-and-references/practice-notes-and-circular-letters/pnbi/PNBI007.pdf";
  const CAP123N_SCH1 = "https://www.bd.gov.hk/doc/en/building-works/minor-works/minor-works-items/Cap_123N_Schedule_1.pdf";
  const CAP123N_SCH2 = "https://www.bd.gov.hk/doc/en/building-works/minor-works/minor-works-items/Cap_123N_Schedule_2.pdf";
  const MAFVS_PDF = "https://www.bd.gov.hk/doc/en/resources/pamphlets-and-videos/MAFVS_e.pdf";

  globalThis.commonUbwData = {
    eyebrow: "COMMON UBW · EXEMPTED WORKS VS MINOR WORKS",
    title: "常見 UBW（違例建築工程）對照表",
    intro: "完整收錄屋宇署 **PNBI 7 樣本檢驗報告（第 16 頁）**列出嘅全部 **22 項 UBW 代號**，逐項對照幾時可以係 **Exempted Work（豁免建築工程／指定豁免工程）**、幾時可以行 **Minor Work（小型工程監管制度）**。提醒：下列條件係實務判斷速查，落實任何工程前須按最新 **Cap. 123N 附表 1／附表 2** 逐項核對尺寸同具體限制。",
    sources: [
      ["PNBI 7 樣本報告（p.16 UBW 代號表）", `${PNBI7_PDF}#page=16`],
      ["Cap. 123N 附表 1（小型工程項目）", CAP123N_SCH1],
      ["Cap. 123N 附表 2（指定豁免工程）", CAP123N_SCH2],
      ["小型環保／適意設施檢核計劃（MAFVS）", MAFVS_PDF]
    ],
    conditionLegend: [
      ["G", "Good（良好）", "結構及固定件穩固，無明顯鏽蝕、鬆脫或裂縫，但仍屬違例——一般記錄並建議業主拆除。"],
      ["F", "Fair（一般）", "有輕微老化、褪色或細微鏽漬，暫未見即時危險；須提示定期檢查及建議業主拆除。"],
      ["P", "Poor（欠佳）", "嚴重鏽蝕、破爛、鬆脫或變形；如對人命財產構成明顯危險，RI 須按 BO §30D(5) **即時報 BA**。"]
    ],
    note: "一句記法：**「細、輕、唔涉結構、唔伸出街道／公用部分」先有機會豁免**；**超少少但唔涉關鍵主力結構就有機會行小型工程（好多項「拆除」亦可行小型工程）**；**大型實心、改主力結構、天台／平台僭建屋、改動無障礙設施或「僭建加僭建」一般冇得豁免**——要清拆或正式批圖（BO §14）。",
    items: [
      {
        code: "A/C(e)",
        en: "Air conditioner rack projecting more than 600mm from external wall",
        zh: "冷氣機支架（伸出外牆 > 600 mm）",
        tags: ["minor"],
        exempted: "**一般唔可以豁免**。已經伸出外牆 **> 600 mm**，超出指定豁免工程嘅尺寸上限（指定豁免冷氣機支架須細件、唔加重懸臂板荷載及**唔伸出街道或公用部分**；詳細尺寸須核對最新 Cap. 123N 附表 2 第 2 部）。",
        minor: "**符合條件可行小型工程（Cap. 123N 附表 1）**：\n• **拆走舊架**：可行小型工程（第 II／III 級相關拆卸項，須核對最新項目編號及伸出尺寸／高度限制）；\n• **新裝／改裝**：須唔加重懸臂板荷載及唔改動其他結構構件；若屬指定高度／重量／伸出上限內可行小型工程（第 II／III 級）。超限就要正式批圖。"
      },
      {
        code: "A/C(a)",
        en: "Abandoned or dilapidated air conditioner metal frame",
        zh: "棄置或破爛嘅冷氣機金屬支架",
        tags: ["exempt", "minor"],
        exempted: "**「保留」冇得豁免**（破爛生鏽會隨時飛落街）。\n• **「拆走」**：如果原本屬細小、唔涉結構／懸臂板、唔位於街道／公用部分上方且完全符合 Cap. 123N 附表 2 條件，先有機會屬指定豁免工程；否則唔可以當豁免自行亂拆。",
        minor: "**拆走（最常見）**：絕大部分外牆棄置冷氣機金屬支架嘅拆除，都可以搵合資格承建商（RGBC／相應級別 RMWC）按 **Cap. 123N 附表 1** 小型工程簡化規定安全拆走（做好高空防墜；具體項目編號及尺寸上限須核對最新附表 1）。"
      },
      {
        code: "SP",
        en: "Projecting structures of solid construction",
        zh: "實心構造嘅伸出構築物（如石屎伸出物）",
        tags: ["approval"],
        exempted: "**一般唔可以豁免**。實心石屎／磚石伸出物自重極大，涉及結構安全及外牆荷載，唔符合 BO §41(3)「唔涉及結構」或指定豁免工程（Cap. 123N 附表 2 明確排除混凝土構件）。",
        minor: "**一般唔可以新裝**——新造實心伸出物須**正式批圖（BO §14）**。\n• **拆除**：除非係極細、唔涉主體結構／懸臂板改動嘅局部非結構附屬物（須核對最新 Cap. 123N 附表 1 項目），否則大型實心伸出物拆除亦須正式批圖或按屋宇署命令處理。"
      },
      {
        code: "SF(S/E)",
        en: "Shop front extension projecting more than 300mm from external wall",
        zh: "地舖門面外推伸出外牆 > 300 mm",
        tags: ["minor"],
        exempted: "**一般唔可以豁免**。已經伸出外牆 **> 300 mm**（甚至侵佔行人路或公用部分），超出地舖小型飾面／構件豁免範圍，屬違例擴建。",
        minor: "**新裝／保留外推 > 300 mm**：一般**唔可以**靠小型工程將侵佔街道／公用部分嘅外推變成合法，須正式批圖及符合地契／規劃規例（Cap. 123F）。\n• **拆走還原**：如屬非結構性門面鐵架／飾板，符合條件可按小型工程拆除或還原原批舖面（具體項目編號須核對最新 Cap. 123N 附表 1）。"
      },
      {
        code: "SF(B/H)",
        en: "Bulkhead of lightweight shop front decoration projecting more than 600mm from external wall",
        zh: "地舖輕質裝飾假天花／燈箱圍板（伸出外牆 > 600 mm）",
        tags: ["minor"],
        exempted: "**唔可以豁免**。已伸出外牆 **> 600 mm**，超出輕質舖面裝飾或細型簷篷／招牌嘅豁免尺寸上限（例如 Cap. 123N 附表 2 細招牌伸出 ≤ 150 mm、非混凝土簷篷伸出 ≤ 500 mm）。",
        minor: "**符合條件可行小型工程**：\n• 如果性質屬招牌／飾板並符合展示面積、距離地面高度、唔阻逃生及唔加重懸臂板荷載等上限，新裝或拆除可對照 **Cap. 123N 附表 1** 第 II／III 級招牌或外牆伸出物項目（例如拆 ≤ 20 m² 靠牆招牌／伸出招牌見附表 1 2.24–2.26；具體項目編號須核對最新附表 1）。"
      },
      {
        code: "PC(e)",
        en: "Corrugated metal sheet canopy projecting more than 500mm from external wall",
        zh: "波紋鐵皮／金屬簷篷（伸出外牆 > 500 mm）",
        tags: ["minor"],
        exempted: "**唔可以豁免**。Cap. 123N 附表 2 指定豁免工程嘅非混凝土簷篷硬上限係：**伸出外牆 ≤ 500 mm**（兼最高點離地面／屋頂 ≤ 3 m、唔伸出街道或公用部分、唔加重懸臂板荷載）。超過 **500 mm** 就唔再豁免！",
        minor: "**符合條件可行小型工程**：\n• 非混凝土輕質簷篷若伸出外牆 **> 500 mm**（但仍喺 Cap. 123N 附表 1 指定伸出／面積／高度上限內，且唔加重懸臂板荷載），**新裝或拆除**一般可行小型工程（第 II／III 級對應項目，具體尺寸上限須核對最新附表 1）。超出小型工程上限就要正式批圖。"
      },
      {
        code: "PC(a)",
        en: "Abandoned or dilapidated corrugated metal sheet canopy",
        zh: "棄置或破爛嘅鐵皮／金屬簷篷",
        tags: ["exempt", "minor"],
        exempted: "**「保留」冇得豁免**。\n• **「拆走」**：只有當該非混凝土簷篷伸出 ≤ 500 mm、離地／屋頂 ≤ 3 m、唔喺街道／公用部分上方且唔涉結構，先有機會屬 Cap. 123N 附表 2 豁免；否則須按小型工程拆除。",
        minor: "**拆走（最常見）**：大多數非混凝土鐵皮簷篷嘅拆除，符合尺寸／非懸臂／非結構條件即可按 **Cap. 123N 附表 1** 小型工程簡化規定委任合資格承建商安全拆除（具體項目編號須核對最新附表 1）。"
      },
      {
        code: "PC(r)",
        en: "Retractable canopy projecting more than 2000mm from external wall",
        zh: "伸縮活動簷篷（伸出外牆 > 2000 mm）",
        tags: ["minor"],
        exempted: "**唔可以豁免**。伸出外牆 **> 2000 mm（2 米）**，遠超 Cap. 123N 附表 2 非混凝土簷篷 ≤ 500 mm 豁免上限，亦可能影響消防救火車高度及街道安全。",
        minor: "**新裝伸出 > 2000 mm**：通常**超出**小型工程可接受尺寸上限，須正式批圖（或改裝至符合上限；具體上限須核對最新 Cap. 123N 附表 1）。\n• **拆走舊伸縮篷**：如屬輕質非結構、唔涉主體結構改動，一般可按小型工程拆除項目處理（須核對最新附表 1）。"
      },
      {
        code: "PC(s)",
        en: "Canopies of solid construction",
        zh: "實心構造簷篷（如石屎簷篷）",
        tags: ["approval"],
        exempted: "**絕對唔可以豁免**。Cap. 123N 附表 2 明確規定指定豁免簷篷**不得以混凝土建造**；實心石屎簷篷自重同抗彎風險高，唔屬 BO §41(3) 豁免。",
        minor: "**新裝／加建**：必須**正式批圖（BO §14）**，唔可以行小型工程。\n• **拆除**：除非係極細、唔涉主體結構及唔影響其他構件之局部工程（須核對最新 Cap. 123N 附表 1），否則實心石屎簷篷拆除須正式批圖或按屋宇署命令由 AP／RSE 統籌。"
      },
      {
        code: "DR",
        en: "Dilapidated drying rack",
        zh: "破爛嘅外牆晾衣架",
        tags: ["exempt", "minor"],
        exempted: "**「保留」冇得豁免**（破爛隨時墜街）。\n• **新裝／替換**細型晾衣架如完全符合 Cap. 123N 附表 2 指定豁免條件（唔加重懸臂板荷載、唔改動結構、唔伸出街道／公用部分及符合尺寸上限）先有機會豁免；具體尺寸須核對最新附表 2。",
        minor: "**拆走（官方明文編號）**：拆除任何由建築物外牆伸出嘅晾衣架，可按 **Cap. 123N 附表 1 第 3.30 項**（第 III 級小型工程）處理！\n• **新裝／更換／鞏固**：如超出豁免尺寸，可按小型工程對應項目處理（具體項目編號須核對最新附表 1）。"
      },
      {
        code: "FR",
        en: "Flower rack",
        zh: "外牆花架／花盤架",
        tags: ["exempt", "minor"],
        exempted: "視乎尺寸、位置同重量：如果屬極細型、唔加重懸臂板荷載、唔改動結構及**唔伸出街道或公用部分**並符合 Cap. 123N 附表 2 所有條件，先有機會屬指定豁免工程（具體尺寸上限須核對最新附表 2）。大花架／鐵籠花架**唔可以豁免**。",
        minor: "**拆走／新裝／鞏固**：超出豁免條件嘅外牆花架，如符合 **Cap. 123N 附表 1** 尺寸及非關鍵結構要求，可行小型工程簡化規定（如涉《建築物條例》§39C／小型環保及適意設施檢核計劃，須另核最新指引）；大型鐵籠花架則須拆除。"
      },
      {
        code: "MF",
        en: "Abandoned or dilapidated metal frame",
        zh: "棄置或破爛嘅外牆金屬支架",
        tags: ["exempt", "minor"],
        exempted: "**「保留」冇得豁免**。\n• **拆走**：只有極細、唔喺街道／公用部分上方、唔涉結構改動且完全符合 Cap. 123N 附表 2 項目先有機會豁免；一般外牆棄置大鐵架唔屬豁免。",
        minor: "**拆走**：多數外牆非結構棄置金屬支架嘅拆除，可對照 **Cap. 123N 附表 1** 第 II／III 級相應小型工程拆除項目（如屬冷氣機架、招牌架或附屬支撐架；具體編號須核對最新附表 1）。"
      },
      {
        code: "MC",
        en: "Metal cage",
        zh: "外牆鐵籠／大型花籠",
        tags: ["approval"],
        exempted: "**一般唔可以豁免**。香港常見嘅大型外推鐵籠／花籠（尤其伸出街道／公用部分、超出尺寸或被加擺重物）屬屋宇署重點清拆對象，唔符合 BO §41(3) 或指定豁免條件。",
        minor: "**新裝／保留**：一般**唔可以**藉小型工程合法化。\n• **拆走**：如屬輕質非結構鐵架、唔涉主體結構改動，部分個案可按 **Cap. 123N 附表 1** 相應小型工程拆除項處理（須視乎實際尺寸、位置及是否連住其他 UBW，具體項目編號須核對最新附表 1）。"
      },
      {
        code: "FRS",
        en: "Flat roof structure",
        zh: "平台僭建物（如平台玻璃屋／鐵皮屋）",
        tags: ["approval"],
        exempted: "**唔可以豁免**。只要係有蓋圍封構築物、加重平台荷載（尤其平台本身屬懸臂／轉移結構）或影響逃生／防火分隔，就唔符合 BO §41(3) 或 Cap. 123N 附表 2 指定豁免條件（附表 2 細型非圍封／小型設施有嚴格上限，唔包平台屋）。",
        minor: "**新裝／保留**：一般**唔可以**行小型工程，須**正式批圖（BO §14）**（並受地積比率／上蓋面積限制）。\n• **拆走**：細小、非結構、唔位於懸臂板之輕質搭建物拆除，部分可對照 Cap. 123N 附表 1；大型或石屎平台屋拆除則須正式批圖或按屋宇署命令處理。"
      },
      {
        code: "YS",
        en: "Yard structure",
        zh: "庭院／後巷／天井僭建物",
        tags: ["approval"],
        exempted: "**一般唔可以豁免**。庭院／天井／後巷搭建物成日阻礙逃生通道、通風採光、消防救援或排水沙井維修，唔符合 BO §41(3)「唔涉結構及不違規」要求。",
        minor: "**新裝／保留**：一般**唔可以**行小型工程（須正式批圖，且多違反規劃／消防規定）。\n• **拆走**：細小、非結構性搭建物拆除，可視乎尺寸同位置核對是否符合 **Cap. 123N 附表 1** 相關拆除項目。"
      },
      {
        code: "RTS",
        en: "Roof top structure",
        zh: "天台僭建物（天台屋／鐵皮屋／玻璃屋）",
        tags: ["approval"],
        exempted: "**唔可以豁免**。天台屋涉及增加屋頂荷載、影響逃生往天台／避火區及防火分隔，屬屋宇署高優執法目標，唔屬 BO §41(3) 或 Cap. 123N 附表 2 豁免。",
        minor: "**新裝／保留**：**唔可以**行小型工程，須正式批圖（且多受地積比率及消防條例限制）。\n• **拆走**：如屬大型或石屎天台屋，拆除須正式批圖或按屋宇署命令由 AP／RSE 統籌；只有極細、唔涉主體結構嘅輕質附屬物拆除先有機會核對 Cap. 123N 附表 1。"
      },
      {
        code: "UU",
        en: "UBW fixed on another UBW, or 2-storey UBW",
        zh: "「僭建上再僭建」或兩層高僭建物",
        tags: ["approval"],
        exempted: "**絕對唔可以豁免**。兩層高僭建或「僭建加僭建」屬於結構極高危（底部承托本身都冇經批准計算），遠離任何豁免門檻。",
        minor: "**絕對唔可以新裝或保留**；連拆除亦因牽涉雙重非法結構穩定性風險，必須由屋宇署／註冊專業人士（AP／RSE）評估按正式圖則或清拆令安全拆除，**一般唔可以**隨便當小型工程處理。"
      },
      {
        code: "UA",
        en: "Unauthorised alteration of structural elements",
        zh: "違例改動結構構件（如拆主力牆／開樓板窿／加鋼樑）",
        tags: ["approval"],
        exempted: "**絕對唔可以豁免**。BO §41(3) 豁免工程最硬一條紅線就係**「不得涉及建築物結構」**！拆主力牆、剪力牆、樑、柱、樓板均直接違法。",
        minor: "**大多數唔可以**——拆主力牆、改主樑柱、改預應力構件或影響懸臂板，必須**正式批圖（BO §14）**。\n• **極少數例外**：Cap. 123N 附表 1 只容許個別嚴格限定範圍嘅細微修補／復原（如已驗證非關鍵樓板／樑之原樣修補 2.17、細小開洞復原 1.35 等；具體條件須核對最新附表 1）。"
      },
      {
        code: "CSB",
        en: "Structures on or attached to approved cantilevered slab balconies",
        zh: "喺原批懸臂石屎露台上搭建／加掛構築物（如封露台、加厚地台）",
        tags: ["approval"],
        exempted: "**唔可以豁免**。懸臂露台對額外荷載極度敏感！記住 Cap. 123N 附表 2 同附表 1 幾乎所有項目都寫明**「不得導致對任何懸臂式平板造成額外荷載」**——只要加到重，就即刻喪失豁免資格！",
        minor: "**新裝／封窗砌牆／倒高地台**：因為會增加懸臂板荷載，**唔可以**用小型工程合法化。\n• **拆走卸載**：拆走露台上違例圍封或輕質搭建物時，如唔改動原懸臂結構，可視乎構築物類別核對是否符合 **Cap. 123N 附表 1** 相關拆除項目（大型或涉及受力構件須由 AP／RSE 評估）。"
      },
      {
        code: "AW",
        en: "Unauthorised alteration of external walls or parapets",
        zh: "違例改動外牆或護牆（如拆低護牆、外牆開大洞）",
        tags: ["minor", "approval"],
        exempted: "**一般唔可以豁免**。改動外牆或拆改護牆直接影響防墮安全、結構承重及外牆耐火分隔（B(P)R／B(C)R）。",
        minor: "**多數須正式批圖（BO §14）**（特別係承重外牆、RC 護牆或影響防墮高度）。\n• **少數非結構例外**：如屬原樣修補／更換非外牆 RC 之護欄（見附表 1 如 3.3 等，須唔加重懸臂板及高差上限內），先可行小型工程（具體項目編號須核對最新附表 1）。"
      },
      {
        code: "DF",
        en: "Removal or alteration of provisions for barrier free access",
        zh: "違例拆除或改動殘疾人士無障礙設施（如拆走輪椅斜道）",
        tags: ["approval"],
        exempted: "**絕對唔可以豁免**。無障礙設施（斜道、觸覺引路帶、暢通易達洗手間、扶手）屬《建築物（規劃）規例》（Cap. 123F）第 72 條法定必須配置，私自拆改屬違法。",
        minor: "**拆走原有法定無障礙設施**：**唔可以**靠小型工程合法化，通常須復原或正式批圖（BO §14）。\n• **加建／改善**：若係配合提升無障礙通道（例如裝樓梯升降機／小型斜道），部分細項可核對 **Cap. 123N 附表 1** 是否適用（如 1.34 拆樓梯升降機／升降台；具體新增項須核對最新附表 1）。"
      },
      {
        code: "O",
        en: "Others (please specified)",
        zh: "其他（須列明具體項目，如截圖例子：預製屋 Prefabricated Structure）",
        tags: ["exempt", "minor", "approval"],
        exempted: "視乎實際寫明係咩：\n• 如果係截圖例子 **Prefabricated Structure（預製構築物）**，只要屬固定圍封建築物、放於天台（R/F）或平台、影響逃生或增加荷載，**唔可以豁免**；\n• 若只係細小唔涉結構、唔違反消防／排水規例嘅室內或細件設施，先逐項對照 BO §41(3) 同 Cap. 123N 附表 2。",
        minor: "視乎實際項目而定：\n• **預製屋／大型移動組合屋**：一般**唔可以**行小型工程，須正式批圖或清拆；\n• 若屬 **Cap. 123N 附表 1** 列明嘅 7 大類小型工程（改動加建／修葺／招牌／排水／適意設施／飾面／拆卸），先可行簡化規定（落手前必查最新附表 1 條文）。"
      }
    ]
  };
})();
