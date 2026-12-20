// Original v01 interaction specification, packaged as JavaScript for file:// previews.
const interactionRules = [
  {
    "task_id": "ch01_t01",
    "chapter_id": "ch01",
    "title": "初入长安",
    "short_name": "展图认路",
    "minutes": 1.5,
    "type": "hotspots",
    "goal": "从友人寄来的图上找路。把第一个点开的地方留到结尾再提。",
    "intro": "展开城图，点一点你最想去的地方。三处都看过，就去西市。",
    "actions": [
      "点任一地标，原位展开说明，记下第一次点选的编号。",
      "依次看完其余两处。可重复查看，点空白不改变进度。",
      "读完第三处，主动点“收起城图”，看知识卡，再点“去西市”。"
    ],
    "success_condition": "三个不同的地标都点过，进度到 3/3 后允许收图。",
    "feedback": {
      "incomplete": "这里你已看过了。再找找还没留下记号的地方。",
      "success": "路已经认熟了，去西市看看吧。"
    },
    "hint": "找图上空心的圆点。也可以从图下方点地名。",
    "skip_rule": "先看提示，再点“略过本章”。二次确认后，首次游玩只记“略过”，清除本章临时选择，仍可看知识卡和继续。重玩时仅退出重玩，保留上次记录。",
    "reward": "标题“初识长安”。首条游记显示“我在图上最先找到了{首个地标}。”",
    "asset_ids": [
      "ch01_bg_01",
      "shared_char_01",
      "ch01_map_01"
    ],
    "fact_ids": [],
    "content_status": "待吕核准",
    "content_keys": [
      "landmarks"
    ],
    "progress_keys": [
      "visited_ids",
      "first_landmark_id"
    ],
    "art": "城门主景、主角透明图、独立无字示意图。另附三点位置预览，程序叠加标记。",
    "content_needed": "三处地标名称、图上相对位置、各一句解释和位置依据。核实示意图的参考来源。",
    "edge_case": "3/3 后重复点只重读。收图前刷新须恢复首次选择。略过则不在结尾引用地名。",
    "version": "v01",
    "card_fields": [
      "title",
      "body",
      "fact_ids",
      "sources"
    ],
    "answer_source": "吕的核准文稿，由应按任务编号映射。试色名称由邹提供。",
    "next": "ch02",
    "replay": "回顾只读。重玩不清旧记录，重新完成才替换对应的一条记载。",
    "save_rule": "每次操作在本地保存当前阶段和已选编号，恢复时保持原顺序。以章节号保存唯一结果。",
    "skip_next": "ch02"
  },
  {
    "task_id": "ch02_t01",
    "chapter_id": "ch02",
    "title": "西市寻珍",
    "short_name": "配好货签",
    "minutes": 2,
    "type": "match",
    "goal": "帮摊主把三张散落的货签放回原处，读懂货物与往来的关系。",
    "intro": "先点一件货物，再给它找一张相配的货签。",
    "actions": [
      "上排点商品，下排点货签。选货前点签，提示先选商品。",
      "一对正确就固定，给出一句依据。答错只退回这张签，仍可换商品。",
      "三对齐全后，点“看西市见闻”，再到茶席。"
    ],
    "success_condition": "三件商品与三张货签按吕的定稿一一对应，全部匹配。",
    "feedback": {
      "incomplete": "这张签和手里的货物还对不上，再读读描写它的那句话。",
      "success": "三张货签都有了着落。摊主请你歇脚喝茶。"
    },
    "hint": "先找一件特征最鲜明的货物，再从签上找对应的词。",
    "skip_rule": "先看提示，再点“略过本章”。二次确认后，首次游玩只记“略过”，清除本章临时选择，仍可看知识卡和继续。重玩时仅退出重玩，保留上次记录。",
    "reward": "标题“西市货签”。记录三件商品的名称和吕核定的一条往来见闻。",
    "asset_ids": [
      "ch02_bg_01",
      "ch02_prop_01",
      "ch02_prop_02",
      "ch02_prop_03"
    ],
    "fact_ids": [],
    "content_status": "待吕核准",
    "content_keys": [
      "goods",
      "clues",
      "pair_map",
      "reason_by_good"
    ],
    "progress_keys": [
      "selected_good_id",
      "matched_good_ids",
      "clue_order"
    ],
    "art": "一张西市主景，三件透明商品图。货签、选中轮廓和对勾均用程序绘制。",
    "content_needed": "三件商品、三条互斥线索、配对表及每组理由。核对线索能否唯一确定答案。",
    "edge_case": "货签顺序与答案分开，不能按画面左右位置判题。重复点击已配项只显示依据。",
    "version": "v01",
    "card_fields": [
      "title",
      "body",
      "fact_ids",
      "sources"
    ],
    "answer_source": "吕的核准文稿，由应按任务编号映射。试色名称由邹提供。",
    "next": "ch03",
    "replay": "回顾只读。重玩不清旧记录，重新完成才替换对应的一条记载。",
    "save_rule": "每次操作在本地保存当前阶段和已选编号，恢复时保持原顺序。以章节号保存唯一结果。",
    "skip_next": "ch03"
  },
  {
    "task_id": "ch03_t01",
    "chapter_id": "ch03",
    "title": "茶香长安",
    "short_name": "排好茶序",
    "minutes": 2,
    "type": "sequence",
    "goal": "看清一盏茶如何制成，理解相邻步骤为什么有先后。",
    "intro": "轻点四张茶事卡，按你认为合适的先后顺序摆好。",
    "actions": [
      "轻点卡片依次入列，显示步号。点击“撤销上一步”或“重新排”。",
      "排满四步再点“试一试”。错序指出最早放错的位置，保留队列供调整。",
      "全对后显示关键一步的原因，再点“去听诗”。"
    ],
    "success_condition": "四张卡各用一次，提交次序与吕核定的四步教学简序相同。",
    "feedback": {
      "incomplete": "第{序号}步可以再想想。撤回几步，或重新排一次。",
      "success": "茶香正好。再看看其中最讲究的一步。"
    },
    "hint": "先读卡片里的动作，看看做这一步之前要先准备好什么。",
    "skip_rule": "先看提示，再点“略过本章”。二次确认后，首次游玩只记“略过”，清除本章临时选择，仍可看知识卡和继续。重玩时仅退出重玩，保留上次记录。",
    "reward": "标题“茶事四步”。显示核定的四个短步骤名和一句关键原因。",
    "asset_ids": [
      "ch03_bg_01",
      "ch03_prop_01"
    ],
    "fact_ids": [],
    "content_status": "待吕核准",
    "content_keys": [
      "steps",
      "correct_order",
      "key_reason"
    ],
    "progress_keys": [
      "queue",
      "card_order"
    ],
    "art": "一张茶席主景、一组茶具透明图。四步共用一套文字卡片，不另画四张图。",
    "content_needed": "同一记载下的四个步骤、唯一顺序及关键原因。明确这是教学简化。",
    "edge_case": "点击已选卡不重复入列。不足四步不判错。刷新后保留卡片位置和排到第几步。",
    "version": "v01",
    "card_fields": [
      "title",
      "body",
      "fact_ids",
      "sources"
    ],
    "answer_source": "吕的核准文稿，由应按任务编号映射。试色名称由邹提供。",
    "next": "ch04",
    "replay": "回顾只读。重玩不清旧记录，重新完成才替换对应的一条记载。",
    "save_rule": "每次操作在本地保存当前阶段和已选编号，恢复时保持原顺序。以章节号保存唯一结果。",
    "skip_next": "ch04"
  },
  {
    "task_id": "ch04_t01",
    "chapter_id": "ch04",
    "title": "诗韵风华",
    "short_name": "续成一诗",
    "minutes": 1.5,
    "type": "poem",
    "goal": "用首句带出意境，逐句读完一首诗。",
    "intro": "卷上留着第一句。请从余下的诗句中，依次接出下一句。",
    "actions": [
      "首句固定。下面三张候选卡打乱，点一句接一句。",
      "每选一句立即判断。对了写入卷中，错了原地保留，可再选。",
      "接齐后展示全诗、题名、作者和出处，赏析另列。点“去工坊”。"
    ],
    "success_condition": "按核定原文补齐第 2、3、4 句，顺序完全一致。",
    "feedback": {
      "incomplete": "这一句还没轮到。顺着上一句的意思再读一遍。",
      "success": "诗卷补齐了。把这首诗也带在身边吧。"
    },
    "hint": "先把卷上已有的诗句连起来读，看看下一句承接了什么。",
    "skip_rule": "先看提示，再点“略过本章”。二次确认后，首次游玩只记“略过”，清除本章临时选择，仍可看知识卡和继续。重玩时仅退出重玩，保留上次记录。",
    "reward": "标题“庭院读诗”。记下作者、篇名和核准的首句。",
    "asset_ids": [
      "ch04_bg_01",
      "ch04_prop_01"
    ],
    "fact_ids": [],
    "content_status": "待吕核准",
    "content_keys": [
      "poem_title",
      "author",
      "lines",
      "source",
      "reading"
    ],
    "progress_keys": [
      "accepted_line_ids",
      "line_order"
    ],
    "art": "一张庭院主景和一幅无字诗卷。沿用茶事卡片，原诗由程序排版。",
    "content_needed": "四句原文、作者、篇名、版本出处、赏析和与叙事年代的关系。",
    "edge_case": "判定依据为诗句编号。与第三章区分，逐句核对，出错时已接好的诗句不撤回。",
    "version": "v01",
    "card_fields": [
      "title",
      "body",
      "fact_ids",
      "sources"
    ],
    "answer_source": "吕的核准文稿，由应按任务编号映射。试色名称由邹提供。",
    "next": "ch05",
    "replay": "回顾只读。重玩不清旧记录，重新完成才替换对应的一条记载。",
    "save_rule": "每次操作在本地保存当前阶段和已选编号，恢复时保持原顺序。以章节号保存唯一结果。",
    "skip_next": "ch05"
  },
  {
    "task_id": "ch05_t01",
    "chapter_id": "ch05",
    "title": "匠心千年",
    "short_name": "为器选色",
    "minutes": 1.5,
    "type": "palette",
    "goal": "观察同一器形在不同配色下的变化，为自己的游记选一张图。",
    "intro": "试试三套配色，把你最喜欢的一套留在游记里。",
    "actions": [
      "初始可展示第一张示意图，未点选时不算作选择。",
      "点击色签切换预览，每次只改变颜色。色签同时显示名字和选中标记。",
      "选中后点“收入游记”。确认时保存这一版器物图，再点“去看灯”。"
    ],
    "success_condition": "主动点选任意一套并确认，不分正误，不要求看完三套。",
    "feedback": {
      "incomplete": "还没挑好颜色。先点一张色签，再收入游记。",
      "success": "这件器物已经收入游记，灯下还可以再看。"
    },
    "hint": "任意一种都可以。你可以反复试色，确认后才会记入游记。",
    "skip_rule": "先看提示，再点“略过本章”。二次确认后，首次游玩只记“略过”，清除本章临时选择，仍可看知识卡和继续。重玩时仅退出重玩，保留上次记录。",
    "reward": "标题“我的唐三彩”。保存配色编号、名称和对应图片，游记与预览一致。",
    "asset_ids": [
      "ch05_bg_01",
      "ch05_prop_01",
      "ch05_prop_02",
      "ch05_prop_03"
    ],
    "fact_ids": [],
    "content_status": "待吕核准",
    "content_keys": [
      "object_name",
      "palettes",
      "art_note"
    ],
    "progress_keys": [
      "preview_id",
      "selected_palette_id"
    ],
    "art": "一张工坊主景，同一器形三张透明图。画布、边界、基线和比例一致。",
    "content_needed": "器名、年代及可证实特征。三套颜色由邹命名，标注为创意试色，与原物分开。",
    "edge_case": "预览不覆盖已确认结果。首次略过不放默认器物。重玩改色后，之前的游记图片预览必须更新。",
    "version": "v01",
    "card_fields": [
      "title",
      "body",
      "fact_ids",
      "sources"
    ],
    "answer_source": "吕的核准文稿，由应按任务编号映射。试色名称由邹提供。",
    "next": "ch06",
    "replay": "回顾只读。重玩不清旧记录，重新完成才替换对应的一条记载。",
    "save_rule": "每次操作在本地保存当前阶段和已选编号，恢复时保持原顺序。以章节号保存唯一结果。",
    "skip_next": "ch06"
  },
  {
    "task_id": "ch06_t01",
    "chapter_id": "ch06",
    "title": "上元盛景",
    "short_name": "点灯赴约",
    "minutes": 1.5,
    "type": "lights",
    "goal": "用三盏灯迎来友人，把城图上的第一笔和工坊里的颜色带到结尾。",
    "intro": "三盏灯下各藏着一句话。点亮它们，就去赴约。",
    "actions": [
      "点一盏，变亮并显示对应的短句。再点这盏灯可重读。",
      "三盏亮齐，读完第三句再点“去赴约”。按首章记录回应友人。",
      "看完知识卡，点“展开长安游记”，预览并保存图片。"
    ],
    "success_condition": "点亮三盏不同的灯。游记保存失败时不撤销本章完成状态。",
    "feedback": {
      "incomplete": "这盏灯已亮了，再看看另外的灯。",
      "success": "三盏都亮了。你赴的约，就在灯下。"
    },
    "hint": "点还没亮的花灯。也可按下方的灯号逐一点亮。",
    "skip_rule": "先看提示，再点“略过本章”。二次确认后，首次游玩只记“略过”，清除本章临时选择，仍可看知识卡和继续。重玩时仅退出重玩，保留上次记录。",
    "reward": "标题“上元灯火”。记录赴约结尾，汇成六条游记。略过本章也能打开游记。",
    "asset_ids": [
      "ch06_bg_01",
      "ch06_prop_off",
      "ch06_prop_on",
      "shared_char_01"
    ],
    "fact_ids": [],
    "content_status": "待吕核准",
    "content_keys": [
      "lamp_lines",
      "ending",
      "ending_without_landmark"
    ],
    "progress_keys": [
      "lit_ids"
    ],
    "art": "一张灯会主景，花灯亮、暗各一张，复用三处。结局沿用本景和主角。",
    "content_needed": "三段灯下短句、观灯依据、普通结尾及省略地名的备用文案。",
    "edge_case": "最后一盏不能立刻跳页。若略过本章，直接给知识卡和游记入口，不写“三灯齐亮”。",
    "version": "v01",
    "card_fields": [
      "title",
      "body",
      "fact_ids",
      "sources"
    ],
    "answer_source": "吕的核准文稿，由应按任务编号映射。试色名称由邹提供。",
    "next": "journal",
    "replay": "回顾只读。重玩不清旧记录，重新完成才替换对应的一条记载。",
    "save_rule": "每次操作在本地保存当前阶段和已选编号，恢复时保持原顺序。以章节号保存唯一结果。",
    "skip_next": "journal"
  }
];
