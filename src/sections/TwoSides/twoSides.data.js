import { photos } from '../../data/photos.js';

export const situations = [
  {
    id: 'jantar',
    photo: photos.busRide,
    title: 'Pedir o jantar no ônibus',
    interface: 'Botão largo, contraste alto e pouco texto.',
    experience: [
      'Ele tem uma mão livre e três pontos até descer.',
      'O pedido cabe em três toques e o último endereço já vem preenchido. Se o sinal cair, a sacola continua lá.',
    ],
  },
  {
    id: 'consulta',
    photo: photos.olderWoman,
    title: 'Marcar consulta sem pedir ajuda',
    interface: 'Letra de 18 pixels e ícone sempre com nome.',
    experience: [
      'Ela quer resolver sozinha, sem ligar para o neto.',
      'Um dia por tela, nada de calendário miúdo. Antes de confirmar, o app repete médico, data e endereço em uma frase.',
    ],
  },
  {
    id: 'balcao',
    photo: photos.counterPayment,
    title: 'Pagar no balcão com fila atrás',
    interface: 'Valor enorme e um verde só para “pago”.',
    experience: [
      'Tem gente esperando, e isso muda tudo.',
      'O app abre direto na cobrança. O aviso vibra e toca, porque nem sempre dá para olhar a tela.',
    ],
  },
];
