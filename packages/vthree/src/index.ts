export { Viewer } from '@vthree/viewer'
export { Scene } from '@vthree/scene'
export { PerspectiveCamera, OrthographicCamera } from '@vthree/camera'
export { WebGLRenderer } from '@vthree/renderer'
export {
  AmbientLight,
  DirectionalLight,
  PointLight,
  SpotLight,
  HemisphereLight,
  RectAreaLight,
} from '@vthree/lighting'
export { Model, resolveModelType } from '@vthree/model'
export { Raycaster } from '@vthree/raycaster'
export { Shadow } from '@vthree/shadow'
export { OrbitControls, ArcballControls } from '@vthree/controls'
export { AnimationPlayer } from '@vthree/animation'

export { useViewer } from '@vthree/viewer'
export { useScene } from '@vthree/scene'
export { usePerspectiveCamera, useOrthographicCamera } from '@vthree/camera'
export { useWebGLRenderer } from '@vthree/renderer'
export {
  useAmbientLight,
  useDirectionalLight,
  usePointLight,
  useSpotLight,
  useHemisphereLight,
  useRectAreaLight,
} from '@vthree/lighting'
export { useModel } from '@vthree/model'
export { useRaycaster } from '@vthree/raycaster'
export { useShadow } from '@vthree/shadow'
export { useOrbitControls, useArcballControls } from '@vthree/controls'
export { useAnimation } from '@vthree/animation'

export type {
  Options as ViewerParameters,
  CameraOptions,
  ControlsOptions,
  LightingOptions,
} from '@vthree/viewer'
export type {
  Options as SceneParameters,
  SceneBackground,
  SceneBackgroundType,
} from '@vthree/scene'
export type {
  Options as PerspectiveCameraParameters,
  OrthographicOptions as OrthographicCameraParameters,
  PerspectiveCameraOptions,
  OrthographicCameraOptions,
} from '@vthree/camera'
export type { Options as WebGLRendererParameters } from '@vthree/renderer'
export type {
  LightOptions,
  AmbientLightOptions,
  DirectionalLightOptions,
  PointLightOptions,
  SpotLightOptions,
  HemisphereLightOptions,
  RectAreaLightOptions,
} from '@vthree/lighting'
export type { ModelOptions, ModelType, LoadedModel } from '@vthree/model'
export type { Options as RaycasterParameters, RaycasterOptions } from '@vthree/raycaster'
export type { Options as ShadowParameters, ShadowLight, ShadowCameraOptions } from '@vthree/shadow'
export type {
  Options as OrbitControlsParameters,
  ArcballControlsParameters,
  OrbitControlsOptions,
  ArcballControlsOptions,
} from '@vthree/controls'
export type { AnimationOptions, PlayOptions } from '@vthree/animation'
