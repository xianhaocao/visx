import { Animator, fadeIn, slideInLeft } from './index';

// 测试基础动画
const element = document.createElement('div');
element.style.opacity = '0';
element.style.transform = 'translateX(-100px)';

// 测试基础动画
const animator = new Animator();
animator.addAnimation(element, {
  from: { opacity: 0, transform: 'translateX(-100px)' },
  to: { opacity: 1, transform: 'translateX(0)' },
  duration: 500,
  easing: 'easeInOutQuad',
}, () => {
  console.log('基础动画开始');
}, (value) => {
  element.style.opacity = String(value.opacity);
  element.style.transform = value.transform;
}, () => {
  console.log('基础动画完成');
});

// 测试预设动画
const animator2 = new Animator();
animator2.addAnimation(element, {
  ...fadeIn,
  duration: 1000,
}, () => {
  console.log('淡入动画开始');
}, (value) => {
  element.style.opacity = String(value.opacity);
}, () => {
  console.log('淡入动画完成');
});

// 测试链式动画
const animator3 = new Animator();
animator3.addAnimation(element, {
  ...slideInLeft,
  duration: 500,
}, () => {
  console.log('滑动动画开始');
}, (value) => {
  element.style.transform = value.transform;
  element.style.opacity = String(value.opacity);
}, () => {
  console.log('滑动动画完成');
})
.addAnimation(element, {
  from: { transform: 'scale(1)' },
  to: { transform: 'scale(1.2)' },
  duration: 300,
  easing: 'easeInOutQuad',
}, () => {
  console.log('缩放动画开始');
}, (value) => {
  element.style.transform = value.transform;
}, () => {
  console.log('缩放动画完成');
});

// 执行动画
animator3.run().then(() => {
  console.log('链式动画完成');
});