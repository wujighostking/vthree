import { describe, expect, it } from 'vitest'

import * as renderer from '../src'

describe('@vthree/renderer', () => {
  it('导出 WebGLRenderer', () => {
    expect(typeof renderer.WebGLRenderer).toBe('function')
  })

  it('导出 useWebGLRenderer', () => {
    expect(typeof renderer.useWebGLRenderer).toBe('function')
  })

  it('重写 render 并保留原型方法', () => {
    expect(typeof renderer.WebGLRenderer.prototype.render).toBe('function')
  })
})
