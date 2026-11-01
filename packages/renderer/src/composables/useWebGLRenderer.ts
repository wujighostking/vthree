import { onBeforeUnmount, shallowRef, type ShallowRef } from 'vue'

import type { Options } from '../schema'
import { WebGLRenderer } from '../webGLRenderer'

export function useWebGLRenderer(options: Options = {}): ShallowRef<WebGLRenderer> {
  const renderer = shallowRef(new WebGLRenderer(options))

  onBeforeUnmount(() => {
    renderer.value.dispose()
  })

  return renderer
}
