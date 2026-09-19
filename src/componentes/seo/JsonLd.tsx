import React from 'react';

/**
 * Renderiza uno o varios objetos JSON-LD en un <script type="application/ld+json">.
 * Server component puro (sin 'use client'): el JSON va en el HTML estático,
 * indexable por Google sin ejecutar JS.
 */
interface JsonLdProps {
  /** Un objeto schema.org o un arreglo de objetos (se serializa como @graph implícito vía array). */
  data: Record<string, unknown> | Record<string, unknown>[];
  id?: string;
}

// U+2028 y U+2029: válidos en JSON, pero terminan líneas en JavaScript.
const SEP_LINEA = String.fromCharCode(0x2028);
const SEP_PARRAFO = String.fromCharCode(0x2029);

/**
 * JSON.stringify no escapa lo que el HTML interpreta: un texto con
 * `</script>` cerraría la etiqueta y lo que siga se ejecutaría como código.
 * Parte de los datos viene de Supabase (agenda, blog), así que se escapa
 * siempre. Las secuencias \uXXXX siguen siendo JSON válido para Google.
 */
function serializar(data: JsonLdProps['data']): string {
  return JSON.stringify(data)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026')
    .replaceAll(SEP_LINEA, '\\u2028')
    .replaceAll(SEP_PARRAFO, '\\u2029');
}

const JsonLd: React.FC<JsonLdProps> = ({ data, id }) => (
  <script
    id={id}
    type="application/ld+json"
    dangerouslySetInnerHTML={{ __html: serializar(data) }}
  />
);

export default JsonLd;
