import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Sprout, Tractor, Wheat, Beef, Coffee, Leaf, Receipt, CloudRain, Satellite, Drone,
  ExternalLink, ChevronRight, Compass, AlertTriangle, ShieldAlert, XCircle, CheckCircle2,
  ArrowRight, Layers, Map as MapIcon, Sparkles, Building2,
} from 'lucide-react'
import CopyButton from '../components/CopyButton'
import {
  AGTECH_REVIEW, AGTECH_METRICS, LEVELS, TOOLS, CASES, CROP_ROUTES, PROMPTS, NOT_RECOMMENDED, DIAN_RULE, EUDR,
} from '../data/agtech'

const LEVEL_ICONS = { administrativo: Receipt, datos: CloudRain, campo: Satellite, avanzado: Drone }
const LEVEL_TONES = {
  administrativo: { text: 'text-primary', bg: 'bg-primary/8', border: 'hover:border-primary/30' },
  datos: { text: 'text-accent', bg: 'bg-accent/8', border: 'hover:border-accent/30' },
  campo: { text: 'text-secondary', bg: 'bg-secondary/8', border: 'hover:border-secondary/30' },
  avanzado: { text: 'text-warm', bg: 'bg-warm/8', border: 'hover:border-warm/30' },
}
const CROP_ICONS = { coffee: Coffee, leaf: Leaf, wheat: Wheat, sprout: Sprout, beef: Beef }

function ToolCard({ tool, tone }) {
  const internal = tool.url.startsWith('/')
  return (
    <article className={`flex flex-col rounded-2xl border border-border bg-surface p-5 shadow-sm ${tone.border} hover:shadow-md transition-all`}>
      <div className="flex flex-wrap items-baseline gap-x-2 mb-1">
        <h4 className="font-display font-bold text-text text-base tracking-tight">{tool.name}</h4>
        <span className="text-[11px] text-text-lighter">{tool.who}</span>
      </div>
      <p className="text-sm text-text-light leading-relaxed mb-3">{tool.what}</p>
      <p className={`text-[11px] font-bold uppercase tracking-[0.08em] ${tone.text} mb-3`}>{tool.cost}</p>
      <div className="flex items-start gap-2 rounded-xl bg-bg border border-border/70 p-3 mb-3">
        <AlertTriangle className="w-3.5 h-3.5 text-warm shrink-0 mt-0.5" />
        <p className="text-[11px] leading-relaxed text-text-light">{tool.caution}</p>
      </div>
      <div className="mt-auto flex items-center gap-3">
        {internal ? (
          <Link to={tool.url} className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary no-underline hover:underline">
            Comparar asistentes <ChevronRight className="w-3 h-3" />
          </Link>
        ) : (
          <a href={tool.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary no-underline hover:underline">
            Ir al sitio <ExternalLink className="w-3 h-3" />
          </a>
        )}
        {tool.ficha && (
          <Link to={`/herramienta/${tool.ficha}`} className="ml-auto inline-flex items-center gap-0.5 text-[11px] font-semibold text-text-lighter no-underline hover:text-primary">
            Ver ficha <ChevronRight className="w-3 h-3" />
          </Link>
        )}
      </div>
    </article>
  )
}

export default function AgTech() {
  const [caseLevel, setCaseLevel] = useState('todos')
  return (
    <div className="bg-bg">
      {/* ═══════════ HERO ═══════════ */}
      <section className="relative px-4 hero-gradient noise-overlay overflow-x-clip py-16 md:py-24">
        <div className="absolute inset-0 dot-pattern pointer-events-none" />
        <div className="absolute -top-10 -left-32 w-80 h-80 bg-accent/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-32 -right-20 w-72 h-72 bg-warm/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-accent/8 text-accent px-4 py-1.5 rounded-full text-sm font-semibold mb-8 border border-accent/10 shadow-sm">
            <Sprout className="w-3.5 h-3.5" />
            Capítulo especial · verificado al {AGTECH_REVIEW.label}
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-text leading-[1.05] tracking-tight mb-6">
            IA para el <span className="text-gradient-primary">agro colombiano</span>
            <br className="hidden sm:block" />
            <span className="text-text-light font-bold">de la libreta de la finca al satélite</span>
          </h1>
          <p className="text-text-light text-lg md:text-xl max-w-2xl mx-auto leading-relaxed mb-6">
            Una escalera de cuatro niveles: empieza por{' '}
            <span className="text-text font-semibold">facturar y llevar las cuentas</span>, sigue con los{' '}
            <span className="text-text font-semibold">datos públicos que ya existen</span> y llega a drones y modelos
            geoespaciales. Cada herramienta se revisó en su fuente y lleva su cautela.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-2 mb-10 text-sm">
            <span className="text-text-lighter">Por</span>
            <a href="https://sjimenezlon.co/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-primary font-semibold no-underline hover:text-primary/80">
              Santiago Jiménez Londoño <ExternalLink className="w-3 h-3" />
            </a>
            <span className="text-text-lighter">· profesor de la Universidad EAFIT</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-3xl mx-auto">
            {AGTECH_METRICS.map((m) => (
              <a
                key={m.v}
                href={m.url}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-surface/80 backdrop-blur-sm border border-border rounded-2xl px-3 py-4 no-underline hover:border-accent/30 hover:shadow-md transition-all"
              >
                <div className="font-display font-extrabold text-text text-xl sm:text-2xl tracking-tight leading-none">{m.v}</div>
                <div className="text-[11px] text-text-lighter mt-1 font-medium">{m.l}</div>
                <div className="text-[10px] text-accent mt-0.5 font-semibold">{m.s}</div>
              </a>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap gap-2 justify-center">
            {[
              { href: '#escalera', icon: Layers, label: 'La escalera' },
              { href: '#casos', icon: Building2, label: 'Casos reales' },
              { href: '#administrativo', icon: Receipt, label: 'Administrar' },
              { href: '#datos', icon: CloudRain, label: 'Datos públicos' },
              { href: '#campo', icon: Satellite, label: 'Campo' },
              { href: '#avanzado', icon: Drone, label: 'Avanzado' },
              { href: '#cultivos', icon: MapIcon, label: 'Por cultivo' },
              { href: '#prompts', icon: Sparkles, label: 'Prompts' },
              { href: '#advertencias', icon: ShieldAlert, label: 'Advertencias' },
            ].map((q) => {
              const QIcon = q.icon
              return (
                <a key={q.href} href={q.href} className="inline-flex items-center gap-2 bg-surface border border-border text-text px-5 py-2.5 rounded-xl font-semibold no-underline hover:border-accent/40 hover:shadow-md transition-all text-sm">
                  <QIcon className="w-4 h-4 text-accent" />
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
            <Compass className="w-5 h-5 text-accent" />
            Lo que encontramos al revisar
          </h2>
          <p className="text-text-light leading-relaxed mb-3">
            Buena parte de la AgTech que se vende en ferias no funciona en Colombia: plataformas como Climate FieldView
            no operan aquí, los collares de pastoreo virtual no tienen distribución y varias apps cambiaron de negocio o
            cerraron. Lo que sí está disponible hoy, gratis y en español, es más de lo que parece: precios mayoristas
            del DANE, boletines de las mesas agroclimáticas, mapas de aptitud de la UPRA, trámites del ICA y las
            herramientas de los gremios, de Cenicafé a Fedearroz.
          </p>
          <p className="text-text-light leading-relaxed">
            La IA general (ChatGPT, Claude, Gemini) es el puente: ayuda a leer esos boletines, a escribir el acta y el
            proyecto, a armar la tabla de costos. Y el agro cae —el PIB del sector bajó 6,7 % en el tercer trimestre de
            2026—, así que el primer escalón no es un dron: es saber cuánto cuesta producir un kilo.
          </p>
        </div>
      </section>

      {/* ═══════════ ESCALERA ═══════════ */}
      <section id="escalera" className="max-w-6xl mx-auto px-4 py-10 scroll-mt-20">
        <h2 className="text-2xl md:text-4xl font-bold text-text tracking-tight mb-2">La escalera, en cuatro niveles</h2>
        <p className="text-text-light mb-6 max-w-3xl">No hace falta subirla entera. La mayoría de fincas y asociaciones ganan más con los dos primeros niveles bien hechos que con un piloto de drones.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {LEVELS.map((lv) => {
            const Icon = LEVEL_ICONS[lv.id]
            const tone = LEVEL_TONES[lv.id]
            return (
              <a key={lv.id} href={`#${lv.id}`} className={`relative rounded-2xl border border-border bg-surface p-5 no-underline ${tone.border} hover:shadow-md transition-all`}>
                <span className="absolute top-3 right-4 font-display text-4xl font-extrabold text-text-lighter/[0.1]">{lv.n}</span>
                <div className={`w-11 h-11 ${tone.bg} rounded-xl flex items-center justify-center mb-3`}>
                  <Icon className={`w-5 h-5 ${tone.text}`} />
                </div>
                <h3 className="font-display font-bold text-text text-lg mb-1">{lv.name}</h3>
                <p className={`text-[11px] font-semibold ${tone.text} mb-2`}>{lv.who}</p>
                <p className="text-sm text-text-light leading-relaxed mb-2">{lv.gist}</p>
                <p className="text-[11px] text-text-lighter"><span className="font-semibold text-text">Necesitas: </span>{lv.need}</p>
              </a>
            )
          })}
        </div>
      </section>

      {/* ═══════════ CASOS ═══════════ */}
      <section id="casos" className="max-w-6xl mx-auto px-4 py-10 scroll-mt-20">
        <h2 className="text-2xl md:text-4xl font-bold text-text tracking-tight mb-2 flex items-center gap-2">
          <Building2 className="w-6 h-6 text-accent" /> Casos reales en Colombia
        </h2>
        <p className="text-text-light mb-5 max-w-3xl">
          Quién ya lo está haciendo, con qué y qué resultado reporta. Cuando la cifra solo aparece en prensa, lo
          marcamos: es lo que dice la empresa o el gremio, no una medición independiente.
        </p>
        <div className="flex flex-wrap gap-2 mb-6">
          {[{ id: 'todos', name: 'Todos' }, ...LEVELS].map((lv) => (
            <button
              key={lv.id}
              type="button"
              onClick={() => setCaseLevel(lv.id)}
              className={`px-4 py-2 rounded-xl text-sm font-semibold border transition-all ${caseLevel === lv.id ? 'bg-accent text-white border-accent' : 'bg-surface text-text border-border hover:border-accent/40'}`}
            >
              {lv.id === 'todos' ? 'Todos' : `${lv.n} · ${lv.name}`}
            </button>
          ))}
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {CASES.filter((c) => caseLevel === 'todos' || c.level === caseLevel).map((c) => {
            const tone = LEVEL_TONES[c.level]
            const Icon = LEVEL_ICONS[c.level]
            return (
              <article key={c.actor} className={`flex flex-col rounded-2xl border border-border bg-surface p-5 shadow-sm ${tone.border} hover:shadow-md transition-all`}>
                <div className="flex items-center gap-2 mb-2">
                  <span className={`inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-[0.1em] ${tone.text}`}>
                    <Icon className="w-3 h-3" /> {c.crop}
                  </span>
                  <span className="text-[11px] text-text-lighter">· {c.region}</span>
                </div>
                <h3 className="font-display font-bold text-text text-base tracking-tight mb-2">{c.actor}</h3>
                <p className="text-sm text-text-light leading-relaxed mb-3">{c.tech}</p>
                <div className={`rounded-xl ${tone.bg} p-3 mb-3`}>
                  <p className="text-[13px] text-text leading-relaxed">{c.result}</p>
                </div>
                <div className="mt-auto flex flex-wrap items-center gap-2">
                  <a href={c.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary no-underline hover:underline">
                    {c.source} <ExternalLink className="w-3 h-3" />
                  </a>
                  {c.press && (
                    <span className="ml-auto text-[10px] font-bold uppercase tracking-[0.08em] text-warm bg-warm/10 rounded-full px-2 py-0.5">Solo prensa</span>
                  )}
                </div>
              </article>
            )
          })}
        </div>
      </section>

      {/* ═══════════ NIVELES ═══════════ */}
      {LEVELS.map((lv) => {
        const Icon = LEVEL_ICONS[lv.id]
        const tone = LEVEL_TONES[lv.id]
        const tools = TOOLS.filter((t) => t.level === lv.id)
        return (
          <section key={lv.id} id={lv.id} className="max-w-6xl mx-auto px-4 py-10 scroll-mt-20">
            <div className="flex items-center gap-3 mb-2">
              <div className={`w-10 h-10 ${tone.bg} rounded-xl flex items-center justify-center`}>
                <Icon className={`w-5 h-5 ${tone.text}`} />
              </div>
              <span className={`text-xs font-bold uppercase tracking-[0.12em] ${tone.text}`}>Nivel {lv.n}</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-text tracking-tight mb-2">{lv.name}</h2>
            <p className="text-text-light mb-6 max-w-3xl">{lv.gist}</p>

            {lv.id === 'administrativo' && (
              <div className="mb-6 rounded-2xl border border-primary/20 bg-primary/5 p-5 md:p-6">
                <h3 className="font-bold text-text mb-2 flex items-center gap-2">
                  <Receipt className="w-4 h-4 text-primary" />
                  {DIAN_RULE.title}
                </h3>
                <p className="text-sm text-text-light leading-relaxed mb-2">{DIAN_RULE.body}</p>
                <p className="text-[11px] text-text-lighter mb-1">
                  Fuente: <a href={DIAN_RULE.url} target="_blank" rel="noopener noreferrer" className="text-primary">{DIAN_RULE.source}</a>
                </p>
                <p className="text-[11px] font-semibold text-warm">{DIAN_RULE.caution}</p>
              </div>
            )}

            {lv.id === 'datos' && (
              <div className="mb-6 rounded-2xl border border-accent/20 bg-accent/5 p-5 md:p-6">
                <h3 className="font-bold text-text mb-2 flex items-center gap-2">
                  <Leaf className="w-4 h-4 text-accent" />
                  {EUDR.title}
                </h3>
                <p className="text-sm text-text-light leading-relaxed mb-2">{EUDR.body}</p>
                <p className="text-[11px] text-text-lighter mb-1">
                  Fuente: <a href={EUDR.url} target="_blank" rel="noopener noreferrer" className="text-primary">{EUDR.source}</a>
                </p>
                <p className="text-[11px] font-semibold text-warm">{EUDR.caution}</p>
              </div>
            )}

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {tools.map((t) => <ToolCard key={t.name} tool={t} tone={tone} />)}
            </div>
          </section>
        )
      })}

      {/* ═══════════ CULTIVOS ═══════════ */}
      <section id="cultivos" className="max-w-6xl mx-auto px-4 py-10 scroll-mt-20">
        <h2 className="text-2xl md:text-3xl font-bold text-text tracking-tight mb-2 flex items-center gap-2">
          <Tractor className="w-6 h-6 text-accent" /> Rutas por cultivo
        </h2>
        <p className="text-text-light mb-6 max-w-3xl">Por dónde empezar según lo que siembras o crías. Todas son herramientas revisadas en este capítulo.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {CROP_ROUTES.map((c) => {
            const Icon = CROP_ICONS[c.icon] ?? Sprout
            return (
              <div key={c.crop} className="rounded-2xl border border-border bg-surface p-5">
                <h3 className="font-display font-bold text-text text-lg mb-3 flex items-center gap-2">
                  <Icon className="w-5 h-5 text-accent" /> {c.crop}
                </h3>
                <ul className="space-y-1.5">
                  {c.tools.map((t) => (
                    <li key={t} className="flex items-start gap-2 text-sm text-text-light">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-1" />
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>
      </section>

      {/* ═══════════ PROMPTS ═══════════ */}
      <section id="prompts" className="max-w-6xl mx-auto px-4 py-10 scroll-mt-20">
        <h2 className="text-2xl md:text-3xl font-bold text-text tracking-tight mb-2 flex items-center gap-2">
          <Sparkles className="w-6 h-6 text-primary" /> Prompts listos para copiar
        </h2>
        <p className="text-text-light mb-6 max-w-3xl">
          Cambia lo que está entre corchetes. Todos piden al modelo que no invente datos: en el agro, un precio o una
          dosis inventada cuesta plata. ¿Quieres afinarlos? Pásalos por el{' '}
          <Link to="/prompt-lab" className="text-primary font-semibold">Prompt Lab</Link>.
        </p>
        <div className="grid md:grid-cols-2 gap-4">
          {PROMPTS.map((p) => (
            <div key={p.title} className="rounded-2xl border border-border bg-surface p-5 flex flex-col">
              <span className="text-[10px] font-bold uppercase tracking-[0.12em] text-primary mb-1">{p.level}</span>
              <h3 className="font-bold text-text mb-3">{p.title}</h3>
              <pre className="whitespace-pre-wrap text-xs text-text-light bg-bg border border-border/70 rounded-xl p-3 mb-3 font-mono leading-relaxed flex-1">{p.text}</pre>
              <CopyButton text={p.text} />
            </div>
          ))}
        </div>
      </section>

      {/* ═══════════ ADVERTENCIAS ═══════════ */}
      <section id="advertencias" className="max-w-6xl mx-auto px-4 py-10 scroll-mt-20">
        <div className="grid lg:grid-cols-2 gap-6">
          <div className="rounded-2xl border border-warm/20 bg-warm/5 p-6">
            <h2 className="text-xl font-bold text-text mb-4 flex items-center gap-2">
              <ShieldAlert className="w-5 h-5 text-warm" /> Antes de empezar
            </h2>
            <ul className="space-y-3 text-sm text-text-light leading-relaxed">
              <li><span className="font-semibold text-text">Datos de las personas.</span> Cédulas, nómina y datos de los asociados están protegidos por la Ley 1581 de 2012: no los pegues en un asistente de IA.</li>
              <li><span className="font-semibold text-text">La IA inventa normas.</span> Todo requisito de la DIAN, el ICA o una convocatoria se confirma en la fuente oficial.</li>
              <li><span className="font-semibold text-text">Conectividad.</span> Solo 56,9 % de los hogares rurales tiene internet: prefiere herramientas que funcionen sin señal y sincronicen después.</li>
              <li><span className="font-semibold text-text">El satélite no ve bajo la nube.</span> En zonas andinas y del Pacífico muchas fechas salen inútiles, y en cultivos con sombrío el satélite confunde el cultivo con los árboles.</li>
              <li><span className="font-semibold text-text">Drones.</span> Volar para trabajar exige registro, certificado de explotador y póliza según el RAC 100; asperjar exige además un producto con registro ICA.</li>
              <li><span className="font-semibold text-text">Diagnóstico por foto.</span> Es una primera sospecha. Antes de aplicar un producto, confirma con un técnico.</li>
            </ul>
          </div>
          <div className="rounded-2xl border border-border bg-surface p-6">
            <h2 className="text-xl font-bold text-text mb-4 flex items-center gap-2">
              <XCircle className="w-5 h-5 text-text-lighter" /> Lo que revisamos y no recomendamos hoy
            </h2>
            <ul className="space-y-3">
              {NOT_RECOMMENDED.map((n) => (
                <li key={n.name} className="text-sm text-text-light leading-relaxed">
                  <span className="font-semibold text-text">{n.name}.</span> {n.why}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ═══════════ CIERRE ═══════════ */}
      <section className="max-w-5xl mx-auto px-4 pt-6 pb-16">
        <div className="rounded-2xl border border-border bg-surface p-6 md:p-8 flex flex-col md:flex-row md:items-center gap-4">
          <div className="flex-1">
            <h2 className="text-lg font-bold text-text mb-1">¿Y para el resto del trabajo?</h2>
            <p className="text-sm text-text-light">Explora las más de 130 herramientas del sitio o mira la guía para PyMEs, que sirve también para la comercializadora o la cooperativa.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link to="/explorar" className="inline-flex items-center gap-2 bg-primary text-white px-5 py-2.5 rounded-xl font-semibold no-underline text-sm">
              Explorar herramientas <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/pymes" className="inline-flex items-center gap-2 bg-surface border border-border text-text px-5 py-2.5 rounded-xl font-semibold no-underline text-sm">
              Guía PyMEs
            </Link>
          </div>
        </div>
        <p className="text-[11px] text-text-lighter text-center mt-6">
          Verificado al {AGTECH_REVIEW.label}. Precios, trámites y disponibilidad cambian: confirma siempre en el sitio oficial.
        </p>
      </section>
    </div>
  )
}
