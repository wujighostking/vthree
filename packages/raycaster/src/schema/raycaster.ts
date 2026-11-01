import type { Raycaster } from 'three'

export type RaycasterOptions = Partial<Pick<Raycaster, 'near' | 'far'>>

export interface Options extends RaycasterOptions {
  origin?: [number, number, number]
  direction?: [number, number, number]
}
