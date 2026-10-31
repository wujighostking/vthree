# OrbitControls 轨道控制器

`OrbitControls` 是 `@vthree/controls` 包的核心类，继承自 three.js 的 `OrbitControls`，在构造时一并设置观察目标与各项控制参数，简化初始化流程。

## 导入

```ts
import { OrbitControls } from '@vthree/controls'
```

## 构造函数

```ts
new OrbitControls(options: Options)
```

`options` 中的 `camera` 为必填项，其余字段可选，各字段说明如下：

| 字段         | 类型                       | 默认值      | 说明                    |
| ------------ | -------------------------- | ----------- | ----------------------- |
| `camera`     | `Camera`                   | -           | 被控制的相机（必填）    |
| `domElement` | `HTMLElement`              | `undefined` | 监听交互事件的 DOM 元素 |
| `target`     | `[number, number, number]` | `[0, 0, 0]` | 观察目标点              |

其余字段继承 three.js 的 `OrbitControls` 原生属性，构造时会通过 `Object.assign` 原样写入，常见可配置项如下：

| 字段                 | 类型      | 说明                   |
| -------------------- | --------- | ---------------------- |
| `enableDamping`      | `boolean` | 是否启用阻尼（惯性）   |
| `dampingFactor`      | `number`  | 阻尼系数               |
| `autoRotate`         | `boolean` | 是否自动旋转           |
| `autoRotateSpeed`    | `number`  | 自动旋转速度           |
| `enableZoom`         | `boolean` | 是否允许缩放           |
| `zoomSpeed`          | `number`  | 缩放速度               |
| `enableRotate`       | `boolean` | 是否允许旋转           |
| `rotateSpeed`        | `number`  | 旋转速度               |
| `enablePan`          | `boolean` | 是否允许平移           |
| `panSpeed`           | `number`  | 平移速度               |
| `screenSpacePanning` | `boolean` | 是否在屏幕空间平移     |
| `minDistance`        | `number`  | 相机与目标点的最小距离 |
| `maxDistance`        | `number`  | 相机与目标点的最大距离 |
| `minZoom`            | `number`  | 最小缩放值             |
| `maxZoom`            | `number`  | 最大缩放值             |
| `minPolarAngle`      | `number`  | 最小极角               |
| `maxPolarAngle`      | `number`  | 最大极角               |
| `minAzimuthAngle`    | `number`  | 最小方位角             |
| `maxAzimuthAngle`    | `number`  | 最大方位角             |

## 示例

```ts
import { OrbitControls } from '@vthree/controls'

const controls = new OrbitControls({
  camera,
  domElement: renderer.domElement,
  target: [0, 0, 0],
  enableDamping: true,
  dampingFactor: 0.05,
  minDistance: 1,
  maxDistance: 100,
  maxPolarAngle: Math.PI / 2,
})
```

构造时内部会执行 `target.set(...)` 设置观察目标，并将其余选项写入实例。启用阻尼后，需在渲染循环中调用 `controls.update()` 使阻尼生效。

## 类型定义

```ts
export type OrbitControlsOptions = Partial<
  Pick<
    OrbitControls,
    | 'enableDamping'
    | 'dampingFactor'
    | 'autoRotate'
    | 'autoRotateSpeed'
    | 'enableZoom'
    | 'zoomSpeed'
    | 'enableRotate'
    | 'rotateSpeed'
    | 'enablePan'
    | 'panSpeed'
    | 'screenSpacePanning'
    | 'minDistance'
    | 'maxDistance'
    | 'minZoom'
    | 'maxZoom'
    | 'minPolarAngle'
    | 'maxPolarAngle'
    | 'minAzimuthAngle'
    | 'maxAzimuthAngle'
  >
>

export interface Options extends OrbitControlsOptions {
  camera: Camera
  domElement?: HTMLElement
  target?: [number, number, number]
}
```

其中 `OrbitControlsOptions` 从 three.js 的 `OrbitControls` 中 `Pick` 出可配置属性并设为可选；`Options` 在此基础上增加 `camera`、`domElement` 与 `target`。
