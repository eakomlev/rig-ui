import { rootClass } from '../internal/className.js';
import { useRigTheme } from '../ThemeProvider/context.js';
import './style.css';
import { Field, useFieldAttributes, type TextAreaProps } from '../internal/field.js';

export type { TextAreaProps };
export function TextArea({ label, hint, error, ...props }: TextAreaProps) {
  useRigTheme();
  const attributes = useFieldAttributes({ ...props, error, hint });
  return <Field fieldClass={rootClass('rig-text-area', props.className)} id={attributes.id} label={label} hint={hint} error={error}>
    <textarea rows={3} {...props} {...attributes} />
  </Field>;
}
