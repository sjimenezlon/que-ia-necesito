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

  {
    level: 'administrativo',
    name: 'Sinigán (app del ICA)',
    who: 'ICA',
    what: 'Registra animales y predios, tramita la guía de movilización y muestra el inventario y la trazabilidad bovina y bufalina del Sinigán V6, que opera desde el 20 de abril de 2026.',
    cost: 'Gratis',
    url: 'https://apps.apple.com/co/app/sinigan/id6758207217',
    caution: 'Necesita internet y usuario registrado. En la App Store tiene 1,6 de 5, con quejas por la verificación con foto.',
  },
  {
    level: 'administrativo',
    name: 'Identigan',
    who: 'IDENTIGAN SAS (Colombia)',
    what: 'Gestión del hato con chapeta visual o RFID: reproducción, sanidad, producción, inventario por finca y pesaje con básculas Bluetooth. Trabaja sin señal y sincroniza después.',
    cost: 'Pro: $40.000 al mes o $399.900 al año · Premium: $149.900 al mes (App Store Colombia)',
    url: 'https://apps.apple.com/co/app/identigan/id6449440032',
    caution: 'No estima el peso por foto: la báscula sigue siendo necesaria.',
  },
  {
    level: 'administrativo',
    name: 'Fairtrade Plot Insights',
    who: 'Fairtrade International y Satelligence',
    what: 'La cooperativa revisa la calidad de las coordenadas de sus socios, recibe el análisis de riesgo de deforestación y exporta el archivo GeoJSON que pide la ley europea.',
    cost: 'Gratis para cooperativas Fairtrade',
    url: 'https://www.fairtrade.net/en/get-involved/Press-centre/fairtrade-digital-system-plot-insights-gives-fairtrade-cooperatives-an-eudr-readiness-edge.html',
    caution: 'Solo sirve a cooperativas certificadas Fairtrade de café y cacao.',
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

  {
    level: 'datos',
    name: 'SoilGrids 2.0',
    who: 'ISRIC (Países Bajos)',
    what: 'Mapas mundiales de pH, carbono orgánico, textura y nitrógeno del suelo a 250 m, en seis profundidades, con la incertidumbre de cada dato.',
    cost: 'Gratis',
    url: 'https://isric.org/explore/soilgrids',
    caution: 'Es escala regional: no reemplaza el análisis de laboratorio del lote.',
  },
  {
    level: 'datos',
    name: 'Laboratorio Nacional de Suelos',
    who: 'IGAC',
    what: 'Más de 100 paquetes de análisis de suelo, agua de riego, compost y tejido vegetal, con una guía para tomar bien la muestra.',
    cost: 'Tarifas según resolución de 2026 · no verificadas',
    url: 'https://www.igac.gov.co/el-igac/areas-estrategicas/direccion-de-gestion-de-informacion-geografica/laboratorio-nacional-de-suelos',
    caution: 'Entrega datos, no un plan de fertilización: llévalos a un agrónomo.',
  },
  {
    level: 'datos',
    name: 'Global Nature Watch',
    who: 'WRI (antes Global Forest Watch)',
    what: 'Alertas casi en tiempo real de pérdida de bosque y vegetación, mapas de deforestación y un asistente con IA en vista previa.',
    cost: 'Gratis',
    url: 'https://www.wri.org/news/release-global-forest-watch-becomes-global-nature-watch-expanding-cover-more-land-ecosystems',
    caution: 'Cambió de nombre en septiembre de 2026 y su interfaz seguirá cambiando.',
  },
  {
    level: 'datos',
    name: 'OneSoil Scouting',
    who: 'OneSoil',
    what: 'NDVI y humedad de las últimas imágenes sin nubes de cada lote, estación meteorológica virtual y notas de campo con foto.',
    cost: 'Lo básico gratis · suscripción con precio según región, no publicado',
    url: 'https://help.onesoil.ai/en/articles/14885036-mobile-monitoring-subscription',
    caution: 'En inglés, y la nubosidad andina limita los datos del satélite de 10 m.',
  },
  {
    level: 'datos',
    name: 'WaPOR v3',
    who: 'FAO',
    what: 'Mapas de evapotranspiración, biomasa y productividad del agua; Colombia a 100 m, y Magdalena y Valle del Cauca a 20 m.',
    cost: 'Gratis',
    url: 'https://www.fao.org/in-action/remote-sensing-for-water-productivity/wapor-data/en',
    caution: 'Pensado para distritos de riego y gremios, no para la finca pequeña.',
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

  {
    level: 'campo',
    name: 'Agrio',
    who: 'Saillog',
    what: 'Diagnóstico de plagas, enfermedades y deficiencias por foto, con un plan de manejo y alertas. En español.',
    cost: 'Gratis con compras dentro de la app',
    url: 'https://agrio.app/',
    caution: 'No menciona cultivos tropicales: pruébalo junto a Plantix antes de confiar en él.',
  },
  {
    level: 'campo',
    name: 'Pl@ntNet',
    who: 'CIRAD, INRAE, INRIA e IRD (Francia)',
    what: 'Identifica plantas por foto: útil para saber qué arvense tienes en el lote.',
    cost: 'Gratis',
    url: 'https://plantnet.org/en/',
    caution: 'Su flora de arvenses es europea; en Colombia usa la flora mundial y espera menos precisión.',
  },
  {
    level: 'campo',
    name: 'Naturalista Colombia (iNaturalist)',
    who: 'Instituto Humboldt e iNaturalist',
    what: 'La app sugiere la especie de una planta o un insecto por foto y la comunidad la confirma.',
    cost: 'Gratis',
    url: 'https://colombia.inaturalist.org/',
    caution: 'Es de biodiversidad: identifica, pero no recomienda manejo.',
  },
  {
    level: 'campo',
    name: 'SenseHub',
    who: 'MSD Salud Animal',
    what: 'Collar o chapeta con sensor que detecta celo, cambios en la rumia y problemas de salud, y avisa al ganadero.',
    cost: 'Precio no publicado',
    url: 'https://www.msd-salud-animal.com.co/',
    caution: 'Inversión para lechería especializada; necesita una antena en la finca.',
  },
  {
    level: 'campo',
    name: 'METOS · FieldClimate',
    who: 'Pessl Instruments (filial en Barranquilla)',
    what: 'Estaciones meteorológicas, sensores de humedad de suelo, modelos de enfermedades y trampas de insectos con cámara, conectados a la nube.',
    cost: 'Precio no publicado',
    url: 'https://metos.global/en/metos-family-is-richer-for-another-member-metos-colombia/',
    caution: 'Equipo profesional; no encontramos estaciones de bajo costo con distribuidor en Colombia.',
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
  {
    level: 'avanzado',
    name: 'Whisp',
    who: 'FAO · Open Foris',
    what: 'Cruza varios mapas satelitales sobre el polígono de cada lote y clasifica su riesgo de deforestación después del 31-dic-2020, la fecha de corte de la ley europea. Hay app web, API y paquete de Python.',
    cost: 'Gratis, código abierto',
    url: 'https://pypi.org/project/openforis-whisp/',
    caution: 'Está en beta. La FAO lo probó con socios de café, cacao y palma en Colombia.',
  },
  {
    level: 'avanzado',
    name: 'Ubidots',
    who: 'Ubidots (Medellín)',
    what: 'Plataforma IoT para conectar sensores de humedad, estaciones o tanques, armar tableros y mandar alertas.',
    cost: 'USD 99 al mes con 50 dispositivos · STEM gratis para uso no comercial',
    url: 'https://ubidots.com/pricing',
    caution: 'No incluye sensores: el hardware se compra e integra aparte.',
  },
  {
    level: 'avanzado',
    name: 'Dataset de monilia (EAFIT) + Roboflow',
    who: 'Universidad EAFIT · Roboflow',
    what: '1.953 fotos de mazorcas de cacao sanas y con monilia, de Santander y Antioquia, para entrenar un detector YOLO; Roboflow permite entrenarlo sin montar servidores.',
    cost: 'Dataset gratis (CC BY 4.0) · Roboflow gratis con 10 créditos al mes',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12834835/',
    caution: 'Requiere saber programar y validar el modelo con tus propias fotos.',
  },
  {
    level: 'avanzado',
    name: 'Gemini Notebook (antes NotebookLM)',
    who: 'Google',
    what: 'Sube los manuales de Cenicafé, AGROSAVIA o tu gremio y pregunta: responde solo con esas fuentes y arma resúmenes en audio y cuestionarios para capacitar.',
    cost: 'Plan gratis hasta 50 fuentes por cuaderno',
    url: 'https://notebook.google/',
    ficha: 'notebooklm',
    caution: 'Necesita internet; no reemplaza al agrónomo.',
  },
]

export const CROP_ROUTES = [
  { crop: 'Café', icon: 'coffee', tools: ['Autorizar y mantener al día tu lote en el SICA de la FNC (ley europea)', 'Agroclima · Cenicafé (épocas de siembra, broca)', 'Plantix (roya y broca, como primera sospecha)', 'SIPSA y Agronet (precios)', 'Boletín de tu mesa agroclimática'] },
  { crop: 'Aguacate Hass', icon: 'leaf', tools: ['Sisfito-Hass del ICA (estado del predio para exportar)', 'SIPRA (aptitud)', 'EOS o Copernicus para vigor del lote', 'Asistente para preparar la auditoría de buenas prácticas'] },
  { crop: 'Arroz', icon: 'wheat', tools: ['Arroz Clima de Fedearroz', 'Registro de intención de siembra en el ICA', 'Plantix', 'Copernicus para seguir inundación y riego'] },
  { crop: 'Papa', icon: 'sprout', tools: ['Precios diarios y observatorio de Fedepapa', 'Piloto de seguro paramétrico de Fedepapa', 'Plantix (gota)', 'SIPSA'] },
  { crop: 'Caña', icon: 'sprout', tools: ['CeniClima y visor de Cenicaña', 'Sistema experto de fertilización', 'Telemetría para riego'] },
  { crop: 'Palma', icon: 'leaf', tools: ['PalmaMetric y app Cenipalma Monitor', 'GeoPalma de Cenipalma', 'Reporte fitosanitario en línea', 'Copernicus (sin Plantix: no cubre palma)'] },
  { crop: 'Banano', icon: 'leaf', tools: ['Predicción climática de Augura', 'Plantix', 'SIPSA'] },
  { crop: 'Cacao', icon: 'leaf', tools: ['Whisp o Global Nature Watch para el riesgo de deforestación del lote', 'Fairtrade Plot Insights si la cooperativa es certificada', 'Plantix o Agrio (monilia, como primera sospecha)', 'Dataset de monilia de EAFIT para quien quiera entrenar un detector'] },
  { crop: 'Hortalizas y frutas', icon: 'sprout', tools: ['SIPSA (precios mayoristas diarios)', 'Pl@ntNet o Naturalista para arvenses', 'Laboratorio de suelos del IGAC', 'OneSoil para seguir los lotes'] },
  { crop: 'Ganadería', icon: 'beef', tools: ['Sinigán (guía de movilización)', 'Control Ganadero o Identigan (registros sin internet)', 'SenseHub si es lechería especializada', 'RUV y cifras de Fedegán', 'TvGan para remates', 'Finagro (crédito e ICR)'] },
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
    title: 'Registro del hato desde notas de voz',
    level: 'Administrar',
    text: `Soy ganadero de [doble propósito / leche / ceba] en [municipio]. Te pego lo que dicté esta semana sobre los animales (partos, servicios, vacunas, pesajes, enfermos).
Ordénalo en una tabla con columnas: fecha, número o nombre del animal, evento, detalle, quién lo registró.
Al final, lista: vacas que deberían entrar a secado en los próximos 30 días, animales sin pesaje este mes y eventos que mencioné sin fecha.
No completes datos que no dije; marca «[falta]».
[pega la transcripción]`,
  },
  {
    title: 'Primera sospecha de una plaga, sin recetar',
    level: 'Mirar el cultivo',
    text: `Te adjunto fotos de hojas, tallo y fruto de mi [cultivo], en [municipio], a [altura] m. Lleva [días] días así y afecta a [porcentaje o número] de plantas. Clima reciente: [lluvia / sequía].
1. Dame 3 posibles causas, de la más a la menos probable, y qué señal de la foto apoya cada una.
2. Qué debo mirar en campo para distinguirlas (envés, raíz, olor, patrón en el lote).
3. Qué NO debo hacer mientras confirmo.
No recomiendes productos ni dosis: eso lo define el técnico con registro ICA.`,
  },
  {
    title: 'Prepararse para la ley europea de deforestación',
    level: 'Decidir con datos',
    text: `Soy [caficultor / productor de cacao / asociación] y vendo a un exportador que me pide demostrar que mi producto no viene de tierra deforestada.
Explícame en lenguaje sencillo qué me pueden pedir (coordenadas o polígono del lote, fechas, documentos), cómo tomar el polígono de mi finca con el celular y qué datos guardar.
Hazme una lista de verificación de 10 puntos. Dime qué debo confirmar con mi comprador o con el gremio, porque los requisitos y las fechas pueden haber cambiado.`,
  },
  {
    title: 'Solicitud de crédito agropecuario',
    level: 'Administrar',
    text: `Voy a pedir un crédito para [inversión: renovar café, comprar novillos, riego] por [valor] pesos. Tengo [hectáreas] ha de [cultivo] y vendo unos [kilos o litros] al [mes/año] a [precio].
1. Arma un flujo de caja mensual de 24 meses con ingresos, costos y la cuota estimada (deja la tasa como variable que yo lleno).
2. Dime en qué meses quedo en rojo y qué periodo de gracia necesitaría.
3. Lista los documentos que suele pedir el banco, aclarando que debo confirmarlos con Finagro o la entidad.
No inventes tasas ni subsidios.`,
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
  { name: 'Sentinel Hub EO Browser', why: 'Planet lo declaró obsoleto; usa Copernicus Browser, que está en el nivel 2.' },
  { name: 'Sensores para acuicultura y apicultura', why: 'No encontramos nada comercial y verificable en Colombia: solo prototipos universitarios. Es un hueco real.' },
  { name: 'Frubana y Agruppa', why: 'Frubana cerró y Agruppa tiene el dominio en venta.' },
]

export const DIAN_RULE = {
  title: '¿Tengo que facturar electrónicamente si vendo mi cosecha?',
  body: 'Por regla general, quien vende productos agrícolas o pecuarios factura. La excepción son los pequeños productores que cumplan todas las condiciones del parágrafo 3 del artículo 437 del Estatuto Tributario. Entre ellas: ingresos brutos de la actividad por debajo de 3.500 UVT en el año anterior o en el año en curso (unos $183,3 millones en 2026, con la UVT a $52.374), un solo establecimiento, no ser usuario aduanero y no tener contratos gravados de 3.500 UVT o más. Si no estás obligado, el comprador te expide un documento soporte.',
  source: 'DIAN · respuesta 100192467-1763 del 23-jun-2026, que cita el Oficio 904241 de 2021',
  url: 'https://normograma.dian.gov.co/dian/compilacion/docs/oficio_dian_5716_2026.htm',
  caution: 'Es una orientación general, no asesoría tributaria: confirma tu caso con un contador.',
}
// ── Casos reales en Colombia · fuente leída; press: true = la cifra solo está en prensa
export const CASES = [
  {
    actor: 'Fedearroz · programa AMTEC',
    crop: 'Arroz', region: 'Tolima, Huila, Casanare, Meta y otros', level: 'campo',
    tech: 'Paquete de precisión: nivelación con Land Plane, siembra en surco, densidad ajustada y semilla certificada.',
    result: 'En 2025 se aplicó en 229.656 ha (55 % del área del semestre A). Rendimiento en riego: 6.896 kg/ha con AMTEC frente a 6.300 kg/ha de promedio nacional.',
    source: 'Fedearroz', url: 'https://fedearroz.com.co/es/fondo-nacional-del-arroz/transferencia-de-tecnologia/amtec/',
  },
  {
    actor: 'Cenipalma · PalmaMetric',
    crop: 'Palma', region: 'Zonas palmeras', level: 'avanzado',
    tech: 'Plataforma geoespacial con NDVI de Sentinel-2. Incluye la app Cenipalma Monitor (IA para calidad de racimo y conteo de plagas, funciona sin señal) y Detector Palmas, un complemento de QGIS que cuenta palmas en ortofotos de dron.',
    result: 'Gratis para productores. Los datos de estaciones requieren el Registro Nacional de Palmicultores.',
    source: 'Cenipalma', url: 'https://palmametric.cenipalma.org/',
  },
  {
    actor: 'Cenicafé (FNC)',
    crop: 'Café', region: 'Zona cafetera', level: 'avanzado',
    tech: 'Apps de manejo y poscosecha que funcionan sin conexión, registro de floración y broca con ArcGIS Survey123, y un prototipo de agente de IA que responde consultas con la ciencia de Cenicafé.',
    result: 'Según el Informe anual 2025, el agente aún es un prototipo; no hay cifras de uso.',
    source: 'Cenicafé · Informe anual 2025', url: 'https://publicaciones.cenicafe.org/index.php/infanual/article/download/4896/5089/3834',
  },
  {
    actor: 'FNC · georreferenciación de fincas para la ley europea de deforestación',
    crop: 'Café', region: 'Nacional', level: 'datos',
    tech: 'El Sistema de Información Cafetera (SICA) georreferencia las fincas, y los exportadores consultan las coordenadas de los lotes para probar que el café no viene de zonas deforestadas.',
    result: 'En agosto de 2024 había más de 30.000 caficultores capacitados y la plataforma estaba en pruebas con exportadores. No hay cifra oficial de 2025-2026.',
    source: 'Portafolio', url: 'https://www.portafolio.co/economia/agro/asi-funcionara-la-plataforma-de-georreferenciacion-cafetera-611716', press: true,
  },
  {
    actor: 'Banasan',
    crop: 'Banano', region: 'Zona Bananera (Magdalena)', level: 'avanzado',
    tech: 'Aspersión de precisión con drones contra plagas y sigatoka, también para pequeños productores aliados.',
    result: 'Pasó a 19.000 ha en 2025, con 30 % menos de costo de aspersión por hectárea para pequeños productores, que son el 35 % del área.',
    source: 'Agronegocios, feb-2026', url: 'https://www.agronegocios.co/agricultura/drones-utilizados-para-control-de-plagas-en-el-magdalena-4319420', press: true,
  },
  {
    actor: 'Incauca',
    crop: 'Caña', region: 'Cauca y Valle del Cauca', level: 'avanzado',
    tech: 'Drones para el ~80 % de la aplicación de herbicida y una app (Incauca Var 1.0) que simula con IA para escoger la variedad que se siembra.',
    result: 'La app apoyó la siembra de 3.200 ha en 2025. La empresa reporta 25 % menos fertilizante químico y 12 % más de rendimiento.',
    source: 'Agronegocios, sep-2025', url: 'https://www.agronegocios.co/tecnologia/proceso-de-mecanizacion-de-la-cosecha-de-incauca-4235537', press: true,
  },
  {
    actor: 'Riopaila Castilla',
    crop: 'Caña', region: 'Valle del Cauca', level: 'avanzado',
    tech: 'Programador de cosecha con variables geoespaciales, modelos de rendimiento y de transitabilidad según el clima, y control avanzado de calderas.',
    result: 'Reporta un modelo de rendimiento seis veces más preciso y entre 3 % y 10 % menos energía en la fábrica.',
    source: 'El País, jul-2026', url: 'https://www.elpais.com.co/500-empresas/la-inteligencia-artificial-es-un-pilar-estrategico-no-es-una-iniciativa-aislada-riopalia-2500.html', press: true,
  },
  {
    actor: 'Fedepapa',
    crop: 'Papa', region: 'Cundinamarca, Boyacá, Nariño', level: 'datos',
    tech: 'Observatorio de la Papa (precios y abastecimiento, abierto), Solana (mapeo satelital y de suelos para la aptitud) y Progresus (mapeo fitosanitario georreferenciado).',
    result: 'Según el gerente, Solana acierta el 85 % de las veces al indicar dónde se puede cultivar papa.',
    source: 'Agronegocios, oct-2025', url: 'https://www.agronegocios.co/tecnologia/las-nuevas-tecnologias-fortalecen-las-capacidades-productivas-del-sector-papero-4239860', press: true,
  },
  {
    actor: 'SiembraViva · asistente JUACO',
    crop: 'Café, cacao, plátano', region: 'Colombia y otros tres países', level: 'administrativo',
    tech: 'Asistente agronómico por WhatsApp que recibe texto, voz y foto, apoyado en análisis microbiológicos del suelo.',
    result: '135 fincas, más de 1.100 revisiones y 68 % de usuarios activos a los tres meses. Su meta es bajar al menos 15 % el gasto en fertilizantes.',
    source: 'El País, nov-2026', url: 'https://www.elpais.com.co/colombia/lanzan-asistente-agronomico-digital-para-reducir-hasta-en-un-15-el-gasto-en-fertilizantes-2055.html', press: true,
  },
  {
    actor: 'MinAgricultura y FAO · mesas agroclimáticas',
    crop: 'Varios', region: 'Nacional', level: 'datos',
    tech: 'Convierten el pronóstico del clima en calendarios y recomendaciones para cada territorio.',
    result: '447 diálogos en 30 departamentos con 7.175 participantes (2024-2025) y 66 calendarios agroclimáticos.',
    source: 'Valora Analitik, feb-2026', url: 'https://www.valoraanalitik.com/?p=553897', press: true,
  },
  {
    actor: 'Colombia Agroalimentaria Sostenible (MinAgricultura, CIAT)',
    crop: 'Varios y ganadería', region: '16 departamentos', level: 'datos',
    tech: '37 estaciones agroclimáticas en tiempo real y parcelas con cámaras para medir emisiones.',
    result: 'A marzo de 2025: 9.649 agricultores capacitados y 200 parcelas productivas.',
    source: 'Alianza Bioversity-CIAT', url: 'https://alliancebioversityciat.org/stories/results-2024-colombia-agroalimentaria-sostenible',
  },
  {
    actor: 'Seguro agropecuario con incentivo',
    crop: 'Varios', region: 'Nacional', level: 'administrativo',
    tech: 'Seguro paramétrico, que paga según un índice (lluvia, temperatura) sin necesidad de un perito en la finca, junto al seguro tradicional.',
    result: '75.419 productores asegurados en 2025, 99 % pequeños. El paramétrico cubrió a más de 36.000.',
    source: 'Revista Fasecolda', url: 'https://revista.fasecolda.com/index.php/revfasecolda/article/download/1145/1082/1989',
  },
  {
    actor: 'Universidad Nacional (Bogotá)',
    crop: 'Maíz', region: 'Cumaribo (Vichada)', level: 'avanzado',
    tech: 'Sentinel-2, Google Earth Engine, QGIS y Segment Anything, todo gratuito, para clasificar el estado del cultivo en cinco zonas.',
    result: 'Coincide en más del 90 % con la clasificación de un experto.',
    source: 'Agencia de Noticias UNAL, oct-2025', url: 'https://agenciadenoticias.unal.edu.co/detalle/satelites-monitorean-estado-de-salud-de-cultivos-de-maiz',
  },
  {
    actor: 'Universidad Nacional (Medellín)',
    crop: 'Cebolla larga y flores', region: 'San Cristóbal (Medellín)', level: 'avanzado',
    tech: 'Un dron comercial de unos $2 millones y un modelo de visión artificial (Mask R-CNN) que identifica los cultivos.',
    result: '93 % de precisión. Pensado para que esté al alcance de pequeños productores.',
    source: 'Agencia de Noticias UNAL, jul-2024', url: 'https://agenciadenoticias.unal.edu.co/detalle/con-drones-e-inteligencia-artificial-identifican-cultivos-en-medellin',
  },
  {
    actor: 'Agricapital',
    crop: 'Varios', region: 'Nacional, vía tiendas de insumos', level: 'administrativo',
    tech: 'Crédito digital que se ofrece en tiendas de insumos aliadas.',
    result: 'El 81 % de sus clientes son pequeños productores y el 45 % no tenía historial crediticio (nov-2024).',
    source: 'Forbes Colombia', url: 'https://forbes.co/2024/11/06/emprendedores/agricapital-recauda-us7-4-millones-para-impulsar-financiamiento-al-sector-agricola-en-colombia', press: true,
  },
]

export const EUDR = {
  title: 'Ley europea de deforestación: las fechas que importan',
  body: 'Desde el 30 de diciembre de 2026, los grandes y medianos operadores que vendan café, cacao, palma, carne, caucho, soya o madera en la Unión Europea deben probar que el producto no viene de tierra deforestada después del 31 de diciembre de 2020. Para micro y pequeñas empresas y personas naturales, la fecha es el 30 de junio de 2027. Lo hace el exportador o importador, con la geolocalización de cada lote: para lotes de menos de 4 ha basta un punto GPS. Al caficultor le toca autorizar el uso de sus datos y mantener su lote al día en el SICA de la FNC.',
  source: 'Reglamento (UE) 2023/1115, modificado por el 2025/2650 · resumen de Hogan Lovells',
  url: 'https://www.hlc.com/en/publications/eu-deforestation-regulation-commission-publishes-simplification-package-ahead-of-december-2026',
  caution: 'Algunos medios dicen 31 de diciembre: la fecha correcta es el 30. Confirma con tu comprador qué formato de datos te pide.',
}
