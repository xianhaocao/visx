import { animate, animatePreset, createAnimator } from './animate';
import { fadeIn } from './presets';

// 示例1：基本动画
const basicAnimation = () => {
  const target = { x: 0, y: 0, opacity: 0 };

  animate(target, {
    from: { x: 0, y: 0, opacity: 0 },
    to: { x: 100, y: 100, opacity: 1 },
    duration: 1000,
    easing: 'easeInOutQuad',
  })
    .run()
    .then(() => console.log('Basic animation complete'));
};

// 示例2：预设动画
const presetAnimation = () => {
  const target = { transform: 'translateX(0)', opacity: 1 };

  animatePreset(target, 'slideInLeft', {
    duration: 800,
    delay: 200,
  })
    .run()
    .then(() => console.log('Preset animation complete'));
};

// 示例3：链式动画
const chainedAnimation = () => {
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
};

// 示例4：enter/update/exit 过渡
const enterUpdateExit = () => {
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
};

// 示例5：自定义缓动函数
const customEasing = () => {
  const target = { x: 0 };

  animate(target, {
    from: { x: 0 },
    to: { x: 200 },
    duration: 1000,
    easing: (t) => Math.sin((t * Math.PI) / 2), // 自定义正弦缓入
  })
    .run()
    .then(() => console.log('Custom easing animation complete'));
};

// 示例6：颜色和路径插值
const colorAndPath = () => {
  const target = { fill: '#000000', d: 'M0,0 L0,0' };

  animate(target, {
    from: { fill: '#000000', d: 'M0,0 L0,0' },
    to: { fill: '#ff0000', d: 'M0,0 L100,100' },
    duration: 1000,
    easing: 'easeInOutQuad',
  })
    .run()
    .then(() => console.log('Color and path interpolation complete'));
};

// 运行所有示例
const runAllExamples = () => {
  basicAnimation();
  presetAnimation();
  chainedAnimation();
  enterUpdateExit();
  customEasing();
  colorAndPath();
};

export default runAllExamples;
