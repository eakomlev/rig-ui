import { rootClass } from '../internal/className.js';
import { useRigTheme } from '../ThemeProvider/context.js';
import './style.css';
import type { ComponentPropsWithoutRef } from 'react';

export function Checkbox({ label, ...props }: Omit<ComponentPropsWithoutRef<'input'>, 'type' | 'children'> & { label: string }) {
  useRigTheme();
  return <label className={rootClass('rig-checkbox', props.className)}><input {...props} type="checkbox" />{label}</label>;
}
