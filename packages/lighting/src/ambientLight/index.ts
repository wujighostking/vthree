import { AmbientLight as ThreeAmbientLight } from 'three'

import type { AmbientLightOptions } from '../schema'

export class AmbientLight extends ThreeAmbientLight {
  constructor(options?: AmbientLightOptions) {
    const { color = 0xffffff, intensity = 1, position } = options ?? {}

    super(color, intensity)

    if (position) this.position.set(...position)
  }
}
