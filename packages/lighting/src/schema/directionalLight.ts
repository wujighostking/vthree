import type { LightOptions } from './light'

export interface DirectionalLightOptions extends LightOptions {
  target?: [number, number, number]
}
