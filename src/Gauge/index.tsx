import { rootClass } from '../internal/className.js';
import { useRigTheme } from '../ThemeProvider/context.js';
import './style.css';


export type GaugeProps = { className?: string; value: number; max: number; label: string; unit: string; displayValue?: string };
export function Gauge({ className, value, max, label, unit, displayValue }: GaugeProps) {
  useRigTheme();
  const ratio = max > 0 ? Math.min(1, Math.max(0, value/max)) : 0;
  return <figure className={rootClass('rig-gauge', className)}><svg viewBox="0 0 120 65" aria-hidden="true"><path d="M8 58 A52 52 0 0 1 112 58" pathLength="100" /><path d="M8 58 A52 52 0 0 1 112 58" pathLength="100" strokeDasharray={ratio*100+' 100'} /></svg><figcaption>{label} <b>{displayValue ?? value} {unit}</b></figcaption></figure>;
}
