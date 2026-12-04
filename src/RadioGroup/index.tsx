import { rootClass } from '../internal/className.js';
import { useRigTheme } from '../ThemeProvider/context.js';
import './style.css';
import { useId } from 'react';
export type RadioOption = { value: string; label: string; disabled?: boolean };
export type RadioGroupProps = {
  className?: string;
  label: string; name?: string; value?: string; defaultValue?: string;
  options: readonly RadioOption[];
  required?: boolean; disabled?: boolean; onChange?: (value: string) => void;
};

export function RadioGroup({ className, label, name, options, value, defaultValue, onChange, disabled, required }: RadioGroupProps) {
  useRigTheme();
  const groupId = useId();
  return <fieldset className={rootClass('rig-radio-group', className)} disabled={disabled}>
    <legend>{label}</legend>
    {options.map(option => <label key={option.value} className="rig-radio-option">
      <input type="radio" name={name ?? groupId} value={option.value}
        checked={value === undefined ? undefined : value === option.value}
        defaultChecked={value === undefined ? defaultValue === option.value : undefined}
        required={required} disabled={option.disabled} onChange={()=>onChange?.(option.value)} />
      {option.label}
    </label>)}
  </fieldset>;
}
