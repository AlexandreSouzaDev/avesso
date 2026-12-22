import StitchedHeading from '../../components/StitchedHeading.jsx';
import './comparison.css';

const rows = [
  {
    topic: 'Pergunta',
    ui: 'Está claro e agradável de ver?',
    ux: 'Dá para resolver sem pedir ajuda?',
  },
  {
    topic: 'Trabalha com',
    ui: 'Cor, letra, ícone e espaço',
    ux: 'Ordem, tempo, contexto e erro',
  },
  {
    topic: 'Entrega',
    ui: 'Telas prontas e componentes',
    ux: 'Mapa do caminho e protótipo testado',
  },
  {
    topic: 'Deu certo quando',
    ui: 'A pessoa acha o botão',
    ux: 'A pessoa termina e nem lembra do botão',
  },
];

export default function Comparison() {
  return (
    <section className="secao pt-0" aria-labelledby="titulo-comparacao">
      <div className="container-xxl">
        <StitchedHeading id="titulo-comparacao">UI e UX, lado a lado</StitchedHeading>
        <table className="comparacao">
          <thead>
            <tr>
              <td />
              <th scope="col">
                Interface <abbr title="User Interface">UI</abbr>
              </th>
              <th scope="col">
                Experiência <abbr title="User Experience">UX</abbr>
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map(({ topic, ui, ux }) => (
              <tr key={topic}>
                <th scope="row">{topic}</th>
                <td>{ui}</td>
                <td>{ux}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
