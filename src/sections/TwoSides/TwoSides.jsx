import StitchedHeading from '../../components/StitchedHeading.jsx';
import FlipCard from './FlipCard.jsx';
import { situations } from './twoSides.data.js';
import './twoSides.css';

export default function TwoSides() {
  return (
    <section className="secao" id="dois-lados" aria-labelledby="titulo-dois-lados">
      <div className="container-xxl">
        <div className="row gy-4 align-items-end mb-5">
          <div className="col-lg-7">
            <StitchedHeading id="titulo-dois-lados">
              Toda tela tem dois lados
            </StitchedHeading>
          </div>
          <p className="col-lg-5 texto-guia mb-0">
            A interface é o que a pessoa vê. A experiência é o que a gente descobriu sobre
            ela antes de desenhar. Vire as fotos.
          </p>
        </div>
        <div className="row g-4 gy-5">
          {situations.map((situation) => (
            <div className="col-md-4" key={situation.id}>
              <FlipCard situation={situation} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
