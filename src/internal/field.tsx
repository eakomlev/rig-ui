import { rootClass } from './className.js';
import { useId } from 'react';
import type { ComponentPropsWithoutRef, ReactNode } from 'react';

type FieldProps = { label: string; error?: string; hint?: string };
export type InputProps = FieldProps & Omit<ComponentPropsWithoutRef<'input'>, 'type' | 'children'>;
export type TextAreaProps = FieldProps & ComponentPropsWithoutRef<'textarea'>;

export function Field({ fieldClass, id, label, error, hint, children }: FieldProps & { fieldClass: string; id: string; children: ReactNode }) {
  return <div className={fieldClass}>
    <label htmlFor={id}>{label}</label>
    {children}
    {(error || hint) && <small id={id+'-message'} data-error={!!error}>{error || hint}</small>}
  </div>;
}

export function useFieldAttributes({ id, error, hint, 'aria-describedby': description, 'aria-invalid': invalid }: {
  id?: string; error?: string; hint?: string;
  'aria-describedby'?: string; 'aria-invalid'?: InputProps['aria-invalid'];
}) {
  const generated = useId();
  const fieldId = id ?? generated;
  return { id: fieldId, 'aria-invalid': error ? true : invalid,
    'aria-describedby': [description, (error || hint) && fieldId+'-message'].filter(Boolean).join(' ') || undefined };
}

export function InputField({ fieldClass, type, label, hint, error, ...props }: InputProps & { fieldClass: string; type: 'text' | 'number' }) {
  const attributes = useFieldAttributes({ ...props, error, hint });
  return <Field fieldClass={rootClass(fieldClass, props.className)} id={attributes.id} label={label} hint={hint} error={error}>
    <input {...props} {...attributes} type={type} />
  </Field>;
}
