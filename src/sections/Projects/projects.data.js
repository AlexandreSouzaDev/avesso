import { photos } from '../../data/photos.js';

export const projects = [
  {
    id: 'feira',
    name: 'Feira de sábado',
    kind: 'Aplicativo de encomenda para feirantes',
    photo: photos.marketShopper,
    problem: 'A fila na banca começava antes da feira abrir.',
    solution:
      'O cliente monta a sacola na sexta e só passa para retirar. O feirante vê a lista de cada pedido em letra grande, com a mão molhada e tudo.',
    fragment: {
      title: 'Sacola pronta',
      detail: 'Barraca 12, até 11h',
      actions: ['Estou chegando'],
    },
  },
  {
    id: 'consulta',
    name: 'Minha consulta',
    kind: 'Site de agendamento para clínica de bairro',
    photo: photos.doctorVisit,
    problem: 'O telefone tocava o dia todo só para confirmar horário.',
    solution:
      'O lembrete já traz as três respostas possíveis. Quem precisa remarcar vê primeiro os horários parecidos com o antigo.',
    fragment: {
      title: 'Amanhã, 14h20',
      detail: 'Dra. Lívia, sala 3',
      actions: ['Confirmar', 'Remarcar'],
    },
  },
  {
    id: 'oficina',
    name: 'Roda livre',
    kind: 'Sistema de ordens para oficina de bicicleta',
    photo: photos.bikeWorkshop,
    problem: 'Ninguém sabia dizer se a bicicleta estava pronta.',
    solution:
      'Cada reparo vira uma foto com preço. O cliente aprova pelo celular e a oficina segue com a mão na graxa.',
    fragment: {
      title: 'Trocar a corrente',
      detail: 'R$ 85, pronta hoje',
      actions: ['Aprovar'],
    },
  },
];
