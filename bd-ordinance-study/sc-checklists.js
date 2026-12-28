(() => {
  const PNBI7_PDF = "https://www.bd.gov.hk/doc/en/resources/codes-and-references/practice-notes-and-circular-letters/pnbi/PNBI007.pdf";

  const scChecklists = [
    // =========================================================================
    // SC1: Master Checklist for Inspection Report
    // =========================================================================
    {
      id: "SC1",
      shortLabel: "SC1 總表",
      checklistNo: "Checklist No. SC1",
      footerNo: "Checklist No. SC 1",
      enTitle: "Master Checklist for Inspection Report",
      zhTitle: "樓宇檢驗報告總核對表",
      pdfUrl: `${PNBI7_PDF}#page=3`,
      intro: {
        leadEn: "The inspection report is prepared for the following MBIS notice served under section 30B of the Buildings Ordinance (BO):",
        leadZh: "本檢驗報告係就《建築物條例》第 30B 條發出嘅以下強制驗樓（MBIS）通知而編製：",
        options: [
          {
            id: "SC1-0-30B3",
            en: "30B(3) : Prescribed Inspection in respect of the common parts of a building",
            zh: "第 30B(3) 條：大廈公用部分嘅訂明檢驗",
            explain: "屋宇署向大廈業主立案法團（或全體共同業主）發出嘅法定通知，涵蓋樓宇公用部分（公用外牆、結構構件、公用走火梯及消防設施、公用排水渠及公用部分違例工程）。表頭先剔清楚，係為咗鎖定法定檢驗範圍，避免驗漏或搞錯業主法律責任。",
            refs: "BO §30B(3)、Cap. 123P 第 4(1)(a) 條、PNBI 6",
            example: "一般 30 年樓齡以上私人大廈嘅大廈公用部分（包括外牆公用部分、走火梯、天台公用結構同公用渠），全部由 §30B(3) 涵蓋。"
          },
          {
            id: "SC1-0-30B4",
            en: "30B(4) : Prescribed Inspection in respect of the external wall of a building/premises",
            zh: "第 30B(4) 條：樓宇／處所外牆嘅訂明檢驗",
            explain: "如果大廈公契（DMC）把外牆劃歸某個別業主（例如發展商或商場業主保留外牆業權），屋宇署就會另發 §30B(4) 通知畀該外牆業主，唔會由法團包晒。另外按 PNBI 6 第 6 段，若只要求檢驗開放式露台／外廊嘅金屬欄杆或玻璃欄障，亦係依 §30B(4) 向露台業主發通知。",
            refs: "BO §30B(4)、Cap. 123P 第 4(1)(b) 條、PNBI 6",
            example: "舊式商住樓地下商場外牆業權屬商場業主所有，屋宇署向法團發 §30B(3) 同時，會獨立向商場業主發 §30B(4)。"
          },
          {
            id: "SC1-0-30B5",
            en: "30B(5) : Prescribed Inspection in respect of the projections of a premises",
            zh: "第 30B(5) 條：處所伸出物（如私人露台／外廊／冷氣機架）嘅訂明檢驗",
            explain: "針對個別私人單位所屬嘅訂明伸出物（按 Cap. 123P 第 9 條涵蓋露台、外廊、花盤架、晾衣架、非承載樓面荷載嘅窗簷，以及屋宇裝備支架與相關喉管），由該單位業主負責聘請 RI 驗修。留意按 PNBI 6，實心露台護牆內面歸 §30B(5)，外面則歸外牆。",
            refs: "BO §30B(5)、Cap. 123P 第 9 條、PNBI 6、PNBI 7 (SC9)",
            example: "舊樓 3 樓 A 室有一個懸臂式私人露台，屋宇署向 A 室業主發 §30B(5)，RI 驗完要連同 SC9 核對表處理。"
          },
          {
            id: "SC1-0-30B6",
            en: "30B(6) : Prescribed Inspection in respect of the signboards of a building",
            zh: "第 30B(6) 條：樓宇招牌嘅訂明檢驗",
            explain: "針對大廈外牆豎設嘅招牌（按 BO §30B(6) 順次向招牌豎設對象、收租／收益人，或處所業主發出通知），須按 Cap. 123P 第 4(1)(d) 條檢驗展示面、固定件及支承結構，防止打風或老化時整塊招牌塌落街傷人。",
            refs: "BO §30B(6)、Cap. 123P 第 4(1)(d) 條",
            example: "大廈外牆有一塊巨型直立式商業招牌，屋宇署向招牌豎設對象發出 §30B(6) 通知，需委任 RI 驗展示面、支架及錨栓安全。"
          }
        ]
      },
      columns: ["○ Yes and Reported", "□ No or Not Applicable", "Details refer to the report at Page No."],
      sections: [
        {
          num: "1.",
          id: "SC1-1",
          en: "Have following building information been obtained?",
          zh: "拎齊以下樓宇基本資料未？",
          hasBoxes: true,
          explain: "交報告前一定要先齊集整幢樓嘅「出世紙同病歷」——包括樓齡、用途、層數、原圖、建材、過往修葺史及法團資料。冇呢批底資料，屋宇署根本無從判斷你份驗樓報告有冇按當年設計標準評估，亦搵唔到聯絡窗口。",
          refs: "Cap. 123P 第 12(2) 條、PNBI 7 第 2 段",
          example: "1968 年落成嘅舊唐樓，OP 日期同建材（例如有冇用過鹹水／海沙石屎）直接決定 RI 驗結構時要特別留神邊啲部位。",
          bullets: [
            {
              id: "SC1-1-1",
              en: "OP date;",
              zh: "入伙紙（Occupation Permit）日期",
              explain: "OP 日期有三大用途：①決定樓宇係咪滿 **30 年**樓齡；②作為 **CoP 附錄 III 計算結構性能系數（FSP）**嘅基準——原則上按原批圖當年適用嘅 BO 及結構設計守則計荷載，如果查唔到原批圖就用 OP 日期推算；③了解當年核准嘅消防及建築設計標準。\n**如果當年未有現代守則（或查唔到原批圖），係咪直接跟最新守則？唔係！** MBIS 唔會用最新起新樓守則去硬套舊樓：結構上會按 **CoP 附錄 III** 結合 OP 年代標準、現場量度實際尺寸同取芯實測強度（WCS）＋修正分項系數去評估夠唔夠安全；消防上則按 **CoP 第 3.5 節** 確保維持當年獲批准嘅消防配置完好（至於要唔要升級貼近現代消防標準，係 **Cap. 502／Cap. 572 消防安全指示**嘅事，唔係 MBIS 訂明修葺嘅強制要求）。",
              refs: "BO §21、BO §30B、CoP 附錄 III、CoP 第 3.5 節",
              example: "1972 年入伙嘅舊樓，就算當年未有 2011 年《消防安全守則》，MBIS 都唔會逼佢按 2011 年新標準拆樓改建；結構查唔到原圖時亦會按 OP 日期推算當年荷載，並用 CoP 附錄 III 嘅 WCS 同修正系數評定實際承載力。"
            },
            {
              id: "SC1-1-2",
              en: "Original and current usage;",
              zh: "原核准用途及現行實際用途",
              explain: "對比「原本批准做咩」同「而家實際做咩」，可以即時捉到有冇違例改用途（例如住宅／輕負荷寫字樓改做重貨倉、迷你倉或健身室），避免荷載超標或走火人數爆棚。",
              refs: "BO §25、PNBI 7 (SC6)",
              example: "原圖批准 1 樓做住宅（活荷載 2.0 kPa），現況改咗做裝滿重貨嘅貨倉，就必須喺 SC6 記錄並評估超載風險。"
            },
            {
              id: "SC1-1-3",
              en: "Number of storeys and units;",
              zh: "樓層數目及單位數目",
              explain: "樓層數目同單位數目主要有三大用途：①**計算排水抽查最少層數**（SC5 要求私人處所內嘅公用排水渠最少**每 3 層抽查一次**，冇總層數就計唔到最少要入屋查幾多層）；②**核對實際層數與原批則有冇出入**（捉到有冇擅自加建天台屋或閣樓），並配合 OP 日期及原批圖了解大廈原本獲批准嘅構件規模——留意 **MBIS 只核查原批則已有嘅消防及建築構件係咪完好**，如果原批則本來就冇消防員升降機或避火層，唔會因為層數而迫你補裝；③**幫 BD 掌握大廈整體規模及受影響業主戶數**。",
              refs: "PNBI 7 (SC5、SC6)、CoP 第 3.5 節、CoP 第 3.6 節",
              example: "24 層高嘅商住樓，私人處所內嘅公用污水豎管按 SC5 最少要抽查 8 個樓層；若原批 6 層舊唐樓本身冇升降機亦冇避火層，MBIS 只須維持原批走火梯及防火分隔完好。"
            },
            {
              id: "SC1-1-4",
              en: "Approved floor plans where available;",
              zh: "經批准嘅樓面平面圖（如有）",
              explain: "批准平面圖係整份驗樓報告嘅「標記底圖」——冇底圖就標唔出欠妥位置、亦對比唔出邊幅牆被拆、邊個門口係僭建。",
              refs: "PNBI 7 附錄 C 附件 B",
              example: "RI 透過屋宇署「百樓圖網（BRAVO）」拎返原批准平面圖，放落附錄 C 附件 B（最新批准平面圖），並用嚟製作附件 F 欠妥標記圖。"
            },
            {
              id: "SC1-1-5",
              en: "Principal construction materials;",
              zh: "主要建築物料",
              explain: "唔同建材嘅常見老化病灶完全唔同：鋼筋混凝土（RC）重點查碳化、鏽筋爆石屎；磚牆／木樓板戰前樓重點查白蟻、木樑腐朽及牆身裂縫；鋼結構重點查防鏽塗層及焊縫。",
              refs: "CoP 第 3 章",
              example: "60 年代本港缺淡水時曾有樓宇用海沙／鹹水拌混凝土，氯離子含量高特別容易大面積爆筋剝落。"
            },
            {
              id: "SC1-1-6",
              en: "Salient information of previous inspection and repair;",
              zh: "過往檢驗及修葺嘅主要資料摘要",
              explain: "了解大廈過往幾時做過大維修、邊個位置修過但又再爆、有冇未結案嘅勘測令／修葺令／排水令（BO §26／§26A／§28），可判斷欠妥係普通老化定係「反覆復發嘅深層問題」（例如持續漏水或沉降）。",
              refs: "BO §26、BO §26A、BO §28、CoP 附錄 II",
              example: "若大廈 3 年前先重批過同一幅外牆但今日又再空鼓剝落，就要追查係咪結構滲水或施工物料問題。"
            },
            {
              id: "SC1-1-7",
              en: "Name of Owners’ Corporation and management company.",
              zh: "業主立案法團及物業管理公司名稱",
              explain: "列出法團及物管公司名稱，確保屋宇署抽查或跟進時知道邊個係大廈公用部分嘅法定聯絡及執行窗口。",
              refs: "BO §30B(3)",
              example: "三無大廈（冇法團、冇居民組織、冇管理公司）要喺報告如實寫明，方便 BD 跟進共同業主通知。"
            }
          ]
        },
        {
          num: "2.",
          en: "Reference documents",
          zh: "參考文件（背景查冊）",
          items: [
            {
              id: "SC1-2-1",
              en: "Have the approved building, structural, drainage, alteration and addition plans been obtained and listed out in the report?",
              zh: "有冇拎齊並喺報告列出原批准建築、結構、排水同改動加建（A&A）圖則？",
              explain: "呢批原批圖（BD 紀錄圖則）係驗樓嘅「法律基準」：結構圖話你知懸臂板原本幾厚、鋼筋點擺；排水圖話你知邊條係公渠、邊條係雨水渠；A&A 圖話你知邊啲改建係合法批過。冇拎呢批圖就驗樓，根本係盲人摸象。",
              refs: "BO §14、PNBI 7 附錄 C",
              example: "屋宇署抽查報告時，第一時間對 SC1 Item 2 有冇列出 BRAVO 拎返嚟嘅圖則編號清單；空白通常會被要求解釋或補查。"
            },
            {
              id: "SC1-2-2",
              en: "Have the plans and details of minor works been obtained and listed out in the report?",
              zh: "有冇拎齊並喺報告列出小型工程（MWCS）圖則同詳情？",
              explain: "2010 年底實施小型工程監管制度（MWCS）後，好多外牆冷氣架、簷篷、拆牆或改渠都係經小型工程入紙做，唔會出現喺舊原批圖入面。唔查小型工程紀錄，RI 就會錯把合法小型工程當成違例僭建（UBW）！",
              refs: "BO §14AA、Cap. 123N",
              example: "商舖外牆有一個新裝招牌或簷篷，查到 MWCS 呈交編號就證明屬合法工程，唔使誤列做 UBW。"
            },
            {
              id: "SC1-2-3",
              en: "Have the plans and documents submitted to the BA under section 39C of the BO for validation of prescribed building or building works (i.e. signboard, supporting frame for A/C unit, drying racks and window canopies) been obtained and listed out in the report?",
              zh: "有冇拎齊並列出按 BO §39C 交畀 BD 嘅檢核文件（招牌、冷氣機架、晾衣架、窗簷）？",
              explain: "按 BO §39C 嘅「家居小型工程檢核計劃」及「招牌檢核計劃」，過往未經批准但符合尺寸條件嘅小型家用伸出物（冷氣機架、晾衣架、窗簷）同招牌，可以搵合資格人士檢核保留。查清楚 §39C 紀錄，先分得清邊啲已經合法檢核（只驗安全唔當新僭建）、邊啲未檢核。",
              refs: "BO §39C、Cap. 123N",
              example: "舊樓外牆嘅金屬窗簷已經喺 2014 年按 BO §39C 完成檢核，RI 報告列出該檢核檔號，只須檢查佢有冇生鏽鬆脫。"
            },
            {
              id: "SC1-2-4",
              jumpToSc: "SC4",
              en: "Have Fire Safety Directions been received?",
              zh: "大廈有冇收過消防安全指示（Fire Safety Directions，Cap. 502／Cap. 572）？",
              explain: "**消防安全指示（Fire Safety Directions）**係屋宇署（建築／規劃）同消防處（消防裝置）根據《消防安全（商業處所）條例》（Cap. 502）或《消防安全（建築物）條例》（Cap. 572），向舊式商業、綜合或住用樓宇發出嘅法定消防升級命令（例如更換防火門、改善走火梯圍封、加裝花灑或消防喉轆）。SC1 Item 2 特登問有冇收到，原因有三：(1) 對應 **SC4 Item 2** 同守則附錄 VII (h) 核對指示工程做完未；(2) 防止業主誤以為做完 MBIS 就自動解除未完成嘅消防安全指示；(3) 喺 SC1 Item 7 建議業主趁 MBIS 搭棚一併協調消防提升工程，慳返重複搭棚成本。",
              refs: "PNBI 7 (SC4 Item 2)、CoP 附錄 VII (h)、Cap. 502、Cap. 572",
              example: "1978 年舊商住樓曾收過 Cap. 572 消防安全指示要求換防火門及裝喉轆但未完成；RI 喺 SC1 Item 2 填「Yes」並於 SC4 Item 2 交代進度，同時喺 SC1 Item 7 建議法團趁 MBIS 修葺一併協調施工。"
            },
            {
              id: "SC1-2-5",
              en: "Are there any information and records of previous large scale repair works?",
              zh: "有冇過往大型修葺工程嘅資料同紀錄？",
              explain: "簡單講：**有紀錄，RI 可以用嚟輔助判斷；冇紀錄，就只能靠今次現場檢驗，判斷會保守啲。**\n**【有大型修葺紀錄】**RI 可以知道幾時做過、做咗邊啲位置、用咩物料、邊個承建商做、有冇完工證明、測試報告同保固期，有四大實際好處：\n• 判斷而家嘅裂縫、空鼓、滲水係新問題，定係舊工程做得唔好或已經復發；\n• 重點檢查新舊批盪、防水層、排水喉接駁位等交界處；\n• 避免將幾年前啱啱修好、現況良好嘅部分重覆列入今次修葺範圍，幫業主慳錢；\n• 如果仲喺保固期內，可先搵原承建商跟進，唔使法團再俾錢重做。\n⚠️ **但要留意：有紀錄唔等於可以免檢。** 紀錄只係背景佐證（可對應 SC2／SC3／SC5／SC7「近期狀況紀錄」），唔可以代替現場檢驗，RI 仍須核實現況。\n**【冇大型修葺紀錄】**唔代表幢樓一定冇做過工程，亦唔係自動不合格（可能只係法團／管理公司冇保存或 RI 攞唔到）。RI 須喺報告如實寫明「沒有提供／未能取得過往大型修葺紀錄」，並完全按今次現場狀況判斷，影響包括：\n• 唔知牆身入面、防水層、排水系統以前點做，隱蔽部分不確定性較高；\n• 見到裂縫、空鼓、滲水較難判斷成因，可能需要更多敲查、開鑿檢查、CCTV 排水檢查或詳細調查（DI）；\n• 唔可以假設舊工程仍然有效，修葺建議會較保守、範圍可能較大，亦冇得靠保固期追原承建商。\n**一句記法**：有紀錄，係幫 RI 知道幢樓嘅「病歷」；冇紀錄，唔係自動不合格，但 RI 要當第一次睇症咁，查得更小心。（SC1 本身毋須交 BA，但報告須按守則附錄 VII 交代過往重要驗修資料。）",
              refs: "PNBI 7 (SC2、SC3、SC5、SC7)、CoP 附錄 II、CoP 附錄 VII",
              example: "大廈 2 年前換過地下排水渠並留有完工測試、CCTV 光碟及保固期紀錄，RI 可喺 SC5 Item 3 引用作佐證（仍須核實現況），有滲漏亦可先追原承建商；反之如果完全冇紀錄，就要喺報告寫明「未能取得」，靠今次實地檢查及 CCTV 判斷，修葺建議亦會更保守。"
            }
          ]
        },
        {
          num: "3.",
          en: "Method Statement for Building Inspection",
          zh: "樓宇檢驗方法說明",
          items: [
            {
              id: "SC1-3-1",
              en: "Apart from visual inspection, have any other tests conducted?",
              zh: "除咗用眼睇（目測），有冇做過其他測試？",
              note: "Brief Description : _________________",
              explain: "普通目測未必睇得穿石屎內部空鼓、鋼筋鏽蝕程度或地下暗渠爆裂。寫清楚有冇配合非破壞測試（如紅外線熱成像、鋼筋保護層探測器 Covermeter、敲查錘、CCTV 內窺鏡、水壓測試／色水測試）或開鑿取芯，令屋宇署清楚你嘅判斷係有客觀數據支持。",
              refs: "CoP 第 3.3 節、CoP 第 3.4 節、PNBI 7 (SC2、SC3、SC5、SC8)",
              example: "外牆高層未搭棚時先做紅外線熱成像掃描（Infrared Thermography），地下沙井至出街渠做 CCTV 閉路電視檢測。"
            },
            {
              id: "SC1-3-2",
              en: "If RI’s representative is appointed to assist RI to ascertain the extent of the defects, have the particulars, qualifications and experience of the RI’s representative been provided in the report?",
              zh: "如果搵咗 RI 代表幫手度欠妥範圍，報告有冇寫低佢嘅資料、資格同經驗？",
              explain: "按法例，**親自進行訂明檢驗係 RI 本人嘅法定責任（BO §30D(3)(a)）**，唔可以全盤外判畀助手！RI 代表只可以喺 RI 親自檢驗後，協助度尺、影相、記錄欠妥範圍（ascertain the extent of defects）。列出代表嘅學歷同經驗，係防止有人「搵無牌學徒代驗」嘅重要把關。",
              refs: "BO §30D(3)(a)、CoP 第 2.1 節、CoP 第 3.2 節、PNBI 7 附錄 C 附件 A",
              example: "RI 親自上天台同各層走火梯驗完後，由具備屋宇測量／土木工程文憑及相關經驗嘅 RI 代表協助逐層度欠妥面積同影註釋相，並喺附錄 C 附件 A 列出代表履歷。"
            }
          ]
        },
        {
          num: "4.",
          en: "Inspection Result",
          zh: "檢驗結果",
          items: [
            {
              id: "SC1-4-sc2",
              jumpToSc: "SC2",
              prefix: "▪",
              en: "Checklist for External Wall (No. SC2)",
              zh: "外牆核對表（SC2）",
              explain: "確認已按 SC2 完成外牆飾面、批盪、紙皮石、欄障護牆欄杆及外掛飾件（鰭狀飾件、格柵、覆面）嘅檢查並寫入報告。SC1 Item 4 把 SC2–SC9 逐張列出，確保冇遺漏任何建築構件類別。",
              refs: "PNBI 7 (SC2)、CoP 第 3.3 節、PNBI 6",
              example: "大廈有石屎批盪外牆同金屬冷氣格柵，須完成 SC2（自查用，毋須交表但內容要齊晒喺報告入面）。"
            },
            {
              id: "SC1-4-sc3",
              jumpToSc: "SC3",
              prefix: "▪",
              en: "Checklist for Structural Elements (No. SC3)",
              zh: "結構構件核對表（SC3）",
              explain: "確認已按 SC3 檢查公用結構構件（柱、樑、板、轉移結構、剪力牆及懸臂伸出物）嘅 9 類結構病灶，並符合現行揭露要求。",
              refs: "PNBI 7 (SC3)、CoP 第 3.4.2 節",
              example: "檢查柱樑板裂縫、露筋、空洞及有冇不均勻沉降，如發現懸臂構件則分流至 SC8／SC9。"
            },
            {
              id: "SC1-4-sc4",
              jumpToSc: "SC4",
              prefix: "▪",
              en: "Checklist for Fire Safety Provisions (No. SC4)",
              zh: "消防安全構件核對表（SC4）",
              explain: "確認已按 SC4 檢查消防安全指示進度、逃生途徑（MOE）、消防救援通道（MOA）同耐火結構（FRC）三大範疇。",
              refs: "PNBI 7 (SC4)、CoP 第 3.5 節、CoP 附錄 VII (h)",
              example: "檢查走火梯門閉門器、防火牆風喉封堵、消防員升降機大堂完整性同後巷通道。"
            },
            {
              id: "SC1-4-sc5",
              jumpToSc: "SC5",
              prefix: "▪",
              en: "Checklist for Drainage System (No. SC5)",
              zh: "排水系統核對表（SC5）",
              explain: "確認已按 SC5 檢查地面／外牆排水管、私人處所內共用渠（至少每 3 層抽查）及地下排水系統（如 CCTV）。",
              refs: "PNBI 7 (SC5)、CoP 第 3.6 節",
              example: "檢查排污渠托架生鏽、錯駁公渠、隔氣彎滲漏、通氣管頂格柵同鮮風進氣口雲母活瓣。"
            },
            {
              id: "SC1-4-sc6",
              jumpToSc: "SC6",
              prefix: "▪",
              en: "Checklist for Unauthorized Building Works / Change in Use (No. SC6)",
              zh: "違例建築工程及改用途核對表（SC6）",
              explain: "確認已按 SC6 識別 10 類常見僭建及違例改用途，並完成 4 項危險評估（決定需唔需要即時通報屋宇署）。",
              refs: "PNBI 7 (SC6)、CoP 第 3.7.2(B) 節",
              example: "若見到天台有施工中僭建或單梯樓閣樓開門直通走火梯，必須即時通報 BA。"
            },
            {
              id: "SC1-4-sc7",
              jumpToSc: "SC7",
              prefix: "▪",
              en: "Checklist for Curtain Wall (No. SC7)",
              zh: "幕牆核對表（SC7）",
              explain: "如大廈有玻璃／金屬幕牆系統，必須用 SC7 獨立檢查（唔可以用 SC2 代替），涵蓋玻璃板、固定件、密封膠、防火封堵同室內背面查驗。",
              refs: "PNBI 7 (SC7)、CoP 第 3.3 節",
              example: "純住宅唐樓冇幕牆可填「No or Not Applicable」；商廈玻璃幕牆則必須按 SC7 逐項驗。"
            },
            {
              id: "SC1-4-sc8",
              jumpToSc: "SC8",
              prefix: "▪",
              en: "Checklist for Cantilevered Projecting Structures (No. SC8)",
              zh: "懸臂伸出構築物核對表（SC8）",
              explain: "涵蓋簷篷、鰭狀飾件、特色構件、冷氣機平台、晾衣架及花盤架（露台／外廊則去 SC9）。臨街懸臂板式簷篷更要喺根部開鑿實測找平層、保護層同鋼筋尺寸。",
              refs: "PNBI 7 (SC8)、CoP 第 3.4.2(B) 節",
              example: "商住樓 1 樓臨街懸臂石屎簷篷，必須按 SC8 根部開鑿實測並按圖 1 ①–④ 逐項核對。"
            },
            {
              id: "SC1-4-sc9",
              jumpToSc: "SC9",
              prefix: "▪",
              en: "Checklist for Balcony/Verandah (No. SC9)",
              zh: "露台和外廊核對表（SC9）",
              explain: "專門針對露台及外廊，按圖 1 ①–⑧ 八個部位逐一核對天花、支承、樓面、排水、實心護牆內面、金屬欄杆、加厚飾面同玻璃欄障。",
              refs: "PNBI 7 (SC9)、PNBI 6",
              example: "舊樓開放式露台即使被業主私自封咗鋁窗，按 PNBI 6 仍須當開放式露台用 SC9 全面檢查。"
            },
            {
              id: "SC1-4-forms",
              en: "Have “Inspection Forms for MBIS” been provided in the report?",
              zh: "報告有冇夾埋「強制驗樓檢驗紀錄表（Inspection Forms for MBIS）」？",
              explain: "留意分別：**SC1–SC9 核對表係 RI 自查用，毋須交畀屋宇署**；但守則附錄 XI 指定嘅 **「Inspection Forms for MBIS（檢驗紀錄表）」就必須夾入報告內一齊交**！呢份表用統一格式總結樓宇各構件檢驗狀況，方便 BD 電腦化審核及抽查。",
              refs: "PNBI 7 第 3 段、CoP 附錄 XI",
              example: "交報告時漏夾 CoP 附錄 XI 嘅 Inspection Forms for MBIS，屬於漏交必備文件，BD 會發信要求補交。"
            },
            {
              id: "SC1-4-elev",
              en: "Have the photos for each elevation of the building been provided?",
              zh: "有冇附齊樓宇每一面外牆（各立面）嘅相片？",
              explain: "每個立面（東南西北／前中後巷）嘅整體相片係客觀「時間定格證據」——既證明 RI 真係去過現場睇晒四面外牆，亦方便 BD 對照有冇大面積未報嘅外牆僭建、招牌或明顯剝落。",
              refs: "PNBI 7 附錄 C 附件 C",
              example: "即使份報告出 MBI 3a（毋須修葺），一樣要附各立面相片，唔可以淨係寫幾行字話「安全」。"
            },
            {
              id: "SC1-4-table",
              en: "Have the summary of all building defects and deficiencies in table form been provided?",
              zh: "有冇用表格列齊所有欠妥摘要？（要配註釋相片＋標記圖則；唔使修都要附相片證明）",
              note: "The table shall be accompanied by annotated photos and marked up plans, where necessary, or inspection results accompanied by annotated photos showing conditions of the building inspected where rectification and repair works are not required.",
              explain: "單靠文字描述「3 樓外牆有裂紋」根本冇法施工亦冇法抽查！**欠妥總表＋註釋相片（標出編號及位置）＋標記圖則**三者互扣，先可以令屋宇署、業主同日後承建商一眼定位每個欠妥點。就算完全毋須修葺（MBI 3a），都要附註釋相片證明現場確實完好，唔係閉門造車。",
              refs: "PNBI 7 附錄 C 附件 D、E、F",
              example: "欠妥編號 D-01（3 樓東面外牆空鼓 2 m²）喺總表、相片標籤同平面圖標記三處編號完全一致。"
            },
            {
              id: "SC1-4-flat",
              en: "In case that a defect extending from common parts or external walls to individual flats is identified and the RI intends to draw BD’s attention to it, is the record included in the report?",
              zh: "公用部分或外牆欠妥延伸入私人單位，想提屋宇署跟進：報告有冇記低？",
              explain: "舊樓滲水、結構裂縫或爆筋成日由公用外牆／公用渠一路裂入私人單位內部。法團無權隨便入屋維修私人部分，RI 喺報告記低呢啲延伸欠妥，屋宇署就可以按需要向該個別單位業主跟進或發法定命令，唔會留低安全盲點。",
              refs: "BO §26、BO §30B、PNBI 7 (SC1)",
              example: "公用外牆一條對角結構裂縫延伸入 5 樓 B 室客廳柱位，RI 記錄該情況提請 BD 注意。"
            }
          ]
        },
        {
          num: "5.",
          en: "Summary and Assessment",
          zh: "摘要及專業評估",
          items: [
            {
              id: "SC1-5-1",
              en: "Have a concise summary and assessment of the conditions of the whole building and its major elements been provided?",
              zh: "有冇寫整幢樓同主要構件嘅簡明總結及評估？",
              explain: "業主同屋宇署需要一份高層次「總診斷」——將幾十頁零碎欠妥轉化成清晰嘅整體結構、外牆、消防、排水安全結論，一目了然知道大廈整體健康度同邊啲項目最逼切。",
              refs: "Cap. 123P 第 12(2) 條、CoP 第 3 章",
              example: "總結寫明：主體結構整體穩定，但東面外牆批盪老化空鼓及 2 樓走火梯防火門欠妥，須於訂明修葺階段處理。"
            },
            {
              id: "SC1-5-2",
              en: "Is detailed investigation proposed?",
              zh: "有冇建議做詳細調查（DI）？",
              note: "Detailed investigation may be required when there are any serious defects, not arising from normal deterioration, constituting structural instability or serious health hazard, or where the extent or cause of the defects cannot be ascertained in the inspection.",
              explain: "訂明檢驗以目測及基本測試為主，但一旦遇到三大觸發條件——**(1) 非正常老化引致嘅嚴重欠妥並構成結構不穩或嚴重衞生危害**、**(2) 檢驗中未能確定欠妥範圍**、或 **(3) 未能確定成因**——RI 唔可以靠估硬開修葺方案，而必須按 **Cap. 123P 第 17–18 條**及**守則第 4 章**提交詳細調查建議書並**先獲 BA 認同**先可展開（如 BA 拒絕，須業主獲正式通知後仍決定繼續先可進行）。",
              refs: "Cap. 123P 第 17 條、Cap. 123P 第 18 條、CoP 第 4 章（4.1–4.3）、PNBI 7 (SC8、SC9)",
              example: "發現主結構轉移樑出現斜向剪力裂縫或地庫嚴重不均勻沉降，必須先向 BA 提交 DI 建議書獲認同後再做荷載評估、取芯及結構分析。"
            },
            {
              id: "SC1-5-3",
              en: "If there are any building components and areas which required regular maintenance, replacement or management for maintaining safety until the next cycle of inspection, has advice on the need for regular maintenance and replacement of building components been provided?",
              zh: "下一次 10 年驗樓前有咩部件要定期保養換件：有冇畀建議業主？",
              explain: "MBIS 係每 **10 年** 一次，但好多構件（例如天台防水層、防火門閉門器、排水渠托架、幕牆密封膠）壽命或保養周期短過 10 年。RI 寫低保養建議，係幫業主做到「預防性維修」，唔好等到第 9 年爛晒先出事。",
              refs: "BO §30B、CoP 第 3 章",
              example: "建議法團每年雨季前清理天台及簷篷去水口，並每 2 年檢查一次防火門閉門器及外牆膠縫。"
            }
          ]
        },
        {
          num: "6.",
          id: "SC1-6",
          en: "Repair Proposal",
          zh: "修葺方案",
          hasBoxes: false,
          headerNoLabel: "Repair is not required",
          items: [
            {
              id: "SC1-6-1",
              en: "Have marked-up plans for repair works been provided?",
              zh: "有冇交修葺標記圖則？（劃清邊啲行小型工程〔級／類／項〕、邊啲要正式批圖＋開工同意）",
              note: "The mark up plan, where appropriate, should show the demarcation of the different types of rectification and repair works to be carried out under the MWCS (specifying the class, type, and item) or works requiring prior approval of plans and consent to the commencement of works from the Building Authority (BA).",
              explain: "呢項極重要！強制驗樓嘅訂明修葺可以行三條法定跑道：**豁免工程**、**小型工程（MWCS，須註明第 I/II/III 級、類別及項目編號）**、或**正式入圖批核＋開工同意（BO §14）**。如果唔喺標記圖則劃清界線，承建商好易用錯小型工程去開「其實要正式批圖」嘅大型結構修葺，觸犯 BO §14 違法開工！",
              refs: "BO §14、BO §14AA、Cap. 123N、CoP 第 5 章",
              example: "局部修補細面積批盪屬豁免／小型工程（如第 III 級／第 II 級項目），但若涉及更換整幅懸臂簷篷或大型結構加固，就必須標明須走 BO §14 正式批圖＋開工同意。"
            },
            {
              id: "SC1-6-2",
              en: "Has the method statement for rectification and repair works including details of the proposed methods, materials, specifications and precautionary measures been provided?",
              zh: "有冇交修葺施工方法說明書（做法、物料、規格同安全預防措施）？",
              explain: "修葺方案唔可以得句「修補石屎」！要列明打鑿範圍、鋼筋除鏽防鏽底油、修補砂漿型號及強度規格（對應守則附錄 IV／V 及 PNBI 10）、棚架護網防墮等預防措施，咁承建商先有標準跟，業主亦可以按規格招標格價。",
              refs: "CoP 第 5 章、CoP 附錄 IV、CoP 附錄 V、PNBI 10",
              example: "石屎爆筋局部修補（< 75 mm）方法說明書列明：鑿走鬆脫石屎並喺鋼筋四周留 10–20 mm 空隙、鋼筋除鏽塗防鏽漆、採用符合規格嘅修補砂漿（開工前做 7 日齡抗壓及黏結測試或具認可有效 CoC）及完工拉拔驗證。"
            },
            {
              id: "SC1-6-3",
              en: "Has the proposal of proof tests been provided?",
              zh: "有冇寫明完工驗證測試（Proof Tests）建議？",
              explain: "修葺完工後點證明「修得穩陣」？驗證測試就係客觀驗收關卡（例如外牆磚及補石屎拉拔測試 Pull-off test ≥ 0.5 N/mm²、重造石屎回彈鎚測試、排水渠按守則 5.6.5 做通球測試、氣壓測試、水壓測試、煙霧測試或 CCTV 管道檢測），避免承建商偷工減料；另留意修補砂漿開工前亦須按附錄 V 做 7 日齡抗壓及黏結測試（每項 ≥ 2 個試件）或具認可有效 CoC 免試。",
              refs: "CoP 第 5 章、CoP 附錄 IV、CoP 附錄 V、PNBI 10",
              example: "外牆重鋪瓷磚及局部補石屎按每 25 m² 抽做拉拔測試（≥ 0.5 N/mm²，唔合格按 n² - 2n + 3 加測）；地下更換排水渠按守則 5.6.5 做水壓測試及 CCTV 驗收。"
            },
            {
              id: "SC1-6-4",
              en: "If RI’s representative will be appointed in repair stage in accordance with section 6.4 of the Code, have particulars, qualifications and experience of the RI’s representative been provided?",
              zh: "如果修葺階段按守則 6.4 搵 RI 代表監修，有冇交佢嘅資料、資格同經驗？",
              explain: "修葺階段嘅定期地盤監督可以由合資格嘅 RI 代表協助，但必須符合 **2023 版守則第 6.4 節及附錄 VI（Table 1–2）**門檻（一級代表相當於 T1 TCP，每星期巡查一次；二級代表相當於 T3 TCP 或完成指定課程＋最少 5 年相關經驗，每兩星期巡查一次；二級監督指定項目嘅首次巡查仍須由 RI 親自去做），並按 **Cap. 123P 第 24 條**於委任前最少 **7 日**書面通知 BA（RI 仍須對監督負個人責任）。",
              refs: "Cap. 123P 第 24 條、CoP 第 6.4 節、CoP 附錄 VI、PNBI 7 附錄 C 附件 I",
              example: "監修 RI 喺附件 I 列明一級及二級監督代表姓名、資格、年資、巡查頻率及標準監修方案（附錄 VI Annex A）。"
            }
          ]
        },
        {
          num: "7.",
          en: "Recommendation for Improvement/Upgrading Works",
          zh: "改善／提升工程建議",
          items: [
            {
              id: "SC1-7-1",
              en: "Has recommendation for improvement/upgrading works such as those under the purview of the FS(CP)O or FS(B)O been provided?",
              zh: "有冇建議順便做改善／提升工程（例如 Cap. 502／Cap. 572 消防安全指示嘅消防升級）？",
              explain: "MBIS 法定底線係按舊樓原本核准設計做「訂明修葺」（令樓宇回復安全），唔會強制你把 1970 年代舊樓升級到現行新樓標準。但如果大廈同時收咗 **Cap. 502／Cap. 572 消防安全指示（Fire Safety Directions）**，或者有其他值得順便做嘅改善工程，RI 應喺呢欄清楚分開列出並建議業主**趁 MBIS 搭棚大維修一併協調施工**——一來慳返重複搭棚同管理費，二來劃清「法定訂明修葺」vs「額外升級改善」，減少業主大維修集資爭拗。",
              refs: "Cap. 502、Cap. 572、PNBI 7 (SC1 Item 2、SC4 Item 2)",
              example: "大廈剛收到 Cap. 572 消防安全指示，RI 喺 Item 7 建議法團喺 MBIS 修葺合約中同步安排更換防火門及加裝消防喉轆水缸，避免兩年後再搭一次棚。"
            }
          ]
        }
      ]
    },

    // =========================================================================
    // SC2: Checklist for External Wall
    // =========================================================================
    {
      id: "SC2",
      shortLabel: "SC2 外牆",
      checklistNo: "Checklist No. SC2",
      footerNo: "Checklist No. SC 2",
      enTitle: "Checklist for External Wall",
      zhTitle: "外牆核對表",
      pdfUrl: `${PNBI7_PDF}#page=7`,
      columns: ["○ Yes and Reported", "□ No or Not Applicable", "Details refer to the report at Page No."],
      sections: [
        {
          num: "1.",
          en: "Sufficient Visual Inspection",
          zh: "充分目測及敲查",
          items: [
            {
              id: "SC2-1-1",
              en: "Has sufficient visual inspection been carried out from a close distance to all external walls (including protective barriers, parapets and balustrades) and has hammer tapping been carried out at representative area? (PNBI-6 refers)",
              zh: "有冇近距離睇晒所有外牆（連欄障、護牆、欄杆）同喺代表位敲查？（對照 PNBI 6）",
              noLabel: "Not sufficient. However, more information will be/ have been obtained in item (2) to support the observation",
              explain: "外牆批盪同紙皮石係香港「高空墮物」頭號殺手！批盪底層離層空鼓（debonding）時，表面往往完全冇裂紋，企喺馬路邊用望遠鏡望根本睇唔出，所以必須靠**近距離目測＋敲查錘（hammer tapping）**聽空鼓聲先捉到隱患。同時點名涵蓋**防護欄障、護牆及欄杆**（對照 PNBI 6 劃界），並留意 **2023 版守則 3.3.2(J)**：如有被 > 40 m² 牆身招牌遮蔽或有其他被遮構件之外牆，須盡力揭露檢驗至少 **30%**。",
              refs: "PNBI 6、CoP 第 3.3 節",
              example: "RI 喺天台、平台、各層公用窗及露台伸手可及嘅代表性位置做敲查；高層外牆暫時近唔到身就剔「Not sufficient」並喺 Item 2 交代補查方案。"
            }
          ]
        },
        {
          num: "2.",
          en: "If item 1 above could not be met:",
          zh: "如果做唔到第 1 項（補救方案）：",
          items: [
            {
              id: "SC2-2-1",
              en: "Would re-inspection be carried out at repair stage?",
              zh: "會唔會喺修葺搭棚階段補做複查？",
              explain: "驗樓階段通常未搭外牆棚架，好多高層外牆或窄巷天井近唔到身。SC2 唔容許寫句「睇唔到」就當無事，最常見嘅務實補救係喺報告承諾：**待修葺階段搭好棚架／吊船後，即場對之前近唔到身嘅外牆補做近距離敲查複核**。",
              refs: "CoP 第 3.3 節、CoP 第 6 章",
              example: "面向狹窄後巷嘅 10–18 樓外牆驗樓時無法近察，報告明確寫明修葺搭棚後由 RI 複查並按實況調整修補面積。"
            },
            {
              id: "SC2-2-2",
              en: "Have any tests been carried out? (e.g. infrared thermography)",
              zh: "有冇做輔助測試？（例如紅外線熱成像）",
              explain: "未能近距離敲查時，可用**紅外線熱成像（Infrared Thermography）**利用日照溫差偵測外牆飾面底層空鼓區，或配合無人機高清近拍，作為初步範圍評估嘅客觀佐證。",
              refs: "CoP 第 3.3 節",
              example: "面向繁忙馬路嘅 25 層外牆先用紅外線熱成像掃描標出可疑空鼓熱點，再配合修葺階段搭棚敲查核實。"
            },
            {
              id: "SC2-2-3",
              en: "Any recent records of building conditions?",
              zh: "有冇近期樓宇狀況紀錄作參考？",
              explain: "如果大廈近兩三年先做過外牆全面驗修或有專業勘測報告，該近期狀況紀錄可作為支持 RI 判斷外牆安全嘅佐證資料。",
              refs: "PNBI 7 (SC1 Item 2)",
              example: "大廈 18 個月前剛完成屋宇署修葺令下嘅全面外牆批盪重鋪，並有完整完工相片及測試紀錄。"
            }
          ]
        },
        {
          num: "3.",
          en: "Defects on the External Wall Finishes & Rendering",
          zh: "外牆飾面及批盪欠妥",
          items: [
            {
              id: "SC2-3-1",
              en: "Are there any cracks or spalling observed?",
              zh: "有冇見到裂縫或剝落？",
              explain: "外牆微裂係雨水滲入底層石屎嘅入口，雨水日積月累會令批盪底層膨脹、鋼筋生鏽，最終引致大塊石屎／批盪剝落墮街傷人。",
              refs: "CoP 第 3.3 節",
              example: "窗眉（window hood）轉角位出現 45 度斜裂兼底角石屎剝落，必須記錄並安排打鑿修補。"
            },
            {
              id: "SC2-3-2",
              en: "Are there any loose or missing tiles/rendering observed?",
              zh: "有冇甩磚、甩批盪或者鬆脫？",
              explain: "外牆已經甩咗幾塊紙皮石或瓦仔，代表周邊一大片黏結層好可能已經老化空鼓（骨牌效應），唔可以只補返甩咗嗰幾塊，要敲查擴闊檢查成幅牆。",
              refs: "CoP 第 3.3 節",
              example: "3 樓外牆甩咗兩塊紙皮石，敲查後發現周邊 1.5 m² 全部空鼓，須一併打鑿重批。"
            },
            {
              id: "SC2-3-3",
              en: "Apart from the above defects, are there any other defects observed?",
              zh: "除咗上面兩項，仲有冇其他欠妥？",
              note: "Brief Description : _________________",
              explain: "兜底條款，涵蓋其他外牆問題，例如外牆滲水痕跡、嚴重青苔植物根部撐裂牆身、伸縮縫（movement joint）老化開裂等。",
              refs: "CoP 第 3.3 節",
              example: "外牆伸縮縫膠條全部風化脫落，仲喺條縫生咗棵小榕樹，樹根撐裂石屎牆身。"
            }
          ]
        },
        {
          num: "4.",
          en: "Defects on the Fin/Grilles/Cladding/Appendages",
          zh: "鰭狀飾件／格柵／覆面／附屬物欠妥",
          items: [
            {
              id: "SC2-4-1",
              en: "Are there any defects observed?",
              zh: "有冇見到欠妥？（失修／金屬生鏽／裂縫／固定件鬆脫／變形移位）",
              examples: [
                "a. Dilapidation;",
                "b. Rust or corrosion of metallic parts or fixing;",
                "c. Cracks or signs of distress;",
                "d. Loose or defective fixing; and",
                "e. Deformation or displacement."
              ],
              explain: "舊樓外牆嘅裝飾石屎鰭（fin）、鋁／鐵冷氣格柵（grille）、雲石／金屬掛板覆面（cladding）全部靠隱藏鐵碼或膨脹螺絲拉住！一旦固定件生鏽、鬆脫或移位，隨時成組幾十公斤墜落，殺傷力遠大過細塊批盪。",
              refs: "CoP 第 3.3 節",
              example: "大廈外牆鋁質冷氣格柵底部嘅膨脹螺絲嚴重生鏽鬆脫、格柵向外傾斜移位，須即時加固或更換。"
            }
          ]
        }
      ]
    },

    // =========================================================================
    // SC3: Checklist for Structural Elements
    // =========================================================================
    {
      id: "SC3",
      shortLabel: "SC3 結構",
      checklistNo: "Checklist No. SC3",
      footerNo: "Checklist No. SC 3",
      enTitle: "Checklist for Structural Elements",
      zhTitle: "結構構件核對表",
      pdfUrl: `${PNBI7_PDF}#page=8`,
      columns: ["○ Yes and Reported", "□ No or Not Applicable", "Details refer to the report at Page No."],
      sections: [
        {
          num: "1.",
          en: "Sufficient Visual Inspection",
          zh: "充分目測、敲查及揭露",
          items: [
            {
              id: "SC3-1-1",
              en: "Has sufficient visual inspection been carried out from a close distance to structural elements and has hammer tapping been carried out at representative area?",
              zh: "有冇近距離睇結構構件同敲查？（舊表寫純懸臂全揭露、其他 30%；實務跟 2023 守則 3.4.2）",
              note: "(Cantilevered slab type structure shall be fully exposed for inspection while other structure shall be at least 30% exposed for inspection.)",
              noLabel: "Not sufficient. However, more information will be/ have been obtained in item (2) to support the observation",
              explain: "結構樑、柱、樓板同懸臂構件成日被假天花、飾面板或商舖裝修遮住，唔拆開揭露根本睇唔到根部裂縫同嚴重露筋。**考試／實務關鍵陷阱**：SC3 表係 2012/2018 年印行，括註寫「其他結構至少 30%」，但現行 **2023 版作業守則第 3.4.2 節**已細化為：純懸臂板構件須盡力 **100%** 揭露；樑板式懸臂結構及轉移板／轉移樑至少 **30%** 揭露；其餘被遮結構由 RI 按專業判斷決定揭露範圍。",
              refs: "CoP 第 3.4.2 節、PNBI 7 (SC8、SC9)",
              example: "商場 1 樓底有轉移樑（transfer beam）被假天花完全封住，RI 須安排拆開不少於 30% 假天花近距離目測及敲查。"
            }
          ]
        },
        {
          num: "2.",
          en: "If item 1 above could not be met:",
          zh: "如果做唔到第 1 項（補救方案）：",
          items: [
            {
              id: "SC3-2-1",
              en: "Would re-inspection be carried out at repair stage?",
              zh: "會唔會喺修葺搭棚階段補做複查？",
              explain: "受限於租戶裝修或未搭棚而未能全面揭露時，須明確記錄會喺修葺階段拆棚／拆裝修時補做近距離結構複查，唔容許留空白。",
              refs: "CoP 第 3.4.2 節、CoP 第 6 章",
              example: "商舖天花內嘅主樑需等修葺期間圍封拆假天花先查到，報告列明修葺階段複查安排。"
            },
            {
              id: "SC3-2-2",
              en: "Have any other tests been carried out? (e.g. infrared thermography)",
              zh: "有冇做其他輔助測試？（例如紅外線熱成像）",
              explain: "如未能完全揭露，可輔以紅外線熱成像、鋼筋探測（Covermeter）、超聲波（UPV）或反彈錘（Rebound Hammer）協助評估結構狀況。",
              refs: "CoP 第 3.4 節、CoP 第 4 章",
              example: "懷疑石屎內部空洞或保護層過薄，先用 Covermeter 及紅外線熱成像輔助定位。"
            },
            {
              id: "SC3-2-3",
              en: "Any recent records of structural conditions?",
              zh: "有冇近期結構狀況紀錄作參考？",
              explain: "若大廈近期曾做過結構勘測或結構加固工程並有認可工程師（RSE）報告，可作為結構狀況嘅參考紀錄。",
              refs: "PNBI 7 (SC1 Item 2)",
              example: "大廈 2 年前完成平台轉移板加固工程，保留有 RSE 簽核嘅完工結構測試紀錄。"
            }
          ]
        },
        {
          num: "3.",
          en: "Defects on Structural Elements",
          zh: "結構構件欠妥（全 9 類病灶 a–i）",
          items: [
            {
              id: "SC3-3-1",
              en: "Are there any defects observed?",
              zh: "有冇見到結構欠妥？（潮濕／鏽筋／裂縫／剝落／離層／露筋／蜂窩／移位／同鄰樓異常分離）",
              examples: [
                "a. Dampness;",
                "b. Rust stains or corrosion of reinforcement;",
                "c. Cracks or signs of distress;",
                "d. Spalling;",
                "e. Delamination;",
                "f. Exposed reinforcement;",
                "g. Voids and honeycombing;",
                "h. Deformation or displacement; and",
                "i. Abnormal separation of the building from adjoining buildings."
              ],
              explain: "呢 9 類欠妥係按**結構劣化演變鏈**排晒出嚟：\n• **a 潮濕 → b 鏽漬／鋼筋鏽蝕**：水氣加氧氣係石屎碳化同鋼筋生鏽膨脹嘅源頭；\n• **c 裂縫／受力異常**：區分危險結構裂縫（剪力斜裂、彎矩裂、懸臂張拉裂）與普通收縮裂；\n• **d 剝落、e 離層、f 露筋**：鋼筋生鏽膨脹頂爆保護層，有效截面越蝕越幼，承載力急跌；\n• **g 空洞／蜂窩（honeycombing）**：當年落石屎震搗不足留低嘅先天弱點；\n• **h 變形移位、i 與鄰樓異常分離**：可能係不均勻沉降、地基移動或整幢樓傾斜嘅致命警號，必須觸發**詳細調查（DI）**！",
              refs: "CoP 第 3.4 節、CoP 第 4 章",
              example: "地庫主力柱出現垂直壓裂（c）兼主筋生鏽爆裂露筋（d, f），或者大廈與隔離樓接縫明顯越拉越闊（i），須即時評估結構安全及啟動 DI。"
            }
          ]
        },
        {
          num: "4.",
          en: "Cantilevered Projecting Structures",
          zh: "懸臂伸出構築物（7 類分流）",
          items: [
            {
              id: "SC3-4-1",
              en: "Are there any cantilevered projecting structures?",
              zh: "大廈有冇懸臂伸出物？（簷篷、露台／外廊、飾鰭、特色構件、冷氣機台、晾衣架、花盤架）",
              examples: [
                "○ Canopy（簷篷）",
                "○ Balcony / Verandah（露台／外廊）",
                "○ Fins（鰭狀飾件）",
                "○ Features（特色構件）",
                "○ A/C Platform（冷氣機平台）",
                "○ Drying Racks（晾衣架）",
                "○ Planter boxes（花盤架）"
              ],
              explain: "點解 SC3 要特登把呢 7 類懸臂伸出物抽晒出嚟獨立點名？因為懸臂結構屬於**「靜定無冗餘（non-redundant）」**——只靠根部頂部受拉主筋拉住，一旦鏽斷就會喺冇乜先兆下瞬間脆性倒塌，香港歷史上曾發生多宗致命簷篷塌下事故。",
              refs: "CoP 第 3.4.2(B) 節、PNBI 7 (SC8、SC9)",
              example: "驗樓時要先全幢盤點晒呢 7 類懸臂物，一有就強制轉去 SC8 或 SC9 深度檢查。"
            },
            {
              id: "SC3-4-2",
              jumpToSc: ["SC8", "SC9"],
              en: "Has/Have checklist(s) for cantilevered projecting structures been completed?",
              zh: "填齊相應核對表未？（一般懸臂填 SC8；露台／外廊填 SC9）",
              note: "(please refer to No. SC8 for cantilevered projecting structures and No. SC9 for Balcony and Verandah)",
              explain: "確保分流冇甩漏：露台／外廊涉及住戶企喺上面活動＋欄杆護牆＋常見封窗超載，所以專開 **SC9**；其餘 6 類（特別係臨街懸臂石屎簷篷）就用 **SC8**。",
              refs: "PNBI 7 (SC8、SC9)",
              example: "大廈 1 樓有臨街簷篷（填 SC8），2–10 樓有開放式露台（填 SC9），兩張表都要完成。"
            }
          ]
        }
      ]
    },

    // =========================================================================
    // SC4: Checklist for Fire Safety Provisions
    // =========================================================================
    {
      id: "SC4",
      shortLabel: "SC4 消防",
      checklistNo: "Checklist No. SC4",
      footerNo: "Checklist No. SC 4",
      enTitle: "Checklist for Fire Safety Provisions",
      zhTitle: "消防安全構件核對表",
      pdfUrl: `${PNBI7_PDF}#page=10`,
      columns: ["○ Yes and Reported", "□ No or Not Applicable", "Details refer to the report at Page No."],
      sections: [
        {
          num: "1.",
          en: "Sufficient Visual Inspection",
          zh: "充分近距離目測",
          items: [
            {
              id: "SC4-1-1",
              en: "Has sufficient visual inspection from a close distance at representative areas been carried out?",
              zh: "有冇喺代表位置近距離睇清楚？",
              noLabel: "Not sufficient",
              explain: "消防構件（防火門鉸、閉門器、防火玻璃印記、風喉穿牆封堵）必須近距離逐層開門試關、抬頭望管道槽先睇到有冇失靈或穿窿，唔可以行一層就算。留意按 **CoP 第 3.5 節**，MBIS 消防檢驗嘅基準係核對**原批則已有嘅消防配置維持完好、冇阻塞、冇擅自改動**，並唔會迫舊樓按現代新守則補裝原本冇批過嘅設施（消防升級屬 Item 2 嘅 Cap. 502／Cap. 572 範疇）。",
              refs: "CoP 第 3.5 節",
              example: "RI 逐層行晒兩條走火樓梯，實測每道防火門會唔會自動關實、門隙有冇過大。"
            }
          ]
        },
        {
          num: "2.",
          en: "Fire Safety Direction",
          zh: "消防安全指示（Cap. 502／Cap. 572）",
          items: [
            {
              id: "SC4-2-1",
              jumpToSc: "SC1",
              en: "Have Fire safety directions under the FS(CP)O or FS(B)O been received?",
              zh: "有冇收過 Cap. 502 或 Cap. 572 消防安全指示？",
              noLabel: "Not received",
              explain: "直接對應 **SC1 Item 2** 同 **守則附錄 VII (h)**！屋宇署要知大廈係咪同時背負 Cap. 502／572 消防升級指示，避免兩套法例各自為政，並提醒業主完成 MBIS 並唔等於完成消防安全指示。",
              refs: "Cap. 502、Cap. 572、PNBI 7 (SC1 Item 2)、CoP 附錄 VII (h)",
              example: "1987 年前落成嘅綜合／住用舊樓，好大機會已收到 Cap. 572 消防安全指示。"
            },
            {
              id: "SC4-2-2",
              prefix: "↳",
              en: "If “Yes”, have upgrading works been completed?",
              zh: "如果有收過：消防提升工程做完未？",
              noLabel: "In progress",
              explain: "如果指示嘅提升工程仲未做完（In progress），RI 應喺報告記低進度，並喺 **SC1 Item 7** 建議業主趁 MBIS 訂明修葺一併協調處理。",
              refs: "PNBI 7 (SC1 Item 7)、Cap. 502、Cap. 572",
              example: "法團已委聘顧問入紙做 Cap. 572 消防水缸及防火門工程（進行中），RI 喺報告記明「In progress」並建議與 MBIS 同期協調。"
            }
          ]
        },
        {
          num: "3.",
          en: "Mean of Escape",
          zh: "逃生途徑（MOE，全 7 項）",
          items: [
            {
              id: "SC4-3-1",
              en: "Are there any defective or missing exit signs?",
              zh: "出口指示牌（EXIT 牌）有冇壞或者唔見咗？",
              explain: "火警停電濃煙時，住戶同訪客靠發光出口指示牌搵到正確逃生方向；牌甩咗或燈壞咗會令人跑錯死胡同。",
              refs: "CoP 第 3.5 節、FS Code",
              example: "地下出口上方嘅「EXIT 出口」燈箱唔著燈或牌面甩落。"
            },
            {
              id: "SC4-3-2",
              en: "Are there any inadequate lighting?",
              zh: "走火路線會唔會唔夠光？",
              explain: "樓梯及逃生走廊照明不足（尤其係樓梯轉角同梯級位），火警疏散時極易令人踩空跌倒，引發樓梯人踩人慘劇。",
              refs: "CoP 第 3.5 節",
              example: "走火梯 4–7 樓全部光管壞晒，日間一片漆黑。"
            },
            {
              id: "SC4-3-3",
              en: "Are there any defective balustrades and handrails in staircases and escape routes?",
              zh: "樓梯同走火路嘅欄杆扶手有冇鬆、爛或唔齊？",
              explain: "濃煙中人群落樓梯要摸住扶手保持平衡；欄杆鬆脫、生鏽斷裂或缺失會令逃生者從樓梯井墮落。",
              refs: "CoP 第 3.5 節",
              example: "走火梯鐵扶手牆碼鬆脫搖晃，或欄杆缺失兩條豎枝。"
            },
            {
              id: "SC4-3-4",
              en: "Are there any door swing obstructing means of escape?",
              zh: "有冇門開出嚟會頂住走火路？",
              explain: "住戶私自改裝大門／鐵閘向外開，一開門就橫掃半條走廊或頂住走火梯出口，緊急疏散時會成為致命樽頸。",
              refs: "CoP 第 3.5 節、PNBI 7 (SC6)",
              example: "單位加裝外開鐵閘，打開時佔去走廊有效逃生闊度一半以上。"
            },
            {
              id: "SC4-3-5",
              en: "Are there any blocked or obstructed means of escape?",
              zh: "走火路有冇被人擺雜物或者鎖閘塞住？",
              explain: "後樓梯堆滿紙皮雜物、單車、鞋櫃，或者天台門被鎖上無單手可開鎖具，火警時雜物既阻路又係助燃物！",
              refs: "CoP 第 3.5 節",
              example: "走火梯平台堆滿商舖雜物紙箱，兼天台出口鐵閘被人用鎖頭鎖死。"
            },
            {
              id: "SC4-3-6",
              en: "Are there any defective treads?",
              zh: "樓梯級有冇崩爛、凹凸不平？",
              explain: "樓梯級邊（nosing）崩裂、防滑條甩起或石屎磨蝕凹凸不平，疏散跑落樓梯時極易絆倒後面成排人。",
              refs: "CoP 第 3.5 節",
              example: "地下至 1 樓走火梯多級梯級邊崩爛，露出碎石及鬆脫防滑銅條。"
            },
            {
              id: "SC4-3-7",
              en: "Apart from the above defects, are there any other defects observed?",
              zh: "走火路仲有冇其他欠妥？",
              note: "Brief Description : _________________",
              explain: "兜底記錄其他逃生途徑問題，例如地下出口門鎖扣唔合規（需要用鎖匙先開到）或走火梯積水極滑。",
              refs: "CoP 第 3.5 節",
              example: "地下後樓梯出口門裝咗要插鎖匙先開到嘅死鎖，而非單手可推開嘅防恐慌門閂。"
            }
          ]
        },
        {
          num: "4.",
          en: "Means of Access for Fire Fighting and Rescue",
          zh: "消防和救援進出途徑（MOA，全 5 項）",
          items: [
            {
              id: "SC4-4-1",
              en: "Is there any blocked means of access to building, particularly along rear lane?",
              zh: "行入大廈嘅救援通道（尤其後巷）有冇塞住？",
              explain: "後巷既係走火梯最後出口，又係消防員抬喉、架梯入內救人嘅通道。後巷擺滿大垃圾桶、違例花槽或鎖死鐵閘會直接拖慢搶救黃金時間。",
              refs: "CoP 第 3.5 節、PNBI 7 (SC6)",
              example: "食肆喺後巷加裝巨型冷凍櫃及鎖上鐵閘，阻斷後樓梯出口及消防救援通道。"
            },
            {
              id: "SC4-4-2",
              en: "Is there any blocked or obstructed means of access within building such as access to the fireman’s lift lobby on G/F?",
              zh: "大廈入面嘅救援通道（如地下去消防員升降機大堂）有冇受阻？",
              explain: "對原批則設有消防員升降機嘅大廈，消防員抵達現場後要第一時間由地下街道直達消防員升降機大堂上樓救火；如果地下大堂被商舖僭建間牆、擺檔或加鎖閘隔斷，就會延誤救火。（如原批則本身並無消防員升降機，相關部分屬不適用，唔使補裝。）",
              refs: "CoP 第 3.5 節",
              example: "地下大堂改建商舖櫃檯，收窄通往消防員升降機大堂嘅走廊闊度。"
            },
            {
              id: "SC4-4-3",
              en: "Is there any dilapidated emergency vehicular access?",
              zh: "緊急車輛通道（EVA）有冇爛路或失修？",
              explain: "EVA 路面要承受重型消防車同雲梯車支撐腳（outrigger）荷載。路面嚴重爛裂、路陷、花槽侵佔轉彎半徑或高度受阻，消防車根本入唔到去射水救人。（如舊樓原批則並無設置 EVA，此項填不適用。）",
              refs: "CoP 第 3.5 節、B(P)R Reg. 41D",
              example: "屋苑 EVA 車路路面沉陷爆裂，兼有人喺轉彎位加裝固定鐵柱令消防車轉唔到彎。"
            },
            {
              id: "SC4-4-4",
              en: "Are there any defects in the integrity of the fireman’s lift lobby, such as any unauthorised opening in the enclosure wall, insufficient ventilation or obstruction to the fireman’s lift?",
              zh: "消防員升降機大堂有冇問題？（圍牆違規開窿／唔夠通風／阻住部機）",
              explain: "消防員升降機大堂係消防員嘅「安全作戰基地」，必須有完整防火圍封及通風防煙。一旦圍牆被人鑽窿拉線冇封、通風窗封死或大堂堆滿雜物，濃煙就會灌入升降機井，令消防員都無法上樓！（如原批則並無消防員升降機，此項填不適用。）",
              refs: "CoP 第 3.5 節、PNBI 7 (SC6)",
              example: "物管喺消防員升降機大堂防火牆鑽咗個大窿拉閉路電視線又冇做防火封堵，破壞大堂耐火完整性。"
            },
            {
              id: "SC4-4-5",
              en: "Apart from the above defects, are there any other defects observed?",
              zh: "救援通道仲有冇其他欠妥？",
              note: "Brief Description : _________________",
              explain: "兜底記錄其他影響消防救援嘅欠妥，例如地下消防員升降機指示牌缺失或緊急車輛通道標誌褪色不清。",
              refs: "CoP 第 3.5 節",
              example: "地下入口冇清晰標示消防員升降機方向及 EVA 禁泊標誌。"
            }
          ]
        },
        {
          num: "5.",
          en: "Fire Resisting Construction",
          zh: "耐火結構（FRC，全 11 項）",
          items: [
            {
              id: "SC4-5-1",
              en: "Are there any defective or dilapidated materials resulting in inadequate fire resisting construction?",
              zh: "有冇防火物料失修爛咗，令耐火能力唔夠？",
              explain: "耐火牆、耐火樓板或防火包覆一旦剝落穿窿，火勢同高溫就會突破防火間格（compartmentation），由一間房迅速蔓延全層甚至全幢。",
              refs: "CoP 第 3.5 節",
              example: "電掣房耐火磚牆嚴重爆裂穿窿，防煙耐火性能失效。"
            },
            {
              id: "SC4-5-2",
              en: "Are there any ventilation ducts or other building services passing through compartment walls or floors breaching the requirements of fire resisting construction?",
              zh: "有冇風喉／水電喉穿過防火牆或樓板但冇做好防火封堵？",
              explain: "呢項係香港舊樓大火最常見嘅跨層蔓延元兇！水電喉、寬頻線或冷氣風喉穿過防火牆／樓板後，如果冇按規定裝**防火閘（fire damper）**或填實**認可防火封堵物料（fire stop）**，濃煙同火焰就會沿管道槽幾分鐘燒通十幾層！",
              refs: "CoP 第 3.5 節、FS Code",
              example: "各層電訊／水喉管道房樓板穿過多條電線同膠喉，周圍全係空隙完全冇封防火泥／防火板。"
            },
            {
              id: "SC4-5-3",
              en: "Are there any broken hinges or glass panels in fire doors?",
              zh: "防火門嘅門鉸或玻璃有冇爛？",
              explain: "防火門鉸斷裂會令門身下墜關唔實；防火門觀景窗玻璃爆裂或換咗普通玻璃，火一燒即爆開，濃煙即刻湧入走火梯。",
              refs: "CoP 第 3.5 節",
              example: "5 樓防煙門上鉸鬆脫令門角頂地關唔埋，玻璃窗亦出現裂紋。"
            },
            {
              id: "SC4-5-4",
              en: "Are there any defective or non-provision of self-closing mechanism in fire doors?",
              zh: "防火門閉門器有冇壞或者被人拆走？",
              explain: "防煙門設計要求「常關」——住戶或清潔工成日貪方便拆走閉門器或者用木楔頂住度門！一旦起火，開住嘅防煙門就等於完全冇防火門，濃煙直灌走火樓梯。",
              refs: "CoP 第 3.5 節",
              example: "走火梯防煙門個油壓閉門器漏油失效，推開後關唔實留返一條 10 cm 門縫。"
            },
            {
              id: "SC4-5-5",
              en: "Are there any broken or dilapidated fire doors or fire resisting glazing?",
              zh: "防火門或耐火玻璃有冇爛或者失修？",
              explain: "門扇腐爛、門框鬆脫、防煙條（intumescent / smoke seal）甩晒，都會令防火門喺火警中失去阻火隔煙功能。",
              refs: "CoP 第 3.5 節",
              example: "垃圾房防火門底端長期濕水腐爛穿窿，門邊防火膨脹膠條已完全脫落。"
            },
            {
              id: "SC4-5-6",
              en: "Is there any inadequate fire resistance of fire door or glazing?",
              zh: "防火門或玻璃嘅耐火時效夠唔夠？",
              explain: "例如有人把原本獲批具備規定耐火時效（FRP，如面對走火梯常見 1 小時）嘅實心防火門，私自換成薄身空心木門、百葉門或普通玻璃門，根本頂唔住火勢。留意按 **守則第 3.5.3 節**，即使係私人單位入口門，只要影響走火梯／公用走廊防火分隔，RI 亦須記錄入報告提請 BD 跟進。",
              refs: "CoP 第 3.5 節",
              example: "舊樓業主裝修時把面對走火梯嘅單位大門換成普通空心木門，欠缺應有耐火時效，RI 按守則 3.5.3 記錄入報告。"
            },
            {
              id: "SC4-5-7",
              en: "Are there any non-emergency services such as electric wires, cables and meters in the escape staircases and lobbies, without adequate fire protection?",
              zh: "走火梯同大堂入面有冇非緊急電線、電錶冇用防火箱包好？",
              explain: "走火樓梯應該係「零火載量」嘅安全空間。如果樓梯內掛滿非緊急電錶箱、外露電線或寬頻箱又冇用認可耐火圍封箱包好，一旦電線短路起火，走火梯本身就會變火場兼毒煙源！（留意：違例加裝或損毀原有防火箱屬 MBIS 欠妥；如屬早期舊樓原批則本來就冇圍封嘅舊電錶，升級圍封則多透過 Cap. 572 消防安全指示處理，見 PNBI 7 附錄 C。）",
              refs: "CoP 第 3.5 節、Cap. 572",
              example: "舊唐樓走火梯轉角牆身掛住 12 個電錶及一紮外露電線，完全冇裝防火門圍封箱保護。"
            },
            {
              id: "SC4-5-8",
              en: "Are there any damaged staircase enclosure such as walls, windows and doors including those for the protected lobby?",
              zh: "樓梯或防護大堂嘅圍封牆、窗、門有冇爛？",
              explain: "走火梯及防護大堂靠四面圍封牆、窗、門隔絕起火層嘅熱力同濃煙；任何一道牆裂穿、窗爛咗或門甩咗，成條逃生梯就會失守。",
              refs: "CoP 第 3.5 節",
              example: "走火梯圍封牆上嘅固定耐火玻璃窗碎咗一塊，只用紙皮封住。"
            },
            {
              id: "SC4-5-9",
              en: "Is there any obstruction to fire dampers or fire shutters for compartmentation?",
              zh: "防火閘或防火捲閘下面有冇雜物頂住降唔落？",
              explain: "防火捲閘降落路徑下面如果擺滿貨架、展示櫃或卡板，火警觸發時捲閘降唔到底，防火間格即刻失效！",
              refs: "CoP 第 3.5 節",
              example: "商場扶手電梯旁嘅防火捲閘正下方被商戶擺放貨架及雜物阻礙降落。"
            },
            {
              id: "SC4-5-10",
              en: "Is there any defective or blocked staircase top vents?",
              zh: "樓梯頂通風口有冇爛或者被人封死？",
              explain: "樓梯頂部通風口用嚟喺火警時把湧入樓梯嘅濃煙向上排出室外（防止樓梯變成儲滿毒煙嘅煙囪）。好多舊樓頂層業主怕漏水私自用水泥或鐵板封死通風口，極度危險！",
              refs: "CoP 第 3.5 節",
              example: "天台樓梯屋頂部嘅百葉通風口被人用膠板及矽膠完全封死防漏水，必須恢復原有通風面積。"
            },
            {
              id: "SC4-5-11",
              en: "Apart from the above defects, are there any other defects observed?",
              zh: "耐火結構仲有冇其他欠妥？",
              note: "Brief Description : _________________",
              explain: "兜底記錄其他耐火結構問題，例如機房防火牆欠妥或耐火包覆損毀。",
              refs: "CoP 第 3.5 節",
              example: "天台升降機房與樓梯屋之間嘅耐火分隔門損毀。"
            }
          ]
        }
      ]
    },

    // =========================================================================
    // SC5: Checklist for Drainage System
    // =========================================================================
    {
      id: "SC5",
      shortLabel: "SC5 排水",
      checklistNo: "Checklist No. SC5",
      footerNo: "Checklist No. SC 5",
      enTitle: "Checklist for Drainage System",
      zhTitle: "排水系統核對表",
      pdfUrl: `${PNBI7_PDF}#page=12`,
      columns: ["○ Yes and Reported", "□ No or Not Applicable", "Details refer to the report at Page No."],
      sections: [
        {
          num: "1.",
          en: "Sufficient Visual Inspection on Building Drainage System",
          zh: "樓宇排水系統充分目測",
          items: [
            {
              id: "SC5-1-1",
              en: "Has sufficient visual inspection from a close distance at representative areas of the drainage pipe been carried out?",
              zh: "有冇喺排水管代表位置近距離睇清楚？",
              noLabel: "Not sufficient. However, more information will be/ have been obtained in item (2) to support the observation",
              explain: "排水渠（污水渠、廢水渠、雨水渠、通氣管）嘅細微裂縫、托架生鏽或接駁位滲漏必須近距離睇先捉到。沙士（SARS）同新冠疫情都證明，排水管同隔氣彎失修唔單止係滴水滋擾，更係病菌氣溶膠垂直傳播嘅源頭！",
              refs: "CoP 第 3.6 節",
              example: "RI 檢查外牆天井、後巷及平台明裝鑄鐵渠管接口、托架及沙井周邊。"
            },
            {
              id: "SC5-1-2",
              en: "For any common drainage pipes inside private premises, has sufficient inspection from a close distance of the drainage pipes with minimum every 3 floor been carried out?",
              zh: "私人單位入面嘅公用渠：有冇最少每 3 層入屋近距離查一次？",
              noLabel: "No common drainage pipes inside private premises",
              explain: "好多舊樓嘅公用污水豎管（common soil/waste stack）行入私人廚廁管道槽入面！如果唔入單位抽查，成條公用渠喺牆入面爛晒都冇人知，所以屋宇署硬性定出「**最少每 3 層抽查一次**」嘅底線。",
              refs: "CoP 第 3.6 節",
              example: "18 層高大廈嘅公用糞渠行經各層單位廁所，RI 最少要安排進入 6 個隔開嘅樓層單位近距離檢驗。"
            }
          ]
        },
        {
          num: "2.",
          en: "If item 1 above could not be met:",
          zh: "如果做唔到第 1 項（補救方案）：",
          items: [
            {
              id: "SC5-2-1",
              en: "Would re-inspection be carried out at repair stage?",
              zh: "會唔會喺修葺搭棚階段補做複查？",
              explain: "如天井狹窄未搭棚或個別單位拒入，須寫明會於修葺搭棚或施工階段補查。",
              refs: "CoP 第 3.6 節",
              example: "窄光井內高層渠管無法近察，報告寫明修葺搭棚後由 RI 複查。"
            },
            {
              id: "SC5-2-2",
              en: "Have any other tests been carried out? (e.g. CCTV)",
              zh: "有冇做其他輔助測試？（例如 CCTV）",
              explain: "未能近距離睇到嘅暗渠或管道槽內渠管，可用 CCTV 內窺鏡、色水測試或水壓測試核實有冇爆裂滲漏。",
              refs: "CoP 第 3.6 節",
              example: "未能入屋嘅管道槽公用渠，從天台或沙井放 CCTV 鏡頭落去檢查內壁。"
            },
            {
              id: "SC5-2-3",
              en: "Any recent records of drainage pipes conditions?",
              zh: "有冇近期排水管狀況紀錄作參考？",
              explain: "若大廈近期剛更換過公用排水豎管並有試水紀錄，可作佐證參考。",
              refs: "PNBI 7 (SC1 Item 2)",
              example: "大廈 1 年前剛全幢更換過公用 UPVC 污水豎管並有完工測試相片。"
            }
          ]
        },
        {
          num: "3.",
          en: "Inspection on Underground Drainage System",
          zh: "地下排水系統檢驗",
          items: [
            {
              id: "SC5-3-1",
              en: "Has CCTV been carried out?",
              zh: "地下暗渠有冇做 CCTV 鏡頭檢測？",
              explain: "地下暗渠埋喺地底睇唔到，一旦裂開漏水會慢慢沖走地底泥土造成**路陷（washout）**、引發鼠患及污水倒灌！所以 **CCTV 管道檢測**係查地下渠最可靠嘅方法。",
              refs: "CoP 第 3.6 節、PNBI 7 附錄 C 附件 G",
              example: "打開地面沙井蓋放入爬行式 CCTV 鏡頭，拍到沙井 1 至沙井 2 之間陶土渠接駁位錯位兼樹根入侵。"
            },
            {
              id: "SC5-3-2",
              en: "Any recent records of underground drainage conditions?",
              zh: "有冇近期地下渠狀況紀錄？",
              explain: "如有近期 CCTV 光碟或通渠勘測報告，可作評估依據。",
              refs: "PNBI 7 (SC1 Item 2)",
              example: "大廈去年做過後巷地下渠重鋪及 CCTV 驗收。"
            },
            {
              id: "SC5-3-3",
              en: "Have any other methods been carried out to inspect the underground drainage?",
              zh: "有冇用其他方法查地下渠？（如色水／試水）",
              explain: "除 CCTV 外，亦可用打開沙井目測水流、色水測試（colour dye test）、水壓測試或煙霧測試輔助查證。",
              refs: "CoP 第 3.6 節",
              example: "於各層沖色水，喺地面沙井觀察有冇錯駁雨水渠或滲水出後巷地面。"
            }
          ]
        },
        {
          num: "4.",
          en: "Defects observed",
          zh: "見到嘅排水欠妥（5 主項＋6 類雜項 a–f）",
          items: [
            {
              id: "SC5-4-1",
              en: "Is there any visible leakage or potential leakage such as rusty support, dislocation of pipe joints?",
              zh: "有冇見到漏水或潛在漏水？（例如托架生鏽、駁口移位）",
              explain: "舊樓鑄鐵渠（cast iron pipe）非常重！金屬托架一旦鏽蝕斷裂，成條渠會下墜扯甩接口，輕則爆糞渠臭氣沖天，重則整段重鐵喉飛落街砸傷途人。",
              refs: "CoP 第 3.6 節",
              example: "後巷鑄鐵糞渠三個牆碼已鏽斷，管身向右移位兼接口滴污水。"
            },
            {
              id: "SC5-4-2",
              en: "Are there any blockages or overflow from the drainage system?",
              zh: "排水渠有冇塞死或倒灌滿瀉？",
              explain: "沙井或隔氣彎（trap）淤塞會令污水倒灌出地面、後巷或低層單位廁所，構成嚴重環境衞生危害。",
              refs: "CoP 第 3.6 節",
              example: "地下食肆對出沙井長期積滿凝固油脂，污水從井蓋縫溢流後巷。"
            },
            {
              id: "SC5-4-3",
              en: "Are there any discharge or untreated trade effluent, including hot water, into the drainage system or to external parts of the building or open area?",
              zh: "有冇把未處理嘅工商業污水（連熱水）直排入渠或排去屋外空地？",
              explain: "食肆油漬、工場酸鹼液或高溫熱水（未降溫）直排公渠，會令 UPVC 膠喉軟化變形、加速鑄鐵喉腐蝕、塞死隔油池兼污染環境。",
              refs: "CoP 第 3.6 節、Cap. 123I",
              example: "地下茶餐廳冇裝隔油池，滾油同熱水直排後巷明渠，令膠喉變形漏水。"
            },
            {
              id: "SC5-4-4",
              en: "Is there any misconnection to the public drainage systems?",
              zh: "有冇錯駁公渠？（例如污水駁落雨水渠，或雨水駁落污水渠）",
              note: "(e.g. Discharge of foul or waste water to the surface water drainage system or external parts of the building or open areas, or discharge of surface water to the foul water system)",
              explain: "香港實行**雨污分流**：把糞水／洗衣廢水錯駁落雨水渠，污水會直接排出維多利亞港污染海面；把天台雨水錯駁落污水渠，落黑雨時大量雨水會迫爆污水渠令全區污水倒灌！",
              refs: "CoP 第 3.6 節、Cap. 123I",
              example: "住戶私自將洗衣機去水喉駁入外牆雨水渠，導致後巷雨水沙井日日排出泡沬廢水。"
            },
            {
              id: "SC5-4-5",
              en: "Are there any misconnected drain pipes affecting sanitary or hygienic condition of the building?",
              zh: "有冇錯駁渠管影響大廈衞生？（例如冇隔氣彎、臭氣倒抽）",
              explain: "例如廢水渠未經隔氣彎（trap）直駁糞渠，或者反虹吸通氣管被違規截斷，會令糞渠臭氣同病菌直接倒抽入室內！",
              refs: "CoP 第 3.6 節、Cap. 123I",
              example: "舊樓廁所裝修時拆走 U 型隔氣彎或將反虹吸喉封死，引致全幢氣壓失衡、臭氣倒流。"
            },
            {
              id: "SC5-4-6",
              en: "Apart from the above defects, are there any other defects observed?",
              zh: "仲有冇其他排水欠妥？（a–f 六類：喉管／托架／沙井／明渠／通氣管頂格柵／雲母活瓣）",
              examples: [
                "a. Corrosion, leakage, deformation, displacement, damage and blockage of drain pipes and traps;",
                "b. Corrosion, loosening or breaking of metal brackets;",
                "c. Damage or blockage of manhole/septic tank;",
                "d. Broken of surface channel, gullies and catch pits;",
                "e. Missing drain pipes or grating at the top of ventilation pipes; and",
                "f. Deterioration or missing of mica flap in the fresh air inlet."
              ],
              explain: "呢 6 類雜項（a–f）好多小白會睇漏，但粒粒都好關鍵：\n• **a–d**：維持渠管、隔氣彎、托架、沙井、明渠及集水井完整排暢；\n• **e 通氣管頂格柵（grating）**：防止雀鳥築巢或垃圾跌入塞死通氣管，否則沖廁會產生虹吸抽乾全幢樓嘅隔氣水封；\n• **f 鮮風進氣口雲母活瓣（mica flap in fresh air inlet）**：佢係單向閥——只准鮮風吸入渠內平衡氣壓，**唔准渠內臭氣病菌倒噴出後巷**！塊雲母片碎咗唔見咗，後巷就會臭氣熏天兼散播病菌。",
              refs: "CoP 第 3.6 節、Cap. 123I",
              example: "天台糞渠通氣管頂冇裝網罩（e），同時後巷鮮風進氣口個雲母活瓣已經老化碎晒（f），兩項都要列入訂明修葺換新。"
            }
          ]
        }
      ]
    },

    // =========================================================================
    // SC6: Checklist for Unauthorized Building Works (UBW) / Change in Use
    // =========================================================================
    {
      id: "SC6",
      shortLabel: "SC6 違例/改用途",
      checklistNo: "Checklist No. SC6",
      footerNo: "Checklist No. SC 6",
      enTitle: "Checklist for Unauthorized Building Works (UBW) / Change in Use",
      zhTitle: "違例建築工程及更改用途核對表",
      pdfUrl: `${PNBI7_PDF}#page=14`,
      columns: ["○ Yes and Reported", "□ No or Not Applicable", "Details refer to the report at Page No."],
      sections: [
        {
          num: "1.",
          en: "UBW identified:",
          zh: "已識別嘅違例建築工程（UBW）及違例改用途（全 10 類）",
          items: [
            {
              id: "SC6-1-1",
              en: "Are there any unauthorised structures in the common parts and on roof top, flat roof, yard, lane or street?",
              zh: "公用部分、天台、平台、庭院或後巷街道有冇僭建物？",
              explain: "公用空間、天台屋、平台玻璃屋或後巷搭建物往往冇經結構計算、荷載超標、阻塞走火或妨礙訂明修葺搭棚，按 **BO §30D(5)(b)** 必須全數記錄報告 BD。",
              refs: "BO §30B、BO §30D(5)(b)、CoP 第 3.7 節",
              example: "天台加建 3 間鐵皮天台屋，兼 1 樓平台搭建大型玻璃屋。"
            },
            {
              id: "SC6-1-2",
              en: "Are there any unauthorised projections and signboards erected on the exterior of the building?",
              zh: "外牆有冇違例伸出物（如花籠）或違例招牌？",
              explain: "外牆違例花籠、大型違例招牌、未經批准冷氣架或伸縮簷篷長年風吹雨打，生鏽鬆脫會造成致命高空墮物（先對照 SC1 Item 2 睇有冇 MWCS 或 BO §39C 檢核紀錄）。",
              refs: "BO §39C、CoP 第 3.7 節",
              example: "外牆掛住多個大型無檢核生鏽鐵籠花架及廢棄違例招牌。"
            },
            {
              id: "SC6-1-3",
              en: "Are there any unauthorised alterations or additions affecting fire safety?",
              zh: "有冇影響消防安全嘅違例改建？（官方點名 9 種高危例子）",
              examples: [
                "門、鐵閘或捲閘阻礙逃生路線（Doors, gates or roller shutters obstructing escape routes）",
                "逃生路線圍封牆或防火分隔牆、樓板、天花有未受防火保護嘅開口（Unprotected openings at enclosure walls of exit routes or compartment walls, floors and ceilings）",
                "喺避火層搭建構築物（Structures on refuge floors）",
                "單梯樓閣樓開門直通唯一逃生樓梯（Door openings from cocklofts to exit staircases in single-staircase buildings）",
                "改動逃生路線、保護大堂或耐火結構，令消防安全不足（Alteration to escape routes, protected lobbies or fire resisting construction resulting in deficiencies in fire safety）",
                "喺天台／平台搭建構築物，令逃生途徑不足（Structures on main or flat roofs resulting in inadequate means of escape）",
                "喺天台／平台搭建構築物，令耐火結構不足（例如同指定作避火層嘅天台／平台之間防火分隔唔夠）（Structures on main or flat roofs resulting in deficiency in fire resisting construction such as inadequate fire separation between the structures concerned and the main or flat roof designated as a refuge floor）",
                "改動消防員升降機，或者消防同救援樓梯嘅大堂（Change in provision of fireman’s lift or lobby of the fire fighting and rescue stairway）",
                "拆走防火門、防火捲閘或其他耐火結構（Removal of fire doors, fire shutters or other fire resisting construction）"
              ],
              explain: "呢 **9 種消防違例改建**全部係香港歷年奪命大火嘅血淚教訓或預防紅線：\n\n**逐項對應真實火警／風險**\n• **1. 門／鐵閘／捲閘阻礙逃生**：舊樓火警摸黑逃生極易「塞死門口」；多宗舊樓傷亡訴訟均涉及阻塞或鎖死通往天台／後梯路線。\n• **2. 逃生圍封牆／分隔牆／樓板有無防護開口**：**1996 年嘉利大廈五級火（41 死、約 80 傷）**——更換升降機時拆走各層門令井道變「大煙囪」，火花點著雜物後濃煙火焰極速跨層蔓延。\n• **3. 避火層搭建構築物**：暫未見單一因避火層僭建直接釀成大型奪命火警嘅個案，但一旦封窗或堆放易燃物，最後避煙區會變「毒氣室」。\n• **4. 單梯樓閣樓開門直通唯一走火梯**：閣樓起火濃煙會直灌唯一生路；**2011 年花園街四級火（9 死）**有 7 人倒斃主樓梯，舊樓閣樓火警（如 2015 年 1 死 1 傷）亦曾於梯間發現死者。\n• **5. 改動逃生路線／保護大堂／耐火結構**：**2023 年北角英皇大廈劏房火警（2 死 2 傷）**等個案反映改間隔破壞耐火分隔會令濃煙提早攻入逃生路。\n• **6. 天台／平台構築物致逃生不足**：**2020 年廣東道唐樓火警（7 死）**曾被揭天台門反鎖及有天台屋出租；**2021 年紅磡衡豐樓天台鐵皮屋火警**有住客被迫爬出 8 樓簷篷跳樓逃生。\n• **7. 天台／平台構築物致防火分隔不足**：若天台本身係指定避火層，旁邊僭建鐵皮／木屋起火（類似 2016 年石排灣道、2021 年多宗天台屋火警），「安全區」會變起火源。\n• **8. 改動消防員升降機或救援樓梯大堂**：屬預防性救援紅線（暫無單一公開大火淨歸因於此項）；一旦縮細或改用非防火門，會拖慢消防上樓救人兼令濃煙倒灌。\n• **9. 拆走防火門／防火捲閘／耐火結構**：**2024 年華豐大廈三級火（5 死、約 40 傷）**調查指部分防火門違規或損壞；**2008 年嘉禾大廈五級火（4 死含 2 名消防員、逾 50 傷）**亦有住客反映高層防火門長期打開。",
              refs: "BO §24、CoP 第 3.7 節、PNBI 7 (SC4)",
              example: "單梯舊唐樓 1 樓閣樓私自開咗一道普通木門直出走火樓梯，同時 3 樓有人拆走防煙門改裝鐵閘。"
            },
            {
              id: "SC6-1-4",
              en: "Are there any unauthorised alterations or additions of structural system?",
              zh: "有冇違例改動或加建主體結構？（如拆主力牆）",
              explain: "例如私自拆除主力牆／剪力牆、喺樓板開大窿加內部樓梯、拆走結構柱樑或隨意加建鋼閣樓，會直接破壞整幢樓嘅傳力路徑及抗風抗震穩定性。",
              refs: "BO §14、CoP 第 3.7 節",
              example: "地下商舖打通兩間舖位時未經批准拆除中間一道結構主力牆。"
            },
            {
              id: "SC6-1-5",
              en: "Are there any unauthorised alterations or additions of drainage system?",
              zh: "有冇違例改動或加建排水渠？",
              explain: "私自改動公用豎管、鑿穿樓板加新糞渠或亂駁雨污渠，會造成長期滲水、結構鏽筋及衞生播毒隱患。",
              refs: "Cap. 123I、CoP 第 3.7 節",
              example: "單位加裝多組暗渠並將新污水喉直接插入外牆雨水渠。"
            },
            {
              id: "SC6-1-6",
              en: "Is there any unauthorised alteration of external walls or parapets?",
              zh: "外牆或護牆（Parapets）有冇被人私自改動？",
              explain: "例如拆低或拆走天台／平台護牆（引致高空墮人風險），或未經批准喺外牆開大窗洞／改動承重外牆。",
              refs: "PNBI 6、CoP 第 3.7 節",
              example: "天台住戶拆除部分石屎護牆改裝開合式鐵閘通往隔離天台。"
            },
            {
              id: "SC6-1-7",
              en: "Is there any unauthorised removal or alteration of provisions for barrier free access for people with disability?",
              zh: "有冇違例拆改殘疾人士無障礙設施？（如拆走輪椅斜道）",
              explain: "無障礙斜道、觸覺引路帶、暢通易達洗手間同扶手係法定核准設施，私自拆走（例如拆走商場斜道改擺鋪位）屬違法且剝奪殘疾人士及長者基本出入權。",
              refs: "B(P)R Reg. 72、CoP 第 3.7 節",
              example: "大廈入口原有輪椅斜道被人拆除改建為花槽或商舖梯級。"
            },
            {
              id: "SC6-1-8",
              en: "Are there any alterations or additions to balconies, canopies or other approved projections of the building?",
              zh: "原批嘅露台、簷篷或其他伸出物有冇被人私自改建加建？",
              explain: "核准露台同簷篷多屬**懸臂結構**，設計安全餘量本來就有限；業主私自封窗、砌磚牆、加厚地台石屎或在簷篷上起屋擺重物，極易令懸臂超載斷裂倒塌（同步對應 SC8 Item 7 及 SC9 Item 5）。",
              refs: "PNBI 6、PNBI 7 (SC8、SC9)",
              example: "多個樓層業主將開放式懸臂露台砌磚牆封密並改做廚房擺雪櫃洗衣機。"
            },
            {
              id: "SC6-1-9",
              en: "Are there any signs of suspected subdivision of flats?",
              zh: "有冇疑似「劏房」跡象？（多門洞／一排門鐘／多組電錶或去水喉）",
              examples: [
                "同一單位出現多個門洞、一排門鐘、多組電錶或多條新駁去水喉（Presence of many flat door openings, door bells, electricity meters or drain pipe connections）"
              ],
              explain: "就算 RI 只係驗公用部分冇入私人單位，喺公用走廊同外牆一眼見到**一戶有四五個門洞、一排門鐘、多組獨立電錶或外牆密密麻麻新駁去水喉**，就係強烈疑似劏房跡象！劏房常伴隨超載砌磚間牆、加高地台、改渠滲水同破壞防火門，RI 必須如實記錄提示 BD。",
              refs: "CoP 第 3.7 節、BO §24",
              example: "2 樓 A 室原圖只有 1 個單位，但走廊牆身出現 5 個獨立門鐘、5 個電錶，外牆亦多出 4 組新接駁污水喉。"
            },
            {
              id: "SC6-1-10",
              en: "Is there any unauthorized change in use affecting structural or fire safety?",
              zh: "有冇影響結構或消防嘅違例改用途？（貯危險品／超載／超走火人數）",
              examples: [
                "貯存危險品（Storage of hazardous materials）",
                "超出原批房間／樓層嘅逃生人數上限或設計活荷載（Exceeding the approved capacity in terms of means of escape and/or imposed load of a room or storey）"
              ],
              explain: "唔同用途嘅設計活荷載（imposed load）同走火人數（MOE capacity）差好遠！例如把寫字樓（活荷載 3.0 kPa）違例改做重貨倉、補習社、派對房間或貯存危險易燃品，會導致樓板超載爆裂或走火梯容納唔切人群！",
              refs: "BO §25、CoP 第 3.7 節",
              example: "舊商住樓或商廈低層單位原批住宅／寫字樓，但現況違例改作貯存大量天拿水（危險品）及重型貨架嘅貨倉。"
            }
          ]
        },
        {
          num: "2.",
          en: "Assessment to the UBW/Change in Use",
          zh: "違例建築工程／改用途之危險評估（4 項即時通報觸發條件）",
          items: [
            {
              id: "SC6-2-1",
              en: "Does the UBW/Change in Use constitute obvious hazard or danger to life or property?",
              zh: "會唔會對人命或財產構成明顯危險？",
              noLabel: "No",
              explain: "呢 4 條直接對應 **BO §30D(5)** 及 **2023 版作業守則第 3.7.2(B) 節**嘅**即時通報屋宇署（Immediate Notification to BA）**觸發條件！只要答「Yes」，RI 唔可以慢慢等到交總檢驗報告先報，而必須**即時通報屋宇署**採取緊急執法行動！\n\n**見到 UBW 洗唔洗強制喺 MBIS 修葺時一併拆走？（BO §30B vs §24）**\n• **① 一般無即時危險嘅 UBW（如 PNBI 7 樣本報告）**：**唔強制**跟 MBIS 修葺拆！RI 只需記錄入報告並 **advise 業主拆除**，就算業主唔順便拆，只要 MBIS 本身嘅訂明修葺做妥，RI 仍可交 **MBI 4** 結案。但**唔等於合法**——屋宇署日後仍可另按 **BO §24** 發清拆令。\n• **② 中本節 4 大高危條件**：唔可以淨係 advise 完事——必須**即時報 BA** 並提醒業主做緊急安全措施，BD 可另按 §24 等執法。\n• **③ 阻住修葺施工，或令構件超載唔安全**：必須喺修葺方案安排卸載／移除／處理，先令樓宇回復安全同交到貨。\n（MBIS 屬 BO §30B「令樓宇安全」，清拆僭建屬 BO §24 另一條法定權力；業主若順便自願清拆，須喺完工報告另行記錄。）",
              refs: "BO §24、BO §30B、BO §30D(5)、CoP 第 3.7.2(B) 節",
              example: "外牆大型違例金屬招牌支架已鏽斷半天吊，隨時跌落馬路砸中途人，必須即時報 BA。"
            },
            {
              id: "SC6-2-2",
              en: "Is the parent structure overloaded and shows serious signs of distress?",
              zh: "主體結構係咪已經超載兼出現嚴重受力異常？",
              noLabel: "No",
              explain: "當僭建物或違例改用途已經令原主體結構出現嚴重裂縫、明顯下垂變形或壓碎，代表隨時有結構倒塌危機，必須即時報 BA。",
              refs: "CoP 第 3.7.2(B) 節、CoP 第 4 章",
              example: "天台違例混凝土屋下方嘅主樑出現嚴重彎曲及剪力斜裂。"
            },
            {
              id: "SC6-2-3",
              en: "Do the UBWs constitute serious environmental nuisance or health hazard?",
              zh: "啲僭建會唔會造成嚴重環境滋擾或衞生危害？",
              noLabel: "No",
              explain: "例如違例改渠導致糞水持續四溢、嚴重惡臭積水滋生蚊蟲鼠患，危害公眾健康，須即時通報跟進。",
              refs: "CoP 第 3.7.2(B) 節",
              example: "違例劏房錯駁渠管導致污水不斷湧出後巷及公用走廊。"
            },
            {
              id: "SC6-2-4",
              en: "Are there any UBW under construction during inspection?",
              zh: "驗樓嗰陣有冇僭建「仲起緊（施工中）」？",
              noLabel: "No",
              explain: "「施工中僭建（UBW in progress）」係屋宇署頭號即時執法目標——趁未起好叫停同清拆最有效，亦防止施工期間破壞主體結構或高空墮物！RI 一見到必須即時通報 BA。",
              refs: "CoP 第 3.7.2(B) 節",
              example: "RI 上天台驗樓時撞正工人焊緊鐵架起新天台屋，必須即時通報屋宇署。"
            }
          ]
        }
      ]
    },

    // =========================================================================
    // SC7: Checklist for Curtain Wall
    // =========================================================================
    {
      id: "SC7",
      shortLabel: "SC7 幕牆",
      checklistNo: "Checklist No. SC7",
      footerNo: "Checklist No. SC 7",
      enTitle: "Checklist for Curtain Wall",
      zhTitle: "幕牆核對表",
      pdfUrl: `${PNBI7_PDF}#page=16`,
      columns: ["○ Yes and Reported", "□ No or Not Applicable", "Details refer to the report at Page No."],
      sections: [
        {
          num: "1.",
          en: "Sufficient Visual Inspection",
          zh: "充分近距離目測（室外＋室內對應部位）",
          items: [
            {
              id: "SC7-1-1",
              en: "Has sufficient visual inspection from a close distance at representative areas been carried out?",
              zh: "有冇喺幕牆代表位置近距離睇清楚？",
              noLabel: "Not sufficient. However, more information will be/ have been obtained in item (2) to support the observation",
              explain: "幕牆（Curtain Wall）係整幅懸掛喺樓板外緣嘅輕質金屬玻璃系統，受力、防水同防火邏輯同石屎牆完全唔同，所以唔可以用 SC2 代替，必須用 SC7 獨立驗。",
              refs: "CoP 第 3.3 節、PNBI 7 (SC1、SC2)",
              example: "商廈玻璃幕牆利用吊船（gondola）或高空工作台喺代表性樓層近距離檢驗玻璃板、膠縫同可開窗扇。"
            },
            {
              id: "SC7-1-2",
              en: "If obvious defects were found on the corresponding external surfaces, has sufficient visual inspection of the curtain wall from internal areas been carried out?",
              zh: "如果外面見到明顯欠妥，有冇入室內對應位查埋幕牆背面？",
              noLabel: "Not sufficient. However, more information will be/ have been obtained in item (2) to support the observation",
              explain: "**呢條係 SC7 最核心嘅工程原理！** 幕牆最致命嘅承重組件——**樓板邊鋼托架（bracket）、膨脹錨栓（anchor bolt）、以及樓板邊防火封堵（fire stop）**——全部藏喺玻璃背面！室外淨係睇到表皮，一旦外面見到玻璃移位、膠縫裂或滲水，必須入室內拆開對應窗邊飾板或假天花查背面固定件同防火封堵！\n\n**私人樓宇幕牆算唔算公用？RI 點入人哋單位查？**\n• **算唔算公用要睇公契（DMC）**：多數分層住宅／商廈，幕牆屬大廈外牆公用部分，屋宇署按 **BO §30B(3)** 發通知畀**全體業主／法團（OC）**；若係單一業權或公契劃為某業主專屬外牆，則按 **BO §30B(4)** 發畀該外牆業主。\n• **點入單位查背面？**：①正常做法係由**法團／管理處預約協調**業主或租戶開門（查完復原飾板／假天花）；②如果通知係按 **BO §30B(3)** 發畀法團，法團通知相關業主／佔用人後對方仍無合理辯解**拒絕合理通往或使用處所**，即違反 **BO §39B(1)**，按 **BO §40(4B)** 屬刑事罪行（最高可處**第 3 級罰款及監禁 6 個月**）；③若真係暫時入唔到，RI 須如實記錄受阻情況，並按 **Item 2（其他輔助測試／方法）** 跟進及通報屋宇署。",
              refs: "CoP 第 3.3 節、BO §30B(3)/(4)、BO §39B(1)、BO §40(4B)",
              example: "室外見到 12 樓幕牆耐候膠開裂兼有水漬，法團／管理處預約 12 樓辦公室配合開門後，RI 拆開窗邊假天花，發現樓板邊鋼托架嚴重生鏽兼防火封堵脫落！"
            }
          ]
        },
        {
          num: "2.",
          en: "If item 1 above could not be met:",
          zh: "如果做唔到第 1 項（補救方案）：",
          items: [
            {
              id: "SC7-2-1",
              en: "Would re-inspection be carried out at repair stage?",
              zh: "會唔會喺修葺搭棚階段補做複查？",
              explain: "未能於驗樓階段動用吊船全數近察時，須列明修葺階段利用吊船近距離複查。",
              refs: "CoP 第 3.3 節",
              example: "報告寫明修葺階段開吊船更換密封膠時，同步全幅近距離複核所有玻璃面板及窗鎖。"
            },
            {
              id: "SC7-2-2",
              en: "Have any other tests been carried out?",
              zh: "有冇做過其他輔助測試？",
              explain: "例如結構膠黏結力測試、淋水滲漏測試或紅外線熱成像檢測背面滲水。",
              refs: "CoP 第 3.3 節",
              example: "對滲水幕牆做淋水測試（water hose test）定位漏水膠縫。"
            },
            {
              id: "SC7-2-3",
              en: "Any recent records of conditions?",
              zh: "有冇近期幕牆狀況紀錄？",
              explain: "商廈往往有定期洗窗／吊船保養報告或近年幕牆維修紀錄，可作佐證參考。",
              refs: "PNBI 7 (SC1 Item 2)",
              example: "物管提供 1 年前幕牆專業承建商吊船全面檢修及重打密封膠紀錄。"
            }
          ]
        },
        {
          num: "3.",
          en: "Defects observed",
          zh: "見到嘅幕牆欠妥（全 6 類）",
          items: [
            {
              id: "SC7-3-1",
              en: "Are there any defects observed?",
              zh: "有冇見到幕牆欠妥？（玻璃／固定件／密封膠／防火封堵／窗鎖撐鉸／背面滲水）",
              examples: [
                "玻璃板開裂、鬆脫、破損或缺失（Cracked, loose, broken or missing glass panes）",
                "固定件鏽蝕或鬆脫（Corroded or loose fixings）",
                "密封膠欠妥或老化（Defective sealants）",
                "樓板邊防火封堵欠妥或鬆脫（Defective fire stop）",
                "窗鎖或撐鉸欠妥（Defective locking devices / bar hinges）",
                "幕牆背面有滲水跡象（Signs of water leakage behind curtain wall）"
              ],
              explain: "每類欠妥背後都有致命風險：\n• **玻璃板裂／鬆／破／缺** & **固定件鏽蝕鬆脫**：高空爆玻璃或整幅幕牆玻璃飛落街可即時致命；\n• **密封膠（sealants）欠妥**：結構膠（structural silicone）拉住玻璃唔跌，耐候膠防水，膠老化就會滲水兼掉玻璃；\n• **防火封堵（fire stop）欠妥**：幕牆掛喺樓板外緣，樓板邊同幕牆之間條縫若冇填實防火棉＋防火封堵，起火時火焰同濃煙會喺幕牆背面**瞬間跨層向上蔓延**！\n• **窗鎖及撐鉸欠妥**：幕牆內嘅可開窗扇靠鎖同撐鉸防墜（留意：幕牆連同其可開窗扇係歸 **MBIS** 驗樓規管，唔屬 MWIS 驗窗！）；\n• **幕牆背面滲水跡象**：代表防水失守，會暗中鏽蝕埋喺樓板邊嘅鋼托架同錨栓。",
              refs: "CoP 第 3.3 節、CoP 第 3.5 節",
              example: "檢查幕牆時發現樓板邊防火封堵鬆脫留出 50 mm 空隙，同時兩扇可開幕牆窗四連桿撐鉸鏽蝕鬆動，須全部列入修葺。"
            }
          ]
        }
      ]
    },

    // =========================================================================
    // SC8: Checklist for Cantilevered Projecting Structures
    // =========================================================================
    {
      id: "SC8",
      shortLabel: "SC8 懸臂構件",
      checklistNo: "Checklist No. SC8",
      footerNo: "Checklist No. SC 8",
      enTitle: "Checklist for Cantilevered Projecting Structures",
      zhTitle: "懸臂伸出構築物核對表",
      pdfUrl: `${PNBI7_PDF}#page=17`,
      columns: ["○ Yes and Reported", "□ No or Not Applicable", "Details refer to the report at Page No."],
      sections: [
        {
          num: "1.",
          id: "SC8-1",
          jumpToSc: "SC9",
          en: "Type of Cantilevered Projecting Structures",
          zh: "懸臂伸出構築物類別（露台／外廊請轉填 SC9）",
          note: "Canopy / Fins / Features / A/C Platform / Drying Rack / Planter Box*\n(Please refer to Checklist No. SC9 for inspection of Balcony/Verandah)",
          hasBoxes: false,
          pageLineOnly: true,
          explain: "先標明今張表係驗邊類懸臂伸出構築物（可刪去不適用者）：**簷篷（Canopy）、鰭狀飾件（Fins）、特色構件（Features）、冷氣機平台（A/C Platform）、晾衣架（Drying Rack）、花盤架（Planter Box）**。若屬露台／外廊則另填 **SC9**。\n\n**SC8 權責點劃？（PNBI 6 第 2、3、5 段——多數成件跟外牆一刀切）**\n• **由「公用外牆」伸出 → BO §30B(3)**：即使花盤架、冷氣機台或窗簷就喺某單位窗邊，只要黐住公用外牆就一併當公用部分，通知發畀**全體業主／法團（OC）**；\n• **由「非公用外牆」伸出 → BO §30B(4)**：例如地舖／商場或單一業主專屬外牆伸出嘅簷篷，通知發畀**該外牆業主**；\n• **個別業主依 BO 自己起嘅伸出物 → BO §30B(5)**：屋宇署亦可直接向**該業主**發通知。\n\n**同 SC9 有咩分別？**\n• **SC8** 驗「掛喺外牆外面、唔畀人日常行上去企」嘅伸出物——所以冇護牆／欄杆項，但獨有**臨街懸臂板式簷篷開鑿＋取芯（第 3 節）**同整節**金屬構件（第 5 節）**，而且通常成件跟外牆一刀切；\n• **SC9** 驗「單位人每日行出去企」嘅露台／外廊——權責劃得更細碎（連同一幅實心護牆都要斬開內面歸單位 §30B(5)、外面歸外牆 §30B(3)／(4)），多咗**護牆內面／金屬欄杆／玻璃欄障**防墮風險，同專捉**拆護牆、砌牆封窗、倒高地台同改用途**。",
          refs: "PNBI 6、PNBI 7 (SC3 Item 4、SC9)",
          example: "商住樓 1 樓臨街有一幅 12 米長懸臂石屎簷篷，剔選「Canopy」並填寫本表。"
        },
        {
          num: "2.",
          en: "Sufficient Visual Inspection",
          zh: "充分近距離目測及揭露",
          items: [
            {
              id: "SC8-2-1",
              en: "Has sufficient visual inspection from a close distance at representative areas been carried out?",
              zh: "有冇近距離睇清楚同揭露？（舊表純懸臂全揭露、其他 30%；實務跟 2023 守則 3.4.2(B)）",
              note: "(Cantilevered slab type structure shall be fully exposed for inspection while other structure shall be at least 30% exposed for inspection.)",
              noLabel: "Not sufficient",
              explain: "臨街舊簷篷板底同根部成日被地舖招牌、燈箱、鋁板假天花包到實一實！唔拆開揭露根本睇唔到頂部積水同底面爆筋。按 **2023 版作業守則 3.4.2(B)**，純懸臂板須盡力 **100%** 揭露，樑板式懸臂至少 **30%** 揭露。",
              refs: "CoP 第 3.4.2(B) 節",
              example: "地舖鋁板天花完全封住臨街懸臂石屎簷篷底，驗樓時必須拆開假天花全面揭露板底及根部支承。"
            }
          ]
        },
        {
          num: "3.",
          en: "Cantilevered slab canopy projecting over street",
          zh: "伸出街道上方嘅懸臂板式簷篷（其他類別伸出物不適用）",
          note: "(Not applicable for other type of projections)",
          items: [
            {
              id: "SC8-3-1",
              en: "Has the concrete cover at suitable locations at the root of the canopy immediately adjoining the parent structure been opened up with site measurement taken for below?",
              zh: "有冇喺貼牆根部開鑿石屎實測：(i) 找平層厚度、(ii) 保護層、(iii) 鋼筋尺寸？",
              examples: [
                "i. Screeding thickness（找平層厚度）",
                "ii. Cover of the reinforcement（鋼筋保護層厚度）",
                "iii. Size of the reinforcement（鋼筋直徑／尺寸）"
              ],
              explain: "**呢項係全套 SC1–SC9 最關鍵嘅結構開鑿要求！** 點解一定要喺**根部（root）**開鑿量呢三樣嘢？因為懸臂板最大彎矩（bending moment）就喺根部頂面！\n• **找平層過厚**：業主多年重複鋪防水同水泥找平層，死荷載暴增隨時壓斷簷篷；\n• **保護層過厚（頂筋放得太低）**：有效深度 d 變細，抗彎承載力急跌；保護層過薄則加速頂筋鏽蝕；\n• **鋼筋尺寸**：核實頂筋有冇嚴重鏽幼或同原圖唔符！\n**留意 2023 版作業守則 3.4.2(B)(d)–(e)**：除開鑿量度外，現行守則更要求加做**混凝土取芯（core sampling）**，且開鑿抽樣頻率為每幅簷篷最少 **2 處**或每 **6 米 1 處**（取較多者）。",
              refs: "CoP 第 3.4.2(B)(d)–(e) 節、PNBI 7 附錄 C 附件 H",
              example: "一幅 10 米長臨街懸臂簷篷，按 2023 守則於根部開鑿 2 處實測，發現找平層厚達 150 mm（原圖只批 25 mm）兼頂筋保護層達 75 mm，有效深度大減，必須即刻觸發詳細調查（DI）及卸載！"
            },
            {
              id: "SC8-3-2",
              en: "Have information from building records as below been verified on site?",
              zh: "有冇現場拉尺核對原圖嘅 (i) 跨度（Span）同 (ii) 板厚？",
              examples: [
                "i. Span（懸臂跨度）",
                "ii. Thickness of slab（石屎板厚度）"
              ],
              pageLine: false,
              explain: "懸臂彎矩同跨度平方（L²）成正比！如果現場實際跨度比原圖長咗，或者板厚比原圖薄咗，彎矩同剪力會幾何級數惡化，所以必須現場拉尺核對原批准結構圖。",
              refs: "CoP 第 3.4.2(B) 節",
              example: "原圖批出跨度 1.2 m、板厚 150 mm，現場實測跨度 1.5 m（超長 25%），彎矩暴增超過 50%！"
            }
          ]
        },
        {
          num: "4.",
          en: "RC Elements",
          zh: "鋼筋混凝土（RC）構件（對應圖 1 ①②③）",
          items: [
            {
              id: "SC8-4-1",
              en: "Are there any cracks or sign of distress along the support of cantilevered slab? (item no. ② in the Diagram 1)",
              zh: "懸臂板支承根部沿線有冇裂縫或受力異常？（圖 1 ②）",
              explain: "**圖 1 ②（支承根部）出現平行於牆身嘅張拉裂縫，係懸臂板即將脆性倒塌嘅最高危警號！** 一旦見到，往往要即時搭臨時支撐（propping）、圍封下方行人路並即時通報屋宇署及啟動詳細調查（DI）。",
              refs: "CoP 第 3.4.2(B) 節、CoP 第 4.3.1 節",
              example: "簷篷根部與主牆交界頂面出現貫通橫向裂縫兼有鏽水滲出，代表頂部主筋可能已嚴重鏽蝕屈服。"
            },
            {
              id: "SC8-4-2",
              en: "Apart from the above defects, are there any other defects observed? (item no. ① and ③ in the Diagram 1)",
              zh: "板底（①）同板面（③）仲有冇其他欠妥？（磚批盪／裂剝落／離層／露筋／蜂窩／移位）",
              examples: [
                "a. Defective tiles/rendering;",
                "b. Cracks or spalling;",
                "c. Delamination;",
                "d. Exposed reinforcement;",
                "e. Voids and honeycombing; and",
                "f. Deformation or displacement."
              ],
              explain: "檢查懸臂板**板底（① Soffit）**及**板面（③ Surface）**嘅 6 類常見 RC 病灶：飾面空鼓會高空墮物，板面裂縫會令雨水滲入鏽蝕頂筋，明顯下垂變形（f）更顯示結構剛度已嚴重下降。",
              refs: "CoP 第 3.4.2(B) 節",
              example: "簷篷板底（①）大面積批盪離層兼露筋生鏽，板面（③）防水層龜裂。"
            }
          ]
        },
        {
          num: "5.",
          en: "Metal Elements",
          zh: "金屬構件",
          items: [
            {
              id: "SC8-5-1",
              en: "Is there any rust or corrosion observed?",
              zh: "金屬構件有冇生鏽或腐蝕？",
              explain: "金屬簷篷、冷氣機鐵架、晾衣架及金屬花盤架暴露喺室外風雨中，角鐵同拉桿一旦鏽薄穿窿，承載力會急跌。",
              refs: "CoP 第 3.4 節",
              example: "冷氣機金屬托架角鐵焊口位嚴重生鏽起層。"
            },
            {
              id: "SC8-5-2",
              en: "Apart from the above defects, are there any other defects observed?",
              zh: "除咗生鏽，仲有冇其他欠妥？（失修／固定件鬆脫／變形移位）",
              examples: [
                "a. Dilapidation;",
                "b. Loose or defective fixing; and",
                "c. Deformation or displacement."
              ],
              explain: "金屬伸出物全靠拉爆螺絲／化學錨栓同焊縫拉住牆身，固定件鬆脫或整體下垂變形隨時會整件墜街。",
              refs: "CoP 第 3.4 節",
              example: "金屬簷篷頂部拉桿膨脹螺絲鬆出牆身 10 mm，簷篷向外傾斜。"
            }
          ]
        },
        {
          num: "6.",
          en: "Surface Drainage (item no. ④ in the Diagram 1)",
          zh: "表面排水系統（圖 1 編號 ④）",
          items: [
            {
              id: "SC8-6-1",
              en: "Are there any leaking or broken drainage pipe?",
              zh: "去水喉有冇漏水或爆裂？",
              explain: "簷篷去水喉爆裂漏水會長年浸濕板底同支承根部，加速頂部主筋生鏽。",
              refs: "CoP 第 3.4.2(B) 節",
              example: "簷篷去水口接駁落水喉接口爆裂，落雨時污水直沖牆身及簷篷根部。"
            },
            {
              id: "SC8-6-2",
              en: "Are there any defects observed in the supporting frame?",
              zh: "去水喉托架有冇生鏽或鬆脫？",
              explain: "排水喉托架生鏽鬆脫會扯斷去水喉，亦有高空墮物風險。",
              refs: "CoP 第 3.6 節",
              example: "簷篷底去水喉金屬吊碼鏽斷，喉管下垂變形。"
            },
            {
              id: "SC8-6-3",
              en: "Are there any blockages observed?",
              zh: "去水口或去水喉有冇塞住？",
              explain: "**去水淤塞係懸臂簷篷嘅「雙重致命傷」！** 一來積水（ponding）大幅增加額外水重荷載（100 mm 深積水等於每平方米加 1 kPa 荷載），二來積水長年滲入根部鏽蝕頂部主筋！",
              refs: "CoP 第 3.4.2(B) 節",
              example: "簷篷去水口塞滿落葉同冷氣機滴水垃圾，落大雨時變成「水池」積水 120 mm 深。"
            },
            {
              id: "SC8-6-4",
              en: "Apart from the above defects, are there any other defects observed?",
              zh: "表面排水仲有冇其他問題？",
              note: "Brief Description : _________________",
              explain: "例如簷篷頂面坡度倒斜（backfall）導致長期積水、欠缺去水格柵等。",
              refs: "CoP 第 3.4.2(B) 節",
              example: "簷篷表面找平層坡度向主牆根部倒斜（backfall），雨水倒流積聚於靠牆根部。"
            }
          ]
        },
        {
          num: "7.",
          en: "Unauthorised Building Works",
          zh: "違例建築工程（對懸臂安全影響）",
          items: [
            {
              id: "SC8-7-1",
              en: "Are there any unauthorised building works?",
              zh: "有冇違例工程？（加厚飾面／改用途／其他）",
              note: "Details: thickened finishes / Change in use / or ____________________*",
              explain: "喺懸臂簷篷上面加厚地台找平層、違例加裝大型冷氣散熱機、招牌、鐵皮屋或將簷篷當平台擺重物，係香港舊樓簷篷倒塌嘅頭號人為元兇！",
              refs: "PNBI 7 (SC6)、CoP 第 3.4.2(B) 節",
              example: "地舖喺 1 樓臨街懸臂簷篷頂擺放 6 部大型商用冷氣散熱機並加裝圍欄當貯物平台。"
            },
            {
              id: "SC8-7-2",
              en: "Have the building works found deviated from the building records constituted obvious hazard or danger?",
              zh: "同原圖唔同嘅改動會唔會構成明顯危險？",
              explain: "對應即時通報 BA 門檻——如偏離紀錄已構成明顯結構倒塌或高空墮物危險，須即時通報屋宇署。",
              refs: "BO §30D(5)(a)、CoP 第 3.7.2(B) 節",
              example: "簷篷邊違例加掛超重鐵招牌，支架已扯裂簷篷邊緣石屎。"
            },
            {
              id: "SC8-7-3",
              en: "Have the deviations caused the structure overloaded or seriously impaired the safety of the structure?",
              zh: "呢啲改動有冇令構築物超載或嚴重削弱安全？",
              explain: "只要懷疑超載或安全被嚴重削弱，就必須觸發 Item 8 嘅詳細調查（DI）及安排清拆卸載。",
              refs: "CoP 第 4.3.1 節",
              example: "加厚至 180 mm 嘅找平層令懸臂死荷載遠超原設計上限，嚴重削弱安全系數。"
            }
          ]
        },
        {
          num: "8.",
          en: "Assessment",
          zh: "整體安全評估",
          items: [
            {
              id: "SC8-8-1",
              en: "Is there any overloading to the cantilevered projecting structure observed?",
              zh: "有冇見到懸臂構築物超載？",
              noLabel: "No",
              explain: "綜合根部開鑿結果（找平層厚度）、積水情況同額外違例荷載（冷氣機／招牌／花槽），明確表態有冇超載。",
              refs: "CoP 第 4.3.1 節",
              example: "確認簷篷因厚找平層及多部大型冷氣機而明顯超載。"
            },
            {
              id: "SC8-8-2",
              en: "Is the cantilevered projecting structure safe?",
              zh: "呢個懸臂構築物安唔安全？",
              noLabel: "No",
              explain: "RI 必須作出清晰專業表態——安全定唔安全；如「No」，須按 **BO §30D(5)(a)** 及 **CoP 第 4.3.4 節**即時通報 BA 並安排臨時緊急措施（如圍封、卸載或支撐）。",
              refs: "BO §30D(5)(a)、CoP 第 4.3.1 節、CoP 第 4.3.4 節",
              example: "因根部出現貫通裂縫及嚴重超載，評定為不安全（No），即時通知法團圍封行人路並通報 BA。"
            },
            {
              id: "SC8-8-3",
              en: "Is further testing or detailed investigation recommended? (Reference shall be made to Section 4.3.1 of the Code)",
              zh: "建唔建議做進一步測試或詳細調查？（參閱守則 4.3.1）",
              noLabel: "No",
              explain: "對應 **2023 版作業守則第 4.3.1 節**——凡發現懸臂構件有超載、支承裂縫、嚴重露筋或偏離原圖影響安全，RI 必須建議詳細調查（DI），包括取芯抗壓測試、鋼筋掃描、結構承載力復核及設計加固／清拆方案（展開前須按 Cap. 123P 第 18 條提交建議書獲 BA 認同；RI 可按第 21 條聘請專家協助，但仍負個人責任）。",
              refs: "Cap. 123P 第 18 條、Cap. 123P 第 21 條、CoP 第 4.3.1 節、PNBI 7 (SC1 Item 5)",
              example: "建議啟動守則 4.3.1 詳細調查，由 RI 統籌（需要時聘請結構專家／RSE 協助，並由 RI 負個人責任）復核簷篷抗彎及抗剪承載力。"
            }
          ]
        }
      ],
      diagram: {
        title: "Diagram 1 : Inspection Items for Cantilevered Projecting Structures",
        zhTitle: "圖 1：懸臂伸出構築物檢驗項目（①–④）",
        svg: `<svg viewBox="0 0 580 230" width="100%" role="img" aria-label="SC8 Diagram 1: Cantilevered Projecting Structure Inspection Items 1 to 4">
          <defs>
            <linearGradient id="sc8Wall" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#cbd5e1"/><stop offset="100%" stop-color="#94a3b8"/></linearGradient>
            <linearGradient id="sc8Slab" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#e2e8f0"/><stop offset="100%" stop-color="#cbd5e1"/></linearGradient>
          </defs>
          <rect x="0" y="0" width="580" height="230" rx="10" fill="#f8fafc"/>
          <!-- Parent Wall -->
          <rect x="70" y="22" width="66" height="175" fill="url(#sc8Wall)" stroke="#334155" stroke-width="2"/>
          <text x="103" y="114" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">主體牆</text>
          <text x="103" y="130" text-anchor="middle" font-size="10" fill="#334155">Parent Wall</text>
          <!-- Cantilevered Slab -->
          <polygon points="136,88 430,96 430,124 136,132" fill="url(#sc8Slab)" stroke="#334155" stroke-width="2"/>
          <!-- Top tension rebar (dashed red) -->
          <line x1="92" y1="98" x2="416" y2="104" stroke="#dc2626" stroke-width="2.5" stroke-dasharray="7,4"/>
          <text x="295" y="84" text-anchor="middle" font-size="10.5" font-weight="600" fill="#b91c1c">頂部受拉主筋（最怕積水滲入鏽斷）</text>
          <!-- Screeding / Surface -->
          <line x1="136" y1="88" x2="430" y2="96" stroke="#0284c7" stroke-width="3.5"/>
          <!-- Drainage outlet & pipe (Item 4) -->
          <rect x="372" y="95" width="16" height="31" fill="#0ea5e9" stroke="#0369a1" stroke-width="1.5"/>
          <path d="M380 126 L380 162 L148 162 L148 192" fill="none" stroke="#0284c7" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
          <!-- Root highlight (Item 2) -->
          <rect x="131" y="84" width="14" height="52" rx="3" fill="rgba(220,38,38,0.18)" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="3,2"/>
          <!-- Callout 1: Soffit -->
          <line x1="295" y1="128" x2="315" y2="178" stroke="#475569" stroke-width="1.5"/>
          <circle cx="322" cy="186" r="13" fill="#0f766e"/><text x="322" y="191" text-anchor="middle" font-size="13" font-weight="700" fill="#fff">1</text>
          <text x="342" y="190" font-size="12" font-weight="700" fill="#0f172a">Soffit 板底</text>
          <!-- Callout 2: Support / Root -->
          <line x1="138" y1="84" x2="170" y2="44" stroke="#dc2626" stroke-width="1.5"/>
          <circle cx="178" cy="36" r="13" fill="#dc2626"/><text x="178" y="41" text-anchor="middle" font-size="13" font-weight="700" fill="#fff">2</text>
          <text x="196" y="40" font-size="11.5" font-weight="700" fill="#991b1b">Support 支承根部（開鑿點）</text>
          <!-- Callout 3: Surface -->
          <line x1="335" y1="92" x2="365" y2="56" stroke="#0284c7" stroke-width="1.5"/>
          <circle cx="373" cy="48" r="13" fill="#0369a1"/><text x="373" y="53" text-anchor="middle" font-size="13" font-weight="700" fill="#fff">3</text>
          <text x="392" y="52" font-size="12" font-weight="700" fill="#0c4a6e">Surface 板面</text>
          <!-- Callout 4: Drainage -->
          <line x1="388" y1="145" x2="432" y2="154" stroke="#0284c7" stroke-width="1.5"/>
          <circle cx="444" cy="156" r="13" fill="#0284c7"/><text x="444" y="161" text-anchor="middle" font-size="13" font-weight="700" fill="#fff">4</text>
          <text x="462" y="160" font-size="12" font-weight="700" fill="#0c4a6e">Drainage 排水</text>
        </svg>`,
        legend: [
          "① Soffit of the Structure（構築物板底）",
          "② Support of the Structure（構築物支承／根部）",
          "③ Surface of the Structure（構築物頂面）",
          "④ Drainage System（排水系統）"
        ]
      }
    },

    // =========================================================================
    // SC9: Checklist for Balcony/Verandah
    // =========================================================================
    {
      id: "SC9",
      shortLabel: "SC9 露台/外廊",
      checklistNo: "Checklist No. SC9",
      footerNo: "Checklist No. SC 9",
      enTitle: "Checklist for Balcony/Verandah",
      zhTitle: "露台和外廊核對表",
      pdfUrl: `${PNBI7_PDF}#page=20`,
      columns: ["○ Yes and Reported", "□ No or Not Applicable", "Details refer to the report at Page No."],
      sections: [
        {
          num: "1.",
          en: "Sufficient Visual Inspection",
          zh: "充分近距離目測及揭露",
          items: [
            {
              id: "SC9-1-1",
              en: "Has sufficient visual inspection from a close distance at representative areas been carried out?",
              zh: "有冇近距離睇清楚同揭露？（舊表純懸臂全揭露、其他 30%；實務跟 2023 守則 3.4.2(B)）",
              note: "(Cantilevered slab type structure shall be fully exposed for inspection while other structure shall be at least 30% exposed for inspection.)",
              noLabel: "Not sufficient",
              explain: "露台／外廊天花底（圖 1 ①）同支承根部（圖 1 ②）成日被住戶裝假天花或飾面板遮住；須按 **2023 版作業守則 3.4.2(B)** 揭露，而且按 **PNBI 6**，即使業主私自封咗鋁窗，仍然要當開放式露台全面檢驗！\n\n**點解要特登由 SC8 拆出 SC9？**\n• **多咗防墮欄障**：SC8 管唔畀人行上去企嘅伸出物（簷篷、冷氣機平台、花盤架、晾衣架等）；SC9 係人每日行出去企嘅樓面，所以多咗**⑤ RC 實心護牆內面、⑥ 金屬欄杆、⑧ 玻璃欄障**（第 3 節）。\n• **權責劃界比 SC8 更細碎（PNBI 6）**：**SC8** 多數「成件跟外牆一刀切」——公用外牆伸出歸全體業主／法團（BO §30B(3)）、非公用外牆伸出歸外牆業主（BO §30B(4)）、個別業主依例自己起嘅伸出物歸該業主（BO §30B(5)）；反觀 **SC9** 連**同一幅實心護牆都要斬開兩面**：露台樓面、天花底同**護牆內面（⑤）**歸單位業主（BO §30B(5)，用 SC9），**護牆外面**歸外牆（BO §30B(3)／(4)，用 SC2）；若只驗開放式露台欄杆／玻璃欄障則依 BO §30B(4) 通知露台業主；封窗亦仍按原批圖計。\n• **違例改建玩法唔同**：專捉拆／改護牆、砌牆封窗、地台倒高 100–150 mm（圖 1 ⑦ 加厚飾面）及改做廚房／擺重家電。\n• **相反減走 SC8 兩節專用項**：SC9 冇 SC8 第 3 節（臨街懸臂板式簷篷開鑿＋取芯＋量跨度／板厚）同第 5 節整節金屬構件（金屬部分集中喺第 3 節欄杆）。",
              refs: "CoP 第 3.4.2(B) 節、PNBI 6、PNBI 7 (SC8)",
              example: "業主喺露台頂裝咗鋁質假天花，驗樓時須拆開檢查露台天花板底及根部支承有冇滲水爆筋。"
            }
          ]
        },
        {
          num: "2.",
          en: "RC Elements",
          zh: "鋼筋混凝土（RC）構件（對應圖 1 ①②③⑤）",
          items: [
            {
              id: "SC9-2-1",
              en: "Are there any cracks or sign of distress along the support of cantilevered slab? (item ② in Diagram 1)",
              zh: "露台板支承根部沿線有冇裂縫或受力異常？（圖 1 ②）",
              explain: "露台板靠根部（②）拉住整塊樓板及企喺上面嘅住戶；根部出現橫向張拉裂縫或鏽水滲出，代表頂筋可能受損，極具倒塌危險！",
              refs: "CoP 第 3.4.2(B) 節、CoP 第 4.3.1 節",
              example: "露台地台靠室內門檻線（支承根部）出現貫通裂縫，且樓下天花對應位置有滲水鏽漬。"
            },
            {
              id: "SC9-2-2",
              en: "Apart from the above defects, are there any other defects observed? (items ①, ③ and ⑤ in Diagram 1)",
              zh: "天花（①）、樓面（③）同實心護牆內面（⑤）仲有冇其他欠妥？（a–f 六類）",
              examples: [
                "a. Defective tiles/rendering;",
                "b. Cracks and spalling;",
                "c. Delamination;",
                "d. Exposed reinforcement;",
                "e. Voids and honeycombing; and",
                "f. Deformation or displacement."
              ],
              explain: "特別留意 **圖 1 編號 ⑤（RC Parapet internal surface 實心護牆內面）**！按 **PNBI 6 第 5 段**劃界：實心露台護牆嘅**內面**歸 BO §30B(5)（露台業主用 SC9 驗），而護牆**外面**則歸外牆 BO §30B(3)／(4)（用 SC2 驗）。天花（①）滲水爆筋亦常源於樓上露台地台（③）防水失效。",
              refs: "PNBI 6 第 5 段、CoP 第 3.4.2(B) 節",
              example: "露台天花（①）露筋剝落、地台磚（③）空鼓起拱、實心護牆內面（⑤）出現垂直裂縫。"
            }
          ]
        },
        {
          num: "3.",
          en: "Metal Railing / Glass balustrade (items ⑥ & ⑧ in Diagram 1)",
          zh: "金屬欄杆／玻璃欄障（圖 1 編號 ⑥ 及 ⑧）",
          items: [
            {
              id: "SC9-3-1",
              en: "Is there any rust or corrosion observed?",
              zh: "金屬構件有冇生鏽或腐蝕？",
              explain: "露台欄杆腳長期接觸雨水同洗地水，最易喺欄杆插入石屎嘅腳位（base pocket）鏽蝕變幼！住戶挨住欄杆時一旦鏽斷就會發生高空墮人慘劇。（留意按 PNBI 6 第 6 段，如屋宇署只要求檢驗開放式露台／外廊嘅金屬欄杆或玻璃欄障，會依 BO §30B(4) 向露台業主發通知。）",
              refs: "CoP 第 3.3 節、CoP 第 3.4 節、PNBI 6",
              example: "鐵欄杆底部插入石屎矮牆位嚴重鏽蝕，輕力一推即見明顯搖晃。"
            },
            {
              id: "SC9-3-2",
              en: "Apart from the above defects, are there any other defects observed?",
              zh: "除咗生鏽，欄杆同玻璃欄障仲有冇其他欠妥？（失修／固定件／移位／玻璃裂缺／膠縫）",
              examples: [
                "a. Dilapidation;",
                "b. Loose or defective fixing;",
                "c. Deformation or displacement;",
                "d. Cracked, loose, broken or missing glass panels; and",
                "e. Defective sealants."
              ],
              explain: "玻璃欄障（⑧）靠底部夾碼（fixing）、膠墊同結構密封膠固定；一旦玻璃裂開、夾碼鬆脫或密封膠老化，唔單止人有墮樓風險，整塊強化／夾層玻璃亦可能飛落街傷人！",
              refs: "CoP 第 3.3 節、CoP 第 3.4 節、PNBI 6",
              example: "露台夾層玻璃欄障角落出現爆裂紋，底槽密封膠老化脫落兼固定螺絲鬆動。"
            }
          ]
        },
        {
          num: "4.",
          en: "Surface Drainage (item ④ in Diagram 1)",
          zh: "表面排水系統（圖 1 編號 ④）",
          items: [
            {
              id: "SC9-4-1",
              en: "Are there any leaking or broken drainage pipe?",
              zh: "去水喉有冇漏水或爆裂？",
              explain: "露台落水喉爆裂漏水會浸濕露台板底同護牆，令樓下鄰居天花（①）長期滲水爆筋。",
              refs: "CoP 第 3.6 節",
              example: "露台地漏駁落外牆去水喉彎頭爆裂滲水。"
            },
            {
              id: "SC9-4-2",
              en: "Are there any defects observed in the supporting frame?",
              zh: "去水喉托架有冇生鏽或鬆脫？",
              explain: "外露去水喉承托架生鏽鬆脫會拉扯接口漏水，亦構成墮物風險。",
              refs: "CoP 第 3.6 節",
              example: "露台外去水喉牆碼鏽斷鬆脫。"
            },
            {
              id: "SC9-4-3",
              en: "Are there any blockages observed?",
              zh: "去水口或去水喉有冇塞住？",
              explain: "露台地台去水口塞滿花泥落葉會導致落雨積水，增加荷載兼滲水落樓下天花。",
              refs: "CoP 第 3.4.2(B) 節",
              example: "業主喺露台種花，泥沙完全塞死地台去水口，落雨即成水浸。"
            },
            {
              id: "SC9-4-4",
              en: "Apart from the above defects, are there any other defects observed?",
              zh: "露台排水仲有冇其他問題？",
              note: "Brief Description : _________________",
              explain: "例如露台地台倒斜令雨水倒灌入屋或積聚於根部。",
              refs: "CoP 第 3.6 節",
              example: "露台重鋪地磚後坡度倒斜，雨水無法流向地漏。"
            }
          ]
        },
        {
          num: "5.",
          en: "Unauthorized Building Works",
          zh: "違例建築工程（圖 1 編號 ⑦ 加厚飾面／改護牆／封密）",
          items: [
            {
              id: "SC9-5-1",
              en: "Are there any unauthorised building works?",
              zh: "有冇違例工程？（改護牆／加牆封密／圖 1 ⑦ 加厚飾面／改用途）",
              note: "Details: change of parapet / enclosure with wall / thickened finishes (item ⑦ in Diagram 1) / Change in use / or ____________________*",
              noLabel: "No discrepancies were observed",
              explain: "呢項捉正香港舊樓露台最常見嘅四大殺手：\n• **改動護牆（change of parapet）**（例如拆走石屎護牆改裝玻璃窗）；\n• **砌磚牆／裝鋁窗封密（enclosure with wall）**；\n• **加厚地台找平層／飾面（thickened finishes，圖 1 ⑦）**（為咗將露台地台升高同客廳平水，成日倒多 100–150 mm 厚石屎砂漿，令懸臂板嚴重超載！）；\n• **改用途**（例如改做廚房擺重家電或貯物房）。",
              refs: "PNBI 6、PNBI 7 (SC6)、CoP 第 3.4.2(B) 節",
              example: "業主封起開放式露台並倒高 100 mm 石屎地台（圖 1 ⑦）同客廳平水，仲喺上面擺大型洗衣機及雪櫃。"
            },
            {
              id: "SC9-5-2",
              en: "Have the building works found deviated from the building records constituted obvious hazard or danger?",
              zh: "同原圖唔同嘅改動會唔會構成明顯危險？",
              noLabel: "Not applicable",
              explain: "評估上述違例改動有冇即時危險（如護牆被拆構成墮人風險、封密磚牆搖搖欲墜或結構開裂），如有須按 BO §30D(5)(a) 即時通報 BA。",
              refs: "BO §30D(5)(a)、CoP 第 3.7.2(B) 節",
              example: "違例加建嘅露台磚牆已脫離主牆拉裂 15 mm，隨時向外倒塌墮街。"
            },
            {
              id: "SC9-5-3",
              en: "Have the deviations caused the structure overloaded or seriously impaired the safety of the structure?",
              zh: "呢啲改動有冇令露台超載或嚴重削弱安全？",
              noLabel: "Not applicable",
              explain: "加厚地台找平層＋磚牆＋重家電往往會令舊懸臂露台超載，須評估是否觸發 Item 6 詳細調查（DI）。",
              refs: "CoP 第 4.3.1 節",
              example: "加高地台及磚牆封密令懸臂露台根部出現張拉裂縫，明顯超載。"
            }
          ]
        },
        {
          num: "6.",
          en: "Assessment",
          zh: "整體安全評估",
          items: [
            {
              id: "SC9-6-1",
              en: "Is there any overloading to the balcony/verandah observed?",
              zh: "有冇見到露台／外廊超載？",
              noLabel: "No",
              explain: "綜合檢查地台加厚（⑦）、封窗砌牆及擺放重物情況，判斷有冇超載。",
              refs: "CoP 第 4.3.1 節",
              example: "現場見地台加高 120 mm 兼砌磚牆改做廚房，確認有超載風險。"
            },
            {
              id: "SC9-6-2",
              en: "Is the balcony/verandah safe?",
              zh: "呢個露台／外廊安唔安全？",
              noLabel: "No",
              explain: "RI 明確評估露台／外廊整體安全狀況（包括結構承載力及欄杆防墮安全）；如「No」，須按 **BO §30D(5)(a)** 及 **CoP 第 4.3.4 節**即時通報 BA 並採取緊急安全措施。",
              refs: "BO §30D(5)(a)、CoP 第 4.3.1 節、CoP 第 4.3.4 節",
              example: "欄杆鬆脫且根部開裂，評定為不安全（No），須立即禁止使用露台、通報 BA 並安排緊急修葺或詳細調查。"
            },
            {
              id: "SC9-6-3",
              en: "Is further testing or detailed investigation recommended? (Reference shall be made to Section 4.3.1 of the Code)",
              zh: "建唔建議做進一步測試或詳細調查？（參閱守則 4.3.1）",
              noLabel: "No",
              explain: "對應 **2023 版作業守則第 4.3.1 節**——若發現露台超載、支承根部裂縫或嚴重露筋，必須建議詳細調查（DI）復核承載力及決定卸載／加固方案（展開前須按 Cap. 123P 第 18 條先獲 BA 認同）。",
              refs: "Cap. 123P 第 18 條、CoP 第 4.3.1 節、PNBI 7 (SC1 Item 5)",
              example: "建議按守則 4.3.1 做詳細調查，量度地台加厚厚度及掃描頂筋配置以復核安全系數。"
            }
          ]
        }
      ],
      diagram: {
        title: "Diagram 1: Inspection Items for Balcony (also applies to Verandah)",
        zhTitle: "圖 1：露台（亦適用於外廊）檢驗項目（①–⑧）",
        svg: `<svg viewBox="0 0 580 280" width="100%" role="img" aria-label="SC9 Diagram 1: Balcony and Verandah Inspection Items 1 to 8">
          <defs>
            <linearGradient id="sc9Wall" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#cbd5e1"/><stop offset="100%" stop-color="#94a3b8"/></linearGradient>
            <linearGradient id="sc9Slab" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#e2e8f0"/><stop offset="100%" stop-color="#cbd5e1"/></linearGradient>
          </defs>
          <rect x="0" y="0" width="580" height="280" rx="10" fill="#f8fafc"/>
          <!-- Parent Wall -->
          <rect x="64" y="18" width="60" height="236" fill="url(#sc9Wall)" stroke="#334155" stroke-width="2"/>
          <text x="94" y="140" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">主體牆</text>
          <!-- Upper balcony ceiling (Item 1) -->
          <rect x="124" y="28" width="250" height="24" fill="url(#sc9Slab)" stroke="#334155" stroke-width="2"/>
          <!-- Lower balcony slab (Item 3) -->
          <rect x="124" y="182" width="250" height="28" fill="url(#sc9Slab)" stroke="#334155" stroke-width="2"/>
          <!-- Thickened finishes (Item 7) -->
          <rect x="126" y="166" width="222" height="16" fill="#fef08a" stroke="#ca8a04" stroke-width="1.5" stroke-dasharray="4,2"/>
          <!-- Support / Root highlight (Item 2) -->
          <rect x="120" y="176" width="14" height="40" rx="3" fill="rgba(220,38,38,0.18)" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="3,2"/>
          <!-- RC Parapet (Item 5 - internal surface highlighted) -->
          <rect x="348" y="114" width="26" height="68" fill="#cbd5e1" stroke="#334155" stroke-width="2"/>
          <line x1="348" y1="114" x2="348" y2="182" stroke="#9333ea" stroke-width="4"/>
          <!-- Metal Railing (Item 6) on top of parapet -->
          <rect x="354" y="76" width="14" height="38" fill="none" stroke="#ea580c" stroke-width="2.5"/>
          <line x1="361" y1="76" x2="361" y2="114" stroke="#ea580c" stroke-width="2"/>
          <!-- Glass Balustrade (Item 8) beside/front illustration -->
          <rect x="382" y="88" width="12" height="94" fill="rgba(56,189,248,0.28)" stroke="#0284c7" stroke-width="2"/>
          <!-- Drainage outlet & pipe (Item 4) -->
          <rect x="304" y="182" width="14" height="28" fill="#0ea5e9" stroke="#0369a1" stroke-width="1.5"/>
          <path d="M311 210 L311 240 L138 240 L138 264" fill="none" stroke="#0284c7" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
          <!-- Callout 1: Ceiling -->
          <line x1="245" y1="52" x2="245" y2="74" stroke="#0f766e" stroke-width="1.5"/>
          <circle cx="245" cy="84" r="12" fill="#0f766e"/><text x="245" y="88.5" text-anchor="middle" font-size="12" font-weight="700" fill="#fff">1</text>
          <text x="262" y="88" font-size="11.5" font-weight="700" fill="#0f172a">Ceiling 天花</text>
          <!-- Callout 2: Support -->
          <line x1="127" y1="216" x2="178" y2="228" stroke="#dc2626" stroke-width="1.5"/>
          <circle cx="190" cy="228" r="12" fill="#dc2626"/><text x="190" y="232.5" text-anchor="middle" font-size="12" font-weight="700" fill="#fff">2</text>
          <text x="206" y="232" font-size="11.5" font-weight="700" fill="#991b1b">Support 支承根部</text>
          <!-- Callout 3: Surface -->
          <line x1="210" y1="184" x2="210" y2="144" stroke="#0369a1" stroke-width="1.5"/>
          <circle cx="210" cy="134" r="12" fill="#0369a1"/><text x="210" y="138.5" text-anchor="middle" font-size="12" font-weight="700" fill="#fff">3</text>
          <text x="226" y="138" font-size="11.5" font-weight="700" fill="#0c4a6e">Surface 樓面</text>
          <!-- Callout 7: Thickened finishes -->
          <line x1="168" y1="166" x2="168" y2="114" stroke="#ca8a04" stroke-width="1.5"/>
          <circle cx="168" cy="104" r="12" fill="#ca8a04"/><text x="168" y="108.5" text-anchor="middle" font-size="12" font-weight="700" fill="#fff">7</text>
          <text x="184" y="108" font-size="11" font-weight="700" fill="#854d0e">加厚飾面</text>
          <!-- Callout 4: Drainage -->
          <line x1="318" y1="230" x2="364" y2="238" stroke="#0284c7" stroke-width="1.5"/>
          <circle cx="376" cy="240" r="12" fill="#0284c7"/><text x="376" y="244.5" text-anchor="middle" font-size="12" font-weight="700" fill="#fff">4</text>
          <text x="392" y="244" font-size="11.5" font-weight="700" fill="#0c4a6e">Drainage 排水系統</text>
          <!-- Callout 5: RC Parapet (internal) -->
          <line x1="348" y1="150" x2="418" y2="168" stroke="#9333ea" stroke-width="1.5"/>
          <circle cx="430" cy="170" r="12" fill="#9333ea"/><text x="430" y="174.5" text-anchor="middle" font-size="12" font-weight="700" fill="#fff">5</text>
          <text x="446" y="174" font-size="11.5" font-weight="700" fill="#581c87">護牆內面 (PNBI 6)</text>
          <!-- Callout 6: Metal Railing -->
          <line x1="368" y1="84" x2="418" y2="66" stroke="#ea580c" stroke-width="1.5"/>
          <circle cx="430" cy="62" r="12" fill="#ea580c"/><text x="430" y="66.5" text-anchor="middle" font-size="12" font-weight="700" fill="#fff">6</text>
          <text x="446" y="66" font-size="11.5" font-weight="700" fill="#9a3412">Metal Railing 欄杆</text>
          <!-- Callout 8: Glass Balustrade -->
          <line x1="394" y1="118" x2="418" y2="118" stroke="#0284c7" stroke-width="1.5"/>
          <circle cx="430" cy="118" r="12" fill="#0284c7"/><text x="430" y="122.5" text-anchor="middle" font-size="12" font-weight="700" fill="#fff">8</text>
          <text x="446" y="122" font-size="11.5" font-weight="700" fill="#0c4a6e">Glass 玻璃欄障</text>
        </svg>`,
        legend: [
          "① Ceiling of the Balcony/Verandah（露台／外廊天花）",
          "② Support of the Balcony/Verandah（露台／外廊支承根部）",
          "③ Surface of the Balcony/Verandah（露台／外廊樓面）",
          "④ Drainage System（排水系統）",
          "⑤ RC Parapet (internal surface)（實心護牆內面）",
          "⑥ Metal Railing（金屬欄杆）",
          "⑦ Thickened finishes（加厚飾面／找平層）",
          "⑧ Glass balustrade（玻璃欄障）"
        ]
      }
    }
  ];

  globalThis.scChecklists = scChecklists;
})();
