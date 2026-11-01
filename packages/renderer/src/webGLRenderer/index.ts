import { WebGLRenderer as ThreeWebGLRenderer, type Camera, type Object3D } from 'three'

import type { Options } from '../schema'

export class WebGLRenderer extends ThreeWebGLRenderer {
  private beforeRenderCallback: (() => void) | undefined
  private afterRenderCallback: (() => void) | undefined
  constructor(options: Options) {
    if (options.immediate === undefined) {
      options.immediate = true
    }

    const {
      size = { width: 1920, height: 1080 },
      pixelRatio = window.devicePixelRatio,
      beforeRenderCallback,
      afterRenderCallback,

      ...rest
    } = options

    super(rest)

    this.beforeRenderCallback = beforeRenderCallback
    this.afterRenderCallback = afterRenderCallback

    this.setSize(size.width, size.height)
    this.setPixelRatio(Math.min(pixelRatio, 2))

    const baseRender = this.render
    this.render = (scene: Object3D, camera: Camera) => {
      this.beforeRenderCallback?.()
      baseRender.call(this, scene, camera)
      this.afterRenderCallback?.()
    }
  }

  render(scene: Object3D, camera: Camera) {
    this.beforeRenderCallback?.()
    super.render(scene, camera)
    this.afterRenderCallback?.()
  }
}
