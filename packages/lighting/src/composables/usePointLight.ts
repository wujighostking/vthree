import { shallowRef, type ShallowRef } from 'vue'

import { PointLight } from '../pointLight'
import type { PointLightOptions } from '../schema'

export function usePointLight(options?: PointLightOptions): ShallowRef<PointLight> {
  return shallowRef(new PointLight(options))
}
