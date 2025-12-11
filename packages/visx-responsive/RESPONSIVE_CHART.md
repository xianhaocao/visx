# ResponsiveChart

A powerful responsive chart wrapper component for visx that provides multiple responsive strategies, breakpoint support, and performance optimizations.

## Features

1.  **Automatic Size Monitoring**: Uses ResizeObserver API to automatically detect container size changes
2.  **Multiple Responsive Strategies**:
    - `responsive`: Fills the container width and height exactly
    - `fit`: Maintains specified aspect ratio while fitting within container bounds
    - `fixed`: Maintains fixed size regardless of container dimensions
    - `fluid`: Scales chart based on screen size relative to 1200px baseline
3.  **Performance Optimizations**: Supports both debounce and throttle to prevent excessive re-renders
4.  **Breakpoint System**: Apply different chart configurations based on screen size
5.  **Flexible API**: Available as a component, hook, or higher-order component

## Installation

```bash
npm install @visx/responsive
# or
yarn add @visx/responsive
```

## Usage

### Component Usage

```tsx
import { ResponsiveChart } from '@visx/responsive';

const MyChart = () => {
  return (
    <ResponsiveChart
      aspectRatio={16 / 9}
      strategy="fit"
      delay={200}
      breakpoints={[
        {
          minWidth: 0,
          maxWidth: 768,
          config: { showLegend: false, tickCount: 5 },
        },
        {
          minWidth: 769,
          config: { showLegend: true, tickCount: 10 },
        },
      ]}
    >
      {({ chartWidth, chartHeight, breakpointConfig }) => (
        <svg width={chartWidth} height={chartHeight}>
          {/* Your chart contents here */}
          {breakpointConfig?.showLegend && <Legend />}
        </svg>
      )}
    </ResponsiveChart>
  );
};
```

### Hook Usage

```tsx
import { useResponsiveChart } from '@visx/responsive';

const MyChart = () => {
  const { chartWidth, chartHeight, containerRef, breakpointConfig } = useResponsiveChart({
    strategy: 'responsive',
    useThrottle: true,
    delay: 100,
  });

  return (
    <div ref={containerRef} style={{ width: '100%', height: 400 }}>
      <svg width={chartWidth} height={chartHeight}>
        {/* Your chart contents here */}
      </svg>
    </div>
  );
};
```

### HOC Usage

```tsx
import { withResponsiveChart } from '@visx/responsive';

const RawChart = ({ chartWidth, chartHeight }) => (
  <svg width={chartWidth} height={chartHeight}>
    {/* Your chart contents here */}
  </svg>
);

const MyResponsiveChart = withResponsiveChart(RawChart);

// Usage
<MyResponsiveChart strategy="fixed" initialWidth={800} initialHeight={400} />
```

## API Reference

### ResponsiveChartProps

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `strategy` | `'responsive' \| 'fit' \| 'fixed' \| 'fluid'` | `responsive` | Responsive layout strategy |
| `aspectRatio` | `number` | - | Aspect ratio (width/height) for `fit` strategy |
| `initialWidth` | `number` | 0 | Initial chart width before measurement |
| `initialHeight` | `number` | 0 | Initial chart height before measurement |
| `breakpoints` | `BreakpointConfig[]` | - | Array of breakpoint configurations |
| `useThrottle` | `boolean` | false | Use throttle instead of debounce |
| `delay` | `number` | 300 | Debounce/throttle delay in milliseconds |
| `enableDebounceLeadingCall` | `boolean` | true | Trigger update on leading edge of delay period |
| `resizeObserverPolyfill` | `ResizeObserverPolyfill` | - | Optional ResizeObserver polyfill |

### BreakpointConfig

```tsx
type BreakpointConfig<Config = unknown> = {
  minWidth: number;
  maxWidth?: number;
  config: Config;
};
```
