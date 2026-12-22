import 'bootstrap/js/dist/collapse';
import StitchedHeading from '../../components/StitchedHeading.jsx';
import { questions } from './faq.data.js';
import './faq.css';

export default function Faq() {
  return (
    <section className="secao pt-0" id="duvidas" aria-labelledby="titulo-duvidas">
      <div className="container-xxl">
        <div className="row gy-5">
          <div className="col-lg-5">
            <StitchedHeading id="titulo-duvidas">O que mais perguntam</StitchedHeading>
          </div>
          <div className="col-lg-7">
            <div className="accordion accordion-flush duvidas" id="lista-duvidas">
              {questions.map(({ id, question, answer }) => (
                <div className="accordion-item" key={id}>
                  <h3 className="accordion-header">
                    <button
                      className="accordion-button collapsed"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target={`#resposta-${id}`}
                      aria-expanded="false"
                      aria-controls={`resposta-${id}`}
                    >
                      {question}
                    </button>
                  </h3>
                  <div
                    id={`resposta-${id}`}
                    className="accordion-collapse collapse"
                    data-bs-parent="#lista-duvidas"
                  >
                    <p className="accordion-body">{answer}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
