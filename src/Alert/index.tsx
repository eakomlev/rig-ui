import { rootClass } from '../internal/className.js';
import { useRigTheme } from '../ThemeProvider/context.js';
import './style.css';
import type { ReactNode } from 'react';

export type AlertProps = {
  className?: string; title: string; children?: ReactNode; action?: ReactNode;
  severity?: 'info' | 'success' | 'warning' | 'error';
};
export function Alert({ className, title, children, action, severity = 'info' }: AlertProps) {
  useRigTheme();
  return <div className={rootClass('rig-alert', className)} data-severity={severity}>
    <div role={severity === 'error' ? 'alert' : 'status'}>
      <strong>{title}</strong>{children && <div>{children}</div>}
    </div>{action}
  </div>;
}
