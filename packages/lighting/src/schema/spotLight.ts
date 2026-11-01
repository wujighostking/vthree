import type { SpotLight } from 'three'

import type { LightOptions } from './light'

export type SpotLightOptions = LightOptions &
  Partial<Pick<SpotLight, 'distance' | 'angle' | 'penumbra' | 'decay'>> & {
    target?: [number, number, number]
  }
