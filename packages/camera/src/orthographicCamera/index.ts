import { OrthographicCamera as ThreeOrthographicCamera } from 'three'

import type { OrthographicOptions } from '../schema'

export class OrthographicCamera extends ThreeOrthographicCamera {
  constructor(options?: OrthographicOptions) {
    const {
      left = -100,
      right = 100,
      top = 100,
      bottom = -100,
      near = 0.1,
      far = 2000,
      position = [100, 100, 100],
      target = [0, 0, 0],
    } = options ?? {}
    super(left, right, top, bottom, near, far)

    this.position.set(...position)

    this.lookAt(...target)
  }
}
