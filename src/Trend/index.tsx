import { rootClass } from '../internal/className.js';
import { useRigTheme } from '../ThemeProvider/context.js';
import './style.css';
import { useId } from 'react';

export type TrendProps = { className?: string; samples: readonly number[]; min: number; max: number; setpoint?: number; unit: string; interval?: number; label?: string; nowLabel?: string; secondLabel?: string; formatTick?: (value: number) => string };
export function Trend({ className, samples, min, max, setpoint, unit, interval = 1, label, nowLabel = 'Now', secondLabel = 's', formatTick }: TrendProps) {
  useRigTheme();
  const fill = useId();
  const y = (v: number) => 100 - 100 * Math.max(0, Math.min(1,(v-min)/(max-min || 1)));
  const points = samples.map((v,i) => (100*i/Math.max(1,samples.length-1)).toFixed(2)+','+y(v).toFixed(2)).join(' ');
  return <figure className={rootClass('rig-trend', className)} aria-label={label ?? ('Trend in '+unit+', latest '+(samples.at(-1)?.toFixed(2) ?? '—'))}>
    <div className="rig-axis">{[4,3,2,1,0].map(i => <span key={i}>{formatTick?.(min+(max-min)*i/4) ?? (min+(max-min)*i/4).toFixed(1)}</span>)}</div>
    <div className="rig-plot"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
      <defs><linearGradient id={fill} x2="0" y2="1"><stop stopColor="var(--rig-accent)" stopOpacity=".17"/><stop offset="1" stopColor="var(--rig-accent)" stopOpacity=".01"/></linearGradient></defs>
      {samples.length > 0 && <polygon points={'0,100 '+points+' 100,100'} fill={'url(#'+fill+')'}/>}
      {setpoint !== undefined && <line x2="100" y1={y(setpoint)} y2={y(setpoint)} stroke="var(--rig-warn)" strokeDasharray="5 5" vectorEffect="non-scaling-stroke"/>}
      <polyline points={points} fill="none" stroke="var(--rig-accent)" strokeWidth="2" vectorEffect="non-scaling-stroke"/>
    </svg></div><div className="rig-time">{[1,.75,.5,.25,0].map(f => <span key={f}>{f ? '−'+Math.round(Math.max(0,samples.length-1)*interval*f)+secondLabel : nowLabel}</span>)}</div>
  </figure>;
}
