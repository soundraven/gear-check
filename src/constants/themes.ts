export const BRAND_THEMES = {
  Honda: {
    '--brand-50': '#fff0f0',
    '--brand-100': '#ffdddd',
    '--brand-200': '#ffc1c1',
    '--brand-300': '#ff9595',
    '--brand-400': '#ff5959',
    '--brand-500': '#ff2626',
    '--brand-600': '#fc0606',
    '--brand-700': '#cc0000',
    '--brand-800': '#af0505',
    '--brand-900': '#900c0c',
    '--brand-950': '#500000',
  },
} as const;

export type BrandType = keyof typeof BRAND_THEMES;
