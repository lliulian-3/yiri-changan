const $ = (id) => document.getElementById(id);
const storageKey = "one-day-in-changan.journey.v01";
const legacyKey = "one-day-in-changan.ch01.v1";
const soundKey = "one-day-in-changan.muted";
const screens = ["home", "intro", "task", "summary", "records", "journal"];
let canStore = true;
let state = loadJourney();
let reviewId = "";
let meeting = null;

function newRun(id) {
  return {
    id,
    stage: "intro",
    line: 0,
    selected: "",
    feedback: "",
    hint: false,
    ready: false,
    game: taskProgress(chapters[id]),
  };
}

function readLocal(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    canStore = false;
    return null;
  }
}

function writeLocal(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    canStore = false;
  }
  $("storage-note").hidden = canStore;
}

function save() {
  writeLocal(storageKey, JSON.stringify(state));
}

function parseSaved(key) {
  try {
    return JSON.parse(readLocal(key));
  } catch {
    return null;
  }
}

function migrateFirstChapter(journey) {
  const old = parseSaved(legacyKey);
  if (!old || !["intro", "map", "summary"].includes(old.stage)) return;
  const run = newRun(firstChapter);
  const ids = Object.fromEntries(chapters[firstChapter].content.landmarks.map(
    ({ id }, index) => ["ch01_landmark_0" + (index + 1), id],
  ));
  const visited = Array.isArray(old.seen) ? [...new Set(old.seen.map((id) => ids[id]).filter(Boolean))] : [];
  run.line = Math.min(Math.max(0, Math.trunc(Number(old.line)) || 0), chapters[firstChapter].dialogue.length - 1);
  run.game.visited_ids = visited;
  run.game.first_landmark_id = visited[0] || "";
  run.selected = ids[old.selected] || "";
  run.ready = visited.length === chapters[firstChapter].content.landmarks.length;
  run.hint = old.hint === true;
  run.stage = old.stage === "intro" ? "intro" : "task";
  if (old.stage === "summary" && (run.ready || old.result === "skipped")) {
    const skipped = old.result === "skipped";
    journey.records[firstChapter] = skipped ? { status: "skipped" }
      : { status: "completed", first_landmark_id: run.game.first_landmark_id };
    run.stage = "summary";
    run.game = null;
  }
  journey.run = run;
}

function loadJourney() {
  const saved = parseSaved(storageKey);
  if ([1, 2].includes(saved?.version) && saved.records && typeof saved.records === "object"
      && (!saved.run || chapters[saved.run.id]) && (!saved.replay || chapters[saved.replay.id])) {
    return saved.version === 1 ? migratePrototype(saved) : saved;
  }
  const empty = { version: 2, run: null, replay: null, records: {} };
  migrateFirstChapter(empty);
  return empty;
}

function migratePrototype(journey) {
  const pointIds = Object.fromEntries(chapters.ch01.content.landmarks.map(
    ({ id }, index) => ["L" + (index + 1), id],
  ));
  const paletteIds = Object.fromEntries(chapters.ch05.content.palettes.map(
    ({ id }, index) => ["V" + (index + 1), id],
  ));
  const { ch01, ch05 } = journey.records;
  if (ch01?.status === "completed") ch01.first_landmark_id = pointIds[ch01.first_landmark_id];
  if (ch05?.status === "completed") ch05.selected_palette_id = paletteIds[ch05.selected_palette_id];
  for (const key of ["run", "replay"]) {
    const run = journey[key];
    if (!run?.game) continue;
    if (run.id !== firstChapter) {
      journey[key] = newRun(run.id);
      continue;
    }
    const game = run.game;
    game.visited_ids = game.visited_ids.map((id) => pointIds[id]).filter(Boolean);
    game.first_landmark_id = pointIds[game.first_landmark_id] || game.visited_ids[0] || "";
    run.selected = pointIds[run.selected] || "";
    run.ready = game.visited_ids.length === chapters.ch01.content.landmarks.length;
    run.feedback = run.ready ? chapters.ch01.feedback.success : "";
  }
  journey.version = 2;
  return journey;
}

function running() {
  return state.replay || state.run;
}

function allRecorded() {
  return interactionRules.every(({ chapter_id }) => Boolean(state.records[chapter_id]));
}

const renders = {
  home: renderHome,
  intro: renderDialogue,
  task: renderTask,
  summary: renderSummary,
  records: renderRecords,
  journal: renderJournal,
};

function show(screen, focus = true) {
  if (screen !== "intro") meeting = null;
  for (const name of screens) $(name).hidden = name !== screen;
  for (const button of document.querySelectorAll("[data-exit-replay]")) button.hidden = !state.replay;
  const chapterScene = screen === "summary" ? reviewId || state.run.id : (meeting || running())?.id;
  drawScene(screen, ["home", "records", "journal"].includes(screen) ? "cover" : chapterScene, Boolean(meeting));
  renders[screen]();
  if (focus) {
    $(screen + "-title").focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }
}

function renderHome() {
  const run = running();
  const showJournal = !state.replay && allRecorded()
    && (!state.run || state.run.stage === "journal");
  $("start-button").textContent = showJournal ? "查看我的游记"
    : run ? state.replay ? "继续重玩" : "继续游历" : "展开来信";
  $("recall-button").hidden = Object.keys(state.records).length === 0;
  $("resume-note").hidden = showJournal || !run;
  if (showJournal) return;
  if (!run) return;
  const index = interactionRules.findIndex(({ chapter_id }) => chapter_id === run.id) + 1;
  const activity = state.replay ? "重玩中" : "游历中";
  $("resume-note").textContent = run.stage === "journal" ? "六章游记已记录"
    : activity + " · 第 " + index + "/6 章 · " + chapters[run.id].title;
}

function renderDialogue() {
  const run = meeting || running();
  const chapter = chapters[run.id];
  const dialogue = meeting ? meeting.dialogue : chapter.dialogue;
  const [speaker, line] = dialogue[run.line];
  const last = run.line === dialogue.length - 1;
  $("intro-title").textContent = meeting ? "灯下重逢" : chapter.title;
  $("scene").textContent = meeting ? chapter.feedback.success : chapter.scene;
  const chapterIndex = interactionRules.findIndex((rule) => rule.chapter_id === run.id);
  $("dialogue-step").textContent = meeting ? "第六章 · 上元夜" : "第" + "一二三四五六"[chapterIndex] + "章";
  $("dialogue-count").textContent = (run.line + 1) + " / " + dialogue.length;
  const portrait = dialoguePortraits[speaker];
  $("speaker").textContent = portrait.label;
  $("conversation").dataset.speakerSide = portrait.side;
  $("conversation").classList.toggle("letter", Boolean(portrait.letter));
  renderDialogueStage(dialogue, speaker, line);
  $("leave-ending").hidden = !meeting || last;
  $("previous-line").hidden = dialogue.length < 2;
  $("previous-line").disabled = run.line === 0;
  $("next-line").textContent = !last ? "下一句" : meeting ? "看本章小结"
    : run.id === firstChapter ? "展开城图" : "开始任务";
}

function playMeeting(line = 0) {
  const dialogue = lanternEnding();
  meeting = { id: "ch06", dialogue, line: Math.min(line, dialogue.length - 1) };
  show("intro");
}

function changeLine(step) {
  const run = meeting || running();
  run.line += step;
  if (meeting && !reviewId) state.run.endingLine = run.line;
  save();
  renderDialogue();
  if (run.line === 0) $("next-line").focus({ preventScroll: true });
}

function leaveMeeting() {
  if (!reviewId) {
    delete state.run.endingLine;
    save();
  }
  show("summary");
}

function renderTask(focusChoice) {
  const run = running();
  const chapter = chapters[run.id];
  $("task-label").textContent = chapter.short_name;
  $("task-title").textContent = chapter.title;
  $("task-intro").textContent = chapter.intro;
  const parent = $("task-content");
  parent.replaceChildren();
  $("props").replaceChildren();
  $("progress").textContent = taskRenderers[chapter.type](parent, chapter, run, (choice) => {
    save();
    renderTask(choice);
  });
  $("feedback").textContent = run.feedback;
  $("feedback").hidden = !run.feedback;
  $("task-hint").textContent = chapter.hint;
  const isPalette = chapter.type === "palette";
  $("hint-button").hidden = run.ready || isPalette;
  $("task-hint").hidden = isPalette || !run.hint || run.ready;
  $("skip-button").hidden = isPalette || !run.hint || run.ready;
  $("finish-button").textContent = chapter.finish;
  $("finish-button").hidden = !run.ready && chapter.type !== "palette";
  $("finish-button").disabled = isPalette && !run.ready;
  if (focusChoice === "finish") $("finish-button").focus({ preventScroll: true });
  else {
    keepFocus(parent, focusChoice);
    keepFocus($("props"), focusChoice);
  }
}

function finish(status) {
  const run = running();
  if (status === "skipped" && run.ready) {
    renderTask();
    return;
  }
  const replay = Boolean(state.replay);
  if (status === "skipped" && replay) {
    leaveReplay();
    return;
  }
  const record = { status };
  if (status === "completed") {
    playEffect(doneSound);
    if (run.id === "ch01") record.first_landmark_id = run.game.first_landmark_id;
    if (run.id === "ch05") record.selected_palette_id = run.game.preview_id;
  }
  state.records[run.id] = record;
  if (replay) state.replay = null;
  else {
    run.stage = "summary";
    run.game = null;
  }
  reviewId = replay ? run.id : "";
  const reunion = run.id === "ch06" && status === "completed";
  if (reunion && !replay) run.endingLine = 0;
  save();
  if (reunion) playMeeting();
  else show("summary");
}

function renderSummary() {
  const id = reviewId || state.run.id;
  const chapter = chapters[id];
  const record = state.records[id];
  const skipped = record.status === "skipped";
  const extra = $("summary-extra");
  const finishingPalette = id === "ch05" && !skipped ? getPalette(record.selected_palette_id) : null;
  extra.replaceChildren();
  $("summary-label").textContent = reviewId ? "章节回顾" : skipped ? "本章略过" : "本章已完成";
  $("summary-title").textContent = chapter.title;
  $("journal-entry").textContent = summarize(id, record);
  const ending = $("summary-ending");
  ending.hidden = id !== "ch06" || skipped;
  $("ending-recap").hidden = ending.hidden;
  $("ending-text").open = false;
  ending.replaceChildren();
  if (!ending.hidden) {
    for (const [speaker, words] of lanternEnding()) {
      const { side, file, label } = dialoguePortraits[speaker];
      const row = element("div", "ending-line ending-" + side);
      const portrait = element("div", "ending-portrait");
      portrait.append(propImage(file));
      const bubble = element("div", "ending-bubble");
      bubble.append(element("span", "ending-speaker", label), element("p", "", words));
      row.append(portrait, bubble);
      ending.append(row);
    }
  }
  const transition = id === "ch06" ? (skipped ? "" : chapter.content.closing) : chapter.transition;
  $("summary-transition").hidden = !transition;
  $("summary-transition").textContent = transition || "";
  if (id === "ch04" && !skipped) {
    const { lines, line_order, poem_title, author, source, reading } = chapter.content;
    extra.append(element("h2", "", poem_title + " · " + author));
    extra.append(element("p", "preserve-lines", line_order.map((id) => lines[id]).join("\n")));
    extra.append(element("p", "muted small", source));
    extra.append(element("p", "", "赏析 · " + reading));
  }
  if (finishingPalette) {
    if (!reviewId) extra.append(element("p", "", chapter.feedback.success.replace("{色名}", () => finishingPalette.name)));
  }
  $("knowledge-title").textContent = chapter.knowledge.title;
  $("knowledge-text").textContent = chapter.knowledge.body;
  $("knowledge-sources").open = false;
  const sources = $("knowledge-source");
  sources.replaceChildren();
  for (const { id: factId, title, url } of chapter.knowledge.sources) {
    const row = element("li");
    const link = element("a", "", factId + " · " + title);
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    row.append(link);
    sources.append(row);
  }
  $("next-chapter").hidden = Boolean(reviewId) || (chapter.next === "journal" && !allRecorded());
  $("next-chapter").textContent = chapter.advance;
}

function openRecord(id) {
  reviewId = id;
  show("summary");
}

function renderRecords() {
  const list = $("record-list");
  list.replaceChildren();
  for (const { chapter_id: id } of interactionRules) {
    const chapter = chapters[id];
    const record = state.records[id];
    const item = element("article", "record-row");
    item.append(element("h2", "", chapter.title));
    if (record) {
      item.append(element("p", "muted", record.status === "skipped" ? "略过" : summarize(id, record)));
      const actions = element("div", "actions");
      actions.append(
        gameButton("回顾", () => openRecord(id)),
        gameButton("重玩本章", () => startReplay(id)),
      );
      item.append(actions);
    } else {
      item.append(element("p", "muted", "尚未游历"));
    }
    list.append(item);
  }
  $("records-journal").hidden = !allRecorded();
}

function startReplay(id) {
  state.replay = newRun(id);
  reviewId = "";
  save();
  show("intro");
}

function leaveReplay() {
  const id = state.replay.id;
  state.replay = null;
  save();
  openRecord(id);
}

function renderJournal() {
  clearExportPreview();
  const list = $("journal-list");
  list.replaceChildren();
  const palette = savedPalette();
  for (const [index, entry] of journalEntries().entries()) {
    const item = element("li");
    item.append(element("h2", "", entry.title), element("p", "", entry.body));
    if (index === 4 && palette) {
      const vessel = element("figure", "vessel-frame");
      vessel.append(vesselImage(palette), element("figcaption", "muted", palette.name + " · 创意配色"));
      item.append(vessel);
    }
    list.append(item);
  }
}

$("start-button").addEventListener("click", () => {
  if (!state.replay && allRecorded() && (!state.run || state.run.stage === "journal")) {
    if (state.run) state.run.stage = "journal";
    save();
    show("journal");
    return;
  }
  if (!state.run) state.run = newRun(firstChapter);
  reviewId = "";
  save();
  const run = running();
  if (run.id === "ch06" && run.stage === "summary" && Number.isInteger(run.endingLine)) playMeeting(run.endingLine);
  else show(run.stage);
});
$("home-button").addEventListener("click", () => show("home"));
$("recall-button").addEventListener("click", () => show("records"));
$("back-to-records").addEventListener("click", () => show("records"));
$("back-from-journal").addEventListener("click", () => show("records"));
$("records-journal").addEventListener("click", () => {
  if (allRecorded()) show("journal");
});
$("replay-button").addEventListener("click", () => startReplay(reviewId || state.run.id));
$("save-journal").addEventListener("click", exportJournal);

$("replay-ending").addEventListener("click", () => playMeeting());
$("leave-ending").addEventListener("click", leaveMeeting);
$("previous-line").addEventListener("click", () => changeLine(-1));
$("next-line").addEventListener("click", () => {
  const run = meeting || running();
  const dialogue = meeting ? meeting.dialogue : chapters[run.id].dialogue;
  if (run.line + 1 < dialogue.length) return changeLine(1);
  if (meeting) return leaveMeeting();
  run.stage = "task";
  save();
  show("task");
});

$("next-chapter").addEventListener("click", () => {
  const chapter = chapters[state.run.id];
  const record = state.records[chapter.chapter_id];
  const next = record.status === "skipped" ? chapter.skip_next : chapter.next;
  if (next === "journal") {
    if (!allRecorded()) return;
    state.run.stage = "journal";
  } else {
    state.run = newRun(next);
  }
  save();
  show(state.run.stage);
});

$("hint-button").addEventListener("click", () => {
  running().hint = true;
  save();
  renderTask();
});

const skipDialog = $("skip-dialog");
$("skip-button").addEventListener("click", () => {
  if (running().ready) {
    renderTask();
    return;
  }
  skipDialog.returnValue = "";
  $("skip-description").textContent = state.replay
    ? "这次重玩会结束，原来的章节记录会保留。"
    : "这章会在游记中记为略过，之后还可以回来补完。";
  skipDialog.showModal();
});
skipDialog.addEventListener("close", () => {
  if (skipDialog.returnValue === "confirm" && !running().ready) finish("skipped");
  else if (running().ready) renderTask();
});
$("finish-button").addEventListener("click", () => {
  const run = running();
  if (!run.ready) {
    run.feedback = chapters[run.id].feedback.incomplete;
    save();
    renderTask();
    return;
  }
  finish("completed");
});
for (const button of document.querySelectorAll("[data-exit-replay]")) {
  button.addEventListener("click", leaveReplay);
}

let muted = readLocal(soundKey) === "true";
let audioStarted = false;
const music = new Audio();
music.preload = "none";
music.src = artwork.music;
const clickSound = new Audio(artwork.click);
const doneSound = new Audio(artwork.done);
music.loop = true;
music.volume = 0.25;
clickSound.volume = 0.45;
doneSound.volume = 0.55;

function playMusic() {
  if (!muted && audioStarted && !document.hidden && music.paused) music.play().catch(() => {});
}

function playEffect(sound) {
  if (muted || document.hidden) return;
  sound.currentTime = 0;
  sound.play().catch(() => {});
}

function pauseAudio() {
  for (const track of [music, clickSound, doneSound]) track.pause();
}

function updateSoundButton() {
  $("sound").setAttribute("aria-pressed", String(muted));
  $("sound-label").textContent = muted ? "开启声音" : "静音";
}

updateSoundButton();
$("sound").addEventListener("click", () => {
  muted = !muted;
  updateSoundButton();
  writeLocal(soundKey, String(muted));
  if (muted) pauseAudio();
  else playMusic();
});
document.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button || button.disabled) return;
  audioStarted = true;
  if (button.id === "sound") return;
  playMusic();
  if (button.id !== "finish-button" || !running()?.ready) playEffect(clickSound);
}, true);
document.addEventListener("visibilitychange", () => {
  if (document.hidden) pauseAudio();
  else playMusic();
});
window.addEventListener("pagehide", pauseAudio);
window.addEventListener("pageshow", playMusic);
window.addEventListener("pagehide", clearExportPreview);

if (location.protocol !== "file:" && "serviceWorker" in navigator) {
  const hadController = Boolean(navigator.serviceWorker.controller);
  if (hadController) {
    navigator.serviceWorker.addEventListener("controllerchange", () => {
      window.location.reload();
    }, { once: true });
  }
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js", { updateViaCache: "none" })
      .then(() => navigator.serviceWorker.ready)
      .then((registration) => registration.active?.postMessage({ type: "CACHE_MEDIA" }))
      .catch((error) => console.warn("离线资源加载失败", error));
  }, { once: true });
}
let installPrompt;
window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  installPrompt = event;
  $("install").hidden = false;
});
$("install").addEventListener("click", async () => {
  if (!installPrompt) return;
  const prompt = installPrompt;
  installPrompt = null;
  $("install").hidden = true;
  await prompt.prompt();
});
window.addEventListener("appinstalled", () => {
  installPrompt = null;
  $("install").hidden = true;
});
$("storage-note").hidden = canStore;
show("home", false);
