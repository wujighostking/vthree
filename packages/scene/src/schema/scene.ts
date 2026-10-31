import type { Euler } from 'three'

export type SceneBackgroundType = 'color' | 'texture' | 'video'

export interface SceneBackground {
  type: SceneBackgroundType
  url: string
}

export interface Options {
  background?: SceneBackground | null
  backgroundBlurriness?: number
  backgroundIntensity?: number
  backgroundRotation?: Euler
}
