<p align="center">
  <a href="https://alexandresouzadev.github.io/avesso/">
    <img src="docs/abertura.gif" width="100%" alt="Abertura do site: um botão de roupa é arrastado e revela a mesma tela pronta de um lado e só na estrutura do outro" />
  </a>
</p>

<h1 align="center">Avesso</h1>

<p align="center"><strong>Toda tela tem dois lados. Este site deixa você puxar a costura e ver os dois.</strong></p>

<p align="center">
  <a href="https://alexandresouzadev.github.io/avesso/"><img src="https://img.shields.io/badge/abrir_o_site-ffb627?style=for-the-badge" alt="Abrir o site" /></a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-19-2a3fb0?style=flat-square&logo=react&logoColor=white" alt="React 19" />
  <img src="https://img.shields.io/badge/JavaScript-2a3fb0?style=flat-square&logo=javascript&logoColor=white" alt="JavaScript" />
  <img src="https://img.shields.io/badge/Bootstrap-5.3-2a3fb0?style=flat-square&logo=bootstrap&logoColor=white" alt="Bootstrap 5.3" />
  <img src="https://img.shields.io/badge/Vite-8-2a3fb0?style=flat-square&logo=vite&logoColor=white" alt="Vite 8" />
  <img src="https://img.shields.io/badge/Vitest-8_testes-2a3fb0?style=flat-square&logo=vitest&logoColor=white" alt="8 testes com Vitest" />
</p>

## A ideia

Quem abre um aplicativo vê cor, letra e botão. O que leva a pessoa até o fim quase nunca aparece: a ordem das coisas, o que já vem preenchido, o que acontece quando o sinal cai.

Com roupa é igual. O lado de fora chama a atenção, mas é o avesso que segura tudo no lugar.

O Avesso é a landing page de um estúdio fictício que desenha os dois lados: a **interface**, que aparece, e a **experiência**, que ninguém vê. O visual inteiro vem do jeans, com azul índigo na frente, azul claro no avesso e uma linha âmbar costurando a página do começo ao fim.

## Um passeio pelo site

### Puxe o botão

É a animação lá do topo. O botão da abertura é um botão de roupa: arraste e a tela de uma feira aparece pronta de um lado e só na estrutura do outro. O título entra na brincadeira, e a palavra do lado que cresce fica mais larga.

### Vire as fotos

Três situações do dia a dia. Na frente, a foto. No avesso, o que foi preciso descobrir sobre aquela pessoa antes de desenhar a tela.

<img src="docs/dois-lados.webp" width="100%" alt="Três fotos lado a lado, com a do meio virada mostrando um texto sobre quem usa o aplicativo" />

### Os projetos andam de lado

Você rola para baixo e a página anda para o lado. No celular os projetos ficam empilhados, que é mais confortável no dedo.

<img src="docs/projetos.gif" width="100%" alt="Seção de projetos passando para o lado conforme a rolagem" />

### Uma agulha costura o processo

A linha é costurada ponto a ponto enquanto você lê, e a foto troca a cada etapa.

<img src="docs/processo.gif" width="100%" alt="Agulha descendo pela página e deixando uma linha tracejada ao lado das etapas" />

### No celular

<img src="docs/celular.webp" width="100%" alt="Quatro telas do site no celular: abertura, projeto, processo e contato" />

## Por dentro do código

**A costura é uma variável CSS.** Arrastar o botão não faz o React renderizar de novo a cada movimento. O valor vai direto para `--costura`, e o CSS cuida do resto: o corte entre as duas faces, a linha e o título.

```js
useMotionValueEvent(seam, 'change', (value) => {
  heroRef.current.style.setProperty('--costura', value);
});
```

**As letras esticam de verdade.** A Archivo é uma fonte variável, então a largura de cada palavra muda sem deformar o desenho da letra.

```css
.abertura__palavra--interface {
  font-stretch: calc(62% + 63% * var(--costura));
}

.abertura__palavra--experiencia {
  font-stretch: calc(125% - 63% * var(--costura));
}
```

**O caminho da agulha é calculado.** O site mede a altura da lista e a função `buildThreadPath` desenha uma volta para cada etapa. Se entrar uma etapa nova, a linha se ajusta sozinha. Ela e a validação do formulário têm testes.

**Dá para usar sem mouse.** O botão da abertura funciona com as setas do teclado, os erros do formulário são lidos por leitores de tela e quem prefere menos movimento no sistema vê a página parada.

## De 2022 para cá

Este repositório começou em setembro de 2022 como uma página só, em HTML e CSS, chamada "Interface & Experiência". Em dezembro de 2026 refiz tudo do zero. Ficaram o título e o azul.

|                             2022                             |                          2026                           |
| :----------------------------------------------------------: | :-----------------------------------------------------: |
| <img src="docs/2022.webp" alt="Primeira versão da página" /> | <img src="docs/2026.webp" alt="Versão atual do site" /> |

## Tecnologias

| Ferramenta        | Para que serve aqui                                    |
| ----------------- | ------------------------------------------------------ |
| React 19          | componentes, um por pedaço da página                   |
| Bootstrap 5       | grade, menu, formulário e perguntas que abrem          |
| CSS3              | tema do jeans, foto que vira e o corte da abertura     |
| Motion            | animações ligadas à rolagem e ao arraste               |
| Vite              | servidor de desenvolvimento e versão final             |
| Vitest            | testes do formulário e da linha                        |
| ESLint e Prettier | código no mesmo padrão, com checagem de acessibilidade |

## Rode na sua máquina

Você precisa do [Node](https://nodejs.org) 20.19 ou mais novo.

```bash
git clone https://github.com/AlexandreSouzaDev/avesso.git
cd avesso
npm install
npm run dev
```

Depois é só abrir o endereço que aparece no terminal.

| Comando          | O que faz                             |
| ---------------- | ------------------------------------- |
| `npm run dev`    | abre o site com atualização na hora   |
| `npm run build`  | gera a versão final em `dist`         |
| `npm test`       | roda os testes                        |
| `npm run lint`   | procura problemas no código           |
| `npm run format` | formata os arquivos                   |
| `npm run deploy` | gera o site e publica no GitHub Pages |

## Onde fica cada coisa

```
src/
  sections/     uma pasta por seção, com componente, estilo e textos juntos
  components/   o que aparece em mais de um lugar: topo, rodapé, foto, título
  hooks/        medidas de elemento e tamanho de tela
  data/         lista das fotos, com descrição e origem
  assets/       as fotos
  styles/       cores e estilos gerais
docs/           imagens deste README
```

Quer mudar um texto? Procure o arquivo `.data.js` da seção. Quer mudar as cores? Estão todas em `src/styles/tokens.css`.

<details>
<summary><strong>Como ligar o formulário de contato</strong></summary>

<br />

Por padrão ele funciona como demonstração: valida os campos e avisa que nada foi enviado. Para receber mensagens de verdade, copie `.env.example` para `.env` e preencha com o endereço que recebe o POST em JSON:

```
VITE_CONTACT_ENDPOINT=https://seu-endereco
```

</details>

## Créditos

As fotos são do [Pexels](https://www.pexels.com), e o link de cada uma está no rodapé do site. O estúdio e os projetos mostrados são fictícios.

Feito por **Alexandre de Souza Moreira**, em Vitória, ES.

[Portfólio](https://alexandresouzadev.github.io/portfolio/) | [LinkedIn](https://www.linkedin.com/in/alexandresouzadev07) | [GitHub](https://github.com/AlexandreSouzaDev)
