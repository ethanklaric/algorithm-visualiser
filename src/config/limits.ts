type Range = Readonly<{ min: number; max: number }>;
type Setting = Range & Readonly<{ default: number }>;

// number of items in an array
export const ARRAY_SIZE: Setting = { min: 10, max: 50, default: 30 };

// value of each item in array
export const ARRAY_VALUE: Range = { min: 1, max: 100 };

// steps between saved states -- lower = faster w/ more memory
export const CHECKPOINT_INTERVAL = 50;

// playback speed in steps/second
export const PLAYBACK_SPEED: Setting = { min: 1, max: 250, default: 100 };
