import { PerspectiveCamera } from 'three'

export class Camera extends PerspectiveCamera {
  constructor(fov: number = 50, aspect: number = 1, near: number = 0.1, far: number = 2000) {
    super(fov, aspect, near, far)

    this.position.set(100, 100, 100)

    this.lookAt(0, 0, 0)
  }
}
