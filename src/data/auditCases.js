// Las filas alimentan la tabla, los cálculos, el CSV y el prompt.
export const cases = [
  {
    id: 'contratos',
    label: 'Contratación',
    role: 'Contraloría territorial · Planeación de la auditoría',
    title: '¿Quién concentra el valor contratado?',
    context: 'Una alcaldía compró insumos escolares en un trimestre. Todos los contratos de la tabla corresponden al mismo rubro y están vigentes.',
    rule: 'Marca todos los contratos de cada proveedor que reúna más del 50 % del valor total contratado.',
    columns: ['Contrato', 'Proveedor', 'Valor COP'],
    rows: [
      ['C01', 'Norte', 24000000],
      ['C02', 'Sur', 15000000],
      ['C03', 'Centro', 25000000],
      ['C04', 'Norte', 20000000],
      ['C05', 'Norte', 16000000],
    ],
    calculate(rows) {
      const total = rows.reduce((sum, row) => sum + row[2], 0)
      return rows.map(([id, provider]) => {
        const subtotal = rows.reduce((sum, row) => row[1] === provider ? sum + row[2] : sum, 0)
        return { id, flag: subtotal * 2 > total, note: provider + ' · ' + (subtotal * 100 / total).toLocaleString('es-CO') + ' %' }
      })
    },
    formula: '=SUMAR.SI($B$2:$B$6;B2;$C$2:$C$6)/SUMA($C$2:$C$6)',
    instruction: 'Usa formato de porcentaje. Filtra los valores mayores al 50 %. Cada fila del mismo proveedor repite su cuota, así que evita sumarlas.',
    answer: 'Norte suma $60.000.000 de $100.000.000, un 60 %. Sur representa el 15 % y Centro el 25 %. Contar contratos sin sumar valores puede dar otra respuesta en otros periodos.',
    evidence: 'Contrasta estudios de mercado, ofertas recibidas, modalidades y actas de evaluación. Una oferta local limitada también puede explicar la concentración.',
    challenge: 'Cambia C03 a $45.000.000. Norte queda justo en 50 % y ninguna fila supera el umbral.',
  },
  {
    id: 'pagos',
    label: 'Pagos',
    role: 'Control interno · Tesorería',
    title: '¿Se pagó dos veces la misma factura?',
    context: 'Tesorería entregó un registro de órdenes. Hay facturas con el mismo número en proveedores distintos y una orden anulada.',
    rule: 'Marca todas las órdenes pagadas que coincidan con otra pagada en proveedor, factura y valor. Incluye la primera del grupo.',
    columns: ['Orden', 'Proveedor', 'Factura', 'Valor COP', 'Estado'],
    rows: [
      ['P01', 'Río', 'F82', 4200000, 'Pagada'],
      ['P02', 'Valle', 'F82', 4200000, 'Pagada'],
      ['P03', 'Río', 'F82', 4200000, 'Anulada'],
      ['P04', 'Lago', 'F15', 1950000, 'Pagada'],
      ['P05', 'Río', 'F82', 4200000, 'Pagada'],
      ['P06', 'Río', 'F83', 4200000, 'Pagada'],
    ],
    calculate(rows) {
      return rows.map(([id, vendor, invoice, value, status]) => {
        const count = rows.filter(r => r[1] === vendor && r[2] === invoice && r[3] === value && r[4] === 'Pagada').length
        return { id, flag: status === 'Pagada' && count > 1, note: status === 'Pagada' ? count + ' en el grupo' : 'Anulada' }
      })
    },
    formula: '=Y(E2="Pagada";CONTAR.SI.CONJUNTO($B$2:$B$7;B2;$C$2:$C$7;C2;$D$2:$D$7;D2;$E$2:$E$7;"Pagada")>1)',
    instruction: 'Filtra VERDADERO. Compara luego el proveedor y el estado de las otras órdenes con la misma factura.',
    answer: 'P01 y P05 suman $8.400.000. Si solo correspondía un pago, el valor adicional por aclarar sería $4.200.000. P02 pertenece a otro proveedor y P03 fue anulada.',
    evidence: 'Concilia órdenes, comprobantes de egreso, factura, notas crédito y extractos bancarios. Una reversión o una doble carga del archivo podrían explicar el par.',
    challenge: 'Cambia P05 a Anulada. Solo queda una orden pagada de Río para F82 y desaparece la alerta.',
  },
  {
    id: 'obras',
    label: 'Obras',
    role: 'Control fiscal · Seguimiento a obra pública',
    title: '¿En qué obras conviene revisar los anticipos?',
    context: 'El supervisor entrega los porcentajes acumulados de pagos sobre el valor vigente y de avance físico certificado al mismo corte. Los datos están en escala de 0 a 100.',
    rule: 'Marca las obras donde el porcentaje pagado menos el avance físico sea de 20 puntos porcentuales o más.',
    columns: ['Obra', 'Pagado (%)', 'Avance físico (%)'],
    rows: [
      ['O01', 75, 45],
      ['O02', 51, 55],
      ['O03', 60, 40],
      ['O04', 94, 75],
      ['O05', 100, 100],
    ],
    calculate(rows) {
      return rows.map(([id, paid, progress]) => ({ id, flag: paid - progress >= 20, note: (paid - progress) + ' pp' }))
    },
    formula: '=B2-C2',
    instruction: 'Conserva el resultado como número. Filtra valores mayores o iguales a 20. Importa el signo de la resta.',
    answer: 'O01 registra 30 puntos de diferencia y O03 llega exactamente a 20. O04 queda en 19. En O02 el avance físico supera el porcentaje pagado.',
    evidence: 'Revisa el anticipo pactado, su amortización, el cronograma y las actas de obra. Confirma fechas de corte y cantidades con interventoría antes de valorar la diferencia.',
    challenge: 'Sube el avance físico de O03 a 41. La brecha baja a 19 puntos y solo queda O01.',
  },
  {
    id: 'mejoramiento',
    label: 'Mejoramiento',
    role: 'Auditoría General · Simulación de seguimiento a una contraloría',
    title: '¿Qué acciones requieren seguimiento?',
    context: 'Una contraloría ficticia reporta su plan de mejoramiento al 17 de diciembre de 2026. El campo de soporte indica si el equipo verificó la evidencia.',
    rule: 'Marca las acciones con plazo anterior al 17 de diciembre que estén abiertas o sin soporte verificado. Excluye las que vencen el mismo día.',
    columns: ['Acción', 'Plazo', 'Estado', 'Soporte verificado'],
    rows: [
      ['M01', '2026-12-10', 'Abierta', 'No'],
      ['M02', '2026-12-14', 'Cerrada', 'Sí'],
      ['M03', '2026-12-16', 'Cerrada', 'No'],
      ['M04', '2026-12-17', 'Abierta', 'No'],
      ['M05', '2026-12-22', 'Abierta', 'No'],
    ],
    calculate(rows) {
      return rows.map(([id, date, state, proof]) => {
        const due = date < '2026-12-17'
        const flag = due && (state === 'Abierta' || proof === 'No')
        return { id, flag, note: !due ? 'En plazo' : state === 'Abierta' ? 'Abierta' : proof === 'No' ? 'Falta verificar' : 'Verificada' }
      })
    },
    formula: '=Y(B2<FECHA(2026;12;17);O(C2="Abierta";D2="No"))',
    instruction: 'Importa la columna B como fecha en orden año, mes y día. Filtra VERDADERO y separa los casos abiertos de los cierres pendientes de verificación.',
    answer: 'M01 sigue abierta tras el vencimiento. M03 figura cerrada sin evidencia verificada. M04 vence el día de corte, por lo que aún se excluye.',
    evidence: 'Pide el plan aprobado, los cambios de plazo autorizados y los soportes de ejecución. Comprueba también si la acción corrigió la causa del problema.',
    challenge: 'Cambia el corte de la fórmula al 18 de diciembre. Ahora M04 entra en la selección junto con M01 y M03.',
  },
]

export function csvFor(item) {
  return [item.columns, ...item.rows].map(row => row.join(';')).join('\r\n')
}

export function promptFor(item) {
  return [
    'Actúa como apoyo del equipo auditor. Trabaja solo con estos datos ficticios de Colombia.',
    item.context, item.rule, 'Esta regla es didáctica. No le atribuyas fuerza normativa.',
    'Devuelve una tabla con ID, cálculo reproducible, decisión y motivo para cada fila, incluidas las descartadas. Distingue hechos de hipótesis. Propón una explicación alternativa y dos soportes para contrastarla. No inventes normas, responsables, fraude ni daño fiscal.',
    '', csvFor(item),
  ].join('\n')
}
