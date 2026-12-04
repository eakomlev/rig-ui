import { rootClass } from '../internal/className.js';
import type { ReactNode } from 'react';
import { ThemeContext, type Mode } from './context.js';
import { themeStyle, type RigTheme } from './theme.js';
import './style.css';

export { useRigTheme, type Mode } from './context.js';
export type { RigTheme, ThemeColors } from './theme.js';

export type ThemeProviderProps = { className?: string; mode?: Mode; theme?: RigTheme; children: ReactNode };
export function ThemeProvider({ className, mode = 'dark', theme, children }: ThemeProviderProps) {
  return <ThemeContext.Provider value={mode}><div className={rootClass('rig', className)} data-theme={mode} style={themeStyle(theme, mode)}>{children}</div></ThemeContext.Provider>;
}
