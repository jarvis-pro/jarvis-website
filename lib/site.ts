/**
 * 站点内容集中在这里：文案、邮箱、价格和所有照片位。
 *
 * 替换照片：把图片放进 `public/photos/`，然后把对应条目的 `src`
 * 从 `null` 改成 `/photos/<文件名>`，并按画面内容更新 `alt`。
 * `src` 为 `null` 时页面会渲染带编号的占位块。
 */

export type PhotoSlot = {
  /** 占位编号，与 README 中的替换清单一一对应 */
  id: string
  /** 图片路径（相对 public），未替换时为 null */
  src: string | null
  /** 替代文字：描述画面内容 */
  alt: string
  /** 建议的画幅比例（宽/高），占位块按此比例渲染 */
  ratio: "3/2" | "2/3" | "4/5" | "5/4" | "16/9" | "1/1"
}

export type Work = PhotoSlot & {
  title: string
  place: string
  year: string
  /** 在 12 栏网格中的位置（桌面端） */
  layout: string
}

export const site = {
  name: "Alex Rivera",
  title: "Alex Rivera — 摄影",
  description: "Alex Rivera 的摄影作品集：人像、街头与旅途中的风景。",
  // TODO: 替换为对外使用的邮箱
  email: "hello@example.com",
  location: "常驻上海 · 可外地拍摄",
  responseTime: "通常在两个工作日内回复",
}

export const nav = [
  { href: "#work", label: "作品" },
  { href: "#about", label: "关于" },
  { href: "#pricing", label: "收费" },
] as const

export const hero: PhotoSlot = {
  id: "P01",
  src: null,
  alt: "首页主图：一张最能代表个人风格的横幅作品",
  ratio: "16/9",
}

export const works: Work[] = [
  {
    id: "P02",
    src: null,
    alt: "作品 01",
    ratio: "4/5",
    title: "午后的窗",
    place: "上海",
    year: "2025",
    layout: "md:col-span-5",
  },
  {
    id: "P03",
    src: null,
    alt: "作品 02",
    ratio: "3/2",
    title: "退潮",
    place: "舟山",
    year: "2025",
    layout: "md:col-span-7 md:mt-24",
  },
  {
    id: "P04",
    src: null,
    alt: "作品 03",
    ratio: "3/2",
    title: "夜班车",
    place: "香港",
    year: "2024",
    layout: "md:col-span-6",
  },
  {
    id: "P05",
    src: null,
    alt: "作品 04",
    ratio: "2/3",
    title: "母亲",
    place: "杭州",
    year: "2024",
    layout: "md:col-span-4 md:col-start-8 md:-mt-16",
  },
  {
    id: "P06",
    src: null,
    alt: "作品 05",
    ratio: "16/9",
    title: "雪线以上",
    place: "四川 · 四姑娘山",
    year: "2023",
    layout: "md:col-span-10 md:col-start-2",
  },
  {
    id: "P07",
    src: null,
    alt: "作品 06",
    ratio: "4/5",
    title: "排练间隙",
    place: "北京",
    year: "2024",
    layout: "md:col-span-4",
  },
  {
    id: "P08",
    src: null,
    alt: "作品 07",
    ratio: "4/5",
    title: "菜市场",
    place: "成都",
    year: "2023",
    layout: "md:col-span-4 md:mt-20",
  },
  {
    id: "P09",
    src: null,
    alt: "作品 08",
    ratio: "4/5",
    title: "海边的婚礼",
    place: "厦门",
    year: "2025",
    layout: "md:col-span-4 md:mt-40",
  },
]

export const portrait: PhotoSlot = {
  id: "P10",
  src: null,
  alt: "Alex Rivera 的个人照",
  ratio: "4/5",
}

export const about = {
  // TODO: 按真实经历改写
  paragraphs: [
    "我是 Alex Rivera，一名常驻上海的摄影师。拍照十年，最初只是为了记住走过的地方，后来发现自己更在意的是镜头前的人。",
    "我喜欢自然光，喜欢等待——等一个人放松下来，等光线落到合适的位置。比起摆出来的画面，我更想留下那些真实发生过的瞬间。",
  ],
  subjects: [
    { name: "人像", detail: "个人肖像、情侣、家庭" },
    { name: "纪实", detail: "婚礼、活动、日常生活" },
    { name: "街头", detail: "城市里的人与光影" },
    { name: "风景", detail: "旅途、山野与海岸" },
  ],
}

export type Plan = {
  name: string
  price: string
  unit: string
  summary: string
  includes: string[]
}

// TODO: 确认价格与包含内容
export const plans: Plan[] = [
  {
    name: "人像",
    price: "¥1,200",
    unit: "起",
    summary: "个人肖像、情侣或家庭，城市外景或室内。",
    includes: [
      "拍摄 2 小时",
      "1 个场景",
      "全部底片调色",
      "精修 20 张",
      "7 个工作日交付",
    ],
  },
  {
    name: "活动纪实",
    price: "¥2,800",
    unit: "起",
    summary: "婚礼、生日、发布会等，完整记录当天经过。",
    includes: [
      "拍摄 4 小时",
      "不限场景",
      "全部底片调色",
      "精修 40 张",
      "10 个工作日交付",
    ],
  },
  {
    name: "品牌与商业",
    price: "按项目",
    unit: "报价",
    summary: "产品、空间、团队形象与内容拍摄。",
    includes: [
      "前期沟通与拍摄方案",
      "按用途授权",
      "可配合修图与排期",
      "提供正式报价单",
    ],
  },
]

export const pricingNotes = [
  "预约需支付 30% 定金，档期以定金到账为准。",
  "上海市内无交通费；外地拍摄的交通与住宿另计。",
  "可加急交付，具体时间与费用沟通后确定。",
]
