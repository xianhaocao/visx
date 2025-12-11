// 缓动函数类型
export type EasingFunction = (t: number) => number;

// 线性缓动
export const linear: EasingFunction = (t) => t;

// 缓入（加速）
export const easeInQuad: EasingFunction = (t) => t * t;
export const easeInCubic: EasingFunction = (t) => t * t * t;
export const easeInQuart: EasingFunction = (t) => t * t * t * t;
export const easeInQuint: EasingFunction = (t) => t * t * t * t * t;

// 缓出（减速）
export const easeOutQuad: EasingFunction = (t) => t * (2 - t);
export const easeOutCubic: EasingFunction = (t) => --t * t * t + 1;
export const easeOutQuart: EasingFunction = (t) => 1 - --t * t * t * t;
export const easeOutQuint: EasingFunction = (t) => 1 + --t * t * t * t * t;

// 缓入缓出
export const easeInOutQuad: EasingFunction = (t) => (t *= 2) < 1 ? 0.5 * t * t : -0.5 * (--t * (t - 2) - 1);
export const easeInOutCubic: EasingFunction = (t) => (t *= 2) < 1 ? 0.5 * t * t * t : 0.5 * ((t -= 2) * t * t + 2);
export const easeInOutQuart: EasingFunction = (t) => (t *= 2) < 1 ? 0.5 * t * t * t * t : -0.5 * ((t -= 2) * t * t * t - 2);
export const easeInOutQuint: EasingFunction = (t) => (t *= 2) < 1 ? 0.5 * t * t * t * t * t : 0.5 * ((t -= 2) * t * t * t * t + 2);

// 弹跳效果
export const easeInBounce: EasingFunction = (t) => 1 - easeOutBounce(1 - t);
export const easeOutBounce: EasingFunction = (t) => {
  const n1 = 7.5625;
  const d1 = 2.75;

  if (t < 1 / d1) {
    return n1 * t * t;
  } else if (t < 2 / d1) {
    return n1 * (t -= 1.5 / d1) * t + 0.75;
  } else if (t < 2.5 / d1) {
    return n1 * (t -= 2.25 / d1) * t + 0.9375;
  } else {
    return n1 * (t -= 2.625 / d1) * t + 0.984375;
  }
};

export const easeInOutBounce: EasingFunction = (t) => {
  return t < 0.5
    ? (1 - easeOutBounce(1 - 2 * t)) / 2
    : (1 + easeOutBounce(2 * t - 1)) / 2;
};

// 缓动函数映射
export const easingFunctions: Record<string, EasingFunction> = {
  linear,
  easeInQuad,
  easeInCubic,
  easeInQuart,
  easeInQuint,
  easeOutQuad,
  easeOutCubic,
  easeOutQuart,
  easeOutQuint,
  easeInOutQuad,
  easeInOutCubic,
  easeInOutQuart,
  easeInOutQuint,
  easeInBounce,
  easeOutBounce,
  easeInOutBounce,
};

// 获取缓动函数
export const getEasingFunction = (easing: string | EasingFunction): EasingFunction => {
  if (typeof easing === 'function') {
    return easing;
  }
  return easingFunctions[easing] || linear;
};
