const SWAY = 0.36;

/**
 * Desenha uma linha que desce balançando de um lado para o outro,
 * com uma volta completa para cada etapa.
 */
export default function buildThreadPath({ width, height, turns }) {
  if (!width || !height) return '';

  const middle = width / 2;
  const reach = width * SWAY;
  const half = height / (turns * 2);
  const curves = Array.from({ length: turns * 2 }, (_, index) => {
    const direction = index % 2 === 0 ? 1 : -1;
    const start = index * half;
    const control = middle + reach * 1.33 * direction;
    return `C ${control} ${start + half * 0.35} ${control} ${start + half * 0.65} ${middle} ${start + half}`;
  });

  return [`M ${middle} 0`, ...curves].join(' ');
}
