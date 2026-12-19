// Master registry for all 14 active Cap. 123 subsidiary regulations and bidirectional BO cross-links.
const regModules = globalThis.regModules = globalThis.regModules || {};
const regProvisionDiagramMap = globalThis.regProvisionDiagramMap = globalThis.regProvisionDiagramMap || {};

const subsidiaryRegulations = [
  {
    id: "cap123a",
    cap: "Cap. 123A",
    code: "123A",
    zhTitle: "《建築物（管理）規例》",
    enTitle: "Building (Administration) Regulations",
    category: "行政程序與監管",
    status: "ready",
    priority: "SE 核心必考",
    version: "2024-06-30",
    localPdf: "docs/regulations/Cap-123A.pdf",
    hkelUrl: "https://www.elegislation.gov.hk/hk/cap123A",
    summary: "講晒專業人士同承建商點考牌入冊、入則交咩圖同邊個簽名、BA1–BA24 表格、60／30／28 日批核時限、開工前 7 日同完工 7/14 日接力鏈、地盤監工同屋宇署收費。",
    whySE: "BD 結構工程師每日審圖（BA5／BA6）、批開工紙（BA8／BA8A）、核對邊個有權簽圖（Reg. 12 簡易結構五關 vs RSE／RGE），以至處理完工入伙（BA12／BA13／BA14）同換人自動停工（Reg. 22）都要用，正正串連晒成個建築週期嘅 BA 表格同責任。",
    boLinks: ["§3", "§4", "§8B", "§9", "§14", "§14A", "§15", "§16", "§17", "§19", "§20", "§21", "§22", "§25", "§36G", "§38", "§39A", "Schedule 5"],
    keyTopics: [
      "Part 1–2：AP／RSE／RGE／RI 入冊資格同面試、承建商申請同利益書面披露（Reg. 1–5A）",
      "Part 3：建築／街道／拆卸訂明圖則、Reg. 12 簽圖權責（10m/6m 簡易結構五關）、比例同著色（Reg. 6–15）",
      "Part 3：A&A BA6 穩定性證明、開工前 7 日 BA10、離任自動停工（Reg. 22–24）、完工 7/14 日接力同供水證（Reg. 18–28）",
      "Part 4：60／30 日批圖視為批准、28 日視為開工同意、施工改圖同停工復工批註（Reg. 29–34）",
      "Part 5–7：AP/RSE/RGE 定期監督、承建商持續監督同留紀錄 12 個月、收費表同小型工程分界（Reg. 35–48）"
    ],
    keyForms: [
      ["BA1 / BA1A / BA1B", "專業人士（AP／RSE／RGE／RI）入冊、5 年續期及 2 年內復名", "professionals"],
      ["BA2 / BA2A–C / BA27 / BA24", "承建商（RGBC／RSC）註冊、紙本報刪代表 BA27，及全部專業人士／承建商 14 日改地址 BA24", "contractors"],
      ["BA4 / BA21", "委任 AP／RSE／RGE，同埋病假／離港 7 日內提名暫代", "works"],
      ["BA5 / BA6 / BA8 / BA8A / BA9", "批圖＋合規證明、A&A 穩定性證明、開工同意（BA8A 限建築）同停工復工", "works"],
      ["BA10 / BA11 / BA7", "開工前承建商承諾（ESH 可依 ADM-17 縮至 1 日）、卸任核證及緊急 48 小時接手", "works"],
      ["BA12 / BA13 / BA14 / BA14A–C", "TOP、OP、非新樓（街道僅限 BA14）同拆樓完工證明鏈", "works"],
      ["BA15 / SP / SPA / BA20 / Form A–C", "改用途附 1:500 區劃圖及監工計劃書 TCP 申報", "works"]
    ],
    relatedPnap: [
      "PNAP APP-7（註冊）",
      "PNAP APP-13（完工及 OP）",
      "PNAP APP-18（地基及樁基）",
      "PNAP APP-25（岩土評估）",
      "PNAP APP-56（RGE 範圍）",
      "PNAP APP-57（ELS 圖則）",
      "PNAP APP-60（指明表格）",
      "PNAP APP-97（開工同意）",
      "PNAP APP-141（AP/RSE/RGE 分工）",
      "PNAP ADM-17（電子呈交）",
      "PNAP ADM-19（精簡批圖）"
    ]
  },
  {
    id: "cap123c",
    cap: "Cap. 123C",
    code: "123C",
    zhTitle: "《建築物（拆卸工程）規例》",
    enTitle: "Building (Demolition Works) Regulations",
    category: "施工、拆卸與建造",
    status: "planned",
    priority: "結構施工常考",
    version: "現行版本（請核對 eLegislation）",
    hkelUrl: "https://www.elegislation.gov.hk/hk/cap123C",
    summary: "規管拆卸建築物前及施工期間嘅預防措施、臨時支撐、棚架圍板、碎石清運、鄰近建築物及行人安全保護，與 Cap. 123A 第 8(3)–(4) 條拆卸圖則及 BA14A 完工核證緊密相連。",
    whySE: "舊樓拆卸常涉高風險結構失穩、影響相鄰樓宇地基或擋土牆；SE 審批拆卸圖則、穩定性報告及處理 §24/§26 拆卸工程必須確保符合安全護欄、支撐同工序。",
    boLinks: ["§4", "§9", "§14", "§16", "§18", "§24", "§26", "§38"],
    keyTopics: [
      "拆卸前預防措施：圍板、有蓋行人道、斜柵（Catch Fans）及防塵網",
      "臨時支撐（Shoring）、逐層拆樓次序及防止結構局部或整體倒塌",
      "拆卸期間保護毗連樓宇、公用設施、地面及地底公用服務",
      "與 Cap. 123A Reg. 8(3)–(4) 拆卸圖則、Reg. 25(4) 完工安全核證及 Reg. 31(2) 機械操作員資料銜接"
    ],
    keyForms: [
      ["BA5 / BA8 / BA10", "拆卸圖則批准、開工同意（連機械操作員資料）及開工通知", "works"],
      ["BA14A / BA14B", "拆卸工程完工證明（一般程序及精簡程序）", "works"],
      ["BA19 / BA20", "圍板／有蓋行人道許可證及拆卸工程 TCP 委任通知", "works"]
    ],
    relatedPnap: ["Code of Practice for Demolition of Buildings 2004", "PNAP APP-21（拆卸措施）", "PNAP APP-52（拆卸機械操作員）"]
  },
  {
    id: "cap123f",
    cap: "Cap. 123F",
    code: "123F",
    zhTitle: "《建築物（規劃）規例》",
    enTitle: "Building (Planning) Regulations",
    category: "規劃與設計標準",
    status: "planned",
    priority: "審圖核心",
    version: "2026-09-17",
    localPdf: "docs/regulations/Cap-123F.pdf",
    hkelUrl: "https://www.elegislation.gov.hk/hk/cap123F",
    summary: "訂明地盤分類（Class A/B/C）、地積比率（PR）與上蓋面積（SC）、街道伸出物、採光通風、空地、樓梯及緊急車輛通道（EVA）與防護欄障（Protective Barriers）等核心建築規劃要求。",
    whySE: "雖然建築設計主要由 AP 主導，但欄障高度及設計規定（Reg. 3A–3C／PNAP APP-110）、樓宇對鄰街或結構外伸構件限制、EVA 消防車道負荷，以及地盤範圍如何影響新樓／A&A 分界（Cap. 123A Reg. 8(1)(h)/(m)），均直接牽涉 SE 審圖及安全把關。",
    boLinks: ["§2", "§14", "§16", "§29A", "§31", "§38", "§41", "§42"],
    keyTopics: [
      "Part II：建築物對街道之關係、露台／簷篷伸出物及街道界線限制",
      "Part III：地盤分類、上蓋面積（SC）、地積比率（PR）與空地規定（Reg. 19–28）",
      "防護欄障（Protective Barriers，配 APP-110）及無障礙通道設施（Reg. 72）",
      "緊急車輛通道（EVA，Reg. 41D，對應 BO §29A）及走火樓梯走廊規定"
    ],
    keyForms: [
      ["BA5", "總建築圖則（GBP）連同 Reg. 8(1)(h) 面積及高度圖解表", "works"],
      ["BA16", "根據 BO §42 申請變通或豁免規劃規例規定（不可豁免 BO §14）", "works"]
    ],
    relatedPnap: ["PNAP APP-110（防護欄障）", "PNAP APP-124（地盤分類之街道）", "PNAP APP-132（地盤面積與地積比）", "CoP for Fire Safety in Buildings 2011"]
  },
  {
    id: "cap123g",
    cap: "Cap. 123G",
    code: "123G",
    zhTitle: "《建築物（私家街道及通路）規例》",
    enTitle: "Building (Private Streets and Access Roads) Regulations",
    category: "規劃與設計標準",
    status: "planned",
    priority: "執法／街道",
    version: "現行版本（請核對 eLegislation）",
    hkelUrl: "https://www.elegislation.gov.hk/hk/cap123G",
    summary: "訂明私家街道同屋苑通路嘅闊度、行人路設置、斜度、轉彎半徑、路面構造、路邊排水及照明標準，對應 BO §29 及 Cap. 123A Reg. 9／Reg. 26。",
    whySE: "審核新發展項目街道工程（Street Works）、區分純 EVA 車路與私家街道（ADF 討論常見題），以及處理 §21(6)(b) 未做好配套街道工程可拒發 OP 或 §29 臨街業主追費時必須分清。",
    boLinks: ["§2", "§14", "§16", "§21", "§29", "§29A", "§30", "§38"],
    keyTopics: [
      "私家街道（Private Street）與通路（Access Road）闊度及行人路（Reg. 4）要求",
      "行車路面斜度、迴轉空間、載重構造及雨水排放安排",
      "與 BO §21(6)(b) 入伙前須完成街道工程及 §29 臨街業主保養／分攤費連動"
    ],
    keyForms: [
      ["BA5 / BA8 / BA10 / BA14", "街道工程圖則批准、開工同意、承建商開工及完工證明（Cap. 123A Reg. 9 & 26）", "works"]
    ],
    relatedPnap: ["PNAP APP-124（指明街道）", "Cap. 123A Reg. 9（街道訂明圖則）", "Cap. 123A Reg. 26（街道完工證明）"]
  },
  {
    id: "cap123h",
    cap: "Cap. 123H",
    code: "123H",
    zhTitle: "《建築物（垃圾及物料回收房及垃圾槽）規例》",
    enTitle: "Building (Refuse Storage and Material Recovery Chambers and Refuse Chutes) Regulations",
    category: "機電、衞生與環保",
    status: "planned",
    priority: "基礎認識",
    version: "現行版本（請核對 eLegislation）",
    hkelUrl: "https://www.elegislation.gov.hk/hk/cap123H",
    summary: "規管新建或指定建築物內垃圾及物料回收房（RSMRC）與垃圾槽嘅設置標準、面積容量、通風排水、耐火結構及垃圾車通道要求。",
    whySE: "審批大廈樓面設計及結構開孔（垃圾槽貫穿各層樓板涉防火分隔與結構開洞）、垃圾車進入結構樓板荷載及地下室頂板負荷時須了解其規範。",
    boLinks: ["§14", "§16", "§38", "§42"],
    keyTopics: [
      "垃圾及物料回收房（RSMRC）面積、淨高、水電及地面排水規定",
      "垃圾槽（Refuse Chutes）物料、尺寸、防火隔室及清潔通風要求",
      "垃圾車進出通道與上落貨區淨高及樓面荷載配合"
    ],
    keyForms: [
      ["BA5 / BA16", "總建築圖則顯示 RSMRC 配置，或特殊情況申請變通", "works"]
    ],
    relatedPnap: ["PNAP APP-35（垃圾房與回收設施）", "CoP for Fire Safety in Buildings 2011"]
  },
  {
    id: "cap123i",
    cap: "Cap. 123I",
    code: "123I",
    zhTitle: "《建築物（衞生設備標準、水管裝置、排水工程及廁所）規例》",
    enTitle: "Building (Standards of Sanitary Fitments, Plumbing, Drainage Works and Latrines) Regulations",
    category: "機電、衞生與環保",
    status: "planned",
    priority: "排水／滲水常考",
    version: "2020-04-23",
    localPdf: "docs/regulations/Cap-123I.pdf",
    hkelUrl: "https://www.elegislation.gov.hk/hk/cap123I",
    summary: "規定各類樓宇應設便溺污水設備與廢水設備（Soil & Waste Fitments）數量、永久供水接駁（Reg. 10A）、地面與地下排水渠物料斜度、隔氣彎管（Traps）、通風管及竣工排水測試。",
    whySE: "直接對應 BO §28 排水令、§27C 斜坡漏水喉管、滲水調查（APP-105）、地底深層開渠或改渠（>3m 非小型工程）、以及 Cap. 123A Reg. 8(1)(e)/(k) 與 Reg. 25A 入伙供水證明。",
    boLinks: ["§2", "§14", "§16", "§21", "§27C", "§28", "§38", "§41"],
    keyTopics: [
      "Part II：按樓宇用途及實用樓面面積（UFA）計算廁所、洗手盆等衞生設備數量",
      "Reg. 10A：永久供水接駁及水務監督／AP 證明（銜接 Cap. 123A Reg. 25A）",
      "排水渠與污水渠設計、物料、斜度、沙井（Manholes）、隔氣彎管及通風管（Vent Pipes）",
      "Reg. 73：竣工水壓／煙霧等排水測試（銜接 Cap. 123A Reg. 42 第 9 項額外檢查收費）"
    ],
    keyForms: [
      ["BA5 / BA8 / BA14", "排水工程批圖（Cap. 123A Reg. 8(1)(e)）、開工及完工", "works"],
      ["BA13 ＋ 供水證明", "新樓入伙前按 Reg. 10A 及 Cap. 123A Reg. 25A 呈交供水證明", "works"]
    ],
    relatedPnap: ["PNAP APP-105（滲水問題）", "PNAP APP-93（排水測試及規定）", "Cap. 123A Reg. 25A（供水證明書）"]
  },
  {
    id: "cap123j",
    cap: "Cap. 123J",
    code: "123J",
    zhTitle: "《建築物（通風系統）規例》",
    enTitle: "Building (Ventilating Systems) Regulations",
    category: "機電、衞生與環保",
    status: "planned",
    priority: "消防／機電",
    version: "現行版本（請核對 eLegislation）",
    hkelUrl: "https://www.elegislation.gov.hk/hk/cap123J",
    summary: "規管建築物內機械通風系統嘅安裝、防火閘（Fire Dampers）穿越耐火隔牆或樓板時之安全要求、風管物料及定期檢查保養。",
    whySE: "通風風管貫穿結構樓板或防火間牆時會形成開孔（貫穿物），涉及防火封堵（Firestopping）及局部結構加固，並同強制驗樓消防安全構件相連。",
    boLinks: ["§2", "§14", "§16", "§30B", "§38"],
    keyTopics: [
      "機械通風系統適用範圍及引入新鮮空氣／排氣口位置要求",
      "風管穿越防火牆或樓板須裝設防火閘（Fire Dampers）及耐火包覆",
      "承建商註冊資格與年度檢查核證規定"
    ],
    keyForms: [
      ["專業註冊承辦商證書 / BA5", "涉及樓宇結構開孔或消防分隔改動須入則或小型工程處理", "works"]
    ],
    relatedPnap: ["CoP for Fire Safety in Buildings 2011", "PNAP APP-13（完工檢查）"]
  },
  {
    id: "cap123k",
    cap: "Cap. 123K",
    code: "123K",
    zhTitle: "《建築物（貯油裝置）規例》",
    enTitle: "Building (Oil Storage Installations) Regulations",
    category: "機電、衞生與環保",
    status: "planned",
    priority: "專項設施",
    version: "現行版本（請核對 eLegislation）",
    hkelUrl: "https://www.elegislation.gov.hk/hk/cap123K",
    summary: "專管容量達 110,000 升或以上地面貯油缸／油庫構築物（BO §2(1) 定義為建築物）嘅牌照發給、續期、防火防漏圍堰（Bund Walls）及結構安全測試。",
    whySE: "大容量油缸屬無計算總樓面面積嘅特別建築構築物（Cap. 123A Reg. 42 Item 7A(a)(iii) 亦有對應），大型鋼油缸基礎沉降、防漏圍堰擋水結構及定期檢驗偶有跨科審查。",
    boLinks: ["§2", "§14", "§16", "§38"],
    keyTopics: [
      "Oil Storage Installation 法定門檻（單缸或油缸組其中一缸容量 ≥ 110,000 升）",
      "貯油裝置發牌及續牌（BA23）與常設安全檢查規定",
      "防漏圍堰牆（Bund Wall）容量與結構抗液壓設計及基礎沉降監測"
    ],
    keyForms: [
      ["BA23", "申請批給或續期貯油裝置牌照（Cap. 123K）", "works"]
    ],
    relatedPnap: ["Cap. 123 §2(1) oil storage installation 定義", "Cap. 123A Reg. 42 Item 7A(a)(iii)"]
  },
  {
    id: "cap123l",
    cap: "Cap. 123L",
    code: "123L",
    zhTitle: "《建築物（上訴）規例》",
    enTitle: "Building (Appeal) Regulation",
    category: "驗樓、小型工程與上訴",
    status: "planned",
    priority: "執法／上訴",
    version: "2021-05-13",
    localPdf: "docs/regulations/Cap-123L.pdf",
    hkelUrl: "https://www.elegislation.gov.hk/hk/cap123L",
    summary: "訂明根據 BO Part 6（§44–§53D）向上訴審裁小組提出上訴嘅詳細程序：送交上訴通知（Form0007(E)）、詳情陳述書、屋宇署回應、初步聆訊（Preliminary Hearing）及全面聆訊規則。",
    whySE: "SE 發出 §24 拆改令、§26 危樓令、§26A 欠妥令或拒絕批圖／開工同意後，業主或 AP 若不服會啟動上訴程序，SE 須撰寫陳述書回應並於初步聆訊或正式聆訊作證。",
    boLinks: ["§38", "§43", "§44", "§45", "§46", "§47", "§48", "§49", "§50", "§51", "§52", "§53", "§53C", "§53D"],
    keyTopics: [
      "21 日內向審裁小組秘書送交上訴通知（Notice of Appeal）及送副本予建築事務監督",
      "上訴人提交詳情陳述書（Statement of Particulars）與監督提交回應（Representations）",
      "BO §49 初步聆訊（裁定有否充分理由開全面聆訊）及 §50–§51 全面聆訊與訟費命令"
    ],
    keyForms: [
      ["Form0007(E)", "根據《建築物條例》第 47 條發出之上訴通知（向審裁小組秘書遞交）", "other"]
    ],
    relatedPnap: ["BO Part 6（§43–§53D）", "上訴審裁小組（建築物）決定書資料庫"]
  },
  {
    id: "cap123m",
    cap: "Cap. 123M",
    code: "123M",
    zhTitle: "《建築物（能源效率）規例》",
    enTitle: "Building (Energy Efficiency) Regulation",
    category: "機電、衞生與環保",
    status: "planned",
    priority: "基礎認識",
    version: "現行版本（請核對 eLegislation）",
    hkelUrl: "https://www.elegislation.gov.hk/hk/cap123M",
    summary: "訂明商業建築物及旅館外殼總熱傳送值（OTTV）上限，控制外牆及屋頂太陽能得熱以提升建築能源效益。",
    whySE: "審批商廈外牆幕牆、遮陽鰭（Sun-shading Fins）或天台隔熱層設計時，外殼構件重量與接駁固定影響幕牆結構（APP-37）及屋頂荷載。",
    boLinks: ["§14", "§16", "§38", "§42"],
    keyTopics: [
      "商業大廈及旅館之建築物外殼總熱傳送值（OTTV）計算與標準",
      "外牆玻璃透光得熱係數及遮陽結構與幕牆設計配合",
      "《建築物能源效益條例》（Cap. 610）與本規例分工"
    ],
    keyForms: [
      ["BA5 / OTTV 計算書", "商業／旅館項目隨總建築圖則呈交 OTTV 計算資料", "works"]
    ],
    relatedPnap: ["PNAP APP-67（總熱傳送值 OTTV）", "PNAP APP-37（幕牆及玻璃牆）"]
  },
  {
    id: "cap123n",
    cap: "Cap. 123N",
    code: "123N",
    zhTitle: "《建築物（小型工程）規例》",
    enTitle: "Building (Minor Works) Regulation",
    category: "驗樓、小型工程與上訴",
    status: "planned",
    priority: "SE 核心必考",
    version: "2022-03-31",
    localPdf: "docs/regulations/Cap-123N.pdf",
    hkelUrl: "https://www.elegislation.gov.hk/hk/cap123N",
    summary: "將小型工程分第 I、II、III 級（共百多項載於附表 1），訂明簡化規定（Simplified Requirements）、MW01–MW05 表格、訂明專業人士／RMWC 資格（如第 27 條 RI 頂替 AP）、指定豁免工程（附表 2）及第 39C 條舊設施檢核清單（附表 3）。",
    whySE: "Cap. 123A 第 48 條明文不適用於按簡化規定展開的小型工程——呢套工程全歸 Cap. 123N 管！面試極常問第 I/II/III 級分別、邊啲可豁免（Reg. 41(3B)）、邊啲可第 39C 條檢核，以及違規點解用 BO §24AA 而非 §24。",
    boLinks: ["§2", "§4A", "§4B", "§8A", "§9AA", "§14AA", "§24AA", "§39C", "§40", "§41", "Schedule 8"],
    keyTopics: [
      "附表 1：第 I 級（須委任 PBP＋PRC，MW01→MW02）、第 II 級（MW03→MW04）、第 III 級（MW05）工程清單",
      "註冊小型工程承建商（RMWC）公司及個人註冊資格（第 11 條）與獲授權簽署人（AS）",
      "第 27 條：強制驗樓第 I 級修葺由 RI 兼任 AP 職能；第 41(3B) 條指定豁免工程（附表 2）",
      "第 39C 條檢核（附表 3 第 2/3/4 部：家居舊設施、舊招牌及小型適意設施截數日與規格）"
    ],
    keyForms: [
      ["MW01–MW05", "第 I/II/III 級小型工程開工通知（≥7 日前）及完工證明（14 日內）", "minor"],
      ["MW06-1 / MW06-2 / MW06-3 / SC01–SC03", "家居設施、小型適意設施及舊招牌檢核表格", "minor"],
      ["MW07–MW10 / MW31", "小型工程專業人士及承建商更改、暫代及離任通知", "minor"]
    ],
    relatedPnap: ["PNAP APP-147（小型工程監管制度）", "TG-MWCS 2024（技術指引）", "Cap. 123A Reg. 48（排除適用）"]
  },
  {
    id: "cap123o",
    cap: "Cap. 123O",
    code: "123O",
    zhTitle: "《建築物（小型工程）（費用）規例》",
    enTitle: "Building (Minor Works) (Fees) Regulation",
    category: "驗樓、小型工程與上訴",
    status: "planned",
    priority: "收費對照",
    version: "現行版本（請核對 eLegislation）",
    hkelUrl: "https://www.elegislation.gov.hk/hk/cap123O",
    summary: "專責訂明註冊小型工程承建商（RMWC）公司及個人之首次註冊、註冊續期、恢復名冊及加添工程級別／類型／獲授權簽署人（AS）等法定收費表。",
    whySE: "與 Cap. 123A 第 42 條收費表（專管 AP/RSE/RGE/RI 與 RGBC/RSC）對應，釐清小型工程承建商所有註冊及續期收費各有獨立附屬規例。",
    boLinks: ["§8A", "§38"],
    keyTopics: [
      "公司註冊小型工程承建商（Class I / II / III）申請、入冊、續期及復名收費",
      "個人註冊小型工程承建商（第 III 級指定項目）申請、續期及復名收費",
      "增設獲授權簽署人（AS）或加添工程級別／類型申請費"
    ],
    keyForms: [
      ["RMWC 註冊表格", "公司及個人小型工程承建商註冊、續期及加項目申請表", "contractors"]
    ],
    relatedPnap: ["Cap. 123N《建築物（小型工程）規例》", "PNRC 69（RMWC 註冊指引）"]
  },
  {
    id: "cap123p",
    cap: "Cap. 123P",
    code: "123P",
    zhTitle: "《建築物（檢驗及修葺）規例》",
    enTitle: "Building (Inspection and Repair) Regulation",
    category: "驗樓、小型工程與上訴",
    status: "planned",
    priority: "MBIS/MWIS 核心",
    version: "2022-03-31",
    localPdf: "docs/regulations/Cap-123P.pdf",
    hkelUrl: "https://www.elegislation.gov.hk/hk/cap123P",
    summary: "強制驗樓（MBIS）同強制驗窗（MWIS）嘅核心執行規例：詳細列明訂明檢驗五大範圍、詳細調查（Detailed Investigation）、RI 監督修葺與完工報告、以及公司 QP 須由獲授權簽署人（AS）作「訂明代表」親自驗窗（Reg. 10）。",
    whySE: "本站已有完整 MBIS/MWIS 專頁；Cap. 123P 專頁將把 BO §30A–§30F 同本規例逐條對齊，特別係第 10 條公司 QP 訂明代表（AS）規則同第 11–18 條檢驗／修葺標準。",
    boLinks: ["§2", "§30A", "§30B", "§30C", "§30D", "§30E", "§30F", "§38"],
    keyTopics: [
      "MBIS 訂明檢驗五大範疇（外牆、結構、消防安全、排水及指定 4 區 UBW 通報）",
      "RI 親自檢驗規定、詳細調查觸發門檻、檢驗報告（MBI3/3a）及完工報告（MBI4/PNBI 8）",
      "MWIS 訂明檢驗窗戶組件標準（窗框、窗扇、窗鉸、鉚釘、螺絲、玻璃）",
      "Reg. 10：公司 QP 之「訂明代表」即其註冊獲授權簽署人（AS），必須本人親自驗窗"
    ],
    keyForms: [
      ["MBI1–MBI5", "強制驗樓委任、暫代、檢驗證明（須修／毋須）、完工報告及換人通知", "buildings"],
      ["WI1 / WI2 / WI3", "強制驗窗委任及完工證明書（單一 QP 或分開兩位 QP）", "windows"]
    ],
    relatedPnap: ["CoP for MBIS and MWIS 2012 (2023 Edition)", "PNBI 1–10", "本站 #mbis / #mwis 專頁"]
  },
  {
    id: "cap123q",
    cap: "Cap. 123Q",
    code: "123Q",
    zhTitle: "《建築物（建造）規例》",
    enTitle: "Building (Construction) Regulation",
    category: "施工、拆卸與建造",
    status: "planned",
    priority: "SE 結構必考",
    version: "2021-06-24",
    localPdf: "docs/regulations/Cap-123Q.pdf",
    hkelUrl: "https://www.elegislation.gov.hk/hk/cap123Q",
    summary: "2021 年 2 月 1 日生效取代舊有 Cap. 123B！採取性能為本（Performance-based）法規架構，訂明材料、恆載外加及風荷載、抗火（FRC）、地基、挖掘與側向承托（ELS，第 14 條）、地盤平整（第 21 條）、擋土牆及外牆飾面（第 26 條）等核心結構技術標準。",
    whySE: "BD 結構工程師面試技術核心！Cap. 123A 第 8(1)(bb) 條地盤平整圖必須證明符合 Cap. 123Q 第 21 條、第 8(1)(bc) 條 ELS 圖必須證明符合 Cap. 123Q 第 14 條；審結構及地基圖則亦直接引用本規例配各項 CoP。",
    boLinks: ["§14", "§16", "§17", "§21", "§26", "§27A", "§38", "§42"],
    keyTopics: [
      "Part 2：建築物料測試及適用標準（配 PNAP APP-118）",
      "Part 3–4：荷載（恆載、外加荷載、風荷載及地震效應設計原則）與結構抗火（FRC）",
      "Part 5–6：基礎（Foundation）、挖掘與側向承托（ELS，§14）及地盤平整與斜坡（§21，直連 Cap. 123A Reg. 8）",
      "Part 7–8：外牆護牆（Curtain Wall / Cladding，§26）及防潮排水施工規定"
    ],
    keyForms: [
      ["BA5 / BA6 / BA8", "結構圖則、計算書（Cap. 123A Reg. 8(1)(d)/(i)）及 A&A 穩定性證明", "works"]
    ],
    relatedPnap: ["PNAP APP-53（Cap. 123Q 說明）", "PNAP APP-57（ELS 圖則）", "CoP Structural Use of Concrete 2013", "CoP Foundations 2017", "CoP Wind Effects 2019"]
  }
];

const subsidiaryRegulationMap = Object.fromEntries(subsidiaryRegulations.map(r => [r.id, r]));

const repealedRegulations = [
  {
    cap: "Cap. 123B",
    zhTitle: "《建築物（建造）規例》（已廢除）",
    enTitle: "Building (Construction) Regulations (Repealed)",
    replacedById: "cap123q",
    note: "2021 年 2 月 1 日起已由性能為本嘅 Cap. 123Q《建築物（建造）規例》（Building (Construction) Regulation）全面取代；閱讀 2021 年前舊案例或 PNAP 提及舊 Reg. 編號時要留意新舊對照（APP-53）。"
  },
  {
    cap: "Cap. 123D",
    zhTitle: "《建築物（自動梯）規例》（已廢除）",
    enTitle: "Building (Escalators) Regulations (Repealed)",
    replacedByText: "《升降機及自動梯條例》（Cap. 618）（由機電工程署 EMSD 規管）",
    note: "自動梯機電安全監管已移交 Cap. 618 由 EMSD 執行；惟自動梯井洞結構支撐、消防隔室及開孔仍須符合 BO／Cap. 123Q／Cap. 123F。"
  },
  {
    cap: "Cap. 123E",
    zhTitle: "《建築物（升降機）規例》（已廢除）",
    enTitle: "Building (Lifts) Regulations (Repealed)",
    replacedByText: "《升降機及自動梯條例》（Cap. 618）（由機電工程署 EMSD 規管）",
    note: "升降機安全監管已改歸 Cap. 618；惟新樓升降機槽未裝機前可按 BO §21(6)(c) 拒發入伙紙（OP），升降機槽結構牆及吊環仍屬 BO 結構圖則審查範圍。"
  }
];

// Bidirectional links surfaced inside BO provision dialogs ("相關附屬規例").
// Format: [target, label] where target is either "123A:rXX" (loaded provision dialog) or "cap123X" / "regs" (page route).
const boToRegLinks = {
  "§3": [
    ["123A:r3", "Cap. 123A 第 3 條（AP／RSE／RGE／RI 入冊資格同香港經驗）"],
    ["123A:r4", "Cap. 123A 第 4 條（交證明文件同委員會面試）"],
    ["123A:r42", "Cap. 123A 第 42 條（專業名冊申請同 5 年續期收費）"],
    ["123A:r45", "Cap. 123A 第 45 條（改寫字樓地址 14 日內交 BA24）"]
  ],
  "§4": [
    ["123A:r5", "Cap. 123A 第 5 條（兼任承建商／賣料／收佣要先書面講明）"],
    ["123A:r12", "Cap. 123A 第 12 條（簽圖分工同 10m/6m 簡易結構五關）"],
    ["123A:r19", "Cap. 123A 第 19 條（交圖後離任 7 日內通知 BD）"],
    ["123A:r22", "Cap. 123A 第 22 條（換人 7 日內報同自動停工）"],
    ["123A:r23", "Cap. 123A 第 23 條（交 BA4 委任、離任同 BA21 暫代）"],
    ["123A:r36", "Cap. 123A 第 36 條（AP 交蓋印已批圖同 SP 畀承建商）"],
    ["123A:r37", "Cap. 123A 第 37 條（定期監督同專業團隊 TCP 委任）"]
  ],
  "§4A": [["cap123n", "Cap. 123N《建築物（小型工程）規例》（PBP 委任級別）"]],
  "§4B": [["cap123n", "Cap. 123N《建築物（小型工程）規例》（PBP 簡化程序職責）"]],
  "§8": [["123A:r4A", "Cap. 123A 第 4A 條（承建商註冊委員會證明同面試）"]],
  "§8A": [
    ["cap123n", "Cap. 123N《建築物（小型工程）規例》（RMWC 名冊）"],
    ["cap123o", "Cap. 123O《建築物（小型工程）（費用）規例》"]
  ],
  "§8B": [
    ["123A:r4A", "Cap. 123A 第 4A 條（RGBC／RSC 入冊文件同 TD／AS 面試）"],
    ["123A:r42", "Cap. 123A 第 42 條（承建商入冊、續期、復名同加代表收費）"]
  ],
  "§8C": [["123A:r42", "Cap. 123A 第 42 條（承建商 3 年續期收費 $2,460）"]],
  "§8D": [["123A:r42", "Cap. 123A 第 42 條（承建商復名收費 $1,220 + $1,460）"]],
  "§9": [
    ["123A:r20", "Cap. 123A 第 20 條（開工前 ≥7 日交 BA10 同 TCP 資料）"],
    ["123A:r22", "Cap. 123A 第 22 條（承建商或 TCP 離任自動停工）"],
    ["123A:r24", "Cap. 123A 第 24 條（卸任承建商 7 日交 BA11 畀 AP）"],
    ["123A:r38", "Cap. 123A 第 38 條（AP 收到 BA11 後 7 日內轉交 BD）"],
    ["123A:r40", "Cap. 123A 第 40 條（地盤長擺已批圖同監工計劃書）"],
    ["123A:r41", "Cap. 123A 第 41 條（持續監督、TCP 同留紀錄 12 個月）"]
  ],
  "§9AA": [["cap123n", "Cap. 123N《建築物（小型工程）規例》（PRC 簡化程序）"]],
  "§14": [
    ["123A:r8", "Cap. 123A 第 8 條（建築同拆樓訂明圖則清單）"],
    ["123A:r12", "Cap. 123A 第 12 條（AP／RSE／RGE 簽圖同計算書責任）"],
    ["123A:r18", "Cap. 123A 第 18 條（A&A 交 BA6 穩定性證明）"],
    ["123A:r18A", "Cap. 123A 第 18A 條（BA5 畫圖合規證明）"],
    ["123A:r29", "Cap. 123A 第 29 條（用 BA5 申請批圖程序）"],
    ["123A:r30", "Cap. 123A 第 30 條（批圖同 60／30 日時限）"],
    ["123A:r31", "Cap. 123A 第 31 條（用 BA8／8A 申請開工同意）"],
    ["123A:r32", "Cap. 123A 第 32 條（批開工同意同 28 日時限）"],
    ["123A:r33", "Cap. 123A 第 33 條（已同意工程改圖加建）"],
    ["123A:r48", "Cap. 123A 第 48 條（唔適用簡化小型工程）"]
  ],
  "§14A": [
    ["123A:r20", "Cap. 123A 第 20(2)–(3) 條（開工前 ≥7 日報雙方 TCP）"],
    ["123A:r32", "Cap. 123A 第 32(3) 條（28 日視為同意受 §14A 限制）"],
    ["123A:r37", "Cap. 123A 第 37(3) 條（AP／RSE／RGE 委任 TCP）"],
    ["123A:r41", "Cap. 123A 第 41(2) 條（承建商委任 TCP）"]
  ],
  "§14AA": [
    ["cap123n", "Cap. 123N《建築物（小型工程）規例》（完整簡化制度）"],
    ["123A:r48", "Cap. 123A 第 48 條（明文排除 Cap. 123A 適用簡化小型工程）"]
  ],
  "§15": [
    ["123A:r30", "Cap. 123A 第 30(3)–(4) 條（批圖 60 日首次／大改；30 日重交）"],
    ["123A:r32", "Cap. 123A 第 32(3) 條（開工同意 28 日視為批出）"],
    ["123A:r33", "Cap. 123A 第 33(2) 條（已同意工程改圖加建 28 日）"]
  ],
  "§16": [
    ["123A:r8", "Cap. 123A 第 8 條（訂明建築／拆樓圖則同支持報告）"],
    ["123A:r9", "Cap. 123A 第 9 條（訂明街道圖則）"],
    ["123A:r29", "Cap. 123A 第 29(3) 條（欠料被拒後補交當作新申請）"],
    ["123A:r31", "Cap. 123A 第 31(2) 條（拆樓機械操作員詳情）"],
    ["cap123c", "Cap. 123C《建築物（拆卸工程）規例》"],
    ["cap123f", "Cap. 123F《建築物（規劃）規例》"],
    ["cap123q", "Cap. 123Q《建築物（建造）規例》"]
  ],
  "§17": [
    ["123A:r8", "Cap. 123A 第 8(1)(bb)/(bc)/(d) 條（地盤平整、ELS 同地基報告）"],
    ["123A:r37", "Cap. 123A 第 37 條（按條件定期監督）"],
    ["123A:r41", "Cap. 123A 第 41 條（按條件持續監督）"]
  ],
  "§19": [["123A:r28", "Cap. 123A 第 28 條（緊急搶險受聘 48 小時內交 BA7 確認）"]],
  "§20": [["123A:r34", "Cap. 123A 第 34 條（停工失效後交 BA9 恢復同意批註）"]],
  "§21": [
    ["123A:r25", "Cap. 123A 第 25 條（BA12/13/14/14A–C 完工 7/14 日接力）"],
    ["123A:r25A", "Cap. 123A 第 25A 條（新樓供水證明書同 10 日發證）"],
    ["123A:r26", "Cap. 123A 第 26 條（街道工程完工 7/14 日交 BA14）"],
    ["123A:r39", "Cap. 123A 第 39 條（違例或錯料要翻檢收 $2,420）"],
    ["123A:r46", "Cap. 123A 第 46 條（多次改圖後可索竣工新圖）"]
  ],
  "§22": [
    ["123A:r7", "Cap. 123A 第 7 條（指明表格要填清楚同簽妥名）"],
    ["123A:r40", "Cap. 123A 第 40 條（地盤長擺已批圖同 SP 隨時出示）"],
    ["123A:r41", "Cap. 123A 第 41(5) 條（BD 可隨時查閱承建商監工紀錄）"],
    ["123A:r43", "Cap. 123A 第 43 條（已廢除：改由 BO §22(4) 指明表格）"]
  ],
  "§24AA": [["cap123n", "Cap. 123N《建築物（小型工程）規例》（簡化規定定義）"]],
  "§25": [["123A:r47", "Cap. 123A 第 47 條（交 BA15 改用途通知要夾 1:500 區劃圖）"]],
  "§28": [["cap123i", "Cap. 123I《建築物（衞生設備標準、水管裝置、排水工程及廁所）規例》"]],
  "§29": [
    ["cap123g", "Cap. 123G《建築物（私家街道及通路）規例》"],
    ["123A:r9", "Cap. 123A 第 9 條（街道訂明圖則）"],
    ["123A:r26", "Cap. 123A 第 26 條（街道完工交 BA14）"]
  ],
  "§29A": [["cap123f", "Cap. 123F《建築物（規劃）規例》（EVA 規定 Reg. 41D）"]],
  "§30B": [["cap123p", "Cap. 123P《建築物（檢驗及修葺）規例》（MBIS 檢驗與修葺）"]],
  "§30C": [["cap123p", "Cap. 123P《建築物（檢驗及修葺）規例》（MWIS 驗窗規定）"]],
  "§30D": [
    ["cap123p", "Cap. 123P《建築物（檢驗及修葺）規例》（RI 檢驗職責）"],
    ["123A:r3", "Cap. 123A 第 3(4B)–(4E),(8)–(10) 條（RI 入冊資格）"],
    ["123A:r5A", "Cap. 123A 第 5A 條（RI 賣建材／收佣要先書面話畀客知）"],
    ["123A:r45", "Cap. 123A 第 45 條（RI 改地址 14 日內交 BA24）"]
  ],
  "§30E": [["cap123p", "Cap. 123P《建築物（檢驗及修葺）規例》（Reg. 10 公司 QP 訂明代表＝AS）"]],
  "§31": [
    ["123A:r8", "Cap. 123A 第 8(1)(j) 條（伸出街道構築物圖則）"],
    ["cap123f", "Cap. 123F《建築物（規劃）規例》（Part II 街道伸出物規定）"]
  ],
  "§36G": [["123A:r42", "Cap. 123A 第 42 條（第 10–12 項：查閱樓宇紀錄同核證副本收費）"]],
  "§38": [
    ["regs", "14 條附屬規例專頁總覽（Cap. 123A–123Q）"],
    ["cap123a", "Cap. 123A《建築物（管理）規例》（已上線完整專頁）"],
    ["cap123f", "Cap. 123F《建築物（規劃）規例》"],
    ["cap123n", "Cap. 123N《建築物（小型工程）規例》"],
    ["cap123p", "Cap. 123P《建築物（檢驗及修葺）規例》"],
    ["cap123q", "Cap. 123Q《建築物（建造）規例》"]
  ],
  "§39A": [
    ["123A:r20", "Cap. 123A 第 20(2)–(3) 條（開工前 ≥7 日報 TCP 資料）"],
    ["123A:r37", "Cap. 123A 第 37 條（AP／RSE／RGE 跟監工計劃書監督同委 TCP）"],
    ["123A:r40", "Cap. 123A 第 40 條（地盤長擺監工計劃書）"],
    ["123A:r41", "Cap. 123A 第 41 條（承建商跟 SP 持續監督同留紀錄 12 個月）"]
  ],
  "§39C": [["cap123n", "Cap. 123N《建築物（小型工程）規例》（附表 3 檢核項目及規格）"]],
  "§41": [
    ["cap123n", "Cap. 123N《建築物（小型工程）規例》（附表 2 指定豁免工程）"],
    ["cap123f", "Cap. 123F《建築物（規劃）規例》（街道伸出物規定）"]
  ],
  "§44": [["cap123l", "Cap. 123L《建築物（上訴）規例》（上訴程序及表格）"]],
  "§47": [["cap123l", "Cap. 123L《建築物（上訴）規例》（21 日送交上訴通知及陳述書）"]],
  "§48": [["cap123l", "Cap. 123L《建築物（上訴）規例》"]],
  "§49": [["cap123l", "Cap. 123L《建築物（上訴）規例》（初步聆訊程序）"]],
  "§50": [["cap123l", "Cap. 123L《建築物（上訴）規例》（聆訊及裁決程序）"]],
  "§51": [["cap123l", "Cap. 123L《建築物（上訴）規例》（訟費命令）"]],
  "Schedule 5": [
    ["123A:r8", "Cap. 123A 第 8(1)(bb)(vii)、(d)(ii)、(l) 條（附表所列地區圖則同 GI）"],
    ["123A:r11A", "Cap. 123A 第 11A 條（第 1 號地區基礎圖要連平整圖一齊交）"]
  ]
};
