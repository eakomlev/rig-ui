import { rootClass } from '../internal/className.js';
import { useRigTheme } from '../ThemeProvider/context.js';
import './style.css';
import type { ReactNode } from 'react';
export type Tone = 'ok' | 'warn' | 'info' | 'idle';

export type StatusProps = { className?: string; tone?: Tone; children: ReactNode };
export function Status({ className, tone = 'ok', children }: StatusProps) {
  useRigTheme();
  return <span className={rootClass('rig-status', className)} data-tone={tone}><i aria-hidden="true" />{children}</span>;
}
