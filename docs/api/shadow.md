# Shadow 阴影

`Shadow` 是 `@vthree/shadow` 包的核心类，用于在 three.js 场景中一键开启实时阴影。它不继承 three.js 类型，而是作为一个配置器：构造时接收渲染器、光源以及参与投影的物体，自动完成阴影贴图与光源阴影参数的配置。

::: tip 提示
阴影需要**手动实例化**，不会通过 `Viewer` 自动集成。使用时需自行创建 `Shadow` 实例并传入对应的渲染器、光源与物体参数。
:::

## 导入

```ts
import { Shadow } from '@vthree/shadow'
// 或
import { Shadow } from 'vthree'
```

## 构造函数

```ts
new Shadow(options: ShadowParameters)
```

`options` 各字段说明如下：

| 字段         | 类型                     | 默认值         | 必填 | 说明                                     |
| ------------ | ------------------------ | -------------- | ---- | ---------------------------------------- |
| `renderer`   | `WebGLRenderer`          | —              | 是   | 渲染器，构造时会自动开启 `shadowMap`     |
| `light`      | `ShadowLight`            | —              | 是   | 投射阴影的光源，支持平行光/点光源/聚光灯 |
| `casters`    | `Object3D \| Object3D[]` | `[]`           | 否   | 投射阴影的物体（会自动递归设置子级）     |
| `receivers`  | `Object3D \| Object3D[]` | `[]`           | 否   | 接收阴影的物体（会自动递归设置子级）     |
| `type`       | `ShadowMapType`          | `PCFShadowMap` | 否   | 阴影贴图类型                             |
| `mapSize`    | `[number, number]`       | `[1024, 1024]` | 否   | 阴影贴图分辨率（需为 2 的幂）            |
| `bias`       | `number`                 | `0`            | 否   | 阴影深度偏移，用于减少阴影失真           |
| `normalBias` | `number`                 | `0`            | 否   | 沿法线方向的偏移，用于减少阴影痤疮       |
| `radius`     | `number`                 | `1`            | 否   | 阴影边缘模糊半径（仅 PCF 类贴图生效）    |
| `intensity`  | `number`                 | `1`            | 否   | 阴影强度                                 |
| `camera`     | `ShadowCameraOptions`    | —              | 否   | 阴影相机的裁剪范围配置                   |

其中 `ShadowLight` 为 `DirectionalLight | PointLight | SpotLight` 的联合类型；`ShadowCameraOptions` 用于微调阴影相机的视锥范围（`left` / `right` / `top` / `bottom` 仅对平行光生效）：

```ts
interface ShadowCameraOptions {
  left?: number
  right?: number
  top?: number
  bottom?: number
  near?: number
  far?: number
}
```

## 示例

```ts
import { DirectionalLight, Mesh } from 'three'
import { Shadow } from 'vthree'

// 假设已创建 renderer、light 以及场景物体
const light = new DirectionalLight('#ffffff', 2)
light.position.set(8, 12, 8)

const shadow = new Shadow({
  renderer, // WebGLRenderer
  light,
  casters: [box, sphere], // 投射阴影的物体
  receivers: groundPlane, // 接收阴影的地面
  mapSize: [2048, 2048],
  camera: { left: -8, right: 8, top: 8, bottom: -8, near: 1, far: 40 },
})
```

构造完成后，`renderer.shadowMap.enabled` 会被置为 `true`，`light.castShadow` 被开启，`casters` 与 `receivers`（含其所有子级）会分别设置 `castShadow` / `receiveShadow`。

## 类型定义

```ts
export type ShadowLight = DirectionalLight | PointLight | SpotLight

export interface ShadowCameraOptions {
  left?: number
  right?: number
  top?: number
  bottom?: number
  near?: number
  far?: number
}

export interface Options {
  renderer: WebGLRenderer
  light: ShadowLight

  casters?: Object3D | Object3D[]
  receivers?: Object3D | Object3D[]

  type?: ShadowMapType
  mapSize?: [number, number]
  bias?: number
  normalBias?: number
  radius?: number
  intensity?: number

  camera?: ShadowCameraOptions
}
```

## 组合式函数

### useShadow

在 Vue 组件中创建阴影，返回 `ShallowRef<Shadow>`。参数与构造函数一致，`renderer` 与 `light` 为必填。

```ts
import { useShadow } from 'vthree'

const shadow = useShadow({
  renderer,
  light,
  casters: [box, sphere],
  receivers: groundPlane,
})
```
