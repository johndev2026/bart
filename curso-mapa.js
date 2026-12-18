/* curso-mapa.js - Manifiesto ligero del curso (sin fetch(), apto para GitHub Pages) */
window.CURSO_MAPA = {
  version: 1,
  title: 'Matemática 6.° Primaria',
  subtitle: 'Ruta progresiva · CNEB / proyección CONAMAT',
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
      focus: 'Mide dominio y detecta errores conceptuales en los 4 ejes CNEB para calibrar los módulos siguientes.'
    },
    {
      id: 'm01',
      order: 1,
      title: 'Jerarquía, divisibilidad y MCM/MCD',
      axis: 'cantidad',
      file: 'm01-operaciones-divisibilidad.html',
      status: 'proximamente',
      levelRange: 'Base a Reto',
      estMin: 35,
      focus: 'Orden operativo, criterios de divisibilidad, factorización prima y problemas de encuentro o reparto.'
    },
    {
      id: 'm02',
      order: 2,
      title: 'Fracciones, decimales y porcentajes',
      axis: 'cantidad',
      file: 'm02-fracciones-porcentajes.html',
      status: 'proximamente',
      levelRange: 'Base a Reto',
      estMin: 40,
      focus: 'Equivalencia visual, operaciones heterogéneas, conversiones exactas y variaciones porcentuales.'
    },
    {
      id: 'm03',
      order: 3,
      title: 'Patrones, sucesiones y equivalencias',
      axis: 'regularidad',
      file: 'm03-patrones-equivalencias.html',
      status: 'proximamente',
      levelRange: 'Base a Reto',
      estMin: 35,
      focus: 'Sucesiones numéricas y gráficas, término general y razonamiento con balanzas.'
    },
    {
      id: 'm04',
      order: 4,
      title: 'Ecuaciones lineales y proporcionalidad',
      axis: 'regularidad',
      file: 'm04-ecuaciones-proporcionalidad.html',
      status: 'proximamente',
      levelRange: 'Consolidación a Reto',
      estMin: 40,
      focus: 'Traducción verbal a ecuaciones y diferenciación entre proporcionalidad directa e inversa.'
    },
    {
      id: 'm05',
      order: 5,
      title: 'Ángulos, polígonos y áreas compuestas',
      axis: 'forma',
      file: 'm05-angulos-areas.html',
      status: 'proximamente',
      levelRange: 'Base a Reto',
      estMin: 40,
      focus: 'Propiedades de triángulos y cuadriláteros, perímetro vs. área y descomposición de figuras.'
    },
    {
      id: 'm06',
      order: 6,
      title: 'Plano cartesiano, simetría y prismas',
      axis: 'forma',
      file: 'm06-plano-volumen.html',
      status: 'proximamente',
      levelRange: 'Consolidación a Reto',
      estMin: 35,
      focus: 'Coordenadas, transformaciones geométricas, desarrollo plano y volumen de prismas.'
    },
    {
      id: 'm07',
      order: 7,
      title: 'Tablas, gráficos y tendencia central',
      axis: 'datos',
      file: 'm07-tablas-tendencia.html',
      status: 'proximamente',
      levelRange: 'Base a Reto',
      estMin: 30,
      focus: 'Lectura crítica de gráficos y cálculo/interpretación de media, mediana y moda.'
    },
    {
      id: 'm08',
      order: 8,
      title: 'Conteo, diagrama de árbol y probabilidad',
      axis: 'datos',
      file: 'm08-conteo-probabilidad.html',
      status: 'proximamente',
      levelRange: 'Consolidación a Reto',
      estMin: 35,
      focus: 'Principio multiplicativo, casos favorables/totales y probabilidad como fracción irreductible.'
    }
  ]
};