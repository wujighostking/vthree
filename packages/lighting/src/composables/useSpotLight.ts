import { shallowRef, type ShallowRef } from 'vue'

import type { SpotLightOptions } from '../schema'
import { SpotLight } from '../spotLight'

export function useSpotLight(options?: SpotLightOptions): ShallowRef<SpotLight> {
  return shallowRef(new SpotLight(options))
}
