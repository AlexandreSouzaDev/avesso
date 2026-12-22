import { useInView } from 'motion/react';
import { useRef } from 'react';

export default function StitchedHeading({ id, children }) {
  const ref = useRef(null);
  const isVisible = useInView(ref, { once: true, amount: 0.8 });

  return (
    <h2
      ref={ref}
      id={id}
      className={`titulo-costurado ${isVisible ? 'esta-costurado' : ''}`}
    >
      {children}
    </h2>
  );
}
