import type { Options as ViewerOptions } from '@vthree/viewer'
import { Viewer } from '@vthree/viewer'
import { onBeforeUnmount, onMounted, ref, shallowRef, type Ref } from 'vue'

import { createViewer } from './useViewer'

/** 演示使用的 GLB 模型地址（three.js 官方示例） */
const MODEL_URL = 'https://threejs.org/examples/models/gltf/Flamingo.glb'

/**
 * 模型加载演示的组合式函数：
 * 通过 Viewer 的 `models` 配置加载 GLB 模型，并借助模型的 LoadingManager 统一监听加载进度与结果。
 *
 * @param container 挂载 Viewer 画布的 DOM 容器引用
 * @param options   Viewer 配置项
 * @returns 加载状态 `status` 与进度 `progress`
 */
export function useModelDemo(container: Ref<HTMLElement | null>, options: ViewerOptions) {
  const viewer = shallowRef<Viewer | null>(null)
  const status = ref('加载中…')
  const progress = ref('0 / 0')

  onMounted(() => {
    const element = container.value
    if (!element) return

    const instance = createViewer(element, {
      ...options,
      models: [{ type: 'glb', url: MODEL_URL }],
    })

    // 通过 getModels / getLoadingManager 获取实例，并挂载统一管理钩子
    const model = instance.getModels()[0]
    if (model) {
      const manager = model.getLoadingManager()
      manager.onProgress = (_url, loaded, total) => {
        progress.value = `${loaded} / ${total}`
      }
      manager.onLoad = () => {
        status.value = '加载完成'
      }
      manager.onError = (url) => {
        status.value = `加载失败：${url}`
      }
    }

    viewer.value = instance
  })

  onBeforeUnmount(() => {
    viewer.value?.destroys()
    viewer.value = null
  })

  return { status, progress }
}
