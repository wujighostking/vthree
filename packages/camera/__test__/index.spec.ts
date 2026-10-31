import { Vector3 } from 'three'
import { describe, it, expect } from 'vitest'

import { PerspectiveCamera } from '../src'

describe('perspective camera test case', () => {
  const perspectiveCamera = new PerspectiveCamera()

  it('should have a position', () => {
    expect(perspectiveCamera.position).toEqual(new Vector3(100, 100, 100))
  })
})
