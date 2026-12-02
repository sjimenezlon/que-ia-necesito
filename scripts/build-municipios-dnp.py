"""Construye public/datos/municipios-colombia-dnp.csv a partir del Excel oficial
«Resultados Tipologías 2026» del DNP (hoja Municipios). No inventa ni imputa cifras:
los vacíos del origen («N.D.», «Sin Información») quedan como celda vacía.

Uso: python3 scripts/build-municipios-dnp.py ruta/al/01_ResultadosTipologias2026.xlsx
Origen: https://colaboracion.dnp.gov.co/CDT/Desarrollo%20Territorial/2026_Descentral%C3%ADzacion/01_ResultadosTipologias2026.xlsx
"""
import csv, sys, re
import openpyxl

MINUS = {'de', 'del', 'la', 'las', 'los', 'y', 'el', 'e'}

def nombre(texto):
    partes = re.split(r'(\s+|-|\()', texto.strip().lower())
    out = []
    for i, p in enumerate(partes):
        if p in MINUS and i > 0:
            out.append(p)
        elif p in ('d.c.', 'd.c'):
            out.append('D.C.')
        else:
            out.append(p[:1].upper() + p[1:])
    # El origen escribe «BOGOTÁ. D.C.» y «ARCHIPIÉLAGO DE SAN ANDRÉS. PROVIDENCIA…» con punto.
    return ''.join(out).replace('Bogotá. D.C.', 'Bogotá, D.C.').replace('San Andrés. ', 'San Andrés, ')

def num(v, dec=1):
    if not isinstance(v, (int, float)):
        return ''
    r = round(v, dec)
    return str(int(r)) if dec == 0 or r == int(r) else str(r)

def sino(v):
    return 'Si' if v == 1 else 'No'

def texto(v):
    return '' if v in (None, 'N.D.', 'Sin Información') else str(v)

wb = openpyxl.load_workbook(sys.argv[1], read_only=True, data_only=True)
filas = list(wb['Municipios'].iter_rows(values_only=True))
h = {c: i for i, c in enumerate(filas[1])}
cols = ['codigo_dane', 'departamento', 'municipio', 'pdet', 'ruralidad',
        'categoria_ley617', 'poblacion_2024', 'pobreza_multidimensional_2018',
        'desempeno_municipal_2024', 'mdm_educacion', 'desempeno_fiscal_2024',
        'ingresos_totales_2024_millones',
        'ingresos_tributarios_2024_millones', 'riesgo_agua_2024']
salida = []
for r in filas[2:]:
    g = lambda k: r[h[k]]
    salida.append([
        g('CodDANE_txt'), nombre(g('Departamento')), nombre(g('Municipio')),
        sino(g('PDET')), texto(g('Cat_Ruralidad 2024')),
        texto(g('Cat 617_2025')), num(g('Poblacion_2024'), 0), num(g('IPM_2018')),
        num(g('MDM_2024')), num(g('MDM2024_educacion')), num(g('IDF_2024')),
        num(g('IngresosTot_2024'), 0), num(g('IngresosTrib_2024'), 0),
        texto(g('IRCA_2024C')),
    ])
salida.sort(key=lambda x: x[0])
with open('public/datos/municipios-colombia-dnp.csv', 'w', newline='', encoding='utf-8-sig') as f:
    w = csv.writer(f, lineterminator='\n')
    w.writerow(cols)
    w.writerows(salida)
print(len(salida), 'municipios')
