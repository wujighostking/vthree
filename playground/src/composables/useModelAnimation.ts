import { AnimationPlayer } from '@vthree/animation'
import type { LoadedModel } from '@vthree/model'
import { ref, shallowRef } from 'vue'

/** 片段切换时的淡入淡出时长（秒） */
const FADE_DURATION = 0.3

/**
 * 模型动画播放的组合式函数：
 * 把 AnimationPlayer 绑定到已加载完成的模型上，维护动画片段列表与当前片段，
 * 并提供播放、暂停、恢复、停止能力。调用方需在渲染循环中按帧调用 `update(delta)` 推进动画。
 *
 * @returns 片段名列表、当前片段名，以及绑定与播放控制方法
 */
export function useModelAnimation() {
  const player = shallowRef<AnimationPlayer | null>(null)
  const clipNames = ref<string[]>([])
  const currentClip = ref('')

  /** 绑定模型动画：clips 省略时由 AnimationPlayer 自动读取模型自带的动画片段 */
  function attach(loaded: LoadedModel) {
    dispose()
    if (!loaded.animations?.length) return

    const instance = new AnimationPlayer({ object: loaded.scene, clips: loaded.animations })
    player.value = instance
    clipNames.value = instance.clipNames

    const first = clipNames.value[0]
    if (first) play(first)
  }

  /** 按帧推进动画，需在渲染循环中调用 */
  function update(delta: number) {
    player.value?.update(delta)
  }

  /** 播放指定片段：已有片段在播放时改用淡入淡出切换 */
  function play(name: string) {
    const instance = player.value
    if (!instance?.getAnimation(name)) return

    if (instance.current) {
      instance.crossFadeTo(name, FADE_DURATION)
    } else {
      instance.play(name)
    }

    currentClip.value = name
  }

  function pause() {
    player.value?.pause()
  }

  function resume() {
    player.value?.resume()
  }

  /** 停止全部片段并清空当前片段，使 UI 状态与 `AnimationPlayer.current` 保持一致 */
  function stop() {
    player.value?.stopAll()
    currentClip.value = ''
  }

  /** 释放播放器并清空片段状态 */
  function dispose() {
    player.value?.dispose()
    player.value = null
    clipNames.value = []
    currentClip.value = ''
  }

  return { clipNames, currentClip, attach, update, play, pause, resume, stop, dispose }
}
