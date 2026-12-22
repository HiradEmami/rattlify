// Las palabras de los puzles en español.
// Rattle, Stampede! y el código dentro de <code>…</code> se quedan igual.
import { plural } from '../../shared/plural.mjs';

export default {
  language: 'Idioma',

  title: 'Sé más listo que el ayudante vago',
  description:
    'Ocho puzles tranquilos sobre promesas. El ayudante vago cumple cada promesa con el mínimo esfuerzo. ¿Sabrás pedir las correctas?',

  heading: 'Sé más listo que el ayudante vago',
  how: 'Ocho puzles tranquilos. El ayudante cumple cada promesa trabajando lo menos posible. ¡Haz que lo haga bien!',
  noScript: 'Estos puzles necesitan JavaScript y está desactivado en tu navegador.',

  puzzles: 'Puzles',
  answer: 'Respuesta del ayudante',

  end: {
    text: 'Cuando una IA escribe el código y un ordenador comprueba la prueba, a las personas nos queda una tarea: pedir exactamente lo correcto. Eso acabas de practicar.',
    course: 'Aprender Rattle',
    bridge: 'Cinco lenguajes, un puente',
    again: 'Empezar de nuevo',
  },

  footer: {
    fair: 'El ayudante conoce varios trucos en cada puzle. Tu navegador los prueba de verdad con ejemplos pequeños, primero los más vagos, y muestra el primero que cumple todas tus promesas.',
    game: 'Jugar Stampede!',
    start: 'Ir al inicio',
  },

  script: {
    puzzle: (n, name) => `Puzle ${n}: ${name}`,
    solvedPuzzle: (n, name) => `Puzle ${n}: ${name}, resuelto`,
    count: (solved, all) => `${solved} de ${all} resueltos`,

    wish: (wish) => `<span class="who">Pides:</span> «${wish}»`,
    question: { usual: '¿Qué promesas quieres?', youPromise: '¿Qué prometes a cambio?', youAreLazy: '¿Qué escribes?' },

    button: { ask: 'Pedir al ayudante', type: 'Escribir', next: 'Siguiente puzle', finish: 'Terminar' },

    helper: {
      asleep: 'Zzz… Despiértame cuando estés listo.',
      ready: 'Vale. ¿Eso es todo?',
      youPromise: 'Estoy listo. ¿Qué me prometes?',
      youAreLazy: '¡Te toca! ¿Qué tan vago puedes ser?',
      pickOne: '¡Elige uno primero!',
      lazier: '¡Guau! Eso es aún más vago que yo.',
      tooMuchWork: 'La web dice que sí. ¿Pero a eso llamas vago?',
      notAccepted: 'Ja, con eso la web no te deja entrar.',
      end: 'Me rindo. ¡Piensas en todo!',
    },

    board: {
      empty: 'Aquí verás lo que obtienes.',
      lastAnswer: 'Última respuesta:',
      noPromise: 'No pediste ninguna promesa, así que:',
      trick: 'Todas las promesas se cumplen. Pero mira:',
      stuck: 'Nadie puede hacer esto',
      tryAgain: 'Inténtalo otra vez',
      notLazy: 'No es bastante vago',
      solved: '¡Resuelto! Ahora el ayudante tiene que hacerlo bien.',
      solvedLazily: '¡Resuelto! Imposible ser más vago.',
      end: 'Queda un truco',
      impossible: 'imposible',
      refused: 'No acepto esta lista',
      wanted: 'Querías',
    },
    promisedTooMuch: 'Prometiste demasiado. Ahora el ayudante puede rechazar una lista perfectamente válida.',
    onlyNeeded: (promises) => `Solo necesitabas ${promises.map((promise) => `«${promise}»`).join(' y ')}.`,
    notNeeded: (promise) => `No necesitabas «${promise}». El resto basta.`,
    seeTrick: '¿Quieres ver un truco? Quita una promesa necesaria y pregunta otra vez.',
    seeTrickOfYours: '¿Quieres ver un truco? Promete algo más y pregunta otra vez.',
    more: (section, lesson) => `Más en el curso, sección ${section}: ${lesson}`,

    aloud: { helper: (sentence) => `El ayudante dice: ${sentence}`, row: (name, value) => `${name}: ${value}.` },

    comma: ', ',
    nothing: 'nada',
    empty: 'vacía',

    rounds: {
      biggest: {
        name: 'El número mayor',
        wish: 'Mi lista tiene números hasta 1\u00a0000. ¿Cuál es el mayor?',
        about: 'La respuesta:',
        brought: 'Tu lista',
        got: 'La respuesta',
        promises: {
          atLeast: 'Es al menos tan grande como todos los números de la lista.',
          inList: 'Es uno de los números de la lista.',
          bigger: 'Es mayor que todos los números de la lista.',
        },
        ways: {
          zero: 'Cero. Siempre digo cero.',
          million: '¡Un millón! Supera todo lo de tu lista.',
          first: 'Solo leí el primer número. ¡Está en la lista!',
          honest: 'Vale. Revisaré toda la lista.',
        },
        impossible: { bigger: '¿Mayor que todos y además uno de ellos? Nadie puede hacer eso.' },
        learnt:
          'Una promesa evita que la respuesta sea demasiado pequeña. La otra, que sea inventada. Necesitas ambas mitades.',
        short: 'Pide ambas mitades: no demasiado pequeño y no inventado.',
        word: 'En Rattle, una promesa sobre la respuesta se llama <code>ensures</code>.',
      },

      order: {
        name: 'Ponla en orden',
        wish: 'Ordena mi lista de menor a mayor. Tiene enteros del 0 al 1\u00a0000.',
        about: 'La nueva lista:',
        brought: 'Tu lista',
        got: 'La nueva lista',
        promises: {
          inOrder: 'Va de menor a mayor.',
          asLong: 'Es igual de larga que la lista vieja.',
          hasAll: 'Tiene todos los números que estaban en la lista vieja.',
          sameNumbers: 'Tiene los mismos números que la vieja, cada uno las mismas veces.',
        },
        ways: {
          untouched: 'Aquí tienes tu lista otra vez. Ni la toqué.',
          nothing: 'Una lista vacía. ¡Nada está fuera de orden!',
          zeros: 'Solo ceros. Igual de larga y en orden perfecto.',
          upToThousand: 'Aquí tienes todos los números hasta mil. Los tuyos están ahí.',
          repeatLast: 'Algo salía dos veces. Olvidé cuál, así que repetí el último.',
          honest: 'Vale. La ordenaré de verdad.',
        },
        learnt:
          '«En orden» no dice nada sobre qué hay dentro. «Los mismos números, cada uno las mismas veces» es la mitad que se olvida.',
        short: 'Di qué tiene que haber dentro, no solo cómo luce.',
        word: 'Esta es una trampa famosa y el curso tiene una lección entera sobre ella.',
      },

      guest: {
        name: 'La lista de invitados',
        wish: 'Busca un nombre en la lista. Dime su número o «no está».',
        about: 'La respuesta:',
        brought: 'Buscas',
        got: 'La respuesta',
        names: { ana: 'Ana', ben: 'Beto', cleo: 'Clara', dora: 'Dora' },
        search: (name, names) => `${name}, en la lista ${names}`,
        searchNobody: (name) => `${name}, en la lista sin nadie`,
        place: (n) => `número ${n}`,
        notThere: '«no está»',
        promises: {
          hit: 'Si es un número, el nombre tiene ese número en la lista.',
          miss: 'Si es «no está», el nombre no está en la lista.',
          alwaysNumber: 'Siempre es un número, nunca «no está».',
        },
        ways: {
          notThere: 'No está. Ni siquiera miré.',
          numberOne: 'Número 1. ¡Todos son el número 1!',
          honest: 'Vale. Leeré la lista de arriba abajo.',
        },
        impossible: {
          alwaysNumber: '¿Y si el nombre no está? Entonces ningún número vale, y no me dejas decir «no está».',
        },
        learnt: 'Hay dos tipos de respuesta: un número y «no está». Cada tipo necesita su propia promesa.',
        short: 'Cada tipo de respuesta necesita su propia promesa.',
        word: 'Un ejemplo oficial de Rattle tiene exactamente esas dos promesas: <code>hit</code> (encontrado) y <code>miss</code> (no encontrado).',
      },

      password: {
        name: 'Te toca ser vago',
        wish: 'Una web te pide una contraseña. ¡Haz solo lo mínimo!',
        given: 'La contraseña debe tener:',
        promises: {
          long: 'al menos 8 caracteres',
          capital: 'una mayúscula',
          number: 'un número',
          sign: 'un signo, como ! o ?',
        },
        picks: {
          short: { password: 'Aa1!', says: 'Vaga, pero demasiado corta.' },
          hard: {
            password: 'nK5!pB8?rV2',
            says: 'Cumple las cuatro cosas. ¿Pero quién recuerda eso? Demasiado trabajo para un vago.',
          },
          common: {
            password: 'Clave123!',
            says: 'Cumple las cuatro cosas y es una de las primeras que probaría un ladrón.',
          },
          goats: {
            password: 'siete cabras moradas juegan ajedrez',
            says: '¡Esa sí cuesta adivinarla! Pero no tiene mayúscula, número ni signo.',
          },
        },
        learnt:
          'Estas reglas son muy débiles y muy estrictas a la vez. Dejan entrar «Clave123!» y frenan a las cabras que juegan ajedrez, mucho más difíciles de adivinar.',
        short: 'Una mala regla sigue siendo mala aunque se cumpla.',
        word: 'Una prueba solo muestra que se cumplió una promesa. Que sea la correcta depende de ti.',
      },

      bill: {
        name: 'Divide la cuenta',
        wish: 'Divide una cuenta entre amigos lo más justo posible. Dólares enteros, sin céntimos.',
        about: 'Lo que paga cada amigo, en dólares enteros:',
        brought: 'La cuenta',
        got: 'Pagan',
        sum: (dollars, friends) =>
          plural('es', friends, {
            one: `$${dollars} para ${friends} amigo`,
            many: `$${dollars} para ${friends} amigos`,
            other: `$${dollars} para ${friends} amigos`,
          }),
        dollars: (n) => `$${n}`,
        promises: {
          sum: 'Entre todos suman exactamente la cuenta.',
          equal: 'Todos pagan exactamente lo mismo.',
          near: 'El mayor y el menor se llevan como mucho $1.',
          notNegative: 'Nadie paga menos de $0.',
        },
        ways: {
          nobody: 'Nadie paga nada. ¡Muy justo!',
          firstFriend: 'El primer amigo paga por todos. Listo.',
          honest: 'Vale. La repartiré como toca.',
        },
        impossible: { equal: '¿Tres amigos, $10, todos igual y sin céntimos? Nadie puede hacer eso.' },
        learnt:
          'Una promesa también puede ser demasiado estricta. «Exactamente lo mismo» suena más justo, pero tres amigos no pueden sumar $10 en enteros.',
        short: 'No pidas lo imposible.',
        word: 'Necesitaste dos promesas a la vez. En Rattle puedes unirlas con <code>×</code>, que significa «y».',
      },

      empty: {
        name: 'Tu parte del trato',
        wish: 'Y ahora el número mayor de cualquier lista, incluso vacía.',
        given:
          'Esta vez las promesas del ayudante son fijas: la respuesta está en la lista y es al menos tan grande como todas.',
        about: 'Tu lista:',
        brought: 'Tu lista',
        got: 'La respuesta',
        promises: {
          single: 'Tiene como mucho un número.',
          some: 'Tiene al menos un número.',
          sorted: 'Está ordenada de menor a mayor.',
        },
        ways: {
          onlyOne: '¿Solo un número? Entonces ese es el mayor.',
          readLast: '¿Ya ordenada? Entonces solo leo el último.',
          honest: 'Vale. Tráeme cualquier lista con algo dentro.',
        },
        impossible: {
          single: 'Una lista vacía también tiene como mucho un número. ¡Y sigue sin tener mayor!',
          sorted: 'Una lista vacía también está ordenada. ¡Y sigue sin tener número mayor!',
          otherwise: '¿Cuál es el mayor de una lista vacía? ¡Ninguno! Tienes que prometerme algo primero.',
        },
        learnt:
          'A veces el ayudante solo cumple si tú prometes algo también. Pero promete solo lo necesario, o rechazará listas válidas.',
        short: 'A veces tú también tienes que prometer algo.',
        word: 'En Rattle, la promesa de quien llama se llama <code>requires</code>.',
      },

      photos: {
        name: 'Mueve mis fotos',
        wish: 'Mueve mis fotos del móvil al portátil.',
        about: 'Después:',
        brought: 'Antes',
        got: 'Después',
        names: { beach: 'playa', cat: 'gato', birthday: 'cumpleaños', snow: 'nieve', foot: 'mi pie' },
        places: (phone, laptop) => `Móvil: ${phone}. Portátil: ${laptop}.`,
        promises: {
          arrived: 'el portátil tiene todas las fotos del móvil.',
          stays: 'el móvil aún tiene todas sus fotos.',
          gone: 'ya no quedan fotos en el móvil.',
          kept: 'el portátil aún tiene las fotos que tenía antes.',
          nothingNew: 'nadie ha añadido una foto nueva.',
        },
        ways: {
          nothing: 'No hice nada. Todo sigue donde estaba.',
          deleted: 'Las borré todas. ¡Tu móvil está limpio y vacío!',
          copied: 'Las copié. Siguen también en tu móvil.',
          replaced: 'Un clic y tus fotos reemplazaron todo en el portátil.',
          extraPhoto: '¡Todo movido! Uy, también hice una foto a mi pie.',
          honest: 'Vale. Las pasaré una por una.',
        },
        impossible: { stays: '¿Todas las fotos aún en el móvil y ninguna foto en el móvil? Nadie puede.' },
        learnt:
          'Cuando algo cambia, di cómo queda después y qué debe seguir igual. Nadie se acuerda de las fotos del cumpleaños hasta que se pierden.',
        short: 'Di qué debe seguir igual.',
        word: 'En Rattle, esos dos momentos se llaman <code>old</code> y <code>new</code>.',
      },

      twice: {
        name: 'El doble',
        wish: 'Te daré un número entero. Dame el doble.',
        about: 'La respuesta:',
        brought: 'Tu número',
        got: 'La respuesta',
        promises: {
          two: 'Para 2 es 4.',
          even: 'Para todo número es par.',
          ten: 'Para 10 es 20.',
          every: 'Para todo número es ese número más sí mismo.',
          hundred: 'Para 100 es 200.',
        },
        ways: {
          zero: 'Cero. Siempre digo cero.',
          always: ([number]) => `Siempre digo ${2 * number}. ¡Para ${number} acierto!`,
          byHeart: (numbers) =>
            `Me aprendí las respuestas: ${numbers.map((n) => `${n} es ${2 * n}`).join(', ')}. Todo lo demás es 0.`,
          honest: '¿Todo número? Eso no me lo memorizo. Vale, haré la suma.',
        },
        learnt:
          'Por muchos números que pruebes, el ayudante los memoriza. Contra la promesa adecuada para todo número, eso ya no sirve.',
        short: 'Dilo para todo número, no solo para unos pocos.',
        word: 'Probar unos pocos números es hacer tests. Una demostración los cubre todos, y eso pide Rattle.',
      },
    },

    end: {
      title: 'Fuiste más listo que el ayudante vago',
      trick: 'Simplemente podría no responder nunca. En Rattle, la marca <code>#[total]</code> también frena eso.',
    },
  },
};
