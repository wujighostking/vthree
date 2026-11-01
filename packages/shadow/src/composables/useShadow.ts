import { shallowRef, type ShallowRef } from 'vue'

import type { Options } from '../schema'
import { Shadow } from '../shadow'

export function useShadow(options: Options): ShallowRef<Shadow> {
  return shallowRef(new Shadow(options))
}
