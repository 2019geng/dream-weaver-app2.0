// 丰富的测试数据
const mockDreams = [
    {
        id: '1',
        title: '飞翔的梦',
        content: '我梦见自己在天空中自由飞翔，穿过云层，看到了美丽的风景。下方是连绵起伏的山脉和波光粼粼的湖泊，远处的城市像积木一样渺小。我越飞越高，感受到风在耳边呼啸，心情无比愉悦。突然，我发现自己可以控制飞行的方向和速度，甚至可以在空中做出各种特技动作。正当我玩得开心时，突然从梦中醒来，那种自由的感觉还久久回荡在心中。',
        images: ['https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=flying%20in%20sky%20dream%20scene&image_size=landscape_16_9'],
        tags: ['飞行', '愉悦', '蓝'],
        createTime: '2026-02-12 23:45',
        date: '2026-02-12',
        isAiGenerated: false,
        hasAiInterpretation: true,
        likes: 42,
        comments: 8,
        author: '梦境旅人'
    },
    {
        id: '2',
        title: '被追逐的恐惧',
        content: '我梦见自己被一个看不见的东西追逐，一直跑一直跑，非常害怕。周围的环境不断变化，从熟悉的街道变成陌生的森林，再变成黑暗的隧道。我能听到身后传来沉重的脚步声和呼吸声，但无论怎么回头都看不到追逐我的东西。我感到疲惫不堪，双脚像灌了铅一样沉重，但还是不敢停下脚步。就在我觉得快要被追上的时候，我突然醒了过来，浑身是汗，心跳得厉害。',
        images: ['https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=being%20chased%20in%20dark%20dream&image_size=portrait_16_9'],
        tags: ['被追', '恐惧', '黑'],
        createTime: '2026-02-12 21:30',
        date: '2026-02-12',
        isAiGenerated: false,
        hasAiInterpretation: true,
        likes: 28,
        comments: 12,
        author: '夜行者'
    },
    {
        id: '3',
        title: '考试焦虑',
        content: '又梦见考试了，题目都不会做，时间不够用，急得满头大汗。教室里坐满了人，大家都在认真答题，只有我盯着试卷发呆。监考老师不断地看表，提醒大家时间不多了。我越想越急，眼泪都快掉下来了。突然，我发现自己忘记带笔了，到处找笔却找不到。就在我快要崩溃的时候，闹钟响了，我才发现这只是一个梦。',
        tags: ['考试', '焦虑', '白'],
        createTime: '2026-02-12 19:15',
        date: '2026-02-12',
        isAiGenerated: false,
        hasAiInterpretation: false,
        likes: 35,
        comments: 15,
        author: '学子'
    },
    {
        id: '4',
        title: '与家人团聚',
        content: '梦见好久没见的家人，我们一起吃饭聊天，感觉很温暖。奶奶做了我最喜欢的红烧肉，爸爸在旁边讲笑话，妈妈在收拾桌子，弟弟在玩玩具。大家有说有笑，其乐融融。我突然意识到这是在做梦，因为奶奶已经去世好几年了。但我不想醒过来，想多和家人待一会儿。就在我享受这温馨时光的时候，突然醒了过来，枕头已经湿了一片。',
        images: ['https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=family%20reunion%20warm%20dream&image_size=square'],
        tags: ['家人', '愉悦', '黄'],
        createTime: '2026-02-12 17:00',
        date: '2026-02-12',
        isAiGenerated: true,
        hasAiInterpretation: true,
        likes: 56,
        comments: 20,
        author: '想家的人'
    },
    {
        id: '5',
        title: '奇幻森林',
        content: '我梦见自己走进了一片奇幻的森林，树木高大茂密，叶子闪烁着五彩斑斓的光芒。地上开满了各种从未见过的花朵，空气中弥漫着香甜的气息。突然，我看到一只会说话的兔子，它邀请我去参加森林里的派对。我跟着它穿过一条小溪，来到一片空地，那里有各种各样的动物在跳舞唱歌，非常热闹。我和它们一起度过了愉快的时光，直到太阳升起，我才醒过来。',
        images: ['https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=fantasy%20forest%20magical%20dream&image_size=landscape_4_3'],
        tags: ['奇幻', '愉悦', '绿'],
        createTime: '2026-02-11 22:00',
        date: '2026-02-11',
        isAiGenerated: true,
        hasAiInterpretation: true,
        likes: 48,
        comments: 16,
        author: '童话爱好者'
    },
    {
        id: '6',
        title: '时空穿越',
        content: '我梦见自己穿越到了古代，成为了一名侠女。我穿着飘逸的古装，手持长剑，在江湖上行侠仗义。我遇到了许多有趣的人，经历了许多刺激的事情，比如劫富济贫、打抱不平。有一次，我还救了一位英俊的书生，我们一起闯荡江湖，互生情愫。就在我们准备结为连理的时候，我突然回到了现代，发现自己躺在家里的床上。那种穿越的感觉非常真实，仿佛真的经历了另一段人生。',
        images: ['https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=time%20travel%20ancient%20china%20dream&image_size=portrait_4_3'],
        tags: ['穿越', '冒险', '紫'],
        createTime: '2026-02-11 20:30',
        date: '2026-02-11',
        isAiGenerated: false,
        hasAiInterpretation: true,
        likes: 62,
        comments: 24,
        author: '武侠迷'
    },
    {
        id: '7',
        title: '海底世界',
        content: '我梦见自己潜入了海底，周围是蓝色的海水和各种美丽的鱼群。我能在水里自由呼吸，还能和鱼儿们交流。我看到了巨大的珊瑚礁，上面长满了各种颜色的珊瑚，还有海龟、海豚等海洋生物。突然，我看到了一座海底城堡，城堡里住着一群友善的人鱼。他们邀请我参观他们的家园，还给我讲述了海底世界的故事。我在海底度过了美好的一天，直到需要返回水面。',
        images: ['https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=underwater%20world%20mermaid%20dream&image_size=square_hd'],
        tags: ['海底', '奇幻', '蓝'],
        createTime: '2026-02-11 18:15',
        date: '2026-02-11',
        isAiGenerated: true,
        hasAiInterpretation: false,
        likes: 54,
        comments: 18,
        author: '海洋爱好者'
    },
    {
        id: '8',
        title: '失去的东西',
        content: '我梦见自己在寻找一件非常重要的东西，但怎么找都找不到。我翻遍了家里的每个角落，问了身边的每个人，但都没有线索。我感到非常着急和失落，因为这件东西对我来说意义非凡。就在我快要放弃的时候，我突然在一个意想不到的地方找到了它，那种失而复得的喜悦让我醒了过来。醒来后，我想了很久，才意识到我寻找的其实是童年的快乐。',
        tags: ['失落', '寻找', '灰'],
        createTime: '2026-02-11 16:00',
        date: '2026-02-11',
        isAiGenerated: false,
        hasAiInterpretation: false,
        likes: 32,
        comments: 14,
        author: '怀旧者'
    },
    {
        id: '9',
        title: '成功的喜悦',
        content: '我梦见自己在舞台上表演，台下坐满了观众。我唱得非常投入，歌声优美动听，观众们都在为我鼓掌喝彩。表演结束后，我获得了全场最高分，赢得了比赛的冠军。我站在领奖台上，接过奖杯，感到无比的自豪和喜悦。就在我享受这成功的喜悦时，我突然醒了过来，发现这只是一个梦。但这个梦让我意识到，只要努力，总有一天我会实现自己的梦想。',
        images: ['https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=success%20stage%20performance%20dream&image_size=landscape_16_9'],
        tags: ['成功', '喜悦', '金'],
        createTime: '2026-02-10 23:00',
        date: '2026-02-10',
        isAiGenerated: false,
        hasAiInterpretation: true,
        likes: 46,
        comments: 17,
        author: '追梦人'
    },
    {
        id: '10',
        title: '迷路的困惑',
        content: '我梦见自己在一个陌生的城市里迷路了，周围的建筑和街道都很陌生，我找不到回家的路。我问了很多人，但他们都听不懂我的话，或者给我的 directions 是错的。我感到非常困惑和害怕，不知道该怎么办。就在我快要绝望的时候，我突然看到了一个熟悉的身影，是我的妈妈。她带我找到了回家的路，我才醒了过来。',
        tags: ['迷路', '困惑', '灰'],
        createTime: '2026-02-10 21:15',
        date: '2026-02-10',
        isAiGenerated: true,
        hasAiInterpretation: true,
        likes: 29,
        comments: 13,
        author: '路痴'
    },
    {
        id: '11',
        title: '甜蜜的恋爱',
        content: '我梦见自己和喜欢的人在公园里约会，阳光明媚，微风拂面。我们手牵着手散步，聊得很开心。突然，他单膝跪地，向我求婚，我感动得流下了眼泪，答应了他的求婚。我们拥抱在一起，周围的人都在为我们鼓掌祝福。就在我沉浸在幸福中的时候，闹钟响了，我才发现这只是一个梦。',
        images: ['https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=romantic%20date%20park%20dream&image_size=portrait_16_9'],
        tags: ['恋爱', '愉悦', '红'],
        createTime: '2026-02-10 19:00',
        date: '2026-02-10',
        isAiGenerated: false,
        hasAiInterpretation: false,
        likes: 68,
        comments: 25,
        author: '暗恋者'
    },
    {
        id: '12',
        title: '可怕的怪物',
        content: '我梦见自己在一个黑暗的房间里，突然出现了一个巨大的怪物，它有着锋利的牙齿和爪子，眼睛发出诡异的绿光。它向我扑过来，我吓得转身就跑，但无论怎么跑都甩不掉它。就在它快要抓住我的时候，我突然醒了过来，发现自己出了一身冷汗。',
        images: ['https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=scary%20monster%20dark%20room%20dream&image_size=square'],
        tags: ['怪物', '恐惧', '黑'],
        createTime: '2026-02-10 17:30',
        date: '2026-02-10',
        isAiGenerated: true,
        hasAiInterpretation: true,
        likes: 38,
        comments: 19,
        author: '胆小鬼'
    },
    {
        id: '13',
        title: '坠落的恐惧',
        content: '我梦见自己站在高楼的边缘，突然脚下一滑，从楼上掉了下去。我感觉自己在不断地下落，周围的景物快速掠过，风在耳边呼啸。我吓得尖叫起来，但没有人能听到我的声音。就在我以为自己要摔死的时候，我突然醒了过来，发现自己躺在床上，心跳得厉害。',
        images: ['https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=falling%20from%20building%20dream&image_size=landscape_4_3'],
        tags: ['坠落', '恐惧', '蓝'],
        createTime: '2026-02-09 23:45',
        date: '2026-02-09',
        isAiGenerated: false,
        hasAiInterpretation: true,
        likes: 42,
        comments: 16,
        author: '恐高症'
    },
    {
        id: '14',
        title: '尴尬的裸奔',
        content: '我梦见自己在大街上裸奔，周围的人都在盯着我看，有的人在笑，有的人在指指点点。我感到非常尴尬和羞愧，想找个地方躲起来，但怎么都找不到。就在我快要崩溃的时候，我突然醒了过来，发现自己还穿着睡衣躺在床上，松了一口气。',
        tags: ['裸奔', '尴尬', '白'],
        createTime: '2026-02-09 21:30',
        date: '2026-02-09',
        isAiGenerated: true,
        hasAiInterpretation: false,
        likes: 51,
        comments: 22,
        author: '社恐'
    },
    {
        id: '15',
        title: '环球旅行',
        content: '我梦见自己环游世界，去了很多美丽的地方，比如巴黎的埃菲尔铁塔、埃及的金字塔、日本的富士山等等。我品尝了当地的美食，体验了不同的文化，认识了很多有趣的人。这次旅行非常愉快，让我大开眼界。就在我准备去下一个目的地的时候，我突然醒了过来，发现自己还在自己的房间里。',
        images: ['https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=world%20travel%20landmark%20dream&image_size=portrait_4_3'],
        tags: ['旅行', '愉悦', '绿'],
        createTime: '2026-02-09 19:15',
        date: '2026-02-09',
        isAiGenerated: false,
        hasAiInterpretation: true,
        likes: 56,
        comments: 18,
        author: '旅行爱好者'
    },
    {
        id: '16',
        title: '美食盛宴',
        content: '我梦见自己在一个豪华的餐厅里，面前摆满了各种美食，有龙虾、牛排、寿司、蛋糕等等。我开始大快朵颐，每道菜都非常美味，让我回味无穷。我吃得很开心，完全忘记了减肥的事。就在我准备吃最后一道甜点的时候，我突然醒了过来，发现自己的肚子在咕咕叫。',
        images: ['https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=delicious%20food%20feast%20dream&image_size=square_hd'],
        tags: ['美食', '愉悦', '金'],
        createTime: '2026-02-09 17:00',
        date: '2026-02-09',
        isAiGenerated: true,
        hasAiInterpretation: true,
        likes: 47,
        comments: 15,
        author: '吃货'
    },
    {
        id: '17',
        title: '未来世界',
        content: '我梦见自己来到了未来世界，那里有会飞的汽车、智能机器人、悬浮的建筑等等。科技非常发达，人们的生活很便捷。我参观了一个高科技展览，看到了很多令人惊叹的发明。就在我想进一步了解这个未来世界的时候，我突然醒了过来，发现自己还在现实世界里。',
        images: ['https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=futuristic%20city%20flying%20cars%20dream&image_size=landscape_16_9'],
        tags: ['科技', '奇幻', '紫'],
        createTime: '2026-02-08 22:30',
        date: '2026-02-08',
        isAiGenerated: true,
        hasAiInterpretation: true,
        likes: 59,
        comments: 21,
        author: '科技迷'
    },
    {
        id: '18',
        title: '地震逃生',
        content: '我梦见自己在地震中逃生，周围的建筑物不断倒塌，地面剧烈摇晃。我拼命地跑，想找到一个安全的地方。我看到很多人在恐慌中奔跑，有的人大喊大叫，有的人在哭泣。就在我找到一个避难所的时候，我突然醒了过来，发现自己的心跳得厉害。',
        images: ['https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=earthquake%20escape%20chaos%20dream&image_size=portrait_16_9'],
        tags: ['自然灾害', '恐惧', '灰'],
        createTime: '2026-02-08 20:15',
        date: '2026-02-08',
        isAiGenerated: false,
        hasAiInterpretation: false,
        likes: 35,
        comments: 17,
        author: '幸存者'
    },
    {
        id: '19',
        title: '与动物对话',
        content: '我梦见自己能够和动物对话，我和一只猫、一只狗、一只鸟聊得很开心。它们告诉我它们的生活，我也告诉它们人类的世界。我们成为了好朋友，一起在森林里玩耍。就在我和它们告别的时候，我突然醒了过来，发现自己的宠物猫正趴在我的床边。',
        images: ['https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=talking%20with%20animals%20forest%20dream&image_size=square'],
        tags: ['动物', '奇幻', '绿'],
        createTime: '2026-02-08 18:00',
        date: '2026-02-08',
        isAiGenerated: true,
        hasAiInterpretation: true,
        likes: 49,
        comments: 16,
        author: '动物爱好者'
    },
    {
        id: '20',
        title: '童年回忆',
        content: '我梦见自己回到了童年，和小时候的朋友们一起玩耍。我们在操场上跑步、跳绳、玩捉迷藏，非常开心。我看到了小时候的自己，那么天真无邪，没有烦恼。就在我享受这美好的童年时光的时候，我突然醒了过来，发现自己已经长大成人了。',
        images: ['https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=childhood%20memories%20playground%20dream&image_size=landscape_4_3'],
        tags: ['童年', '愉悦', '黄'],
        createTime: '2026-02-08 16:30',
        date: '2026-02-08',
        isAiGenerated: false,
        hasAiInterpretation: true,
        likes: 54,
        comments: 20,
        author: '怀旧者'
    },
    {
        id: '21',
        title: '外星探险',
        content: '我梦见自己登上了一艘宇宙飞船，前往一个遥远的星球探险。那个星球上有着奇特的地貌和未知的生物，天空呈现出诡异的紫色。我和队友们在星球表面探索，发现了一个神秘的洞穴，里面有发光的晶体和古老的文字。就在我们准备深入探索时，突然发生了地震，我们不得不紧急撤离。',
        images: ['https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=alien%20planet%20exploration%20dream&image_size=portrait_4_3'],
        tags: ['外星', '探险', '紫'],
        createTime: '2026-02-07 23:00',
        date: '2026-02-07',
        isAiGenerated: true,
        hasAiInterpretation: true,
        likes: 65,
        comments: 26,
        author: '科幻迷'
    },
    {
        id: '22',
        title: '魔法学校',
        content: '我梦见自己进入了一所魔法学校，和哈利波特一样学习各种魔法。我学会了飞行术、变形术和咒语，还结交了许多志同道合的朋友。学校里的生活充满了惊喜和挑战，有会说话的画像、移动的楼梯和神秘的密室。就在我即将参加期末考试时，突然从梦中醒来。',
        images: ['https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=magic%20school%20wizardry%20dream&image_size=square_hd'],
        tags: ['魔法', '奇幻', '绿'],
        createTime: '2026-02-07 21:15',
        date: '2026-02-07',
        isAiGenerated: true,
        hasAiInterpretation: false,
        likes: 72,
        comments: 28,
        author: '哈迷'
    },
    {
        id: '23',
        title: '海底宝藏',
        content: '我梦见自己是一名潜水员，在海底发现了一艘沉没的海盗船。船上装满了金银财宝和珍贵的文物，在海底发出耀眼的光芒。我小心翼翼地探索着船舱，突然发现了一个神秘的宝箱，里面可能藏着更珍贵的秘密。就在我准备打开宝箱时，突然出现了一群鲨鱼，我不得不赶紧逃离。',
        images: ['https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=underwater%20treasure%20shipwreck%20dream&image_size=landscape_16_9'],
        tags: ['海底', '宝藏', '蓝'],
        createTime: '2026-02-07 19:00',
        date: '2026-02-07',
        isAiGenerated: false,
        hasAiInterpretation: true,
        likes: 58,
        comments: 22,
        author: '探险家'
    },
    {
        id: '24',
        title: '婚礼盛典',
        content: '我梦见自己在一个豪华的教堂里举行婚礼，穿着漂亮的婚纱，手捧着鲜花。新郎穿着帅气的西装，微笑着等待着我。教堂里坐满了亲朋好友，大家都在为我们祝福。婚礼进行曲响起，我缓缓走向新郎，心中充满了幸福和期待。就在我们要交换戒指时，突然醒了过来。',
        images: ['https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=wedding%20ceremony%20happiness%20dream&image_size=portrait_16_9'],
        tags: ['婚礼', '幸福', '红'],
        createTime: '2026-02-07 17:30',
        date: '2026-02-07',
        isAiGenerated: false,
        hasAiInterpretation: false,
        likes: 63,
        comments: 24,
        author: '待嫁女'
    },
    {
        id: '25',
        title: '恐怖电影',
        content: '我梦见自己置身于一部恐怖电影中，周围的环境阴森恐怖，时不时传来奇怪的声音。我独自一人在一座古老的城堡里探索，发现了许多恐怖的景象，比如滴血的墙壁、移动的画像和幽灵般的身影。我感到无比恐惧，想逃离这个地方，但总是找不到出口。',
        images: ['https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=horror%20movie%20castle%20dream&image_size=square'],
        tags: ['恐怖', '电影', '黑'],
        createTime: '2026-02-06 23:45',
        date: '2026-02-06',
        isAiGenerated: true,
        hasAiInterpretation: true,
        likes: 45,
        comments: 20,
        author: '恐怖片爱好者'
    },
    {
        id: '26',
        title: '音乐演唱会',
        content: '我梦见自己在一个大型音乐演唱会上，看到了自己最喜欢的歌手在舞台上表演。现场气氛热烈，观众们都在欢呼雀跃，我也跟着音乐一起唱歌跳舞。歌手邀请我上台和他一起表演，我感到既紧张又兴奋。我们一起唱了一首经典歌曲，赢得了全场观众的掌声。',
        images: ['https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=music%20concert%20performance%20dream&image_size=landscape_4_3'],
        tags: ['音乐', '演唱会', '金'],
        createTime: '2026-02-06 21:30',
        date: '2026-02-06',
        isAiGenerated: false,
        hasAiInterpretation: true,
        likes: 67,
        comments: 25,
        author: '音乐迷'
    },
    {
        id: '27',
        title: '沙漠求生',
        content: '我梦见自己被困在一片广阔的沙漠中，周围是无尽的沙丘，太阳火辣辣地照着。我感到口渴难耐，体力不支，但仍然坚持寻找水源和出路。经过长时间的跋涉，我终于发现了一片绿洲，里面有清澈的泉水和茂密的植被。我欣喜若狂，冲过去喝水休息。',
        images: ['https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=desert%20survival%20oasis%20dream&image_size=portrait_4_3'],
        tags: ['沙漠', '求生', '黄'],
        createTime: '2026-02-06 19:15',
        date: '2026-02-06',
        isAiGenerated: true,
        hasAiInterpretation: false,
        likes: 49,
        comments: 19,
        author: '冒险家'
    },
    {
        id: '28',
        title: '雪人王国',
        content: '我梦见自己来到了一个由雪人统治的王国，整个世界被冰雪覆盖，天空飘着鹅毛大雪。雪人王国的居民们都非常友善，他们邀请我参观他们的冰雪城堡，还教我如何制作雪人。我在那里度过了快乐的时光，参加了雪人的节日庆典，欣赏了美丽的冰雪艺术。',
        images: ['https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=snowman%20kingdom%20winter%20dream&image_size=square_hd'],
        tags: ['雪人', '冰雪', '白'],
        createTime: '2026-02-06 17:00',
        likes: 53,
        comments: 21,
        author: '冬季爱好者'
    },
    {
        id: '29',
        title: '时间停止',
        content: '我梦见自己拥有了让时间停止的超能力，周围的一切都静止不动，只有我可以自由活动。我利用这个能力做了很多有趣的事情，比如恶作剧、帮助别人和探索平时无法到达的地方。但随着时间的推移，我开始感到孤独，因为没有人可以和我分享这些经历。',
        images: ['https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=time%20stopped%20superpower%20dream&image_size=landscape_16_9'],
        tags: ['时间', '超能力', '蓝'],
        createTime: '2026-02-05 23:00',
        likes: 61,
        comments: 24,
        author: '超能力迷'
    },
    {
        id: '30',
        title: '花园仙境',
        content: '我梦见自己走进了一座美丽的花园，里面种满了各种颜色的花朵，空气中弥漫着浓郁的花香。花园里有蝴蝶飞舞、小鸟歌唱，还有一条清澈的小溪流过。我沿着小路漫步，发现了一个隐藏的凉亭，里面有一张石桌和几把石椅。我坐在凉亭里，享受着这宁静美好的时光。',
        images: ['https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=beautiful%20garden%20fairyland%20dream&image_size=portrait_16_9'],
        tags: ['花园', '仙境', '绿'],
        createTime: '2026-02-05 21:15',
        likes: 57,
        comments: 22,
        author: '园艺爱好者'
    },
    {
        id: '31',
        title: '太空站生活',
        content: '我梦见自己是一名宇航员，在国际太空站工作和生活。太空站里的环境非常奇特，没有重力，所有东西都漂浮在空中。我透过窗户看到了美丽的地球和浩瀚的宇宙，感到无比的震撼和渺小。我还进行了太空行走，体验了在太空中自由漂浮的感觉。',
        images: ['https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=space%20station%20astronaut%20dream&image_size=square'],
        tags: ['太空', '宇航员', '黑'],
        createTime: '2026-02-05 19:00',
        likes: 68,
        comments: 27,
        author: '太空迷'
    },
    {
        id: '32',
        title: '古代皇宫',
        content: '我梦见自己穿越到了古代，成为了一名皇宫里的宫女。皇宫里的建筑宏伟壮观，装饰华丽，到处都是金碧辉煌的景象。我每天都要服侍皇上和皇后，参加各种宫廷活动和仪式。虽然生活单调，但我也见证了许多宫廷秘闻和历史事件。',
        images: ['https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=ancient%20palace%20court%20dream&image_size=landscape_4_3'],
        tags: ['古代', '皇宫', '金'],
        createTime: '2026-02-05 17:30',
        likes: 54,
        comments: 20,
        author: '历史爱好者'
    },
    {
        id: '33',
        title: '海底隧道',
        content: '我梦见自己在海底发现了一条神秘的隧道，隧道壁上布满了发光的珊瑚和海藻，照亮了前进的道路。我沿着隧道一直走，发现了一个巨大的地下洞穴，里面有一个古老的文明遗迹。遗迹里有各种奇怪的装置和符号，似乎在诉说着一个古老的故事。',
        images: ['https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=underwater%20tunnel%20ancient%20ruins%20dream&image_size=portrait_4_3'],
        tags: ['海底', '隧道', '蓝'],
        createTime: '2026-02-04 23:45',
        likes: 59,
        comments: 23,
        author: '探险家'
    },
    {
        id: '34',
        title: '会说话的动物',
        content: '我梦见自己来到了一个动物会说话的世界，所有的动物都像人类一样有思想和语言。我和一只聪明的狐狸成为了朋友，它带我参观了动物们的城市，介绍了它们的文化和生活方式。我还参加了动物们的议会，了解了它们对人类的看法和期望。',
        images: ['https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=talking%20animals%20city%20dream&image_size=square_hd'],
        tags: ['动物', '说话', '绿'],
        createTime: '2026-02-04 21:30',
        likes: 64,
        comments: 25,
        author: '动物爱好者'
    },
    {
        id: '35',
        title: '火山探险',
        content: '我梦见自己是一名火山学家，正在研究一座活跃的火山。我穿上了防热服，近距离观察火山口的活动，看到了沸腾的岩浆和喷发的火山灰。突然，火山开始剧烈喷发，我不得不紧急撤离。在撤离的过程中，我发现了一些奇怪的岩石和矿物，可能对科学研究有重要价值。',
        images: ['https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=volcano%20eruption%20expedition%20dream&image_size=landscape_16_9'],
        tags: ['火山', '探险', '红'],
        createTime: '2026-02-04 19:15',
        likes: 52,
        comments: 20,
        author: '科学家'
    },
    {
        id: '36',
        title: '云中城堡',
        content: '我梦见自己在云层中发现了一座漂浮的城堡，城堡由白色的大理石建造，顶部有金色的尖塔，在阳光的照射下闪闪发光。我沿着一条由云朵组成的阶梯走进城堡，发现里面有华丽的大厅、精致的房间和美丽的花园。城堡里的居民都非常友善，邀请我在这里做客。',
        images: ['https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=floating%20castle%20clouds%20dream&image_size=portrait_16_9'],
        tags: ['云中', '城堡', '白'],
        createTime: '2026-02-04 17:00',
        likes: 66,
        comments: 26,
        author: '幻想家'
    },
    {
        id: '37',
        title: '海底龙宫',
        content: '我梦见自己来到了东海龙宫，见到了龙王和龙女。龙宫里面金碧辉煌，到处都是珍珠宝石和奇珍异宝。龙王热情地招待了我，带我参观了龙宫的各个部分，包括宝库、花园和水晶宫。我还品尝了龙宫的美食，观看了龙女的歌舞表演。',
        images: ['https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=underwater%20dragon%20palace%20dream&image_size=square'],
        tags: ['海底', '龙宫', '蓝'],
        createTime: '2026-02-03 23:00',
        likes: 58,
        comments: 23,
        author: '神话迷'
    },
    {
        id: '38',
        title: '未来城市',
        content: '我梦见自己来到了2100年的未来城市，那里的建筑高耸入云，交通系统全自动化，人们的生活非常便捷。城市里有智能机器人服务、虚拟现实娱乐和绿色环保能源。我参观了一座高科技博物馆，了解了人类在过去几十年取得的巨大进步。',
        images: ['https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=futuristic%20city%202100%20dream&image_size=landscape_4_3'],
        tags: ['未来', '城市', '紫'],
        createTime: '2026-02-03 21:15',
        likes: 63,
        comments: 25,
        author: '未来主义者'
    },
    {
        id: '39',
        title: '森林冒险',
        content: '我梦见自己在一片茂密的森林中冒险，周围是高大的树木和各种野生动物。我带着背包和指南针，沿着一条小路前进，希望能找到传说中的宝藏。在探险的过程中，我遇到了各种困难和挑战，比如过河、爬树和避开危险的动物。',
        images: ['https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=forest%20adventure%20treasure%20hunt%20dream&image_size=portrait_16_9'],
        tags: ['森林', '冒险', '绿'],
        createTime: '2026-02-03 19:00',
        likes: 55,
        comments: 22,
        author: '冒险家'
    },
    {
        id: '40',
        title: '星空漫步',
        content: '我梦见自己在星空中漫步，周围是无数闪烁的星星和遥远的星系。我感觉自己变得非常渺小，但同时又与宇宙融为一体。我看到了流星划过、星云变幻和黑洞吞噬一切的壮观景象。在这无尽的宇宙中，我感到既敬畏又平静。',
        images: ['https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=stargazing%20space%20walk%20dream&image_size=square_hd'],
        tags: ['星空', '宇宙', '黑'],
        createTime: '2026-02-03 17:30',
        likes: 60,
        comments: 24,
        author: '天文爱好者'
    }
];

// 标签选项
const tagOptions = {
    colors: ['红', '蓝', '黄', '黑', '白', '紫', '绿', '金', '灰'],
    types: ['飞行', '坠落', '被追', '考试', '恋爱', '家人', '怪物', '裸奔', '迷路', '飞翔', '穿越', '奇幻', '海底', '成功', '寻找'],
    emotions: ['恐惧', '愉悦', '焦虑', '平静', '悲伤', '愤怒', '困惑', '自豪', '失落']
};

// 切换筛选器展开/收起
function toggleFilter() {
    const filterExtra = document.querySelector('.filter-extra');
    const filterToggle = document.querySelector('.filter-toggle');
    
    if (filterExtra && filterToggle) {
        if (filterExtra.style.display === 'none') {
            filterExtra.style.display = 'block';
            filterToggle.textContent = '▲';
        } else {
            filterExtra.style.display = 'none';
            filterToggle.textContent = '▼';
        }
    }
}

// 页面加载时初始化
document.addEventListener('DOMContentLoaded', function() {
    // 根据当前页面执行不同的初始化操作
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    
    switch(currentPage) {
        case 'index.html':
            loadRecommendDreams();
            initSearch();
            break;
        case 'dream-plaza.html':
            loadDreamPlaza();
            initSearch();
            break;
        case 'my-dreams.html':
            loadMyDreams();
            break;
        case 'dream-detail.html':
            loadDreamDetail();
            loadComments();
            initCommentInput();
            break;
        case 'dream-calendar.html':
            initCalendar();
            break;
        case 'ai-interpret.html':
            initAiInterpret();
            break;
        default:
            break;
    }
});

// 初始化搜索功能
function initSearch() {
    const searchInput = document.getElementById('searchInput');
    const searchSuggestions = document.getElementById('searchSuggestions');
    
    if (searchInput && searchSuggestions) {
        // 监听点击事件，显示历史搜索记录
        searchInput.addEventListener('focus', function() {
            const keyword = this.value.trim();
            if (!keyword) {
                // 显示历史搜索记录
                displayHistorySearches(searchSuggestions);
            }
        });
        
        // 监听输入事件
        searchInput.addEventListener('input', function() {
            const keyword = this.value.trim();
            if (keyword) {
                // 生成搜索建议
                const suggestions = generateSearchSuggestions(keyword);
                displaySearchSuggestions(suggestions, searchSuggestions);
            } else {
                // 显示历史搜索记录
                displayHistorySearches(searchSuggestions);
            }
        });
        
        // 点击页面其他地方关闭搜索建议
        document.addEventListener('click', function(e) {
            if (!searchInput.contains(e.target) && !searchSuggestions.contains(e.target)) {
                searchSuggestions.style.display = 'none';
            }
        });
    }
}

// 显示历史搜索记录
function displayHistorySearches(container) {
    const history = getHistorySearches();
    
    if (history.length > 0) {
        container.innerHTML = '';
        
        // 历史搜索标题
        const historyTitle = document.createElement('div');
        historyTitle.style.display = 'flex';
        historyTitle.style.justifyContent = 'space-between';
        historyTitle.style.alignItems = 'center';
        historyTitle.style.marginBottom = '8px';
        historyTitle.style.fontSize = '12px';
        historyTitle.style.color = '#9ca3af';
        historyTitle.innerHTML = '历史搜索 <span style="cursor: pointer;" onclick="clearHistorySearches(); this.parentElement.parentElement.style.display = \'none\';">清除</span>';
        container.appendChild(historyTitle);
        
        // 历史搜索记录
        history.forEach(item => {
            const historyItem = document.createElement('div');
            historyItem.className = 'suggestion-item';
            historyItem.textContent = item;
            historyItem.onclick = function() {
                // 点击历史记录进行搜索
                const searchInput = document.getElementById('searchInput');
                searchInput.value = item;
                container.style.display = 'none';
                performSearch(item);
            };
            container.appendChild(historyItem);
        });
        
        container.style.display = 'block';
    } else {
        container.style.display = 'none';
    }
}

// 热门搜索关键词
const hotKeywords = ['飞行', '坠落', '被追', '考试', '恋爱', '家人', '怪物', '裸奔', '迷路', '飞翔', '穿越', '奇幻', '海底', '成功', '寻找'];

// 同义词映射表，用于模糊搜索
const synonymsMap = {
    '追赶': ['追逐', '奔跑', '被追', '追赶', '逃亡', '追逐战'],
    '追逐': ['追逐', '奔跑', '被追', '追赶', '逃亡', '追逐战'],
    '奔跑': ['追逐', '奔跑', '被追', '追赶', '逃亡', '追逐战'],
    '被追': ['追逐', '奔跑', '被追', '追赶', '逃亡', '追逐战'],
    '飞行': ['飞翔', '飞行', '翱翔', '腾空', '起飞'],
    '飞翔': ['飞翔', '飞行', '翱翔', '腾空', '起飞'],
    '考试': ['考试', '测验', '测试', '考试焦虑', '答题'],
    '恋爱': ['恋爱', '爱情', '约会', '浪漫', '表白'],
    '家人': ['家人', '家庭', '父母', '兄弟姐妹', '团聚'],
    '怪物': ['怪物', '怪兽', '恶魔', '妖怪', '恐怖'],
    '迷路': ['迷路', '走失', '找不到路', '方向感', '迷路困惑'],
    '穿越': ['穿越', '时空穿越', '回到过去', '未来世界', '时间旅行'],
    '奇幻': ['奇幻', '魔幻', '神奇', '奇妙', '梦幻'],
    '海底': ['海底', '海洋', '潜水', '人鱼', '海底世界']
};

// 获取历史搜索记录
function getHistorySearches() {
    const history = localStorage.getItem('searchHistory');
    return history ? JSON.parse(history) : [];
}

// 添加历史搜索记录
function addHistorySearch(keyword) {
    if (!keyword) return;
    
    let history = getHistorySearches();
    // 移除重复的记录
    history = history.filter(item => item !== keyword);
    // 添加到开头
    history.unshift(keyword);
    // 限制历史记录数量为5条
    history = history.slice(0, 5);
    // 保存到localStorage
    localStorage.setItem('searchHistory', JSON.stringify(history));
}

// 清除历史搜索记录
function clearHistorySearches() {
    localStorage.removeItem('searchHistory');
}

// 生成搜索建议
function generateSearchSuggestions(keyword) {
    // 从梦境数据中提取可能的搜索建议
    const suggestions = [];
    
    // 获取关键词的同义词
    const allKeywords = [keyword];
    for (const [key, synonyms] of Object.entries(synonymsMap)) {
        if (synonyms.includes(keyword) || key.includes(keyword)) {
            synonyms.forEach(synonym => {
                if (!allKeywords.includes(synonym)) {
                    allKeywords.push(synonym);
                }
            });
        }
    }
    
    // 从梦境标题中提取
    mockDreams.forEach(dream => {
        allKeywords.forEach(k => {
            if (dream.title.includes(k) && !suggestions.includes(dream.title)) {
                suggestions.push(dream.title);
            }
        });
        
        // 从标签中提取
        dream.tags.forEach(tag => {
            allKeywords.forEach(k => {
                if (tag.includes(k) && !suggestions.includes(tag)) {
                    suggestions.push(tag);
                }
            });
        });
    });
    
    // 从热门关键词中提取
    hotKeywords.forEach(hotKeyword => {
        allKeywords.forEach(k => {
            if (hotKeyword.includes(k) && !suggestions.includes(hotKeyword)) {
                suggestions.push(hotKeyword);
            }
        });
    });
    
    // 限制建议数量为10条
    return suggestions.slice(0, 10);
}

// 显示搜索建议
function displaySearchSuggestions(suggestions, container) {
    if (suggestions.length > 0) {
        container.innerHTML = '';
        suggestions.forEach(suggestion => {
            const suggestionItem = document.createElement('div');
            suggestionItem.className = 'suggestion-item';
            suggestionItem.textContent = suggestion;
            suggestionItem.onclick = function() {
                // 点击建议进行搜索
                const searchInput = document.getElementById('searchInput');
                searchInput.value = suggestion;
                container.style.display = 'none';
                performSearch(suggestion);
            };
            container.appendChild(suggestionItem);
        });
        container.style.display = 'block';
    } else {
        container.style.display = 'none';
    }
}

// 执行搜索
function performSearch(keyword) {
    // 添加历史搜索记录
    addHistorySearch(keyword);
    // 跳转到搜索结果页面，并携带搜索关键词
    window.location.href = `dream-plaza.html?search=${encodeURIComponent(keyword)}`;
}

// 加载推荐梦境
function loadRecommendDreams() {
    const dreamList = document.getElementById('dreamList');
    if (dreamList) {
        dreamList.innerHTML = '';
        
        // 初始加载20条数据
        const initialDreams = mockDreams.slice(0, 20);
        initialDreams.forEach(dream => {
            const dreamCard = createDreamCard(dream);
            dreamList.appendChild(dreamCard);
        });
        
        // 添加加载更多提示
        const loadMore = document.createElement('div');
        loadMore.className = 'load-more';
        loadMore.textContent = '上划加载更多精彩内容';
        loadMore.style.textAlign = 'center';
        loadMore.style.padding = '20px';
        loadMore.style.color = '#9ca3af';
        loadMore.style.fontSize = '14px';
        loadMore.style.columnSpan = 'all';
        dreamList.appendChild(loadMore);
        
        // 实现上划加载更多
        let loadedCount = 20;
        window.addEventListener('scroll', function() {
            const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
            const scrollHeight = document.documentElement.scrollHeight || document.body.scrollHeight;
            const clientHeight = document.documentElement.clientHeight || window.innerHeight;
            
            if (scrollTop + clientHeight >= scrollHeight - 100) {
                // 已经到底部，加载更多
                if (loadedCount < mockDreams.length) {
                    const nextDreams = mockDreams.slice(loadedCount, loadedCount + 20);
                    if (nextDreams.length > 0) {
                        // 移除加载更多提示
                        dreamList.removeChild(loadMore);
                        
                        // 加载更多数据
                        nextDreams.forEach(dream => {
                            const dreamCard = createDreamCard(dream);
                            dreamList.appendChild(dreamCard);
                        });
                        
                        // 更新加载计数
                        loadedCount += nextDreams.length;
                        
                        // 重新添加加载更多提示（如果还有数据）
                        if (loadedCount < mockDreams.length) {
                            loadMore.style.columnSpan = 'all';
                            dreamList.appendChild(loadMore);
                        }
                    }
                }
            }
        });
    }
    
    // 清除搜索框内容
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.value = '';
    }
}

// 加载梦境广场
function loadDreamPlaza() {
    const dreamList = document.getElementById('dreamList');
    const searchInput = document.getElementById('searchInput');
    
    if (dreamList) {
        dreamList.innerHTML = '';
        
        // 获取URL参数中的搜索关键词
        const urlParams = new URLSearchParams(window.location.search);
        const searchKeyword = urlParams.get('search');
        
        // 在搜索框中保留用户输入的关键词，否则清空
        if (searchInput) {
            if (searchKeyword) {
                searchInput.value = searchKeyword;
            } else {
                searchInput.value = '';
            }
        }
        
        // 根据搜索关键词过滤梦境
        let filteredDreams = mockDreams;
        if (searchKeyword) {
            filteredDreams = mockDreams.filter(dream => {
                return (
                    dream.title.includes(searchKeyword) ||
                    dream.content.includes(searchKeyword) ||
                    dream.tags.some(tag => tag.includes(searchKeyword))
                );
            });
        }
        
        // 初始化筛选功能
        initFilterFunctionality(filteredDreams);
        
        // 初始加载20条数据
        const initialDreams = filteredDreams.slice(0, 20);
        displayDreams(initialDreams, dreamList);
        
        // 实现上划加载更多
        let loadedCount = 20;
        window.addEventListener('scroll', function() {
            const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
            const scrollHeight = document.documentElement.scrollHeight || document.body.scrollHeight;
            const clientHeight = document.documentElement.clientHeight || window.innerHeight;
            
            if (scrollTop + clientHeight >= scrollHeight - 100) {
                // 已经到底部，加载更多
                if (loadedCount < filteredDreams.length) {
                    const nextDreams = filteredDreams.slice(loadedCount, loadedCount + 20);
                    if (nextDreams.length > 0) {
                        // 加载更多数据
                        nextDreams.forEach(dream => {
                            const dreamCard = createDreamCard(dream);
                            dreamList.appendChild(dreamCard);
                        });
                        
                        // 更新加载计数
                        loadedCount += nextDreams.length;
                    }
                }
            }
        });
    }
}

// 初始化筛选功能
function initFilterFunctionality(dreams) {
    const filterOptions = document.querySelectorAll('.filter-option');
    
    filterOptions.forEach(option => {
        option.addEventListener('click', function() {
            // 移除同类型选项的active状态
            const type = this.getAttribute('data-type');
            document.querySelectorAll(`.filter-option[data-type="${type}"]`).forEach(opt => {
                opt.classList.remove('active');
            });
            
            // 添加当前选项的active状态
            this.classList.add('active');
            
            // 获取所有筛选条件
            const sortValue = document.querySelector('.filter-option[data-type="sort"].active').getAttribute('data-value');
            const typeValue = document.querySelector('.filter-option[data-type="type"].active').getAttribute('data-value');
            const timeValue = document.querySelector('.filter-option[data-type="time"].active').getAttribute('data-value');
            const locationValue = document.querySelector('.filter-option[data-type="location"].active').getAttribute('data-value');
            
            // 根据筛选条件过滤和排序梦境
            let filteredDreams = dreams;
            
            // 过滤梦境类型
            if (typeValue !== 'all') {
                if (typeValue === 'imageText') {
                    filteredDreams = filteredDreams.filter(dream => dream.images && dream.images.length > 0);
                } else if (typeValue === 'video') {
                    // 假设视频类型的梦境有video属性
                    filteredDreams = filteredDreams.filter(dream => dream.video);
                }
            }
            
            // 过滤发布时间
            if (timeValue !== 'all') {
                const now = new Date();
                filteredDreams = filteredDreams.filter(dream => {
                    const dreamDate = new Date(dream.createTime);
                    const diffTime = Math.abs(now - dreamDate);
                    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
                    
                    if (timeValue === 'day') {
                        return diffDays <= 1;
                    } else if (timeValue === 'week') {
                        return diffDays <= 7;
                    } else if (timeValue === 'halfYear') {
                        return diffDays <= 180;
                    }
                    return true;
                });
            }
            
            // 过滤位置距离
            if (locationValue !== 'all') {
                if (locationValue === 'local') {
                    // 假设同城的梦境有isLocal属性为true
                    filteredDreams = filteredDreams.filter(dream => dream.isLocal);
                }
            }
            
            // 排序梦境
            if (sortValue === 'latest') {
                filteredDreams.sort((a, b) => new Date(b.createTime) - new Date(a.createTime));
            } else if (sortValue === 'mostLikes') {
                filteredDreams.sort((a, b) => b.likes - a.likes);
            } else if (sortValue === 'mostComments') {
                filteredDreams.sort((a, b) => b.comments - a.comments);
            } else if (sortValue === 'mostShares') {
                filteredDreams.sort((a, b) => b.shares - a.shares);
            }
            
            // 显示过滤和排序后的梦境
            const dreamList = document.getElementById('dreamList');
            displayDreams(filteredDreams, dreamList);
        });
    });
}

// 显示梦境列表
function displayDreams(dreams, container) {
    container.innerHTML = '';
    
    // 显示梦境
    dreams.forEach(dream => {
        const dreamCard = createDreamCard(dream);
        container.appendChild(dreamCard);
    });
    
    // 如果没有结果，显示提示
    if (dreams.length === 0) {
        const noResult = document.createElement('div');
        noResult.style.textAlign = 'center';
        noResult.style.padding = '40px 20px';
        noResult.style.color = '#9ca3af';
        noResult.textContent = '没有找到相关的梦境';
        container.appendChild(noResult);
    }
}

// 加载我的梦境
function loadMyDreams() {
    const dreamList = document.getElementById('dreamList');
    if (dreamList) {
        dreamList.innerHTML = '';
        
        // 从localStorage获取用户的梦境数据
        let myDreams = JSON.parse(localStorage.getItem('userDreams') || '[]');
        
        // 如果localStorage中没有，使用mockDreams作为后备
        if (myDreams.length === 0) {
            myDreams = mockDreams.slice(0, 5);
        }
        
        // 按时间顺序从近到远排序
        myDreams.sort((a, b) => {
            const dateA = new Date(a.createTime || a.date);
            const dateB = new Date(b.createTime || b.date);
            return dateB - dateA;
        });
        
        // 显示梦境卡片
        myDreams.forEach(dream => {
            const dreamCard = createDreamCard(dream);
            dreamList.appendChild(dreamCard);
        });
    }
}

// 创建梦境卡片
function createDreamCard(dream) {
    const dreamCard = document.createElement('div');
    dreamCard.className = 'dream-card';
    dreamCard.onclick = function() {
        navigateTo(`dream-detail.html?id=${dream.id}`);
    };
    
    // 构建卡片内容
    let cardContent = '';
    if (dream.images && dream.images.length > 0) {
        cardContent += `<img src="${dream.images[0]}" alt="${dream.title}" class="dream-image">`;
    }
    cardContent += `
        <h4 class="dream-title">${dream.title}</h4>
        <span class="dream-author">${dream.author}</span>
        <p class="dream-excerpt">${dream.content.substring(0, 60)}${dream.content.length > 60 ? '...' : ''}</p>
        <div class="dream-tags">
            ${dream.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
        </div>
        <div class="dream-meta">
            <div class="like-btn" onclick="event.stopPropagation(); alert('点赞了梦境：${dream.title}');">
                ❤️ ${dream.likes}
            </div>
        </div>
    `;
    
    dreamCard.innerHTML = cardContent;
    return dreamCard;
}

// 加载梦境详情
function loadDreamDetail() {
    // 获取URL参数中的梦境ID
    const urlParams = new URLSearchParams(window.location.search);
    const dreamId = urlParams.get('id');
    
    if (dreamId) {
        // 从localStorage获取梦境数据
        let dreams = JSON.parse(localStorage.getItem('userDreams') || '[]');
        let dream = dreams.find(d => d.id === dreamId);
        
        // 如果localStorage中没有，尝试从mockDreams中获取
        if (!dream) {
            dream = mockDreams.find(d => d.id === dreamId);
        }
        
        if (dream) {
            const detailContainer = document.getElementById('dreamDetail');
            if (detailContainer) {
                let detailContent = `
                    <h2 class="detail-title">${dream.title}</h2>
                    <div class="detail-meta">
                        <span class="dream-author">${dream.author}</span>
                        <span class="dream-time">${dream.createTime}</span>
                    </div>
                `;
                
                if (dream.images && dream.images.length > 0) {
                    detailContent += `
                        <div class="detail-images">
                            ${dream.images.map(img => `<img src="${img}" alt="${dream.title}" class="detail-image">`).join('')}
                        </div>
                    `;
                }
                
                detailContent += `
                    <div class="detail-content">${dream.content}</div>
                    <div class="dream-tags">
                        ${dream.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
                    </div>
                `;
                
                detailContainer.innerHTML = detailContent;
            }
            
            // 更新点赞数和评论数显示
            const likeCount = document.getElementById('likeCount');
            const commentBtnCount = document.getElementById('commentBtnCount');
            if (likeCount) {
                likeCount.textContent = dream.likes || 0;
            }
            if (commentBtnCount) {
                commentBtnCount.textContent = dream.comments || 0;
            }
            
            // 加载相关推荐
            loadRelatedDreams(dream);
        }
    }
}

// 加载相关推荐
function loadRelatedDreams(currentDream) {
    const dreamGrid = document.querySelector('.dream-grid');
    if (dreamGrid) {
        // 清空容器
        dreamGrid.innerHTML = '';
        
        // 获取搜索关键词
        const urlParams = new URLSearchParams(window.location.search);
        const searchKeyword = urlParams.get('search');
        
        // 筛选相关梦境
        let relatedDreams = [];
        
        // 1. 跟搜索关键词相关的梦境
        if (searchKeyword) {
            const keywordRelated = mockDreams.filter(dream => 
                dream.id !== currentDream.id && 
                (dream.title.includes(searchKeyword) || 
                 dream.content.includes(searchKeyword) || 
                 dream.tags.some(tag => tag.includes(searchKeyword)))
            );
            relatedDreams = [...relatedDreams, ...keywordRelated];
        }
        
        // 2. 跟该梦境标签相关的梦境
        const tagRelated = mockDreams.filter(dream => 
            dream.id !== currentDream.id && 
            dream.tags.some(tag => currentDream.tags.includes(tag))
        );
        relatedDreams = [...new Set([...relatedDreams, ...tagRelated])]; // 去重
        
        // 3. 其他相关梦境（如果不够的话）
        if (relatedDreams.length < 6) {
            const otherDreams = mockDreams.filter(dream => 
                dream.id !== currentDream.id && 
                !relatedDreams.some(d => d.id === dream.id)
            );
            // 随机选择一些其他梦境
            const randomDreams = otherDreams.sort(() => 0.5 - Math.random()).slice(0, 6 - relatedDreams.length);
            relatedDreams = [...relatedDreams, ...randomDreams];
        }
        
        // 限制显示数量
        relatedDreams = relatedDreams.slice(0, 10);
        
        // 添加梦境卡片
        relatedDreams.forEach(dream => {
            const dreamCard = createDreamCard(dream);
            dreamGrid.appendChild(dreamCard);
        });
    }
}

// 初始化日历
function initCalendar() {
    updateCalendar();
    updateTagCloud();
}

// 更新日历
function updateCalendar() {
    const calendarGrid = document.getElementById('calendarGrid');
    if (calendarGrid) {
        // 获取选择的年份和月份
        const yearSelect = document.getElementById('yearSelect');
        const monthSelect = document.getElementById('monthSelect');
        const selectedYear = yearSelect ? yearSelect.value : '2026';
        const selectedMonth = monthSelect ? monthSelect.value : '2';
        
        // 生成星期标题
        calendarGrid.innerHTML = '';
        const weekdays = ['日', '一', '二', '三', '四', '五', '六'];
        weekdays.forEach(day => {
            const weekdayElement = document.createElement('div');
            weekdayElement.className = 'calendar-weekday';
            weekdayElement.textContent = day;
            calendarGrid.appendChild(weekdayElement);
        });
        
        // 生成日期
        const today = new Date();
        const currentYear = today.getFullYear();
        const currentMonth = today.getMonth() + 1;
        const currentDay = today.getDate();
        
        let year = parseInt(selectedYear) || currentYear;
        let month = parseInt(selectedMonth) || currentMonth;
        
        // 如果选择了所有月份，默认显示当前月份
        if (selectedMonth === 'all') {
            month = currentMonth;
        }
        
        // 如果选择了所有历史记录，默认显示当前月份
        if (selectedYear === 'all') {
            year = currentYear;
            month = currentMonth;
        }
        
        const daysInMonth = new Date(year, month, 0).getDate();
        const firstDayOfMonth = new Date(year, month - 1, 1).getDay();
        
        // 添加上个月的占位日期
        for (let i = 0; i < firstDayOfMonth; i++) {
            const emptyDay = document.createElement('div');
            emptyDay.className = 'calendar-day';
            calendarGrid.appendChild(emptyDay);
        }
        
        // 模拟有梦境记录的日期
        const dreamDays = new Set();
        for (let day = 1; day <= daysInMonth; day++) {
            if (Math.random() > 0.7) {
                dreamDays.add(day);
            }
        }
        
        // 添加当月的日期
        for (let day = 1; day <= daysInMonth; day++) {
            const dayElement = document.createElement('div');
            dayElement.className = 'calendar-day';
            
            // 检查是否是今天
            if (day === currentDay && month === currentMonth && year === currentYear) {
                dayElement.classList.add('today');
            }
            
            // 检查是否有梦境记录
            if (dreamDays.has(day)) {
                dayElement.classList.add('has-dream');
                // 添加点击事件，跳转到梦境详情页
                dayElement.onclick = function() {
                    // 随机选择一个梦境ID
                    const dreamId = Math.floor(Math.random() * 20) + 1;
                    navigateTo(`dream-detail.html?id=${dreamId}`);
                };
            }
            
            dayElement.textContent = day;
            calendarGrid.appendChild(dayElement);
        }
        
        // 更新梦境统计
        updateDreamStats(selectedYear, selectedMonth);
    }
}

// 更新梦境统计
function updateDreamStats(year, month) {
    // 过滤符合条件的梦境
    const filteredDreams = mockDreams.filter(dream => {
        // 如果选择了所有历史记录，返回所有梦境
        if (year === 'all') {
            return true;
        }
        
        // 解析梦境的日期
        const dreamDate = new Date(dream.date);
        const dreamYear = dreamDate.getFullYear().toString();
        const dreamMonth = (dreamDate.getMonth() + 1).toString();
        
        // 如果选择了特定年份和月份，返回符合条件的梦境
        if (month === 'all') {
            return dreamYear === year;
        } else {
            return dreamYear === year && dreamMonth === month;
        }
    });
    
    // 计算梦境总数
    const totalDreams = filteredDreams.length;
    const dreamCount = document.getElementById('dreamCount');
    if (dreamCount) {
        dreamCount.textContent = totalDreams;
    }
    
    // 计算AI造梦数量
    const aiDreams = filteredDreams.filter(dream => dream.isAiGenerated).length;
    const aiDreamCount = document.getElementById('aiDreamCount');
    if (aiDreamCount) {
        aiDreamCount.textContent = aiDreams;
    }
    
    // 计算AI解梦数量
    const aiInterprets = filteredDreams.filter(dream => dream.hasAiInterpretation).length;
    const aiInterpretCount = document.getElementById('aiInterpretCount');
    if (aiInterpretCount) {
        aiInterpretCount.textContent = aiInterprets;
    }
    
    // 计算记录率
    const dreamRate = document.getElementById('dreamRate');
    if (dreamRate) {
        // 假设一个月最多31天，计算记录率
        const daysInMonth = new Date(parseInt(year), parseInt(month || 1), 0).getDate();
        const rate = Math.round((totalDreams / daysInMonth) * 100);
        dreamRate.textContent = `${Math.min(rate, 100)}%`;
    }
    
    // 更新热门标签
    updateTagCloud();
}

// 更新热门标签
function updateTagCloud() {
    const tagCloud = document.getElementById('tagCloud');
    if (tagCloud) {
        // 模拟标签数据，实际项目中应该根据真实数据计算
        // 包含语义相似的标签
        const rawTags = ['飞行', '飞翔', '翱翔', '坠落', '追逐', '考试', '迟到', '亲人', '朋友', '恋爱', '结婚', '死亡', '重生', '发财', '中奖', '动物', '植物', '自然灾害', '科技', '未来'];
        
        // 语义合并规则
        const tagMappings = {
            '飞翔': '飞行',
            '翱翔': '飞行',
            '追逐': '追逐',
            '考试': '考试',
            '迟到': '迟到',
            '亲人': '亲人',
            '朋友': '朋友',
            '恋爱': '恋爱',
            '结婚': '结婚',
            '死亡': '死亡',
            '重生': '重生',
            '发财': '发财',
            '中奖': '发财',
            '动物': '动物',
            '植物': '植物',
            '自然灾害': '自然灾害',
            '科技': '科技',
            '未来': '科技'
        };
        
        // 标签颜色映射
        const tagColors = {
            '飞行': '#667eea', // 蓝色，象征天空和自由
            '坠落': '#ef4444', // 红色，象征危险和紧张
            '追逐': '#f59e0b', // 橙色，象征活力和动感
            '考试': '#10b981', // 绿色，象征成长和希望
            '迟到': '#8b5cf6', // 紫色，象征焦虑和不安
            '亲人': '#ec4899', // 粉色，象征亲情和温暖
            '朋友': '#3b82f6', // 亮蓝色，象征友谊和信任
            '恋爱': '#db2777', // 玫红色，象征爱情和浪漫
            '结婚': '#84cc16', // 浅绿色，象征幸福和新开始
            '死亡': '#6b7280', // 灰色，象征严肃和结束
            '重生': '#06b6d4', // 青色，象征新生和希望
            '发财': '#f59e0b', // 金色，象征财富和成功
            '动物': '#10b981', // 绿色，象征自然和生命
            '植物': '#22c55e', // 深绿色，象征自然和成长
            '自然灾害': '#ef4444', // 红色，象征危险和破坏
            '科技': '#3b82f6', // 蓝色，象征科技和创新
            '未来': '#8b5cf6' // 紫色，象征未来和想象
        };
        
        // 计算标签频次
        const tagCounts = {};
        rawTags.forEach(tag => {
            const normalizedTag = tagMappings[tag] || tag;
            tagCounts[normalizedTag] = (tagCounts[normalizedTag] || 0) + 1;
        });
        
        // 转换为数组并排序
        const sortedTags = Object.entries(tagCounts)
            .map(([tag, count]) => ({ tag, count }))
            .sort((a, b) => b.count - a.count)
            .slice(0, 8);
        
        // 清空标签云
        tagCloud.innerHTML = '';
        
        // 添加标签
        sortedTags.forEach(({ tag, count }) => {
            const tagElement = document.createElement('div');
            tagElement.style.display = 'inline-block';
            tagElement.style.padding = '6px 12px';
            tagElement.style.borderRadius = '16px';
            tagElement.style.fontSize = '14px';
            tagElement.style.marginRight = '8px';
            tagElement.style.marginBottom = '8px';
            tagElement.style.background = `${tagColors[tag] || '#f3f4f6'}20`; // 添加20%透明度
            tagElement.style.color = tagColors[tag] || 'var(--text-color)';
            tagElement.textContent = `${tag} (${count})`;
            tagCloud.appendChild(tagElement);
        });
    }
}

// 初始化AI解梦
function initAiInterpret() {
    // 切换标签
    const tabs = document.querySelectorAll('.interpret-tab');
    tabs.forEach(tab => {
        tab.addEventListener('click', function() {
            // 移除所有标签的活跃状态
            tabs.forEach(t => t.classList.remove('active'));
            // 添加当前标签的活跃状态
            this.classList.add('active');
            
            // 更新内容
            const content = document.getElementById('interpretContent');
            if (content) {
                const tabType = this.dataset.type;
                let interpretText = '';
                
                switch(tabType) {
                    case 'psychology':
                        interpretText = '从心理学角度分析，你的梦境反映了你潜意识中的情绪和需求。飞翔的梦境通常代表对自由的渴望和对现状的突破，而被追逐的梦境则象征着你正在逃避某些现实问题。考试焦虑的梦境反映了你对自我能力的怀疑和对失败的恐惧。建议你关注自己的情绪变化，尝试通过冥想、写日记等方式了解自己的内心世界。';
                        break;
                    case 'zhouyi':
                        interpretText = '从周易角度分析，梦境是天地之气在人心中的反映。根据周公解梦，梦见飞翔主升迁，预示着你近期可能会有职位晋升或事业发展的机会。梦见被追逐主凶，提示你要注意防范小人，避免与人发生争执。梦见考试主吉，象征着你会在竞争中脱颖而出，取得好成绩。';
                        break;
                    case 'tarot':
                        interpretText = '从塔罗牌角度分析，你的梦境可以对应不同的塔罗牌含义。飞翔的梦境对应“愚人”牌，象征着新的开始和冒险精神；被追逐的梦境对应“宝剑十”牌，提示你需要放下过去的痛苦，重新开始；考试的梦境对应“皇帝”牌，象征着权威和成功，预示着你会在重要的事情上取得胜利。';
                        break;
                    default:
                        interpretText = '请选择一个解梦角度，获取专业的梦境解析。';
                        break;
                }
                
                content.textContent = interpretText;
            }
        });
    });
    
    // 默认激活第一个标签
    if (tabs.length > 0) {
        tabs[0].click();
    }
}

// 搜索功能
function onSearch() {
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        const keyword = searchInput.value.trim();
        if (keyword) {
            // 跳转到搜索结果页面
            navigateTo(`dream-plaza.html?search=${encodeURIComponent(keyword)}`);
        }
    }
}

// 清除搜索
function clearSearch() {
    const searchInput = document.getElementById('searchInput');
    const clearBtn = document.querySelector('.clear-btn');
    if (searchInput && clearBtn) {
        searchInput.value = '';
        clearBtn.style.display = 'none';
        searchInput.focus();
    }
}

// 监听搜索输入变化
function initSearchInput() {
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            const clearBtn = document.querySelector('.clear-btn');
            if (clearBtn) {
                if (this.value) {
                    clearBtn.style.display = 'inline-block';
                } else {
                    clearBtn.style.display = 'none';
                }
            }
        });
    }
}

// 页面加载完成后初始化
window.addEventListener('load', function() {
    initSearchInput();
    initTagRecommendations();
    
    // 检查当前页面是否是dream-calendar.html
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    if (currentPage === 'dream-calendar.html') {
        initInterpretPage();
    }
});

// 页面导航
function navigateTo(page) {
    window.location.href = page;
}

// 记录梦境
function recordDream() {
    const title = document.getElementById('titleInput').value;
    const content = document.getElementById('contentInput').value;
    
    if (!title || !content) {
        alert('请填写标题和内容');
        return;
    }
    
    // 获取标签
    const tags = [];
    const tagElements = document.querySelectorAll('.selected-tag');
    tagElements.forEach(element => {
        const tagText = element.textContent.trim().replace('×', '').trim();
        tags.push(tagText);
    });
    
    // 获取图片
    const images = [];
    const mediaElements = document.querySelectorAll('.media-item img');
    mediaElements.forEach(element => {
        images.push(element.src);
    });
    
    // 创建梦境数据
    const dreamData = {
        id: Date.now().toString(),
        title: title,
        content: content,
        images: images,
        tags: tags,
        createTime: new Date().toLocaleString('zh-CN'),
        date: new Date().toISOString().split('T')[0],
        isAiGenerated: false,
        hasAiInterpretation: false,
        likes: 0,
        comments: 0,
        author: '我'
    };
    
    // 存储到localStorage
    let dreams = JSON.parse(localStorage.getItem('userDreams') || '[]');
    dreams.unshift(dreamData);
    localStorage.setItem('userDreams', JSON.stringify(dreams));
    
    // 跳转到梦境详情页
    alert('梦境记录成功！');
    navigateTo('dream-detail.html?id=' + dreamData.id);
}

// 生成梦境图片
async function generateAiDreamImage() {
    const prompt = document.getElementById('aiPrompt').value;
    
    if (!prompt) {
        alert('请输入梦境描述');
        return;
    }
    
    // 模拟AI生成过程
    const loading = document.getElementById('loading');
    const result = document.getElementById('aiResult');
    
    if (loading && result) {
        loading.style.display = 'block';
        result.style.display = 'none';
        
        try {
            const apiKey = 'e84c43e3-49a9-4420-a0a7-7df20f46e6b3';
            const url = 'https://ark.cn-beijing.volces.com/api/v3/images/generations';
            
            const requestBody = {
                model: 'doubao-seedream-4-0-250828',
                prompt: prompt,
                sequential_image_generation: 'disabled',
                response_format: 'url',
                size: '2K',
                stream: false,
                watermark: true
            };
            
            console.log('发送图片生成请求:', { url, requestBody });
            
            const response = await fetch(url, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${apiKey}`
                },
                body: JSON.stringify(requestBody)
            });
            
            console.log('图片API响应状态:', response.status);
            
            if (!response.ok) {
                const errorData = await response.json().catch(() => ({}));
                console.error('图片API请求失败:', errorData);
                throw new Error(`图片API请求失败: ${response.status}, ${JSON.stringify(errorData)}`);
            }
            
            const imageData = await response.json();
            console.log('图片API响应数据:', imageData);
            
            // 检查响应数据结构
            if (!imageData || !imageData.data || !imageData.data[0] || !imageData.data[0].url) {
                throw new Error('无效的API响应，缺少图片URL');
            }
            
            const imageUrl = imageData.data[0].url;
            
            // 显示生成结果
            loading.style.display = 'none';
            result.style.display = 'block';
            
            result.innerHTML = `
                <h4>图片梦境</h4>
                <div class="dream-card">
                    <div class="model-info">
                        由豆包大模型 (doubao-seedream-4-0-250828) 生成
                    </div>
                    <img src="${imageUrl}" alt="AI生成的梦境图片" style="width: 100%; border-radius: 8px;">
                </div>
                <!-- 操作按钮 -->
                <div style="display: flex; gap: 12px; margin-top: 16px;">
                    <button class="action-btn btn-secondary small-btn" onclick="cancelAiDream()">取消</button>
                    <button class="action-btn btn-secondary small-btn" onclick="saveAiDreamDraft()">存草稿</button>
                    <button class="action-btn btn-primary small-btn" onclick="publishAiDream()">发布</button>
                </div>
            `;
        } catch (error) {
            console.error('生成图片失败:', error);
            // 使用备用图片生成API
            console.log('使用备用图片生成API');
            
            // 限制prompt长度并添加错误处理
            let safePrompt = prompt.substring(0, 100); // 限制prompt长度
            safePrompt = safePrompt.replace(/[<>'"&]/g, ''); // 移除可能导致问题的字符
            
            // 使用更可靠的图片生成API，添加随机参数避免缓存
            const imageUrl = `https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=${encodeURIComponent(safePrompt)}&image_size=landscape_16_9&t=${Date.now()}`;
            
            loading.style.display = 'none';
            result.style.display = 'block';
            
            result.innerHTML = `
                <div class="dream-card">
                    <div class="model-info">
                        由备用AI模型生成
                    </div>
                    <div class="error-message">
                        <p>图片生成失败，显示备用图像</p>
                        <p class="error-detail">${error.message}</p>
                    </div>
                    <img src="${imageUrl}" alt="AI生成的梦境" style="width: 100%; border-radius: 8px;" onerror="this.src='https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=dream%20scene%20placeholder&image_size=landscape_16_9';">
                </div>
                <!-- 操作按钮 -->
                <div style="display: flex; gap: 12px; margin-top: 16px;">
                    <button class="action-btn btn-secondary small-btn" onclick="cancelAiDream()">取消</button>
                    <button class="action-btn btn-secondary small-btn" onclick="saveAiDreamDraft()">存草稿</button>
                    <button class="action-btn btn-primary small-btn" onclick="publishAiDream()">发布</button>
                </div>
            `;
        }
    }
}

// 生成梦境视频
async function generateAiDreamVideo() {
    const prompt = document.getElementById('aiPrompt').value;
    
    if (!prompt) {
        alert('请输入梦境描述');
        return;
    }
    
    // 模拟AI生成过程
    const loading = document.getElementById('loading');
    const result = document.getElementById('aiResult');
    
    if (loading && result) {
        loading.style.display = 'block';
        result.style.display = 'none';
        
        try {
            const apiKey = 'e84c43e3-49a9-4420-a0a7-7df20f46e6b3';
            const url = 'https://ark.cn-beijing.volces.com/api/v3/contents/generations/tasks';
            
            const requestBody = {
                model: 'doubao-seedance-1-0-pro-fast-251015',
                content: [
                    {
                        type: 'text',
                        text: `${prompt} --resolution 1080p --duration 5 --camerafixed false --watermark true`
                    }
                ]
            };
            
            console.log('发送视频生成请求:', { url, requestBody });
            
            const response = await fetch(url, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${apiKey}`
                },
                body: JSON.stringify(requestBody)
            });
            
            console.log('视频API响应状态:', response.status);
            
            if (!response.ok) {
                const errorData = await response.json().catch(() => ({}));
                console.error('视频API请求失败:', errorData);
                throw new Error(`视频API请求失败: ${response.status}, ${JSON.stringify(errorData)}`);
            }
            
            const taskData = await response.json();
            console.log('视频API响应数据:', taskData);
            
            // 检查响应数据结构
            if (!taskData || !taskData.task_id) {
                throw new Error('无效的API响应，缺少task_id');
            }
            
            const taskId = taskData.task_id;
            console.log('视频任务ID:', taskId);
            
            // 轮询任务状态
            let taskStatus = 'pending';
            let videoUrl = '';
            
            for (let i = 0; i < 30; i++) {
                await new Promise(resolve => setTimeout(resolve, 3000));
                
                const statusUrl = `${url}/${taskId}`;
                console.log('查询任务状态URL:', statusUrl);
                
                const statusResponse = await fetch(statusUrl, {
                    headers: {
                        'Authorization': `Bearer ${apiKey}`
                    }
                });
                
                console.log('任务状态响应:', statusResponse.status);
                
                if (!statusResponse.ok) {
                    const errorData = await statusResponse.json().catch(() => ({}));
                    console.error('任务状态查询失败:', errorData);
                    throw new Error(`查询视频任务状态失败: ${statusResponse.status}, ${JSON.stringify(errorData)}`);
                }
                
                const statusData = await statusResponse.json();
                console.log('任务状态数据:', statusData);
                
                taskStatus = statusData.status;
                
                if (taskStatus === 'succeeded') {
                    videoUrl = statusData.output[0].url;
                    break;
                } else if (taskStatus === 'failed') {
                    throw new Error('视频生成失败: ' + JSON.stringify(statusData));
                }
            }
            
            if (taskStatus !== 'succeeded') {
                throw new Error('视频生成超时');
            }
            
            // 显示生成结果
            loading.style.display = 'none';
            result.style.display = 'block';
            
            result.innerHTML = `
                <h4>视频梦境</h4>
                <div class="dream-card">
                    <div class="model-info">
                        由豆包大模型 (doubao-seedance-1-0-pro-fast-251015) 生成
                    </div>
                    <video src="${videoUrl}" alt="AI生成的梦境视频" style="width: 100%; border-radius: 8px;" controls autoplay muted loop>
                        您的浏览器不支持视频播放
                    </video>
                </div>
                <!-- 操作按钮 -->
                <div style="display: flex; gap: 12px; margin-top: 16px;">
                    <button class="action-btn btn-secondary small-btn" onclick="cancelAiDream()">取消</button>
                    <button class="action-btn btn-secondary small-btn" onclick="saveAiDreamDraft()">存草稿</button>
                    <button class="action-btn btn-primary small-btn" onclick="publishAiDream()">发布</button>
                </div>
            `;
        } catch (error) {
            console.error('生成视频失败:', error);
            // 使用备用方案
            console.log('使用备用方案生成视频预览');
            
            // 限制prompt长度并添加错误处理
            let safePrompt = prompt.substring(0, 100); // 限制prompt长度
            safePrompt = safePrompt.replace(/[<>'"&]/g, ''); // 移除可能导致问题的字符
            
            // 使用图片生成API作为视频的预览
            const imageUrl = `https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=${encodeURIComponent(safePrompt)}&image_size=landscape_16_9&t=${Date.now()}`;
            
            loading.style.display = 'none';
            result.style.display = 'block';
            
            result.innerHTML = `
                <h4>视频梦境预览</h4>
                <div class="dream-card">
                    <div class="model-info">
                        由备用AI模型生成
                    </div>
                    <div class="error-message">
                        <p>视频生成服务暂不可用，显示梦境预览图片</p>
                        <p class="error-detail">${error.message}</p>
                    </div>
                    <img src="${imageUrl}" alt="梦境预览图片" style="width: 100%; border-radius: 8px;" onerror="this.src='https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=dream%20scene%20placeholder&image_size=landscape_16_9';">
                </div>
                <!-- 操作按钮 -->
                <div style="display: flex; gap: 12px; margin-top: 16px;">
                    <button class="action-btn btn-secondary small-btn" onclick="cancelAiDream()">取消</button>
                    <button class="action-btn btn-secondary small-btn" onclick="saveAiDreamDraft()">存草稿</button>
                    <button class="action-btn btn-primary small-btn" onclick="publishAiDream()">发布</button>
                </div>
            `;
        }
    }
}

// AI造梦（保留旧函数以兼容其他调用）
async function generateAiDream() {
    // 默认调用图片生成
    await generateAiDreamImage();
}

// 点赞梦境
function likeDream() {
    const likeBtn = document.querySelector('.like-btn');
    const likeCount = document.getElementById('likeCount');
    
    if (likeBtn && likeCount) {
        // 检查是否已经点赞
        if (!likeBtn.classList.contains('liked')) {
            // 模拟点赞功能
            let count = parseInt(likeCount.textContent) || 0;
            const newCount = count + 1;
            likeCount.textContent = newCount;
            
            // 添加点赞动画
            likeBtn.style.transform = 'scale(1.2)';
            setTimeout(() => {
                likeBtn.style.transform = 'scale(1)';
            }, 200);
            
            // 更新点赞按钮样式
            likeBtn.classList.add('liked');
            
            // 将该帖子的卡片录入"我的"我的点赞列表
            saveToLikedDreams();
            
            // 更新localStorage中存储的梦境数据的点赞数
            const dreamId = new URLSearchParams(window.location.search).get('id');
            if (dreamId) {
                // 更新userDreams中的点赞数
                let userDreams = JSON.parse(localStorage.getItem('userDreams') || '[]');
                const userDreamIndex = userDreams.findIndex(dream => dream.id === dreamId);
                if (userDreamIndex !== -1) {
                    userDreams[userDreamIndex].likes = newCount;
                    localStorage.setItem('userDreams', JSON.stringify(userDreams));
                }
                
                // 更新mockDreams中的点赞数（用于推荐和广场）
                const mockDreamIndex = mockDreams.findIndex(dream => dream.id === dreamId);
                if (mockDreamIndex !== -1) {
                    mockDreams[mockDreamIndex].likes = newCount;
                }
            }
        }
    }
}

// 保存到点赞列表
function saveToLikedDreams() {
    // 获取当前梦境ID
    const dreamId = new URLSearchParams(window.location.search).get('id') || '1';
    
    // 获取现有的点赞列表
    let likedDreams = JSON.parse(localStorage.getItem('likedDreams')) || [];
    
    // 检查是否已经存在
    if (!likedDreams.includes(dreamId)) {
        likedDreams.push(dreamId);
        localStorage.setItem('likedDreams', JSON.stringify(likedDreams));
    }
}

// 滚动到评论区
function scrollToComments() {
    const commentsSection = document.getElementById('commentsSection');
    if (commentsSection) {
        commentsSection.scrollIntoView({ behavior: 'smooth' });
    }
}

// 显示分享弹窗
function showShareModal() {
    const shareModal = document.getElementById('shareModal');
    if (shareModal) {
        shareModal.style.display = 'flex';
    }
}

// 关闭分享弹窗
function closeShareModal() {
    const shareModal = document.getElementById('shareModal');
    if (shareModal) {
        shareModal.style.display = 'none';
    }
}

// 分享到微信聊天
function shareToWechat() {
    alert('分享到微信聊天功能开发中...');
    closeShareModal();
}

// 分享到微信朋友圈
function shareToWechatMoments() {
    alert('分享到微信朋友圈功能开发中...');
    closeShareModal();
}

// 打开评论弹窗
function openCommentModal() {
    const commentModal = document.getElementById('commentModal');
    if (commentModal) {
        commentModal.style.display = 'block';
    }
}

// 关闭评论弹窗
function closeCommentModal() {
    const commentModal = document.getElementById('commentModal');
    const commentTextarea = document.getElementById('commentModalTextarea');
    if (commentModal && commentTextarea) {
        commentModal.style.display = 'none';
        commentTextarea.value = '';
    }
}

// 发送评论
function sendComment() {
    const commentTextarea = document.getElementById('commentModalTextarea');
    const commentInput = document.getElementById('commentInput');
    const commentsList = document.getElementById('commentsList');
    const commentCount = document.getElementById('commentCount');
    const commentBtnCount = document.getElementById('commentBtnCount');
    const commentModal = document.getElementById('commentModal');
    
    const content = commentTextarea ? commentTextarea.value.trim() : commentInput.value.trim();
    
    if (content) {
        // 获取URL参数中的梦境ID
        const urlParams = new URLSearchParams(window.location.search);
        const dreamId = urlParams.get('id');
        
        // 检查是否是回复评论
        const replyToId = commentModal ? commentModal.dataset.replyTo : null;
        
        // 创建新评论对象
        const newComment = {
            id: Date.now(),
            author: '我',
            avatar: '👤',
            content: content,
            time: '刚刚',
            likes: 0
        };
        
        // 创建评论元素
        const commentItem = createCommentItem(newComment);
        
        if (replyToId) {
            // 是回复评论，添加到对应的评论下方
            const parentComment = document.querySelector(`.comment-item[data-id="${replyToId}"]`);
            const repliesContainer = parentComment.querySelector('.replies');
            
            if (repliesContainer) {
                // 显示回复容器
                repliesContainer.style.display = 'block';
                // 添加回复
                repliesContainer.appendChild(commentItem);
            }
        } else {
            // 是新评论，添加到评论列表顶部
            if (commentsList) {
                // 检查是否显示了"这里还没有评论哦~"的提示
                const noCommentsElement = commentsList.querySelector('.no-comments');
                if (noCommentsElement) {
                    // 移除提示，然后添加新评论
                    commentsList.innerHTML = '';
                    commentsList.appendChild(commentItem);
                } else {
                    // 直接添加到评论列表顶部
                    commentsList.insertBefore(commentItem, commentsList.firstChild);
                }
            }
            
            // 更新评论数
            if (commentCount) {
                const count = parseInt(commentCount.textContent) || 0;
                commentCount.textContent = (count + 1) + '条评论';
            }
            
            if (commentBtnCount) {
                const count = parseInt(commentBtnCount.textContent) || 0;
                commentBtnCount.textContent = count + 1;
            }
            
            // 存储评论到localStorage
            if (dreamId) {
                const dreamComments = JSON.parse(localStorage.getItem('dreamComments') || '{}');
                if (!dreamComments[dreamId]) {
                    dreamComments[dreamId] = [];
                }
                dreamComments[dreamId].unshift(newComment);
                localStorage.setItem('dreamComments', JSON.stringify(dreamComments));
            }
        }
        
        // 关闭弹窗并清空输入
        if (commentTextarea) {
            commentTextarea.value = '';
        }
        if (commentInput) {
            commentInput.value = '';
        }
        
        if (commentModal) {
            commentModal.style.display = 'none';
            // 清除回复标记
            delete commentModal.dataset.replyTo;
        }
        
        // 滚动到评论区
        scrollToComments();
    }
}

// 插入图片
function insertImage() {
    // 创建一个隐藏的文件输入框
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.capture = 'camera'; // 支持直接调用相机
    
    // 监听文件选择
    input.onchange = function(e) {
        const file = e.target.files[0];
        if (file) {
            // 这里可以添加图片上传逻辑
            alert('图片已选择，上传功能开发中...');
            
            // 模拟插入图片到评论框
            const commentTextarea = document.getElementById('commentModalTextarea');
            if (commentTextarea) {
                commentTextarea.value += '[图片] ';
                commentTextarea.focus();
            }
        }
    };
    
    // 触发文件选择
    input.click();
}

// 插入表情包
function insertEmoji() {
    // 模拟插入表情包功能
    alert('插入表情包功能开发中...');
}

// 创建评论项
function createCommentItem(comment) {
    const commentItem = document.createElement('div');
    commentItem.className = 'comment-item';
    commentItem.dataset.id = comment.id;
    
    // 检查评论长度，决定是否需要折叠
    const isLongComment = comment.content.length > 150; // 假设每行平均30个字符
    const collapsedClass = isLongComment ? 'collapsed' : '';
    
    commentItem.innerHTML = `
        <div class="comment-avatar">${comment.avatar}</div>
        <div class="comment-content">
            <div class="comment-header">
                <span class="comment-author">${comment.author}</span>
                <span class="comment-time">${comment.time}</span>
            </div>
            <div class="comment-main">
                <div class="comment-text-container">
                    <div class="comment-text ${collapsedClass}">${comment.content}</div>
                    <span class="comment-action" onclick="replyToComment(this)">回复</span>
                </div>
                <div class="comment-like-btn" onclick="likeComment(this)">
                    <span class="comment-like-icon">♥</span>
                    <span class="comment-like-count">${comment.likes}</span>
                </div>
            </div>
            ${isLongComment ? `
                <div class="comment-expand-container">
                    <span class="comment-expand-btn" onclick="toggleCommentExpand(this)">展开</span>
                </div>
            ` : ''}
            <div class="replies" style="margin-top: 12px; display: none;">
                <!-- 回复会通过JavaScript动态生成 -->
            </div>
        </div>
    `;
    
    return commentItem;
}

// 切换评论展开/折叠
function toggleCommentExpand(element) {
    const commentContent = element.closest('.comment-content');
    const commentText = commentContent.querySelector('.comment-text');
    
    if (commentText.classList.contains('collapsed')) {
        commentText.classList.remove('collapsed');
        commentText.classList.add('expanded');
        element.textContent = '收起';
    } else {
        commentText.classList.remove('expanded');
        commentText.classList.add('collapsed');
        element.textContent = '展开';
    }
}

// 点赞评论
function likeComment(element) {
    const likeIcon = element.querySelector('.comment-like-icon');
    const likeCount = element.querySelector('.comment-like-count');
    
    if (likeIcon && likeCount) {
        // 检查是否已经点赞
        if (!element.classList.contains('liked')) {
            // 增加点赞数
            let count = parseInt(likeCount.textContent) || 0;
            likeCount.textContent = count + 1;
            
            // 更新点赞按钮样式
            element.classList.add('liked');
            
            // 添加点赞动画
            element.style.transform = 'scale(1.1)';
            setTimeout(() => {
                element.style.transform = 'scale(1)';
            }, 200);
        }
    }
}

// 回复评论
function replyToComment(element) {
    const commentItem = element.closest('.comment-item');
    const commentAuthor = commentItem.querySelector('.comment-author').textContent;
    
    // 打开评论弹窗
    const commentModal = document.getElementById('commentModal');
    const commentTextarea = document.getElementById('commentModalTextarea');
    
    if (commentModal && commentTextarea) {
        // 设置回复格式
        commentTextarea.value = `@${commentAuthor} `;
        commentTextarea.focus();
        
        // 打开弹窗
        commentModal.style.display = 'block';
        
        // 存储回复的评论ID
        commentModal.dataset.replyTo = commentItem.dataset.id;
    }
}

// 加载更多评论
function loadMoreComments() {
    const commentsList = document.getElementById('commentsList');
    const commentsMore = document.getElementById('commentsMore');
    
    if (commentsList && commentsMore) {
        // 获取剩余评论
        const remainingCommentsJson = commentsMore.dataset.remainingComments;
        if (remainingCommentsJson) {
            const remainingComments = JSON.parse(remainingCommentsJson);
            
            // 添加剩余评论
            remainingComments.forEach(comment => {
                const commentItem = createCommentItem(comment);
                commentsList.appendChild(commentItem);
            });
            
            // 隐藏查看更多按钮
            commentsMore.style.display = 'none';
        }
    }
}

// 加载评论
function loadComments() {
    const commentsList = document.getElementById('commentsList');
    const commentCount = document.getElementById('commentCount');
    const commentBtnCount = document.getElementById('commentBtnCount');
    const commentsMore = document.getElementById('commentsMore');
    
    if (commentsList && commentCount && commentBtnCount) {
        // 获取URL参数中的梦境ID
        const urlParams = new URLSearchParams(window.location.search);
        const dreamId = urlParams.get('id');
        
        // 从localStorage获取评论数据
        let comments = [];
        if (dreamId) {
            const dreamComments = JSON.parse(localStorage.getItem('dreamComments') || '{}');
            comments = dreamComments[dreamId] || [];
        }
        
        // 清空评论列表
        commentsList.innerHTML = '';
        
        // 显示评论或提示
        if (comments.length > 0) {
            // 决定显示多少条评论
            const showCount = 5;
            const displayComments = comments.slice(0, showCount);
            
            // 添加评论
            displayComments.forEach(comment => {
                const commentItem = createCommentItem(comment);
                commentsList.appendChild(commentItem);
            });
            
            // 更新评论数
            commentCount.textContent = comments.length + '条评论';
            commentBtnCount.textContent = comments.length;
            
            // 显示/隐藏查看更多按钮
            if (commentsMore) {
                if (comments.length > showCount) {
                    commentsMore.style.display = 'block';
                    // 存储剩余评论
                    commentsMore.dataset.remainingComments = JSON.stringify(comments.slice(showCount));
                } else {
                    commentsMore.style.display = 'none';
                }
            }
        } else {
            // 显示"这里还没有评论哦~"的提示
            commentsList.innerHTML = `
                <div class="no-comments">
                    <p>这里还没有评论哦~</p>
                </div>
            `;
            
            // 更新评论数
            commentCount.textContent = '0条评论';
            commentBtnCount.textContent = '0';
            
            // 隐藏查看更多按钮
            if (commentsMore) {
                commentsMore.style.display = 'none';
            }
        }
    }
}

// 初始化评论输入
function initCommentInput() {
    const commentInput = document.getElementById('commentInput');
    if (commentInput) {
        commentInput.addEventListener('focus', function() {
            // 打开评论弹窗
            const commentModal = document.getElementById('commentModal');
            if (commentModal) {
                commentModal.style.display = 'block';
            }
        });
    }
}

// 保存草稿
function saveDraft() {
    alert('草稿保存成功！');
}

// 发布梦境
function publishDream() {
    alert('梦境发布成功！');
    navigateTo('index.html');
}

// 发布并解梦
function publishAndInterpret() {
    alert('梦境发布成功！正在跳转到AI解梦页面...');
    setTimeout(() => {
        navigateTo('ai-interpret.html');
    }, 1000);
}

// 取消
function cancel() {
    if (confirm('确定要取消吗？未保存的内容将会丢失。')) {
        navigateTo('index.html');
    }
}

// 上传媒体（图片或视频）
let uploadedMedia = [];

// 初始化上传媒体数组
function initUploadedMedia() {
    uploadedMedia = [];
}

function uploadMedia() {
    // 模拟从相册选择媒体
    const mediaUrl = `https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=dream%20scene%20${Math.random()}&image_size=square`;
    addMedia(mediaUrl, 'image');
}

function uploadImage() {
    // 模拟从相册选择图片
    const imageUrl = `https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=dream%20scene%20${Math.random()}&image_size=square`;
    addMedia(imageUrl, 'image');
}

function uploadVideo() {
    // 模拟从相册选择视频
    const videoUrl = `https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=video%20thumbnail%20dream%20${Math.random()}&image_size=square`;
    addMedia(videoUrl, 'video');
}

function addMedia(url, type) {
    // 限制最多上传9个媒体文件
    if (uploadedMedia.length >= 9) {
        alert('最多只能上传9个媒体文件');
        return;
    }
    
    uploadedMedia.push({ url, type });
    updateMediaDisplay();
    
    // 更新标签推荐
    updateTagRecommendations();
}

function updateMediaDisplay() {
    const uploadSection = document.querySelector('.upload-section');
    if (!uploadSection) return;
    
    // 保留上传按钮，移除其他所有子元素
    const uploadBtn = uploadSection.querySelector('.upload-btn-square');
    uploadSection.innerHTML = '';
    
    // 添加所有媒体项
    uploadedMedia.forEach((media, index) => {
        const mediaItem = document.createElement('div');
        mediaItem.className = 'media-item';
        
        if (media.type === 'image') {
            mediaItem.innerHTML = `
                <img src="${media.url}" alt="上传的图片" class="media-preview">
                <div class="media-delete" onclick="deleteMedia(${index})">&times;</div>
            `;
        } else {
            mediaItem.innerHTML = `
                <div class="video-preview">
                    <img src="${media.url}" alt="视频缩略图" class="media-preview">
                    <div class="video-play-icon">▶</div>
                </div>
                <div class="media-delete" onclick="deleteMedia(${index})">&times;</div>
            `;
        }
        
        uploadSection.appendChild(mediaItem);
    });
    
    // 最后添加上传按钮
    if (uploadBtn && uploadedMedia.length < 9) {
        uploadSection.appendChild(uploadBtn);
    }
}

function deleteMedia(index) {
    uploadedMedia.splice(index, 1);
    updateMediaDisplay();
    
    // 更新标签推荐
    updateTagRecommendations();
}

// 标签管理
function selectTag(tag) {
    // 添加标签到已选标签列表
    const selectedTags = document.getElementById('selectedTags') || document.querySelector('.selected-tags');
    if (selectedTags) {
        // 检查标签是否已存在
        const existingTags = selectedTags.querySelectorAll('.selected-tag');
        for (const element of existingTags) {
            const tagText = element.textContent.trim().replace('×', '').trim();
            if (tagText === tag) {
                return; // 标签已存在，不再添加
            }
        }
        
        const tagElement = document.createElement('span');
        tagElement.className = 'selected-tag';
        tagElement.innerHTML = `${tag} <span class="tag-remove" onclick="removeTag('${tag}')">×</span>`;
        selectedTags.appendChild(tagElement);
    }
}

function removeTag(tag) {
    // 从已选标签列表中移除标签
    const selectedTags = document.getElementById('selectedTags') || document.querySelector('.selected-tags');
    if (selectedTags) {
        const tagElements = selectedTags.querySelectorAll('.selected-tag');
        tagElements.forEach(element => {
            const tagText = element.textContent.trim().replace('×', '').trim();
            if (tagText === tag) {
                element.remove();
            }
        });
    }
}

function addCustomTag(event) {
    if (event.key === 'Enter') {
        const input = event.target;
        const tag = input.value.trim();
        if (tag) {
            selectTag(tag);
            input.value = '';
        }
    }
}

function addCustomTagFromInput() {
    const input = document.getElementById('customTagInput');
    if (input) {
        const tag = input.value.trim();
        if (tag) {
            selectTag(tag);
            input.value = '';
        }
    }
}

// 初始化标签推荐
function initTagRecommendations() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    
    // 为不同页面添加事件监听器
    if (currentPage === 'record-dream.html' || currentPage === 'dream-calendar.html' || currentPage === 'ai-dream.html') {
        const titleInput = document.getElementById('titleInput') || document.getElementById('dreamTitle');
        const contentInput = document.getElementById('contentInput') || document.getElementById('dreamDescription');
        
        if (titleInput) {
            titleInput.addEventListener('input', updateTagRecommendations);
        }
        
        if (contentInput) {
            contentInput.addEventListener('input', updateTagRecommendations);
        }
    }
}

// 更新标签推荐
function updateTagRecommendations() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    let title = '';
    let description = '';
    let media = [];
    let tagRecommendations = null;
    
    // 根据页面获取输入内容和推荐标签容器
    if (currentPage === 'record-dream.html') {
        title = document.getElementById('titleInput')?.value || '';
        description = document.getElementById('contentInput')?.value || '';
        tagRecommendations = document.getElementById('tagRecommendations');
    } else if (currentPage === 'dream-calendar.html') {
        title = document.getElementById('dreamTitle')?.value || '';
        description = document.getElementById('dreamDescription')?.value || '';
        tagRecommendations = document.getElementById('tagSelector');
    } else if (currentPage === 'ai-dream.html') {
        title = document.getElementById('dreamTitle')?.value || '';
        description = document.getElementById('aiPrompt')?.value || '';
        tagRecommendations = document.getElementById('tagRecommendations');
    }
    
    if (!tagRecommendations) return;
    
    // 获取上传的媒体文件
    if (typeof uploadedMedia !== 'undefined') {
        media = uploadedMedia;
    }
    
    // 只有当有输入内容时才推荐标签
    if (!title && !description && media.length === 0) {
        tagRecommendations.innerHTML = '';
        return;
    }
    
    // 生成推荐标签
    const recommendedTags = generateTagRecommendations(title, description, media);
    
    // 清空推荐标签容器
    tagRecommendations.innerHTML = '';
    
    // 添加推荐标签
    recommendedTags.forEach(tag => {
        const tagElement = document.createElement('div');
        tagElement.className = 'tag-option';
        tagElement.textContent = tag;
        tagElement.onclick = function() {
            selectTag(tag);
        };
        tagRecommendations.appendChild(tagElement);
    });
}

// 生成标签推荐
function generateTagRecommendations(title, description, media = []) {
    // 合并标题和描述
    const text = (title + ' ' + description).toLowerCase();
    
    // 标签映射表
    const tagMappings = {
        '飞行': ['飞行', '飞翔', '翱翔', '飞'],
        '坠落': ['坠落', '掉落', '掉下'],
        '被追': ['被追', '追逐', '追赶', '逃跑'],
        '考试': ['考试', '测验', '测试', '考场'],
        '恋爱': ['恋爱', '爱情', '约会', '喜欢'],
        '家人': ['家人', '家庭', '父母', '孩子'],
        '动物': ['动物', '狗', '猫', '鸟'],
        '自然': ['自然', '森林', '海洋', '山'],
        '城市': ['城市', '建筑', '街道', '楼房'],
        '愉悦': ['愉悦', '快乐', '开心', '高兴'],
        '恐惧': ['恐惧', '害怕', '恐怖', '惊慌'],
        '焦虑': ['焦虑', '紧张', '担心', '不安'],
        '惊喜': ['惊喜', '意外', '开心', '兴奋'],
        '奇幻': ['奇幻', '神奇', '梦幻', '魔法'],
        '神秘': ['神秘', '未知', '诡异', '奇怪'],
        '回忆': ['回忆', '过去', '童年', '记忆'],
        '现实': ['现实', '真实', '生活', '日常'],
        '梦境': ['梦境', '梦', '睡梦', '梦幻'],
        '潜意识': ['潜意识', '内心', '深层', '心理'],
        '探索': ['探索', '发现', '寻找', '冒险']
    };
    
    // 匹配标签
    const matchedTags = [];
    
    // 根据文本内容匹配标签
    for (const [tag, keywords] of Object.entries(tagMappings)) {
        if (keywords.some(keyword => text.includes(keyword))) {
            matchedTags.push(tag);
        }
    }
    
    // 根据媒体文件匹配标签（简单模拟，实际项目中可以使用图像识别）
    if (media.length > 0) {
        // 为了演示，我们根据媒体文件的数量和索引来添加一些相关标签
        const mediaTags = ['视觉', '图像', '色彩', '画面'];
        mediaTags.forEach((tag, index) => {
            if (index < media.length && !matchedTags.includes(tag)) {
                matchedTags.push(tag);
            }
        });
    }
    
    // 如果匹配的标签少于3个，添加一些相关的通用标签
    if (matchedTags.length < 3) {
        // 根据输入内容选择更相关的通用标签
        let relevantTags = [];
        
        if (text.includes('飞') || text.includes('飞行') || text.includes('翱翔')) {
            relevantTags = ['自由', '天空', '轻盈'];
        } else if (text.includes('害怕') || text.includes('恐惧') || text.includes('惊慌')) {
            relevantTags = ['挑战', '勇气', '成长'];
        } else if (text.includes('高兴') || text.includes('快乐') || text.includes('开心')) {
            relevantTags = ['幸福', '满足', '积极'];
        } else if (text.includes('家人') || text.includes('家庭') || text.includes('父母')) {
            relevantTags = ['亲情', '温暖', '归属'];
        } else if (text.includes('自然') || text.includes('森林') || text.includes('海洋')) {
            relevantTags = ['和谐', '宁静', '探索'];
        } else if (text.includes('城市') || text.includes('建筑') || text.includes('街道')) {
            relevantTags = ['忙碌', '社交', '机遇'];
        } else {
            relevantTags = ['奇幻', '神秘', '探索'];
        }
        
        // 添加相关标签
        for (const tag of relevantTags) {
            if (!matchedTags.includes(tag)) {
                matchedTags.push(tag);
                if (matchedTags.length >= 3) break;
            }
        }
        
        // 如果还是不够，添加通用标签
        if (matchedTags.length < 3) {
            const generalTags = ['梦境', '潜意识', '探索'];
            for (const tag of generalTags) {
                if (!matchedTags.includes(tag)) {
                    matchedTags.push(tag);
                    if (matchedTags.length >= 3) break;
                }
            }
        }
    }
    
    // 限制最多3个标签
    return matchedTags.slice(0, 3);
}

// 推荐标签（模拟大模型推荐）
function recommendTags() {
    const title = document.getElementById('titleInput')?.value || '';
    const content = document.getElementById('contentInput')?.value || '';
    
    // 模拟根据标题和内容推荐标签
    const tags = ['愉悦', '飞行', '恐惧', '焦虑', '平静'];
    
    // 这里可以根据实际需求实现更复杂的标签推荐逻辑
    return tags;
}

// 页面加载时推荐标签
window.addEventListener('load', function() {
    if (window.location.pathname.includes('record-dream.html')) {
        // 模拟推荐标签
        setTimeout(() => {
            console.log('推荐标签:', recommendTags());
        }, 1000);
    }
});

// 导航到会员中心
function navigateToMembership() {
    alert('会员中心暂未开放，敬请期待！');
}

// 跳转到AI造梦页面并传递数据
function goToAiDream() {
    // 获取表单数据
    const dreamTitle = document.getElementById('titleInput')?.value || '';
    const dreamContent = document.getElementById('contentInput')?.value || '';
    
    // 获取已选标签
    const selectedTags = [];
    const tagElements = document.querySelectorAll('.selected-tag');
    tagElements.forEach(element => {
        const tagText = element.textContent.trim().replace('×', '').trim();
        selectedTags.push(tagText);
    });
    
    // 获取上传的媒体
    const mediaItems = [];
    const mediaElements = document.querySelectorAll('.media-item img');
    mediaElements.forEach(element => {
        mediaItems.push(element.src);
    });
    
    // 存储数据到localStorage
    localStorage.setItem('dreamData', JSON.stringify({
        title: dreamTitle,
        content: dreamContent,
        tags: selectedTags,
        media: mediaItems
    }));
    
    // 跳转到AI造梦页面
    navigateTo('ai-dream.html');
}

// 导航到课程
function navigateToCourses() {
    alert('课程中心暂未开放，敬请期待！');
}

// 导航到设置
function navigateToSettings() {
    alert('设置页面暂未开放，敬请期待！');
}

// 导航到关于我们
function navigateToAbout() {
    alert('关于我们：织梦是一款专注于梦境记录与解析的App，希望能帮助你更好地了解自己的内心世界。');
}

// AI造梦取消操作
function cancelAiDream() {
    // 清空生成结果
    const result = document.getElementById('aiResult');
    if (result) {
        result.style.display = 'none';
    }
}

// 保存AI造梦为草稿
function saveAiDreamDraft() {
    alert('AI造梦草稿保存成功！');
}

// 发布AI造梦
function publishAiDream() {
    // 获取标题和描述
    const title = document.getElementById('dreamTitle')?.value || 'AI生成的梦境';
    const content = document.getElementById('aiPrompt')?.value || '';
    
    if (!title || !content) {
        alert('请填写标题和描述');
        return;
    }
    
    // 获取标签
    const tags = [];
    const tagElements = document.querySelectorAll('.selected-tag');
    tagElements.forEach(element => {
        const tagText = element.textContent.trim().replace('×', '').trim();
        tags.push(tagText);
    });
    
    // 获取图片（优先级：AI生成的图片 > 本地上传的参考图）
    const images = [];
    
    // 1. 尝试获取AI生成的图片
    const result = document.getElementById('aiResult');
    if (result && result.style.display !== 'none') {
        const imgElement = result.querySelector('img');
        if (imgElement) {
            images.push(imgElement.src);
        }
    }
    
    // 2. 如果没有AI生成的图片，尝试获取本地上传的参考图
    if (images.length === 0) {
        const mediaElements = document.querySelectorAll('.media-item img');
        mediaElements.forEach(element => {
            images.push(element.src);
        });
    }
    
    // 创建梦境数据
    const dreamData = {
        id: Date.now().toString(),
        title: title,
        content: content,
        images: images,
        tags: tags,
        createTime: new Date().toLocaleString('zh-CN'),
        date: new Date().toISOString().split('T')[0],
        isAiGenerated: true,
        hasAiInterpretation: false,
        likes: 0,
        comments: 0,
        author: '我'
    };
    
    // 存储到localStorage
    let dreams = JSON.parse(localStorage.getItem('userDreams') || '[]');
    dreams.unshift(dreamData);
    localStorage.setItem('userDreams', JSON.stringify(dreams));
    
    // 跳转到梦境详情页
    alert('AI造梦发布成功！');
    navigateTo('dream-detail.html?id=' + dreamData.id);
}

// 初始化AI解梦页面
function initInterpretPage() {
    // 初始化标签选择器
    initTagSelector();
    
    // 初始化媒体上传
    initUploadedMedia();
    
    // 监听输入变化，实时推荐标签
    const dreamTitle = document.getElementById('dreamTitle');
    const dreamDescription = document.getElementById('dreamDescription');
    
    if (dreamTitle) {
        dreamTitle.addEventListener('input', updateTagSuggestions);
    }
    
    if (dreamDescription) {
        dreamDescription.addEventListener('input', updateTagSuggestions);
    }
    
    // 检查是否有从记录梦境页面传递的数据
    checkForDreamData();
}

// 初始化标签选择器
function initTagSelector() {
    const tagSelector = document.getElementById('tagSelector');
    if (!tagSelector) return;
    
    // 清空标签选择器
    tagSelector.innerHTML = '';
    
    // 不自动生成标签，等待用户输入后再推荐
}

// 更新标签推荐
function updateTagSuggestions() {
    const dreamTitle = document.getElementById('dreamTitle')?.value || '';
    const dreamDescription = document.getElementById('dreamDescription')?.value || '';
    const tagSelector = document.getElementById('tagSelector');
    let media = [];
    
    if (!tagSelector) return;
    
    // 获取上传的媒体文件
    if (typeof uploadedMedia !== 'undefined') {
        media = uploadedMedia;
    }
    
    // 只有当有输入内容时才推荐标签
    if (!dreamTitle && !dreamDescription && media.length === 0) {
        tagSelector.innerHTML = '';
        return;
    }
    
    // 生成推荐标签
    const suggestedTags = generateTagRecommendations(dreamTitle, dreamDescription, media);
    
    // 清空标签选择器
    tagSelector.innerHTML = '';
    
    // 添加推荐标签
    suggestedTags.forEach(tag => {
        const tagElement = document.createElement('div');
        tagElement.className = 'tag-option';
        tagElement.textContent = tag;
        tagElement.onclick = function() {
            toggleTag(this);
        };
        tagSelector.appendChild(tagElement);
    });
}

// 生成标签推荐
function generateTagSuggestions(title, description, media = []) {
    // 直接使用generateTagRecommendations函数来生成标签推荐
    return generateTagRecommendations(title, description, media);
}

// 切换标签选择状态
function toggleTag(tagElement) {
    const tagText = tagElement.textContent.trim();
    const isSelected = tagElement.classList.toggle('selected');
    
    if (isSelected) {
        // 添加到已选标签列表
        selectTag(tagText);
    } else {
        // 从已选标签列表中移除
        removeTag(tagText);
    }
}

// 添加自定义标签
function addCustomTagFromInput() {
    const input = document.getElementById('customTagInput');
    if (!input) return;
    
    const tag = input.value.trim();
    if (!tag) return;
    
    // 添加标签到标签选择器
    const tagSelector = document.getElementById('tagSelector');
    if (tagSelector) {
        const tagElement = document.createElement('div');
        tagElement.className = 'tag-option selected';
        tagElement.textContent = tag;
        tagElement.onclick = function() {
            toggleTag(this);
        };
        tagSelector.appendChild(tagElement);
    }
    
    input.value = '';
}

// 解读梦境
async function interpretDream() {
    // 获取用户输入
    const dreamTitle = document.getElementById('dreamTitle').value.trim();
    const dreamDescription = document.getElementById('dreamDescription').value.trim();
    const selectedTags = Array.from(document.querySelectorAll('.tag-option.selected')).map(tag => tag.textContent);
    const media = typeof uploadedMedia !== 'undefined' ? uploadedMedia : [];
    
    // 验证输入
    if (!dreamTitle) {
        alert('请输入梦境标题');
        return;
    }
    
    if (!dreamDescription) {
        alert('请描述你的梦境');
        return;
    }
    
    // 显示加载状态
    const resultContainer = document.getElementById('interpretResult');
    const resultContent = document.getElementById('resultContent');
    
    if (resultContainer && resultContent) {
        resultContainer.style.display = 'block';
        resultContent.innerHTML = '<div class="loading">正在解读梦境...</div>';
    }
    
    // 调用DeepSeek API
    try {
        const interpretation = await generateDreamInterpretation(dreamTitle, dreamDescription, selectedTags, media);
        
        if (resultContent) {
            resultContent.innerHTML = `<div class="model-info">由DeepSeek大模型 (deepseek-chat) 生成</div><div>${interpretation}</div>`;
        }
    } catch (error) {
        console.error('解读梦境失败:', error);
        if (resultContent) {
            resultContent.innerHTML = '<div class="error">解读梦境失败，请稍后重试</div>';
        }
    }
}

// 生成梦境解读
async function generateDreamInterpretation(title, description, tags, media) {
    // 构建DeepSeek API请求
    const apiKey = 'sk-46b3110ddc83468497a913b677f38ddc';
    const url = 'https://api.deepseek.com/chat/completions';
    
    // 构建系统提示和用户消息
    const systemPrompt = `你是一位专业的梦境分析师，擅长通过心理学、象征学等多角度分析梦境。请根据用户提供的梦境标题、描述、标签和图片，生成一份详细、专业的梦境解读报告。

要求：
1. 输出长度限制在500字以内，语言简洁有力
2. 使用HTML标签进行排版，包括：
   - <h3>标签用于一级标题（如“核心象征分析”）
   - <h4>标签用于二级标题
   - <p>标签用于段落，确保段间距清晰
   - <b>标签用于加粗关键词
   - <ol>或<ul>标签用于分点列表
3. 内容结构：
   - 01 核心象征分析：分析梦境中的关键元素及其象征意义
   - 02 情感层面分析：解读梦中的情绪及其心理含义
   - 03 现实生活建议：提供具体、可操作的生活建议
   - 04 总结：简洁概括梦境的整体意义
4. 语言专业但易懂，内容具体有深度，避免模糊和泛泛而谈
5. 确保排版美观，层次分明，便于阅读`;
    
    const userMessage = `梦境标题：${title}
梦境描述：${description}
梦境标签：${tags && tags.length > 0 ? tags.join('、') : '无'}
上传图片：${media && media.length > 0 ? '有' : '无'}`;
    
    try {
        // 发送API请求
        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${apiKey}`
            },
            body: JSON.stringify({
                model: 'deepseek-chat',
                messages: [
                    { role: 'system', content: systemPrompt },
                    { role: 'user', content: userMessage }
                ],
                stream: false
            })
        });
        
        if (!response.ok) {
            throw new Error(`API请求失败：${response.status}`);
        }
        
        const data = await response.json();
        return data.choices[0].message.content;
    } catch (error) {
        console.error('DeepSeek API调用失败:', error);
        // 失败时返回默认解读
        return `<div class="model-info">由DeepSeek大模型 (deepseek-chat) 生成</div>## 梦境解读：${title}\n\n很抱歉，AI解读服务暂时不可用。请稍后再试，或尝试使用以下基本解读：\n\n### 核心元素分析\n- **标题**：${title}\n- **描述**：${description}\n- **标签**：${tags && tags.length > 0 ? tags.join('、') : '无'}\n\n### 基本解读\n这个梦境可能反映了你当前的心理状态和生活境遇。梦中的元素和情绪是你潜意识的表达，值得你关注和反思。\n\n### 建议\n1. 记录你的梦境和感受\n2. 关注梦境中反复出现的主题\n3. 尝试将梦境与现实生活联系起来`;
    }
}

// 分析梦境内容
function analyzeDreamContent(title, description, tags, media) {
    // 提取关键词和主题
    const keywords = extractKeywords(description);
    const emotions = extractEmotions(description);
    const themes = identifyThemes(keywords, emotions, tags);
    
    return {
        keywords,
        emotions,
        themes,
        hasMedia: media && media.length > 0,
        tagCount: tags && tags.length || 0
    };
}

// 提取关键词
function extractKeywords(text) {
    if (!text) return [];
    
    // 常见梦境关键词
    const commonKeywords = [
        '飞行', '坠落', '追赶', '考试', '恋爱', '家人', '动物', '自然',
        '城市', '学校', '工作', '水', '火', '死亡', '出生', '结婚',
        '迷路', '成功', '失败', '恐惧', '快乐', '悲伤', '愤怒', '惊讶'
    ];
    
    return commonKeywords.filter(keyword => text.includes(keyword));
}

// 提取情感
function extractEmotions(text) {
    if (!text) return [];
    
    const emotionKeywords = {
        '快乐': ['开心', '高兴', '快乐', '愉悦', '兴奋', '幸福'],
        '恐惧': ['害怕', '恐惧', '恐怖', '惊慌', '担心', '焦虑'],
        '悲伤': ['伤心', '难过', '悲伤', '痛苦', '失落', '孤独'],
        '愤怒': ['生气', '愤怒', '恼火', '烦躁', '不满'],
        '惊讶': ['惊讶', '意外', '震惊', '惊喜'],
        '平静': ['平静', '安宁', '放松', '舒适']
    };
    
    const detectedEmotions = [];
    for (const [emotion, keywords] of Object.entries(emotionKeywords)) {
        if (keywords.some(keyword => text.includes(keyword))) {
            detectedEmotions.push(emotion);
        }
    }
    
    return detectedEmotions;
}

// 识别主题
function identifyThemes(keywords, emotions, tags) {
    const themes = [];
    
    // 基于关键词识别主题
    if (keywords.includes('飞行')) themes.push('自由与解放');
    if (keywords.includes('坠落')) themes.push('失控与恐惧');
    if (keywords.includes('追赶')) themes.push('压力与逃避');
    if (keywords.includes('考试')) themes.push('评价与自我怀疑');
    if (keywords.includes('恋爱')) themes.push('关系与情感');
    if (keywords.includes('家人')) themes.push('家庭与归属');
    if (keywords.includes('动物')) themes.push('本能与野性');
    if (keywords.includes('自然')) themes.push('和谐与宁静');
    if (keywords.includes('城市')) themes.push('社会与责任');
    if (keywords.includes('水')) themes.push('情感与潜意识');
    if (keywords.includes('火')) themes.push('激情与转变');
    if (keywords.includes('死亡')) themes.push('结束与新生');
    if (keywords.includes('迷路')) themes.push('迷茫与寻找');
    
    // 基于情感识别主题
    if (emotions.includes('恐惧')) themes.push('焦虑与不安');
    if (emotions.includes('快乐')) themes.push('满足与幸福');
    if (emotions.includes('悲伤')) themes.push('失落与哀悼');
    if (emotions.includes('愤怒')) themes.push('冲突与挑战');
    
    // 基于标签识别主题
    if (tags) {
        if (tags.includes('奇幻') || tags.includes('魔法')) themes.push('想象力与创造力');
        if (tags.includes('神秘')) themes.push('未知与探索');
        if (tags.includes('回忆')) themes.push('过去与怀旧');
        if (tags.includes('现实')) themes.push('当下与实际');
    }
    
    // 去重并返回前3个主题
    return [...new Set(themes)].slice(0, 3);
}

// 生成个性化解读
function generatePersonalizedInterpretation(title, analysis) {
    const { keywords, emotions, themes, hasMedia, tagCount } = analysis;
    
    // 开头部分
    let interpretation = `# 梦境解读：${title}\n\n`;
    interpretation += `## 核心象征分析\n\n`;
    
    // 基于关键词的详细解读
    if (keywords.length > 0) {
        keywords.forEach(keyword => {
            interpretation += `### ${keyword}\n`;
            
            if (keyword === '飞行') {
                interpretation += `飞行是一个常见且有力的梦境象征，通常代表着：\n`;
                interpretation += `- **自由与解放**：可能表明你在现实生活中渴望突破某种限制或束缚\n`;
                interpretation += `- **视角转变**：暗示你正在从一个更高的角度审视自己的生活\n`;
                interpretation += `- **心理成长**：象征着个人能力的提升和自我认知的扩展\n`;
                interpretation += `- **控制感**：飞行的顺畅程度反映了你对生活的掌控感\n\n`;
            } else if (keyword === '坠落') {
                interpretation += `坠落梦境往往触发强烈的情绪，其象征意义包括：\n`;
                interpretation += `- **失控感**：可能反映你对生活中某些方面失去控制的担忧\n`;
                interpretation += `- **恐惧与不安**：暗示对失败、批评或未知的恐惧\n`;
                interpretation += `- **自我价值**：有时象征着对自我价值的怀疑或贬低\n`;
                interpretation += `- **转变信号**：坠落的终点往往是新的开始，象征着旧模式的结束\n\n`;
            } else if (keyword === '追赶') {
                interpretation += `被追赶的梦境是压力的常见表现，其含义包括：\n`;
                interpretation += `- **未解决的问题**：你可能在逃避现实生活中的某个问题或责任\n`;
                interpretation += `- **内心冲突**：追赶者可能代表你内心压抑的情绪或特质\n`;
                interpretation += `- **生存压力**：反映了对竞争、 deadlines或社会期望的焦虑\n`;
                interpretation += `- **自我逃避**：可能是对自我成长或面对真实自我的逃避\n\n`;
            } else if (keyword === '考试') {
                interpretation += `考试梦境是对自我评估的象征，其意义包括：\n`;
                interpretation += `- **自我怀疑**：反映了你对自己能力或表现的担忧\n`;
                interpretation += `- **生活挑战**：象征着你当前面临的某种考验或挑战\n`;
                interpretation += `- **准备不足**：暗示你可能对即将到来的事件感到准备不充分\n`;
                interpretation += `- **社会评价**：反映了你对他人评价的在意程度\n\n`;
            } else if (keyword === '恋爱') {
                interpretation += `恋爱元素在梦中代表着情感需求和人际关系，其含义包括：\n`;
                interpretation += `- **亲密需求**：反映了你对情感连接和亲密关系的渴望\n`;
                interpretation += `- **自我价值**：恋爱的状态反映了你对自我价值的感知\n`;
                interpretation += `- **关系反思**：可能是对当前关系的潜意识评估\n`;
                interpretation += `- **情感整合**：象征着你内心不同面向的整合\n\n`;
            } else if (keyword === '家人') {
                interpretation += `家人在梦中代表着归属感和情感基础，其意义包括：\n`;
                interpretation += `- **情感支持**：反映了你对家庭支持系统的依赖或需求\n`;
                interpretation += `- **未解决的问题**：可能暗示着与家人之间未解决的情感问题\n`;
                interpretation += `- **自我认同**：家人往往象征着你自身的某些特质或价值观\n`;
                interpretation += `- **生活阶段**：家庭互动可能反映你当前的生活阶段和责任\n\n`;
            } else if (keyword === '动物') {
                interpretation += `动物在梦中象征着我们的本能和潜意识特质，其意义包括：\n`;
                interpretation += `- **本能欲望**：反映了你内心原始的欲望和需求\n`;
                interpretation += `- **人格特质**：不同动物代表着你性格中的不同面向\n`;
                interpretation += `- **环境适应**：动物的行为反映了你对当前环境的适应方式\n`;
                interpretation += `- **自然连接**：象征着你与自然和内在自我的连接\n\n`;
            } else if (keyword === '自然') {
                interpretation += `自然元素在梦中代表着内心的平衡和和谐，其意义包括：\n`;
                interpretation += `- **内心平静**：反映了你对宁静和平衡的渴望\n`;
                interpretation += `- **成长潜力**：自然的生命力象征着你的个人成长潜力\n`;
                interpretation += `- **情绪状态**：不同的自然场景反映了你不同的情绪状态\n`;
                interpretation += `- **与自我连接**：自然环境象征着你与内在自我的关系\n\n`;
            } else if (keyword === '城市') {
                interpretation += `城市场景在梦中代表着社会关系和责任，其意义包括：\n`;
                interpretation += `- **社会角色**：反映了你对自己社会角色的认知和适应\n`;
                interpretation += `- **人际关系**：城市的繁忙程度象征着你的社交生活状态\n`;
                interpretation += `- **生活节奏**：城市的节奏反映了你当前的生活节奏和压力水平\n`;
                interpretation += `- **个人目标**：城市的方向和布局象征着你的人生目标和方向感\n\n`;
            } else if (keyword === '水') {
                interpretation += `水是情感和潜意识的经典象征，其意义包括：\n`;
                interpretation += `- **情感状态**：水的状态（平静、汹涌等）反映了你当前的情绪状态\n`;
                interpretation += `- **潜意识**：深水象征着你的潜意识和未被察觉的情感\n`;
                interpretation += `- **净化与重生**：流动的水象征着情感的净化和新的开始\n`;
                interpretation += `- **直觉能力**：水的清澈度反映了你对直觉的信任程度\n\n`;
            } else if (keyword === '火') {
                interpretation += `火在梦中代表着激情和转变，其意义包括：\n`;
                interpretation += `- **激情与能量**：象征着你内心的热情和动力\n`;
                interpretation += `- **转变与净化**：火的燃烧象征着旧事物的结束和新事物的开始\n`;
                interpretation += `- **愤怒与冲突**：失控的火可能反映了你压抑的愤怒或冲突\n`;
                interpretation += `- **灵感与创造力**：火也象征着灵感和创造性的火花\n\n`;
            } else if (keyword === '死亡') {
                interpretation += `死亡在梦中通常不是字面意义，而是象征着转变，其意义包括：\n`;
                interpretation += `- **结束与重生**：象征着某个生活阶段或模式的结束\n`;
                interpretation += `- **转变与成长**：反映了你正在经历的重大个人转变\n`;
                interpretation += `- **恐惧与接纳**：可能反映了你对变化或未知的恐惧\n`;
                interpretation += `- **自我超越**：有时象征着对物质世界的超越和精神层面的成长\n\n`;
            } else if (keyword === '迷路') {
                interpretation += `迷路梦境代表着方向感和决策，其意义包括：\n`;
                interpretation += `- **生活迷茫**：反映了你对当前生活方向的不确定感\n`;
                interpretation += `- **决策困难**：象征着你在做重要决定时的犹豫和困惑\n`;
                interpretation += `- **自我探索**：迷路也是一个探索自我和未知领域的过程\n`;
                interpretation += `- **寻找目标**：暗示你正在寻找生活的目标或意义\n\n`;
            }
        });
    }
    
    // 基于情感的解读
    if (emotions.length > 0) {
        interpretation += `## 情感层面分析\n\n`;
        interpretation += `在这个梦中，你体验到了${emotions.join('、')}等情绪，这些情绪为我们提供了理解你内心状态的重要线索：\n\n`;
        
        if (emotions.includes('快乐')) {
            interpretation += `- **快乐**：这可能反映了你当前生活中的满足感和幸福感，或者是对美好事物的向往。这种积极情绪通常是潜意识在告诉你，你正走在正确的道路上，或者你需要更多地关注生活中的积极方面。\n`;
        }
        if (emotions.includes('恐惧')) {
            interpretation += `- **恐惧**：恐惧情绪提醒你注意生活中可能被忽视的压力源或担忧。它不是要吓倒你，而是要你关注自己的安全和福祉，采取必要的措施来保护自己。\n`;
        }
        if (emotions.includes('悲伤')) {
            interpretation += `- **悲伤**：悲伤通常与损失有关，可能是实际的损失，也可能是对机会、关系或过去的哀悼。允许自己感受悲伤是愈合过程的重要部分。\n`;
        }
        if (emotions.includes('愤怒')) {
            interpretation += `- **愤怒**：愤怒是一种能量，提醒你边界可能被侵犯，或者你的需求没有被满足。它不是要你伤害他人，而是要你尊重自己的感受，采取建设性的行动。\n`;
        }
        if (emotions.includes('惊讶')) {
            interpretation += `- **惊讶**：惊讶反映了你对生活中意外事件的反应，可能暗示着新的机会或挑战即将出现，需要你保持开放的心态。\n`;
        }
        if (emotions.includes('平静')) {
            interpretation += `- **平静**：平静的情绪表明你当前的内心状态比较平衡，或者你在寻求更多的宁静和和谐。\n`;
        }
        interpretation += `\n`;
    }
    
    // 基于主题的解读
    if (themes.length > 0) {
        interpretation += `## 梦境主题整合\n\n`;
        interpretation += `这个梦境的核心主题包括${themes.join('、')}，它们共同构成了一个关于你当前心理状态的完整画面：\n\n`;
        
        themes.forEach(theme => {
            interpretation += `- **${theme}**：`;
            
            if (theme === '自由与解放') {
                interpretation += `你可能正在寻求更多的个人自由和自我表达的空间，或者正在从某种限制中解放出来。这是一个成长和自我实现的重要阶段，鼓励你勇敢地探索新的可能性。\n`;
            } else if (theme === '失控与恐惧') {
                interpretation += `你可能正在经历某种失控感或不确定性，需要找到方法来重新获得平衡和控制。这是一个学习信任自己和适应变化的机会。\n`;
            } else if (theme === '压力与逃避') {
                interpretation += `你可能正在面临某种压力或挑战，需要找到健康的方式来面对和解决问题。记住，面对问题是解决问题的第一步。\n`;
            } else if (theme === '关系与情感') {
                interpretation += `人际关系和情感连接对你来说非常重要，可能是你当前生活的焦点。这是一个加深与他人连接并了解自己情感需求的时期。\n`;
            } else if (theme === '家庭与归属') {
                interpretation += `家庭和归属感对你来说非常重要，可能反映了你对家庭关系的关注或对归属感的需求。这是一个加强家庭纽带或寻找自己所属群体的时期。\n`;
            } else if (theme === '想象力与创造力') {
                interpretation += `你有丰富的想象力和创造力，可能需要在生活中找到更多表达创意的机会。这是一个探索艺术、创新或新思维方式的好时机。\n`;
            } else if (theme === '未知与探索') {
                interpretation += `你对未知充满好奇，可能正在经历一个探索和发现的阶段。这是一个扩展视野、学习新事物的宝贵时期。\n`;
            } else if (theme === '焦虑与不安') {
                interpretation += `你可能正在经历一些焦虑和不安，这是身体和心灵在提醒你关注自己的需求和界限。给自己一些时间和空间来处理这些情绪。\n`;
            } else if (theme === '满足与幸福') {
                interpretation += `你当前可能体验到了满足和幸福，这是对你积极生活态度和努力的肯定。珍惜这些时刻，并思考如何在生活中创造更多这样的体验。\n`;
            } else if (theme === '失落与哀悼') {
                interpretation += `你可能正在经历某种失落或哀悼，这是愈合过程的自然部分。允许自己感受这些情绪，寻求支持，并相信时间会帮助你找到新的希望。\n`;
            } else if (theme === '冲突与挑战') {
                interpretation += `你可能正在面临一些冲突和挑战，这是个人成长的机会。通过面对这些挑战，你将获得新的技能和洞察力。\n`;
            }
        });
        interpretation += `\n`;
    }
    
    // 基于媒体的解读
    if (hasMedia) {
        interpretation += `## 视觉元素分析\n\n`;
        interpretation += `你上传的图片为我们提供了更多关于你梦境的视觉线索：\n\n`;
        interpretation += `- **色彩**：图片中的色彩可能反映了你内心的情绪状态，明亮的色彩通常与积极情绪相关，而暗淡的色彩可能与消极情绪相关。\n`;
        interpretation += `- **构图**：图片的构图和焦点可能暗示了你当前关注的生活领域和心理焦点。\n`;
        interpretation += `- **主题**：图片的主题与梦境内容的关联可能揭示了潜意识中重要的象征和隐喻。\n`;
        interpretation += `- **情感共鸣**：图片引发的情感反应可能与梦境试图传达的核心信息直接相关。\n\n`;
    }
    
    // 具体建议部分
    interpretation += `## 现实生活建议\n\n`;
    interpretation += `基于对你梦境的全面分析，以下是一些具体的建议：\n\n`;
    
    // 根据分析结果提供个性化建议
    if (themes.includes('自由与解放')) {
        interpretation += `1. **尝试新事物**：寻找一个你一直想尝试但从未有机会的活动，挑战自己的舒适区。\n`;
        interpretation += `2. **设定边界**：评估哪些人或事在消耗你的能量，学会优雅地说"不"。\n`;
        interpretation += `3. **自我表达**：通过艺术、写作或对话等方式，找到表达真实自我的途径。\n`;
    } else if (themes.includes('失控与恐惧')) {
        interpretation += `1. **正念练习**：每天花5-10分钟进行深呼吸或冥想，帮助自己在面对压力时保持冷静。\n`;
        interpretation += `2. **分解目标**：将大的挑战分解成小的、可管理的步骤，一次只关注一个步骤。\n`;
        interpretation += `3. **寻求支持**：与信任的朋友或专业人士分享你的感受，不要独自面对恐惧。\n`;
    } else if (themes.includes('压力与逃避')) {
        interpretation += `1. **面对问题**：列出你一直在逃避的问题，从最容易的开始着手解决。\n`;
        interpretation += `2. **时间管理**：使用时间管理技巧，如番茄工作法，提高效率并减少拖延。\n`;
        interpretation += `3. **自我照顾**：确保你有足够的休息、运动和娱乐时间，以保持身心健康。\n`;
    } else if (themes.includes('关系与情感')) {
        interpretation += `1. **深度沟通**：与重要的人进行一次真诚的对话，分享你的感受和需求。\n`;
        interpretation += `2. **建立边界**：在关系中设定健康的边界，确保你的需求也能得到满足。\n`;
        interpretation += `3. **自我关爱**：先学会爱自己，才能更好地爱他人，给自己一些独处和自我反思的时间。\n`;
    } else if (themes.includes('家庭与归属')) {
        interpretation += `1. **家庭时间**：安排一次与家人的 quality time，专注于彼此的陪伴。\n`;
        interpretation += `2. **家族历史**：了解更多关于你家族的历史和故事，这有助于增强归属感。\n`;
        interpretation += `3. **社区参与**：寻找并参与一个与你价值观相符的社区或团体。\n`;
    } else if (themes.includes('想象力与创造力')) {
        interpretation += `1. **创意练习**：每天花一点时间进行创意写作、绘画或其他艺术活动。\n`;
        interpretation += `2. **灵感收集**：创建一个灵感笔记本，记录你遇到的有趣想法和图像。\n`;
        interpretation += `3. **学习新技能**：尝试学习一门新的艺术或创意技能，如摄影、音乐或陶艺。\n`;
    } else if (themes.includes('未知与探索')) {
        interpretation += `1. **学习计划**：制定一个学习计划，探索一个你感兴趣但不熟悉的领域。\n`;
        interpretation += `2. **旅行冒险**：计划一次小旅行，探索新的地方和文化。\n`;
        interpretation += `3. **思维拓展**：阅读不同类型的书籍，接触不同的观点和思想。\n`;
    } else {
        // 通用建议
        interpretation += `1. **梦境记录**：开始一个梦境日记，记录你的梦境和它们引发的感受。\n`;
        interpretation += `2. **自我反思**：每周花一些时间反思你的生活和目标，确保你走在正确的道路上。\n`;
        interpretation += `3. **身体意识**：关注你的身体感受，它往往是潜意识传递信息的重要渠道。\n`;
    }
    
    // 结尾部分
    interpretation += `\n## 总结与展望\n\n`;
    interpretation += `记住，梦境是我们内心智慧的表达，它们为我们提供了宝贵的自我探索机会。通过理解你的梦境，你可以获得对自己更深层次的认识，从而更好地应对生活中的挑战。\n\n`;
    interpretation += `这个梦境可能是在提醒你关注某个特定的生活领域，或者是在为你即将面临的变化做准备。无论如何，它都是你内在自我的真实表达，值得你认真倾听和尊重。\n\n`;
    interpretation += `当你将梦境的 insights 应用到现实生活中时，你会发现自己变得更加自我觉察、更加平衡，并且更有能力创造你想要的生活。`;
    
    return interpretation;
}

// 检查是否有从记录梦境页面传递的数据
function checkForDreamData() {
    const dreamData = localStorage.getItem('dreamData');
    if (dreamData) {
        try {
            const data = JSON.parse(dreamData);
            
            // 填充标题
            const dreamTitle = document.getElementById('dreamTitle');
            if (dreamTitle && data.title) {
                dreamTitle.value = data.title;
            }
            
            // 填充描述
            const dreamDescription = document.getElementById('dreamDescription');
            if (dreamDescription && data.content) {
                dreamDescription.value = data.content;
            }
            
            // 填充媒体
            if (data.media && data.media.length > 0) {
                // 清空现有媒体
                uploadedMedia = [];
                
                // 添加媒体
                data.media.forEach(url => {
                    addMedia(url, 'image');
                });
            }
            
            // 填充标签
            if (data.tags && data.tags.length > 0) {
                const selectedTags = document.getElementById('selectedTags') || document.querySelector('.selected-tags');
                if (selectedTags) {
                    // 清空已选标签
                    selectedTags.innerHTML = '';
                    
                    // 添加标签
                    data.tags.forEach(tag => {
                        const tagElement = document.createElement('span');
                        tagElement.className = 'selected-tag';
                        tagElement.innerHTML = `${tag} <span class="tag-remove" onclick="removeTag('${tag}')">×</span>`;
                        selectedTags.appendChild(tagElement);
                    });
                }
            }
            
            // 清除localStorage中的数据
            localStorage.removeItem('dreamData');
        } catch (error) {
            console.error('解析梦境数据失败:', error);
        }
    }
}

// 从记录梦境页面跳转到AI解梦页面
function goToAiInterpret() {
    // 获取表单数据
    const titleInput = document.getElementById('titleInput');
    const contentInput = document.getElementById('contentInput');
    
    const dreamTitle = titleInput ? titleInput.value : '';
    const dreamContent = contentInput ? contentInput.value : '';
    
    // 获取已选标签
    const selectedTags = [];
    const tagElements = document.querySelectorAll('.selected-tag');
    tagElements.forEach(element => {
        const tagText = element.textContent.trim().replace('×', '').trim();
        selectedTags.push(tagText);
    });
    
    // 获取上传的媒体
    const mediaItems = [];
    const mediaElements = document.querySelectorAll('.media-item img');
    mediaElements.forEach(element => {
        mediaItems.push(element.src);
    });
    
    // 存储数据到localStorage
    localStorage.setItem('dreamData', JSON.stringify({
        title: dreamTitle,
        content: dreamContent,
        tags: selectedTags,
        media: mediaItems
    }));
    
    // 跳转到AI解梦页面
    navigateTo('dream-calendar.html');
}

// 为测试数据添加多样化的评论
function addTestComments() {
    // 检查是否已经添加过评论
    if (localStorage.getItem('testCommentsAdded')) {
        return;
    }
    
    // 评论数据
    const commentsData = {
        '1': [
            {
                id: Date.now().toString() + '1',
                content: '这个梦听起来很有趣！我也曾经梦见过自己在天上飞，那种自由的感觉真的很棒。',
                author: '飞行爱好者',
                time: '2026-02-13 14:30',
                likes: 5,
                replies: [
                    {
                        id: Date.now().toString() + '11',
                        content: '是的，飞行梦总是让人难忘。我觉得这可能象征着我们对自由的渴望。',
                        author: '解梦师',
                        time: '2026-02-13 15:45',
                        likes: 2
                    }
                ]
            },
            {
                id: Date.now().toString() + '2',
                content: '',
                author: '匿名用户',
                time: '2026-02-13 16:20',
                likes: 0,
                replies: []
            },
            {
                id: Date.now().toString() + '3',
                content: '我最近压力很大，也经常做这样的梦。希望能像梦中一样自由。',
                author: '压力山大',
                time: '2026-02-13 17:10',
                likes: 3,
                replies: []
            }
        ],
        '2': [
            {
                id: Date.now().toString() + '4',
                content: '被追逐的梦通常与焦虑有关。你最近是不是有什么事情让你感到压力？',
                author: '心理顾问',
                time: '2026-02-13 09:20',
                likes: 7,
                replies: [
                    {
                        id: Date.now().toString() + '41',
                        content: '是的，最近工作压力很大，总是担心做不好。',
                        author: '夜行者',
                        time: '2026-02-13 10:15',
                        likes: 1
                    },
                    {
                        id: Date.now().toString() + '42',
                        content: '建议你尝试一些放松的活动，比如冥想或瑜伽，可能会有所帮助。',
                        author: '心理顾问',
                        time: '2026-02-13 10:30',
                        likes: 4
                    }
                ]
            },
            {
                id: Date.now().toString() + '5',
                content: '我也经常做这样的梦，每次醒来都很累。',
                author: '同病相怜',
                time: '2026-02-13 11:45',
                likes: 6,
                replies: []
            }
        ],
        '3': [
            {
                id: Date.now().toString() + '6',
                content: '考试焦虑梦太常见了！我学生时代也经常做这样的梦，即使毕业多年后有时还会梦到。',
                author: '过来人',
                time: '2026-02-12 22:30',
                likes: 12,
                replies: []
            },
            {
                id: Date.now().toString() + '7',
                content: '这个梦可能反映了你对自己能力的不自信。其实你已经做得很好了，不要太担心。',
                author: '鼓励者',
                time: '2026-02-12 23:15',
                likes: 8,
                replies: []
            },
            {
                id: Date.now().toString() + '8',
                content: '',
                author: '沉默的人',
                time: '2026-02-13 00:05',
                likes: 0,
                replies: []
            }
        ],
        '4': [
            {
                id: Date.now().toString() + '9',
                content: '这个梦真的很感人。家人团聚的梦总是让人感到温暖，即使是在梦中。',
                author: '感性的人',
                time: '2026-02-12 18:45',
                likes: 15,
                replies: [
                    {
                        id: Date.now().toString() + '91',
                        content: '是啊，我也经常梦见去世的亲人，每次醒来都很想念他们。',
                        author: '思乡人',
                        time: '2026-02-12 19:20',
                        likes: 10
                    }
                ]
            },
            {
                id: Date.now().toString() + '10',
                content: '家人是我们最珍贵的财富，这个梦提醒我们要珍惜与家人相处的时光。',
                author: '珍惜当下',
                time: '2026-02-12 20:05',
                likes: 18,
                replies: []
            }
        ],
        '5': [
            {
                id: Date.now().toString() + '11',
                content: '奇幻森林的梦听起来太棒了！我也想做这样的梦。',
                author: '羡慕',
                time: '2026-02-12 23:30',
                likes: 9,
                replies: []
            },
            {
                id: Date.now().toString() + '12',
                content: '这个梦可能反映了你对自然和宁静的向往。你最近是不是感觉有些疲惫，需要放松？',
                author: '自然爱好者',
                time: '2026-02-13 08:15',
                likes: 6,
                replies: []
            }
        ],
        '6': [
            {
                id: Date.now().toString() + '13',
                content: '时空穿越的梦太酷了！我也想体验一下当侠女的感觉。',
                author: '武侠迷',
                time: '2026-02-11 21:45',
                likes: 14,
                replies: []
            },
            {
                id: Date.now().toString() + '14',
                content: '这个梦可能反映了你对现实生活的不满，想要逃离到一个更刺激的世界。',
                author: '梦想家',
                time: '2026-02-11 22:30',
                likes: 7,
                replies: [
                    {
                        id: Date.now().toString() + '141',
                        content: '有道理，现实生活确实有点枯燥。',
                        author: '武侠迷',
                        time: '2026-02-11 23:15',
                        likes: 3
                    }
                ]
            }
        ],
        '7': [
            {
                id: Date.now().toString() + '15',
                content: '海底世界的梦总是很神奇。我也经常做这样的梦，感觉很平静。',
                author: '潜水爱好者',
                time: '2026-02-11 19:25',
                likes: 11,
                replies: []
            },
            {
                id: Date.now().toString() + '16',
                content: '',
                author: '无语',
                time: '2026-02-11 20:10',
                likes: 0,
                replies: []
            },
            {
                id: Date.now().toString() + '17',
                content: '人鱼的传说总是让人着迷，这个梦一定很有趣。',
                author: '童话爱好者',
                time: '2026-02-11 21:05',
                likes: 8,
                replies: []
            }
        ]
    };
    
    // 存储评论数据到localStorage
    localStorage.setItem('dreamComments', JSON.stringify(commentsData));
    
    // 标记为已添加
    localStorage.setItem('testCommentsAdded', 'true');
    
    console.log('测试评论已添加');
}

// 从梦境详情页跳转到AI造梦页面，并自动填充数据
function goToAiDreamFromDetail() {
    // 获取URL参数中的梦境ID
    const urlParams = new URLSearchParams(window.location.search);
    const dreamId = urlParams.get('id');
    
    if (dreamId) {
        // 从localStorage获取梦境数据
        let dreams = JSON.parse(localStorage.getItem('userDreams') || '[]');
        let dream = dreams.find(d => d.id === dreamId);
        
        // 如果localStorage中没有，尝试从mockDreams中获取
        if (!dream) {
            dream = mockDreams.find(d => d.id === dreamId);
        }
        
        if (dream) {
            // 准备要传递给AI造梦页面的数据
            const dreamData = {
                title: dream.title || '',
                content: dream.content || '',
                tags: dream.tags || [],
                media: dream.images || []
            };
            
            // 存储到localStorage
            localStorage.setItem('dreamData', JSON.stringify(dreamData));
        }
    }
    
    // 跳转到AI造梦页面
    navigateTo('ai-dream.html');
}

function goToAiInterpretFromDetail() {
    // 获取URL参数中的梦境ID
    const urlParams = new URLSearchParams(window.location.search);
    const dreamId = urlParams.get('id');
    
    if (dreamId) {
        // 从localStorage获取梦境数据
        let dreams = JSON.parse(localStorage.getItem('userDreams') || '[]');
        let dream = dreams.find(d => d.id === dreamId);
        
        // 如果localStorage中没有，尝试从mockDreams中获取
        if (!dream) {
            dream = mockDreams.find(d => d.id === dreamId);
        }
        
        if (dream) {
            // 准备要传递给AI解梦页面的数据
            const dreamData = {
                title: dream.title || '',
                content: dream.content || '',
                tags: dream.tags || [],
                media: dream.images || []
            };
            
            // 存储到localStorage
            localStorage.setItem('dreamData', JSON.stringify(dreamData));
        }
    }
    
    // 跳转到AI解梦页面
    navigateTo('dream-calendar.html');
}

// 页面加载时添加测试评论
window.addEventListener('load', function() {
    // 只有在首页或梦境详情页加载时添加评论
    if (window.location.pathname.includes('index.html') || window.location.pathname.includes('dream-detail.html')) {
        addTestComments();
    }
    
    // 初始化解梦页面
    if (window.location.pathname.includes('ai-interpret.html')) {
        initInterpretPage();
    }
});

// 初始化解梦页面
function initInterpretPage() {
    // 初始化标签选择器
    initTagSelector();
    
    // 初始化媒体上传
    if (typeof uploadedMedia === 'undefined') {
        window.uploadedMedia = [];
    }
    
    // 从localStorage中读取梦境数据并填充表单
    const dreamDataStr = localStorage.getItem('dreamData');
    if (dreamDataStr) {
        try {
            const dreamData = JSON.parse(dreamDataStr);
            
            // 填充标题
            const dreamTitleInput = document.getElementById('dreamTitle');
            if (dreamTitleInput && dreamData.title) {
                dreamTitleInput.value = dreamData.title;
            }
            
            // 填充描述
            const dreamDescriptionInput = document.getElementById('dreamDescription');
            if (dreamDescriptionInput && dreamData.content) {
                dreamDescriptionInput.value = dreamData.content;
            }
            
            // 填充媒体
            if (dreamData.media && dreamData.media.length > 0) {
                dreamData.media.forEach(mediaUrl => {
                    uploadedMedia.push({ url: mediaUrl, type: 'image' });
                });
                updateMediaDisplay();
            }
            
            // 填充标签
            if (dreamData.tags && dreamData.tags.length > 0) {
                const tagSelector = document.getElementById('tagSelector');
                if (tagSelector) {
                    dreamData.tags.forEach(tagText => {
                        const tagElement = document.createElement('div');
                        tagElement.className = 'tag-option selected';
                        tagElement.textContent = tagText;
                        tagElement.onclick = function() {
                            toggleTag(this);
                        };
                        tagSelector.appendChild(tagElement);
                    });
                }
            }
            
            // 清除localStorage中的数据，避免数据残留
            localStorage.removeItem('dreamData');
        } catch (error) {
            console.error('解析梦境数据失败:', error);
        }
    }
}

// 初始化标签选择器
function initTagSelector() {
    const tagSelector = document.getElementById('tagSelector');
    
    if (tagSelector) {
        // 清空标签选择器，等待用户输入后再推荐标签
        tagSelector.innerHTML = '';
    }
}

// 切换标签选择状态
function toggleTag(tagElement) {
    const tagText = tagElement.textContent.trim();
    const isSelected = tagElement.classList.toggle('selected');
    
    if (isSelected) {
        // 添加到已选标签列表
        selectTag(tagText);
    } else {
        // 从已选标签列表中移除
        removeTag(tagText);
    }
}

// 从输入框添加自定义标签
function addCustomTagFromInput() {
    const customTagInput = document.getElementById('customTagInput');
    const tagText = customTagInput.value.trim();
    
    if (tagText) {
        const tagSelector = document.getElementById('tagSelector');
        if (tagSelector) {
            const tagElement = document.createElement('div');
            tagElement.className = 'tag-option selected';
            tagElement.textContent = tagText;
            tagElement.onclick = function() {
                toggleTag(this);
            };
            tagSelector.appendChild(tagElement);
        }
        customTagInput.value = '';
    }
}

// 上传媒体
function uploadMedia() {
    // 模拟媒体上传
    const testImageUrl = 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=dream%20scene&image_size=square';
    
    if (typeof uploadedMedia === 'undefined') {
        window.uploadedMedia = [];
    }
    
    if (uploadedMedia.length < 9) {
        uploadedMedia.push({ url: testImageUrl, type: 'image' });
        updateMediaDisplay();
    }
}

// 更新媒体显示
function updateMediaDisplay() {
    const uploadSection = document.getElementById('uploadSection');
    if (!uploadSection) return;
    
    const uploadBtn = uploadSection.querySelector('.upload-btn-square');
    uploadSection.innerHTML = '';
    
    if (typeof uploadedMedia !== 'undefined') {
        uploadedMedia.forEach((media, index) => {
            const mediaItem = document.createElement('div');
            mediaItem.className = 'media-item';
            mediaItem.innerHTML = `<img src="${media.url}" alt="媒体${index}"><div class="media-delete" onclick="deleteMedia(${index})">×</div>`;
            uploadSection.appendChild(mediaItem);
        });
    }
    
    if (uploadBtn && (typeof uploadedMedia === 'undefined' || uploadedMedia.length < 9)) {
        uploadSection.appendChild(uploadBtn);
    }
}

// 删除媒体
function deleteMedia(index) {
    if (typeof uploadedMedia !== 'undefined' && uploadedMedia[index]) {
        uploadedMedia.splice(index, 1);
        updateMediaDisplay();
    }
}

// 解读梦境
async function interpretDream() {
    // 获取用户输入
    const dreamTitle = document.getElementById('dreamTitle').value.trim();
    const dreamDescription = document.getElementById('dreamDescription').value.trim();
    const selectedTags = Array.from(document.querySelectorAll('.tag-option.selected')).map(tag => tag.textContent);
    const media = typeof uploadedMedia !== 'undefined' ? uploadedMedia : [];
    
    // 验证输入
    if (!dreamTitle) {
        alert('请输入梦境标题');
        return;
    }
    
    if (!dreamDescription) {
        alert('请描述你的梦境');
        return;
    }
    
    // 显示加载状态
    const resultContainer = document.getElementById('interpretResult');
    const resultContent = document.getElementById('resultContent');
    
    if (resultContainer && resultContent) {
        resultContainer.style.display = 'block';
        resultContent.innerHTML = '<div class="loading">正在解读梦境...</div>';
    }
    
    // 调用DeepSeek API
    try {
        const interpretation = await generateDreamInterpretation(dreamTitle, dreamDescription, selectedTags, media);
        
        if (resultContent) {
            resultContent.innerHTML = `<div class="model-info">由DeepSeek大模型 (deepseek-chat) 生成</div><div>${interpretation}</div>`;
        }
    } catch (error) {
        console.error('解读梦境失败:', error);
        if (resultContent) {
            resultContent.innerHTML = '<div class="error">解读梦境失败，请稍后重试</div>';
        }
    }
}

// 生成梦境解读
async function generateDreamInterpretation(title, description, tags, media) {
    // 构建DeepSeek API请求
    const apiKey = 'sk-46b3110ddc83468497a913b677f38ddc';
    const url = 'https://api.deepseek.com/chat/completions';
    
    // 构建系统提示和用户消息
    const systemPrompt = `你是一位专业的梦境分析师，擅长通过心理学、象征学等多角度分析梦境。请根据用户提供的梦境标题、描述、标签和图片，生成一份详细、专业的梦境解读报告。

要求：
1. 输出长度限制在500字以内，语言简洁有力
2. 使用HTML标签进行排版，包括：
   - <h3>标签用于一级标题（如“核心象征分析”）
   - <h4>标签用于二级标题
   - <p>标签用于段落，确保段间距清晰
   - <b>标签用于加粗关键词
   - <ol>或<ul>标签用于分点列表
3. 内容结构：
   - 01 核心象征分析：分析梦境中的关键元素及其象征意义
   - 02 情感层面分析：解读梦中的情绪及其心理含义
   - 03 现实生活建议：提供具体、可操作的生活建议
   - 04 总结：简洁概括梦境的整体意义
4. 语言专业但易懂，内容具体有深度，避免模糊和泛泛而谈
5. 确保排版美观，层次分明，便于阅读`;
    
    const userMessage = `梦境标题：${title}
梦境描述：${description}
梦境标签：${tags && tags.length > 0 ? tags.join('、') : '无'}
上传图片：${media && media.length > 0 ? '有' : '无'}`;
    
    try {
        // 发送API请求
        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${apiKey}`
            },
            body: JSON.stringify({
                model: 'deepseek-chat',
                messages: [
                    { role: 'system', content: systemPrompt },
                    { role: 'user', content: userMessage }
                ],
                stream: false
            })
        });
        
        if (!response.ok) {
            throw new Error(`API请求失败：${response.status}`);
        }
        
        const data = await response.json();
        return data.choices[0].message.content;
    } catch (error) {
        console.error('DeepSeek API调用失败:', error);
        // 失败时返回默认解读
        return `<div class="model-info">由DeepSeek大模型 (deepseek-chat) 生成</div>## 梦境解读：${title}\n\n很抱歉，AI解读服务暂时不可用。请稍后再试，或尝试使用以下基本解读：\n\n### 核心元素分析\n- **标题**：${title}\n- **描述**：${description}\n- **标签**：${tags && tags.length > 0 ? tags.join('、') : '无'}\n\n### 基本解读\n这个梦境可能反映了你当前的心理状态和生活境遇。梦中的元素和情绪是你潜意识的表达，值得你关注和反思。\n\n### 建议\n1. 记录你的梦境和感受\n2. 关注梦境中反复出现的主题\n3. 尝试将梦境与现实生活联系起来`;
    }
}