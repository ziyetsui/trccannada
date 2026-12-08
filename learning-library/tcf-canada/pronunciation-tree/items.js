const nodes = [
  {
    "id": "T1",
    "title": "听出并说清元音",
    "rule": "先听嘴形、舌位和鼻化带来的词义差别。",
    "refs": [
      "V1",
      "V2",
      "V3"
    ],
    "qs": [
      [
        "Il choisit la roue.",
        "选的是哪一个词？",
        "roue（轮子）",
        "rue（街）",
        "/u/ 是后高圆唇元音。"
      ],
      [
        "C’est un banc.",
        "听到哪个词？",
        "banc（长椅）",
        "bain（洗澡）",
        "banc 的鼻化元音与 bain 不同。"
      ],
      [
        "Deux sœurs arrivent.",
        "请读整句，再对照两个圆唇元音。",
        "deux /dø/ 和 sœurs /sœʁ/ 能分辨；后者开口更大。"
      ]
    ]
  },
  {
    "id": "V1",
    "title": "舌位和圆唇",
    "rule": "先固定舌位或嘴形，只改变一个条件。",
    "refs": [
      "P02",
      "P03"
    ],
    "qs": [
      [
        "J’ai dit « lu ».",
        "选出引号中的音节。",
        "lu /ly/",
        "loup /lu/",
        "/y/ 保留前高舌位，同时圆唇。"
      ],
      [
        "C’est le riz.",
        "说的是哪种食物？",
        "riz（米）",
        "rue（街）",
        "/i/ 和 /y/ 都靠前，riz 的 /i/ 不圆唇。"
      ],
      [
        "Tu lis tout.",
        "依次读出 tu、lis、tout。",
        "/y i u/ 三个元音清楚，能让听者分出三个词。"
      ]
    ]
  },
  {
    "id": "V2",
    "title": "开口度与词尾环境",
    "rule": "用整词比较 /ø œ/、/o ɔ/；注意不同地区有变体。",
    "refs": [
      "P04",
      "P05",
      "P06"
    ],
    "qs": [
      [
        "Le bol est vide.",
        "听到的是哪个名词？",
        "bol（碗）",
        "beau（美的）",
        "bol 有较开的 /ɔ/ 和词尾 /l/。"
      ],
      [
        "Il a peur.",
        "听到哪一个词？",
        "peur",
        "peu",
        "peur 中 /œ/ 后听得到 /ʁ/；peu 以 /ø/ 结尾。"
      ],
      [
        "Un peu de beurre.",
        "对照 peu 和 beurre。",
        "peu 的元音较闭，beurre 的 /œ/ 较开；词尾 /ʁ/ 清楚。"
      ]
    ]
  },
  {
    "id": "V3",
    "title": "鼻化元音",
    "rule": "听元音本身及词义；有些地区合并 brun 与 brin。",
    "refs": [
      "P07",
      "P08"
    ],
    "qs": [
      [
        "Il vend du pain.",
        "卖的是什么？",
        "pain（面包）",
        "paon（孔雀）",
        "pain 和 paon 的鼻化元音不同。"
      ],
      [
        "J’entends le vent.",
        "句末听到哪个词？",
        "vent（风）",
        "vin（酒）",
        "vent 用 /ɑ̃/，vin 通常用 /ɛ̃/。"
      ],
      [
        "Un bon vin blanc.",
        "读出 bon、vin、blanc 三个词。",
        "三个重读词的鼻化元音可区分，词尾没有另加突出的 /n/。"
      ]
    ]
  },
  {
    "id": "T2",
    "title": "分清辅音与滑音",
    "rule": "听起音、摩擦和音节数，再检验辅音群是否清楚。",
    "refs": [
      "C1",
      "C2",
      "C3"
    ],
    "qs": [
      [
        "C’est un pont.",
        "听到哪个词？",
        "pont（桥）",
        "bon（好的）",
        "/p/ 与 /b/ 对立。"
      ],
      [
        "La joue est rouge.",
        "哪个部位？",
        "joue（脸颊）",
        "chou（卷心菜）",
        "/ʒ/ 是浊摩擦音。"
      ],
      [
        "Trois nuits.",
        "读出这两个词。",
        "trois 的辅音群保持连贯，nuits 里的 /ɥ/ 不拆成独立音节。"
      ]
    ]
  },
  {
    "id": "C1",
    "title": "清浊与摩擦",
    "rule": "注意 /p b/、/t d/、/k g/ 和 /f v/、/s z/ 等对立。",
    "refs": [
      "P09",
      "P10"
    ],
    "qs": [
      [
        "Voici la gare.",
        "听到哪个地点？",
        "gare（车站）",
        "car（大巴）",
        "gare 以 /ɡ/ 起音。"
      ],
      [
        "C’est un vase.",
        "听到哪个词？",
        "vase",
        "face",
        "vase 的开头 /v/ 和中间 /z/ 都有声带振动。"
      ],
      [
        "Pas, bas, dos, tôt.",
        "分别说给同伴辨认。",
        "前两词的 /p b/、后两词的 /d t/ 能各自听开。"
      ]
    ]
  },
  {
    "id": "C2",
    "title": "舌位和辅音辨义",
    "rule": "区别 ch/j、r/l、n/gn 等；以词义能否分辨为准。",
    "refs": [
      "P11",
      "P12",
      "P13"
    ],
    "qs": [
      [
        "La lampe est belle.",
        "开头的名词是什么？",
        "lampe",
        "rampe",
        "lampe 以 /l/ 起音。"
      ],
      [
        "Il montre le peigne.",
        "听到哪件物品？",
        "peigne（梳子）",
        "peine（痛苦）",
        "peigne 的词尾是 /ɲ/。"
      ],
      [
        "Le chat joue près du lit.",
        "读出 chat、joue、lit。",
        "/ʃ/ 与 /ʒ/ 可辨，lit 的 /l/ 清楚。"
      ]
    ]
  },
  {
    "id": "C3",
    "title": "滑音与辅音群",
    "rule": "/j w ɥ/ 通常和元音同属一个音节；连缀处不要人为加元音。",
    "refs": [
      "P14",
      "M08",
      "F04"
    ],
    "qs": [
      [
        "Il est huit heures.",
        "几点？",
        "八点",
        "一点",
        "huit 的起始段有 /ɥ/。"
      ],
      [
        "Le train part.",
        "什么交通工具？",
        "train",
        "terrain",
        "train 起首 /tʁ/ 连贯；terrain 多一个元音音节。"
      ],
      [
        "Pierre prend trois fruits.",
        "连贯读，数一数每个词的音节。",
        "四个词在这句中各一音节；prend、trois、fruits 中间没有多插元音。"
      ]
    ]
  },
  {
    "id": "T3",
    "title": "从拼写到连贯读音",
    "rule": "判断哪些字母读出、词界处的辅音从何而来。",
    "refs": [
      "S1",
      "S2",
      "S3"
    ],
    "qs": [
      [
        "Les enfants chantent.",
        "les 和 enfants 间听到哪个连接音？",
        "/z/",
        "/s/",
        "复数限定词 les 在元音开头的名词前联诵为 /z/。"
      ],
      [
        "Il écrit beaucoup.",
        "beaucoup 末尾实际听到什么？",
        "/u/",
        "/p/",
        "末尾的 p 通常不发音。"
      ],
      [
        "Une amie écoute.",
        "读 une amie，再对照示范。",
        "une 自带的 /n/ 连到 amie；两个词之间没有停顿。"
      ]
    ]
  },
  {
    "id": "S1",
    "title": "音标、字母组合和静音词尾",
    "rule": "先用拼写预测读音，再用耳朵和音标复核。",
    "refs": [
      "P01",
      "P15",
      "P16",
      "M01",
      "M07"
    ],
    "qs": [
      [
        "Le bateau passe.",
        "bateau 中 eau 对应什么音？",
        "/o/",
        "/u/",
        "eau 对应 /o/。"
      ],
      [
        "Ils parlent vite.",
        "parlent 的 -ent 听起来怎样？",
        "没有独立音节",
        "有 /ɑ̃/",
        "这里是动词第三人称复数词尾。"
      ],
      [
        "Le nez du chat.",
        "先读再核对 nez 和 chat 的结尾。",
        "nez 结尾是 /e/，chat 结尾是 /a/；未添 /z/ 或 /t/。"
      ]
    ]
  },
  {
    "id": "S2",
    "title": "该联诵和不该联诵的位置",
    "rule": "先看词组关系，再听潜在辅音是否出现。",
    "refs": [
      "P18",
      "M06"
    ],
    "qs": [
      [
        "Vous avez raison.",
        "前两个词之间的连接音？",
        "/z/",
        "/v/",
        "主语代词 vous 与 avez 之间联诵。"
      ],
      [
        "Du riz et un œuf.",
        "et 与 un 之间出现 /t/ 吗？",
        "没有",
        "有",
        "连词 et 后不做 /t/ 联诵。"
      ],
      [
        "Un grand ami.",
        "读给同伴听，注意 grand 和 ami 的边界。",
        "此处联诵辅音读 /t/，不是按字母 d 发 /d/。"
      ]
    ]
  },
  {
    "id": "S3",
    "title": "连音、省音和弱 e",
    "rule": "分清本来就读的辅音、增现的联诵音和省掉的元音。",
    "refs": [
      "P19",
      "M02",
      "M05",
      "F03"
    ],
    "qs": [
      [
        "Avec Anne.",
        "跨词界听到哪个辅音？",
        "/k/",
        "/z/",
        "avec 单独时也有 /k/；这是连音。"
      ],
      [
        "L’hôtel est ouvert.",
        "hôtel 前面听见完整的 le 音节吗？",
        "没有",
        "有",
        "此处 le 省音为 l’。"
      ],
      [
        "La petite école.",
        "连贯说出 petite école。",
        "petite 本来有词尾 /t/，顺势连接 école；弱 e 的实现可随语速变化。"
      ]
    ]
  },
  {
    "id": "T4",
    "title": "用意群传递信息",
    "rule": "听出边界、对比焦点和说话人在等什么回应。",
    "refs": [
      "R1",
      "R2",
      "R3"
    ],
    "qs": [
      [
        "Le matin, je lis. Le soir, je cours.",
        "两个时段分别做什么？",
        "早读晚跑",
        "早跑晚读",
        "先按时间切成两组，再提取每组动作。"
      ],
      [
        "Pas jeudi, vendredi.",
        "最终确定哪一天？",
        "周五",
        "周四",
        "纠正信息在第二项。"
      ],
      [
        "Vous venez demain ?",
        "先说成确认问题，再说成平静陈述。",
        "听者能分辨你在等待回答的版本；留意末组语调变化。"
      ]
    ]
  },
  {
    "id": "R1",
    "title": "意群、呼吸与组末突出",
    "rule": "限定词和名词尽量在同一组；按意思安排停顿。",
    "refs": [
      "P17",
      "M03",
      "M04",
      "M09",
      "F05"
    ],
    "qs": [
      [
        "Après le cours, on mange ensemble.",
        "在哪个意义边界分组最自然？",
        "Après le cours / on mange ensemble",
        "Après le / cours on mange ensemble",
        "时间框架是一个短语。"
      ],
      [
        "Dans deux minutes, le train part.",
        "先听到什么信息？",
        "离发车还有多久",
        "火车目的地",
        "开头时间组先建立框架。"
      ],
      [
        "À la fin du film, nous sortirons.",
        "用一口气说完第一组，再说主句。",
        "不拆开 du film；听者能听出什么时候离开。"
      ]
    ]
  },
  {
    "id": "R2",
    "title": "突出新信息和对比",
    "rule": "留意更正、列举和续接，把听者需要的新信息说清楚。",
    "refs": [
      "M11",
      "M13",
      "F06"
    ],
    "qs": [
      [
        "Deux cafés, et un thé.",
        "除了咖啡还点了什么？",
        "一杯茶",
        "两杯茶",
        "数量和物品要作为一组听。"
      ],
      [
        "À Lyon, pas à Lille.",
        "最终地点是哪里？",
        "里昂",
        "里尔",
        "否定的是后面的备选地点。"
      ],
      [
        "Le petit sac, pas le grand.",
        "突出真正要的尺寸。",
        "让听者首次听懂要小包；对比落在 petit 和 grand。"
      ]
    ]
  },
  {
    "id": "R3",
    "title": "提问、澄清与请求",
    "rule": "根据话轮和语义听出疑问、保留、请求；同一句可有不同语调。",
    "refs": [
      "P20",
      "M10",
      "M12",
      "F07",
      "F08",
      "F10"
    ],
    "qs": [
      [
        "Pardon, vous pouvez répéter le numéro ?",
        "听者接下来应该做什么？",
        "再说一次号码",
        "结束对话",
        "répéter le numéro 是澄清请求。"
      ],
      [
        "Je ne suis pas tout à fait sûr.",
        "说话人表达什么态度？",
        "有所保留",
        "完全同意",
        "pas tout à fait sûr 表示并不完全确定。"
      ],
      [
        "Vous pourriez parler moins vite ?",
        "礼貌地请对方放慢语速。",
        "对方能听出你在请求；moins vite 清楚，结尾留出回应空间。"
      ]
    ]
  },
  {
    "id": "T5",
    "title": "在完整话轮里让信息落地",
    "rule": "先听关键事实，再用路标和清楚的分组复述。",
    "refs": [
      "D1",
      "D2",
      "D3"
    ],
    "qs": [
      [
        "Rendez-vous mardi à seize heures.",
        "约在什么时候？",
        "周二十六点",
        "周四六点",
        "同时核对日期和时间。"
      ],
      [
        "En résumé, le projet est accepté.",
        "这是陈述的哪一步？",
        "宣布总结和结果",
        "开始举反例",
        "en résumé 标出结论。"
      ],
      [
        "D’abord le budget, ensuite les délais.",
        "向听众预告两个议题。",
        "不看文字的人能按原顺序复述预算和期限。"
      ]
    ]
  },
  {
    "id": "D1",
    "title": "姓名、数字和正常语速",
    "rule": "按组记录关键信息；听不确定时能主动复核。",
    "refs": [
      "M14",
      "F02"
    ],
    "qs": [
      [
        "Le billet coûte soixante-douze euros.",
        "票价是多少？",
        "72 欧元",
        "62 欧元",
        "soixante-douze 是 72。"
      ],
      [
        "Mon nom commence par la lettre V.",
        "姓名首字母是？",
        "V",
        "B",
        "字母 V 读 /ve/，B 读 /be/。"
      ],
      [
        "Le code est trente-six, douze, vingt.",
        "把号码分三组告诉同伴。",
        "对方能一次写下 36、12、20；不要在单个数字内部断开。"
      ]
    ]
  },
  {
    "id": "D2",
    "title": "叙事、引用与陈述路标",
    "rule": "用声音和连接词区分顺序、插入语、转折和收束。",
    "refs": [
      "F09",
      "F11",
      "F12",
      "F13"
    ],
    "qs": [
      [
        "Au début, il hésitait. Finalement, il a accepté.",
        "最后发生了什么？",
        "接受了",
        "仍在犹豫",
        "finalement 引出最后结果。"
      ],
      [
        "Selon Léa, le bureau ferme tôt.",
        "这个信息是谁提供的？",
        "Léa",
        "说话人亲眼确认",
        "selon Léa 引出信息来源。"
      ],
      [
        "Premièrement, le coût. Deuxièmement, la durée.",
        "说给没有讲稿的人听。",
        "两项之间有可听出的边界，听者能复述顺序和内容。"
      ]
    ]
  },
  {
    "id": "D3",
    "title": "可懂度与自我复核",
    "rule": "检查听者收到的信息；把地区变体与误听分开记录。合成示范不用于识别地区口音。",
    "refs": [
      "M15",
      "F01",
      "F14",
      "F15"
    ],
    "qs": [
      [
        "Le rendez-vous est au port, pas à la gare.",
        "听者应该去哪里？",
        "港口",
        "车站",
        "抓住肯定地点，再排除更正项。"
      ],
      [
        "Le bus part à dix heures et demie.",
        "应该记录哪个时间？",
        "10 h 30",
        "10 h 15",
        "et demie 是半小时。"
      ],
      [
        "J’arrive à Québec mercredi à midi.",
        "先说给同伴听，请对方复述地点和时间。",
        "以对方是否听懂 Québec、周三、中午为准。用原课 F14 作地区发音观察。"
      ]
    ]
  }
];
