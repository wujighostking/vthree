import type { ColorRepresentation } from 'three'

import type { LightOptions } from './light'

export interface HemisphereLightOptions extends Omit<LightOptions, 'color'> {
  skyColor?: ColorRepresentation
  groundColor?: ColorRepresentation
}
