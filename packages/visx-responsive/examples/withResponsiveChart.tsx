import React from 'react';
import { withResponsiveChart } from '../src';

// Example chart component
const Chart = ({ width, height, breakpoint, config }: { width: number; height: number; breakpoint?: string; config?: any }) => {
  return (
    <svg width={width} height={height}>
      <rect width={width} height={height} fill="#f0f0f0" stroke="#ddd" />
      <text x={width / 2} y={height / 2} textAnchor="middle" dominantBaseline="middle" font-size="16" fill="#333">
        {breakpoint ? `Breakpoint: ${breakpoint}` : 'No breakpoint'}
      </text>
      <text x={width / 2} y={height / 2 + 20} textAnchor="middle" dominantBaseline="middle" font-size="14" fill="#666">
        Size: ${width}x${height}
      </text>
    </svg>
  );
};

// Create responsive chart component
const ResponsiveChart = withResponsiveChart(Chart);

// Example usage
const Example = () => {
  const breakpoints = {
    '320': { width: 320, height: 240 }, // Mobile
    '768': { width: 768, height: 480 }, // Tablet
    '1024': { width: 1024, height: 600 }, // Desktop
  };

  return (
    <div style={{ width: '100%', height: '100vh' }}>
      <h1>ResponsiveChart Example</h1>
      <div style={{ width: '100%', height: '80%' }}>
        <ResponsiveChart
          strategy="fit"
          aspectRatio={16 / 9}
          breakpoints={breakpoints}
          resizeHandlerType="debounce"
          debounceSettings={{ debounceTime: 300, enableDebounceLeadingCall: true }}
          onResize={(size) => console.log('Chart resized:', size)}
        />
      </div>
    </div>
  );
};

export default Example;