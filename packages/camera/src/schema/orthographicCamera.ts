import type { OrthographicCamera } from 'three'

export type OrthographicCameraOptions = Partial<
  Pick<OrthographicCamera, 'left' | 'right' | 'top' | 'bottom' | 'near' | 'far'>
>
export interface OrthographicOptions extends OrthographicCameraOptions {
  position?: [number, number, number]
  target?: [number, number, number]
}
