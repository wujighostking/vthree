import {
  BoxGeometry,
  DirectionalLight,
  Mesh,
  MeshStandardMaterial,
  PCFShadowMap,
  Vector2,
  type WebGLRenderer,
} from 'three'
import { describe, it, expect } from 'vitest'

import { Shadow } from '../src'

function createRenderer() {
  return {
    shadowMap: { enabled: false, type: 0 },
  } as unknown as WebGLRenderer
}

describe('shadow test case', () => {
  it('should enable shadow map and light castShadow with defaults', () => {
    const renderer = createRenderer()
    const light = new DirectionalLight()

    new Shadow({ renderer, light })

    expect(renderer.shadowMap.enabled).toBe(true)
    expect(renderer.shadowMap.type).toBe(PCFShadowMap)
    expect(light.castShadow).toBe(true)
    expect(light.shadow.mapSize).toEqual(new Vector2(1024, 1024))
  })

  it('should set map size, bias, normal bias, radius and intensity', () => {
    const renderer = createRenderer()
    const light = new DirectionalLight()

    new Shadow({
      renderer,
      light,
      mapSize: [2048, 2048],
      bias: -0.0001,
      normalBias: 0.02,
      radius: 4,
      intensity: 0.8,
    })

    expect(light.shadow.mapSize).toEqual(new Vector2(2048, 2048))
    expect(light.shadow.bias).toBe(-0.0001)
    expect(light.shadow.normalBias).toBe(0.02)
    expect(light.shadow.radius).toBe(4)
    expect(light.shadow.intensity).toBe(0.8)
  })

  it('should set castShadow and receiveShadow flags on objects', () => {
    const renderer = createRenderer()
    const light = new DirectionalLight()
    const caster = new Mesh(new BoxGeometry(1, 1, 1), new MeshStandardMaterial())
    const receiver = new Mesh(new BoxGeometry(1, 1, 1), new MeshStandardMaterial())

    new Shadow({ renderer, light, casters: caster, receivers: [receiver] })

    expect(caster.castShadow).toBe(true)
    expect(receiver.receiveShadow).toBe(true)
  })

  it('should configure directional shadow camera', () => {
    const renderer = createRenderer()
    const light = new DirectionalLight()

    new Shadow({
      renderer,
      light,
      camera: { left: -10, right: 10, top: 10, bottom: -10, near: 0.5, far: 50 },
    })

    const camera = light.shadow.camera

    expect(camera.left).toBe(-10)
    expect(camera.right).toBe(10)
    expect(camera.top).toBe(10)
    expect(camera.bottom).toBe(-10)
    expect(camera.near).toBe(0.5)
    expect(camera.far).toBe(50)
  })
})
