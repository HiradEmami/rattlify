// As palavras da página inicial em português.
// Nomes sem tradução: Rattle, Stampede!, Anthropic.
import { plural } from '../../shared/plural.mjs';

export default {
  language: 'Idioma',
  christmas: 'Decoração de Natal',
  projects: {
    mac: 'Crie apps nativos para Mac com Rattle (beta).',
    heading: 'Projetos de código aberto para Rattle',
    compiler: 'Conheça o compilador da comunidade e as versões pré-compiladas.',
    packages: 'Encontre pacotes para o seu projeto e gerencie as dependências.',
    editor: 'Veja quais provas ainda faltam sem sair do editor.',
    exercises: 'Corrija pequenos programas e prove que cumprem o que prometem.',
    more: 'Mais em <bdi>Awesome Rattle</bdi>',
  },
  community: {
    invite: 'Gostou do Rattlify? Uma estrela ajuda outras pessoas a encontrá-lo.',
    star: 'Dar uma estrela no GitHub',
    follow: 'Seguir HiradEmami',
  },

  title: 'Conheça o Rattle',
  description:
    'Rattle é uma linguagem de programação que só compila seu programa quando as promessas são provadas. Veja-o cruzar uma ponte com outras quatro linguagens, pare uma debandada de números ou aprenda em um curso gratuito.',

  first: {
    heading: 'Conheça o Rattle',
    about: 'Um guia não oficial de Rattle, a linguagem da Anthropic para provar que o código cumpre suas promessas.',
    compiler: 'Verificações e download do compilador',
    bridge: 'Começar pela ponte',
    how: 'Como funciona?',
  },

  tiles: {
    bridge: {
      title: 'Ponte',
      about: 'Cinco linguagens e uma tábua a menos. Veja cada uma.',
      short: 'Falta uma tábua',
      go: 'Ver',
    },
    game: { title: 'Jogo', about: 'Stampede! Toque nos números que quebram a regra.', short: 'Stampede!', go: 'Jogar' },
    course: {
      title: 'Curso',
      about: (n) =>
        plural('pt', n, {
          one: `${n} lição curta para quem já escreveu algum código.`,
          many: `${n} lições curtas para quem já escreveu algum código.`,
          other: `${n} lições curtas para quem já escreveu algum código.`,
        }),
      short: (n) => plural('pt', n, { one: `${n} lição`, many: `${n} lições`, other: `${n} lições` }),
    },
    cheatsheet: {
      title: 'Cola',
      about: 'Consulta rápida, pôster ou mouse pad para sua mesa.',
      short: 'Consulta rápida',
      go: 'Abrir',
    },
  },

  introduction: {
    heading: 'Como funciona?',
    steps: [
      {
        title: 'Alguém escreve uma promessa',
        text: '“Você recebe o maior dos dois números.” É curta, então uma pessoa consegue conferir se ela pede a coisa certa.',
      },
      {
        title: 'Alguém escreve o código e a prova',
        text: 'Pode ser você ou uma IA. Os dois podem ficar longos, mas ninguém precisa ler cada linha.',
      },
      {
        title: 'O computador confere a prova',
        text: 'A prova mostra que o código cumpre a promessa para todos os números. <span class="nb">Um teste só tenta alguns.</span>',
      },
    ],
    example: 'Só uma demo. A prova fica em outro arquivo.',
    where: ({ bridge = '', game = '', puzzles = '' }) =>
      `Rattle é um experimento, então não construa produtos reais com ele ainda. <strong>Novo por aqui?</strong> Veja primeiro <a href="${bridge}">a ponte</a> e depois jogue <a href="${game}">o jogo</a> ou resolva <a href="${puzzles}">oito desafios calmos</a>. O curso e a cola são para escrever Rattle por conta própria.`,
  },

  footer: 'Este site não é oficial. A Anthropic não o fez nem o revisou.',

  script: {
    learn: 'Aprender',
    goOn: 'Continuar',
    proved: '✓ Provado. Você tem seu programa.',
    broken: '✗ A promessa foi quebrada. Sem programa.',
    breakIt: 'Quebrar o código',
    repairIt: 'Consertar o código',
  },
};
