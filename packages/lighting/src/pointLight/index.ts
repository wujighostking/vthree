import { PointLight as ThreePointLight } from 'three'

import type { PointLightOptions } from '../schema'

export class PointLight extends ThreePointLight {
  constructor(options?: PointLightOptions) {
    const { color = 0xffffff, intensity = 1, distance, decay, position } = options ?? {}

    super(color, intensity, distance, decay)

    if (position) this.position.set(...position)
  }
}
