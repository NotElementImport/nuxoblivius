const colorPalette: Record<string, string> = {
  'success': 'var(--success)',
  'danger': 'var(--danger)',
  'warning': 'var(--warning)'
};

export const useColor = (color: string): string => {
  if (color == "primary") {
    return ``;
  }

  return `--base: ${colorPalette[color] ?? color}`;
}
