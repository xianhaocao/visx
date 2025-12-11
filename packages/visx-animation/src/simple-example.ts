import { Animator, fadeIn, slideInLeft } from './index';

// 创建一个简单的div元素
const element = document.createElement('div');
element.style.width = '100px';
element.style.height = '100px';
element.style.backgroundColor = 'red';
element.style.position = 'absolute';
element.style.left = '0';
element.style.top = '0';

// 将元素添加到页面
if (document.body) {
  document.body.appendChild(element);
}

// 创建动画实例
const animator = new Animator();

// 添加基础动画：从左侧滑入并淡入
animator
  .addAnimation(element, {
    from: { transform: 'translateX(-100%)', opacity: 0 },
    to: { transform: 'translateX(0)', opacity: 1 },
    duration: 1000,
    easing: 'easeOutQuad',
  }, () => {
    console.log('动画开始');
  }, (value) => {
    if (value.transform) {
      element.style.transform = value.transform;
    }
    if (value.opacity) {
      element.style.opacity = String(value.opacity);
    }
  }, () => {
    console.log('动画完成');
  })
  // 链式添加缩放动画
  .addAnimation(element, {
    from: { transform: 'scale(1)' },
    to: { transform: 'scale(1.5)' },
    duration: 500,
    easing: 'easeInOutQuad',
  }, () => {
    console.log('缩放动画开始');
  }, (value) => {
    if (value.transform) {
      element.style.transform = value.transform;
    }
  }, () => {
    console.log('缩放动画完成');
  });

// 执行所有动画
animator.run().then(() => {
  console.log('所有动画完成');
});