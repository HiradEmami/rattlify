// Todas las palabras de "Cinco lenguajes, un puente", en español.
// Sin traducir: nombres de lenguajes, código y salidas (undefined, IndexError, panicked, 1234).
import { plural } from '../../shared/plural.mjs';

export default {
  title: 'Cinco lenguajes, un puente',
  description:
    'Envía cinco lenguajes de programación por un puente al que le falta una tabla y mira qué hace cada uno.',
  language: 'Idioma',
  chooseLanguage: 'Elige un lenguaje',

  bridge: {
    title: 'Cinco lenguajes de programación entran en un puente',
    intro:
      'El puente es una lista de cinco cosas, una en cada tabla. Elige una tabla o desliza y observa. No hay tabla 6.',
    shortIntro: 'El puente es una lista de cinco cosas. No hay tabla 6.',
    rattle:
      'El nuevo es Rattle. Allí debes demostrar que el código cumple lo prometido o nunca se convierte en programa.',
    sendEveryone: 'Enviar a todos a la tabla',
    hint: 'Desliza por las tablas o arrastra la imagen.',
    realLife:
      'Esto pasa en la vida real. En 2014 un fallo llamado <a href="heartbleed">Heartbleed</a> hizo lo que C hace aquí: leyó más allá de sus datos. Permitió sacar contraseñas y claves secretas de servidores web sin dejar rastro.',

    plank: (n) => `Tabla ${n}`,
    missingPlank: 'Tabla 6, falta',

    found: (n) => `La tabla ${n} está ahí. Sin problema.`,
    foundWithProof: (n) => `Demostró que la tabla ${n} existe y cruzó. Misma respuesta, salida más lenta.`,

    missing: {
      ts: 'Camina sobre el aire. Sin error. Solo dice «aquí no hay nada» y lo siguiente falla en silencio.',
      py: 'Cae y una red lo atrapa. Te enteras mientras corre el programa.',
      rs: 'Frena en seco y se detiene. Te enteras mientras corre el programa.',
      c: 'Entra sonámbulo en casa del vecino y coge lo que encuentra. Sin error.',
      ra: '«¿Hay una tabla 6? Demuéstralo», dice la puerta. Nadie puede, así que el programa nunca se crea.',
    },
    wontBuild: 'No compila',

    prove: 'Demuestra',
    proved: 'Demostrado',

    spoken: (name, result, sentence) => `${name}: ${result}. ${sentence}`,
    allFound: (n, value) => `Tabla ${n}: los cinco vuelven con ${value}.`,
    allMissing: 'Tabla 6: TypeScript, undefined; Python, IndexError; Rust, panicked; C, 1234; Rattle, No compila.',

    soundOn: 'Activar sonido',
    soundOff: 'Silenciar',
  },

  counter: {
    title: 'Al contador se le acabaron los números',
    small:
      'Un contador pequeño para en 255. C, Rust y Rattle usan uno aquí y está lleno. Python y TypeScript cuentan mucho más alto por defecto. Ahora llega otro caminante.',
    big: 'Ahora todos tienen un contador grande, en 9\u00a0007\u00a0199\u00a0254\u00a0740\u00a0992. Desde ahí los números normales de TypeScript ya no pueden sumar uno.',

    add: 'Dejar pasar uno más',
    again: 'Mostrar otra vez',
    tryBig: 'Probar número enorme',
    trySmall: 'Volver a 255',

    waiting: 'Esperando en la puerta.',
    prove: 'Demuestra',
    testVersion: 'Test',
    finishedVersion: 'Final',

    withSmall: {
      ts: { result: 'sigue contando', why: 'Sus números normales van mucho más allá de 255.' },
      py: { result: 'sigue contando', why: 'Sus enteros nunca se quedan sin sitio.' },
      rs: { result: 'depende', why: 'Su versión de prueba para con error. La final vuelve a cero.' },
      c: { result: 'vuelve a cero', why: 'El contador da la vuelta y nadie avisa.' },
      ra: { result: 'no compila', why: 'No hay sitio para uno más, así que el programa nunca se crea.' },
    },
    withBig: {
      ts: { result: 'no se movió', why: 'Este número y el siguiente le parecen iguales. Sin error.' },
      py: { result: 'correcto', why: 'Sus números crecen tanto como haga falta.' },
      rs: { result: 'correcto', why: 'Con un contador más grande.' },
      c: { result: 'correcto', why: 'Con un contador más grande.' },
      ra: { result: 'correcto', why: 'Con un contador más grande, tras demostrar que la suma cabe.' },
    },
    named: (name, result) => `${name}: ${result}`,
    spoken: (name, result) => `${name}: ${result}.`,
  },

  judge: {
    title: 'Nada falla y la respuesta está mal',
    wrong:
      'El objetivo es coronar al número mayor. Aquí x es 3 e y es 7, pero el código dice: si x es menor que y, responde x. Uy. Alguien intercambió las respuestas. Arrastra la corona al otro cactus para arreglarlo.',
    right:
      'El objetivo es coronar al número mayor. Aquí x es 3 e y es 7, y ahora el código dice: si x es menor que y, responde y. La corona está en el 7. Arrástrala atrás para volver a ver el error.',
    withMistake: 'Con el error',
    corrected: 'Corregido',
    drawing: 'Dos cactus, uno pequeño con 3 y uno alto con 7, y una corona dorada.',

    no: 'No',
    sign: (name, answer) => `${name} levanta: ${answer}`,
    wrongVerdict:
      'Cuatro jueces coronan al pequeño. El programa corrió, nada falló y nadie avisó. Solo Rattle se niega. Alguien escribió la promesa «la respuesta es el mayor» y el código la rompe.',
    rightVerdict:
      'Cambia las dos respuestas y los cinco coinciden en el 7. Rattle comprueba el código contra la promesa y esta vez el programa se crea.',
  },

  stars: {
    title: 'Una de estas 65\u00a0536 estrellas es un fallo',
    intro:
      'Cada estrella es un par de números para ese trozo de código, de 0 y 0 a 255 y 255. Esta vez acierta siempre salvo en una. Un test prueba una estrella. Frota el cielo para probar estrellas y tratar de encontrarlo.',
    oneTest: 'Hacer 1 test',
    hundredTests: 'Hacer 100 tests',
    prove: 'Demuestra',
    again: 'Esconder fallo',
    drawing: 'Un cielo nocturno con 65\u00a0536 estrellas. Cada estrella representa un posible par de entradas.',

    noTests: 'Aún no hay tests.',
    newBug: 'Se esconde un fallo nuevo. Aún no hay tests.',
    share: (part, digits) =>
      part.toLocaleString('es', { style: 'percent', minimumFractionDigits: digits, maximumFractionDigits: digits }),
    oneTested: (x, y, answer, tests, share) =>
      `¿El mayor de ${x} y ${y}? Dijo ${answer}. Correcto. Probaste ${tests.toLocaleString('es')} de 65\u00a0536, o ${share}.`,
    hundredTested: (tests, share) =>
      `100 tests aleatorios, todos bien. Probaste ${tests.toLocaleString('es')} de 65\u00a0536, o ${share}. El fallo sigue ahí fuera.`,
    rubbed: (tests, share) =>
      plural('es', tests, {
        one: `1 test, correcto. Es el ${share} del cielo. El fallo sigue ahí.`,
        many: `${tests.toLocaleString('es')} tests, todos bien. Es el ${share} del cielo. El fallo sigue ahí.`,
        other: `${tests.toLocaleString('es')} tests, todos bien. Es el ${share} del cielo. El fallo sigue ahí.`,
      }),
    found: (tests) =>
      plural('es', tests, {
        one: '¡Lo encontraste por suerte tras 1 test!',
        many: `¡Lo encontraste por suerte tras ${tests.toLocaleString('es')} tests!`,
        other: `¡Lo encontraste por suerte tras ${tests.toLocaleString('es')} tests!`,
      }),
    unlikely: 'Las probabilidades estaban muy en tu contra.',
    bug: (x, y, wrong) => `¿El mayor de ${x} y ${y}?<br>Dijo ${wrong}. ¡Mal!`,
    proving: 'Demostrando: todas las estrellas a la vez.',
    proofFails:
      'La prueba falla, así que el programa no se crea. Un ordenador podría probar 65\u00a0536 estrellas en un instante, pero números mayores dan demasiadas. Una prueba las cubre todas. Lo difícil: escribir la promesa y la prueba.',
  },

  when: {
    title: '¿Cuándo te enteras?',
    intro:
      'Los mismos tres errores, ordenados por el momento en que alguien te avisa. El número malo solo aparece mientras corre el programa, igual que tu elección de tabla.',
    mistake: 'El error',
    before: 'Antes de correr',
    during: 'Mientras corre',
    never: 'Nadie avisa',
    spokenBefore: 'Antes de correr:',
    spokenDuring: 'Mientras corre:',
    spokenNever: 'Nadie avisa:',
    plank: { title: 'La tabla que falta', text: 'Pedir el elemento 6 en una lista de cinco.' },
    counter: {
      title: 'El contador lleno',
      text: 'Sumar 1 a 255. Python y TypeScript siguen hasta 256, así que ahí no es error.',
    },
    crown: {
      title: 'La corona equivocada',
      text: 'Código que corre sin fallar y elige el menor. Rattle lo atrapa solo porque alguien escribió la promesa. Un test podría pillarlo en los demás, pero aquí nadie lo escribió.',
    },
    testVersion: 'versión de prueba',
    finishedVersion: 'versión final',
    noOne: 'Nadie',
    others:
      'Elegimos tres errores que suelen colarse. TypeScript y Rust atrapan muchos otros antes de correr, como mezclar texto y números. Y si escribes el número malo directo en el código, Rust también se niega a compilar.',
    honest:
      'Ejecutamos los cinco lenguajes nosotros mismos. Para Rattle, compilamos su compilador desde el código fuente de Anthropic y le pasamos los tres errores. Rechazó cada uno. Rattle lo hizo Anthropic.',
  },

  price: {
    title: '¿Entonces por qué no lo usa todo el mundo?',
    intro:
      'Porque demostrar cuesta trabajo y Rattle es un experimento. Sus creadores dicen que tiene fallos conocidos, que no lo mantienen y que no debe usarse en productos reales. Abajo tienes el código que elige el mayor. La versión Rattle es el ejemplo de su guía, dividida en cuatro partes.',
    hours: '4–6 h',
    hoursText:
      'para compilar Rattle desde el código fuente. Puedes saltarte ese paso con <a href="compiler">la descarga de Rattlify para x86-64 Linux</a>.',
    computersText:
      'tipo de ordenador donde corren sus programas: PC de 64 bits con Linux. Ni Windows, ni Mac, ni móviles. Los demás corren casi en todas partes.',
    packagesText: 'colecciones públicas de piezas hechas, llamadas paquetes. Los otros cuatro tienen enormes.',
    lines: (name, n) =>
      plural('es', n, { one: `${name}, 1 línea`, many: `${name}, ${n} líneas`, other: `${name}, ${n} líneas` }),
    parts: {
      code: 'El código',
      promise: 'La promesa que hace',
      meaning: 'Qué significa «larger»',
      proof: 'La prueba de que la cumple',
    },
  },

  pick: {
    title: '¿A quién enviarías a cruzar?',
    intro:
      'Rattle es el único aquí que frena los tres errores antes de que exista el programa. El precio: alguien debe escribir la promesa y la prueba, y Rattle sigue siendo solo un experimento.',
    cards: {
      ts: 'Webs y apps web. Se convierte en JavaScript, corre en todo navegador y atrapa despistes mientras escribes.',
      py: 'Scripts, datos e IA. El camino más rápido de una idea a algo que funciona.',
      rs: 'Software rápido que debe ser seguro y que la gente usa de verdad hoy.',
      c: 'Dispositivos diminutos, sistemas operativos y montañas de código ya escrito.',
      ra: 'Aprender y experimentar. Si una IA escribe el código, una prueba puede revisarlo. No lo uses en productos reales.',
    },
  },

  footer: {
    start: 'Ir a la página de inicio',
    title: 'Cómo se comprobó',
    notes: [
      'Ejecutamos los errores de verdad el 18 de diciembre de 2026 con Python 3.12, Node 24 (para TypeScript), Rust 1.100 y clang 19 (para C). El número malo entraba desde fuera mientras cada programa corría. En la página ves lo que salió. En C leer más allá puede hacer cualquier cosa: aquí devolvió el número vecino y otro día podría fallar.',
      'Ejecutamos Rattle de verdad el 29 de diciembre de 2026, con un compilador que compilamos desde el código fuente de Anthropic. Escribimos cada uno de los tres errores como un pequeño programa en Rattle. El compilador rechazó los tres, y compiló cada uno en cuanto se corrigió el error. <a href="checked">El informe</a> recoge las propias palabras del compilador. El resto de lo que dice esta página sobre Rattle sale de <a href="guide">su guía</a>, <a href="reference">su referencia</a> y <a href="trust">su lista de en qué debes confiar</a>.',
      'Todo usa los ajustes por defecto. Hay opciones más estrictas. TypeScript puede avisar sobre elementos que faltan antes de correr, y los ajustes para proyectos nuevos ya lo activan. Los compiladores de C tienen modos de comprobación. La versión de prueba de Rust (debug) se detiene ante un contador lleno, y la final (release) puede configurarse igual.',
      'Rattle también tiene un modo más laxo, como Rust. Allí un índice malo o un contador lleno solo detienen el programa al ejecutarse.',
      'Existen herramientas de demostración aparte para Rust (Verus, Kani) y para C (Frama-C).',
      'Una prueba solo cubre lo que alguien escribió. Si la promesa está mal, el programa demostrado también está mal.',
      'Esta página no es oficial. Anthropic, la empresa que crea Rattle, no la hizo ni la revisó.',
    ],
  },
};
