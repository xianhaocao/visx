import React, { useEffect, useState } from 'react';
import type { TransitionProps, TransitionData, AnimationState } from './types';
import { Animation } from './Animation';

export const AnimatedComponent = <Datum,>({
  data,
  enter,
  update,
  exit,
  animationConfig,
  onStart,
  onEnd,
  children,
}: TransitionProps<Datum> & { children: (d: TransitionData<Datum>, style: React.CSSProperties) => React.ReactNode }) => {
  const [prevData, setPrevData] = useState<Datum[]>([]);
  const [currentData, setCurrentData] = useState<Datum[]>([]);

  useEffect(() => {
    setPrevData(currentData);
    setCurrentData(data);
  }, [data]);

  const getTransitionState = (d: Datum, index: number): AnimationState => {
    const isEnter = !prevData.includes(d) && currentData.includes(d);
    const isExit = prevData.includes(d) && !currentData.includes(d);

    if (isEnter) return 'enter';
    if (isExit) return 'exit';
    return 'update';
  };

  return (
    <>
      {currentData.map((d, i) => {
        const state = getTransitionState(d, i);
        const transitionData = { data: d, index: i, state };

        return (
          <Animation
            key={d as any}
            state={state}
            config={animationConfig}
            onStart={() => onStart?.(d, i)}
            onEnd={() => onEnd?.(d, i)}
          >
            {({ animate, style }) => {
              const customStyle = state === 'enter' ? enter?.(transitionData, i) : state === 'exit' ? exit?.(transitionData, i) : update?.(transitionData, i);
              return children(transitionData, { ...style, ...customStyle });
            }}
          </Animation>
        );
      })}
    </>
  );
};
