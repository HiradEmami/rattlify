// La página con pósters, tapetes, alfombrillas y hojas, en español.
export default {
  title: 'Rattle para tu pared y tu escritorio',
  description:
    'La chuleta de Rattle como póster, tapete de escritorio, alfombrilla de ratón y hoja de papel. Elige un estilo, descárgalo e imprímelo.',
  language: 'Idioma',

  top: {
    home: 'Inicio',
    intro:
      'Saca la chuleta de tu pantalla. Descarga el PDF para una impresora o copistería, o la imagen PNG para una tienda online.',
    how: 'Cómo imprimirlo',
    prints: 'Las láminas',
    labels: { poster: 'Póster', 'desk-mat': 'Tapete mesa', 'mouse-pad': 'Base ratón', sheet: 'Hoja\u00a0de papel' },
  },

  styles: { bright: 'Claro', dark: 'Oscuro', plain: 'Sencillo' },

  button: (format, print, size) => `${format}, ${print}, ${size}`,

  poster: {
    title: 'Póster',
    about:
      'Diez de las quince tablas, las que necesitas cada día. Cuélgalo junto a tu pantalla. Es A2: 42 × 59,4 cm (16,5 × 23,4 pulgadas). También puedes imprimirlo más grande, en A1, y seguirá nítido. En A3 la letra queda pequeña. El estilo sencillo gasta mucha menos tinta.',
    names: { bright: 'póster claro', dark: 'póster oscuro', plain: 'póster sencillo' },
    pictures: {
      bright: 'El póster con cielo dorado y las tablas en capas de roca marrón debajo.',
      dark: 'El póster de noche, con luna y estrellas.',
      plain: 'El póster en negro sobre blanco. Solo la figura y el código tienen color.',
    },
  },
  'desk-mat': {
    title: 'Tapete de escritorio',
    about:
      'Toda la chuleta bajo tu teclado, 90 × 40 cm (35,4 × 15,7 pulgadas). Los textos están arriba. Coloca el teclado en el borde delantero y podrás leer casi todo.',
    names: { bright: 'tapete claro', dark: 'tapete oscuro' },
    pictures: {
      bright: 'El tapete claro, con un teclado y un ratón en la mitad inferior.',
      dark: 'El tapete oscuro, con un teclado y un ratón en la mitad inferior.',
    },
  },
  'mouse-pad': {
    title: 'Alfombrilla de ratón',
    about: 'Promesas, marcas, nombres y lógica en 23,5 × 19,7 cm (9,25 × 7,75 pulgadas).',
    names: { bright: 'alfombrilla clara', dark: 'alfombrilla oscura' },
    pictures: {
      bright: 'La alfombrilla clara: cuatro tablas y el cañón debajo.',
      dark: 'La alfombrilla oscura: cuatro tablas y el cañón debajo.',
    },
  },
  sheet: {
    title: 'Hoja de papel',
    about: 'Toda la chuleta a doble cara en una hoja A4. El estilo oscuro luce mejor en pantalla que en papel.',
    names: { bright: 'hoja clara', dark: 'hoja oscura', plain: 'hoja sencilla' },
    pictures: {
      bright: 'La hoja clara, página uno.',
      dark: 'La hoja oscura, página uno.',
      plain: 'La hoja sencilla, página uno.',
    },
    secondPage: 'Página dos.',
  },

  how: {
    title: 'Cómo imprimirlo',
    home: {
      title: 'En casa',
      text: 'Descarga un PDF de <a href="#sheet">Hoja de papel</a> e imprímelo a doble cara. Si tu papel no es A4, elige «ajustar a la página». El póster y el tapete son demasiado grandes: su letra quedaría diminuta.',
    },
    copyShop: {
      title: 'En una copistería',
      text: 'Lleva el PDF del póster y pide A2 o A1. En EE. UU., pide 18 × 24 pulgadas. Si sale borde blanco, pueden recortarlo y hasta 5&nbsp;mm (0,2&nbsp;pulgadas) de la imagen. No se pierde ninguna palabra.',
    },
    online: {
      title: 'Online',
      text: 'Las webs que imprimen tapetes y alfombrillas suelen pedir una imagen, así que sube el PNG. Elige un tamaño parecido y mira la vista previa antes de pagar: deben verse todas las palabras.',
    },
    colours:
      'Los colores se ven algo menos vivos en papel y tela que en pantalla. Si la tienda no admite PDF, dales el PNG.',
  },

  end: {
    unofficial:
      'Este sitio no es oficial. Anthropic no lo hizo ni lo revisó. Rattle es muy nuevo y su sintaxis de contratos aún cambia, así que revisa la fecha en tu copia.',
    code: (repository, license) =>
      `Los fragmentos de código más largos son del <a href="${repository}">repositorio oficial</a>. Copyright 2026 Anthropic PBC, <a href="${license}">Apache License 2.0</a>.`,
    cheatSheet: 'Ir a la chuleta',
    start: 'Ir a la página de inicio',
  },

  onThePrints: {
    poster: {
      title: 'Póster de Rattle',
      promise: 'Di qué promete tu código.<br>Luego demuéstralo.',
      finePrint:
        'No oficial: Anthropic no creó ni revisó este póster. El código largo proviene de github.com/anthropics/rattle. Copyright 2026 Anthropic PBC, Apache License 2.0. Diciembre de 2026. Rattle es muy nuevo y su sintaxis de contratos aún cambia.',
    },
    'mouse-pad': {
      title: 'Alfombrilla de Rattle',
      finePrint: 'No oficial: Anthropic no creó ni revisó esta alfombrilla. Diciembre de 2026.',
    },
    'desk-mat': {
      title: 'Tapete de Rattle',
      finePrint:
        'No oficial: Anthropic no creó ni revisó este tapete. El código largo proviene de github.com/anthropics/rattle. Copyright 2026 Anthropic PBC, Apache License 2.0. Diciembre de 2026. Rattle es muy nuevo y su sintaxis de contratos aún cambia.',
    },
  },
};
