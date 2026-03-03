import type { FunctionComponent } from 'react';
import { useEffect, useRef, useState } from 'react';

import type { IAnimationProgressElement } from '../types';
import { AnimationID } from '../types';
import {
  animationKeyframes,
  createAnimationProgressElement,
  createColorsKeyframes,
  playAnimation,
  progressAnimationIds,
} from '../utils';

import styles from './ProgressAnimation.module.css';

export type ProgressShape = 'circle' | 'rectangle';

export interface IProgressAnimationProps {
  duration: number;
  progressOffset: number;
  animate: boolean;
  isPaused?: boolean;
  redSeconds: number;
  yellowSeconds: number;
  shape?: ProgressShape;
}

export const ProgressAnimation: FunctionComponent<IProgressAnimationProps> = ({
  animate,
  duration,
  progressOffset,
  isPaused = false,
  redSeconds,
  yellowSeconds,
  shape = 'circle',
}) => {
  const loaderRef = useRef<HTMLDivElement>(null);
  const [animationElement, setAnimationElement] = useState<IAnimationProgressElement | null>(null);

  useEffect(() => {
    if (!animationElement) return;
    const animationsArray: Animation[] = [];

    if (animate && duration > 1000) {
      const halfDuration = duration / 2;

      const colorAnimationMiddle = createColorsKeyframes(duration, redSeconds, yellowSeconds);
      const option: KeyframeEffectOptions = {
        fill: 'forwards',
        duration,
      };

      for (const animationId of progressAnimationIds) {
        switch (animationId) {
          case AnimationID.RIGHT_HALF_BOX:
          case AnimationID.RIGHT_HALF_CIRCLE: {
            const rightHalfAnimation = playAnimation({
              element: animationElement[animationId],
              keyframes: animationKeyframes[animationId],
              option: {
                ...option,
                duration: halfDuration,
                delay: halfDuration,
              },
              progressOffset,
              isPaused,
            });

            animationsArray.push(rightHalfAnimation);
            break;
          }
          case AnimationID.LEFT_HALF_BOX:
          case AnimationID.LEFT_HALF_CIRCLE: {
            const leftHalfAnimation = playAnimation({
              element: animationElement[animationId],
              keyframes: animationKeyframes[animationId],
              option: {
                ...option,
                duration: halfDuration,
              },
              progressOffset,
              isPaused,
            });

            animationsArray.push(leftHalfAnimation);
            break;
          }
          case AnimationID.COLOR_ANIMATION_MIDDLE_LEFT:
          case AnimationID.COLOR_ANIMATION_MIDDLE_RIGHT:
            animationsArray.push(
              playAnimation({
                element: animationElement[animationId],
                keyframes: colorAnimationMiddle.beforeCircle,
                option,
                progressOffset,
                isPaused,
              })
            );
            break;

          case AnimationID.COLOR_ANIMATION_END_LEFT:
          case AnimationID.COLOR_ANIMATION_END_RIGHT:
            animationsArray.push(
              playAnimation({
                element: animationElement[animationId],
                keyframes: colorAnimationMiddle.afterCircle,
                option,
                progressOffset,
                isPaused,
              })
            );
            break;
          default:
            break;
        }
      }
    }

    return (): void => {
      animationsArray.forEach((animation) => animation.cancel());
    };
  }, [animate, animationElement, duration, progressOffset, redSeconds, yellowSeconds, isPaused]);

  useEffect(() => {
    if (!loaderRef.current) return;
    setAnimationElement(createAnimationProgressElement(loaderRef.current));
  }, []);

  const shapeClass = shape === 'rectangle' ? styles.rectangle : '';
  const progressClass = shape === 'rectangle' ? styles.progress_rectangle : styles.progress_circle;

  return (
    <div className={`${styles.loader} ${shapeClass}`} ref={loaderRef}>
      <div className={styles.leftHalf}>
        <div data-id="leftHalfBox" className={styles.leftHalf__box}>
          <div data-id="leftHalfCircle" className={`${styles.leftHalf__circle} ${progressClass}`}>
            <div data-id="leftHalfCircleMiddle" className={styles.circle_middle}>
              <div data-id="leftHalfCircleEnd" className={styles.circle_end} />
            </div>
          </div>
        </div>
      </div>
      <div className={styles.rightHalf}>
        <div data-id="rightHalfBox" className={styles.rightHalf__box}>
          <div data-id="rightHalfCircle" className={`${styles.rightHalf__circle} ${progressClass}`}>
            <div data-id="rightHalfCircleMiddle" className={styles.circle_middle}>
              <div data-id="rightHalfCircleEnd" className={styles.circle_end} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
