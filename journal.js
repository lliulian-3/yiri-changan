let previewUrl = "";
let exporting = false;

function lanternEnding() {
  const place = getLandmark(state.records.ch01?.first_landmark_id);
  const { ending, ending_without_landmark, ending_common } = chapters.ch06.content;
  const opening = place ? ending.replace("{首个地标}", () => place.name) : ending_without_landmark;
  return [...opening.split("\n"), ...ending_common].map((line) => line.split("　"));
}

function savedPalette() {
  return getPalette(state.records.ch05?.selected_palette_id);
}

function summarize(id, record) {
  return chapterEntry(id, record);
}

function journalEntries() {
  return interactionRules.map(({ chapter_id: id }) => ({
    title: chapters[id].recordTitle,
    body: summarize(id, state.records[id]),
  }));
}

function vesselImage(palette) {
  const img = propImage(palette.asset_id, "双系罐画样 · " + palette.name);
  img.className = "vessel-image";
  return img;
}

function chapterEntry(id, record = state.records[id]) {
  const chapter = chapters[id];
  if (!record) return "尚未游历";
  if (record.status === "skipped") return "本章暂时略过，可在章节回顾中补完。";
  if (id === "ch01") {
    const place = getLandmark(record.first_landmark_id);
    return place ? chapter.journal.replace("{首个地标}", () => place.name) : "已游览城图。";
  }
  if (id === "ch05") return getPalette(record.selected_palette_id)?.journal || "已完成试色。";
  return chapter.journal;
}

function clearExportPreview() {
  if (previewUrl) URL.revokeObjectURL(previewUrl);
  previewUrl = "";
  $("export-preview").removeAttribute("src");
  $("export-preview").hidden = true;
  $("export-status").hidden = true;
}

function wrappedLines(context, text, width) {
  return text.split("\n").flatMap((paragraph) => {
    const lines = [];
    let line = "";
    for (const character of paragraph) {
      if (line && context.measureText(line + character).width > width) {
        // 句末标点跟随前面的字，避免单独出现在下一行。
        const keepLast = /[，。！？、；：”》）]/.test(character) || /[“《（]$/.test(line);
        lines.push(keepLast ? line.slice(0, -1) : line);
        line = keepLast ? line.slice(-1) : "";
      }
      line += character;
    }
    lines.push(line);
    return lines;
  });
}

async function exportArtwork(palette) {
  // file: 下，从独立图片读入画布会使浏览器禁止导出。改用同源的数据 URL。
  const local = location.protocol === "file:";
  if (local && !window.journalImages) {
    await new Promise((resolve, reject) => {
      const script = element("script");
      script.src = "./assets/journal-local.js";
      script.onload = resolve;
      script.onerror = reject;
      document.head.append(script);
    });
  }
  const files = ["cover_bg_01.webp"];
  if (palette) files.push(palette.asset_id + (local ? ".png" : ".webp"));
  return Promise.all(files.map(async (file) => {
    const image = element("img");
    image.src = local ? window.journalImages[file] : "./assets/" + file;
    await image.decode();
    return image;
  }));
}

async function makeJournalImage(entries, palette) {
  const canvas = element("canvas");
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Canvas unavailable");
  const width = 900;
  const margin = 64;
  const font = '30px "Microsoft YaHei", "PingFang SC", sans-serif';
  const serif = '"Songti SC", "Noto Serif SC", SimSun, serif';
  const [cover, vessel] = await exportArtwork(palette);
  context.font = font;
  const rows = entries.map(({ title, body }, index) => {
    const hasVessel = index === 4 && vessel;
    const lines = wrappedLines(context, body, width - margin * 2 - (hasVessel ? 250 : 0));
    const height = Math.max(110 + lines.length * 48, hasVessel ? 258 : 0);
    return { title, lines, height, hasVessel };
  });
  canvas.width = width;
  canvas.height = 507 + rows.reduce((height, row) => height + row.height, 0);
  context.fillStyle = "#fbf1dd";
  context.fillRect(0, 0, width, canvas.height);
  if (location.protocol === "file:") context.drawImage(cover, 0, 0, width, 330);
  else context.drawImage(cover, 0, 475, 1080, 396, 0, 0, width, 330);
  const fade = context.createLinearGradient(0, 190, 0, 330);
  fade.addColorStop(0, "rgba(251,241,221,0)");
  fade.addColorStop(1, "#fbf1dd");
  context.fillStyle = fade;
  context.fillRect(0, 190, width, 140);
  context.fillStyle = "#482818";
  context.font = "bold 68px " + serif;
  context.fillText("长安游记", margin, 386);
  context.fillStyle = "#8d4a28";
  context.font = font;
  context.textAlign = "right";
  context.fillText("一日长安 · 上元之约", width - margin, 380);
  context.textAlign = "left";
  context.font = '20px "Microsoft YaHei", "PingFang SC", sans-serif';
  context.fillText("人物与对白为虚构故事，史实说明附出处。器物配色为创意方案。", margin, 412);
  let y = 447;
  for (const { title, lines, height, hasVessel } of rows) {
    context.fillStyle = "#c59961";
    context.fillRect(margin, y, width - 2 * margin, 2);
    context.fillStyle = "#9b3523";
    context.font = "bold 37px " + serif;
    context.fillText(title, margin, y + 61);
    context.fillStyle = "#39291f";
    context.font = font;
    lines.forEach((line, index) => context.fillText(line, margin, y + 116 + index * 48));
    if (hasVessel) context.drawImage(vessel, width - margin - 234, y + (height - 234) / 2, 234, 234);
    y += height;
  }
  context.fillStyle = "#c59961";
  context.fillRect(margin, y, width - 2 * margin, 2);
  return new Promise((resolve, reject) => canvas.toBlob((blob) => {
    if (blob) resolve(blob);
    else reject(new Error("PNG export unavailable"));
  }, "image/png"));
}

async function exportJournal() {
  if (exporting || !allRecorded()) return;
  const status = $("export-status");
  const button = $("save-journal");
  const snapshot = JSON.stringify(state.records);
  exporting = button.disabled = true;
  clearExportPreview();
  status.textContent = "正在生成游记图片…";
  status.hidden = false;
  try {
    const blob = await makeJournalImage(journalEntries(), savedPalette());
    if ($("journal").hidden || snapshot !== JSON.stringify(state.records)) return;
    previewUrl = URL.createObjectURL(blob);
    const img = $("export-preview");
    img.src = previewUrl;
    img.hidden = false;
    const link = element("a");
    link.href = previewUrl;
    link.download = "长安游记.png";
    document.body.append(link);
    if ("download" in link) link.click();
    link.remove();
    status.textContent = "长图已生成，也可长按下方图片保存。";
  } catch {
    status.textContent = canStore ? "图片还没生成，游记已保留。请再试一次。"
      : "图片还没生成，请留在本页重试。";
  } finally {
    exporting = button.disabled = false;
  }
}
