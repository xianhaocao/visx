import { interpolate } from 'd3-interpolate';
import type { TransitionConfig, AnimationTarget } from './types';
import { getEasingFunction } from './easing';

// 插值函数映射
const interpolateFunctions: Record<string, (a: any, b: any) => (t: number) => any> = {
  number: (a, b) => interpolate(a, b),
  color: (a, b) => interpolate(a, b),
  path: (a, b) => interpolate(a, b),
  transform: (a, b) => interpolate(a, b),
  string: (a, b) => interpolate(a, b),
};

// 获取插值函数
const getInterpolateFunction = (type: string) => {
  return interpolateFunctions[type] || interpolate;
};

// 计算过渡值
const calculateTransitionValue = (
  from: any,
  to: any,
  progress: number,
  interpolate: string | ((a: any, b: any) => (t: number) => any),
) => {
  let interpolator;
  if (typeof interpolate === 'function') {
    interpolator = interpolate(from, to);
  } else {
    const interpolateFn = getInterpolateFunction(interpolate);
    interpolator = interpolateFn(from, to);
  }
  return interpolator(progress);
};



// 执行单个动画过渡
export const animateTransition = (
  target: AnimationTarget,
  config: TransitionConfig,
  progress: number,
): AnimationTarget => {
  const { from = {}, to = {}, interpolate = 'string' } = config;
  const easing = getEasingFunction(config.easing || 'easeInOutQuad');
  const easedProgress = easing(progress);

  const animatedTarget: AnimationTarget = { ...target };

  // 对每个属性进行插值
  const allKeys = new Set([...Object.keys(from), ...Object.keys(to)]);
  allKeys.forEach((key) => {
    const fromValue = from[key] ?? animatedTarget[key] ?? 0;
    const toValue = to[key] ?? animatedTarget[key] ?? 0;
    const interpolateType = typeof interpolate === 'object' ? interpolate[key] || 'string' : interpolate;
    const interpolator = interpolateType as string;
    const value = calculateTransitionValue(fromValue, toValue, easedProgress, interpolator);
    animatedTarget[key] = value;
  });

  return animatedTarget;
};

// 执行enter过渡
export const animateEnter = (
  target: AnimationTarget,
  config: TransitionConfig,
  progress: number,
): AnimationTarget => {
  return animateTransition(target, { ...config, type: 'enter' }, progress);
};

// 执行update过渡
export const animateUpdate = (
  target: AnimationTarget,
  config: TransitionConfig,
  progress: number,
): AnimationTarget => {
  return animateTransition(target, { ...config, type: 'update' }, progress);
};

// 执行exit过渡
export const animateExit = (
  target: AnimationTarget,
  config: TransitionConfig,
  progress: number,
): AnimationTarget => {
  return animateTransition(target, { ...config, type: 'exit' }, progress);
};
