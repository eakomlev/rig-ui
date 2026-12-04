import { rootClass } from '../internal/className.js';
import { useRigTheme } from '../ThemeProvider/context.js';
import './style.css';
import { useId, useRef, type KeyboardEvent, type ReactNode } from 'react';

export type TabItem = { value: string; label: string; content: ReactNode };
export type TabsProps = {
  className?: string; label: string; value: string; onChange: (value: string) => void;
  items: readonly TabItem[];
};
export function Tabs({ className, label, items, value, onChange }: TabsProps) {
  useRigTheme();
  const prefix = useId();
  const list = useRef<HTMLDivElement>(null);
  const active = Math.max(0, items.findIndex(item => item.value === value));
  function navigate(event: KeyboardEvent, index: number) {
    let next: number;
    switch (event.key) {
      case 'ArrowRight': next = (index + 1) % items.length; break;
      case 'ArrowLeft': next = (index + items.length - 1) % items.length; break;
      case 'Home': next = 0; break;
      case 'End': next = items.length - 1; break;
      default: return;
    }
    event.preventDefault();
    list.current?.querySelectorAll<HTMLButtonElement>('[role=tab]')[next]?.focus();
    onChange(items[next].value);
  }
  return <div className={rootClass('rig-tabs', className)}>
    <div ref={list} role="tablist" aria-label={label}>{items.map((item,i) =>
      <button key={item.value} type="button" role="tab" id={prefix+'-tab-'+i}
        aria-controls={prefix+'-panel-'+i} aria-selected={active === i} tabIndex={active === i ? 0 : -1}
        onClick={()=>onChange(item.value)} onKeyDown={event=>navigate(event,i)}>{item.label}</button>)}</div>
    {items.map((item,i)=><div key={item.value} role="tabpanel" hidden={active !== i}
      id={prefix+'-panel-'+i} aria-labelledby={prefix+'-tab-'+i} tabIndex={0}>{item.content}</div>)}
  </div>;
}
