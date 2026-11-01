import { Group, LoadingManager } from 'three'
import { describe, it, expect } from 'vitest'

import { Model, resolveModelType } from '../src'

describe('model test case', () => {
  it('should resolve model type from url extension', () => {
    expect(resolveModelType('model.gltf')).toBe('gltf')
    expect(resolveModelType('model.glb')).toBe('glb')
    expect(resolveModelType('model.obj')).toBe('obj')
    expect(resolveModelType('model.fbx')).toBe('fbx')
    expect(resolveModelType('model.dae')).toBe('dae')
    expect(resolveModelType('model.stl')).toBe('stl')
    expect(resolveModelType('model.ply')).toBe('ply')
    expect(resolveModelType('model.3mf')).toBe('3mf')
    expect(resolveModelType('model.vox')).toBe('vox')
    expect(resolveModelType('model.unknown')).toBe('gltf')
  })

  it('model is extends three group', () => {
    const model = new Model({ url: 'model.glb' })

    expect(model).toBeInstanceOf(Group)
    expect(model.children.length).toBe(0)
  })

  it('should expose a loading manager instance', () => {
    const model = new Model({ url: 'model.glb' })

    expect(model.getLoadingManager()).toBeInstanceOf(LoadingManager)
  })

  it('should reuse the provided loading manager', () => {
    const loadingManager = new LoadingManager()
    const model = new Model({ url: 'model.glb', loadingManager })

    expect(model.getLoadingManager()).toBe(loadingManager)
  })
})
