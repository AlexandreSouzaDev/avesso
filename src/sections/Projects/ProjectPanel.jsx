import { motion } from 'motion/react';
import Photo from '../../components/Photo.jsx';

const dropIn = {
  initial: { opacity: 0, y: 40, rotate: 5 },
  whileInView: { opacity: 1, y: 0, rotate: 0 },
  viewport: { once: true, amount: 0.9 },
  transition: { type: 'spring', stiffness: 170, damping: 15, delay: 0.15 },
};

export default function ProjectPanel({ project }) {
  const { name, kind, photo, problem, solution, fragment } = project;

  return (
    <article className="projeto">
      <div className="projeto__imagem">
        <Photo photo={photo} width={720} height={720} />
        {/* Pedaço da tela do projeto, só ilustrativo. */}
        <motion.div className="projeto__tela" aria-hidden="true" {...dropIn}>
          <p className="projeto__tela-titulo">{fragment.title}</p>
          <p className="mb-0">{fragment.detail}</p>
          <div className="projeto__tela-acoes">
            {fragment.actions.map((action) => (
              <span key={action}>{action}</span>
            ))}
          </div>
        </motion.div>
      </div>
      <div className="projeto__texto">
        <h3>{name}</h3>
        <p className="projeto__tipo">{kind}</p>
        <p className="projeto__problema">{problem}</p>
        <p className="mb-0">{solution}</p>
      </div>
    </article>
  );
}
