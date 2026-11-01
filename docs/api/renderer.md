# WebGLRenderer 渲染器

`WebGLRenderer` 是 `@vthree/renderer` 包的核心类，继承自 three.js 的 `WebGLRenderer`，在构造时简化尺寸、像素比等配置，并支持渲染前后回调。

## 导入

```ts
// 或
import { WebGLRenderer } from '@vthree/renderer'
import { WebGLRenderer } from 'vthree'
```

## 构造函数

```ts
new WebGLRenderer(options: WebGLRendererOptions)
```

`options` 继承 three.js 的 `WebGLRendererParameters`，并扩展以下字段：

| 字段                   | 类型                                | 默认值                          | 说明                          |
| ---------------------- | ----------------------------------- | ------------------------------- | ----------------------------- |
| `size`                 | `{ width: number; height: number }` | `{ width: 1920, height: 1080 }` | 渲染尺寸                      |
| `pixelRatio`           | `number`                            | `window.devicePixelRatio`       | 像素比（内部会与 2 取较小值） |
| `immediate`            | `boolean`                           | `true`                          | 是否由 `Viewer` 立即启动循环  |
| `beforeRenderCallback` | `() => void`                        | `undefined`                     | 每帧渲染前回调                |
| `afterRenderCallback`  | `() => void`                        | `undefined`                     | 每帧渲染后回调                |

其余 three.js 原生参数（如 `antialias`、`canvas` 等）会原样透传给父类构造函数。

## 方法

### `render(scene, camera)`

重写了 three.js 的 `render`，在调用父类渲染前后依次触发 `beforeRenderCallback` 与 `afterRenderCallback`：

```ts
render(scene: Object3D, camera: Camera): void
```

## 示例

```ts
import { WebGLRenderer } from 'vthree'

const renderer = new WebGLRenderer({
  size: { width: window.innerWidth, height: window.innerHeight },
  antialias: true,
  beforeRenderCallback: () => {
    // 渲染前处理，例如更新动画状态
  },
  afterRenderCallback: () => {
    // 渲染后处理
  },
})

renderer.render(scene, camera)
```

## 类型定义

```ts
export interface Options extends WebGLRendererParameters {
  size?: { width: number; height: number }
  pixelRatio?: number
  immediate?: boolean
  beforeRenderCallback?: () => void
  afterRenderCallback?: () => void
}
```

## 组合式函数

### useWebGLRenderer

在 Vue 组件中创建渲染器，返回 `ShallowRef<WebGLRenderer>`，并在组件卸载时自动调用 `dispose()` 释放资源。参数与构造函数一致，可传空对象使用默认值。

```ts
import { useWebGLRenderer } from 'vthree'

const renderer = useWebGLRenderer({ antialias: true })
```
