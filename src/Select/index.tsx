import { rootClass } from '../internal/className.js';
import { useRigTheme } from '../ThemeProvider/context.js';
import './style.css';
import type { ChoiceProps } from '../internal/choice.js';

export type SelectProps = ChoiceProps;
export function Select({ className, label, options, value, onChange, optionLabel }: SelectProps) {
  useRigTheme();
  return <select className={rootClass('rig-select', className)} aria-label={label} value={value} onChange={e => onChange(e.target.value)}>{options.map(option => <option key={option} value={option}>{optionLabel?.(option) ?? option}</option>)}</select>;
}
