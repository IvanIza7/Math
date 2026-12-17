import { ArenaQuestion } from '../data/arenaChallengesData';

/**
 * Replaces Unicode math characters with standard ASCII/LaTeX equivalents.
 */
function normalizeUnicodeChars(str: string): string {
  return str
    .replace(/[\u2212\u2013\u2014]/g, '-') // Unicode minus/en-dash/em-dash -> ASCII -
    .replace(/⁰/g, '^0')
    .replace(/¹/g, '^1')
    .replace(/²/g, '^2')
    .replace(/³/g, '^3')
    .replace(/⁴/g, '^4')
    .replace(/⁵/g, '^5')
    .replace(/⁶/g, '^6')
    .replace(/⁷/g, '^7')
    .replace(/⁸/g, '^8')
    .replace(/⁹/g, '^9')
    .replace(/[·×]/g, '*');
}

/**
 * Finds the matching closing brace starting at `openIndex` (which points to '{').
 */
function findMatchingBrace(str: string, openIndex: number): number {
  let depth = 0;
  for (let i = openIndex; i < str.length; i++) {
    if (str[i] === '{') depth++;
    else if (str[i] === '}') {
      depth--;
      if (depth === 0) return i;
    }
  }
  return -1;
}

/**
 * Returns true if the expression is a single atomic term (e.g., "2", "x", "x^2")
 * that does not need parentheses when placed inside a fraction.
 */
function isSimpleAtom(expr: string): boolean {
  return /^[a-z0-9]+(\^[a-z0-9\-]+)?$/i.test(expr);
}

/**
 * Recursively converts \frac{num}{den} and \dfrac{num}{den} into canonical slash form.
 */
function replaceFractions(str: string): string {
  let res = str.replace(/\\dfrac/g, '\\frac');
  let safety = 0;
  while (res.includes('\\frac') && safety < 20) {
    safety++;
    const idx = res.indexOf('\\frac');
    // Skip whitespace after \frac
    let numStart = idx + 5;
    while (numStart < res.length && /\s/.test(res[numStart])) numStart++;
    if (res[numStart] !== '{') break;
    const numEnd = findMatchingBrace(res, numStart);
    if (numEnd === -1) break;

    let denStart = numEnd + 1;
    while (denStart < res.length && /\s/.test(res[denStart])) denStart++;
    if (res[denStart] !== '{') break;
    const denEnd = findMatchingBrace(res, denStart);
    if (denEnd === -1) break;

    const rawNum = replaceFractions(res.slice(numStart + 1, numEnd).trim());
    const rawDen = replaceFractions(res.slice(denStart + 1, denEnd).trim());

    const numStr = isSimpleAtom(rawNum) ? rawNum : `(${rawNum})`;
    const denStr = isSimpleAtom(rawDen) ? rawDen : `(${rawDen})`;

    res = res.slice(0, idx) + `${numStr}/${denStr}` + res.slice(denEnd + 1);
  }
  return res;
}

/**
 * Unwraps simple LaTeX wrapper macros like \mathbf{...}, \text{...}, \mathrm{...}.
 */
function unwrapLatexTextCommands(str: string): string {
  let res = str
    .replace(/\\left\s*/g, '')
    .replace(/\\right\s*/g, '')
    .replace(/\\displaystyle/g, '');

  const macros = ['\\mathbf', '\\textbf', '\\mathrm', '\\text'];
  for (const macro of macros) {
    let safety = 0;
    while (res.includes(macro) && safety < 20) {
      safety++;
      const idx = res.indexOf(macro);
      let start = idx + macro.length;
      while (start < res.length && /\s/.test(res[start])) start++;
      if (res[start] !== '{') break;
      const end = findMatchingBrace(res, start);
      if (end === -1) break;
      const inner = res.slice(start + 1, end);
      res = res.slice(0, idx) + inner + res.slice(end + 1);
    }
  }
  return res;
}

/**
 * Normalizes any math/algebraic/numeric expression into a canonical whitespace-free string
 * so extra spaces, equivalent notations (\frac vs /, ^2 vs ², \cdot vs *, $ / %), etc. match reliably.
 */
export function normalizeMathAnswer(val: string): string {
  if (!val) return '';

  let s = normalizeUnicodeChars(val.trim());
  s = unwrapLatexTextCommands(s);

  // Normalize multiplication & division commands before removing spaces
  s = s
    .replace(/\\cdot/g, '*')
    .replace(/\\times/g, '*')
    .replace(/÷/g, '/');

  // Remove all whitespace completely (spaces never matter)
  s = s.replace(/\s+/g, '');

  // Convert \frac{a}{b} cleanly after stripping spaces
  s = replaceFractions(s);

  // Normalize √(abc) or √x -> \sqrt{abc} / \sqrt{x}
  s = s
    .replace(/∛\(([^)]+)\)/g, '\\sqrt[3]{$1}')
    .replace(/∛([a-zA-Z0-9]+)/g, '\\sqrt[3]{$1}')
    .replace(/√\(([^)]+)\)/g, '\\sqrt{$1}')
    .replace(/√([a-zA-Z0-9]+)/g, '\\sqrt{$1}');

  // Normalize simple braced exponents like ^{11} or ^{-3} -> ^11, ^-3
  s = s.replace(/\^\{([a-zA-Z0-9\-]+)\}/g, '^$1');
  // Also normalize parenthesized single exponents like ^(2) -> ^2, ^(-3) -> ^-3
  s = s.replace(/\^\(([a-zA-Z0-9\-]+)\)/g, '^$1');

  // Strip $, %, and thousand-separator commas
  s = s.replace(/[$%,]/g, '');

  // Lowercase everything
  s = s.toLowerCase();

  // Strip leading '+' on positive expressions (e.g. "+9" -> "9")
  if (s.startsWith('+')) {
    s = s.slice(1);
  }

  // Normalize trailing decimal zeros like "0.30x" -> "0.3x" or "60.00" -> "60"
  s = s.replace(/(\d+\.\d*?[1-9])0+(?![0-9])/g, '$1');
  s = s.replace(/(\d+)\.0+(?![0-9])/g, '$1');

  // Remove explicit '*' when followed by a letter, '(', or '\' (e.g. 8*a^9*b^3 -> 8a^9b^3),
  // while keeping '*' between digits/powers like 2^2*3^2.
  s = s.replace(/\*([a-z(\\])/g, '$1');

  // Strip redundant parens around simple monomial/product terms inside fractions or standalone,
  // WITHOUT ever stripping parens followed by '^' (so (2x)^3 stays distinct from 2x^3)
  // and WITHOUT stripping parens preceded by a letter/digit (so 2(2h) and x(x+1) stay intact).
  let prev = '';
  while (prev !== s) {
    prev = s;
    // Strip parens around numerator/standalone atom: (^|[-+=(/])(ATOM)(?=[/+)=]|$)
    s = s.replace(/(^|[-+=(/])(\(([a-z0-9*^]+)\))(?=[/+)=]|$)/g, '$1$3');
    // Strip parens around denominator monomial at end or before +-)=: /([a-z0-9*^]+) when followed by +,-,),=,$
    s = s.replace(/\/(\(([a-z0-9*^]+)\))(?=[+\-)=]|$)/g, '/$2');
  }

  return s;
}

/**
 * Checks whether a user's keyboard input matches the expected target answer.
 */
export function checkSmartAnswer(
  userText: string,
  targetKey: string,
  acceptableAnswers?: string[]
): boolean {
  const cleanUser = userText.trim();
  const cleanTarget = targetKey.trim();

  if (!cleanUser) return false;
  if (cleanUser.toLowerCase() === cleanTarget.toLowerCase()) return true;

  if (acceptableAnswers && acceptableAnswers.some((ans) => ans.trim().toLowerCase() === cleanUser.toLowerCase())) {
    return true;
  }

  const normUser = normalizeMathAnswer(cleanUser);
  const normTarget = normalizeMathAnswer(cleanTarget);

  if (normUser && normUser === normTarget) return true;

  if (acceptableAnswers && acceptableAnswers.some((ans) => normalizeMathAnswer(ans) === normUser)) {
    return true;
  }

  // Handle "x = 4" vs "4" equivalence for linear equations
  if (normTarget.startsWith('x=') && normUser === normTarget.slice(2)) return true;
  if (normUser.startsWith('x=') && normUser.slice(2) === normTarget) return true;

  // Handle single-fraction denominator without parens when user typed e.g. "1/36x^2" for "\frac{1}{36x^2}"
  if (normTarget.includes('/(') && !normTarget.includes('+') && !normTarget.includes('-', 1)) {
    const relaxedTarget = normTarget.replace(/\/\(([a-z0-9^]+)\)$/, '/$1');
    const relaxedUser = normUser.replace(/\/\(([a-z0-9^]+)\)$/, '/$1');
    if (relaxedUser === relaxedTarget) return true;
  }

  // Handle plain numeric comparison (e.g., "0.5" vs ".5" vs "0.50")
  if (/^-?\d*\.?\d+$/.test(normUser) && /^-?\d*\.?\d+$/.test(normTarget)) {
    const fUser = parseFloat(normUser);
    const fTarget = parseFloat(normTarget);
    if (!isNaN(fUser) && !isNaN(fTarget) && Math.abs(fUser - fTarget) < 0.0001) {
      return true;
    }
  }

  return false;
}

/**
 * Deterministic hash from question id for stable distractor generation.
 */
function hashString(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

/**
 * Generates 4 multiple-choice options for a question that only had numeric/text input.
 */
function generateOptionsForTextQuestion(q: ArenaQuestion): ArenaQuestion {
  if (q.options && q.options.length === 4) {
    return { ...q, inputType: 'options' };
  }

  const rawTarget = q.correctKey.trim();
  const prefix = q.inputPrefix || '';
  const suffix = q.inputSuffix || '';
  const formatVal = (val: string) => `${prefix}${val}${suffix}`;
  const correctDisplay = q.correctDisplay || formatVal(rawTarget);

  const distractors: string[] = [];
  const seed = hashString(q.id);

  // Check if fraction like "a/b" or "-a/b" or "\frac{a}{b}"
  const fracMatch = rawTarget.match(/^(-?)\\frac\{(\d+)\}\{(\d+)\}$/) || rawTarget.match(/^(-?\d+)\/(\d+)$/);
  if (fracMatch) {
    let num: number;
    let den: number;
    if (fracMatch.length === 4) {
      num = parseInt(fracMatch[2], 10) * (fracMatch[1] === '-' ? -1 : 1);
      den = parseInt(fracMatch[3], 10);
    } else {
      num = parseInt(fracMatch[1], 10);
      den = parseInt(fracMatch[2], 10);
    }
    const candidates = [
      `\\frac{${-num}}{${den}}`,
      `\\frac{${num + (num >= 0 ? 1 : -1)}}{${den}}`,
      `\\frac{${den}}{${Math.abs(num) || 1}}`,
      `\\frac{${num}}{${den + 1}}`,
      `\\frac{${num * 2}}{${den + 1}}`
    ];
    for (const c of candidates) {
      if (normalizeMathAnswer(c) !== normalizeMathAnswer(rawTarget) && !distractors.includes(c)) {
        distractors.push(c);
      }
      if (distractors.length === 3) break;
    }
    const allTexts = [rawTarget.includes('/') && !rawTarget.includes('\\frac') ? `\\frac{${num}}{${den}}` : rawTarget, ...distractors];
    const keys = ['A', 'B', 'C', 'D'];
    const shift = seed % 4;
    const rotated = [0, 1, 2, 3].map((i) => allTexts[(i - shift + 4) % 4]);
    return {
      ...q,
      inputType: 'options',
      optionsAreLatex: true,
      correctKey: keys[shift],
      options: rotated.map((t, i) => ({ key: keys[i], text: t, isCorrect: keys[i] === keys[shift] }))
    };
  }

  // Numeric target (integer or decimal)
  const numVal = parseFloat(rawTarget.replace(/[$%,\s]/g, ''));
  if (!isNaN(numVal)) {
    const isInt = Number.isInteger(numVal);
    const offsets =
      suffix === '%'
        ? [5, -5, 10, -10, 15, 20]
        : Math.abs(numVal) >= 100
        ? [Math.round(Math.abs(numVal) * 0.1) || 10, -(Math.round(Math.abs(numVal) * 0.1) || 10), 20, -20, 50]
        : [-numVal !== numVal ? -numVal : numVal + 2, 1, -1, 2, -2, 3, -3, 4];

    for (const off of offsets) {
      let candNum: number;
      if (off === -numVal && numVal !== 0) {
        candNum = -numVal;
      } else {
        candNum = isInt ? numVal + off : Number((numVal + off).toFixed(2));
      }
      if (suffix === '%' && candNum <= 0) continue;
      if (prefix === '$' && candNum <= 0) continue;
      const candStr = formatVal(String(candNum));
      if (candStr !== correctDisplay && !distractors.includes(candStr)) {
        distractors.push(candStr);
      }
      if (distractors.length === 3) break;
    }

    // Fallback if still < 3
    let bump = 1;
    while (distractors.length < 3) {
      const candStr = formatVal(String(numVal + bump * 5));
      if (candStr !== correctDisplay && !distractors.includes(candStr)) {
        distractors.push(candStr);
      }
      bump++;
    }

    const allTexts = [correctDisplay, ...distractors.slice(0, 3)];
    const keys = ['A', 'B', 'C', 'D'];
    const shift = seed % 4;
    const rotated = [0, 1, 2, 3].map((i) => allTexts[(i - shift + 4) % 4]);
    return {
      ...q,
      inputType: 'options',
      correctKey: keys[shift],
      options: rotated.map((t, i) => ({ key: keys[i], text: t, isCorrect: keys[i] === keys[shift] }))
    };
  }

  // Fallback
  return { ...q, inputType: 'options' };
}

/**
 * Converts a question into keyboard input mode ('text') with audited correctKey & acceptableAnswers.
 */
function convertQuestionToKeyboard(q: ArenaQuestion): ArenaQuestion {
  if (q.inputType === 'text') {
    return q;
  }

  const correctOpt = q.options?.find((o) => o.key === q.correctKey);
  const rawAnswer = correctOpt ? correctOpt.text.trim() : q.correctKey.trim();

  // Extract clean answer and build acceptable variants
  const acceptable: string[] = [rawAnswer];

  // If answer has "x = 4", also accept "4"
  const eqMatch = rawAnswer.match(/^x\s*=\s*(.+)$/i);
  if (eqMatch) {
    acceptable.push(eqMatch[1].trim());
  }

  // Detect currency prefix or percentage suffix for clean UI display
  let inputPrefix = q.inputPrefix;
  let inputSuffix = q.inputSuffix;
  if (!inputPrefix && rawAnswer.startsWith('$')) {
    inputPrefix = '$';
  }
  if (!inputSuffix && rawAnswer.endsWith('%')) {
    inputSuffix = '%';
  }

  return {
    ...q,
    inputType: 'text',
    correctKey: rawAnswer,
    correctDisplay: rawAnswer,
    inputPrefix,
    inputSuffix,
    acceptableAnswers: acceptable
  };
}

/**
 * Transforms a challenge's question bank into either 'facil' (Opción Múltiple) or 'dificil' (Teclado).
 */
export function prepareQuestionsForDifficulty(
  questions: ArenaQuestion[],
  difficultyMode: 'facil' | 'dificil'
): ArenaQuestion[] {
  if (difficultyMode === 'facil') {
    return questions.map(generateOptionsForTextQuestion);
  }
  return questions.map(convertQuestionToKeyboard);
}
