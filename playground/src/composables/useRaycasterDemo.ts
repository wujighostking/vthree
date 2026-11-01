import { Viewer } from '@vthree/viewer'
import type { Options as ViewerOptions } from '@vthree/viewer'
import {
  AmbientLight,
  BoxGeometry,
  ConeGeometry,
  DirectionalLight,
  Mesh,
  MeshStandardMaterial,
  SphereGeometry,
  TorusGeometry,
  type BufferGeometry,
} from 'three'
import { onBeforeUnmount, onMounted, ref, shallowRef, type Ref } from 'vue'

import { createViewer } from './useViewer'

const HIGHLIGHT_COLOR = '#ffd166'

export function useRaycasterDemo(container: Ref<HTMLElement | null>, options: ViewerOptions) {
  const viewer = shallowRef<Viewer | null>(null)
  const hoveredName = ref('')

  onMounted(() => {
    const element = container.value
    if (!element) return

    let lastHit: Mesh | undefined

    const instance = createViewer(element, {
      ...options,
      onPick: (intersection) => {
        if (lastHit) setEmissive(lastHit, '#000000')

        const hit = intersection?.object as Mesh | undefined
        if (hit) setEmissive(hit, HIGHLIGHT_COLOR)

        lastHit = hit
        hoveredName.value = hit?.name ?? ''
      },
    })

    addPickableObjects(instance)
    addLights(instance)

    viewer.value = instance
  })

  onBeforeUnmount(() => {
    viewer.value?.destroys()
    viewer.value = null
  })

  return { hoveredName }
}

function addPickableObjects(viewer: Viewer) {
  viewer.add(
    createMesh(new BoxGeometry(2, 2, 2), '#4ecdc4', [-1.6, 0, -1.2], '立方体'),
    createMesh(new SphereGeometry(1.2, 32, 32), '#ff6b6b', [1.6, 0, -1.2], '球体'),
    createMesh(new ConeGeometry(1.2, 2.4, 32), '#ffe66d', [-1.6, 0, 1.2], '圆锥'),
    createMesh(new TorusGeometry(1.4, 0.4, 16, 64), '#a29bfe', [1.6, 0, 1.2], '圆环'),
  )
}

function createMesh(
  geometry: BufferGeometry,
  color: string,
  position: [number, number, number],
  name: string,
) {
  const mesh = new Mesh(geometry, new MeshStandardMaterial({ color }))
  mesh.position.set(...position)
  mesh.name = name

  return mesh
}

function addLights(viewer: Viewer) {
  const ambient = new AmbientLight('#ffffff', 0.6)

  const directional = new DirectionalLight('#ffffff', 1.2)
  directional.position.set(5, 10, 5)

  viewer.add(ambient, directional)
}

function setEmissive(object: Mesh, color: string) {
  const material = object.material as MeshStandardMaterial
  material.emissive.set(color)
}
