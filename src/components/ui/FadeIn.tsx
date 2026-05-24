'use client';

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';

const VISIBILITY_THRESHOLD = 0.15;

type FadeInProps = {
  children: ReactNode;
  /** 表示開始までの遅延（ms）。連続要素のずらし表示に使う */
  delay?: number;
  /** 追加クラス */
  className?: string;
  /** 内部要素のタグ */
  as?: 'div' | 'section' | 'li' | 'article';
};

/**
 * スクロール到達時にだけ控えめにフェードインする。
 * 「常時動き続ける装飾アニメ」は使わない方針のため、一度可視化したら
 * Observer を切断し、士業切替時の再マウントでも二重起動しない構成。
 */
export function FadeIn({ children, delay = 0, className = '', as = 'div' }: FadeInProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    // ブラウザがIntersectionObserverを持たない場合はそのまま即可視化する。
    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
            return;
          }
        }
      },
      { threshold: VISIBILITY_THRESHOLD }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const style: CSSProperties = {
    transitionDelay: visible ? `${delay}ms` : '0ms',
  };

  const Tag = as;

  return (
    <Tag
      ref={ref as never}
      style={style}
      className={[
        'transition-all duration-700 ease-out will-change-[opacity,transform]',
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3',
        className,
      ].join(' ')}
    >
      {children}
    </Tag>
  );
}
