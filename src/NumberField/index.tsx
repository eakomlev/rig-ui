import { useRigTheme } from '../ThemeProvider/context.js';
import './style.css';
import { InputField, type InputProps } from '../internal/field.js';

export type NumberFieldProps = InputProps;
export function NumberField(props: NumberFieldProps) {
  useRigTheme();
  return <InputField {...props} fieldClass="rig-number-field" type="number" />;
}
