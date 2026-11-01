import { shallowRef, type ShallowRef } from 'vue'

import { OrthographicCamera } from '../orthographicCamera'
import type { OrthographicOptions } from '../schema'

export function useOrthographicCamera(
  options?: OrthographicOptions,
): ShallowRef<OrthographicCamera> {
  return shallowRef(new OrthographicCamera(options))
}
