# Avesso

Landing page de um estúdio fictício de UI e UX. A ideia do site é mostrar que toda tela tem dois lados: a interface, que aparece, e a experiência, que é o avesso.

Logo na abertura dá para puxar um botão de roupa e ver a mesma tela pelos dois lados. Dali em diante a página segue costurada: as fotos viram, os projetos andam de lado e uma agulha acompanha a rolagem no processo.

Site no ar: https://alexandresouzadev.github.io/avesso/

## Tecnologias

- React 19 e JavaScript, com Vite
- Bootstrap 5
- HTML5 e CSS3
- Motion, para as animações ligadas à rolagem
- Vitest, ESLint e Prettier

## Como rodar

Precisa do Node 20.19 ou mais novo.

```bash
npm install
npm run dev
```

Outros comandos:

| Comando          | O que faz                             |
| ---------------- | ------------------------------------- |
| `npm run build`  | gera a versão final em `dist`         |
| `npm test`       | roda os testes                        |
| `npm run lint`   | procura problemas no código           |
| `npm run format` | formata os arquivos                   |
| `npm run deploy` | gera o site e publica no GitHub Pages |

## Organização

```
src/
  components/   peças usadas em mais de um lugar (topo, rodapé, foto, título)
  sections/     uma pasta por seção, com componente, estilo e textos juntos
  assets/       fotos
  data/         lista das fotos com a descrição e a origem de cada uma
  hooks/        medidas de elemento e media query
  styles/       cores e estilos gerais
```

Para trocar um texto, procure o arquivo `.data.js` da seção. As cores ficam em `src/styles/tokens.css`.

## Formulário de contato

Sem configuração, o formulário valida os campos e avisa que nada foi enviado. Para receber as mensagens de verdade, copie `.env.example` para `.env` e coloque em `VITE_CONTACT_ENDPOINT` o endereço que recebe o POST.

## Acessibilidade

O botão da abertura funciona pelo teclado, com as setas. Quem usa o sistema com movimento reduzido vê a página sem as animações.

## Fotos

Todas são do [Pexels](https://www.pexels.com) e ficam em `src/assets/photos`. O link de cada uma está no rodapé do site.
