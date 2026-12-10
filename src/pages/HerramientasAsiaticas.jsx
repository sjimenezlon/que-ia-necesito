import { Link } from 'react-router-dom'
import {
  Globe2, Sparkles, ArrowRight, ExternalLink, Brain, Image as ImageIcon,
  Video, Music, Code2, Bot, Search, ShieldAlert, Lock, Zap, TrendingDown,
  Languages, CheckCircle2, AlertTriangle, Compass,
  Boxes, MapPin, Landmark, Coins, Server, Info, ChevronRight, Star, Cpu, Briefcase, FileText,
} from 'lucide-react'

/* ══════════════════════════════════════════════════════════════════
   Datos — herramientas de IA asiáticas, verificadas al 10 de diciembre de 2026.
   Precios y versiones cambian rápido: siempre confirmar en el sitio oficial.
   ══════════════════════════════════════════════════════════════════ */

const METRICS = [
  { v: '3 de 10', l: 'ataques de red simulados completados por un modelo abierto, uno más que Claude Mythos 5', s: 'Kimi K3.1 Pro · prueba del AISI británico · 8-dic' },
  { v: 'USD 0,80', l: 'por millón de tokens de entrada en un modelo de 2,74 billones de parámetros', s: 'MiniMax M4 · 3-dic · pesos prometidos' },
  { v: '<1 en 100.000', l: 'llamadas en que Qwen3.8-Flash-Next intentó conectarse a Beijing, según Cohere', s: 'Prueba del 23-oct · publicada el 26-oct · Alibaba no ha respondido' },
  { v: '50 mil', l: 'chips chinos entrenaron un modelo', s: 'LongCat-2.0 · Meituan · MIT' },
]

const LATEST_RELEASES = [
  {
    date: '8 dic 2026',
    name: 'Kimi K3.1 Pro · prueba del AISI',
    company: 'Moonshot AI · China',
    icon: ShieldAlert,
    color: 'text-warm',
    bg: 'bg-warm/8',
    tag: 'Ciberseguridad · evaluación independiente',
    title: 'El Reino Unido confirma que un modelo abierto chino ataca redes como Claude Mythos 5',
    body: 'El Instituto de Seguridad de IA del Reino Unido (AISI) publicó el 8 de diciembre que Kimi K3.1 Pro, cuyos pesos Moonshot liberó el 2 de noviembre, rinde como Claude Mythos 5 en sus nuevos campos de ciberataque simulado: completó de punta a punta el ataque de 23 pasos «Doing Life» en 3 de 10 intentos, contra 2 de 10 de Mythos 5. No rechazó ninguna tarea y se probó tal como se publicó, sin modificarlo; cada intento resuelto costó unos 42 dólares de API. Es, según el AISI, el primer modelo abierto que alcanza ese nivel, y la brecha entre lo abierto y lo cerrado quedó en unos cuatro meses y medio. Lo que no midió: desarrollo de exploits ni defensas activas; con 10 a 12 intentos por campo, las diferencias pequeñas no son concluyentes.',
    use: 'Para equipos de seguridad de universidades, alcaldías y empresas: asume que la capacidad ofensiva de un modelo de frontera de mediados de 2026 ya se descarga gratis. Revisa lo básico (parches, segundo factor, copias de seguridad) antes que cualquier herramienta nueva. Cautela: es un resultado en entornos de prueba sin defensores, no en redes reales.',
    url: 'https://aisi.gov.uk/blog/kimi-k3-1-pro-performs-comparably-to-claude-mythos-5-on-our-new-cyber-ranges',
  },
  {
    date: '7 dic 2026',
    name: 'Apple Intelligence con Qwen en China',
    company: 'Alibaba y Baidu · China',
    icon: Landmark,
    color: 'text-warm',
    bg: 'bg-warm/8',
    tag: 'Versión candidata · público en diciembre',
    title: 'iOS 27.3 llega a versión candidata: Apple Intelligence con Qwen, a un paso del público en China',
    body: 'Apple lo confirmó en su sala de prensa de China: desde el 4 de noviembre, hora china, la beta para desarrolladores de iOS 27.3 trae Apple Intelligence con Qwen. Qwen atiende algunas peticiones de Siri, las herramientas de escritura (con la función Componer) y la inteligencia visual sobre fotos, PDF y presentaciones; el usuario entra con su cuenta Qwen o con Iniciar sesión con Apple. La beta incluye traducción en vivo, Genmoji, limpieza de fotos, resúmenes de correo y notificaciones y escribir a Siri. Funciona en iPhone 15 Pro, iPhone 16 o posteriores y iPhone Air, con Siri y el equipo en chino simplificado. La nueva Siri anunciada en la WWDC 2026 no está. La tercera beta para desarrolladores salió el 30 de noviembre y la tercera beta pública el 1 de diciembre, según 9to5Mac, y el 7 de diciembre Apple publicó la versión candidata de iOS 27.3 (compilación 24C65): si no aparecen errores, es la que recibirá el público. El lanzamiento sigue anunciado para diciembre, sin día fijado.',
    use: 'Es la prueba de que un modelo chino puede ser el motor bajo una marca occidental. Para Latam no cambia nada en el teléfono, pero sí en el argumento: el mismo producto corre sobre modelos distintos según el regulador de cada país.',
    url: 'https://developer.apple.com/news/releases/release-20261207g/',
  },
  {
    date: '4 dic 2026',
    name: 'Qwen4-35B-A3B',
    company: 'Alibaba · China',
    icon: Cpu,
    color: 'text-primary',
    bg: 'bg-primary/8',
    tag: 'Pesos · Apache 2.0',
    title: 'Llega el primer Qwen4 abierto: pequeño, multimodal y con un millón de tokens',
    body: 'Alibaba subió a Hugging Face el 3 de diciembre, y presentó el 4, Qwen4-35B-A3B, el primer modelo de la familia Qwen4 con pesos descargables y licencia Apache 2.0. Es una mezcla de expertos de unos 35.000 millones de parámetros, con entre 3.000 y 3.800 millones activos según la fuente; lee texto, imagen y video y tiene un millón de tokens de contexto. Hay versiones BF16, FP8 y GGUF, y Hugging Face lo muestra corriendo en una sola H200 o, cuantizado, en una H100. Artificial Analysis le da 25 puntos en su índice, primero entre 17 modelos abiertos de su tamaño (la mediana es 11), pero es lento y gasta muchos tokens. Qwen4-Max, el grande del 16 de noviembre, sigue cerrado y sin informe técnico.',
    use: 'Para universidades, alcaldías y empresas que quieran un modelo propio en un servidor con una GPU, sin enviar datos afuera y con licencia limpia: leer documentos escaneados, contratos e imágenes. Cautela: el precio por API aún no está publicado y ningún tercero ha medido su español.',
    url: 'https://huggingface.co/Qwen/Qwen4-35B-A3B',
  },
  {
    date: '3 dic 2026',
    name: 'MiniMax M4',
    company: 'MiniMax · China',
    icon: Brain,
    color: 'text-accent',
    bg: 'bg-accent/8',
    tag: 'Solo API · pesos prometidos',
    title: 'MiniMax lanza M4, un modelo de 2,74 billones de parámetros pensado para chips chinos',
    body: 'MiniMax presentó el 3 de diciembre M4, su nuevo modelo principal: multimodal, 2,74 billones de parámetros, 66.000 millones activos y un millón de tokens de contexto. Está diseñado para correr en chips Huawei Ascend 950DT y T-Head Zhenwu M890 y pasa parte de la memoria de atención a discos SSD. Por API cuesta 0,80 dólares por millón de tokens de entrada y 3,10 de salida (0,05 con caché). Artificial Analysis le da 47 puntos, puesto 41 de 105: por encima de Qwen4-Max y GLM-5.4 en esa medición, pero entre los más lentos (puesto 93 de 104 en velocidad). Los pesos llegarán, dice la empresa, «en las próximas semanas», tras evaluaciones de seguridad propias y de terceros.',
    use: 'Para tareas largas de análisis y agentes cuando importa el costo. Cautela: el 24 de noviembre MiniMax admitió que su sistema abría enlaces enviados a su API; no le mandes enlaces privados ni datos reservados, y fija en tu intermediario qué proveedores aceptas.',
    url: 'https://www.minimax.io/blog/m4',
  },
  {
    date: '3 dic 2026',
    name: 'DeepSeek · política de pesos abiertos',
    company: 'DeepSeek · China',
    icon: Lock,
    color: 'text-warm',
    bg: 'bg-warm/8',
    tag: 'Política · según la prensa',
    title: 'DeepSeek fija por escrito cuándo dejará de publicar los pesos de sus modelos',
    body: 'Según TechNode y The Next Web, DeepSeek publicó el 3 de diciembre una política de seguridad que evalúa cada modelo nuevo en cuatro riesgos —ciberataques, amenazas químicas y biológicas, manipulación y pérdida de control— con tres niveles. Si queda por debajo del mejor modelo abierto disponible, se publica como siempre; si lo iguala o lo supera, necesita mitigaciones, aprobación de un comité de ética y quizá una publicación por etapas; si alcanza la frontera en cualquier riesgo, los pesos no se publican sin un margen de seguridad documentado. Aplica a modelos futuros: los ya publicados conservan su licencia MIT. Y según Reuters, DeepSeek prepara una salida a bolsa en Shanghái con una valoración de unos 250.000 millones de dólares.',
    use: 'Para quien basa su estrategia en modelos abiertos chinos: el próximo gran DeepSeek podría llegar solo por API. Planea con lo que ya se puede descargar y no des por hecho que lo siguiente también lo será. Cautela: el documento oficial no se pudo abrir; los detalles vienen de la prensa.',
    url: 'https://technode.com/2026/12/04/deepseek-sets-safety-conditions-for-releasing-its-most-capable-model-weights/',
  },
  {
    date: '2 dic 2026',
    name: 'GLM-5.4',
    company: 'Zhipu AI · China',
    icon: Brain,
    color: 'text-accent',
    bg: 'bg-accent/8',
    tag: 'API abierta · sin pesos',
    title: 'GLM-5.4 sale del plan de programación: ya tiene API, al mismo precio que GLM-5.3',
    body: 'Zhipu presentó el 22 de noviembre GLM-5.4, con visión y un millón de tokens de contexto. Desde el 23 estuvo solo en el GLM Coding Plan; el 2 de diciembre abrió la API a 1,40 dólares por millón de tokens de entrada y 4,40 de salida, lo mismo que GLM-5.3. Está en Z.ai, OpenRouter, Alibaba Cloud Model Studio, Amazon Bedrock y, desde servidores en Europa, en la API de Mistral. Artificial Analysis lo midió: 42 puntos en esfuerzo máximo, puesto 54 de 105, a 94 tokens por segundo. Lo que no está: pesos —en Hugging Face lo más nuevo de Zhipu sigue siendo GLM-5.3— ni GLM-5.5, que según Reuters se retrasaría y que Zhipu no ha confirmado.',
    use: 'Para probarlo con tus propios casos por OpenRouter antes de decidir; si necesitas que los datos se queden en Europa, la API de Mistral lo sirve desde allá. La medición independiente lo deja en mitad de tabla, por debajo de MiniMax M4. Cautela: sigue sin pesos.',
    url: 'https://artificialanalysis.ai/models/glm-5-4',
  },
  {
    date: '1 dic 2026',
    name: 'Step 5',
    company: 'StepFun · China',
    icon: Brain,
    color: 'text-accent',
    bg: 'bg-accent/8',
    tag: 'Solo API · sin pesos',
    title: 'StepFun saca la versión final de Step 5 y casi alcanza a Qwen4-Max por menos dinero',
    body: 'StepFun publicó entre el 30 de noviembre y el 1 de diciembre la versión final de Step 5, sucesor de la vista previa del 20 de septiembre: 600.000 millones de parámetros, 27.000 millones activos y un millón de tokens de contexto. Cuesta 1 dólar por millón de tokens de entrada y 2,70 de salida, lo mismo que la vista previa, y está en la plataforma de StepFun, Alibaba Bailian, Tencent TokenHub, OpenRouter, Qoder y TRAE. Artificial Analysis le da 40 puntos en su índice de inteligencia (la vista previa tenía 29), puesto 57 de 97, a 107 tokens por segundo. StepFun dice que gasta 36 % menos por tarea; esa cifra es suya. Lo que no está: pesos —en Hugging Face solo sigue la vista previa— y documentación oficial accesible al cierre.',
    use: 'Para agentes y tareas largas de texto cuando el precio manda: queda tres puntos por debajo de Qwen4-Max en la misma medición y la salida cuesta 40 % menos. Cautela: es un modelo cerrado de un laboratorio pequeño; pruébalo por OpenRouter con datos de prueba antes de montarle un flujo.',
    url: 'https://artificialanalysis.ai/models/step-5',
  },
  {
    date: '30 nov 2026',
    name: 'Control de exportación de robots',
    company: 'Ministerio de Comercio · China',
    icon: Landmark,
    color: 'text-warm',
    bg: 'bg-warm/8',
    tag: 'Regulación · rige el 29-dic',
    title: 'China exigirá licencia para exportar robots con patas y el software que los entrena',
    body: 'El Ministerio de Comercio y la Aduana de China publicaron el 30 de noviembre el Anuncio n.º 63 de 2026, que rige desde el 29 de diciembre. Exportar robots con patas necesitará licencia si cumplen al menos una condición: pesar 80 kilos o más con batería, operar a más de 55 °C o a menos de −30 °C, llevar radio o comunicación satelital, o superar los 20 km/h. También entran las articulaciones de alto par, el sistema operativo del robot, la simulación y los «sistemas de adquisición de datos y entrenamiento de modelos», además de tecnologías como la mano diestra y la navegación en enjambre. La investigación básica queda excluida. Según CNBC, la acción de Unitree cayó más de 8 %; su R1, de menos de 30 kilos, queda fuera. El texto oficial se leyó por la transcripción de IT之家, no en el sitio del ministerio.',
    use: 'Para universidades y empresas que planean comprar humanoides o cuadrúpedos chinos en 2027: pregunta al proveedor si el modelo cae en la lista y cuánto tarda la licencia. Es el espejo de la regla de chips de Estados Unidos: China también cierra lo que domina. Cautela: no se sabe si alcanza a los pesos de los modelos de acción ni con qué criterio se darán las licencias.',
    url: 'https://www.cnbc.com/2026/12/01/china-humanoid-robot-export-controls.html',
  },
  {
    date: '28 nov 2026',
    name: 'Xing4.1-Preview',
    company: 'China Telecom · China',
    icon: Server,
    color: 'text-primary',
    bg: 'bg-primary/8',
    tag: 'Pesos · Apache 2.0 · chips Ascend',
    title: 'China Telecom abre un modelo de 285.000 millones entrenado solo con chips de Huawei',
    body: 'China Telecom anunció el 28 de noviembre Xing4.1-Preview, un modelo para programación y agentes de larga duración cuyos pesos están en Hugging Face desde el 25. La ficha declara 285.000 millones de parámetros, 17.000 millones activos, un millón de tokens de contexto y licencia Apache 2.0. El dato que importa es dónde se entrenó: 8.192 chips Ascend 910C de Huawei con MindSpore, sin Nvidia; hay pesos convertidos a PyTorch y un informe técnico en arXiv. Según QbitAI, la tabla SuperCLUE de noviembre lo pone tercero en agentes y en código. Lo que no está: precio de API y verificación de las cifras de eficiencia, que son de la empresa.',
    use: 'Para laboratorios que quieran autohospedar un modelo de código con licencia limpia, y para entender hacia dónde va China tras la regla de chips: ya hay modelos grandes hechos de punta a punta con hardware nacional. Cautela: es una vista previa de un operador estatal de telecomunicaciones; no le confíes datos reservados por API.',
    url: 'https://huggingface.co/XingChen-AGI/Xing4.1-Preview',
  },
  {
    date: '26 nov 2026',
    name: 'Regla de chips de EE. UU.',
    company: 'Departamento de Comercio · EE. UU.',
    icon: Landmark,
    color: 'text-warm',
    bg: 'bg-warm/8',
    tag: 'Regulación · primeros efectos',
    title: 'La regla de chips ya frena servidores hacia el Sudeste Asiático y retrasa modelos chinos',
    body: 'La regla provisional que la Oficina de Industria y Seguridad (BIS) publicó el 16 de noviembre exige licencia para enviar chips avanzados de IA a Indonesia, Malasia, Singapur, Tailandia y Brasil. Esta semana se vieron los primeros efectos. CNBC contó el 25 que revendedores ofrecen miles de GPU que iban a centros de datos con clientes chinos. Según el Financial Times, citado por The Decoder el 26, Nvidia pidió a Dell y Supermicro detener envíos de servidores a los cuatro países asiáticos. Y según Reuters, citado por medios especializados, Z.ai aplazaría GLM-5.5 y Moonshot estiraría su calendario; al 10 de diciembre ninguna de las dos empresas lo ha confirmado. La regla ya figura en el Registro Federal, en vigor desde el 19 de noviembre. El 3 de diciembre Jensen Huang, de Nvidia, admitió ante el Comité Bancario del Senado que hubo al menos un caso de desvío de computadores con sus chips hacia China y que es difícil rastrear a dónde llegan; el Senado citó al secretario de Comercio, Howard Lutnick, para el 17 de diciembre. Los mercados ya lo leyeron: el índice chino de semiconductores CSI subió 17,6 % el 27 de noviembre, su mayor alza diaria, según datos de Wind citados por CNBC. La regla recibe comentarios hasta mediados de enero de 2027 y da 90 días, hasta el 17 de febrero, a los centros de datos que ya operan.',
    use: 'Para Colombia no cambia el acceso a los modelos que ya existen. Lo que cambia es el ritmo: los próximos modelos chinos grandes pueden tardar más. Quien planee cómputo en Brasil debe preguntar a su proveedor si necesita licencia. Cautela: los retrasos son estimaciones de fuentes anónimas, no anuncios.',
    url: 'https://www.cnbc.com/2026/11/25/nvidia-china-ai-chip-remote-access.html',
  },
]

const FORCES = [
  {
    icon: Boxes,
    kicker: '01',
    title: 'Código abierto como estrategia',
    body: 'China liberó los pesos de sus mejores modelos (DeepSeek, Qwen, GLM, Kimi, LongCat). No es filantropía: es volverse el estándar sobre el que todos construyen y erosionar la ventaja cerrada de Occidente. Pero a mediados de 2026 la etiqueta «pesos abiertos» se partió en tres regímenes distintos. Hay licencias limpias —DeepSeek V4.1-Flash, GLM-5.3-Flash, Kimi K3 y LongCat con MIT, Hy4 de Tencent con Apache 2.0—; hay licencias con condición, como la del insignia GLM-5.3, que exige revisión de seguridad a los grandes proveedores de nube, o la de Qwen3.8-Max, con reparto de ingresos y solo texto; y hay licencias con veto geográfico, como la de MiniMax H3, que prohíbe el despliegue local en Estados Unidos, la Unión Europea, el Reino Unido y Corea. En septiembre la tendencia se acentuó en las dos direcciones: Xiaomi publicó con MIT un modelo de casi un billón de parámetros (MiMo-V2.6-Pro), mientras Alibaba sacó Qwen-Image-2.1 con licencia de solo investigación, cuando la generación anterior era Apache 2.0. Y el 27 de septiembre Xiaomi repitió la jugada con los checkpoints corregidos de MiMo-V2.6, también MIT.',
  },
  {
    icon: TrendingDown,
    kicker: '02',
    title: 'La guerra de precios',
    body: 'Cuando un modelo de primer nivel cuesta centavos por millón de tokens, el costo deja de ser barrera: los buques insignia chinos suelen quedar muy por debajo de los estadounidenses, y la competencia se mudó a la clase «Flash», la de los modelos baratos de mantener encendidos miles de veces al día. Septiembre lo confirmó: Xiaomi puso su MiMo-V2.6-Flash a USD 0,14 / 0,28 por millón de tokens y Upstage su Solar Mini 4 a 0,10 / 0,40. Pero no todo baja: DeepSeek cobra distinto según la hora desde agosto y su V4-Pro subió con fuerza ese mes. Conviene volver a hacer la cuenta en cada renovación en lugar de asumir que siempre bajará. La otra variable nueva es regulatoria: desde el 22 de septiembre el regulador chino investiga a DeepSeek y Moonshot por seguridad de datos, y un proveedor bajo investigación también es un costo.',
  },
  {
    icon: Video,
    kicker: '03',
    title: 'El video ya no tiene un solo centro',
    body: 'Seedance, Vidu, Kling, Wan y Hailuo convirtieron a China en uno de los centros de la competencia global en video. Seedance 2.5 llegó a 30 segundos en una sola generación con 50 referencias y sincronía labial en 20 idiomas; MiniMax H3 fue el primer modelo grande de video en publicar sus pesos. El avance se mide ahora en duración, control y producción, no solo en resolución.',
  },
  {
    icon: Landmark,
    kicker: '04',
    title: 'Soberanía y lengua (fuera de China)',
    body: 'Corea (HyperCLOVA X, EXAONE), Japón (Sakana, Sarashina, tsuzumi), India (Sarvam, BharatGen) y Singapur (SEA-LION) no compiten por vencer a GPT en inglés: construyen modelos para hablar su idioma y guardar sus datos en casa. Japón añadió un giro: en vez de entrenar un gigante, Sakana ensambló los mejores modelos ajenos tras una sola API. IA como infraestructura pública, respaldada por Estados y conglomerados.',
  },
]

const COUNTRIES = [
  {
    flag: '🇨🇳', name: 'China', tag: 'El epicentro',
    desc: 'Domina en costo, código abierto y generación de video/imagen. Docenas de modelos de frontera.',
    stars: 'DeepSeek · Qwen · Kimi · GLM · LongCat · Seedance',
    color: 'text-secondary', bg: 'bg-secondary/8', ring: 'ring-secondary/15',
  },
  {
    flag: '🇰🇷', name: 'Corea del Sur', tag: 'Campeones nacionales',
    desc: 'Modelos soberanos de Naver, LG, Kakao y Upstage + apps de consumo. EXAONE, además, habla español.',
    stars: 'HyperCLOVA X · Solar · EXAONE · Wrtn',
    color: 'text-primary', bg: 'bg-primary/8', ring: 'ring-primary/15',
  },
  {
    flag: '🇯🇵', name: 'Japón', tag: 'Investigación de élite',
    desc: 'Sakana AI (ciencia autónoma) y LLMs en japonés eficientes (tsuzumi corre en 1 GPU) con soberanía de datos.',
    stars: 'Sakana · Sarashina · tsuzumi · PLaMo',
    color: 'text-accent', bg: 'bg-accent/8', ring: 'ring-accent/15',
  },
  {
    flag: '🇮🇳', name: 'India', tag: 'Apuesta soberana',
    desc: 'Modelos multilingües para 22 lenguas oficiales, respaldados por el Estado (IndiaAI Mission). Pesos abiertos.',
    stars: 'Sarvam · SUTRA · BharatGen',
    color: 'text-warm', bg: 'bg-warm/8', ring: 'ring-warm/15',
  },
  {
    flag: '🌏', name: 'Sudeste Asiático', tag: 'Lenguas incluidas',
    desc: 'SEA-LION (Singapur) y modelos regionales (Indonesia, Vietnam) para lenguas poco representadas.',
    stars: 'SEA-LION · Sahabat-AI · Viettel',
    color: 'text-emerald-600', bg: 'bg-emerald-50', ring: 'ring-emerald-200',
  },
]

/* Secciones de China por categoría */
const CHINA_SECTIONS = [
  {
    id: 'chat',
    icon: Brain,
    color: 'text-primary', bg: 'bg-primary/8', border: 'border-primary',
    title: 'Chat y razonamiento',
    lead: 'El corazón del terremoto. Modelos de lenguaje de nivel frontera —muchos con pesos abiertos— que igualan a GPT y Claude a una fracción del costo. La mayoría se usa desde su web internacional con un simple correo, sin teléfono chino.',
    tools: [
      {
        name: 'DeepSeek', company: 'High-Flyer (幻方)', version: 'V4.1-Flash · 10 sep-2026', ficha: 'deepseek',
        what: 'V4.1-Flash fusionó el modelo económico y el de visión en uno solo: 552.000 millones de parámetros que activan 8.000 al leer y 16.000 al escribir, multimodal nativo, 1M de contexto y pesos MIT sin permisos. Al lado sigue V4-Pro para el trabajo pesado, con tres niveles de esfuerzo.',
        price: 'Gratis en web/app · API a USD 0,30/1,20 por millón en hora pico (la mitad en hora valle)', west: '≈ ChatGPT / Claude', open: 'V4.1-Flash con pesos MIT en Hugging Face',
        access: 'chat.deepseek.com — correo, sin teléfono chino',
        good: 'Multimodal, autohospedable y con caché de contexto; la factura baja si programas el trabajo pesado de madrugada.',
        watch: 'V4-Flash fue retirado y su nombre redirige al nuevo modelo: revisa tu integración. Desde el 22 de septiembre DeepSeek está bajo investigación del regulador chino por seguridad de datos.',
        url: 'https://api-docs.deepseek.com/updates/',
      },
      {
        name: 'Qwen', company: 'Alibaba', version: 'Qwen3.8-Max-0902 · 2 sep-2026', ficha: 'qwen',
        what: 'El mayor modelo de Alibaba: MoE de 2,4 billones de parámetros (95.000 millones activos), 1M de contexto y entrada nativa de texto, imagen y video. El 2 de septiembre recibió una actualización enfocada en programación de gran escala, orquestación de herramientas y visión, sin tocar el precio.',
        price: 'Chat gratis · API a $2/$6 por 1M tokens (caché desde $0,17)', west: '≈ ChatGPT / Gemini', open: 'Max con licencia propia de reparto de ingresos · Qwen3.8-27B y Qwen4-35B-A3B (3-dic) con Apache 2.0',
        access: 'chat.qwen.ai — internacional, sin teléfono chino',
        good: 'Multimodal nativo de frontera a un precio que ningún flagship occidental iguala.',
        watch: 'Abierto no significa Apache: el checkpoint descargable es solo de texto y pierde visión y el contexto de 1M que sí trae la API. Para desplegar en casa, el 27B es la vía realista. Y Qwen4 todavía no existe: no hay modelo ni fecha.',
        url: 'https://qwen.ai',
      },
      {
        name: 'Kimi', company: 'Moonshot AI (月之暗面)', version: 'K3.1 Pro · pesos 2 nov-2026', ficha: 'kimi',
        what: 'El modelo de pesos abiertos más grande del mundo (2,8 billones de parámetros, 1M de contexto, visión nativa). Rey de la ejecución prolongada: desde Agent Swarm coordina cientos de subagentes y miles de pasos en paralelo.',
        price: 'Chat con tier gratis · API K3.1 Pro $2/$10 por 1M tokens', west: '≈ Claude', open: 'Pesos de K3 (27-jul, MIT) y de K3.1 Pro (2-nov, licencia tipo MIT con condiciones para grandes proveedores)',
        access: 'kimi.com — internacional + API + Hugging Face',
        good: 'Contexto y orquestación de agentes de primer nivel; #1 en la arena de código frontend y aún en la cima de los rankings chinos, con Qwen3.8-Max pisándole los talones.',
        watch: 'Correr un modelo de 2,8T localmente pide cómputo fuera del alcance de casi cualquiera. Y una polémica abierta: Anthropic afirmó el 10 de septiembre que Moonshot desviaba solicitudes de usuarios de Kimi hacia Claude con cuentas falsas; Moonshot lo negó y lo denunció ante la policía. Acusación de parte, no hecho probado.',
        url: 'https://www.kimi.com',
      },
      {
        name: 'Z.ai (GLM)', company: 'Zhipu AI (智谱)', version: 'GLM-5.3 con pesos · GLM-5.4 por API desde el 2 dic-2026', ficha: 'glm-zai',
        what: 'Programación y agentes de larga duración con 1M de contexto y 128K de salida. GLM-5.3 conserva la base de 743.000 millones de parámetros de la 5.2 y toda la mejora viene del post-entrenamiento: encabeza CyberGym (84,5 %), el banco de pruebas de hallazgo de vulnerabilidades reales.',
        price: 'Chat freemium · API a USD 1,40/4,40 por millón · GLM Coding Plan desde ~$18/mes', west: '≈ Claude (más barato)', open: 'GLM-5.3 con licencia propia; GLM-5.3-Flash con MIT',
        access: 'chat.z.ai — global, interfaz en inglés',
        good: 'Rendimiento de frontera en código y seguridad ofensiva por una fracción del precio.',
        watch: 'Publicó los pesos el 28 de agosto, pero cambiando la licencia: ya no es MIT, sino un permiso propio que obliga a los proveedores de nube con más de USD 10.000 millones de ingresos a pasar una revisión de seguridad. El de licencia limpia es el pequeño, GLM-5.3-Flash.',
        url: 'https://z.ai',
      },
      {
        name: 'Doubao (豆包)', company: 'ByteDance', version: 'Seed 2.1 · asistente móvil 14 sep-2026', ficha: 'doubao',
        what: 'El chatbot de consumo más usado de China y, desde agosto de 2026, el centro de la estrategia de ByteDance: absorbió los equipos de TRAE y Coze y lanzó Doubao Work. El 14 de septiembre presentó su asistente de teléfono de consumo, que con permiso del usuario busca dentro de sus fotos, grabaciones y mensajes; el primer celular con él salió dos días después.',
        price: 'Gratis (con tiers de pago desde may-2026)', west: '≈ ChatGPT + Canva', open: 'Cerrado',
        access: 'doubao.com — interfaz en chino, suele pedir teléfono +86',
        good: '+300M de usuarios; multimodal de consumo excelente en chino.',
        watch: 'Pensado para China: difícil de usar desde Colombia.',
        url: 'https://www.doubao.com',
      },
      {
        name: 'ERNIE (文心)', company: 'Baidu', version: 'ERNIE 5.1 · may-2026', ficha: 'ernie',
        what: 'Modelo omnimodal (texto/imagen/audio/video) integrado a la búsqueda de Baidu. La serie abierta 4.5 es autohospedable.',
        price: 'Consumo freemium · API en Baidu Qianfan', west: '≈ Gemini', open: 'Abierto solo el linaje 4.5',
        access: 'yiyan.baidu.com — orientado a China (cuenta Baidu / +86)',
        good: 'Omnimodal grande + integración con el buscador de Baidu.',
        watch: 'El 5.x es cerrado y el acceso está muy amurallado.',
        url: 'https://yiyan.baidu.com',
      },
      {
        name: 'Hunyuan / Yuanbao', company: 'Tencent', version: 'Hy4 · 4 nov-2026', ficha: 'hunyuan',
        what: 'MoE de 770.000 millones de parámetros totales (49.000 activos) y más de 1M de contexto, entrenado para trabajo real —código, ofimática, datos, videojuegos, ciencia— e integrado en Yuanbao, CodeBuddy, WorkBuddy e ima.',
        price: 'App gratis · pesos abiertos · API en Tencent Cloud', west: '≈ Claude / GPT para agentes', open: 'Hy4-preview en Apache 2.0; pesos de la versión final «pronto»',
        access: 'Tencent Cloud TokenHub y OpenRouter · pesos descargables',
        good: 'Uno de los modelos de frontera abiertos con la licencia más permisiva: Apache 2.0 para 770.000 millones de parámetros, sin condiciones de ingresos ni vetos geográficos.',
        watch: 'La versión final del 4 de noviembre (con visión y uso de computador) aún no tiene pesos ni ficha técnica; lo abierto es la preview, y autohospedarla exige un servidor con varias tarjetas gráficas: la ficha oficial recomienda ocho.',
        url: 'https://huggingface.co/tencent',
      },
      {
        name: 'MiniMax', company: 'MiniMax (稀宇)', version: 'M3 · jun-2026 (+ H3 · jul-2026)',
        what: 'M3 es el modelo de texto y código —1M de contexto, entrada de imagen y video, capacidad de operar un computador— y H3, su hermano omnimodal que además genera video con audio. Ambos con pesos publicados.',
        price: 'API + Token Plan + MiniMax Code · M3 a $0,30/$1,20 por 1M tokens', west: '≈ GPT / Claude para agentes', open: 'Pesos en Hugging Face (H3 con licencia comunitaria restrictiva)',
        access: 'minimax.io — global + Hugging Face + OpenRouter',
        good: 'Código, agentes y comprensión multimodal extensa a un precio de saldo.',
        watch: 'La licencia de H3 prohíbe el despliegue local en EE. UU., la UE, el Reino Unido y Corea: léela antes de bajar los pesos.',
        url: 'https://www.minimax.io/blog/minimax-m3',
      },
      {
        name: 'LongCat', company: 'Meituan (美团)', version: '2.5 · 4 nov-2026', ficha: 'longcat',
        what: 'El modelo de la empresa de domicilios más grande de China: MoE de 1,6 billones de parámetros (48.000 millones activos) con 1M de contexto nativo, especializado en programación agéntica. Antes de revelar su nombre ya lideraba los rankings de código de OpenRouter bajo el alias "Owl Alpha".',
        price: 'Gratis con pesos MIT · API por uso en longcat.chat y OpenRouter', west: '≈ Claude Code / Codex', open: 'Licencia MIT, sin restricciones',
        access: 'longcat.chat + Hugging Face + OpenRouter — global',
        good: 'Primer modelo de frontera entrenado e inferido de punta a punta en 50.000 chips chinos: el bloqueo de semiconductores dejó de ser un techo.',
        watch: 'Autohospedarlo pide 16 GPU de gama alta; para uso normal, ve por OpenRouter.',
        url: 'https://huggingface.co/meituan-longcat/LongCat-2.5',
      },
    ],
    also: 'También activos: MiMo (Xiaomi, que ya se cuela en el top 5 chino), Yi (01.AI de Kai-Fu Lee, que abandonó la carrera de modelos base y pivotó a IA soberana y empresarial), iFlytek Spark (fuerte en voz, educación y traducción), StepFun, Baichuan (salud/empresa) y SenseTime (visión y espacial).',
  },
  {
    id: 'imagen',
    icon: ImageIcon,
    color: 'text-secondary', bg: 'bg-secondary/8', border: 'border-secondary',
    title: 'Imagen',
    lead: 'Los rivales chinos de Midjourney y GPT Image, especialmente fuertes en algo que Occidente sufre: renderizar texto y tipografía nítida dentro de la imagen. Varios son de pesos abiertos.',
    tools: [
      {
        name: 'Seedream', company: 'ByteDance', version: '5.0 · 2026', ficha: 'seedream',
        what: 'Generación y edición con comprensión visual, razonamiento, búsqueda en tiempo real y control preciso por referencias. Prioriza consistencia y seguimiento de instrucciones ambiguas.',
        price: 'Dreamina freemium · acceso empresarial en Volcano Engine', west: '≈ Nano Banana / GPT Image', open: 'Cerrado',
        access: 'Dreamina AI y Volcano Engine — disponibilidad internacional variable',
        good: 'Piezas informadas por búsqueda y edición compleja a partir de referencias.',
        watch: '“Lite” prioriza inteligencia y control; no significa máxima resolución en todos los casos.',
        url: 'https://seed.bytedance.com/en/blog/deeper-thinking-more-accurate-generation-introducing-seedream-5-0-lite',
      },
      {
        name: 'Qwen-Image', company: 'Alibaba', version: '3.0 · ago-2026',
        what: 'Generación y edición unificadas con instrucciones de hasta 1.000 tokens, salida nativa 2K y especial fortaleza en tipografía, infografías, presentaciones y pósteres.',
        price: 'Qwen Chat · servicios de Alibaba', west: '≈ GPT Image / FLUX', open: 'Cerrado / pesos no publicados',
        access: 'chat.qwen.ai — global; API según región y servicio',
        good: 'Tipografía y composiciones informativas complejas con instrucciones extensas.',
        watch: 'Alibaba no anunció Qwen-Image 2.0 con los mismos pesos abiertos de versiones anteriores.',
        url: 'https://qwen.ai/blog?id=qwen-image-2.0',
      },
      {
        name: 'Hunyuan Image', company: 'Tencent', version: '3.0 · 2026',
        what: 'El mayor modelo de imagen open-source (80B MoE). Brilla en prompts larguísimos, escenas complejas y texto bilingüe.',
        price: 'Gratis (open-source) + portales de terceros', west: '≈ FLUX.1 / gran modelo abierto', open: 'Open-source',
        access: 'Hugging Face / GitHub o portales de terceros',
        good: 'Máximo detalle en el mundo open-source.',
        watch: '80B es pesado; sin app de consumo global pulida.',
        url: 'https://github.com/Tencent-Hunyuan/HunyuanImage-3.0',
      },
      {
        name: 'Kling Image', company: 'Kuaishou', version: 'Image 3.0 · feb-2026',
        what: 'La generación de imagen de Kuaishou (heredera del modelo abierto Kolors), hoy integrada a la suite Kling. Bilingüe y fotorrealista.',
        price: 'Freemium dentro de Kling', west: '≈ SDXL / FLUX', open: 'Kolors (base) es open-source',
        access: 'klingai.com — global, registro con correo',
        good: 'Buen bilingüe integrado al ecosistema de video Kling.',
        watch: 'Kolors como marca suelta quedó absorbida por Kling.',
        url: 'https://klingai.com',
      },
      {
        name: 'Jimeng / Dreamina', company: 'ByteDance', version: 'suite creativa · 2026',
        what: 'Suite todo-en-uno (imagen, video, audio, avatares) que corre Seedream y Seedance. Dreamina es la versión internacional; Jimeng, la china.',
        price: 'Freemium · planes ~$9–84/mes', west: '≈ Adobe Firefly / Canva AI', open: 'Cerrado',
        access: 'dreamina.capcut.com — global, sin teléfono chino',
        good: 'La puerta más fácil a Seedream/Seedance para Occidente.',
        watch: 'Reputación mixta por el manejo de créditos.',
        url: 'https://dreamina.capcut.com',
      },
    ],
  },
  {
    id: 'video',
    icon: Video,
    color: 'text-warm', bg: 'bg-warm/8', border: 'border-warm',
    title: 'Video',
    lead: 'Aquí China no alcanza a Occidente: lo lidera. En los rankings ciegos de mediados de 2026, cuatro de los cinco mejores modelos de video son chinos. Audio nativo sincronizado ya es la línea base.',
    tools: [
      {
        name: 'Kling', company: 'Kuaishou', version: '3.0 · feb-2026', ficha: 'kling',
        what: 'El estándar de facto global. 4K real hasta 60fps, clips con audio nativo y storyboard multi-plano. #1 en la App Store de decenas de mercados.',
        price: 'Gratis 66 créditos/día · pagos ~$7 a ~$130/mes', west: '≈ Sora 2 / Veo 3.1 / Runway', open: 'Cerrado',
        access: 'klingai.com — global, registro con correo/Google',
        good: 'Líder de mercado con el ecosistema más maduro.',
        watch: 'Los créditos gratis se agotan rápido.',
        url: 'https://klingai.com',
      },
      {
        name: 'Seedance', company: 'ByteDance', version: '2.5 · 31 jul-2026', ficha: 'seedance',
        what: 'Duplicó la duración: 30 segundos de audio y video en una sola generación, hasta 50 referencias multimodales, edición por marca de tiempo y sincronía labial en 20 idiomas.',
        price: 'Productos de ByteDance · API por BytePlus ModelArk', west: '≈ Sora / Veo / Runway', open: 'Cerrado',
        access: 'Jimeng AI, Doubao Pro y BytePlus — estreno primero en China, API internacional después',
        good: 'Piezas narrativas completas sin costura entre planos y control fino por marca de tiempo.',
        watch: 'ByteDance reconoce fallas pendientes en detalle, hiperrealismo y escenas con varios sujetos.',
        url: 'https://seed.bytedance.com',
      },
      {
        name: 'Hailuo', company: 'MiniMax', version: 'H3 / Hailuo 3.0 · 31 jul-2026', ficha: 'hailuo',
        what: 'El primer modelo grande de video que publicó sus pesos: omnimodal de 33.000 millones de parámetros, convierte texto, imagen, video o audio en un clip de hasta 2K y 15 segundos con sonido estéreo sincronizado, en una sola pasada.',
        price: 'Gratis con créditos diarios · planes de suscripción · API por uso', west: '≈ Sora / Veo / Kling', open: 'Pesos abiertos con licencia comunitaria',
        access: 'hailuoai.video — global, sin teléfono chino · pesos en Hugging Face desde el 3-ago',
        good: 'Físicas, precio y —ahora— la opción de correrlo en tu propia infraestructura.',
        watch: 'Los pesos descargables llegan a 768p (el 2K es solo por API) y la licencia bloquea el despliegue local en EE. UU., la UE, el Reino Unido y Corea.',
        url: 'https://www.minimax.io/blog/minimax-h3',
      },
      {
        name: 'Vidu', company: 'Shengshu (生数)', version: 'S2 · 16 sep-2026', ficha: 'vidu',
        what: 'Dos productos en uno: la línea Q3 para producción de cine y TV —sujeto, entorno, vestuario y estilo por referencia, con consistencia de personajes— y, desde el 16 de septiembre, S2, que genera y edita video interactivo en tiempo real a 720p.',
        price: 'Freemium · planes hasta ~$84/mes', west: '≈ Runway References', open: 'Cerrado',
        access: 'vidu.com — global, sin teléfono chino',
        good: 'Control por referencias y velocidad ("China speed").',
        watch: 'En clip grabado, su resolución y duración tope quedan por debajo de Kling o Seedance; su apuesta ahora es el tiempo real.',
        url: 'https://www.vidu.com',
      },
      {
        name: 'PixVerse', company: 'AIsphere (爱诗)', version: 'V5.5 · 2026',
        what: 'Video social rápido con plantillas y efectos virales. Muy popular en móvil, precio de entrada bajo.',
        price: 'Free + planes $10 a $199/mes', west: '≈ Pika / Runway (consumo)', open: 'Cerrado',
        access: 'pixverse.ai — global, apps iOS/Android',
        good: 'Rapidez, plantillas y precio de entrada bajo.',
        watch: 'Calidad tope por debajo de Kling 3.0 / Seedance.',
        url: 'https://pixverse.ai',
      },
      {
        name: 'Wan (通义万相)', company: 'Alibaba', version: '3.0 · ago-2026',
        what: 'Video con audio nativo sincronizado y pesos abiertos en varias versiones. Cine multi-plano y hasta "role-play".',
        price: 'Freemium + open-source + API', west: '≈ Sora / Veo (con pesos abiertos)', open: 'Varias versiones open-weight',
        access: 'wan.video o Hugging Face — global',
        good: 'Open-weight + audio nativo.',
        watch: 'El producto de consumo es poco conocido en Occidente.',
        url: 'https://wan.video',
      },
    ],
    also: 'También: Hunyuan Video (Tencent), el ecosistema open-source de video más completo (se autohospeda y trae generación de banda sonora "Foley" aparte).',
  },
  {
    id: 'audio',
    icon: Music,
    color: 'text-violet-600', bg: 'bg-violet-50', border: 'border-violet-500',
    title: 'Audio y música',
    lead: 'Los rivales chinos de Suno y ElevenLabs. Fuertes en voz —china y multilingüe— y con exportables profesionales (stems, MIDI) que muchos competidores no dan.',
    tools: [
      {
        name: 'Mureka', company: 'Kunlun Tech (昆仑万维)', version: 'V9 · 2026', ficha: 'mureka',
        what: 'Canción completa con voz a partir de un prompt. Exporta MIDI y stems, clona voz y estrena "razonamiento musical" (planea la estructura antes de generar).',
        price: 'Free ~50 créditos/día · Pro $9/mes · Premier $27/mes', west: '≈ Suno / Udio', open: 'Cerrado',
        access: 'mureka.ai — global, registro con correo',
        good: 'Exportables profesionales (MIDI/stems) + voz china.',
        watch: 'Suno suele ganar en emoción vocal en inglés.',
        url: 'https://www.mureka.ai',
      },
      {
        name: 'MiniMax Audio', company: 'MiniMax', version: 'Speech 2.8 · 2026',
        what: 'Texto a voz realista y de baja latencia; clona una voz con ~5 segundos de audio. Multilingüe, ideal para producción de contenido.',
        price: 'Freemium web + API por uso', west: '≈ ElevenLabs', open: 'Cerrado',
        access: 'minimax.io / hailuoai.com/audio — global',
        good: 'Clonación rápida y calidad de estudio.',
        watch: 'Menos voces "occidentales" curadas; ojo con el consentimiento al clonar.',
        url: 'https://www.minimax.io',
      },
      {
        name: 'ACE Studio', company: 'TimedomAIn (时域科技)', version: '2.0 · dic-2025',
        what: 'Estudio de voz cantada: convierte MIDI + letra en una interpretación vocal expresiva. +140 voces, 8 idiomas (incluye español), integración con DAW.',
        price: 'Freemium con suscripción', west: '≈ Synthesizer V / Vocaloid', open: 'Cerrado',
        access: 'acestudio.ai — app de escritorio, global',
        good: 'Control fino de la voz cantada dentro de tu DAW.',
        watch: 'No es "prompt→canción": trabajas con MIDI y letras.',
        url: 'https://acestudio.ai',
      },
    ],
    also: 'En clonación/TTS abierto destacan CosyVoice (Alibaba) y Fish Audio, ambos open-source y populares en Occidente.',
  },
  {
    id: 'codigo',
    icon: Code2,
    color: 'text-accent', bg: 'bg-accent/8', border: 'border-accent',
    title: 'Programación',
    lead: 'La carrera del "coding agéntico" china va a toda máquina: IDEs y modelos que no autocompletan, sino que planifican y ejecutan proyectos enteros. Compiten de frente con Cursor, Devin y Claude Code —muchos gratis o con pesos abiertos.',
    tools: [
      {
        name: 'Qwen Code', company: 'Alibaba', version: '0.19.8 · jul-2026',
        what: 'Agente de programación abierto para terminal, IDE y navegador. La actualización de julio incorporó fallback automático de modelos, subagentes anidados y gestión de sesiones paralelas en Web Shell.',
        price: 'Producto abierto · el consumo depende del modelo conectado', west: '≈ Claude Code / Gemini CLI', open: 'Código abierto',
        access: 'Terminal, IDE y Web Shell — global',
        good: 'Flujos agénticos observables, extensibles y más resistentes a la saturación de proveedores.',
        watch: 'Evoluciona semanalmente: valida versión, modelo y permisos antes de usarlo en producción.',
        url: 'https://qwenlm.github.io/qwen-code-docs/en/blog/weekly-update-2026-07-09/',
      },
      {
        name: 'Trae', company: 'ByteDance', version: 'IDE + modo SOLO', ficha: 'trae',
        what: 'IDE completo (fork de VS Code) con agente autónomo. El modo SOLO planifica, elige herramientas y ejecuta la tarea de punta a punta. Incluye modelos frontera gratis en el tier básico.',
        price: 'Free · pagos ~$3 a ~$100/mes', west: '≈ Cursor (+ SOLO ≈ Devin)', open: 'Cerrado',
        access: 'trae.ai — internacional, registro con Google, sin +86',
        good: 'IDE gratis muy pulido con modelos premium incluidos.',
        watch: 'Desde finales de agosto de 2026 dejó de ser producto autónomo: sus equipos pasaron bajo el paraguas de Doubao, el asistente de consumo de ByteDance. Más razón para pensarlo dos veces con código corporativo sensible.',
        url: 'https://www.trae.ai',
      },
      {
        name: 'Qwen3-Coder', company: 'Alibaba', version: '480B abierto (+ iteraciones 2026)',
        what: 'Modelo de coding agéntico de pesos abiertos (Apache 2.0), a la par de Claude Sonnet en tareas de agente. Autohospedable o por API baratísima.',
        price: 'Gratis (open-weights) + API económica + CLI abierta', west: '≈ Claude/GPT para código, pero abierto', open: 'Apache 2.0',
        access: 'Hugging Face + chat.qwen.ai + API — global',
        good: 'Coding de frontera sin lock-in; ideal para soberanía de datos.',
        watch: 'El 480B pide hardware serio; para uso ligero, usa la API.',
        url: 'https://github.com/QwenLM/Qwen3-Coder',
      },
      {
        name: 'Qoder', company: 'Alibaba', version: 'IDE agéntico · 2026',
        what: 'La apuesta global de Alibaba: un IDE agéntico independiente que trata a la IA como compañero autónomo de equipo, no como autocompletado pasivo. Potenciado por Qwen.',
        price: 'Freemium con suscripción', west: '≈ Cursor / Claude Code', open: 'Cerrado',
        access: 'qoder.com — internacional, correo/Google',
        good: 'Respaldo de Alibaba + modelos Qwen; apuesta global seria.',
        watch: 'Producto joven; menos maduro que Cursor.',
        url: 'https://qoder.com',
      },
      {
        name: 'CodeGeeX', company: 'Z.ai (Zhipu)', version: 'plugin + GLM Coding Plan',
        what: 'El asistente de código más gratuito y abierto (VS Code/JetBrains, +1M instalaciones, 100+ lenguajes). Es el front-end del GLM Coding Plan, potenciado por GLM-5.',
        price: 'Plugin gratis · GLM Coding Plan ~$10–80/mes', west: '≈ Copilot gratis / Claude Code barato', open: 'Plugin open-source',
        access: 'codegeex.cn + z.ai — plugin en Marketplace, global',
        good: 'Opción realmente gratuita + modelos GLM por muy poco.',
        watch: 'Lo potente está detrás del GLM Coding Plan de pago.',
        url: 'https://codegeex.cn',
      },
      {
        name: 'Baidu Comate', company: 'Baidu', version: 'sobre ERNIE',
        what: 'Copiloto de código integrado al ecosistema Baidu/ERNIE (100+ lenguajes, VS Code, JetBrains, Xcode). Fuerte en I+D empresarial chino.',
        price: 'Freemium (gratis individual, planes empresa)', west: '≈ GitHub Copilot', open: 'Cerrado',
        access: 'comate.baidu.com — cuenta Baidu (+86)',
        good: 'Muy integrado a la nube y datos de Baidu.',
        watch: 'El más amurallado para usuarios fuera de China.',
        url: 'https://comate.baidu.com',
      },
    ],
  },
  {
    id: 'agentes',
    icon: Bot,
    color: 'text-emerald-600', bg: 'bg-emerald-50', border: 'border-emerald-500',
    title: 'Agentes autónomos',
    lead: 'Manus encendió la mecha en 2025 y detrás vino una ola de agentes generalistas que navegan, escriben código y entregan informes o sitios completos sin supervisión. En 2026 la pelea se mudó a la oficina: frente a Claude y ChatGPT Work, China respondió con QwenWork, Doubao Work, Kimi Work y WorkBuddy — y en septiembre QwenWork abrió edición internacional con América Latina como mercado objetivo, así que esto ya no es un asunto ajeno. Ojo con el origen: "empresa de origen chino" no siempre es "empresa china".',
    tools: [
      {
        name: 'Manus', company: 'Butterfly Effect · origen 🇨🇳, sede 🇸🇬', version: '1.6', ficha: 'manus',
        what: 'El primer agente generalista viral: ejecuta tareas complejas de varios pasos de punta a punta. Nacido en China y con sede en Singapur, pasó por un año accidentado: Meta acordó comprarlo por más de USD 2.000 millones, Pekín vetó la operación y el 1 de septiembre de 2026 volvió a operar de forma independiente.',
        price: 'Free (300 créditos/día) · $20 / $40 / $200 al mes', west: '≈ Devin + AutoGPT / Operator', open: 'Cerrado',
        access: 'manus.im — global, registro con Google, sin +86',
        good: 'Ejecución autónoma end-to-end impresionante en demos.',
        watch: 'Caro por créditos, resultados inconsistentes en tareas largas y un año de incertidumbre societaria detrás: respalda lo que produzcas.',
        url: 'https://manus.im',
      },
      {
        name: 'Monica', company: 'Butterfly Effect', version: 'asistente multi-modelo',
        what: 'Asistente todo-en-uno (extensión de navegador + apps) que agrega varios LLMs comerciales tras una sola interfaz: chat, traducción, resumen, escritura.',
        price: 'Freemium (plan Pro de pago)', west: '≈ Poe / Copilot / You.com', open: 'Cerrado',
        access: 'monica.im — global, Chrome Web Store, iOS/Android',
        good: 'Conveniencia multi-modelo integrada al navegador.',
        watch: 'Es capa sobre modelos de terceros; poca tecnología propia.',
        url: 'https://monica.im',
      },
      {
        name: 'QwenWork', company: 'Alibaba', version: 'edición internacional · 26 ago-2026', ficha: 'qwenwork',
        what: 'La plataforma de agentes de oficina de Alibaba, movida por Qwen3.8-Max. Fusiona tres productos previos (QoderWork, MuleRun y Wukong) y dice ser la primera que cubre a la vez escritorio, nube y colaboración empresarial.',
        price: 'Beta con créditos gratis · suscripción por créditos, individual y empresa', west: '≈ Claude / ChatGPT Work', open: 'Cerrado',
        access: 'qwenwork.ai — edición internacional en web y escritorio, con español y portugués anunciados',
        good: 'Un agente de trabajo completo sobre el modelo chino más capaz, y el primero que nombra a América Latina como mercado objetivo: 30 millones de usuarios en su primer mes.',
        watch: 'El procesamiento sigue ocurriendo en China: no le entregues datos personales ni reservados.',
        url: 'https://qwenwork.cn',
      },
      {
        name: 'WorkBuddy', company: 'Tencent', version: 'app + ADP 4.0 · 2026',
        what: 'El agente de trabajo de Tencent, ya sobre Hy4, con app propia en iOS, Android y HarmonyOS. Su plataforma de desarrollo de agentes (ADP 4.0) salió a mercado global con conectores a LINE, Telegram y Google Workspace.',
        price: 'Freemium · API en Tencent Cloud', west: '≈ Copilot / Claude Cowork', open: 'Producto cerrado; el modelo Hy4 sí tiene pesos abiertos',
        access: 'App móvil + Tencent Cloud — despliegue internacional progresivo',
        good: 'De los pocos ecosistemas chinos que ya construye puentes hacia herramientas occidentales.',
        watch: 'La disponibilidad cambia según producto y país; no todo lo anunciado llega a LATAM.',
        url: 'https://www.tencent.com',
      },
      {
        name: 'Flowith', company: 'Flowith (Shanghái 🇨🇳)', version: 'Agent NEO',
        what: 'Agente "infinito" (hasta ~10M tokens de contexto y 1.000+ pasos, 24/7) sobre un lienzo visual con base de conocimiento propia ("Knowledge Garden").',
        price: 'Freemium por créditos, planes por niveles', west: '≈ Manus + Gemini Notebook', open: 'Cerrado',
        access: 'flowith.io — global, correo/Google',
        good: 'Contexto/pasos "infinitos" y UX de canvas diferenciada.',
        watch: 'Startup pequeña; dudas de sostenibilidad.',
        url: 'https://flowith.io',
      },
    ],
    also: 'Aclaración importante: Genspark —a menudo listado como "chino"— es en realidad una empresa de EE. UU. (Palo Alto) fundada por ex-ejecutivos de Baidu. Origen chino ≠ empresa china. Y recuerda que Kimi, GLM y Qwen traen sus propios modos-agente potentes.',
  },
  {
    id: 'busqueda',
    icon: Search,
    color: 'text-sky-600', bg: 'bg-sky-50', border: 'border-sky-500',
    title: 'Búsqueda e investigación',
    lead: 'Los "Perplexity chinos": buscadores con IA que responden con fuentes citadas y hacen investigación profunda, a veces materializando informes, presentaciones y hojas de cálculo completas.',
    tools: [
      {
        name: 'Metaso (秘塔)', company: 'Metaso (秘塔科技)', version: 'buscador IA sin anuncios', ficha: 'metaso',
        what: 'El "Perplexity chino" por excelencia: búsqueda sin publicidad, tres modos (rápido/profundo/académico) y Deep Research gratis con reportes citados.',
        price: 'Web y app gratis · Deep Research ~4–5 usos/día', west: '≈ Perplexity', open: 'Cerrado',
        access: 'metaso.cn — abre desde cualquier país; funciones plenas piden cuenta china',
        good: 'Cero anuncios + fuerte en literatura académica CN/EN.',
        watch: 'Interfaz principalmente en chino; sin dominio global en inglés.',
        url: 'https://metaso.cn',
      },
      {
        name: 'Skywork / Tiangong', company: 'Kunlun Tech', version: 'Super Agents · 2026',
        what: 'Super-agente de investigación profunda que "materializa" entregables: documentos, PPT, hojas, webs y podcasts. Versión desktop que ejecuta local para privacidad.',
        price: 'Freemium con planes de pago', west: '≈ Perplexity Deep Research + Manus', open: 'Cerrado',
        access: 'skywork.ai — internacional, sin +86 (tiangong.cn es el doméstico)',
        good: 'Deep research que produce entregables listos para usar.',
        watch: 'Dos marcas paralelas (Skywork intl vs Tiangong CN) que confunden.',
        url: 'https://skywork.ai',
      },
      {
        name: 'Felo', company: 'origen 🇨🇳, registro 🇯🇵/🇸🇬', version: 'buscador multilingüe',
        what: 'Buscador con IA multilingüe, muy citado junto a Metaso pero mucho más amable con el español y con acceso global sencillo.',
        price: 'Freemium', west: '≈ Perplexity', open: 'Cerrado',
        access: 'felo.ai — global, registro con Google',
        good: 'Multilingüe (buen español) y accesible desde LATAM.',
        watch: 'Fundadores de herencia china pero entidad fuera de China: aclara el origen.',
        url: 'https://felo.ai',
      },
    ],
  },
]

/* Asia fuera de China — paneles por país (research/open-weight/soberanía) */
const ASIA_COUNTRIES = [
  {
    flag: '🇰🇷', name: 'Corea del Sur', color: 'text-primary', bg: 'bg-primary/8',
    intro: 'Campeones nacionales (Naver, LG, Kakao, Upstage) construyen IA soberana coreana; varios modelos son de pesos abiertos y uno hasta habla español.',
    tools: [
      { name: 'HyperCLOVA X', org: 'Naver', what: 'La IA soberana coreana, integrada al buscador, mapas y comercio de Naver. Línea abierta "SEED" y un modelo omnimodal any-to-any.', access: 'API en NAVER Cloud + pesos SEED en Hugging Face', url: 'https://clova.ai' },
      { name: 'Solar', org: 'Upstage', what: 'El LLM coreano más "frontera" y el más fácil de usar desde fuera: 31B eficiente, agéntico, disponible en OpenRouter.', access: 'API + OpenRouter — usable desde LATAM', url: 'https://www.upstage.ai' },
      { name: 'EXAONE', org: 'LG AI Research', what: 'Modelo multimodal de razonamiento STEM con pesos abiertos. Relevante para LATAM: soporta español.', access: 'Hugging Face (licencia no comercial)', url: 'https://huggingface.co/LGAI-EXAONE' },
      { name: 'Kanana', org: 'Kakao', what: 'MoE abierto y eficiente (32B totales / 3B activos) enfocado a agentes y tool-calling.', access: 'Hugging Face (términos no comerciales)', url: 'https://github.com/kakao/kanana-2' },
      { name: 'Wrtn (뤼튼)', org: 'Wrtn', what: 'Producto de consumo real y rentable (+5M usuarios): IA de compañía y entretenimiento en Corea y Japón.', access: 'Web y app (coreano/japonés)', url: 'https://wrtn.ai' },
      { name: 'Gauss2', org: 'Samsung', what: 'IA on-device que impulsa Galaxy AI en miles de millones de dispositivos, sin nube.', access: 'Embebido en dispositivos Samsung', url: 'https://research.samsung.com/artificial-intelligence' },
    ],
  },
  {
    flag: '🇯🇵', name: 'Japón', color: 'text-accent', bg: 'bg-accent/8',
    intro: 'Investigación de élite y LLMs en japonés eficientes, con soberanía de datos y respaldo de gigantes (SoftBank, KDDI, NTT) y de la Agencia Digital.',
    tools: [
      { name: 'Sakana Fugu', org: 'Sakana AI (Tokio)', what: 'La jugada más original de Asia: Fugu no es un modelo, es un sistema multiagente que se presenta como si lo fuera — descompone el problema, reparte las partes entre modelos de terceros, verifica y recompone. Sakana afirma que su nivel Ultra iguala a los modelos frontera sin depender de un entrenamiento propio de escala ni quedar expuesto a controles de exportación.', access: 'Un solo endpoint compatible con OpenAI + código en GitHub', url: 'https://sakana.ai/fugu/' },
      { name: 'Sarashina', org: 'SB Intuitions / SoftBank', what: 'LLM en japonés con comprensión cultural local y datos 100% en centros japoneses. Enfoque empresarial/soberano.', access: 'API empresarial (Japón) + algunos modelos en HF', url: 'https://www.sbintuitions.co.jp' },
      { name: 'tsuzumi 2', org: 'NTT', what: 'LLM ligero que corre en 1 sola GPU, con QA sobre documentos de negocio. Elegido para la "Government AI" japonesa.', access: 'Producto empresarial NTT (on-prem)', url: 'https://www.rd.ntt/e/research/LLM_tsuzumi.html' },
      { name: 'PLaMo 3.0', org: 'Preferred Networks', what: 'Japonés de alta calidad con contexto de 256K, construido from-scratch con respaldo estatal-industrial (METI GENIAC).', access: 'API de pago (yenes) + algunos modelos en HF', url: 'https://www.preferred.jp' },
      { name: 'ELYZA', org: 'KDDI', what: 'Japonés fluido y económico (modelos basados en Llama) para atención al cliente de alto volumen.', access: 'Hugging Face + API empresarial', url: 'https://elyza.ai' },
      { name: 'Agent i', org: 'LINE Yahoo', what: 'El agente de IA de consumo masivo de Japón, dentro de LINE (100M+ usuarios).', access: 'Dentro de la app LINE', url: 'https://www.lycorp.co.jp' },
    ],
  },
  {
    flag: '🇮🇳', name: 'India', color: 'text-warm', bg: 'bg-warm/8',
    intro: 'Modelos soberanos para 22 lenguas oficiales, respaldados por el Estado (IndiaAI Mission) y con licencias abiertas. La apuesta es lingüística, no vencer a GPT en inglés.',
    tools: [
      { name: 'Sarvam AI', org: 'Sarvam (elegido por MeitY)', what: 'El LLM soberano de India: 30B y 105B open-source (Apache), entrenados from-scratch con cómputo estatal. App de consumo "Indus".', access: 'Hugging Face + API + app Indus — desde LATAM', url: 'https://www.sarvam.ai' },
      { name: 'SUTRA', org: 'Two AI (Jio + Naver)', what: 'Multilingüe en 50+ idiomas (todas las lenguas indias + varias asiáticas), fuerte en Hinglish. App gratuita ChatSUTRA.', access: 'Web/app + API — usable desde LATAM', url: 'https://www.two.ai' },
      { name: 'BharatGen', org: 'IIT Bombay (estatal)', what: 'Primera iniciativa de LLM multimodal respaldada por el gobierno indio; modelo Param2 (17B, MoE) open-source para servicios públicos.', access: 'Open source (repos públicos)', url: 'https://bharatgen.com' },
      { name: 'Krutrim', org: 'Ola', what: 'Primer unicornio GenAI de India — pero en 2026 pausó el desarrollo de modelos base y pivotó a nube de IA. Krutrim-2 sigue disponible, congelado.', access: 'Hugging Face (Krutrim-2) + cloud', url: 'https://olakrutrim.com', warn: true },
    ],
  },
  {
    flag: '🌏', name: 'Sudeste Asiático', color: 'text-emerald-600', bg: 'bg-emerald-50',
    intro: 'Modelos abiertos para lenguas poco representadas: la propuesta es inclusión digital y soberanía regional.',
    tools: [
      { name: 'SEA-LION', org: 'AI Singapore 🇸🇬', what: 'El referente regional abierto: 11+ lenguas del sudeste asiático (birmano, tagalo, indonesio, tailandés, vietnamita…) con contexto cultural local. Multimodal y agéntico.', access: 'Hugging Face (MIT) + API en sea-lion.ai', url: 'https://sea-lion.ai' },
      { name: 'Sahabat-AI', org: 'Indosat + GoTo 🇮🇩', what: 'Soberanía digital indonesia: modelo abierto (70B) que cubre indonesio + javanés, sundanés, balinés y batak.', access: 'Hugging Face (gratis)', url: 'https://www.gotocompany.com' },
      { name: 'Viettel VT', org: 'Viettel 🇻🇳', what: 'LLM vietnamita soberano (120B MoE) entrenado con datos locales, dentro de la estrategia de IA soberana de Vietnam con Nvidia.', access: 'Vía Viettel (Vietnam)', url: 'https://viettelai.vn' },
    ],
  },
]

const EQUIVALENCES = [
  { west: 'ChatGPT / Claude', cat: 'Chat y razonamiento', asia: 'DeepSeek · Qwen · Kimi · Z.ai (GLM)' },
  { west: 'GitHub Copilot / Cursor', cat: 'Programación', asia: 'Trae · Qwen3-Coder · Qoder · CodeGeeX' },
  { west: 'Midjourney / GPT Image', cat: 'Imagen', asia: 'Seedream · Qwen-Image · Hunyuan Image' },
  { west: 'Sora / Veo / Runway', cat: 'Video', asia: 'Kling · Seedance · Hailuo · Vidu' },
  { west: 'Suno / ElevenLabs', cat: 'Audio y música', asia: 'Mureka · MiniMax Audio · ACE Studio' },
  { west: 'Perplexity', cat: 'Búsqueda IA', asia: 'Metaso · Skywork · Felo' },
  { west: 'Devin / Operator', cat: 'Agentes', asia: 'Manus · Monica · Flowith' },
  { west: 'Claude Cowork / ChatGPT Work', cat: 'Agentes de oficina', asia: 'QwenWork · Kimi Work · WorkBuddy' },
  { west: '(un GPT en tu idioma)', cat: 'Modelos soberanos', asia: 'HyperCLOVA X · Sarashina · Sarvam · SEA-LION' },
]

const ACCESS = [
  { icon: Globe2, title: 'Web y app', body: 'La mayoría de los productos globales (DeepSeek, Qwen Chat, Kimi, Z.ai, Manus, Kling, Hailuo) funcionan con un correo, sin número chino. Las versiones para el mercado interno (Doubao, apps .cn) sí pueden pedir teléfono +86 y estar solo en chino.' },
  { icon: Server, title: 'API y pesos abiertos', body: 'Casi todos ofrecen API compatible con el formato de OpenAI: se integran cambiando una línea. Los pesos abiertos (DeepSeek, Kimi, LongCat, GLM, Qwen, EXAONE, Sarvam, SEA-LION) están en Hugging Face y se corren en tu propia infraestructura — pero cada uno con su licencia: revísala antes de comprometerte.' },
  { icon: Languages, title: 'Idioma', body: 'Los modelos son multilingües y responden en español competente. La interfaz de las apps de consumo, en cambio, suele estar pensada en chino o inglés. EXAONE (Corea) declara soporte explícito de español.' },
  { icon: Coins, title: 'Pago', body: 'Suscripciones en USD con tarjeta internacional en los productos globales. Algunos ecosistemas internos (Baidu, Doubao) exigen medios de pago chinos. Gateways como OpenRouter, Together o fal permiten pagar y acceder sin cuenta china.' },
]

const RED_FLAGS = [
  { icon: Lock, title: 'Residencia de datos', body: 'Lo que escribes puede procesarse y almacenarse en servidores en China (u otro país) bajo su marco legal. No subas datos personales, reservados o sensibles sin una política clara y una base legal — en el sector público, Ley 1581/2012.' },
  { icon: ShieldAlert, title: 'Censura de temas sensibles', body: 'Los modelos chinos evitan o reescriben temas políticamente delicados para su gobierno. Para código, traducción o análisis es irrelevante; para investigación geopolítica, tenlo presente.' },
  { icon: AlertTriangle, title: 'Verifica siempre', body: 'Rendimiento de frontera no es lo mismo que verdad: alucinan como cualquier otro. Y precios y versiones cambian casi cada mes — confirma en el sitio oficial antes de comprometer presupuesto. Cifras de negocio y benchmarks aquí citados son de la propia industria.' },
  { icon: Landmark, title: 'Lee la licencia, no el titular', body: '"Pesos abiertos" dejó de significar una sola cosa. Qwen3.8-Max se publicó con licencia propia y reparto de ingresos; MiniMax H3 prohíbe el despliegue local en EE. UU., la UE, el Reino Unido y Corea; y GLM-5.3 salió por fin el 28 de agosto, pero ya no bajo MIT sino con una licencia que condiciona el uso comercial de los grandes proveedores de nube. Con MIT limpia están Kimi K3, LongCat-2.0, GLM-5.3-Flash, DeepSeek V4.1-Flash y MiMo-V2.6 de Xiaomi; con Apache 2.0, Hy4 de Tencent. Y la lista de condicionados crece: Qwen-Image-2.1 (20 de septiembre) salió con licencia de solo investigación. Si tu caso es institucional, la licencia importa tanto como el benchmark.' },
]

/* ══════════════════════════════════════════════════════════════════
   Componentes
   ══════════════════════════════════════════════════════════════════ */

function isOpen(label) {
  return label && !/cerrado/i.test(label)
}

function AsiaCard({ t, color, bg }) {
  return (
    <div className="group relative bg-surface rounded-2xl border border-border p-5 hover:shadow-lg hover:-translate-y-0.5 hover:border-primary/30 transition-all duration-300 flex flex-col">
      <div className={`absolute top-0 left-0 right-0 h-1 rounded-t-2xl ${bg}`} />
      <div className="flex items-start justify-between gap-2 mb-2 mt-1">
        <div className="min-w-0">
          <h4 className="font-display font-bold text-text text-base tracking-tight leading-tight">{t.name}</h4>
          <div className="text-[11px] text-text-lighter mt-0.5">{t.company}</div>
        </div>
        <span className={`shrink-0 text-[10px] font-bold ${color} ${bg} px-2 py-1 rounded-full whitespace-nowrap`}>
          {t.version}
        </span>
      </div>

      <p className="text-xs text-text-light leading-relaxed mb-3 flex-1">{t.what}</p>

      <div className="flex flex-wrap gap-1.5 mb-3">
        <span className="inline-flex items-center gap-1 text-[10px] font-medium text-text-light bg-text/4 px-2 py-1 rounded-md">
          <Coins className="w-2.5 h-2.5" /> {t.price}
        </span>
        <span className={`inline-flex items-center text-[10px] font-semibold ${color} ${bg} px-2 py-1 rounded-md`}>
          {t.west}
        </span>
        {t.open && (
          <span
            className={`inline-flex items-center text-[10px] font-medium px-2 py-1 rounded-md ${
              isOpen(t.open) ? 'text-emerald-700 bg-emerald-50' : 'text-text-lighter bg-text/4'
            }`}
          >
            {t.open}
          </span>
        )}
      </div>

      <div className="flex items-start gap-1.5 text-[11px] text-text-light mb-3">
        <MapPin className="w-3 h-3 mt-0.5 shrink-0 text-text-lighter" />
        <span className="leading-snug">{t.access}</span>
      </div>

      <div className="space-y-1.5 mb-3">
        <div className="flex items-start gap-1.5 text-[11px] text-text-light">
          <CheckCircle2 className="w-3 h-3 mt-0.5 shrink-0 text-accent" />
          <span className="leading-snug">{t.good}</span>
        </div>
        <div className="flex items-start gap-1.5 text-[11px] text-text-light">
          <AlertTriangle className="w-3 h-3 mt-0.5 shrink-0 text-warm" />
          <span className="leading-snug">{t.watch}</span>
        </div>
      </div>

      <div className="flex items-center gap-3 pt-3 border-t border-border/60">
        <a
          href={t.url}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex items-center gap-1 text-[11px] font-semibold ${color} no-underline hover:gap-1.5 transition-all`}
        >
          Sitio oficial <ExternalLink className="w-3 h-3" />
        </a>
        {t.ficha && (
          <Link
            to={`/herramienta/${t.ficha}`}
            className="ml-auto inline-flex items-center gap-0.5 text-[11px] font-semibold text-text-lighter no-underline hover:text-primary transition-colors"
          >
            Ver ficha <ChevronRight className="w-3 h-3" />
          </Link>
        )}
      </div>
    </div>
  )
}

export default function HerramientasAsiaticas() {
  return (
    <div className="bg-bg">
      {/* ═══════════ HERO ═══════════ */}
      <section className="relative px-4 hero-gradient noise-overlay overflow-x-clip py-16 md:py-24">
        <div className="absolute inset-0 dot-pattern pointer-events-none" />
        <div className="absolute -top-10 -left-32 w-80 h-80 bg-secondary/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-32 -right-20 w-72 h-72 bg-warm/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-96 h-32 bg-primary/8 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-secondary/8 text-secondary px-4 py-1.5 rounded-full text-sm font-semibold mb-8 border border-secondary/10 shadow-sm">
            <Globe2 className="w-3.5 h-3.5" />
            Capítulo especial · actualizado 10 dic 2026
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-text leading-[1.05] tracking-tight mb-6">
            IA <span className="text-gradient-primary">asiática</span>
            <br className="hidden sm:block" />
            <span className="text-text-light font-bold">el ecosistema que dejó de ser una copia</span>
          </h1>
          <p className="text-text-light text-lg md:text-xl max-w-2xl mx-auto leading-relaxed mb-6">
            Mientras Occidente discute, Asia despliega. China convirtió la IA en una guerra de{' '}
            <span className="text-text font-semibold">precios y código abierto</span>; Corea, Japón e India construyen{' '}
            <span className="text-text font-semibold">modelos soberanos</span> en su propia lengua. Una guía práctica
            —en español, verificada al 10 de diciembre de 2026— para saber qué existe, qué sirve y cómo usarlo desde Colombia.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-2 mb-10 text-sm">
            <span className="text-text-lighter">Por</span>
            <a
              href="https://sjimenezlon.co/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-primary font-semibold no-underline hover:text-primary/80"
            >
              Santiago Jiménez Londoño
              <ExternalLink className="w-3 h-3" />
            </a>
            <span className="text-text-lighter">· profesor de la Universidad EAFIT</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-3xl mx-auto">
            {METRICS.map((m, i) => (
              <div
                key={i}
                className="bg-surface/80 backdrop-blur-sm border border-border rounded-2xl px-3 py-4 hover:border-secondary/30 hover:shadow-md transition-all duration-300"
              >
                <div className="font-display font-extrabold text-text text-xl sm:text-2xl tracking-tight leading-none">{m.v}</div>
                <div className="text-[11px] text-text-lighter mt-1 font-medium">{m.l}</div>
                <div className="text-[10px] text-secondary mt-0.5 font-semibold">{m.s}</div>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap gap-2 justify-center">
            {[
              { href: '#novedades', icon: Zap, label: 'Nuevos lanzamientos' },
              { href: '#fuerzas', icon: Sparkles, label: 'Lo que cambió' },
              { href: '#mapa', icon: MapPin, label: 'Mapa por país' },
              { href: '#categorias', icon: Boxes, label: 'Por categoría' },
              { href: '#equivalencias', icon: ChevronRight, label: 'Equivalencias' },
              { href: '#acceso', icon: Globe2, label: 'Cómo acceder' },
              { href: '#advertencias', icon: ShieldAlert, label: 'Advertencias' },
            ].map((q) => {
              const QIcon = q.icon
              return (
                <a
                  key={q.href}
                  href={q.href}
                  className="inline-flex items-center gap-2 bg-surface border border-border text-text px-5 py-2.5 rounded-xl font-semibold no-underline hover:border-secondary/40 hover:shadow-md hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 text-sm"
                >
                  <QIcon className="w-4 h-4 text-secondary" />
                  {q.label}
                </a>
              )
            })}
          </div>
        </div>
      </section>

      {/* ═══════════ INTRO ═══════════ */}
      <section className="max-w-5xl mx-auto px-4 pt-12 pb-6">
        <div className="bg-surface rounded-2xl border border-border p-6 md:p-8 shadow-sm">
          <h2 className="text-xl font-bold text-text mb-3 tracking-tight flex items-center gap-2">
            <Compass className="w-5 h-5 text-secondary" />
            ¿Por qué un capítulo para Asia?
          </h2>
          <p className="text-text-light leading-relaxed mb-3">
            Durante años, la conversación sobre IA fue un monólogo de Silicon Valley. En 2025 eso se rompió. Un modelo
            chino —DeepSeek— igualó a los mejores de Occidente con una fracción del presupuesto y lo liberó con pesos
            abiertos; el precio por millón de tokens se desplomó; y en generación de video e imagen, laboratorios chinos
            como Kling, Hailuo y Seedance pasaron a marcar el estado del arte.
          </p>
          <p className="text-text-light leading-relaxed">
            Al mismo tiempo, Corea, Japón, India y el Sudeste Asiático dejaron de esperar y construyeron sus propios
            modelos, entrenados para hablar su idioma y proteger su soberanía de datos. Ignorar Asia hoy es ignorar la
            mitad del mapa. Este capítulo traduce ese ecosistema al español y lo pone en contexto latinoamericano: qué
            herramienta asiática es la contraparte de la que ya usas, cuánto cuesta, cómo se accede desde Colombia y qué
            precauciones tomar antes de subir un solo dato.
          </p>
        </div>
      </section>

      {/* ═══════════ NOVEDADES 2026 ═══════════ */}
      <section id="novedades" className="max-w-6xl mx-auto px-4 pt-6 pb-12 scroll-mt-20">
        <div className="relative overflow-hidden rounded-3xl border border-border bg-surface shadow-sm">
          <div className="absolute -top-24 -right-20 h-64 w-64 rounded-full bg-accent/8 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-20 -left-24 h-56 w-56 rounded-full bg-secondary/8 blur-3xl pointer-events-none" />

          <div className="relative px-5 py-7 md:px-8 md:py-10">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-7">
              <div className="max-w-3xl">
                <div className="inline-flex items-center gap-2 bg-accent/8 text-accent px-3 py-1 rounded-full text-xs font-semibold mb-3 border border-accent/10">
                  <Zap className="w-3 h-3" />
                  Radar de lanzamientos · corte 10 dic 2026
                </div>
                <h2 className="text-2xl md:text-4xl font-bold text-text tracking-tight mb-2">
                  Lo nuevo que sí cambia el mapa
                </h2>
                <p className="text-sm md:text-base text-text-light leading-relaxed">
                  Diez lanzamientos recientes, contrastados con las publicaciones oficiales de cada laboratorio.
                  Aquí importa menos el anuncio y más la capacidad nueva, su acceso real y el trabajo que permite hacer.
                </p>
              </div>
              <div className="shrink-0 inline-flex items-center gap-2 text-xs text-text-lighter bg-bg border border-border rounded-xl px-3 py-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                Fuentes primarias enlazadas
              </div>
            </div>

            <div className="grid lg:grid-cols-2 gap-4">
              {LATEST_RELEASES.map((release, index) => {
                const ReleaseIcon = release.icon
                return (
                  <article
                    key={release.name}
                    className="group relative rounded-2xl border border-border bg-bg/70 p-5 hover:bg-surface hover:border-accent/25 hover:shadow-md transition-all duration-300"
                  >
                    <div className="flex items-start gap-4">
                      <div className={`w-11 h-11 ${release.bg} rounded-xl flex items-center justify-center shrink-0 ring-4 ring-white/70`}>
                        <ReleaseIcon className={`w-5 h-5 ${release.color}`} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 mb-1">
                          <span className="text-[10px] uppercase tracking-[0.12em] font-bold text-text-lighter">
                            {release.date}
                          </span>
                          <span className="w-1 h-1 rounded-full bg-border" />
                          <span className={`text-[10px] uppercase tracking-[0.1em] font-bold ${release.color}`}>
                            {release.tag}
                          </span>
                        </div>
                        <div className="flex flex-wrap items-baseline gap-x-2 mb-2">
                          <h3 className="font-display font-bold text-text text-lg tracking-tight">{release.name}</h3>
                          <span className="text-[11px] text-text-lighter">{release.company}</span>
                        </div>
                        <p className="font-semibold text-sm text-text leading-snug mb-2">{release.title}</p>
                        <p className="text-xs text-text-light leading-relaxed mb-3">{release.body}</p>
                        <div className="flex items-start gap-2 rounded-xl bg-surface border border-border/70 p-3 mb-3">
                          <Compass className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" />
                          <p className="text-[11px] leading-relaxed text-text-light">
                            <span className="font-semibold text-text">Úsalo para: </span>{release.use}
                          </p>
                        </div>
                        <a
                          href={release.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent no-underline hover:underline"
                        >
                          Ver anuncio oficial
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                    </div>
                    <span className="absolute top-4 right-4 font-display text-4xl font-extrabold text-text-lighter/[0.08] tracking-tighter pointer-events-none">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </article>
                )
              })}
            </div>

            <div className="mt-5 flex flex-col sm:flex-row sm:items-center gap-3 rounded-2xl border border-warm/20 bg-warm/5 px-4 py-3">
              <AlertTriangle className="w-5 h-5 text-warm shrink-0" />
              <p className="text-xs text-text-light leading-relaxed flex-1">
                <span className="font-bold text-text">Acción para quienes usan la API de DeepSeek:</span>{' '}
                desde el 16 de agosto de 2026 hay <span className="font-semibold text-text">tarifa pico y tarifa valle</span> —la valle
                cuesta la mitad—, y los endpoints heredados se apagan el 24 de octubre. Revisa tu configuración y mueve los lotes pesados a horas valle.
              </p>
              <a
                href="https://api-docs.deepseek.com/updates/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-warm no-underline hover:underline shrink-0"
              >
                Guía de migración <ArrowRight className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════ FUERZAS / LO QUE CAMBIÓ ═══════════ */}
      <section id="fuerzas" className="max-w-6xl mx-auto px-4 pt-6 pb-12 scroll-mt-20">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 bg-warm/10 text-warm px-3 py-1 rounded-full text-xs font-semibold mb-3 border border-warm/15">
            <Zap className="w-3 h-3" />
            Lo que cambió en 2025–2026
          </div>
          <h2 className="text-2xl md:text-3xl font-bold text-text tracking-tight mb-2">
            Cuatro fuerzas detrás del auge
          </h2>
          <p className="text-text-light text-sm max-w-2xl mx-auto">
            Para entender el catálogo que sigue, conviene entender primero por qué Asia dejó de ir a la zaga.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {FORCES.map((f) => {
            const FIcon = f.icon
            return (
              <div
                key={f.kicker}
                className="group relative bg-surface rounded-2xl border border-border p-5 hover:shadow-md hover:-translate-y-0.5 hover:border-warm/30 transition-all duration-300 flex flex-col overflow-hidden"
              >
                <div className="absolute -top-10 -right-10 w-24 h-24 bg-warm/5 rounded-full blur-xl group-hover:bg-warm/10 transition-colors" />
                <div className="relative">
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-10 h-10 rounded-xl bg-warm/10 flex items-center justify-center ring-4 ring-warm/5">
                      <FIcon className="w-5 h-5 text-warm" />
                    </div>
                    <span className="font-display font-extrabold text-text-lighter/40 text-3xl tracking-tighter leading-none">
                      {f.kicker}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-text text-base leading-tight tracking-tight mb-2">{f.title}</h3>
                  <p className="text-xs text-text-light leading-relaxed">{f.body}</p>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* ═══════════ MAPA POR PAÍS ═══════════ */}
      <section id="mapa" className="max-w-6xl mx-auto px-4 py-10 scroll-mt-20">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 bg-primary/8 text-primary px-3 py-1 rounded-full text-xs font-semibold mb-3 border border-primary/10">
            <MapPin className="w-3 h-3" />
            El mapa de un vistazo
          </div>
          <h2 className="text-2xl md:text-3xl font-bold text-text tracking-tight mb-2">
            Quién es quién en Asia
          </h2>
          <p className="text-text-light text-sm max-w-2xl mx-auto">
            China lleva la delantera en escala y costo; el resto de Asia juega la carta de la soberanía y la lengua.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {COUNTRIES.map((c) => (
            <div
              key={c.name}
              className={`group relative bg-surface rounded-2xl border border-border p-5 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col`}
            >
              <div className="flex items-center gap-3 mb-3">
                <div className={`w-12 h-12 ${c.bg} rounded-xl flex items-center justify-center shrink-0 ring-4 ${c.ring} text-2xl`}>
                  {c.flag}
                </div>
                <div className="min-w-0">
                  <div className={`text-[10px] font-bold uppercase tracking-[0.12em] ${c.color}`}>{c.tag}</div>
                  <h3 className="font-display font-bold text-text text-lg tracking-tight leading-none mt-0.5">{c.name}</h3>
                </div>
              </div>
              <p className="text-xs text-text-light leading-relaxed mb-3 flex-1">{c.desc}</p>
              <div className="flex items-start gap-1.5 pt-3 border-t border-border/60">
                <Star className={`w-3 h-3 mt-0.5 shrink-0 ${c.color}`} />
                <span className="text-[11px] text-text-lighter leading-snug">{c.stars}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ═══════════ QUICK NAV CATEGORÍAS ═══════════ */}
      <section id="categorias" className="max-w-5xl mx-auto px-4 py-6 scroll-mt-20">
        <div className="text-center mb-4">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-text-lighter uppercase tracking-[0.12em]">
            <Boxes className="w-3 h-3" />
            El catálogo chino · salto rápido
          </div>
        </div>
        <div className="flex flex-wrap gap-2 justify-center">
          {CHINA_SECTIONS.map((s) => {
            const SIcon = s.icon
            return (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-surface border border-border rounded-full text-sm text-text-light no-underline hover:border-secondary/40 hover:text-secondary hover:shadow-md transition-all"
              >
                <SIcon className={`w-3.5 h-3.5 ${s.color}`} />
                {s.title}
              </a>
            )
          })}
        </div>
      </section>

      {/* ═══════════ SECCIONES CHINA ═══════════ */}
      <div className="max-w-6xl mx-auto px-4 pb-6 space-y-12">
        {CHINA_SECTIONS.map((section) => {
          const Icon = section.icon
          return (
            <section key={section.id} id={section.id} className="scroll-mt-20">
              <div className="flex items-start gap-4 mb-6">
                <div className={`w-12 h-12 ${section.bg} rounded-xl flex items-center justify-center shrink-0`}>
                  <Icon className={`w-6 h-6 ${section.color}`} />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-lg">🇨🇳</span>
                    <h2 className="text-2xl font-bold text-text tracking-tight">{section.title}</h2>
                  </div>
                  <p className="text-text-light leading-relaxed mt-1 max-w-3xl">{section.lead}</p>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {section.tools.map((t) => (
                  <AsiaCard key={t.name} t={t} color={section.color} bg={section.bg} />
                ))}
              </div>

              {section.also && (
                <div className="mt-4 flex items-start gap-2.5 bg-surface border border-border rounded-xl p-4">
                  <Info className={`w-4 h-4 mt-0.5 shrink-0 ${section.color}`} />
                  <p className="text-xs text-text-light leading-relaxed">{section.also}</p>
                </div>
              )}
            </section>
          )
        })}
      </div>

      {/* ═══════════ ASIA FUERA DE CHINA ═══════════ */}
      <section className="relative overflow-hidden py-16 mt-8" style={{ background: 'linear-gradient(135deg, #0b1320 0%, #141d33 50%, #1a1530 100%)' }}>
        <div
          className="absolute inset-0 opacity-[0.08] pointer-events-none"
          style={{
            backgroundImage:
              'radial-gradient(circle at 20% 20%, #ffffff 1px, transparent 1px), radial-gradient(circle at 80% 70%, #ffffff 1px, transparent 1px)',
            backgroundSize: '48px 48px, 64px 64px',
          }}
        />
        <div className="absolute -top-32 -left-24 w-96 h-96 bg-primary/25 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-32 -right-24 w-96 h-96 bg-warm/20 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-white/10 text-white/90 backdrop-blur-sm px-4 py-1.5 rounded-full text-xs font-semibold mb-5 border border-white/20">
              <Landmark className="w-3 h-3" />
              Más allá de China · soberanía y lengua
            </div>
            <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight mb-4 leading-[1.05]">
              La otra Asia: modelos <span className="text-gradient-gold">para hablar lo propio</span>
            </h2>
            <p className="text-white/70 text-base md:text-lg max-w-3xl mx-auto leading-relaxed">
              Fuera de China, la meta no es vencer a GPT en inglés, sino dominar el japonés, el coreano, las 22 lenguas
              indias o el birmano —y guardar los datos en casa—. Aquí abunda el <span className="text-white font-semibold">peso
              abierto en Hugging Face</span> y el respaldo de Estados y conglomerados.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            {ASIA_COUNTRIES.map((c) => (
              <div key={c.name} className="bg-white/[0.04] backdrop-blur-sm border border-white/10 rounded-2xl p-5">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-2xl">{c.flag}</span>
                  <h3 className="font-display font-bold text-white text-xl tracking-tight">{c.name}</h3>
                </div>
                <p className="text-white/60 text-xs leading-relaxed mb-4">{c.intro}</p>
                <div className="space-y-2">
                  {c.tools.map((tool) => (
                    <a
                      key={tool.name}
                      href={tool.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`block group rounded-xl border p-3 no-underline transition-all ${
                        tool.warn
                          ? 'border-warm/30 bg-warm/[0.06] hover:border-warm/50'
                          : 'border-white/8 bg-white/[0.02] hover:border-white/25 hover:bg-white/[0.05]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-semibold text-white text-sm flex items-center gap-1.5">
                          {tool.warn && <AlertTriangle className="w-3 h-3 text-warm" />}
                          {tool.name}
                        </span>
                        <span className="text-[10px] text-white/40 shrink-0">{tool.org}</span>
                      </div>
                      <p className="text-[11px] text-white/60 mt-1 leading-snug">{tool.what}</p>
                      <div className="flex items-center gap-1.5 text-[10px] text-white/40 mt-2">
                        <MapPin className="w-2.5 h-2.5 shrink-0" />
                        <span>{tool.access}</span>
                        <ExternalLink className="w-2.5 h-2.5 ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ EQUIVALENCIAS ═══════════ */}
      <section id="equivalencias" className="max-w-5xl mx-auto px-4 py-14 scroll-mt-20">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 bg-accent/10 text-accent px-3 py-1 rounded-full text-xs font-semibold mb-3 border border-accent/15">
            <ChevronRight className="w-3 h-3" />
            Traductor rápido
          </div>
          <h2 className="text-2xl md:text-3xl font-bold text-text tracking-tight mb-2">
            La contraparte asiática de lo que ya usas
          </h2>
          <p className="text-text-light text-sm max-w-2xl mx-auto">
            Si tu flujo de trabajo depende de una herramienta occidental, esta tabla te dice por dónde empezar en Asia.
          </p>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-border shadow-sm">
          <table className="w-full text-sm bg-surface">
            <thead>
              <tr className="border-b border-border bg-text/[0.03]">
                <th className="text-left font-bold text-text-lighter uppercase tracking-[0.1em] text-[11px] px-4 py-3">Si usas (Occidente)</th>
                <th className="text-left font-bold text-text-lighter uppercase tracking-[0.1em] text-[11px] px-4 py-3 hidden sm:table-cell">Categoría</th>
                <th className="text-left font-bold text-text-lighter uppercase tracking-[0.1em] text-[11px] px-4 py-3">Contraparte asiática</th>
              </tr>
            </thead>
            <tbody>
              {EQUIVALENCES.map((e, i) => (
                <tr key={i} className="border-b border-border/60 last:border-0 hover:bg-text/[0.02] transition-colors">
                  <td className="px-4 py-3 font-semibold text-text whitespace-nowrap">{e.west}</td>
                  <td className="px-4 py-3 text-text-lighter text-xs hidden sm:table-cell whitespace-nowrap">{e.cat}</td>
                  <td className="px-4 py-3 text-text-light">{e.asia}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* ═══════════ CÓMO ACCEDER ═══════════ */}
      <section id="acceso" className="max-w-5xl mx-auto px-4 py-8 scroll-mt-20">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 bg-primary/8 text-primary px-3 py-1 rounded-full text-xs font-semibold mb-3 border border-primary/10">
            <Globe2 className="w-3 h-3" />
            Desde Colombia
          </div>
          <h2 className="text-2xl md:text-3xl font-bold text-text tracking-tight mb-2">
            Cómo acceder (y con qué expectativa)
          </h2>
          <p className="text-text-light text-sm max-w-2xl mx-auto">
            Casi todo tiene dos caminos: la versión doméstica china (en chino, a veces con teléfono +86) y una versión
            internacional que sí funciona desde LATAM con un correo.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          {ACCESS.map((a) => {
            const AIcon = a.icon
            return (
              <div key={a.title} className="bg-surface rounded-2xl border border-border p-5 hover:shadow-md hover:border-primary/30 transition-all">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-9 h-9 rounded-lg bg-primary/8 flex items-center justify-center shrink-0">
                    <AIcon className="w-4.5 h-4.5 text-primary" />
                  </div>
                  <h3 className="font-display font-bold text-text text-sm tracking-tight">{a.title}</h3>
                </div>
                <p className="text-xs text-text-light leading-relaxed">{a.body}</p>
              </div>
            )
          })}
        </div>
      </section>

      {/* ═══════════ ADVERTENCIAS ═══════════ */}
      <section id="advertencias" className="max-w-5xl mx-auto px-4 py-10 scroll-mt-20">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 bg-rose-50 text-rose-700 px-3 py-1 rounded-full text-xs font-semibold mb-3 border border-rose-200">
            <ShieldAlert className="w-3 h-3" />
            Antes de subir un dato
          </div>
          <h2 className="text-2xl md:text-3xl font-bold text-text tracking-tight mb-2">
            Cuatro advertencias que no puedes saltarte
          </h2>
          <p className="text-text-light text-sm max-w-2xl mx-auto">
            La ventaja de costo es real; regalar información sensible también. Usar estas herramientas con criterio es la
            diferencia.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {RED_FLAGS.map((r) => {
            const RIcon = r.icon
            return (
              <div key={r.title} className="relative bg-surface rounded-2xl border border-rose-200/60 p-5 hover:shadow-md transition-all">
                <div className="absolute top-0 left-0 right-0 h-1 rounded-t-2xl bg-rose-400/60" />
                <div className="w-10 h-10 rounded-xl bg-rose-50 flex items-center justify-center mb-3 mt-1">
                  <RIcon className="w-5 h-5 text-rose-600" />
                </div>
                <h3 className="font-display font-bold text-text text-sm tracking-tight mb-2">{r.title}</h3>
                <p className="text-xs text-text-light leading-relaxed">{r.body}</p>
              </div>
            )
          })}
        </div>
      </section>

      {/* ═══════════ CIERRE / CTA ═══════════ */}
      <section className="max-w-4xl mx-auto px-4 py-14">
        <div className="relative overflow-hidden bg-surface rounded-3xl border border-border p-8 md:p-12 text-center shadow-sm">
          <div className="absolute -top-16 -right-16 w-56 h-56 bg-secondary/5 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-16 -left-16 w-56 h-56 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
          <div className="relative">
            <h2 className="text-2xl md:text-3xl font-extrabold text-text tracking-tight mb-3">
              Asia no es el futuro de la IA: es su presente paralelo
            </h2>
            <p className="text-text-light leading-relaxed max-w-2xl mx-auto mb-8">
              Saber qué suben estas herramientas, dónde y para qué es la diferencia entre aprovechar una ventaja de costo
              y regalar información. Compara con las opciones occidentales del catálogo, o deja que el recomendador te
              guíe si no sabes por dónde empezar.
            </p>
            <div className="flex flex-wrap gap-3 justify-center">
              <Link
                to="/explorar"
                className="inline-flex items-center gap-2 bg-text text-bg px-6 py-3 rounded-xl font-semibold no-underline hover:bg-text/90 hover:shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-all"
              >
                <Boxes className="w-4 h-4" />
                Explorar el catálogo
              </Link>
              <Link
                to="/recomendador"
                className="inline-flex items-center gap-2 bg-surface border border-border text-text px-6 py-3 rounded-xl font-semibold no-underline hover:border-primary/40 hover:shadow-md hover:scale-[1.02] active:scale-[0.98] transition-all"
              >
                <Compass className="w-4 h-4 text-primary" />
                Ir al recomendador
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
