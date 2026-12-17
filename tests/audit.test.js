import { test } from 'node:test'
import assert from 'node:assert/strict'
import { cases, csvFor, promptFor } from '../src/data/auditCases.js'

const expected = {
  contratos: ['C01', 'C04', 'C05'],
  pagos: ['P01', 'P05'],
  obras: ['O01', 'O03'],
  mejoramiento: ['M01', 'M03'],
}

function flags(item, rows) {
  return item.calculate(rows).filter(r => r.flag).map(r => r.id)
}

for (const item of cases) {
  test(item.id + ' · solución, exportación y prompt', () => {
    assert.deepEqual(flags(item, item.rows), expected[item.id])
    const csv = csvFor(item)
    const lines = csv.split('\r\n')
    assert.equal(lines.length, item.rows.length + 1)
    assert.ok(lines.every(line => line.split(';').length === item.columns.length))
    assert.ok(promptFor(item).includes(csv))
  })
}

test('Límites de selección y cambios propuestos en las prácticas', () => {
  const [contracts, payments, works, plans] = cases
  const rows = structuredClone(contracts.rows)
  rows[2][2] = 45000000
  assert.deepEqual(flags(contracts, rows), [])
  const orders = structuredClone(payments.rows)
  orders[4][4] = 'Anulada'
  assert.deepEqual(flags(payments, orders), [])
  const projects = structuredClone(works.rows)
  projects[2][2] = 41
  assert.deepEqual(flags(works, projects), ['O01'])
  assert.deepEqual(flags(plans, [['A', '2026-12-17', 'Abierta', 'No'], ['B', '2026-12-16', 'Cerrada', 'No']]), ['B'])
})
