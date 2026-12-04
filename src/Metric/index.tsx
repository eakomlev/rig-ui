import { rootClass } from '../internal/className.js';
import { useRigTheme } from '../ThemeProvider/context.js';
import './style.css';
import type { ReactNode } from 'react';

export type MetricProps = { className?: string; label: string; value: string; unit: string; detail?: ReactNode; graphic?: ReactNode };
export function Metric({ className, label, value, unit, detail, graphic }: MetricProps) {
  useRigTheme();
  return <article className={rootClass('rig-metric', className)}><h3>{label}</h3><div className="rig-reading">{value} <small>{unit}</small></div><div className="rig-metric-foot">{detail}{graphic}</div></article>;
}
