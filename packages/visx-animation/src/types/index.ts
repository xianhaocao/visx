

export type EasingFunction = (t: number) => number;

export type AnimationState = 'enter' | 'update' | 'exit';

export interface AnimationConfig {
  duration?: number;
  delay?: number;
  ease?: EasingFunction;
}

export interface AnimationPresetConfig extends AnimationConfig {
  from?: Record<string, any>;
  to?: Record<string, any>;
}

export type AnimationType = 'fade' | 'scale' | 'slide' | 'bounce' | 'custom';

export interface TransitionData<Datum> {
  data: Datum;
  index: number;
  state: AnimationState;
}

export interface TransitionProps<Datum> {
  data: Datum[];
  enter?: (d: TransitionData<Datum>, i: number) => Record<string, any>;
  update?: (d: TransitionData<Datum>, i: number) => Record<string, any>;
  exit?: (d: TransitionData<Datum>, i: number) => Record<string, any>;
  animationConfig?: AnimationConfig;
  onStart?: (d: Datum, i: number) => void;
  onEnd?: (d: Datum, i: number) => void;
}

export type Interpolator<T> = (t: number) => T;

export interface InterpolatorConfig {
  type?: 'number' | 'color' | 'path' | 'string' | 'object';
  from?: any;
  to?: any;
}

export type AnimationQueueItem = () => Promise<void>;

export interface AnimationQueue {
  add: (fn: AnimationQueueItem) => void;
  start: () => Promise<void>;
  clear: () => void;
}
