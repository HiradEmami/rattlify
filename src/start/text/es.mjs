// Las palabras de la página de inicio en español.
// Nombres sin traducir: Rattle, Stampede!, Anthropic.
import { plural } from '../../shared/plural.mjs';

export default {
  language: 'Idioma',
  christmas: 'Decoración navideña',
  projects: {
    mac: 'Crea apps nativas para Mac con Rattle (beta).',
    heading: 'Proyectos de código abierto para Rattle',
    compiler: 'Explora el compilador de la comunidad y sus versiones precompiladas.',
    packages: 'Busca paquetes para tu proyecto y gestiona sus dependencias.',
    editor: 'Consulta las pruebas pendientes sin salir del editor.',
    exercises: 'Corrige pequeños programas y demuestra que cumplen sus promesas.',
    more: 'Más en <bdi>Awesome Rattle</bdi>',
  },
  community: {
    invite: '¿Te gustó Rattlify? Una estrella ayuda a que más personas lo descubran.',
    star: 'Dar una estrella en GitHub',
    follow: 'Seguir a HiradEmami',
  },

  title: 'Conoce Rattle',
  description:
    'Rattle es un lenguaje de programación que solo compila tu programa cuando sus promesas están demostradas. Míralo cruzar un puente con otros cuatro lenguajes, frena una estampida de números o apréndelo en un curso gratuito.',

  first: {
    heading: 'Conoce Rattle',
    about: 'Una guía no oficial de Rattle, el lenguaje de Anthropic para demostrar que el código cumple sus promesas.',
    compiler: 'Comprobaciones y descarga del compilador',
    bridge: 'Empezar por el puente',
    how: '¿Cómo funciona?',
  },

  tiles: {
    bridge: {
      title: 'Puente',
      about: 'Cinco lenguajes ante una tabla menos. Mira qué hace cada uno.',
      short: 'Falta una tabla',
      go: 'Ver',
    },
    game: { title: 'Juego', about: 'Stampede! Toca los números que rompen la regla.', short: 'Stampede!', go: 'Jugar' },
    course: {
      title: 'Curso',
      about: (n) =>
        plural('es', n, {
          one: `${n} lección corta si ya has escrito algo de código.`,
          many: `${n} lecciones cortas si ya has escrito algo de código.`,
          other: `${n} lecciones cortas si ya has escrito algo de código.`,
        }),
      short: (n) => plural('es', n, { one: `${n} lección`, many: `${n} lecciones`, other: `${n} lecciones` }),
    },
    cheatsheet: {
      title: 'Chuleta',
      about: 'Consulta rápida, póster de pared o alfombrilla.',
      short: 'Consulta rápida',
      go: 'Abrir',
    },
  },

  introduction: {
    heading: '¿Cómo funciona?',
    steps: [
      {
        title: 'Alguien escribe una promesa',
        text: '«Obtienes el mayor de los dos números». Es corta, así que una persona puede comprobar que pide lo correcto.',
      },
      {
        title: 'Alguien escribe el código y la prueba',
        text: 'Puedes ser tú o una IA. Ambos pueden alargarse, pero nadie tiene que leer cada línea.',
      },
      {
        title: 'El ordenador comprueba la prueba',
        text: 'La prueba demuestra que el código cumple la promesa para cada número. <span class="nb">Un test solo prueba unos pocos.</span>',
      },
    ],
    example: 'Solo una demo. La prueba está en otro archivo.',
    where: ({ bridge = '', game = '', puzzles = '' }) =>
      `Rattle es un experimento, así que no construyas productos reales con él todavía. <strong>¿Nuevo aquí?</strong> Mira primero <a href="${bridge}">el puente</a> y luego juega <a href="${game}">el juego</a> o resuelve <a href="${puzzles}">ocho puzles tranquilos</a>. El curso y la chuleta son para escribir Rattle por tu cuenta.`,
  },

  footer: 'Este sitio no es oficial. Anthropic no lo hizo ni lo revisó.',

  script: {
    learn: 'Aprender',
    goOn: 'Seguir',
    proved: '✓ Demostrado. Ya tienes tu programa.',
    broken: '✗ Se rompió la promesa. No hay programa.',
    breakIt: 'Romper el código',
    repairIt: 'Arreglar el código',
  },
};
