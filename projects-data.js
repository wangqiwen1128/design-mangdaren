/* ==========================================================
   项目数据清单（独立子页面方案用）
   ──────────────────────────────────────────────────────────
   新增作品：在下面数组里复制一整条 { … }，改好字段即可。
   - id：唯一编号，英文/数字/横杠，子页面地址 project.html?id=这里
   - title / meta / desc：标题、分类时间、项目描述
   - cover：封面图
   - gallery：详情长页面里的补充大图，数组形式，可放多张
   - video：留 null 表示无视频；
       本地视频：{ type: "file",  src: "assets/videos/xxx.mp4", poster: "封面图" }
       外部嵌入：{ type: "embed", src: "https://player.bilibili.com/..." }
   ========================================================== */

const PROJECTS = [
  {
    id: "brand-01",
    title: "XX 品牌视觉识别系统",
    meta: "品牌设计 · 2025",
    desc: "为消费品牌搭建的完整 VI：标志、标准色、字体规范与应用延展。涵盖门店物料、包装与线上头像体系，保证不同触点下视觉的一致性与识别度。",
    cover: "assets/images/cover-1.svg",
    gallery: ["assets/images/cover-2.svg", "assets/images/cover-4.svg", "assets/images/cover-5.svg"],
    video: null
  },
  {
    id: "poster-01",
    title: "节气主题系列海报",
    meta: "海报设计 · 2024",
    desc: "以二十四节气为线索的系列海报，通过版式、色彩与图形语言传达季节情绪，共 12 张，可用于社交媒体与线下展陈。",
    cover: "assets/images/cover-2.svg",
    gallery: ["assets/images/cover-1.svg", "assets/images/cover-6.svg"],
    video: null
  },
  {
    id: "motion-01",
    title: "品牌开场动态 Logo",
    meta: "动态视觉 · 2025",
    desc: "为品牌发布会制作的开场动态标识，节奏与音效配合，用于大屏与短视频片头。",
    cover: "assets/images/cover-3.svg",
    gallery: [],
    video: { type: "file", src: "assets/videos/demo.mp4", poster: "assets/images/cover-3.svg" }
  },
  {
    id: "poster-02",
    title: "茶饮系列包装设计",
    meta: "包装设计 · 2024",
    desc: "面向年轻消费群体的茶饮包装体系：主视觉插画、瓶身标签与礼盒结构，兼顾货架识别度与落地成本。",
    cover: "assets/images/cover-4.svg",
    gallery: ["assets/images/cover-2.svg", "assets/images/cover-5.svg"],
    video: null
  },
  {
    id: "brand-02",
    title: "文化活动主视觉",
    meta: "活动视觉 · 2023",
    desc: "为城市文化艺术节设计的主视觉系统：主 KV、延展物料、导视与社交媒体配图。",
    cover: "assets/images/cover-5.svg",
    gallery: ["assets/images/cover-1.svg", "assets/images/cover-4.svg"],
    video: null
  },
  {
    id: "motion-02",
    title: "产品宣传片片段",
    meta: "短视频 · 2023",
    desc: "产品上市宣传短片的动态包装：分镜、字幕动效、转场与调色，成片 30 秒。",
    cover: "assets/images/cover-6.svg",
    gallery: [],
    video: { type: "file", src: "assets/videos/demo2.mp4", poster: "assets/images/cover-6.svg" }
  }
];
