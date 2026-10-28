import { WebGLRenderer, WebGLRendererParameters } from 'three'

export class Renderer extends WebGLRenderer {
  constructor(options: WebGLRendererParameters) {
    super(options)

    this.setSize(window.innerWidth, window.innerHeight)
    this.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  }
}
