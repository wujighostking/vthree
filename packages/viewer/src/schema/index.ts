import { Options as PerspectiveCameraOptions } from '@vthree/camera'
import { Options as WebGLRendererOptions } from '@vthree/renderer'
import { Options as SceneOptions } from '@vthree/scene'

export interface Options {
  sceneOptions?: SceneOptions
  cameraOptions?: PerspectiveCameraOptions
  webGLRendererOptions?: WebGLRendererOptions

  target?: HTMLElement
}
