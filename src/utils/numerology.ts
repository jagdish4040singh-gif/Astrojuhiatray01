/**
 * Pure arithmetic Vedic numerology helper.
 * Computes Mulank (Birth Day Number) and Bhagyank (Life Path Number)
 * strictly by reducing digits from the entered date of birth.
 */

export interface NumerologyCalculation {
  birthDate: string;
  day: number;
  month: number;
  year: number;
  mulank: number;
  mulankSteps: string;
  bhagyank: number;
  bhagyankSteps: string;
  luckyNumber: number;
  nameNumber?: number;
  nameSteps?: string;
}

const CHALDEAN_MAP: Record<string, number> = {
  A: 1, I: 1, J: 1, Q: 1, Y: 1,
  B: 2, K: 2, R: 2,
  C: 3, G: 3, L: 3, S: 3,
  D: 4, M: 4, T: 4,
  E: 5, H: 5, N: 5, X: 5,
  U: 6, V: 6, W: 6,
  O: 7, Z: 7,
  F: 8, P: 8,
};

function reduceToSingleDigit(value: number): { result: number; steps: string } {
  const parts: string[] = [String(value)];
  let current = value;

  while (current > 9) {
    const digits = String(current)
      .split('')
      .map((d) => Number(d));
    const sum = digits.reduce((acc, n) => acc + n, 0);
    parts.push(`${digits.join(' + ')} = ${sum}`);
    current = sum;
  }

  return {
    result: current,
    steps: parts.length > 1 ? parts.slice(1).join(' → ') : `${value}`,
  };
}

export function calculateNameNumber(fullName: string): { value: number; steps: string } | null {
  const letters = fullName.toUpperCase().replace(/[^A-Z]/g, '');
  if (!letters) return null;

  const vals = letters.split('').map((ch) => CHALDEAN_MAP[ch] ?? 0).filter((v) => v > 0);
  if (!vals.length) return null;

  const total = vals.reduce((acc, n) => acc + n, 0);
  const reduced = reduceToSingleDigit(total);
  return {
    value: reduced.result,
    steps: `${total}${total > 9 ? ` → ${reduced.steps}` : ''}`,
  };
}

export function calculateVedicNumerology(
  dateIso: string,
  fullName?: string
): NumerologyCalculation | null {
  if (!dateIso || !/^\d{4}-\d{2}-\d{2}$/.test(dateIso)) {
    return null;
  }

  const [yearStr, monthStr, dayStr] = dateIso.split('-');
  const year = Number(yearStr);
  const month = Number(monthStr);
  const day = Number(dayStr);

  if (!year || month < 1 || month > 12 || day < 1 || day > 31) {
    return null;
  }

  const mulankReduced = reduceToSingleDigit(day);

  const allDigits = `${dayStr}${monthStr}${yearStr}`.split('').map((d) => Number(d));
  const totalSum = allDigits.reduce((acc, n) => acc + n, 0);
  const bhagyankReduced = reduceToSingleDigit(totalSum);

  // Harmonic personal Lucky Number combining Mulank + Bhagyank
  const harmonyReduced = reduceToSingleDigit(
    mulankReduced.result + bhagyankReduced.result
  );

  const nameCalc = fullName ? calculateNameNumber(fullName) : null;

  return {
    birthDate: dateIso,
    day,
    month,
    year,
    mulank: mulankReduced.result,
    mulankSteps: mulankReduced.steps,
    bhagyank: bhagyankReduced.result,
    bhagyankSteps: `${allDigits.join(' + ')} = ${totalSum}${
      totalSum > 9 ? ` → ${bhagyankReduced.steps}` : ''
    }`,
    luckyNumber: harmonyReduced.result,
    ...(nameCalc ? { nameNumber: nameCalc.value, nameSteps: nameCalc.steps } : {}),
  };
}

/**
 * Pure calendar lookup for Western/Solar (Sayana) Sun Sign from Month & Day.
 * Used transparently in the public Free Kundli preview (never mislabeled as sidereal Lagna/Moon sign).
 */
export function getSolarZodiacIdFromDate(dateIso: string): string | null {
  if (!dateIso || !/^\d{4}-\d{2}-\d{2}$/.test(dateIso)) {
    return null;
  }
  const [, monthStr, dayStr] = dateIso.split('-');
  const m = Number(monthStr);
  const d = Number(dayStr);

  if ((m === 3 && d >= 21) || (m === 4 && d <= 19)) return 'aries';
  if ((m === 4 && d >= 20) || (m === 5 && d <= 20)) return 'taurus';
  if ((m === 5 && d >= 21) || (m === 6 && d <= 20)) return 'gemini';
  if ((m === 6 && d >= 21) || (m === 7 && d <= 22)) return 'cancer';
  if ((m === 7 && d >= 23) || (m === 8 && d <= 22)) return 'leo';
  if ((m === 8 && d >= 23) || (m === 9 && d <= 22)) return 'virgo';
  if ((m === 9 && d >= 23) || (m === 10 && d <= 22)) return 'libra';
  if ((m === 10 && d >= 23) || (m === 11 && d <= 21)) return 'scorpio';
  if ((m === 11 && d >= 22) || (m === 12 && d <= 21)) return 'sagittarius';
  if ((m === 12 && d >= 22) || (m === 1 && d <= 19)) return 'capricorn';
  if ((m === 1 && d >= 20) || (m === 2 && d <= 18)) return 'aquarius';
  if ((m === 2 && d >= 19) || (m === 3 && d <= 20)) return 'pisces';
  return null;
}
