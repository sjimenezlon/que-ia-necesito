// Laboratorio «de una base pública a un tablero publicado» del capítulo de sector público.
// La base se genera con scripts/build-municipios-dnp.py a partir del Excel oficial del DNP.
export const DATASET = {
  file: 'municipios-colombia-dnp.csv',
  path: '/datos/municipios-colombia-dnp.csv',
  size: '95 KB',
  rows: '1.103',
  columns: 14,
  sourceColumns: 83,
  sourceTitle: 'Resultados Tipologías 2026',
  sourceUrl:
    'https://colaboracion.dnp.gov.co/CDT/Desarrollo%20Territorial/2026_Descentral%C3%ADzacion/01_ResultadosTipologias2026.xlsx',
  retrieved: '2 de diciembre de 2026',
  limits: [
    'Cada indicador tiene su año. La pobreza multidimensional municipal viene del censo de 2018: sirve para comparar territorios, no para describir el presente.',
    'Las celdas vacías son datos que el archivo del DNP no reporta. No las llenes ni dejes que la IA las estime.',
    'El archivo de origen trae 1.103 municipios y distritos; no incluye la isla de San Andrés ni las áreas no municipalizadas.',
    'El código DANE empieza por cero en varios departamentos. Excel puede borrar ese cero al abrir el archivo; el tablero debe leerlo como texto.',
    'Los nombres se pasaron de mayúsculas sostenidas a mayúscula inicial. Para cruzar con otras bases usa el código DANE, no el nombre.',
    'Un índice resume; no reemplaza el conocimiento del territorio. Antes de sacar conclusiones, lee la metodología de cada medición.',
  ],
}

export const DATASET_COLUMNS = [
  {
    name: 'codigo_dane',
    meaning: 'Código de cinco dígitos que identifica al municipio (Divipola).',
    origin: 'DANE',
  },
  { name: 'departamento', meaning: 'Departamento al que pertenece.', origin: 'DANE' },
  { name: 'municipio', meaning: 'Nombre del municipio o distrito.', origin: 'DANE' },
  {
    name: 'pdet',
    meaning: 'Si o No: hace parte de los Programas de Desarrollo con Enfoque Territorial.',
    origin: 'DNP',
  },
  {
    name: 'ruralidad',
    meaning:
      'Categoría de ruralidad 2024: ciudades y aglomeraciones, intermedio, rural o rural disperso.',
    origin: 'DNP',
  },
  {
    name: 'categoria_ley617',
    meaning: 'Categoría presupuestal 2025 según la Ley 617 de 2000: ESP (especial) o de 1 a 6.',
    origin: 'DNP',
  },
  {
    name: 'poblacion_2024',
    meaning: 'Habitantes en 2024, según proyecciones de población.',
    origin: 'DANE',
  },
  {
    name: 'pobreza_multidimensional_2018',
    meaning:
      'Porcentaje de personas en pobreza multidimensional (IPM) en el censo de 2018. Menos es mejor.',
    origin: 'DANE',
  },
  {
    name: 'desempeno_municipal_2024',
    meaning:
      'Medición del Desempeño Municipal (MDM) 2024: gestión y resultados de la alcaldía, de 0 a 100.',
    origin: 'DNP',
  },
  {
    name: 'mdm_educacion',
    meaning: 'Componente de educación de la MDM 2024, de 0 a 100.',
    origin: 'DNP',
  },
  {
    name: 'desempeno_fiscal_2024',
    meaning:
      'Índice de Desempeño Fiscal (IDF) 2024, de 0 a 100: sostenibilidad de las finanzas del municipio.',
    origin: 'DNP',
  },
  {
    name: 'ingresos_totales_2024_millones',
    meaning: 'Ingresos totales de 2024, en millones de pesos.',
    origin: 'DNP · operaciones efectivas de caja',
  },
  {
    name: 'ingresos_tributarios_2024_millones',
    meaning: 'Ingresos por impuestos propios en 2024, en millones de pesos.',
    origin: 'DNP · operaciones efectivas de caja',
  },
  {
    name: 'riesgo_agua_2024',
    meaning:
      'Categoría del Índice de Riesgo de la Calidad del Agua (IRCA) 2024: sin riesgo, bajo, medio, alto o inviable sanitariamente.',
    origin: 'Instituto Nacional de Salud',
  },
]

export const DASHBOARD_TOOLS = ['claude', 'chatgpt', 'gemini', 'lovable', 'v0']

export const DASHBOARD_CHECKS = [
  'Comprueba tres cifras del tablero contra la base, empezando por las de tu municipio en el paso 2.',
  'Cambia de municipio y de departamento: los números y los gráficos deben cambiar con la selección.',
  'Busca un municipio con celdas vacías, como Nuevo Belén de Bajirá (Chocó). Debe decir «sin dato», no cero.',
  'Confirma que cada indicador muestra su año y que el pie cita la fuente y la fecha.',
  'Ábrelo en un celular y pide a alguien del equipo que lo lea sin tu ayuda.',
  'Define quién responde por el tablero y cuándo se actualiza. Los rankings entre municipios se leen como juicios: decide si los necesitas.',
]

export const PUBLISH_OPTIONS = [
  {
    name: 'Netlify',
    fit: 'El camino corto: arrastrar y soltar.',
    steps: [
      'Entra a Netlify Drop desde el navegador.',
      'Arrastra la carpeta que contiene index.html.',
      'Copia el enlace. Crea una cuenta gratuita para conservar el sitio y cambiarle el nombre.',
    ],
    url: 'https://app.netlify.com/drop',
    linkLabel: 'Abrir Netlify Drop',
  },
  {
    name: 'Vercel',
    fit: 'Para un tablero que vas a seguir actualizando.',
    steps: [
      'Sube la carpeta a un repositorio de GitHub.',
      'Impórtalo en Vercel y publica; cada cambio en el repositorio vuelve a publicar el tablero.',
      'Si alguien del equipo usa la terminal, también sirve abrir la carpeta y ejecutar: npx vercel',
    ],
    url: 'https://vercel.com/new',
    linkLabel: 'Importar un proyecto en Vercel',
  },
]

export function buildDashboardPrompt(row) {
  const place = row ? `${row.municipio} (${row.departamento})` : '[tu municipio]'
  const audience = row
    ? `el equipo de la alcaldía de ${row.municipio}`
    : 'el equipo de una alcaldía'
  return `Adjunto el archivo municipios-colombia-dnp.csv. Tiene indicadores oficiales del DNP para 1.103 municipios de Colombia: una fila por municipio y 14 columnas.

Construye un tablero en un solo archivo index.html, con los datos incluidos dentro del archivo, para que funcione al publicarlo sin servidor ni base de datos.

El tablero es para ${audience} y debe responder una pregunta: ¿cómo está ${place} frente a los municipios de su departamento y frente a los de su misma categoría y ruralidad?

Incluye:
1. Un selector de departamento y uno de municipio, que empiece en ${place}.
2. Cuatro cifras principales: población 2024, pobreza multidimensional 2018, desempeño municipal 2024 y desempeño fiscal 2024. Junto a cada una, la mediana del departamento.
3. Un gráfico de barras con los municipios del departamento ordenados por desempeño municipal, con el municipio elegido resaltado.
4. Un gráfico de dispersión de pobreza multidimensional frente a desempeño municipal, con el municipio elegido resaltado.
5. Ingresos tributarios por habitante (ingresos_tributarios_2024_millones × 1.000.000 ÷ poblacion_2024) y qué porcentaje de los ingresos totales son tributarios.
6. La distribución de riesgo_agua_2024 en el departamento.
7. Una tabla con todos los municipios que se pueda ordenar y filtrar.

Reglas:
- Usa solo los datos del archivo. No inventes ni estimes valores. Si una celda está vacía, muestra «sin dato» y no la cuentes como cero.
- Trata codigo_dane como texto para conservar los ceros iniciales.
- Escribe el año junto a cada indicador. La pobreza multidimensional es del censo de 2018: no la presentes como actual.
- Aclara que en pobreza multidimensional menos es mejor y que en los índices de desempeño más es mejor.
- En el pie escribe: «Fuente: DNP, Resultados Tipologías 2026. Elaboración propia con apoyo de IA» y la fecha de elaboración.
- Textos en español, legible en celular, con buen contraste y sin depender solo del color para distinguir categorías.
- Al terminar, dame tres cifras del tablero que yo pueda comprobar a mano contra el archivo.`
}
