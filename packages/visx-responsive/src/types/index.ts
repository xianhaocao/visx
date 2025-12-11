// @TODO remove all these types when upgraded to TS 4 which has its own declaration
interface ResizeObserverEntry {
  contentRect: {
    left: number;
    top: number;
    width: number;
    height: number;
  };
}

type ResizeObserverCallback = (entries: ResizeObserverEntry[], observer: ResizeObserver) => void;

export declare class ResizeObserver {
  constructor(callback: ResizeObserverCallback);
  observe(target: Element, options?: any): void;
  unobserve(target: Element): void;
  disconnect(): void;
  static toString(): string;
}

export interface ResizeObserverPolyfill {
  new (callback: ResizeObserverCallback): ResizeObserver;
}

export interface PrivateWindow {
  ResizeObserver: ResizeObserverPolyfill;
}

export type Simplify<T> = { [Key in keyof T]: T[Key] } & {};

export interface DebounceSettings {
  /** Child render updates upon resize are delayed until `debounceTime` milliseconds _after_ the last resize event is observed. Defaults to `300`. */
  debounceTime?: number;
  /** Optional flag to toggle leading debounce calls. When set to true this will ensure that the component always renders immediately. Defaults to `true`. */
  enableDebounceLeadingCall?: boolean;
}

export interface ThrottleSettings {
  /** Child render updates upon resize are delayed until `throttleTime` milliseconds _between_ resize events. Defaults to `300`. */
  throttleTime?: number;
  /** Optional flag to toggle leading throttle calls. When set to true this will ensure that the component always renders immediately. Defaults to `true`. */
  enableThrottleLeadingCall?: boolean;
}

export type ResizeHandlerType = 'debounce' | 'throttle';

export type ResponsiveStrategy = 'fit' | 'stretch' | 'fixed';

export interface BreakpointConfig {
  [breakpoint: string]: {
    width?: number;
    height?: number;
    margin?: { top: number; right: number; bottom: number; left: number };
    padding?: { top: number; right: number; bottom: number; left: number };
  };
}

export interface ResponsiveChartConfig {
  /** Initial size before measuring the parent. */
  initialSize?: { width: number; height: number };
  /** Optionally inject a ResizeObserver polyfill, else this *must* be globally available. */
  resizeObserverPolyfill?: ResizeObserverPolyfill;
  /** Type of resize handler to use: 'debounce' or 'throttle'. Defaults to 'debounce'. */
  resizeHandlerType?: ResizeHandlerType;
  /** Debounce settings for resize events. */
  debounceSettings?: DebounceSettings;
  /** Throttle settings for resize events. */
  throttleSettings?: ThrottleSettings;
  /** Responsive strategy to use. */
  strategy?: ResponsiveStrategy;
  /** Aspect ratio to maintain when using 'fit' strategy. */
  aspectRatio?: number;
  /** Breakpoint configuration for different screen sizes. */
  breakpoints?: BreakpointConfig;
  /** Callback function invoked when the chart resizes. */
  onResize?: (size: { width: number; height: number }) => void;
}
