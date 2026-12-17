import { useEffect, useRef, useState } from 'react';
import {
  ALL_FRAMES,
  SCENE_FRAME_COUNT,
  TOTAL_FRAME_COUNT,
  getPlaybackFrameIndices,
} from '../data/frames';

export interface FramePreloaderState {
  readonly framesRef: React.RefObject<Array<HTMLImageElement | null>>;
  readonly activeIndices: ReadonlyArray<number>;
  readonly scene1Progress: number;
  readonly isScene1Ready: boolean;
  readonly hasAnyLoadedFrame: boolean;
}

const CONCURRENT_SCENE1_LIMIT = 8;
const CONCURRENT_BACKGROUND_LIMIT = 6;

export function useFramePreloader(prefersReducedMotion: boolean): FramePreloaderState {
  const [isMobile, setIsMobile] = useState<boolean>(() => {
    if (typeof window === 'undefined') {
      return false;
    }
    return window.innerWidth < 768;
  });

  const [scene1Progress, setScene1Progress] = useState<number>(prefersReducedMotion ? 1 : 0);
  const [isScene1Ready, setIsScene1Ready] = useState<boolean>(prefersReducedMotion);
  const [hasAnyLoadedFrame, setHasAnyLoadedFrame] = useState<boolean>(false);

  const framesRef = useRef<Array<HTMLImageElement | null>>(
    Array.from({ length: TOTAL_FRAME_COUNT }, () => null),
  );

  useEffect(() => {
    const handleResize = (): void => {
      setIsMobile(window.innerWidth < 768);
    };
    window.addEventListener('resize', handleResize, { passive: true });
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const activeIndices = getPlaybackFrameIndices(isMobile);

  useEffect(() => {
    if (prefersReducedMotion) {
      setScene1Progress(1);
      setIsScene1Ready(true);
      return;
    }

    let cancelled = false;
    const indicesToLoad = getPlaybackFrameIndices(isMobile);
    const scene1Indices = indicesToLoad.filter((idx) => idx < SCENE_FRAME_COUNT);
    const backgroundIndices = indicesToLoad.filter((idx) => idx >= SCENE_FRAME_COUNT);

    let scene1Settled = 0;
    const scene1Total = scene1Indices.length;

    const loadSingleFrame = (globalIndex: number): Promise<void> => {
      return new Promise((resolve) => {
        const existing = framesRef.current[globalIndex];
        if (existing && existing.complete && existing.naturalWidth > 0) {
          resolve();
          return;
        }

        const descriptor = ALL_FRAMES[globalIndex];
        if (!descriptor) {
          resolve();
          return;
        }

        const img = new Image();
        img.decoding = 'async';

        const cleanup = (): void => {
          img.onload = null;
          img.onerror = null;
        };

        img.onload = (): void => {
          cleanup();
          if (!cancelled && img.naturalWidth > 0) {
            framesRef.current[globalIndex] = img;
            setHasAnyLoadedFrame(true);
          }
          resolve();
        };

        img.onerror = (): void => {
          cleanup();
          resolve();
        };

        img.src = descriptor.url;
      });
    };

    const runQueue = async (
      queue: ReadonlyArray<number>,
      concurrency: number,
      onItemSettled?: () => void,
    ): Promise<void> => {
      let cursor = 0;
      const worker = async (): Promise<void> => {
        while (!cancelled && cursor < queue.length) {
          const currentIndex = queue[cursor];
          cursor += 1;
          await loadSingleFrame(currentIndex);
          if (!cancelled && onItemSettled) {
            onItemSettled();
          }
        }
      };

      const workerCount = Math.min(concurrency, queue.length);
      const workers = Array.from({ length: workerCount }, () => worker());
      await Promise.all(workers);
    };

    const preloadSequence = async (): Promise<void> => {
      if (scene1Total === 0) {
        setScene1Progress(1);
        setIsScene1Ready(true);
      } else {
        await runQueue(scene1Indices, CONCURRENT_SCENE1_LIMIT, () => {
          scene1Settled += 1;
          setScene1Progress(Math.min(1, scene1Settled / scene1Total));
        });
      }

      if (cancelled) {
        return;
      }

      setScene1Progress(1);
      setIsScene1Ready(true);

      if (backgroundIndices.length > 0) {
        await runQueue(backgroundIndices, CONCURRENT_BACKGROUND_LIMIT);
      }
    };

    void preloadSequence();

    return () => {
      cancelled = true;
    };
  }, [isMobile, prefersReducedMotion]);

  return {
    framesRef,
    activeIndices,
    scene1Progress,
    isScene1Ready,
    hasAnyLoadedFrame,
  };
}
