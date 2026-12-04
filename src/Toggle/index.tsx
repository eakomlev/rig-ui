import { rootClass } from '../internal/className.js';
import { useRigTheme } from '../ThemeProvider/context.js';
import './style.css';


export type ToggleProps = { className?: string; label: string; checked: boolean; onChange: (value: boolean) => void };
export function Toggle({ className, label, checked, onChange }: ToggleProps) {
  useRigTheme();
  return <label className={rootClass('rig-toggle', className)}><input type="checkbox" role="switch" checked={checked} onChange={e => onChange(e.target.checked)} /><span aria-hidden="true" />{label}</label>;
}
