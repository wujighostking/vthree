import type { RectAreaLight } from 'three'

import type { LightOptions } from './light'

export type RectAreaLightOptions = LightOptions & Partial<Pick<RectAreaLight, 'width' | 'height'>>
