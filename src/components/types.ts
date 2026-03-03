export enum RoundTimerSize {
  EXTRA_SMALL = 'extraSmall',
  SMALL = 'small',
  REGULAR = 'regular',
  LARGE = 'large',
  DEFAULT = 'default',
}

export enum AnimationID {
  EVEN = 'evenAnimation',
  ODD = 'oddAnimation',
  EVEN_NUMBER = 'evenNumberAnimation',
  ODD_NUMBER = 'oddNumberAnimation',
  LAST_NUMBER_SCALE = 'last3secondsScaleAnimation',
  LEFT_HALF_BOX = 'leftHalfBox',
  LEFT_HALF_CIRCLE = 'leftHalfCircle',
  RIGHT_HALF_BOX = 'rightHalfBox',
  RIGHT_HALF_CIRCLE = 'rightHalfCircle',
  COLOR_ANIMATION_MIDDLE_LEFT = 'colorAnimationMiddleLeft',
  COLOR_ANIMATION_END_LEFT = 'colorAnimationEndLeft',
  COLOR_ANIMATION_MIDDLE_RIGHT = 'colorAnimationMiddleRight',
  COLOR_ANIMATION_END_RIGHT = 'colorAnimationEndRight',
}

export interface IAnimationProgressElement {
  [AnimationID.RIGHT_HALF_BOX]: HTMLElement;
  [AnimationID.RIGHT_HALF_CIRCLE]: HTMLElement;
  [AnimationID.LEFT_HALF_BOX]: HTMLElement;
  [AnimationID.LEFT_HALF_CIRCLE]: HTMLElement;
  [AnimationID.COLOR_ANIMATION_MIDDLE_LEFT]: HTMLElement;
  [AnimationID.COLOR_ANIMATION_END_LEFT]: HTMLElement;
  [AnimationID.COLOR_ANIMATION_MIDDLE_RIGHT]: HTMLElement;
  [AnimationID.COLOR_ANIMATION_END_RIGHT]: HTMLElement;
}

export interface IAnimationCounterElement {
  [AnimationID.EVEN]: HTMLElement;
  [AnimationID.ODD]: HTMLElement;
  [AnimationID.EVEN_NUMBER]: HTMLElement;
  [AnimationID.ODD_NUMBER]: HTMLElement;
  [AnimationID.LAST_NUMBER_SCALE]: HTMLElement;
}

export interface ICreateColorsKeyframesReturn {
  beforeCircle: Keyframe[];
  afterCircle: Keyframe[];
}

export interface IPlayAnimationParam {
  element: HTMLElement;
  keyframes: Keyframe[];
  option: KeyframeEffectOptions;
  progressOffset: number;
  isPaused: boolean;
}

export enum LinearTimerSize {
  SMALL = 'small',
  REGULAR = 'regular',
  LARGE = 'large',
}

export enum AnimationLinerIds {
  LEFT_PROGRESS = 'leftProgress',
  RIGHT_PROGRESS = 'rightProgress',
  LEFT_START = 'leftStart',
  RIGHT_START = 'rightStart',
  LEFT_MIDDLE = 'leftMiddle',
  RIGHT_MIDDLE = 'rightMiddle',
  LEFT_END = 'leftEnd',
  RIGHT_END = 'rightEnd',
  TIMER_COLOR_START = 'timerColorStart',
  TIMER_COLOR_MIDDLE = 'timerColorMiddle',
  TIMER_COLOR_END = 'timerColorEnd',
  SHADOW = 'shadow',
}

export interface IAnimationLinearElements {
  [AnimationLinerIds.LEFT_PROGRESS]: HTMLElement;
  [AnimationLinerIds.RIGHT_PROGRESS]: HTMLElement;
  [AnimationLinerIds.LEFT_START]: HTMLElement;
  [AnimationLinerIds.RIGHT_START]: HTMLElement;
  [AnimationLinerIds.LEFT_MIDDLE]: HTMLElement;
  [AnimationLinerIds.RIGHT_MIDDLE]: HTMLElement;
  [AnimationLinerIds.LEFT_END]: HTMLElement;
  [AnimationLinerIds.RIGHT_END]: HTMLElement;
  [AnimationLinerIds.TIMER_COLOR_START]: HTMLElement;
  [AnimationLinerIds.TIMER_COLOR_MIDDLE]: HTMLElement;
  [AnimationLinerIds.TIMER_COLOR_END]: HTMLElement;
  [AnimationLinerIds.SHADOW]: HTMLElement;
}

export enum LinearColorsName {
  START = 'start',
  MIDDLE = 'middle',
  END = 'end',
}

export interface ILinersColorKeyframesReturn {
  start: Keyframe[];
  middle: Keyframe[];
  end: Keyframe[];
}
