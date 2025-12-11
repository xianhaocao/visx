
import type { EasingFunction } from './easing';

// 动画配置类型
export interface AnimationConfig {
  duration?: number;
  delay?: number;
  easing?: EasingFunction | string;
  onStart?: () => void;
  onUpdate?: (progress: number, value: any) => void;
  onComplete?: () => void;
}





// 动画目标属性
export interface AnimationTarget {
  [key: string]: any;
}

// 动画过渡配置
export interface TransitionConfig extends AnimationConfig {
  from?: AnimationTarget;
  to?: AnimationTarget;
  type?: string;
  interpolate?: string | ((a: any, b: any) => (t: number) => any);
}

// 动画队列项
export interface AnimationQueueItem {
  config: TransitionConfig;
  target: AnimationTarget;
  start?: () => void;
  update?: (value: any) => void;
  complete?: () => void;
}

// 预设动画效果类型
export type PresetAnimationType =
  | 'fadeIn'
  | 'fadeOut'
  | 'scaleIn'
  | 'scaleOut'
  | 'slideInLeft'
  | 'slideInRight'
  | 'slideInTop'
  | 'slideInBottom'
  | 'slideOutLeft'
  | 'slideOutRight'
  | 'slideOutTop'
  | 'slideOutBottom'
  | 'bounceIn'
  | 'bounceOut';

// 预设动画配置
export interface PresetAnimationConfig extends Omit<TransitionConfig, 'from' | 'to' | 'type'> {
  type: PresetAnimationType;
  duration?: number;
  delay?: number;
  easing?: EasingFunction | string;
}
