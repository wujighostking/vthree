import { shallowRef, type ShallowRef } from 'vue'

import { Raycaster } from '../raycaster'
import type { Options } from '../schema'

export function useRaycaster(options?: Options): ShallowRef<Raycaster> {
  return shallowRef(new Raycaster(options))
}
