import { rootClass } from '../internal/className.js';
import { useRigTheme } from '../ThemeProvider/context.js';
import './style.css';
import type { ButtonHTMLAttributes } from 'react';

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'default' | 'primary' | 'danger' };
export function Button({ variant = 'default', className, ...props }: ButtonProps) {
  useRigTheme();
  return <button type="button" className={rootClass('rig-button', className)} data-variant={variant} {...props} />;
}
