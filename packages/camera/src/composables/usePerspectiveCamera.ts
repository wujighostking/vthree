import { shallowRef, type ShallowRef } from 'vue'

import { PerspectiveCamera } from '../perspectiveCamera'
import type { Options } from '../schema'

export function usePerspectiveCamera(options?: Options): ShallowRef<PerspectiveCamera> {
  return shallowRef(new PerspectiveCamera(options))
}
