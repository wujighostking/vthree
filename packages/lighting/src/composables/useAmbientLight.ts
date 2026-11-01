import { shallowRef, type ShallowRef } from 'vue'

import { AmbientLight } from '../ambientLight'
import type { AmbientLightOptions } from '../schema'

export function useAmbientLight(options?: AmbientLightOptions): ShallowRef<AmbientLight> {
  return shallowRef(new AmbientLight(options))
}
