import { onBeforeUnmount, shallowRef, type ShallowRef } from 'vue'

import { ArcballControls } from '../arcballControls'
import type { ArcballControlsParameters } from '../schema'

export function useArcballControls(
  options: ArcballControlsParameters,
): ShallowRef<ArcballControls> {
  const controls = shallowRef(new ArcballControls(options))

  onBeforeUnmount(() => {
    controls.value.dispose()
  })

  return controls
}
