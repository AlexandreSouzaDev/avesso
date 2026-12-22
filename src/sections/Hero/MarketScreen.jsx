import Photo from '../../components/Photo.jsx';
import { photos } from '../../data/photos.js';
import './marketScreen.css';

const products = [
  { photo: photos.bananas, name: 'Banana', price: 'R$ 6,90 o quilo' },
  { photo: photos.watermelon, name: 'Melancia', price: 'R$ 3,50 o quilo' },
  { photo: photos.pineapple, name: 'Abacaxi', price: 'R$ 8,00 cada' },
  { photo: photos.melon, name: 'Melão', price: 'R$ 7,50 cada' },
];

function FrontScreen() {
  return (
    <div
      className="feira feira--frente"
      role="img"
      aria-label="Tela de um aplicativo de feira"
    >
      <div className="feira__topo">
        <p className="feira__titulo">Feira de sábado</p>
        <p className="feira__horario">Retire até 11h, barraca 12</p>
      </div>
      <Photo
        className="feira__banner"
        photo={photos.market}
        width={340}
        height={150}
        eager
        alt=""
      />
      <div className="feira__produtos">
        {products.map(({ photo, name, price }) => (
          <div className="feira__produto" key={name}>
            <Photo photo={photo} width={160} height={110} eager alt="" />
            <p className="feira__nome">{name}</p>
            <p className="feira__preco">{price}</p>
          </div>
        ))}
      </div>
      <div className="feira__sacola">
        <span>Ver sacola</span>
        <span>R$ 18,40</span>
      </div>
    </div>
  );
}

/** A mesma tela sem o acabamento: só estrutura, com os números que as notas explicam. */
function BackScreen() {
  return (
    <div className="feira feira--avesso">
      <div className="feira__topo">
        <p className="feira__titulo feira__traco" />
        <p className="feira__horario feira__traco" />
        <span className="feira__marca">1</span>
      </div>
      <div className="feira__banner feira__vazio" />
      <div className="feira__produtos">
        {products.map(({ name }, index) => (
          <div className="feira__produto" key={name}>
            <div className="feira__vazio" />
            <p className="feira__nome feira__traco" />
            <p className="feira__preco feira__traco" />
            {index === 1 && <span className="feira__marca">2</span>}
          </div>
        ))}
      </div>
      <div className="feira__sacola">
        <span className="feira__marca">3</span>
      </div>
    </div>
  );
}

export default function MarketScreen({ side }) {
  return side === 'front' ? <FrontScreen /> : <BackScreen />;
}
