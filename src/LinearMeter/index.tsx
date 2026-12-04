import { rootClass } from '../internal/className.js';
import { useRigTheme } from '../ThemeProvider/context.js';
import './style.css';
export type LinearMeterProps = {
  className?: string; label: string; value: number; min?: number; max?: number; unit?: string;
  displayValue?: string;
};
export function LinearMeter({ className, label, value, min = 0, max = 100, unit, displayValue }: LinearMeterProps) {
  useRigTheme();
  const reading = displayValue ?? [value,unit].filter(part => part !== undefined).join(' ');
  return <div className={rootClass('rig-linear-meter', className)}>
    <div><span>{label}</span><b>{reading}</b></div>
    <meter aria-label={label} aria-valuetext={reading} min={min} max={max} value={value} />
  </div>;
}
