#!/usr/bin/env python3
"""Aplica datos-legales.json a las páginas legales.

Cada dato vive en el HTML como <span class="legal" data-legal="clave">valor</span>
(o un enlace mailto para los correos). Este script reescribe ese contenido desde el JSON.
La primera vez también convierte los marcadores antiguos <mark class="dato">[[DATO: etiqueta]]</mark>.
Con --revisar solo informa qué datos faltan y termina con error si queda alguno.
"""
import html
import json
import pathlib
import re
import sys

RAIZ = pathlib.Path(__file__).resolve().parent.parent
DATOS = json.loads((RAIZ / 'datos-legales.json').read_text(encoding='utf-8'))
CLAVES = {k: v for k, v in DATOS.items() if not k.startswith('_')}
POR_ETIQUETA = {v['etiqueta']: k for k, v in CLAVES.items()}


def pieza(clave):
    d = CLAVES[clave]
    if d.get('valor') in (None, ''):
        return f'<mark class="dato legal" data-legal="{clave}">[[DATO: {html.escape(d["etiqueta"])}]]</mark>'
    valor = html.escape(d['valor'])
    if d.get('correo'):
        return f'<a class="legal" data-legal="{clave}" href="mailto:{valor}">{valor}</a>'
    return f'<span class="legal" data-legal="{clave}">{valor}</span>'


ANTIGUO = re.compile(r'<mark class="dato">\[\[DATO: ([^\]]+)\]\]</mark>')
ACTUAL = re.compile(r'<(span|a|mark) class="(?:dato )?legal" data-legal="([a-z_]+)"[^>]*>.*?</\1>', re.S)


def aplicar(texto, archivo):
    def antiguo(m):
        clave = POR_ETIQUETA.get(m.group(1))
        if not clave:
            sys.exit(f'{archivo}: marcador sin clave en datos-legales.json: {m.group(1)}')
        return pieza(clave)

    texto = ANTIGUO.sub(antiguo, texto)

    def actual(m):
        if m.group(2) not in CLAVES:
            sys.exit(f'{archivo}: clave desconocida {m.group(2)}')
        return pieza(m.group(2))

    return ACTUAL.sub(actual, texto)


def main():
    revisar = '--revisar' in sys.argv
    faltan = sorted(k for k, v in CLAVES.items() if v.get('valor') in (None, ''))
    cambiados = 0
    for archivo in sorted(RAIZ.glob('**/*.html')):
        partes = archivo.relative_to(RAIZ).parts
        if '.worktrees' in partes or 'graphify-out' in partes:
            continue
        viejo = archivo.read_text(encoding='utf-8')
        nuevo = aplicar(viejo, archivo.relative_to(RAIZ))
        if nuevo != viejo and not revisar:
            archivo.write_text(nuevo, encoding='utf-8')
            cambiados += 1
    if not revisar:
        print(f'Páginas actualizadas: {cambiados}')
    if faltan:
        print('Datos pendientes: ' + ', '.join(f'{k} ({CLAVES[k]["etiqueta"]})' for k in faltan))
        if revisar:
            sys.exit(1)
    else:
        print('Todos los datos legales están completos.')


if __name__ == '__main__':
    main()
