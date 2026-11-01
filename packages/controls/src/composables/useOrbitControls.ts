import { onBeforeUnmount, shallowRef, type ShallowRef } from 'vue'

import { OrbitControls } from '../orbitControls'
import type { Options } from '../schema'

export function useOrbitControls(options: Options): ShallowRef<OrbitControls> {
  const controls = shallowRef(new OrbitControls(options))

  onBeforeUnmount(() => {
    controls.value.dispose()
  })

  return controls
}
