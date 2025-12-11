import type { TransitionConfig } from './types';

// 淡入效果
export const fadeIn: TransitionConfig = {
  from: { opacity: 0 },
  to: { opacity: 1 },
  duration: 500,
  easing: 'easeInOutQuad',
};

// 淡出效果
export const fadeOut: TransitionConfig = {
  from: { opacity: 1 },
  to: { opacity: 0 },
  duration: 500,
  easing: 'easeInOutQuad',
};

// 缩放进入效果
export const scaleIn: TransitionConfig = {
  from: { transform: 'scale(0.8)', opacity: 0 },
  to: { transform: 'scale(1)', opacity: 1 },
  duration: 500,
  easing: 'easeOutBack',
};

// 缩放退出效果
export const scaleOut: TransitionConfig = {
  from: { transform: 'scale(1)', opacity: 1 },
  to: { transform: 'scale(0.8)', opacity: 0 },
  duration: 500,
  easing: 'easeInBack',
};

// 左侧滑动进入效果
export const slideInLeft: TransitionConfig = {
  from: { transform: 'translateX(-100%)', opacity: 0 },
  to: { transform: 'translateX(0)', opacity: 1 },
  duration: 500,
  easing: 'easeOutQuad',
};

// 右侧滑动进入效果
export const slideInRight: TransitionConfig = {
  from: { transform: 'translateX(100%)', opacity: 0 },
  to: { transform: 'translateX(0)', opacity: 1 },
  duration: 500,
  easing: 'easeOutQuad',
};

// 顶部滑动进入效果
export const slideInTop: TransitionConfig = {
  from: { transform: 'translateY(-100%)', opacity: 0 },
  to: { transform: 'translateY(0)', opacity: 1 },
  duration: 500,
  easing: 'easeOutQuad',
};

// 底部滑动进入效果
export const slideInBottom: TransitionConfig = {
  from: { transform: 'translateY(100%)', opacity: 0 },
  to: { transform: 'translateY(0)', opacity: 1 },
  duration: 500,
  easing: 'easeOutQuad',
};

// 左侧滑动退出效果
export const slideOutLeft: TransitionConfig = {
  from: { transform: 'translateX(0)', opacity: 1 },
  to: { transform: 'translateX(-100%)', opacity: 0 },
  duration: 500,
  easing: 'easeInQuad',
};

// 右侧滑动退出效果
export const slideOutRight: TransitionConfig = {
  from: { transform: 'translateX(0)', opacity: 1 },
  to: { transform: 'translateX(100%)', opacity: 0 },
  duration: 500,
  easing: 'easeInQuad',
};

// 顶部滑动退出效果
export const slideOutTop: TransitionConfig = {
  from: { transform: 'translateY(0)', opacity: 1 },
  to: { transform: 'translateY(-100%)', opacity: 0 },
  duration: 500,
  easing: 'easeInQuad',
};

// 底部滑动退出效果
export const slideOutBottom: TransitionConfig = {
  from: { transform: 'translateY(0)', opacity: 1 },
  to: { transform: 'translateY(100%)', opacity: 0 },
  duration: 500,
  easing: 'easeInQuad',
};

// 弹跳进入效果
export const bounceIn: TransitionConfig = {
  from: { transform: 'scale(0.3)', opacity: 0 },
  to: { transform: 'scale(1)', opacity: 1 },
  duration: 1000,
  easing: 'easeOutBounce',
};

// 弹跳退出效果
export const bounceOut: TransitionConfig = {
  from: { transform: 'scale(1)', opacity: 1 },
  to: { transform: 'scale(0.3)', opacity: 0 },
  duration: 1000,
  easing: 'easeInBounce',
};

// 预设动画映射
export const presetAnimations = {
  fadeIn,
  fadeOut,
  scaleIn,
  scaleOut,
  slideInLeft,
  slideInRight,
  slideInTop,
  slideInBottom,
  slideOutLeft,
  slideOutRight,
  slideOutTop,
  slideOutBottom,
  bounceIn,
  bounceOut,
};

// 获取预设动画配置
export const getPresetAnimation = (type: string): TransitionConfig => {
  return presetAnimations[type as keyof typeof presetAnimations] || fadeIn;
};
