import type { ProjectOverlay } from "../types";

const thbNote = "价格以 THB 计，与开发商价格表一致。";

export const zhNewB: Record<string, ProjectOverlay> = {
  "lamai-lagoon-residences": {
    tagline: "距海滩约 500 米的公寓，泻湖风格泳池。",
    theme: { label: "海蓝" },
    kindLabel: "公寓",
    title: "拉迈宽敞公寓",
    summary: "1–3 卧室公寓，距海滩约 500 米，配泻湖风格泳池与热带花园。岛上自己的家，享度假村般的便利。",
    intro: [
      "1–3 卧室公寓，距海滩约 500 米，配泻湖风格泳池与热带花园 — 4 栋低层建筑共 91 个单元。",
      "价格含家具与拎包入住装修。社区内有泳池、健身房和桑拿、78 个车位、电动车充电桩、门禁与 24 小时安保。部分单元提供外国人永久产权。",
    ],
    location: { label: "拉迈，苏梅岛", proximity: "距海滩约 500 米（开发商数据）" },
    ownershipNote: "永久产权。部分单元属外国人配额（Foreign Freehold）；1 卧和 2 卧的起价为泰国人配额。外国人永久产权最低价单元：6,632,080 THB。",
    bedroomsLabel: "1、2 或 3 卧室",
    areaLabel: "67.61–157.98 平方米",
    totalUnits: { label: "套公寓，4 栋楼" },
    unitTypes: [
      { label: "1间卧室", area: "67.61–96.52 平方米", note: "外国人永久产权 6,632,080 THB 起" },
      { label: "2间卧室", area: "101.76–130.11 平方米" },
      { label: "3间卧室", area: "157.98 平方米", note: "B-101 单元，泳池景" },
    ],
    highlights: [
      { title: "一卧室就很宽敞", text: "67.61 平方米起 — 比普通开间更适合居家办公和长住。" },
      { title: "距海滩约 500 米", text: "据开发商介绍，清晨散步到海边可以成为日常。" },
      { title: "泳池、健身房与桑拿", text: "在社区内放松和锻炼，无需打理自家泳池和花园。" },
      { title: "外国人永久产权", text: "部分单元可由外国人完整持有，视剩余配额而定。" },
    ],
    keyFacts: [
      { label: "位置", value: "拉迈，距海滩约 500 米" },
      { label: "户型", value: "1、2 或 3 卧室" },
      { label: "社区", value: "91 套公寓，4 栋低层楼" },
      { label: "产权", value: "永久产权" },
      { label: "竣工", value: "计划 2028 年底" },
    ],
    features: ["泻湖风格泳池", "健身房", "桑拿", "热带花园", "78 个车位", "电动车充电桩", "24 小时安保"],
    standard: {
      included: ["家具", "拎包入住装修"],
      note: "竣工后交付即可入住。价格表所列景观：泳池、花园与泳池、山景、城景、花园。",
    },
    costs: [
      { label: "物业费", value: "每月 60 THB/平方米，预付一年 — 例如 72.88 平方米：每月约 4,373 THB" },
      { label: "维修基金", value: "一次性 600 THB/平方米 — 72.88 平方米为 43,728 THB" },
      { label: "水电表", value: "水表 10,000 THB，电表 10,000 THB" },
      { label: "产权过户", value: "费用由买家承担 — 金额待确认" },
    ],
    payment: {
      intro: "预订金 50,000 THB；是否计入房价以合同为准。",
      stages: [{ label: "30 天内" }, { label: "第一期" }, { label: "第二期" }, { label: "第三期" }, { label: "过户时" }],
      notes: ["15% + 15% + 10% 分期在 9 个月内支付。"],
    },
    completion: "计划竣工：2028 年底。",
    neighbourhoodTitle: "拉迈 — 海滩与日常",
    neighbourhood: [
      { title: "散步与游泳的海滩", text: "绵长的海湾，中段水较深，氛围比查汶更安静。" },
      { title: "傍晚的本地美食", text: "拉迈夜市、Lamai Night Plaza 与周日步行街。" },
      { title: "两所国际学校", text: "Windfield International School 与 Lamai International School。" },
      { title: "海滩俱乐部与海边午餐", text: "拉迈北部的 Beach Republic 与海滩上的 Baobab；市中心有按摩店。" },
      { title: "活力一周", text: "Punch it Gym 的泰拳、Punch it Performance 的健身，以及 Shi Shi Samui 的网球与匹克球。" },
      { title: "短途出游", text: "祖父祖母石、Lamai Viewpoint 与小海湾 Silver Beach。" },
    ],
    images: [
      { alt: "圆润建筑之间的泻湖风格泳池", caption: "泻湖泳池" },
      { alt: "棕榈间带圆形阳台的低层建筑", caption: "花园中的楼宇" },
      { alt: "木质点缀的立面与绿植中的躺椅", caption: "立面" },
      { alt: "热带花园上方的阳台", caption: "阳台与花园" },
      { alt: "窗外是绿植的明亮卧室", caption: "卧室" },
      { alt: "带独立浴缸的浴室", caption: "浴室" },
    ],
    exchangeNote: thbNote,
    toConfirm: ["配额标注（FQ / TQ）与单元房源", "预订金是否计入房价", "产权过户费用"],
  },

  "lamai-tropical-villas": {
    tagline: "3 居室泳池别墅，890万 THB 起。",
    theme: { label: "竹" },
    kindLabel: "别墅",
    title: "拉迈带私人泳池的 3 居室别墅",
    summary: "3 间卧室、3 间浴室的别墅，自带泳池，位于拉迈较安静的区域。其中一种户型可看海景。",
    intro: [
      "3 间卧室、3 间浴室的别墅，每栋都有 3.5 × 6.4 米的私人泳池，位于拉迈较安静的区域。其中一种户型可看海景。",
      "同一开发商的 1–2 居室房屋我们以 TIVA Lamai 单独介绍。图库中的照片来自开发商的介绍资料，展示的是 1–2 居室别墅——3 居室别墅的效果图可应询提供。",
    ],
    location: { label: "拉迈，苏梅岛" },
    ownershipNote: "租赁产权 — 所示价格已含土地租金。租期与条件待确认。",
    bedroomsLabel: "3 间卧室",
    areaLabel: "201–215 平方米",
    unitTypes: [
      { label: "3 间卧室", bathrooms: "3 间浴室", area: "201–215 平方米（含户外区域），地块 233–407 平方米" },
      { label: "3 间卧室，海景", bathrooms: "3 间浴室", area: "201–215 平方米（含户外区域）", note: "价格已含 100,000 THB 折扣" },
    ],
    highlights: [
      { title: "适合家庭的空间", text: "201–215 平方米（含户外区域），3 间卧室和 3 间浴室。" },
      { title: "私人泳池", text: "每栋别墅配 3.5 × 6.4 米泳池。" },
      { title: "海景户型", text: "其中一种户型可看海景——980万 THB，已含 100,000 THB 折扣。" },
      { title: "拉迈较安静的区域", text: "地块 233–407 平方米，房前 1–2 个车位。" },
    ],
    keyFacts: [
      { label: "位置", value: "苏梅岛拉迈" },
      { label: "户型", value: "3 间卧室，3 间浴室" },
      { label: "地块", value: "233–407 平方米" },
      { label: "产权形式", value: "租赁产权，含土地租金" },
      { label: "海景", value: "其中一种户型" },
    ],
    features: ["私人泳池 3.5 × 6.4 米", "24 小时保安和监控", "电子门锁和门感应器", "房前 1–2 个车位"],
    standard: {
      included: ["土地租金（含在价格内）", "私人泳池", "24 小时保安和监控"],
      excluded: ["水电费"],
      note: "房前 1–2 个车位。家具待确认。",
    },
    costs: [
      { label: "含土地租金", value: "建筑 6,900,000 THB + 土地租金 2,000,000 THB；海景户型土地租金 3,000,000 THB。" },
      { label: "公共费用", value: "待确认；水电费另计" },
    ],
    payment: {
      intro: "价格表所列预订金：100,000 THB。可分期付款 — 现行付款计划与交付日期待确认。",
      notes: ["建筑款首期：15%——1,035,000 THB。"],
    },
    completion: "交付日期需与开发商确认。",
    neighbourhoodTitle: "拉迈 — 海滩与日常",
    neighbourhood: [
      { title: "适合游泳的海滩", text: "绵长弯曲的海湾，中段水较深，节奏比查汶更舒缓。" },
      { title: "三个市场，三个夜晚", text: "拉迈夜市、Lamai Night Plaza 与 Lotus’s Lamai 旁的市场。" },
      { title: "两所国际学校", text: "Windfield International School（英式与法式课程）与 Lamai International School。" },
      { title: "去哪儿玩", text: "祖父祖母石、带 Valentine Stone 的 Lamai Viewpoint、Overlap Stone 与拉迈寺。" },
      { title: "海滩俱乐部与水疗", text: "Zephyr 与 Brio Beach Club；The Lamai Samui 的 Le SPA 与 ASTROCOCO。" },
      { title: "每天运动", text: "Samui Fitness Lab（CrossFit、HYROX）、Punch it Performance、Punch it Gym 与 Wech Pinyo Muay Thai。" },
    ],
    images: [
      { alt: "绿色山丘前带泳池和户外餐区的茅草屋顶别墅", caption: "带泳池的别墅——1–2 居室户型效果图" },
      { alt: "带躺椅和餐桌的露台，远眺林木覆盖的山丘", caption: "露台——1–2 居室户型效果图" },
      { alt: "带沙发的客厅和吧台厨房", caption: "客厅连厨房——1–2 居室户型效果图" },
      { alt: "带藤编灯具的卧室", caption: "卧室——1–2 居室户型效果图" },
      { alt: "双台盆与椭圆镜的浴室", caption: "浴室——1–2 居室户型效果图" },
    ],
    exchangeNote: "价格以泰铢计。",
    toConfirm: ["租期及条件", "付款计划和交房时间", "别墅的具体位置", "海景户型房源", "3 居室别墅效果图", "公共费用和家具"],
  },

  "lamai-panorama-villas": {
    tagline: "可选绿景或海景的泳池别墅。",
    theme: { label: "天蓝" },
    kindLabel: "别墅",
    title: "拉迈私人泳池别墅",
    summary: "2 或 3 卧热带别墅，大露台与私人泳池。可选绿意景观或海景全景。",
    intro: [
      "2 或 3 卧热带别墅，大露台与私人泳池。可选绿意景观或海景全景。",
      "每间卧室独立卫浴，另有独立卫生间。价格含增值税、厨房、空调、泳池基础过滤和建筑许可；家具需另付费。",
    ],
    location: { label: "拉迈，苏梅岛" },
    ownershipNote: "租赁产权 — 土地租赁 30 年，另付：每年 70,000 THB。",
    bedroomsLabel: "2 或 3 卧室",
    areaLabel: "216.1–297.2 平方米",
    unitTypes: [
      { label: "2间卧室，花园景", bathrooms: "2 卫 + 卫生间", area: "216.1 平方米，其中室内 123.8 平方米" },
      { label: "2间卧室，海景", bathrooms: "2 卫 + 卫生间", area: "216.1 平方米，其中室内 123.8 平方米" },
      { label: "3间卧室，花园景", bathrooms: "3 卫 + 卫生间", area: "297.2 平方米，其中室内 181.25 平方米" },
      { label: "3间卧室，海景", bathrooms: "3 卫 + 卫生间", area: "297.2 平方米，其中室内 181.25 平方米" },
    ],
    highlights: [
      { title: "四种房型", text: "两卧住宅 790万 THB 起；多付 100万 THB 可享海景，或得到第三间花园景卧室。" },
      { title: "宽敞的户外空间", text: "图纸显示户外面积 92.3 / 115.95 平方米 — 露台、泳池与有顶休闲区。" },
      { title: "每间卧室独立卫浴", text: "另有独立卫生间 — 方便家人和宾客。" },
      { title: "私人泳池与车位", text: "泳池 23.8 / 28.9 平方米；大户型可停两辆车。" },
    ],
    keyFacts: [
      { label: "位置", value: "拉迈，苏梅岛" },
      { label: "房型", value: "2 或 3 卧；花园景或海景" },
      { label: "土地", value: "约 300–500 平方米，视地块而定" },
      { label: "产权", value: "租赁产权，30 年" },
      { label: "泳池", value: "23.8 / 28.9 平方米" },
    ],
    features: ["私人泳池", "露台与有顶休闲区", "车位：1 或 2 个", "厨房", "空调"],
    standard: {
      included: ["增值税", "厨房", "空调", "泳池基础过滤", "建筑许可"],
      excluded: ["家具", "土地租金"],
    },
    costs: [{ label: "土地租金", value: "每年 70,000 THB，每 3 年预付：210,000 THB" }],
    payment: {
      intro: "预订金 500,000 THB，计入房价。按施工进度分期：",
      stages: [{ label: "第一期" }, { label: "第二期" }, { label: "第三期" }, { label: "第四期" }, { label: "交付后" }],
      notes: ["790万 THB 的房屋首期 30% 为 2,370,000 THB；扣除预订金后为 1,870,000 THB。"],
    },
    completion: "按施工进度付款；交付日期待确认。",
    neighbourhoodTitle: "拉迈 — 海滩与日常",
    neighbourhood: [
      { title: "适合游泳的海滩", text: "绵长弯曲的海湾，中段水较深，节奏比查汶更舒缓。" },
      { title: "三个夜市", text: "拉迈夜市、Lamai Night Plaza 与 Lotus’s Lamai 旁的市场。" },
      { title: "两所国际学校", text: "Windfield International School 与 Lamai International School。" },
      { title: "短途出游", text: "祖父祖母石、Lamai Viewpoint、Overlap Stone 与拉迈寺；另找一天去 Silver Beach。" },
      { title: "海滩俱乐部与水疗", text: "Zephyr 与 Brio Beach Club；The Lamai Samui 的 Le SPA 与 ASTROCOCO。" },
    ],
    images: [
      { alt: "别墅旁可眺望大海和棕榈的无边泳池", caption: "海景泳池" },
      { alt: "绿色群山前带泳池和花园的白色别墅", caption: "从花园看别墅" },
    ],
    exchangeNote: thbNote,
    toConfirm: ["交付日期", "所选地块的面积", "海景房型房源", "家具价格"],
  },

  "lamai-park-villas": {
    tagline: "3–4 卧住宅。2026 年 11 月起交付。",
    theme: { label: "苔绿" },
    kindLabel: "别墅",
    title: "拉迈私人泳池别墅",
    summary: "热带绿意中拥有宽敞公共空间的小型社区。3–4 卧住宅，配露台与私人泳池。",
    intro: [
      "热带绿意中拥有宽敞公共空间的小型社区，约 5 分钟到海滩。3–4 卧住宅，配露台与私人泳池。",
      "开发商规划了共享办公、咖啡馆、公园、儿童游乐场和运动场地。开发商提供最高为价格 50%、最长 5 年的分期。",
    ],
    location: { label: "拉迈，苏梅岛", proximity: "约 5 分钟到海滩（开发商数据）" },
    ownershipNote: "永久产权或租赁产权 — 条件视买家而定。所选房型的租期与价格待确认。",
    bedroomsLabel: "3 或 4 卧室",
    areaLabel: "206–234 平方米",
    unitTypes: [
      { label: "3间卧室", area: "206–220 平方米，土地 453–505 平方米", note: "别墅 C7、C8（1440万 THB）与 B6（1550万 THB）" },
      { label: "4间卧室", area: "234 平方米，土地 420 平方米", note: "别墅 A13、A14、A15" },
    ],
    highlights: [
      { title: "适合长住的空间", text: "206–234 平方米、3 或 4 卧 — 可接待宾客，也可设独立书房。" },
      { title: "私家户外", text: "24.5 平方米泳池与 89–100 平方米露台 — 用餐、躺椅与户外生活。" },
      { title: "配套齐全的社区", text: "按开发商规划 — 共享办公、咖啡馆、公园、儿童游乐场与运动场地。" },
      { title: "付款分散", text: "签约付 25%，交付付 25%，其余最高 50% 可分期最长 5 年。" },
    ],
    keyFacts: [
      { label: "位置", value: "拉迈，约 5 分钟到海滩" },
      { label: "房型", value: "3 或 4 卧室" },
      { label: "土地", value: "420–505 平方米" },
      { label: "产权", value: "永久产权或租赁产权" },
      { label: "交付", value: "2026 年 11 月起" },
    ],
    features: ["私人泳池 24.5 平方米", "露台 89–100 平方米", "车位 25–27 平方米", "共享办公与咖啡馆", "公园与儿童游乐场"],
    standard: {
      included: ["私人泳池", "车位"],
      note: "效果图展示室内设计理念。家具与配置需向开发商确认。",
    },
    costs: [
      { label: "永久产权 / 租赁产权", value: "所选房型的购买条件、租期与价格待确认" },
      { label: "费用", value: "法律与交易费用及物业费待确认" },
      { label: "开发商分期", value: "最高为价格的 50%，最长 5 年；利率、费用与担保另议" },
    ],
    payment: {
      stages: [{ label: "签约时" }, { label: "交钥匙时" }, { label: "开发商分期（最长 5 年）" }],
      notes: ["以 14,400,000 THB 为例：签约和交付时各付 3,600,000 THB；分期最高 7,200,000 THB。"],
    },
    completion: "2026 年 11 月起交付；所选别墅的交付时间以合同为准。",
    neighbourhoodTitle: "拉迈 — 海滩与日常",
    neighbourhood: [
      { title: "沙滩海湾", text: "海滩中段水较深；沙滩上的餐厅让您可以在海边待上一整天。" },
      { title: "本地美食", text: "拉迈夜市、Lamai Night Plaza 与 Lotus’s Lamai 旁的市场。" },
      { title: "两所国际学校", text: "Windfield International School 与 Lamai International School。" },
      { title: "海滩午餐", text: "海边的 Baobab 与带休闲区的 Beach Republic；市中心有按摩店。" },
      { title: "全年运动", text: "Punch it Gym 的泰拳与带空调的 Punch it Performance。" },
      { title: "短途出游", text: "祖父祖母石、Lamai Viewpoint 与小海湾 Silver Beach。" },
    ],
    images: [
      { alt: "花园中的泳池与茅草顶凉亭", caption: "泳池与凉亭" },
      { alt: "带石墙、泳池和凉亭的两层别墅", caption: "泳池别墅" },
      { alt: "内部道路旁热带植物间的两层别墅", caption: "社区" },
      { alt: "白色沙发和面向花园窗户的客厅", caption: "客厅" },
      { alt: "可看到泳池的厨房台面", caption: "泳池景厨房" },
      { alt: "长餐桌与藤编灯具的餐厅", caption: "餐厅" },
      { alt: "混凝土墙卧室，可通往阳台", caption: "卧室" },
      { alt: "带岛台和上楼楼梯的厨房", caption: "厨房" },
    ],
    exchangeNote: "价格以 THB 计。房屋面积不含全部露台和户外部分。",
    toConfirm: ["所选别墅的产权形式（永久 / 租赁）、租期与价格", "家具与配置", "法律、交易与物业费用", "分期条件"],
  },

  "lamai-family-villas": {
    tagline: "16 栋 3 卧单层泳池别墅。",
    theme: { label: "陶土" },
    kindLabel: "别墅",
    title: "拉迈私人泳池别墅",
    summary: "热带绿意中 16 栋单层别墅的小型社区。三间带卫浴的卧室、开放式客厅与厨房，以及大露台。",
    intro: [
      "热带绿意中 16 栋单层别墅的小型社区。三间带卫浴的卧室、开放式客厅与厨房，以及大露台 — 适合与家人或朋友同住。",
      "客厅、厨房与餐区共 52 平方米，卧室 22.6、20.3 与 14.9 平方米。泳池 32.6 平方米，露台 64.5 平方米，车库 26 平方米及储物间；土地约 420 至 674.6 平方米。",
    ],
    location: { label: "拉迈，苏梅岛" },
    ownershipNote: "土地租赁（租赁产权）至 2055 年。确切期限与条件以合同为准。",
    bedroomsLabel: "3 卧室",
    areaLabel: "共 267.7 平方米",
    totalUnits: { label: "栋单层别墅" },
    unitTypes: [
      { label: "3间卧室", bathrooms: "3 卫 + 客用卫生间", area: "267.7 平方米（含露台、泳池与车库）", note: "视地块 8,862,500–10,291,250 THB（约 420–674.6 平方米）；A 与 B 户型" },
    ],
    highlights: [
      { title: "一家人或三对伴侣都有私密空间", text: "3 间卧室、3 个独立卫浴；客厅旁另有客用卫生间。" },
      { title: "52 平方米公共空间", text: "客厅、厨房与餐区 — 可一起下厨，也放得下大餐桌。" },
      { title: "泳池 32.6 平方米，露台 64.5 平方米", text: "户外早餐、躺椅与水边晚餐 — 无需与他人共享。" },
      { title: "仅 16 栋，全部单层", text: "私密的规模，所有空间在同一层。" },
    ],
    keyFacts: [
      { label: "位置", value: "拉迈，苏梅岛" },
      { label: "户型", value: "3 卧、3 卫、卫生间" },
      { label: "土地", value: "约 420–674.6 平方米" },
      { label: "产权", value: "租赁产权至 2055 年" },
      { label: "施工", value: "约 6–8 个月" },
    ],
    features: ["私人泳池 32.6 平方米", "露台 64.5 平方米", "车库 / 车棚 26 平方米", "储物间 6 平方米", "单层"],
    standard: {
      included: ["私人泳池", "车库或车棚", "储物间"],
      note: "配置与装修标准以合同为准。",
    },
    costs: [
      { label: "土地租金", value: "每年约 60,000–90,000 THB。2030 年 11 月前免租，之后预付 5 年，每 5 年上涨 5%。" },
      { label: "公共费用", value: "每年 30,000 THB — 公共区域与垃圾清运" },
      { label: "水电", value: "另行计费" },
    ],
    payment: {
      stages: [{ label: "预订" }, { label: "签订合同" }, { label: "结构" }, { label: "装修" }, { label: "交付" }],
      notes: ["最低价别墅（8,862,500 THB）预订金为 886,250 THB。"],
    },
    completion: "约 6–8 个月；时间与配置待确认。",
    neighbourhoodTitle: "拉迈 — 海滩、本地生活与活力日常",
    neighbourhood: [
      { title: "适合散步和游泳的海滩", text: "绵长的海湾；中段离岸较近处水就变深。具体视天气和海浪而定。" },
      { title: "三个夜晚好去处", text: "拉迈夜市、Lamai Night Plaza 与 VIA Village。" },
      { title: "两所国际学校", text: "Windfield（英式与法式课程）与面向 3–11 岁儿童的 Lamai International School。" },
      { title: "海滩俱乐部与水疗", text: "Brio 与 Zephyr Beach Club；The Lamai Samui 的 Le SPA。" },
      { title: "日常所需一应俱全", text: "拉迈的 Lotus’s 与 Makro、餐厅、药店与各类服务。" },
    ],
    images: [
      { alt: "树荫下带泳池和草坪的单层别墅", caption: "从花园看别墅" },
      { alt: "别墅玻璃客厅前的泳池", caption: "泳池与露台" },
      { alt: "带有顶车位的别墅", caption: "车道与车库" },
      { alt: "带餐区和厨房岛台的客厅", caption: "客厅与餐区" },
      { alt: "落地玻璃面向花园的卧室", caption: "卧室" },
      { alt: "带独立浴缸和双台盆的浴室", caption: "浴室" },
    ],
    exchangeNote: thbNote,
    toConfirm: ["确切租期与条件", "施工时间", "配置", "地块房源与价格"],
  },

  "lamai-central-villas": {
    tagline: "6 栋泳池别墅，距海滩约 200 米。含家具。",
    theme: { label: "黏土" },
    kindLabel: "别墅",
    title: "拉迈中心私人泳池别墅",
    summary: "6 栋两卧别墅的小型社区，距海滩约 200 米。热带风格室内、私人泳池与全套家具 — 适合度假或出租。",
    intro: [
      "6 栋两卧别墅的小型社区，位于拉迈中心，距海滩约 200 米。热带风格室内、私人泳池与全套家具。",
      "1 分钟到餐厅和商店，3 分钟到夜市，步行 5 分钟到海滩。拎包入住交付，泳池旁设户外淋浴。",
    ],
    location: { label: "拉迈中心，苏梅岛", proximity: "距海滩约 200 米（开发商数据）" },
    ownershipNote: "租赁产权 — 土地租赁 30 年。租金另付：每月 6,900–8,700 THB。",
    bedroomsLabel: "2 卧室",
    areaLabel: "室内 70–73 平方米",
    totalUnits: { label: "栋别墅" },
    unitTypes: [
      { label: "2间卧室，别墅 2、4、6", area: "室内 70–73 平方米，露台 14–20 平方米，土地 162–197 平方米" },
      { label: "2间卧室，别墅 1、3、5", area: "室内 71 平方米，露台 20 平方米，土地 189–204 平方米" },
    ],
    highlights: [
      { title: "距海滩约 200 米", text: "海边晨间咖啡、沙滩漫步，无需交通工具。" },
      { title: "仅 6 栋", text: "小型社区，每栋别墅都有私人泳池。" },
      { title: "含家具", text: "拎包入住 — 首次入住前少操心、少采购。" },
      { title: "步行即达拉迈中心", text: "1 分钟到餐厅和商店，3 分钟到夜市，5 分钟到海滩。" },
    ],
    keyFacts: [
      { label: "位置", value: "拉迈中心，距海滩约 200 米" },
      { label: "户型", value: "2 卧室" },
      { label: "土地", value: "162–204 平方米" },
      { label: "产权", value: "租赁产权，30 年" },
      { label: "施工", value: "开工后 7 个月" },
    ],
    features: ["私人泳池", "户外淋浴", "露台 14–20 平方米", "含家具", "拎包入住"],
    standard: {
      included: ["家具", "拎包入住装修", "私人泳池", "户外淋浴"],
      excluded: ["土地租金"],
    },
    costs: [{ label: "年度土地租金", value: "视别墅 82,800–104,400 THB。支付计划及可能的上涨待确认。" }],
    payment: {
      stages: [
        { label: "预订" },
        { label: "登记与开工" },
        { label: "地基" },
        { label: "楼板与屋顶" },
        { label: "室内装修" },
        { label: "交钥匙" },
      ],
      notes: ["最低价别墅预订金为 720,000 THB。"],
    },
    completion: "开工后 7 个月。",
    neighbourhoodTitle: "拉迈 — 海滩与日常",
    neighbourhood: [
      { title: "散步与游泳的海滩", text: "绵长的海湾，中段水较深，节奏比查汶更舒缓。" },
      { title: "傍晚的街头美食", text: "拉迈夜市、Lamai Night Plaza 与 Lotus’s Lamai 旁的市场。" },
      { title: "两所国际学校", text: "Windfield International School 与 Lamai International School。" },
      { title: "放松与运动", text: "海滩俱乐部与海边餐厅，如 Baobab；Punch it Gym 的泰拳。" },
      { title: "短途出游", text: "祖父祖母石、Lamai Viewpoint 与小海湾 Silver Beach。" },
    ],
    images: [
      { alt: "茅草屋顶、拱形窗、露台带泳池的别墅", caption: "泳池别墅" },
      { alt: "别墅之间带露台和竹篱笆的小路", caption: "社区小路" },
      { alt: "别墅旁木平台上的椭圆形泳池", caption: "木平台泳池" },
      { alt: "竹天花下带厨房的客厅", caption: "客厅与厨房" },
      { alt: "带圆形沙发和拱门的客厅", caption: "客厅" },
      { alt: "带拱形壁龛和背光床的卧室", caption: "卧室" },
      { alt: "带木台盆和拱形窗的浴室", caption: "浴室" },
      { alt: "黄昏中小路亮灯的社区", caption: "傍晚的社区" },
    ],
    exchangeNote: thbNote,
    toConfirm: ["开工时间", "租金支付计划及可能的上涨", "别墅房源"],
  },
  "tiva-lamai": {
    "tagline": "21 栋带泳池别墅，1 或 2 间卧室，369万 THB 起。",
    "theme": {
      "label": "晨光"
    },
    "kindLabel": "别墅",
    "title": "距拉迈海滩 250 米的私人泳池别墅",
    "summary": "小型社区，共 21 栋带私人泳池的别墅，距拉迈海滩约 250 米。户型为 1 或 2 间卧室，露台 50–80 平方米。",
    "intro": [
      "TIVA 是一个小型社区，共 21 栋带私人泳池的别墅，占地 4,800 平方米，距拉迈海滩约 250 米。夜市、拉迈寺和 Lotus’s 超市均在步行范围内。",
      "名称寓意光的时光——从日出到日落。房屋向阳光、微风和绿意敞开，室内融合木材、天然材料和温暖的大地色调。",
      "社区包括 19 栋一居室的 Mira 别墅和 2 栋两居室的 Aura 别墅。每栋都有私人泳池、与客厅相连的大露台，以及带独立卫浴、可望见泳池的卧室。"
    ],
    "location": {
      "label": "苏梅岛拉迈",
      "proximity": "距拉迈海滩约 250 米（据开发商）"
    },
    "ownershipNote": "租赁产权——土地租金已包含在所示价格中。租期及条件待确认。",
    "bedroomsLabel": "1 或 2 间卧室",
    "areaLabel": "100–160 平方米（室内 38.5–67.6 平方米）",
    "totalUnits": {
      "label": "社区共 21 栋别墅"
    },
    "unitTypes": [
      {
        "label": "Mira — 1 间卧室",
        "bathrooms": "1 间浴室",
        "area": "100 平方米：卧室 12.5 平方米、客厅连厨房 18 平方米、露台 50 平方米、泳池 11.5 平方米；地块 150–200 平方米",
        "note": "含家具套餐：4,290,000 THB"
      },
      {
        "label": "Aura — 2 间卧室",
        "bathrooms": "2 间浴室",
        "area": "160 平方米：卧室 14 和 12.6 平方米、客厅连厨房 25 平方米、露台 80 平方米、泳池 12.4 平方米；地块 270–292 平方米",
        "note": "含家具套餐：6,290,000 THB"
      }
    ],
    "highlights": [
      {
        "title": "距海滩 250 米",
        "text": "拉迈海滩约 250 米，夜市约 300 米，拉迈寺约 400 米，Lotus’s 约 450 米——全部步行可达。"
      },
      {
        "title": "小房子，大户外",
        "text": "Mira 别墅 100 平方米中有 61.5 平方米是露台和泳池——客厅直通水边。"
      },
      {
        "title": "卧室面向泳池",
        "text": "每间卧室都有独立浴室和朝向私人泳池的窗户。"
      },
      {
        "title": "安全的社区",
        "text": "全天候保安和监控、安全停车场、电子门锁和磁感应器。"
      }
    ],
    "keyFacts": [
      {
        "label": "位置",
        "value": "拉迈，距海滩约 250 米"
      },
      {
        "label": "社区",
        "value": "21 栋别墅，占地 4,800 平方米"
      },
      {
        "label": "户型",
        "value": "1 间卧室（Mira）或 2 间卧室（Aura）"
      },
      {
        "label": "每栋地块",
        "value": "150–292 平方米"
      },
      {
        "label": "产权形式",
        "value": "租赁产权，含土地租金"
      }
    ],
    "features": [
      "私人泳池 11.5–12.4 平方米",
      "露台 50–80 平方米",
      "带独立卫浴的泳池景观卧室",
      "24 小时保安和监控",
      "24 小时安全停车",
      "电子门锁和磁感应器"
    ],
    "standard": {
      "included": [
        "土地租金（含在价格内）",
        "私人泳池",
        "电子门锁",
        "磁感应器"
      ],
      "excluded": [
        "家具套餐（含家具价格另列）",
        "水电费"
      ],
      "note": "共用停车场，24 小时有人看守。效果图展示室内设计概念；家具套餐内容待确认。"
    },
    "costs": [
      {
        "label": "含土地租金",
        "value": "Mira 1,500,000 THB，Aura 2,000,000 THB——已含在所示价格中"
      },
      {
        "label": "公共费用",
        "value": "每月 2,500 THB；水电费另计"
      },
      {
        "label": "费用",
        "value": "法律及交易费用待确认"
      }
    ],
    "payment": {
      "intro": "按价目表预订：100,000 THB。可分期付款——具体付款计划待确认。",
      "notes": [
        "Mira 别墅建筑款首期：15%——328,500 THB。"
      ]
    },
    "completion": "施工和交房时间需与开发商确认。",
    "neighbourhoodTitle": "拉迈——一切步行可达",
    "neighbourhood": [
      {
        "title": "海滩、市场和购物",
        "text": "拉迈海滩约 250 米，Lamai Night Market 约 300 米，Lotus’s Lamai 超市约 450 米。"
      },
      {
        "title": "拉迈寺",
        "text": "寺庙及其文化厅距社区约 400 米。"
      },
      {
        "title": "餐厅和咖啡馆",
        "text": "泰式及国际美食，包括 Cocoon Viewpoint Restaurant、The Dining Room、Sabiang Lay、Whale Cafe 和 The Islander Grill。"
      },
      {
        "title": "海滩俱乐部",
        "text": "The Red Elephant、Dune Beach Club Samui 和 Teddy Weed Beach。"
      },
      {
        "title": "国际学校",
        "text": "Windfield International School 和 Lamai International School。"
      },
      {
        "title": "医院",
        "text": "Bangkok Hospital Samui、Bandon International Hospital、Thai International Hospital 和 Samui International Hospital。"
      }
    ],
    "images": [
      {
        "alt": "茅草屋顶别墅，带泳池和露台餐区，背景为青翠山丘",
        "caption": "带泳池的别墅"
      },
      {
        "alt": "Mira 别墅，玻璃客厅、露台和躺椅",
        "caption": "Mira 别墅 — 1 间卧室"
      },
      {
        "alt": "Aura 别墅，木栅栏后的泳池",
        "caption": "Aura 别墅 — 2 间卧室"
      },
      {
        "alt": "青山间的茅草屋顶别墅，鸟瞰图",
        "caption": "社区鸟瞰"
      },
      {
        "alt": "别墅屋顶和私人泳池近景",
        "caption": "别墅与泳池"
      },
      {
        "alt": "一家人在露台餐桌旁，旁边是烧烤架和泳池",
        "caption": "露台餐区"
      },
      {
        "alt": "有顶露台，配躺椅、餐桌和吊扇",
        "caption": "有顶露台"
      },
      {
        "alt": "露台旁的泳池，远眺山丘",
        "caption": "泳池"
      },
      {
        "alt": "客厅连厨房，浅色沙发，窗外是绿意",
        "caption": "客厅连厨房"
      },
      {
        "alt": "客厅旁的餐区，配藤编吊灯",
        "caption": "餐区"
      },
      {
        "alt": "卧室配藤编灯具和木质点缀",
        "caption": "卧室"
      },
      {
        "alt": "浴室配双洗手盆和雨淋花洒",
        "caption": "浴室"
      },
      {
        "alt": "Mira 平面图：带浴室的卧室、客厅连厨房、露台和泳池",
        "caption": "Mira 平面图"
      },
      {
        "alt": "Aura 平面图：两间带浴室的卧室、客厅连厨房、露台和泳池",
        "caption": "Aura 平面图"
      }
    ],
    "exchangeNote": "价格以泰铢计。基础价格不含家具套餐。开发商给出的别墅面积包含露台和泳池。",
    "toConfirm": [
      "Mira 和 Aura 别墅房源",
      "租期及条件",
      "施工和交房时间",
      "付款计划",
      "家具套餐内容",
      "法律及交易费用"
    ]
  },
  "siam-harmony-residence": {
    "tagline": "泳池别墅，2 或 3 间卧室，580万 THB 起。",
    "theme": {
      "label": "柚木"
    },
    "kindLabel": "别墅",
    "title": "拉迈绿色山坡上的私人泳池别墅",
    "summary": "拉迈安静绿意区域的 30 栋单层私人泳池别墅社区。2 或 3 间卧室，每间均带独立浴室。",
    "intro": [
      "Siam Harmony 是位于拉迈安静绿意区域的 30 栋别墅社区，坐落在靠山一侧的坡地上。驾车约 8 分钟到海滩和拉迈市中心，约 4 分钟到主干道。",
      "每栋别墅都有 7 × 3 米私人泳池、30 平方米露台和私人花园。客厅连开放式全配厨房，通过大型推拉门直通露台。卧室配空调和独立浴室。",
      "目前在售第三期。按开发商规划，社区内还有带 pool house 的公共泳池、带餐厅的会所、法式滚球场和儿童游乐场。"
    ],
    "location": {
      "label": "苏梅岛拉迈",
      "proximity": "驾车约 8 分钟到拉迈海滩（据开发商）"
    },
    "ownershipNote": "租赁产权——土地租期至 2057 年，无需设立公司。租约登记方式和建筑产权待确认。",
    "bedroomsLabel": "2 或 3 间卧室",
    "areaLabel": "室内 81–104 平方米，地块 266–304 平方米",
    "totalUnits": {
      "label": "社区共 30 栋别墅"
    },
    "unitTypes": [
      {
        "label": "2 间卧室",
        "bathrooms": "2 间浴室",
        "area": "室内 81 平方米、露台 30 平方米、泳池 21 平方米、花园 112 平方米；地块 266 平方米",
        "note": "两间 23 平方米带浴室卧室，客厅连厨房 35 平方米"
      },
      {
        "label": "3 间卧室",
        "bathrooms": "3 间浴室",
        "area": "室内 104 平方米、露台 30 平方米、泳池 21 平方米、花园 123 平方米；地块 304 平方米",
        "note": "三间 22 平方米带浴室卧室"
      }
    ],
    "highlights": [
      {
        "title": "每栋都有泳池和花园",
        "text": "7 × 3 米私人泳池、30 平方米露台及 112–123 平方米景观花园。"
      },
      {
        "title": "每间卧室带浴室",
        "text": "2 或 3 间 22–23 平方米卧室，均配空调和独立浴室。"
      },
      {
        "title": "安静又靠近市中心",
        "text": "绿意坡地；驾车约 8 分钟到拉迈海滩和市中心，约 7 分钟到 Lotus’s。"
      },
      {
        "title": "含全配厨房",
        "text": "开放式客厅连厨房，家电包含在别墅价格内。"
      }
    ],
    "keyFacts": [
      {
        "label": "位置",
        "value": "拉迈靠山一侧"
      },
      {
        "label": "社区",
        "value": "30 栋别墅，第三期在售"
      },
      {
        "label": "户型",
        "value": "2 或 3 间卧室"
      },
      {
        "label": "地块",
        "value": "266–304 平方米"
      },
      {
        "label": "产权形式",
        "value": "租赁产权至 2057 年"
      }
    ],
    "features": [
      "私人泳池 7 × 3 米",
      "露台 30 平方米",
      "花园 112–123 平方米",
      "卧室带浴室和空调",
      "配家电的厨房",
      "公共泳池和儿童游乐场"
    ],
    "standard": {
      "included": [
        "别墅及地块",
        "全配厨房含家电",
        "露台",
        "私人泳池",
        "景观花园"
      ],
      "excluded": [
        "家具及装饰套餐：300,000 THB（2 居）/ 350,000 THB（3 居）"
      ],
      "note": "效果图展示的是家具套餐。材料和装修规格可应询提供。"
    },
    "costs": [
      {
        "label": "年费",
        "value": "宣传册标注 50,000 THB（公共花园、路灯、垃圾清运、使用 pool house 和儿童游乐场），随通胀调整。开发商说明为 55,000 / 62,000 THB——待确认"
      },
      {
        "label": "租约登记",
        "value": "价格的 1.1%，按宣传册由买方支付"
      },
      {
        "label": "房屋登记",
        "value": "与卖方各付 50%；金额待确认"
      }
    ],
    "payment": {
      "intro": "按施工进度分期付款；交钥匙前付清全款。第三期价格对应的各期金额将在预订时确认。",
      "stages": [
        {
          "label": "预订"
        },
        {
          "label": "开工"
        },
        {
          "label": "地基完工"
        },
        {
          "label": "屋顶结构完工"
        },
        {
          "label": "室内装修"
        },
        {
          "label": "交钥匙"
        }
      ]
    },
    "completion": "第三期施工和交房时间需与开发商确认。",
    "neighbourhoodTitle": "拉迈——绿色山坡，靠近市中心",
    "neighbourhood": [
      {
        "title": "拉迈海滩和市中心",
        "text": "驾车约 8 分钟；夜市约 10 分钟。"
      },
      {
        "title": "购物",
        "text": "驾车约 7 分钟到 Lotus’s，约 9 分钟到 Makro。"
      },
      {
        "title": "国际学校",
        "text": "驾车约 6 分钟到 Windfield International School。"
      },
      {
        "title": "医院",
        "text": "驾车约 20 分钟到 Bangkok Hospital Samui。"
      },
      {
        "title": "查汶",
        "text": "岛上最热闹的区域，驾车约 25 分钟。"
      },
      {
        "title": "机场",
        "text": "驾车约 30 分钟到苏梅机场。"
      }
    ],
    "images": [
      {
        "alt": "泳池边配藤编家具的露台，背后是竹林花园和带瀑布的石墙",
        "caption": "泳池露台"
      },
      {
        "alt": "傍晚的单层别墅，躺椅和亮灯泳池位于玻璃卧室前",
        "caption": "傍晚的别墅"
      },
      {
        "alt": "黄昏时的别墅，泳池、躺椅和有顶休息区",
        "caption": "黄昏的泳池与露台"
      },
      {
        "alt": "带转角沙发、餐桌和开放式厨房的客厅",
        "caption": "客厅连厨房"
      },
      {
        "alt": "傍晚的客厅，透过推拉门望向泳池",
        "caption": "傍晚的客厅"
      },
      {
        "alt": "带开放式衣柜、书桌并通往露台的卧室",
        "caption": "带衣柜的卧室"
      },
      {
        "alt": "明亮的卧室，木床和朝向花园的窗户",
        "caption": "卧室"
      },
      {
        "alt": "带躺椅的公共泳池和会所有顶餐厅",
        "caption": "公共泳池与会所"
      }
    ],
    "exchangeNote": "第三期价格据开发商，以泰铢计。2026 年 4 月的宣传册列出的金额不同——预订前我们将确认最新价目表。",
    "toConfirm": [
      "第三期最新价目表及可售别墅",
      "租约登记方式（登记在买方名下还是转租）及建筑产权",
      "2057 年后的续租选项",
      "年费金额及包含内容",
      "施工和交房时间、付款保障",
      "哪些公共设施已投入使用",
      "短租经营许可"
    ]
  },
};
