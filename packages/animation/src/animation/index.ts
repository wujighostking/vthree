import {
  AnimationMixer,
  LoopOnce,
  LoopRepeat,
  type AnimationAction,
  type AnimationClip,
  type Object3D,
} from 'three'

import type { AnimationOptions, PlayOptions } from '../schema'

function extractAnimations(object: Object3D): AnimationClip[] {
  const animations = (object as Object3D & { animations?: AnimationClip[] }).animations
  return animations ?? []
}

export class AnimationPlayer {
  private readonly mixer: AnimationMixer
  private readonly actions = new Map<string, AnimationAction>()
  private currentAction: AnimationAction | null = null

  constructor(options: AnimationOptions) {
    const { object } = options
    const clips = options.clips ?? extractAnimations(object)

    this.mixer = new AnimationMixer(object)

    clips.forEach((clip) => {
      this.actions.set(clip.name, this.mixer.clipAction(clip))
    })
  }

  get clipNames(): string[] {
    return [...this.actions.keys()]
  }

  get current(): AnimationAction | null {
    return this.currentAction
  }

  getMixer(): AnimationMixer {
    return this.mixer
  }

  getAnimation(name: string): AnimationAction | undefined {
    return this.actions.get(name)
  }

  play(name: string, options: PlayOptions = {}): AnimationAction {
    const action = this.requireAction(name)
    this.applyPlayOptions(action, options)

    action
      .reset()
      .fadeIn(options.fadeIn ?? 0)
      .play()
    this.currentAction = action

    return action
  }

  crossFadeTo(name: string, duration: number, options: PlayOptions = {}): AnimationAction {
    const action = this.requireAction(name)
    this.applyPlayOptions(action, options)

    if (this.currentAction && this.currentAction !== action) {
      this.currentAction.crossFadeTo(action, duration, false)
    }

    action.reset().fadeIn(duration).play()
    this.currentAction = action

    return action
  }

  pause() {
    if (this.currentAction) {
      this.currentAction.paused = true
    }
  }

  resume() {
    if (this.currentAction) {
      this.currentAction.paused = false
    }
  }

  stop(name?: string) {
    if (name) {
      this.getAnimation(name)?.stop()
      return
    }

    this.currentAction?.stop()
  }

  stopAll() {
    this.mixer.stopAllAction()
    this.currentAction = null
  }

  update(delta: number) {
    this.mixer.update(delta)
  }

  dispose() {
    this.mixer.stopAllAction()
    this.actions.clear()
    this.currentAction = null
  }

  private requireAction(name: string): AnimationAction {
    const action = this.actions.get(name)
    if (!action) {
      throw new Error(`Animation clip not found: ${name}`)
    }
    return action
  }

  private applyPlayOptions(action: AnimationAction, options: PlayOptions) {
    const { loop = true, clampWhenFinished = false, timeScale = 1 } = options

    action.setLoop(loop ? LoopRepeat : LoopOnce, loop ? Infinity : 1)
    action.clampWhenFinished = clampWhenFinished
    action.setEffectiveTimeScale(timeScale)
  }
}
