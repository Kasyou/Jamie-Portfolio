import { useCallback, useRef } from 'react';

export function useMouseTilt(maxDeg = 4, hoverScale = 1.02) {
  const ref = useRef<HTMLDivElement>(null);
  const hovered = useRef(false);

  const onMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      const el = ref.current;
      if (!el) return;
      const rc = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${e.clientX - rc.left}px`);
      el.style.setProperty('--my', `${e.clientY - rc.top}px`);
      const x = (e.clientX - rc.left) / rc.width - 0.5;
      const y = (e.clientY - rc.top) / rc.height - 0.5;
      if (!hovered.current) {
        hovered.current = true;
        el.style.transition = 'transform 200ms cubic-bezier(0.34,1.56,0.64,1)';
      } else {
        el.style.transition = 'transform 100ms ease-out';
      }
      el.style.transform = `perspective(800px) rotateY(${x * maxDeg}deg) rotateX(${-y * maxDeg}deg) translateY(-4px) scale(${hoverScale})`;
      el.style.zIndex = '20';
    },
    [maxDeg, hoverScale],
  );

  const onMouseLeave = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    hovered.current = false;
    el.style.transition = 'transform 600ms cubic-bezier(0.34,1.56,0.64,1)';
    el.style.transform =
      'perspective(800px) rotateY(0deg) rotateX(0deg) translateY(0px) scale(1)';
    el.style.zIndex = '0';
  }, []);

  return { ref, onMouseMove, onMouseLeave };
}
