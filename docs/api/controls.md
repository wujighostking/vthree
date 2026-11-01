# Controls 控制器

`@vthree/controls` 包提供两种基于 three.js 的相机控制器：`OrbitControls` 与 `ArcballControls`，均在构造时一并设置观察目标与各项控制参数，简化初始化流程。

## OrbitControls 轨道控制器

`OrbitControls` 继承自 three.js 的 `OrbitControls`，实现轨道式旋转、缩放与平移。

### 导入

```ts
import { OrbitControls } from '@vthree/controls'
```

### 构造函数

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

### 示例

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

构造时内部会执行 `target.set(...)` 设置观察目标，并将其余选项写入实例。启用阻尼后，需在渲染循环中调用 `controls.update()` 使阻尼生效；若是通过 `Viewer` 的 `controlsOptions` 创建控制器，`Viewer` 会在每帧渲染前自动调用 `update()`，无需额外处理。

### 类型定义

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

## ArcballControls 弧形球控制器

`ArcballControls` 继承自 three.js 的 `ArcballControls`，通过虚拟轨迹球实现旋转，并支持平移、缩放、双击聚焦、FOV 调节与 z 轴旋转，同时支持保存与恢复相机状态。

### 导入

```ts
import { ArcballControls } from '@vthree/controls'
```

### 构造函数

```ts
new ArcballControls(options: ArcballControlsParameters)
```

`options` 中的 `camera` 为必填项，其余字段可选，各字段说明如下：

| 字段         | 类型                                | 默认值      | 说明                           |
| ------------ | ----------------------------------- | ----------- | ------------------------------ |
| `camera`     | `Camera`                            | -           | 被控制的相机（必填）           |
| `domElement` | `HTMLElement \| SVGElement \| null` | `undefined` | 监听交互事件的 DOM 元素        |
| `scene`      | `Scene \| null`                     | `null`      | 相机渲染的场景，用于显示 gizmo |
| `target`     | `[number, number, number]`          | `[0, 0, 0]` | 观察目标点                     |

其余字段继承 three.js 的 `ArcballControls` 原生属性，构造时会通过 `Object.assign` 原样写入，常见可配置项如下：

| 字段                 | 类型      | 默认值     | 说明                                 |
| -------------------- | --------- | ---------- | ------------------------------------ |
| `radiusFactor`       | `number`  | `0.67`     | gizmo 相对屏幕尺寸的比例             |
| `focusAnimationTime` | `number`  | `500`      | 聚焦动画时长（毫秒）                 |
| `adjustNearFar`      | `boolean` | `false`    | 缩放时自动调整近远裁剪面（透视相机） |
| `scaleFactor`        | `number`  | `1.1`      | 缩放操作的缩放因子                   |
| `dampingFactor`      | `number`  | `25`       | 阻尼惯性系数                         |
| `wMax`               | `number`  | `20`       | 旋转动画起始的最大角速度             |
| `enableAnimations`   | `boolean` | `true`     | 是否启用旋转阻尼与聚焦动画           |
| `enableFocus`        | `boolean` | `true`     | 是否允许双击/点击聚焦                |
| `enableGrid`         | `boolean` | `false`    | 平移时是否显示网格（桌面端）         |
| `cursorZoom`         | `boolean` | `false`    | 缩放是否以光标为中心                 |
| `rotateSpeed`        | `number`  | `1`        | 旋转速度                             |
| `enablePan`          | `boolean` | `true`     | 是否允许平移                         |
| `enableRotate`       | `boolean` | `true`     | 是否允许旋转                         |
| `enableZoom`         | `boolean` | `true`     | 是否允许缩放                         |
| `minDistance`        | `number`  | `0`        | 相机与目标点的最小距离（透视相机）   |
| `maxDistance`        | `number`  | `Infinity` | 相机与目标点的最大距离（透视相机）   |
| `minZoom`            | `number`  | `0`        | 最小缩放值（正交相机）               |
| `maxZoom`            | `number`  | `Infinity` | 最大缩放值（正交相机）               |

### 示例

```ts
import { ArcballControls } from '@vthree/controls'

const controls = new ArcballControls({
  camera,
  domElement: renderer.domElement,
  scene,
  target: [0, 0, 0],
  enableAnimations: true,
  dampingFactor: 25,
  minDistance: 1,
  maxDistance: 100,
})
```

构造时内部会执行 `target.set(...)` 设置观察目标，并将其余选项写入实例。与 `OrbitControls` 不同，`ArcballControls` 在启用动画（`enableAnimations`，默认开启）时无需在渲染循环中手动调用 `update()`。

### 类型定义

```ts
export type ArcballControlsOptions = Partial<
  Pick<
    ArcballControls,
    | 'radiusFactor'
    | 'focusAnimationTime'
    | 'adjustNearFar'
    | 'scaleFactor'
    | 'dampingFactor'
    | 'wMax'
    | 'enableAnimations'
    | 'enableFocus'
    | 'enableGrid'
    | 'cursorZoom'
    | 'rotateSpeed'
    | 'enablePan'
    | 'enableRotate'
    | 'enableZoom'
    | 'minDistance'
    | 'maxDistance'
    | 'minZoom'
    | 'maxZoom'
  >
>

export interface ArcballControlsParameters extends ArcballControlsOptions {
  camera: Camera
  domElement?: HTMLElement | SVGElement | null
  scene?: Scene | null
  target?: [number, number, number]
}
```

其中 `ArcballControlsOptions` 从 three.js 的 `ArcballControls` 中 `Pick` 出可配置属性并设为可选；`ArcballControlsParameters` 在此基础上增加 `camera`、`domElement`、`scene` 与 `target`。

## 组合式函数

### useOrbitControls

在 Vue 组件中创建轨道控制器，返回 `ShallowRef<OrbitControls>`，并在组件卸载时自动调用 `dispose()`。参数与构造函数一致，其中 `camera` 为必填。

```ts
import { useOrbitControls } from 'vthree'

const controls = useOrbitControls({
  camera: camera.value,
  domElement: renderer.value.domElement,
  enableDamping: true,
})
```

### useArcballControls

在 Vue 组件中创建弧形球控制器，返回 `ShallowRef<ArcballControls>`，并在组件卸载时自动调用 `dispose()`。参数与构造函数一致，其中 `camera` 为必填。

```ts
import { useArcballControls } from 'vthree'

const controls = useArcballControls({
  camera: camera.value,
  domElement: renderer.value.domElement,
  scene: scene.value,
})
```
