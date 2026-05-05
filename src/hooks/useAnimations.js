import { useState, useEffect, useRef } from 'react';
import { useInView } from 'motion/react';

export function useScrollY() {
  const [scrollY, setScrollY] = useState(0);
  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  return scrollY;
}

export function useCountUp(target, duration = 2000) {
  const [count, setCount] = useState(0);
  const controls = useRef(null);
  const elementRef = useRef(null);
  const isInView = useInView(elementRef, { once: true, margin: "-100px" });

  useEffect(() => {
    if (isInView) {
      const startTime = performance.now();
      const step = (currentTime) => {
        const progress = Math.min((currentTime - startTime) / duration, 1);
        const nextValue = Math.floor(progress * target);
        setCount(nextValue);
        if (progress < 1) {
          controls.current = requestAnimationFrame(step);
        }
      };
      controls.current = requestAnimationFrame(step);
    }
    return () => {
      if (controls.current) cancelAnimationFrame(controls.current);
    };
  }, [isInView, target, duration]);

  return { count, elementRef };
}
