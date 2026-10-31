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

| 字段                   | 类型                   | 默认值          | 说明                                  |
| ---------------------- | ---------------------- | --------------- | ------------------------------------- |
| `target`               | `HTMLElement`          | `document.body` | 画布挂载的目标元素                    |
| `sceneOptions`         | `SceneOptions`         | `undefined`     | 透传给 `Scene` 的配置                 |
| `cameraOptions`        | `CameraOptions`        | `undefined`     | 透传给相机的配置，`type` 决定相机类型 |
| `webGLRendererOptions` | `WebGLRendererOptions` | `undefined`     | 透传给 `WebGLRenderer` 的配置         |

::: tip 相机类型
`cameraOptions.type` 支持 `'perspective'`（默认）与 `'orthographic'`，分别对应创建 `PerspectiveCamera` 与 `OrthographicCamera`。未指定 `type` 时默认使用透视相机。
:::

::: tip 抗锯齿
`Viewer` 在创建渲染器时会将 `antialias` 强制设为 `true`。
:::

::: tip 即时渲染
当 `webGLRendererOptions.immediate` 为 `true`（渲染器默认值）时，`Viewer` 构造完成后会立即调用 `loop()` 开始渲染循环。
:::

## 方法

### `addDomElement(target, canvas)`

将渲染器的画布挂载到指定元素。

```ts
addDomElement(target: HTMLElement, canvas: HTMLCanvasElement): void
```

### `render()`

执行一次渲染，调用 `WebGLRenderer.render(scene, camera)`。

### `loop()`

启动渲染循环，内部通过 `requestAnimationFrame` 持续调用 `render()`。

### `stop()`

停止渲染循环，取消已注册的动画帧。

### `destroys()`

销毁实例：停止循环、移除画布、释放渲染器与场景资源，并将内部引用置空。方法具备幂等性，重复调用不会重复执行。

## 示例

```ts
const viewer = new Viewer({
  target: document.getElementById('app')!,
  cameraOptions: { position: [0, 5, 10] },
  sceneOptions: { background: { type: 'color', url: '#111' } },
})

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

export interface Options {
  sceneOptions?: SceneOptions
  cameraOptions?: CameraOptions
  webGLRendererOptions?: WebGLRendererOptions
  target?: HTMLElement
}
```

其中 `SceneOptions`、`PerspectiveCameraOptions`、`OrthographicOptions`、`WebGLRendererOptions` 分别对应各子包的 `Options`；`CameraOptions` 通过 `type` 字段区分相机类型，未指定时默认使用透视相机。
