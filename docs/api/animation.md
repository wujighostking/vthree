# Animation 动画

`@vthree/animation` 包在 three.js 的 `AnimationMixer` 之上封装了动画播放器 `AnimationPlayer`，用于播放模型自带的动画片段（`gltf` / `glb`、`dae`、`fbx` 等格式的加载结果中均可能包含），支持片段切换、淡入淡出、暂停与恢复。

:::: tip 提示
动画需要**手动实例化**，不会通过 `Viewer` 自动集成。使用时需要在模型加载完成后创建 `AnimationPlayer`，并在渲染循环中按帧调用 `update(delta)` 推进动画。
::::

## 导入

```ts
import { AnimationPlayer } from '@vthree/animation'
// 或
import { AnimationPlayer } from 'vthree'
```

## 构造函数

```ts
new AnimationPlayer(options: AnimationOptions)
```

`options` 各字段说明如下：

| 字段     | 类型              | 默认值              | 必填 | 说明                                                                      |
| -------- | ----------------- | ------------------- | ---- | ------------------------------------------------------------------------- |
| `object` | `Object3D`        | —                   | 是   | 动画作用的目标对象，通常为模型加载结果中的 `scene`                        |
| `clips`  | `AnimationClip[]` | `object.animations` | 否   | 待播放的动画片段；省略时自动读取对象自身携带的 `animations`，无则为空数组 |

构造时会以 `object` 创建 `AnimationMixer`，并为每个片段创建对应的 `AnimationAction`，以片段名（`clip.name`）作为索引。

## 属性

### `clipNames`

返回全部已注册的片段名数组，顺序与传入（或模型自带）的片段顺序一致。

```ts
get clipNames(): string[]
```

### `current`

返回当前正在播放（或最近一次播放）的 `AnimationAction`，尚未播放过任何片段时为 `null`。

```ts
get current(): AnimationAction | null
```

## 方法

### `getMixer()`

返回内部的 `AnimationMixer`，可用于注册 `finished`、`loop` 等原生事件。

### `getAnimation(name)`

按名称获取 `AnimationAction`，不存在时返回 `undefined`。

```ts
getAnimation(name: string): AnimationAction | undefined
```

### `play(name, options?)`

播放指定片段：重置播放进度、按 `fadeIn` 淡入并开始播放，同时将其记录为当前片段。片段不存在时抛出 `Animation clip not found: ${name}`。

```ts
play(name: string, options?: PlayOptions): AnimationAction
```

### `crossFadeTo(name, duration, options?)`

切换到指定片段，并与当前片段在 `duration`（秒）内交叉淡入淡出。尚未播放任何片段时等价于一次带淡入的 `play()`。

```ts
crossFadeTo(name: string, duration: number, options?: PlayOptions): AnimationAction
```

### `pause()` / `resume()`

暂停或恢复当前片段，二者都只作用于 `current`。

### `stop(name?)`

传入 `name` 时停止该片段，否则停止当前片段。停止后 `current` 仍保留该 `AnimationAction` 引用，如需清空请调用 `stopAll()`。

```ts
stop(name?: string): void
```

### `stopAll()`

停止所有片段的播放，并将 `current` 置为 `null`。

### `update(delta)`

按时间增量推进混音器，`delta` 单位为秒。需要在渲染循环中逐帧调用，否则动画不会前进。

```ts
update(delta: number): void
```

### `dispose()`

停止所有片段、清空片段索引与当前片段引用。通常与 `AnimationMixer` 所属对象一同销毁。

## 播放选项

`play()` 与 `crossFadeTo()` 共用的 `PlayOptions`：

| 字段                | 类型      | 默认值  | 说明                                  |
| ------------------- | --------- | ------- | ------------------------------------- |
| `loop`              | `boolean` | `true`  | 是否循环播放；为 `false` 时只播放一次 |
| `clampWhenFinished` | `boolean` | `false` | 单次播放结束后是否停留在最后一帧      |
| `timeScale`         | `number`  | `1`     | 播放速度倍率                          |
| `fadeIn`            | `number`  | `0`     | 淡入时长（秒），仅 `play()` 使用      |

## 在渲染循环中推进

`AnimationMixer` 不会自行推进，需要每帧传入时间增量。配合 `Viewer` 时，可借助 three.js 的 `Timer` 在 `beforeRenderCallback` 中调用 `update()`；`Viewer` 只负责按 `models` 配置加载模型，动画需在模型加载完成后自行绑定：

```ts
import { Timer } from 'three'
import { AnimationPlayer, Viewer } from 'vthree'

const timer = new Timer()
let player: AnimationPlayer | undefined

const viewer = new Viewer({
  target: document.getElementById('app')!,
  models: [{ type: 'glb', url: 'model.glb' }],
  webGLRendererOptions: {
    beforeRenderCallback: () => {
      timer.update()
      player?.update(timer.getDelta())
    },
  },
})

const [model] = viewer.getModels()
const loaded = await model.promise

player = new AnimationPlayer({ object: loaded.scene, clips: loaded.animations })
player.play(player.clipNames[0])

// 切换片段（0.3 秒淡入淡出）
player.crossFadeTo(player.clipNames[1], 0.3, { loop: false, clampWhenFinished: true })

// 暂停 / 恢复 / 停止
player.pause()
player.resume()
player.stop()
```

`Model.promise` 的加载结果详见 [Model 模型](/api/model)。

## 类型定义

```ts
export interface AnimationOptions {
  object: Object3D
  clips?: AnimationClip[]
}

export interface PlayOptions {
  loop?: boolean
  clampWhenFinished?: boolean
  timeScale?: number
  fadeIn?: number
}
```

## 组合式函数

### useAnimation

在 Vue 组件中创建 `AnimationPlayer`，返回 `ShallowRef<AnimationPlayer>`，并在组件卸载时自动调用 `dispose()`。

```ts
function useAnimation(options: AnimationOptions): ShallowRef<AnimationPlayer>
```

由于构造时就需要传入目标对象，`useAnimation` 适用于动画片段已就绪的对象；若模型仍在异步加载，建议在加载完成回调中手动 `new AnimationPlayer()`（见上方示例）。

```vue
<script setup lang="ts">
import { useAnimation } from 'vthree'

// object：已携带动画片段的对象（例如已加载完成的模型 scene）
const player = useAnimation({ object })

// 仍需在渲染循环中按帧推进
// player.value.update(delta)
</script>
```
