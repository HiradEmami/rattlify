export default {
  title: 'O compilador de Rattle',
  open: 'Compile você mesmo',
  language: 'Idioma',
  home: 'Voltar ao Rattlify',
  theme: 'Alternar modo claro ou escuro',
  description:
    'Veja como o Rattlify compilou o compilador de Rattle da Anthropic a partir do código-fonte, repita a compilação no Linux e crie um pequeno compilador próprio.',
  intro: 'O compilador é escrito em Rattle. Então quem o compilou primeiro?',
  subtitle:
    'Compilamos o compilador da Anthropic a partir do código-fonte para verificar o curso. Acompanhe a compilação desde as primeiras ferramentas até dois executáveis idênticos.',
  download: 'Baixar nossa versão Linux',
  build: 'Compilar do código-fonte',
  try: 'Criar um pequeno compilador',
  trail: 'Como ele compila a si mesmo',
  stage: 'Etapa',
  stages: [
    [
      'Começar com Rust',
      'O Cargo compila o AnTT, um assistente de provas que também consegue rodar programas. Isso nos dá um ponto de partida sem um executável do Rattle.',
    ],
    [
      'O primeiro compilador',
      'O AnTT roda um pequeno compilador escrito em AnTT. Ele traduz o código-fonte do próprio compilador de Rattle para um executável lento, sem o verificador de provas.',
    ],
    [
      'O compilador completo',
      'O primeiro executável compila esse código-fonte de novo. Desta vez o resultado inclui o verificador de provas. Agora o Rattle está compilando a si mesmo.',
    ],
    [
      'Ganhar velocidade',
      'O compilador completo gera uma versão de desenvolvimento mais rápida. Ela aguenta as otimizações pesadas da próxima etapa.',
    ],
    [
      'Ligar a otimização',
      'O compilador de desenvolvimento compila o mesmo código-fonte com otimizações O3. Guardamos esses bytes para a comparação final.',
    ],
    [
      'Comparar cada byte',
      'O compilador otimizado repete essa compilação. Na nossa execução, as etapas 4 e 5 produziram exatamente os mesmos bytes.',
    ],
  ],
  record: 'Nosso registro de compilação',
  jobs: 'Nosso runner do GitHub com quatro threads não conseguia terminar em um único job. Limitamos o trabalho em paralelo e salvamos as etapas concluídas ao longo de três jobs. A compilação levou cerca de 6 horas e 25 minutos.',
  caution:
    'As duas cópias vieram da mesma execução. Outra máquina pode produzir bytes diferentes. Esta checagem sozinha não prova que o compilador está correto.',
  sources: ['Log de compilação', 'Notas do workflow', 'Etapas do bootstrap', 'Premissas de confiança'],
  system: 'O que você vai precisar',
  needs:
    'Use Linux x86-64 com AVX2. Para compilar do código-fonte, reserve 32 GiB de RAM e 4–6 horas em 12 núcleos. Tenha acesso à rede e espaço em disco para a toolchain e os arquivos de compilação.',
  tools:
    'Instale Git, GCC, rustup, Bash 4.4 ou superior e GNU coreutils 8.31 ou superior. Para o exemplo, instale o Bazelisk como bazel. O repositório fixa a versão do Bazel.',
  warning:
    'Rattle é uma prévia de pesquisa. Trabalhe em um ambiente isolado com exemplos confiáveis. Mantenha-o longe de produção e de código não confiável.',
  upstream: 'Instruções oficiais de compilação',
  install: 'Baixar o Bazelisk',
  commands: [
    [
      'Obter o código-fonte exato',
      'Comece em uma pasta vazia. Clone o repositório inteiro para que as pastas irmãs antt e x86-model fiquem no lugar certo. Execute os três blocos na mesma sessão do Bash.',
    ],
    [
      'Executar o bootstrap',
      'O subshell instala o alvo para a toolchain Rust do AnTT. A compilação pode ficar em silêncio por uma hora. Espere terminar com sucesso. Seu compilador ficará em build/rattle.',
    ],
    [
      'Provar e rodar um programa',
      'Fique na subpasta rattle. O Bazel confere a lógica e a biblioteca padrão na primeira execução. O programa cat deve imprimir hello de volta para você.',
    ],
  ],
  copy: 'Copiar comandos',
  copied: 'Copiado',
  manual: 'Comandos selecionados. Use a opção Copiar do seu dispositivo.',
  tiny: 'Criar um pequeno compilador',
  demo: 'Experimente uma linguagem só com dígitos únicos, soma e multiplicação. Este modelo didático roda aqui no navegador. O compilador real de Rattle roda no Linux.',
  expression: 'Expressão',
  run: 'Compilar',
  compare: 'Testar outra',
  invalid: 'Alterne um dígito e um operador. Use + ou *, com até 12 dígitos no total.',
  explain: [
    ['Ler o código-fonte', 'Separe em dígitos e operadores. Ignore espaços.'],
    ['Agrupar os termos', 'Multiplique antes de somar. Os parênteses mostram quais operações ficam juntas.'],
    ['Emitir instruções', 'Escreva cada par de entradas antes do seu operador. PUSH coloca um número na pilha.'],
    [
      'Executar as instruções',
      'ADD ou MUL pega os dois últimos números e devolve a soma ou o produto deles. O último número é a resposta.',
    ],
  ],
  result: 'Resultado',
  extend:
    'Tente mudar a ordem dos operadores. Qual instrução se move? Para montar a sua versão, comece escrevendo os números e operadores em cartões separados e depois organize-os na ordem de execução.',
  next: 'Ver um compilador de expressões real em Rattle',
  evidence: 'Confira as evidências',
  browse: (n) =>
    `Explore ${n} casos registrados do curso, incluindo exemplos que as ferramentas devem recusar. Abra um caso para ver as entradas, o resultado esperado e o que realmente aconteceu.`,
  explore: 'Abrir o Explorador de Provas',
  report: 'Ler o relatório',
};
