# 介绍

`vthree` 是一个基于 [three.js](https://threejs.org/) 的场景构建库。它在 three.js 之上对核心对象进行轻量封装，提供更加语义化、开箱即用的 API，帮助开发者快速搭建 3D 应用。

## 模块组成

`vthree` 采用 pnpm monorepo 结构，由以下子包组成：

| 包名                | 说明                                 |
| ------------------- | ------------------------------------ |
| `vthree`            | 主入口，聚合导出所有模块             |
| `@vthree/viewer`    | 查看器，统一组织场景、相机与渲染器   |
| `@vthree/scene`     | 场景，扩展背景与资源销毁能力         |
| `@vthree/camera`    | 透视 / 正交相机，简化初始化          |
| `@vthree/renderer`  | WebGL 渲染器，扩展尺寸与渲染回调     |
| `@vthree/lighting`  | 灯光，环境光 / 平行光 / 点光源等封装 |
| `@vthree/model`     | 模型，gltf / glb / obj 等格式加载    |
| `@vthree/animation` | 动画，模型动画片段的播放与控制       |
| `@vthree/controls`  | 控制器，轨道 / 弧形球交互            |
| `@vthree/raycaster` | 射线拾取，鼠标事件与交点检测         |
| `@vthree/shadow`    | 阴影，一键开启实时阴影               |

各子包均将 `three` 作为 peer dependency，需要项目中自行安装 `three`。

## 特性

- **开箱即用**：`Viewer` 一个对象即可串联场景、相机与渲染器，并自动挂载画布、驱动渲染循环。
- **语义化配置**：通过构造函数参数（Options）完成相机、场景、渲染器的初始化配置。
- **即时渲染**：渲染器默认 `immediate: true`，创建后自动开始渲染循环。
- **资源管理**：`Scene.destroys()` 与 `Viewer.destroys()` 提供几何体、材质、纹理的递归释放。
- **模型与动画**：`Model` 支持常用模型格式并保留加载结果中的动画片段，`AnimationPlayer` 负责片段播放与切换。
- **Vue 组合式函数**：提供 `useViewer`、`useScene`、`usePerspectiveCamera` 等组合式函数，在 Vue 组件中自动管理实例的创建与资源释放。

## 环境要求

- Node.js 22+
- pnpm（monorepo 使用 workspace 协议）
- three.js（peer dependency）
