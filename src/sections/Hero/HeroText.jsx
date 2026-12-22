import { lead } from './hero.data.js';

/**
 * Parágrafo e botões da abertura. Cada camada mostra só uma das partes e guarda
 * o espaço da outra, assim tudo continua alinhado em qualquer tamanho de tela.
 */
export default function HeroText({ show }) {
  return (
    <div className="abertura__texto">
      <p className={`abertura__guia ${show === 'lead' ? '' : 'invisible'}`}>{lead}</p>
      <div className={`abertura__acoes ${show === 'actions' ? '' : 'invisible'}`}>
        <a className="btn btn-linha" href="#contato">
          Começar um projeto
        </a>
        <a className="btn btn-papel" href="#projetos">
          Ver projetos
        </a>
      </div>
    </div>
  );
}
