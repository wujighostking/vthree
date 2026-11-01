import { AnimationPlayer } from '@vthree/animation'
import type { Options as ViewerOptions } from '@vthree/viewer'
import { Viewer } from '@vthree/viewer'
import { Timer } from 'three'
import { onBeforeUnmount, onMounted, ref, shallowRef, type Ref } from 'vue'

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
  const player = shallowRef<AnimationPlayer | null>(null)
  const status = ref('加载中…')
  const clipNames = ref<string[]>([])
  const currentClip = ref('')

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
          timer.update()
          player.value?.update(timer.getDelta())
        },
      },
    })
    viewer.value = instance

    const model = instance.getModels()[0]
    if (!model) return

    model.promise
      .then((loaded) => {
        const animationPlayer = new AnimationPlayer({
          object: loaded.scene,
          clips: loaded.animations,
        })
        player.value = animationPlayer
        clipNames.value = animationPlayer.clipNames
        status.value = '加载完成'

        const first = clipNames.value[0]
        if (first) play(first)
      })
      .catch(() => {
        status.value = '加载失败'
      })
  })

  onBeforeUnmount(() => {
    player.value?.dispose()
    player.value = null
    viewer.value?.destroys()
    viewer.value = null
  })

  function play(name: string) {
    const animationPlayer = player.value
    if (!animationPlayer || !animationPlayer.getAnimation(name)) return

    animationPlayer.crossFadeTo(name, 0.3)
    currentClip.value = name
  }

  function pause() {
    player.value?.pause()
  }

  function resume() {
    player.value?.resume()
  }

  function stop() {
    player.value?.stop()
  }

  return { status, clipNames, currentClip, play, pause, resume, stop }
}
