import { HemisphereLight as ThreeHemisphereLight } from 'three'

import type { HemisphereLightOptions } from '../schema'

export class HemisphereLight extends ThreeHemisphereLight {
  constructor(options?: HemisphereLightOptions) {
    const { skyColor = 0xffffff, groundColor = 0x444444, intensity = 1, position } = options ?? {}

    super(skyColor, groundColor, intensity)

    if (position) this.position.set(...position)
  }
}
