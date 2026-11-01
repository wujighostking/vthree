import { shallowRef, type ShallowRef } from 'vue'

import { HemisphereLight } from '../hemisphereLight'
import type { HemisphereLightOptions } from '../schema'

export function useHemisphereLight(options?: HemisphereLightOptions): ShallowRef<HemisphereLight> {
  return shallowRef(new HemisphereLight(options))
}
