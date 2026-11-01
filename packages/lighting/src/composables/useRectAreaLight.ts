import { shallowRef, type ShallowRef } from 'vue'

import { RectAreaLight } from '../rectAreaLight'
import type { RectAreaLightOptions } from '../schema'

export function useRectAreaLight(options?: RectAreaLightOptions): ShallowRef<RectAreaLight> {
  return shallowRef(new RectAreaLight(options))
}
