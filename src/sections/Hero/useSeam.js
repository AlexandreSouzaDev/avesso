import {
  animate,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
} from 'motion/react';
import { useEffect, useRef, useState } from 'react';

const ALL_FRONT = 1;
const MIDDLE = 0.5;

/**
 * Posição da costura que divide a abertura: 1 mostra só a interface, 0 só o avesso.
 * O valor vai direto para a variável CSS --costura, sem renderizar o React a cada quadro.
 */
export default function useSeam() {
  const heroRef = useRef(null);
  const inputRef = useRef(null);
  const introRef = useRef(null);
  const [wasDragged, setWasDragged] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const seam = useMotionValue(ALL_FRONT);

  useMotionValueEvent(seam, 'change', (value) => {
    const percent = Math.round(value * 100);
    heroRef.current.style.setProperty('--costura', value);
    inputRef.current.value = value * 100;
    inputRef.current.setAttribute(
      'aria-valuetext',
      `${percent}% interface, ${100 - percent}% experiência`,
    );
  });

  useEffect(() => {
    if (prefersReducedMotion) {
      seam.set(MIDDLE);
      return undefined;
    }
    introRef.current = animate(seam, MIDDLE, {
      delay: 0.7,
      duration: 1.5,
      ease: [0.65, 0, 0.2, 1],
    });
    return () => introRef.current.stop();
  }, [prefersReducedMotion, seam]);

  function handleDrag(event) {
    introRef.current?.stop();
    setWasDragged(true);
    seam.set(event.target.valueAsNumber / 100);
  }

  return { heroRef, inputRef, handleDrag, wasDragged, initialValue: ALL_FRONT };
}
