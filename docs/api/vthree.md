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
| `Raycaster`          | `@vthree/raycaster` | 射线拾取     |
| `Shadow`             | `@vthree/shadow`    | 阴影         |
| `OrbitControls`      | `@vthree/controls`  | 轨道控制器   |
| `ArcballControls`    | `@vthree/controls`  | 弧形球控制器 |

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
| `useRaycaster`          | `@vthree/raycaster` | 创建 `Raycaster`          |
| `useShadow`             | `@vthree/shadow`    | 创建 `Shadow`             |
| `useOrbitControls`      | `@vthree/controls`  | 创建 `OrbitControls`      |
| `useArcballControls`    | `@vthree/controls`  | 创建 `ArcballControls`    |

### 类型

| 导出                           | 来源包              | 说明                                          |
| ------------------------------ | ------------------- | --------------------------------------------- |
| `ViewerParameters`             | `@vthree/viewer`    | `Viewer` 的 `Options`                         |
| `SceneParameters`              | `@vthree/scene`     | `Scene` 的 `Options`                          |
| `PerspectiveCameraParameters`  | `@vthree/camera`    | `PerspectiveCamera` 的 `Options`              |
| `OrthographicCameraParameters` | `@vthree/camera`    | `OrthographicCamera` 的 `OrthographicOptions` |
| `WebGLRendererParameters`      | `@vthree/renderer`  | `WebGLRenderer` 的 `Options`                  |
| `ModelOptions`                 | `@vthree/model`     | `Model` 的 `Options`                          |
| `ModelType`                    | `@vthree/model`     | 模型类型联合                                  |
| `RaycasterParameters`          | `@vthree/raycaster` | `Raycaster` 的 `Options`                      |
| `ShadowParameters`             | `@vthree/shadow`    | `Shadow` 的 `Options`                         |
| `ShadowLight`                  | `@vthree/shadow`    | 可投射阴影的光源联合类型                      |
| `ShadowCameraOptions`          | `@vthree/shadow`    | 阴影相机裁剪范围配置                          |
| `OrbitControlsParameters`      | `@vthree/controls`  | `OrbitControls` 的 `Options`                  |
| `ArcballControlsParameters`    | `@vthree/controls`  | `ArcballControls` 的参数                      |

此外，各子包还导出了更细粒度的 schema 类型（如 `SceneBackground`、`SceneBackgroundType`、`CameraOptions`、`ControlsOptions`、`LightingOptions`、`PerspectiveCameraOptions`、`OrthographicCameraOptions`、`RaycasterOptions`、`OrbitControlsOptions`、`ArcballControlsOptions`、`LightOptions`、`AmbientLightOptions`、`DirectionalLightOptions`、`PointLightOptions`、`SpotLightOptions`、`HemisphereLightOptions`、`RectAreaLightOptions`、`ModelOptions`、`ModelType`、`ShadowLight`、`ShadowCameraOptions`），聚合包均已一并转发。

## 示例

```ts
import { Viewer, type ViewerParameters, type SceneParameters } from 'vthree'

const viewerParameters: ViewerParameters = {
  cameraOptions: { position: [0, 0, 10] },
}

const viewer = new Viewer(viewerParameters)
```

## 子包直接导入

也可以从对应子包按需导入，各子包还会导出额外的 schema 类型：

```ts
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
