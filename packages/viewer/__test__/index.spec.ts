import { describe, expect, it } from 'vitest'

import * as viewer from '../src'

describe('@vthree/viewer', () => {
  it('导出 Viewer', () => {
    expect(typeof viewer.Viewer).toBe('function')
  })

  it('导出 useViewer', () => {
    expect(typeof viewer.useViewer).toBe('function')
  })

  it('Viewer 暴露访问器与生命周期方法', () => {
    const prototype = viewer.Viewer.prototype as unknown as Record<string, unknown>

    for (const name of [
      'add',
      'addDomElement',
      'getScene',
      'getCamera',
      'getRenderer',
      'getControls',
      'getRaycaster',
      'getLights',
      'getModels',
      'render',
      'loop',
      'stop',
      'destroys',
    ]) {
      expect(typeof prototype[name]).toBe('function')
    }
  })
})
