const artwork = {
  map: { src: "./assets/ch01_map_01.webp", width: 1000, height: 625 },
  music: "./assets/bgm_01.mp3",
  click: "./assets/sfx_click.mp3",
  done: "./assets/sfx_done.mp3",
};

// 吕梓赫 v02 剧本与邹 V03 图层共用的交接编号。
const chapterCopy = {
  "ch01": {
    "scene": "九世纪前期，长安。上元这天，我到长安游学。明德门前，我又把阿砚的信展开了一遍。",
    "dialogue": [
      [
        "阿砚来信",
        "你到长安，第一眼会记住哪里？上元灯下，讲给我听。"
      ],
      [
        "阿砚来信",
        "西市外的茶铺门前见，认准檐下三盏梅灯。"
      ],
      [
        "阿砚来信",
        "还想听一句家乡的消息。只许一句。"
      ],
      [
        "我",
        "半年没见，攒了满肚子的话，怎么挑？"
      ],
      [
        "我",
        "先看看城图。西市在哪儿呢？"
      ]
    ],
    "intro": "点一点你最想去的地方。三处都看过，就去西市。",
    "hint": "找图上还带着数字的圆点，也可以直接点地名。",
    "success": "路已经认熟了，去西市看看吧。",
    "transition": "我沿朱雀大街往北走，再往西转。等我走到西市门外，鼓声正响。",
    "journal": "我在城图上最先找到的是{首个地标}。这回，阿砚可考不倒我了。",
    "knowledge": {
      "title": "一条街，认清两座门",
      "body": "从外郭城南面的明德门入城，沿朱雀大街北行，正对皇城的朱雀门。西市在大街西侧、皇城西南，要往西转。",
      "sources": [
        {
          "id": "F001",
          "title": "游学华《唐代长安城建筑规模与设计规划初探》（1986），图一",
          "url": "https://www.cuhk.edu.hk/ics/journal/articles/v26p111.pdf#page=25"
        },
        {
          "id": "F002",
          "title": "《“中”与“中和”理念的考古学阐释》",
          "url": "https://www.nopss.gov.cn/n1/2021/0113/c430752-31997959.html"
        },
        {
          "id": "F003",
          "title": "《隋唐长安城朱雀大街五桥并列遗址》",
          "url": "https://www.unesco-hist.org/index.php?id=2333&r=article%2Finfo"
        },
        {
          "id": "F004",
          "title": "游学华《唐代长安城建筑规模与设计规划初探》，第117页“东、西市”",
          "url": "https://www.cuhk.edu.hk/ics/journal/articles/v26p111.pdf#page=7"
        }
      ]
    },
    "recordTitle": "初识长安",
    "finish": "收起城图",
    "advance": "去西市",
    "content": {
      "landmarks": [
        {
          "id": "ch01_point_01",
          "name": "明德门",
          "x_pct": 50,
          "y_pct": 88,
          "body": "长安外郭城南面有三座门。正中这座是明德门，有五条门道。"
        },
        {
          "id": "ch01_point_02",
          "name": "朱雀大街",
          "x_pct": 50,
          "y_pct": 64,
          "body": "大街南起明德门，向北直通皇城的朱雀门。"
        },
        {
          "id": "ch01_point_03",
          "name": "西市",
          "x_pct": 24,
          "y_pct": 48,
          "body": "西市在朱雀大街以西、皇城西南。市内两条南北向街道与两条东西向街道相交，形成井字格局。"
        }
      ]
    }
  },
  "ch02": {
    "scene": "正午，西市。风一吹，案上的三张货签混到了一处。",
    "dialogue": [
      [
        "摊主",
        "劳驾，帮我把这三张货签放回去。"
      ],
      [
        "我",
        "这两样都叫饼，哪样是给茶铺的？"
      ],
      [
        "摊主",
        "刚出炉的那块，我可舍不得拿去煎茶。"
      ],
      [
        "我",
        "还有一卷绢，也是茶铺要的？"
      ],
      [
        "摊主",
        "是啊，做灯的客人都来催两回了。"
      ]
    ],
    "intro": "先点一件货物，再给它找一张相配的货签。",
    "hint": "先找能裁的，再分清哪块饼用来吃，哪块用来煎。",
    "success": "三张货签都有了着落。摊主请我去歇脚喝茶。",
    "transition": "走出市门，炙茶的香气从一间茶铺里飘了出来。",
    "journal": "我在西市见到胡饼、绢和茶饼。听说江淮的茶也坐船、搭车，赶了好长的路。",
    "knowledge": {
      "title": "西市为什么响起鼓声？",
      "body": "按《唐六典》所载的两京市制，正午击鼓集市，日落前七刻击钲（zhēng）散市。《封氏闻见记》还记下江淮茶经舟车转运的见闻。货签和摊位上的三件货物为剧情设计。",
      "sources": [
        {
          "id": "F006",
          "title": "《唐六典》卷二十“两京诸市署”",
          "url": "https://zh.wikisource.org/wiki/%E5%94%90%E5%85%AD%E5%85%B8_%28%E5%9B%9B%E5%BA%AB%E5%85%A8%E6%9B%B8%E6%9C%AC%29/%E5%8D%B720"
        },
        {
          "id": "F021",
          "title": "《封氏闻见记》卷六“饮茶”",
          "url": "https://zh.wikisource.org/zh-hans/%E5%B0%81%E6%B0%8F%E8%81%9E%E8%A6%8B%E8%A8%98/%E5%8D%B7%E5%85%AD"
        },
        {
          "id": "F007",
          "title": "胡饼｜白居易《寄胡饼与杨万州》",
          "url": "https://zh.wikisource.org/zh-hans/%E5%AF%84%E8%83%A1%E9%A4%85%E8%88%87%E6%A5%8A%E8%90%AC%E5%B7%9E"
        },
        {
          "id": "F008",
          "title": "绢｜中国丝绸博物馆《唐褐色绢》",
          "url": "https://www.chinasilkmuseum.com/zggd/info_21.aspx?itemid=2348"
        },
        {
          "id": "F009",
          "title": "饼茶｜陆羽《茶经》卷下“六之饮”",
          "url": "https://zh.wikisource.org/zh-hans/%E8%8C%B6%E7%B6%93/%E5%8D%B7%E4%B8%8B"
        }
      ]
    },
    "recordTitle": "西市货签",
    "finish": "看西市见闻",
    "advance": "去茶席",
    "content": {
      "goods": {
        "ch02_prop_01": "胡饼",
        "ch02_prop_02": "绢",
        "ch02_prop_03": "茶饼"
      },
      "clues": {
        "A": "取一卷丝织物，裁来做灯面。",
        "B": "取一块，先炙再碾，入釜煎来喝。",
        "C": "取刚出炉的面食，路上掰着吃。"
      },
      "pair_map": {
        "ch02_prop_01": "C",
        "ch02_prop_02": "A",
        "ch02_prop_03": "B"
      },
      "reason_by_good": {
        "ch02_prop_01": "胡饼是面食，趁热掰开，面脆油香。",
        "ch02_prop_02": "绢是丝织物。展开这卷，能看见经纬交织。",
        "ch02_prop_03": "这块是压成饼的茶。按《茶经》的煎茶法，先炙烤，放凉后再碾。"
      },
      "wrong_by_good": {
        "ch02_prop_01": "找找刚出炉的那样面食。",
        "ch02_prop_02": "能裁开的那卷，摸得到丝线。",
        "ch02_prop_03": "先炙再碾，茶末才好入釜。"
      }
    }
  },
  "ch03": {
    "scene": "午后，茶铺。窗下摆着两只碗，右边那只缺了个小口。",
    "dialogue": [
      [
        "我",
        "阿砚把这只豁口碗也带到长安来了！"
      ],
      [
        "茶娘",
        "他借灯架去了。你就是从老家来的那位？"
      ],
      [
        "我",
        "我俩小时候分茶，总抢沫多的那碗。"
      ],
      [
        "茶娘",
        "那今天你来分。先把这饼茶煎好。"
      ],
      [
        "我",
        "您帮我看着火。我来看看水开到哪一步了。"
      ]
    ],
    "intro": "依次点选四张卡，排出陆羽《茶经》煎茶法的四个简化步骤。",
    "hint": "先处理茶饼。小泡像鱼眼在前，釜边冒成串的水泡在后。",
    "success": "茶香正好。二沸时舀出一瓢水，等茶汤翻涌再倒回去，就能止住沸势，留住茶沫。",
    "transition": "茶娘指了指后院。那张旧书案上，阿砚给我留了一卷诗。",
    "journal": "炙饼碾末、初沸调盐、二沸投末、止沸分茶。我留的那瓢水，正好压住了翻滚的茶汤。",
    "knowledge": {
      "title": "茶沫也要分匀",
      "body": "陆羽说，分茶时要把汤面浮沫均匀舀入各碗。他把薄的称为“沫”，厚的称为“饽”，细轻的称为“花”。四张卡摘取的是这套煎茶法的主要步骤。",
      "sources": [
        {
          "id": "F013",
          "title": "陆羽《茶经》卷下“五之煮”，从一沸到分茶",
          "url": "https://zh.wikisource.org/zh-hans/%E8%8C%B6%E7%B6%93/%E5%8D%B7%E4%B8%8B"
        }
      ]
    },
    "recordTitle": "茶事四步",
    "finish": "看茶事见闻",
    "advance": "去听诗",
    "content": {
      "steps": {
        "ch03_step_01": "炙饼碾末",
        "ch03_step_02": "初沸调盐",
        "ch03_step_03": "二沸投末",
        "ch03_step_04": "止沸分茶"
      },
      "correct_order": [
        "ch03_step_01",
        "ch03_step_02",
        "ch03_step_03",
        "ch03_step_04"
      ],
      "step_notes": {
        "ch03_step_01": "翻动茶饼炙烤，趁热装入纸囊，凉后碾成末。",
        "ch03_step_02": "水泡像鱼眼，微微有声。此时酌量加盐。",
        "ch03_step_03": "沿边冒泡如串珠。先留一瓢水，搅动水心投末。",
        "ch03_step_04": "茶汤翻涌时，倒回先前舀出的水，再分茶入碗，匀分茶沫。"
      },
      "wrong_notes": [
        "茶饼先要炙过，等凉了才能碾。",
        "水泡初如鱼眼，先调一点盐。",
        "釜边连珠，先留一瓢水，再投茶末。",
        "把留的水倒回去，再把茶沫分匀。"
      ]
    }
  },
  "ch04": {
    "scene": "后院，窗影落在书案上。诗卷展开一角，露出一行熟悉的字。",
    "dialogue": [
      [
        "我",
        "这首诗，我们小时候背过。"
      ],
      [
        "茶娘",
        "阿砚说，你一见开头，就能接下去。"
      ],
      [
        "我",
        "那时他背到末一句，总要往窗外瞧。"
      ],
      [
        "茶娘",
        "这扇窗外可只有一堵墙。"
      ],
      [
        "我",
        "他瞧的是老家那扇窗。"
      ]
    ],
    "intro": "首句已给出。依次点选后三句，把诗读完。",
    "hint": "先接住“故乡”，再看窗前，最后问花。",
    "success": "读到最后一个字，我想起出门那天的清早。",
    "transition": "隔壁有人在往罐子的画样上点花。我收好信，凑过去看。",
    "journal": "读到王维《杂诗三首》其二的首句“君自故乡来”，我想起了老家的窗。",
    "knowledge": {
      "title": "“来日”是哪一天？",
      "body": "诗里的“来日”指来客从故乡启程的那天。诗人借窗前的梅花问家乡近况。游学者和阿砚读的是王维的旧作。",
      "sources": [
        {
          "id": "F015",
          "title": "王维《杂诗三首》其二，《全唐诗》卷一二八",
          "url": "https://zh.wikisource.org/wiki/%E5%85%A8%E5%94%90%E8%A9%A9/%E5%8D%B7128"
        },
        {
          "id": "F015 附注",
          "title": "古诗文网注释“来日”",
          "url": "https://www.gushiwen.cn/shiwenv.aspx?id=8d889937d1fe"
        }
      ]
    },
    "recordTitle": "庭院读诗",
    "finish": "读全诗",
    "advance": "去工坊",
    "content": {
      "poem_title": "《杂诗三首》其二",
      "author": "王维",
      "lines": {
        "ch04_line_01": "君自故乡来，",
        "ch04_line_02": "应知故乡事。",
        "ch04_line_03": "来日绮窗前，",
        "ch04_line_04": "寒梅着花未。"
      },
      "line_order": [
        "ch04_line_01",
        "ch04_line_02",
        "ch04_line_03",
        "ch04_line_04"
      ],
      "wrong_notes": [
        "前一句说从哪儿来，这一句接着说那里有什么事。",
        "还没问花，先找开花的地方。",
        "想想哪一句是在问“开了没有”。"
      ],
      "source": "《全唐诗》卷一二八 · F015",
      "reading": "两个“故乡”挨得这样近，像是有一肚子话要问。可等来客站定，诗人只问了窗前那树梅。"
    }
  },
  "ch05": {
    "scene": "傍晚，隔壁工坊。案上放着一只双系罐，旁边铺着几张画样。",
    "dialogue": [
      [
        "我",
        "罐口这两只小耳朵，画的时候可不能漏。"
      ],
      [
        "匠人",
        "再瞧瞧，花瓣是怎么画的？"
      ],
      [
        "我",
        "原来是一个点挨着一个点。"
      ],
      [
        "匠人",
        "手别抖。挑几样喜欢的颜色，试在纸上。"
      ],
      [
        "我",
        "我想把故乡窗前的那枝梅，点在这儿。"
      ]
    ],
    "intro": "试试三套创意配色。挑出最喜欢的，点“收入游记”。",
    "hint": "三套都能选。点色名看预览，再确认最喜欢的一套。",
    "success": "创意配色《{色名}》已收入游记。去看灯吧。",
    "transition": "巷子里传来一声熟悉的吆喝。茶铺门前，灯架支起来了。",
    "journal": "按最后确认的画样取上表对应句和图。略过时只写“略过”。",
    "knowledge": {
      "title": "两只小耳朵，认出双系罐",
      "body": "故宫所藏唐代巩义窑三彩双系罐（新00020444）扁圆、敛口、平底，口外两侧各一系。内壁施黄釉，外壁以绿釉为地，点白、黄、绿花斑，近底处露出白胎。工坊里的画样借用了这种器形。",
      "sources": [
        {
          "id": "F017",
          "title": "《三彩双系罐》",
          "url": "https://digicol.dpm.org.cn/cultural/detail?id=6edf8ae3d41349659c0bd7d2a6d00bef&page=1&source=1"
        },
        {
          "id": "F018",
          "title": "《巩义窑三彩双系罐》",
          "url": "https://www.dpm.org.cn/collection/ceramic/226897.html"
        }
      ]
    },
    "recordTitle": "我的唐三彩",
    "finish": "收入游记",
    "advance": "去看灯",
    "content": {
      "object_name": "唐三彩双系罐",
      "palettes": [
        {
          "id": "ch05_prop_01",
          "asset_id": "ch05_prop_01",
          "name": "苔上雪",
          "description": "深绿地，白瓣，淡金蕊。",
          "journal": "双系罐的创意配色《苔上雪》。绿底上落了三朵白梅。"
        },
        {
          "id": "ch05_prop_02",
          "asset_id": "ch05_prop_02",
          "name": "灯下蜜",
          "description": "蜜黄地，白瓣，赭红蕊。",
          "journal": "双系罐的创意配色《灯下蜜》。花心里也亮起了灯。"
        },
        {
          "id": "ch05_prop_03",
          "asset_id": "ch05_prop_03",
          "name": "暮云青",
          "description": "灰蓝地，青瓣，月白蕊。",
          "journal": "双系罐的创意配色《暮云青》。我把暮色留在了罐子上。"
        }
      ],
      "art_note": "三套配色均为游戏创作，实物釉色见知识卡。"
    }
  },
  "ch06": {
    "scene": "入夜，茶铺门前。人群提着灯走过，檐下三盏梅灯还暗着。",
    "dialogue": [
      [
        "我",
        "一、二、三。是这里了。"
      ],
      [
        "茶娘",
        "可算找着你了。阿砚说，要等你来点灯。"
      ],
      [
        "我",
        "他人呢？"
      ],
      [
        "茶娘",
        "你把灯点起来，他在人堆里就能看见。"
      ],
      [
        "我",
        "好。那句话，我想好了。"
      ]
    ],
    "intro": "依次点亮三盏梅灯，先点哪盏都行。",
    "hint": "找一找还暗着的灯。先点哪盏都行。",
    "success": "三盏灯都亮了。人群里，有人朝我挥了挥手。",
    "journal": "三盏梅灯下，我终于见到了阿砚。明明只许说一句，我们却从一张旧凳子聊到了月上屋檐。",
    "knowledge": {
      "title": "上元夜，为什么能出门看灯？",
      "body": "唐代长安平日有夜禁，节庆时曾奉敕开坊市门、燃灯。比如天宝三载（744）十一月的敕令沿用正月十四至十六开坊市燃灯的旧例，后来也有改期的诏令。茶铺前的三盏梅灯与赴约情节为创作。",
      "sources": [
        {
          "id": "F019",
          "title": "《唐会要》卷四十九“燃灯”，天宝三载十一月敕",
          "url": "https://zh.wikisource.org/zh-hans/%E5%94%90%E6%9C%83%E8%A6%81/%E5%8D%B7049"
        },
        {
          "id": "F020",
          "title": "《全唐文》卷三十二《令正月夜开坊市门诏》",
          "url": "https://zh.wikisource.org/zh-hans/%E4%BB%A4%E6%AD%A3%E6%9C%88%E5%A4%9C%E9%96%8B%E5%9D%8A%E5%B8%82%E9%96%80%E8%A9%94"
        },
        {
          "id": "延伸阅读",
          "title": "张祜《正月十五夜灯》，《全唐诗》卷五一一",
          "url": "https://zh.wikisource.org/wiki/%E5%85%A8%E5%94%90%E8%A9%A9/%E5%8D%B7511"
        }
      ]
    },
    "recordTitle": "上元灯火",
    "finish": "去赴约",
    "advance": "展开长安游记",
    "content": {
      "lamp_lines": {
        "ch06_lamp_01": "灯影爬上窗纸，照出一枝细细的梅。",
        "ch06_lamp_02": "风拂过灯穗，像有人轻轻拉了拉我的袖子。",
        "ch06_lamp_03": "灯上的花开了三朵，和我离家那天一样。"
      },
      "ending": "阿砚　城图上，你最先找到了哪里？\n我　是{首个地标}。我还把今天的见闻带来了。",
      "ending_without_landmark": "阿砚　你终于来了。让我看看你今天的游记吧。",
      "ending_common": [
        "阿砚　对了，你走那天，咱们窗前的梅，开了么？",
        "我　开了三朵。最高那朵，得踩着凳子才看得见。",
        "阿砚　那张瘸腿凳子，你还敢踩？",
        "我　只许一句，是你说的。再问，我可要讲到天亮了。"
      ],
      "closing": "阿砚往旁边挪了挪。我在长凳上坐下，从那张瘸腿凳子讲起。"
    }
  }
};

const chapters = Object.fromEntries(interactionRules.map((rule) => {
  const copy = chapterCopy[rule.chapter_id];
  return [rule.chapter_id, {
    ...rule,
    ...copy,
    feedback: { ...rule.feedback, success: copy.success || rule.feedback.success },
  }];
}));

const firstChapter = interactionRules[0].chapter_id;

function getLandmark(id) {
  return chapters.ch01.content.landmarks.find((landmark) => landmark.id === id);
}

function getPalette(id) {
  return chapters.ch05.content.palettes.find((palette) => palette.id === id);
}
