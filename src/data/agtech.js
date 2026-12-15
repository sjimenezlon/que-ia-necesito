// Capítulo AgTech Colombia — verificado al 15 de diciembre de 2026.
// Cada ficha enlaza la página que se leyó. Precios y trámites cambian: confirmar siempre en la fuente.

export const AGTECH_REVIEW = { iso: '2026-12-15', label: '15 de diciembre de 2026' }

export const AGTECH_METRICS = [
  {
    v: '−6,7 %',
    l: 'cayó el PIB agropecuario en el III trimestre de 2026, la peor caída desde 2005',
    s: 'DANE vía Agronegocios · 19-nov-2026',
    url: 'https://www.agronegocios.co/agricultura/el-sector-del-agro-registro-su-peor-caida-en-el-pib-en-los-ultimos-20-anos-4528200',
  },
  {
    v: '56,9 %',
    l: 'de los hogares rurales tenía internet en 2025 (32,2 % en 2022; 73,9 % el total nacional)',
    s: 'ECV 2025 del DANE vía MinTIC',
    url: 'https://mintic.gov.co/portal/inicio/Sala-de-prensa/Noticias/437305',
  },
  {
    v: '201',
    l: 'startups agrifoodtech activas en Colombia en 2025, con USD 32,6 millones de inversión (−19 %)',
    s: 'Eatable Adventures vía Valora Analitik · 24-dic-2025',
    url: 'https://www.valoraanalitik.com/colombia-agrifoodtech-startups-empleo/',
  },
  {
    v: '24',
    l: 'mesas técnicas agroclimáticas territoriales y 66 calendarios agroclimáticos',
    s: 'MinAgricultura vía Valora Analitik · 15-feb-2026',
    url: 'https://www.agronet.gov.co',
  },
]

export const LEVELS = [
  {
    id: 'administrativo',
    n: '1',
    name: 'Administrar',
    who: 'Finca, asociación, cooperativa',
    gist: 'Facturar bien, llevar costos y registros, escribir actas, informes y proyectos para convocatorias.',
    need: 'Un celular, un correo y un asistente de IA general.',
  },
  {
    id: 'datos',
    n: '2',
    name: 'Decidir con datos públicos',
    who: 'Productor, técnico, UMATA, gremio',
    gist: 'Precios mayoristas, clima, aptitud del suelo, trámites ICA, crédito e incentivos: casi todo es gratis y en español.',
    need: 'Saber dónde buscar y un asistente que te ayude a leer los boletines.',
  },
  {
    id: 'campo',
    n: '3',
    name: 'Mirar el cultivo',
    who: 'Técnico, agrónomo, productor mediano',
    gist: 'Diagnóstico de plagas por foto, imágenes satelitales del lote y pronóstico local.',
    need: 'Fotos buenas, los linderos del lote y criterio agronómico para validar.',
  },
  {
    id: 'avanzado',
    n: '4',
    name: 'Construir capacidad propia',
    who: 'Agroindustria, gremio, universidad, gobernación',
    gist: 'Drones, modelos geoespaciales abiertos, visión artificial y automatizaciones que cruzan datos.',
    need: 'Un equipo de datos, presupuesto y, para drones, cumplir el RAC 100 de la Aerocivil.',
  },
]

// level: id del nivel · cost · url leída · caution
export const TOOLS = [
  // ── Nivel 1 · Administrar
  {
    level: 'administrativo',
    name: 'Facturación Gratuita DIAN',
    who: 'DIAN',
    what: 'Emite factura electrónica sin pagar software; el certificado de firma digital también es gratis y dura un año.',
    cost: 'Gratis',
    url: 'https://www.dian.gov.co/impuestos/factura-electronica/facturacion-gratuita/Paginas/default.aspx',
    caution: 'Requiere RUT y habilitación. Los documentos se gestionan uno a uno: sirve para pocas ventas al mes.',
  },
  {
    level: 'administrativo',
    name: 'Siigo · plan gratuito',
    who: 'Siigo (Colombia)',
    what: 'Factura electrónica y documento soporte gratis, con inventarios, conciliación bancaria y app móvil en los planes de pago.',
    cost: 'Plan gratuito · precios de pago no verificados',
    url: 'https://www.siigo.com/facturacion-electronica/facturacion-gratuita-dian-vs-facturacion-gratuita-de-siigo',
    caution: 'La página comercial no dice si el plan gratis tiene un límite de documentos.',
  },
  {
    level: 'administrativo',
    name: 'Alegra',
    who: 'Alegra (Colombia)',
    what: 'Facturación electrónica, contabilidad y nómina electrónica en la nube, pensada para pequeños negocios.',
    cost: 'De pago · confirma el precio en su página',
    url: 'https://www.alegra.com/colombia/contabilidad/precios/',
    caution: 'Las cifras que circulan en terceros no coinciden entre sí; mira el precio vigente antes de suscribirte.',
  },
  {
    level: 'administrativo',
    name: 'Control Ganadero',
    who: 'Apptank SAS (Colombia)',
    what: 'Hoja de vida de cada animal, producción de leche y carne, recordatorios de secado, parto e inseminación, y roles para trabajador y veterinario. Funciona sin internet.',
    cost: '$59.900 al mes o $549.900 al año (App Store Colombia)',
    url: 'https://apps.apple.com/co/app/control-ganadero/id664392203',
    caution: 'Solo sirve si el dato se anota en el corral el mismo día.',
  },
  {
    level: 'administrativo',
    name: 'SiembraViva · JUACO',
    who: 'SiembraViva (Colombia)',
    what: 'Gestión de finca en la que los trabajadores reportan labores por nota de voz en WhatsApp; suma análisis de savia y de suelo con recomendación de insumos.',
    cost: 'Precio no publicado · demo gratis',
    url: 'https://www.siembraviva.com',
    caution: 'Las cifras de usuarios son de la empresa. Pide una demo con tus propios lotes.',
  },
  {
    level: 'administrativo',
    name: 'Asistente general (ChatGPT, Claude o Gemini)',
    who: 'OpenAI, Anthropic, Google',
    what: 'Redacta actas, informes para la junta, proyectos para convocatorias de la ADR, fichas de costos por hectárea y respuestas a compradores.',
    cost: 'Gratis con límites · planes desde unos USD 20 al mes',
    url: '/comparar',
    ficha: 'chatgpt',
    caution: 'No subas cédulas, nómina ni datos de asociados. El modelo inventa normas y cifras: contrasta todo lo de la DIAN o de una convocatoria con la fuente.',
  },

  // ── Nivel 2 · Decidir con datos públicos
  {
    level: 'datos',
    name: 'Agronet',
    who: 'MinAgricultura',
    what: 'En un solo sitio: área, producción y rendimiento por cultivo, precios mayoristas y semanales, boletines agroclimáticos, cursos virtuales y «Mi Negocio Agro».',
    cost: 'Gratis',
    url: 'https://www.agronet.gov.co',
    caution: 'Es el punto de partida, no el dato final: baja la cifra y mira su fecha.',
  },
  {
    level: 'datos',
    name: 'SIPSA · precios mayoristas',
    who: 'DANE',
    what: 'Boletines diarios, semanales y mensuales de precios mayoristas, abastecimiento en las centrales, precios de insumos y precio de la leche cruda en finca.',
    cost: 'Gratis',
    url: 'https://www.dane.gov.co/index.php/estadisticas-por-tema/agropecuario/sistema-de-informacion-de-precios-sipsa',
    caution: 'Es precio de central mayorista, no lo que te paga el intermediario en la vereda.',
  },
  {
    level: 'datos',
    name: 'Boletines de las mesas agroclimáticas',
    who: 'MinAgricultura con FAO',
    what: 'Cada mesa territorial publica un boletín mensual con recomendaciones de siembra y manejo según el pronóstico climático.',
    cost: 'Gratis',
    url: 'https://www.agronet.gov.co',
    caution: 'Las cifras de cuántas mesas hay no coinciden entre fuentes (24 o 26). Busca la de tu departamento.',
  },
  {
    level: 'datos',
    name: 'IDEAM · predicción y boletín agrometeorológico',
    who: 'IDEAM',
    what: 'Pronóstico trimestral de lluvia y temperatura y un boletín agrometeorológico para planear siembras.',
    cost: 'Gratis',
    url: 'https://www.ideam.gov.co',
    caution: 'Al 15 de diciembre el canal de WhatsApp aparece «no disponible temporalmente» y algunos subdominios no cargan.',
  },
  {
    level: 'datos',
    name: 'SIPRA · aptitud de uso',
    who: 'UPRA',
    what: 'Mapas de aptitud para decenas de cultivos, desde aguacate Hass hasta yuca, a escala 1:100.000: dónde conviene sembrar qué.',
    cost: 'Gratis',
    url: 'https://sipra.upra.gov.co',
    caution: 'La escala es nacional: no reemplaza un análisis de suelo del lote. Algunas coberturas están desactualizadas.',
  },
  {
    level: 'datos',
    name: 'Colombia en Mapas',
    who: 'IGAC',
    what: 'Visor con uso del suelo, clases agrológicas, catastro, coordenadas y alturas; permite medir, dibujar e importar tus linderos.',
    cost: 'Gratis',
    url: 'https://www.colombiaenmapas.gov.co',
    caution: 'Necesita buena conexión y un navegador actualizado.',
  },
  {
    level: 'datos',
    name: 'ICA · SimplifICA y Sisfito-Hass',
    who: 'ICA',
    what: 'SimplifICA registra empresas y productos y paga en línea. Sisfito-Hass deja al productor de aguacate consultar el estado fitosanitario de su predio y si está vinculado a los planes de exportación.',
    cost: 'Portal gratis · trámites con tarifa',
    url: 'https://www.ica.gov.co/oferta-institucional/servicios_linea/simplifica',
    caution: 'Las credenciales de Sisfito-Hass son personales: no las compartas con intermediarios.',
  },
  {
    level: 'datos',
    name: 'Finagro',
    who: 'Finagro',
    what: 'Crédito de fomento, garantías FAG, incentivo a la capitalización rural (ICR), seguro agropecuario (ISA) y simuladores de crédito y subsidios.',
    cost: 'Consulta gratis · el crédito tiene tasa',
    url: 'https://www.finagro.com.co',
    caution: 'Finagro no presta directamente: el crédito se pide en un banco. Pregunta por la tasa de tu perfil (pequeño productor, mujer rural, víctima).',
  },
  {
    level: 'datos',
    name: 'ADR · PIDAR y convocatorias',
    who: 'Agencia de Desarrollo Rural',
    what: 'Proyectos integrales (PIDAR), extensión agropecuaria, adecuación de tierras y convocatorias para organizaciones.',
    cost: 'Gratis',
    url: 'https://www.adr.gov.co',
    caution: 'Lee los términos de cada convocatoria en la fuente; la IA solo ayuda a redactar, no a interpretar requisitos.',
  },
  {
    level: 'datos',
    name: 'Agroclima · Cenicafé',
    who: 'Federación Nacional de Cafeteros',
    what: 'Clima actual, pronóstico de lluvia, épocas de siembra, vuelos de broca, balance hídrico y geoportal para café.',
    cost: 'Gratis',
    url: 'https://agroclima.cenicafe.org',
    caution: 'El propio sitio advierte que no responde por errores en los datos: contrasta con tu pluviómetro.',
  },
  {
    level: 'datos',
    name: 'Comproagro',
    who: 'Comproagro (Colombia)',
    what: 'Mercado donde el agricultor publica su cosecha y trata directo con el comprador, sin comisión, con soporte por WhatsApp.',
    cost: 'Gratis',
    url: 'https://www.comproagro.com',
    caution: 'Las cifras de usuarios las reporta la empresa. Verifica al comprador antes de despachar.',
  },

  // ── Nivel 3 · Mirar el cultivo
  {
    level: 'campo',
    name: 'Plantix',
    who: 'Plantix',
    what: 'Diagnóstico de plagas y enfermedades por foto. Su biblioteca cubre café, cacao, banano, arroz y papa.',
    cost: 'App gratis',
    url: 'https://plantix.net/es/',
    caution: 'No cubre aguacate Hass ni palma. Es una primera sospecha, no un diagnóstico: confírmalo con tu técnico.',
  },
  {
    level: 'campo',
    name: 'Copernicus Browser',
    who: 'Unión Europea · Copernicus',
    what: 'Imágenes Sentinel gratuitas de tu lote: índices de vegetación, inundaciones y pérdida de cobertura.',
    cost: 'Gratis',
    url: 'https://browser.dataspace.copernicus.eu/',
    caution: 'En la zona andina y el Pacífico la nubosidad deja muchas fechas sin imagen útil.',
  },
  {
    level: 'campo',
    name: 'EOS Crop Monitoring',
    who: 'EOS Data Analytics',
    what: 'NDVI de tus lotes, mapa de riesgo, etapas del cultivo, mapas de dosis variable y pronóstico a 14 días, con bitácora y app.',
    cost: 'Registro gratis · planes por hectárea',
    url: 'https://eos.com/es/user-guide/crop-monitoring/account-and-pricing/',
    caution: 'Calibrado sobre todo para cultivos anuales: en café bajo sombra o cacao el satélite confunde el cultivo con el sombrío.',
  },
  {
    level: 'campo',
    name: 'Auravant',
    who: 'Auravant (Argentina)',
    what: 'Agronomía digital en español: imágenes satelitales, trazabilidad, maquinaria y extensiones.',
    cost: 'Empieza gratis · precios no publicados',
    url: 'https://www.auravant.com/',
    caution: 'Nació para soya y maíz del Cono Sur; pruébalo en tu cultivo antes de pagar.',
  },
  {
    level: 'campo',
    name: 'Cenicaña · CeniClima y visor',
    who: 'Cenicaña',
    what: 'Pronóstico por sitio, seguimiento de El Niño y La Niña, balance hídrico, telemetría para riego y sistema experto de fertilización para caña.',
    cost: 'Consultar',
    url: 'https://www.cenicana.org',
    caution: 'Pensado para la caña del valle del río Cauca.',
  },
  {
    level: 'campo',
    name: 'AClimate Colombia',
    who: 'Alianza Bioversity–CIAT',
    what: 'Datos climáticos por estación y mapas históricos para planear con el clima de tu zona.',
    cost: 'Gratis',
    url: 'https://colombia.aclimate.org',
    caution: 'Hoy no muestra pronóstico por cultivo ni fechas de siembra.',
  },

  // ── Nivel 4 · Construir capacidad propia
  {
    level: 'avanzado',
    name: 'Drones DJI Agras',
    who: 'DJI',
    what: 'Aspersión y mapeo con drones de las series T25 a T100.',
    cost: 'Por distribuidor',
    url: 'https://ag.dji.com/',
    caution: 'En Colombia aplica el RAC 100 de la Aerocivil: registro de todo dron de 200 g o más y, para uso comercial, certificado de explotador y póliza. La aspersión con equipos de más de 25 kg exige certificación adicional, y el plaguicida debe tener registro ICA. Confirma los requisitos vigentes con la Aerocivil.',
  },
  {
    level: 'avanzado',
    name: 'Google Earth Engine + AlphaEarth',
    who: 'Google',
    what: 'Series satelitales a escala de municipio y los mapas de AlphaEarth (DeepMind): una «huella» anual de cada cuadro de 10 m que sirve para clasificar cultivos con pocas muestras.',
    cost: 'Gratis no comercial · de pago para uso operativo',
    url: 'https://developers.google.com/earth-engine/datasets/catalog/GOOGLE_SATELLITE_EMBEDDING_V1_ANNUAL',
    caution: 'Un gremio o una gobernación que lo use para operar paga. AlphaEarth cubre 2017 a 2024. Exige programar en Python o JavaScript.',
  },
  {
    level: 'avanzado',
    name: 'Prithvi-EO-2.0',
    who: 'IBM y NASA',
    what: 'Modelo fundacional geoespacial abierto (Apache 2.0) que se ajusta para clasificar cultivos, inundaciones o quemas.',
    cost: 'Gratis · pesos en Hugging Face',
    url: 'https://huggingface.co/ibm-nasa-geospatial',
    caution: 'Trabaja a 30 m, grueso para el minifundio, y se ajustó fuera del trópico: hay que reentrenarlo con muestras colombianas.',
  },
  {
    level: 'avanzado',
    name: 'FarmVibes.AI',
    who: 'Microsoft',
    what: 'Marco abierto que fusiona imágenes satelitales, de dron y clima para estimar crecimiento o huella de carbono.',
    cost: 'Gratis · licencia MIT',
    url: 'https://github.com/microsoft/farmvibes-ai',
    caution: 'Para equipos de datos con Docker, no para el productor.',
  },
  {
    level: 'avanzado',
    name: 'n8n',
    who: 'n8n',
    what: 'Automatiza: baja el boletín de SIPSA, cruza con tus costos y manda una alerta por correo o WhatsApp cuando el precio pasa un umbral.',
    cost: 'Autoalojado gratis · nube desde unos 20 euros al mes',
    url: 'https://n8n.io/pricing/',
    ficha: 'n8n',
    caution: 'Autoalojarlo exige un servidor y alguien que lo mantenga.',
  },
]

export const CROP_ROUTES = [
  { crop: 'Café', icon: 'coffee', tools: ['Agroclima · Cenicafé (épocas de siembra, broca)', 'Plantix (roya y broca, como primera sospecha)', 'SIPSA y Agronet (precios)', 'Boletín de tu mesa agroclimática'] },
  { crop: 'Aguacate Hass', icon: 'leaf', tools: ['Sisfito-Hass del ICA (estado del predio para exportar)', 'SIPRA (aptitud)', 'EOS o Copernicus para vigor del lote', 'Asistente para preparar la auditoría de buenas prácticas'] },
  { crop: 'Arroz', icon: 'wheat', tools: ['Arroz Clima de Fedearroz', 'Registro de intención de siembra en el ICA', 'Plantix', 'Copernicus para seguir inundación y riego'] },
  { crop: 'Papa', icon: 'sprout', tools: ['Precios diarios y observatorio de Fedepapa', 'Piloto de seguro paramétrico de Fedepapa', 'Plantix (gota)', 'SIPSA'] },
  { crop: 'Caña', icon: 'sprout', tools: ['CeniClima y visor de Cenicaña', 'Sistema experto de fertilización', 'Telemetría para riego'] },
  { crop: 'Palma', icon: 'leaf', tools: ['GeoPalma de Cenipalma', 'Reporte fitosanitario en línea', 'Copernicus (sin Plantix: no cubre palma)'] },
  { crop: 'Banano', icon: 'leaf', tools: ['Predicción climática de Augura', 'Plantix', 'SIPSA'] },
  { crop: 'Ganadería', icon: 'beef', tools: ['Control Ganadero (registros sin internet)', 'RUV y cifras de Fedegán', 'TvGan para remates', 'Finagro (crédito e ICR)'] },
]

export const PROMPTS = [
  {
    title: 'Acta de asamblea de la asociación',
    level: 'Administrar',
    text: `Actúa como secretario de una asociación de productores en Colombia. Con estas notas de la asamblea, redacta un acta formal con: fecha, lugar, asistentes (solo número y cargos, sin cédulas), orden del día, decisiones con votación, compromisos con responsable y fecha, y espacio para firmas.
Notas:
[pega aquí tus notas o la transcripción]
Si algo no está en las notas, escribe «[por confirmar]» en vez de inventarlo.`,
  },
  {
    title: 'Costo de producción por hectárea',
    level: 'Administrar',
    text: `Soy productor de [cultivo] en [municipio, departamento], con [número] hectáreas. Ayúdame a armar una tabla de costos por hectárea para un ciclo, con columnas: labor o insumo, unidad, cantidad, precio unitario en pesos, total y mes en que se paga.
Estos son mis gastos reales: [pega lo que tengas].
No inventes precios: donde no te dé el dato, deja la celda vacía y dime qué debo averiguar. Al final, calcula el precio de venta por kilo con el que cubro costos.`,
  },
  {
    title: 'Del boletín agroclimático a un plan de la semana',
    level: 'Decidir con datos',
    text: `Te pego el boletín agroclimático de mi mesa técnica y el pronóstico del IDEAM. Cultivo [cultivo] en [vereda/municipio], a [altura] m.
1. Resume en 5 líneas qué dice para mi zona y mi cultivo.
2. Convierte las recomendaciones en un plan de labores para las próximas 2 semanas.
3. Señala qué recomendación depende de un dato que no está en el boletín.
Cita la página o sección del boletín de donde sale cada recomendación.
[pega el boletín]`,
  },
  {
    title: 'Proyecto para una convocatoria',
    level: 'Administrar',
    text: `Ayúdame a estructurar la propuesta de nuestra asociación para esta convocatoria. Te pego los términos de referencia y la información de la asociación.
Entrega: (a) lista de requisitos habilitantes con lo que tenemos y lo que falta; (b) borrador de problema, objetivos, actividades, cronograma e indicadores, usando solo lo que te doy; (c) preguntas que debo hacerle a la entidad.
No supongas requisitos que no estén en los términos.
[pega los términos y los datos de la asociación]`,
  },
  {
    title: 'Leer un mapa NDVI con criterio',
    level: 'Mirar el cultivo',
    text: `Te comparto una imagen de NDVI de mi lote de [cultivo] de [fecha] y la de hace un mes. Explícame en lenguaje sencillo qué zonas cambiaron, qué causas posibles hay (agua, plaga, nutrición, sombra, nubes) y qué debo revisar en campo para confirmarlo, en orden de prioridad. Dime también qué no se puede concluir solo con esta imagen.`,
  },
  {
    title: 'Diseñar una alerta de precios con n8n',
    level: 'Construir capacidad',
    text: `Quiero un flujo en n8n que cada mañana consulte el boletín de precios mayoristas SIPSA del DANE para [producto] en [central de abastos], lo compare con mi costo de producción de [valor] pesos por kilo y me envíe un correo si el precio supera ese costo en más de [porcentaje] %.
Dame los nodos paso a paso, qué dato saco de dónde y cómo pruebo el flujo antes de dejarlo programado. Si la fuente no tiene una API, dime cómo manejarlo.`,
  },
]

export const NOT_RECOMMENDED = [
  { name: 'Climate FieldView (Bayer)', why: 'No opera en Colombia: sus sitios locales son de Argentina, Brasil, México y otros países.' },
  { name: 'Halter (collares para ganado)', why: 'Sin disponibilidad comercial en Colombia; opera en Nueva Zelanda, Australia y EE. UU.' },
  { name: 'Kilimo', why: 'Dejó de ser una app de riego para el productor: hoy hace proyectos corporativos de agua, sin Colombia.' },
  { name: 'Agroptima', why: 'Hecho para la normativa española (PAC, cuaderno de explotación).' },
  { name: 'PlantVillage Nuru', why: 'Enfocada en África, sin español.' },
  { name: 'FarmerChat (Digital Green)', why: 'Su conocimiento es de India y África; no es fiable para café, cacao o aguacate colombianos.' },
  { name: 'Frubana y Agruppa', why: 'Frubana cerró y Agruppa tiene el dominio en venta.' },
]

export const DIAN_RULE = {
  title: '¿Tengo que facturar electrónicamente si vendo mi cosecha?',
  body: 'Por regla general, quien vende productos agrícolas o pecuarios factura. La excepción son los pequeños productores que cumplan todas las condiciones del parágrafo 3 del artículo 437 del Estatuto Tributario. Entre ellas: ingresos brutos de la actividad por debajo de 3.500 UVT en el año anterior o en el año en curso (unos $183,3 millones en 2026, con la UVT a $52.374), un solo establecimiento, no ser usuario aduanero y no tener contratos gravados de 3.500 UVT o más. Si no estás obligado, el comprador te expide un documento soporte.',
  source: 'DIAN · respuesta 100192467-1763 del 23-jun-2026, que cita el Oficio 904241 de 2021',
  url: 'https://normograma.dian.gov.co/dian/compilacion/docs/oficio_dian_5716_2026.htm',
  caution: 'Es una orientación general, no asesoría tributaria: confirma tu caso con un contador.',
}
