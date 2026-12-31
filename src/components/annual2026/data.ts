export interface MonthTelemetry {
  m: string;
  name: string;
  zh: number;
  ex: number;
  reps: number;
  aiTokensM: number; // in Millions of tokens
  chips: string[];
}

export interface CoreMetricCard {
  label: string;
  unit: string;
  to: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  pattern: number[];
  hiCol: number;
}

export interface ConcertTrack {
  num: string;
  date: string;
  song: string;
  audio: string;
  title: string;
  venue: string;
  sub: string;
  tag: string;
  durationLabel: string;
  quote: string;
}

export interface WorkoutStage {
  id: string;
  label: string;
  header: string;
  sub: string;
  badge: string;
  val: string;
  unit: string;
  gaugePercent: number;
  alert: boolean;
}

export interface TimeMoment {
  id: string;
  tab: string;
  time: string;
  badge: string;
  title: string;
  chips: string[];
  foot: string;
}

export interface JourneyItem {
  id: string;
  date: string;
  alt: string;
  short: string;
  city: string;
  img: string;
  pos: string;
  title: string;
  stops: string[];
  desc: string;
  quote: string;
}

export interface DossierItem {
  tag: string;
  heroStat: string;
  title: string;
  desc: string;
  detail: string;
  metrics: [string, string][];
}

export interface CraftCategory {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  summary: string;
  items: DossierItem[];
}

export interface AiModelStat {
  name: string;
  displayTokens: string;
  pct: number; // relative to top model (0..100) for bar width
  share: string; // share of total 2026 tokens
}

export interface AiLedgerHighlight {
  label: string;
  value: string;
  note: string;
  tone?: 'default' | 'accent' | 'accent2';
}

export interface ReflectionEntry {
  date: string;
  title: string;
  body: string;
  context: string;
}

export interface KeywordItem {
  word: string;
  caption: string;
}

export interface BentoStory {
  id: string;
  span: 'wide' | 'narrow';
  tag: string;
  big: string;
  tone: 'default' | 'accent' | 'accent2';
  sub: string;
  detail: string;
  metrics: [string, string][];
}

export interface ModalPayload {
  tag: string;
  title: string;
  detail: string;
  metrics: [string, string][];
  photo?: string;
  photoPos?: string;
}

export const ALL_SLIDE_IDS = [
  'top',
  'metrics',
  'concerts',
  'health',
  'midnight',
  'journey',
  'craft',
  'truths',
  'warmth',
  'poster',
] as const;

export const NAV_CHAPTERS = [
  { id: 'metrics', label: '刻度' },
  { id: 'concerts', label: '现场' },
  { id: 'health', label: '律动' },
  { id: 'midnight', label: '时刻' },
  { id: 'journey', label: '山河' },
  { id: 'craft', label: '造物' },
  { id: 'truths', label: '算力' },
  { id: 'warmth', label: '关键词' },
  { id: 'poster', label: '2027' },
] as const;

export const BGM_SRC = '/annual-2026/assets/audio/bgm_2026.mp3';
export const CONCERT_BG_SRC = '/annual-2026/assets/concert_stage.jpg';
export const MIDNIGHT_BG_SRC = '/annual-2026/assets/midnight_room.jpg';

export const SUMMARY_MODAL_PAYLOAD: ModalPayload = {
  tag: '2026 FULL-YEAR AUDIT · 365 DAYS',
  title: 'Lemon · 2026 全年核心数字总览',
  detail:
    '从 2026-01-01 到 2026-12-31，365 天连续日记一天未断，累计落笔 775,199 字（峰值 11 月单月 184,376 字）；在 188 个编码日里与 7 个 AI Agent 协作消耗 21.99B Tokens（缓存命中率 97.3%，单日峰值 12·21 达 1.31B）。\n\n这一年跨越 8 省市最高抵达 3,817 米橡皮山垭口，走进 4 场演唱会现场与 1 夜高原民谣，完成 141 天、101,508 次锻炼动作与 52.41 公里跑步骑行，两天开源了 Atelier 67 并迎来博客「夜航星图」焕新。',
  metrics: [
    ['365 / 365', '100% 全年全勤'],
    ['21.99B', 'AI Tokens · 188 天'],
    ['101,508 次', '141 天挥汗律动'],
  ],
};

export const MONTHS: MonthTelemetry[] = [
  { m: '01', name: '1 月', zh: 16255, ex: 0, reps: 0, aiTokensM: 0.6, chips: ['郑钧跨年现场', '28 岁生日随笔', '365 天全勤起点'] },
  { m: '02', name: '2 月', zh: 11693, ex: 0, reps: 0, aiTokensM: 0, chips: ['大理 · 香格里拉', '《恋曲 1990》', '三星堆青铜'] },
  { m: '03', name: '3 月', zh: 23035, ex: 0, reps: 0, aiTokensM: 33.2, chips: ['Rust 黑板软件', '赤峰招生重构', '开启 AI 编码流'] },
  { m: '04', name: '4 月', zh: 25846, ex: 0, reps: 0, aiTokensM: 252.6, chips: ['零停机 DevOps', '北京 · 崔健现场', '招生核心压测'] },
  { m: '05', name: '5 月', zh: 41320, ex: 25, reps: 14081, aiTokensM: 438.9, chips: ['7×12h 招生护航', '锡林郭勒风车星空', '锻炼 25 天启程'] },
  { m: '06', name: '6 月', zh: 62758, ex: 28, reps: 26440, aiTokensM: 894.4, chips: ['28 天锻炼巅峰', '适马 56mm f1.4', '6 秒情绪缓冲'] },
  { m: '07', name: '7 月', zh: 68324, ex: 24, reps: 21755, aiTokensM: 746.2, chips: ['263 项 Review', '单日独驾 888 km', '打破 4 周失眠'] },
  { m: '08', name: '8 月', zh: 49265, ex: 18, reps: 16070, aiTokensM: 627.3, chips: ['恒山 · 应县木塔', '首次 5 km 跑', '回春丹 Live'] },
  { m: '09', name: '9 月', zh: 65613, ex: 17, reps: 9770, aiTokensM: 1021.0, chips: ['三平台 12 KR 收口', 'AI 月耗破 10 亿', '28 km 户外骑行'] },
  { m: '10', name: '10 月', zh: 96818, ex: 9, reps: 4877, aiTokensM: 2259.3, chips: ['青甘 10 天自驾', 'AI-1 题库单日交付', '北京 · 凤凰传奇'] },
  { m: '11', name: '11 月', zh: 184376, ex: 10, reps: 5685, aiTokensM: 4896.0, chips: ['国产化 307 表', '锡盟 5 天全 HA', '单月 18.4 万字'] },
  { m: '12', name: '12 月', zh: 125401, ex: 10, reps: 2830, aiTokensM: 10821.9, chips: ['开源 Atelier 67', 'AI 单月 10.82B', '博客 Night Atlas'] },
];

export const CORE_METRIC_CARDS: CoreMetricCard[] = [
  { label: '连续日记', unit: '天全勤', to: 365, pattern: [6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6], hiCol: 11 },
  { label: '全年落笔', unit: '累计字数', to: 775199, pattern: [1, 1, 1, 1, 2, 2, 2, 2, 2, 3, 6, 4], hiCol: 10 },
  { label: '全年挥汗', unit: '次动作', to: 101508, pattern: [0, 0, 0, 0, 4, 6, 5, 4, 3, 2, 2, 1], hiCol: 5 },
  { label: 'AI 算力', unit: '188 天 · ccusage', to: 21.99, decimals: 2, suffix: 'B', pattern: [0, 0, 1, 1, 1, 2, 2, 2, 2, 3, 4, 6], hiCol: 11 },
];

export const CONCERTS: ConcertTrack[] = [
  {
    num: '01',
    date: '2026-01-01',
    song: '私奔',
    audio: '/annual-2026/assets/audio/01_siben.mp3',
    title: '郑钧 · 元旦跨年演唱会',
    venue: '呼和浩特 · 跨年摇滚现场',
    sub: '《私奔》· 呼和浩特',
    tag: '《私奔》· 郑钧',
    durationLabel: '00:30',
    quote: '“有些声音，要现场才算数。”——新年第一声失真吉他。',
  },
  {
    num: '02',
    date: '2026-02-12',
    song: '恋曲 1990',
    audio: '/annual-2026/assets/audio/02_lianqu1990.mp3',
    title: '香格里拉小宝 ·《恋曲 1990》',
    venue: '香格里拉 · 山旮旯酒吧',
    sub: '《恋曲 1990》· 高原民谣夜',
    tag: '《恋曲 1990》· 罗大佑',
    durationLabel: '00:30',
    quote: '高原的风很冷，山旮旯的木吉他把那一夜烘得很暖。',
  },
  {
    num: '03',
    date: '2026-04-19',
    song: '一块红布',
    audio: '/annual-2026/assets/audio/03_yikuaihongbu.mp3',
    title: '崔健 ·「继续撒点野」演唱会',
    venue: '北京 · 演唱会实拍原声《一块红布》',
    sub: '《一块红布》· 北京实录',
    tag: '《一块红布》· 北京实录',
    durationLabel: '05:26',
    quote: '赴京走进现场，《一块红布》一响，骨子里的野劲全回来了。',
  },
  {
    num: '04',
    date: '2026-08-22',
    song: '鲜花',
    audio: '/annual-2026/assets/audio/04_xianhua.mp3',
    title: '回春丹演唱会',
    venue: '盛夏夜晚 · 无 OKR 放松日',
    sub: '《鲜花》· 白天婚礼晚上 Live',
    tag: '《鲜花 (Live)》· 回春丹',
    durationLabel: '00:30',
    quote: '没有排一条 OKR，扎进鼓点与霓虹把盛夏闷热唱散。',
  },
  {
    num: '05',
    date: '2026-10-31',
    song: '奢香夫人',
    audio: '/annual-2026/assets/audio/05_shexiangfuren.mp3',
    title: '凤凰传奇 · 北京演唱会',
    venue: '北京 · 高铁赴京 + 住 B 哥家',
    sub: '《奢香夫人》· 万人大合唱',
    tag: '《奢香夫人》· 凤凰传奇',
    durationLabel: '00:30',
    quote: '“该玩的玩透，比半玩半工作更划算！”——万人大合唱的秋夜。',
  },
];

export const WORKOUT_STAGES: WorkoutStage[] = [
  {
    id: 'jun',
    label: '06 月巅峰',
    header: '06 月 · 全年锻炼巅峰',
    sub: '单月打卡 28 天 · 26,440 次动作',
    badge: 'MAX 巅峰',
    val: '28',
    unit: '天近全勤坚持 · 盛夏最稳输出',
    gaugePercent: 86,
    alert: false,
  },
  {
    id: 'may',
    label: '05 月重启',
    header: '05 月 · 习惯正式重启',
    sub: '从零建立每日挥汗打卡体系',
    badge: '25 / 31 天',
    val: '14.1k',
    unit: '次动作 · 把自律变成肌肉记忆',
    gaugePercent: 62,
    alert: false,
  },
  {
    id: 'jul',
    label: '07 月连击',
    header: '07 月 · 盛夏高燃连击',
    sub: '连续三个月保持 20+ 天打卡',
    badge: '24 / 31 天',
    val: '21.8k',
    unit: '次动作 · 顶住闷热与加班的节奏',
    gaugePercent: 76,
    alert: true,
  },
  {
    id: 'sep',
    label: '09 月里程',
    header: '09 月 · 户外自由里程',
    sub: '09-27 单次 28 km 骑行 + 全年跑步',
    badge: '52.4 km',
    val: '52.4',
    unit: 'km · 24.4 km 跑步 + 28 km 骑行',
    gaugePercent: 70,
    alert: false,
  },
];

export const EXERCISE_BREAKDOWN = [
  { label: '胯下击掌', to: 20440, decimals: 0, suffix: '' },
  { label: '标准蹲起', to: 12377, decimals: 0, suffix: '' },
  { label: '俯卧撑', to: 9826, decimals: 0, suffix: '' },
  { label: '跑步 + 骑行', to: 52.4, decimals: 1, suffix: ' km' },
];

export const NIGHT_MOMENTS: TimeMoment[] = [
  {
    id: 'dawn',
    tab: '06:36 雪山',
    time: '06:36',
    badge: '2026 · 10 · 03 ｜ 青甘最早出发',
    title: '兰州清晨出发 · 直奔岗什卡雪峰',
    chips: ['400+ km 自驾', '门源 2,870m', '雪山手信'],
    foot: '“顺利抵达门源看到雪山，还给老友们挑好了纪念品。”',
  },
  {
    id: 'late-sleep',
    tab: '02:30 入睡',
    time: '02:30',
    badge: '2026 · 12 · 08 ｜ 有记录最晚入睡',
    title: '凌晨两点半闭眼 · 照常交付手册',
    chips: ['仅睡 4.5 小时', '16 步演示脚本', '进校培训不误点'],
    foot: '2027 提醒：能查一晚日志，也要记得为自己早睡一晚。',
  },
  {
    id: 'late-spend',
    tab: '03:40 深夜',
    time: '03:40',
    badge: '2026 · 03 · 18 ｜ 深夜自留地',
    title: '三点四十的寂静 · 屏幕微光与文字',
    chips: ['凌晨静谧时刻', '02:19 起点阅读', '深夜自留地'],
    foot: '屏幕微光与文字，总在失眠夜里悄悄接住疲惫。',
  },
  {
    id: 'buffer',
    tab: '21:45 缓冲',
    time: '21:45',
    badge: '2026 · 07 · 22 ｜ 情绪自救实战',
    title: '第一次实战「6 秒情绪缓冲」',
    chips: ['觉察冲动', '6 秒缓冲', '9 天后 888 km'],
    foot: '“先 6 秒缓冲，看它会不会软下来。”',
  },
];

export const JOURNEYS: JourneyItem[] = [
  {
    id: 'qinggan',
    date: '10·01 — 10·10',
    alt: 'MAX 3,817m',
    short: '青甘大环线',
    city: '青海 · 甘肃 · 宁夏',
    img: '/annual-2026/assets/journey_qinggan.jpg',
    pos: 'center 55%',
    title: '青甘大环线 · 10 天万里自驾',
    stops: ['呼市', '银川', '门源雪峰', '格尔木', '茶卡盐湖'],
    desc: '和 B 哥从呼和浩特出发，一路经银川、兰州、门源岗什卡雪峰、青海湖断崖、德令哈、大柴旦翡翠湖、察尔汗盐湖、格尔木、茶卡盐湖，翻越 3,817 米橡皮山垭口平安返呼。',
    quote: '“扛着高原反应挑好雪山礼物，也在茶卡迎着风吃完一支冰激凌。”',
  },
  {
    id: 'yunnan',
    date: '02 月春节',
    alt: '3,300m 高原',
    short: '大理·香格里拉·三星堆',
    city: '云南 · 四川',
    img: '/annual-2026/assets/journey_yunnan.jpg',
    pos: 'center 22%',
    title: '向西南出发 · 古城、经幡与青铜',
    stops: ['大理古城', '香格里拉', '山旮旯酒吧', '三星堆'],
    desc: '兑现 28 岁生日许下的“见山川湖海”之约。看过大理早上的花、香格里拉在高原日光下旋转的经幡，又在三星堆展厅的一束光下与三千年前的青铜面具对视。',
    quote: '“暗的展厅，一束光，三千年前的东西看着每一个现代人。”',
  },
  {
    id: 'xilingol',
    date: '05 月 & 12 月',
    alt: '草原公路',
    short: '两赴锡林郭勒',
    city: '内蒙古 · 锡林郭勒',
    img: '/annual-2026/assets/journey_xilingol.jpg',
    pos: 'center 18%',
    title: '两赴锡林郭勒 · 风车星空与冬日出差',
    stops: ['5 月草原自驾', '风车与银河', '12 月冬日出差'],
    desc: '5 月在招生上线间隙开车扎进无边草原看风车与银河；12 月中旬又坐高铁回到冬日的锡林浩特出差五天。同一片草原，见证了自由与担当。',
    quote: '“一辆车，两个人，草原、风车、星空。”',
  },
  {
    id: 'road888',
    date: '07 · 31',
    alt: '单日 888 km',
    short: '赤峰→呼市归途',
    city: '888 公里治愈长途',
    img: '/annual-2026/assets/journey_road888.jpg',
    pos: 'center 55%',
    title: '单日独驾 888 km · 终结 4 周失眠',
    stops: ['赤峰出发', '独自 888 km', '凉爽呼和浩特'],
    desc: '7 月在赤峰被闷热与失眠折磨到极限。7 月 31 日独自把方向盘握了 888 公里开回凉爽的呼和浩特，当晚久违地睡了个“超级好”的整觉。',
    quote: '“感谢一路平安与凉爽气候——物理疲劳原来是解药。”',
  },
  {
    id: 'shanxi',
    date: '08·08 — 08·09',
    alt: '千年木构',
    short: '恒山与应县木塔',
    city: '山西 · 大同 · 朔州',
    img: '/annual-2026/assets/journey_shanxi.jpg',
    pos: 'center 45%',
    title: '北岳恒山与应县木塔 · 千年斗拱',
    stops: ['呼和浩特', '北岳恒山', '应县木塔', '28 km 骑行'],
    desc: '周末开车南下大同与朔州，登北岳恒山，站在辽代应县木塔下仰望千年斗拱飞檐；9 月 27 日又用一次 28 公里户外骑行延续了这份自由。',
    quote: '“暂停工作——仰望辽代千年斗拱与风铃。”',
  },
];

export const CRAFT_CATEGORIES: CraftCategory[] = [
  {
    id: 'production',
    code: '01 · PRODUCTION',
    title: '工程硬仗',
    subtitle: '赤峰招生 · 锡盟考试 · 实验室',
    summary: '4 条大型政企主线 · 国产化与全链路高可用',
    items: [
      {
        tag: '307 表 · 1,972 TPS',
        heroStat: '1,972 TPS',
        title: '赤峰市新生入学招生平台',
        desc: '国产化迁移 · WAF→SLB 主备验收',
        detail:
          '3 月完成学生端分步引导重构与动态配置；5 月顶住报名高峰实现零宕机保障；11 月仅用 8 天打通 Vastbase G100 主备、307 张表 45.4 万行数据迁移与 JMeter 2,000 并发压测（1,972 TPS / p95 14ms）；12 月 30 日亲手验收 WAF→SLB 主备切换、Prometheus/Grafana 15 条告警、Redis/Nacos 故障演练与 Gover 真实核验上线。',
        metrics: [
          ['307 张表', '45.4 万行迁移'],
          ['1,972 TPS', 'p95 延迟 14ms'],
          ['15 条告警', 'WAF→SLB 主备实测'],
        ],
      },
      {
        tag: 'OMR · AI 四链路',
        heroStat: '5 天全 HA',
        title: '锡林郭勒盟智慧考试平台',
        desc: '题库 / 组卷 / 判卷 / 报告全链路闭环',
        detail:
          '打通条码考号 100% 主键 + 双引擎 OMR 识别；10 月 29 日一天交付 AI-1 题库与知识点模块（612 tests 零回归），11 月落地 AI-2 组卷、AI-3 自动判卷与 AI-4 掌握度报告；11 月底 5 天内完成双活应用、PG 主从、Redis 哨兵、Nacos 三节点、34 项 Kuma 监控、Loki 统一日志与 8 篇运维交接手册。',
        metrics: [
          ['AI 四链路', '题库/组卷/判卷/报告'],
          ['34 项监控', '零停机滚动发布'],
          ['612 Tests', '核心链路零回归'],
        ],
      },
      {
        tag: 'Rust · DevOps',
        heroStat: '12 KR',
        title: '多线交付与基础设施底座',
        desc: 'Rust 客户端 · 零停机流水线',
        detail:
          '3 月交付 Rust 智能黑板截图与远程视频传输软件；4 月建成 Gitea + Woodpecker CI + docker-rollout + Nginx 零停机 DevOps 平台；8 月提前交付教师办公德育信息化全部四批模块；9 月完成实验室管理平台 6 大 KR（含危化品小程序 BPM 流程重构）全数收口。',
        metrics: [
          ['Rust 客户端', 'exe 打包闭环交付'],
          ['DevOps', '零停机 CI/CD'],
          ['12 KR', '多平台齐收口'],
        ],
      },
    ],
  },
  {
    id: 'sidecraft',
    code: '02 · SIDE CRAFT',
    title: '个人造物',
    subtitle: 'Atelier 67 · Night Atlas · TREK',
    summary: '为热爱、影像表达与个人审美品味而写',
    items: [
      {
        tag: 'PWA + Android · 开源',
        heroStat: 'v0.4.1',
        title: 'Atelier 67 · 索尼 a6700 App',
        desc: '两天迭代四版 · 真机验证开源',
        detail:
          '面向索尼 a6700 摄影爱好者的极简伴侣应用：周末两天从零构建 Cover Story 视觉基线、胶片边框与手机直出相机功能，完成 Web 38/38 与 Android 35/35 端到端测试及真机实测，以 MITNC-1.0 开源发布在 GitHub (lengmodkx/atelier-67)。',
        metrics: [
          ['v0.4.1', '两天 4 次迭代'],
          ['35/35 E2E', 'Android 真机通过'],
          ['GitHub 开源', 'MITNC-1.0'],
        ],
      },
      {
        tag: 'Next.js 16 · 视觉重塑',
        heroStat: 'Night Atlas',
        title: 'Lemon Blog · 夜航星图',
        desc: '深空黑 + 暖金 · 6 篇一线长文',
        detail:
          '基于 Next.js 16 + Tailwind v4 的静态博客平台，年末升级为「Night Atlas（夜航星图）」视觉语言；全年输出 Gateway OOM 排查、MinIO 上传超时优化、Dubbo Tag 路由踩坑、RustFS 部署指南与《2026 上半年 · 夜读相册》。',
        metrics: [
          ['Next.js 16', 'Tailwind CSS v4'],
          ['Night Atlas', '12·25 视觉焕新'],
          ['6 篇长文', '一线实战沉淀'],
        ],
      },
      {
        tag: 'Self-hosted · 工作流',
        heroStat: '365 天',
        title: 'TREK 足迹 & Obsidian 系统',
        desc: '青甘轨迹自托管 · 数据驱动复盘',
        detail:
          '12 月完成 TREK 足迹自托管部署并导入国庆青甘自驾轨迹；全年持续演进 Obsidian 个人知识库规范，用 frontmatter 驱动日常指标、运动打卡与周/月报自动统计，支撑起了 365 天一天未断的记录闭环。',
        metrics: [
          ['365 天', 'Obsidian 全年零断更'],
          ['TREK', '青甘轨迹自托管'],
          ['77.5 万字', '全年知识库沉淀'],
        ],
      },
    ],
  },
  {
    id: 'library',
    code: '03 · LIBRARY',
    title: '精神书架',
    subtitle: '9 套史书、技术书与《周易》',
    summary: '翻过的字，在喧嚣的年份里都长进了骨头里',
    items: [
      {
        tag: '历史通鉴 · 6 套大部头',
        heroStat: '秦汉 → 两晋',
        title: '水浒 · 楚汉 · 两汉 · 三国 · 两晋',
        desc: '重读水浒 · 写下独立思考随想',
        detail:
          '上半年重读《水浒传》完读，并一路啃下《秦二世必须死》《楚汉双雄》《两汉风云（全三册）》《三国争霸（全三册）》《两晋悲歌（全三册）》。读史让人在喧嚣的时代里保持冷静坐标，写下了《权力的本质》与《独立判断的代价》。',
        metrics: [
          ['6 套史著', '跨秦汉至两晋'],
          ['2 篇随想', '独立思考归档'],
          ['微信读书', '全年持续打卡'],
        ],
      },
      {
        tag: 'AI 工程前沿',
        heroStat: '8 篇解构',
        title: '《智能体设计模式》深度拆解',
        desc: '完整 MindMap · 落地 AI 考试平台',
        detail:
          '围绕《智能体设计模式：构建智能系统实践指南》逐章拆解核心架构、工具调用、反思循环与多智能体协作，输出 8 篇深度笔记与完整 MindMap，并直接指导了下半年 AI 题库出题、自动判卷与审核状态机设计。',
        metrics: [
          ['8 篇拆解', '附完整 MindMap'],
          ['学以致用', '落地 AI-1~AI-4'],
          ['100% 闭环', '理论到生产'],
        ],
      },
      {
        tag: '12 月年末静心之读',
        heroStat: '《周易》',
        title: '乾、坤与屯卦 · 5 篇札记',
        desc: '29 岁末尾的定力与三十岁序章',
        detail:
          '12 月下半月开启《周易》系统研读，从 00 读卦方法总览出发，完成乾卦、坤卦、乾坤对读与屯卦 5 篇札记——在“潜龙勿用”与“刚柔始交而难生”的古老智慧里，沉淀迈向三十岁的定力。',
        metrics: [
          ['5 篇札记', '乾·坤·对读·屯'],
          ['12 月启程', '年末静心之读'],
          ['长期主义', '30 岁序章'],
        ],
      },
    ],
  },
];

// Real 2026 AI & Token usage aggregated via `npx ccusage@20` (2026-01-01 ~ 2026-12-31)
export const AI_AGENTS_USED = [
  'Antigravity',
  'Claude Code',
  'Codex',
  'Kimi',
  'OpenCode',
  'DSH',
  'ZCode',
];

export const AI_MODELS_TOP: AiModelStat[] = [
  { name: 'DeepSeek V4.1 Flash', displayTokens: '11.84B', pct: 100, share: '53.8%' },
  { name: 'DeepSeek Flash', displayTokens: '5.32B', pct: 45, share: '24.2%' },
  { name: 'Kimi for Coding', displayTokens: '3.62B', pct: 31, share: '16.4%' },
  { name: 'MiniMax M3 系列', displayTokens: '507.0M', pct: 14, share: '2.3%' },
  { name: 'K3 / K3.1 Pro', displayTokens: '259.8M', pct: 10, share: '1.2%' },
  { name: 'Gemini 4 (Neon/Hyd)', displayTokens: '228.6M', pct: 9, share: '1.0%' },
  { name: 'GPT-5 / GLM-5 / Claude', displayTokens: '172.4M', pct: 7, share: '0.8%' },
];

export const AI_USAGE_LEDGER: AiLedgerHighlight[] = [
  { label: '全年总计 Token', value: '21.99B', note: '188 个 AI 活跃编码日 · 30 个模型', tone: 'accent' },
  { label: 'Prompt 缓存命中率', value: '97.3%', note: '21.40B Cache Read · 66.3M Output', tone: 'accent2' },
  { label: '单日峰值 · 12-21', value: '1.31B', note: '12 月单月狂飙 10.82B Tokens', tone: 'default' },
  { label: 'API 等效算力估值', value: '$1,076', note: '跨 7 款 AI Agent 协作（ccusage）', tone: 'default' },
];

export const REFLECTIONS: ReflectionEntry[] = [
  {
    date: '01·17',
    title: '真正的善良是有棱角的',
    body: '“我愿意帮你，但我也有我的底线；我体谅你的难处，但我也得顾着我自己。”',
    context: '28 岁生日的前一天，重新画清了善意与边界的刻度。',
  },
  {
    date: '01·18',
    title: '真正的力量，是把精力留给热爱与远方',
    body: '“不是永远不知疲倦，而是把有限精力稳稳放在热爱的事、在乎的人与心心念念的远方上。”',
    context: '写给 28 岁自己的生日长信，后来一整年都在照着这句话兑现。',
  },
  {
    date: '06·29',
    title: '悟出「6 秒情绪缓冲」',
    body: '“觉察冲动 → 给自己 6 秒缓冲 → 事后复盘，看它会不会软下来。”',
    context: '在高频加班与暑热里练出的情绪防波堤，三周后第一次完整实战成功。',
  },
  {
    date: '06·30',
    title: '先有再优，单点突破',
    body: '“用『每日 1 单位』打破完美主义拖延——一天集中突破 7 项核心功能。”',
    context: '年中复盘的关键转折：行动先于完美，推进感会反过来治愈焦虑。',
  },
  {
    date: '07·31',
    title: '守住认知的自主权',
    body: '“在遍布赢学的时代，忍受置悬、守住自己的判断，本身就是一种清醒的悲壮。”',
    context: '摘自随笔《独立判断的代价》，同一天独自驱车 888 公里开回呼和浩特。',
  },
  {
    date: '12·17',
    title: '从容沉淀，慢慢打磨自己的东西',
    body: '“时间没这么着急了，可以慢慢做、慢慢完善自己的东西。”',
    context: '十天后，用整个周末两天打磨并开源了索尼 a6700 伴侣应用 Atelier 67。',
  },
];

export const TRUE_FOCUS_ITEMS: KeywordItem[] = [
  { word: '清醒', caption: '守住认知自主权，365 天每天和自己诚实复盘。' },
  { word: '创造', caption: '21.99B AI 算力协同，从 1,972 TPS 政企高可用到两天开源 Atelier 67。' },
  { word: '远行', caption: '8 省市山川湖海，独驾 888 km 与 10 天青甘大环线。' },
  { word: '重启', caption: '5 月重启每日挥汗打卡，141 天累计 101,508 次动作与 52.4 km 奔行。' },
];

export const BENTO_STORIES: BentoStory[] = [
  {
    id: 'age',
    span: 'wide',
    tag: '01·18 → 12·31 ｜ 生日随笔',
    big: '28 → 29 岁',
    tone: 'accent',
    sub: '《与自己并肩 见山川湖海》· 站在而立之前',
    detail:
      '年初 28 岁写下：“我们从来没有弄丢当年那个年轻的自己，只是学会了给他披一件更抗风、更挡雨的衣裳，然后并肩走向更远的地方。”\n\n年末 29 岁写下：“欲说还休，却道天凉好个秋。”——不用一夜之间想清楚一切，你已经在路上了。',
    metrics: [
      ['28 岁启程', '见山川湖海'],
      ['29 岁末尾', '而立序章'],
      ['77.5 万字', '写给自己的信'],
    ],
  },
  {
    id: 'camera',
    span: 'narrow',
    tag: '06·16 & 12·27 ｜ 影像造物',
    big: 'a6700',
    tone: 'default',
    sub: '适马 56mm → 开源 Atelier 67',
    detail:
      '从 6 月入手适马 56mm f1.4 镜头，把大理、香格里拉、三星堆、应县木塔与茶卡盐湖定格成作品，到 12 月底用两天亲手写出索尼 a6700 伴侣 App「Atelier 67」并开源至 GitHub——把“看见”真正变成了“表达”。',
    metrics: [
      ['56mm f1.4', '定格 8 省市'],
      ['Atelier 67', '两天开源'],
      ['Android 真机', '35/35 通过'],
    ],
  },
  {
    id: 'friends',
    span: 'narrow',
    tag: '05·30 & 10·01 ｜ 挚友同行',
    big: '伴郎 · 10 天',
    tone: 'accent2',
    sub: '兄弟大婚 & 与 B 哥万里青甘',
    detail:
      '5 月 30 日穿上伴郎服送一路从高中走来的兄弟踏入下一个十年；国庆假期和 B 哥从呼和浩特一路自驾青甘大环线十天，10 月底赴京看凤凰传奇演唱会更是直接住进他家。',
    metrics: [
      ['05 · 30', '高中老友伴郎'],
      ['10 天自驾', '万里青甘同行'],
      ['10 · 31', '赴京看 Live'],
    ],
  },
  {
    id: 'sparks',
    span: 'wide',
    tag: '全年散落的微光 ｜ 真实善意',
    big: '365 天微光',
    tone: 'default',
    sub: '岗什卡雪山手信 · 帮朋友改简历 · 每天落笔',
    detail:
      '在岗什卡雪峰脚下扛着高原反应仍认真给老友们挑好纪念品；年末帮朋友反复打磨简历与面试题；还有 365 天里无论晴雨、每天打开本子认真记录的自己。',
    metrics: [
      ['雪山手信', '惦记每位老友'],
      ['简历打磨', '倾囊相助'],
      ['365 / 365', '全年未断'],
    ],
  },
];
