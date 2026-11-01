---
layout: home

hero:
  name: 'vthree'
  text: '基于 three.js 的场景构建库'
  tagline: 将查看器、场景、相机与渲染器封装为开箱即用的模块，快速搭建 3D 应用
  actions:
    - theme: brand
      text: 快速开始
      link: /guide/getting-started
    - theme: alt
      text: API 参考
      link: /api/viewer

features:
  - icon: 🎥
    title: Viewer 查看器
    details: 统一组织场景、相机与渲染器，自动挂载画布并驱动渲染循环，支持即时渲染模式。
    link: /api/viewer
  - icon: 🏗️
    title: Scene 场景
    details: 在 three.js Scene 之上扩展背景（颜色 / 纹理 / 视频）配置与资源销毁能力。
    link: /api/scene
  - icon: 📷
    title: Camera 相机
    details: 快速设置透视相机与正交相机的视锥、位置与观察目标，默认参数即可直接使用。
    link: /api/camera
  - icon: 🖥️
    title: WebGLRenderer 渲染器
    details: 基于 WebGLRenderer 扩展尺寸、像素比与渲染前后回调，简化初始化流程。
    link: /api/renderer
  - icon: 💡
    title: Lighting 灯光
    details: 封装环境光、平行光、点光源、聚光灯、半球光与矩形区域光，支持按类型配置并一键接入 Viewer。
    link: /api/lighting
  - icon: 📦
    title: Model 模型
    details: 按类型加载 gltf、glb、obj、fbx 等常用三维模型，基于 LoadingManager 统一管理加载进度。
    link: /api/model
  - icon: 🎬
    title: Animation 动画
    details: 在 three.js AnimationMixer 之上封装动画播放器，支持模型自带片段的播放、切换、淡入淡出与暂停恢复。
    link: /api/animation
  - icon: 🕹️
    title: Controls 控制器
    details: 在 three.js OrbitControls 与 ArcballControls 之上简化初始化，一键配置旋转、缩放、平移等交互参数。
    link: /api/controls
  - icon: 🎯
    title: Raycaster 射线拾取
    details: 基于 three.js Raycaster 简化射线初始化，支持鼠标事件拾取与对象交点检测。
    link: /api/raycaster
  - icon: 🌑
    title: Shadow 阴影
    details: 一键开启实时阴影，传入渲染器、光源与投影物体即可配置阴影贴图与投影参数。
    link: /api/shadow
---
