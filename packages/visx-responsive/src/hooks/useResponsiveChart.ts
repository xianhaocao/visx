import debounce from 'lodash/debounce';
import throttle from 'lodash/throttle';
import type { RefObject } from 'react';
import { useEffect, useMemo, useRef, useState } from 'react';
import type {
  DebounceSettings,
  PrivateWindow,
  ResizeObserverPolyfill,
} from '../types';
import type { ResponsiveStrategy, BreakpointConfig } from '../enhancers/withResponsiveChart';

export type UseResponsiveChartConfig<Config = unknown> = {
  /** Initial chart width before measurement */
  initialWidth?: number;
  /** Initial chart height before measurement */
  initialHeight?: number;
  /** Aspect ratio (width/height) for fit strategy */
  aspectRatio?: number;
  /** Responsive strategy */
  strategy?: ResponsiveStrategy;
  /** Breakpoint configurations */
  breakpoints?: BreakpointConfig<Config>[];
  /** Use throttle instead of debounce */
  useThrottle?: boolean;
  /** Debounce/throttle time in ms */
  delay?: number;
  /** Optionally inject a ResizeObserver polyfill */
  resizeObserverPolyfill?: ResizeObserverPolyfill;
  /** Optional dimensions provided won't trigger a state change when changed. */
  ignoreDimensions?: Array<'width' | 'height' | 'top' | 'left'>;
} & DebounceSettings;

export type UseResponsiveChartResult<Config = unknown, T extends HTMLElement = HTMLDivElement> = {
  /** Current chart width */
  chartWidth: number;
  /** Current chart height */
  chartHeight: number;
  /** Current screen width */
  screenWidth: number;
  /** Current screen height */
  screenHeight: number;
  /** Matched breakpoint config */
  breakpointConfig?: Config;
  /** Current responsive strategy */
  strategy: ResponsiveStrategy;
  /** Ref to attach to the chart container */
  containerRef: RefObject<T | null>;
  /** Manual resize trigger */
  resize: () => void;
};

const DEFAULT_STRATEGY: ResponsiveStrategy = 'responsive';
const DEFAULT_DELAY = 300;
const defaultInitialSize = { width: 0, height: 0 };
const defaultIgnoreDimensions: Array<'width' | 'height' | 'top' | 'left'> = [];

export default function useResponsiveChart<Config = unknown, T extends HTMLElement = HTMLDivElement>({
  initialWidth = defaultInitialSize.width,
  initialHeight = defaultInitialSize.height,
  aspectRatio,
  strategy = DEFAULT_STRATEGY,
  breakpoints,
  useThrottle = false,
  delay = DEFAULT_DELAY,
  ignoreDimensions = defaultIgnoreDimensions,
  enableDebounceLeadingCall = true,
  resizeObserverPolyfill,
}: UseResponsiveChartConfig<Config> = {}): UseResponsiveChartResult<Config, T> {
  const containerRef = useRef<T>(null);
  const animationFrameID = useRef(0);

  const [dimensions, setDimensions] = useState({
    width: initialWidth,
    height: initialHeight,
  });

  const [screenSize, setScreenSize] = useState({
    width: typeof window !== 'undefined' ? window.innerWidth : initialWidth,
    height: typeof window !== 'undefined' ? window.innerHeight : initialHeight,
  });

  const [breakpointConfig, setBreakpointConfig] = useState<Config | undefined>(
    breakpoints?.length
      ? breakpoints
          .filter(
            (breakpoint) =>
              screenSize.width >= breakpoint.minWidth &&
              (!breakpoint.maxWidth || screenSize.width <= breakpoint.maxWidth),
          )
          .sort((a, b) => b.minWidth - a.minWidth)[0]?.config
      : undefined,
  );

  const getCurrentBreakpointConfig = (currentScreenWidth: number): Config | undefined => {
    if (!breakpoints?.length) return undefined;

    return breakpoints
      .filter(
        (breakpoint) =>
          currentScreenWidth >= breakpoint.minWidth &&
          (!breakpoint.maxWidth || currentScreenWidth <= breakpoint.maxWidth),
      )
      .sort((a, b) => b.minWidth - a.minWidth)[0]?.config;
  };

  const calculateDimensions = (width: number, height: number): { chartWidth: number; chartHeight: number } => {
    switch (strategy) {
      case 'fit': {
        if (aspectRatio) {
          // Maintain aspect ratio while fitting within container
          const calculatedHeight = width / aspectRatio;
          const calculatedWidth = height * aspectRatio;

          if (calculatedHeight <= height) {
            return { chartWidth: width, chartHeight: calculatedHeight };
          }
          return { chartWidth: calculatedWidth, chartHeight: height };
        }
        return { chartWidth: width, chartHeight: height };
      }
      case 'fixed': {
        return { chartWidth: initialWidth, chartHeight: initialHeight };
      }
      case 'fluid': {
        // Fluid scaling based on screen size
        const scale = screenSize.width / 1200; // 1200 is base screen width
        return { 
          chartWidth: Math.min(width, width * scale), 
          chartHeight: Math.min(height, height * scale) 
        };
      }
      case 'responsive':
      default:
        return { chartWidth: width, chartHeight: height };
    }
  };

  const updateBreakpointConfig = (currentScreenWidth: number) => {
    const newBreakpointConfig = getCurrentBreakpointConfig(currentScreenWidth);
    setBreakpointConfig(newBreakpointConfig);
  };

  const updateDimensions = useMemo(() => {
    const normalizedIgnoreDimensions = Array.isArray(ignoreDimensions) ? ignoreDimensions : [ignoreDimensions];

    const update = (width: number, height: number, top: number = 0, left: number = 0) => {
      setDimensions((existing) => {
        const { chartWidth, chartHeight } = calculateDimensions(width, height);
        const hasWidthChange = existing.width !== chartWidth;
        const hasHeightChange = existing.height !== chartHeight;

        const shouldUpdateWidth = hasWidthChange && !normalizedIgnoreDimensions.includes('width');
        const shouldUpdateHeight = hasHeightChange && !normalizedIgnoreDimensions.includes('height');

        if (!shouldUpdateWidth && !shouldUpdateHeight) return existing;

        return {
          width: shouldUpdateWidth ? chartWidth : existing.width,
          height: shouldUpdateHeight ? chartHeight : existing.height,
        };
      });
    };

    return useThrottle
      ? throttle(update, delay, { leading: enableDebounceLeadingCall })
      : debounce(update, delay, { leading: enableDebounceLeadingCall });
  }, [aspectRatio, strategy, ignoreDimensions, delay, enableDebounceLeadingCall, useThrottle]);

  const handleScreenResize = useMemo(
    () =>
      throttle(() => {
        const newScreenWidth = window.innerWidth;
        const newScreenHeight = window.innerHeight;
        setScreenSize({ width: newScreenWidth, height: newScreenHeight });
        updateBreakpointConfig(newScreenWidth);
      }, delay),
    [delay],
  );

  const resize = () => {
    if (containerRef.current) {
      const { width, height, top, left } = containerRef.current.getBoundingClientRect();
      updateDimensions(width, height, top, left);
    }
  };

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const LocalResizeObserver = resizeObserverPolyfill || (window as unknown as PrivateWindow).ResizeObserver;

    const observer = new LocalResizeObserver((entries) => {
      entries.forEach((entry) => {
        const { left, top, width, height } = entry?.contentRect ?? {};
        animationFrameID.current = window.requestAnimationFrame(() => {
          updateDimensions(width, height, top, left);
        });
      });
    });

    if (containerRef.current) observer.observe(containerRef.current);

    // Initial screen size
    handleScreenResize();
    window.addEventListener('resize', handleScreenResize, false);

    return () => {
      window.cancelAnimationFrame(animationFrameID.current);
      observer.disconnect();
      updateDimensions.cancel();
      handleScreenResize.cancel();
      window.removeEventListener('resize', handleScreenResize, false);
    };
  }, [updateDimensions, handleScreenResize, resizeObserverPolyfill]);

  // Update breakpoint config when breakpoints change
  useEffect(() => {
    if (breakpoints) {
      updateBreakpointConfig(screenSize.width);
    }
  }, [breakpoints, screenSize.width]);

  // Recalculate dimensions when strategy or aspect ratio changes
  useEffect(() => {
    if (dimensions.width && dimensions.height) {
      const { chartWidth, chartHeight } = calculateDimensions(dimensions.width, dimensions.height);
      setDimensions({ width: chartWidth, height: chartHeight });
    }
  }, [aspectRatio, strategy]);

  return {
    chartWidth: dimensions.width,
    chartHeight: dimensions.height,
    screenWidth: screenSize.width,
    screenHeight: screenSize.height,
    breakpointConfig,
    strategy,
    containerRef,
    resize,
  };
}
