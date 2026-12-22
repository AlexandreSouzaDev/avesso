import { useEffect, useState } from 'react';

/** Acompanha a largura e a altura do elemento apontado pela ref. */
export default function useElementSize(ref) {
  const [size, setSize] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const element = ref.current;
    const observer = new ResizeObserver(() => {
      setSize({ width: element.offsetWidth, height: element.offsetHeight });
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, [ref]);

  return size;
}
