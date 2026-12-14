/**
 * Original Raein drawings on a 48-unit artboard. The slanted terminals and
 * detached lozenges repeat the cut of the brand mark. Path coordinates are
 * shared by the interface and the large journal impression.
 */
type Drawing = { body: string; accent?: string };

export const symbolPaths = {
  reflection: {
    body: 'M6 37V24C6 13 13 6 24 6H35L30 11H25C16 11 11 17 11 25V32L6 37ZM14 38V26C14 18 18 14 26 14H35L30 19H27C22 19 19 22 19 27V33L14 38ZM22 40V29C22 24 25 22 29 22H34L29 27Q27 27 27 30V35L22 40Z',
    accent: 'M37 29L42 34L37 39L32 34Z',
  },
  milestone: {
    body: 'M6 39V15L15 6H34L29 12H18L12 18V33ZM15 39C23 38 28 33 30 27L37 20V27C35 37 25 43 15 39Z',
    accent: 'M35 9L40 14L35 19L30 14Z',
  },
  mentorship: {
    body: 'M5 34C9 33 11 29 13 25C16 18 22 16 28 17L24 22C20 22 18 24 16 29C13 36 9 39 4 39ZM15 39C23 38 27 31 29 24C31 18 35 14 42 13L38 20C35 22 34 26 32 30C28 38 22 42 15 39Z',
    accent: 'M16 12L20 16L16 20L12 16ZM35 3L40 8L35 13L30 8Z',
  },
  relationship: {
    body: 'M5 17C10 10 18 10 24 17L34 28Q37 31 42 26C39 36 32 38 26 31L17 21C13 16 10 15 5 19ZM43 16C39 9 32 8 26 14L24 16L28 21L31 18Q37 12 43 19ZM23 33L20 30L15 34Q8 39 4 31C4 40 11 44 19 38Z',
    accent: 'M16 23L20 27L16 31L12 27Z',
  },
  growth: {
    body: 'M4 35L10 28C17 28 20 24 23 18L29 12C29 20 25 28 20 31C16 34 11 35 4 35ZM11 41L18 35C25 35 29 30 31 25L38 17C38 26 34 33 28 37C23 40 18 41 11 41Z',
    accent: 'M36 5L41 10L36 15L31 10Z',
  },
  journal: {
    body: 'M5 8C14 8 22 12 25 19L25 25C20 19 13 15 5 15ZM5 18C13 18 21 22 25 29V36C20 29 13 25 5 25ZM5 28C13 28 20 32 25 39C21 37 16 35 10 35H5ZM28 19L42 7V14L28 26ZM28 29L42 17V24L28 36Z',
    accent: 'M37 29L42 34L37 39L32 34Z',
  },
  forward: {
    body: 'M4 27C14 28 23 24 30 19L20 12L26 10L44 20L28 36L24 33L32 24C23 30 13 33 4 32Z',
  },
  check: {
    body: 'M5 24L10 19L19 27C23 22 31 15 42 9L40 16C32 22 25 29 19 38Z',
  },
  message: {
    body: 'M6 10H42V32L34 39H6ZM11 15L23 24L35 15ZM11 20V34H31L37 29V20L23 30Z',
  },
  language: {
    body: 'M5 8H29L24 13H10V24L5 29ZM14 18H20L16 23H11ZM23 19H43V34H37L35 39L31 34H22ZM27 24V29H38V24Z',
  },
  menu: {
    body: 'M6 10H43L38 15H6ZM6 22H37L32 27H6ZM6 34H31L26 39H6Z',
  },
  expand: {
    body: 'M6 16L11 12L24 24L37 12L42 15L24 35Z',
  },
  down: {
    body: 'M23 4L29 8C27 16 26 23 27 30L34 22L39 26L25 43L10 28L14 23L21 30C19 22 20 12 23 4Z',
  },
} as const satisfies Record<string, Drawing>;

export type SymbolName = keyof typeof symbolPaths;
export function drawingFor(name: SymbolName): Drawing { return symbolPaths[name]; }
