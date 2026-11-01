# Camera 相机

`@vthree/camera` 包提供两种相机：`PerspectiveCamera`（透视相机）与 `OrthographicCamera`（正交相机），均继承自 three.js 对应类型，可在构造时一并设置位置与观察目标。

## 导入

```ts
import { PerspectiveCamera, OrthographicCamera } from '@vthree/camera'
// 或
import { PerspectiveCamera } from 'vthree'
```

## PerspectiveCamera 透视相机

`PerspectiveCamera` 继承自 three.js 的 `PerspectiveCamera`，用于简化透视相机的初始化。

### 构造函数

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

### 示例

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

### 类型定义

```ts
export type PerspectiveCameraOptions = Partial<
  Pick<PerspectiveCamera, 'fov' | 'aspect' | 'near' | 'far'>
>

export interface Options extends PerspectiveCameraOptions {
  position?: [number, number, number]
  target?: [number, number, number]
}
```

## OrthographicCamera 正交相机

`OrthographicCamera` 继承自 three.js 的 `OrthographicCamera`，用于简化正交相机的初始化。

### 构造函数

```ts
new OrthographicCamera(options?: OrthographicOptions)
```

`options` 可选，各字段说明如下：

| 字段       | 类型                       | 默认值            | 说明       |
| ---------- | -------------------------- | ----------------- | ---------- |
| `left`     | `number`                   | `-100`            | 视锥左边界 |
| `right`    | `number`                   | `100`             | 视锥右边界 |
| `top`      | `number`                   | `100`             | 视锥上边界 |
| `bottom`   | `number`                   | `-100`            | 视锥下边界 |
| `near`     | `number`                   | `0.1`             | 近裁剪面   |
| `far`      | `number`                   | `2000`            | 远裁剪面   |
| `position` | `[number, number, number]` | `[100, 100, 100]` | 相机位置   |
| `target`   | `[number, number, number]` | `[0, 0, 0]`       | 观察目标   |

### 示例

```ts
import { OrthographicCamera } from '@vthree/camera'

const camera = new OrthographicCamera({
  left: -10,
  right: 10,
  top: 10,
  bottom: -10,
  near: 0.1,
  far: 1000,
  position: [0, 0, 10],
  target: [0, 0, 0],
})
```

构造时内部会执行 `position.set(...)` 与 `lookAt(...)`，相机创建完成后即朝向目标。

### 类型定义

```ts
export type OrthographicCameraOptions = Partial<
  Pick<OrthographicCamera, 'left' | 'right' | 'top' | 'bottom' | 'near' | 'far'>
>

export interface OrthographicOptions extends OrthographicCameraOptions {
  position?: [number, number, number]
  target?: [number, number, number]
}
```

## 组合式函数

### usePerspectiveCamera

在 Vue 组件中创建透视相机，返回 `ShallowRef<PerspectiveCamera>`，便于在模板中直接使用。参数与构造函数一致，可选。

```ts
import { usePerspectiveCamera } from 'vthree'

const camera = usePerspectiveCamera({ fov: 60, position: [0, 5, 10] })
```

### useOrthographicCamera

在 Vue 组件中创建正交相机，返回 `ShallowRef<OrthographicCamera>`。参数与构造函数一致，可选。

```ts
import { useOrthographicCamera } from '@vthree/camera'

const camera = useOrthographicCamera({ left: -10, right: 10, top: 10, bottom: -10 })
```
