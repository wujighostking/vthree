# vthree 主入口

`vthree` 是聚合包，将所有子包的导出统一对外提供。

## 导入

```ts
import {
  Viewer,
  Scene,
  PerspectiveCamera,
  OrthographicCamera,
  WebGLRenderer,
  AmbientLight,
  DirectionalLight,
  PointLight,
  SpotLight,
  HemisphereLight,
  RectAreaLight,
  Model,
  AnimationPlayer,
  Raycaster,
  Shadow,
  OrbitControls,
  ArcballControls,
} from 'vthree'
```

## 导出

### 类

| 导出                 | 来源包              | 说明         |
| -------------------- | ------------------- | ------------ |
| `Viewer`             | `@vthree/viewer`    | 查看器       |
| `Scene`              | `@vthree/scene`     | 场景         |
| `PerspectiveCamera`  | `@vthree/camera`    | 透视相机     |
| `OrthographicCamera` | `@vthree/camera`    | 正交相机     |
| `WebGLRenderer`      | `@vthree/renderer`  | WebGL 渲染器 |
| `AmbientLight`       | `@vthree/lighting`  | 环境光       |
| `DirectionalLight`   | `@vthree/lighting`  | 平行光       |
| `PointLight`         | `@vthree/lighting`  | 点光源       |
| `SpotLight`          | `@vthree/lighting`  | 聚光灯       |
| `HemisphereLight`    | `@vthree/lighting`  | 半球光       |
| `RectAreaLight`      | `@vthree/lighting`  | 矩形区域光   |
| `Model`              | `@vthree/model`     | 模型加载     |
| `AnimationPlayer`    | `@vthree/animation` | 动画播放     |
| `Raycaster`          | `@vthree/raycaster` | 射线拾取     |
| `Shadow`             | `@vthree/shadow`    | 阴影         |
| `OrbitControls`      | `@vthree/controls`  | 轨道控制器   |
| `ArcballControls`    | `@vthree/controls`  | 弧形球控制器 |

### 函数

| 导出               | 来源包          | 说明                                        |
| ------------------ | --------------- | ------------------------------------------- |
| `resolveModelType` | `@vthree/model` | 按 URL 扩展名推断 `ModelType`，无法识别回退 |

### 组合式函数

| 导出                    | 来源包              | 说明                      |
| ----------------------- | ------------------- | ------------------------- |
| `useViewer`             | `@vthree/viewer`    | 创建 `Viewer`             |
| `useScene`              | `@vthree/scene`     | 创建 `Scene`              |
| `usePerspectiveCamera`  | `@vthree/camera`    | 创建 `PerspectiveCamera`  |
| `useOrthographicCamera` | `@vthree/camera`    | 创建 `OrthographicCamera` |
| `useWebGLRenderer`      | `@vthree/renderer`  | 创建 `WebGLRenderer`      |
| `useAmbientLight`       | `@vthree/lighting`  | 创建 `AmbientLight`       |
| `useDirectionalLight`   | `@vthree/lighting`  | 创建 `DirectionalLight`   |
| `usePointLight`         | `@vthree/lighting`  | 创建 `PointLight`         |
| `useSpotLight`          | `@vthree/lighting`  | 创建 `SpotLight`          |
| `useHemisphereLight`    | `@vthree/lighting`  | 创建 `HemisphereLight`    |
| `useRectAreaLight`      | `@vthree/lighting`  | 创建 `RectAreaLight`      |
| `useModel`              | `@vthree/model`     | 创建 `Model`              |
| `useAnimation`          | `@vthree/animation` | 创建 `AnimationPlayer`    |
| `useRaycaster`          | `@vthree/raycaster` | 创建 `Raycaster`          |
| `useShadow`             | `@vthree/shadow`    | 创建 `Shadow`             |
| `useOrbitControls`      | `@vthree/controls`  | 创建 `OrbitControls`      |
| `useArcballControls`    | `@vthree/controls`  | 创建 `ArcballControls`    |

### 类型

| 导出                           | 来源包              | 说明                                                    |
| ------------------------------ | ------------------- | ------------------------------------------------------- |
| `ViewerParameters`             | `@vthree/viewer`    | `Viewer` 的 `Options`                                   |
| `SceneParameters`              | `@vthree/scene`     | `Scene` 的 `Options`                                    |
| `PerspectiveCameraParameters`  | `@vthree/camera`    | `PerspectiveCamera` 的 `Options`                        |
| `OrthographicCameraParameters` | `@vthree/camera`    | `OrthographicCamera` 的 `OrthographicOptions`           |
| `WebGLRendererParameters`      | `@vthree/renderer`  | `WebGLRenderer` 的 `Options`                            |
| `ModelOptions`                 | `@vthree/model`     | `Model` 的 `Options`                                    |
| `ModelType`                    | `@vthree/model`     | 模型类型联合                                            |
| `LoadedModel`                  | `@vthree/model`     | `Model.promise` 的加载结果，含 `scene`、`animations` 等 |
| `AnimationOptions`             | `@vthree/animation` | `AnimationPlayer` 的 `Options`                          |
| `PlayOptions`                  | `@vthree/animation` | 片段播放选项                                            |
| `RaycasterParameters`          | `@vthree/raycaster` | `Raycaster` 的 `Options`                                |
| `ShadowParameters`             | `@vthree/shadow`    | `Shadow` 的 `Options`                                   |
| `ShadowLight`                  | `@vthree/shadow`    | 可投射阴影的光源联合类型                                |
| `ShadowCameraOptions`          | `@vthree/shadow`    | 阴影相机裁剪范围配置                                    |
| `OrbitControlsParameters`      | `@vthree/controls`  | `OrbitControls` 的 `Options`                            |
| `ArcballControlsParameters`    | `@vthree/controls`  | `ArcballControls` 的参数                                |

此外，各子包还导出了更细粒度的 schema 类型（如 `SceneBackground`、`SceneBackgroundType`、`CameraOptions`、`ControlsOptions`、`LightingOptions`、`PerspectiveCameraOptions`、`OrthographicCameraOptions`、`RaycasterOptions`、`OrbitControlsOptions`、`ArcballControlsOptions`、`LightOptions`、`AmbientLightOptions`、`DirectionalLightOptions`、`PointLightOptions`、`SpotLightOptions`、`HemisphereLightOptions`、`RectAreaLightOptions`、`ModelOptions`、`ModelType`、`ShadowLight`、`ShadowCameraOptions`），聚合包均已一并转发。

## 全参数配置说明

主入口 `Viewer` 接收一个 `ViewerParameters` 配置对象，所有字段均可选。以下按层级给出全量参数说明。

### 顶层参数

| 字段                   | 类型                                    | 默认值          | 说明                              |
| ---------------------- | --------------------------------------- | --------------- | --------------------------------- |
| `target`               | `HTMLElement`                           | `document.body` | 画布挂载的目标元素                |
| `sceneOptions`         | `SceneOptions`                          | `undefined`     | 场景配置                          |
| `cameraOptions`        | `CameraOptions`                         | `undefined`     | 相机配置，`type` 决定相机类型     |
| `webGLRendererOptions` | `WebGLRendererOptions`                  | `undefined`     | 渲染器配置                        |
| `controlsOptions`      | `ControlsOptions`                       | `undefined`     | 控制器配置，`type` 决定控制器类型 |
| `lights`               | `LightingOptions[]`                     | `undefined`     | 灯光配置数组，`type` 决定灯光类型 |
| `models`               | `ModelOptions[]`                        | `undefined`     | 模型配置数组，`type` 决定模型类型 |
| `raycaster`            | `boolean`                               | `false`         | 是否启动射线拾取                  |
| `onPick`               | `(intersection?: Intersection) => void` | `undefined`     | 拾取回调，命中时传入最近交点      |

### `sceneOptions`

| 字段                   | 类型              | 默认值        | 说明                      |
| ---------------------- | ----------------- | ------------- | ------------------------- |
| `background`           | `SceneBackground` | `null`        | 背景配置，`{ type, url }` |
| `backgroundBlurriness` | `number`          | `0`           | 背景模糊度                |
| `backgroundIntensity`  | `number`          | `1`           | 背景强度                  |
| `backgroundRotation`   | `Euler`           | `new Euler()` | 背景旋转                  |

`background` 可传 `null` 清除背景；其中 `type` 支持 `'color'`（纯色）、`'texture'`（纹理）、`'video'`（视频），`url` 为对应颜色值或资源地址。

### `cameraOptions`

`type` 决定相机类型，缺省为 `'perspective'`（透视相机）。

透视相机（`type: 'perspective'`）：

| 字段       | 类型                       | 默认值            | 说明         |
| ---------- | -------------------------- | ----------------- | ------------ |
| `type`     | `'perspective'`            | `'perspective'`   | 相机类型     |
| `fov`      | `number`                   | `75`              | 视场角（度） |
| `aspect`   | `number`                   | `1`               | 宽高比       |
| `near`     | `number`                   | `0.1`             | 近裁剪面     |
| `far`      | `number`                   | `2000`            | 远裁剪面     |
| `position` | `[number, number, number]` | `[100, 100, 100]` | 相机位置     |
| `target`   | `[number, number, number]` | `[0, 0, 0]`       | 注视目标     |

正交相机（`type: 'orthographic'`）：

| 字段       | 类型                       | 默认值            | 说明             |
| ---------- | -------------------------- | ----------------- | ---------------- |
| `type`     | `'orthographic'`           | —                 | 相机类型（必填） |
| `left`     | `number`                   | `-100`            | 左裁剪面         |
| `right`    | `number`                   | `100`             | 右裁剪面         |
| `top`      | `number`                   | `100`             | 上裁剪面         |
| `bottom`   | `number`                   | `-100`            | 下裁剪面         |
| `near`     | `number`                   | `0.1`             | 近裁剪面         |
| `far`      | `number`                   | `2000`            | 远裁剪面         |
| `position` | `[number, number, number]` | `[100, 100, 100]` | 相机位置         |
| `target`   | `[number, number, number]` | `[0, 0, 0]`       | 注视目标         |

### `webGLRendererOptions`

| 字段                   | 类型                                | 默认值                              | 说明                                   |
| ---------------------- | ----------------------------------- | ----------------------------------- | -------------------------------------- |
| `size`                 | `{ width: number; height: number }` | `{ width: 1920, height: 1080 }`     | 渲染尺寸                               |
| `pixelRatio`           | `number`                            | `window.devicePixelRatio`（上限 2） | 像素比                                 |
| `immediate`            | `boolean`                           | `true`                              | 构造后是否立即开始渲染循环             |
| `beforeRenderCallback` | `() => void`                        | `undefined`                         | 每帧渲染前回调                         |
| `afterRenderCallback`  | `() => void`                        | `undefined`                         | 每帧渲染后回调                         |
| 其余字段               | `WebGLRendererParameters`           | three.js 默认值                     | 透传给 three.js `WebGLRenderer` 的参数 |

> 注：`Viewer` 创建渲染器时会强制 `antialias: true`。

### `controlsOptions`

`type` 决定控制器类型，缺省为 `'orbit'`（轨道控制器）。

轨道控制器（`type: 'orbit'`）字段：

- 全部透传给 three.js `OrbitControls`：`enableDamping`、`dampingFactor`、`autoRotate`、`autoRotateSpeed`、`enableZoom`、`zoomSpeed`、`enableRotate`、`rotateSpeed`、`enablePan`、`panSpeed`、`screenSpacePanning`、`minDistance`、`maxDistance`、`minZoom`、`maxZoom`、`minPolarAngle`、`maxPolarAngle`、`minAzimuthAngle`、`maxAzimuthAngle`。

弧形球控制器（`type: 'arcball'`）字段：

- 全部透传给 three.js `ArcballControls`：`radiusFactor`、`focusAnimationTime`、`adjustNearFar`、`scaleFactor`、`dampingFactor`、`wMax`、`enableAnimations`、`enableFocus`、`enableGrid`、`cursorZoom`、`rotateSpeed`、`enablePan`、`enableRotate`、`enableZoom`、`minDistance`、`maxDistance`、`minZoom`、`maxZoom`。

> 注：控制器的 `camera`、`domElement`、`scene` 由 `Viewer` 内部注入；注视目标可通过 `controlsOptions.target` 指定，默认 `[0, 0, 0]`。`Viewer` 会在每帧渲染前调用 `controls.update()`，因此 `enableDamping`、`autoRotate` 等配置可直接生效。

### `lights`

`lights` 为数组，每一项通过 `type` 决定灯光类型，缺省为 `'ambient'`（环境光）。所有灯光共享基础字段：

| 字段        | 类型                                                                            | 说明                                                      |
| ----------- | ------------------------------------------------------------------------------- | --------------------------------------------------------- |
| `type`      | `'ambient'`、`'directional'`、`'point'`、`'spot'`、`'hemisphere'`、`'rectArea'` | 灯光类型                                                  |
| `color`     | `ColorRepresentation`                                                           | 灯光颜色（`hemisphere` 用 `skyColor`/`groundColor` 替代） |
| `intensity` | `number`                                                                        | 光照强度                                                  |
| `position`  | `[number, number, number]`                                                      | 位置                                                      |

各类型额外字段：

- `ambient`：无额外字段。
- `directional`：`target`（注视目标）。
- `point`：`distance`（衰减距离）、`decay`（衰减系数）。
- `spot`：`distance`、`angle`（张角）、`penumbra`（边缘柔和度）、`decay`、`target`。
- `hemisphere`：`skyColor`（天空颜色）、`groundColor`（地面颜色），不含 `color`。
- `rectArea`：`width`（宽）、`height`（高）。

### `models`

`models` 为数组，每一项为 `ModelOptions`：

| 字段             | 类型                             | 默认值                | 说明                                                                                       |
| ---------------- | -------------------------------- | --------------------- | ------------------------------------------------------------------------------------------ |
| `type`           | `ModelType`                      | 按 URL 扩展名自动推断 | 模型类型：`'gltf'`、`'glb'`、`'obj'`、`'fbx'`、`'dae'`、`'stl'`、`'ply'`、`'3mf'`、`'vox'` |
| `url`            | `string`                         | —                     | 模型资源地址（必填）                                                                       |
| `loadingManager` | `LoadingManager`                 | `undefined`           | 加载管理器                                                                                 |
| `onProgress`     | `(event: ProgressEvent) => void` | `undefined`           | 加载进度回调                                                                               |
| `onLoad`         | `(object: Object3D) => void`     | `undefined`           | 加载完成回调                                                                               |
| `onError`        | `(error: unknown) => void`       | `undefined`           | 加载失败回调                                                                               |

### 动画

`Viewer` 只负责按 `models` 配置加载模型，**不会自动播放**模型自带的动画片段。需要播放动画时，在模型加载完成后手动创建 `AnimationPlayer`，并在渲染循环中按帧推进：

```ts
import { Timer } from 'three'
import { AnimationPlayer } from 'vthree'

const timer = new Timer()
let player: AnimationPlayer | undefined

const viewer = new Viewer({
  models: [{ type: 'glb', url: 'model.glb' }],
  webGLRendererOptions: {
    beforeRenderCallback: () => {
      timer.update()
      player?.update(timer.getDelta())
    },
  },
})

const loaded = await viewer.getModels()[0].promise
player = new AnimationPlayer({ object: loaded.scene, clips: loaded.animations })
player.play(player.clipNames[0])
```

详见 [Animation 动画](/api/animation)。

## 示例

下面是一个包含全部配置项的完整示例：

```ts
import { LoadingManager } from 'three'
import { Viewer, type ViewerParameters } from 'vthree'

const parameters: ViewerParameters = {
  // 画布挂载目标元素，默认挂载到 document.body
  target: document.getElementById('app')!,

  // 场景配置
  sceneOptions: {
    background: { type: 'color', url: '#1a1a1a' }, // 背景：color / texture / video
    backgroundBlurriness: 0, // 背景模糊度
    backgroundIntensity: 1, // 背景强度
  },

  // 相机配置：type 缺省为 'perspective'
  cameraOptions: {
    type: 'perspective', // 'perspective' | 'orthographic'
    fov: 45, // 视场角
    near: 0.1, // 近裁剪面
    far: 1000, // 远裁剪面
    position: [0, 5, 10], // 相机位置
    target: [0, 0, 0], // 注视目标
  },

  // 渲染器配置
  webGLRendererOptions: {
    size: { width: 800, height: 600 }, // 渲染尺寸
    pixelRatio: window.devicePixelRatio, // 像素比（上限 2）
    immediate: true, // 构造后立即开始渲染循环
  },

  // 控制器配置：type 缺省为 'orbit'
  controlsOptions: {
    type: 'orbit', // 'orbit' | 'arcball'
    enableDamping: true, // 惯性阻尼
    dampingFactor: 0.05, // 阻尼系数
    minDistance: 1, // 最小缩放距离
    maxDistance: 100, // 最大缩放距离
  },

  // 灯光配置数组：type 决定灯光类型
  lights: [
    { type: 'ambient', intensity: 0.5 }, // 环境光
    { type: 'directional', position: [10, 10, 10], target: [0, 0, 0] }, // 平行光
    { type: 'point', color: 0xff0000, position: [0, 5, 0], distance: 20, decay: 2 }, // 点光源
    { type: 'spot', position: [0, 10, 0], angle: 0.5, penumbra: 0.2 }, // 聚光灯
    { type: 'hemisphere', skyColor: 0xffffff, groundColor: 0x444444 }, // 半球光
    { type: 'rectArea', width: 5, height: 5 }, // 矩形区域光
  ],

  // 模型配置数组：type 缺省按 URL 扩展名推断
  models: [
    {
      type: 'gltf',
      url: '/models/scene.gltf',
      loadingManager: new LoadingManager(), // 加载管理器，可统一管理加载开始/进度/完成/出错
      onProgress: (event) => console.log('progress', event), // 加载进度回调
      onLoad: (object) => console.log('loaded', object), // 加载完成回调
      onError: (error) => console.error('error', error), // 加载失败回调
    },
  ],

  // 是否启用射线拾取
  raycaster: true,
  // 拾取回调，命中时传入最近交点，未命中时为 undefined
  onPick: (intersection) => console.log(intersection),
}

const viewer = new Viewer(parameters)
```

## 子包直接导入

也可以从对应子包按需导入，各子包还会导出额外的 schema 类型：

```ts
import { AnimationPlayer } from '@vthree/animation'
import { PerspectiveCamera, OrthographicCamera } from '@vthree/camera'
import { OrbitControls, ArcballControls } from '@vthree/controls'
import {
  AmbientLight,
  DirectionalLight,
  PointLight,
  SpotLight,
  HemisphereLight,
  RectAreaLight,
} from '@vthree/lighting'
import { Model } from '@vthree/model'
import { Raycaster } from '@vthree/raycaster'
import { WebGLRenderer } from '@vthree/renderer'
import { Scene, type SceneBackground } from '@vthree/scene'
import { Viewer } from '@vthree/viewer'
```
