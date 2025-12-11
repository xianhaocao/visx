import type {
  TransitionConfig,
  AnimationTarget,
  AnimationQueueItem,
} from './types';
import { animateTransition } from './transitions';
import { getPresetAnimation } from './presets';

// 动画类
export class Animator {
  private queue: AnimationQueueItem[] = [];
  private currentAnimationId: number | null = null;
  private isAnimating = false;

  // 添加动画到队列
  addAnimation(
    target: AnimationTarget,
    config: TransitionConfig,
    start?: () => void,
    update?: (value: AnimationTarget) => void,
    complete?: () => void,
  ): Animator {
    this.queue.push({ config, target, start, update, complete });
    return this;
  }

  // 添加预设动画到队列
  addPresetAnimation(
    target: AnimationTarget,
    presetType: string,
    config?: Omit<TransitionConfig, 'from' | 'to'>,
    start?: () => void,
    update?: (value: AnimationTarget) => void,
    complete?: () => void,
  ): Animator {
    const presetConfig = getPresetAnimation(presetType);
    this.queue.push({
      config: { ...presetConfig, ...config },
      target,
      start,
      update,
      complete,
    });
    return this;
  }

  // 执行动画队列
  async run(): Promise<void> {
    if (this.isAnimating) return;

    this.isAnimating = true;

    for (const item of this.queue) {
      await this.runAnimation(item);
    }

    this.queue = [];
    this.isAnimating = false;
  }

  // 执行单个动画
  private runAnimation(item: AnimationQueueItem): Promise<void> {
    return new Promise((resolve) => {
      const { config, target, start, update, complete } = item;
      const { duration = 500, delay = 0 } = config;

      const startTime = performance.now();

      start?.();

      const animate = (currentTime: number) => {
        const elapsed = currentTime - startTime;
        const progress = Math.min((elapsed - delay) / duration, 1);

        if (progress >= 0 && progress <= 1) {
          const animatedTarget = animateTransition(target, config, progress);
          update?.(animatedTarget);

          if (progress < 1) {
            this.currentAnimationId = requestAnimationFrame(animate);
          } else {
            complete?.();
            resolve();
          }
        } else if (progress < 0) {
          this.currentAnimationId = requestAnimationFrame(animate);
        }
      };

      this.currentAnimationId = requestAnimationFrame(animate);
    });
  }

  // 停止当前动画
  stop(): void {
    if (this.currentAnimationId) {
      cancelAnimationFrame(this.currentAnimationId);
      this.currentAnimationId = null;
    }
    this.queue = [];
    this.isAnimating = false;
  }

  // 链式动画
  then(
    target: AnimationTarget,
    config: TransitionConfig,
    update?: (value: AnimationTarget) => void,
    complete?: () => void,
  ): Animator {
    return this.addAnimation(target, config, undefined, update, complete);
  }

  // 链式预设动画
  thenPreset(
    target: AnimationTarget,
    presetType: string,
    config?: Omit<TransitionConfig, 'from' | 'to'>,
    update?: (value: AnimationTarget) => void,
    complete?: () => void,
  ): Animator {
    return this.addPresetAnimation(target, presetType, config, undefined, update, complete);
  }
}

// 创建动画实例
export const createAnimator = () => new Animator();

// 快速创建单个动画
export const animate = (
  target: AnimationTarget,
  config: TransitionConfig,
  update?: (value: AnimationTarget) => void,
  complete?: () => void,
): Animator => {
  const animator = createAnimator();
  animator.addAnimation(target, config, undefined, update, complete);
  return animator;
};

// 快速创建单个预设动画
export const animatePreset = (
  target: AnimationTarget,
  presetType: string,
  config?: Omit<TransitionConfig, 'from' | 'to'>,
  update?: (value: AnimationTarget) => void,
  complete?: () => void,
): Animator => {
  const animator = createAnimator();
  animator.addPresetAnimation(target, presetType, config, undefined, update, complete);
  return animator;
};
