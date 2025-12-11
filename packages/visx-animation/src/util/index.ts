import { interpolate, interpolateHcl } from 'd3-interpolate';
import { interpolatePath } from 'd3-interpolate-path';
import { easeLinear, easeQuadIn, easeQuadOut, easeQuadInOut, easeCubicIn, easeCubicOut, easeCubicInOut } from 'd3-ease';
import type { InterpolatorConfig, AnimationQueue, AnimationConfig, Interpolator } from '../types';

export const easing = {
  linear: easeLinear,
  quadIn: easeQuadIn,
  quadOut: easeQuadOut,
  quadInOut: easeQuadInOut,
  cubicIn: easeCubicIn,
  cubicOut: easeCubicOut,
  cubicInOut: easeCubicInOut,
};

export function createInterpolator(config: InterpolatorConfig): Interpolator<any> {
  const { type, from, to } = config;

  if (type === 'color') {
    return interpolateHcl(from as string, to as string);
  }

  if (type === 'path') {
    return interpolatePath(from as string, to as string) as unknown as Interpolator<string>;
  }

  if (type === 'number') {
    return interpolate(from as number, to as number);
  }

  if (type === 'object') {
    return interpolate(from as object, to as object);
  }

  return interpolate(from as string, to as string);
}

export function createAnimationQueue(): AnimationQueue {
  const queue: Array<() => Promise<void>> = [];
  let isProcessing = false;

  const processQueue = async () => {
    if (isProcessing || queue.length === 0) return;
    isProcessing = true;

    while (queue.length > 0) {
      const fn = queue.shift();
      if (fn) await fn();
    }

    isProcessing = false;
  };

  return {
    add: (fn) => {
      queue.push(fn);
      processQueue();
    },
    start: processQueue,
    clear: () => {
      queue.length = 0;
    },
  };
}

export function mergeConfig(defaultConfig: AnimationConfig, customConfig?: AnimationConfig): AnimationConfig {
  return {
    duration: 500,
    delay: 0,
    ease: easeLinear,
    ...defaultConfig,
    ...customConfig,
  };
}

export const presets = {
  fadeIn: (config?: AnimationConfig) => ({
    from: { opacity: 0 },
    to: { opacity: 1 },
    ...config,
  }),
  fadeOut: (config?: AnimationConfig) => ({
    from: { opacity: 1 },
    to: { opacity: 0 },
    ...config,
  }),
  scaleIn: (config?: AnimationConfig) => ({
    from: { scale: 0, opacity: 0 },
    to: { scale: 1, opacity: 1 },
    ...config,
  }),
  scaleOut: (config?: AnimationConfig) => ({
    from: { scale: 1, opacity: 1 },
    to: { scale: 0, opacity: 0 },
    ...config,
  }),
  slideInLeft: (config?: AnimationConfig) => ({
    from: { transform: 'translateX(-100%)', opacity: 0 },
    to: { transform: 'translateX(0)', opacity: 1 },
    ...config,
  }),
  slideInRight: (config?: AnimationConfig) => ({
    from: { transform: 'translateX(100%)', opacity: 0 },
    to: { transform: 'translateX(0)', opacity: 1 },
    ...config,
  }),
  slideInUp: (config?: AnimationConfig) => ({
    from: { transform: 'translateY(100%)', opacity: 0 },
    to: { transform: 'translateY(0)', opacity: 1 },
    ...config,
  }),
  slideInDown: (config?: AnimationConfig) => ({
    from: { transform: 'translateY(-100%)', opacity: 0 },
    to: { transform: 'translateY(0)', opacity: 1 },
    ...config,
  }),
  bounceIn: (config?: AnimationConfig) => ({
    from: { scale: 0.3, opacity: 0 },
    to: { scale: 1, opacity: 1 },
    ease: (t: number) => {
      const b = 4;
      return t < 1 / b ? b * t * t : t < 2 / b ? b * t * t - 2 * b * t + 1.5 : t < 2.5 / b ? b * t * t - 2.75 * b * t + 2.4375 : b * t * t - 2.625 * b * t + 2.25;
    },
    ...config,
  }),
};
