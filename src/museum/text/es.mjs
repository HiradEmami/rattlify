// The history is sourced in model.js. Keep the examples distinct from the original incidents.
export default {
  title: 'Museo de errores de software',
  description: 'Explora cuatro fallos reales. Cambia una entrada, incumple una promesa y prueba una solución.',
  intro: 'Cuatro fallos reales. ¿Puedes detectarlos con un contrato?',
  open: 'Visitar el museo',
  home: 'Volver a Rattlify',
  language: 'Idioma',
  theme: 'Cambiar entre modo claro y oscuro',
  share: 'Compartir',
  close: 'Cerrar',
  gallery: 'Elige una pieza',
  exhibit: (n) => `Pieza ${n}`,
  run: 'Pruébalo tú',
  fail: 'Promesa incumplida',
  pass: 'Promesa cumplida',
  skip: 'Llamada excluida',
  fix: 'Probar una solución',
  undo: 'Deshacer la solución',
  reset: 'Restablecer ejemplo',
  playground: 'Abrir en el entorno de pruebas',
  draft: 'Ejemplo del museo',
  next: 'Pieza siguiente',
  first: 'Primera pieza',
  decrease: 'Reducir la entrada',
  increase: 'Aumentar la entrada',
  tiny: 'Estos ejemplos simplificados se ejecutan en el simulador de Rattlify. Los sistemas originales usaban otro software.',
  noScript: 'Activa JavaScript para probar los contratos.',
  badLink: 'El enlace de la pieza no es válido. La visita empieza aquí.',
  shareTitle: 'Compartir esta pieza',
  shareNote:
    'El enlace abre esta pieza con la misma entrada y el mismo código. Tus sellos se quedan en este navegador.',
  copy: 'Copiar enlace',
  copied: 'Copiado',
  fallback: 'Selecciona el enlace y cópialo a mano.',
  ticket: 'Entrada al museo',
  stamps: (n, total) => `${n} de ${total} sellos`,
  earned: 'Sello conseguido',
  unearned: 'Por conseguir',
  hint: 'Incumple la promesa y luego corrígela con la misma entrada para conseguir un sello.',
  complete: '¡Visita completada!',
  finale: 'Has detectado los cuatro errores. Cada sello representa un caso que probaste y corregiste.',
  print: 'Imprimir entrada',
  revisit: 'Volver a las piezas',
  cases: {
    ariane: {
      name: 'Ariane 5',
      topic: 'Desbordamiento de enteros',
      title: 'Un número demasiado grande',
      history:
        'En el primer vuelo del Ariane 5, un valor superó el intervalo de un entero con signo de 16 bits. El mismo error de conversión apagó los dos sistemas de referencia inercial.',
      source: 'Investigación del vuelo 501 (PDF)',
      label: 'Cantidad por encima de 32 700',
      fail: (n, result) =>
        `32 700 + ${n} = ${Number(result).toLocaleString('es')}. El mayor entero con signo de 16 bits es 32 767. Prueba con 67.`,
      skip: (n) =>
        `El nuevo requisito excluye ${(32700 + n).toLocaleString('es')} antes de la conversión. El código que llama aún necesita una alternativa o un tipo más amplio.`,
      pass: (n, result) =>
        `El resultado es ${Number(result).toLocaleString('es')}. Cabe. Pasa de 67 para superar el límite.`,
      note: 'Calculamos el valor con u64 y solo modelamos el límite superior de la conversión.',
    },
    mars: {
      name: 'Sonda Mars Climate Orbiter',
      topic: 'Unidades incompatibles',
      title: 'Una conversión olvidada',
      history:
        'El software de tierra envió los impulsos de los propulsores en libras-fuerza segundo (lbf·s). El sistema de navegación esperaba newtons segundo y subestimó el efecto por un factor de aproximadamente 4,45. La NASA perdió la sonda orbital.',
      source: 'Informe de la NASA sobre el accidente (PDF)',
      label: 'Impulso en lbf·s',
      fail: (n, result, want) =>
        `Interpretar ${n} lbf·s como ${result} N·s da un impulso demasiado pequeño. El modelo espera ${want} N·s.`,
      pass: (n, want) =>
        n === 0
          ? 'El cero se ve igual en las dos unidades. Prueba un impulso positivo para ver la diferencia.'
          : `La función ya convierte ${n} lbf·s en unos ${want} N·s. Las unidades coinciden.`,
      note: 'Aproximamos el factor con 445 / 100 y usamos múltiplos de 20 para evitar redondeos en el modelo.',
    },
    azure: {
      name: 'Windows Azure',
      topic: 'Día bisiesto',
      title: 'La fecha que nunca existió',
      history:
        'El 29 de febrero de 2012, Azure sumó un año para fijar la caducidad de un certificado. El 29 de febrero de 2013 no existía. El error alteró el servicio.',
      source: 'Informe del incidente de Microsoft',
      label: 'Día de febrero de 2012',
      fail: () => `Copiar el día 29 a 2013 produce una fecha no válida. Ese febrero solo tuvo 28 días.`,
      pass: (n, result) =>
        n === 29
          ? 'El modelo usa el 28 de febrero de 2013, último día válido del mes.'
          : `El ${result} de febrero existe en ambos años. Prueba el día 29.`,
      note: 'Elegimos el último día válido. Otra política de caducidad podría optar por el 1 de marzo.',
    },
    s3: {
      name: 'Amazon S3',
      topic: 'Límite de capacidad',
      title: 'Quedaron muy pocos servidores activos',
      history:
        'Durante el mantenimiento en el norte de Virginia, una entrada incorrecta desconectó más servidores de los previstos. Hubo que reiniciar dos subsistemas de S3, lo que interrumpió el servicio.',
      source: 'Informe del incidente de AWS',
      label: 'Servidores que se desconectarán',
      fail: (n, result) =>
        `Al desconectar ${n} de los 12, quedan ${result}. Este ejemplo necesita al menos 4 en funcionamiento.`,
      pass: (n, result) => `El grupo mantiene ${result} de los 12 servidores activos. Prueba a desconectar más de 8.`,
      skip: (n) =>
        `La precondición bloquea la solicitud de desconectar ${n} servidores. El código que llama debe dejar al menos 4 de los 12 conectados.`,
      note: 'Las cifras de servidores son ilustrativas. AWS añadió controles de capacidad mínima tras el incidente.',
    },
  },
};
