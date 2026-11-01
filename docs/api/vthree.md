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
  Raycaster,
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
| `Raycaster`          | `@vthree/raycaster` | 射线拾取     |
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
| `useRaycaster`          | `@vthree/raycaster` | 创建 `Raycaster`          |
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
| `RaycasterParameters`          | `@vthree/raycaster` | `Raycaster` 的 `Options`                      |
| `OrbitControlsParameters`      | `@vthree/controls`  | `OrbitControls` 的 `Options`                  |
| `ArcballControlsParameters`    | `@vthree/controls`  | `ArcballControls` 的参数                      |

此外，各子包还导出了更细粒度的 schema 类型（如 `SceneBackground`、`SceneBackgroundType`、`CameraOptions`、`ControlsOptions`、`PerspectiveCameraOptions`、`OrthographicCameraOptions`、`RaycasterOptions`、`OrbitControlsOptions`、`ArcballControlsOptions`），聚合包均已一并转发。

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
import { Raycaster } from '@vthree/raycaster'
import { WebGLRenderer } from '@vthree/renderer'
import { Scene, type SceneBackground } from '@vthree/scene'
import { Viewer } from '@vthree/viewer'
```
