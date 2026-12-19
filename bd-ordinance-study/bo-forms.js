// Match each submission to the provision that triggers it. Verify new entries against BD's current form list.
const boFormSources = {
  works: "https://www.bd.gov.hk/en/resources/forms/form_nbw.html",
  professionals: "https://www.bd.gov.hk/en/resources/forms/form_regp.html",
  contractors: "https://www.bd.gov.hk/en/resources/forms/form_regc.html",
  mwContractorsCo: "https://www.bd.gov.hk/en/resources/forms/form_regmwcc.html",
  mwContractorsInd: "https://www.bd.gov.hk/en/resources/forms/form_regmwci.html",
  minor: "https://www.bd.gov.hk/en/resources/forms/form_mw.html",
  buildings: "https://www.bd.gov.hk/en/resources/forms/form_mbis.html",
  windows: "https://www.bd.gov.hk/en/resources/forms/form_mwis.html",
  signboards: "https://www.bd.gov.hk/en/resources/forms/form_sc.html",
  other: "https://www.bd.gov.hk/en/resources/forms/form_other.html"
};

const boSubmissionForms = {
  "§3": {
    "(6)": [["BA1", "申請加入 AP、RSE、RGE 或 RI 名冊", "professionals"]],
    "(9C)(a)": [["BA1A", "申請續留喺名冊", "professionals"]],
    "(13)(a)": [["BA1B", "除名後申請恢復名冊登記", "professionals"]]
  },
  "§4": {
    "(1)": [["BA4", "通知屋宇署委任 AP、RSE 或 RGE", "works"]],
    "(2)": [["BA21", "原任 AP、RSE 或 RGE 因病或離港暫時做唔到，由佢提名合資格人士暫代並通知屋宇署", "works"]]
  },
  "§4A": {
    "(4)": [["MW07／MW08／MW31", "改委任 RSE 或 RGE 用 MW07，改委任 AP 或 RI 用 MW08。訂明建築專業人士停止受委任或提名用 MW31", "minor"]],
    "(5)": [["MW09", "小型工程嘅訂明建築專業人士提名暫代人選時用", "minor"]]
  },
  "§8B": {
    "(1)": [["BA2", "申請註冊一般建築承建商或專門承建商", "contractors"],
      ["BA2C", "申請批准技術董事、其他人員或根據第 8B(3) 條獲委任嘅人士時用", "contractors"]]
  },
  "§8C": {
    "(2)(a)": [["BA2A", "申請續期，另附 CL-BA2A 清單同適用文件", "contractors"]],
    "(2)(b)": [["RR2", "續期申請附上嘅承建商定罪、紀律及暫停資格紀錄聲明", "contractors"]]
  },
  "§8D": {
    "(2)": [["BA2B", "申請恢復承建商註冊，另附 CL-BA2B 清單、RR2 聲明同其他適用文件", "contractors"]]
  },
  "§9": {
    "(1)": [["BA10", "通知一般建築承建商嘅委任同開工，並提交承建商承諾書", "works"]],
    "(2)": [["BA10", "通知專門承建商嘅委任同開工，並提交承建商承諾書", "works"]],
    "(3)": [["BA10／BA11", "新委任以 BA10 通知。卸任承建商用 BA11 通知屋宇署，並就已做嘅工程核證", "works"]],
    "(4)": [["BA10／BA11", "新委任以 BA10 通知。卸任承建商用 BA11 通知屋宇署，並就已做嘅工程核證", "works"]]
  },
  "§9AA": {
    "(1)": [["MW01／MW03／MW05", "小型工程按級別用開工通知或第 III 級完工通知交代承建商資料。改委任承建商用 MW07。承建商停止受委任用 MW10", "minor"]]
  },
  "§14": {
    "(1)(a)": [["BA5", "入圖申請批圖，連同擬備圖則證明。按《建築物（管理）規例》第 18 條須交嘅穩定性證明用 BA6", "works"]],
    "(1)(b)": [["BA8", "申請開工同意。符合一併申請開工同意安排時，開工同意用 BA8A", "works"]]
  },
  "§14AA": {
    "": [["MW01 → MW02", "第 I 級小型工程開工前通知 → 完工證明", "minor"],
      ["MW03 → MW04", "第 II 級小型工程開工前通知 → 完工證明", "minor"],
      ["MW05", "第 III 級小型工程完工後交通知同證明", "minor"]]
  },
  "§15": {
    "(1)": [["BA5／BA8／BA8A", "批圖用 BA5。開工同意用 BA8，適用嘅一併申請用 BA8A", "works"]]
  },
  "§16": {
    "(1)(c)": [["BA5", "批圖申請用 BA5，留意填齊所需資料", "works"]],
    "(2)(b)": [["BA5", "呢段講屋宇署有冇收到填妥嘅批圖申請。另交嘅開工同意申請通常用 BA8", "works"]]
  },
  "§19": {
    "(1)(b)": [["BA7", "由本段指定嘅業主、土地保養責任人或街道工程委託人報備緊急工程及原因", "works"]]
  },
  "§20": {
    "(2)": [["BA9", "申請恢復原有嘅開工同意，交表時附上原有嘅開工同意許可證", "works"]]
  },
  "§21": {
    "": [["BA13", "新建工程完工後，AP 安排提交完工證明兼申請 OP", "works"],
         ["BA12", "已完成部分如需 TOP，由 AP 安排提交完工證明兼申請 TOP", "works"],
         ["BA14", "改建工程無產生新建築物，AP 按《建築物（管理）規例》第 25 條，一般喺完工後 14 日內交完工證明", "works"]],
    "(2)(a)": [["BA13", "核證新樓完工並申請 OP（入伙紙）", "works"]],
    "(2)(b)": [["BA12", "核證完工並申請 TOP（臨時入伙紙）", "works"]],
    "(7)": [["BA12／BA13", "申請 TOP 用 BA12。申請 OP 用 BA13", "works"]],
    "(8)": [["BA12／BA13", "即使適用本款嘅 60 日收件規則，TOP 一樣用 BA12，OP 一樣用 BA13", "works"]]
  },
  "§22": {
    "(4)": [["屋宇署指明表格清單", "按實際申請、通知或證明用途，到屋宇署揀相應表格", "works"]]
  },
  "§25": {
    "(1)": [["BA15", "擬重大改變樓宇用途，由打算改用途或授權改用途嘅人提早一個月通知屋宇署", "works"]]
  },
  "§27": {
    "(10)(b)": [["封閉令期滿證明書", "業主要喺通知日期起計 14 日內交屋宇署指明嘅證明書。公開表格清單未核實到編號，按期滿通知向負責個案嘅屋宇署人員確認", "other"]]
  },
  "§28B": {
    "(1)": [["BA22", "受影響物業嘅人士反對或唔同意，令地下水排水工程做唔到時，由相關建築工程獲同意嘅人申請授權進行或保養工程", "works"]]
  },
  "§30B": {
    "(7)": [
      ["MBI1", "第一步：獲委任嘅 RI 通知屋宇署負責驗樓、監督修葺，或兼做兩樣", "buildings"],
      ["MBI3／MBI3a", "第二步：毋須修葺交檢驗報告＋MBI3a（通知結案）；須修葺交檢驗報告＋MBI3（觸發第三步）", "buildings"],
      ["MBI4／MBI5", "第三步：監督修葺嘅 RI 交完工報告＋MBI4；換另一位 RI 監修時原驗樓 RI 另交 MBI5", "buildings"]
    ],
    "(7)(a)": [["MBI1", "獲委任嘅 RI 通知屋宇署負責驗樓、監督修葺，或兼做兩樣", "buildings"]],
    "(7)(b)": [["MBI3／MBI3a", "RI 交檢驗報告。要修葺用 MBI3，毋須修葺用 MBI3a", "buildings"]],
    "(7)(c)": [
      ["MBI4／MBI5", "全部修葺完工後 14 日內：監修 RI 交 MBI4＋完工報告（按 PNBI 8 匯總 MW 編號、BD 檔號／BA14 認收日及劃界圖）；換人監修時原驗樓 RI 14 日內交 MBI5", "buildings"],
      ["MW01–MW05", "屬小型工程之修葺（§14AA）：第 I 級由 RI（B(MW)R 第 27 條頂替 AP）開工 ≥7 日前交 MW01、完工 14 日內交 MW02；第 II 級 PRC ≥7 日前交 MW03、14 日內交 MW04；第 III 級 PRC 14 日內交 MW05", "minor"],
      ["BA4／BA5／BA8／BA10／BA14", "超出小型工程／豁免之修葺（§14(1)）：另委 AP／RSE／RGE 交 BA4 → BA5 批圖 → BA8/8A 開工同意 → 開工前 ≥7 日交 BA10 → 完工 14 日內交 BA14/14C（認收日記入 MBI4）", "works"]
    ],
    "(8)": [
      ["MBI3／MBI3a", "檢驗確認毋須修葺交 MBI3a 結案；顯示危險或可變危險則交 MBI3（驗完 7 日內）並啟動本款修葺義務", "buildings"],
      ["MW01–MW05", "小型工程支線（§14AA）：免 BA5/BA8；第 I 級 RI（B(MW)R 第 27 條頂替 AP）交 MW01→MW02；第 II 級 PRC 交 MW03→MW04；第 III 級 PRC 交 MW05", "minor"],
      ["BA4／BA5／BA8／BA10／BA14", "正式入則支線（§14(1)）：RI 唔可以純以 RI 身分交 BA5；須另委 AP（及 RSE/RGE）交 BA4→BA5→BA8/8A→BA10（≥7 日前）→完工 14 日內交 BA14/14C", "works"],
      ["MBI4／MBI5", "全部訂明修葺完工後 14 日內：監修 RI 交完工報告＋MBI4（PNBI 8 匯總 BA/MW/豁免）；另聘 RI 監修時原驗樓 RI 14 日內交 MBI5", "buildings"]
    ]
  },
  "§30C": {
    "(5)(a)": [["WI1／WI2／WI3", "QP 嘅委任通知同核證用同一套表格，按需唔需要修葺同邊個監督修葺去揀", "windows"]],
    "(5)(b)": [["WI1／WI2", "毋須修葺就交 WI1。要修葺而由另一位 QP 監督時，驗窗嗰位交 WI2", "windows"]],
    "(5)(c)": [["WI1／WI3", "同一位 QP 驗窗兼監督修葺，修完後交 WI1。分開兩位 QP，就由監督修葺嗰位交 WI3", "windows"]]
  },
  "§30D": {
    "(1)": [["MBI1", "獲委任嘅 RI 通知屋宇署負責嘅工作", "buildings"]],
    "(4)": [
      ["MBI4／MBI5", "全部訂明修葺完工後 14 日內監修 RI 交完工報告（PNBI 8）＋MBI4；另聘 RI 監修時原驗樓 RI 14 日內交 MBI5", "buildings"],
      ["MW01／MW02", "MBIS 第 I 級小型工程修葺：按 B(MW)R 第 27 條由 RI 擔當 AP 職能，開工前 ≥7 日交 MW01、完工 14 日內交 MW02（涉結構／岩土另配 RSE/RGE）", "minor"],
      ["BA4／BA5／BA8／BA10／BA14", "超出小型工程之修葺：須另委 AP／RSE／RGE 按 §14(1) 交 BA4→BA5→BA8/8A→BA10→BA14；RI 唔可以純以 RI 身分交 BA5", "works"]
    ],
    "(5)": [["MBI3／MBI3a", "按第 30B(3) 條驗公用部分，RI 要主動查找指定範圍嘅違例建築工程（UBW）。識別到須報嘅僭建就寫入報告，完成檢驗後 7 日內連同 MBI3／MBI3a 交屋宇署。緊急情況須即時另行通報。", "buildings"]],
    "(5)(b)": [["MBI3／MBI3a", "第 30B(3) 條公用部分訂明檢驗找出 (A)–(D) 區 UBW 後，於檢驗報告及 MBI3（須修葺）或 MBI3a（毋須修葺）一併通知屋宇署", "buildings"]],
    "(10)": [["MBI2", "負責監督修葺嘅 RI 因病或離港而提名另一位 RI 暫代時通知屋宇署", "buildings"]]
  },
  "§30E": {
    "(1)": [["WI1／WI2／WI3", "QP 按獲委任做驗窗、監督修葺，或兼做兩樣，選相應委任通知及證明書", "windows"]]
  },
  "§39C": {
    "(3)": [
      ["MW06-3", "家居小型工程。獲委任人士喺完成檢查後 14 日內交屋宇署。如要修整或加固，就喺完成工程後 14 日內交", "minor"],
      ["MW06-1／MW06-2／MW06-3", "其他小型適意設施。獲委任人士按適用級別揀表，喺完成檢查或所需工程後 14 日內交屋宇署", "minor"],
      ["SC03", "第 III 級舊招牌。獲委任人士喺完成檢查或所需工程後 14 日內交屋宇署", "signboards"]
    ],
    "(4)": [
      ["MW01／MW03", "其他小型適意設施如要做第 I 或 II 級加固，按級別由獲委任嘅相關人士最少喺開工前 7 日通知屋宇署", "minor"],
      ["SC01 + SC01C／SC02 + SC02C", "第 I 或 II 級舊招牌要做修整或加固，按級別用同組開工同完工表。獲委任嘅相關人士最少喺開工前 7 日通知，完工後 14 日內交完工表", "signboards"]
    ]
  },
  "§42": {
    "(2)": [["BA16", "逐宗申請變通或豁免《建築物條例》或其規例嘅規定", "works"]]
  },
  "§47": {
    "": [["Notice of Appeal（上訴通知）", "按第 47 條向上訴審裁小組秘書遞交，並送一份副本畀建築事務監督", "other"]]
  }
};
