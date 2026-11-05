# Viewer 查看器

`Viewer` 是 `@vthree/viewer` 包的核心类，用于统一组织场景（`Scene`）、相机（`PerspectiveCamera` / `OrthographicCamera`）与渲染器（`WebGLRenderer`），并负责画布挂载与渲染循环。

## 导入

```ts
// 或
import { Viewer } from '@vthree/viewer'
import { Viewer } from 'vthree'
```

## 构造函数

```ts
new Viewer(options?: ViewerOptions)
```

`options` 可选，各字段说明如下：

| 字段                   | 类型                                    | 默认值          | 说明                                      |
| ---------------------- | --------------------------------------- | --------------- | ----------------------------------------- |
| `target`               | `HTMLElement`                           | `document.body` | 画布挂载的目标元素                        |
| `sceneOptions`         | `SceneOptions`                          | `undefined`     | 透传给 `Scene` 的配置                     |
| `cameraOptions`        | `CameraOptions`                         | `undefined`     | 透传给相机的配置，`type` 决定相机类型     |
| `webGLRendererOptions` | `WebGLRendererOptions`                  | `undefined`     | 透传给 `WebGLRenderer` 的配置             |
| `controlsOptions`      | `ControlsOptions`                       | `undefined`     | 透传给控制器的配置，`type` 决定控制器类型 |
| `lights`               | `LightingOptions[]`                     | `undefined`     | 灯光配置数组，`type` 决定灯光类型         |
| `models`               | `ModelOptions[]`                        | `undefined`     | 模型配置数组，`type` 决定模型类型         |
| `raycaster`            | `boolean`                               | `false`         | 是否启动射线拾取                          |
| `onPick`               | `(intersection?: Intersection) => void` | `undefined`     | 拾取回调，命中时传入最近交点              |

:::: tip 相机类型
`cameraOptions.type` 支持 `'perspective'`（默认）与 `'orthographic'`，分别对应创建 `PerspectiveCamera` 与 `OrthographicCamera`。未指定 `type` 时默认使用透视相机。
::::

:::: tip 抗锯齿
`Viewer` 在创建渲染器时会将 `antialias` 强制设为 `true`。
::::

:::: tip 即时渲染
当 `webGLRendererOptions.immediate` 为 `true`（渲染器默认值）时，`Viewer` 构造完成后会立即调用 `loop()` 开始渲染循环。
::::

:::: tip 控制器
`Viewer` 会在每帧渲染前调用 `controls.update()`，因此 `enableDamping`、`autoRotate` 这类需要逐帧推进的配置可以直接生效，无需自行驱动渲染循环。创建后的控制器可通过 `getControls()` 获取。
::::

:::: tip 射线拾取
当 `raycaster` 为 `true` 时，`Viewer` 会在画布上监听 `pointermove` 自动拾取场景对象，并通过 `onPick` 回调最近的交点（未命中时为 `undefined`）。详见 [Raycaster 射线拾取](/api/raycaster)。
::::

:::: tip 灯光
当 `lights` 非空时，`Viewer` 会按数组顺序创建各灯光并添加到场景中，可通过 `getLights()` 获取创建后的灯光列表。每个灯光配置通过 `type` 字段指定类型（`'ambient'`、`'directional'`、`'point'`、`'spot'`、`'hemisphere'`、`'rectArea'`），未指定时默认创建环境光。详见 [Lighting 灯光](/api/lighting)。
::::

:::: tip 模型
当 `models` 非空时，`Viewer` 会按数组顺序创建各模型并添加到场景中，可通过 `getModels()` 获取创建后的模型列表。每个模型配置通过 `type` 字段指定类型（`'gltf'`、`'glb'`、`'obj'`、`'fbx'`、`'dae'`、`'stl'`、`'ply'`、`'3mf'`、`'vox'`），未指定时按 URL 扩展名自动推断，默认回退为 `'gltf'`。详见 [Model 模型](/api/model)。
::::

:::: tip 动画
`Viewer` 不会自动播放模型自带的动画片段，需在模型加载完成后手动创建 `AnimationPlayer` 并在渲染循环中推进。详见 [Animation 动画](/api/animation)。
::::

## 方法

### `add(...objects)`

向场景添加一个或多个 `Object3D` 对象。

```ts
add(...objects: Object3D[]): void
```

### `addDomElement(target, canvas)`

将渲染器的画布挂载到指定元素。

```ts
addDomElement(target: HTMLElement, canvas: HTMLCanvasElement): void
```

### `getScene()`

返回内部的 `Scene` 实例（销毁后为 `undefined`）。

### `getCamera()`

返回内部的相机实例（销毁后为 `undefined`）。

### `getRenderer()`

返回内部的 `WebGLRenderer` 实例（销毁后为 `undefined`）。

### `getControls()`

返回内部创建的 `OrbitControls` 或 `ArcballControls` 实例（未配置或销毁后为 `undefined`）。

### `getRaycaster()`

返回内部创建的 `Raycaster` 实例；仅在 `raycaster` 为 `true` 时存在，销毁后为 `undefined`。

### `getLights()`

返回通过 `lights` 配置创建并添加到场景的灯光数组（销毁后为空数组）。

### `getModels()`

返回通过 `models` 配置创建并添加到场景的模型数组（销毁后为空数组）。

### `render()`

执行一次渲染，调用 `WebGLRenderer.render(scene, camera)`。

### `resize()`

根据挂载容器的尺寸重新调整渲染器与相机，消除画布尺寸变化导致的拉伸变形。

```ts
resize(): void
```

内部逻辑：

- 读取 `target` 的 `clientWidth` / `clientHeight`（未指定 `target` 时回退为窗口尺寸）作为新的画布尺寸，并调用 `renderer.setSize()`。
- 透视相机（`PerspectiveCamera`）按新宽高比更新 `aspect` 并调用 `updateProjectionMatrix()`。
- 正交相机（`OrthographicCamera`）保持纵向范围不变，按宽高比调整 `left` / `right` 并调用 `updateProjectionMatrix()`。
- 最后触发一次 `render()` 立即刷新画面。

在 Vue 中使用 `useViewer` 时，该函数会自动被监听，无需手动调用；原生环境下可在容器尺寸变化时手动调用：

```ts
const viewer = new Viewer({ target })

window.addEventListener('resize', () => viewer.resize())
```

### `loop()`

启动渲染循环，内部通过 `requestAnimationFrame` 持续调用 `render()`。

### `stop()`

停止渲染循环，取消已注册的动画帧。

### `destroys()`

销毁实例：停止循环、移除画布、释放控制器、渲染器与场景资源，并将内部引用置空。方法具备幂等性，重复调用不会重复执行。

## 示例

```ts
const viewer = new Viewer({
  target: document.getElementById('app')!,
  cameraOptions: { position: [0, 5, 10] },
  sceneOptions: { background: { type: 'color', url: '#111' } },
  lights: [
    { type: 'ambient', intensity: 0.5 },
    { type: 'directional', position: [10, 10, 10], target: [0, 0, 0] },
    { type: 'point', color: 0xff0000, position: [0, 5, 0], distance: 20 },
  ],
})

// 获取创建后的灯光列表
console.log(viewer.getLights())

// 停止渲染循环
viewer.stop()

// 销毁并释放资源
viewer.destroys()
```

## 类型定义

```ts
export type CameraOptions =
  | (PerspectiveCameraOptions & { type?: 'perspective' })
  | (OrthographicOptions & { type: 'orthographic' })

export type ControlsOptions =
  | (OrbitControlsOptions & { type?: 'orbit' })
  | (ArcballControlsOptions & { type: 'arcball' })

export type LightingOptions =
  | (AmbientLightOptions & { type?: 'ambient' })
  | (DirectionalLightOptions & { type: 'directional' })
  | (PointLightOptions & { type: 'point' })
  | (SpotLightOptions & { type: 'spot' })
  | (HemisphereLightOptions & { type: 'hemisphere' })
  | (RectAreaLightOptions & { type: 'rectArea' })

export interface Options {
  sceneOptions?: SceneOptions
  cameraOptions?: CameraOptions
  webGLRendererOptions?: WebGLRendererOptions
  controlsOptions?: ControlsOptions
  lights?: LightingOptions[]
  models?: ModelOptions[]
  target?: HTMLElement
  raycaster?: boolean
  onPick?: (intersection?: Intersection) => void
}
```

其中 `SceneOptions`、`PerspectiveCameraOptions`、`OrthographicOptions`、`WebGLRendererOptions` 分别对应各子包的 `Options`；`CameraOptions` 通过 `type` 字段区分相机类型，未指定时默认使用透视相机；`ControlsOptions` 通过 `type` 字段区分控制器类型，未指定时默认使用轨道控制器；`LightingOptions` 通过 `type` 字段区分灯光类型，未指定时默认使用环境光；`models` 通过 `ModelOptions` 配置，其中 `type` 字段区分模型类型，未指定时按 URL 扩展名自动推断。

## 组合式函数

### useViewer

在 Vue 组件中创建 `Viewer`，返回 `ShallowRef<Viewer | null>`，并在组件卸载时自动调用 `destroys()` 释放资源。`container` 为画布挂载的模板引用，组件挂载后自动创建实例。

挂载时会自动监听 `window` 的 `resize` 事件并调用 `viewer.resize()`，在组件卸载时移除该监听，无需手动处理画布尺寸变化。

```ts
function useViewer(container: Ref<HTMLElement | null>, options?: Options): ShallowRef<Viewer | null>
```

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { useViewer } from 'vthree'

const container = ref<HTMLElement | null>(null)

useViewer(container, {
  cameraOptions: { position: [0, 5, 10] },
  sceneOptions: { background: { type: 'color', url: '#111' } },
})
</script>

<template>
  <div ref="container" />
</template>
```
