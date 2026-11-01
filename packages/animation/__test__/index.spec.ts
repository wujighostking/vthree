import { AnimationClip, NumberKeyframeTrack, Object3D } from 'three'
import { describe, expect, it } from 'vitest'

import { AnimationPlayer } from '../src'

function createClip(name: string): AnimationClip {
  const track = new NumberKeyframeTrack('target.position', [0, 1], [0, 0, 0, 10, 0, 0])
  return new AnimationClip(name, 1, [track])
}

function createPlayer() {
  const object = new Object3D()
  object.name = 'target'

  const player = new AnimationPlayer({
    object,
    clips: [createClip('idle'), createClip('run')],
  })

  return { object, player }
}

describe('animation player test case', () => {
  it('should list clip names', () => {
    const { player } = createPlayer()
    expect(player.clipNames).toEqual(['idle', 'run'])
  })

  it('should play a clip and track it as current', () => {
    const { player } = createPlayer()
    const action = player.play('idle')

    expect(player.current).toBe(action)
    expect(action.isRunning()).toBe(true)
  })

  it('should throw when the clip does not exist', () => {
    const { player } = createPlayer()
    expect(() => player.play('missing')).toThrow('Animation clip not found: missing')
  })

  it('should advance the mixer on update', () => {
    const { object, player } = createPlayer()
    player.play('run')

    player.update(0.5)

    expect(object.position.x).toBeCloseTo(5)
  })

  it('should pause and resume the current action', () => {
    const { player } = createPlayer()
    const action = player.play('run')

    player.pause()
    expect(action.paused).toBe(true)

    player.resume()
    expect(action.paused).toBe(false)
  })

  it('should stop all actions', () => {
    const { player } = createPlayer()
    player.play('run')

    player.stopAll()

    expect(player.current).toBeNull()
  })
})
