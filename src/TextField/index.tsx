import { useRigTheme } from '../ThemeProvider/context.js';
import './style.css';
import { InputField, type InputProps } from '../internal/field.js';

export type TextFieldProps = InputProps;
export function TextField(props: TextFieldProps) {
  useRigTheme();
  return <InputField {...props} fieldClass="rig-text-field" type="text" />;
}
