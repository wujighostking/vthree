# Model 模型

`@vthree/model` 包封装了常用三维模型格式的加载，通过 `type` 字段区分模型类型，并基于 `LoadingManager` 统一管理加载进度与回调。模型也可在 `Viewer` 中通过 `models` 配置统一启动，详见 [Viewer 查看器](/api/viewer)。

## 导入

```ts
import { Model } from '@vthree/model'
// 或
import { Model } from 'vthree'
```

## 模型类型

`ModelType` 支持以下类型，加载时通过 `type` 字段区分，省略 `type` 时按 URL 扩展名自动推断（默认回退为 `'gltf'`）：

| 类型   | 扩展名  | 底层 loader     | 说明                      |
| ------ | ------- | --------------- | ------------------------- |
| `gltf` | `.gltf` | `GLTFLoader`    | GLTF 场景                 |
| `glb`  | `.glb`  | `GLTFLoader`    | GLB 二进制场景            |
| `obj`  | `.obj`  | `OBJLoader`     | OBJ 网格                  |
| `fbx`  | `.fbx`  | `FBXLoader`     | FBX 场景                  |
| `dae`  | `.dae`  | `ColladaLoader` | Collada 场景              |
| `stl`  | `.stl`  | `STLLoader`     | STL 几何（包装为 `Mesh`） |
| `ply`  | `.ply`  | `PLYLoader`     | PLY 几何（包装为 `Mesh`） |
| `3mf`  | `.3mf`  | `ThreeMFLoader` | 3MF 场景                  |
| `vox`  | `.vox`  | `VOXLoader`     | 体素场景                  |

`stl` 与 `ply` 的 loader 仅产出几何体，`Model` 会统一以 `Mesh` + `MeshStandardMaterial` 包装后返回，方便直接加入场景。

需要自行推断类型时，可使用包内导出的工具函数：

```ts
import { resolveModelType } from 'vthree'

resolveModelType('/models/robot.glb') // 'glb'
resolveModelType('/models/scene.unknown') // 'gltf'（无法识别时回退）
```

## 构造函数

```ts
new Model(options: ModelOptions)
```

`options` 各字段说明如下：

| 字段             | 类型                             | 默认值      | 说明                                  |
| ---------------- | -------------------------------- | ----------- | ------------------------------------- |
| `url`            | `string`                         | -           | 模型资源地址（必填）                  |
| `type`           | `ModelType`                      | 自动推断    | 模型类型，省略时按 URL 扩展名自动推断 |
| `loadingManager` | `LoadingManager`                 | 新建实例    | 统一管理加载的 `LoadingManager`       |
| `onProgress`     | `(event: ProgressEvent) => void` | `undefined` | 单个模型加载进度回调                  |
| `onLoad`         | `(object: Object3D) => void`     | `undefined` | 单个模型加载完成回调                  |
| `onError`        | `(error: unknown) => void`       | `undefined` | 单个模型加载失败回调                  |

`Model` 继承自 three.js 的 `Group`，构造时会立即开始加载；加载完成后，得到的对象会作为子节点加入该 `Group`，可直接 `add` 到场景中。

## LoadingManager 统一管理

`Model` 构造时会创建（或复用传入的）`LoadingManager`，并将其注入所有底层 loader。可通过 `getLoadingManager()` 获取实例，添加 `onStart`、`onProgress`、`onLoad`、`onError` 等钩子：

```ts
const model = new Model({ url: 'model.glb' })
const manager = model.getLoadingManager()

manager.onStart = (url, loaded, total) => console.log('开始', url, loaded, total)
manager.onProgress = (url, loaded, total) => console.log('进度', url, loaded, total)
manager.onLoad = () => console.log('所有模型加载完成')
manager.onError = (url) => console.error('加载失败', url)
```

多个模型可共享同一个 `LoadingManager`，从而聚合它们的加载进度：

```ts
import { LoadingManager } from 'three'

const manager = new LoadingManager()
manager.onLoad = () => console.log('全部加载完成')

const a = new Model({ url: 'a.glb', loadingManager: manager })
const b = new Model({ url: 'b.obj', loadingManager: manager })
```

## 方法与属性

### `getLoadingManager()`

返回内部的 `LoadingManager` 实例，用于统一监听加载进度与结果。

### `promise`

返回当前模型加载的 `Promise<LoadedModel>`。`LoadedModel` 完整保留了 loader 的返回结果（而不仅是场景对象），其中：

- `scene`：挂载到 `Model`（`Group`）下的场景根对象；
- `animations`：模型附带的动画片段（`gltf/glb`、`dae`、`fbx` 等格式），可交给 [AnimationPlayer](/api/animation) 播放；
- 其余格式特有的附加属性（如 `gltf` 的 `cameras`、`asset` 等 scene 之外的属性）也会被保留。

加载完成后 resolve 该对象，失败时 reject。

### `destroys()`

销毁模型：释放内部几何体与材质资源，并清空子对象。方法具备幂等性；若销毁时模型仍在加载，加载完成后不会再挂载到对象上，而是直接释放已加载的资源。

## 类型定义

```ts
export type ModelType = 'gltf' | 'glb' | 'obj' | 'fbx' | 'dae' | 'stl' | 'ply' | '3mf' | 'vox'

export interface LoadedModel {
  scene: Object3D
  animations?: AnimationClip[]
  [key: string]: unknown
}

export interface ModelOptions {
  type?: ModelType
  url: string
  loadingManager?: LoadingManager
  onProgress?: (event: ProgressEvent) => void
  onLoad?: (object: Object3D) => void
  onError?: (error: unknown) => void
}
```

## 组合式函数

### useModel

在 Vue 组件中创建 `Model`，返回 `ShallowRef<Model>`，并在组件卸载时自动调用 `destroys()` 释放资源。

```ts
function useModel(options: ModelOptions): ShallowRef<Model>
```

```vue
<script setup lang="ts">
import { useModel } from 'vthree'

const model = useModel({ url: 'model.glb' })
</script>
```

## 在 Viewer 中使用

模型也可以直接通过 `Viewer` 的 `models` 配置项启动，无需手动创建并添加到场景：

```ts
import { Viewer } from 'vthree'

const viewer = new Viewer({
  models: [
    { type: 'glb', url: 'model.glb' },
    { url: 'model.obj' }, // type 省略时按扩展名自动推断
  ],
})

// 获取模型列表
const models = viewer.getModels()

// 获取 LoadingManager 统一监听加载状态
const manager = models[0].getLoadingManager()
manager.onLoad = () => console.log('加载完成')
```

配置项中通过 `type` 字段指定模型类型，省略时按 URL 扩展名自动推断，默认回退为 `'gltf'`。详见 [Viewer 查看器](/api/viewer)。
