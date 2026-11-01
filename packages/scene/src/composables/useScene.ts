import { onBeforeUnmount, shallowRef, type ShallowRef } from 'vue'

import { Scene } from '../scene'
import type { Options } from '../schema'

export function useScene(options?: Options): ShallowRef<Scene> {
  const scene = shallowRef(new Scene(options))

  onBeforeUnmount(() => {
    scene.value.destroys()
  })

  return scene
}
