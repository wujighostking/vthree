import type { Options as ViewerOptions } from '@vthree/viewer'

// ============ 子包内的分类 ============
// camera 子包：透视相机 / 正交相机
export const cameraKinds = ['perspective', 'orthographic'] as const
export type CameraKind = (typeof cameraKinds)[number]

// controls 子包：轨道控制器 / 弧球控制器
export const controlsKinds = ['orbit', 'arcball'] as const
export type ControlsKind = (typeof controlsKinds)[number]

// ============ 配置配型 ============
export interface ViewerDemoConfig {
  id: string
  name: string
  description: string
  cameraKind: CameraKind
  controlsKind: ControlsKind
  options: ViewerOptions
}

interface ComboInput {
  cameraKind: CameraKind
  controlsKind: ControlsKind
  name: string
  description: string
}

const sceneOptions: NonNullable<ViewerOptions['sceneOptions']> = {
  background: { type: 'color', url: '#1b1b2f' },
}

const cameraOptions: Record<CameraKind, NonNullable<ViewerOptions['cameraOptions']>> = {
  perspective: {
    type: 'perspective',
    fov: 60,
    aspect: 1,
    near: 0.1,
    far: 100,
    position: [3, 3, 3],
    target: [0, 0, 0],
  },
  orthographic: {
    type: 'orthographic',
    left: -5,
    right: 5,
    top: 5,
    bottom: -5,
    near: 0.1,
    far: 100,
    position: [3, 3, 3],
    target: [0, 0, 0],
  },
}

const controlsOptions: Record<ControlsKind, NonNullable<ViewerOptions['controlsOptions']>> = {
  orbit: {
    type: 'orbit',
    enableDamping: false,
    enablePan: true,
    enableZoom: true,
  },
  arcball: {
    type: 'arcball',
    enableAnimations: false,
    enableFocus: false,
    enableGrid: true,
    enablePan: true,
    enableRotate: true,
    enableZoom: true,
  },
}

function createViewerConfig(input: ComboInput): ViewerDemoConfig {
  return {
    id: `${input.cameraKind}-${input.controlsKind}`,
    name: input.name,
    description: input.description,
    cameraKind: input.cameraKind,
    controlsKind: input.controlsKind,
    options: {
      sceneOptions,
      cameraOptions: cameraOptions[input.cameraKind],
      controlsOptions: controlsOptions[input.controlsKind],
    },
  }
}

// 由 camera × controls 分类组合出的不同配置配型
export const demoConfigs = {
  perspectiveOrbit: createViewerConfig({
    cameraKind: 'perspective',
    controlsKind: 'orbit',
    name: '透视相机 + 轨道控制器',
    description: '最通用的 3D 展示组合，支持旋转、缩放与平移。',
  }),
  perspectiveArcball: createViewerConfig({
    cameraKind: 'perspective',
    controlsKind: 'arcball',
    name: '透视相机 + 弧球控制器',
    description: '近大远小透视配合弧球式旋转，交互更自由。',
  }),
  orthographicOrbit: createViewerConfig({
    cameraKind: 'orthographic',
    controlsKind: 'orbit',
    name: '正交相机 + 轨道控制器',
    description: '无透视形变，适合工程制图与正交观察。',
  }),
  orthographicArcball: createViewerConfig({
    cameraKind: 'orthographic',
    controlsKind: 'arcball',
    name: '正交相机 + 弧球控制器',
    description: '正交投影下的弧球交互，便于观察物体尺寸比例。',
  }),
}

// 功能演示：射线拾取（复用透视相机 + 轨道控制器组合）
export const raycasterDemo: ViewerDemoConfig = {
  id: 'raycaster',
  name: '射线拾取',
  description: '鼠标悬停拾取场景物体，命中对象高亮显示。',
  cameraKind: 'perspective',
  controlsKind: 'orbit',
  options: {
    sceneOptions,
    cameraOptions: cameraOptions.perspective,
    controlsOptions: controlsOptions.orbit,
    raycaster: true,
  },
}

export const demoConfigList: ViewerDemoConfig[] = [...Object.values(demoConfigs), raycasterDemo]

export const { perspectiveOrbit, perspectiveArcball, orthographicOrbit, orthographicArcball } =
  demoConfigs
