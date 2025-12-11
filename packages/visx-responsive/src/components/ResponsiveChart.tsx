import type { CSSProperties, ReactNode, HTMLAttributes } from 'react';
import useResponsiveChart, { UseResponsiveChartConfig } from '../hooks/useResponsiveChart';
import type { ResponsiveChartProvidedProps } from '../enhancers/withResponsiveChart';

export type ResponsiveChartProps<Config = unknown> = {
  /** Optional `className` to add to the parent `div` wrapper used for size measurement. */
  className?: string;
  /**
   * Optional `style` object to apply to the parent `div` wrapper used for size measurement.
   * */
  style?: CSSProperties;
  /** Child render function `({ chartWidth, chartHeight, screenWidth, screenHeight, breakpointConfig, strategy, resize }) => ReactNode`. */
  children: (args: ResponsiveChartProvidedProps<Config> & { resize: () => void }) => ReactNode;
} & UseResponsiveChartConfig<Config>;

const defaultContainerStyles = { width: '100%', height: '100%' };

export default function ResponsiveChart<Config = unknown>({
  className,
  children,
  style = defaultContainerStyles,
  ...restProps
}: ResponsiveChartProps<Config> & Omit<HTMLAttributes<HTMLDivElement>, keyof ResponsiveChartProps<Config>>) {
  const {
    chartWidth,
    chartHeight,
    screenWidth,
    screenHeight,
    breakpointConfig,
    strategy,
    containerRef,
    resize,
  } = useResponsiveChart(restProps);

  return (
    <div style={style} ref={containerRef} className={className} {...restProps}>
      {children({
        chartWidth,
        chartHeight,
        screenWidth,
        screenHeight,
        breakpointConfig,
        strategy,
        resize,
      })}
    </div>
  );
}
