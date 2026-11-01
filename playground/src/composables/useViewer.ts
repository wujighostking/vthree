import { Viewer } from '@vthree/viewer'
import type { Options as ViewerOptions } from '@vthree/viewer'
import {
  BoxGeometry,
  ConeGeometry,
  Mesh,
  MeshNormalMaterial,
  SphereGeometry,
  TorusGeometry,
} from 'three'
import { onBeforeUnmount, onMounted, shallowRef, type Ref } from 'vue'

const FALLBACK_SIZE = { width: 600, height: 600 }

export function createViewer(element: HTMLElement, options: ViewerOptions) {
  const size = {
    width: element.clientWidth || FALLBACK_SIZE.width,
    height: element.clientHeight || FALLBACK_SIZE.height,
  }

  return new Viewer({
    ...options,
    target: element,
    webGLRendererOptions: {
      ...options.webGLRendererOptions,
      size,
    },
  })
}

export function useViewer(container: Ref<HTMLElement | null>, options: ViewerOptions) {
  const viewer = shallowRef<Viewer | null>(null)

  onMounted(() => {
    const element = container.value
    if (!element) return

    const instance = createViewer(element, options)

    addDemoObjects(instance)

    viewer.value = instance
  })

  onBeforeUnmount(() => {
    viewer.value?.destroys()
    viewer.value = null
  })

  return viewer
}

function addDemoObjects(viewer: Viewer) {
  const material = new MeshNormalMaterial()

  const cube = new Mesh(new BoxGeometry(2, 2, 2), material)
  cube.position.set(-1.6, 0, -1.2)

  const sphere = new Mesh(new SphereGeometry(1.2, 32, 32), material)
  sphere.position.set(1.6, 0, -1.2)

  const cone = new Mesh(new ConeGeometry(1.2, 2.4, 32), material)
  cone.position.set(-1.6, 0, 1.2)

  const torus = new Mesh(new TorusGeometry(1.4, 0.4, 16, 64), material)
  torus.position.set(1.6, 0, 1.2)

  viewer.add(cube, sphere, cone, torus)
}
