import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import {
  ArrowLeft, ArrowRight, Check, Download, FileSearch, Hammer, ListChecks,
  ReceiptText, RotateCcw, ShieldCheck,
} from 'lucide-react'
import CopyButton from '../components/CopyButton'
import ShareLink from '../components/ShareLink'
import { cases, csvFor, promptFor } from '../data/auditCases'
import { SITE_URL } from '../utils/site'
import './auditoria.css'

const icons = { contratos: FileSearch, pagos: ReceiptText, obras: Hammer, mejoramiento: ListChecks }
const urlFor = id => '/sector-publico/auditoria?caso=' + id

function DownloadFile({ name, content, children }) {
  const mime = name.endsWith('.csv') ? 'text/csv' : 'text/plain'
  return (
    <a className="action-text" download={name} href={'data:' + mime + ',charset=utf-8,' + encodeURIComponent('\uFEFF' + content)}>
      <Download size={16} />{children}
    </a>
  )
}

function recordFor(item, result, selected) {
  return [
    'PAPEL DE TRABAJO · SIMULACIÓN EDUCATIVA · 17/12/2026',
    item.role, item.title, SITE_URL + urlFor(item.id),
    'Responsable y fecha de ejecución: ____________________',
    '', 'Alcance y regla didáctica', item.context, item.rule,
    '', 'Base ficticia', csvFor(item), '', 'Fórmula en fila 2', item.formula,
    '', 'Mi selección: ' + (selected.join(', ') || 'Ninguna'),
    'Control de cálculo por fila',
    ...result.map(r => [r.id, r.note, r.flag ? 'Revisar' : 'Fuera de la regla'].join(' | ')),
    '', item.answer, '', 'Procedimientos sugeridos', item.evidence,
    '', 'Fuente y fecha de extracción: ____', 'Soporte y referencia de folio: ____',
    'Criterio aplicable verificado: ____', 'Explicación de la entidad y contraste: ____',
    'Diferencias con la respuesta de IA, herramienta y versión: ____',
    'Conclusión del equipo y revisión: ____',
    '', 'Una alerta de este ejercicio no prueba una irregularidad ni determina responsabilidad.',
  ].join('\r\n')
}

function Practice({ item, attempt, onChange, next }) {
  const { selected = [], checked = false } = attempt
  const result = item.calculate(item.rows)
  const mistakes = result.filter(r => r.flag !== selected.includes(r.id))
  const prompt = promptFor(item)
  const toggle = id => onChange({
    selected: selected.includes(id) ? selected.filter(value => value !== id) : [...selected, id],
  })
  return (
    <article className="audit-sheet">
      <div className="audit-intro">
        <p className="audit-label">{item.role}</p>
        <h2>{item.title}</h2>
        <p>{item.context}</p>
      </div>
      <div className="audit-work">
        <section>
          <h3>1. Selecciona los registros</h3>
          <p>{item.rule}</p>
          <div className="audit-scroll" role="region" aria-label="Tabla de datos ficticios" tabIndex={0}>
            <table className={item.columns.length > 3 || checked ? 'audit-wide' : undefined}>
              <thead><tr>
                {item.columns.map(c => <th scope="col" key={c}>{c}</th>)}
                {checked && <th scope="col">Control</th>}
              </tr></thead>
              <tbody>
                {item.rows.map(([id, ...cells], i) => (
                  <tr key={id} className={selected.includes(id) ? 'marked' : ''}>
                    <th scope="row">
                      <label>
                        <input type="checkbox" checked={selected.includes(id)} onChange={() => toggle(id)} />
                        {id}
                      </label>
                    </th>
                    {cells.map((v, j) => <td key={j} data-title={item.columns[j + 1]}>{v.toLocaleString('es-CO')}</td>)}
                    {checked && <td data-title="Control">{result[i].note}</td>}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex flex-wrap gap-x-5 gap-y-1 items-center">
            <button className="action-primary" onClick={() => onChange({ selected, checked: true, solved: !mistakes.length })}>
              <Check size={17} />Comprobar selección
            </button>
            <button className="action-text" onClick={() => onChange({})}><RotateCcw size={15} />Reiniciar</button>
          </div>
          <div aria-live="polite">
            {checked && (
              <div className="audit-answer">
                <h4>{mistakes.length ? 'Revisa tu selección' : 'Selección correcta'}</h4>
                {mistakes.map(r => <p key={r.id}>{r.id} · {r.flag ? 'Falta marcar' : 'Quita la marca'} · {r.note}</p>)}
                <p>{item.answer}</p>
                <h4>Antes de concluir</h4>
                <p>{item.evidence}</p>
                <DownloadFile name={'papel-de-trabajo-' + item.id + '.txt'} content={recordFor(item, result, selected)}>
                  Descargar papel de trabajo
                </DownloadFile>
                {next && <Link className="action-text flex" to={urlFor(next.id)} onClick={() => document.getElementById('ejercicios').scrollIntoView()}>
                  Siguiente ejercicio · {next.label} <ArrowRight size={15} />
                </Link>}
              </div>
            )}
          </div>
        </section>
        <aside>
          <h3>2. Repite el cálculo en Excel</h3>
          <DownloadFile name={'auditoria-' + item.id + '.csv'} content={csvFor(item)}>Descargar CSV</DownloadFile>
          <p>Importa el archivo en UTF-8 con punto y coma como separador. En Excel en español pega la fórmula en <b>{String.fromCharCode(65 + item.columns.length)}2</b> y arrástrala hasta la fila {item.rows.length + 1}.</p>
          <code>{item.formula}</code>
          <p>{item.instruction}</p>
          <details><summary>Prueba un cambio en el CSV</summary><p>{item.challenge}</p></details>
          <h3>3. Contrasta con una IA</h3>
          <p>El prompt incluye los datos ficticios. Comprueba cada fila contra Excel y documenta las diferencias.</p>
          <details><summary>Leer el prompt con datos</summary><pre>{prompt}</pre></details>
          <CopyButton text={prompt} label="Copiar prompt y datos" />
          <ShareLink url={SITE_URL + urlFor(item.id)} label="Compartir ejercicio" />
        </aside>
      </div>
    </article>
  )
}

function FieldGuide() {
  return (
    <section className="audit-guide">
      <h2>Del ejercicio al expediente</h2>
      <details>
        <summary>Repite la prueba de contratación con SECOP II</summary>
        <ol>
          <li>Abre <a href="https://www.datos.gov.co/Estad-sticas-Nacionales/SECOP-II-Contratos-Electr-nicos/jbjy-vk9h">Contratos electrónicos de SECOP II</a>. Elige una entidad por NIT y filtra la fecha de firma del 1 de enero al 31 de marzo de 2026. Delimita una categoría comparable y documenta los estados incluidos.</li>
          <li>Exporta el resultado. Conserva la fecha de descarga, el enlace, los filtros y el número de filas. Separa valores ausentes o inconsistentes. Investiga los ID de contrato repetidos antes de sumarlos.</li>
          <li>En una copia local arma tres columnas con el ID del contrato, un código estable por proveedor y el valor del contrato en COP. Conserva la correspondencia de identificadores en la entidad. No uses el valor pagado como valor contratado.</li>
          <li>Adapta la última fila de los rangos de la fórmula del primer ejercicio. Verifica que la suma por proveedor coincida con el total y que las cuotas únicas sumen 100 % antes de redondear. Si el total es cero, detén el cálculo.</li>
          <li>Vuelve al expediente del contrato y contrasta con los documentos del proceso. Anota las limitaciones de cobertura. El resultado depende de los filtros y la fecha de extracción.</li>
        </ol>
      </details>
      <details>
        <summary>¿Qué revisa cada entidad en Colombia?</summary>
        <p><b>Contraloría General de la República y contralorías territoriales.</b> Vigilan la gestión fiscal. En los territorios con contraloría, la vigilancia concurre con la General. Identifica el sujeto, los recursos y la competencia antes de definir el alcance.</p>
        <p><b>Auditoría General de la República.</b> Vigila la gestión fiscal de la Contraloría General y de las contralorías territoriales. Consulta los <a href="https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=100251">artículos 267, 272 y 274 de la Constitución reformados por el Acto Legislativo 04 de 2019</a>.</p>
        <p><b>Oficina de control interno.</b> Evalúa los controles de su propia entidad y recomienda mejoras. Consulta la <a href="https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=300">Ley 87 de 1993, artículos 9 y 12</a>.</p>
      </details>
      <details>
        <summary>Documenta una alerta sin anticipar un hallazgo</summary>
        <p>Separa el hecho comprobado del criterio aplicable, las hipótesis de causa y el posible efecto. Registra el soporte exacto, la respuesta de la entidad y cómo la evaluaste. Si falta evidencia, deja la pregunta abierta.</p>
        <p>En una auditoría real aplica la metodología vigente de tu entidad. Como referencia, revisa la <a href="https://www.contraloria.gov.co/web/unidad-apoyo-tecnico-sinacof/guia-de-auditoria-territorial">Guía de Auditoría Territorial y sus papeles de trabajo</a>. Los umbrales de este taller son didácticos y carecen de valor normativo.</p>
        <p>Para explorar herramientas consulta <Link to="/herramienta/mindbridge">MindBridge</Link> para priorizar movimientos y <Link to="/herramienta/notebooklm">Gemini Notebook</Link> para contrastar documentos autorizados. Confirma cada referencia en el original.</p>
      </details>
    </section>
  )
}

export default function Auditoria() {
  const [params] = useSearchParams()
  const [work, setWork] = useState({})
  const item = cases.find(c => c.id === params.get('caso')) || cases[0]
  const completed = cases.filter(c => work[c.id]?.solved).length
  return (
    <div className="audit-page">
      <header>
        <Link to="/sector-publico" className="action-text"><ArrowLeft size={16} /> Sector Público</Link>
        <span className="audit-label">Colombia · 17 dic 2026</span>
      </header>
      <h1>Auditoría pública con IA</h1>
      <p className="audit-lead">Decide qué registros revisar y qué evidencia pedir. Los cuatro ejercicios se resuelven aquí, sin cuenta y con datos ficticios.</p>
      <div id="ejercicios" className="flex justify-between items-center gap-3 flex-wrap">
        <span className="audit-label">Cuaderno de práctica</span>
        <span className="text-sm" role="status">{completed} de {cases.length} resueltos en esta visita</span>
      </div>
      <nav aria-label="Ejercicios de auditoría">
        {cases.map((c, i) => {
          const Icon = work[c.id]?.solved ? Check : icons[c.id]
          return <Link key={c.id} to={urlFor(c.id)} aria-current={item === c ? 'page' : undefined}>
            <Icon size={18} aria-hidden="true" /><span>0{i + 1}</span>{c.label}
          </Link>
        })}
      </nav>
      <Practice key={item.id} item={item} attempt={work[item.id] || {}} next={cases[cases.indexOf(item) + 1]}
        onChange={attempt => setWork(prev => ({ ...prev, [item.id]: attempt }))} />
      <div className="audit-notice">
        <ShieldCheck size={22} />
        <p>Una alerta es una pregunta de auditoría. Por sí sola no demuestra fraude, detrimento ni responsabilidad fiscal. Usa los ejemplos ficticios y mantén datos personales, expedientes reservados y credenciales fuera de asistentes externos.</p>
      </div>
      <FieldGuide />
    </div>
  )
}
