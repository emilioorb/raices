/* Política de seguridad de Raíces: una sola fuente para la cabecera del hosting, la <meta> de respaldo y el preview.
   RNF-04: nada del registro sale por la red, así que todo es 'self'. El enlace a wa.me (RF-10) es una navegación, no una conexión. */

const DIRECTIVAS_DE_CONTENIDO: readonly (readonly [string, string])[] = [
  ['default-src', "'self'"],
  ['script-src', "'self'"],
  ['style-src', "'self'"],
  ['img-src', "'self' data: blob:"],
  ['font-src', "'self'"],
  ['media-src', "'self'"],
  ['connect-src', "'self'"],
  ['worker-src', "'self'"],
  ['manifest-src', "'self'"],
  ['object-src', "'none'"],
  ['base-uri', "'none'"],
  ['form-action', "'none'"],
];

/* Solo valen como cabecera: en una <meta> el navegador las ignora. */
const DIRECTIVAS_SOLO_DE_CABECERA: readonly (readonly [string, string])[] = [['frame-ancestors', "'none'"]];

function unir(directivas: readonly (readonly [string, string])[]): string {
  return directivas.map(([nombre, valor]) => `${nombre} ${valor}`).join('; ');
}

export const CSP_EN_META = unir(DIRECTIVAS_DE_CONTENIDO);

export const CSP = `${unir([...DIRECTIVAS_DE_CONTENIDO, ...DIRECTIVAS_SOLO_DE_CABECERA])}; upgrade-insecure-requests`;

/* fullscreen y window-management quedan para la propia app: RF-02 y el modo de dos pantallas (DESIGN.md). */
export const CABECERAS: Readonly<Record<string, string>> = {
  'Content-Security-Policy': CSP,
  'Strict-Transport-Security': 'max-age=31536000; includeSubDomains',
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'no-referrer',
  'Cross-Origin-Opener-Policy': 'same-origin',
  'Permissions-Policy':
    'fullscreen=(self), window-management=(self), camera=(), microphone=(), geolocation=(), payment=(), usb=()',
};

/** Formato `_headers` de Netlify y Cloudflare Pages. Otro hosting traduce este mismo objeto. */
export function archivoDeCabeceras(): string {
  const lineas = Object.entries(CABECERAS).map(([nombre, valor]) => `  ${nombre}: ${valor}`);
  return ['/*', ...lineas, ''].join('\n');
}
