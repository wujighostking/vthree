import type { WebGLRendererParameters } from 'three'

export interface Options extends WebGLRendererParameters {
  size?: { width: number; height: number }
  pixelRatio?: number

  immediate?: boolean

  beforeRenderCallback?: () => void
  afterRenderCallback?: () => void
}
