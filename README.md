# 帖磊·设计作品合集

在线访问：[tie-lei-design-portfolio.pages.dev](https://tie-lei-design-portfolio.pages.dev/)

双击 `index.html` 打开当前作品集。本地作品可离线浏览，外部站点链接需要联网。`原版.html` 保留初始页面结构以供对照。

## 文件结构

- `01-品牌设计` 至 `06-其他设计`：六类共展示 144 件作品，含图片、视频、PDF、Word 和 Excel。视觉部 SOP 按流程分为五组，共 19 份文件。
- `assets`：网页缩略图、轻量视频及封面、PDF 与 Word 的逐页预览图、表格 HTML 预览。
- `style.css`、`app.js`、`viewer.js`：改进版样式和交互；`assets/sheet-viewer.js`：表格预览的缩放与拖拽；`original-style.css`、`original-app.js`：原版样式和交互。
- `qa`：桌面与手机视图截图，以及交互检查结果。

## 本地改进

1. 两处品牌网页长图在原有尺寸内支持滚轮或触屏上下浏览，边缘渐隐提示剩余内容；点击仍可查看完整长图。
2. 调整档案、精选区和关于区的标题断行与手机字号。
3. 手机导航保留“精选”“全部作品”直达入口，将“关于”“联系”收进菜单。
4. 手机档案筛选按需展开，第一组作品更早进入视野；品牌网页用可读的封面比例展示。
5. 包装设计补充“印刷展开图”说明和展示边框，避免将生产图误读为成品效果图。
6. 首屏轻微入场，导航、作品入口和按钮提供短暂反馈；手机菜单与作品预览平滑开合。键盘操作即时响应，开启系统“减少动态效果”时停用位移动效。
7. 所有作品可在站内预览。图片与视频支持滚轮缩放，PDF、Word 和表格用普通滚轮上下浏览。底部缩放按钮支持 10% 至 200%，顶部可打开原文件。PDF 和 Word 的预览页会随浏览位置加载。

`mirror-assets.mjs` 和 `asset-manifest.json` 对应初始站点的素材镜像。`qa-local.mjs` 可重新生成本地浏览器截图，`qa-attachment-performance.mjs` 可验证当前附件预览。

`.qa-edge-profile` 和 `.qa-edge-mobile` 是首次截图检查留下的临时浏览器配置，各约 6.5 MB；它们不参与网页运行。

## 部署

运行 `node build.mjs` 会把公开网页所需文件整理到 `dist`。Cloudflare Pages 使用 `dist` 作为输出目录。构建时，《古风江湖武侠意境》的线上链接使用 `deploy-media/wuxia.mp4`，本地 HTML 使用原片。
