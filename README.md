# NEO — 个人旅行分享博客

一个零构建、纯静态的旅行博客。视觉语言借鉴 Tesla 官网：白底、单一强调色（日落橙 `#C26B3A`）、全屏大图、一屏一信息、无阴影无渐变。

- 技术：原生 HTML / CSS / JavaScript，无构建步骤
- 内容：Markdown 文件，浏览器端渲染
- 语言：中英双语，可切换
- 托管：GitHub Pages

## 目录结构

```
.
├── index.html              首页：全屏目的地分段 + 目的地缩略图
├── list.html               游记列表：卡片墙 + 筛选
├── post.html               文章详情：?id=文章ID&lang=zh|en
├── css/style.css           设计 token、排版、组件、响应式
├── js/
│   ├── app.js              语言切换、i18n、导航、淡入、页头页脚
│   ├── data.js             中英文字典 + 游记元数据
│   ├── markdown.js         Markdown 加载与净化
│   └── vendor/             marked.js 与 DOMPurify（本地依赖）
├── posts/                  游记正文（每篇中英各一个 .md）
├── assets/images/          你自己的旅行照片
└── README.md               本说明
```

## 本地预览

文章通过 `fetch` 加载 Markdown，因此**不能直接双击 `index.html`**（浏览器会因为 CORS 拦截）。请在项目根目录启动本地服务器：

```bash
python3 -m http.server 8000
```

然后打开 <http://localhost:8000>。

## 新增一篇游记

1. 复制示例文件，改名为你的文章 ID（例如 `posts/dali.zh.md` 和 `posts/dali.en.md`），写入正文。  
   正文里只写内容，不写标题、日期等元数据。
2. 打开 `js/data.js`，在 `posts` 数组里加一条对象，参考现有两条填写：
   - `id`：与 Markdown 文件名一致
   - `cover`：封面图路径（可放 `assets/images/`）
   - `date`、`days`、`transport`、`gear`
   - `name`、`location`、`subtitle`、`excerpt` 都要同时提供 `zh` / `en`
   - `theme`：用于列表筛选，如 `city` / `nature`
3. 把照片放进 `assets/images/`，更新 `cover` 路径。
4. 刷新网站即可在首页、列表页看到新文章。

UI 按钮和导航文字在 `js/data.js` 的 `i18n` 里修改。

## 部署到 GitHub Pages

1. 把代码 push 到 `main` 分支。
2. 进入 GitHub 仓库 → `Settings` → `Pages`。
3. `Source` 选择 `Deploy from a branch`，分支选 `main`、目录选 `/ (root)`，点击 `Save`。
4. 等待几十秒后访问：<https://aiefire1523.github.io/neo/>

## 图片来源

首期示例图片来自 [Unsplash](https://unsplash.com/license)、[Pexels](https://www.pexels.com/license/)（名古屋城照片由 Casia Charlie 拍摄）与 [Wikimedia Commons](https://commons.wikimedia.org/)（鸭嘴兽照片由 Charles J. Sharp 拍摄，[CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)），仅作占位演示。正式发布前请替换成你自己的旅行照片。

## 设计说明

- 强调色 `#C26B3A` 只用于主按钮，全站不出现第二种彩色。
- 按钮 4px 圆角，hover 只改颜色，过渡 0.33s。
- 导航初始透明，滚动后变半透明白底 + 磨砂。
- 正文 16px / 行高 1.7 / 行宽 680–760px，兼顾阅读舒适度。
- 文章页为 70/30 分栏，右侧行程信息 sticky。
