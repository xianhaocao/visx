import React, { useEffect, useRef, useState } from 'react';
import type { AnimationConfig, AnimationState } from './types';
import { mergeConfig } from './util';

export interface AnimationProps {
  children: (props: { animate: boolean; style: React.CSSProperties }) => React.ReactNode;
  state: AnimationState;
  config?: AnimationConfig;
  onStart?: () => void;
  onEnd?: () => void;
}

export const Animation: React.FC<AnimationProps> = ({ children, state, config, onStart, onEnd }) => {
  const [animate, setAnimate] = useState(false);
  const [style, setStyle] = useState<React.CSSProperties>({});
  const animationRef = useRef<{ timer: NodeJS.Timeout | null }>({ timer: null });
  const mergedConfig = mergeConfig({}, config);

  useEffect(() => {
    if (state === 'exit') {
      setAnimate(true);
      animationRef.current.timer = setTimeout(() => {
        setAnimate(false);
        onEnd?.();
      }, mergedConfig.duration || 500);
    } else {
      setAnimate(true);
      onStart?.();
      animationRef.current.timer = setTimeout(() => {
        onEnd?.();
      }, mergedConfig.duration || 500);
    }

    return () => {
      if (animationRef.current.timer) {
        clearTimeout(animationRef.current.timer);
      }
    };
  }, [state, mergedConfig.duration, onStart, onEnd]);

  useEffect(() => {
    if (state === 'enter') {
      setStyle({ opacity: 0, transform: 'scale(0.8)' });
      const timer = setTimeout(() => {
        setStyle({ opacity: 1, transform: 'scale(1)' });
      }, mergedConfig.delay || 0);
      return () => clearTimeout(timer);
    }

    if (state === 'update') {
      setStyle({ transition: `all ${mergedConfig.duration}ms ${mergedConfig.ease}` });
      return undefined;
    }

    if (state === 'exit') {
      setStyle({ opacity: 1, transform: 'scale(1)' });
      const timer = setTimeout(() => {
        setStyle({ opacity: 0, transform: 'scale(0.8)' });
      }, mergedConfig.delay || 0);
      return () => clearTimeout(timer);
    }

    return undefined;
  }, [state, mergedConfig]);

  return children({ animate, style });
};
