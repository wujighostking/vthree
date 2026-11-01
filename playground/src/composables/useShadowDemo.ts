import { Shadow } from '@vthree/shadow'
import type { Options as ViewerOptions } from '@vthree/viewer'
import { Viewer } from '@vthree/viewer'
import {
  AmbientLight,
  BoxGeometry,
  DirectionalLight,
  Mesh,
  MeshStandardMaterial,
  PlaneGeometry,
  SphereGeometry,
} from 'three'
import { onBeforeUnmount, onMounted, shallowRef, type Ref } from 'vue'

import { createViewer } from './useViewer'

export function useShadowDemo(container: Ref<HTMLElement | null>, options: ViewerOptions) {
  const viewer = shallowRef<Viewer | null>(null)

  onMounted(() => {
    const element = container.value
    if (!element) return

    const instance = createViewer(element, options)

    setupShadowScene(instance)

    viewer.value = instance
  })

  onBeforeUnmount(() => {
    viewer.value?.destroys()
    viewer.value = null
  })

  return { viewer }
}

function setupShadowScene(viewer: Viewer) {
  const ambient = new AmbientLight('#ffffff', 0.4)
  viewer.add(ambient)

  const light = new DirectionalLight('#ffffff', 2.5)
  light.position.set(8, 12, 8)
  viewer.add(light, light.target)

  const plane = new Mesh(new PlaneGeometry(16, 16), new MeshStandardMaterial({ color: '#9a9aa8' }))
  plane.rotation.x = -Math.PI / 2

  const box = new Mesh(new BoxGeometry(2, 2, 2), new MeshStandardMaterial({ color: '#4ecdc4' }))
  box.position.set(-1.6, 1, 0)

  const sphere = new Mesh(
    new SphereGeometry(1.2, 32, 32),
    new MeshStandardMaterial({ color: '#ff6b6b' }),
  )
  sphere.position.set(1.6, 1.2, 0)

  const casters = [box, sphere]
  const receivers = [plane]
  viewer.add(...casters, ...receivers)

  const renderer = viewer.getRenderer()
  if (!renderer) return

  new Shadow({
    renderer,
    light,
    casters,
    receivers,
    mapSize: [2048, 2048],
    camera: { left: -8, right: 8, top: 8, bottom: -8, near: 1, far: 40 },
  })
}
