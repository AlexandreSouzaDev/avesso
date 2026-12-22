import { describe, expect, it } from 'vitest';
import buildThreadPath from './threadPath.js';

describe('buildThreadPath', () => {
  it('não desenha nada antes de medir o espaço', () => {
    expect(buildThreadPath({ width: 0, height: 0, turns: 5 })).toBe('');
  });

  it('faz duas curvas por etapa e termina no pé da lista', () => {
    const path = buildThreadPath({ width: 80, height: 1000, turns: 5 });

    expect(path.startsWith('M 40 0')).toBe(true);
    expect(path.match(/C/g)).toHaveLength(10);
    expect(path.endsWith('40 1000')).toBe(true);
  });
});
