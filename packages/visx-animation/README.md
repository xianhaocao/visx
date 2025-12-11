# @visx/animation

visx animation utilities for smooth transitions and animations in data visualizations.

## Features

- 🎬 **Standard Transitions**: Enter/Update/Exit data state animations
- 🎨 **D3 Interpolation**: Smooth transitions for numbers, colors, paths, and objects
- ✨ **Preset Animations**: Fade, scale, slide, bounce, and more
- 🎛️ **Customizable**: Configurable duration, delay, and easing functions
- 📦 **Animation Queue**: Chain and manage multiple animations

## Installation

```bash
npm install @visx/animation
```

## Usage

### Basic Animation

```tsx
import { Animation } from '@visx/animation';

function MyComponent() {
  const [visible, setVisible] = useState(true);

  return (
    <Animation state={visible ? 'enter' : 'exit'}>
      {({ animate, style }) => animate && <div style={style}>Hello World</div>}
    </Animation>
  );
}
```

### Data Transitions

```tsx
import { AnimatedComponent } from '@visx/animation';

function MyChart({ data }) {
  return (
    <AnimatedComponent data={data}>
      {(transitionData, style) => (
        <circle
          cx={transitionData.data.x}
          cy={transitionData.data.y}
          r={5}
          style={style}
        />
      )}
    </AnimatedComponent>
  );
}
```

### Preset Animations

```tsx
import { presets } from '@visx/animation';

const fadeIn = presets.fadeIn({ duration: 1000, delay: 200 });
const scaleOut = presets.scaleOut({ ease: easeQuadOut });
```

### Easing Functions

```tsx
import { easing } from '@visx/animation';

const easeInOut = easing.cubicInOut;
```

### Animation Queue

```tsx
import { createAnimationQueue } from '@visx/animation';

const queue = createAnimationQueue();

queue.add(async () => {
  // Animation 1
});

queue.add(async () => {
  // Animation 2
});

queue.start();
```

## API

### Animation Component

- `state`: Animation state ('enter' | 'update' | 'exit')
- `config`: Animation configuration (duration, delay, ease)
- `onStart`: Callback when animation starts
- `onEnd`: Callback when animation ends

### AnimatedComponent

- `data`: Array of data to animate
- `enter`: Callback for enter animations
- `update`: Callback for update animations
- `exit`: Callback for exit animations
- `animationConfig`: Global animation configuration

### Presets

- `fadeIn`, `fadeOut`
- `scaleIn`, `scaleOut`
- `slideInLeft`, `slideInRight`, `slideInUp`, `slideInDown`
- `bounceIn`

### Easing

- `linear`, `quadIn`, `quadOut`, `quadInOut`
- `cubicIn`, `cubicOut`, `cubicInOut`

## License

MIT
