import type { Options as PerspectiveCameraOptions, OrthographicOptions } from '@vthree/camera'
import type { ArcballControlsOptions, OrbitControlsOptions } from '@vthree/controls'
import type { ModelOptions } from '@vthree/model'
import type { Options as WebGLRendererOptions } from '@vthree/renderer'
import type { Options as SceneOptions } from '@vthree/scene'
import type { Intersection } from 'three'

import type { LightingOptions } from './lighting'

export type CameraOptions =
  | (PerspectiveCameraOptions & { type?: 'perspective' })
  | (OrthographicOptions & { type: 'orthographic' })
// 后续新增其他 camera 时，在这里追加对应的联合成员，例如：
// | (FlyCameraOptions & { type: 'fly' })

export interface Options {
  sceneOptions?: SceneOptions
  cameraOptions?: CameraOptions
  webGLRendererOptions?: WebGLRendererOptions

  controlsOptions?: ControlsOptions

  lights?: LightingOptions[]

  models?: ModelOptions[]

  target?: HTMLElement

  raycaster?: boolean
  onPick?: (intersection?: Intersection) => void
}

export type ControlsOptions =
  | (OrbitControlsOptions & { type?: 'orbit' })
  | (ArcballControlsOptions & { type: 'arcball' })
// 后续新增其他 controls 时，在这里追加对应的联合成员，例如：
// | (FlyControlsOptions & { type: 'fly' })
