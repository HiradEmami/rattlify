export default {
  title: 'El compilador de Rattle',
  open: 'Compílalo tú mismo',
  language: 'Idioma',
  home: 'Volver a Rattlify',
  theme: 'Cambiar entre modo claro y oscuro',
  description:
    'Mira cómo Rattlify compiló el compilador de Rattle de Anthropic desde el código fuente, repite la compilación en Linux y crea un pequeño compilador propio.',
  intro: 'El compilador está escrito en Rattle. Entonces, ¿quién lo compiló primero?',
  subtitle:
    'Compilamos el compilador de Anthropic desde el código fuente para comprobar el curso. Sigue el proceso desde las primeras herramientas hasta dos ejecutables idénticos.',
  download: 'Descargar versión para Linux',
  build: 'Compilar desde el fuente',
  try: 'Crea un pequeño compilador',
  trail: 'Cómo se compila a sí mismo',
  stage: 'Etapa',
  stages: [
    [
      'Empezar con Rust',
      'Cargo compila AnTT, un asistente de demostraciones que también puede ejecutar programas. Así podemos arrancar sin un ejecutable de Rattle.',
    ],
    [
      'El primer compilador',
      'AnTT ejecuta un pequeño compilador escrito en AnTT. Traduce el código fuente del propio compilador de Rattle a un ejecutable lento sin el demostrador.',
    ],
    [
      'El compilador completo',
      'El primer ejecutable vuelve a compilar ese código fuente. Esta vez el resultado incluye el demostrador. Ahora Rattle se compila a sí mismo.',
    ],
    [
      'Ganar velocidad',
      'El compilador completo genera una compilación de desarrollo más rápida. Ya puede encargarse de las costosas optimizaciones del siguiente paso.',
    ],
    [
      'Activar la optimización',
      'El compilador de desarrollo compila el mismo código fuente con optimizaciones O3. Guarda estos bytes para la comparación final.',
    ],
    [
      'Comparar cada byte',
      'El compilador optimizado repite esa compilación. En nuestra ejecución, las etapas 4 y 5 produjeron exactamente los mismos bytes.',
    ],
  ],
  record: 'Nuestro registro de compilación',
  jobs: 'Nuestro ejecutor de GitHub de cuatro hilos no podía terminar en un solo trabajo. Limitamos el trabajo en paralelo y guardamos los pasos completados en tres trabajos. La compilación tardó unas 6 horas y 25 minutos.',
  caution:
    'Ambas copias salieron de la misma ejecución. Otra máquina podría producir bytes distintos. Esta comprobación por sí sola no basta para demostrar que el compilador es correcto.',
  sources: ['Registro de compilación', 'Notas del flujo de trabajo', 'Etapas de arranque', 'Supuestos de confianza'],
  system: 'Qué necesitarás',
  needs:
    'Usa Linux x86-64 con AVX2. Para compilar desde el código fuente, cuenta con 32 GiB de RAM y de 4 a 6 horas en 12 núcleos. Necesitarás acceso a la red y espacio para las herramientas y los archivos de compilación.',
  tools:
    'Instala Git, GCC, rustup, Bash 4.4 o posterior y GNU coreutils 8.31 o posterior. Para el ejemplo, instala Bazelisk como bazel. El repositorio fija la versión de Bazel.',
  warning:
    'Rattle es un prototipo de investigación. Trabaja en un entorno aislado con ejemplos de confianza. Mantenlo lejos de producción y de código no fiable.',
  upstream: 'Instrucciones de compilación originales',
  install: 'Instalar Bazelisk',
  commands: [
    [
      'Obtener el código fuente exacto',
      'Empieza en un directorio nuevo. Clona el repositorio completo para que las carpetas hermanas antt y x86-model queden en su sitio. Ejecuta los tres bloques en la misma sesión de Bash.',
    ],
    [
      'Ejecutar el arranque',
      'La subshell instala el destino para la cadena de herramientas de Rust de AnTT. La compilación puede estar en silencio durante una hora. Espera a que termine correctamente. Tu compilador estará en build/rattle.',
    ],
    [
      'Demostrar un programa y ejecutarlo',
      'Quédate en la subcarpeta rattle. En la primera ejecución, Bazel comprueba la lógica y la biblioteca estándar. El programa cat debería devolverte hello.',
    ],
  ],
  copy: 'Copiar comandos',
  copied: 'Copiado',
  manual: 'Comandos seleccionados. Usa la acción Copiar de tu dispositivo.',
  tiny: 'Crea un pequeño compilador',
  demo: 'Prueba un lenguaje con solo dígitos individuales, suma y multiplicación. Este modelo didáctico se ejecuta aquí, en tu navegador. El compilador real de Rattle funciona en Linux.',
  expression: 'Expresión',
  run: 'Compilar',
  compare: 'Probar otra',
  invalid: 'Alterna un dígito y un operador. Usa + o *, con un máximo de 12 dígitos en total.',
  explain: [
    ['Leer el código fuente', 'Divídelo en dígitos y operadores. Ignora los espacios.'],
    ['Agrupar los términos', 'Multiplica antes de sumar. Los paréntesis muestran qué operaciones van juntas.'],
    ['Emitir instrucciones', 'Escribe cada par de entradas antes de su operador. PUSH coloca un número en la pila.'],
    [
      'Ejecutar las instrucciones',
      'ADD o MUL toma los dos últimos números y vuelve a colocar su suma o su producto. El último número es la respuesta.',
    ],
  ],
  result: 'Resultado',
  extend:
    'Prueba a cambiar el orden de los operadores. ¿Qué instrucción se mueve? Para construir tu propia versión, empieza escribiendo los números y los operadores en tarjetas separadas y luego ordénalos según su orden de ejecución.',
  next: 'Ver un compilador de expresiones real en Rattle',
  evidence: 'Comprueba las evidencias',
  browse: (n) =>
    `Explora ${n} casos registrados del curso, incluidos ejemplos que las herramientas deben rechazar. Abre un caso para ver las entradas, el resultado esperado y lo que ocurrió realmente.`,
  explore: 'Abrir el Explorador de pruebas',
  report: 'Leer el informe',
};
