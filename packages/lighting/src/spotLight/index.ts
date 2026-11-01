import { SpotLight as ThreeSpotLight } from 'three'

import type { SpotLightOptions } from '../schema'

export class SpotLight extends ThreeSpotLight {
  constructor(options?: SpotLightOptions) {
    const {
      color = 0xffffff,
      intensity = 1,
      distance,
      angle,
      penumbra,
      decay,
      position,
      target,
    } = options ?? {}

    super(color, intensity, distance, angle, penumbra, decay)

    if (position) this.position.set(...position)
    if (target) this.target.position.set(...target)
  }
}
