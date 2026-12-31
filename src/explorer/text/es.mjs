// Los identificadores de caso, comandos, extractos y hallazgos citados provienen de verification/ y se mantienen sin cambios.
import { plural } from '../../shared/plural.mjs';

export default {
  title: 'Explorador de pruebas',
  description:
    'Busca entre las comprobaciones registradas de Rattlify e inspecciona el código fuente, los diagnósticos del compilador y los comandos de cada caso.',
  open: 'Explorar las pruebas',
  intro: (n) =>
    `Inspecciona el código y los resultados de ${n} comprobaciones registradas. Algunos programas están hechos para fallar.`,
  home: 'Volver a Rattlify',
  theme: 'Cambiar entre modo claro y oscuro',
  language: 'Idioma',
  share: 'Compartir caso',
  shareNote: 'Este enlace abre el caso seleccionado sin tu búsqueda ni tus filtros.',
  fallback: 'Selecciona y copia el texto de abajo.',
  copy: 'Copiar',
  copied: 'Copiado',
  close: 'Cerrar',
  noScript: 'Activa JavaScript para buscar o lee el informe de verificación.',
  badLink: 'No reconocemos este enlace de caso. Hemos abierto el ejemplo inicial.',
  search: 'Buscar casos, código y mensajes',
  placeholder: 'Buscar casos o código',
  tool: 'Filtrar por herramienta',
  tools: { all: 'Todas las herramientas', rattle: 'Rattle', antt: 'AnTT', rust: 'Rust' },
  filter: 'Filtrar por tipo de caso',
  kinds: {
    all: 'Todos los casos',
    proof: 'Pruebas',
    refusal: 'Rechazos',
    run: 'Ejecuciones',
    check: 'Comprobaciones AnTT',
    upstream: 'Del repositorio',
  },
  kind: {
    proof: 'Prueba',
    refusal: 'Rechazo esperado',
    run: 'Ejecución',
    check: 'Comprobación',
    upstream: 'Del repositorio',
  },
  list: 'Elige un caso',
  browse: 'Explorar',
  count: (n) => plural('es', n, { one: '1 caso', many: `${n} casos`, other: `${n} casos` }),
  reset: 'Restablecer',
  none: 'No hay casos que coincidan',
  tryAgain: 'Prueba con el nombre de una función, el ID de una lección o una palabra de un mensaje del compilador.',
  previous: 'Caso anterior',
  next: 'Caso siguiente',
  pass: 'Caso superado',
  fail: 'Caso fallido',
  unverified: 'Esta ejecución no verificó el ejemplo.',
  refused: 'El compilador rechazó este código con los diagnósticos esperados. Por eso el caso se dio por superado.',
  refusedTest:
    'Este test pasó porque el compilador rechazó el código fuente y produjo el texto de error exacto que esperaba el test.',
  upstream: 'Rattle comprobó el proyecto completo. Estos son los extractos que se muestran en el curso.',
  source: 'Código fuente',
  chooseFile: 'Elige un archivo o extracto',
  copyFile: 'Copiar código',
  file: {
    sample: 'Ejemplo del curso',
    mixed: 'Ejemplo en contexto',
    context: 'Escrito para este caso',
    copy: 'Copiado de Rattle',
    excerpt: 'Extracto del curso',
  },
  full: 'Archivo completo',
  copyNote:
    'El ejecutor copia este archivo desde la revisión fijada de Rattle. Su contenido está disponible en el enlace del código fuente.',
  pathNote: 'El ejecutor sustituye la ruta entre llaves por la carpeta correspondiente en tu clon de Rattle.',
  steps: 'Resultados registrados',
  checks: {
    AnTT: 'Comprobación con AnTT',
    compile: 'Compilar',
    proof: 'Compilar con pruebas',
    run: 'Ejecutar programa',
    refusal: 'Rechazo del compilador',
    test: 'Test del repositorio',
  },
  expected: 'Esperado',
  actual: 'Real',
  outcome: { pass: 'Superado', fail: 'Fallido' },
  diagnostics: 'Líneas de diagnóstico coincidentes',
  output: 'La salida exacta coincidió',
  expectedOutput: 'Salida esperada',
  constraints: 'Comprobaciones de diagnóstico',
  says: 'Patrones requeridos',
  never: 'Patrones excluidos',
  repeat: 'Repite este caso',
  guide: 'Guía del compilador',
  prepare: 'En una copia limpia de Rattlify, usa Node.js 22 o posterior y ejecuta <code>npm ci</code> una vez.',
  setup:
    'Sigue la guía del compilador para preparar Rattle y Bazel en Linux x86-64. Sustituye la ruta de abajo por la raíz de tu clon limpio de Rattle en la revisión registrada.',
  rustSetup: 'Instala el compilador de Rust. Estos casos se ejecutan de forma independiente a Rattle.',
  anttSetup:
    'Usa el binario de AnTT de la compilación de Rattle en Linux x86-64. Sustituye la ruta de abajo por la raíz de tu clon de Rattle.',
  warning:
    'El comando actualiza los registros locales de verificación. Esta página solo muestra los resultados guardados.',
  copyCommand: 'Copiar comando',
  provenance: 'Fuentes y detalles de verificación',
  notes: 'Notas del caso',
  definition: 'Definición del caso',
  revision: 'Revisión de Rattle',
  samples: 'Ejemplos del curso',
  bridge: 'Visitar el puente',
  noSample: 'Este caso comprueba una afirmación del texto. No corresponde a un ejemplo de una lección.',
  upstreamSource: 'Probado en el repositorio de Rattle',
  report: 'Informe de verificación',
  record: 'Registro de compilación',
  results: 'Archivo de resultados',
  more: 'Instrucciones de verificación',
  provenanceFile: 'Fuentes de los extractos',
  replacement: (id, before, after) => `En ${id}, el ejecutor sustituye ${before} por ${after}.`,
  names: {
    'accept-order': 'Justo en el límite',
    'accept-order-strict': 'Un límite de pedido más estricto',
    'add-bonus-checked': 'Comprobar antes de sumar',
    'add-bonus-plain': 'Sumar dos valores u8',
    'add-bonus-requires': 'Pedir al llamador que acote la suma',
    'add-bonus-wider': 'Sumar en un tipo más grande',
    'add-bonus-wrapping': 'Dejar que la suma dé la vuelta',
    'add-ten': 'Prometer sumar diez',
    'answer-program': 'Un programa que imprime 42',
    'antt-functions': 'Dos funciones en AnTT',
    'antt-sum': 'Demostrar un lema sobre sumas',
    average: 'Un promedio seguro',
    'average-plain-body': 'Sumar antes de dividir',
    'bridge-big-counter': 'Un contador más grande en el puente',
    'bridge-full-counter': 'Un contador lleno en el puente',
    'bridge-max': 'Elegir el número mayor',
    'bridge-max-swapped': 'Intercambiar las respuestas en max',
    'bridge-missing-plank': 'Una tabla que falta',
    'bridge-plank-in-range': 'Mantener la tabla dentro del rango',
    'clear-both-clauses': 'Contar y vaciar la lista',
    'clear-both-clauses-lazy': 'Dejar la lista llena',
    'clear-count-only': 'Prometer solo la cuenta',
    digits: 'Partir por la mitad sin cota',
    'digits-solved': 'Acotar el bucle de partir por la mitad',
    'find-lazy': 'Una búsqueda que nunca busca',
    'find-lazy-both-clauses': 'Añadir la cláusula de búsqueda que falta',
    'hello-project': 'Compilar un proyecto hello',
    'is-small': 'Comparar con ltb',
    'is-sorted': 'Comprobar si está ordenada',
    largest: 'Encontrar el elemento más grande',
    'least-by-hand': 'Demostrar min a mano',
    'least-default-tactic': 'Demostrar min con la táctica por defecto',
    'least-swapped': 'Intercambiar las respuestas en min',
    'pattern-any-some': 'Un nombre en un patrón',
    'pattern-equation': 'Usar una ecuación en su lugar',
    'pattern-equation-other': 'Devolver un valor distinto',
    'rattle-bank': 'Programa bancario',
    'rattle-cancel': 'Programa de cancelación',
    'rattle-cards': 'Traits de cartas',
    'rattle-cat': 'El programa cat',
    'rattle-claims': 'Afirmaciones en términos de prueba',
    'rattle-clauses': 'Cláusulas a mano',
    'rattle-counter': 'Programa contador',
    'rattle-counters': 'Contadores en términos de prueba',
    'rattle-elements': 'Elementos en términos de prueba',
    'rattle-errors-bodies': 'Errores en cuerpos de función',
    'rattle-errors-rs-contracts': 'Errores en contratos del dialecto de Rust',
    'rattle-hello': 'El programa hello de Rattle',
    'rattle-invariants': 'Invariantes en términos de prueba',
    'rattle-linear': 'Tipos lineales',
    'rattle-operations': 'Programa de operaciones',
    'rattle-separate-a': 'Compilación separada',
    'rattle-slots': 'Ranuras a mano',
    'rattle-stack': 'Ejemplo de pila',
    'rattle-word-frequency': 'Frecuencia de palabras',
    'rust-borrowing': 'Prestar una cadena',
    'rust-grade': 'Imprimir una nota',
    'rust-moved-value': 'Prestar un valor movido',
    'rust-shapes': 'Figuras y Option',
    'rust-total': 'Sumar tres importes',
    'rust-total-checked': 'Comprobar cada suma',
    'share-two-goals': 'Dos metas abiertas',
    'share-with-nobody': 'Repartir con nadie',
    sift: 'El proyecto sift',
    'sift-below-append': 'Añadir un lema por inducción',
    'sift-count-small': 'Contar los elementos menores',
    'sift-keeps-equal': 'Conservar elementos iguales al límite',
    'sift-one-goal-left': 'Dejar una meta abierta',
    'sift-skips-positions': 'Saltar una posición de cada dos',
    'sift-without-miss': 'Quitar la cláusula miss',
    'take-first': 'Sacar del principio',
    'three-propositions': 'Tres proposiciones',
    'withdraw-below-zero': 'Retirar más que el saldo',
  },
  summaries: {
    'accept-order': 'La función del ejercicio «Justo en el límite», tal como la muestra la lección.',
    'accept-order-strict':
      'La misma función después de que alguien cambia <= por <. La lección dice que sigue pasando. El archivo se escribe aquí completo porque la lección solo muestra la primera forma.',
    'add-bonus-checked': 'La respuesta «Compruébalo» de la misma lección.',
    'add-bonus-plain':
      'La primera función de la lección «Tres formas de responder»: una suma simple con + sobre dos u8, sin nada que diga que el resultado cabe.',
    'add-bonus-requires': 'La respuesta «Pedírselo al llamador» de la misma lección.',
    'add-bonus-wider':
      'La cuarta respuesta de la lección «Tres formas de responder», que la lección explica con palabras: sumar los dos u8 como u16. La lección dice que así no puede desbordarse.',
    'add-bonus-wrapping':
      'La respuesta «Cambia el significado» de la misma lección. La lección dice que no hay nada que demostrar, así que este crate ni siquiera tiene archivo de demostración.',
    'add-ten':
      'La función de la lección «Lo que promete una función: ensures», sola en un crate, con la táctica por defecto como archivo de demostración.',
    'answer-program':
      'El programa de la lección «Pánicos y bucles infinitos»: una función total con un contrato y un main que imprime su respuesta. Tiene que compilar con su demostración e imprimir 42.',
    'antt-functions':
      'Las dos funciones de la lección «AnTT desde cero», bajo una línea que importa los números y los dos operadores que usan.',
    'antt-sum':
      'Lo que describe la nota al final de la lección «Lemas por inducción», solo con AnTT: las líneas de importación, la especificación sum de la lección «Especificaciones sobre listas» y el lema de la propia guía de AnTT. antt comprueba el archivo sin --allow-holes, así que un hueco haría que fallase.',
    average: 'La respuesta de la lección «Práctica: un promedio correcto».',
    'average-plain-body':
      'Lo que dice la lección «Práctica: un promedio correcto» sobre el cuerpo natural: (a + b) / 2 deja abierta la meta de que a + b no se desborde. El archivo se escribe aquí completo porque la lección solo muestra el cuerpo que funciona.',
    'bridge-big-counter':
      'La página «Cinco lenguajes, un puente» dice que Rattle sigue contando bien con un contador más grande, tras demostrar que la suma cabe. Aquí el contador es un u64 y la función pide al llamador el hecho de que cabe uno más.',
    'bridge-full-counter':
      'El segundo error de la página «Cinco lenguajes, un puente», para el que la página no muestra código de Rattle: un contador en un u8 recibe uno más y nada dice que esté por debajo de 255. La página dice que Rattle lo rechaza.',
    'bridge-max':
      'El programa de Rattle de la página «Cinco lenguajes, un puente»: el ejemplo de la guía de Rattle, en las cuatro partes que muestra la página (código, promesa, significado, prueba), reunidas tal como aparecen en la guía. La página dice que el programa se crea cuando el código cumple la promesa.',
    'bridge-max-swapped':
      'El tercer error de la página «Cinco lenguajes, un puente»: se intercambian las dos respuestas de max, así que el código elige el número menor y rompe la promesa. La página dice que Rattle lo rechaza. Aquí la demostración se deja a la táctica por defecto para que el compilador indique el nombre de la meta que queda abierta.',
    'bridge-missing-plank':
      'El primer error de la página «Cinco lenguajes, un puente», para el que la página no muestra código de Rattle: una función lee la tabla con un número que viene de fuera y nada dice que el puente tenga tantas tablas. La página dice que Rattle no lo compila. La lección «Cada suma es una pregunta» dice que la meta lleva el nombre de la lista.',
    'bridge-plank-in-range':
      'La misma función con el hecho que pide la página: el número está dentro del puente. La página dice que Rattle tiene que demostrar esto antes de que un caminante vaya a una tabla que existe. La cláusula es la de la lección «Lo que necesita una función: requires».',
    'clear-both-clauses': 'El mismo ejercicio con la segunda cláusula y un cuerpo que sí vacía la lista.',
    'clear-both-clauses-lazy':
      'El contrato con ambas cláusulas y el cuerpo que deja la lista llena. Ahora la compilación tiene que fallar en la cláusula `emptied`. El archivo se escribe aquí completo porque ninguna lección muestra esta función.',
    'clear-count-only':
      'El ejercicio «Encuentra el hueco» de la lección «Antes y después: now, old y new»: el contrato que solo cuenta, con un cuerpo que devuelve la longitud y deja la lista llena. La lección dice que una función así pasaría.',
    digits:
      'La función del ejercicio «Partir por la mitad», tal como la muestra la lección: aún sin contrato, sin medida y sin invariante. Rattle la rechaza tal como está por una razón: nada dice que count + 1 quepa en un u32.',
    'digits-solved':
      'Una respuesta completa al ejercicio «Partir por la mitad»: la misma función con #[total], la medida que da la lección (la propia n) y un invariante que explica por qué cabe la cuenta: count + n es como mucho start. Los archivos se escriben aquí completos porque la lección solo pide la medida con palabras.',
    'find-lazy':
      'El primer intento de contrato para find en la lección «Contratos débiles», con el cuerpo vago que la lección pone debajo. La lección dice: «Esto pasa.» La línea encima de la función da su significado a item_at, tal como hace el propio ejemplo de Rattle.',
    'find-lazy-both-clauses':
      'El contrato real de find, con ambas cláusulas, sobre el cuerpo vago de la lección «Contratos débiles». La lección dice que la segunda cláusula es la que detiene al cuerpo vago, así que la compilación tiene que fallar en la cláusula `miss`. El archivo se escribe aquí completo.',
    'hello-project':
      'El proyecto de la lección «Crea tu propio proyecto», al pie de la letra: las dos líneas de MODULE.bazel con la ruta de esta máquina en lugar de /home/you/rattle/rattle, una copia del .bazelversion de Rattle, hello/BUILD.bazel y el programa de los propios tests de Rattle. El comando de la lección tiene que compilarlo y ejecutarlo, y el programa debe imprimir hello.',
    'is-small': 'La función de la misma lección que compara con ltb.',
    'is-sorted':
      'La función de la lección «Cada suma es una pregunta», tomada del repositorio de Rattle. La lección cuenta tres preguntas en ella y dice que las tres se deducen del bucle. Aquí aparece sola en un crate, con la táctica por defecto y sin invariante.',
    largest:
      'La función del ejercicio «El elemento más grande», tal como la muestra la lección: aún sin contrato y sin invariante.',
    'least-by-hand':
      'El mismo crate `least`, con la demostración a mano de la lección «Práctica: verifica min» como archivo de demostración completo.',
    'least-default-tactic':
      'El crate `least` de las lecciones «Escribe tu primera especificación» y «Práctica: verifica min»: el código, la especificación y el archivo de Bazel tal como los muestran las lecciones, y la única línea que pide la táctica por defecto como archivo de demostración completo.',
    'least-swapped':
      'Lo que la lección «Práctica: verifica min» pide probar al lector: el crate `least` con las dos ramas de min intercambiadas para que devuelva el número mayor. La compilación tiene que fallar con la meta `returns` abierta. Los archivos se escriben aquí completos porque el cuerpo no es el de la lección.',
    'pattern-any-some':
      'La trampa de las lecciones «Decir cosas verdaderas» y «Contratos engañosos»: un nombre sin más en un patrón. Ambas funciones devuelven Some(3), LIMIT vale 10 y las lecciones dicen que Rattle lo acepta sin avisar.',
    'pattern-equation':
      'La cláusula que da en su lugar la lección «Decir cosas verdaderas», sobre una función que sí devuelve la constante.',
    'pattern-equation-other':
      'La misma cláusula sobre una función que devuelve Some(3). La compilación tiene que fallar, que es lo que distingue la ecuación del patrón. El archivo se escribe aquí completo.',
    'rattle-bank':
      'El propio programa tests/first_programs/bank de Rattle, tal como está en su repositorio. El curso muestra tres extractos de sus archivos. El primer paso compila el programa con sus demostraciones. El segundo es el propio test de Rattle, que ejecuta el programa y compara su estado y su salida con lo que espera el repositorio.',
    'rattle-cancel':
      'El propio programa tests/programs/cancel de Rattle, tal como está en su repositorio. El curso muestra un extracto de sus archivos. El primer paso compila el programa con sus demostraciones. El segundo es el propio test de Rattle, que ejecuta el programa y compara su estado y su salida con lo que espera el repositorio.',
    'rattle-cards':
      'El propio crate tests/programs/impl_trait/cards de Rattle, tal como está en su repositorio. El curso muestra un extracto de sus archivos. La compilación comprueba los contratos, las demostraciones y el tipado del crate.',
    'rattle-cat':
      'El propio programa tests/programs/cat de Rattle, tal como está en su repositorio. El curso muestra un extracto de sus archivos. El primer paso compila el programa con sus demostraciones. El segundo es el propio test de Rattle, que ejecuta el programa y compara su estado y su salida con lo que espera el repositorio.',
    'rattle-claims':
      'El propio crate compiler/proving/proof-terms/tests/examples/claims de Rattle, tal como está en su repositorio. El curso muestra dos extractos de sus archivos. La compilación comprueba los contratos, las demostraciones y el tipado del crate.',
    'rattle-clauses':
      'El propio crate tests/programs/by_hand/clauses de Rattle, tal como está en su repositorio. El curso muestra cuatro extractos de sus archivos. La compilación comprueba los contratos, las demostraciones y el tipado del crate.',
    'rattle-counter':
      'El propio programa tests/programs/counter de Rattle, tal como está en su repositorio. El curso muestra dos extractos de sus archivos. El primer paso compila el programa con sus demostraciones. El segundo es el propio test de Rattle, que ejecuta el programa y compara su estado y su salida con lo que espera el repositorio.',
    'rattle-counters':
      'El propio crate compiler/proving/proof-terms/tests/examples/scalars/counters de Rattle, tal como está en su repositorio. El curso muestra un extracto de sus archivos. La compilación comprueba los contratos, las demostraciones y el tipado del crate.',
    'rattle-elements':
      'El propio crate compiler/proving/proof-terms/tests/examples/elements de Rattle, tal como está en su repositorio. El curso muestra dos extractos de sus archivos. La compilación comprueba los contratos, las demostraciones y el tipado del crate.',
    'rattle-errors-bodies':
      'El propio test de Rattle sobre los errores en tests/errors/bodies.rt, tal como está en su repositorio. El test solo pasa si el compilador rechaza ese archivo e imprime exactamente el texto de tests/errors/bodies.stderr. El curso muestra tres extractos de ese texto.',
    'rattle-errors-rs-contracts':
      'El propio test de Rattle sobre los errores en tests/errors/dialect/rs_contracts.rs, tal como está en su repositorio. El test solo pasa si el compilador rechaza ese archivo e imprime exactamente el texto de tests/errors/dialect/rs_contracts.stderr. El curso muestra un extracto de ese texto.',
    'rattle-hello':
      'El propio programa tests/programs/hello de Rattle, tal como está en su repositorio. El curso muestra un extracto de sus archivos. El primer paso compila el programa con sus demostraciones. El segundo es el propio test de Rattle, que ejecuta el programa y compara su estado y su salida con lo que espera el repositorio.',
    'rattle-invariants':
      'El propio crate compiler/proving/proof-terms/tests/examples/invariants de Rattle, tal como está en su repositorio. El curso muestra un extracto de sus archivos. La compilación comprueba los contratos, las demostraciones y el tipado del crate.',
    'rattle-linear':
      'El propio programa tests/programs/linear de Rattle, tal como está en su repositorio. El curso muestra tres extractos de sus archivos. El primer paso compila el programa con sus demostraciones. El segundo es el propio test de Rattle, que ejecuta el programa y compara su estado y su salida con lo que espera el repositorio.',
    'rattle-operations':
      'El propio programa tests/programs/operations de Rattle, tal como está en su repositorio. El curso muestra un extracto de sus archivos. El primer paso compila el programa con sus demostraciones. El segundo es el propio test de Rattle, que ejecuta el programa y compara su estado y su salida con lo que espera el repositorio.',
    'rattle-separate-a':
      'El propio crate tests/programs/separate/a de Rattle, tal como está en su repositorio. El curso muestra cuatro extractos de sus archivos. La compilación comprueba los contratos, las demostraciones y el tipado del crate.',
    'rattle-slots':
      'El propio crate tests/programs/by_hand/slots de Rattle, tal como está en su repositorio. El curso muestra un extracto de sus archivos. La compilación comprueba los contratos, las demostraciones y el tipado del crate.',
    'rattle-stack':
      'El propio crate tests/runner/stack de Rattle, tal como está en su repositorio. El curso muestra un extracto de sus archivos. La compilación comprueba los contratos, las demostraciones y el tipado del crate.',
    'rattle-word-frequency':
      'El propio programa tests/first_programs/word_frequency de Rattle, tal como está en su repositorio. El curso muestra un extracto de sus archivos. El primer paso compila el programa con sus demostraciones. El segundo es el propio test de Rattle, que ejecuta el programa y compara su estado y su salida con lo que espera el repositorio.',
    'rust-borrowing':
      'El programa que presta la cadena con & y &mut. Su salida tiene que coincidir con el panel de abajo.',
    'rust-grade':
      'El primer programa de la lección sobre Rust, tal como lo compila rustc. Su salida tiene que coincidir al pie de la letra con el panel de abajo.',
    'rust-moved-value':
      'El programa que usa una cadena después de entregarla. rustc tiene que rechazarlo por esa razón: error E0382, préstamo del valor movido `name`.',
    'rust-shapes':
      'El programa con un struct, un enum y Option de la lección sobre Rust. Su salida tiene que coincidir con el panel de abajo.',
    'rust-total':
      'El programa inicial del ejercicio, que suma tres importes. La lección no muestra su salida, así que este caso solo indica lo que debe imprimir: 250 + 1\u00a0000 + 5.',
    'rust-total-checked':
      'La solución del ejercicio con checked_add, comprobada aparte del ejercicio. Su salida tiene que coincidir con el panel de abajo: un total que cabe y None para otro que no.',
    'share-two-goals':
      'La función del ejercicio «Cuenta las metas». La lección dice que quedan dos metas abiertas: la división necesita que people sea distinto de 0 y la suma tiene que caber en un u32.',
    'share-with-nobody':
      'El contrato del ejercicio «Encuentra el problema», sobre un cuerpo que devuelve 0 cuando no hay nadie con quien repartir. La lección dice que el contrato pide exactamente eso.',
    sift: 'El crate completo de skills/rattle/SKILL.md de Rattle, sobre el que se construye el proyecto final del curso. El archivo de demostración es el que muestra la lección, con el bloque de importaciones que SKILL.md indica pegar donde está el comentario.',
    'sift-below-append':
      'El mismo crate con el lema de la lección «Lemas por inducción» encima de la táctica por defecto, y la línea de la lección que lo añade al conjunto.',
    'sift-count-small':
      'El mismo crate con la tercera función del ejercicio «Amplía el crate» y un invariante para su bucle tal como lo describe la lección: la cuenta hasta ahora más la longitud de below para lo que queda es la respuesta final, y la cuenta más los elementos que quedan es como mucho la longitud de la lista.',
    'sift-keeps-equal':
      'El primer cambio de «Ahora rómpelo» en la lección «Las pruebas, y romperlas»: x < limit pasa a ser x <= limit. La lección dice que entonces small queda con una meta abierta.',
    'sift-one-goal-left':
      'El crate del proyecto final sin la respuesta para la cláusula `miss`. La lección «Las pruebas, y romperlas» dice que la táctica por defecto resuelve todo salvo esa única meta.',
    'sift-skips-positions':
      'El segundo cambio de «Ahora rómpelo»: i += 1 pasa a ser i += 2. La lección dice que entonces find queda con una meta abierta, la del invariante.',
    'sift-without-miss':
      'El tercer cambio de «Ahora rómpelo»: find pierde su cláusula `miss` y devuelve None enseguida, y las demostraciones pierden lo que dicen sobre find. La lección dice que pasa.',
    'take-first':
      'El contrato del ejercicio «Sacar del principio», sobre un cuerpo que quita el primer elemento con Vec::remove.',
    'three-propositions':
      'Las tres respuestas del ejercicio «Traduce a AnTT», cada una como el requires de una función que tiene los nombres que menciona. Muestra que Rattle lee cada una como una afirmación.',
    'withdraw-below-zero':
      'El contrato de la lección «Valores de Rattle en un contrato» que resta, con un cuerpo que devuelve 0 cuando la cantidad es mayor que el saldo. La lección dice que entonces el contrato promete 0.',
  },
};
