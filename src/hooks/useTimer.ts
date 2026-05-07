import { useEffect, useRef, useCallback } from 'react';
import { useSharedValue, withTiming, Easing, cancelAnimation } from 'react-native-reanimated';

interface UseTimerOptions {
  duration?: number;
  onTick?: (remaining: number) => void;
  onExpire?: () => void;
}

export function useTimer({ duration = 15, onTick, onExpire }: UseTimerOptions = {}) {
  const progress = useSharedValue(1);
  const remainingRef = useRef(duration);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const activeRef = useRef(false);

  const stop = useCallback(() => {
    activeRef.current = false;
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    cancelAnimation(progress);
  }, [progress]);

  const start = useCallback(() => {
    stop();
    remainingRef.current = duration;
    activeRef.current = true;
    progress.value = 1;

    progress.value = withTiming(0, {
      duration: duration * 1000,
      easing: Easing.linear,
    });

    intervalRef.current = setInterval(() => {
      if (!activeRef.current) return;
      remainingRef.current -= 1;
      onTick?.(remainingRef.current);
      if (remainingRef.current <= 0) {
        stop();
        onExpire?.();
      }
    }, 1000);
  }, [duration, onTick, onExpire, stop, progress]);

  const resume = useCallback(() => {
    if (activeRef.current || remainingRef.current <= 0) return;
    activeRef.current = true;

    progress.value = withTiming(0, {
      duration: remainingRef.current * 1000,
      easing: Easing.linear,
    });

    intervalRef.current = setInterval(() => {
      if (!activeRef.current) return;
      remainingRef.current -= 1;
      onTick?.(remainingRef.current);
      if (remainingRef.current <= 0) {
        stop();
        onExpire?.();
      }
    }, 1000);
  }, [onTick, onExpire, stop, progress]);

  const reset = useCallback(() => {
    stop();
    remainingRef.current = duration;
    progress.value = 1;
  }, [duration, stop, progress]);

  useEffect(() => () => stop(), [stop]);

  return { progress, start, stop, resume, reset };
}
