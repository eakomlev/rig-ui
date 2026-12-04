import { rootClass } from '../internal/className.js';
import { useRigTheme } from '../ThemeProvider/context.js';
import './style.css';
import { useId, useRef, useEffect } from 'react';
import type { ReactNode } from 'react';

export type DialogProps = { className?: string; open: boolean; title: string; children: ReactNode; onClose: () => void };
export function Dialog({ className, open, title, children, onClose }: DialogProps) {
  useRigTheme();
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  useEffect(() => { const dialog = ref.current!; if(open && !dialog.open) dialog.showModal(); else if(!open && dialog.open) dialog.close(); }, [open]);
  return <dialog ref={ref} className={rootClass('rig-dialog', className)} aria-labelledby={titleId} onCancel={e => { e.preventDefault(); onClose(); }}><h2 id={titleId}>{title}</h2>{children}</dialog>;
}
