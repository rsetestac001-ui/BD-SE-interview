import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "影片",
};

type Section = {
  title: string;
  paragraphs?: string[];
  bullets?: string[];
  after?: string[];
};

const sections: Section[] = [
  {
    title: "1. 計劃目的同適用門檻",
    paragraphs: [
      "強制驗樓、驗窗係「預防勝於治療」，用定期檢驗同維修處理樓宇失修。計劃喺 2012 年 6 月 30 日全面實施：",
    ],
    bullets: [
      "強制驗樓 MBIS：樓齡 30 年或以上私人樓宇",
      "強制驗窗 MWIS：樓齡 10 年或以上私人樓宇",
      "不高於 3 層嘅住用樓宇除外",
    ],
    after: [
      "達到樓齡唔等於即刻自己要驗；屋宇署每年揀選目標樓宇，建築事務監督發出法定通知後，業主先有法定責任跟進。",
    ],
  },
  {
    title: "2. 邊個負責：先睇大廈公契",
    paragraphs: [
      "公用部分嘅定義首先睇大廈公契，連同轉讓契同圖則：公契指定俾個別業主專用、佔用或享用嘅部分，唔屬公用部分；冇咁指定嘅部分，就按《建築物管理條例》附表 1 判斷，包括外牆、承重牆、柱、樑等。",
      "一般分工：",
    ],
    bullets: [
      "公用部分：法團／全體業主",
      "露台、外廊等伸出物：單位業主",
      "招牌：招牌擁有人",
      "公用窗：法團／全體業主；單位窗：單位業主",
      "外牆：不論係咪公用部分都要驗，但邊個負責就睇公契點劃",
    ],
    after: ["露台就算後期加窗變成室內地方，原本伸出物仍然可能要驗。"],
  },
  {
    title: "3. 驗樓範圍",
    paragraphs: [
      "包括外部構件、結構構件、防火安全構件、排水系統，以及公用部分同樓宇外部嘅僭建物。排水渠屬公家定單位，同樣要睇公契。",
      "片入面話希望藉驗樓一併清拆僭建物，但考試要分清：記錄同建議清拆，唔等於所有冇即時危險嘅僭建物未拆就唔可以完成 MBIS；危險或阻住修葺嗰啲先要即時處理。",
    ],
  },
  {
    title: "4. 驗窗範圍",
    paragraphs: [
      "所有窗同玻璃百葉窗都要驗，重點睇玻璃破裂、窗扇開關困難、窗框變形、窗鉸同螺絲生鏽鬆脫、密封膠條欠妥等。",
      "兩個排除位：",
    ],
    bullets: [
      "裝喺僭建物上嘅窗／幕牆，唔屬 MWIS 範圍",
      "防水膠邊欠妥，唔屬訂明檢驗範圍",
    ],
  },
  {
    title: "5. 期限：片入面數字已經舊",
    paragraphs: [
      "條片講驗樓「3＋3＋6」，但屋宇署現行指定期限係由法定通知發出日起計：",
    ],
    bullets: [
      "MBIS 公用部分：5 個月內委任 RI、9 個月內完成檢驗、24 個月內完成修葺",
      "MBIS 個別處所：3 個月內委任 RI、6 個月內完成檢驗、12 個月內完成修葺",
      "MWIS：個別單位 6 個月、公用部分 9 個月內完成檢驗同修葺",
    ],
  },
  {
    title: "6. 服務提供者",
    paragraphs: [
      "RI 同 QP 必須親自到場檢驗，業主可要求出示註冊證／驗窗卡。承建商必須係註冊一般建築承建商，或者級別、類型、項目都配合工程嘅註冊小型工程承建商；請錯人，成單工程可能唔符合法定通知要求。",
      "MBIS 文件由獲委任嘅 RI 向建築事務監督提交：委任後 7 日內交表格 MBI1（委任註冊檢驗人員作樓宇訂明檢驗及／或監督訂明修葺的通知）；訂明檢驗完成後 7 日內交檢驗報告連表格 MBI3（樓宇檢驗證明書，適用於需要訂明修葺）或 MBI3a（適用於無需訂明修葺）；訂明修葺完成後 14 日內交完工報告連表格 MBI4（樓宇修葺證明書）。",
      "片尾介紹市建局「樓宇復修綜合支援計劃」同「招標妥」，電話 3188 1188，但條片係 2021 年嘅，資助細節要以現行資料為準。",
    ],
  },
];

const sources = [
  {
    label: "影片：簡介「強制驗樓驗窗計劃」（民政及青年事務局，2021-07-26）",
    url: "https://youtu.be/b1PMAoThhTI",
  },
  {
    label: "屋宇署：強制驗樓計劃指明表格（MBI1、MBI3、MBI3a、MBI4）",
    url: "https://www.bd.gov.hk/tc/resources/forms/form_mbis.html",
  },
  {
    label: "屋宇署：強制驗樓計劃指定期限",
    url: "https://www.bd.gov.hk/tc/safety-inspection/mbis/learn-more-about-MBIS/index_mbis_overview_time.html",
  },
  {
    label: "屋宇署：強制驗窗計劃概覽（指定期限）",
    url: "https://www.bd.gov.hk/tc/safety-inspection/mwis/learn-more-about-MWIS/index.html",
  },
  {
    label: "《建築物管理條例》（第 344 章）第 2 條及附表 1：公用部分定義",
    url: "https://www.elegislation.gov.hk/hk/cap344",
  },
];

export default function VideosPage() {
  return (
    <article className="mx-auto max-w-3xl space-y-6">
      <header className="space-y-2">
        <h1 className="text-3xl font-semibold">影片</h1>
        <p className="leading-7 text-muted-foreground">
          睇完影片之後整合嘅溫習重點。片入面過時嘅數字會另外標明，並以屋宇署現行資料更正。
        </p>
      </header>

      <section className="space-y-6 rounded-2xl border p-5 leading-7 sm:p-6">
        <header className="space-y-2">
          <h2 className="text-2xl font-semibold">
            簡介「強制驗樓驗窗計劃」重點整合
          </h2>
          <p className="text-sm text-muted-foreground">
            民政及青年事務局上載，屋宇署結構工程師陳曉瑪主講，片長 15 分 06
            秒；2026 年 12 月 30 日整理。
          </p>
          <p>
            <a
              className="font-medium underline underline-offset-4"
              href="https://youtu.be/b1PMAoThhTI"
              target="_blank"
              rel="noreferrer"
            >
              喺 YouTube 睇原片 →
            </a>
          </p>
        </header>

        {sections.map((section) => (
          <section key={section.title} className="space-y-3">
            <h3 className="text-lg font-semibold">{section.title}</h3>
            {section.paragraphs?.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            {section.bullets && (
              <ul className="list-disc space-y-1 pl-5">
                {section.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            )}
            {section.after?.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </section>
        ))}

        <p className="rounded-xl bg-muted p-4 font-medium">
          一句總記：30 年驗樓、10 年驗窗、3 層或以下住用除外；責任先睇公契，外牆不論公用與否都要驗；RI／QP
          親自驗，期限記現行 5／9／24 同 3／6／12，唔好記條片嘅 3＋3＋6。
        </p>

        <section className="space-y-3">
          <h3 className="text-lg font-semibold">出處</h3>
          <ul className="list-disc space-y-2 pl-5">
            {sources.map((source) => (
              <li key={source.url}>
                <a
                  className="underline underline-offset-4"
                  href={source.url}
                  target="_blank"
                  rel="noreferrer"
                >
                  {source.label}
                </a>
              </li>
            ))}
          </ul>
        </section>
      </section>
    </article>
  );
}
