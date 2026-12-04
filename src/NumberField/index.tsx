import { useRigTheme } from '../ThemeProvider/context.js';
import './style.css';
import { InputField, type InputProps } from '../internal/field.js';

export function NumberField(props: InputProps) {
  useRigTheme();
  return <InputField {...props} fieldClass="rig-number-field" type="number" />;
}
