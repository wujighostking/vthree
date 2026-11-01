import type { PointLight } from 'three'

import type { LightOptions } from './light'

export type PointLightOptions = LightOptions & Partial<Pick<PointLight, 'distance' | 'decay'>>
