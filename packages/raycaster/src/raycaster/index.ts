import {
  Raycaster as ThreeRaycaster,
  Vector2,
  Vector3,
  type Camera,
  type Intersection,
  type Object3D,
} from 'three'

import type { Options } from '../schema'

export class Raycaster extends ThreeRaycaster {
  private pointer = new Vector2()

  constructor(options?: Options) {
    const { origin = [0, 0, 0], direction = [0, 0, -1], near = 0, far = Infinity } = options ?? {}

    super(new Vector3(...origin), new Vector3(...direction), near, far)
  }

  setFromEvent(event: MouseEvent, domElement: HTMLElement, camera: Camera) {
    const rect = domElement.getBoundingClientRect()

    this.pointer.set(
      ((event.clientX - rect.left) / rect.width) * 2 - 1,
      -((event.clientY - rect.top) / rect.height) * 2 + 1,
    )

    this.setFromCamera(this.pointer, camera)
  }

  intersect(objects: Object3D | Object3D[], recursive = false): Intersection[] {
    const targets = Array.isArray(objects) ? objects : [objects]

    return this.intersectObjects(targets, recursive)
  }
}
