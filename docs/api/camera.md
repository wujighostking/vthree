# PerspectiveCamera 相机

`PerspectiveCamera` 是 `@vthree/camera` 包的核心类，继承自 three.js 的 `PerspectiveCamera`，用于简化透视相机的初始化，可在构造时一并设置位置与观察目标。

## 导入

```ts
// 或
import { PerspectiveCamera } from '@vthree/camera'
import { PerspectiveCamera } from 'vthree'
```

## 构造函数

```ts
new PerspectiveCamera(options?: PerspectiveCameraOptions)
```

`options` 可选，各字段说明如下：

| 字段       | 类型                       | 默认值            | 说明       |
| ---------- | -------------------------- | ----------------- | ---------- |
| `fov`      | `number`                   | `75`              | 垂直视场角 |
| `aspect`   | `number`                   | `1`               | 宽高比     |
| `near`     | `number`                   | `0.1`             | 近裁剪面   |
| `far`      | `number`                   | `2000`            | 远裁剪面   |
| `position` | `[number, number, number]` | `[100, 100, 100]` | 相机位置   |
| `target`   | `[number, number, number]` | `[0, 0, 0]`       | 观察目标   |

## 示例

```ts
import { PerspectiveCamera } from 'vthree'

const camera = new PerspectiveCamera({
  fov: 60,
  aspect: window.innerWidth / window.innerHeight,
  near: 0.1,
  far: 1000,
  position: [0, 5, 10],
  target: [0, 0, 0],
})
```

构造时内部会执行 `position.set(...)` 与 `lookAt(...)`，相机创建完成后即朝向目标。

## 类型定义

```ts
export type PerspectiveCameraOptions = Partial<
  Pick<PerspectiveCamera, 'fov' | 'aspect' | 'near' | 'far'>
>

export interface Options extends PerspectiveCameraOptions {
  position?: [number, number, number]
  target?: [number, number, number]
}
```
