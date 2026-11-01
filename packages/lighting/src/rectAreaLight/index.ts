import { RectAreaLight as ThreeRectAreaLight } from 'three'

import type { RectAreaLightOptions } from '../schema'

export class RectAreaLight extends ThreeRectAreaLight {
  constructor(options?: RectAreaLightOptions) {
    const { color = 0xffffff, intensity = 1, width, height, position } = options ?? {}

    super(color, intensity, width, height)

    if (position) this.position.set(...position)
  }
}
