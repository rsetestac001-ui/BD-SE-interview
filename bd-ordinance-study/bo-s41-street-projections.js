// Editorial supplement for BO s.41(1); load after the reading, principle and diagram catalogs, before app.js.
(() => {
  const section = "§41";
  const continuation = "(1)｜續文";
  const short = "即使上面列出嘅建築物獲豁免，都有兩類規定要照跟：第一，建築物伸入任何街道上方或之上嘅部分（例如露台、簷篷、招牌），仍受街道伸出物嘅相關規定管制。無論條街喺政府批租土地內定外，都一樣。第二，關於 Hoarding（圍板）嘅規定亦適用於所有建築物。";
  const principle = [
    "一句記法：伸出外牆 ≠ 伸出街道；有冇越過 Lot Boundary（地段界線）唔係決定因素。即使建築物本身符合第 41(1) 條嘅豁免，街道伸出物同圍板相關規定仍適用。",
    "例子：Balcony（露台）、Canopy（簷篷）、Signboard（招牌）、Eaves（屋簷）、冷氣機支架、外牆通風管。只有當相關構築物伸入街道上方或之上，先涉及呢個街道伸出物例外；唔係有凸出物就一定有。",
    "情況 A：露台凸出外牆但正下方只係非通道花圃，冇伸入街道 → 唔觸發呢項街道伸出物例外。情況 B：露台越過地段界線伸出公家街道上方 → 相關規定照用。情況 C：露台完全喺地段內，但伸出地段內私人街道上方 → 相關規定一樣照用。C 正正解釋括號點解要講政府批租土地。",
    "三條界線唔好撈亂：Lot Boundary（地段界線）係地段嘅法律界線；Site Boundary（地盤界線）係項目或地盤範圍，未必等於 Lot Boundary；Street Boundary（街道界線）係街道範圍。街道可以喺地段之內，三條界線唔必然重疊。判斷露台有冇伸入街道，睇實際街道範圍。",
    "花園唔等於非街道。花圃同純觀賞草地一般唔係街道，但花園入面可以有 Footpath（行人徑）或 Passage（通道）。第 2(1) 條嘅 Street（街道）定義包括行人徑、通道、小巷等，亦包括掘頭路。連接兩座樓嘅花園行人徑、私人通道或住戶用路有可能屬街道；純內部走廊、封閉維修路或散步小徑唔可以一概而論。要核對實際形態、用途、通行安排／權利同法定定義；私有、有閘、圖則寫 Landscape Area 或 Maintenance Access 均唔足以決定。",
    "注意普通語言嘅私人通道（Private Passage）唔一定等於 BO 特別定義嘅 Access Road（通路）：後者本身須唔屬街道，並符合住宅出入用途及相關土地條件。先按第 2(1) 條辨別，唔好單靠路名。",
    "實務：查地契／地段圖、地盤圖及街道實際範圍，再將露台投影疊上去。若屬街道伸出物，查第 31(1) 條及《建築物（規劃）規例》（Cap. 123F）第 II 部，例如第 10 條露台及簷篷；符合相關例外仍有可能合法，唔係一律禁止。若伸出非街道嘅未批租政府土地，亦要另查第 31(2) 條及土地權限，唔可以當成自動合法。圍板係獨立保留規管項目，唔係要伸出街道先適用。"
  ].join("\n");
  boReadingEdits[section][continuation] = short;
  boClausePrinciples[section]["(1)"] += "\n" + principle;
  boClausePrinciples[section][continuation] = principle;

  const cases = [
    { title:"A｜只伸出非通道花圃", lot:260, street:260, internal:false, overlap:false, result:"不觸發街道伸出物例外", detail:"下方係花圃，唔係行人徑或通道。", note:"如果將花圃改成供人通行嘅行人徑，就要重新按 Street 定義判斷，唔可以只睇「花園」個名。" },
    { title:"B｜越界伸出公家街道", lot:165, street:165, internal:false, overlap:true, result:"相關街道伸出物規定照用", detail:"地段界線同街道界線喺例子中重疊。", note:"露台跨越 Lot Boundary，亦伸入街道上方。地界重疊係本例假設，唔係必然。" },
    { title:"C｜地段內嘅私人街道", lot:260, street:165, internal:true, overlap:true, result:"相關街道伸出物規定照用", detail:"冇越 Lot Boundary，但越 Street Boundary。", note:"即使條街喺政府批租土地之內，都唔會因此獲豁免。呢個先係括號嘅核心意思。" }
  ];
  const figures = cases.map(c => {
    const color=c.overlap?"#9b2828":"#176148", pale=c.overlap?"#fce7e7":"#e0f2e5";
    const labels=c.lot===c.street
      ? '<text x="'+c.lot+'" y="58" text-anchor="middle" font-size="12" fill="#a22727">地段／街道界線</text>'
      : '<text x="'+c.street+'" y="58" text-anchor="middle" font-size="11" fill="#245a9a">街道界線</text><text x="'+c.lot+'" y="58" text-anchor="middle" font-size="11" fill="#a22727">地段界線</text>';
    return {
      caption:c.title,
      ariaLabel:c.title+"。"+c.detail+" "+c.result+"。"+c.note,
      viewBox:"0 0 360 245",
      svg:`
        <rect width="360" height="245" rx="12" fill="#edf3f5"/>
        <g font-family="sans-serif" fill="#173328">
          <text x="15" y="24" font-size="17" font-weight="700">${c.title}</text>
          <text x="15" y="41" font-size="11">假設大樓符合 s.41(1) 豁免；剖面示意</text>
          <rect x="12" y="63" width="${c.lot-12}" height="115" fill="#e5f2e7"/>
          <rect x="12" y="71" width="93" height="94" fill="#bcc9d6" stroke="#526879"/>
          <rect x="26" y="85" width="51" height="21" fill="#e7f4fb" stroke="#849aac"/>
          <rect x="26" y="119" width="51" height="21" fill="#e7f4fb" stroke="#849aac"/>
          <text x="58" y="157" font-size="12" text-anchor="middle">大樓</text>
          <rect x="105" y="165" width="${c.street-105}" height="14" fill="#92bd89"/>
          <rect x="${c.street}" y="165" width="${(c.internal?c.lot:348)-c.street}" height="14" fill="#9da9b3"/>
          ${c.internal?'<rect x="260" y="165" width="88" height="14" fill="#aeb9c4"/><path d="M260 172H348" stroke="white" stroke-dasharray="6 5"/>':''}
          ${c.overlap?'<rect x="'+c.street+'" y="106" width="'+(202-c.street)+'" height="59" fill="#ed7373" opacity=".29"/>':''}
          <path d="M105 99H202V107H105Z" fill="#526879"/>
          <path d="M109 99V78H199V99M132 78V99M155 78V99M177 78V99" fill="none" stroke="#526879" stroke-width="2.2"/>
          <text x="151" y="73" text-anchor="middle" font-size="12" font-weight="700">露台</text>
          <path d="M${c.lot} 62V179" stroke="#b33a3a" stroke-width="2" stroke-dasharray="6 4"/>
          <path d="M${c.street===c.lot?c.street+3:c.street} 62V179" stroke="#245a9a" stroke-width="1.8" stroke-dasharray="2 4"/>
          ${labels}
          <path d="M${c.overlap?187:151} 113V156m-5-7 5 7 5-7" stroke="${color}" stroke-width="2" fill="none"/>
          <text x="${(105+c.street)/2}" y="191" text-anchor="middle" font-size="11">非通道花圃</text>
          <text x="${(c.street+(c.internal?c.lot:348))/2}" y="191" text-anchor="middle" font-size="11">${c.internal?"私人街道":"公家街道"}</text>
          ${c.internal?'<text x="304" y="191" text-anchor="middle" font-size="11">公家街道</text>':''}
          <rect x="10" y="201" width="340" height="35" rx="6" fill="${pale}"/>
          <text x="180" y="216" font-size="13" font-weight="700" fill="${color}" text-anchor="middle">${c.result}</text>
          <text x="180" y="229" font-size="10.5" fill="#243d47" text-anchor="middle">${c.detail}</text>
        </g>`,
      note:c.note
    };
  });
  const id="s41-street-projections-boundaries";
  boDiagramCatalog[id]=figures;
  for(const path of ["(1)", continuation]) {
    const old=boProvisionDiagramMap[section][path]||[];
    boProvisionDiagramMap[section][path]=[id,...old.filter(x=>x!==id)];
  }
})();
