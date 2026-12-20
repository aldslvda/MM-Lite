# M&M Lite

轻量、零依赖的静态网页健身动作 3D 肌骨与生物力学交互模拟项目。通过 WebGL 三维动作与二维关节切面同步演示，直观理解训练动作中的骨骼运动、肌肉协同与关节受力变化。

## 动作模块

目前仅包含第一个动作模块，后续会陆续补充更多常用训练动作：

- **坐姿推肩 · 盂肱关节**（已上线）：演示三角肌与肩胛下肌、冈下肌、小圆肌如何协同稳定肱骨头，以及肩肱节律和肩峰下间隙的变化。
- **更多动作**（计划中）：待逐步扩展其他常用力量训练动作的肌骨与关节模拟。

## 快速开始

- **在线访问**：[GitHub Pages](https://aldslvda.github.io/MM-Lite/)（首次需在仓库 Settings → Pages → Source 选择 **GitHub Actions**，此后推送到 `main` 会自动通过 [deploy-pages.yml](.github/workflows/deploy-pages.yml) 发布，也可在 Actions 中手动触发 **Run workflow**）。
- **本地离线**：保留目录结构，直接双击 [index.html](index.html) 即可在支持 WebGL 的浏览器中使用，无需安装或构建。

体验坐姿推肩模块时，可点击「中段」停在 90°，依次切换正常稳定、低协同和冠状面加内旋三种模式观察切面变化；切换到后背视角可查看冈下肌和小圆肌，拖动滑块可单独调节肌肉协同程度与姿态。

## 文件结构

- `index.html`：页面入口
- `styles.css`：布局与样式
- `js/app.js`：交互与播放控制
- `js/biomechanics.js`：教学模型与解剖说明
- `js/webgl_engine.js`：三维渲染引擎
- `js/scene_builder.js`：骨骼、肌肉与动作场景
- `js/cross_section.js`：同步关节切面

本模型仅供教学示意，位移经过放大，数值并非个人实测，不能用于临床诊断或判断动作安全性。
