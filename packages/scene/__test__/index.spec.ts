import { Color, Scene as ThreeScene } from 'three'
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
})
