# vthree 主入口

`vthree` 是聚合包，将所有子包的导出统一对外提供。

## 导入

```ts
import { Viewer, Scene, PerspectiveCamera, WebGLRenderer, Raycaster } from 'vthree'
```

## 导出

### 类

| 导出                | 来源包              | 说明         |
| ------------------- | ------------------- | ------------ |
| `Viewer`            | `@vthree/viewer`    | 查看器       |
| `Scene`             | `@vthree/scene`     | 场景         |
| `PerspectiveCamera` | `@vthree/camera`    | 透视相机     |
| `WebGLRenderer`     | `@vthree/renderer`  | WebGL 渲染器 |
| `Raycaster`         | `@vthree/raycaster` | 射线拾取     |

### 类型

| 导出                          | 来源包              | 说明                             |
| ----------------------------- | ------------------- | -------------------------------- |
| `ViewerParameters`            | `@vthree/viewer`    | `Viewer` 的 `Options`            |
| `SceneParameters`             | `@vthree/scene`     | `Scene` 的 `Options`             |
| `PerspectiveCameraParameters` | `@vthree/camera`    | `PerspectiveCamera` 的 `Options` |
| `WebGLRendererParameters`     | `@vthree/renderer`  | `WebGLRenderer` 的 `Options`     |
| `RaycasterParameters`         | `@vthree/raycaster` | `Raycaster` 的 `Options`         |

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
import { PerspectiveCamera } from '@vthree/camera'
import { Raycaster } from '@vthree/raycaster'
import { WebGLRenderer } from '@vthree/renderer'
import { Scene, type SceneBackground } from '@vthree/scene'
import { Viewer } from '@vthree/viewer'
```
