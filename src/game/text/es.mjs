// Todas las palabras del juego Stampede! en español.
// Sin traducir: Stampede!, Ra, Rattle y el código: x, a + b, if, u8, %, ≤, ≢, ≡, ×, cross, stampede.
import { plural } from '../../shared/plural.mjs';

export default {
  language: 'Idioma',

  title: 'Stampede! Un juego sobre demostraciones',
  description:
    'Los números bajan corriendo por el camino. Toca los que rompen la regla antes de que lleguen al puente. Hasta que vengan 256 a la vez y solo una demostración pueda ayudar.',

  intro: 'Toca los números que rompen la regla <span>antes de que lleguen al puente.</span>',
  play: 'Jugar',
  endlessRounds: 'Rondas infinitas',
  puzzles: 'Mejor puzles tranquilos',
  startPage: 'Inicio',

  noScript: { why: 'Este juego necesita JavaScript y está desactivado en tu navegador.', link: 'Ir al inicio' },

  labels: { canvas: 'El camino al puente con corredores numerados', otherPages: 'Otras páginas', pause: 'Pausa' },

  script: {
    sound: 'Sonido',
    slower: 'Más lento',
    best: (score) => `Récord: ${score}.`,

    prove: {
      button: '¡Demuestra!',
      done: 'Demostrado',
      ready: 'Demuestra',
      notReady: (written, all) => `Demuestra. ${written} de ${all} partes de la prueba están escritas`,
    },

    planks: (left, all) => `Quedan ${left} de ${all} tablas`,
    across: (n) => `${n} pasaron`,

    rules: {
      small: {
        title: (n) => `Menor que ${n}`,
        road: (n) => `< ${n}`,
        no: (x, n) => `${x} no es menor que ${n}.`,
        yes: (x, n) => `${x} es menor que ${n}.`,
        explain: (n) => `x es el número del corredor. El puente pide que x sea menor que ${n}.`,
      },
      upto: {
        title: (n) => `${n} o menor`,
        road: (n) => `hasta ${n}`,
        no: (x, n) => `${x} es mayor que ${n}.`,
        yes: (x, n) => `${x} es menor que ${n}.`,
        allowedNow: (n) => `${n} ahora vale.`,
        equal: (n) => `${n} no es mayor que ${n}.`,
        explain: (n) => `≤ significa «menor o igual», así que ${n} también pasa.`,
      },
      not: {
        title: (n) => `Cualquiera salvo ${n}`,
        road: (n) => `no ${n}`,
        no: (n) => `${n} es el único número que no puede pasar.`,
        yes: (x, n) => `${x} no es ${n}.`,
        explain: (n) => `≢ significa «no es igual». Solo ${n} se queda fuera.`,
      },
      even: {
        title: 'Solo pares',
        road: 'pares',
        no: (x) => `${x} es impar.`,
        yes: (x) => `${x} es par.`,
        explain:
          'Los pares acaban en 0, 2, 4, 6 u 8. % es el resto al dividir: 7 % 2 es 1 y 8 % 2 es 0. ≡ significa «es igual a».',
      },
      tens: {
        title: 'Solo 0, 10, 20 …',
        road: '0, 10, 20 …',
        no: (x, digit) => `${x} acaba en ${digit}, no en 0.`,
        yes: (x) => `${x} acaba en 0.`,
        zero: '0 % 10 es 0.',
        explain: 'Estos acaban en 0. % es el resto al dividir: 25 % 10 es 5 y 30 % 10 es 0. ≡ significa «es igual a».',
      },
      between: {
        title: (a, b) => `De ${a} a ${b}`,
        road: (a, b) => `${a} a ${b}`,
        tooSmall: (x, a) => `${x} es menor que ${a}.`,
        tooBig: (x, b) => `${x} es mayor que ${b}.`,
        yes: (x, a, b) => `${x} está entre ${a} y ${b}.`,
        explain: '× entre dos reglas significa «y». Ambas deben cumplirse.',
      },
      place: {
        title: (last) => `Puestos 0 a ${last}`,
        road: (last) => `0 a ${last}`,
        no: (i, last) => `No hay puesto ${i}, el último es ${last}.`,
        yes: (i) => `El puesto ${i} está en la lista.`,
        explain: (count, last) => {
          const inWords = { 3: 'tres', 4: 'cuatro', 5: 'cinco', 6: 'seis', 7: 'siete' }[count];
          return `Cada corredor tiene un puesto, en negrita bajo la caja. Contamos desde 0, así que el último de ${inWords} puestos es ${last}.`;
        },
      },
      sum: {
        title: 'Juntos, 255 o menos',
        road: 'hasta 255',
        no: (a, b, sum) => `${a} + ${b} es ${sum}, más de 255.`,
        yes: (a, b, sum) => `${a} + ${b} es solo ${sum}.`,
        explain: 'Cada corredor lleva dos números. Un u8 acaba en 255; si a + b es mayor, no cabe.',
      },
      order: {
        title: 'El primero no es mayor',
        road: 'low, high',
        no: (a, b) => `${a} es mayor que ${b}.`,
        yes: (a, b) => `${a} es menor que ${b}.`,
        equal: (a) => `${a} y ${a} son iguales, y eso vale.`,
        explain: 'Cada corredor tiene dos números, low y high. ≤ deja pasar a los iguales.',
      },
      nobody: {
        title: 'Menor que 0',
        road: '< 0',
        no: (x) => `${x} no es menor que 0. Nadie lo es.`,
        explain: 'Piensa antes de tocar. ¿Quién puede pasar aquí?',
        after: 'Nadie pudo pasar. Una regla imposible de cumplir es inútil, incluso con una prueba perfecta.',
      },
      everybody: {
        title: '255 o menor',
        road: 'hasta 255',
        yes: (x) => `${x} vale. Un u8 nunca es mayor que 255.`,
        explain: 'Piensa antes de tocar. x es un u8, va de 0 a 255.',
        after: 'Todos pueden pasar: un u8 nunca pasa de 255. Esa regla no pedía nada.',
      },
    },

    pops: {
      close: (points) => `¡Cerca! +${points}`,
      saved: (points) => `¡Uf! +${points}`,
      double: (points) => `¡Doble! +${points}`,
      strike: (points) => `¡Pleno! +${points}`,
      oops: '¡Uy!',
      lazy: (points) => `¡Suficiente! +${points}`,
      turnBack: (n, points) =>
        plural('es', n, {
          one: `¡${n} atrás! +${points}`,
          many: `¡${n} atrás! +${points}`,
          other: `¡${n} atrás! +${points}`,
        }),
    },

    say: {
      stop42: { tap: '¡Para al 42! Tócalo.', keys: '¡Para al 42! Pulsa ↓.' },
      let3Cross: '¡Sí! Ahora el 3. Es menor que 10, déjalo pasar.',
      keep3: 'No, ¡deja pasar al 3! Es menor que 10.',
      lessonDone: '¡Bien! Cada acierto me da tiempo para escribir la prueba. ¡Frena a los malos!',

      waves: [
        '¡Toca a todos los que rompan la regla!',
        '¡Dales en la franja amarilla para ganar más puntos!',
        'Al que golpeas derriba a los malos que vienen detrás.',
        'Fíjate en el último dígito.',
        'Cuidado, algunos cambian de carril.',
      ],

      proofAsGift: '¡Mi prueba está lista! Y ahí vienen…',
      tooMany: { tap: '¡Demasiados! Pulsa «¡Demuestra!».', keys: '¡Demasiados! Pulsa espacio.' },
      proofReady: { tap: 'Prueba lista. ¡Pulsa «¡Demuestra!»!', keys: 'Prueba lista. ¡Pulsa espacio!' },
      proofStillReady: {
        tap: 'La prueba sigue lista. ¡Pulsa «¡Demuestra!»!',
        keys: 'La prueba sigue lista. ¡Pulsa espacio!',
      },
      proved: '¡Demostrado! Solo los buenos pasan el nuevo «if». ¡Tócalos para puntos extra!',

      sorry: (number, why) => `¡Perdón, ${number}! ${why}`,
      unchecked: (why) => `El puente no comprueba. ${why}`,
      hidden: '¡Espera! Aún no veo el número.',

      lazy: (points) => `Ese lento sí tenía permiso. ¡${points} puntos por esperar!`,
      boxesFell: (last) => `¡Se cayeron cajas! Ahora el último puesto es ${last}.`,

      wellDone: ['¡Bien hecho!', '¡Buen trabajo!', '¡El puente sigue en pie!'],
      didNotLook: '¿Ves? No miré ni a uno solo.',
      mendedPlank: 'Te arreglé una tabla.',
      mendedCracks: 'Arreglé las grietas.',
      mendedRound: '¡Sin fallos! Así que arreglé algo.',

      allAtOnce: '¡Los 256 a la vez! ¡Rápido, toca!',
      smallerThan200: (x) => `¡${x} es menor que 200!`,
      stop: (caught) => `¡Alto! Atrapaste ${caught} de 56. Nadie puede a mano. ¡Demuéstralo!`,
      openRoad: '¡Demostrado! El «if» manda a casa a los malos. Nadie tiene que vigilar.',
    },

    cards: {
      sign: {
        over: 'El puente pide',
        mayCross: 'Puede pasar',
        tapIt: '¡Tócalo!',
        keys: 'Teclas: ← ↓ → golpean al primero de cada carril. Espacio es «¡Demuestra!».',
        go: '¡Vamos!',
      },
      pause: {
        title: 'Pausa',
        rules: 'Toca a los que rompen la regla. Ganas más en la franja amarilla. Un fallo agrieta una tabla.',
        proof: 'Cada acierto da tiempo a Ra para escribir la prueba. Cuando esté lista, pulsa «¡Demuestra!».',
        keys: 'Teclas: ← ↓ → golpean al primero de un carril. Espacio es «¡Demuestra!», P es pausa.',
        goOn: 'Seguir',
        stop: 'Salir de la partida',
      },
      lost: {
        title: 'Se acabó el puente',
        tappedGoodOne: (why) => `Tocaste uno bueno. ${why}`,
        again: (wave) => `Reintentar oleada ${wave}`,
        back: 'Volver al principio',
        newBest: (round) => `¡Nuevo récord! Llegaste a la ronda ${round}.`,
        notBest: (round, missing, points) =>
          plural('es', missing, {
            one: `Llegaste a la ronda ${round}. ¡Solo ${points} punto más para un récord!`,
            many: `Llegaste a la ronda ${round}. ¡Solo ${points} puntos más para un récord!`,
            other: `Llegaste a la ronda ${round}. ¡Solo ${points} puntos más para un récord!`,
          }),
        playAgain: 'Jugar otra vez',
      },

      big: {
        ready: '¡Se te da bien! Pero un u8 puede ir de 0 a 255, y ahora vienen los 256 <strong>a la vez</strong>.',
        start: '¡Que vengan!',
      },
      fail: {
        stamp: 'No compila',
        why: '<code>cross</code> pide <code>x &lt; 200</code>, y quien la llama debe asegurarlo. <code>stampede</code> no lo hace: acepta cualquier x. La compilación se detiene y el programa nunca arranca.',
        check: 'Compruébalo primero con «if»',
      },
      builds: {
        stamp: 'Compila',
        why: 'Dentro del <code>if</code>, x siempre es menor que 200. Basta con eso: la prueba cubre los 256 números de una vez, antes de que nadie corra.',
        open: '¡Abre el camino!',
      },
      end: {
        title: '¡Los 200 llegaron!',
        missed: (watched, missed) => {
          const runners = plural('es', watched, {
            one: `${watched} corredor`,
            many: `${watched} corredores`,
            other: `${watched} corredores`,
          });
          const badOnes = plural('es', missed, {
            one: `${missed} malo`,
            many: `${missed} malos`,
            other: `${missed} malos`,
          });
          return `Vigilaste ${runners} a mano y dejaste pasar ${badOnes}.`;
        },
        stopped: (watched, stopped) => {
          const runners = plural('es', watched, {
            one: `${watched} corredor`,
            many: `${watched} corredores`,
            other: `${watched} corredores`,
          });
          const goodOnes = plural('es', stopped, {
            one: `${stopped} bueno`,
            many: `${stopped} buenos`,
            other: `${stopped} buenos`,
          });
          return `Vigilaste ${runners} a mano sin fallar malos, pero frenaste a ${goodOnes}.`;
        },
        perfect: (watched) => {
          const runners = plural('es', watched, {
            one: `${watched} corredor`,
            many: `${watched} corredores`,
            other: `${watched} corredores`,
          });
          return `Vigilaste ${runners} a mano y no fallaste ninguno. ¡Buena vista!`;
        },
        caughtAll: 'Incluso atrapaste los 56 malos en la última ronda. ¡Guau! Con el «if» nadie tiene que hacerlo.',
        caughtSome: (caught, rest) =>
          `En la última ronda atrapaste ${caught} de los 56 malos. El «if» mandó los otros ${rest} a casa sin vigilar.`,
        caughtNone: 'En la última ronda el «if» mandó los 56 malos a casa, y nadie tuvo que vigilar.',
        proof: (lastRound) =>
          `${lastRound} Ra lo demostró antes de que nadie corriera. La misma prueba serviría para miles de millones.`,
        inARow: 'Racha máxima',
        keepGoing: 'Seguir',
        learn: 'Aprender Rattle',
      },

      pick: {
        over: (round) => `Ronda ${round}`,
        title: '¿Qué cartel eliges?',
        faster: 'Cada ronda es más rápida. Si no fallas, arreglo una tabla.',
        normal: 'Puntos normales',
        double: 'Puntos dobles',
        stop: 'Parar aquí',
      },

      score: 'Puntos',
      bestScore: 'Récord',
    },

    copy: {
      button: 'Copiar resultado',
      done: 'Copiado',
      failed: 'No se pudo copiar',
      lost: (score, round, number) =>
        `Saqué ${score} puntos y llegué a la ronda ${round} en Stampede! Luego me atrapó el ${number}. ¿Puedes superarme?`,
      won: (watched, missed) =>
        `Vigilé ${watched} corredores en Stampede! y se me escaparon ${missed}. La prueba no miró ninguno ni falló ninguno.`,
    },
  },
};
