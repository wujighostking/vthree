import { shallowRef, type ShallowRef } from 'vue'

import { DirectionalLight } from '../directionalLight'
import type { DirectionalLightOptions } from '../schema'

export function useDirectionalLight(
  options?: DirectionalLightOptions,
): ShallowRef<DirectionalLight> {
  return shallowRef(new DirectionalLight(options))
}
