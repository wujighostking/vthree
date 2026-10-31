import type { PerspectiveCamera } from 'three'

type Keys = Exclude<keyof (keyof ConstructorParameters<typeof PerspectiveCamera>), keyof unknown[]>
export type PerspectiveCameraOptions = Partial<
  Pick<PerspectiveCamera, 'fov' | 'aspect' | 'near' | 'far'>
>
export interface Options extends PerspectiveCameraOptions {
  position?: [number, number, number]
  target?: [number, number, number]
}
