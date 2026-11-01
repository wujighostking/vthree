import { DirectionalLight as ThreeDirectionalLight } from 'three'

import type { DirectionalLightOptions } from '../schema'

export class DirectionalLight extends ThreeDirectionalLight {
  constructor(options?: DirectionalLightOptions) {
    const { color = 0xffffff, intensity = 1, position, target } = options ?? {}

    super(color, intensity)

    if (position) this.position.set(...position)
    if (target) this.target.position.set(...target)
  }
}
