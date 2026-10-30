import { BoxGeometry, Color, Mesh, MeshBasicMaterial, Scene as ThreeScene } from 'three'
import { describe, it, expect } from 'vitest'

import { Scene } from '../src'

describe('scene test case', () => {
  const scene = new Scene({
    background: { type: 'color', url: '#ff0000' },
  })

  it('scene is extends three scene', () => {
    expect(scene).toBeInstanceOf(ThreeScene)
  })

  it('scene background is red', () => {
    expect(scene.background).toEqual(new Color('#ff0000'))
  })

  it('a mesh object is added to scene then is destroyed', () => {
    const mesh = new Mesh(new BoxGeometry(), new MeshBasicMaterial())
    scene.add(mesh)

    expect(scene.children.includes(mesh)).toBeTruthy()

    scene.destroys()

    expect(scene.children.includes(mesh)).toBeFalsy()
  })
})
