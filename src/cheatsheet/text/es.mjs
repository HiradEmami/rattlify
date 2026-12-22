// Todas las palabras de la chuleta en español.
// `code` entre acentos graves, nombres de archivo, Rattle, AnTT y signos como ≡ quedan igual.
import { plural } from '../../shared/plural.mjs';

export default {
  title: 'Chuleta de Rattle',
  description:
    'Rattle en un solo lugar: promesas, marcas, lógica, tácticas, bucles, comandos, errores comunes y símbolos para copiar. Lista para imprimir.',
  languages: 'Idiomas',

  top: {
    heading: 'Chuleta de Rattle',
    intro: 'Lo que consultas una y otra vez, todo junto. Déjala abierta al trabajar o llévala contigo.',
    startPage: 'Inicio',
    download: 'Descargar PDF',
    posters: 'Póster o alfombrilla',
  },

  bar: {
    find: 'Buscar',
    parts: 'Partes',
    example: 'ej.: bucle',
    showEverything: 'Mostrar todo',
    closest: 'Nada contiene todas esas palabras. Lo más cercano:',
  },

  groups: { 'write-it': 'Escribir', 'say-it': 'Expresar', 'prove-it': 'Demostrar', 'build-it': 'Compilar' },

  lesson: 'Lección',
  lessonAbout: (part) => `Lección: ${part}`,
  copy: 'Copiar',

  parts: {
    'one-function-three-files': {
      title: 'Una función, tres archivos',
      search: 'ejemplo ejemplos hola mundo primero simple principiante básico inicio especificación prueba max máximo',
      notes: {
        threeFiles:
          'El código, lo que prometes y la demostración. Esta línea deja que una táctica pruebe cada meta. Si alguna queda abierta, la demuestras a mano. El ejemplo oficial lo hace para `max` sin esta línea.',
      },
    },

    promises: {
      title: 'Promesas',
      search:
        'contrato contratos promesa cláusula cláusulas especificación garantía precondición postcondición condición',
      rows: {
        requires: { says: 'Quien llama a la función demuestra P.', search: 'precondición antes entrada argumento' },
        ensures: { says: 'Q es cierta cuando la función devuelve.', search: 'postcondición después salida resultado' },
        ensuresWithName: { says: 'Lo mismo, con un nombre propio.' },
        panicsOnlyIf: { says: 'Solo puede entrar en pánico si P es cierta.', search: 'pánico fallo crash' },
        totalIf: { says: 'Termina seguro si P es cierta.', search: 'terminar terminación acabar fin' },
        ghost: { says: 'Un valor que solo ven los contratos. Quien llama lo elige.', search: 'variable parámetro' },
        prove: {
          says: 'Dentro del cuerpo: demuestra P aquí y úsala más abajo.',
          search: 'afirmar aserción hecho paso',
        },
      },
      notes: {
        order:
          'Todo salvo `prove!` va entre la firma y el cuerpo, en cualquier orden. Puedes tener varios `requires` y `ensures`. Si una cláusula ocupa más de una línea, empieza debajo de su `{`.',
      },
    },

    'marks-above-a-function': {
      title: 'Marcas sobre una función',
      search: 'marca atributo atributos anotación etiqueta',
      rows: {
        noMark: {
          code: '// sin marca',
          says: 'Puede entrar en pánico o no acabar, pero la memoria es segura. No puede imprimir salvo con `#![dialect(Rust)]`.',
        },
        neverPanics: { says: 'No entra en pánico.', search: 'pánico seguro crash' },
        total: { says: 'No entra en pánico y termina.', search: 'terminar terminación infinito' },
        unconfined: {
          says: 'Puede imprimir con `println!`, leer archivos y salir.',
          search: 'imprimir salida entrada io hola',
        },
        totalFile: { says: 'Arriba del archivo principal: todas las funciones son totales.' },
        partial: { says: 'Esta función no tiene que ser total, ni bajo `#![total]`.' },
        deriveDrop: {
          says: 'En un tipo: puedes descartar sus valores. Sin ella, cada uno debe usarse.',
          search: 'destruir liberar memoria borrar sin usar',
        },
      },
    },

    'names-in-a-contract': {
      title: 'Nombres en un contrato',
      search: 'nombre variable variables valor valores',
      rows: {
        result: {
          says: 'Lo que devuelve la función. Un par tiene `result.0` y `result.1`.',
          search: 'devolver retorno salida',
        },
        value: { says: 'El valor en sí, si no es un `&`.' },
        now: { says: 'Adónde apunta un `&`.', search: 'referencia puntero préstamo' },
        old: { says: 'Adónde apuntaba un `&mut` al llamar.', search: 'antes previo primero préstamo mutable' },
        new: { says: 'Lo que hay ahí al terminar el préstamo.', search: 'después cambiado préstamo mutable' },
        length: {
          says: 'La longitud de una lista, nunca `xs.len()`. Con `&`, escribe `length xs.now`.',
          search: 'len tamaño contar elementos lista vector array slice',
        },
        specs: { says: 'Tu propia `f` en `specs/Lib.antt`.' },
        types: { says: 'La constante `LIMIT` de tu código.', search: 'const' },
        quoted: {
          says: 'Un parámetro llamado como una palabra de AnTT, como data, open o record.',
          search: 'reservada clave comillas',
        },
      },
    },

    'what-a-contract-sees': {
      title: 'Qué ve un contrato',
      search: 'tipo tipos número números entero enteros convertir',
      rows: {
        unsigned: { says: 'ℕ, números desde 0. Ojo: `3 - 5` es 0.', search: 'entero natural sin signo resta negativo' },
        signed: {
          says: 'ℤ, con signos propios: `x <ℤ pos 100`, `x +ℤ pos 1`.',
          search: 'entero con signo negativo resta',
        },
        bool: { says: 'Bool es un valor. Escribe `result ≡ true`.', search: 'booleano verdadero falso' },
        list: { says: 'Una lista. Con `&`, añade `.now`.', search: 'array vector slice listas elementos' },
        string: { says: 'Una lista de bytes. Con `&`, añade `.now`.', search: 'cadena texto caracteres' },
        pair: { says: 'Un par, con `.0` y `.1`.', search: 'tupla' },
        box: { says: 'Solo el T.', search: 'puntero heap' },
      },
    },

    'saying-it-in-logic': {
      title: 'Expresarlo en lógica',
      search: 'lógica fórmula proposición matemáticas',
      rows: {
        equal: { says: 'Son iguales.', search: 'igual igualdad mismo' },
        notEqual: { says: 'No son iguales.', search: 'distinto diferente desigual' },
        less: {
          says: 'Menor que. Como máximo. Para «al menos», dale la vuelta: `b ≤ a`.',
          search: 'menor mayor pequeño grande comparar comparación entre',
        },
        and: { says: 'A y B.', search: 'y ambos conjunción' },
        or: { says: 'A o B.', search: 'o disyunción' },
        implies: { says: 'Si A, entonces B.', search: 'si implica implicación cuando' },
        not: { says: 'A es falsa.', search: 'no negación' },
        forAll: { says: 'P es cierta para todo número i.', search: 'para todo cada cualquier cuantificador' },
        exists: { says: 'Existe un número i donde P es cierta.', search: 'existe algún elemento cuantificador' },
        trueAndFalse: { says: 'Siempre cierto. Nunca cierto.' },
      },
    },

    'antt-the-language-of-specs': {
      title: 'AnTT, el lenguaje de specs',
      search: 'spec specs sintaxis lenguaje',
      rows: {
        call: { says: 'Llama a f con x e y, sin comas.', search: 'aplicar argumento función' },
        brackets: { says: 'Las entradas largas van entre paréntesis.' },
        spaces: { says: 'Los espacios importan. `a+b` es un solo nombre.' },
        lambda: { says: 'Una pequeña función sin nombre.', search: 'lambda anónima clausura' },
        cond: { says: 'a si la prueba es cierta, y b si no.', search: 'if else condición' },
        compare: { says: 'Menor, menor o igual e igual, como Bool.', search: 'comparar menor número' },
        cons: { says: 'Una lista que empieza con x.', search: 'cabeza primero cola' },
        append: { says: 'Une dos listas. Ojo a los espacios en `[ x ]`.', search: 'unir concatenar añadir final' },
        elim: { says: 'Mira cada caso, como `match`.', search: 'casos patrón' },
        abbrev: { says: 'Inicia una definición que contratos usan y pruebas inspeccionan.', search: 'definir función' },
        importInSpecs: { says: 'Importaciones. En `.antt`, hasta ℕ necesita una.', search: 'importar' },
        importInCode: { says: 'Importaciones en un `.rt`.', search: 'importar' },
        importNumbers: { says: 'Números y signos. `◌` marca dónde va una entrada.', search: 'importar más' },
        importLength: { says: 'No de `std.List`, porque no encaja en un contrato.', search: 'importar len tamaño' },
      },
    },

    'rattle-asks-for-a-proof-here': {
      title: 'Rattle pide una prueba aquí',
      searchFirst: 'demostrar prueba pruebas demostración',
      search: 'desbordamiento overflow pánico crash entero número automático obligación meta',
      rows: {
        arithmetic: {
          says: 'El resultado cabe en el tipo, sin desbordamiento. Igual para `-a`.',
          search: 'desbordamiento sumar más menos restar multiplicar aritmética',
        },
        division: { says: 'b no es cero y `a / b` cabe.', search: 'dividir división divisor resto módulo cero' },
        shift: { says: 'n es al menos 0 y menor que los bits de a.', search: 'desplazamiento bits shift' },
        index: { says: 'i está dentro de la lista.', search: 'índice fuera de rango array slice vector' },
        range: { says: 'Todo el rango está dentro. En texto, no corta un carácter.', search: 'rango slice subcadena' },
        cast: { says: 'n cabe en el nuevo tipo.', search: 'convertir conversión cast' },
        floats: { says: 'En `f64` o `f32`: no es NaN («no es un número»).', search: 'decimal float flotante' },
      },
      notes: {
        mayNotFit:
          '¿Puede no caber? Pídelo con `requires`, prueba con `a.checked_add(b)`, reinicia en 0 con `a.wrapping_add(b)` o usa un tipo mayor. Con `#![dialect(Rust)]` no hay prueba: un desbordamiento o índice malo detiene el programa.',
      },
    },

    tactics: {
      title: 'Tácticas',
      searchFirst: 'demostrar prueba pruebas demostración',
      search: 'táctica resolver solver auto meta lema lemma',
      rows: {
        refl: { says: 'Ambos lados coinciden tras calcular.', search: 'reflexividad' },
        omega: {
          says: 'Más, menos y comparaciones. Pruébala primero.',
          search: 'aritmética lineal desigualdad números',
        },
        grind: { says: 'Aritmética con ecuaciones y casos. Pruébala después.' },
        grindQf: {
          says: 'Código con ramas. Más rápido que `grind`, pero pasa entradas al lema: `grind_qf (lemma x)`.',
        },
        rewrite: { says: 'Sustituye un lado de una ecuación por el otro.', search: 'reescribir reemplazar sustituir' },
        simp: { says: 'Reemplaza con a y b una y otra vez hasta que nada cambia.', search: 'simplificar' },
        omegaWithFacts: { says: 'La misma `omega`, con a y b como hechos extra.' },
        hole: { says: 'Un hueco. La compilación imprime qué falta.', search: 'hueco hueco falta atascado' },
      },
    },

    'a-loop-and-its-invariant': {
      title: 'Un bucle y su invariante',
      search: 'bucle bucles loop loops invariante for while repetir iteración iterador medida terminar acabar contador',
      captions: { specs: 'specs/Lib.antt, tras sus importaciones', measure: 'Un bucle while que debe terminar' },
      notes: {
        inWords:
          'En palabras: lo contado hasta ahora más lo del resto de la lista es el total, y `count` nunca supera la longitud.',
        names:
          'Pon el nombre de tu crate donde dice `spikes`. Un `for` lleva el nombre de su variable: `x` da `loop-x`, y `x-iterator` es lo que queda.',
        measure:
          'Va en el mismo `record { … }`, tras el invariante. Es un número que disminuye. El bucle toma el nombre de la primera variable de su condición. Aquí un `&` es `now.items`, no `now.items.now`.',
      },
    },

    'a-type-with-a-rule': {
      title: 'Un tipo con una regla',
      search: 'struct estructura clase objeto enum datos campo campos invariante modelo tipos',
      notes: {
        rule: 'Quien crea o cambia un `Even` demuestra la regla. Los demás pueden usarla. El modelo dice que los contratos ven solo un número.',
      },
    },

    'files-of-a-project': {
      title: 'Archivos de un proyecto',
      searchFirst: 'dónde poner guardar',
      search:
        'archivo archivos carpeta proyecto instalar configurar empezar crear nuevo versión dependencia biblioteca crate bazel',
      rows: {
        main: { says: 'El programa y sus contratos. Una biblioteca usa `src/lib.rt`.' },
        specs: { says: 'Las definiciones que usan los contratos.' },
        proofs: { says: 'Las demostraciones.' },
        invariants: { says: 'Qué es cierto en cada bucle.' },
        build: { says: 'Nombre del crate y dependencias. Una biblioteca usa `rattle_library`.' },
        module: { says: 'Dónde hallar Rattle. Uno por proyecto, en su carpeta raíz.' },
        bazelVersion: { says: 'La versión correcta de Bazel. Cópiala de la carpeta de Rattle.' },
      },
    },

    commands: {
      title: 'Comandos',
      search: 'comando ejecutar compilar compilador test prueba comprobar terminal cargo bazel',
      rows: {
        dev: { says: 'Mientras trabajas. Muestra las metas aún abiertas.' },
        devOnly: { says: 'Solo funciones cuyo nombre empieza por PREFIX.' },
        devTests: { says: 'Vistazo rápido a tus `#[test]`. No es la comprobación real.' },
        build: { says: 'La comprobación real. Los comandos `.dev` no cuentan.' },
        run: { says: 'La comprobación real, y luego ejecuta el programa.' },
        test: { says: 'Ejecuta tus `#[test]`. TEST es el nombre de una regla `rattle_test` en BUILD.bazel.' },
        unproved: { says: 'Salta todas las pruebas, sin garantías. Necesita más opciones del README de Rattle.' },
      },
    },

    'when-it-doesnt-work': {
      title: 'Cuando no funciona',
      search: 'error errores mensaje falla fallo problema roto ayuda atascado depurar bug advertencia compilar',
      rows: {
        staysOpen: {
          says: 'La meta parece fácil pero sigue abierta: escribe `abbrev pub f` para que la prueba vea dentro.',
        },
        notAField: { says: 'El bucle tiene otro nombre. Las metas impresas lo muestran.' },
        mixedNumbers: { says: 'Se mezclan números con y sin signo. Usa `<ℤ`, `+ℤ` y `pos 5`.' },
        boolAsType: { says: 'Escribe `b ≡ true`, no solo `b`.' },
        lost: { says: 'Añade `#[derive(Drop)]` al tipo, o `T: Drop`.' },
        unconfined: { says: 'Imprimes algo. Añade la marca y deja las promesas en otra función.' },
        omegaFails: { says: 'Falta un hecho o es más que aritmética. Lee los valores impresos o prueba `grind`.' },
      },
      notes: {
        nameNotFound:
          '¿Nombre no encontrado? Casi siempre falta un import. ¿Una meta de lista sigue abierta tras un push? Pon estas líneas en vez de `default_tactic`:',
      },
    },

    'before-you-call-it-done': {
      title: 'Antes de darlo por hecho',
      search: 'lista comprobación checklist listo revisar débil bueno calidad completo',
      checklist: [
        'Cada tipo de resultado tiene una promesa.',
        'Todo lo que cambia está descrito, y también lo que no cambia.',
        'Ningún `requires` es imposible.',
        'Tiene `#[total]` si debe terminar.',
        'Si rompes el código a propósito, falla la compilación.',
        '`bazel build` termina con código 0.',
      ],
    },

    'signs-to-copy': {
      title: 'Símbolos para copiar',
      search: 'símbolo signo carácter unicode escribir teclado especial copiar pegar flecha griego',
      signs: {
        equals: 'igual',
        notEqual: 'distinto',
        atMost: 'máximo',
        arrow: 'si, hacia',
        and: 'y',
        or: 'o',
        not: 'no',
        lambda: 'lambda',
        cons: 'delante',
        mapsTo: 'da',
        always: 'siempre',
        never: 'nunca',
        nat: 'nat',
        int: 'ent',
        input: 'entrada',
        instance: 'instancia',
        name: 'nombre',
        level: 'nivel',
        chain: 'cadena',
      },
    },
  },

  end: {
    unofficial:
      'Este sitio no es oficial. Anthropic no lo hizo ni lo revisó. Rattle es muy nuevo y su sintaxis de contratos aún cambia.',
    license: (repository, license) =>
      `Los fragmentos de código más largos son del <a href="${repository}">repositorio oficial</a>. Copyright 2026 Anthropic PBC, <a href="${license}">Apache License 2.0</a>.`,
    startPage: 'Ir a la página de inicio',
  },

  paper: {
    intro: 'Lo que consultas una y otra vez, todo junto.',
    moreFiles: 'Más archivos de un proyecto',
    howToCopy: 'Para copiar código, usa los botones Copiar en la web.',
    unofficial: 'No oficial: Anthropic no creó ni revisó esta hoja.',
    madeOn: (date) => `Hecha el ${date}. Rattle es muy nuevo y su sintaxis de contratos aún cambia.`,
  },

  script: {
    found: (n) =>
      plural('es', n, { one: '1 parte', many: `${n} partes, mejores primero`, other: `${n} partes, mejores primero` }),
    foundAloud: (n) =>
      plural('es', n, {
        one: 'Encontrado en 1 parte.',
        many: `Encontrado en ${n} partes.`,
        other: `Encontrado en ${n} partes.`,
      }),
    closestAloud: (n) =>
      plural('es', n, {
        one: 'Nada contiene todas esas palabras. Lo más cercano: 1 parte.',
        many: `Nada contiene todas esas palabras. Lo más cercano: ${n} partes.`,
        other: `Nada contiene todas esas palabras. Lo más cercano: ${n} partes.`,
      }),
    nothing: (asked) => `Nada sobre «${asked}». Prueba una palabra, como bucle, o elige una parte de la lista.`,
    copied: 'Copiado',
    selectIt: 'Selecciónalo para copiar',
    copiedSign: (sign) => `Copiado ${sign}`,
    cannotCopy: 'Este navegador no deja copiar. Selecciona el texto manualmente.',
  },

  search: {
    small:
      'el la los las un una unos unas de del al en es son era fue ser estar y o a por para con su sus mi tu nuestro vuestro yo tú él ella nosotros vosotros ellos cómo qué dónde cuándo quién porqué cuál cuáles este esta estos estas ese esa eso allí',
    soft: '? si pero sin sobre entre hasta desde usar usando necesito quiero hacer escribir crear decir mostrar tener poner mucho poco no puedo nada algo cosa saber aprender significa funciona ejemplo rattle forma',
    optional: 'no',
    failing: {
      lists: [
        [
          'no',
          'no me',
          'no se',
          'no logra',
          'no deja',
          'no quiere',
          'no puede',
          'nunca',
          'jamás',
          'ya no',
          'sigue sin',
          'deja de',
          'por qué no',
          'tampoco',
        ],
        [
          'funciona',
          'funcionan',
          'compila',
          'compilan',
          'pasa',
          'pasan',
          'corre',
          'arranca',
          'ejecuta',
          'demuestra',
          'funcionar',
          'compilar',
          'pasar',
          'correr',
        ],
      ],
      means: 'falla',
    },
    endings: 'es s o a os as ar er ir ado ido ando iendo mente ción',
    stem: 4,
  },
};
