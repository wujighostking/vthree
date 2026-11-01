# Lighting 灯光

`@vthree/lighting` 包封装了六种常用灯光，均继承自 three.js 对应类型，可在构造时通过配置一并设置颜色、强度与位置。灯光通过 `type` 字段区分类型，也可在 `Viewer` 中通过 `lights` 配置统一启动，详见 [Viewer 查看器](/api/viewer)。

## 导入

```ts
import {
  AmbientLight,
  DirectionalLight,
  PointLight,
  SpotLight,
  HemisphereLight,
  RectAreaLight,
} from '@vthree/lighting'
// 或
import { AmbientLight, DirectionalLight } from 'vthree'
```

## 公共参数

所有灯光均继承自 `LightOptions`，包含以下公共字段：

| 字段        | 类型                       | 默认值      | 说明     |
| ----------- | -------------------------- | ----------- | -------- |
| `color`     | `ColorRepresentation`      | `0xffffff`  | 灯光颜色 |
| `intensity` | `number`                   | `1`         | 光照强度 |
| `position`  | `[number, number, number]` | `[0, 0, 0]` | 灯光位置 |

其中 `ColorRepresentation` 为 three.js 的颜色表示类型，支持 `number`（十六进制）、`string`（如 `'#ffffff'`、`'red'`）或 `Color` 实例。

## AmbientLight 环境光

均匀照亮场景中的所有物体，无方向、无阴影。

```ts
new AmbientLight(options?: AmbientLightOptions)
```

仅包含公共参数。

### 示例

```ts
import { AmbientLight } from 'vthree'

const light = new AmbientLight({
  color: 0xffffff,
  intensity: 0.5,
})
```

## DirectionalLight 平行光

沿固定方向发射的平行光线，常用于模拟太阳光。

```ts
new DirectionalLight(options?: DirectionalLightOptions)
```

除公共参数外，额外支持：

| 字段     | 类型                       | 默认值      | 说明           |
| -------- | -------------------------- | ----------- | -------------- |
| `target` | `[number, number, number]` | `[0, 0, 0]` | 光照指向的目标 |

### 示例

```ts
import { DirectionalLight } from 'vthree'

const light = new DirectionalLight({
  color: 0xffffff,
  intensity: 1,
  position: [10, 10, 10],
  target: [0, 0, 0],
})
```

## PointLight 点光源

从单个点向四面八方发射光线，可配置衰减。

```ts
new PointLight(options?: PointLightOptions)
```

除公共参数外，额外支持：

| 字段       | 类型     | 默认值 | 说明                                          |
| ---------- | -------- | ------ | --------------------------------------------- |
| `distance` | `number` | `0`    | 光照距离，`0` 表示无限远                      |
| `decay`    | `number` | `2`    | 衰减系数，遵循物理衰减（`2`）时随距离平方衰减 |

### 示例

```ts
import { PointLight } from '@vthree/lighting'

const light = new PointLight({
  color: 0xff0000,
  intensity: 1,
  position: [0, 5, 0],
  distance: 20,
  decay: 2,
})
```

## SpotLight 聚光灯

从单个点向指定方向发射锥形光束，可配置张角与边缘柔和度。

```ts
new SpotLight(options?: SpotLightOptions)
```

除公共参数外，额外支持：

| 字段       | 类型                       | 默认值        | 说明             |
| ---------- | -------------------------- | ------------- | ---------------- |
| `distance` | `number`                   | `0`           | 光照距离         |
| `angle`    | `number`                   | `Math.PI / 3` | 光束张角（弧度） |
| `penumbra` | `number`                   | `0`           | 边缘柔和度       |
| `decay`    | `number`                   | `2`           | 衰减系数         |
| `target`   | `[number, number, number]` | `[0, 0, 0]`   | 光照指向的目标   |

### 示例

```ts
import { SpotLight } from 'vthree'

const light = new SpotLight({
  color: 0xffffff,
  intensity: 1,
  position: [0, 10, 0],
  target: [0, 0, 0],
  angle: Math.PI / 6,
  penumbra: 0.3,
})
```

## HemisphereLight 半球光

模拟天空与地面的环境光照，由天空色与地面色混合而成。

```ts
new HemisphereLight(options?: HemisphereLightOptions)
```

| 字段          | 类型                       | 默认值      | 说明     |
| ------------- | -------------------------- | ----------- | -------- |
| `skyColor`    | `ColorRepresentation`      | `0xffffff`  | 天空颜色 |
| `groundColor` | `ColorRepresentation`      | `0x444444`  | 地面颜色 |
| `intensity`   | `number`                   | `1`         | 光照强度 |
| `position`    | `[number, number, number]` | `[0, 0, 0]` | 灯光位置 |

### 示例

```ts
import { HemisphereLight } from '@vthree/lighting'

const light = new HemisphereLight({
  skyColor: 0x87ceeb,
  groundColor: 0x444444,
  intensity: 1,
})
```

## RectAreaLight 矩形区域光

从矩形平面发射光线，可配置宽高。用于模拟窗户、灯箱等面光源。

```ts
new RectAreaLight(options?: RectAreaLightOptions)
```

除公共参数外，额外支持：

| 字段     | 类型     | 默认值 | 说明 |
| -------- | -------- | ------ | ---- |
| `width`  | `number` | `10`   | 宽度 |
| `height` | `number` | `10`   | 高度 |

### 示例

```ts
import { RectAreaLight } from '@vthree/lighting'

const light = new RectAreaLight({
  color: 0xffffff,
  intensity: 2,
  width: 5,
  height: 10,
  position: [0, 3, 0],
})
```

::: tip 提示
`RectAreaLight` 在 three.js 中需要通过 `RectAreaLightUniformsLib` 初始化着色器后才能正确渲染，请在使用前调用 `RectAreaLightUniformsLib.init()`。
:::

## 类型定义

```ts
export interface LightOptions {
  color?: ColorRepresentation
  intensity?: number
  position?: [number, number, number]
}

export type AmbientLightOptions = LightOptions

export interface DirectionalLightOptions extends LightOptions {
  target?: [number, number, number]
}

export type PointLightOptions = LightOptions & Partial<Pick<PointLight, 'distance' | 'decay'>>

export type SpotLightOptions = LightOptions &
  Partial<Pick<SpotLight, 'distance' | 'angle' | 'penumbra' | 'decay'>> & {
    target?: [number, number, number]
  }

export interface HemisphereLightOptions extends Omit<LightOptions, 'color'> {
  skyColor?: ColorRepresentation
  groundColor?: ColorRepresentation
}

export type RectAreaLightOptions = LightOptions & Partial<Pick<RectAreaLight, 'width' | 'height'>>
```

## 组合式函数

每种灯光均提供了对应的 `useXxx` 组合式函数，返回 `ShallowRef<Light>`：

| 组合式函数            | 返回类型                       |
| --------------------- | ------------------------------ |
| `useAmbientLight`     | `ShallowRef<AmbientLight>`     |
| `useDirectionalLight` | `ShallowRef<DirectionalLight>` |
| `usePointLight`       | `ShallowRef<PointLight>`       |
| `useSpotLight`        | `ShallowRef<SpotLight>`        |
| `useHemisphereLight`  | `ShallowRef<HemisphereLight>`  |
| `useRectAreaLight`    | `ShallowRef<RectAreaLight>`    |

```ts
import { useDirectionalLight } from 'vthree'

const light = useDirectionalLight({
  color: 0xffffff,
  intensity: 1,
  position: [10, 10, 10],
})
```

## 在 Viewer 中使用

灯光也可以直接通过 `Viewer` 的 `lights` 配置项启动，无需手动创建并添加到场景：

```ts
import { Viewer } from 'vthree'

const viewer = new Viewer({
  lights: [
    { type: 'ambient', intensity: 0.5 },
    { type: 'directional', position: [10, 10, 10], target: [0, 0, 0] },
  ],
})
```

配置项中通过 `type` 字段指定灯光类型（`'ambient'`、`'directional'`、`'point'`、`'spot'`、`'hemisphere'`、`'rectArea'`），未指定时默认创建环境光。详见 [Viewer 查看器](/api/viewer)。
