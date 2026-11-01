import { describe, expect, it } from 'vitest'

import * as vthree from '../src'

const EXPECTED_EXPORTS = [
  'Viewer',
  'Scene',
  'PerspectiveCamera',
  'OrthographicCamera',
  'WebGLRenderer',
  'AmbientLight',
  'DirectionalLight',
  'PointLight',
  'SpotLight',
  'HemisphereLight',
  'RectAreaLight',
  'Model',
  'resolveModelType',
  'AnimationPlayer',
  'Raycaster',
  'Shadow',
  'OrbitControls',
  'ArcballControls',
  'useViewer',
  'useScene',
  'usePerspectiveCamera',
  'useOrthographicCamera',
  'useWebGLRenderer',
  'useAmbientLight',
  'useDirectionalLight',
  'usePointLight',
  'useSpotLight',
  'useHemisphereLight',
  'useRectAreaLight',
  'useModel',
  'useAnimation',
  'useRaycaster',
  'useShadow',
  'useOrbitControls',
  'useArcballControls',
]

describe('vthree 聚合入口', () => {
  it.each(EXPECTED_EXPORTS)('导出 %s', (name) => {
    expect(vthree).toHaveProperty(name)
  })
})
