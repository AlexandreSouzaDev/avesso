import { motion, useReducedMotion, useTransform } from 'motion/react';

/** O nome entra pelo avesso, espelhado, e vira para a frente conforme a rolagem avança. */
export default function TurningWord({ progress, children }) {
  const prefersReducedMotion = useReducedMotion();
  const rotateY = useTransform(progress, [0.25, 0.95], [180, 0]);

  return (
    <div className="rodape__marca">
      <motion.p style={{ rotateY: prefersReducedMotion ? 0 : rotateY }}>
        {children}
      </motion.p>
    </div>
  );
}
