import { OrbitControls as ThreeOrbitControls } from 'three/addons/controls/OrbitControls.js'

import type { Options } from '../schema'

export class OrbitControls extends ThreeOrbitControls {
  constructor(options: Options) {
    const { camera, domElement, target = [0, 0, 0], ...controlsOptions } = options

    super(camera, domElement)

    this.target.set(...target)

    Object.assign(this, controlsOptions)
  }
}
