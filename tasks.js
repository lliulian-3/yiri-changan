function element(tag, className = "", text = "") {
  const item = document.createElement(tag);
  if (className) item.className = className;
  if (text) item.textContent = text;
  return item;
}

function gameButton(label, action, className = "secondary") {
  const button = element("button", className, label);
  button.type = "button";
  button.addEventListener("click", action);
  return button;
}

function propImage(id, alt = "") {
  const image = element("img");
  image.src = "./assets/" + id + ".webp";
  image.alt = alt;
  image.draggable = false;
  return image;
}

// 口部定位使用原图坐标：[唇线中心 x、y，宽，高，倾角]。游学者原图为 720×1440，其余为 768×768。
const dialoguePortraits = {
  "我": { file: "shared_char_01", label: "游学者", side: "left", mouth: [363, 222, 26, 10, 0] },
  "阿砚来信": { file: "cast_阿砚", label: "阿砚来信", side: "right", letter: true },
  // 阿砚的原画自带张口笑容，叠加口型会压过原来的牙齿和笑线。
  "阿砚": { file: "cast_阿砚", label: "阿砚", side: "right" },
  "摊主": { file: "cast_摊主", label: "摊主", side: "right", mouth: [396, 231, 49, 12, -8] },
  "茶娘": { file: "cast_茶娘", label: "茶娘", side: "right", mouth: [420, 276, 35, 14, -15] },
  // 匠人的原画嘴部有胡须遮挡，保留原笔触，用轻微点头表现说话。
  "匠人": { file: "cast_匠人", label: "匠人", side: "right" },
};

function stageCharacter(name) {
  const { file, side, letter, mouth } = dialoguePortraits[name];
  const actor = element("div", "stage-character stage-" + side + (letter ? " is-letter" : ""));
  const figure = element("div", "stage-figure");
  figure.append(propImage(file));
  if (letter) {
    actor.append(figure, element("span", "letter-seal", "来信"));
    return actor;
  }
  if (mouth) {
    const [x, y, width, height, angle] = mouth;
    const [w, h] = side === "left" ? [720, 1440] : [768, 768];
    const lips = element("span", "stage-mouth");
    lips.style.left = (x - width / 2) / w * 100 + "%";
    lips.style.top = (y - height * .16) / h * 100 + "%";
    lips.style.width = width / w * 100 + "%";
    lips.style.height = height / h * 100 + "%";
    lips.style.rotate = angle + "deg";
    figure.append(lips);
  }
  actor.append(figure);
  return actor;
}

// 依标点停顿，切句时取消上一句的口型和点头动作。来信只展开文字。
function renderDialogueStage(dialogue, speaker, line) {
  const stage = $("dialogue-stage");
  const portrait = dialoguePortraits[speaker];
  if (!stage.children.length) {
    const companion = dialogue.find(([name]) => name !== "我")?.[0];
    stage.className = companion && dialoguePortraits[companion].letter ? "letter-scene" : "";
    stage.append(stageCharacter("我"));
    if (companion) stage.append(stageCharacter(companion));
  }
  stage.dataset.side = portrait.side;
  stage.getAnimations?.({ subtree: true }).forEach((motion) => {
    if (motion.id === "speech") motion.cancel();
  });
  const reduced = !stage.getAnimations || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const text = $("story-line");
  text.replaceChildren();
  if (reduced) {
    text.textContent = line;
    return;
  }
  const frames = [];
  let time = 0;
  for (const [i, char] of [...line].entries()) {
    const word = element("span", "", char);
    word.style.animationDelay = Math.round(time * .52) + "ms";
    text.append(word);
    const pause = /[，。？！、…]/.test(char);
    const duration = pause ? 210 : 120 + (i % 3) * 21;
    const open = [.92, .58, .78, 1, .65][i % 5];
    frames.push({ offset: time, transform: "scaleY(0)", opacity: 0 });
    if (!pause) frames.push({
      offset: time + duration * .44,
      transform: "scaleY(" + open + ")",
      opacity: 1,
    });
    time += duration;
  }
  if (portrait.letter) return;
  const figure = stage.querySelector(".stage-" + portrait.side + " .stage-figure");
  if (portrait.mouth) {
    const lips = figure.querySelector(".stage-mouth");
    frames.push({ offset: time, transform: "scaleY(0)", opacity: 0 });
    for (const frame of frames) frame.offset /= time;
    lips.animate(frames, { duration: time, id: "speech" });
  }
  figure.animate([
    { transform: "none" },
    { transform: "translateY(1.4%) rotate(1.1deg)", offset: .19 },
    { transform: "translateY(-.5%) rotate(-.55deg)", offset: .48 },
    { transform: "translateY(.55%) rotate(.5deg)", offset: .78 },
    { transform: "none" },
  ], { duration: Math.min(1950, time), easing: "ease-in-out", id: "speech" });
}

function drawScene(screen, id, meeting) {
  document.body.dataset.screen = screen;
  const scenery = $("scenery");
  const layer = $("props");
  const dialogueStage = $("dialogue-stage");
  dialogueStage.hidden = screen !== "intro";
  dialogueStage.replaceChildren();
  if (scenery.dataset.scene !== id) {
    scenery.dataset.scene = id;
    $("backdrop").src = "./assets/" + id + "_bg_01.webp";
  }
  layer.replaceChildren();
  if (screen === "intro" && id !== "ch06") return;
  if (screen === "task" || id === "cover") return;
  const completed = screen === "summary" && state.records[id]?.status === "completed";
  if (id === "ch01") layer.append(propImage("shared_char_01", "持信的游学者"));
  if (id === "ch02") {
    const items = element("div", "market-goods");
    for (const [key, name] of Object.entries(chapters.ch02.content.goods)) items.append(propImage(key, name));
    layer.append(items);
  }
  if (id === "ch05") {
    const palette = completed && savedPalette();
    layer.append(vesselImage(palette || chapters.ch05.content.palettes[0]));
  }
  if (id === "ch06") {
    const row = element("div", "lantern-row");
    for (let index = 0; index < 3; index++) {
      row.append(propImage(completed || meeting ? "ch06_prop_on" : "ch06_prop_off"));
    }
    layer.append(row);
  }
}

function shuffle(values) {
  const order = [...values];
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  if (order.length > 1 && order.every((value, i) => value === values[i])) {
    order.push(order.shift());
  }
  return order;
}

function taskProgress(chapter) {
  const data = chapter.content;
  switch (chapter.type) {
    case "hotspots": return { visited_ids: [], first_landmark_id: "" };
    case "lights": return { lit_ids: [] };
    case "match": return {
      selected_good_id: "",
      matched_good_ids: [],
      clue_order: shuffle(Object.keys(data.clues)),
    };
    case "sequence": return { queue: [], card_order: shuffle(data.correct_order) };
    case "poem": return { accepted_line_ids: [], line_order: shuffle(data.line_order.slice(1)) };
    case "palette": return { preview_id: data.palettes[0].id, selected_palette_id: "" };
  }
}

function keepFocus(list, id) {
  if (id) list.querySelector('[data-choice="' + CSS.escape(id) + '"]')?.focus({ preventScroll: true });
}

function gameChoices(parent, choices, onSelect, active = [], checked = []) {
  const row = element("div", "game-choices");
  for (const { id, label, image } of choices) {
    const visited = checked.includes(id);
    const button = gameButton(label + (visited ? " ✓" : ""), () => onSelect(id));
    button.dataset.choice = id;
    button.classList.toggle("visited", visited);
    button.setAttribute("aria-pressed", String(active.includes(id)));
    if (image) {
      button.prepend(propImage(image));
    }
    row.append(button);
  }
  parent.append(row);
  return row;
}

function describePoint(parent, label, text, close) {
  const panel = element("div", "point-detail");
  if (text) {
    panel.append(element("h2", "", label), element("p", "", text));
    panel.append(gameButton("关闭说明", close));
  } else {
    panel.append(element("p", "muted", "点选一处查看说明。"));
  }
  parent.append(panel);
}

function renderMapTask(parent, chapter, run, update) {
  const points = chapter.content.landmarks;
  const game = run.game;
  const board = element("div", "map-board");
  board.setAttribute("role", "group");
  board.setAttribute("aria-label", "唐长安城方位示意图，非等比例");
  board.style.aspectRatio = artwork.map.width + " / " + artwork.map.height;
  const image = element("img", "map-image");
  image.alt = "";
  image.fetchPriority = "high";
  image.src = artwork.map.src;
  board.append(image);

  function visit(id, control) {
    const count = game.visited_ids.length;
    const repeated = game.visited_ids.includes(id);
    if (!repeated) game.visited_ids.push(id);
    if (!game.first_landmark_id) game.first_landmark_id = id;
    run.selected = id;
    run.ready = game.visited_ids.length === points.length;
    run.feedback = run.ready ? chapter.feedback.success : repeated && count ? chapter.feedback.incomplete : "";
    update(control);
  }

  for (const [index, point] of points.entries()) {
    const visited = game.visited_ids.includes(point.id);
    const button = gameButton("", () => visit(point.id, "marker-" + point.id), "marker");
    button.dataset.choice = "marker-" + point.id;
    button.style.left = point.x_pct + "%";
    button.style.top = point.y_pct + "%";
    button.classList.toggle("visited", visited);
    button.classList.toggle("selected", run.selected === point.id);
    button.setAttribute("aria-label", point.name + (visited ? "，已读" : "，未读"));
    button.append(
      element("span", "marker-number", visited ? "✓" : String(index + 1)),
      element("span", "marker-label", point.name),
    );
    board.append(button);
  }

  const detail = element("div", "map-detail");
  gameChoices(detail, points.map(({ id, name }) => ({ id, label: name })),
    (id) => visit(id, id), [run.selected], game.visited_ids);
  const selected = getLandmark(run.selected);
  describePoint(detail, selected?.name, selected?.body, () => {
    const choice = run.selected;
    run.selected = "";
    update(choice);
  });
  $("props").append(board);
  parent.append(detail, element("p", "muted small map-note", "唐长安城方位示意图 · 上北下南，非等比例"));
  return "已找到 " + game.visited_ids.length + "/" + points.length;
}

function renderMatchTask(parent, chapter, run, update) {
  const { goods, clues, pair_map, reason_by_good, wrong_by_good } = chapter.content;
  const goodsList = Object.entries(goods).map(([id, label]) => ({ id, label, image: id }));
  const game = run.game;
  const matched = game.matched_good_ids;
  const sections = element("div", "game-panel market");
  const items = gameChoices($("props"), goodsList, (id) => {
    game.selected_good_id = matched.includes(id) ? "" : id;
    run.feedback = matched.includes(id) ? reason_by_good[id] : "给这件货物选一张货签。";
    update(id);
  }, [game.selected_good_id], matched);
  items.className = "game-choices market-goods";
  const matchedClues = matched.map((id) => pair_map[id]);

  gameChoices(sections, game.clue_order.map((id) => ({ id, label: clues[id] })), (id) => {
    const good = game.selected_good_id;
    if (matchedClues.includes(id)) {
      run.feedback = reason_by_good[matched.find((item) => pair_map[item] === id)];
    } else if (!good) {
      run.feedback = "先点一件货物，再选货签。";
    } else if (pair_map[good] !== id) {
      run.feedback = chapter.feedback.incomplete + "\n" + wrong_by_good[good];
    } else {
      matched.push(good);
      game.selected_good_id = "";
      run.ready = matched.length === goodsList.length;
      run.feedback = reason_by_good[good] + (run.ready ? "\n" + chapter.feedback.success : "");
    }
    update(id);
  }, [], matchedClues);
  parent.append(sections);
  return "已配好 " + matched.length + "/" + goodsList.length;
}

function renderSequenceTask(parent, chapter, run, update) {
  const { correct_order, steps, step_notes, wrong_notes } = chapter.content;
  const { queue, card_order } = run.game;
  $("props").append(propImage("ch03_prop_01", "煎茶用的炉釜、茶碾、茶夹、茶饼、水瓢和茶碗"));
  const panel = element("div", "game-panel tea");
  const choices = card_order.map((id) => {
    const index = queue.indexOf(id);
    return { id, label: index === -1 ? steps[id] : (index + 1) + ". " + steps[id] };
  });
  gameChoices(panel, choices, (id) => {
    if (!run.ready && !queue.includes(id)) {
      queue.push(id);
      run.feedback = "";
      update(id);
    }
  }, queue);
  if (queue.length && !run.ready) {
    panel.append(element("p", "muted", queue.map((id) => steps[id]).join(" → ")));
  }
  if (!run.ready) {
    const actions = element("div", "actions");
    const undo = gameButton("撤销上一步", () => {
      const removed = queue.pop();
      run.feedback = "";
      update(removed);
    });
    const reset = gameButton("重新排", () => {
      queue.length = 0;
      run.feedback = "";
      update(card_order[0]);
    });
    const submit = gameButton("试一试", () => {
      const wrong = correct_order.findIndex((id, index) => queue[index] !== id);
      run.ready = wrong === -1;
      run.feedback = run.ready ? chapter.feedback.success
        : chapter.feedback.incomplete.replace("{序号}", String(wrong + 1)) + "\n" + wrong_notes[wrong];
      update(run.ready ? "finish" : "sequence-submit");
    }, "primary");
    undo.disabled = reset.disabled = queue.length === 0;
    submit.disabled = queue.length !== correct_order.length;
    submit.dataset.choice = "sequence-submit";
    actions.append(undo, reset, submit);
    panel.append(actions);
  } else {
    const details = element("details");
    const notes = element("ol", "step-notes");
    for (const id of correct_order) notes.append(element("li", "", steps[id] + "。 " + step_notes[id]));
    details.append(element("summary", "", "细看煎茶四步"), notes);
    panel.append(details);
  }
  parent.append(panel);
  return "已排列 " + queue.length + "/" + correct_order.length;
}

function renderPoemTask(parent, chapter, run, update) {
  const { lines, line_order: correctOrder, poem_title, author, wrong_notes } = chapter.content;
  const { accepted_line_ids: accepted, line_order } = run.game;
  const panel = element("div", "game-panel poem");
  const scroll = element("div", "poem-scroll");
  const writing = element("div", "poem-lines");
  writing.setAttribute("aria-live", "polite");
  for (const id of [correctOrder[0], ...accepted]) writing.append(element("p", "", lines[id]));
  scroll.append(propImage("ch04_prop_01"), writing);
  $("props").append(scroll);
  panel.append(element("h2", "", poem_title + " · " + author));
  gameChoices(panel, line_order.map((id) => ({ id, label: lines[id] })), (id) => {
    if (accepted.includes(id)) return;
    if (id === correctOrder[accepted.length + 1]) {
      accepted.push(id);
      run.ready = accepted.length === correctOrder.length - 1;
      run.feedback = run.ready ? chapter.feedback.success : "接对了，再续下一句。";
    } else {
      run.feedback = wrong_notes[accepted.length];
    }
    update(id);
  }, accepted, accepted);
  parent.append(panel);
  return "已续上 " + accepted.length + "/" + (correctOrder.length - 1);
}

function renderPaletteTask(parent, chapter, run, update) {
  const { object_name, palettes, art_note } = chapter.content;
  const game = run.game;
  const panel = element("div", "game-panel palette");
  const palette = getPalette(game.preview_id);
  $("props").append(vesselImage(palette));
  gameChoices(panel, palettes.map(({ id, name }) => ({ id, label: name })), (id) => {
    game.preview_id = id;
    game.selected_palette_id = "";
    run.ready = true;
    run.feedback = "";
    update(id);
  }, run.ready ? [game.preview_id] : []);
  panel.append(element("p", "", object_name + " · " + palette.name + "。 " + palette.description));
  panel.append(element("p", "muted small palette-status",
    run.ready ? "已选 · " + palette.name : "预览 · " + palette.name));
  if (!run.ready) {
    panel.append(element("p", "small muted", "先点一种配色，再收入游记。"));
  }
  panel.append(element("p", "small muted", art_note));
  parent.append(panel);
  return run.ready ? "已选 " + palette.name : "待选择";
}

function renderLampsTask(parent, chapter, run, update) {
  const { lamp_lines } = chapter.content;
  const lit = run.game.lit_ids;
  const lamps = Object.keys(lamp_lines).map((id, index) => ({ id, label: ["左灯", "中灯", "右灯"][index] }));
  const panel = element("div", "game-panel");
  const picture = element("div", "lantern-row");
  function toggleLamp(id, choice) {
    const alreadyLit = lit.includes(id);
    if (!alreadyLit) lit.push(id);
    run.selected = id;
    run.ready = lit.length === lamps.length;
    run.feedback = run.ready ? chapter.feedback.success : alreadyLit ? chapter.feedback.incomplete : "";
    update(choice);
  }

  for (const { id, label } of lamps) {
    const on = lit.includes(id);
    const button = gameButton("", () => toggleLamp(id, "lamp-" + id), "lantern");
    button.dataset.choice = "lamp-" + id;
    button.classList.toggle("lit", on);
    button.setAttribute("aria-label", label + (on ? "，已亮" : "，未亮"));
    button.setAttribute("aria-pressed", String(on));
    button.append(propImage(on ? "ch06_prop_on" : "ch06_prop_off"));
    picture.append(button);
  }
  $("props").append(picture);
  gameChoices(panel, lamps, (id) => toggleLamp(id, id), [run.selected], lit);
  const detail = lamp_lines[run.selected];
  describePoint(panel, "灯下短句", detail, () => {
    const choice = run.selected;
    run.selected = "";
    update(choice);
  });
  parent.append(panel);
  return "已点亮 " + lit.length + "/" + lamps.length;
}

const taskRenderers = {
  hotspots: renderMapTask,
  match: renderMatchTask,
  sequence: renderSequenceTask,
  poem: renderPoemTask,
  palette: renderPaletteTask,
  lights: renderLampsTask,
};
