// BreadMind 面包计算器核心逻辑 v2.0

const RECIPES_DB = {
  "white_sandwich": {
    bread_id: "white_sandwich", name: "白吐司", category: "工业革命", era: "1800-1950", origin: "英国", difficulty: "新手",
    description: "工业革命时期诞生的经典吐司面包，适合三明治和早餐",
    historical_note: "19世纪英国工业化催生了标准化的白面包生产，成为现代吐司的原型",
    standard_process: { type: "当日制作", total_weight_range: [450, 600],
      baker_percentages: { "高筋面粉": 100, "水": 50, "牛奶": 33, "糖": 5.3, "盐": 1.7, "酵母": 1.9, "黄油": 3.9 },
      steps: ["和面：将除黄油外的所有材料混合，揉至扩展阶段", "加入黄油，继续揉至完全阶段", "基础发酵：28°C，60-90分钟", "分割整形：分成3份，滚圆松弛15分钟", "最终整形：放入吐司盒", "最终发酵：35°C，45-60分钟", "烘烤：180°C，35-40分钟"],
      time_estimate: { total_time: "4小时", active_time: "30分钟", fermentation_time: "2.5小时", baking_time: "40分钟" }
    },
    overnight_process: { type: "隔夜发酵", total_weight_range: [450, 600],
      baker_percentages: { "高筋面粉": 100, "水": 50, "牛奶": 33, "糖": 5.3, "盐": 1.7, "酵母": 0.3, "黄油": 3.9 },
      steps: ["和面：将除黄油外的所有材料混合，揉至扩展阶段", "加入黄油，继续揉至完全阶段", "冷藏发酵：4°C，12-16小时", "回温：室温放置30分钟", "分割整形：分成3份，滚圆松弛15分钟", "最终整形：放入吐司盒", "最终发酵：室温，60-90分钟", "烘烤：180°C，35-40分钟"],
      time_estimate: { total_time: "16小时", active_time: "30分钟", fermentation_time: "14小时", baking_time: "40分钟" }
    },
    preferment_options: { tangzhong: { name: "汤种", description: "提高保水性，延长保鲜期", ratio: "面粉总量的20%", method: "5份水+1份面粉，加热至65°C糊化" } },
    mold_mapping: { "450g_loaf_pan": { dimensions: "21×11×7cm", weight_target: 450, dough_fill_ratio: 0.65 }, "600g_loaf_pan": { dimensions: "23×13×8cm", weight_target: 600, dough_fill_ratio: 0.65 } }
  },
  "baguette": {
    bread_id: "baguette", name: "法棍", category: "工业革命", era: "1800-1950", origin: "法国", difficulty: "中级",
    description: "经典的法国法棍，外脆内软，气孔开放",
    historical_note: "1920年法国正式定义'baguette'，但其雏形可追溯到19世纪维也纳蒸汽烘焙技术传入巴黎",
    standard_process: { type: "当日制作", total_weight_range: [250, 300],
      baker_percentages: { "高筋面粉": 100, "水": 70, "盐": 2, "酵母": 0.8 },
      steps: ["和面：将所有材料混合，揉至扩展阶段", "基础发酵：26°C，60-90分钟", "分割整形：分成2-3份，滚圆松弛20分钟", "最终整形：搓成长条形", "最终发酵：28°C，45-60分钟", "割包：斜向割3-4刀", "烘烤：230°C蒸汽，20-25分钟"],
      time_estimate: { total_time: "3.5小时", active_time: "25分钟", fermentation_time: "2.5小时", baking_time: "25分钟" }
    },
    overnight_process: { type: "隔夜发酵", total_weight_range: [250, 300],
      baker_percentages: { "高筋面粉": 100, "水": 70, "盐": 2, "酵母": 0.2 },
      steps: ["和面：将所有材料混合，揉至扩展阶段", "冷藏发酵：4°C，12-16小时", "回温：室温放置30分钟", "分割整形：分成2-3份，滚圆松弛20分钟", "最终整形：搓成长条形", "最终发酵：室温，60-90分钟", "割包：斜向割3-4刀", "烘烤：230°C蒸汽，20-25分钟"],
      time_estimate: { total_time: "16小时", active_time: "25分钟", fermentation_time: "14小时", baking_time: "25分钟" }
    },
    preferment_options: { poolish: { name: "波兰种", description: "增加风味复杂度和保持性", ratio: "面粉总量的30%", method: "等量面粉和水，0.2%酵母，室温发酵12-16小时" } },
    mold_mapping: { baguette_tray: { dimensions: "长条形，直径5-6cm", weight_target: 250, dough_fill_ratio: 1.0 }, banneton_oval: { dimensions: "椭圆形发酵篮", weight_target: 300, dough_fill_ratio: 0.8 } }
  },
  "focaccia": {
    bread_id: "focaccia", name: "佛卡夏", category: "工业革命", era: "1500-1800", origin: "意大利", difficulty: "新手",
    description: "意大利经典扁平面包，表面橄榄油丰富，口感松软",
    historical_note: "源自古罗马时期，文艺复兴时期在意大利利古里亚地区定型为现代佛卡夏",
    standard_process: { type: "当日制作", total_weight_range: [400, 500],
      baker_percentages: { "高筋面粉": 100, "水": 65, "橄榄油": 20, "盐": 2.5, "酵母": 1.0 },
      steps: ["和面：将所有材料混合，揉至光滑", "基础发酵：26°C，60-90分钟", "整形：铺入抹油烤盘，手指压出凹坑", "最终发酵：28°C，30-45分钟", "表面刷橄榄油，撒海盐和香草", "烘烤：220°C，20-25分钟"],
      time_estimate: { total_time: "3小时", active_time: "20分钟", fermentation_time: "2小时", baking_time: "25分钟" }
    },
    overnight_process: { type: "隔夜发酵", total_weight_range: [400, 500],
      baker_percentages: { "高筋面粉": 100, "水": 65, "橄榄油": 20, "盐": 2.5, "酵母": 0.2 },
      steps: ["和面：将所有材料混合，揉至光滑", "冷藏发酵：4°C，12-16小时", "回温：室温放置30分钟", "整形：铺入抹油烤盘，手指压出凹坑", "最终发酵：室温，60-90分钟", "表面刷橄榄油，撒海盐和香草", "烘烤：220°C，20-25分钟"],
      time_estimate: { total_time: "16小时", active_time: "20分钟", fermentation_time: "14小时", baking_time: "25分钟" }
    },
    preferment_options: {},
    mold_mapping: { rectangular_pan: { dimensions: "30×20×3cm", weight_target: 450, dough_fill_ratio: 0.8 } }
  },
  "brioche": {
    bread_id: "brioche", name: "布里欧修", category: "现代经典", era: "1800-1950", origin: "法国", difficulty: "高级",
    description: "法国经典富油面包，口感如棉花糖般柔软，富含黄油和鸡蛋",
    historical_note: "起源于15世纪诺曼底地区，19世纪在巴黎成为上流社会的标志性面包",
    standard_process: { type: "当日制作", total_weight_range: [350, 450],
      baker_percentages: { "高筋面粉": 100, "鸡蛋": 58, "牛奶": 19, "糖": 14, "盐": 2.1, "酵母": 1.8, "黄油": 60 },
      steps: ["准备：所有材料提前冷藏，黄油软化", "和面：面粉、糖、盐、酵母、鸡蛋、牛奶混合，揉至扩展阶段", "加黄油：分次加入软化黄油，每次完全吸收后再加下一次", "继续揉面：直至完全阶段，能拉出薄膜", "基础发酵：26°C，90-120分钟", "冷藏松弛：4°C，30分钟（便于整形）", "分割整形：分成小份，滚圆或编辫", "最终发酵：28°C，60-90分钟", "表面刷蛋液", "烘烤：180°C，25-30分钟"],
      time_estimate: { total_time: "5小时", active_time: "45分钟", fermentation_time: "3.5小时", baking_time: "30分钟" }
    },
    overnight_process: { type: "隔夜发酵", total_weight_range: [350, 450],
      baker_percentages: { "高筋面粉": 100, "鸡蛋": 58, "牛奶": 19, "糖": 14, "盐": 2.1, "酵母": 0.3, "黄油": 60 },
      steps: ["准备：所有材料提前冷藏，黄油软化", "和面：面粉、糖、盐、酵母、鸡蛋、牛奶混合，揉至扩展阶段", "加黄油：分次加入软化黄油，每次完全吸收后再加下一次", "继续揉面：直至完全阶段，能拉出薄膜", "冷藏发酵：4°C，12-16小时", "回温：室温放置30分钟", "分割整形：分成小份，滚圆或编辫", "最终发酵：室温，90-120分钟", "表面刷蛋液", "烘烤：180°C，25-30分钟"],
      time_estimate: { total_time: "18小时", active_time: "45分钟", fermentation_time: "16小时", baking_time: "30分钟" }
    },
    preferment_options: {},
    mold_mapping: { brioche_mold: { dimensions: "专用布里欧修模具", weight_target: 400, dough_fill_ratio: 0.7 }, muffin_pan: { dimensions: "标准玛芬模具", weight_target: 60, dough_fill_ratio: 0.8 } }
  },
  "pizza_dough": {
    bread_id: "pizza_dough", name: "披萨面团", category: "现代经典", era: "1800-1950", origin: "意大利", difficulty: "新手",
    description: "那不勒斯经典披萨面团，适合家庭烤箱制作",
    historical_note: "披萨起源于那不勒斯，19世纪末随意大利移民传播到全世界，成为全球最受欢迎的面食之一",
    standard_process: { type: "当日制作", total_weight_range: [280, 320],
      baker_percentages: { "高筋面粉": 100, "水": 65, "盐": 2.5, "酵母": 1.0, "橄榄油": 2 },
      steps: ["和面：面粉和酵母混合，盐溶于水中，加入橄榄油", "混合：将水混合物倒入面粉中，揉至光滑", "基础发酵：26°C，90-120分钟", "分割整形：分成280g面团球", "最终发酵：室温，60-90分钟", "整形：轻轻拉伸成圆形", "烘烤：250°C，8-12分钟"],
      time_estimate: { total_time: "3.5小时", active_time: "20分钟", fermentation_time: "2.5小时", baking_time: "10分钟" }
    },
    overnight_process: { type: "隔夜发酵", total_weight_range: [280, 320],
      baker_percentages: { "高筋面粉": 100, "水": 65, "盐": 2.5, "酵母": 0.3, "橄榄油": 2 },
      steps: ["和面：面粉和酵母混合，盐溶于水中，加入橄榄油", "混合：将水混合物倒入面粉中，揉至光滑", "冷藏发酵：4°C，24-72小时", "回温：室温放置2-3小时", "分割整形：分成280g面团球", "最终发酵：室温，60-90分钟", "整形：轻轻拉伸成圆形", "烘烤：250°C，8-12分钟"],
      time_estimate: { total_time: "28小时", active_time: "20分钟", fermentation_time: "26小时", baking_time: "10分钟" }
    },
    preferment_options: {},
    mold_mapping: { pizza_stone: { dimensions: "圆形，直径30cm", weight_target: 280, dough_fill_ratio: 1.0 } }
  },
  "ciabatta": {
    bread_id: "ciabatta", name: "夏巴塔", category: "当代网红", era: "1982-至今", origin: "意大利", difficulty: "高级",
    description: "1982年发明的现代意大利面包，高含水量，大孔洞结构，外脆内软",
    historical_note: "1982年由意大利Adria地区的面包师Arnaldo Cavallari发明，为对抗法国长棍在意大利的流行而创造，名字意为'拖鞋'",
    standard_process: { type: "当日制作", total_weight_range: [300, 350],
      baker_percentages: { "高筋面粉": 100, "水": 80, "盐": 2, "酵母": 0.8 },
      steps: ["和面：将所有材料混合，揉至初步结合", "多次折叠：每20分钟折叠一次，共3次", "基础发酵：26°C，2小时", "分割整形：轻柔分割，避免排气", "最终发酵：28°C，90分钟", "烘烤：230°C蒸汽，25分钟"],
      time_estimate: { total_time: "4小时", active_time: "30分钟", fermentation_time: "3小时", baking_time: "25分钟" }
    },
    overnight_process: { type: "隔夜发酵", total_weight_range: [300, 350],
      baker_percentages: { "高筋面粉": 100, "水": 80, "盐": 2, "酵母": 0.2 },
      steps: ["和面：将所有材料混合，揉至初步结合", "冷藏发酵：4°C，12-16小时", "回温：室温放置30分钟", "多次折叠：每20分钟折叠一次，共2次", "分割整形：轻柔分割，避免排气", "最终发酵：室温，90-120分钟", "烘烤：230°C蒸汽，25分钟"],
      time_estimate: { total_time: "18小时", active_time: "30分钟", fermentation_time: "16小时", baking_time: "25分钟" }
    },
    preferment_options: { biga: { name: "Biga", description: "意大利预发酵，增加风味复杂度", ratio: "面粉总量的30%", method: "面粉:水:酵母 = 100:60:0.2，室温发酵12-16小时" } },
    mold_mapping: { couche: { dimensions: "亚麻布发酵布", weight_target: 320, dough_fill_ratio: 1.0 } }
  },
  "egyptian_flatbread": {
    bread_id: "egyptian_flatbread", name: "古埃及扁平面包", category: "古代传承", era: "公元前3000年-公元500年", origin: "古埃及", difficulty: "新手",
    description: "人类最早的发酵面包之一，简单朴素但营养丰富",
    historical_note: "古埃及人是最早掌握发酵技术的文明之一，这种扁平面包是现代皮塔饼和无酵饼的祖先",
    standard_process: { type: "当日制作", total_weight_range: [150, 200],
      baker_percentages: { "全麦面粉": 100, "水": 100, "盐": 2.5, "酵母": 1.4 },
      steps: ["和面：将所有材料混合，揉至光滑", "基础发酵：28°C，60-90分钟", "分割整形：分成150g面团球", "擀平：擀成3mm厚的圆形", "最终发酵：室温，15-20分钟", "烘烤：260°C高温，2-4分钟"],
      time_estimate: { total_time: "2.5小时", active_time: "15分钟", fermentation_time: "1.5小时", baking_time: "3分钟" }
    },
    overnight_process: { type: "隔夜发酵", total_weight_range: [150, 200],
      baker_percentages: { "全麦面粉": 100, "水": 100, "盐": 2.5, "酵母": 0.3 },
      steps: ["和面：将所有材料混合，揉至光滑", "冷藏发酵：4°C，12-16小时", "回温：室温放置30分钟", "分割整形：分成150g面团球", "擀平：擀成3mm厚的圆形", "最终发酵：室温，30-45分钟", "烘烤：260°C高温，2-4分钟"],
      time_estimate: { total_time: "16小时", active_time: "15分钟", fermentation_time: "14.5小时", baking_time: "3分钟" }
    },
    preferment_options: {},
    mold_mapping: { flat_surface: { dimensions: "圆形，直径20cm", weight_target: 150, dough_fill_ratio: 1.0 } }
  },
  "rye_bread": {
    bread_id: "rye_bread", name: "黑麦面包", category: "中世纪经典", era: "500-1500", origin: "欧洲", difficulty: "中级",
    description: "中世纪欧洲修道院面包，富含纤维，风味浓郁",
    historical_note: "黑麦在中世纪欧洲广泛种植，因其耐寒特性成为北欧主要粮食作物，修道院面包师发展出独特的黑麦面包制作工艺",
    standard_process: { type: "当日制作", total_weight_range: [500, 600],
      baker_percentages: { "黑麦面粉": 50, "高筋面粉": 50, "水": 75, "盐": 1.8, "酵母": 0.8 },
      steps: ["和面：将所有材料混合，揉至初步结合", "基础发酵：26°C，90-120分钟", "分割整形：整形成圆形或椭圆形", "最终发酵：28°C，60-90分钟", "烘烤：220°C，40-45分钟"],
      time_estimate: { total_time: "4小时", active_time: "20分钟", fermentation_time: "3小时", baking_time: "45分钟" }
    },
    overnight_process: { type: "隔夜发酵", total_weight_range: [500, 600],
      baker_percentages: { "黑麦面粉": 50, "高筋面粉": 50, "水": 75, "盐": 1.8, "酵母": 0.2 },
      steps: ["和面：将所有材料混合，揉至初步结合", "冷藏发酵：4°C，12-16小时", "回温：室温放置30分钟", "分割整形：整形成圆形或椭圆形", "最终发酵：室温，90-120分钟", "烘烤：220°C，40-45分钟"],
      time_estimate: { total_time: "18小时", active_time: "20分钟", fermentation_time: "16小时", baking_time: "45分钟" }
    },
    preferment_options: { sourdough: { name: "天然酵种", description: "传统中世纪发酵方式，增加酸味和保存性", ratio: "面粉总量的20%", method: "黑麦天然酵种，室温发酵12-16小时" } },
    mold_mapping: { banneton_round: { dimensions: "圆形发酵篮，直径22cm", weight_target: 550, dough_fill_ratio: 0.8 } }
  },
  "whole_wheat_bread": {
    bread_id: "whole_wheat_bread", name: "全麦面包", category: "中世纪经典", era: "500-1500", origin: "欧洲", difficulty: "新手",
    description: "传统全麦面包，营养丰富，口感扎实",
    historical_note: "全麦面粉保留了麸皮和胚芽，在中世纪是普通民众的主要面包类型，相比精制白面包更加营养",
    standard_process: { type: "当日制作", total_weight_range: [450, 550],
      baker_percentages: { "全麦面粉": 100, "水": 70, "盐": 2, "酵母": 1.2, "蜂蜜": 5 },
      steps: ["和面：将所有材料混合，揉至光滑", "基础发酵：26°C，90-120分钟", "分割整形：整形成圆形或放入吐司盒", "最终发酵：28°C，60-90分钟", "烘烤：190°C，35-40分钟"],
      time_estimate: { total_time: "4小时", active_time: "20分钟", fermentation_time: "3小时", baking_time: "40分钟" }
    },
    overnight_process: { type: "隔夜发酵", total_weight_range: [450, 550],
      baker_percentages: { "全麦面粉": 100, "水": 70, "盐": 2, "酵母": 0.3, "蜂蜜": 5 },
      steps: ["和面：将所有材料混合，揉至光滑", "冷藏发酵：4°C，12-16小时", "回温：室温放置30分钟", "分割整形：整形成圆形或放入吐司盒", "最终发酵：室温，90-120分钟", "烘烤：190°C，35-40分钟"],
      time_estimate: { total_time: "18小时", active_time: "20分钟", fermentation_time: "16小时", baking_time: "40分钟" }
    },
    preferment_options: {},
    mold_mapping: { "450g_loaf_pan": { dimensions: "21×11×7cm", weight_target: 450, dough_fill_ratio: 0.7 }, round_banneton: { dimensions: "圆形发酵篮，直径20cm", weight_target: 500, dough_fill_ratio: 0.8 } }
  },
  "sam_mochi_bread": {
    bread_id: "sam_mochi_bread", name: "山姆麻薯面包", category: "当代网红", era: "2020-至今", origin: "中国", difficulty: "中级",
    description: "网红Q弹面包，外酥内软，糯米粉带来独特口感",
    historical_note: "2020年代在中国社交媒体爆红的面包类型，结合了日式麻薯的Q弹口感和西式面包的酥脆外皮",
    standard_process: { type: "当日制作", total_weight_range: [80, 120],
      baker_percentages: { "高筋面粉": 70, "糯米粉": 30, "水": 65, "糖": 15, "盐": 1.5, "酵母": 1.2, "黄油": 8 },
      steps: ["和面：将除黄油外的所有材料混合，揉至扩展阶段", "加入黄油，继续揉至完全阶段", "基础发酵：28°C，60-90分钟", "分割整形：分成80-120g小面团，滚圆", "最终发酵：35°C，45-60分钟", "表面刷蛋液，撒芝麻", "烘烤：180°C，15-20分钟"],
      time_estimate: { total_time: "3.5小时", active_time: "25分钟", fermentation_time: "2.5小时", baking_time: "20分钟" }
    },
    overnight_process: { type: "隔夜发酵", total_weight_range: [80, 120],
      baker_percentages: { "高筋面粉": 70, "糯米粉": 30, "水": 65, "糖": 15, "盐": 1.5, "酵母": 0.2, "黄油": 8 },
      steps: ["和面：将除黄油外的所有材料混合，揉至扩展阶段", "加入黄油，继续揉至完全阶段", "冷藏发酵：4°C，12-16小时", "回温：室温放置30分钟", "分割整形：分成80-120g小面团，滚圆", "最终发酵：室温，90-120分钟", "表面刷蛋液，撒芝麻", "烘烤：180°C，15-20分钟"],
      time_estimate: { total_time: "18小时", active_time: "25分钟", fermentation_time: "16小时", baking_time: "20分钟" }
    },
    preferment_options: {},
    mold_mapping: { baking_sheet: { dimensions: "烤盘，间距5cm", weight_target: 100, dough_fill_ratio: 1.0 } }
  }
};

const CATEGORY_MAP = {
  ancient: { name: "古代传承", icon: "🏛️", era: "公元前3000年-公元500年", description: "人类最早的发酵面包，简单而营养" },
  medieval: { name: "中世纪经典", icon: "⛪", era: "500-1500", description: "修道院面包传统，黑麦与全麦的黄金时代" },
  industrial: { name: "工业革命", icon: "🏭", era: "1500-1800", description: "现代面包工艺的诞生，标准化生产开始" },
  modern: { name: "现代经典", icon: "🎩", era: "1800-1950", description: "富油面包与披萨文化的全球传播" },
  trending: { name: "当代网红", icon: "🌟", era: "1950年-至今", description: "创新面包与社交媒体爆款" }
};

const CATEGORY_KEY_MAP = {
  "古代传承": "ancient",
  "中世纪经典": "medieval",
  "工业革命": "industrial",
  "现代经典": "modern",
  "当代网红": "trending"
};

class BreadCalculator {
  constructor() {
    this.recipes = RECIPES_DB;
  }

  getAllRecipes() {
    return this.recipes;
  }

  getRecipeById(breadId) {
    return this.recipes[breadId] || null;
  }

  getRecipesByCategory(categoryKey) {
    const catInfo = CATEGORY_MAP[categoryKey];
    if (!catInfo) return [];
    return Object.values(this.recipes).filter(r => r.category === catInfo.name);
  }

  getProcess(recipe, processType) {
    return processType === 'overnight' ? recipe.overnight_process : recipe.standard_process;
  }

  calculateRecipe(breadId, targetWeight, processType = 'standard') {
    const recipe = this.recipes[breadId];
    if (!recipe) throw new Error('配方不存在');

    const process = this.getProcess(recipe, processType);
    const [minW, maxW] = process.total_weight_range;
    if (targetWeight < minW || targetWeight > maxW) {
      console.warn(`建议重量范围: ${minW}-${maxW}g`);
    }

    const totalPercentage = Object.values(process.baker_percentages).reduce((s, p) => s + p, 0);
    const flourWeight = (targetWeight * 100) / totalPercentage;
    const ingredients = {};
    for (const [ing, pct] of Object.entries(process.baker_percentages)) {
      ingredients[ing] = Math.round((flourWeight * pct / 100) * 10) / 10;
    }

    return {
      breadName: recipe.name,
      category: recipe.category,
      origin: recipe.origin,
      difficulty: recipe.difficulty,
      description: recipe.description,
      historical_note: recipe.historical_note,
      targetWeight: targetWeight,
      processType: processType,
      processName: process.type,
      ingredients: ingredients,
      steps: process.steps,
      time_estimate: process.time_estimate,
      preferment_options: recipe.preferment_options,
      mold_mapping: recipe.mold_mapping,
      weightRange: process.total_weight_range
    };
  }

  getFermentationTime(ambientTemp, ambientRH, baseFermentTime, finalFermentTemp = 35) {
    const k = 1.8;
    let baseTime = this._parseTimeRange(baseFermentTime);
    let adjustedBase = baseTime * Math.pow(28 / Math.max(ambientTemp, 10), k);
    if (ambientRH < 60) adjustedBase *= 1.1;
    if (ambientRH > 80) adjustedBase *= 0.9;
    const finalBase = baseTime * 0.6;
    let adjustedFinal = finalBase * Math.pow(finalFermentTemp / Math.max(ambientTemp, 10), k);
    return {
      base: this._formatTimeRange(adjustedBase),
      final: this._formatTimeRange(adjustedFinal),
      baseMinutes: Math.round(adjustedBase),
      finalMinutes: Math.round(adjustedFinal)
    };
  }

  _parseTimeRange(str) {
    const nums = str.match(/(\d+)/g);
    if (!nums || nums.length < 2) return 60;
    const hours = nums[0] * 60;
    return (hours + parseInt(nums[1])) / 2;
  }

  _formatTimeRange(minutes) {
    if (minutes < 60) return `${Math.round(minutes)}分钟`;
    const h = Math.floor(minutes / 60);
    const m = Math.round(minutes % 60);
    return m > 0 ? `${h}小时${m}分钟` : `${h}小时`;
  }

  calculateMoldWeight(moldLength, moldWidth, moldHeight, fillRatio = 0.65) {
    const volume = moldLength * moldWidth * moldHeight;
    return Math.round(volume * fillRatio * 0.7);
  }
}

const breadCalculator = new BreadCalculator();

function showCalculator(presetBreadId) {
  closeModal();
  const recipes = breadCalculator.getAllRecipes();
  let optionsHtml = '';
  for (const [id, r] of Object.entries(recipes)) {
    const selected = id === presetBreadId ? 'selected' : '';
    optionsHtml += `<option value="${id}" ${selected}>${r.name}（${r.origin}）</option>`;
  }

  let moldsHtml = '';
  if (presetBreadId && recipes[presetBreadId]) {
    const recipe = recipes[presetBreadId];
    for (const [moldId, mold] of Object.entries(recipe.mold_mapping)) {
      moldsHtml += `<option value="${mold.weight_target}">${mold.dimensions} → 约${mold.weight_target}g</option>`;
    }
  }

  const modal = document.createElement('div');
  modal.id = 'calculatorModal';
  modal.className = 'modal-overlay';
  modal.innerHTML = `
    <div class="modal-content">
      <div class="modal-header">
        <h3>🍞 面包计算器</h3>
        <button class="modal-close" onclick="closeModal()">&times;</button>
      </div>
      <div class="modal-body">
        <div class="form-group">
          <label>选择面包</label>
          <select id="breadSelect">${optionsHtml}</select>
        </div>
        <div class="form-group">
          <label>目标重量 (g)</label>
          <input type="number" id="weightInput" value="450" min="50" max="2000">
          <span class="form-hint" id="weightHint">建议范围: 450-600g</span>
        </div>
        <div class="form-group">
          <label>制作方式</label>
          <select id="processSelect">
            <option value="standard">当日制作（快速）</option>
            <option value="overnight">隔夜发酵（风味更佳）</option>
          </select>
        </div>
        <div class="form-group">
          <label>环境温度 (°C)</label>
          <input type="number" id="tempInput" value="25" min="10" max="40">
        </div>
        <button class="btn-primary" onclick="calculateAndShow()">开始计算</button>
      </div>
    </div>
  `;
  document.body.appendChild(modal);

  document.getElementById('breadSelect').addEventListener('change', function() {
    const recipe = recipes[this.value];
    if (recipe) {
      const process = breadCalculator.getProcess(recipe, document.getElementById('processSelect').value);
      document.getElementById('weightInput').value = process.total_weight_range[0];
      document.getElementById('weightHint').textContent = `建议范围: ${process.total_weight_range[0]}-${process.total_weight_range[1]}g`;
    }
  });

  document.getElementById('processSelect').addEventListener('change', function() {
    const breadId = document.getElementById('breadSelect').value;
    const recipe = recipes[breadId];
    if (recipe) {
      const process = breadCalculator.getProcess(recipe, this.value);
      document.getElementById('weightInput').value = process.total_weight_range[0];
      document.getElementById('weightHint').textContent = `建议范围: ${process.total_weight_range[0]}-${process.total_weight_range[1]}g`;
    }
  });

  document.getElementById('breadSelect').dispatchEvent(new Event('change'));
}

function calculateAndShow() {
  const breadId = document.getElementById('breadSelect').value;
  const weight = parseInt(document.getElementById('weightInput').value);
  const processType = document.getElementById('processSelect').value;
  const temp = parseInt(document.getElementById('tempInput').value);

  try {
    const result = breadCalculator.calculateRecipe(breadId, weight, processType);
    const fermentTime = breadCalculator.getFermentationTime(temp, 70, result.time_estimate.fermentation_time);
    showResult(result, fermentTime);
  } catch (error) {
    alert('计算错误: ' + error.message);
  }
}

function showResult(result, fermentTime) {
  closeModal();
  const modal = document.createElement('div');
  modal.id = 'resultModal';
  modal.className = 'modal-overlay';

  let ingredientsHtml = '';
  for (const [ing, amount] of Object.entries(result.ingredients)) {
    const recipe = breadCalculator.getRecipeById(Object.keys(breadCalculator.getAllRecipes()).find(k => breadCalculator.getAllRecipes()[k].name === result.breadName));
    const process = recipe ? breadCalculator.getProcess(recipe, result.processType) : null;
    const pct = process ? process.baker_percentages[ing] : 0;
    ingredientsHtml += `
      <div class="ingredient-row">
        <span class="ingredient-name">${ing}</span>
        <span class="ingredient-amount">${amount}g</span>
        <span class="ingredient-pct">${pct}%</span>
      </div>`;
  }

  let stepsHtml = '';
  result.steps.forEach((step, i) => {
    stepsHtml += `<div class="step-item"><span class="step-num">${i + 1}</span><span class="step-text">${step}</span></div>`;
  });

  let prefermentHtml = '';
  if (Object.keys(result.preferment_options).length > 0) {
    for (const [key, opt] of Object.entries(result.preferment_options)) {
      prefermentHtml += `
        <div class="preferment-card">
          <div class="preferment-name">${opt.name}</div>
          <div class="preferment-desc">${opt.description}</div>
          <div class="preferment-detail">比例：${opt.ratio}</div>
          <div class="preferment-detail">方法：${opt.method}</div>
        </div>`;
    }
  }

  let moldsHtml = '';
  for (const [moldId, mold] of Object.entries(result.mold_mapping)) {
    moldsHtml += `<div class="mold-item"><span>${mold.dimensions}</span><span>目标 ${mold.weight_target}g</span></div>`;
  }

  modal.innerHTML = `
    <div class="modal-content modal-large">
      <div class="modal-header">
        <h3>🍞 ${result.breadName} - ${result.targetWeight}g</h3>
        <button class="modal-close" onclick="closeModal()">&times;</button>
      </div>
      <div class="modal-body">
        <div class="result-meta">
          <span class="meta-tag">${result.origin}</span>
          <span class="meta-tag">${result.difficulty}</span>
          <span class="meta-tag">${result.processName}</span>
        </div>
        <p class="result-desc">${result.description}</p>

        <div class="result-section">
          <h4>📋 原料清单</h4>
          <div class="ingredient-list">
            <div class="ingredient-row header">
              <span class="ingredient-name">原料</span>
              <span class="ingredient-amount">重量</span>
              <span class="ingredient-pct">比例</span>
            </div>
            ${ingredientsHtml}
          </div>
        </div>

        <div class="result-section">
          <h4>⏱️ 时间规划</h4>
          <div class="time-grid">
            <div class="time-card"><div class="time-value">${result.time_estimate.total_time}</div><div class="time-label">总时间</div></div>
            <div class="time-card"><div class="time-value">${result.time_estimate.active_time}</div><div class="time-label">操作时间</div></div>
            <div class="time-card"><div class="time-value">${result.time_estimate.fermentation_time}</div><div class="time-label">发酵时间</div></div>
            <div class="time-card"><div class="time-value">${result.time_estimate.baking_time}</div><div class="time-label">烘烤时间</div></div>
          </div>
          <div class="ferment-advice">
            <strong>🌡️ 当前温度发酵建议：</strong>
            基础发酵约 ${fermentTime.base}，最终发酵约 ${fermentTime.final}
          </div>
        </div>

        <div class="result-section">
          <h4>📝 制作步骤</h4>
          <div class="steps-list">${stepsHtml}</div>
        </div>

        ${prefermentHtml ? `<div class="result-section"><h4>🧪 预发酵选项</h4><div class="preferment-list">${prefermentHtml}</div></div>` : ''}

        <div class="result-section">
          <h4>🔧 模具参考</h4>
          <div class="mold-list">${moldsHtml}</div>
        </div>

        <div class="result-actions">
          <button class="btn-primary" onclick="closeModal()">返回</button>
          <button class="btn-secondary" onclick="showCalculator('${Object.keys(breadCalculator.getAllRecipes()).find(k => breadCalculator.getAllRecipes()[k].name === result.breadName)}')">重新计算</button>
        </div>
      </div>
    </div>
  `;
  document.body.appendChild(modal);
}

function showCategory(categoryKey) {
  const catInfo = CATEGORY_MAP[categoryKey];
  if (!catInfo) return;
  const recipes = breadCalculator.getRecipesByCategory(categoryKey);

  let cardsHtml = '';
  recipes.forEach(r => {
    const diffColor = r.difficulty === '新手' ? '#4caf50' : r.difficulty === '中级' ? '#ff9800' : '#e63946';
    cardsHtml += `
      <div class="recipe-card" onclick="showRecipeDetail('${r.bread_id}')">
        <div class="recipe-card-header">
          <h4>${r.name}</h4>
          <span class="difficulty-badge" style="background:${diffColor}">${r.difficulty}</span>
        </div>
        <p class="recipe-card-desc">${r.description}</p>
        <div class="recipe-card-meta">
          <span>📍 ${r.origin}</span>
          <span>📅 ${r.era}</span>
        </div>
      </div>`;
  });

  const modal = document.createElement('div');
  modal.id = 'categoryModal';
  modal.className = 'modal-overlay';
  modal.innerHTML = `
    <div class="modal-content modal-large">
      <div class="modal-header">
        <h3>${catInfo.icon} ${catInfo.name}</h3>
        <button class="modal-close" onclick="closeModal()">&times;</button>
      </div>
      <div class="modal-body">
        <p class="category-desc">${catInfo.description}（${catInfo.era}）</p>
        <div class="recipe-grid">${cardsHtml}</div>
      </div>
    </div>
  `;
  document.body.appendChild(modal);
}

function showRecipeDetail(breadId) {
  const recipe = breadCalculator.getRecipeById(breadId);
  if (!recipe) return;

  const process = recipe.standard_process;
  const diffColor = recipe.difficulty === '新手' ? '#4caf50' : recipe.difficulty === '中级' ? '#ff9800' : '#e63946';

  const modal = document.createElement('div');
  modal.id = 'recipeDetailModal';
  modal.className = 'modal-overlay';
  modal.innerHTML = `
    <div class="modal-content modal-large">
      <div class="modal-header">
        <h3>${recipe.name}</h3>
        <button class="modal-close" onclick="closeModal()">&times;</button>
      </div>
      <div class="modal-body">
        <div class="result-meta">
          <span class="meta-tag">${recipe.origin}</span>
          <span class="difficulty-badge" style="background:${diffColor}">${recipe.difficulty}</span>
          <span class="meta-tag">${recipe.category}</span>
        </div>
        <p class="result-desc">${recipe.description}</p>
        <div class="historical-note">
          <strong>📜 历史背景：</strong>${recipe.historical_note}
        </div>
        <div class="result-section">
          <h4>⏱️ 时间概览（当日制作）</h4>
          <div class="time-grid">
            <div class="time-card"><div class="time-value">${process.time_estimate.total_time}</div><div class="time-label">总时间</div></div>
            <div class="time-card"><div class="time-value">${process.time_estimate.active_time}</div><div class="time-label">操作时间</div></div>
            <div class="time-card"><div class="time-value">${process.time_estimate.fermentation_time}</div><div class="time-label">发酵时间</div></div>
            <div class="time-card"><div class="time-value">${process.time_estimate.baking_time}</div><div class="time-label">烘烤时间</div></div>
          </div>
        </div>
        <div class="result-section">
          <h4>📋 原料比例（烘焙百分比）</h4>
          <div class="ingredient-list">
            <div class="ingredient-row header">
              <span class="ingredient-name">原料</span>
              <span class="ingredient-pct">比例</span>
            </div>
            ${Object.entries(process.baker_percentages).map(([ing, pct]) => `
              <div class="ingredient-row">
                <span class="ingredient-name">${ing}</span>
                <span class="ingredient-pct">${pct}%</span>
              </div>`).join('')}
          </div>
        </div>
        <div class="result-section">
          <h4>📝 制作步骤（当日制作）</h4>
          <div class="steps-list">
            ${process.steps.map((s, i) => `<div class="step-item"><span class="step-num">${i + 1}</span><span class="step-text">${s}</span></div>`).join('')}
          </div>
        </div>
        <div class="result-actions">
          <button class="btn-primary" onclick="closeModal(); showCalculator('${breadId}')">开始计算</button>
          <button class="btn-secondary" onclick="closeModal(); showCategory('${CATEGORY_KEY_MAP[recipe.category]}')">返回列表</button>
        </div>
      </div>
    </div>
  `;
  document.body.appendChild(modal);
}

function viewHistory() {
  const modal = document.createElement('div');
  modal.id = 'historyModal';
  modal.className = 'modal-overlay';
  modal.innerHTML = `
    <div class="modal-content modal-large">
      <div class="modal-header">
        <h3>📜 面包文化历史之旅</h3>
        <button class="modal-close" onclick="closeModal()">&times;</button>
      </div>
      <div class="modal-body">
        <div class="timeline">
          <div class="timeline-item" onclick="closeModal(); showCategory('ancient')">
            <div class="timeline-dot"></div>
            <div class="timeline-content">
              <h4>🏛️ 古代传承（公元前3000年-公元500年）</h4>
              <p>古埃及人最早掌握发酵技术，创造了人类第一种发酵面包。扁平面包成为中东和地中海地区的主食。</p>
            </div>
          </div>
          <div class="timeline-item" onclick="closeModal(); showCategory('medieval')">
            <div class="timeline-dot"></div>
            <div class="timeline-content">
              <h4>⛪ 中世纪经典（500-1500年）</h4>
              <p>欧洲修道院发展出独特的黑麦面包工艺，全麦面包成为普通民众的主要食物。</p>
            </div>
          </div>
          <div class="timeline-item" onclick="closeModal(); showCategory('industrial')">
            <div class="timeline-dot"></div>
            <div class="timeline-content">
              <h4>🏭 工业革命（1500-1800年）</h4>
              <p>法国法棍、英国吐司、意大利佛卡夏在这一时期定型，标准化生产开始普及。</p>
            </div>
          </div>
          <div class="timeline-item" onclick="closeModal(); showCategory('modern')">
            <div class="timeline-dot"></div>
            <div class="timeline-content">
              <h4>🎩 现代经典（1800-1950年）</h4>
              <p>布里欧修等富油面包流行，那不勒斯披萨随意大利移民传播到全世界。</p>
            </div>
          </div>
          <div class="timeline-item" onclick="closeModal(); showCategory('trending')">
            <div class="timeline-dot"></div>
            <div class="timeline-content">
              <h4>🌟 当代网红（1950年-至今）</h4>
              <p>夏巴塔、山姆麻薯面包等创新品类在社交媒体上爆红，面包文化持续演变。</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
  document.body.appendChild(modal);
}

function closeModal() {
  document.querySelectorAll('.modal-overlay').forEach(m => m.remove());
}

document.addEventListener('click', function(e) {
  if (e.target.classList.contains('modal-overlay')) {
    closeModal();
  }
});

document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') closeModal();
});

// 绑定计算器按钮
document.addEventListener('DOMContentLoaded', function() {
  const btn = document.getElementById('startCalculator');
  if (btn) btn.onclick = function() { showCalculator(); };
});
