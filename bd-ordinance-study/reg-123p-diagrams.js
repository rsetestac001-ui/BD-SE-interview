(() => {
  const ink = "#14352b";
  const connector = "#526d64";

  function arrow(path, x, y) {
    return `<path d="${path}" fill="none" stroke="${connector}" stroke-width="2"/>
      <path d="M${x - 4} ${y - 6}h8l-4 6Z" fill="${connector}"/>`;
  }

  function label(x, y, text, size = 16, weight = 700) {
    return `<text x="${x}" y="${y}" font-size="${size}" font-weight="${weight}">${escapeDiagramText(text)}</text>`;
  }

  function event(x, y, width, text) {
    return `<rect x="${x}" y="${y}" width="${width}" height="43" rx="9" fill="#e2efe7" stroke="#9bbdae"/>
      ${label(x + width / 2, y + 28, text, 18)}`;
  }

  function decision(y, question) {
    return `<path d="M180 ${y}l120 37-120 37L60 ${y + 37}Z" fill="#fff3d9" stroke="#b58b43" stroke-width="1.4"/>
      ${label(180, y + 43, question, 17)}`;
  }

  function filing(x, y, form, lines, optional = false) {
    const width = 162;
    const border = optional ? ' stroke-dasharray="5 4"' : "";
    return `<rect x="${x}" y="${y}" width="${width}" height="${42 + lines.length * 22}" rx="9"
      fill="${optional ? "#f9f6ff" : "#fff"}" stroke="${optional ? "#927ab0" : "#9db9b0"}" stroke-width="1.4"${border}/>
      ${label(x + width / 2, y + 27, form, 19, 800)}
      ${lines.map((text, i) => label(x + width / 2, y + 51 + i * 22, text, 15, i === 1 ? 750 : 500)).join("")}`;
  }

  function graphic(height, body) {
    return `<rect width="360" height="${height}" rx="13" fill="#f2f7f4"/>
      <g font-family="'Noto Sans HK','Noto Sans CJK HK','PingFang HK','Microsoft JhengHei',sans-serif"
        text-anchor="middle" fill="${ink}">${body}</g>`;
  }

  const building = "reg123p-building-filing";
  const window = "reg123p-window-filing";
  boDiagramCatalog[building] = [{
    caption: "驗樓同修樓交表流程｜第 12–13 條",
    ariaLabel: "驗樓完成後 7 日內，驗樓 RI 交檢驗報告，毋須訂明修葺用 MBI3a，須修葺用 MBI3。訂明修葺完成後 14 日內，由監修 RI 交 MBI4 同完工報告。如果另委一位 RI 監修，原驗樓 RI 同期限內另交 MBI5。",
    viewBox: "0 0 360 540",
    svg: graphic(540, `
      ${event(79, 12, 202, "訂明驗樓完成")}
      ${arrow("M180 55V70", 180, 76)}
      ${decision(76, "要做訂明修葺？")}
      ${arrow("M91 123v35m0 19v7", 91, 190)}
      ${arrow("M269 123v35m0 19v7", 269, 190)}
      ${label(91, 174, "毋須修葺")}
      ${label(269, 174, "須修葺")}
      ${filing(10, 190, "MBI3a", ["驗樓 RI 交", "驗樓完成後 7 日內", "附檢驗報告"])}
      ${filing(188, 190, "MBI3", ["驗樓 RI 交", "驗樓完成後 7 日內", "附檢驗報告"])}
      ${arrow("M269 298v12H180v7", 180, 323)}
      ${event(79, 323, 202, "訂明修葺完成")}
      ${arrow("M180 366v12H91v5m0 20v7", 91, 416)}
      ${arrow("M180 378h89v5m0 20v7", 269, 416)}
      ${label(91, 399, "完成修葺須交", 15)}
      ${label(269, 399, "另委 RI 監修先加交", 15)}
      ${filing(10, 416, "MBI4", ["監修 RI 交", "修葺完成後 14 日內", "附完工報告"])}
      ${filing(188, 416, "MBI5", ["原驗樓 RI 交", "修葺完成後 14 日內", "無業務關係證明"], true)}
    `)
  }];

  boDiagramCatalog[window] = [{
    caption: "驗窗同修窗交表流程｜第 14 條",
    ariaLabel: "毋須訂明修葺，驗窗 QP 喺驗窗完成後 14 日內交 WI1 核證。須修葺而由同一位 QP 驗窗兼監修，就喺修葺完成後 14 日內交 WI1 核證。兩位 QP 分工時，驗窗 QP 喺驗窗完成後 7 日內交 WI2 核證同檢驗報告，監修 QP 喺修葺完成後 14 日內交 WI3 核證。",
    viewBox: "0 0 360 664",
    svg: graphic(664, `
      ${event(79, 12, 202, "訂明驗窗完成")}
      ${arrow("M180 55V70", 180, 76)}
      ${decision(76, "要做訂明修葺？")}
      ${arrow("M91 123v35m0 19v7", 91, 190)}
      ${arrow("M269 123v35m0 19v108H180v10", 180, 301)}
      ${label(91, 174, "毋須修葺")}
      ${label(269, 174, "須修葺")}
      ${filing(10, 190, "WI1 核證", ["驗窗 QP 交", "驗窗完成後 14 日內"])}
      ${decision(301, "同一位 QP 兼監修？")}
      ${arrow("M91 348v31m0 19v7", 91, 411)}
      ${arrow("M269 348v31m0 19v7", 269, 411)}
      ${label(91, 394, "同一位 QP")}
      ${label(269, 394, "兩位 QP 分工")}
      ${filing(10, 411, "WI1 核證", ["驗窗兼監修嘅 QP 交", "修葺完成後 14 日內"])}
      ${filing(188, 411, "WI2 核證", ["驗窗 QP 交", "驗窗完成後 7 日內", "附檢驗報告"])}
      ${arrow("M269 519v37", 269, 562)}
      ${filing(188, 562, "WI3 核證", ["監修 QP 交", "修葺完成後 14 日內"])}
    `)
  }];

  Object.assign(regProvisionDiagramMap, {
    "123P:r12": { "": [building], "(2)": [building], "(3)": [building] },
    "123P:r13": { "": [building], "(2)": [building] },
    "123P:r14": { "": [window], "(3)": [window] }
  });
})();
