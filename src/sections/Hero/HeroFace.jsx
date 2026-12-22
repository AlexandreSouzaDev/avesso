import HeroText from './HeroText.jsx';
import HeroTitle from './HeroTitle.jsx';
import MarketScreen from './MarketScreen.jsx';
import { notes } from './hero.data.js';

/**
 * Uma das faces da abertura. As duas têm a mesma grade e ficam empilhadas;
 * a costura recorta cada uma. Só a da frente existe para leitores de tela.
 */
export default function HeroFace({ side }) {
  const isFront = side === 'front';
  const { title, items } = notes[side];

  return (
    <div
      className={`abertura__face abertura__face--${isFront ? 'frente' : 'avesso'}`}
      aria-hidden={!isFront}
    >
      <div className="abertura__grade container-xxl">
        <HeroTitle
          as={isFront ? 'h1' : 'p'}
          id={isFront ? 'titulo-abertura' : undefined}
        />
        <HeroText show="lead" />
        <MarketScreen side={side} />
        <div className="abertura__notas">
          <p className="abertura__notas-titulo">{title}</p>
          <ol className={isFront ? 'list-unstyled' : 'abertura__notas-numeradas'}>
            {items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}
