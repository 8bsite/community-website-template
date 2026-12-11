'use client';

import { useEffect, useRef, useState, type ComponentProps } from 'react';

/** A <section> marked data-paused while it is off screen: its CSS pauses the looping animations then. */
export default function PausableSection(props: ComponentProps<'section'>) {
  const ref = useRef<HTMLElement>(null);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => { if (entry) setPaused(!entry.isIntersecting); });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return <section ref={ref} {...props} data-paused={paused ? '' : undefined} />;
}
