import { LO_SHU_LAYOUT, ARROWS_DEFINITIONS } from './config';

export interface LoShuArrow {
  name: string;
  type: 'strength' | 'weakness' | 'none';
  numbers: number[];
  status: string;
  meaning: string;
}

export interface LoShuResult {
  loShuGrid: (string | null)[][];
  loShuFrequencies: Record<number, number>;
  loShuRepeated: number[];
  loShuDominant: number[];
  loShuArrows: LoShuArrow[];
}

export function calculateLoShuGrid(dobDigits: string, driverNum: number, conductorNum: number): LoShuResult {
  const loShuFrequencies: Record<number, number> = {};
  for (let i = 1; i <= 9; i++) loShuFrequencies[i] = 0;

  dobDigits.split('').map(Number).forEach(digit => {
    if (digit >= 1 && digit <= 9) {
      loShuFrequencies[digit]++;
    }
  });

  if (driverNum >= 1 && driverNum <= 9) {
    loShuFrequencies[driverNum]++;
  }
  if (conductorNum >= 1 && conductorNum <= 9) {
    loShuFrequencies[conductorNum]++;
  }

  const loShuGrid = LO_SHU_LAYOUT.map(row =>
    row.map(val => {
      const freq = loShuFrequencies[val];
      return freq > 0 ? val.toString().repeat(freq) : '';
    })
  );

  const loShuRepeated = Object.keys(loShuFrequencies)
    .map(Number)
    .filter(k => loShuFrequencies[k] > 1);

  let maxFreq = 0;
  Object.values(loShuFrequencies).forEach(f => {
    if (f > maxFreq) maxFreq = f;
  });
  const loShuDominant = maxFreq > 0
    ? Object.keys(loShuFrequencies).map(Number).filter(k => loShuFrequencies[k] === maxFreq)
    : [];

  const checkArrowStatus = (nums: number[]): 'strength' | 'weakness' | 'none' => {
    const presentCount = nums.filter(n => loShuFrequencies[n] > 0).length;
    if (presentCount === 3) return 'strength';
    if (presentCount === 0) return 'weakness';
    return 'none';
  };

  const loShuArrows: LoShuArrow[] = ARROWS_DEFINITIONS.map(def => {
    const type = checkArrowStatus(def.numbers);
    const isGoldenYog = def.numbers.join('-') === '4-5-6';
    const status =
      type === 'strength'
        ? 'Active (Strength)'
        : type === 'weakness'
        ? isGoldenYog
          ? 'Active (Frustration)'
          : 'Active (Weakness)'
        : 'Inactive';
    const meaning = type === 'strength' ? def.descStrength : type === 'weakness' ? def.descWeak : 'Balanced energy lines.';
    return {
      name: def.name,
      type,
      numbers: def.numbers,
      status,
      meaning,
    };
  });

  return {
    loShuGrid,
    loShuFrequencies,
    loShuRepeated,
    loShuDominant,
    loShuArrows
  };
}
