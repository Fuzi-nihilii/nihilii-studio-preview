(function () {
  /* Taxonomy plates unify 2026-12-17: fixed lead/pair/study frames, bilingual blurbs,
     continuous lead+pair sequence (category kept as meta only). */
  var TYPE_CN = {
    "Retail interior": "零售室内",
    "Pop-up": "快闪",
    "F&B kiosk": "餐饮",
    "F&B kiosk / collaboration": "餐饮",
    "F&B / retail": "餐饮 / 零售",
    "Exhibition": "展览",
    "Installation / collaboration": "装置 / 联名",
    "Installation": "装置",
    "Cultural & Public Building": "文化及公共建筑"
  };

  var TYPE_SLUG = {
    "Retail interior": "retail-interior",
    "Pop-up": "pop-up",
    "F&B kiosk": "fb-kiosk",
    "F&B kiosk / collaboration": "fb-kiosk",
    "F&B / retail": "fb-retail",
    "Exhibition": "exhibition",
    "Installation / collaboration": "installation",
    "Installation": "installation",
    "Cultural & Public Building": "cultural-public"
  };

  var CAT_META = {
    retail: { en: "Retail & FB Project", zh: "零售及餐饮项目" },
    cultural: { en: "Cultural & Public Building", zh: "文化及公共建筑" },
    installation: { en: "Installation & Brand Event", zh: "装置及品牌活动" }
  };

  var CAT_ORDER = ["retail", "cultural", "installation"];
  var STORAGE_KEY = "nihilii-tx-state";

  function im(slug, file, w, h) {
    return { src: "images/projects/" + slug + "/" + file, ar: w / h };
  }
  /* ech15 2026-12-18: project video, plays muted + looped while its card is in view. */
  function vid(slug, w, h) {
    var base = "images/projects/" + slug + "/";
    return { video: base + "video.mp4", poster: base + "video-poster.jpg", ar: w / h };
  }

  /* copy-1217: confirmed names + intros laid into the unified plates; newest first.
     ech14 2026-12-18: all placeholder intros replaced with sourced real CN/EN intros;
     placeholder image where the project has no photos in the prototype yet.
     The 6 AIM / ARCHI-UNION cultural projects are left off the site. */
  var PROJECTS = [
    { no: "18",
      name: "Sound of Matter: Li Xiang Solo Exhibition",
      cn: "物之声：李想首饰个展",
      slug: "sound-of-things",
      type: "Exhibition",
      year: "2025",
      cat: "installation",
      descZh: "本展由 nihilii studio 与 Angle Gallery 联合策展。展览从首饰艺术家李想的作品出发，重新理解作品背后的物质。我们把作品重新拍摄、放大，让金属的冷硬、水泥的粗粝、树脂的流动从细小的首饰中显露出来，成为展览的线索；再并置她的设计草图，让物质从材料延伸为记忆与新的可能。",
      descEn: "Co-curated by nihilii studio and Angle Gallery. Starting from the works of jewellery artist Li Xiang, the exhibition sets out to re-understand the matter behind them. Rephotographed and enlarged, the pieces let the coldness of metal, the roughness of cement and the flow of resin emerge from the small jewellery pieces as the threads of the show; set alongside her design sketches, matter extends from material into memory and new possibility.",
      images: [im("sound-of-things", "01.jpg", 1600, 1065), im("sound-of-things", "02.jpg", 1600, 1065), im("sound-of-things", "03.jpg", 1600, 1065), im("sound-of-things", "04.jpg", 1600, 1067)] },
    { no: "17",
      name: "introlemons POP LAND Beijing",
      cn: "introlemons 泡泡玛特城市乐园店",
      slug: "introlemons-popland",
      type: "F&B kiosk",
      year: "2025",
      cat: "retail",
      descZh: "项目位于北京泡泡玛特城市乐园的一条商业街上，乐园为品牌提供了一座小木屋作为场地。设计在木屋内布置制茶设备，在正面外立面上加入一颗缠绕着藤蔓枝叶的巨型柠檬，呼应乐园的童话氛围，让这间小木屋成为 introlemons 在园区里的一处醒目停留点。",
      descEn: "The project sits on a shopping street inside POP LAND, the POP MART theme park in Beijing, where the park provided a small wooden cabin as the site. The design arranges the tea-making equipment inside the cabin and adds a giant lemon wrapped in vines and leaves to its front façade, echoing the park's fairy-tale atmosphere and making the cabin a distinctive stop for introlemons within the park.",
      images: [im("introlemons-xtd-popmart", "02.jpg", 1200, 1800), im("introlemons-xtd-popmart", "03.jpg", 1350, 1800)] },
    { no: "17",
      name: "introlemons Xintiandi Pocket Store",
      cn: "introlemons 新天地口袋店",
      slug: "introlemons-xtd-pocket",
      hidden: true, /* ech12: temporarily removed from the list per Fuzi 2026-12-18 */
      type: "F&B kiosk",
      year: "2025",
      cat: "retail",
      descZh: "introlemons 新天地口袋店是设在話梅新天地门店内的一处柠檬茶档口。品牌早年的门店多在話梅店内运营，这处小档口延续了这种店中店的形式。",
      descEn: "The introlemons Xintiandi Pocket Store is a lemon tea counter set inside the HARMAY store in Xintiandi. In its early years introlemons mostly operated within HARMAY stores, and this small counter carries on that shop-in-shop format.",
      images: [{ src: "images/placeholder/placeholder.jpg", ar: 1600 / 1200, ph: true }] },
    { no: "17",
      name: "introlemons Xintiandi Flagship",
      cn: "introlemons 新天地旗舰店",
      slug: "introlemons-xtd-flagship",
      type: "F&B kiosk",
      year: "2025",
      cat: "retail",
      descZh: "这是对 introlemons 新天地旗舰店的一次更新改造。设计围绕品牌识别、零售区域与外摆展开：扩大并强调零售区域，让它与点单、取餐的动线保持连续；在原有木板墙面上增加平面海报，并加入洞洞板作为品牌信息墙。室外调整外摆座椅的摆放，增加坐垫、遮阳伞和零售小车，并以彩色条纹雨棚等灵活的装饰为店面添上季节感。",
      descEn: "A renovation of the introlemons Xintiandi Flagship. The design centres on brand identity, the retail area and the outdoor seating: the retail area is enlarged and given more presence, keeping it continuous with the flow of ordering and collection, while graphic posters are added to the existing timber wall and a pegboard becomes a wall of brand information. Outside, the seating is rearranged and cushions, parasols and a small retail cart are added, with flexible touches such as a colourful striped awning bringing a seasonal note to the shopfront.",
      images: [im("introlemons-xtd-flagship", "01.jpg", 1500, 1125), im("introlemons-xtd-flagship", "02.jpg", 1500, 999), im("introlemons-xtd-flagship", "03.jpg", 1080, 1623)] },
    { no: "16",
      name: "HARMAY Aranya North Shore",
      cn: "話梅阿那亚北岸店",
      slug: "harmay-aranya",
      type: "Retail interior",
      year: "2025",
      cat: "retail",
      descZh: "设计以「话梅工坊」为概念，取意楼上仓储、楼下加工的工坊关系，用工业感和話梅经典的仓储式风格，以金属、货架和开放式陈列串联三层空间。一层展示生活方式类的新品牌与小众品牌，二层设置操作台与组装台，配合孔洞钢板台面、台灯和工具挂板墙，三层以靠墙货架陈列仓储。裸露的天花、混凝土与金属构件让整家店呈现出工坊般的气息。",
      descEn: "The design takes HARMAY Workshop as its concept, drawing on the workshop relationship of storage above and making below. An industrial character and HARMAY's classic warehouse style, with metal, shelving and open display, link the three floors. The ground floor presents new and niche lifestyle brands; the first floor holds workbenches and assembly tables with perforated steel tops, desk lamps and tool-board walls; the top floor is given over to shelving along the walls. Exposed ceilings, concrete and metal fittings give the whole store the air of a workshop.",
      images: [im("harmay-aranya", "plate-l1.jpg", 3095, 2011), im("harmay-aranya", "plate-l2.jpg", 3095, 1959), im("harmay-aranya", "plate-p1.jpg", 2789, 3996)] },
    { no: "15",
      name: "introlemons Aranya",
      cn: "introlemons 阿那亚店",
      slug: "introlemons-aranya",
      type: "F&B kiosk",
      year: "2025",
      cat: "retail",
      descZh: "店铺被做成一颗巨大的柠檬。阿那亚临海，社区里有一种有趣又松弛的气氛，设计便放下建筑的严肃，用最直接的拟形手法，让一颗柠檬落在海边。",
      descEn: "The store takes the form of a giant lemon. Set by the sea, the Aranya community has its own playful, easygoing atmosphere, so the design sets aside architectural seriousness and takes the most direct figurative approach: a lemon landing by the shore.",
      images: [im("introlemons-aranya", "01.jpg", 1600, 1065), im("introlemons-aranya", "02.jpg", 1600, 1064), im("introlemons-aranya", "03.jpg", 1600, 1065), im("introlemons-aranya", "04.jpg", 1064, 1600)] },
    { no: "14",
      name: "introlemons Nanjing JLC",
      cn: "introlemons 南京金陵中环店",
      slug: "introlemons-nanjing",
      type: "F&B kiosk",
      year: "2025",
      cat: "retail",
      descZh: "店铺位于南京新街口金陵中环的地下一层。设计以「自然之地」为题，用红色陶土砖回应品牌自有柠檬园里养出柠檬的红褐色土地，呼应「与自然和平共处」的品牌理念。红砖包裹墙面与吧台，嵌入绿色砖块；一侧墙面错缝镂空，透出光影。",
      descEn: "The store is on the basement level of Nanjing JLC at Xinjiekou. Under the theme Nature Land, the design uses red terracotta brick to evoke the reddish-brown soil of the brand's own lemon plantation, echoing its belief in living in balance with nature. Red brick wraps the walls and counter, with green bricks set among them; one wall is laid in an open, staggered bond that lets light through.",
      images: [im("introlemons-nanjing", "01.jpg", 1800, 1198), im("introlemons-nanjing", "02.jpg", 1800, 1198), im("introlemons-nanjing", "03.jpg", 1800, 1198)] },
    { no: "13",
      name: "HARMAY Foshan Lingnan Tiandi",
      cn: "話梅佛山岭南新天地店",
      slug: "harmay-lntd",
      type: "Retail interior",
      year: "2025",
      cat: "retail",
      descZh: "设计以岭南园林的游廊为概念，借用「移步异景」重新组织零售空间。由黑渐变到绿的陶瓷砖包裹着廊道，像穿行间逐渐浓起来的园林绿意。入口两侧和其中一扇大窗嵌着岭南花砖，筛下细密的光影；沿着廊道从几扇大窗向外望，每一扇都框出一幅不同的景致。",
      descEn: "The design takes the covered walkway of Lingnan gardens as its concept, using the idea of shifting views with each step to reorganise the retail space. Ceramic tiles shading from black to green wrap the walkway like garden greenery deepening as you move through. Lingnan patterned tiles line both sides of the entrance and fill one of the large windows, filtering intricate light and shadow; looking out through the large windows along the way, each one frames a different view.",
      images: [im("harmay-lntd", "01.jpg", 1200, 1800), im("harmay-lntd", "02.jpg", 1800, 1200), im("harmay-lntd", "03.jpg", 1800, 1202), im("harmay-lntd", "04.jpg", 1067, 1600)] },
    { no: "12",
      name: "Nothing But Fun",
      cn: "无他，只寻有趣",
      slug: "harmay-hopson-one",
      type: "Retail interior",
      year: "2024",
      cat: "retail",
      descZh: "这家限时店以「无他，只寻有趣」为主题，由 nihilii studio、Atelier A、11 atelier 与話梅创意团队四方联合设计，落在北京合生汇一处原本属于 Zara 的铺位。设计保留原有装修，不拆不改，而是引入建筑工地上用来搭建临时围挡的脚手架系统，在旧空间里重新架起一套结构。七个品类分区挂在这套骨架上，彼此相对独立，又各自展开更丰富的色彩与玩法，整家店像一场可以拼搭的积木游戏。",
      descEn: "Themed Nothing But Fun, this limited-time store is a joint design by nihilii studio, Atelier A, 11 atelier and the HARMAY Creative Team. Set in a former Zara unit at Hopson One in Beijing, it keeps the existing fit-out untouched. Instead of demolishing anything, the design brings in scaffolding, the system used on construction sites for temporary hoarding, to erect a new structure within the old space. Seven category zones hang from this framework, each relatively independent and free to unfold its own colours and play, so the whole store reads like a building-block game.",
      images: [im("harmay-hopson-one", "01.jpg", 1600, 1065), im("harmay-hopson-one", "02.jpg", 1067, 1600), im("harmay-hopson-one", "03.jpg", 1067, 1600), im("harmay-hopson-one", "05.jpg", 1067, 1600)] },
    { no: "11",
      name: "Crate Pop-up.02",
      cn: "周转箱快闪.02",
      slug: "crate-popup-02",
      type: "Pop-up",
      year: "2023",
      cat: "installation",
      descZh: "同一套系统在北京 THE BOX 朝外的再次落地。沿用海报覆墙与周转箱搭建的做法，不做任何硬装改造，把周转箱重新堆叠、组合成新的陈列与动线，验证了这套方法在另一座城市、另一种空间里同样能被快速复制。",
      descEn: "The same system, realised again at THE BOX Chaowai in Beijing. Keeping the poster-covered walls and crate-built construction, with no fit-out work at all, the crates are restacked and recombined into a new layout of display and circulation, showing the method can be replicated just as quickly in another city and another kind of space.",
      images: [{ src: "images/placeholder/placeholder.jpg", ar: 1600 / 1200, ph: true }] },
    { no: "10",
      name: "Crate Pop-up.01",
      cn: "周转箱快闪.01",
      slug: "crate-popup-01",
      type: "Pop-up",
      year: "2023",
      cat: "installation",
      descZh: "这是周转箱快闪系列的第一站，一套可以在任何空间里快速复制的快闪系统。设计不改造原有的零售空间，而是用张贴在墙面上的平面海报改写空间的表情；所有陈列与搭建都由可灵活移动的周转箱完成，以极低的成本和极短的周期，让一家快闪店随时出现、随时转移。",
      descEn: "The first edition of the Crate Pop-up series, a pop-up system designed to be replicated quickly in any space. Instead of rebuilding the existing retail space, the design rewrites its character with graphic posters pasted across the walls, while all display and construction are built from movable transit crates, allowing a pop-up to appear and move on at very low cost and in very little time.",
      images: [{ src: "images/placeholder/placeholder.jpg", ar: 1600 / 1200, ph: true }] },
    { no: "09",
      name: "TX Black Market",
      cn: "TX淮海簋市",
      slug: "harmay-tx-huaihai",
      type: "Pop-up",
      year: "2022",
      cat: "retail",
      descZh: "「簋市」是中国古玩交易市场的别称，通常在天亮前的凌晨开市。买卖双方互不言语，把手藏在袖中，以特定的手势悄悄议价。nihilii studio 与話梅创意团队以「簋市」为主题联合设计了这家快闪店，用充满戏剧感的布景与构件，把零售空间变成一座仿佛穿越时空的舞台。在这场沉浸式的体验中，顾客化身寻宝者，传统集市的神秘感与当代零售探索的乐趣在这里交织。",
      descEn: "The term \"Ghost Market\" refers to a nickname for China's antique trading markets, which typically start in the early hours of the morning. Participants remain silent, using specific hand gestures hidden within their sleeves to negotiate prices discreetly. nihilii studio and the HARMAY Creative Team jointly designed a pop-up store inspired by the \"Ghost Market\" theme, using theatrical sets and fixtures to transform the retail space into a stage that evokes a sense of time travel. This immersive experience invites consumers to step into the role of treasure hunters, blending the mystery of traditional markets with the thrill of modern retail exploration.",
      images: [im("harmay-tx-huaihai", "01.jpg", 1600, 900), im("harmay-tx-huaihai", "02.jpg", 1600, 900), im("harmay-tx-huaihai", "03.jpg", 1067, 1600), im("harmay-tx-huaihai", "04.jpg", 1600, 1067)] },
    { no: "08p",
      name: "HARMAY Guangzhou OneLink Walk Pop-up",
      cn: "話梅广州万菱汇快闪店",
      slug: "harmay-guangzhou-popup",
      type: "Pop-up",
      year: "2022",
      cat: "retail",
      descZh: "快闪店延续了万菱汇门店以航运为线索的设计概念，把海上航运浓缩成中庭里的一个缩影。空间以集装箱为原型，用堆叠、开合的箱体组织陈列与动线，让一座港口的片段短暂地停靠在商场之中。",
      descEn: "The pop-up extends the shipping theme of the OneLink Walk store, condensing maritime trade into a miniature within the mall's atrium. Taking the shipping container as its archetype, the space uses stacked and opening volumes to organise display and circulation, letting a fragment of a port dock briefly inside the mall.",
      draft: true,
      images: [im("harmay-guangzhou-popup", "02.jpg", 1800, 1012), im("harmay-guangzhou-popup", "01.jpg", 1800, 1200), im("harmay-guangzhou-popup", "03.jpg", 1800, 1012)] },
    { no: "08",
      name: "HARMAY Guangzhou OneLink Walk",
      cn: "話梅广州万菱汇店",
      slug: "harmay-guangzhou",
      type: "Retail interior",
      year: "2022",
      cat: "retail",
      descZh: "广州的历史始终与港口相连。设计没有复原一座码头，而是像剪辑电影一样，把船坞、货轮与海港的片段拼接进两层空间。人在其中穿行，镜头不断切换：从入口的金属与波纹，到海边般开阔的平台，再到楼上舷窗围合的船舱，记忆中的港口在零售空间里被重新组装。",
      descEn: "Guangzhou's history has always been bound to its port. Rather than recreating a harbour, the design works like film editing, splicing fragments of dry docks, cargo ships and the waterfront into a two-storey space. Moving through it, the scenes keep cutting: from the metal and ripples of the entrance, to an open, seaside-like platform, to a cabin enclosed by portholes upstairs, as the remembered port is reassembled within a retail space.",
      images: [im("harmay-guangzhou", "plate-p1.jpg", 2185, 3277), im("harmay-guangzhou", "plate-p2.jpg", 2185, 3278)] },
    { no: "07",
      name: "Ralph Lauren Polo Blue",
      cn: "Ralph Lauren 蓝马球",
      slug: "harmay-ralph-lauren",
      type: "Installation / collaboration",
      year: "2021",
      cat: "installation",
      descZh: "这是 Ralph Lauren 蓝马球淡香水小熊特别版的首发装置。灵感来自海洋：店外，一组以 Polo Bear 小熊与游艇为主题的大型装置先把人带到海上；走进室内，海洋的气息延续下去，从视觉到嗅觉，把室外与室内连成一段完整的夏日航行。",
      descEn: "A launch installation for Ralph Lauren's Polo Blue eau de toilette, Polo Bear Edition, inspired by the ocean. Outside, a large installation of the Polo Bear and a yacht first takes visitors out to sea; inside, the ocean atmosphere carries on, linking outdoors and indoors through sight and scent into one continuous summer voyage.",
      images: [im("harmay-ralph-lauren", "03.jpg", 1800, 1201), im("harmay-ralph-lauren", "01.jpg", 1201, 1800)] },
    { no: "06",
      name: "Installation of Vision",
      cn: "視之装置",
      slug: "harmay-beijing-eye-care",
      type: "Installation",
      year: "2021",
      cat: "installation",
      descZh: "装置从眼睛出发，以「看」作为空间的主题。隐形眼镜被安放在一组会动的装置之中，透过放大镜，细小而近乎透明的镜片变得清晰可见，整个房间成为一次关于观看的动态展示。",
      descEn: "Starting from the eye, the installation takes the act of seeing as the theme of the space. Contact lenses are set within a kinetic installation, and through magnifying glasses, tiny, almost transparent lenses become clearly visible, turning the whole room into a moving display about looking.",
      images: [vid("harmay-beijing-eye-care", 1280, 720), im("harmay-beijing-eye-care", "01.jpg", 1198, 1800), im("harmay-beijing-eye-care", "03.jpg", 1198, 1800)] },
    { no: "05",
      name: "HARMAY Xi’an Xiaozhai",
      cn: "話梅西安小寨店",
      slug: "harmay-xian",
      type: "Retail interior",
      year: "2021",
      cat: "retail",
      descZh: "项目位于古城西安。设计从西安的城墙与传统建筑元素中提取线索，把城墙作为都城防御构筑物的厚重印记，转译进工业气质的室内，让传统的形式与当代的材料在同一个空间里相遇。",
      descEn: "Set in the ancient city of Xi'an, the design draws on the city walls and traditional architectural elements. The weighty presence of the walls, once the defences of an imperial capital, is translated into an industrial interior, where traditional forms meet contemporary materials within one space.",
      images: [im("harmay-xian", "01.jpg", 1600, 1067), im("harmay-xian", "02.jpg", 1067, 1600)] },
    { no: "04",
      name: "Maison Margiela Spring Garden",
      cn: "Maison Margiela 春日花园",
      slug: "harmay-maison-margiela",
      type: "Installation / collaboration",
      year: "2021",
      cat: "installation",
      descZh: "这是 Maison Margiela「Spring Garden」春日花园香氛新品发布的快闪装置。空间以一条由玉兰花构成的「花径」为核心，带人在其中穿行。布局不走线性零售的逻辑，而是由零散的动线和氛围的过渡组成。气味、光线和结构层层展开，把一次购物变成一座感官花园，让人在其中走动、停留，与空间之间形成更柔和的关系。",
      descEn: "A pop-up installation for the launch of Maison Margiela's Spring Garden fragrance. The space centres on a flower path of magnolia blossoms that leads visitors through it. Rather than following a linear retail logic, the layout is made of fragmented flows and ambient transitions. Scent, light and structure unfold in layers, turning a shopping visit into a sensory garden, inviting people to walk, pause, and form a softer relationship with the space.",
      images: [im("harmay-maison-margiela", "01.jpg", 1800, 1201), im("harmay-maison-margiela", "02.jpg", 1800, 1201), im("harmay-maison-margiela", "03.jpg", 1800, 1200)] },
    { no: "03",
      name: "The Bunisher",
      slug: "the-bunisher",
      type: "F&B / retail",
      year: "2021",
      cat: "retail",
      descZh: "The Bunisher 是 Beef & Liberty 旗下的汉堡子品牌。设计概念来自电影《惩罚者》：空间褪去多余的修饰，以冷峻的材质和利落的体块建立起一种有力量感的秩序，同时保持快餐店的松弛与开放，让人随时走进来，坐下就能大口吃一个汉堡。",
      descEn: "The Bunisher is a burger sub-brand of Beef & Liberty. Its design concept comes from the film The Punisher: stripped of unnecessary ornament, the space builds a forceful order from austere materials and crisp volumes, while keeping the ease and openness of a fast-food place, somewhere you can walk in anytime, sit down and dig into a burger.",
      images: [im("the-bunisher", "01.jpg", 1800, 1150), im("the-bunisher", "02.jpg", 1333, 1800)] },
    { no: "02b",
      name: "O.Uno.02",
      slug: "ouno-02",
      type: "Installation",
      year: "2020",
      cat: "installation",
      descZh: "O.Uno 系列在二层露台上的延续。模块化的金属单元沿墙排开，延续街道一侧 L 形金属体块的结构逻辑，组合成一套可供日常城市使用的灵活系统，为露台带来可以坐下、停留的层次。",
      descEn: "The continuation of the O.Uno series on the second-floor terrace. Modular metal units line the wall, continuing the structural logic of the L-shaped metal volumes at street level and forming a flexible system for everyday urban use, giving the terrace places to sit and pause.",
      images: [{ src: "images/placeholder/placeholder.jpg", ar: 1600 / 1200, ph: true }] },
    { no: "02a",
      name: "O.Uno.01",
      slug: "ouno-01",
      type: "Installation",
      year: "2020",
      cat: "installation",
      descZh: "设计从对街道空间角色的思考开始。从三个种植池出发，nihilii studio 引入一套 L 形金属体块，直角的几何相互堆叠、旋转，形成层层起伏的微型地形。这些构件不限定用途，可以是座椅、台阶或平台，让行人在街道上得以停留和互动。",
      descEn: "The design began with a reflection on the role of street space. Starting from three planters, nihilii studio introduced a system of L-shaped metal volumes, whose right-angled geometries stack and rotate into a stepped micro-topography. These elements resist fixed function, serving as seats, steps or platforms while enabling moments of pause and interaction.",
      images: [im("harmay-xintiandi", "01.jpg", 1600, 1067), im("harmay-xintiandi", "02.jpg", 1067, 1600), im("harmay-xintiandi", "03.jpg", 1600, 1067)] },
    /* ech12: ARCHI-UNION project added per Fuzi 2026-12-18. Title + year from the
       studio portfolio (2025 PDF pp.32-34). No description exists on the box, so
       the intro was placeholder text (replaced with a sourced intro, ech14 2026-12-18). Images: portfolio extracts already on the box. */
    { no: "01b",
      name: "SGA Three on the Bund Hushen Gallery",
      cn: "SGA 外滩三号沪申画廊",
      hidden: true, /* remove2-1218: removed from the list per Fuzi 2026-12-18 */
      type: "Cultural & Public Building",
      year: "2019",
      cat: "cultural",
      descZh: "沪申画廊位于上海外滩三号三层。2019 年画廊重启之际，由袁烽领导的创盟国际为其构思了全新的室内设计。改造后的画廊保留了高挑的层高，白色展墙、裸露的顶棚与深色地面构成克制的展览背景，柱列之间，绘画、雕塑与装置在开阔的展厅中展开。",
      descEn: "SGA Hushen Gallery occupies the third floor of Three on the Bund in Shanghai. For the gallery's relaunch in 2019, Archi-Union, led by Philip F. Yuan, conceived a completely new interior. The renovated gallery keeps its generous ceiling height, with white walls, an exposed ceiling and a dark floor forming a restrained backdrop, while paintings, sculpture and installations unfold across the open halls between the columns.",
      images: [
        /* ech12 round 2: original photos from E:\...\ARCHI-UNION\pic\SGA */
        { src: "images/projects/sga-bund-gallery/01.jpg", ar: 6654 / 3743 },
        { src: "images/projects/sga-bund-gallery/02.jpg", ar: 3499 / 5248 },
        { src: "images/projects/sga-bund-gallery/03.jpg", ar: 6720 / 3780 }
        /* 04.jpg (554x554 square, ladder) kept in the folder but left off the plate:
           as a 4th image it took the whole right half of the lead frame. */
      ] },
    /* ech12 round 2: added per Fuzi 2026-12-18. Sources: curation plan PDF
       (title, organizer angle gallery, group furniture and art exhibition) and
       gooood (nihilii studio exhibited 5.5 SHELVING UNIT). Half-width plate.
       No slug: there is no project detail page for it yet. */
    { no: "18b",
      name: "39 : 3440 unheimlicher Körper / uncanny body",
      cn: "39 : 3440 unheimlicher Körper 异样的身体",
      type: "Exhibition",
      year: "2025",
      cat: "installation",
      descZh: "angle gallery 主办的家居设计艺术群展，于上海 angle gallery 展出。nihilii studio 参展，展出家具作品「原型 -0（PROTOTYPE-0）」。",
      descEn: "A group furniture and art exhibition organised by angle gallery, shown at angle gallery in Shanghai. nihilii studio took part with its furniture work, Prototype-0.",
      images: [
        vid("uncanny-body-angle", 720, 1280),
        { src: "images/projects/uncanny-body-angle/01.jpg", ar: 4000 / 6000 }
      ] },
    { no: "01",
      name: "HARMAY May Exhibition",
      cn: "话梅美博会",
      slug: "harmay-may-exhibition",
      hidden: true, /* remove2-1218: removed from the list per Fuzi 2026-12-18 */
      type: "Installation",
      year: "2017",
      cat: "installation",
      descZh: "这是話梅在上海美博会上的快闪展位，概念为「春日野餐」加「漂浮物」。半透明的阳光板围合成一座临时展厅，室内铺满麦穗般的干草，银色镜面球悬在上方。植物与漂浮的球体共同营造出一种超现实的空间氛围，让参观者一走进来，便暂时离开美博会的喧闹。",
      descEn: "A pop-up stand for HARMAY at a beauty fair in Shanghai, conceived around a spring picnic and floating objects. Translucent polycarbonate panels enclose a temporary hall, its floor covered with dried wheat-like grasses and silver mirrored spheres suspended above. Plants and floating spheres together create a surreal spatial atmosphere, letting visitors step away for a moment from the bustle of the expo.",
      images: [im("harmay-may-exhibition", "01.jpg", 1800, 1200), im("harmay-may-exhibition", "02.jpg", 1800, 1200), im("harmay-may-exhibition", "03.jpg", 1800, 1200), im("harmay-may-exhibition", "plate-detail.jpg", 1021, 866)] },
  ];

  var catalog = document.getElementById("tx-catalog");
  var empty = document.getElementById("tx-empty");
  var note = document.getElementById("tx-note");
  var tagsEl = document.getElementById("tx-facet-tags");
  var state = { mode: "projects", cat: "all", facet: "none", tag: null };

  function isZh() {
    return document.documentElement.getAttribute("data-lang") === "zh";
  }
  function typeLabel(t) {
    if (!t) return "";
    if (isZh()) return TYPE_CN[t] || t;
    /* 2026-12-18 Fuzi: category is F&B, not "F&B kiosk". */
    if (t === "F&B kiosk" || t === "F&B kiosk / collaboration") return "F&B";
    return t;
  }
  function catLabel(cat) {
    var m = CAT_META[cat];
    if (!m) return cat;
    return isZh() ? m.zh : m.en;
  }
  function metaLine(it) {
    var bits = [];
    if (it.type) bits.push(typeLabel(it.type));
    if (it.year) bits.push(it.year);
    return bits.filter(Boolean).join(" \u00b7 ");
  }


  function graySrc(src) {
    return src.replace(/\.jpg$/i, "-gray.jpg");
  }

  /* Colour original on hover / keyboard focus; grayscale copy otherwise. */
  function showColour(plate, on) {
    plate.querySelectorAll(".tx-cell img[data-color]").forEach(function (img) {
      var colour = img.getAttribute("data-color");
      if (on) {
        if (!img._pre) { img._pre = new Image(); img._pre.src = colour; }
        if (img._pre.complete && img._pre.naturalWidth) img.src = colour;
        else img._pre.onload = function () { if (plate._colour) img.src = colour; };
      } else {
        img.src = graySrc(colour);
      }
    });
    plate._colour = !!on;
  }

  /* 2026-12-18 Fuzi: homepage heroes chosen separately from detail-page photos. */
  var HOME_HERO = {
    "introlemons-xtd-flagship": im("introlemons-xtd-flagship", "home-hero.jpg", 2400, 1597),
    "harmay-aranya": im("harmay-aranya", "home-hero.jpg", 2400, 1600),
    "introlemons-aranya": Object.assign(im("introlemons-aranya", "home-hero.jpg", 2000, 3006), { pos: "center 72%" }),
    "harmay-hopson-one": im("harmay-hopson-one", "home-hero.jpg", 2400, 1597),
    "crate-popup-01": Object.assign(im("crate-popup-01", "home-hero.jpg", 1600, 2399), { pos: "center 68%" }),
    "crate-popup-02": Object.assign(im("crate-popup-02", "home-hero.jpg", 1600, 2399), { pos: "center 28%" }),
    "harmay-tx-huaihai": im("harmay-tx-huaihai", "home-hero.jpg", 2400, 1350),
    "harmay-guangzhou": Object.assign(im("harmay-guangzhou", "home-hero.jpg", 2400, 1600), { pos: "center 65%" }),
    "harmay-xian": im("harmay-xian", "home-hero.jpg", 2400, 1600),
    "ouno-02": Object.assign(im("ouno-02", "home-hero.jpg", 1600, 2400), { pos: "center 62%" }),
    "SGA 外滩三号沪申画廊": im("sga-bund-gallery", "home-hero.jpg", 2400, 1600),
    "harmay-may-exhibition": im("harmay-may-exhibition", "home-hero.jpg", 2400, 1600),
    "introlemons-nanjing": Object.assign(im("introlemons-nanjing", "home-hero.jpg", 2400, 1597), { pos: "62% center" })
  };

  function plateImages(it, role) {
    var hero = (it.slug && HOME_HERO[it.slug]) || HOME_HERO[keyOf(it)];
    if (hero) return [hero];
    var imgs = it.images || [];
    if (!imgs.length) return [];
    /* 2026-12-18 Fuzi: homepage shows one hero image per project, cropped to fill the frame.
       Detail pages keep the fuller photo set. */
    return imgs.slice(0, 1);
  }

  /* ech12 2026-12-18: plate hierarchy by importance (Fuzi's list).
     Full-width (lead): sound-of-things, harmay-aranya, introlemons-aranya,
     harmay-tx-huaihai, harmay-guangzhou, harmay-xian, the-bunisher, sga-bund-gallery.
     Everything else is half-width; runs of half-width plates between full-width
     ones are kept even so no half plate is left alone beside an empty cell.
     introlemons Xintiandi Pocket Store is temporarily hidden. */
  /* 2026-12-18 Fuzi: order newest to oldest; keep 1 large + 2 small by position. */
  var LEAD_KEYS = {
    "introlemons-popland": 1,
    "harmay-aranya": 1,
    "39 : 3440 unheimlicher Körper 异样的身体": 1,
    "harmay-tx-huaihai": 1,
    "harmay-guangzhou": 1,
    "harmay-beijing-eye-care": 1,
    "harmay-xian": 1,
    "SGA 外滩三号沪申画廊": 1
  };
  /* ech12 r4 2026-12-18 (Fuzi): strict rhythm 1 large + 2 small, repeating.
     Relative order within the large projects and within the small projects is kept. */
  var DISPLAY_ORDER = [
    "harmay-aranya",
    "sound-of-things", "introlemons-xtd-flagship",
    "introlemons-popland",
    "introlemons-aranya", "harmay-lntd",
    "introlemons-nanjing",
    "39 : 3440 unheimlicher Körper 异样的身体",
    "harmay-hopson-one",
    "harmay-tx-huaihai",
    "crate-popup-01", "crate-popup-02",
    "harmay-guangzhou",
    "harmay-guangzhou-popup", "harmay-ralph-lauren",
    "harmay-beijing-eye-care",
    "the-bunisher", "harmay-maison-margiela",
    "harmay-xian",
    "ouno-01", "ouno-02",
  ];
  function keyOf(it) { return it.slug || it.cn || it.name; }
  /* desktop12-1218 (Fuzi): desktop only, swap 39 : 3440 and introlemons Nanjing JLC. Phones keep DISPLAY_ORDER. */
  var DESKTOP_ORDER = DISPLAY_ORDER.slice();
  (function () {
    var a = DESKTOP_ORDER.indexOf("introlemons-nanjing");
    var b = DESKTOP_ORDER.indexOf("39 : 3440 unheimlicher Körper 异样的身体");
    if (a >= 0 && b >= 0) { DESKTOP_ORDER[a] = DISPLAY_ORDER[b]; DESKTOP_ORDER[b] = DISPLAY_ORDER[a]; }
  })();
  var phoneMQ = window.matchMedia ? window.matchMedia("(max-width: 640px)") : null;
  function currentOrder() { return phoneMQ && phoneMQ.matches ? DISPLAY_ORDER : DESKTOP_ORDER; }
  function pool() {
    var byKey = {};
    PROJECTS.forEach(function (it) { if (!it.hidden) byKey[keyOf(it)] = it; });
    var out = [];
    currentOrder().forEach(function (k) { if (byKey[k]) { out.push(byKey[k]); delete byKey[k]; } });
    PROJECTS.forEach(function (it) { if (!it.hidden && byKey[keyOf(it)]) { out.push(it); delete byKey[keyOf(it)]; } });
    return out;
  }

  function typeMatchesTag(type, tag) {
    if (!type || !tag) return false;
    if (type === tag) return true;
    var slug = TYPE_SLUG[type];
    if (slug && slug === tag) return true;
    if (tag === "installation" && type.indexOf("Installation") === 0) return true;
    if (tag === "fb-kiosk" && type.indexOf("F&B kiosk") === 0) return true;
    return false;
  }

  function filtered() {
    var list = pool();
    if (state.facet === "year" && state.tag) {
      list = list.filter(function (it) { return it.year === state.tag; });
    } else if (state.facet === "type" && state.tag) {
      list = list.filter(function (it) { return typeMatchesTag(it.type, state.tag); });
    } else if (state.facet === "material") {
      list = [];
    }
    return list;
  }

  function uniqueYears(list) {
    var ys = {};
    list.forEach(function (it) { if (it.year) ys[it.year] = true; });
    return Object.keys(ys).sort(function (a, b) { return b.localeCompare(a); });
  }
  function uniqueTypes(list) {
    var seen = {}, order = [];
    list.forEach(function (it) {
      if (it.type && !seen[it.type]) { seen[it.type] = true; order.push(it.type); }
    });
    return order;
  }

  function saveState(extra) {
    try {
      var payload = {
        mode: state.mode, cat: state.cat, facet: state.facet, tag: state.tag,
        scrollY: window.scrollY || 0, at: Date.now()
      };
      if (extra) Object.keys(extra).forEach(function (k) { payload[k] = extra[k]; });
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch (e) {}
  }

  function loadSavedState() {
    try {
      var raw = sessionStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      return JSON.parse(raw);
    } catch (e) { return null; }
  }

  function readUrlParams() {
    var u = new URL(window.location.href);
    var by = u.searchParams.get("by");
    var tag = u.searchParams.get("tag");
    if (!by && !tag) return null;
    return { by: by || "", tag: tag || "" };
  }

  function applyDeepLink(p) {
    if (!p) return false;
    if (p.by === "type" && p.tag) {
      state.mode = "projects"; state.cat = "all"; state.facet = "type"; state.tag = p.tag; return true;
    }
    if ((p.by === "time" || p.by === "year") && p.tag) {
      state.mode = "projects"; state.cat = "all"; state.facet = "year"; state.tag = p.tag; return true;
    }
    return false;
  }

  function writeUrlFromState(push) {
    var u = new URL(window.location.href);
    if (state.facet === "type" && state.tag) {
      u.searchParams.set("by", "type");
      u.searchParams.set("tag", TYPE_SLUG[state.tag] || state.tag);
    } else if (state.facet === "year" && state.tag) {
      u.searchParams.set("by", "time");
      u.searchParams.set("tag", state.tag);
    } else {
      u.searchParams.delete("by");
      u.searchParams.delete("tag");
    }
    var url = u.pathname + u.search + (u.hash || "#projects");
    if (push) history.pushState({ tx: true }, "", url);
    else history.replaceState({ tx: true }, "", url);
  }

  function renderFacetTags() {
    tagsEl.innerHTML = "";
    if (state.facet !== "year" && state.facet !== "type") { tagsEl.hidden = true; return; }
    var values = state.facet === "year" ? uniqueYears(pool()) : uniqueTypes(pool());
    if (!values.length) { tagsEl.hidden = true; return; }
    tagsEl.hidden = false;
    values.forEach(function (v) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "tx-tag";
      b.textContent = state.facet === "type" ? typeLabel(v) : v;
      b.setAttribute("aria-pressed", state.tag === v ? "true" : "false");
      b.addEventListener("click", function () {
        state.tag = state.tag === v ? null : v;
        writeUrlFromState(true); saveState(); render();
      });
      tagsEl.appendChild(b);
    });
  }

  function displayName(it) {
    /* lang-1217: one language at a time; entries without a CN name keep the EN name */
    return isZh() && it.cn ? it.cn : it.name;
  }

  function buildNameContent(nameEl, it) {
    nameEl.appendChild(document.createTextNode(displayName(it)));
    if (it.study) {
      var badge = document.createElement("span");
      badge.className = "tx-block-badge";
      badge.textContent = isZh() ? "研究" : "Study";
      nameEl.appendChild(badge);
    }
  }

  function buildDesc(it) {
    var wrap = document.createElement("div");
    wrap.className = "tx-block-desc";
    var p = document.createElement("p");
    if (isZh()) {
      p.className = "tx-desc-zh";
      p.textContent = it.descZh || "";
    } else {
      p.className = "tx-desc-en";
      p.textContent = it.descEn || "";
    }
    wrap.appendChild(p);
    return wrap;
  }


  /* Justified collage inside a fixed frame (vp2, 2026-12-17).
     Every cell takes its image's own aspect ratio, so images fill their cells.
     Among guillotine arrangements the one whose overall aspect is closest to the
     fixed frame is chosen, preferring arrangements where 01 is clearly the largest
     and no secondary becomes tiny. Leftover space is paper-coloured margin. */
  var mobileMQ = window.matchMedia("(max-width: 900px)");
  function frameAspect(role) {
    if (mobileMQ.matches) return 1.25;
    return role === "lead" ? 2.15 : 1.25;
  }
  function isLeaf(n) { return typeof n.i === "number"; }
  function nat(n) {
    if (isLeaf(n)) return n.ar;
    var sum = 0, k;
    for (k = 0; k < n.ch.length; k++) sum += n.k === "row" ? nat(n.ch[k]) : 1 / nat(n.ch[k]);
    return n.k === "row" ? sum : 1 / sum;
  }
  function trees(items) {
    if (items.length === 1) return [items[0]];
    var out = [], k, a, b, ia, ib;
    for (k = 1; k < items.length; k++) {
      var L = trees(items.slice(0, k)), R = trees(items.slice(k));
      for (ia = 0; ia < L.length; ia++) for (ib = 0; ib < R.length; ib++) {
        out.push({ k: "row", ch: [L[ia], R[ib]] });
        out.push({ k: "col", ch: [L[ia], R[ib]] });
      }
    }
    return out;
  }
  function perms(arr) {
    if (arr.length <= 1) return [arr];
    var out = [], i;
    for (i = 0; i < arr.length; i++) {
      var rest = arr.slice(0, i).concat(arr.slice(i + 1));
      perms(rest).forEach(function (p) { out.push([arr[i]].concat(p)); });
    }
    return out;
  }
  function leafBoxes(n, x, y, W, H, out) {
    if (isLeaf(n)) { out.push({ i: n.i, x: x, y: y, w: W, h: H }); return; }
    var sum = 0, k;
    for (k = 0; k < n.ch.length; k++) sum += n.k === "row" ? nat(n.ch[k]) : 1 / nat(n.ch[k]);
    for (k = 0; k < n.ch.length; k++) {
      if (n.k === "row") { var w = W * nat(n.ch[k]) / sum; leafBoxes(n.ch[k], x, y, w, H, out); x += w; }
      else { var h = H * (1 / nat(n.ch[k])) / sum; leafBoxes(n.ch[k], x, y, W, h, out); y += h; }
    }
  }
  function evaluate(tree, F) {
    var a = nat(tree);
    var fill = Math.min(a / F, F / a);
    var bx = [];
    leafBoxes(tree, 0, 0, a, 1, bx);
    var total = 0, prim = 0, maxSec = 0, minSec = Infinity;
    bx.forEach(function (b) {
      var ar = b.w * b.h;
      total += ar;
      if (b.i === 0) prim = ar; else { maxSec = Math.max(maxSec, ar); minSec = Math.min(minSec, ar); }
    });
    var ratio = maxSec ? prim / maxSec : 99;
    var secShare = maxSec ? minSec / total : 1;
    return { fill: fill, ratio: ratio, secShare: secShare, aspect: a, boxes: bx };
  }
  function chooseLayout(imgs, F) {
    var n = imgs.length;
    if (n === 1) return { aspect: F, boxes: [{ i: 0, x: 0, y: 0, w: F, h: 1 }], fill: 1 };
    var idx = imgs.map(function (_, i) { return i; });
    var rest = idx.slice(1);
    var cands = [];
    perms(rest).forEach(function (p) {
      var order = [0].concat(p);
      trees(order.map(function (i) { return { i: i, ar: imgs[i].ar || 1.5 }; })).forEach(function (t) {
        cands.push(evaluate(t, F));
      });
    });
    function bestOf(list) {
      return list.reduce(function (b, c) { return (!b || c.fill > b.fill + 1e-6) ? c : b; }, null);
    }
    function primShare(c) {
      var total = 0, prim = 0;
      c.boxes.forEach(function (b) { var a = b.w * b.h; total += a; if (b.i === 0) prim = a; });
      return total ? prim / total : 1;
    }
    /* previous rule (kept as the baseline pick) */
    var ok = cands.filter(function (c) {
      return c.ratio >= 0.40 && c.secShare >= 0.05 && primShare(c) >= 0.20;
    });
    var base = ok.length ? bestOf(ok) : null;
    if (!base) {
      var ok2 = cands.filter(function (c) { return c.ratio >= 0.95; });
      base = ok2.length ? bestOf(ok2) : bestOf(cands);
    }
    /* vp3: a denser arrangement is used only when it fills the frame clearly
       better and the first image still holds at least a quarter of the collage
       and no image shrinks below 8%. */
    var dense = bestOf(cands.filter(function (c) {
      return primShare(c) >= 0.25 && c.secShare >= 0.03;
    }));
    if (dense && dense.fill >= base.fill + 0.08) return dense;
    return base;
  }
  var FIXED = {
    "introlemons-xtd-popmart": { order: [2, 1, 0], tree: { k: "row", ch: [{ k: "col", ch: [{ i: 1, ar: 1200 / 1800 }, { i: 0, ar: 1800 / 1350 }] }, { i: 2, ar: 1350 / 1800 }] } }
  };
  function fixedLayout(mosaic, F) {
    var fx = FIXED[mosaic.getAttribute("data-slug")];
    if (!fx) return null;
    var cells = mosaic.querySelectorAll(".tx-cell");
    if (cells.length !== 3) return null;
    var t = fx.tree;
    var a = nat(t);
    var bx = [];
    leafBoxes(t, 0, 0, a, 1, bx);
    return { aspect: a, boxes: bx, fill: Math.min(a / F, F / a) };
  }

  function applyJustified(mosaic, imgs, role) {
    mosaic._just = { imgs: imgs, role: role };
    var F = frameAspect(role);
    var mw = mosaic.clientWidth, mh = mosaic.clientHeight;
    if (mw > 0 && mh > 0) F = mw / mh;
    var L = fixedLayout(mosaic, F) || chooseLayout(imgs, F);
    var cw, ch; /* collage size as fraction of frame */
    if (L.aspect >= F) { cw = 1; ch = F / L.aspect; }
    else { ch = 1; cw = L.aspect / F; }
    var x0 = (1 - cw) / 2, y0 = (1 - ch) / 2;
    var cells = mosaic.querySelectorAll(".tx-cell");
    L.boxes.forEach(function (b) {
      var cell = cells[b.i];
      if (!cell) return;
      cell.style.left = ((x0 + (b.x / L.aspect) * cw) * 100).toFixed(3) + "%";
      cell.style.top = ((y0 + b.y * ch) * 100).toFixed(3) + "%";
      cell.style.width = ((b.w / L.aspect) * cw * 100).toFixed(3) + "%";
      cell.style.height = (b.h * ch * 100).toFixed(3) + "%";
    });
    mosaic.setAttribute("data-fill", L.fill ? L.fill.toFixed(2) : "1");
  }
  function relayoutAll() {
    equalizeDesc();
    document.querySelectorAll(".tx-mosaic.tx-just").forEach(function (m) {
      if (m._just) applyJustified(m, m._just.imgs, m._just.role);
    });
  }
  var relayoutTimer = null;
  window.addEventListener("resize", function () {
    clearTimeout(relayoutTimer);
    relayoutTimer = setTimeout(relayoutAll, 80);
  });
  if (window.ResizeObserver) {
    var ro = new ResizeObserver(function () { relayoutAll(); });
    if (catalog) ro.observe(catalog);
  }

  function blockEl(it, role) {
    var article = document.createElement("article");
    article.className = "tx-block";
    if (role === "lead") article.classList.add("is-lead");
    else article.classList.add("is-pair");
    if (it.study) article.classList.add("is-study");
    article.setAttribute("data-slug", it.slug || it.name);
    article.setAttribute("data-role", role);

    /* 2026-12-18 Fuzi: homepage projects do not open detail pages for now; detail pages wait for V2. */
    var href = null;
    var plate;
    if (href) {
      plate = document.createElement("a");
      plate.href = href;
      plate.className = "tx-plate";
      plate.setAttribute("aria-label", displayName(it));
      plate.addEventListener("click", function () { saveState({ slug: it.slug }); });
      plate.addEventListener("focus", function () { showColour(plate, true); });
      plate.addEventListener("blur", function () { showColour(plate, false); });
    } else {
      plate = document.createElement("div");
      plate.className = "tx-plate";
      plate.setAttribute("aria-label", displayName(it));
    }

    var head = document.createElement("header");
    head.className = "tx-block-head";
    var nameEl = document.createElement("p");
    nameEl.className = "tx-block-name";
    buildNameContent(nameEl, it);
    head.appendChild(nameEl);
    var meta = document.createElement("p");
    meta.className = "tx-block-meta";
    meta.textContent = metaLine(it);
    head.appendChild(meta);
    plate.appendChild(head);

    plate.appendChild(buildDesc(it));

    var imgs = plateImages(it, role);
    var mosaic = document.createElement("div");
    mosaic.className = "tx-mosaic tx-mosaic--" + Math.min(imgs.length, 4) + " tx-just";
    mosaic.setAttribute("data-role", role);
    mosaic.setAttribute("data-slug", it.slug || it.name);
    imgs.forEach(function (imgData) {
      var fig = document.createElement("figure");
      fig.className = "tx-cell";
      if (imgData.video) {
        var v = document.createElement("video");
        v.className = "tx-video";
        v.muted = true;
        v.loop = true;
        v.playsInline = true;
        v.setAttribute("muted", "");
        v.setAttribute("loop", "");
        v.setAttribute("playsinline", "");
        v.setAttribute("preload", "metadata");
        v.setAttribute("disablepictureinpicture", "");
        v.setAttribute("aria-label", displayName(it));
        if (imgData.poster) v.poster = imgData.poster;
        var src = document.createElement("source");
        src.src = imgData.video;
        src.type = "video/mp4";
        v.appendChild(src);
        fig.classList.add("tx-cell--video");
        fig.appendChild(v);
        mosaic.appendChild(fig);
        return;
      }
      var img = document.createElement("img");
      img.src = graySrc(imgData.src);
      img.setAttribute("data-color", imgData.src);
      img.alt = displayName(it);
      if (imgData.pos) img.style.objectPosition = imgData.pos;
      /* vp4: lazy + async decode intermittently left the TX Huaihai plate
         unpainted at 390px even with grayscale files and no CSS filter. */
      img.loading = "eager";
      img.decoding = "sync";
      fig.appendChild(img);
      mosaic.appendChild(fig);
    });
    plate.addEventListener("mouseenter", function () { showColour(plate, true); });
    plate.addEventListener("mouseleave", function () { showColour(plate, false); });
    plate.appendChild(mosaic);
    applyJustified(mosaic, imgs, role);
    article.appendChild(plate);
    observeVideos(mosaic);
    return article;
  }

  /* ech15 2026-12-18: videos autoplay (muted, looped) while at least 20% of the
     video is in view, and pause when scrolled away. */
  var videoObserver = window.IntersectionObserver ? new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      var v = e.target;
      if (e.isIntersecting && e.intersectionRatio >= 0.2) {
        if (v.preload !== "auto") { v.preload = "auto"; }
        var pr = v.play();
        if (pr && pr.catch) pr.catch(function () {});
      } else if (!v.paused) {
        v.pause();
      }
    });
  }, { threshold: [0, 0.2] }) : null;
  function observeVideos(scope) {
    scope.querySelectorAll("video.tx-video").forEach(function (v) {
      v.muted = true;
      v.loop = true;
      v.playsInline = true;
      if (videoObserver) videoObserver.observe(v);
      else { var pr = v.play(); if (pr && pr.catch) pr.catch(function () {}); }
    });
  }

  /* One continuous sequence: lead, pair, pair, lead, pair, pair... Studies stay at
     their positions (14-19) as half-width plates. */
  function appendSequence(list) {
    var slot = 0;
    list.forEach(function (it) {
      var role = it.study ? "study" : (LEAD_KEYS[keyOf(it)] ? "lead" : "pair");
      catalog.appendChild(blockEl(it, role));
      slot += 1;
    });
  }


  /* spacing-1218: side-by-side plates in the same grid row share one desc height
     (the taller one), so text stays close to its images without misaligning
     the image tops of a pair. Single-column (mobile) rows are left alone. */
  function equalizeDesc() {
    var blocks = Array.prototype.slice.call(catalog.querySelectorAll(".tx-block"));
    var descs = blocks.map(function (b) { return b.querySelector(".tx-block-desc"); });
    descs.forEach(function (d) { if (d) d.style.minHeight = ""; });
    var rows = [];
    blocks.forEach(function (b, i) {
      var top = Math.round(b.getBoundingClientRect().top);
      var row = null;
      for (var k = 0; k < rows.length; k++) if (Math.abs(rows[k].top - top) <= 1) row = rows[k];
      if (!row) { row = { top: top, items: [] }; rows.push(row); }
      if (descs[i]) row.items.push(descs[i]);
    });
    rows.forEach(function (row) {
      if (row.items.length < 2) return;
      var max = 0;
      row.items.forEach(function (d) { max = Math.max(max, d.getBoundingClientRect().height); });
      row.items.forEach(function (d) { d.style.minHeight = max.toFixed(2) + "px"; });
    });
  }
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(function () { relayoutAll(); });
  }

  function render() {
    catalog.classList.remove("is-empty-mode");
    if (empty) empty.hidden = true;
    if (note) note.hidden = true;
    catalog.innerHTML = "";
    appendSequence(pool());
    equalizeDesc();
    relayoutAll();
    /* mobile-1218: phones have no hover, so show the colour originals. */
    if (window.matchMedia && window.matchMedia("(hover: none)").matches) {
      catalog.querySelectorAll(".tx-plate").forEach(function (plate) { showColour(plate, true); });
    }
  }

  var mo = new MutationObserver(function () { render(); });
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-lang"] });
  if (phoneMQ) {
    var onPhoneChange = function () { render(); };
    if (phoneMQ.addEventListener) phoneMQ.addEventListener("change", onPhoneChange);
    else if (phoneMQ.addListener) phoneMQ.addListener(onPhoneChange);
  }

  var restoredScroll = null;
  (function () {
    var saved = loadSavedState();
    var fromProject = /\/projects\//.test(document.referrer || "");
    var navEntry = (performance.getEntriesByType && performance.getEntriesByType("navigation")[0]) || null;
    var isBack = !!(navEntry && navEntry.type === "back_forward");
    if (saved && (fromProject || isBack) && typeof saved.scrollY === "number") restoredScroll = saved.scrollY;
  })();

  window.__tx = {
    state: function () { return JSON.parse(JSON.stringify(state)); },
    setCat: function (c) { state.cat = c; state.tag = null; render(); },
    setFacet: function (f, tag) { state.facet = f; state.tag = tag || null; render(); },
    count: function () { return catalog.querySelectorAll(".tx-block").length; },
    cells: function () { return catalog.querySelectorAll(".tx-cell").length; },
    hover: function (blockI) {
      catalog.querySelectorAll(".tx-plate.is-hover").forEach(function (el) { el.classList.remove("is-hover"); });
      var blocks = catalog.querySelectorAll(".tx-block");
      if (!blocks[blockI]) return null;
      var plate = blocks[blockI].querySelector(".tx-plate");
      if (plate) plate.classList.add("is-hover");
      return plate || null;
    },
    clearHover: function () {
      catalog.querySelectorAll(".tx-plate.is-hover").forEach(function (el) { el.classList.remove("is-hover"); });
    }
  };

  render();
  if (restoredScroll != null) {
    requestAnimationFrame(function () {
      requestAnimationFrame(function () { window.scrollTo(0, restoredScroll); });
    });
  }
})();
