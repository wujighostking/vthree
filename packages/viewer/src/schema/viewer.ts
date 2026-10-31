import type { Options as PerspectiveCameraOptions } from '@vthree/camera'
import type { ArcballControlsOptions, OrbitControlsOptions } from '@vthree/controls'
import type { Options as WebGLRendererOptions } from '@vthree/renderer'
import type { Options as SceneOptions } from '@vthree/scene'

export interface Options {
  sceneOptions?: SceneOptions
  cameraOptions?: PerspectiveCameraOptions
  webGLRendererOptions?: WebGLRendererOptions

  controlsOptions?: ControlsOptions

  target?: HTMLElement
}

export type ControlsOptions =
  | (OrbitControlsOptions & { type?: 'orbit' })
  | (ArcballControlsOptions & { type: 'arcball' })
// 后续新增其他 controls 时，在这里追加对应的联合成员，例如：
// | (FlyControlsOptions & { type: 'fly' })
