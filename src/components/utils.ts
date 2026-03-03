import type {
  IAnimationCounterElement,
  IAnimationLinearElements,
  IAnimationProgressElement,
  ICreateColorsKeyframesReturn,
  ILinersColorKeyframesReturn,
  IPlayAnimationParam,
} from './types';
import { AnimationID, AnimationLinerIds, LinearColorsName } from './types';

export const MAX_FIXED_OFFSET = 0.9999;
export const MIN_FIXED_OFFSET = 0.0001;
const DEFAULT_STEP = 1.4; // Default Y-axis offset step
const DEFAULT_CHANGE_INTERVAL = 2000; // Default change interval (in ms)

export const animationKeyframes = {
  [AnimationID.LEFT_HALF_BOX]: [
    { transform: 'rotate3d(0, 0, 1, 0)', offset: 0 },
    { transform: 'rotate3d(0, 0, 1, -180deg)', offset: 1 },
  ],
  [AnimationID.LEFT_HALF_CIRCLE]: [
    { transform: 'rotate3d(0, 0, 1, 0)', offset: 0 },
    { transform: 'rotate3d(0, 0, 1, 180deg)', offset: 1 },
  ],
  [AnimationID.RIGHT_HALF_BOX]: [
    { transform: 'rotate3d(0, 0, 1, 0)', offset: 0 },
    { transform: 'rotate3d(0, 0, 1, -180deg)', offset: 1 },
  ],
  [AnimationID.RIGHT_HALF_CIRCLE]: [
    { transform: 'rotate3d(0, 0, 1, 0)', offset: 0 },
    { transform: 'rotate3d(0, 0, 1, 180deg)', offset: 1 },
  ],
};

export const progressAnimationIds = [
  AnimationID.LEFT_HALF_BOX,
  AnimationID.LEFT_HALF_CIRCLE,
  AnimationID.RIGHT_HALF_BOX,
  AnimationID.RIGHT_HALF_CIRCLE,
  AnimationID.COLOR_ANIMATION_MIDDLE_LEFT,
  AnimationID.COLOR_ANIMATION_END_LEFT,
  AnimationID.COLOR_ANIMATION_MIDDLE_RIGHT,
  AnimationID.COLOR_ANIMATION_END_RIGHT,
];

export const counterAnimationIds = [
  AnimationID.EVEN,
  AnimationID.ODD,
  AnimationID.EVEN_NUMBER,
  AnimationID.ODD_NUMBER,
  AnimationID.LAST_NUMBER_SCALE,
];

export const linearTimerAnimationIds = [
  AnimationLinerIds.LEFT_PROGRESS,
  AnimationLinerIds.RIGHT_PROGRESS,
  AnimationLinerIds.LEFT_START,
  AnimationLinerIds.RIGHT_START,
  AnimationLinerIds.LEFT_MIDDLE,
  AnimationLinerIds.RIGHT_MIDDLE,
  AnimationLinerIds.LEFT_END,
  AnimationLinerIds.RIGHT_END,
  AnimationLinerIds.TIMER_COLOR_START,
  AnimationLinerIds.TIMER_COLOR_MIDDLE,
  AnimationLinerIds.TIMER_COLOR_END,
  AnimationLinerIds.SHADOW,
];

export const createAnimationProgressElement = (element: HTMLDivElement): IAnimationProgressElement | null => {
  const leftHalfCircle = element.querySelector('div[data-id="leftHalfCircle"]');
  const rightHalfCircle = element.querySelector('div[data-id="rightHalfCircle"]');
  const leftHalfBox = element.querySelector('div[data-id="leftHalfBox"]');
  const rightHalfBox = element.querySelector('div[data-id="rightHalfBox"]');
  const colorAnimationMiddleLeft = element.querySelector('div[data-id="leftHalfCircleMiddle"]');
  const colorAnimationEndLeft = element.querySelector('div[data-id="leftHalfCircleEnd"]');
  const colorAnimationMiddleRight = element.querySelector('div[data-id="rightHalfCircleMiddle"]');
  const colorAnimationEndRight = element.querySelector('div[data-id="rightHalfCircleEnd"]');

  if (!leftHalfCircle || !rightHalfCircle || !leftHalfBox || !rightHalfBox) return null;

  return {
    [AnimationID.RIGHT_HALF_BOX]: rightHalfBox as HTMLElement,
    [AnimationID.RIGHT_HALF_CIRCLE]: rightHalfCircle as HTMLElement,
    [AnimationID.LEFT_HALF_BOX]: leftHalfBox as HTMLElement,
    [AnimationID.LEFT_HALF_CIRCLE]: leftHalfCircle as HTMLElement,
    [AnimationID.COLOR_ANIMATION_MIDDLE_LEFT]: colorAnimationMiddleLeft as HTMLElement,
    [AnimationID.COLOR_ANIMATION_END_LEFT]: colorAnimationEndLeft as HTMLElement,
    [AnimationID.COLOR_ANIMATION_MIDDLE_RIGHT]: colorAnimationMiddleRight as HTMLElement,
    [AnimationID.COLOR_ANIMATION_END_RIGHT]: colorAnimationEndRight as HTMLElement,
  };
};

export const createAnimationLinersElement = (element: HTMLDivElement): IAnimationLinearElements | null => {
  const leftProgress = element.querySelector(`div[data-id="${AnimationLinerIds.LEFT_PROGRESS}"`);
  const rightProgress = element.querySelector(`div[data-id="${AnimationLinerIds.RIGHT_PROGRESS}"`);
  const leftStart = element.querySelector(`div[data-id="${AnimationLinerIds.LEFT_START}"`);
  const leftMiddle = element.querySelector(`div[data-id="${AnimationLinerIds.LEFT_MIDDLE}"`);
  const leftEnd = element.querySelector(`div[data-id="${AnimationLinerIds.LEFT_END}"`);
  const rightStart = element.querySelector(`div[data-id="${AnimationLinerIds.RIGHT_START}"`);
  const rightMiddle = element.querySelector(`div[data-id="${AnimationLinerIds.RIGHT_MIDDLE}"`);
  const rightEnd = element.querySelector(`div[data-id="${AnimationLinerIds.RIGHT_END}"`);
  const timerColorStart = element.querySelector(`div[data-id="${AnimationLinerIds.TIMER_COLOR_START}"`);
  const timerColorMiddle = element.querySelector(`div[data-id="${AnimationLinerIds.TIMER_COLOR_MIDDLE}"`);
  const timerColorEnd = element.querySelector(`div[data-id="${AnimationLinerIds.TIMER_COLOR_END}"`);
  const shadow = element.querySelector(`div[data-id="${AnimationLinerIds.SHADOW}"`);

  if (
    !leftProgress ||
    !rightProgress ||
    !leftStart ||
    !leftMiddle ||
    !leftEnd ||
    !rightStart ||
    !rightMiddle ||
    !rightEnd ||
    !timerColorStart ||
    !timerColorMiddle ||
    !timerColorEnd ||
    !shadow
  ) {
    return null;
  }

  return {
    [AnimationLinerIds.LEFT_PROGRESS]: leftProgress as HTMLElement,
    [AnimationLinerIds.RIGHT_PROGRESS]: rightProgress as HTMLElement,
    [AnimationLinerIds.LEFT_START]: leftStart as HTMLElement,
    [AnimationLinerIds.LEFT_MIDDLE]: leftMiddle as HTMLElement,
    [AnimationLinerIds.LEFT_END]: leftEnd as HTMLElement,
    [AnimationLinerIds.RIGHT_START]: rightStart as HTMLElement,
    [AnimationLinerIds.RIGHT_MIDDLE]: rightMiddle as HTMLElement,
    [AnimationLinerIds.RIGHT_END]: rightEnd as HTMLElement,
    [AnimationLinerIds.TIMER_COLOR_START]: timerColorStart as HTMLElement,
    [AnimationLinerIds.TIMER_COLOR_MIDDLE]: timerColorMiddle as HTMLElement,
    [AnimationLinerIds.TIMER_COLOR_END]: timerColorEnd as HTMLElement,
    [AnimationLinerIds.SHADOW]: shadow as HTMLElement,
  };
};

const previewMap = new WeakMap<Animation, { raf: number | null; saved: number }>();

function startPausedPreview(a: Animation, windowMS: number): void {
  const dur = Number((a.effect as KeyframeEffect)?.getComputedTiming().endTime) || 0;
  const span = Math.max(0, Math.min(windowMS, dur));
  const saved = (a.currentTime as number) || 0;
  const start = performance.now();

  const state = { raf: 0, saved };
  previewMap.set(a, state);

  const tick = (): void => {
    const now = performance.now();
    const local = (now - start) % span;
    try {
      a.currentTime = local;
    } catch (e) {
      console.error(e);
    }
    state.raf = requestAnimationFrame(tick);
  };
  state.raf = requestAnimationFrame(tick);
}

function stopPausedPreview(a: Animation, restore = true): void {
  const st = previewMap.get(a);
  if (!st) return;
  if (st.raf != null) cancelAnimationFrame(st.raf);
  if (restore) {
    try {
      a.currentTime = st.saved;
    } catch (e) {
      console.error(e);
    }
  }
  previewMap.delete(a);
}

export const playAnimation = (
  param: IPlayAnimationParam & { loopIfPaused?: boolean; loopWindowMS?: number }
): Animation => {
  const { element, keyframes, option, progressOffset, isPaused, loopIfPaused = false, loopWindowMS = 1000 } = param;
  const keyframeEffect = new KeyframeEffect(element, keyframes, option);
  const animation = new Animation(keyframeEffect, document.timeline);

  const originalPause = animation.pause.bind(animation);
  const originalPlay = animation.play.bind(animation);

  animation.pause = (): void => {
    if (loopIfPaused) startPausedPreview(animation, loopWindowMS);
    return originalPause();
  };
  animation.play = (): void => {
    stopPausedPreview(animation, true);
    return originalPlay();
  };

  const endTime =
    (keyframeEffect.getComputedTiming?.().endTime as number | undefined) ?? (Number(option?.duration) || 0);
  const clampedOffset = Math.max(0, Math.min(endTime, progressOffset ?? 0));
  animation.pause();
  void animation.ready.then(() => {
    try {
      animation.currentTime = clampedOffset;
    } catch (e) {
      console.error(e);
    }
  });

  animation.startTime = document.timeline.currentTime;

  if (isPaused) {
    animation.pause();
  } else {
    animation.play();
  }

  return animation;
};

// Helper function to calculate offsets with fixed precision
export const fixedOffset = (offset: number): number => {
  const roundedOffset = Math.round(offset * 10000) / 10000;
  return Math.min(MAX_FIXED_OFFSET, Math.max(0.0001, roundedOffset));
};

export const createKeyframes = (
  duration: number,
  threshold: number,
  startOffset: number,
  oneMsOffset: number
): Keyframe[] => {
  if (duration < threshold) {
    return [
      { opacity: 1, offset: 0 },
      { opacity: 1, offset: 1 },
    ];
  }
  return [
    { opacity: 0, offset: 0 },
    { opacity: 0, offset: fixedOffset(startOffset) },
    { opacity: 1, offset: fixedOffset(startOffset + oneMsOffset * 500) },
    { opacity: 1, offset: 1 },
  ];
};

export const combineOption = (
  option: KeyframeEffectOptions,
  additionalOptions: Partial<KeyframeEffectOptions> = {}
): KeyframeEffectOptions => {
  return {
    ...option,
    ...additionalOptions,
  };
};

export const createColorsKeyframes = (
  duration: number,
  redSeconds: number,
  yellowSeconds: number
): ICreateColorsKeyframesReturn => {
  const oneMsOffset = 1 / duration;

  const yellowTimeMs = 1000 * yellowSeconds + 500;
  const redTimeMs = 1000 * redSeconds + 500;

  const startMiddleTime = 1 - oneMsOffset * yellowTimeMs;
  const startEndTime = 1 - oneMsOffset * redTimeMs;

  const result: ICreateColorsKeyframesReturn = {
    beforeCircle: createKeyframes(duration, yellowTimeMs, startMiddleTime, oneMsOffset),
    afterCircle: createKeyframes(duration, redTimeMs, startEndTime, oneMsOffset),
  };

  return result;
};

export const createLinerShadowKeyframes = (duration: number): Keyframe[] => {
  const opacityTime = 1 - (1 / duration) * 1000 * 4;

  return [
    { transform: 'scale(1)', opacity: 1, offset: 0 },
    { opacity: 1, offset: fixedOffset(opacityTime), easing: 'ease-out' },
    { transform: 'scale(0)', opacity: 0, offset: 1 },
  ];
};

interface ICreateKeyframesForColor {
  duration: number;
  type: LinearColorsName;
  oneMsOffset: number;
  yellowSeconds: number;
  redSeconds: number;
}

export const createKeyframesForColor = ({
  duration,
  type,
  oneMsOffset,
  yellowSeconds,
  redSeconds,
}: ICreateKeyframesForColor): Keyframe[] => {
  const yellowTimeMs = 1000 * yellowSeconds + 500;
  const redTimeMs = 1000 * redSeconds + 500;

  const startMiddleTime = 1 - oneMsOffset * yellowTimeMs;
  const startEndTime = 1 - oneMsOffset * redTimeMs;

  const frameDelay = oneMsOffset * 500;

  if (type === LinearColorsName.START) {
    if (duration < yellowTimeMs) {
      return [
        { opacity: 1, offset: 0 },
        { opacity: 1, offset: 1 },
      ];
    }
    return [
      { opacity: 1, offset: 0 },
      { opacity: 1, offset: fixedOffset(startMiddleTime), easing: 'ease-in' },
      { opacity: 0, offset: fixedOffset(startMiddleTime + frameDelay) },
      { opacity: 0, offset: 1 },
    ];
  }

  if (type === LinearColorsName.MIDDLE) {
    if (duration < redTimeMs) {
      return [
        { opacity: 1, offset: 0 },
        { opacity: 1, offset: 1 },
      ];
    }
    if (duration < yellowTimeMs) {
      return [
        { opacity: 1, offset: 0 },
        { opacity: 1, offset: fixedOffset(startMiddleTime), easing: 'ease-in' },
        { opacity: 0, offset: fixedOffset(startMiddleTime + frameDelay) },
        { opacity: 0, offset: 1 },
      ];
    }

    return [
      { opacity: 0, offset: 0 },
      { opacity: 0, offset: fixedOffset(startMiddleTime), easing: 'ease-out' },
      { opacity: 1, offset: fixedOffset(startMiddleTime + frameDelay) },
      { opacity: 1, offset: fixedOffset(startEndTime), easing: 'ease-in' },
      { opacity: 0, offset: fixedOffset(startEndTime + frameDelay) },
      { opacity: 0, offset: 1 },
    ];
  }

  if (type === LinearColorsName.END) {
    return [
      { opacity: 0, offset: 0 },
      { opacity: 0, offset: fixedOffset(startEndTime), easing: 'ease-out' },
      { opacity: 1, offset: fixedOffset(startEndTime + frameDelay) },
      { opacity: 1, offset: 1 },
    ];
  }

  return [];
};

export const createLinersColorKeyframes = (
  duration: number,
  redSeconds: number,
  yellowSeconds: number
): ILinersColorKeyframesReturn => {
  const oneMsOffset = 1 / duration;

  const result: ILinersColorKeyframesReturn = {
    start: createKeyframesForColor({
      type: LinearColorsName.START,
      duration,
      oneMsOffset,
      redSeconds,
      yellowSeconds,
    }),
    middle: createKeyframesForColor({
      duration,
      type: LinearColorsName.MIDDLE,
      oneMsOffset,
      redSeconds,
      yellowSeconds,
    }),
    end: createKeyframesForColor({ duration, type: LinearColorsName.END, oneMsOffset, redSeconds, yellowSeconds }),
  };

  return result;
};

export const createLinersProgressKeyframes = (): Keyframe[] => {
  return [
    { transform: `scaleX(1)`, offset: 0 },
    { transform: `scaleX(0)`, offset: 1 },
  ];
};

export const createDefaultAnimations = (animationIds: string[]): Animation[] => {
  const animations: Animation[] = [];

  for (const id of animationIds) {
    const animation = new Animation();
    animation.id = id;
    animation.timeline = document.timeline;

    animations.push(animation);
  }

  return animations;
};

export const createAnimationCounterElement = (element: HTMLDivElement): IAnimationCounterElement | null => {
  const starter = element.querySelector(`div[data-id="${AnimationID.EVEN}"`);
  const additional = element.querySelector(`div[data-id="${AnimationID.ODD}"`);
  const starterNumber = element.querySelector(`div[data-id="${AnimationID.EVEN_NUMBER}"`);
  const additionalNumber = element.querySelector(`div[data-id="${AnimationID.ODD_NUMBER}"`);
  const lastNumberScale = element;

  if (!starter || !additional || !starterNumber || !additionalNumber || !lastNumberScale) return null;

  return {
    [AnimationID.EVEN]: starter as HTMLElement,
    [AnimationID.ODD]: additional as HTMLElement,
    [AnimationID.EVEN_NUMBER]: starterNumber as HTMLElement,
    [AnimationID.ODD_NUMBER]: additionalNumber as HTMLElement,
    [AnimationID.LAST_NUMBER_SCALE]: lastNumberScale as HTMLElement,
  };
};

// Generate the base keyframes
const generateBaseKeyframes = (isEven: boolean, ms150offset: number): Keyframe[] => {
  return [
    {
      transform: isEven ? 'translateY(-30%) scale(0.6)' : 'translateY(30%) scale(0.6)',
      opacity: 0.6,
      offset: 1,
      easing: 'ease-in-out',
    },
    {
      transform: isEven ? 'translateY(-70%) scale(0.25)' : 'translateY(0) scale(1)',
      opacity: isEven ? 0 : 1,
      offset: 1 - ms150offset,
      easing: 'ease-in-out',
    },
  ];
};

const getTransformStart = (iterationEven: boolean, isEven: boolean): string => {
  if (iterationEven) {
    return isEven ? 'translateY(0) scale(1)' : 'translateY(70%) scale(0.25)';
  } else {
    return isEven ? 'translateY(70%) scale(0.25)' : 'translateY(0) scale(1)';
  }
};

const getTransformEnd = (iterationEven: boolean, isEven: boolean): string => {
  if (iterationEven) {
    return isEven ? 'translateY(-70%) scale(0.25)' : 'translateY(0) scale(1)';
  } else {
    return isEven ? 'translateY(0) scale(1)' : 'translateY(-70%) scale(0.25)';
  }
};

const getOpacityStart = (iterationEven: boolean, isEven: boolean): 0 | 1 => {
  if (iterationEven) {
    return isEven ? 1 : 0;
  } else {
    return isEven ? 0 : 1;
  }
};

const getOpacityEnd = (iterationEven: boolean, isEven: boolean): 0 | 1 => {
  if (iterationEven) {
    return isEven ? 0 : 1;
  } else {
    return isEven ? 1 : 0;
  }
};

const getTransformAndOpacity = (
  iterationEven: boolean,
  isEven: boolean
): { transformStart: string; transformEnd: string; opacityStart: 0 | 1; opacityEnd: 0 | 1 } => {
  const transformStart = getTransformStart(iterationEven, isEven);
  const transformEnd = getTransformEnd(iterationEven, isEven);
  const opacityStart = getOpacityStart(iterationEven, isEven);
  const opacityEnd = getOpacityEnd(iterationEven, isEven);

  return {
    transformStart,
    transformEnd,
    opacityStart,
    opacityEnd,
  };
};

const createIterationKeyKeyframes = (
  transformStart: string,
  transformEnd: string,
  opacityStart: 0 | 1,
  opacityEnd: 0 | 1,
  offsetStart: number,
  offsetEnd: number
): Keyframe[] => {
  if (offsetStart > 0) {
    return [
      {
        transform: transformStart,
        opacity: opacityStart,
        offset: offsetEnd,
        easing: 'step-start',
      },
      {
        transform: transformEnd,
        opacity: opacityEnd,
        offset: offsetStart,
        easing: 'ease-in-out',
      },
    ];
  } else {
    return [
      {
        transform: transformStart,
        opacity: opacityStart,
        offset: 0,
        easing: 'step-start',
      },
    ];
  }
};

const generateIterationKeyframes = (
  iteration: number,
  isEven: boolean,
  oneSecondOffset: number,
  ms150offset: number
): Keyframe[] => {
  const currentOffset = oneSecondOffset * iteration;
  const offsetStart = fixedOffset(1 - (currentOffset + ms150offset));
  const offsetEnd = fixedOffset(1 - (currentOffset - ms150offset));
  const iterationEven = iteration % 2 === 0;

  const { transformStart, transformEnd, opacityStart, opacityEnd } = getTransformAndOpacity(iterationEven, isEven);

  return createIterationKeyKeyframes(transformStart, transformEnd, opacityStart, opacityEnd, offsetStart, offsetEnd);
};

export const createCounterKeyframes = (duration: number, isEven: boolean = false): Keyframe[] => {
  const oneMsInOffset = 1 / duration;
  const ms150offset = oneMsInOffset * 150;
  const oneSecondOffset = oneMsInOffset * 1000;
  const totalIterations = Math.ceil(duration / 1000);

  // Combine base and iteration keyframes
  const keyframes = generateBaseKeyframes(isEven, ms150offset);

  for (let i = 1; i <= totalIterations; i++) {
    keyframes.push(...generateIterationKeyframes(i, isEven, oneSecondOffset, ms150offset));
  }

  return keyframes.reverse();
};

/**
 * Generate keyframes for number animation.
 *
 * @param duration - Duration of the animation in milliseconds.
 * @param isEven - Whether to use even-ending buffer.
 * @param step - Y-axis offset step.
 * @param changeInterval - Time interval for keyframe changes in milliseconds.
 * @returns An array of Keyframe objects for animation.
 */
export const generateNumberKeyframes = (
  duration: number,
  isEven: boolean = false,
  step: number = DEFAULT_STEP,
  changeInterval: number = DEFAULT_CHANGE_INTERVAL
): Keyframe[] => {
  if (duration < 1000) {
    throw new Error('Duration must be greater than 1000');
  }

  const endBuffer = isEven ? 500 : 1500; // Buffer time for animation to end
  const endOffset = 1 - endBuffer / duration; // Final displacement
  const totalIterations = Math.ceil(Math.ceil(duration / 1000) / 2); // Iterations for even/odd numbers

  const keyframes: Keyframe[] = [
    {
      transform: `translateY(0em)`,
      offset: 1,
      easing: 'step-start',
    },
  ];
  let currentOffset = endOffset; // Initial offset
  let currentTransform = step; // Initial Y offset

  for (let i = 0; i <= totalIterations; i++) {
    const translateY = `translateY(-${currentTransform}em)`;
    const offset = fixedOffset(currentOffset);

    if (offset > MIN_FIXED_OFFSET) {
      keyframes.push({
        transform: translateY,
        offset,
        easing: 'step-start',
      });

      currentOffset -= changeInterval / duration;
      currentTransform += step;
    } else {
      keyframes.push({
        transform: translateY,
        offset: 0,
        easing: 'step-start',
      });
      break;
    }
  }

  keyframes.reverse();
  return keyframes; // Return keyframes in the correct order
};

const generateScaleKeyframes = (i: number, ms150offset: number, offset500: number, offset1000: number): Keyframe[] => {
  const currentOffset = fixedOffset(1 - (offset500 + offset1000 * i));
  const startOffset = fixedOffset(currentOffset - ms150offset);
  const endOffset = fixedOffset(currentOffset + ms150offset);

  return [
    {
      transform: 'scale(1)',
      offset: endOffset,
      easing: 'step-start',
    },
    {
      transform: 'scale(1.25)',
      offset: currentOffset,
      easing: 'cubic-bezier(0.5,0,0.5,1)',
    },
    {
      transform: 'scale(1)',
      offset: startOffset,
      easing: 'cubic-bezier(0.5,0,0.5,1)',
    },
  ];
};

export const generateLastNSecondsScaleKeyframes = (duration: number, nSeconds: number): Keyframe[] => {
  const oneMsInOffset = 1 / duration;

  if (nSeconds >= duration / 1000) {
    return [];
  }

  const ms150offset = oneMsInOffset * 150;
  const offset500 = oneMsInOffset * 500;
  const offset1000 = oneMsInOffset * 1000;

  const keyframes: Keyframe[] = [
    {
      transform: 'scale(1)',
      offset: 1,
    },
  ];

  for (let i = 0; i < nSeconds; i++) {
    keyframes.push(...generateScaleKeyframes(i, ms150offset, offset500, offset1000));
  }

  keyframes.push({
    transform: 'scale(1)',
    offset: 0,
    easing: 'step-start',
  });

  return keyframes.reverse();
};
