import type {
  AmbientLightOptions,
  DirectionalLightOptions,
  HemisphereLightOptions,
  PointLightOptions,
  RectAreaLightOptions,
  SpotLightOptions,
} from '@vthree/lighting'

export type LightingOptions =
  | (AmbientLightOptions & { type?: 'ambient' })
  | (DirectionalLightOptions & { type: 'directional' })
  | (PointLightOptions & { type: 'point' })
  | (SpotLightOptions & { type: 'spot' })
  | (HemisphereLightOptions & { type: 'hemisphere' })
  | (RectAreaLightOptions & { type: 'rectArea' })
// 后续新增其他 light 时，在这里追加对应的联合成员，例如：
// | (AreaLightOptions & { type: 'area' })
