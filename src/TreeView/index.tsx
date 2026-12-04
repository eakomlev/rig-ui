import { rootClass } from '../internal/className.js';
import { useRigTheme } from '../ThemeProvider/context.js';
import './style.css';
import { useRef, useState, type KeyboardEvent } from 'react';

export type TreeNode = { id: string; label: string; children?: readonly TreeNode[] };
export type TreeViewProps = {
  className?: string; label: string; nodes: readonly TreeNode[];
  value: string; onChange: (id: string) => void; defaultExpanded?: readonly string[];
};
type Row = { node: TreeNode; level: number; parent?: string; position: number; siblings: number };

export function TreeView({ className, label, nodes, value, onChange, defaultExpanded = [] }: TreeViewProps) {
  useRigTheme();
  const [expanded,setExpanded] = useState(()=>new Set(defaultExpanded));
  const [focused,setFocused] = useState(value);
  const tree = useRef<HTMLDivElement>(null);
  const rows: Row[] = [];
  function visit(nodes: readonly TreeNode[], level: number, parent?: string) {
    nodes.forEach((node,index) => {
      rows.push({node,level,parent,position:index+1,siblings:nodes.length});
      if(node.children && expanded.has(node.id)) visit(node.children,level+1,node.id);
    });
  }
  visit(nodes,1);
  const tabStop = rows.some(row=>row.node.id === focused) ? focused : rows[0]?.node.id;
  function toggle(id: string) {
    setExpanded(previous => {
      const next = new Set(previous);
      if(next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }
  function focus(index: number) {
    tree.current?.querySelectorAll<HTMLDivElement>('[role=treeitem]')[index]?.focus();
  }
  function navigate(event: KeyboardEvent, index: number) {
    const {node,parent} = rows[index];
    switch(event.key) {
      case 'ArrowDown': focus(Math.min(index+1,rows.length-1)); break;
      case 'ArrowUp': focus(Math.max(index-1,0)); break;
      case 'Home': focus(0); break;
      case 'End': focus(rows.length-1); break;
      case 'ArrowRight':
        if(node.children?.length) {
          if(expanded.has(node.id)) focus(index+1);
          else toggle(node.id);
        }
        break;
      case 'ArrowLeft':
        if(node.children?.length && expanded.has(node.id)) toggle(node.id);
        else if(parent !== undefined) focus(rows.findIndex(row=>row.node.id===parent));
        break;
      case 'Enter':
      case ' ': onChange(node.id); break;
      default: return;
    }
    event.preventDefault();
  }
  return <div ref={tree} className={rootClass('rig-tree', className)} role="tree" aria-label={label}>
    {rows.map(({node,level,position,siblings},i)=>{
      const branch = Boolean(node.children?.length);
      return <div key={node.id} role="treeitem" aria-level={level} aria-setsize={siblings} aria-posinset={position}
        aria-expanded={branch ? expanded.has(node.id) : undefined} aria-selected={node.id===value}
        tabIndex={node.id===tabStop ? 0 : -1} style={{paddingInlineStart:level+'em'}}
        onFocus={()=>setFocused(node.id)} onKeyDown={event=>navigate(event,i)}
        onClick={event=>{event.currentTarget.focus(); onChange(node.id);}}>
        <span aria-hidden="true" onClick={branch ? event=>{event.stopPropagation(); focus(i); toggle(node.id);} : undefined}>
          {branch ? (expanded.has(node.id) ? '▾' : '▸') : '·'}
        </span>{node.label}
      </div>;
    })}
  </div>;
}
