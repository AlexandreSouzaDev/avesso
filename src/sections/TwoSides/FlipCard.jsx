import { useState } from 'react';
import Photo from '../../components/Photo.jsx';

export default function FlipCard({ situation }) {
  const [isFlipped, setIsFlipped] = useState(false);
  const { id, photo, title, interface: interfaceText, experience } = situation;
  const backId = `avesso-${id}`;

  return (
    <article className="virada">
      <div className={`virada__cena ${isFlipped ? 'virada__cena--avesso' : ''}`}>
        <div className="virada__folha">
          <div className="virada__frente" aria-hidden={isFlipped}>
            <Photo photo={photo} width={480} height={600} />
          </div>
          <div className="virada__verso" id={backId} aria-hidden={!isFlipped}>
            {experience.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </div>
      <h3 className="virada__titulo">{title}</h3>
      <p className="virada__interface">{interfaceText}</p>
      <button
        type="button"
        className="virada__acao"
        aria-expanded={isFlipped}
        aria-controls={backId}
        onClick={() => setIsFlipped((current) => !current)}
      >
        {isFlipped ? 'Voltar para a frente' : 'Ver o avesso'}{' '}
        <span className="visually-hidden">de “{title}”</span>
      </button>
    </article>
  );
}
