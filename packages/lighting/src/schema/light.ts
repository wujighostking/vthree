import type { ColorRepresentation } from 'three'

export interface LightOptions {
  color?: ColorRepresentation
  intensity?: number
  position?: [number, number, number]
}
