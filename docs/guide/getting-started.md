# 快速开始

## 安装

本项目使用 pnpm 管理依赖，各子包通过 workspace 协议相互引用：

```bash
pnpm add vthree three
```

## 最小示例

使用 `Viewer` 即可快速创建一个可渲染的 3D 场景：

```ts
import { Viewer } from 'vthree'

const viewer = new Viewer({
  // 画布挂载到的 DOM 元素（可选，默认 document.body）
  target: document.getElementById('app')!,
  cameraOptions: {
    fov: 75,
    position: [100, 100, 100],
    target: [0, 0, 0],
  },
  // 通过配置启动灯光，type 决定灯光类型
  lights: [
    { type: 'ambient', intensity: 0.5 },
    { type: 'directional', position: [10, 10, 10], target: [0, 0, 0] },
  ],
})
```

创建后，渲染器会以默认尺寸（1920×1080）挂载画布，并立即开始渲染循环。

## 分别使用各模块

如果希望更精细地控制每个模块，也可以独立使用：

```ts
import { Scene, PerspectiveCamera, WebGLRenderer, AmbientLight, DirectionalLight } from 'vthree'

const scene = new Scene({
  background: { type: 'color', url: '#0e0e0e' },
})

const ambientLight = new AmbientLight({ intensity: 0.5 })
const directionalLight = new DirectionalLight({
  position: [10, 10, 10],
  target: [0, 0, 0],
})

scene.add(ambientLight, directionalLight)

const camera = new PerspectiveCamera({
  fov: 60,
  aspect: window.innerWidth / window.innerHeight,
  position: [0, 0, 10],
})

const renderer = new WebGLRenderer({
  size: { width: window.innerWidth, height: window.innerHeight },
  beforeRenderCallback: () => {
    // 每帧渲染前的回调
  },
})

renderer.setAnimationLoop(() => {
  renderer.render(scene, camera)
})
```

## 加载模型与播放动画

通过 `models` 配置声明式加载模型，模型自带的动画片段可交给 `AnimationPlayer` 播放：

```ts
import { Timer } from 'three'
import { AnimationPlayer, Viewer } from 'vthree'

const timer = new Timer()
let player: AnimationPlayer | undefined

const viewer = new Viewer({
  target: document.getElementById('app')!,
  models: [{ type: 'glb', url: 'model.glb' }],
  webGLRendererOptions: {
    beforeRenderCallback: () => {
      timer.update()
      player?.update(timer.getDelta())
    },
  },
})

const [model] = viewer.getModels()
const loaded = await model.promise

player = new AnimationPlayer({ object: loaded.scene, clips: loaded.animations })
player.play(player.clipNames[0])
```

模型加载与动画的完整参数详见 [Model 模型](/api/model) 与 [Animation 动画](/api/animation)。

## 销毁与清理

`Viewer` 与 `Scene` 均提供了 `destroys()` 方法，用于释放渲染资源并解除循环：

```ts
viewer.destroys()
```

::: tip
`Viewer.destroys()` 内部会停止渲染循环、移除画布、释放渲染器与场景资源，调用后实例不可复用。
:::

## 在 Vue 中使用组合式函数

`vthree` 为每个核心对象提供了对应的组合式函数（`useXxx`），可在 Vue 组件中自动管理实例的创建与销毁。组合式函数返回 `shallowRef` 包裹的实例，组件卸载时自动释放资源（如渲染器、场景、控制器）。

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { useViewer } from 'vthree'

const container = ref<HTMLElement | null>(null)

useViewer(container, {
  cameraOptions: { position: [100, 100, 100] },
  sceneOptions: { background: { type: 'color', url: '#0e0e0e' } },
})
</script>

<template>
  <div ref="container" />
</template>
```

除 `useViewer` 外，各子包还提供了 `useScene`、`usePerspectiveCamera`、`useOrthographicCamera`、`useWebGLRenderer`、`useAmbientLight`、`useDirectionalLight`、`usePointLight`、`useSpotLight`、`useHemisphereLight`、`useRectAreaLight`、`useModel`、`useAnimation`、`useRaycaster`、`useShadow`、`useOrbitControls`、`useArcballControls` 等组合式函数，详见各包的 API 文档。

## 下一步

- 查看 [Viewer 查看器](/api/viewer) 的完整配置项
- 了解 [Lighting 灯光](/api/lighting) 的各类灯光用法
- 了解 [Model 模型](/api/model) 与 [Animation 动画](/api/animation) 的加载与播放方式
- 了解 [Shadow 阴影](/api/shadow) 的实时阴影配置
- 了解 [Scene 场景](/api/scene) 的背景配置与资源销毁
