'use client';

import { useEffect, useRef, useState } from 'react';

type LazyMapFrameProps = {
  title: string;
  src: string;
  className?: string;
};

/** Mounts the Google Maps iframe only when it is about to scroll into view, so its scripts do not compete with the hero. */
export function LazyMapFrame({ title, src, className }: LazyMapFrameProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setShow(true);
          observer.disconnect();
        }
      },
      { rootMargin: '300px' },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={className}>
      {show ? (
        <iframe
          title={title}
          src={src}
          className="size-full border-0"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      ) : null}
    </div>
  );
}
