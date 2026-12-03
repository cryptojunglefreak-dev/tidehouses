import type { FaqItem } from "../pl/faq";
import type { AreaOverlay } from "../types";

export const zhDisclaimer =
  "本介绍仅供参考，不构成具有约束力的要约，也不保证房源、价格或收益。价格、房源、家具、费用与时间须与开发商确认；以签署的合同为准。效果图仅供示意，可能与实际交付的房产有所不同。";

export const zhAreas: Record<string, AreaOverlay> = {
  Lamai: {
    coast: "东海岸",
    lead: "绵长的海湾，中段水较深；有两所国际学校，长住所需一应俱全。",
    points: ["Lamai International School 与 Windfield International School", "拉迈夜市、Night Plaza 与周日步行街", "Lotus’s 与 Makro，方便日常采购", "祖父祖母石、拉迈寺与观景台"],
  },
  Maenam: {
    coast: "北海岸",
    lead: "长长的海滩，遥望帕岸岛，开发密度低于查汶。适合慢节奏生活。",
    points: ["早市与中国庙", "18 洞 Santiburi Samui 高尔夫俱乐部", "Santiburi Spa 与海边餐厅", "Wat Na Phra Lan 寺"],
  },
  Bophut: {
    coast: "北海岸",
    lead: "波普与湄南之间的绿色山丘。靠近渔人村、湄南海滩和机场。",
    points: ["渔人村的海滨步道与餐厅", "W Beach Club 与 Chi Beach Club", "International School of Samui、Big C、Wattanapat 医院", "湄南海滩约 7 分钟，机场约 18 分钟"],
  },
  "Plai Laem": {
    coast: "东北海角",
    lead: "安静的海滩看日落，避风的崇蒙湾，机场仅数分钟车程。",
    points: ["Wat Plai Laem 观音像与大佛", "崇蒙湾适合游泳", "傍晚可去渔人村散步", "驾车约 10 分钟到机场"],
  },
  Chaweng: {
    coast: "东海岸",
    lead: "岛上最著名的海滩：白沙、长湾，购物中心近在咫尺。",
    points: ["查汶海滩细白沙", "Central Samui — 商店、餐厅、咖啡馆", "CLUB SEEN 海滩俱乐部", "查汶湖"],
  },
  "Thong Krut": {
    coast: "南海岸",
    lead: "岛南安静的渔村：乘船前往附近小岛，金色佛塔与海景。",
    points: ["乘船游览 Koh Tan、Koh Madsum 与猪岛", "Laem Sor 金塔", "Greenacre International School", "Lipa Noi 海滩与 Na Muang 瀑布"],
  },
  Bangrak: {
    coast: "北海岸",
    lead: "岛北的海滩与海滩俱乐部。从邦拉码头可前往帕岸岛。",
    points: ["Chi Samui 与 The Deck 海滩俱乐部", "波普渔人村及夜市", "大佛与 Wat Plai Laem", "前往帕岸岛的码头"],
  },
};

export const zhFaq = (freeholdNames: string): FaqItem[] => [
  {
    question: "这里的永久产权和租赁产权有什么区别？",
    answer: [
      "永久产权是无期限的完整所有权。租赁产权是长期租赁 — 通常 30 年；购买价格更低，但别墅通常另需支付年度土地租金。",
      `提供永久产权的项目：${freeholdNames}。产权形式、租期与土地租金见各项目页面。`,
    ],
  },
  {
    question: "价格包含家具吗？",
    answer: [
      "视项目而定。例如 Maenam Pool Villas、Lamai Lagoon Residences 与 Lamai Central Villas 含家具。其他项目的家具为可选套餐，例如 Lamai Rooftop Villa、Thong Krut Bay Villas 与 Plai Laem Pool Villas。",
      "包含内容见各项目的“交付标准”部分，并始终以合同为准。",
    ],
  },
  {
    question: "购房后有哪些费用？",
    answer: [
      "公寓：公共区域物业费（例如 Bangrak Beach Apartments 每月 80 THB/平方米，Lamai Lagoon Residences 每月 60 THB/平方米）以及一次性维修基金。",
      "租赁产权别墅：年度土地租金 — 视项目和地块约 19,000 至 105,000 THB — 通常还有社区管理费。具体金额见项目页面的“费用”部分。",
    ],
  },
  {
    question: "如何付款？",
    answer: [
      "几乎所有项目都在建或即将开工，因此分期付款：预订金（50,000 THB 至价格的 10%），之后按工程进度付款。Lamai Park Villas 的开发商提供最高为价格 50%、最长 5 年的分期。",
      "详细付款计划见各项目页面。",
    ],
  },
  {
    question: "什么时候可以入住？",
    answer: [
      "各项目时间不同：从约 6–8 个月施工（Lamai Family Villas）或 7 个月（Lamai Central Villas），到约 18 个月（Thong Krut Bay Villas），直至 2028 年底（Lamai Lagoon Residences）。Lamai Park Villas 自 2026 年 11 月开始交付。",
      "开发商未给出日期的，我们直接写明：待确认。",
    ],
  },
  {
    question: "价格以什么货币计价？",
    answer: ["价格以泰铢（THB）计价，与开发商价目表一致。旁边的人民币金额按当前汇率换算，仅供参考（汇率日期见各项目页面）。以与开发商签订的合同为准。"],
  },
  {
    question: "图片是已建成的房子吗？",
    answer: ["不是 — 这些是开发商效果图，仅供示意，可能与实际交付的房产不同。网站上的每张图片都有标注。"],
  },
  {
    question: "可以获取户型平面图吗？",
    answer: ["开发商介绍资料中不含平面图。请通过项目页面的表单索取 — 我们会告诉您该户型有哪些资料。"],
  },
];

export const zhProcess = [
  { title: "挑选与核实", text: "您选定项目与户型。购买前，我们会向开发商确认房源、家具、登记费与税费以及过户条件。" },
  { title: "预订", text: "预订金从 50,000 THB 到价格的 10% 不等，视项目而定。之后与开发商签订合同。" },
  { title: "签约与分期付款", text: "后续款项按工程进度支付：地基、结构、屋顶、装修。各项目的付款计划见其页面。" },
  { title: "竣工与交付", text: "最后一期 — 通常为价格的 3% 至 10% — 在交付时支付。租赁产权会在土地厅登记。" },
];

export const zhComparison: Record<string, { pool: string; furniture: string; handover: string; size: string }> = {
  "bangrak-beach-apartments": { pool: "公共泳池", furniture: "与开发商协商", handover: "2026 或 2027 年", size: "2026.09.15 价格表中 53 个单元" },
  "lamai-rooftop-villa": { pool: "私人，盐水系统", furniture: "不含 — 120万 THB 套餐", handover: "待确认", size: "待确认" },
  "maenam-pool-villas": { pool: "每栋私人泳池", furniture: "含，带整体厨房", handover: "待确认", size: "12 栋别墅" },
  "lamai-bali-villas": { pool: "每栋私人泳池", furniture: "整体厨房；其余待确认", handover: "约 12 个月施工", size: "5 栋别墅" },
  "maenam-trio-villas": { pool: "私人，6 × 3 米", furniture: "可选：+500,000 THB（不含电器）", handover: "待确认", size: "3 栋别墅" },
  "lamai-garden-villas": { pool: "私人，28.86–32.76 平方米", furniture: "合同中约定", handover: "取得许可后约 8 个月", size: "8 栋（规划图显示已售 6 栋）" },
  "chaweng-lake-villas": { pool: "私人，约 23–24 平方米，盐水", furniture: "另购套餐；含厨房与空调", handover: "待确认", size: "待确认" },
  "bophut-hills-villas": { pool: "每栋私人泳池", furniture: "待确认", handover: "待确认", size: "10 栋别墅与 8 套 Loft" },
  "thong-krut-bay-villas": { pool: "私人，3 × 6 至 4 × 9 米", furniture: "可选：55–75万 THB 套餐", handover: "约 18 个月施工", size: "24 栋别墅" },
  "plai-laem-pool-villas": { pool: "私人，5.8 × 2.4 或 8.7 × 3 米", furniture: "可选：套餐 990,000 THB 起", handover: "待确认", size: "14 栋别墅" },
  "lamai-lagoon-residences": { pool: "公共，泻湖风格", furniture: "含，拎包入住", handover: "2028 年底", size: "91 套公寓" },
  "lamai-tropical-villas": { pool: "私人，3.5 × 6.4 米", furniture: "待确认", handover: "待确认", size: "待确认" },
  "lamai-panorama-villas": { pool: "私人，23.8 / 28.9 平方米", furniture: "不含；含厨房与空调", handover: "待确认", size: "待确认" },
  "tiva-lamai": { pool: "私人，11.5–12.4 平方米", furniture: "可选：家具套餐", handover: "待确认", size: "21 栋别墅" },
  "siam-harmony-residence": { pool: "私人，7 × 3 米", furniture: "不含——套餐 300,000 / 350,000 THB", handover: "待确认", size: "30 栋别墅" },
  "lamai-park-villas": { pool: "私人，24.5 平方米", furniture: "待确认", handover: "2026 年 11 月起", size: "待确认" },
  "lamai-family-villas": { pool: "私人，32.6 平方米", furniture: "待确认", handover: "约 6–8 个月", size: "16 栋别墅" },
  "lamai-central-villas": { pool: "私人", furniture: "含，拎包入住", handover: "开工后 7 个月", size: "6 栋别墅" },
};

export const zhOwnership: Record<string, { freehold: string; leasehold: string; landRent: string }> = {
  "bangrak-beach-apartments": { freehold: "有 — 无期限完整所有权", leasehold: "租期 30 年，价格略低", landRent: "不适用（公寓）；物业费每月 80 THB/平方米" },
  "lamai-rooftop-villa": { freehold: "有 — 11,500,000 THB", leasehold: "7,500,000 THB；租期待确认", landRent: "每年 90,000 THB，每 3 年支付一次（270,000 THB）" },
  "maenam-pool-villas": { freehold: "无", leasehold: "租期与条件待确认", landRent: "每年 50,000–60,000 THB；前 2 年免租" },
  "lamai-bali-villas": { freehold: "无", leasehold: "30 年，租约登记在买家名下", landRent: "每年 60,000 THB，每 5 年支付一次；每 5 年上涨 5%" },
  "maenam-trio-villas": { freehold: "无", leasehold: "30 年", landRent: "每年 72,000 THB（每月 6,000 THB）" },
  "lamai-garden-villas": { freehold: "无", leasehold: "30 年", landRent: "未注明 — 待确认" },
  "chaweng-lake-villas": { freehold: "无", leasehold: "30 年", landRent: "每年 70,000–99,000 THB，30 年固定" },
  "bophut-hills-villas": { freehold: "无", leasehold: "30 年", landRent: "Loft 每年 19,442 THB 起，别墅 81,345 THB 起；后续租期有调整" },
  "thong-krut-bay-villas": { freehold: "无", leasehold: "30 年；建筑登记在买家名下", landRent: "每年 60,000–84,000 THB；每 5 年上涨 5%" },
  "plai-laem-pool-villas": { freehold: "无", leasehold: "30 年", landRent: "每年 61,000–86,000 THB，不上涨" },
  "lamai-lagoon-residences": { freehold: "有 — 部分单元属外国人配额", leasehold: "无", landRent: "不适用（公寓）；物业费每月 60 THB/平方米" },
  "lamai-tropical-villas": { freehold: "无", leasehold: "租金已含在价格中；租期待确认", landRent: "已包含（2,000,000 THB；海景 3,000,000 THB）" },
  "lamai-panorama-villas": { freehold: "无", leasehold: "30 年", landRent: "每年 70,000 THB，每 3 年支付一次（210,000 THB）" },
  "tiva-lamai": { freehold: "无", leasehold: "土地租金含在价格内；租期待确认", landRent: "已包含；公共费用每月 2,500 THB" },
  "siam-harmony-residence": { freehold: "无", leasehold: "至 2057 年；登记方式待确认", landRent: "年费 50,000 THB（据宣传册，待确认）" },
  "lamai-park-villas": { freehold: "有 — 条件视买家而定", leasehold: "有 — 租期与价格待确认", landRent: "待确认" },
  "lamai-family-villas": { freehold: "无", leasehold: "至 2055 年", landRent: "每年约 60,000–90,000 THB；2030 年 11 月前免租，每 5 年上涨 5%" },
  "lamai-central-villas": { freehold: "无", leasehold: "30 年", landRent: "每年 82,800–104,400 THB" },
};
