import { onBeforeUnmount, onMounted, shallowRef, type Ref, type ShallowRef } from 'vue'

import type { Options } from '../schema'
import { Viewer } from '../viewer'

export function useViewer(
  container: Ref<HTMLElement | null>,
  options?: Options,
): ShallowRef<Viewer | null> {
  const viewer = shallowRef<Viewer | null>(null)

  const handleResize = () => viewer.value?.resize()

  onMounted(() => {
    const element = container.value
    if (!element) return

    viewer.value = new Viewer({ ...options, target: element })

    window.addEventListener('resize', handleResize)
  })

  onBeforeUnmount(() => {
    window.removeEventListener('resize', handleResize)

    viewer.value?.destroys()
    viewer.value = null
  })

  return viewer
}
