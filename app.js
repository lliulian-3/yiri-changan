"use strict";

const $ = (id) => document.getElementById(id);
const storageKey = "one-day-in-changan.ch01.v1";
const screens = ["home", "intro", "map", "summary"];
const landmarkIds = new Set(chapter.landmarks.map(({ id }) => id));
const markerButtons = new Map();
let storageAvailable = true;
let progress = readProgress();

function newProgress() {
  return {
    stage: "intro",
    line: 0,
    seen: [],
    selected: "",
    hint: false,
    result: "",
  };
}

function readProgress() {
  try {
    const raw = localStorage.getItem(storageKey);
    if (!raw) return null;
    const saved = JSON.parse(raw);
    if (!saved || !["intro", "map", "summary"].includes(saved.stage)) return null;

    const seen = Array.isArray(saved.seen)
      ? [...new Set(saved.seen.filter((id) => landmarkIds.has(id)))]
      : [];
    const result = saved.result === "skipped" ? "skipped" : "completed";
    const validSummary = saved.result === "skipped"
      || (saved.result === "completed" && seen.length === chapter.landmarks.length);
    const stage = saved.stage === "summary" && !validSummary ? "map" : saved.stage;

    return {
      stage,
      line: Number.isInteger(saved.line)
        ? Math.max(0, Math.min(saved.line, chapter.dialogue.length - 1))
        : 0,
      seen,
      selected: seen.includes(saved.selected) ? saved.selected : "",
      hint: saved.hint === true,
      result: stage === "summary" ? result : "",
    };
  } catch (error) {
    if (!(error instanceof SyntaxError)) storageAvailable = false;
    return null;
  }
}

function saveProgress() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(progress));
    storageAvailable = true;
  } catch {
    storageAvailable = false;
  }
  $("storage-note").hidden = storageAvailable;
}

function goTo(screen, moveFocus = true) {
  for (const name of screens) $(name).hidden = name !== screen;
  if (screen === "home") renderHome();
  if (screen === "intro") renderDialogue();
  if (screen === "map") renderMap();
  if (screen === "summary") renderSummary();
  if (moveFocus) $(screen + "-title").focus();
}

function renderHome() {
  $("opening-line").textContent = chapter.opening;
  $("start-button").textContent = progress ? "继续游览" : "开始游览";
  $("resume-note").hidden = !progress;
  if (progress) {
    $("resume-note").textContent = progress.stage === "summary"
      ? "本章游记已记录"
      : "已探访 " + progress.seen.length + " / " + chapter.landmarks.length + " 处地标";
  }
}

function renderDialogue() {
  const line = chapter.dialogue[progress.line];
  const last = progress.line === chapter.dialogue.length - 1;
  $("dialogue-step").textContent = "入场对白 " + (progress.line + 1) + " / " + chapter.dialogue.length;
  $("speaker").textContent = line.speaker;
  $("story-line").textContent = line.text;
  $("previous-line").disabled = progress.line === 0;
  $("next-line").textContent = last ? "打开地图" : "下一句";
}

function prepareMap() {
  const board = $("map-board");
  board.style.aspectRatio = chapter.map.width + " / " + chapter.map.height;
  $("map-caption").textContent = chapter.map.caption;
  if (chapter.map.src) {
    $("map-image").src = chapter.map.src;
    $("map-image").hidden = false;
  }
  for (const [index, landmark] of chapter.landmarks.entries()) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "marker";
    button.style.left = landmark.x + "%";
    button.style.top = landmark.y + "%";

    const label = document.createElement("span");
    label.className = "marker-label";
    label.textContent = landmark.label;
    const number = document.createElement("span");
    number.className = "marker-number";
    number.textContent = index + 1;
    number.setAttribute("aria-hidden", "true");
    button.append(number, label);
    button.addEventListener("click", () => visit(landmark.id));
    board.append(button);
    markerButtons.set(landmark.id, button);
  }
}

function visit(landmarkId) {
  if (!progress.seen.includes(landmarkId)) progress.seen.push(landmarkId);
  progress.selected = landmarkId;
  saveProgress();
  renderMap();
}

function renderMap() {
  const count = progress.seen.length;
  const total = chapter.landmarks.length;
  const complete = count === total;
  const selected = chapter.landmarks.find(({ id }) => id === progress.selected);

  $("progress").textContent = count + " / " + total + " 已探访";
  $("landmark-name").textContent = selected ? selected.label : "地标札记";
  $("landmark-text").textContent = selected ? selected.text : "点地图上的地标，看看沿途有什么。";
  $("hint-button").hidden = complete;
  $("skip-button").hidden = complete || !progress.hint;
  $("finish-button").hidden = !complete;
  $("map-hint").hidden = !progress.hint && !complete;
  if (complete) {
    $("map-hint").textContent = "三处地标都已探访，可以查看知识卡。";
  } else if (progress.hint) {
    const remaining = chapter.landmarks
      .filter(({ id }) => !progress.seen.includes(id))
      .map(({ label }) => label);
    $("map-hint").textContent = "还可以看看：" + remaining.join("、") + "。";
  }

  for (const landmark of chapter.landmarks) {
    const button = markerButtons.get(landmark.id);
    const visited = progress.seen.includes(landmark.id);
    button.classList.toggle("visited", visited);
    button.classList.toggle("selected", landmark.id === progress.selected);
    button.setAttribute("aria-label", landmark.label + (visited ? "，已探访" : "，未探访"));
  }
}

function finish(result) {
  progress.stage = "summary";
  progress.result = result;
  saveProgress();
  goTo("summary");
}

function renderSummary() {
  $("journal-entry").textContent = progress.result === "skipped" ? "本章略过。" : chapter.journal;
  $("knowledge-title").textContent = chapter.knowledge.title;
  $("knowledge-text").textContent = chapter.knowledge.text;
  $("knowledge-source").textContent = chapter.knowledge.source;
}

$("start-button").addEventListener("click", () => {
  if (!progress) {
    progress = newProgress();
    saveProgress();
  }
  goTo(progress.stage);
});

$("previous-line").addEventListener("click", () => {
  if (progress.line === 0) return;
  progress.line -= 1;
  saveProgress();
  renderDialogue();
  if (progress.line === 0) $("next-line").focus();
});

$("next-line").addEventListener("click", () => {
  if (progress.line < chapter.dialogue.length - 1) {
    progress.line += 1;
    saveProgress();
    renderDialogue();
    return;
  }
  progress.stage = "map";
  saveProgress();
  goTo("map");
});

$("hint-button").addEventListener("click", () => {
  progress.hint = true;
  saveProgress();
  renderMap();
});
$("skip-button").addEventListener("click", () => finish("skipped"));
$("finish-button").addEventListener("click", () => {
  if (progress.seen.length === chapter.landmarks.length) finish("completed");
});
$("replay-button").addEventListener("click", () => {
  progress = newProgress();
  saveProgress();
  goTo("intro");
});
$("home-button").addEventListener("click", () => goTo("home"));
$("return-button").addEventListener("click", () => goTo("home"));

for (const id of ["home-title", "map-title", "summary-title"]) $(id).textContent = chapter.title;
prepareMap();
$("storage-note").hidden = storageAvailable;
goTo("home", false);
