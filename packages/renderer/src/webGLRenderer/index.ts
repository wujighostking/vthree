import { WebGLRenderer as ThreeWebGLRenderer } from 'three'

import { Options } from '../schema'

export class WebGLRenderer extends ThreeWebGLRenderer {
  constructor(options: Options) {
    const {
      size = { width: 1920, height: 1080 },
      pixelRatio = window.devicePixelRatio,
      ...rest
    } = options

    super(rest)

    this.setSize(size.width, size.height)
    this.setPixelRatio(Math.min(pixelRatio, 2))
  }
}
