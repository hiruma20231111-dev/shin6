'use client';

import { useEffect, useRef, useState } from 'react';

const DEFAULT_DURATION_MS = 1600;
const VISIBILITY_THRESHOLD = 0.4;

type CountUpProps = {
  end: number;
  suffix?: string;
  /** アニメーション総時間（ms） */
  durationMs?: number;
};

/**
 * スクロール到達時に 0 → end までイージング付きでカウントアップ。
 * 一度発火したら Observer を切断し、士業切替に伴う再マウント時の
 * 重複アニメーションを防ぐ。
 */
export function CountUp({ end, suffix = '', durationMs = DEFAULT_DURATION_MS }: CountUpProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (typeof IntersectionObserver === 'undefined') {
      setCount(end);
      return;
    }

    let rafId = 0;
    let started = false;

    const animate = (startTime: number) => {
      const tick = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / durationMs, 1);
        // easeOutCubic: 終盤を緩やかにし、数字の確定感を出す
        const eased = 1 - Math.pow(1 - progress, 3);
        setCount(Math.round(eased * end));
        if (progress < 1) {
          rafId = requestAnimationFrame(tick);
        }
      };
      rafId = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && !started) {
            started = true;
            animate(performance.now());
            observer.disconnect();
            return;
          }
        }
      },
      { threshold: VISIBILITY_THRESHOLD }
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
      if (rafId !== 0) cancelAnimationFrame(rafId);
    };
  }, [end, durationMs]);

  return (
    <span ref={ref}>
      {count.toLocaleString('ja-JP')}
      {suffix}
    </span>
  );
}
