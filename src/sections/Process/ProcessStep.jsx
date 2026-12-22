import { useInView } from 'motion/react';
import { useEffect, useRef } from 'react';
import Photo from '../../components/Photo.jsx';

export default function ProcessStep({ step, index, isActive, onEnter }) {
  const ref = useRef(null);
  const isCentered = useInView(ref, { margin: '-50% 0px -50% 0px' });

  useEffect(() => {
    if (isCentered) onEnter(index);
  }, [isCentered, index, onEnter]);

  return (
    <li ref={ref} className={`etapa ${isActive ? 'etapa--ativa' : ''}`}>
      <Photo
        className="etapa__foto d-lg-none"
        photo={step.photo}
        width={640}
        height={420}
      />
      <h3>
        <span className="etapa__numero">{index + 1}</span>
        {step.title}
      </h3>
      <p>{step.text}</p>
    </li>
  );
}
