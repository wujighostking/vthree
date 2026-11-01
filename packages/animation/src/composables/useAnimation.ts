import { onBeforeUnmount, shallowRef, type ShallowRef } from 'vue'

import { AnimationPlayer } from '../animation'
import type { AnimationOptions } from '../schema'

export function useAnimation(options: AnimationOptions): ShallowRef<AnimationPlayer> {
  const player = shallowRef(new AnimationPlayer(options))

  onBeforeUnmount(() => {
    player.value.dispose()
  })

  return player
}
