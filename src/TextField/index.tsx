import { useRigTheme } from '../ThemeProvider/context.js';
import './style.css';
import { InputField, type InputProps } from '../internal/field.js';

export function TextField(props: InputProps) {
  useRigTheme();
  return <InputField {...props} fieldClass="rig-text-field" type="text" />;
}
