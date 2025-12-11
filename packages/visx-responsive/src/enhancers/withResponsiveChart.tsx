import debounce from 'lodash/debounce';
import throttle from 'lodash/throttle';
import { Component } from 'react';
import type { ComponentType } from 'react';
import type {
  DebounceSettings,
  PrivateWindow,
  ResizeObserverPolyfill,
  ResizeObserver,
} from '../types';

export type ResponsiveStrategy = 'fit' | 'fixed' | 'responsive' | 'fluid';

export interface BreakpointConfig<Config = unknown> {
  /** Breakpoint min width */
  minWidth: number;
  /** Breakpoint max width (optional) */
  maxWidth?: number;
  /** Chart configuration for this breakpoint */
  config: Config;
}

export type ResponsiveChartConfig<Config = unknown> = {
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
} & DebounceSettings;

export type ResponsiveChartProvidedProps<Config = unknown> = {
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
};

type ResponsiveChartState<Config = unknown> = {
  parentWidth?: number;
  parentHeight?: number;
  screenWidth?: number;
  screenHeight?: number;
  breakpointConfig?: Config;
};

type ResponsiveChartComponentProps<P extends ResponsiveChartProvidedProps> = Omit<P, keyof ResponsiveChartProvidedProps> & ResponsiveChartConfig;

const CONTAINER_STYLES = { width: '100%', height: '100%' };
const DEFAULT_STRATEGY: ResponsiveStrategy = 'responsive';
const DEFAULT_DELAY = 300;

export default function withResponsiveChart<Config = unknown, P extends ResponsiveChartProvidedProps<Config> = ResponsiveChartProvidedProps<Config>>(
  BaseComponent: ComponentType<P>,
  resizeObserverPolyfill?: ResizeObserverPolyfill,
): ComponentType<ResponsiveChartComponentProps<P>> {
  return class WrappedComponent extends Component<
    ResponsiveChartComponentProps<P>,
    ResponsiveChartState<Config>
  > {
    displayName = `withResponsiveChart(${
      BaseComponent.displayName ?? BaseComponent.name ?? 'Component'
    })`;

    state = {
      parentWidth: undefined,
      parentHeight: undefined,
      screenWidth: undefined,
      screenHeight: undefined,
      breakpointConfig: undefined,
    };

    animationFrameID: number = 0;
    resizeObserver: ResizeObserver | undefined;
    container: HTMLDivElement | null = null;
    screenSizeSubscription?: () => void;

    getCurrentBreakpointConfig = (screenWidth: number): Config | undefined => {
      const { breakpoints } = this.props;
      if (!breakpoints?.length) return undefined;

      const matchingBreakpoints = breakpoints
        .filter(
          (breakpoint) =>
            screenWidth >= breakpoint.minWidth &&
            (!breakpoint.maxWidth || screenWidth <= breakpoint.maxWidth),
        )
        .sort((a, b) => b.minWidth - a.minWidth);

      return matchingBreakpoints.length > 0 ? (matchingBreakpoints[0].config as Config) : undefined;
    };

    calculateDimensions = (width: number, height: number): { chartWidth: number; chartHeight: number } => {
      const { strategy = DEFAULT_STRATEGY, aspectRatio } = this.props;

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
          const { initialWidth = width, initialHeight = height } = this.props;
          return { chartWidth: initialWidth, chartHeight: initialHeight };
        }
        case 'fluid': {
          // Fluid scaling based on screen size
          const screenWidth = this.state.screenWidth ?? window.innerWidth;
          const scale = screenWidth / 1200; // 1200 is base screen width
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

    updateDimensions = ({ width, height }: { width: number; height: number }) => {
      const screenWidth = window.innerWidth;
      const screenHeight = window.innerHeight;
      const breakpointConfig = this.getCurrentBreakpointConfig(screenWidth);
      const { chartWidth, chartHeight } = this.calculateDimensions(width, height);

      this.setState({
        parentWidth: chartWidth,
        parentHeight: chartHeight,
        screenWidth,
        screenHeight,
        breakpointConfig,
      });
    };

    handleResize = this.props.useThrottle
      ? throttle(
          ({ width, height }: { width: number; height: number }) => {
            this.animationFrameID = window.requestAnimationFrame(() => {
              this.updateDimensions({ width, height });
            });
          },
          this.props.delay ?? DEFAULT_DELAY,
          { leading: this.props.enableDebounceLeadingCall ?? true },
        )
      : debounce(
          ({ width, height }: { width: number; height: number }) => {
            this.animationFrameID = window.requestAnimationFrame(() => {
              this.updateDimensions({ width, height });
            });
          },
          this.props.delay ?? DEFAULT_DELAY,
          { leading: this.props.enableDebounceLeadingCall ?? true },
        );

    componentDidMount() {
      const ResizeObserverLocal = resizeObserverPolyfill || (window as unknown as PrivateWindow).ResizeObserver;

      // Initialize screen size
      const screenWidth = window.innerWidth;
      const screenHeight = window.innerHeight;
      const breakpointConfig = this.getCurrentBreakpointConfig(screenWidth);

      this.setState({
        screenWidth,
        screenHeight,
        breakpointConfig,
      });

      // Setup ResizeObserver for container
      this.resizeObserver = new ResizeObserverLocal((entries) => {
        entries.forEach((entry) => {
          const { width, height } = entry.contentRect;
          this.handleResize({ width, height });
        });
      });

      if (this.container) this.resizeObserver.observe(this.container);

      // Listen for screen size changes to update breakpoints
      const handleScreenResize = () => {
        const newScreenWidth = window.innerWidth;
        const newScreenHeight = window.innerHeight;
        const newBreakpointConfig = this.getCurrentBreakpointConfig(newScreenWidth);

        this.setState({
          screenWidth: newScreenWidth,
          screenHeight: newScreenHeight,
          breakpointConfig: newBreakpointConfig,
        });
      };

      const throttledScreenResize = throttle(handleScreenResize, this.props.delay ?? DEFAULT_DELAY);
      window.addEventListener('resize', throttledScreenResize, false);

      this.screenSizeSubscription = () => {
        window.removeEventListener('resize', throttledScreenResize, false);
        throttledScreenResize.cancel();
      };
    }

    componentWillUnmount() {
      window.cancelAnimationFrame(this.animationFrameID);
      if (this.resizeObserver) this.resizeObserver.disconnect();
      this.handleResize.cancel();
      if (this.screenSizeSubscription) this.screenSizeSubscription();
    }

    componentDidUpdate(prevProps: ResponsiveChartComponentProps<P>) {
      // Update breakpoint config if breakpoints change
      if (prevProps.breakpoints !== this.props.breakpoints && this.state.screenWidth) {
        const breakpointConfig = this.getCurrentBreakpointConfig(this.state.screenWidth);
        this.setState({ breakpointConfig });
      }

      // Recalculate dimensions if strategy or aspect ratio changes
      if (
        (prevProps.strategy !== this.props.strategy || prevProps.aspectRatio !== this.props.aspectRatio) &&
        this.state.parentWidth && this.state.parentHeight
      ) {
        const { chartWidth, chartHeight } = this.calculateDimensions(this.state.parentWidth, this.state.parentHeight);
        this.setState({ parentWidth: chartWidth, parentHeight: chartHeight });
      }
    }

    setRef = (ref: HTMLDivElement) => {
      this.container = ref;
    };

    render() {
      const { initialWidth, initialHeight, strategy = DEFAULT_STRATEGY, ...restProps } = this.props;
      const { parentWidth = initialWidth, parentHeight = initialHeight, screenWidth, screenHeight, breakpointConfig } = this.state;

      if (parentWidth == null || parentHeight == null) return null;

      // Create props object with responsive chart properties first, then rest props
      const componentProps = {
        chartWidth: parentWidth,
        chartHeight: parentHeight,
        screenWidth: screenWidth ?? window.innerWidth,
        screenHeight: screenHeight ?? window.innerHeight,
        breakpointConfig: breakpointConfig,
        strategy: strategy,
        ...restProps
      } as unknown as P;

      return (
        <div style={CONTAINER_STYLES} ref={this.setRef}>
          <BaseComponent {...componentProps} />
        </div>
      );
    }
  };
}
