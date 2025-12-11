# Animation Library Example

## Basic Usage

```typescript
import { animate, animatePreset, createAnimator } from '@visx/animation';
import { fadeIn, slideInLeft } from '@visx/animation/presets';

// Basic animation
const target = { x: 0, y: 0, opacity: 0 };

animate(target, {
  from: { x: 0, y: 0, opacity: 0 },
  to: { x: 100, y: 100, opacity: 1 },
  duration: 1000,
  easing: 'easeInOutQuad',
})
  .run()
  .then(() => console.log('Animation complete'));

// Preset animation
const presetTarget = { transform: 'translateX(0)', opacity: 1 };

animatePreset(presetTarget, 'slideInLeft', {
  duration: 800,
  delay: 200,
})
  .run()
  .then(() => console.log('Preset animation complete'));

// Chained animation
const chainedTarget = { x: 0, y: 0, scale: 1, opacity: 0 };

const animator = createAnimator();

animator
  .addAnimation(chainedTarget, {
    from: { opacity: 0, scale: 0.5 },
    to: { opacity: 1, scale: 1 },
    duration: 500,
    easing: 'easeOutQuad',
  })
  .then(chainedTarget, {
    from: { x: 0 },
    to: { x: 100 },
    duration: 500,
    easing: 'easeInOutQuad',
  })
  .thenPreset(chainedTarget, 'fadeOut', { duration: 300 })
  .run()
  .then(() => console.log('Chained animation complete'));
```
