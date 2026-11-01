# Scene 场景

`Scene` 是 `@vthree/scene` 包的核心类，继承自 three.js 的 `Scene`，在其基础上扩展了背景配置与资源销毁能力。

## 导入

```ts
// 或
import { Scene } from '@vthree/scene'
import { Scene } from 'vthree'
```

## 构造函数

```ts
new Scene(options?: SceneOptions)
```

`options` 可选，各字段说明如下：

| 字段                   | 类型                      | 默认值        | 说明         |
| ---------------------- | ------------------------- | ------------- | ------------ |
| `background`           | `SceneBackground \| null` | `null`        | 场景背景     |
| `backgroundBlurriness` | `number`                  | `0`           | 背景模糊程度 |
| `backgroundIntensity`  | `number`                  | `1`           | 背景强度     |
| `backgroundRotation`   | `Euler`                   | `new Euler()` | 背景旋转     |

## 背景配置

`background` 由 `type` 与 `url` 组成，`type` 支持三种取值：

| `type`      | 说明     | `url` 含义             |
| ----------- | -------- | ---------------------- |
| `'color'`   | 纯色背景 | 颜色值，如 `'#0e0e0e'` |
| `'texture'` | 纹理背景 | 图片地址               |
| `'video'`   | 视频背景 | 视频地址               |

```ts
import { Scene } from 'vthree'

const colorScene = new Scene({
  background: { type: 'color', url: '#222222' },
})

const textureScene = new Scene({
  background: { type: 'texture', url: '/assets/bg.jpg' },
})

const videoScene = new Scene({
  background: { type: 'video', url: '/assets/bg.mp4' },
})
```

::: tip 视频背景
视频背景会自动创建 `VideoTexture`，视频元素默认 `loop`、`muted`、`playsInline` 且 `autoplay`。需要单独创建同样配置的视频元素时，可使用包内导出的 `createVideoElement(url)`。
:::

## 方法

### `setBackground(background)`

设置场景背景，参数与构造函数的 `background` 相同，传入 `null` 可清空。

### `setBackgroundBlurriness(blurriness)`

设置背景模糊程度。

### `setBackgroundIntensity(intensity)`

设置背景强度。

### `setBackgroundRotation(rotation)`

设置背景旋转（`Euler`）。

### `destroys()`

递归释放场景资源：释放背景纹理、遍历所有对象释放几何体与材质（含材质内的纹理），最后清空场景。视频背景还会暂停并释放视频元素。

## 类型定义

```ts
export type SceneBackgroundType = 'color' | 'texture' | 'video'

export interface SceneBackground {
  type: SceneBackgroundType
  url: string
}

export interface Options {
  background?: SceneBackground | null
  backgroundBlurriness?: number
  backgroundIntensity?: number
  backgroundRotation?: Euler
}
```

## 组合式函数

### useScene

在 Vue 组件中创建场景，返回 `ShallowRef<Scene>`，并在组件卸载时自动调用 `destroys()` 释放几何体、材质与背景资源。参数与构造函数一致，可选。

```ts
import { useScene } from 'vthree'

const scene = useScene({ background: { type: 'color', url: '#222222' } })
```
