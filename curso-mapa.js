/* curso-mapa.js - Manifiesto calibrado (m00 + m00b Opción A + m01..m09) */
window.CURSO_MAPA = {
  version: 1,
  title: 'Matemática 6.° Primaria',
  subtitle: 'Ruta calibrada · CNEB / proyección CONAMAT',
  axes: [
    { id: 'cantidad', short: 'Cantidad', name: 'Resuelve problemas de cantidad' },
    { id: 'regularidad', short: 'Regularidad y cambio', name: 'Resuelve problemas de regularidad, equivalencia y cambio' },
    { id: 'forma', short: 'Forma y espacio', name: 'Resuelve problemas de forma, movimiento y localización' },
    { id: 'datos', short: 'Datos e incertidumbre', name: 'Resuelve problemas de gestión de datos e incertidumbre' }
  ],
  modules: [
    {
      id: 'm00',
      order: 0,
      title: 'Evaluación diagnóstica integral',
      axis: 'todos',
      file: 'diagnostico.html',
      status: 'disponible',
      levelRange: 'Base a Reto',
      estMin: 25,
      focus: 'Línea base en los 4 ejes CNEB para detectar errores conceptuales y calibrar el curso.'
    },
    {
      id: 'm00b',
      order: 0,
      title: 'Verificación rápida sin pistas',
      axis: 'todos',
      file: 'verificacion.html',
      status: 'disponible',
      levelRange: 'Base a Reto',
      estMin: 20,
      focus: '8 preguntas inéditas de respuesta libre para definir en qué módulos omitir Nivel 1 o reforzar base.'
    },
    {
      id: 'm01',
      order: 1,
      title: 'Jerarquía operativa, divisibilidad y MCM/MCD',
      axis: 'cantidad',
      file: 'm01-operaciones-divisibilidad.html',
      status: 'proximamente',
      levelRange: 'Base a Reto',
      estMin: 30,
      focus: 'Jerarquía automática sin pistas, divisibilidad y problemas inéditos de encuentro y reparto.'
    },
    {
      id: 'm02',
      order: 2,
      title: 'Fracciones, equivalencia y modelado',
      axis: 'cantidad',
      file: 'm02-fracciones.html',
      status: 'proximamente',
      levelRange: 'Consolidación a Reto',
      estMin: 35,
      focus: 'Operaciones heterogéneas y contraste entre fracción del total y fracción del resto.'
    },
    {
      id: 'm03',
      order: 3,
      title: 'Decimales y porcentajes sucesivos',
      axis: 'cantidad',
      file: 'm03-porcentajes-decimales.html',
      status: 'proximamente',
      levelRange: 'Base a Reto',
      estMin: 40,
      focus: 'Prioridad crítica: cambio de base en aumentos y descuentos sucesivos (+a %, −b %) y cálculo comercial.'
    },
    {
      id: 'm04',
      order: 4,
      title: 'Sucesiones, término general y equivalencias',
      axis: 'regularidad',
      file: 'm04-patrones-equivalencias.html',
      status: 'proximamente',
      levelRange: 'Consolidación a Reto',
      estMin: 30,
      focus: 'Ruta acelerada: término general de patrones y sistemas de balanzas multinivel tipo concurso.'
    },
    {
      id: 'm05',
      order: 5,
      title: 'Ecuaciones lineales y proporcionalidad',
      axis: 'regularidad',
      file: 'm05-ecuaciones-proporcionalidad.html',
      status: 'proximamente',
      levelRange: 'Consolidación a Reto',
      estMin: 35,
      focus: 'Planteo con paréntesis y dominio autónomo de proporcionalidad inversa frente a directa.'
    },
    {
      id: 'm06',
      order: 6,
      title: 'Ángulos, triángulos y áreas compuestas',
      axis: 'forma',
      file: 'm06-angulos-areas.html',
      status: 'proximamente',
      levelRange: 'Base a Reto',
      estMin: 35,
      focus: 'Valida triángulos isósceles sin pista y acelera hacia descomposición de regiones sombreadas.'
    },
    {
      id: 'm07',
      order: 7,
      title: 'Plano cartesiano, transformaciones y prismas',
      axis: 'forma',
      file: 'm07-plano-volumen.html',
      status: 'proximamente',
      levelRange: 'Base a Reto',
      estMin: 40,
      focus: 'Prioridad crítica: doble transformación (reflexión + traslación) y agilidad en volumen fraccionado en litros.'
    },
    {
      id: 'm08',
      order: 8,
      title: 'Gráficos, porcentajes y tendencia central',
      axis: 'datos',
      file: 'm08-tablas-tendencia.html',
      status: 'proximamente',
      levelRange: 'Consolidación a Reto',
      estMin: 30,
      focus: 'Lectura porcentual independiente en barras y cálculo ágil de media, mediana y moda.'
    },
    {
      id: 'm09',
      order: 9,
      title: 'Conteo con restricciones y probabilidad',
      axis: 'datos',
      file: 'm09-conteo-probabilidad.html',
      status: 'proximamente',
      levelRange: 'Consolidación a Reto',
      estMin: 40,
      focus: 'Valida conteo con exclusiones y agiliza probabilidad como fracción irreductible sin pistas.'
    }
  ]
};