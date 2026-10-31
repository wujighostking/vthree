import { PerspectiveCamera, Vector3 } from 'three'
import { describe, it, expect } from 'vitest'

import { ArcballControls, OrbitControls } from '../src'

describe('orbit controls test case', () => {
  const camera = new PerspectiveCamera()
  const orbitControls = new OrbitControls({
    camera,
    target: [1, 2, 3],
    enableDamping: true,
  })

  it('should have a target', () => {
    expect(orbitControls.target).toEqual(new Vector3(1, 2, 3))
  })

  it('should enable damping', () => {
    expect(orbitControls.enableDamping).toBe(true)
  })
})

describe('arcball controls test case', () => {
  const camera = new PerspectiveCamera()
  const arcballControls = new ArcballControls({
    camera,
    target: [1, 2, 3],
    enableAnimations: true,
  })

  it('should have a target', () => {
    expect(arcballControls.target).toEqual(new Vector3(1, 2, 3))
  })

  it('should enable animations', () => {
    expect(arcballControls.enableAnimations).toBe(true)
  })
})
