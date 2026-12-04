import { rootClass } from '../internal/className.js';
import { useRigTheme } from '../ThemeProvider/context.js';
import './style.css';
export type LinearProgressProps = { className?: string; label: string; value?: number; max?: number };
export function LinearProgress({ className, label, value, max = 100 }: LinearProgressProps) {
  useRigTheme();
  return <label className={rootClass('rig-progress', className)}>
    <span>{label}</span>
    <progress value={value} max={max} />
  </label>;
}
