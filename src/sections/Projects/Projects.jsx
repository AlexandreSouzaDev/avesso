import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import StitchedHeading from '../../components/StitchedHeading.jsx';
import useElementSize from '../../hooks/useElementSize.js';
import useMediaQuery from '../../hooks/useMediaQuery.js';
import ProjectPanel from './ProjectPanel.jsx';
import { projects } from './projects.data.js';
import './projects.css';

/**
 * No desktop, a rolagem vertical puxa os projetos para o lado.
 * Em telas menores, ou com movimento reduzido, eles ficam empilhados.
 */
export default function Projects() {
  const sectionRef = useRef(null);
  const windowRef = useRef(null);
  const trackRef = useRef(null);
  const isWide = useMediaQuery('(min-width: 992px) and (min-height: 600px)');
  const isSideways = !useReducedMotion() && isWide;

  const { width: windowWidth } = useElementSize(windowRef);
  const { width: trackWidth } = useElementSize(trackRef);
  const distance = isSideways ? Math.max(0, trackWidth - windowWidth) : 0;

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });
  const x = useTransform(scrollYProgress, (progress) => -progress * distance);

  return (
    <section
      ref={sectionRef}
      className={`projetos ${isSideways ? 'projetos--de-lado' : ''}`}
      style={{ '--distancia': `${distance}px` }}
      id="projetos"
      aria-labelledby="titulo-projetos"
    >
      <div className="projetos__janela" ref={windowRef}>
        <motion.div className="projetos__trilho" ref={trackRef} style={{ x }}>
          <div className="projetos__chamada">
            <StitchedHeading id="titulo-projetos">
              Três telas que começaram longe do computador
            </StitchedHeading>
            <p>Estudos fictícios, feitos para mostrar como a gente pensa.</p>
          </div>
          {projects.map((project) => (
            <ProjectPanel key={project.id} project={project} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
