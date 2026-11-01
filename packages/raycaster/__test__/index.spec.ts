import { BoxGeometry, Mesh, MeshBasicMaterial, Vector3 } from 'three'
import { describe, it, expect } from 'vitest'

import { Raycaster } from '../src'

describe('raycaster test case', () => {
  it('should have default near and far', () => {
    const raycaster = new Raycaster()

    expect(raycaster.near).toBe(0)
    expect(raycaster.far).toBe(Infinity)
  })

  it('should set origin and direction', () => {
    const raycaster = new Raycaster({
      origin: [1, 2, 3],
      direction: [0, 0, -1],
    })

    expect(raycaster.ray.origin).toEqual(new Vector3(1, 2, 3))
    expect(raycaster.ray.direction).toEqual(new Vector3(0, 0, -1))
  })

  it('should intersect a mesh', () => {
    const mesh = new Mesh(new BoxGeometry(1, 1, 1), new MeshBasicMaterial())
    const raycaster = new Raycaster({
      origin: [0, 0, 5],
      direction: [0, 0, -1],
    })

    const intersects = raycaster.intersect(mesh)

    expect(intersects.length).toBeGreaterThan(0)
  })
})
