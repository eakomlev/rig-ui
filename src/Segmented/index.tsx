import { rootClass } from '../internal/className.js';
import { useRigTheme } from '../ThemeProvider/context.js';
import './style.css';
import type { ChoiceProps } from '../internal/choice.js';

export type SegmentedProps = ChoiceProps;
export function Segmented({ className, label, options, value, onChange, optionLabel }: SegmentedProps) {
  useRigTheme();
  return <div role="group" aria-label={label} className={rootClass('rig-segment', className)}>{options.map(option => <button type="button" key={option} aria-pressed={option === value} onClick={() => onChange(option)}>{optionLabel?.(option) ?? option}</button>)}</div>;
}
