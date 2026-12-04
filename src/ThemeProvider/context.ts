import { createContext, useContext } from 'react';

export type Mode = 'dark' | 'light';
export const ThemeContext = createContext<Mode | null>(null);

export function useRigTheme(): Mode {
  const mode = useContext(ThemeContext);
  if (mode === null) throw new Error('Wrap RIG UI components in <ThemeProvider>.');
  return mode;
}
