# 视觉设计师个人作品集网站 · 从零搭建与上线教程

这是一套纯静态网站模板（HTML + CSS + JavaScript，不需要安装任何编程环境）。
你只需要做三件事：**① 替换成自己的作品 → ② 部署到免费托管平台拿到链接 → ③ 生成二维码**，别人点链接或扫码就能看到你的网站。

---

## 一、先认识文件结构

解压后你会看到这个文件夹：

```
portfolio/
├── index.html              ← 网站主页（文字、作品卡片在这里改）
├── project.html            ← 独立项目子页面模板（点卡片跳进的长页面）
├── projects-data.js        ← 项目数据清单（子页面的标题/描述/多图/视频在这里配）
├── css/
│   └── style.css           ← 样式表（配色、排版，一般不用动）
├── js/
│   ├── main.js             ← 主页交互（筛选、弹窗/跳转）
│   └── project.js          ← 子页面渲染脚本（一般不用动）
└── assets/
    ├── images/             ← 放作品封面图（现在是占位图）
    ├── videos/             ← 放作品视频（MP4）
    └── resume.pdf          ← 可选：放你的简历 PDF
```

> 改内容主要动三处：`index.html`（卡片与主页文字）、`projects-data.js`（子页面详情）、`assets/`（图片、视频）。

### 两种作品详情方式（已同时内置，可切换）
- **独立子页面（当前默认）**：点卡片跳转到 `project.html?id=编号` 的独立长页面，适合作品内容多、长图多的项目；带「上一个 / 下一个项目」切换。
- **详情弹窗（备用）**：不跳页，在当前页弹窗内滚动。只要把卡片上的 `data-href="..."` 删掉，就会回退成弹窗模式。

---

## 二、第一步：在自己电脑上先看效果

### 方式 A：直接打开（最快）
1. 找到文件夹里的 `index.html`
2. 双击，它会用浏览器打开，你就能看到模板效果（首页、作品网格、点击卡片弹详情、手机上也自适应）。

### 方式 B：起一个本地小服务器（推荐，避免个别浏览器拦截本地视频）
如果你电脑装了 Python：
1. 在 `portfolio` 文件夹里打开终端 / 命令行
2. 执行：`python3 -m http.server 8080`
3. 浏览器访问：`http://localhost:8080`

> 后续每次改完文件，刷新浏览器即可看到变化。

---

## 三、第二步：替换成你的个人信息

用文本编辑器打开 `index.html`（推荐免费编辑器：**VS Code**，记事本也能用）。
文件里所有需要你改的地方都标了 `✏️ 在这里改` 的注释，按顺序改：

| 位置 | 改什么 |
| --- | --- |
| 第 7 行 `<title>` | 浏览器标签上的标题，如「张三 — 视觉设计师作品集」 |
| Hero 区块 | 你的姓名、一句简介、擅长方向 |
| 关于我区块 | 个人介绍文案、技能 / 软件列表 |
| 联系区块 | 邮箱、简历下载、Behance / 站酷 / 微信等社交链接 |
| 页脚 | 姓名与年份 |

**改名字的小技巧**：在编辑器里用「查找替换」（Ctrl+H），把模板里的 `YOUR NAME` 一次性替换成你的名字。

---

## 四、第三步：替换图片作品

### 1. 准备图片（重要，决定网站打开速度）
- 格式：`JPG`（照片类）或 `WebP`（优先，体积更小）；`PNG` 只用于需要透明底的图
- 尺寸：封面图长边 **1600—1920px** 即可，不要直接放 5000px 的原图
- 体积：单张尽量 **控制在 1—2MB 以内**；在线压缩工具：Squoosh（squoosh.app）、TinyPNG
- 把压缩好的图片放进 `assets/images/` 文件夹，文件名用英文/数字，例如 `brand-01.jpg`

### 2. 在网页里换上图片
在 `index.html` 里找到对应卡片，把：

```html
<img src="assets/images/cover-1.svg" alt="品牌视觉作品封面" loading="lazy" />
```

改成：

```html
<img src="assets/images/brand-01.jpg" alt="你的作品名称" loading="lazy" />
```

### 3. 新增一个作品卡片
复制一整段卡片（从 `<article class="card"` 到 `</article>`），粘贴到网格里，然后改三处：
- `data-category`：分类，可选 `brand`（品牌平面）/ `poster`（海报包装）/ `motion`（动态视频）
- `data-title`、`data-desc`、`data-meta`：弹窗详情里的标题、描述、时间标签
- 卡片里 `<h3>` 和 `<p>`：网格上显示的标题和标签

### 3.1 详情长页面放多张作品图（弹窗内上下滚动）
点击卡片打开的详情弹窗是一个可以上下滚动的长页面。除封面外想再放多张过程图 / 延展图，给卡片加一行 `data-gallery`，图片路径用英文逗号分隔：

```html
<article class="card" data-category="brand"
  data-title="项目名称"
  data-desc="项目描述……"
  data-meta="品牌设计 · 2025"
  data-gallery="assets/images/detail-1.jpg, assets/images/detail-2.jpg, assets/images/detail-3.jpg">
```

- 图片会按顺序纵向排在封面下方，弹窗内滚动浏览，背景主页不会跟着滚。
- 长图建议长边 2500px 以内、WebP/JPG 压缩后再放，避免加载过慢。
- 不需要补充图时，删掉 `data-gallery` 这一行即可。

### 3.2 配置独立项目子页面（当前默认方式）

每个作品对应一个可单独打开的长页面，配置集中在 `projects-data.js`。新增一个项目：

1. 打开 `projects-data.js`，复制一整条 `{ … }`，改成你自己的内容：

```js
{
  id: "brand-01",                        // 唯一编号，英文/数字/横杠
  title: "项目名称",
  meta: "品牌设计 · 2025",
  desc: "项目背景、你的职责、设计思路……",
  cover: "assets/images/cover-1.jpg",    // 封面图
  gallery: ["assets/images/detail-1.jpg", "assets/images/detail-2.jpg"], // 补充大图，可多张
  video: null                            // 无视频填 null；见下方视频写法
}
```

2. 在主页 `index.html` 的卡片上，把 `data-href` 指到对应编号：

```html
<article class="card" data-category="brand" data-href="project.html?id=brand-01" …>
```

3. 子页面会自动生成：标题、描述、封面 + 多图画廊、视频，以及「上一个 / 下一个项目」切换。

**子页面视频写法**（二选一）：

```js
// 本地 MP4
video: { type: "file", src: "assets/videos/showreel.mp4", poster: "assets/images/cover-3.jpg" }

// 外部嵌入（B站 / YouTube / Vimeo）
video: { type: "embed", src: "https://player.bilibili.com/player.html?bvid=BVxxxxxx" }
```

> 想从「子页面模式」切回「弹窗模式」：删掉卡片上的 `data-href="..."` 即可，其余不用动。

### 4. 删除作品
不想要的卡片，整段 `<article class="card">…</article>` 删掉即可；`assets/images/` 里没用的占位图也可以一并删除。

---

## 五、第四步：替换 / 新增视频作品

网站支持两种视频方式，**优先推荐方式二（外部嵌入）**，视频不占你自己网站的空间，加载更快。

### 方式一：本地 MP4 文件
1. 视频转成 **MP4（H.264）**，放进 `assets/videos/`，例如 `project-01.mp4`
2. 找到视频卡片，改：

```html
<video src="assets/videos/project-01.mp4" poster="assets/images/cover-3.svg"
       muted loop playsinline preload="none"></video>
```

> `poster` 是视频没播放时显示的封面图，换成你自己的封面图路径。
> 提醒：托管平台免费空间有限，大视频不要都塞本地，优先用方式二。

### 方式二：嵌入 B站 / YouTube / Vimeo（推荐）
1. 先把视频上传到 B站（国内）或 YouTube / Vimeo
2. 在视频页面点「分享 → 嵌入 / 复制嵌入代码」，拿到 iframe 链接
3. 在 `index.html` 最底部有现成的示例注释，把卡片里的 `<video>` 整段替换成：

```html
<div class="card__media card__media--embed">
  <iframe src="https://player.bilibili.com/player.html?bvid=BVxxxxxx&autoplay=0"
          title="视频播放器" frameborder="0" allowfullscreen></iframe>
  <span class="badge-video">VIDEO</span>
</div>
```

---

## 六、第五步：本地检查一遍再上线

上线前在浏览器里确认：
- [ ] 姓名、简介、邮箱、社交链接都正确
- [ ] 每张封面图都能正常显示，没有裂图
- [ ] 每个视频都能播放；嵌入视频能正常打开
- [ ] 分类筛选（全部 / 品牌平面 / 海报包装 / 动态视频）点击正常
- [ ] 手机宽度下页面排版不乱（浏览器按 F12 → 点手机图标可模拟）

---

## 七、第六步：部署上线，拿到公开链接

下面给三条路线，**新手推荐路线一（Vercel）**，全程免费、可视化操作。

### 路线一：Vercel 部署（推荐，国内访问相对稳定）

1. **注册账号**：打开 https://vercel.com ，用邮箱或 GitHub 账号注册（免费 Hobby 版足够个人作品集）。
2. **上传网站文件**，二选一：
   - **A. 连 GitHub 仓库（方便以后更新）**
     1. 在 GitHub 新建一个仓库（Public 或 Private 都行），名字如 `portfolio`
     2. 把整个 `portfolio` 文件夹里的文件上传到仓库（网页端 Add file → Upload files 即可）
     3. 回到 Vercel → 右上角 `Add New…` → `Project` → 选择刚才的 GitHub 仓库 → `Import`
     4. 框架选择 `Other`，不用改任何设置，点 `Deploy`
   - **B. 直接拖拽（最快，不用 Git）**
     1. 打开 https://vercel.com/new ，找到 `Deploy without Git` / 拖拽上传入口
     2. 把 `portfolio` 文件夹拖进去，等待部署完成
3. **拿到链接**：部署成功后，Vercel 会给你一个域名，形如 `https://your-portfolio.vercel.app`。
   浏览器打开这个链接，就是你的公开网站，发给别人即可访问。

### 路线二：Netlify Drop（最简单的拖拽上线）
1. 打开 https://app.netlify.com/drop
2. 把整个 `portfolio` 文件夹直接拖到网页虚线框里
3. 几秒后自动生成链接，形如 `https://random-name.netlify.app`，注册免费账号后可以改名。

### 路线三：GitHub Pages（如果你已经用 GitHub）
1. 把文件推送到一个 GitHub 仓库
2. 仓库 → `Settings` → `Pages`
3. `Source` 选 `Deploy from a branch`，分支选 `main`，目录选 `/ (root)`，保存
4. 等待 1—2 分钟，访问 `https://你的用户名.github.io/仓库名/`

> 三条路线对比：Vercel 更新最方便；Netlify Drop 最快；GitHub Pages 最稳但国内访问偶尔偏慢。

---

## 八、第七步：生成二维码

1. 复制你部署后的公开链接（如 `https://your-portfolio.vercel.app`）
2. 打开免费二维码生成器：**草料二维码**（cli.im）、或任意「二维码生成」在线工具
3. 粘贴链接 → 生成二维码 → 下载 PNG
4. 这张二维码可以印在名片、简历、海报上，别人用手机扫码即可打开网站。

---

## 九、可选：绑定自己的独立域名（更专业）

免费平台给的是三级域名；想要 `yourname.com` 这种独立域名：

1. 在域名注册商购买：阿里云 / 腾讯云（国内）、Namecheap / Cloudflare（海外），`.com` 约几十元/年，`.xyz` 更便宜
2. 在 Vercel / Netlify 项目设置里找到 `Domains` → 添加你的域名
3. 按平台提示，去域名服务商后台配置两条解析记录（CNAME / A 记录）
4. 等待解析生效（几分钟到几小时），平台会自动帮你配好 HTTPS

---

## 十、以后想更新作品怎么办

- **用 Vercel + GitHub 的方式**：把新图片/视频上传到仓库对应目录，改好 `index.html`，推送后 Vercel 会自动重新部署，链接不变。
- **用 Netlify Drop / 直接拖拽的方式**：改完本地文件后，重新拖一次上传即可。

---

## 附录 A：作品素材规格建议

| 类型 | 建议规格 | 备注 |
| --- | --- | --- |
| 封面图 | 1600—1920px 长边，JPG/WebP，≤2MB | 统一画幅比例（模板按 4:3 展示） |
| 详情大图 | 1920px 以内 | 弹窗内展示 |
| 视频（本地） | MP4 / H.264，1080P，≤20MB | 长视频请走外部嵌入 |
| 简历 | PDF，文件名 `resume.pdf`，放 `assets/` | 不提供可删掉按钮 |

## 附录 B：常见问题

**Q：双击打开网页，视频不播放？**
A：部分浏览器会拦截本地视频，用「方式 B 本地服务器」打开再试；上线后不存在这个问题。

**Q：图片显示裂图？**
A：检查 `src` 路径和文件名是否完全一致（大小写、空格、中英文）；图片是否真的放进了 `assets/images/`。

**Q：网站打开很慢？**
A：基本都是图片/视频太大。先压缩图片；大视频改为 B站/YouTube 嵌入。

**Q：想改整体配色？**
A：打开 `css/style.css`，最上面 `:root` 里有 `--accent`（强调色）、`--bg`（背景）等变量，改色值即可全站生效。

**Q：手机上排版乱了？**
A：模板已做响应式；如果是你自己新加的内容溢出，检查图片宽度是否加了 `max-width: 100%`。
