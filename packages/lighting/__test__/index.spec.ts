import { Vector3 } from 'three'
import { describe, it, expect } from 'vitest'

import {
  AmbientLight,
  DirectionalLight,
  HemisphereLight,
  PointLight,
  RectAreaLight,
  SpotLight,
} from '../src'

describe('ambient light test case', () => {
  it('should have default color and intensity', () => {
    const light = new AmbientLight()

    expect(light.color.getHex()).toBe(0xffffff)
    expect(light.intensity).toBe(1)
  })

  it('should set color, intensity and position', () => {
    const light = new AmbientLight({
      color: 0xff0000,
      intensity: 2,
      position: [1, 2, 3],
    })

    expect(light.color.getHex()).toBe(0xff0000)
    expect(light.intensity).toBe(2)
    expect(light.position).toEqual(new Vector3(1, 2, 3))
  })
})

describe('directional light test case', () => {
  it('should set target', () => {
    const light = new DirectionalLight({ target: [4, 5, 6] })

    expect(light.target.position).toEqual(new Vector3(4, 5, 6))
  })
})

describe('point light test case', () => {
  it('should set distance and decay', () => {
    const light = new PointLight({ distance: 100, decay: 1 })

    expect(light.distance).toBe(100)
    expect(light.decay).toBe(1)
  })
})

describe('spot light test case', () => {
  it('should set angle, penumbra and target', () => {
    const light = new SpotLight({
      angle: 0.5,
      penumbra: 0.2,
      target: [1, 0, 0],
    })

    expect(light.angle).toBe(0.5)
    expect(light.penumbra).toBe(0.2)
    expect(light.target.position).toEqual(new Vector3(1, 0, 0))
  })
})

describe('hemisphere light test case', () => {
  it('should set sky and ground color', () => {
    const light = new HemisphereLight({
      skyColor: 0x0000ff,
      groundColor: 0x00ff00,
      intensity: 0.5,
    })

    expect(light.color.getHex()).toBe(0x0000ff)
    expect(light.groundColor.getHex()).toBe(0x00ff00)
    expect(light.intensity).toBe(0.5)
  })
})

describe('rect area light test case', () => {
  it('should set width and height', () => {
    const light = new RectAreaLight({ width: 5, height: 10 })

    expect(light.width).toBe(5)
    expect(light.height).toBe(10)
  })
})
