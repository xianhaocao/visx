# @visx/animation

visx animation utilities for transitions and animations

## Features

1. **Standard Transitions**: Provides enter/update/exit three data state standard animation transitions.
2. **D3 Interpolation**: Implements D3-based interpolation animation, supporting smooth transitions of attributes such as values, colors, paths, etc.
3. **Preset Animations**: Provides preset animation effects (fade in/out, zoom, slide, bounce, etc.).
4. **Custom Configuration**: Supports custom easing functions and animation duration configuration.
5. **Animation Queue**: Implements animation queue and chain animation support.

## Installation

```bash
npm install @visx/animation
```

## Usage

### Basic Animation

```typescript
import { animate } from '@visx/animation';

const target = { x: 0, y: 0, opacity: 0 };

animate(target, {
  from: { x: 0, y: 0, opacity: 0 },
  to: { x: 100, y: 100, opacity: 1 },
  duration: 1000,
  easing: 'easeInOutQuad',
})
  .run()
  .then(() => console.log('Animation complete'));
```

### Preset Animation

```typescript
import { animatePreset } from '@visx/animation';

const target = { transform: 'translateX(0)', opacity: 1 };

animatePreset(target, 'slideInLeft', {
  duration: 800,
  delay: 200,
})
  .run()
  .then(() => console.log('Preset animation complete'));
```

### Chained Animation

```typescript
import { createAnimator } from '@visx/animation';

const target = { x: 0, y: 0, scale: 1, opacity: 0 };

const animator = createAnimator();

animator
  .addAnimation(target, {
    from: { opacity: 0, scale: 0.5 },
    to: { opacity: 1, scale: 1 },
    duration: 500,
    easing: 'easeOutQuad',
  })
  .then(target, {
    from: { x: 0 },
    to: { x: 100 },
    duration: 500,
    easing: 'easeInOutQuad',
  })
  .thenPreset(target, 'fadeOut', { duration: 300 })
  .run()
  .then(() => console.log('Chained animation complete'));
```

### Enter/Update/Exit Transitions

```typescript
import { animate } from '@visx/animation';
import { fadeIn } from '@visx/animation/presets';

const enterTarget = { opacity: 0 };
const updateTarget = { x: 50 };
const exitTarget = { opacity: 1 };

// Enter transition
animate(enterTarget, fadeIn)
  .run()
  .then(() => {
    // Update transition
    return animate(updateTarget, {
      from: { x: 0 },
      to: { x: 100 },
      duration: 500,
    }).run();
  })
  .then(() => {
    // Exit transition
    return animate(exitTarget, {
      from: { opacity: 1 },
      to: { opacity: 0 },
      duration: 300,
    }).run();
  })
  .then(() => console.log('Enter/update/exit complete'));
```

### Custom Easing Function

```typescript
import { animate } from '@visx/animation';

const target = { x: 0 };

animate(target, {
  from: { x: 0 },
  to: { x: 200 },
  duration: 1000,
  easing: (t) => Math.sin((t * Math.PI) / 2), // Custom sine ease-in
})
  .run()
  .then(() => console.log('Custom easing animation complete'));
```

### Color and Path Interpolation

```typescript
import { animate } from '@visx/animation';

const target = { fill: '#000000', d: 'M0,0 L0,0' };

animate(target, {
  from: { fill: '#000000', d: 'M0,0 L0,0' },
  to: { fill: '#ff0000', d: 'M0,0 L100,100' },
  duration: 1000,
  easing: 'easeInOutQuad',
})
  .run()
  .then(() => console.log('Color and path interpolation complete'));
```

## API

### Animator Class

#### Methods

- `addAnimation(target: AnimationTarget, config: TransitionConfig, start?: () => void, update?: (value: AnimationTarget) => void, complete?: () => void): Animator`
- `addPresetAnimation(target: AnimationTarget, presetType: string, config?: Omit<TransitionConfig, 'from' | 'to'>, start?: () => void, update?: (value: AnimationTarget) => void, complete?: () => void): Animator`
- `run(): Promise<void>`
- `stop(): void`
- `then(target: AnimationTarget, config: TransitionConfig, update?: (value: AnimationTarget) => void, complete?: () => void): Animator`
- `thenPreset(target: AnimationTarget, presetType: string, config?: Omit<TransitionConfig, 'from' | 'to'>, update?: (value: AnimationTarget) => void, complete?: () => void): Animator`

### Functions

#### `animate(target: AnimationTarget, config: TransitionConfig, update?: (value: AnimationTarget) => void, complete?: () => void): Animator`

#### `animatePreset(target: AnimationTarget, presetType: string, config?: Omit<TransitionConfig, 'from' | 'to'>, update?: (value: AnimationTarget) => void, complete?: () => void): Animator`

#### `createAnimator(): Animator`

## Preset Animations

- `fadeIn`
- `fadeOut`
- `scaleIn`
- `scaleOut`
- `slideInLeft`
- `slideInRight`
- `slideInTop`
- `slideInBottom`
- `slideOutLeft`
- `slideOutRight`
- `slideOutTop`
- `slideOutBottom`
- `bounceIn`
- `bounceOut`

## Easing Functions

- `linear`
- `easeInQuad`
- `easeInCubic`
- `easeInQuart`
- `easeInQuint`
- `easeOutQuad`
- `easeOutCubic`
- `easeOutQuart`
- `easeOutQuint`
- `easeInOutQuad`
- `easeInOutCubic`
- `easeInOutQuart`
- `easeInOutQuint`
- `easeInBounce`
- `easeOutBounce`
- `easeInOutBounce`

## License

MIT
