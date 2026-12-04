import { rootClass } from '../internal/className.js';
import { useRigTheme } from '../ThemeProvider/context.js';
import './style.css';
import type { ButtonHTMLAttributes } from 'react';

export function Button({ variant = 'default', className, ...props }: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'default' | 'primary' | 'danger' }) {
  useRigTheme();
  return <button type="button" className={rootClass('rig-button', className)} data-variant={variant} {...props} />;
}
