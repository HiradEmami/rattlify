// IDs de casos, comandos, trechos e resultados citados vêm de verification/ e ficam sem tradução.
import { plural } from '../../shared/plural.mjs';

export default {
  title: 'Explorador de Provas',
  description:
    'Pesquise as verificações registradas do Rattlify e inspecione o código-fonte, os diagnósticos do compilador e os comandos por trás de cada caso.',
  open: 'Explorar as provas',
  intro: (n) =>
    `Inspecione o código e os resultados de ${n} verificações registradas. Alguns programas são feitos para falhar.`,
  home: 'Voltar ao Rattlify',
  theme: 'Alternar modo claro e escuro',
  language: 'Idioma',
  share: 'Compartilhar caso',
  shareNote: 'Este link abre o caso selecionado sem a sua busca ou os seus filtros.',
  fallback: 'Selecione e copie o texto abaixo.',
  copy: 'Copiar',
  copied: 'Copiado',
  close: 'Fechar',
  noScript: 'Ative o JavaScript para pesquisar, ou leia o relatório de verificação.',
  badLink: 'Este link de caso não existe. Abrimos o exemplo inicial.',
  search: 'Buscar casos, código e mensagens',
  placeholder: 'Buscar casos ou código',
  tool: 'Filtrar por ferramenta',
  tools: { all: 'Todas', rattle: 'Rattle', antt: 'AnTT', rust: 'Rust' },
  filter: 'Filtrar por tipo de caso',
  kinds: {
    all: 'Todos os casos',
    proof: 'Provas',
    refusal: 'Recusas',
    run: 'Execuções',
    check: 'Checagens AnTT',
    upstream: 'Do Rattle',
  },
  kind: { proof: 'Prova', refusal: 'Recusa esperada', run: 'Execução', check: 'Checagem', upstream: 'Do Rattle' },
  list: 'Escolha um caso',
  browse: 'Explorar',
  count: (n) => (n === 1 ? '1 caso' : plural('pt', n, { one: `${n} casos`, many: `${n} casos`, other: `${n} casos` })),
  reset: 'Limpar',
  none: 'Nenhum caso encontrado',
  tryAgain: 'Tente um nome de função, um ID de lição ou uma palavra de uma mensagem do compilador.',
  previous: 'Caso anterior',
  next: 'Próximo caso',
  pass: 'Caso aprovado',
  fail: 'Caso falhou',
  unverified: 'Esta execução não verificou o exemplo.',
  refused: 'O compilador recusou este código com os diagnósticos esperados. Por isso o caso passou.',
  refusedTest:
    'Este teste passou porque o compilador recusou o código-fonte e produziu exatamente o texto de erro esperado pelo teste.',
  upstream: 'O Rattle verificou o projeto inteiro. Estes são os trechos mostrados no curso.',
  source: 'Código-fonte',
  chooseFile: 'Escolha um arquivo ou trecho',
  copyFile: 'Copiar código',
  file: {
    sample: 'Exemplo do curso',
    mixed: 'Exemplo em contexto',
    context: 'Escrito para este caso',
    copy: 'Copiado do Rattle',
    excerpt: 'Trecho do curso',
  },
  full: 'Arquivo completo',
  copyNote:
    'O executor copia este arquivo da revisão fixada do Rattle. Seu conteúdo está disponível no link do código-fonte.',
  pathNote: 'O executor expande o caminho entre chaves para a pasta correspondente no seu clone do Rattle.',
  steps: 'Resultados registrados',
  checks: {
    AnTT: 'Checagem AnTT',
    compile: 'Compilar',
    proof: 'Compilar com provas',
    run: 'Rodar programa',
    refusal: 'Recusa do compilador',
    test: 'Teste do Rattle',
  },
  expected: 'Esperado',
  actual: 'Obtido',
  outcome: { pass: 'Passou', fail: 'Falhou' },
  diagnostics: 'Linhas de diagnóstico correspondentes',
  output: 'Saída exata correspondente',
  expectedOutput: 'Saída esperada',
  constraints: 'Checagens de diagnóstico',
  says: 'Padrões obrigatórios',
  never: 'Padrões proibidos',
  repeat: 'Repetir este caso',
  guide: 'Guia do compilador',
  prepare: 'Em um clone limpo do Rattlify, use Node.js 22 ou superior e rode <code>npm ci</code> uma vez.',
  setup:
    'Siga o guia do compilador para configurar o Rattle e o Bazel no Linux x86-64. Substitua o caminho abaixo pela raiz do seu clone limpo do Rattle na revisão registrada.',
  rustSetup: 'Instale o compilador de Rust. Estes casos rodam independentemente do Rattle.',
  anttSetup:
    'Use o binário do AnTT da compilação do Rattle no Linux x86-64. Substitua o caminho abaixo pela raiz do seu clone do Rattle.',
  warning: 'O comando atualiza os registros locais de verificação. Esta página exibe apenas resultados salvos.',
  copyCommand: 'Copiar comando',
  provenance: 'Fontes e detalhes da verificação',
  notes: 'Notas do caso',
  definition: 'Definição do caso',
  revision: 'Revisão do Rattle',
  samples: 'Exemplos do curso',
  bridge: 'Visitar a ponte',
  noSample: 'Este caso verifica uma afirmação feita no texto. Não tem exemplo em uma lição.',
  upstreamSource: 'Testado no repositório do Rattle',
  report: 'Relatório de verificação',
  record: 'Registro de compilação',
  results: 'Arquivo de resultados',
  more: 'Instruções de verificação',
  provenanceFile: 'Fontes dos trechos',
  replacement: (id, before, after) => `Em ${id}, o executor substitui ${before} por ${after}.`,
  names: {
    'accept-order': 'Bem no limite',
    'accept-order-strict': 'Um limite de pedido mais rígido',
    'add-bonus-checked': 'Testar antes de somar',
    'add-bonus-plain': 'Somar dois valores u8',
    'add-bonus-requires': 'Pedir a quem chama que limite a soma',
    'add-bonus-wider': 'Somar em um tipo maior',
    'add-bonus-wrapping': 'Deixar a soma dar a volta',
    'add-ten': 'Prometer somar dez',
    'answer-program': 'Um programa que imprime 42',
    'antt-functions': 'Duas funções em AnTT',
    'antt-sum': 'Provar um lema sobre somas',
    average: 'Uma média segura',
    'average-plain-body': 'Somar antes de dividir',
    'bridge-big-counter': 'Um contador maior na ponte',
    'bridge-full-counter': 'Um contador cheio na ponte',
    'bridge-max': 'Escolher o número maior',
    'bridge-max-swapped': 'Trocar as respostas de max',
    'bridge-missing-plank': 'Uma tábua faltando',
    'bridge-plank-in-range': 'Manter a tábua dentro do limite',
    'clear-both-clauses': 'Contar e esvaziar a lista',
    'clear-both-clauses-lazy': 'Deixar a lista cheia',
    'clear-count-only': 'Prometer apenas a contagem',
    digits: 'Dividir ao meio sem limite',
    'digits-solved': 'Limitar o laço de divisão ao meio',
    'find-lazy': 'Uma busca que nunca olha',
    'find-lazy-both-clauses': 'Adicionar a cláusula que faltava na busca',
    'hello-project': 'Compilar um projeto hello',
    'is-small': 'Comparar com ltb',
    'is-sorted': 'Conferir a ordem de ordenação',
    largest: 'Encontrar o maior item',
    'least-by-hand': 'Provar min à mão',
    'least-default-tactic': 'Provar min com a tática padrão',
    'least-swapped': 'Trocar as respostas de min',
    'pattern-any-some': 'Um nome em um padrão',
    'pattern-equation': 'Usar uma equação em vez disso',
    'pattern-equation-other': 'Retornar um valor diferente',
    'rattle-bank': 'Programa do banco',
    'rattle-cancel': 'Programa de cancelamento',
    'rattle-cards': 'Traits de cartas',
    'rattle-cat': 'O programa cat',
    'rattle-claims': 'Afirmações em termos de prova',
    'rattle-clauses': 'Cláusulas à mão',
    'rattle-counter': 'Programa contador',
    'rattle-counters': 'Contadores em termos de prova',
    'rattle-elements': 'Elementos em termos de prova',
    'rattle-errors-bodies': 'Erros em corpos de funções',
    'rattle-errors-rs-contracts': 'Erros em contratos do dialeto Rust',
    'rattle-hello': 'O programa hello do Rattle',
    'rattle-invariants': 'Invariantes em termos de prova',
    'rattle-linear': 'Tipos lineares',
    'rattle-operations': 'Programa de operações',
    'rattle-separate-a': 'Compilação separada',
    'rattle-slots': 'Slots à mão',
    'rattle-stack': 'Exemplo da pilha',
    'rattle-word-frequency': 'Frequência de palavras',
    'rust-borrowing': 'Emprestar uma string',
    'rust-grade': 'Imprimir uma nota',
    'rust-moved-value': 'Emprestar um valor movido',
    'rust-shapes': 'Formas e opções',
    'rust-total': 'Somar três quantias',
    'rust-total-checked': 'Conferir cada soma',
    'share-two-goals': 'Duas metas deixadas abertas',
    'share-with-nobody': 'Dividir com ninguém',
    sift: 'O projeto sift',
    'sift-below-append': 'Adicionar um lema por indução',
    'sift-count-small': 'Contar os itens menores',
    'sift-keeps-equal': 'Manter itens iguais ao limite',
    'sift-one-goal-left': 'Deixar uma meta aberta',
    'sift-skips-positions': 'Pular posições alternadas',
    'sift-without-miss': 'Remover a cláusula miss',
    'take-first': 'Pegar da frente',
    'three-propositions': 'Três proposições',
    'withdraw-below-zero': 'Sacar mais do que o saldo',
  },
  summaries: {
    'accept-order': 'A função do exercício “Bem no limite”, como a lição a mostra.',
    'accept-order-strict':
      'A mesma função depois que alguém troca <= por <. A lição diz que ela continua passando. O arquivo está escrito aqui por completo, porque a lição mostra apenas a primeira forma.',
    'add-bonus-checked': 'A resposta “Testar” da mesma lição.',
    'add-bonus-plain':
      'A primeira função da lição “Três formas de responder”: um + simples em dois u8, sem nada que diga que a soma cabe.',
    'add-bonus-requires': 'A resposta “Pedir a quem chama” da mesma lição.',
    'add-bonus-wider':
      'A quarta resposta da lição “Três formas de responder”, que a lição dá em palavras: somar os dois u8 como u16. A lição diz que isso não pode estourar.',
    'add-bonus-wrapping':
      'A resposta “Mudar o significado” da mesma lição. A lição diz que não há nada para provar, então esta crate não tem nenhum arquivo de prova.',
    'add-ten':
      'A função da lição “O que uma função promete: ensures”, sozinha em uma crate, com a tática padrão como seu arquivo de prova.',
    'answer-program':
      'O programa da lição “Pânicos e laços infinitos”: uma função total com contrato e uma main que imprime a resposta. Ele precisa compilar com sua prova e imprimir 42.',
    'antt-functions':
      'As duas funções da lição “AnTT do zero”, sob uma linha que importa os números e os dois operadores que elas usam.',
    'antt-sum':
      'O que a nota no final da lição “Lemas por indução” descreve, apenas com o AnTT: as linhas de importações, a especificação sum da lição “Especificações sobre listas” e o lema do próprio guia do AnTT. O antt confere o arquivo sem --allow-holes, então uma lacuna o faria falhar.',
    average: 'A resposta da lição “Prática: uma média correta”.',
    'average-plain-body':
      'O que a lição “Prática: uma média correta” diz sobre o corpo natural: (a + b) / 2 deixa aberta a meta de que a + b não estoura. O arquivo está escrito aqui por completo, porque a lição mostra apenas o corpo que funciona.',
    'bridge-big-counter':
      'A página “Cinco linguagens, uma ponte” diz que o Rattle continua contando corretamente com um contador maior, após provar que a soma cabe. Aqui o contador é um u64, e a função pede a quem chama o fato de que mais um cabe.',
    'bridge-full-counter':
      'O segundo erro da página “Cinco linguagens, uma ponte”, para o qual a página não mostra código em Rattle: um contador em u8 recebe mais um, e nada diz que ele está abaixo de 255. A página diz que o Rattle recusa.',
    'bridge-max':
      'O programa em Rattle da página “Cinco linguagens, uma ponte”: o exemplo do guia do Rattle, nas quatro partes que a página mostra (código, promessa, significado, prova), reunidas como aparecem no guia. A página diz que o programa é feito quando o código cumpre a promessa.',
    'bridge-max-swapped':
      'O terceiro erro da página “Cinco linguagens, uma ponte”: as duas respostas de max estão trocadas, então o código escolhe o menor número e quebra a promessa. A página diz que o Rattle recusa. A prova é deixada aqui para a tática padrão, para que o compilador nomeie a meta que fica aberta.',
    'bridge-missing-plank':
      'O primeiro erro da página “Cinco linguagens, uma ponte”, para o qual a página não mostra código em Rattle: uma função lê a tábua com um número vindo de fora, e nada diz que a ponte tem tantas tábuas assim. A página diz que o Rattle não compila. A lição “Cada soma é uma pergunta” diz que a meta recebe o nome da lista.',
    'bridge-plank-in-range':
      'A mesma função com o fato que a página pede: o número está dentro da ponte. A página diz que o Rattle precisa provar isso antes de alguém ir até uma tábua que existe. A cláusula é a da lição “O que uma função precisa: requires”.',
    'clear-both-clauses': 'O mesmo exercício com a segunda cláusula e um corpo que realmente esvazia a lista.',
    'clear-both-clauses-lazy':
      'O contrato com as duas cláusulas e o corpo que deixa a lista cheia. Agora a compilação precisa falhar na cláusula `emptied`. O arquivo está escrito aqui por completo, porque nenhuma lição mostra esta função.',
    'clear-count-only':
      'O exercício “Encontre a lacuna” da lição “Antes e depois: now, old e new”: o contrato que só conta, com um corpo que retorna o tamanho e deixa a lista cheia. A lição diz que uma função assim passaria.',
    digits:
      'A função do exercício “Dividindo ao meio”, como a lição a mostra: ainda sem contrato, sem medida e sem invariante. O Rattle a recusa como está por um motivo: nada diz que count + 1 cabe em um u32.',
    'digits-solved':
      'Uma resposta completa para o exercício “Dividindo ao meio”: a mesma função com #[total], a medida que a lição dá (o próprio n) e um invariante que explica por que a contagem cabe: count + n é no máximo start. Os arquivos estão escritos aqui por completo, porque a lição pede a medida apenas em palavras.',
    'find-lazy':
      'A primeira tentativa de contrato para find na lição “Contratos fracos”, com o corpo preguiçoso que a lição coloca abaixo dele. A lição diz: “Isso passa.” A linha acima da função dá o significado de item_at, como faz o próprio exemplo do Rattle.',
    'find-lazy-both-clauses':
      'O contrato real de find, com as duas cláusulas, no corpo preguiçoso da lição “Contratos fracos”. A lição diz que a segunda cláusula é o que barra o corpo preguiçoso, então a compilação precisa falhar na cláusula `miss`. O arquivo está escrito aqui por completo.',
    'hello-project':
      'O projeto da lição “Crie seu próprio projeto”, ao pé da letra: as duas linhas de MODULE.bazel com o caminho desta máquina no lugar de /home/you/rattle/rattle, uma cópia do .bazelversion do Rattle, hello/BUILD.bazel e o programa dos próprios testes do Rattle. O comando da lição precisa compilá-lo e rodá-lo, e o programa precisa imprimir hello.',
    'is-small': 'A função da mesma lição que compara com ltb.',
    'is-sorted':
      'A função da lição “Cada soma é uma pergunta”, que vem do repositório do Rattle. A lição conta três perguntas nela e diz que todas as três decorrem do laço. Aqui ela fica sozinha em uma crate, com a tática padrão e sem invariante.',
    largest: 'A função do exercício “O maior item”, como a lição a mostra: ainda sem contrato e sem invariante.',
    'least-by-hand':
      'A mesma crate `least`, com a prova à mão da lição “Prática: verifique min” como o arquivo de prova inteiro.',
    'least-default-tactic':
      'A crate `least` das lições “Escreva sua primeira especificação” e “Prática: verifique min”: o código, a especificação e o arquivo do Bazel como as lições os mostram, e a única linha que pede a tática padrão como o arquivo de prova inteiro.',
    'least-swapped':
      'O que a lição “Prática: verifique min” manda o leitor testar: a crate `least` com os dois ramos de min trocados, para devolver o maior número. A compilação precisa falhar, com a meta `returns` aberta. Os arquivos estão escritos aqui por completo, porque o corpo não é o da lição.',
    'pattern-any-some':
      'A armadilha das lições “Dizer coisas verdadeiras” e “Contratos enganosos”: um nome simples em um padrão. As duas funções retornam Some(3), LIMIT é 10, e as lições dizem que o Rattle aceita isso sem aviso.',
    'pattern-equation':
      'A cláusula que a lição “Dizer coisas verdadeiras” dá no lugar dela, em uma função que realmente retorna a constante.',
    'pattern-equation-other':
      'A mesma cláusula em uma função que retorna Some(3). A compilação precisa falhar, que é o que diferencia a equação do padrão. O arquivo está escrito aqui por completo.',
    'rattle-bank':
      'O programa tests/first_programs/bank do próprio Rattle, como está no repositório do Rattle. O curso mostra três trechos dos seus arquivos. O primeiro passo compila o programa com suas provas. O segundo é o próprio teste do Rattle para ele, que roda o programa e compara seu status e sua saída com o que o repositório espera.',
    'rattle-cancel':
      'O programa tests/programs/cancel do próprio Rattle, como está no repositório do Rattle. O curso mostra um trecho dos seus arquivos. O primeiro passo compila o programa com suas provas. O segundo é o próprio teste do Rattle para ele, que roda o programa e compara seu status e sua saída com o que o repositório espera.',
    'rattle-cards':
      'A crate tests/programs/impl_trait/cards do próprio Rattle, como está no repositório do Rattle. O curso mostra um trecho dos seus arquivos. A compilação confere os contratos, as provas e os tipos da crate.',
    'rattle-cat':
      'O programa tests/programs/cat do próprio Rattle, como está no repositório do Rattle. O curso mostra um trecho dos seus arquivos. O primeiro passo compila o programa com suas provas. O segundo é o próprio teste do Rattle para ele, que roda o programa e compara seu status e sua saída com o que o repositório espera.',
    'rattle-claims':
      'A crate compiler/proving/proof-terms/tests/examples/claims do próprio Rattle, como está no repositório do Rattle. O curso mostra dois trechos dos seus arquivos. A compilação confere os contratos, as provas e os tipos da crate.',
    'rattle-clauses':
      'A crate tests/programs/by_hand/clauses do próprio Rattle, como está no repositório do Rattle. O curso mostra quatro trechos dos seus arquivos. A compilação confere os contratos, as provas e os tipos da crate.',
    'rattle-counter':
      'O programa tests/programs/counter do próprio Rattle, como está no repositório do Rattle. O curso mostra dois trechos dos seus arquivos. O primeiro passo compila o programa com suas provas. O segundo é o próprio teste do Rattle para ele, que roda o programa e compara seu status e sua saída com o que o repositório espera.',
    'rattle-counters':
      'A crate compiler/proving/proof-terms/tests/examples/scalars/counters do próprio Rattle, como está no repositório do Rattle. O curso mostra um trecho dos seus arquivos. A compilação confere os contratos, as provas e os tipos da crate.',
    'rattle-elements':
      'A crate compiler/proving/proof-terms/tests/examples/elements do próprio Rattle, como está no repositório do Rattle. O curso mostra dois trechos dos seus arquivos. A compilação confere os contratos, as provas e os tipos da crate.',
    'rattle-errors-bodies':
      'O próprio teste do Rattle para os erros em tests/errors/bodies.rt, como está no repositório do Rattle. O teste só passa se o compilador recusar esse arquivo e imprimir exatamente o texto de tests/errors/bodies.stderr. O curso mostra três trechos desse texto.',
    'rattle-errors-rs-contracts':
      'O próprio teste do Rattle para os erros em tests/errors/dialect/rs_contracts.rs, como está no repositório do Rattle. O teste só passa se o compilador recusar esse arquivo e imprimir exatamente o texto de tests/errors/dialect/rs_contracts.stderr. O curso mostra um trecho desse texto.',
    'rattle-hello':
      'O programa tests/programs/hello do próprio Rattle, como está no repositório do Rattle. O curso mostra um trecho dos seus arquivos. O primeiro passo compila o programa com suas provas. O segundo é o próprio teste do Rattle para ele, que roda o programa e compara seu status e sua saída com o que o repositório espera.',
    'rattle-invariants':
      'A crate compiler/proving/proof-terms/tests/examples/invariants do próprio Rattle, como está no repositório do Rattle. O curso mostra um trecho dos seus arquivos. A compilação confere os contratos, as provas e os tipos da crate.',
    'rattle-linear':
      'O programa tests/programs/linear do próprio Rattle, como está no repositório do Rattle. O curso mostra três trechos dos seus arquivos. O primeiro passo compila o programa com suas provas. O segundo é o próprio teste do Rattle para ele, que roda o programa e compara seu status e sua saída com o que o repositório espera.',
    'rattle-operations':
      'O programa tests/programs/operations do próprio Rattle, como está no repositório do Rattle. O curso mostra um trecho dos seus arquivos. O primeiro passo compila o programa com suas provas. O segundo é o próprio teste do Rattle para ele, que roda o programa e compara seu status e sua saída com o que o repositório espera.',
    'rattle-separate-a':
      'A crate tests/programs/separate/a do próprio Rattle, como está no repositório do Rattle. O curso mostra quatro trechos dos seus arquivos. A compilação confere os contratos, as provas e os tipos da crate.',
    'rattle-slots':
      'A crate tests/programs/by_hand/slots do próprio Rattle, como está no repositório do Rattle. O curso mostra um trecho dos seus arquivos. A compilação confere os contratos, as provas e os tipos da crate.',
    'rattle-stack':
      'A crate tests/runner/stack do próprio Rattle, como está no repositório do Rattle. O curso mostra um trecho dos seus arquivos. A compilação confere os contratos, as provas e os tipos da crate.',
    'rattle-word-frequency':
      'O programa tests/first_programs/word_frequency do próprio Rattle, como está no repositório do Rattle. O curso mostra um trecho dos seus arquivos. O primeiro passo compila o programa com suas provas. O segundo é o próprio teste do Rattle para ele, que roda o programa e compara seu status e sua saída com o que o repositório espera.',
    'rust-borrowing': 'O programa que empresta a string com & e &mut. Sua saída precisa ser o painel abaixo dele.',
    'rust-grade':
      'O primeiro programa da lição sobre Rust, como o rustc o compila. Sua saída precisa ser o painel abaixo dele, ao pé da letra.',
    'rust-moved-value':
      'O programa que usa uma string depois de entregá-la. O rustc precisa recusá-lo por esse motivo: erro E0382, um empréstimo do valor movido `name`.',
    'rust-shapes':
      'O programa com uma struct, um enum e Option da lição sobre Rust. Sua saída precisa ser o painel abaixo dele.',
    'rust-total':
      'O programa inicial do exercício, que soma três quantias. A lição não mostra saída para ele, então este caso diz apenas o que ele precisa imprimir: 250 + 1.000 + 5.',
    'rust-total-checked':
      'A solução do exercício com checked_add, verificada separadamente do exercício. Sua saída precisa ser o painel abaixo dela: um total que cabe e None para um que não cabe.',
    'share-two-goals':
      'A função do exercício “Conte as metas”. A lição diz que duas metas ficam abertas: a divisão exige que people seja diferente de 0, e a soma precisa caber em um u32.',
    'share-with-nobody':
      'O contrato do exercício “Encontre o problema”, em um corpo que devolve 0 quando não há ninguém com quem dividir. A lição diz que o contrato pede exatamente isso.',
    sift: 'A crate inteira de skills/rattle/SKILL.md do Rattle, na qual o projeto final do curso se baseia. O arquivo de prova é o que a lição mostra, com o bloco de importações que o SKILL.md manda colar onde está o comentário.',
    'sift-below-append':
      'A mesma crate com o lema da lição “Lemas por indução” acima da tática padrão, e a linha da lição que o adiciona ao conjunto.',
    'sift-count-small':
      'A mesma crate com a terceira função do exercício “Estenda a crate”, e um invariante para o laço dela como a lição descreve: a contagem até agora mais o comprimento de below para o que falta é a resposta final, e a contagem mais o número de itens restantes é no máximo o comprimento da lista.',
    'sift-keeps-equal':
      'A primeira mudança de “Agora quebre-o” na lição “As provas, e quebrá-las”: x < limit vira x <= limit. A lição diz que small então fica com uma meta aberta.',
    'sift-one-goal-left':
      'A crate do projeto final sem a resposta para a cláusula `miss`. A lição “As provas, e quebrá-las” diz que a tática padrão faz tudo exceto essa única meta.',
    'sift-skips-positions':
      'A segunda mudança de “Agora quebre-o”: i += 1 vira i += 2. A lição diz que find então fica com uma meta aberta, a do invariante.',
    'sift-without-miss':
      'A terceira mudança de “Agora quebre-o”: find perde a cláusula `miss` e retorna None na hora, e as provas perdem o que diziam sobre find. A lição diz que isso passa.',
    'take-first': 'O contrato do exercício “Pegar da frente”, em um corpo que remove o primeiro item com Vec::remove.',
    'three-propositions':
      'As três respostas do exercício “Traduza para AnTT”, cada uma como o requires de uma função que tem o que ela nomeia. Isso mostra que o Rattle lê cada uma como uma afirmação.',
    'withdraw-below-zero':
      'O contrato da lição “Valores de Rattle em um contrato” que subtrai, com um corpo que devolve 0 quando a quantia é maior que o saldo. A lição diz que o contrato promete 0 nesse caso.',
  },
};
