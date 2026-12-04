import { rootClass } from '../internal/className.js';
import { useRigTheme } from '../ThemeProvider/context.js';
import './style.css';


export function Slider({ className, label, value, min = 0, max = 100, step = 1, unit = '', displayValue, onChange }: { className?: string; label: string; value: number; min?: number; max?: number; step?: number; unit?: string; displayValue?: string; onChange: (value: number) => void }) {
  useRigTheme();
  return <label className={rootClass('rig-slider', className)}><span>{label}<output>{displayValue ?? value} {unit}</output></span><input type="range" aria-valuetext={displayValue && displayValue+' '+unit} min={min} max={max} step={step} value={value} onChange={e => onChange(e.target.valueAsNumber)} /></label>;
}
