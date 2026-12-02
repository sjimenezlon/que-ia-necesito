import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  Database,
  Download,
  Rocket,
  Search,
} from 'lucide-react'
import CopyButton from './CopyButton'
import { ToolFavicon } from './ToolCard'
import { getToolById } from '../utils/recommender'
import {
  DATASET,
  DATASET_COLUMNS,
  DASHBOARD_CHECKS,
  DASHBOARD_TOOLS,
  PUBLISH_OPTIONS,
  buildDashboardPrompt,
} from '../data/publicDataLab'

// Lector mínimo de CSV: comas, comillas dobles y saltos de línea \n.
function parseCsv(text) {
  const rows = []
  let row = []
  let cell = ''
  let quoted = false
  const source = text.charCodeAt(0) === 0xfeff ? text.slice(1) : text
  for (let i = 0; i < source.length; i += 1) {
    const char = source[i]
    if (quoted) {
      if (char === '"' && source[i + 1] === '"') {
        cell += '"'
        i += 1
      } else if (char === '"') quoted = false
      else cell += char
    } else if (char === '"') quoted = true
    else if (char === ',') {
      row.push(cell)
      cell = ''
    } else if (char === '\n') {
      row.push(cell)
      rows.push(row)
      row = []
      cell = ''
    } else if (char !== '\r') cell += char
  }
  if (cell || row.length) {
    row.push(cell)
    rows.push(row)
  }
  const [header, ...body] = rows
  return body.map((values) =>
    Object.fromEntries(header.map((name, index) => [name, values[index] ?? ''])),
  )
}

const plain = (text) =>
  text
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .trim()

const labelOf = (row) =>
  row.municipio === row.departamento
    ? row.municipio
    : `${row.municipio}, ${row.departamento}`

function median(values) {
  if (!values.length) return null
  const sorted = [...values].sort((a, b) => a - b)
  const middle = Math.floor(sorted.length / 2)
  return sorted.length % 2
    ? sorted[middle]
    : (sorted[middle - 1] + sorted[middle]) / 2
}

const number = (value, digits = 1) =>
  new Intl.NumberFormat('es-CO', { maximumFractionDigits: digits }).format(value)

const perCapita = (row) =>
  row.ingresos_tributarios_2024_millones && Number(row.poblacion_2024) > 0
    ? (Number(row.ingresos_tributarios_2024_millones) * 1e6) /
      Number(row.poblacion_2024)
    : null

function buildCard(row, rows) {
  const peers = rows.filter((item) => item.departamento === row.departamento)
  const peerMedian = (read) =>
    median(peers.map(read).filter((value) => value !== null))
  const field = (key) => (item) => (item[key] === '' ? null : Number(item[key]))
  const metric = (label, read, format, note) => {
    const value = read(row)
    const reference = peers.length > 1 ? peerMedian(read) : null
    return {
      label,
      value: value === null ? 'Sin dato' : format(value),
      reference: reference === null ? null : format(reference),
      note,
    }
  }
  return {
    peers: peers.length,
    metrics: [
      metric('Población 2024', field('poblacion_2024'), (v) => number(v, 0)),
      metric(
        'Pobreza multidimensional 2018',
        field('pobreza_multidimensional_2018'),
        (v) => `${number(v)} %`,
        'Menos es mejor',
      ),
      metric(
        'Desempeño municipal 2024',
        field('desempeno_municipal_2024'),
        (v) => number(v),
        'De 0 a 100',
      ),
      metric(
        'Desempeño fiscal 2024',
        field('desempeno_fiscal_2024'),
        (v) => number(v),
        'De 0 a 100',
      ),
      metric(
        'Ingresos tributarios por habitante 2024',
        perCapita,
        (v) => `$ ${number(v, 0)}`,
        'Cálculo de esta guía',
      ),
    ],
    water: row.riesgo_agua_2024 || 'Sin dato',
  }
}

export default function DataLab() {
  const [rows, setRows] = useState(null)
  const [failed, setFailed] = useState(false)
  const [query, setQuery] = useState('')

  useEffect(() => {
    let active = true
    fetch(DATASET.path)
      .then((response) => {
        if (!response.ok) throw new Error('No disponible')
        return response.text()
      })
      .then((text) => {
        if (active) setRows(parseCsv(text))
      })
      .catch(() => {
        if (active) setFailed(true)
      })
    return () => {
      active = false
    }
  }, [])

  const index = useMemo(() => {
    const map = new Map()
    for (const row of rows || []) map.set(plain(labelOf(row)), row)
    return map
  }, [rows])
  const selected = index.get(plain(query)) || null
  const card = useMemo(
    () => (selected ? buildCard(selected, rows) : null),
    [selected, rows],
  )
  const prompt = buildDashboardPrompt(selected)

  return (
    <section id="tablero" className="public-section">
      <div className="public-section-heading">
        <span className="public-section-number" aria-hidden="true">
          04
        </span>
        <div>
          <h2>De una base pública a un tablero publicado</h2>
          <p>
            Un ejercicio completo para una sesión de trabajo: descarga cifras
            oficiales de {DATASET.rows} municipios, pide el tablero a una IA,
            revísalo y publícalo con un enlace.
          </p>
        </div>
      </div>

      <ol className="public-lab">
        <li className="public-lab-step">
          <span className="public-lab-number" aria-hidden="true">
            1
          </span>
          <div className="public-lab-body">
            <h3>Descarga la base</h3>
            <p>
              Una fila por municipio y {DATASET.columns} columnas: población,
              pobreza, desempeño municipal y fiscal, ingresos y calidad del
              agua. No es una base simulada: cada cifra viene del archivo{' '}
              <a
                className="underline"
                href={DATASET.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {DATASET.sourceTitle}
              </a>{' '}
              del DNP. Aquí solo se eligieron {DATASET.columns} de sus{' '}
              {DATASET.sourceColumns} columnas y se redondeó a un decimal.
            </p>
            <div className="public-lab-download">
              <a
                className="action-primary"
                href={DATASET.path}
                download={DATASET.file}
              >
                <Download size={16} aria-hidden="true" />
                Descargar la base (.csv · {DATASET.size})
              </a>
              <ul>
                <li>
                  <Database size={14} aria-hidden="true" />
                  {DATASET.rows} municipios
                </li>
                <li>Información pública, sin datos personales</li>
                <li>Archivo del DNP consultado el {DATASET.retrieved}</li>
              </ul>
            </div>
            <details className="public-details">
              <summary>Qué significa cada columna</summary>
              <div className="public-lab-table">
                <table>
                  <thead>
                    <tr>
                      <th scope="col">Columna</th>
                      <th scope="col">Qué contiene</th>
                      <th scope="col">Origen</th>
                    </tr>
                  </thead>
                  <tbody>
                    {DATASET_COLUMNS.map((column) => (
                      <tr key={column.name}>
                        <th scope="row">
                          <code>{column.name}</code>
                        </th>
                        <td>{column.meaning}</td>
                        <td>{column.origin}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </details>
            <details className="public-details">
              <summary>Límites que debes conocer antes de usarla</summary>
              <ul className="public-lab-list">
                {DATASET.limits.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </details>
          </div>
        </li>

        <li className="public-lab-step">
          <span className="public-lab-number" aria-hidden="true">
            2
          </span>
          <div className="public-lab-body">
            <h3>Busca tu municipio</h3>
            <p>
              Mira qué dice la base antes de pedirle nada a la IA. Estas cifras
              son las que después vas a comprobar en el tablero.
            </p>
            <label className="field-label" htmlFor="lab-municipio">
              Municipio
            </label>
            <div className="public-lab-search">
              <Search size={16} aria-hidden="true" />
              <input
                id="lab-municipio"
                className="field-input"
                type="search"
                list="lab-municipios"
                autoComplete="off"
                placeholder={
                  rows ? 'Escribe y elige, por ejemplo: Rionegro' : 'Cargando la base…'
                }
                disabled={!rows}
                value={query}
                onChange={(event) => setQuery(event.target.value)}
              />
              <datalist id="lab-municipios">
                {(rows || []).map((row) => (
                  <option key={row.codigo_dane} value={labelOf(row)} />
                ))}
              </datalist>
            </div>
            <div role="status" aria-live="polite">
              {failed && (
                <p className="public-lab-hint">
                  No se pudo leer la base desde esta página. Puedes descargarla
                  y seguir con el ejercicio.
                </p>
              )}
              {rows && query.trim() && !selected && (
                <p className="public-lab-hint">
                  Elige una opción de la lista. Varios municipios comparten
                  nombre, por eso cada uno aparece con su departamento.
                </p>
              )}
              {card && (
                <div className="public-lab-card">
                  <div className="public-lab-card-head">
                    <strong>{labelOf(selected)}</strong>
                    <span>
                      Código DANE {selected.codigo_dane}
                      {selected.ruralidad && ` · ${selected.ruralidad}`}
                      {selected.categoria_ley617 &&
                        ` · categoría ${selected.categoria_ley617}`}
                      {selected.pdet === 'Si' && ' · PDET'}
                    </span>
                  </div>
                  <dl>
                    {card.metrics.map((item) => (
                      <div key={item.label}>
                        <dt>{item.label}</dt>
                        <dd>{item.value}</dd>
                        <small>
                          {item.reference &&
                            `Mediana de ${selected.departamento}: ${item.reference}`}
                          {item.reference && item.note && ' · '}
                          {item.note}
                        </small>
                      </div>
                    ))}
                    <div>
                      <dt>Riesgo del agua 2024</dt>
                      <dd>{card.water}</dd>
                      <small>Categoría del IRCA</small>
                    </div>
                  </dl>
                  <p className="public-demo-label">
                    Cifras leídas de la base
                    {card.peers > 1 &&
                      `; la mediana se calcula con los ${card.peers} municipios del departamento`}
                    . Una mediana ubica, no explica: los municipios de un mismo
                    departamento pueden ser muy distintos.
                  </p>
                </div>
              )}
            </div>
          </div>
        </li>

        <li className="public-lab-step">
          <span className="public-lab-number" aria-hidden="true">
            3
          </span>
          <div className="public-lab-body">
            <h3>Pide el tablero</h3>
            <p>
              Adjunta el archivo y pega este prompt en la herramienta que tu
              entidad tenga autorizada.{' '}
              {selected
                ? `Ya está ajustado para ${selected.municipio}.`
                : 'Si eliges un municipio en el paso 2, el prompt se ajusta solo.'}
            </p>
            <pre
              className="prompt-preview"
              tabIndex={0}
              aria-label="Prompt para construir el tablero"
            >
              {prompt}
            </pre>
            <CopyButton key={prompt} text={prompt} label="Copiar prompt del tablero" />
            <div className="public-tool-options">
              <h4>Herramientas para explorar</h4>
              <div>
                {DASHBOARD_TOOLS.map((id) => {
                  const tool = getToolById(id)
                  return (
                    tool && (
                      <Link key={id} to={`/herramienta/${id}`}>
                        <ToolFavicon tool={tool} />
                        <span>{tool.name}</span>
                        <ArrowRight size={14} aria-hidden="true" />
                      </Link>
                    )
                  )
                })}
              </div>
            </div>
            <p className="public-lab-hint">
              Un asistente de chat entrega el archivo para que lo publiques tú.
              Los constructores de aplicaciones lo publican desde su propia
              plataforma. ¿No sabes cuál usar?{' '}
              <Link className="underline" to="/recomendador">
                Encuentra una opción para tu tarea
              </Link>
              .
            </p>
          </div>
        </li>

        <li className="public-lab-step">
          <span className="public-lab-number" aria-hidden="true">
            4
          </span>
          <div className="public-lab-body">
            <h3>Revísalo antes de publicarlo</h3>
            <p>
              Un tablero con el nombre de la alcaldía es una comunicación de la
              entidad. La IA lo arma; la revisión es tuya.
            </p>
            <ul className="public-lab-list">
              {DASHBOARD_CHECKS.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </li>

        <li className="public-lab-step">
          <span className="public-lab-number" aria-hidden="true">
            5
          </span>
          <div className="public-lab-body">
            <h3>Publícalo con un enlace</h3>
            <p>
              Guarda el resultado como <code>index.html</code> dentro de una
              carpeta. Con eso basta: el tablero lleva los datos adentro y no
              necesita servidor ni base de datos.
            </p>
            <div className="public-lab-publish">
              {PUBLISH_OPTIONS.map((option) => (
                <article key={option.name}>
                  <h4>
                    <Rocket size={16} aria-hidden="true" />
                    {option.name}
                  </h4>
                  <small>{option.fit}</small>
                  <ol>
                    {option.steps.map((step) => (
                      <li key={step}>{step}</li>
                    ))}
                  </ol>
                  <a
                    className="public-source-link"
                    href={option.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {option.linkLabel}
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                </article>
              ))}
            </div>
            <p className="public-demo-label">
              Las dos plataformas tienen plan gratuito, con condiciones que
              cambian; revísalas antes de la sesión. Un enlace de práctica no
              es un canal oficial: para publicar a nombre de la entidad,
              acuerda con el área TIC el dominio, la accesibilidad y quién
              actualiza las cifras.
            </p>
          </div>
        </li>
      </ol>
    </section>
  )
}
