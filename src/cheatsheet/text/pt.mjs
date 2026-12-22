// Todas as palavras da cola em português.
// `code` entre crases, nomes de arquivo, Rattle, AnTT e símbolos como ≡ ficam como estão.
import { plural } from '../../shared/plural.mjs';

export default {
  title: 'Cola de Rattle',
  description:
    'A linguagem Rattle em um só lugar: promessas, marcas, lógica, táticas, laços, comandos, erros comuns e símbolos para copiar. Pronta para imprimir.',
  languages: 'Idiomas',

  top: {
    heading: 'Cola de Rattle',
    intro: 'O que você consulta toda hora, tudo junto. Deixe aberta enquanto trabalha ou leve com você.',
    startPage: 'Início',
    download: 'Baixar PDF',
    posters: 'Pôster ou mouse pad',
  },

  bar: {
    find: 'Buscar',
    parts: 'Partes',
    example: 'ex.: laço',
    showEverything: 'Mostrar tudo',
    closest: 'Nada aqui tem todas essas palavras. O mais próximo:',
  },

  groups: { 'write-it': 'Escrever', 'say-it': 'Dizer', 'prove-it': 'Provar', 'build-it': 'Compilar' },

  lesson: 'Lição',
  lessonAbout: (part) => `Lição: ${part}`,
  copy: 'Copiar',

  parts: {
    'one-function-three-files': {
      title: 'Uma função, três arquivos',
      search: 'exemplo exemplos olá mundo primeiro simples iniciante básico começo especificação prova max máximo',
      notes: {
        threeFiles:
          'O código, o que você promete e a prova. Esta linha deixa uma tática tentar toda meta. Se uma ficar aberta, prove à mão. O exemplo oficial faz isso para `max`, sem esta linha.',
      },
    },

    promises: {
      title: 'Promessas',
      search: 'contrato contratos promessa cláusula especificação garantia pré-condição pós-condição condição',
      rows: {
        requires: { says: 'Quem chama a função prova P.', search: 'pré-condição antes entrada argumento' },
        ensures: { says: 'Q é verdadeira quando a função retorna.', search: 'pós-condição depois saída resultado' },
        ensuresWithName: { says: 'O mesmo, com nome próprio.' },
        panicsOnlyIf: { says: 'Só pode entrar em pânico se P for verdade.', search: 'pânico erro crash' },
        totalIf: { says: 'Com certeza termina se P for verdade.', search: 'terminar término acabar fim' },
        ghost: { says: 'Um valor que só os contratos veem. Quem chama escolhe.', search: 'variável parâmetro' },
        prove: { says: 'No corpo: prove P aqui e use mais abaixo.', search: 'afirmar asserção fato passo' },
      },
      notes: {
        order:
          'Tudo exceto `prove!` fica entre a assinatura e o corpo, em qualquer ordem. Pode haver vários `requires` e `ensures`. Se uma cláusula tiver mais de uma linha, começa abaixo do `{`.',
      },
    },

    'marks-above-a-function': {
      title: 'Marcas acima da função',
      search: 'marca atributo anotação etiqueta',
      rows: {
        noMark: {
          code: '// sem marca',
          says: 'Pode entrar em pânico ou rodar para sempre, mas a memória é segura. Não imprime salvo com `#![dialect(Rust)]`.',
        },
        neverPanics: { says: 'Não entra em pânico.', search: 'pânico seguro crash' },
        total: { says: 'Não entra em pânico e termina.', search: 'terminar infinito' },
        unconfined: {
          says: 'Pode imprimir com `println!`, ler arquivos e sair.',
          search: 'imprimir saída entrada io olá',
        },
        totalFile: { says: 'No topo do arquivo principal: todas as funções são totais.' },
        partial: { says: 'Esta função não precisa ser total, nem sob `#![total]`.' },
        deriveDrop: {
          says: 'Em um tipo: você pode descartar seus valores. Sem ela, cada um deve ser usado.',
          search: 'destruir liberar memória apagar',
        },
      },
    },

    'names-in-a-contract': {
      title: 'Nomes em um contrato',
      search: 'nome variável valor valores',
      rows: {
        result: { says: 'O que a função retorna. Um par tem `result.0` e `result.1`.', search: 'retornar saída' },
        value: { says: 'O próprio valor, se não for um `&`.' },
        now: { says: 'Para onde aponta um `&`.', search: 'referência ponteiro empréstimo' },
        old: { says: 'Para onde um `&mut` apontava na chamada.', search: 'antes prévio empréstimo mutável' },
        new: { says: 'O que há lá quando o empréstimo termina.', search: 'depois mudado empréstimo mutável' },
        length: {
          says: 'O tamanho de uma lista, nunca `xs.len()`. Com `&`, escreva `length xs.now`.',
          search: 'len tamanho contar elementos lista vetor array slice',
        },
        specs: { says: 'Sua própria `f` em `specs/Lib.antt`.' },
        types: { says: 'A constante `LIMIT` do seu código.', search: 'const' },
        quoted: {
          says: 'Um parâmetro com nome de palavra do AnTT, como data, open ou record.',
          search: 'reservada palavra-chave aspas',
        },
      },
    },

    'what-a-contract-sees': {
      title: 'O que um contrato vê',
      search: 'tipo tipos número números inteiro converter',
      rows: {
        unsigned: {
          says: 'ℕ, números de 0 em diante. Cuidado: `3 - 5` é 0.',
          search: 'inteiro natural sem sinal negativo',
        },
        signed: { says: 'ℤ, com sinais próprios: `x <ℤ pos 100`, `x +ℤ pos 1`.', search: 'inteiro com sinal negativo' },
        bool: { says: 'Bool é um valor. Escreva `result ≡ true`.', search: 'booleano verdadeiro falso' },
        list: { says: 'Uma lista. Com `&`, adicione `.now`.', search: 'array vetor slice listas elementos' },
        string: { says: 'Uma lista de bytes. Com `&`, adicione `.now`.', search: 'string texto caracteres' },
        pair: { says: 'Um par, com `.0` e `.1`.', search: 'tupla' },
        box: { says: 'Só o T.', search: 'ponteiro heap' },
      },
    },

    'saying-it-in-logic': {
      title: 'Dizer em lógica',
      search: 'lógica fórmula proposição matemática',
      rows: {
        equal: { says: 'São iguais.', search: 'igual igualdade mesmo' },
        notEqual: { says: 'Não são iguais.', search: 'diferente desigual' },
        less: {
          says: 'Menor que. No máximo. Para “pelo menos”, vire: `b ≤ a`.',
          search: 'menor maior pequeno grande comparar comparação entre',
        },
        and: { says: 'A e B.', search: 'e ambos conjunção' },
        or: { says: 'A ou B.', search: 'ou disjunção' },
        implies: { says: 'Se A, então B.', search: 'se implica implicação quando' },
        not: { says: 'A é falsa.', search: 'não negação' },
        forAll: { says: 'P vale para todo número i.', search: 'para todo cada qualquer quantificador' },
        exists: { says: 'Existe um número i em que P vale.', search: 'existe algum elemento quantificador' },
        trueAndFalse: { says: 'Sempre verdade. Nunca verdade.' },
      },
    },

    'antt-the-language-of-specs': {
      title: 'AnTT, a linguagem de specs',
      search: 'spec specs sintaxe linguagem',
      rows: {
        call: { says: 'Chama f com x e y, sem vírgulas.', search: 'aplicar argumento função' },
        brackets: { says: 'Entradas maiores vão entre parênteses.' },
        spaces: { says: 'Espaços importam. `a+b` é um nome só.' },
        lambda: { says: 'Uma função pequena sem nome.', search: 'lambda anônima closure' },
        cond: { says: 'a se o teste for verdade, e b se não.', search: 'if else condição' },
        compare: { says: 'Menor, no máximo e igual, como Bool.', search: 'comparar menor número' },
        cons: { says: 'Uma lista que começa com x.', search: 'cabeça primeiro cauda' },
        append: {
          says: 'Junta duas listas. Atenção aos espaços em `[ x ]`.',
          search: 'juntar concatenar adicionar fim',
        },
        elim: { says: 'Olha cada caso, como `match`.', search: 'casos padrão' },
        abbrev: { says: 'Inicia uma definição que contratos usam e provas abrem.', search: 'definir função' },
        importInSpecs: { says: 'Importações. Num `.antt`, até ℕ precisa.', search: 'importar' },
        importInCode: { says: 'Importações num `.rt`.', search: 'importar' },
        importNumbers: { says: 'Números e sinais. `◌` marca onde vai uma entrada.', search: 'importar mais' },
        importLength: { says: 'Não de `std.List`, porque não serve em contratos.', search: 'importar len tamanho' },
      },
    },

    'rattle-asks-for-a-proof-here': {
      title: 'Rattle pede uma prova aqui',
      searchFirst: 'provar prova provas',
      search: 'estouro overflow pânico crash inteiro número automático obrigação meta',
      rows: {
        arithmetic: {
          says: 'O resultado cabe no tipo, sem estouro. O mesmo para `-a`.',
          search: 'estouro somar mais menos subtrair multiplicar aritmética',
        },
        division: { says: 'b não é zero e `a / b` cabe.', search: 'dividir divisão divisor resto módulo zero' },
        shift: { says: 'n é pelo menos 0 e menor que os bits de a.', search: 'deslocamento bits shift' },
        index: { says: 'i está dentro da lista.', search: 'índice fora do limite array slice vetor' },
        range: {
          says: 'Todo o intervalo está dentro. Em texto, não corta um caractere.',
          search: 'intervalo slice substring',
        },
        cast: { says: 'n cabe no novo tipo.', search: 'converter conversão cast' },
        floats: { says: 'Em `f64` ou `f32`: não é NaN (“não é um número”).', search: 'decimal float flutuante' },
      },
      notes: {
        mayNotFit:
          'A soma pode não caber? Defina uma condição com `requires`, teste com `a.checked_add(b)`, use `a.wrapping_add(b)` para dar a volta ao passar do limite ou escolha um tipo maior. Com `#![dialect(Rust)]`, não é preciso provar isso: um estouro ou um índice inválido interrompe o programa.',
      },
    },

    tactics: {
      title: 'Táticas',
      searchFirst: 'provar prova provas',
      search: 'tática resolver solver auto meta lema lemma',
      rows: {
        refl: { says: 'Os dois lados são iguais depois de calculados.', search: 'reflexividade' },
        omega: { says: 'Mais, menos e comparações. Tente primeiro.', search: 'aritmética linear desigualdade números' },
        grind: { says: 'Aritmética com equações e casos. Tente depois.' },
        grindQf: {
          says: 'Código com desvios. Mais rápida que `grind`, mas passe entradas ao lema: `grind_qf (lemma x)`.',
        },
        rewrite: { says: 'Troca um lado de uma equação pelo outro.', search: 'reescrever substituir' },
        simp: { says: 'Troca usando a e b de novo e de novo até nada mudar.', search: 'simplificar' },
        omegaWithFacts: { says: 'A mesma `omega`, com a e b como fatos extras.' },
        hole: { says: 'Uma lacuna. A compilação mostra o que falta.', search: 'lacuna falta travado' },
      },
    },

    'a-loop-and-its-invariant': {
      title: 'Um laço e seu invariante',
      search: 'laço laços loop loops invariante for while repetir iteração iterador medida terminar acabar contador',
      captions: { specs: 'specs/Lib.antt, após as importações', measure: 'Um laço while que precisa terminar' },
      notes: {
        inWords:
          'Em palavras: o contado até aqui mais o do resto da lista dá o total, e `count` nunca passa do tamanho da lista.',
        names:
          'Ponha o nome da sua crate no lugar de `spikes`. Um `for` leva o nome da variável: `x` vira `loop-x`, e `x-iterator` é o resto.',
        measure:
          'Vai no mesmo `record { … }`, depois do invariante. É um número que diminui. O laço leva o nome da primeira variável da condição. Aqui `&` é só `now.items`, não `now.items.now`.',
      },
    },

    'a-type-with-a-rule': {
      title: 'Um tipo com uma regra',
      search: 'struct estrutura classe objeto enum dados campo invariante modelo tipos',
      notes: {
        rule: 'Quem cria ou muda um `Even` prova a regra. Os demais podem usar. O modelo diz que contratos veem apenas um número.',
      },
    },

    'files-of-a-project': {
      title: 'Arquivos do projeto',
      searchFirst: 'onde colocar guardar',
      search: 'arquivo pasta projeto instalar configurar começar criar novo versão dependência biblioteca crate bazel',
      rows: {
        main: { says: 'O programa e seus contratos. Uma biblioteca usa `src/lib.rt`.' },
        specs: { says: 'As definições que os contratos usam.' },
        proofs: { says: 'As provas.' },
        invariants: { says: 'O que é verdade em cada laço.' },
        build: { says: 'Nome da crate e dependências. Biblioteca usa `rattle_library`.' },
        module: { says: 'Onde achar Rattle. Um por projeto, na pasta raiz.' },
        bazelVersion: { says: 'A versão certa do Bazel. Copie da pasta do Rattle.' },
      },
    },

    commands: {
      title: 'Comandos',
      search: 'comando rodar executar compilar compilador teste conferir terminal cargo bazel',
      rows: {
        dev: { says: 'Enquanto trabalha. Mostra as metas ainda abertas.' },
        devOnly: { says: 'Só funções cujo nome começa com PREFIX.' },
        devTests: { says: 'Olhada rápida nos seus `#[test]`. Não é a checagem real.' },
        build: { says: 'A checagem real. Os comandos `.dev` não contam.' },
        run: { says: 'A checagem real, e depois roda o programa.' },
        test: { says: 'Roda seus `#[test]`. TEST é o nome de uma regra `rattle_test` no BUILD.bazel.' },
        unproved: { says: 'Pula todas as provas, sem garantias. Precisa de mais opções do README do Rattle.' },
      },
    },

    'when-it-doesnt-work': {
      title: 'Quando não funciona',
      search: 'erro erros mensagem falha problema quebrado ajuda travado depurar bug aviso compilar',
      rows: {
        staysOpen: { says: 'A meta parece fácil mas não fecha: escreva `abbrev pub f` para a prova ver dentro.' },
        notAField: { says: 'O laço tem outro nome. As metas impressas mostram qual.' },
        mixedNumbers: { says: 'Números com e sem sinal misturados. Use `<ℤ`, `+ℤ` e `pos 5`.' },
        boolAsType: { says: 'Escreva `b ≡ true`, não só `b`.' },
        lost: { says: 'Adicione `#[derive(Drop)]` ao tipo, ou `T: Drop`.' },
        unconfined: { says: 'Você imprime algo. Adicione a marca e deixe as promessas em outra função.' },
        omegaFails: { says: 'Falta um fato ou é mais que aritmética. Leia os valores ou tente `grind`.' },
      },
      notes: {
        nameNotFound:
          'Nome não encontrado? Quase sempre falta um import. Meta de lista segue aberta após push? Use estas linhas no lugar de `default_tactic`:',
      },
    },

    'before-you-call-it-done': {
      title: 'Antes de dizer que acabou',
      search: 'checklist checar pronto revisar fraco bom qualidade completo',
      checklist: [
        'Cada tipo de resultado tem uma promessa.',
        'Tudo que muda está descrito, e também o que fica igual.',
        'Nenhum `requires` é impossível.',
        'Tem `#[total]` se precisar terminar.',
        'Se quebrar o código de propósito, a compilação falha.',
        '`bazel build` termina com código 0.',
      ],
    },

    'signs-to-copy': {
      title: 'Símbolos para copiar',
      search: 'símbolo caractere unicode digitar teclado especial copiar colar seta grego',
      signs: {
        equals: 'igual',
        notEqual: 'diferente',
        atMost: 'no máximo',
        arrow: 'se, para',
        and: 'e',
        or: 'ou',
        not: 'não',
        lambda: 'lambda',
        cons: 'na frente',
        mapsTo: 'dá',
        always: 'sempre',
        never: 'nunca',
        nat: 'nat',
        int: 'int',
        input: 'entrada',
        instance: 'instância',
        name: 'nome',
        level: 'nível',
        chain: 'cadeia',
      },
    },
  },

  end: {
    unofficial:
      'Este site não é oficial. A Anthropic não o fez nem o revisou. Rattle é novinho e sua sintaxe de contratos ainda muda.',
    license: (repository, license) =>
      `Os trechos de código mais longos são do <a href="${repository}">repositório oficial</a>. Copyright 2026 Anthropic PBC, <a href="${license}">Apache License 2.0</a>.`,
    startPage: 'Ir para a página inicial',
  },

  paper: {
    intro: 'O que você consulta toda hora, tudo junto.',
    moreFiles: 'Mais arquivos do projeto',
    howToCopy: 'Para copiar código, use os botões Copiar na página web.',
    unofficial: 'Não oficial: a Anthropic não fez nem revisou esta folha.',
    madeOn: (date) => `Feita em ${date}. Rattle é novinho e sua sintaxe de contratos ainda muda.`,
  },

  script: {
    found: (n) =>
      plural('pt', n, {
        one: `${n} parte`,
        many: `${n} partes, melhores primeiro`,
        other: `${n} partes, melhores primeiro`,
      }),
    foundAloud: (n) =>
      plural('pt', n, {
        one: `Encontrado em ${n} parte.`,
        many: `Encontrado em ${n} partes.`,
        other: `Encontrado em ${n} partes.`,
      }),
    closestAloud: (n) =>
      plural('pt', n, {
        one: `Nada aqui tem todas essas palavras. O mais próximo: ${n} parte.`,
        many: `Nada aqui tem todas essas palavras. O mais próximo: ${n} partes.`,
        other: `Nada aqui tem todas essas palavras. O mais próximo: ${n} partes.`,
      }),
    nothing: (asked) => `Nada sobre “${asked}”. Tente uma palavra, como laço, ou escolha uma parte na lista.`,
    copied: 'Copiado',
    selectIt: 'Selecione para copiar',
    copiedSign: (sign) => `Copiado ${sign}`,
    cannotCopy: 'Este navegador não deixa copiar. Selecione o texto manualmente.',
  },

  search: {
    small:
      'o a os as um uma uns umas de do da dos das no na em e ou para por com sem seu sua meu nosso eu você ele ela nós eles como que onde quando quem qual quais este esta isso esse essa aqui lá',
    soft: '? se mas sobre entre até desde usar usando preciso quero fazer escrever criar dizer mostrar ter colocar muito pouco não consigo nada algo coisa saber aprender significa funciona exemplo rattle jeito',
    optional: 'não',
    failing: {
      lists: [
        [
          'não',
          'nao',
          'nunca',
          'jamais',
          'não quer',
          'não pode',
          'não dá',
          'não deixa',
          'deixou de',
          'parou de',
          'sem',
          'por que não',
          'não está',
          'nem',
        ],
        [
          'funciona',
          'funcionam',
          'compila',
          'compilam',
          'passa',
          'passam',
          'roda',
          'rodando',
          'executa',
          'prova',
          'funcionar',
          'compilar',
          'passar',
          'rodar',
        ],
      ],
      means: 'falha',
    },
    endings: 'es s o a os as ar er ir ado ido ando endo indo mente ção',
    stem: 4,
  },
};
