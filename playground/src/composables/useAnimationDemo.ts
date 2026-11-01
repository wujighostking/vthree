import type { Options as ViewerOptions } from '@vthree/viewer'
import { Viewer } from '@vthree/viewer'
import { Timer } from 'three'
import { onBeforeUnmount, onMounted, ref, shallowRef, type Ref } from 'vue'

import { useModelAnimation } from './useModelAnimation'
import { createViewer } from './useViewer'

/**
 * 动画演示的组合式函数：
 * 通过 Viewer 声明式加载 GLB 模型，待模型加载完成后用 @vthree/animation 的 AnimationPlayer
 * 播放其中的动画片段，并在渲染循环的 beforeRenderCallback 中按帧推进 AnimationMixer。
 *
 * @param container 挂载 Viewer 画布的 DOM 容器引用
 * @param options   Viewer 配置项（需包含 `models` 配置，模型需附带 animation clips）
 * @returns 加载状态、动画片段名列表、当前片段名，以及播放/暂停/恢复/停止方法
 */
export function useAnimationDemo(container: Ref<HTMLElement | null>, options: ViewerOptions) {
  const viewer = shallowRef<Viewer | null>(null)
  const status = ref('加载中…')
  const animation = useModelAnimation()

  const timer = new Timer()

  onMounted(() => {
    const element = container.value
    if (!element) return

    const instance = createViewer(element, {
      ...options,
      webGLRendererOptions: {
        ...options.webGLRendererOptions,
        // 每帧渲染前推进动画混音器，使 morph target 动画持续更新
        beforeRenderCallback: () => {
          options.webGLRendererOptions?.beforeRenderCallback?.()
          timer.update()
          animation.update(timer.getDelta())
        },
      },
    })
    viewer.value = instance

    const model = instance.getModels()[0]
    if (!model) return

    model.promise
      .then((loaded) => {
        animation.attach(loaded)
        status.value = animation.clipNames.value.length ? '加载完成' : '模型无动画片段'
      })
      .catch(() => {
        status.value = '加载失败'
      })
  })

  onBeforeUnmount(() => {
    animation.dispose()
    viewer.value?.destroys()
    viewer.value = null
  })

  return {
    status,
    clipNames: animation.clipNames,
    currentClip: animation.currentClip,
    play: animation.play,
    pause: animation.pause,
    resume: animation.resume,
    stop: animation.stop,
  }
}
