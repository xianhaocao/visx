import debounce from 'lodash/debounce';
import throttle from 'lodash/throttle';
import { Component } from 'react';
import type { ComponentType, JSX } from 'react';
import type {
  Simplify,
  PrivateWindow,
  ResizeObserver,
  ResponsiveChartConfig,
  ResponsiveStrategy,
} from '../types';

const CONTAINER_STYLES = { width: '100%', height: '100%', position: 'relative' as const };

export type WithResponsiveChartProvidedProps = {
  chartWidth: number;
  chartHeight: number;
  currentBreakpoint?: string;
};

type WithResponsiveChartComponentProps<P extends WithResponsiveChartProvidedProps> = Simplify<
  Omit<P, keyof WithResponsiveChartProvidedProps> & ResponsiveChartConfig
>;

type WithResponsiveChartState = {
  containerWidth: number;
  containerHeight: number;
  currentBreakpoint?: string;
};

export default function withResponsiveChart<P extends WithResponsiveChartProvidedProps>(
  BaseComponent: ComponentType<P>,
): ComponentType<WithResponsiveChartComponentProps<P>> {
  return class WrappedComponent extends Component<
    WithResponsiveChartComponentProps<P>,
    WithResponsiveChartState
  > {
    displayName = `withResponsiveChart(${BaseComponent.displayName ?? BaseComponent.name ?? 'Component'})`;
    animationFrameID: number = 0;
    resizeObserver: ResizeObserver | undefined;
    container: HTMLDivElement | null = null;
    resizeHandler: ReturnType<typeof debounce> | ReturnType<typeof throttle> | undefined;
    windowResizeHandler: ReturnType<typeof debounce> | undefined;

    constructor(props: WithResponsiveChartComponentProps<P>) {
      super(props);
      this.state = {
        containerWidth: props.initialSize?.width ?? 0,
        containerHeight: props.initialSize?.height ?? 0,
        currentBreakpoint: props.breakpoints ? this.getCurrentBreakpoint(props.breakpoints) : undefined,
      };
    }



    componentDidMount = () => {
      const { resizeHandlerType = 'debounce', debounceSettings, throttleSettings } = this.props;

      if (resizeHandlerType === 'debounce') {
        const { debounceTime = 300, enableDebounceLeadingCall = true } = debounceSettings || {};
        // Initialize resize handler with debounce
        this.resizeHandler = debounce(
          ({ width, height }: { width: number; height: number }) => {
            this.setState(
              { containerWidth: width, containerHeight: height },
              () => this.props.onResize?.({ width, height }),
            );
          },
          debounceTime,
          { leading: enableDebounceLeadingCall },
        );
      } else {
        const { throttleTime = 300, enableThrottleLeadingCall = true } = throttleSettings || {};
        // Initialize resize handler with throttle
        this.resizeHandler = throttle(
          ({ width, height }: { width: number; height: number }) => {
            this.setState(
              { containerWidth: width, containerHeight: height },
              () => this.props.onResize?.({ width, height }),
            );
          },
          throttleTime,
          { leading: enableThrottleLeadingCall },
        );
      }

      // Setup ResizeObserver
      const ResizeObserverLocal = this.props.resizeObserverPolyfill || (window as unknown as PrivateWindow).ResizeObserver;
      this.resizeObserver = new ResizeObserverLocal((entries) => {
        entries.forEach((entry) => {
          const { width, height } = entry.contentRect;
          this.animationFrameID = window.requestAnimationFrame(() => {
            this.resizeHandler?.({ width, height });
          });
        });
      });

      if (this.container) this.resizeObserver.observe(this.container);

      // Add window resize listener for breakpoint detection
      this.windowResizeHandler = debounce(() => {
        if (this.props.breakpoints) {
          const currentBreakpoint = this.getCurrentBreakpoint(this.props.breakpoints);
          this.setState({ currentBreakpoint });
        }
      }, 100);
      window.addEventListener('resize', this.windowResizeHandler);
    }



    setRef = (ref: HTMLDivElement | null): void => {
      this.container = ref;
    };

    getCurrentBreakpoint = (breakpoints: Record<string | number, any>): string | undefined => {
      // Advanced breakpoint detection using media queries
      for (const breakpoint in breakpoints) {
        if (breakpoints.hasOwnProperty(breakpoint)) {
          if (typeof breakpoint === 'string') {
            if (breakpoint.startsWith('min-width:')) {
              // Media query breakpoint
              const mediaQuery = breakpoint;
              if (window.matchMedia(mediaQuery).matches) {
                return breakpoint;
              }
            } else {
              // Default to numeric breakpoint
              const breakpointWidth = parseInt(breakpoint, 10);
              if (!isNaN(breakpointWidth) && window.innerWidth >= breakpointWidth) {
                return breakpoint;
              }
            }
          }
        }
      }
      return undefined;
    };

    calculateChartSize = (): { width: number; height: number } => {
      const { containerWidth, containerHeight } = this.state;
      const { strategy = 'fit', aspectRatio, initialSize } = this.props;

      // Handle fixed size strategy
      if (strategy === 'fixed' && initialSize) {
        return { width: initialSize.width, height: initialSize.height };
      }

      // Handle aspect ratio strategies
      if (aspectRatio) {
        switch (strategy as ResponsiveStrategy) {
          case 'fit':
            // Fit strategy: fit chart to container while maintaining aspect ratio, letterboxing if necessary
            const fitRatio = containerWidth / containerHeight;
            if (fitRatio > aspectRatio) {
              return { width: containerHeight * aspectRatio, height: containerHeight };
            } else {
              return { width: containerWidth, height: containerWidth / aspectRatio };
            }
          case 'stretch':
            // Stretch strategy: stretch chart to container without maintaining aspect ratio
            return { width: containerWidth, height: containerHeight };
          default:
            // Default to fit strategy with aspect ratio
            return { width: containerWidth, height: containerWidth / aspectRatio };
        }
      }

      // Default to stretch strategy without maintaining aspect ratio
      return { width: containerWidth, height: containerHeight };
    };

    componentWillUnmount = () => {
      window.cancelAnimationFrame(this.animationFrameID);
      this.resizeObserver?.disconnect();
      this.resizeHandler?.cancel();
      if (this.windowResizeHandler) {
        window.removeEventListener('resize', this.windowResizeHandler);
        this.windowResizeHandler.cancel();
      }
    };

    render(): JSX.Element {
      const { currentBreakpoint } = this.state;
      const { breakpoints, ...restProps } = this.props;
      const chartSize = this.calculateChartSize();

      // Apply breakpoint-specific overrides
      let chartWidth = chartSize.width;
      let chartHeight = chartSize.height;
      let chartConfig;

      if (currentBreakpoint && breakpoints) {
        chartConfig = breakpoints[currentBreakpoint];
        chartWidth = chartConfig.width || chartWidth;
        chartHeight = chartConfig.height || chartHeight;
      }

      // Combine props safely
      const baseProps: P = {
        chartWidth,
        chartHeight,
        currentBreakpoint,
        chartConfig,
        ...restProps
      } as unknown as P;

      return (
        <div style={CONTAINER_STYLES} ref={this.setRef}>
          {chartWidth > 0 && chartHeight > 0 && (
            <BaseComponent {...baseProps} />
          )}
        </div>
      );
    }
  };
}