import { ArenaChallenge, ArenaQuestion } from './arenaChallengesData';

interface RawAgrupacionItem {
  id: string;
  latex: string;
  correct: string;
  distractors: [string, string, string];
  explanation: string;
}

const RAW_AGRUPACION_ITEMS: RawAgrupacionItem[] = [
  {
    id: 'ag-1',
    latex: '\\left\\{\\,\\dfrac{[\\,(x^3)^{-1} \\cdot x^6\\,]}{x^{-3}}\\,\\right\\}^{-1}',
    correct: '\\frac{1}{x^6}',
    distractors: ['x^6', 'x^{-6}', '\\frac{1}{x^3}'],
    explanation: 'Cancelas x^{-3} arriba y abajo -> (x^6)^{-1} = x^{-6} = \\frac{1}{x^6}'
  },
  {
    id: 'ag-2',
    latex: '\\left\\{\\,\\dfrac{[\\,(2a^4b^{-2})^0 \\cdot a^3\\,]}{a^{-2}}\\,\\right\\}^{-1}',
    correct: '\\frac{1}{a^5}',
    distractors: ['a^5', '\\frac{1}{a}', 'a^{-5}'],
    explanation: 'El paréntesis a la 0 es 1 -> (a^{3 - (-2)})^{-1} = (a^5)^{-1} = \\frac{1}{a^5}'
  },
  {
    id: 'ag-3',
    latex: '\\left[\\,\\dfrac{(x^{-2} \\cdot x^5)^2}{x^4}\\,\\right]^{-1}',
    correct: '\\frac{1}{x^2}',
    distractors: ['x^2', '\\frac{1}{x^6}', 'x^{-2}'],
    explanation: 'Adentro: (x^3)^2 / x^4 = x^6 / x^4 = x^2 -> (x^2)^{-1} = \\frac{1}{x^2}'
  },
  {
    id: 'ag-4',
    latex: '\\left\\{\\,\\dfrac{[\\,(m^2)^{-2} \\cdot m^7\\,]}{m^3}\\,\\right\\}^{-4}',
    correct: '1',
    distractors: ['m^4', '\\frac{1}{m^4}', '-4'],
    explanation: 'Adentro: (m^{-4} · m^7) / m^3 = m^3 / m^3 = 1 -> 1^{-4} = 1'
  },
  {
    id: 'ag-5',
    latex: '\\left[\\,\\dfrac{(3x^2y^{-1})^2}{9x^4y^{-4}}\\,\\right]^{-1}',
    correct: '\\frac{1}{y^2}',
    distractors: ['y^2', '\\frac{3}{y^2}', '\\frac{1}{3y^2}'],
    explanation: '3^2 = 9 y x^4 se cancelan -> (y^{-2} / y^{-4})^{-1} = (y^2)^{-1} = \\frac{1}{y^2}'
  },
  {
    id: 'ag-6',
    latex: '\\left\\{\\,\\dfrac{[\\,(a^{-3})^2 \\cdot a^4\\,]}{a^{-5}}\\,\\right\\}^{0}',
    correct: '1',
    distractors: ['a^3', '0', '\\frac{1}{a^3}'],
    explanation: 'Todo el corchete externo está elevado a la 0 -> cualquier base ≠ 0 a la 0 vale 1'
  },
  {
    id: 'ag-7',
    latex: '\\left[\\,\\dfrac{(2^{-1} \\cdot x^3)^{-1}}{2x^{-2}}\\,\\right]^{2}',
    correct: '\\frac{1}{x^2}',
    distractors: ['x^2', '\\frac{4}{x^2}', '\\frac{1}{4x^2}'],
    explanation: '(2^1 x^{-3}) / (2x^{-2}) = x^{-1} -> (x^{-1})^2 = x^{-2} = \\frac{1}{x^2}'
  },
  {
    id: 'ag-8',
    latex: '\\left\\{\\,\\dfrac{[\\,(b^4)^{-1} \\cdot b^2\\,]}{[\\,b^{-3} \\cdot b^1\\,]}\\,\\right\\}^{-2}',
    correct: '1',
    distractors: ['b^2', '\\frac{1}{b^2}', 'b^4'],
    explanation: 'Arriba b^{-2}, abajo b^{-2} (idénticos -> 1) -> 1^{-2} = 1'
  },
  {
    id: 'ag-9',
    latex: '\\left[\\,\\dfrac{(x^5y^{-2})^{-1} \\cdot x^3}{x^{-2}y^4}\\,\\right]^{-1}',
    correct: 'y^2',
    distractors: ['\\frac{1}{y^2}', 'x^2y^2', 'y^6'],
    explanation: 'Arriba x^{-5}y^2 · x^3 = x^{-2}y^2; cancelas x^{-2} -> (y^2 / y^4)^{-1} = (y^{-2})^{-1} = y^2'
  },
  {
    id: 'ag-10',
    latex: '\\left\\{\\,\\dfrac{[\\,(4a^{-1})^2 \\cdot a^5\\,]}{16a^2}\\,\\right\\}^{-2}',
    correct: '\\frac{1}{a^2}',
    distractors: ['a^2', '\\frac{1}{4a^2}', '\\frac{1}{16a^2}'],
    explanation: '4^2 = 16 se cancela -> (a^{-2} · a^5 / a^2)^{-2} = (a^1)^{-2} = \\frac{1}{a^2}'
  },
  {
    id: 'ag-11',
    latex: '\\left[\\,\\dfrac{(y^3)^{-2} \\cdot (y^2)^4}{y^{-1}}\\,\\right]^{-1}',
    correct: '\\frac{1}{y^3}',
    distractors: ['y^3', '\\frac{1}{y}', 'y'],
    explanation: '(y^{-6} · y^8) / y^{-1} = y^2 / y^{-1} = y^3 -> (y^3)^{-1} = \\frac{1}{y^3}'
  },
  {
    id: 'ag-12',
    latex: '\\left\\{\\,\\dfrac{[\\,(x^{-4} \\cdot x^2)^3\\,]}{x^{-5}}\\,\\right\\}^{-2}',
    correct: 'x^2',
    distractors: ['\\frac{1}{x^2}', 'x^{22}', '\\frac{1}{x^{22}}'],
    explanation: '(x^{-2})^3 / x^{-5} = x^{-6} / x^{-5} = x^{-1} -> (x^{-1})^{-2} = x^2'
  },
  {
    id: 'ag-13',
    latex: '\\left[\\,\\dfrac{(5m^3n^{-2})^0 \\cdot 2m^{-2}}{m^{-5}}\\,\\right]^{-1}',
    correct: '\\frac{1}{2m^3}',
    distractors: ['\\frac{2}{m^3}', '2m^3', '\\frac{1}{10m^3}'],
    explanation: 'Paréntesis a la 0 es 1 -> (2m^{-2} / m^{-5})^{-1} = (2m^3)^{-1} = \\frac{1}{2m^3}'
  },
  {
    id: 'ag-14',
    latex: '\\left\\{\\,\\dfrac{[\\,(a^2b^{-3})^{-1} \\cdot a^4\\,]}{b^3}\\,\\right\\}^{-1}',
    correct: '\\frac{1}{a^2}',
    distractors: ['a^2', '\\frac{1}{a^2b^6}', '\\frac{b^6}{a^2}'],
    explanation: 'Arriba a^{-2}b^3 · a^4 = a^2b^3; cancelas b^3 -> (a^2)^{-1} = \\frac{1}{a^2}'
  },
  {
    id: 'ag-15',
    latex: '\\left[\\,\\dfrac{(x^{-1}y^2)^3}{x^{-3}y^4}\\,\\right]^{-2}',
    correct: '\\frac{1}{y^4}',
    distractors: ['y^4', '\\frac{1}{y^2}', '\\frac{x^6}{y^4}'],
    explanation: 'Arriba x^{-3}y^6; cancelas x^{-3} -> (y^6 / y^4)^{-2} = (y^2)^{-2} = \\frac{1}{y^4}'
  },
  {
    id: 'ag-16',
    latex: '\\left\\{\\,\\dfrac{[\\,(2^2)^3 \\cdot 2^{-4}\,]}{2^5}\\,\\right\\}^{-1}',
    correct: '8',
    distractors: ['\\frac{1}{8}', '4', '16'],
    explanation: '(2^6 · 2^{-4}) / 2^5 = 2^2 / 2^5 = 2^{-3} -> (2^{-3})^{-1} = 2^3 = 8'
  },
  {
    id: 'ag-17',
    latex: '\\left[\\,\\dfrac{(3^{-1} \\cdot a^2)^2 \\cdot 9}{a^6}\\,\\right]^{-1}',
    correct: 'a^2',
    distractors: ['\\frac{1}{a^2}', '3a^2', '9a^2'],
    explanation: '(3^{-2} · 9) = 1; queda (a^4 / a^6)^{-1} = (a^{-2})^{-1} = a^2'
  },
  {
    id: 'ag-18',
    latex: '\\left\\{\\,\\dfrac{[\\,(x^3y^{-2})^2 \\cdot x^{-6}\,]}{y^{-2}}\\,\\right\\}^{-1}',
    correct: 'y^2',
    distractors: ['\\frac{1}{y^2}', 'x^6y^2', 'y^6'],
    explanation: 'x^6 · x^{-6} = 1; queda (y^{-4} / y^{-2})^{-1} = (y^{-2})^{-1} = y^2'
  },
  {
    id: 'ag-19',
    latex: '\\left[\\,\\dfrac{(m^{-3} \\cdot m^5)^3}{m^8}\\,\\right]^{-1}',
    correct: 'm^2',
    distractors: ['\\frac{1}{m^2}', 'm^4', '\\frac{1}{m^4}'],
    explanation: '(m^2)^3 / m^8 = m^6 / m^8 = m^{-2} -> (m^{-2})^{-1} = m^2'
  },
  {
    id: 'ag-20',
    latex: '\\left\\{\\,\\dfrac{[\\,(a^5)^{-1} \\cdot a^8\\,]}{[\\,(a^{-1})^{-3}\\,]}\\,\\right\\}^{-5}',
    correct: '1',
    distractors: ['a^5', '\\frac{1}{a^5}', '-5'],
    explanation: 'Arriba a^{-5} · a^8 = a^3, abajo a^3 -> (a^3 / a^3)^{-5} = 1^{-5} = 1'
  },
  {
    id: 'ag-21',
    latex: '\\left[\\,\\dfrac{(2x^{-2})^3}{8x^{-4}}\\,\\right]^{-2}',
    correct: 'x^4',
    distractors: ['\\frac{1}{x^4}', '4x^4', '\\frac{16}{x^4}'],
    explanation: '2^3 = 8 se cancela -> (x^{-6} / x^{-4})^{-2} = (x^{-2})^{-2} = x^4'
  },
  {
    id: 'ag-22',
    latex: '\\left\\{\\,\\dfrac{[\\,(b^2)^{-3} \\cdot b^{10}\,]}{b^2}\\,\\right\\}^{-1}',
    correct: '\\frac{1}{b^2}',
    distractors: ['b^2', '\\frac{1}{b^4}', 'b^4'],
    explanation: '(b^{-6} · b^{10}) / b^2 = b^4 / b^2 = b^2 -> (b^2)^{-1} = \\frac{1}{b^2}'
  },
  {
    id: 'ag-23',
    latex: '\\left[\\,\\dfrac{(4x^3y^{-5})^0 \\cdot y^{-2}}{y^{-6}}\\,\\right]^{-1}',
    correct: '\\frac{1}{y^4}',
    distractors: ['y^4', '\\frac{1}{4y^4}', '\\frac{1}{y^8}'],
    explanation: 'Paréntesis a la 0 es 1 -> (y^{-2} / y^{-6})^{-1} = (y^4)^{-1} = \\frac{1}{y^4}'
  },
  {
    id: 'ag-24',
    latex: '\\left\\{\\,\\dfrac{[\\,(x^{-2})^3 \\cdot x^9\\,]}{[\\,x^2 \\cdot x^{-1}\\,]}\\,\\right\\}^{-1}',
    correct: '\\frac{1}{x^2}',
    distractors: ['x^2', '\\frac{1}{x^4}', 'x^4'],
    explanation: 'Arriba x^{-6} · x^9 = x^3, abajo x^1 -> (x^3 / x^1)^{-1} = (x^2)^{-1} = \\frac{1}{x^2}'
  },
  {
    id: 'ag-25',
    latex: '\\left[\\,\\dfrac{(a^4b^{-1})^2 \\cdot b^2}{a^{10}}\\,\\right]^{-1}',
    correct: 'a^2',
    distractors: ['\\frac{1}{a^2}', 'a^2b^2', '\\frac{b^2}{a^2}'],
    explanation: 'b^{-2} · b^2 = 1; queda (a^8 / a^{10})^{-1} = (a^{-2})^{-1} = a^2'
  },
  {
    id: 'ag-26',
    latex: '\\left\\{\\,\\dfrac{[\\,(3^2)^{-1} \\cdot 3^5\\,]}{3^2}\\,\\right\\}^{-2}',
    correct: '\\frac{1}{9}',
    distractors: ['9', '\\frac{1}{3}', '\\frac{1}{81}'],
    explanation: '(3^{-2} · 3^5) / 3^2 = 3^3 / 3^2 = 3^1 -> 3^{-2} = \\frac{1}{9}'
  },
  {
    id: 'ag-27',
    latex: '\\left[\\,\\dfrac{(x^2y^{-3})^{-2}}{x^{-4}y^8}\\,\\right]^{-1}',
    correct: 'y^2',
    distractors: ['\\frac{1}{y^2}', 'x^8y^2', '\\frac{1}{y^{14}}'],
    explanation: 'Arriba x^{-4}y^6; cancelas x^{-4} -> (y^6 / y^8)^{-1} = (y^{-2})^{-1} = y^2'
  },
  {
    id: 'ag-28',
    latex: '\\left\\{\\,\\dfrac{[\\,(m^{-1}n^2)^3 \\cdot m^5\\,]}{n^4}\\,\\right\\}^{-1}',
    correct: '\\frac{1}{m^2n^2}',
    distractors: ['m^2n^2', '\\frac{n^2}{m^2}', '\\frac{1}{mn^2}'],
    explanation: 'Arriba m^{-3}n^6 · m^5 = m^2n^6; entre n^4 -> (m^2n^2)^{-1} = \\frac{1}{m^2n^2}'
  },
  {
    id: 'ag-29',
    latex: '\\left[\\,\\dfrac{(2a^{-3})^2 \\cdot a^8}{4a^4}\\,\\right]^{-1}',
    correct: 'a^2',
    distractors: ['\\frac{1}{a^2}', '2a^2', '\\frac{a^2}{2}'],
    explanation: '2^2 = 4 se cancela -> (a^{-6} · a^8 / a^4)^{-1} = (a^{-2})^{-1} = a^2'
  },
  {
    id: 'ag-30',
    latex: '\\left\\{\\,\\dfrac{[\\,(x^{-5} \\cdot x^7)^2\\,]}{[\\,(x^2)^2 \\cdot x^{-2}\\,]}\\,\\right\\}^{-3}',
    correct: '\\frac{1}{x^6}',
    distractors: ['x^6', '\\frac{1}{x^3}', 'x^3'],
    explanation: 'Arriba (x^2)^2 = x^4, abajo x^4 · x^{-2} = x^2 -> (x^2)^{-3} = x^{-6} = \\frac{1}{x^6}'
  }
];

export const QUESTIONS_AGRUPACION_LEYES: ArenaQuestion[] = RAW_AGRUPACION_ITEMS.map((item, idx) => {
  const keys = ['A', 'B', 'C', 'D'];
  const shift = idx % 4;
  const allTexts = [item.correct, ...item.distractors];
  const rotated = [0, 1, 2, 3].map((i) => allTexts[(i - shift + 4) % 4]);
  const correctKey = keys[shift];

  return {
    id: item.id,
    question: 'Simplifica (expresa el resultado sin exponentes negativos):',
    latex: item.latex,
    options: rotated.map((text, i) => ({
      key: keys[i],
      text,
      isCorrect: keys[i] === correctKey
    })),
    correctKey,
    explanation: item.explanation,
    inputType: 'options',
    optionsAreLatex: true
  };
});

export const DESAFIO_AGRUPACION_LEYES: ArenaChallenge = {
  id: 'desafio-agrupacion-leyes',
  title: 'DESAFÍO 13: AGRUPACIÓN Y LEYES DE EXPONENTES',
  shortTitle: 'Agrupación y Leyes',
  description: '30 ejercicios con paréntesis, corchetes y llaves aplicando leyes de exponentes. Expresa el resultado sin exponentes negativos.',
  totalExercises: 30,
  passingScore: 3,
  color: '#14B8A6',
  bgGradient: 'from-[#14B8A6] to-[#0D9488]',
  badgeBg: 'bg-[#FFE600] text-[#1E1E24]',
  questions: QUESTIONS_AGRUPACION_LEYES
};
