# Binghao Tu (Bruce) · Personal Portfolio

双语个人介绍网站，面向 GitHub Pages、Vercel 等静态托管平台。

## 本地运行

```bash
npm install
npm run dev
```

## 构建

```bash
npm run build
```

构建结果在 `dist/` 目录。

## 部署到 GitHub Pages

当前仓库为 `Bruce-778/Bruce-778.github.io`，线上地址为 https://bruce-778.github.io/ 。

1. 本地运行 `npm run build`，检查中英文页面。
2. 将修改提交并推送到 `main` 分支。
3. `.github/workflows/deploy.yml` 会自动构建并发布。完成后检查 GitHub Actions 中的部署结果。

仓库的 **Settings → Pages** 发布来源使用 **GitHub Actions**。

项目使用相对资源路径，因此可以部署在 `username.github.io/repository-name/` 这样的子路径下。

## 更新内容

- 中英文内容：`src/main.js`
- 页面样式与响应式布局：`src/style.css`
- 图片和简历素材：`public/assets/`
- 页面标题、图标和基础元数据：`index.html`

公开简历为 `public/assets/bruce-tu-resume.pdf`，首页和联系区均提供新标签页打开的 PDF 链接，联系区另有下载入口。此文件于 2026-10-15 替换为用户提供的 `屠炳豪-简历.pdf`，保持原文件内容。链接的无障碍名称注明 PDF 为中文。以后更新简历时直接替换此文件并重新部署即可。

教育经历使用 `journey.items` 中的结构化记录：学校、学位、学院、专业、研究方向和导师分开维护。智能体构建与设计、人机交互、数据分析及导师许玮归属于浙江工业大学。

浏览器标签页固定显示 **Binghao Tu**。中文首屏显示 **Bruce Tu 屠炳豪**，英文显示 **Binghao Tu** 和手写体 **Bruce**。首屏两所学校的名称链接到对应的学习经历。可直接分享[中文版](https://bruce-778.github.io/?lang=zh)或[英文版](https://bruce-778.github.io/?lang=en)。切换语言时保留当前栏目、阅读位置和轮播内容。

## 页面结构与交互

- 左上角的 Bruce 可返回首页。首屏使用西湖主题插画 `west-lake.webp`，以 CSS 将 `profile.jpg` 放入拱窗形白边相框。地点标签位于相框左下角，手机端将肖像移到姓名上方。
- 页眉、轮播选择器和主要按钮共用半透明样式。当前选项跟随中英文标签的实际宽度，悬停时的反光仅在支持精细指针的设备上跟随鼠标。开启减少动态效果后关闭跟随与过渡，开启减少透明度后使用实色底。
- 顶部导航高亮正在阅读的栏目。820px 及以下使用可展开的菜单，支持 Escape、点击外部、移出焦点和选中栏目后收起。
- 「关于我」中的三项数据均属于 Xiooh Travel。点击项目名可直达项目卡片。轮播数据放在 `about.gallery`，使用真实校园照片、网站截图和官方会议封面。支持手动选择、方向键、Home、End 和横向滑动。非当前页使用 `inert`。
- 实习经历按时间倒序展示。学校名称旁使用官方校标，公司条目保留文字信息。学习经历同时保留校园照和校标。荣誉与软件著作权汇总在两所学校下方。
- 论文由 `publications` 与 `preprints` 维护。每个会议条目单独维护固定 ID、题名、作者身份、会议封面、论文原文与会议资料链接。预印本单独显示。新增条目后检查中英文标题、原文与封面是否匹配。
- 点击封面进入预览，可用按钮、左右方向键和水平滑动翻页。Escape 或点击遮罩可关闭预览并恢复键盘焦点。EMNLP 使用带 30 周年标识和苏州夜景的官方主视觉。素材说明见 [ASSET_SOURCES.md](ASSET_SOURCES.md)。
- 点击邮箱地址直接打开邮件应用。联系区另有 GitHub、简历预览和 PDF 下载入口。

## 排版与维护

导航、首屏和正文共用内容宽度及页边距。实习和项目在 760px 起并排展示。会议论文在 1110px 及以下改成单列，封面等高并保持原图比例。正文通过 `protectLineEndings` 保护结尾词组和英文连字符词。系统设置为减少动态效果时会关闭过渡和滚动动画。

字体和授权文本随站点发布，位于 `public/assets/fonts/`。英文姓名、标题和座右铭使用 EB Garamond，中文姓名和标题使用 Noto Serif SC。正文使用 DM Sans 与 Noto Sans SC。页眉和英文昵称共用 Whisper 签名字体。中文字体、座右铭斜体与签名仅包含相应文案的字符。更改文案时请检查新增字符，必要时通过 Google Fonts CSS API 的 `text` 参数更新相应的 WOFF2 子集。授权见 [字体来源](ASSET_SOURCES.md#local-fonts)。
