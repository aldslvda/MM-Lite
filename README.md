# M&M Lite — 坐姿推肩 · 盂肱关节 3D 肌骨模拟

这个零依赖静态网页同步展示 WebGL 三维动作和二维关节切面，帮助理解三角肌与肩胛下肌、冈下肌、小圆肌如何协同稳定肱骨头，以及肩肱节律和肩峰下间隙的变化。

## 快速开始

保留目录结构，双击 [index.html](index.html) 即可在支持 WebGL 的浏览器中离线使用，无需安装或构建。

在线发布：首次在 Settings → Pages → Build and deployment → Source 选择 **GitHub Actions**。之后每次推送到 `main` 都会自动运行 [发布工作流](.github/workflows/deploy-pages.yml)，将站点部署到 [GitHub Pages](https://aldslvda.github.io/MM-Lite/)。也可在 Actions 中选择该工作流，点击 **Run workflow** 手动发布。

点击「中段」停在 90°，依次切换正常稳定、低协同和冠状面加内旋三种模式，观察切面变化。切换到后背视角可查看冈下肌和小圆肌；拖动滑块可单独调节肌肉协同程度和姿态。

## 文件结构

- `index.html`：页面入口
- `styles.css`：布局与样式
- `js/app.js`：交互与播放控制
- `js/biomechanics.js`：教学模型与解剖说明
- `js/webgl_engine.js`：三维渲染引擎
- `js/scene_builder.js`：骨骼、肌肉与动作场景
- `js/cross_section.js`：同步关节切面

本模型仅供教学，位移经过放大，数值并非个人实测，不能用于临床诊断或判断动作安全性。
