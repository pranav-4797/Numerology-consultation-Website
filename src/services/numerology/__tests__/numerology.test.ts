import { describe, it, expect } from 'vitest';
import {
  calculateNumerology,
  ARROWS_DEFINITIONS,
  detectArrows,
  generateReportHtml,
  CHALDEAN_MAP,
  UNFAVORABLE_COMPOUNDS,
  calculateKuaNumber,
} from '../index';

describe('Numerology Engine — Accuracy & Regression Guards', () => {
  it('uses full 4-digit year for Lo Shu Grid and zero-padded 2-digit year for Vedic Grid', () => {
    // 2005-03-14 -> full digits include 2 and 5; Vedic yearPart should be "05" (still no 2 from century)
    const report2005 = calculateNumerology('Test User', '2005-03-14', 'male', '');
    // Driver = 1+4 = 5; Conductor = 1+4+3+2+0+0+5 = 15 -> 6
    // Lo Shu digits from "1432005" + driver(5) + conductor(6) => 2 appears once!
    expect(report2005.loShuFrequencies[2]).toBe(1);
    // Vedic digits from "14305" + driver(5) + conductor(6) => 2 does NOT appear!
    expect(report2005.vedicFrequencies[2]).toBe(0);

    // 1995-08-12 -> century "19" appears in Lo Shu (extra 1 and 9), NOT in Vedic
    const report1995 = calculateNumerology('Rahul Sharma', '1995-08-12', 'male', '');
    expect(report1995.loShuFrequencies[9]).toBeGreaterThan(report1995.vedicFrequencies[9]);
    expect(report1995.loShuFrequencies[1]).toBeGreaterThan(report1995.vedicFrequencies[1]);
  });

  it('has no duplicate arrow definitions (e.g. 9-5-1 and 1-5-9)', () => {
    const signatures = ARROWS_DEFINITIONS.map((def) =>
      [...def.numbers].sort((a, b) => a - b).join('-')
    );
    const uniqueSignatures = new Set(signatures);
    expect(uniqueSignatures.size).toBe(signatures.length);
  });

  it('preserves calculated Name Personality Number (consonants) instead of overwriting with driverNum', () => {
    // For "PRANAV CHOPADE", Chaldean consonants: P(8)R(2)N(5)V(6)C(3)H(5)P(8)D(4) = 41 -> 5
    // Driver for day 29 = 2+9 = 11 -> 2
    const report = calculateNumerology('PRANAV CHOPADE', '1998-04-29', 'male', '');
    expect(report.driverNum).toBe(2);
    expect(report.nameAnalysis.personality).toBe(5);
    expect(report.personality).toBe(report.nameAnalysis.personality);
    expect(report.personality).not.toBe(report.driverNum);
    expect(report.aiReport).toContain(`Moolank/Driver Number ${report.driverNum}`);
  });

  it('recomputes arrow meaning when detectArrows is called with updated frequencies', () => {
    const fullIntellect: Record<number, number> = { 1: 0, 2: 1, 3: 0, 4: 1, 5: 0, 6: 0, 7: 0, 8: 0, 9: 1 };
    const arrowsFull = detectArrows(fullIntellect);
    const intellectFull = arrowsFull.find((a) => a.numbers.includes(4) && a.numbers.includes(9) && a.numbers.includes(2));
    expect(intellectFull?.type).toBe('strength');
    expect(intellectFull?.meaning.toLowerCase()).toContain('mental');

    const emptyIntellect: Record<number, number> = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0, 8: 0, 9: 0 };
    const arrowsEmpty = detectArrows(emptyIntellect);
    const intellectEmpty = arrowsEmpty.find((a) => a.numbers.includes(4) && a.numbers.includes(9) && a.numbers.includes(2));
    expect(intellectEmpty?.type).toBe('weakness');
    expect(intellectEmpty?.meaning).not.toBe(intellectFull?.meaning);
  });

  it('derives luckyAlphabets from friendly Chaldean planet numbers and avoids unfavorable compounds in suggestions', () => {
    const report = calculateNumerology('AARAV', '1994-05-10', 'male', '');
    // All lucky alphabets should map to friendly/driver numbers in CHALDEAN_MAP
    const allowed = new Set([report.driverNum, report.conductorNum, ...report.compatibilityAnalysis.friendlyList]);
    expect(report.nameAnalysis.luckyAlphabets.length).toBeGreaterThan(0);
    for (const letter of report.nameAnalysis.luckyAlphabets) {
      expect(allowed.has(CHALDEAN_MAP[letter])).toBe(true);
    }

    // No suggested spelling should land on an unfavorable Chaldean compound number
    for (const suggestion of report.nameAnalysis.suggestedSpellings) {
      const spelling = suggestion.split(' (')[0].replace(/[^A-Z]/g, '');
      const sum = spelling.split('').reduce((acc, ch) => acc + (CHALDEAN_MAP[ch] || 0), 0);
      expect(UNFAVORABLE_COMPOUNDS.includes(sum)).toBe(false);
    }
  });

  it('calculates authentic Lo Shu Kua Number for male and female', () => {
    // 1995: 9+5=14 -> 5; male: 11-5=6; female: 4+5=9
    expect(calculateKuaNumber(1995, 'male')).toBe(6);
    expect(calculateKuaNumber(1995, 'female')).toBe(9);
    // 2005: 0+5=5; male (year>=2000): 9-5=4; female (year>=2000): 6+5=11->2
    expect(calculateKuaNumber(2005, 'male')).toBe(4);
    expect(calculateKuaNumber(2005, 'female')).toBe(2);
    // Exception rule: Kua 5 maps to 2 (male) and 8 (female)
    expect(calculateKuaNumber(1996, 'male')).toBe(2); // 9+6=15->6, 11-6=5 => 2
    expect(calculateKuaNumber(1991, 'female')).toBe(8); // 9+1=10->1, 4+1=5 => 8
  });

  it('computes mobile, vehicle, and house analysis when provided', () => {
    const report = calculateNumerology(
      'PRIYA JOSHI',
      '1992-07-15',
      'female',
      '9822492488',
      'priya@example.com',
      '9822492488',
      'MH12AB1234',
      'B-402'
    );
    expect(report.mobileAnalysis.value).toBeGreaterThanOrEqual(1);
    expect(report.mobileAnalysis.value).toBeLessThanOrEqual(9);
    expect(report.vehicleAnalysis.value).toBeGreaterThanOrEqual(1);
    expect(report.vehicleAnalysis.value).toBeLessThanOrEqual(9);
    expect(report.houseAnalysis.value).toBeGreaterThanOrEqual(1);
    expect(report.houseAnalysis.value).toBeLessThanOrEqual(9);
  });

  it('escapes HTML in generated PDF report and uses polished Divya Urja branding', () => {
    const xssPayload = '<img src=x onerror=alert(1)>';
    const report = calculateNumerology(xssPayload, '1995-08-12', 'male', '9822492488');
    const html = generateReportHtml(
      report,
      'RPT-1',
      `<script>alert(1)</script>\nDaily meditation`,
      `<b>Yantra</b>`,
      `Pyrite & Citrine`
    );
    expect(html).not.toContain('<script>alert(1)</script>');
    expect(html).not.toContain('<img src=x onerror=alert(1)>');
    expect(html).not.toContain('compiled by Divya Urja Admin');
    expect(html).toContain('divyaurja.in');
    expect(html).toContain('+91 98224 92488');
  });
});
