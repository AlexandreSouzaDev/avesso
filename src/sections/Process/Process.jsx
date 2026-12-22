import { useState } from 'react';
import Photo from '../../components/Photo.jsx';
import StitchedHeading from '../../components/StitchedHeading.jsx';
import ProcessStep from './ProcessStep.jsx';
import Thread from './Thread.jsx';
import { steps } from './process.data.js';
import './process.css';

export default function Process() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="secao" id="processo" aria-labelledby="titulo-processo">
      <div className="container-xxl">
        <div className="row mb-5">
          <div className="col-lg-9">
            <StitchedHeading id="titulo-processo">
              Do primeiro papo ao último ponto
            </StitchedHeading>
          </div>
        </div>
        <div className="processo">
          <div className="processo__quadro d-none d-lg-block" aria-hidden="true">
            {steps.map(({ title, photo }, index) => (
              <div
                key={title}
                className={`processo__foto ${index <= activeIndex ? 'processo__foto--aberta' : ''}`}
              >
                <Photo photo={photo} width={600} height={720} alt="" />
              </div>
            ))}
          </div>
          <Thread turns={steps.length} />
          <ol className="processo__etapas">
            {steps.map((step, index) => (
              <ProcessStep
                key={step.title}
                step={step}
                index={index}
                isActive={index === activeIndex}
                onEnter={setActiveIndex}
              />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
