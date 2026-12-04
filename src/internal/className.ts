export function rootClass(base: string, className?: string): string {
  return className ? base + ' ' + className : base;
}
