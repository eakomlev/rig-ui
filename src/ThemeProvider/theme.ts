import type { CSSProperties } from 'react';
import type { Mode } from './context.js';

export type ThemeColors = Partial<Record<
  'bg' | 'panel' | 'raised' | 'line' | 'grid' | 'text' | 'muted' |
  'accent' | 'ok' | 'warn' | 'danger' | 'backdrop', string
>>;

export interface RigTheme {
  /** Base text size in CSS pixels. Defaults to 14. */
  fontSize?: number;
  fontFamily?: string;
  /** Optional separate family for readings, units and technical labels. */
  monoFontFamily?: string;
  colors?: Partial<Record<Mode, ThemeColors>>;
}

export function themeStyle(theme: RigTheme | undefined, mode: Mode): CSSProperties | undefined {
  if (!theme) return;
  const variables: Record<string, string | number | undefined> = {};
  if (theme.fontSize !== undefined && Number.isFinite(theme.fontSize) && theme.fontSize > 0) {
    variables['--rig-font-scale'] = theme.fontSize / 14;
  }
  variables['--rig-font-family'] = theme.fontFamily;
  variables['--rig-mono-family'] = theme.monoFontFamily ?? theme.fontFamily;
  for (const [token, color] of Object.entries(theme.colors?.[mode] ?? {})) {
    variables['--rig-' + token] = color;
  }
  return variables as CSSProperties;
}
