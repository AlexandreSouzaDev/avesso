import { useScroll } from 'motion/react';
import { useRef } from 'react';
import { photos } from '../../data/photos.js';
import TurningWord from './TurningWord.jsx';
import './footer.css';

const authorLinks = [
  { href: 'https://github.com/AlexandreSouzaDev', label: 'GitHub' },
  { href: 'https://www.linkedin.com/in/alexandresouzadev07', label: 'LinkedIn' },
  { href: 'https://alexandresouzadev.github.io/portfolio/', label: 'Portfólio' },
];

export default function Footer() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end end'],
  });

  return (
    <footer className="rodape" ref={ref}>
      <div className="container-xxl">
        <TurningWord progress={scrollYProgress}>Avesso</TurningWord>
        <div className="row gy-4">
          <div className="col-lg-5">
            <p>
              Projeto de estudo de Alexandre de Souza Moreira. O estúdio e os projetos
              mostrados aqui são fictícios.
            </p>
            <ul className="list-inline mb-0">
              {authorLinks.map(({ href, label }) => (
                <li className="list-inline-item me-4" key={href}>
                  <a href={href}>{label}</a>
                </li>
              ))}
            </ul>
          </div>
          <div className="col-lg-6 offset-lg-1">
            <details>
              <summary>Créditos das fotos (Pexels)</summary>
              <ul className="rodape__fotos">
                {Object.values(photos).map(({ id, alt }) => (
                  <li key={id}>
                    <a href={`https://www.pexels.com/photo/${id}/`}>{alt}</a>
                  </li>
                ))}
              </ul>
            </details>
          </div>
        </div>
      </div>
    </footer>
  );
}
