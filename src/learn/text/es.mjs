// Textos del curso en español.
// Las lecciones están en ../lessons/es/.
import { plural } from '../../shared/plural.mjs';

export default {
  title: 'Aprende Rattle',
  description:
    'Un curso gratuito de Rattle, el lenguaje cuya compilación falla hasta demostrar tus promesas. Para principiantes, con ejercicios y cuestionarios.',
  language: 'Idioma',

  bar: {
    skip: 'Ir a la lección',
    menu: 'Lecciones',
    brand: 'Aprende Rattle',
    brandSpoken: 'Aprende Rattle: Resumen',
    overview: 'Resumen',
    lessons: (n) => plural('es', n, { one: '1 lección', many: `${n} lecciones`, other: `${n} lecciones` }),
  },

  home: {
    compiler: {
      title: 'Cómo comprobamos el código',
      scope:
        'Comprobamos los ejemplos propios del curso con el compilador de Rattle, el compilador de Rust o AnTT. Algunos están hechos para fallar. Los extractos de la documentación se compararon solo como texto.',
      report: 'Leer el informe',
      download: 'Descargar el compilador',
      source: 'Compilado por Rattlify a partir del código fuente intacto de Anthropic.',
    },
    title: 'Un test comprueba una entrada. Una prueba las cubre todas.',
    rattle:
      'Rattle es un nuevo lenguaje de programación de Anthropic. Escribes lo que promete tu código y el programa solo se compila cuando esas promesas están demostradas.',
    course: (lessons, exercises) =>
      `Este curso gratuito empieza desde cero y termina con tu propio programa verificado. ${lessons} lecciones cortas, ${exercises} ejercicios y sin vídeos. Se lee en unas 3 horas.`,
    bridge: (lessons) =>
      `El puente tiene ${lessons} tablas, una por cada lección. Cada meta que cierras coloca la siguiente tabla.`,

    square: {
      label: 'Pruébalo: tests frente a demostración',
      ask: '¿Está bien este <code>max</code>? Cada punto del cuadrado es una entrada, para los 65\u00a0536 pares de números de 0 a 255.',
      pick: 'Elige el código a comprobar',
      runSome: 'Ejecutar 50 tests aleatorios',
      runAll: 'Comprobar cada entrada',
      start: 'Empieza con los tests aleatorios. ¿Encuentran el error?',
      x: 'x de 0 a 255',
      y: 'y de 0 a 255',
      why: 'Tu navegador puede probar todos los pares porque dos números pequeños solo tienen 65\u00a0536. Dos números de 64 bits tienen más pares de los que cualquier ordenador podría probar jamás. Por eso Rattle usa una demostración.',
    },

    learn: {
      title: 'Qué aprenderás',
      points: [
        'Leer un contrato en voz alta y detectar qué olvidó prometer',
        'Escribir código seguro en el modo Rust de Rattle, sin demostraciones',
        'Describir qué debe hacer el código con definiciones cortas en AnTT',
        'Demostrarlo y dejar la parte aburrida al ordenador',
        'Encontrar el dato clave que hace demostrable un bucle',
        'Evaluar qué sigue sin poder prometer un programa «verificado»',
      ],
    },
    need: {
      title: 'Qué necesitas',
      paragraphs: [
        'Conviene haber escrito algo de código en cualquier lenguaje. No hace falta saber Rust ni matemáticas avanzadas. Puedes aprenderlo todo leyendo. Para ejecutar Rattle necesitas un equipo con Linux y paciencia; la <a href="#what-you-need">sección 2</a> trae los detalles.',
        'Rattle es un prototipo de investigación. Sus autores dicen que no tiene mantenimiento y que aún no debe usarse en productos reales. Las ideas durarán mucho más.',
      ],
    },

    content: {
      title: 'Contenido del curso',
      allClosed: 'Cerraste todas las metas. Ya no queda nada por demostrar aquí.',
      size: (lessons, minutes) =>
        `${plural('es', lessons, { one: '1 lección', many: `${lessons} lecciones`, other: `${lessons} lecciones` })}, ${minutes} min`,
      minutes: (n) => `${n} min`,
      again: 'Empezar de nuevo y reabrir metas',
    },

    about: {
      title: 'Sobre este curso',
      text: 'Este curso no es oficial y parte del <a href="repo:">repositorio público de Anthropic</a> tal como estaba el 17 de diciembre de 2026. Comparamos los extractos con los archivos originales; los puntos suspensivos marcan líneas omitidas. Para nuestros propios ejemplos usamos el compilador de Rattle compilado desde ese código fuente, el compilador de Rust o AnTT. Cada etiqueta te indica qué ocurrió. <a href="#how-to-use">Más detalles</a>',
      startPage: 'Ir a la página de inicio',
    },
  },

  sections: {
    start: {
      title: 'Empieza aquí',
      about: 'Qué es Rattle, un contrato que ya puedes leer y qué cubre realmente la palabra «verificado».',
      lessons: {
        'what-is-rattle': 'Qué es Rattle',
        'first-contract': 'Lee tu primer contrato',
        'honest-limits': 'Qué no significa «verificado»',
        'how-to-use': 'Cómo seguir este curso',
      },
    },
    setup: {
      title: 'Prepara tu equipo',
      about: 'Qué necesitas, cómo compilar el compilador y los comandos diarios. Sáltalo si solo quieres leer.',
      lessons: {
        'what-you-need': 'Qué necesitas',
        'build-compiler': 'Compilar el compilador',
        'first-run': 'Ejecuta tu primer programa verificado',
        'new-project': 'Crea tu propio proyecto',
        'daily-commands': 'Los comandos del día a día',
      },
    },
    rust: {
      title: 'Empieza con Rust normal',
      about: 'El Rust que necesitas, propiedad en palabras claras y el dialecto con memoria segura sin demostraciones.',
      lessons: {
        'rust-basics': 'El Rust que necesitas',
        ownership: 'Propiedad y préstamo',
        'rust-dialect': 'Memoria segura sin demostraciones',
        'bank-program': 'Lee un programa completo',
        'rust-practice': 'Práctica: sin pánico',
      },
    },
    contracts: {
      title: 'Contratos',
      about: 'Cómo decir qué necesita una función, qué devuelve y si puede fallar o colgarse.',
      lessons: {
        ensures: 'Lo que promete una función: ensures',
        requires: 'Lo que necesita una función: requires',
        'old-new-now': 'Antes y después: now, old y new',
        marks: 'Pánicos y bucles infinitos',
        'more-clauses': 'Más tipos de cláusulas',
        'weak-contracts': 'Contratos débiles',
      },
    },
    specs: {
      title: 'Especificaciones en AnTT',
      about:
        'La pequeña parte de AnTT que necesitan los contratos: funciones, listas, recursión y proposiciones lógicas.',
      lessons: {
        'antt-basics': 'AnTT desde cero',
        'values-in-clauses': 'Valores de Rattle en un contrato',
        'first-spec': 'Escribe tu primera especificación',
        'lists-recursion': 'Especificaciones sobre listas',
        propositions: 'Decir cosas verdaderas',
      },
    },
    proofs: {
      title: 'Tus primeras demostraciones',
      about: 'Cómo funcionan metas, hechos y respuestas, y cómo dejar la parte aburrida a una táctica.',
      lessons: {
        'goals-and-answers': 'Metas, hechos y respuestas',
        'default-tactic': 'Deja que el ordenador lo haga',
        'which-tactic': 'Qué táctica usar',
        holes: 'Trabaja con el compilador: huecos',
        'prove-macro': 'Fija un hecho una vez: prove!',
        'prove-min': 'Práctica: verifica min',
      },
    },
    arithmetic: {
      title: 'Aritmética sin sorpresas',
      about: 'Por qué cada suma te hace una pregunta y tres buenas formas de responder.',
      lessons: {
        'every-plus': 'Cada suma es una pregunta',
        'three-answers': 'Tres formas de responder',
        'average-practice': 'Práctica: un promedio correcto',
      },
    },
    loops: {
      title: 'Bucles',
      about: 'El único sitio donde Rattle pide una idea tuya: qué sigue siendo cierto en el bucle y por qué termina.',
      lessons: {
        'why-invariants': 'Por qué los bucles piden tu ayuda',
        'count-loop': 'Un bucle for, paso a paso',
        'while-measure': 'Bucles while y medidas',
        induction: 'Lemas por inducción',
        'loop-practice': 'Práctica: halla el invariante',
      },
    },
    ownership: {
      title: 'Propiedad en detalle',
      about: 'Rattle es más estricto que Rust con valores que salen de ámbito. Aquí tienes por qué y cómo manejarlo.',
      lessons: {
        'linear-types': 'Lineal, Drop y Copy',
        consuming: 'Consumir un valor',
        'mut-contracts': 'Contratos para datos que cambian',
      },
    },
    types: {
      title: 'Tipos que cumplen promesas',
      about: 'Pon una regla en un tipo una sola vez y deja que cada método confíe en ella.',
      lessons: {
        'invariants-models': 'Invariantes y modelos',
        'ghost-traits': 'Traits con especificación',
        'generics-closures': 'Genéricos y clausuras',
      },
    },
    advanced: {
      title: 'Recorrido avanzado',
      about: 'Archivos, hilos, asincronía, decimales y punteros crudos. Por ahora solo hace falta reconocerlos.',
      lessons: {
        'io-contracts': 'Promesas de entrada y salida',
        'threads-locks': 'Hilos y candados',
        'async-cancel': 'Asincronía y cancelación',
        'floats-simd': 'Decimales y vectores rápidos',
        'unsafe-code': 'Punteros crudos y pruebas manuales',
      },
    },
    trouble: {
      title: 'Cuando no funciona',
      about: 'Cómo leer errores y una rutina tranquila para metas que no se cierran.',
      lessons: {
        'read-errors': 'Leer un mensaje de error',
        'open-goals': 'Rutina para metas abiertas',
        'error-table': 'Problemas comunes y soluciones',
      },
    },
    trust: {
      title: 'Qué significa «verificado»',
      about: 'En qué debes seguir confiando y cómo una prueba verdadera puede engañarte.',
      lessons: {
        'trusted-base': 'En qué sigues confiando',
        misleading: 'Contratos engañosos',
        'axioms-and-ffi': 'Axiomas y código externo',
      },
    },
    project: {
      title: 'Proyecto final: sift',
      about: 'Construye un crate verificado desde la idea hasta su última prueba, y revisa dos reales.',
      lessons: {
        'capstone-brief': 'El encargo y el plan',
        'capstone-code': 'Contratos, especificación y código',
        'capstone-invariants': 'Los invariantes',
        'capstone-proof': 'Las pruebas, y romperlas',
        'case-studies': 'Dos programas reales',
      },
    },
    finish: {
      title: 'Final',
      about: 'Ponte a prueba y guarda la chuleta y el glosario para después.',
      lessons: {
        'final-quiz': 'Cuestionario final',
        'cheat-sheet': 'Chuleta',
        glossary: 'Glosario',
        'next-steps': 'Por dónde seguir',
      },
    },
  },

  lesson: {
    section: (n, title) => `Sección ${n}: ${title}`,
    goal: (goal) => `<b>Meta:</b> ${goal}`,
    notTranslated: 'Nadie ha traducido esta lección todavía, así que aparece en inglés.',
    table: 'Tabla',
    hint: 'Mostrar una pista',
    solution: 'Mostrar la solución',
    quiz: 'Comprueba lo aprendido',
    finalQuiz: 'Las preguntas',
    check: 'Comprobar respuesta',
    answer: 'Respuesta',
    done: 'Marcar esta meta como cerrada',
    cite: 'Copiar cita',
    credit: 'Incluir la fuente al copiar pasajes largos',
    links: 'Lección anterior y siguiente',
    previous: 'Anterior',
    next: 'Siguiente',
    backTo: 'Volver a',
    overview: 'Resumen del curso',
  },

  code: {
    terminal: 'Terminal',
    output: 'Salida',
    error: 'Mensaje de error',
    goal: 'Una meta abierta',
    signs: 'Símbolos',
    fromRepository: 'Del repositorio',
    notCompiled: { line: 'Ejemplo del curso, sin compilar', more: 'Escrito para este curso. No se ha compilado.' },
    runsAsRust: {
      line: 'Ejecutado como Rust para este curso',
      more: 'Compilado y ejecutado como Rust normal, no con el compilador de Rattle.',
    },
    rustRefuses: { line: 'Rust rechaza esto' },
    // The six below stand above code that the real tools have checked. verification/REPORT.md lists each check.
    checkedByRattle: {
      line: 'Comprobado con el compilador de Rattle',
      more: 'Escrito para este curso. El compilador de Rattle lo compiló con sus demostraciones.',
    },
    checkedByRattleInContext: {
      line: 'Comprobado con el compilador de Rattle, en contexto',
      more: 'Escrito para este curso. El compilador de Rattle lo compiló con sus demostraciones dentro de un pequeño crate que añade lo que falta en este fragmento.',
    },
    rattleRefuses: {
      line: 'Rattle rechaza esto',
      more: 'Escrito para este curso. El compilador de Rattle lo rechaza por el motivo que explica la lección.',
    },
    checkedByAntt: { line: 'Comprobado con AnTT', more: 'Escrito para este curso. AnTT lo acepta.' },
    checkedByAnttInContext: {
      line: 'Comprobado con AnTT, en contexto',
      more: 'Escrito para este curso. AnTT lo acepta con las importaciones que necesita.',
    },
    builtByBazel: {
      line: 'Compilado con Bazel y el compilador de Rattle',
      more: 'Escrito para este curso. Bazel compiló el proyecto del que forma parte este archivo con el compilador de Rattle.',
    },
  },

  script: {
    pageTitle: (lesson) => `${lesson} | Aprende Rattle`,

    dark: 'Modo oscuro',
    light: 'Modo claro',
    plain: 'Diseño sencillo',
    canyon: 'Diseño cañón',

    progress: (closed, all) => `${closed} de ${all}<span> metas cerradas</span>`,
    goalClosed: 'Meta cerrada:',
    closeGoal: 'Cerrar meta y seguir',
    closeLastGoal: 'Cerrar esta meta',
    reopenGoal: 'Reabrir esta meta',
    reopenAll: '¿Reabrir todas las metas? Se borrará tu progreso en este curso.',

    start: 'Empezar la primera lección',
    goOn: (lesson) => `Seguir: ${lesson}`,
    openCheatSheet: 'Abrir la chuleta',

    copy: 'Copiar',
    copied: 'Copiado',
    copyYourself: 'Selecciona el texto para copiarlo',

    quiz: {
      choose: 'Elige una respuesta primero.',
      right: 'Correcto.',
      wrong: 'No del todo. Prueba otra.',
      soFar: (right, left) => `${right} correctas al primer intento. Quedan: ${left}.`,
      good: (right, all) => `${right} de ${all} al primer intento. Lo dominas muy bien.`,
      again: (right, all) =>
        `${right} de ${all} al primer intento. Repasa las lecciones de las preguntas falladas y vuelve a intentarlo.`,
    },
    sign: { ask: '?', yes: 'Sí', no: 'No' },

    square: {
      picture: (status) => `Mapa de todas las entradas de max. ${status}`,
      untried: 'Todavía no se ha probado ninguna entrada.',
      newCode: 'Código nuevo. Nada probado aún.',
      checking: 'Comprobando…',
      somePassed: (tried, percent) =>
        `${tried.toLocaleString('es')} entradas probadas y todas pasaron. Es el ${percent} % del cuadrado. ¿Está bien el código?`,
      someFailed: (wrong, tried, x, y, result) =>
        `${wrong.toLocaleString('es')} de ${tried.toLocaleString('es')} entradas dieron mal resultado. Por ejemplo, max(${x}, ${y}) dio ${result}.`,
      allPassed: 'La promesa se cumple para las 65\u00a0536 entradas.',
      oneFailed: (x, y, result) => `La promesa falla en 1 entrada de 65\u00a0536: max(${x}, ${y}) dio ${result}.`,
      manyFailed: (wrong, x, y, result) =>
        `La promesa falla en ${wrong.toLocaleString('es')} entradas. Por ejemplo, max(${x}, ${y}) dio ${result}.`,
    },
  },
};
