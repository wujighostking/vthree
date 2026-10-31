import type { Vector3 } from 'three'
import { ArcballControls as ThreeArcballControls } from 'three/addons/controls/ArcballControls.js'

import type { ArcballControlsParameters } from '../schema'

export class ArcballControls extends ThreeArcballControls {
  declare target: Vector3

  constructor(options: ArcballControlsParameters) {
    const { camera, domElement, scene, target = [0, 0, 0], ...controlsOptions } = options

    super(camera, domElement, scene)

    this.target.set(...target)

    Object.assign(this, controlsOptions)
  }
}
