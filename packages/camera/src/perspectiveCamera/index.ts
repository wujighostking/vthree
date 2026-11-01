import { PerspectiveCamera as ThreePerspectiveCamera } from 'three'

import type { Options } from '../schema'

export class PerspectiveCamera extends ThreePerspectiveCamera {
  constructor(options?: Options) {
    const {
      fov = 75,
      aspect = 1,
      near = 0.1,
      far = 2000,
      position = [100, 100, 100],
      target = [0, 0, 0],
    } = options ?? {}
    super(fov, aspect, near, far)

    this.position.set(...position)

    this.lookAt(...target)
  }
}
