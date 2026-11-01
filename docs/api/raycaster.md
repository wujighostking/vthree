# Raycaster 射线拾取

`Raycaster` 是 `@vthree/raycaster` 包的核心类，继承自 three.js 的 `Raycaster`，简化射线初始化，并提供基于鼠标事件的拾取入口。

## 导入

```ts
// 或
import { Raycaster } from '@vthree/raycaster'
import { Raycaster } from 'vthree'
```

## 构造函数

```ts
new Raycaster(options?: RaycasterOptions)
```

`options` 可选，各字段说明如下：

| 字段        | 类型                       | 默认值       | 说明       |
| ----------- | -------------------------- | ------------ | ---------- |
| `origin`    | `[number, number, number]` | `[0, 0, 0]`  | 射线起点   |
| `direction` | `[number, number, number]` | `[0, 0, -1]` | 射线方向   |
| `near`      | `number`                   | `0`          | 近裁剪距离 |
| `far`       | `number`                   | `Infinity`   | 远裁剪距离 |

## 方法

### `setFromEvent(event, domElement, camera)`

根据鼠标事件计算射线，内部会结合 `domElement` 的边界尺寸将屏幕坐标换算为 NDC 后调用 `setFromCamera`：

```ts
setFromEvent(event: MouseEvent, domElement: HTMLElement, camera: Camera): void
```

### `intersect(objects, recursive?)`

统一接受单个对象或对象数组，返回按距离由近到远排序的交点列表：

```ts
intersect(objects: Object3D | Object3D[], recursive?: boolean): Intersection[]
```

## 示例

```ts
import { Raycaster } from '@vthree/raycaster'

const raycaster = new Raycaster()

const onPointerMove = (event: MouseEvent) => {
  raycaster.setFromEvent(event, renderer.domElement, camera)
  const hit = raycaster.intersect(scene.children, true)[0]

  if (hit) {
    console.log('命中：', hit.object.name)
  }
}

renderer.domElement.addEventListener('pointermove', onPointerMove)
```

## 类型定义

```ts
export type RaycasterOptions = Partial<Pick<Raycaster, 'near' | 'far'>>

export interface Options extends RaycasterOptions {
  origin?: [number, number, number]
  direction?: [number, number, number]
}
```

## 组合式函数

### useRaycaster

在 Vue 组件中创建射线，返回 `ShallowRef<Raycaster>`。参数与构造函数一致，可选。

```ts
import { useRaycaster } from 'vthree'

const raycaster = useRaycaster({ origin: [0, 0, 0], direction: [0, 0, -1] })
```
