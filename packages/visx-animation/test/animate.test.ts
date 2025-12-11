import { describe, it, expect } from 'vitest';
import { animate, animatePreset, createAnimator } from '../src/animate';
import { fadeIn, slideInLeft } from '../src/presets';

describe('animate', () => {
  it('should create an animation', () => {
    const target = { x: 0, y: 0, opacity: 0 };
    const animator = animate(target, {
      from: { x: 0, y: 0, opacity: 0 },
      to: { x: 100, y: 100, opacity: 1 },
      duration: 1000,
      easing: 'easeInOutQuad',
    });
    expect(animator).toBeDefined();
  });
});

describe('animatePreset', () => {
  it('should create a preset animation', () => {
    const target = { transform: 'translateX(0)', opacity: 1 };
    const animator = animatePreset(target, 'slideInLeft', {
      duration: 800,
      delay: 200,
    });
    expect(animator).toBeDefined();
  });
});

describe('createAnimator', () => {
  it('should create an animator instance', () => {
    const animator = createAnimator();
    expect(animator).toBeDefined();
  });
});

describe('presets', () => {
  it('should have fadeIn preset', () => {
    expect(fadeIn).toBeDefined();
  });

  it('should have slideInLeft preset', () => {
    expect(slideInLeft).toBeDefined();
  });
});
