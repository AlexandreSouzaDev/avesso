import HeroFace from './HeroFace.jsx';
import HeroText from './HeroText.jsx';
import HeroTitle from './HeroTitle.jsx';
import useSeam from './useSeam.js';
import './hero.css';

export default function Hero() {
  const { heroRef, inputRef, handleDrag, wasDragged, initialValue } = useSeam();

  return (
    <section
      className="abertura"
      ref={heroRef}
      style={{ '--costura': initialValue }}
      aria-labelledby="titulo-abertura"
    >
      <HeroFace side="front" />
      <HeroFace side="back" />

      <div className="abertura__controles">
        <div className="abertura__linha" aria-hidden="true" />
        <div className="abertura__grade container-xxl">
          <HeroTitle as="div" hidden />
          <HeroText show="actions" />
        </div>
        <input
          ref={inputRef}
          className="abertura__botao"
          type="range"
          min="0"
          max="100"
          step="any"
          defaultValue={initialValue * 100}
          onChange={handleDrag}
          aria-label="Mostrar mais interface ou mais experiência"
        />
        <span
          className={`abertura__etiqueta ${wasDragged ? 'abertura__etiqueta--saiu' : ''}`}
          aria-hidden="true"
        >
          Puxe o botão
        </span>
      </div>
    </section>
  );
}
