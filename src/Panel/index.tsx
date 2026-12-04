import { rootClass } from '../internal/className.js';
import { useRigTheme } from '../ThemeProvider/context.js';
import './style.css';
import type { ReactNode } from 'react';

export function Panel({ className, title, action, children }: { className?: string; title: string; action?: ReactNode; children: ReactNode }) {
  useRigTheme();
  return <section className={rootClass('rig-panel', className)}><header><h2>{title}</h2>{action}</header>{children}</section>;
}
