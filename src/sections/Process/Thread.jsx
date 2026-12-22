import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { useId, useRef } from 'react';
import useElementSize from '../../hooks/useElementSize.js';
import buildThreadPath from './threadPath.js';

/** Linha costurada pela rolagem, com a agulha na ponta. */
export default function Thread({ turns }) {
  const ref = useRef(null);
  const maskId = useId();
  const prefersReducedMotion = useReducedMotion();
  const { width, height } = useElementSize(ref);
  const path = buildThreadPath({ width, height, turns });

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.6', 'end 0.6'],
  });
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });
  const needlePosition = useTransform(smoothProgress, [0, 1], ['0%', '100%']);

  return (
    <div className="linha-processo" ref={ref} aria-hidden="true">
      {path && (
        <svg width={width} height={height}>
          <mask id={maskId} maskUnits="userSpaceOnUse" width={width} height={height}>
            <motion.path
              d={path}
              fill="none"
              stroke="#fff"
              strokeWidth="12"
              style={{ pathLength: prefersReducedMotion ? 1 : smoothProgress }}
            />
          </mask>
          <path className="linha-processo__risco" d={path} />
          <path className="linha-processo__fio" d={path} mask={`url(#${maskId})`} />
        </svg>
      )}
      {path && !prefersReducedMotion && (
        <motion.svg
          className="linha-processo__agulha"
          viewBox="0 0 56 10"
          style={{ offsetPath: `path("${path}")`, offsetDistance: needlePosition }}
        >
          <path d="M1 5C3 1.500 9 1 15 1.500L55 5 15 8.500C9 9 3 8.500 1 5Zm5 0c0 1 2 1.300 6 1.300V3.700C8 3.700 6 4 6 5Z" />
        </motion.svg>
      )}
    </div>
  );
}
