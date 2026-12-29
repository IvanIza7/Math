import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Delete, ChevronDown, CornerDownRight, X } from 'lucide-react';
import { MathView } from '../utils/math';
import { playSound } from '../utils/sound';

interface AlgebraicKeypadProps {
  value: string;
  onChange: (val: string) => void;
  disabled?: boolean;
  onEnter?: () => void;
  placeholder?: string;
}

type ExprNode =
  | { type: 'text'; id: string; value: string }
  | { type: 'frac'; id: string; num: string; den: string }
  | { type: 'sqrt'; id: string; degree?: string; body: string };

type CursorTarget =
  | { loc: 'end' }
  | { loc: 'frac'; id: string; field: 'num' | 'den' }
  | { loc: 'sqrt'; id: string };

let nodeCounter = 0;
const nextId = (prefix: string) => `${prefix}-${++nodeCounter}`;

function serializeNodes(nodes: ExprNode[]): string {
  return nodes
    .map((n) => {
      if (n.type === 'text') return n.value;
      if (n.type === 'frac') return `\\frac{${n.num}}{${n.den}}`;
      return n.degree ? `\\sqrt[${n.degree}]{${n.body}}` : `\\sqrt{${n.body}}`;
    })
    .join('');
}

/**
 * Inserts a character into a target string, handling superscript `^{...}` mode cleanly.
 */
function insertCharIntoField(current: string, char: string, isExpMode: boolean): string {
  if (!isExpMode) {
    return current + char;
  }
  // If already ends with ^{...}, insert before the closing brace
  const match = current.match(/\^\{([^{}]*)\}$/);
  if (match) {
    return current.slice(0, -1) + char + '}';
  }
  return current + `^{${char}}`;
}

/**
 * Deletes the last character (or LaTeX token like `\cdot `) from a field string.
 * Returns { nextValue, stillInExp }.
 */
function deleteCharFromField(
  current: string,
  isExpMode: boolean
): { nextValue: string; stillInExp: boolean } {
  if (!current) return { nextValue: '', stillInExp: false };

  if (isExpMode) {
    const match = current.match(/\^\{([^{}]*)\}$/);
    if (match) {
      const inner = match[1];
      if (inner.length <= 1) {
        return { nextValue: current.slice(0, -match[0].length), stillInExp: false };
      }
      return {
        nextValue: current.slice(0, -1 - 1) + '}',
        stillInExp: true,
      };
    }
  }

  // If ends with \cdot , remove the whole command
  if (current.endsWith('\\cdot ')) {
    return { nextValue: current.slice(0, -6), stillInExp: false };
  }
  if (current.endsWith('\\cdot')) {
    return { nextValue: current.slice(0, -5), stillInExp: false };
  }

  // If ends with ^{...} (exited exp mode previously), remove last char inside brace or whole empty ^{}
  const expMatch = current.match(/\^\{([^{}]*)\}$/);
  if (expMatch) {
    const inner = expMatch[1];
    if (inner.length <= 1) {
      return { nextValue: current.slice(0, -expMatch[0].length), stillInExp: false };
    }
    return {
      nextValue: current.slice(0, -2) + '}',
      stillInExp: false,
    };
  }

  return { nextValue: current.slice(0, -1), stillInExp: false };
}

export const AlgebraicKeypad: React.FC<AlgebraicKeypadProps> = ({
  value,
  onChange,
  disabled = false,
  onEnter,
  placeholder = 'Escribe tu respuesta...'
}) => {
  const [nodes, setNodes] = useState<ExprNode[]>([]);
  const [cursor, setCursor] = useState<CursorTarget>({ loc: 'end' });
  const [isExpMode, setIsExpMode] = useState<boolean>(false);
  const [openDrawer, setOpenDrawer] = useState<'letras' | 'signos' | 'algebra' | null>(null);

  // Reset internal AST when parent resets value to ''
  useEffect(() => {
    if (value === '' && nodes.length > 0) {
      setNodes([]);
      setCursor({ loc: 'end' });
      setIsExpMode(false);
    }
  }, [value, nodes.length]);

  const commitNodes = useCallback(
    (nextNodes: ExprNode[]) => {
      setNodes(nextNodes);
      onChange(serializeNodes(nextNodes));
    },
    [onChange]
  );

  const handleInsertChar = useCallback(
    (char: string) => {
      if (disabled) return;
      playSound('click');

      if (cursor.loc === 'frac') {
        const nextNodes = nodes.map((n) => {
          if (n.type === 'frac' && n.id === cursor.id) {
            return {
              ...n,
              [cursor.field]: insertCharIntoField(n[cursor.field], char, isExpMode),
            };
          }
          return n;
        });
        commitNodes(nextNodes);
        return;
      }

      if (cursor.loc === 'sqrt') {
        const nextNodes = nodes.map((n) => {
          if (n.type === 'sqrt' && n.id === cursor.id) {
            return {
              ...n,
              body: insertCharIntoField(n.body, char, isExpMode),
            };
          }
          return n;
        });
        commitNodes(nextNodes);
        return;
      }

      // Appending to end of root
      const last = nodes[nodes.length - 1];
      if (last && last.type === 'text') {
        const nextNodes = [
          ...nodes.slice(0, -1),
          { ...last, value: insertCharIntoField(last.value, char, isExpMode) },
        ];
        commitNodes(nextNodes);
      } else {
        const nextVal = insertCharIntoField('', char, isExpMode);
        commitNodes([...nodes, { type: 'text', id: nextId('t'), value: nextVal }]);
      }
    },
    [disabled, cursor, nodes, isExpMode, commitNodes]
  );

  const handleInsertFraction = useCallback(() => {
    if (disabled) return;
    playSound('click');
    setIsExpMode(false);

    // If currently at end and there is a trailing simple numerator atom (e.g. "8" or "x" after "+" or start),
    // promote that atom cleanly into the numerator and focus denominator.
    if (cursor.loc === 'end') {
      const last = nodes[nodes.length - 1];
      if (last && last.type === 'text' && last.value.length > 0) {
        // Match trailing simple expression after last +, -, =, (, or \cdot
        const m = last.value.match(/^(.*[+\-=(]|.*\\cdot\s*)?([a-zA-Z0-9^{}]+)$/);
        if (m && m[2]) {
          const prefix = m[1] || '';
          const grabbedNum = m[2];
          const fracId = nextId('f');
          const nextNodes = prefix
            ? [
                ...nodes.slice(0, -1),
                { ...last, value: prefix },
                { type: 'frac' as const, id: fracId, num: grabbedNum, den: '' },
              ]
            : [
                ...nodes.slice(0, -1),
                { type: 'frac' as const, id: fracId, num: grabbedNum, den: '' },
              ];
          commitNodes(nextNodes);
          setCursor({ loc: 'frac', id: fracId, field: 'den' });
          return;
        }
      }
    }

    // Otherwise insert blank editable fraction and focus numerator
    const fracId = nextId('f');
    const newFrac: ExprNode = { type: 'frac', id: fracId, num: '', den: '' };
    commitNodes([...nodes, newFrac]);
    setCursor({ loc: 'frac', id: fracId, field: 'num' });
  }, [disabled, cursor, nodes, commitNodes]);

  const handleInsertSqrt = useCallback(
    (degree?: string) => {
      if (disabled) return;
      playSound('click');
      setIsExpMode(false);
      const sqrtId = nextId('r');
      const newSqrt: ExprNode = { type: 'sqrt', id: sqrtId, degree, body: '' };
      commitNodes([...nodes, newSqrt]);
      setCursor({ loc: 'sqrt', id: sqrtId });
    },
    [disabled, nodes, commitNodes]
  );

  const handleDelete = useCallback(() => {
    if (disabled) return;
    playSound('click');

    if (cursor.loc === 'frac') {
      const target = nodes.find((n) => n.type === 'frac' && n.id === cursor.id);
      if (target && target.type === 'frac') {
        const currentStr = target[cursor.field];
        if (!currentStr) {
          // If both num & den are empty, delete the whole fraction node
          if (!target.num && !target.den) {
            const nextNodes = nodes.filter((n) => n.id !== cursor.id);
            commitNodes(nextNodes);
            setCursor({ loc: 'end' });
            setIsExpMode(false);
            return;
          }
          // If denominator is empty, move focus to numerator
          if (cursor.field === 'den') {
            setCursor({ loc: 'frac', id: cursor.id, field: 'num' });
            setIsExpMode(false);
            return;
          }
          return;
        }
        const { nextValue, stillInExp } = deleteCharFromField(currentStr, isExpMode);
        setIsExpMode(stillInExp);
        commitNodes(
          nodes.map((n) =>
            n.type === 'frac' && n.id === cursor.id ? { ...n, [cursor.field]: nextValue } : n
          )
        );
      }
      return;
    }

    if (cursor.loc === 'sqrt') {
      const target = nodes.find((n) => n.type === 'sqrt' && n.id === cursor.id);
      if (target && target.type === 'sqrt') {
        if (!target.body) {
          commitNodes(nodes.filter((n) => n.id !== cursor.id));
          setCursor({ loc: 'end' });
          setIsExpMode(false);
          return;
        }
        const { nextValue, stillInExp } = deleteCharFromField(target.body, isExpMode);
        setIsExpMode(stillInExp);
        commitNodes(
          nodes.map((n) =>
            n.type === 'sqrt' && n.id === cursor.id ? { ...n, body: nextValue } : n
          )
        );
      }
      return;
    }

    // At end of root
    if (nodes.length === 0) return;
    const last = nodes[nodes.length - 1];
    if (last.type === 'text') {
      const { nextValue, stillInExp } = deleteCharFromField(last.value, isExpMode);
      setIsExpMode(stillInExp);
      if (!nextValue) {
        commitNodes(nodes.slice(0, -1));
      } else {
        commitNodes([...nodes.slice(0, -1), { ...last, value: nextValue }]);
      }
    } else if (last.type === 'frac') {
      if (!last.num && !last.den) {
        commitNodes(nodes.slice(0, -1));
      } else {
        // Focus denominator (or numerator if den empty) to edit/delete inside fraction
        setCursor({ loc: 'frac', id: last.id, field: last.den ? 'den' : 'num' });
        setIsExpMode(false);
      }
    } else if (last.type === 'sqrt') {
      if (!last.body) {
        commitNodes(nodes.slice(0, -1));
      } else {
        setCursor({ loc: 'sqrt', id: last.id });
        setIsExpMode(false);
      }
    }
  }, [disabled, cursor, nodes, isExpMode, commitNodes]);

  const handleClear = useCallback(() => {
    if (disabled) return;
    playSound('click');
    setNodes([]);
    setCursor({ loc: 'end' });
    setIsExpMode(false);
    onChange('');
  }, [disabled, onChange]);

  const handleToggleSignAll = useCallback(() => {
    if (disabled) return;
    playSound('click');

    if (nodes.length === 0) {
      commitNodes([{ type: 'text', id: nextId('t'), value: '-' }]);
      return;
    }

    const first = nodes[0];
    const last = nodes[nodes.length - 1];

    // Check if entire expression is wrapped as -( ... )
    if (
      first.type === 'text' &&
      first.value.startsWith('-(') &&
      last.type === 'text' &&
      last.value.endsWith(')')
    ) {
      // Verify the '(' in '-(' closes only at the final ')'
      let depth = 0;
      let wrapsEntire = true;
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        if (n.type !== 'text') continue;
        const startJ = i === 0 ? 1 : 0; // start at '(' of '-('
        for (let j = startJ; j < n.value.length; j++) {
          const ch = n.value[j];
          if (ch === '(') depth++;
          else if (ch === ')') {
            depth--;
            const isVeryLastChar = i === nodes.length - 1 && j === n.value.length - 1;
            if (depth === 0 && !isVeryLastChar) {
              wrapsEntire = false;
              break;
            }
          }
        }
        if (!wrapsEntire) break;
      }

      if (wrapsEntire && depth === 0) {
        const nextNodes = nodes
          .map((n, idx) => {
            if (n.type !== 'text') return n;
            let val = n.value;
            if (idx === 0) val = val.slice(2);
            if (idx === nodes.length - 1) val = val.slice(0, -1);
            return { ...n, value: val };
          })
          .filter((n) => !(n.type === 'text' && n.value === ''));
        commitNodes(nextNodes);
        return;
      }
    }

    // Check if expression starts with '-' (single term / fraction / root)
    if (first.type === 'text' && first.value.startsWith('-')) {
      const restFirst = first.value.slice(1);
      const nextNodes =
        restFirst === ''
          ? nodes.slice(1)
          : [{ ...first, value: restFirst }, ...nodes.slice(1)];
      commitNodes(nextNodes);
      return;
    }

    // Otherwise expression is positive: strip leading '+' if any, then negate whole expression
    const cleanedNodes =
      first.type === 'text' && first.value.startsWith('+')
        ? first.value.slice(1) === ''
          ? nodes.slice(1)
          : [{ ...first, value: first.value.slice(1) }, ...nodes.slice(1)]
        : nodes;

    if (cleanedNodes.length === 0) {
      commitNodes([{ type: 'text', id: nextId('t'), value: '-' }]);
      return;
    }

    // Check if there is a top-level + or - inside the expression
    let depth = 0;
    let hasTopLevelAddSub = false;
    for (let i = 0; i < cleanedNodes.length; i++) {
      const n = cleanedNodes[i];
      if (n.type !== 'text') continue;
      for (let j = 0; j < n.value.length; j++) {
        const ch = n.value[j];
        if (ch === '(' || ch === '{') depth++;
        else if (ch === ')' || ch === '}') depth = Math.max(0, depth - 1);
        else if (depth === 0 && (ch === '+' || ch === '-')) {
          hasTopLevelAddSub = true;
          break;
        }
      }
      if (hasTopLevelAddSub) break;
    }

    if (hasTopLevelAddSub) {
      // Wrap whole expression in -( ... )
      let nextNodes = [...cleanedNodes];
      const f = nextNodes[0];
      if (f.type === 'text') {
        nextNodes[0] = { ...f, value: '-(' + f.value };
      } else {
        nextNodes = [{ type: 'text', id: nextId('t'), value: '-(' }, ...nextNodes];
      }
      const l = nextNodes[nextNodes.length - 1];
      if (l.type === 'text') {
        nextNodes[nextNodes.length - 1] = { ...l, value: l.value + ')' };
      } else {
        nextNodes = [...nextNodes, { type: 'text', id: nextId('t'), value: ')' }];
      }
      commitNodes(nextNodes);
    } else {
      // Single term / fraction / root: prepend '-'
      const f = cleanedNodes[0];
      if (f.type === 'text') {
        commitNodes([{ ...f, value: '-' + f.value }, ...cleanedNodes.slice(1)]);
      } else {
        commitNodes([{ type: 'text', id: nextId('t'), value: '-' }, ...cleanedNodes]);
      }
    }
  }, [disabled, nodes, commitNodes]);

  const handleExitBoxOrExp = useCallback(() => {
    playSound('click');
    if (isExpMode) {
      setIsExpMode(false);
      return;
    }
    if (cursor.loc !== 'end') {
      setCursor({ loc: 'end' });
    }
  }, [isExpMode, cursor.loc]);

  // Physical keyboard listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (disabled) return;
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;

      const key = e.key;
      if (/^[0-9]$/.test(key)) {
        e.preventDefault();
        handleInsertChar(key);
      } else if (/^[a-zA-Z]$/.test(key) && ['x', 'y', 'a', 'b', 'c', 'd', 'm', 'n', 'h', 'v', 't'].includes(key.toLowerCase())) {
        e.preventDefault();
        handleInsertChar(key.toLowerCase());
      } else if (['+', '-', '(', ')', '=', '.', '$', '%', ','].includes(key)) {
        e.preventDefault();
        handleInsertChar(key);
      } else if (key === '*') {
        e.preventDefault();
        handleInsertChar('\\cdot ');
      } else if (key === '^') {
        e.preventDefault();
        setIsExpMode((prev) => !prev);
      } else if (key === '/') {
        e.preventDefault();
        handleInsertFraction();
      } else if (key === 'Backspace') {
        e.preventDefault();
        handleDelete();
      } else if (key === 'ArrowUp' && cursor.loc === 'frac') {
        e.preventDefault();
        setIsExpMode(false);
        setCursor({ ...cursor, field: 'num' });
      } else if (key === 'ArrowDown' && cursor.loc === 'frac') {
        e.preventDefault();
        setIsExpMode(false);
        setCursor({ ...cursor, field: 'den' });
      } else if ((key === 'ArrowRight' || key === 'Escape') && (isExpMode || cursor.loc !== 'end')) {
        e.preventDefault();
        handleExitBoxOrExp();
      } else if (key === 'Enter') {
        e.preventDefault();
        if (isExpMode || cursor.loc !== 'end') {
          // If still inside an empty sub-box, exit; otherwise submit
          handleExitBoxOrExp();
        }
        onEnter?.();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    disabled,
    cursor,
    isExpMode,
    handleInsertChar,
    handleInsertFraction,
    handleDelete,
    handleExitBoxOrExp,
    onEnter,
  ]);

  const activeFieldHint = isExpMode
    ? 'Editando: Exponente ⁿ'
    : cursor.loc === 'frac'
    ? cursor.field === 'num'
      ? 'Editando: Numerador (toca abajo para denominador)'
      : 'Editando: Denominador (toca arriba para numerador)'
    : cursor.loc === 'sqrt'
    ? 'Editando: Dentro de la Raíz √'
    : 'Expresión principal';

  const lettersList = ['x', 'y', 'a', 'b', 'c', 'd', 'm', 'n', 'h', 'v', 't'];
  const signsList = [
    { label: '(', val: '(' },
    { label: ')', val: ')' },
    { label: '+', val: '+' },
    { label: '-', val: '-' },
    { label: '·', val: '\\cdot ' },
    { label: '=', val: '=' },
    { label: '$', val: '$' },
    { label: '%', val: '%' },
  ];

  return (
    <div className="w-full max-w-sm mx-auto flex flex-col items-center gap-2.5 select-none">
      {/* Interactive Visual Expression Display Box */}
      <div className="w-full bg-white border-3 border-[#1E1E24] rounded-2xl p-3 shadow-[4px_4px_0px_0px_#1E1E24] flex flex-col gap-2">
        {/* Status & Exit Pill Row */}
        <div className="flex items-center justify-between gap-2 border-b border-gray-100 pb-1.5">
          <span
            className={`text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full border ${
              isExpMode || cursor.loc !== 'end'
                ? 'bg-[#FFE600] text-[#1E1E24] border-[#1E1E24]'
                : 'bg-gray-100 text-[#4A4E69] border-gray-200'
            }`}
          >
            {activeFieldHint}
          </span>

          {(isExpMode || cursor.loc !== 'end') && !disabled && (
            <button
              onClick={handleExitBoxOrExp}
              className="flex items-center gap-1 px-2.5 py-0.5 bg-[#1E1E24] text-[#FFE600] rounded-full text-[10px] font-black uppercase cursor-pointer hover:bg-black transition-all"
            >
              <CornerDownRight className="w-3 h-3" />
              <span>{isExpMode ? 'Salir Exp' : 'Salir →'}</span>
            </button>
          )}
        </div>

        {/* Rendered Interactive Expression Area */}
        <div
          onClick={() => {
            if (!disabled && cursor.loc !== 'end') {
              setIsExpMode(false);
              setCursor({ loc: 'end' });
            }
          }}
          className="min-h-[60px] flex flex-wrap items-center justify-center gap-1.5 px-2 py-1 text-[#1E1E24] cursor-text"
        >
          {nodes.length === 0 ? (
            <span className="text-gray-300 font-bold text-sm">{placeholder}</span>
          ) : (
            nodes.map((node) => {
              if (node.type === 'text') {
                return (
                  <span
                    key={node.id}
                    className="text-2xl font-black font-mono tracking-wide inline-flex items-center"
                  >
                    <MathView latex={node.value} inline />
                  </span>
                );
              }

              if (node.type === 'frac') {
                const isEditingNum = cursor.loc === 'frac' && cursor.id === node.id && cursor.field === 'num';
                const isEditingDen = cursor.loc === 'frac' && cursor.id === node.id && cursor.field === 'den';

                return (
                  <div
                    key={node.id}
                    onClick={(e) => e.stopPropagation()}
                    className="relative inline-flex flex-col items-center mx-1 px-2 py-1 rounded-xl bg-[#F8FAFC] border-2 border-[#1E1E24]/30 group"
                  >
                    {/* Quick remove fraction button when hovered or active */}
                    {!disabled && (
                      <button
                        onClick={() => {
                          playSound('click');
                          commitNodes(nodes.filter((n) => n.id !== node.id));
                          if (cursor.loc === 'frac' && cursor.id === node.id) {
                            setCursor({ loc: 'end' });
                            setIsExpMode(false);
                          }
                        }}
                        className="absolute -top-2 -right-2 w-4 h-4 rounded-full bg-[#EF4444] text-white flex items-center justify-center text-[9px] font-black border border-[#1E1E24] opacity-80 hover:opacity-100 cursor-pointer"
                        title="Eliminar fracción"
                      >
                        <X className="w-2.5 h-2.5 stroke-[3]" />
                      </button>
                    )}

                    {/* Numerator Button (always clickable to edit) */}
                    <button
                      type="button"
                      disabled={disabled}
                      onClick={() => {
                        playSound('click');
                        setIsExpMode(false);
                        setCursor({ loc: 'frac', id: node.id, field: 'num' });
                      }}
                      className={`min-w-[36px] px-2 py-0.5 rounded-lg text-base font-black font-mono transition-all border-2 cursor-pointer ${
                        isEditingNum
                          ? 'bg-[#FFE600] text-[#1E1E24] border-[#1E1E24] shadow-[2px_2px_0px_0px_#1E1E24]'
                          : 'bg-white text-[#1E1E24] border-dashed border-gray-300 hover:border-[#1E1E24]'
                      }`}
                    >
                      {node.num ? (
                        <MathView latex={node.num} inline />
                      ) : (
                        <span className="text-[10px] text-gray-400">Num</span>
                      )}
                    </button>

                    {/* Fraction Bar */}
                    <div className="w-full min-w-[40px] h-[3px] bg-[#1E1E24] my-1 rounded-full" />

                    {/* Denominator Button (always clickable to edit) */}
                    <button
                      type="button"
                      disabled={disabled}
                      onClick={() => {
                        playSound('click');
                        setIsExpMode(false);
                        setCursor({ loc: 'frac', id: node.id, field: 'den' });
                      }}
                      className={`min-w-[36px] px-2 py-0.5 rounded-lg text-base font-black font-mono transition-all border-2 cursor-pointer ${
                        isEditingDen
                          ? 'bg-[#FFE600] text-[#1E1E24] border-[#1E1E24] shadow-[2px_2px_0px_0px_#1E1E24]'
                          : 'bg-white text-[#1E1E24] border-dashed border-gray-300 hover:border-[#1E1E24]'
                      }`}
                    >
                      {node.den ? (
                        <MathView latex={node.den} inline />
                      ) : (
                        <span className="text-[10px] text-gray-400">Den</span>
                      )}
                    </button>
                  </div>
                );
              }

              // sqrt node
              const isEditingSqrt = cursor.loc === 'sqrt' && cursor.id === node.id;
              return (
                <button
                  key={node.id}
                  type="button"
                  disabled={disabled}
                  onClick={(e) => {
                    e.stopPropagation();
                    playSound('click');
                    setIsExpMode(false);
                    setCursor({ loc: 'sqrt', id: node.id });
                  }}
                  className={`inline-flex items-center gap-1 px-2 py-1 rounded-xl border-2 text-lg font-black font-mono cursor-pointer transition-all ${
                    isEditingSqrt
                      ? 'bg-[#FFE600] text-[#1E1E24] border-[#1E1E24] shadow-[2px_2px_0px_0px_#1E1E24]'
                      : 'bg-[#F8FAFC] text-[#1E1E24] border-dashed border-gray-400 hover:border-[#1E1E24]'
                  }`}
                >
                  <span>{node.degree === '3' ? '∛' : '√'}</span>
                  <span className="border-t-2 border-[#1E1E24] px-1 min-w-[20px]">
                    {node.body ? <MathView latex={node.body} inline /> : <span className="text-[10px] text-gray-400">☐</span>}
                  </span>
                </button>
              );
            })
          )}

          {/* Blinking cursor indicator when at root end */}
          {cursor.loc === 'end' && !disabled && (
            <span
              className={`inline-block w-0.5 h-6 rounded-full animate-pulse ${
                isExpMode ? 'bg-[#a78bfa] -translate-y-2' : 'bg-[#1E1E24]'
              }`}
            />
          )}
        </div>
      </div>

      {/* Expandable Algebraic Item Buttons */}
      <div className="w-full grid grid-cols-4 gap-1.5">
        {/* Letras Drawer Button */}
        <button
          type="button"
          disabled={disabled}
          onClick={() => {
            playSound('click');
            setOpenDrawer((prev) => (prev === 'letras' ? null : 'letras'));
          }}
          className={`h-10 rounded-xl border-2 border-[#1E1E24] font-black text-[11px] uppercase tracking-wide flex items-center justify-center gap-1 transition-all cursor-pointer ${
            openDrawer === 'letras'
              ? 'bg-[#1E1E24] text-[#FFE600] shadow-none translate-x-0.5 translate-y-0.5'
              : 'bg-white text-[#1E1E24] shadow-[2px_2px_0px_0px_#1E1E24] hover:bg-gray-50'
          }`}
        >
          <span>abc</span>
          <ChevronDown className={`w-3.5 h-3.5 transition-transform ${openDrawer === 'letras' ? 'rotate-180' : ''}`} />
        </button>

        {/* Signos & Parentesis Drawer Button */}
        <button
          type="button"
          disabled={disabled}
          onClick={() => {
            playSound('click');
            setOpenDrawer((prev) => (prev === 'signos' ? null : 'signos'));
          }}
          className={`h-10 rounded-xl border-2 border-[#1E1E24] font-black text-[11px] uppercase tracking-wide flex items-center justify-center gap-1 transition-all cursor-pointer ${
            openDrawer === 'signos'
              ? 'bg-[#1E1E24] text-[#FFE600] shadow-none translate-x-0.5 translate-y-0.5'
              : 'bg-white text-[#1E1E24] shadow-[2px_2px_0px_0px_#1E1E24] hover:bg-gray-50'
          }`}
        >
          <span>( ) ±</span>
          <ChevronDown className={`w-3.5 h-3.5 transition-transform ${openDrawer === 'signos' ? 'rotate-180' : ''}`} />
        </button>

        {/* Exponentes / Raíz Drawer or Direct Toggle */}
        <button
          type="button"
          disabled={disabled}
          onClick={() => {
            playSound('click');
            setOpenDrawer((prev) => (prev === 'algebra' ? null : 'algebra'));
          }}
          className={`h-10 rounded-xl border-2 border-[#1E1E24] font-black text-[11px] uppercase tracking-wide flex items-center justify-center gap-1 transition-all cursor-pointer ${
            openDrawer === 'algebra' || isExpMode
              ? 'bg-[#a78bfa] text-white shadow-none translate-x-0.5 translate-y-0.5'
              : 'bg-[#a78bfa] text-white shadow-[2px_2px_0px_0px_#1E1E24] hover:opacity-95'
          }`}
        >
          <span>xⁿ · √</span>
          <ChevronDown className={`w-3.5 h-3.5 transition-transform ${openDrawer === 'algebra' ? 'rotate-180' : ''}`} />
        </button>

        {/* Editable Fraction Insert Button */}
        <button
          type="button"
          disabled={disabled}
          onClick={handleInsertFraction}
          className={`h-10 rounded-xl border-2 border-[#1E1E24] font-black text-xs flex items-center justify-center gap-1 transition-all cursor-pointer active:translate-x-0.5 active:translate-y-0.5 active:shadow-none ${
            cursor.loc === 'frac'
              ? 'bg-[#FFE600] text-[#1E1E24] shadow-[2px_2px_0px_0px_#1E1E24]'
              : 'bg-[#38BDF8] text-[#1E1E24] shadow-[2px_2px_0px_0px_#1E1E24]'
          }`}
          title="Insertar Fracción Editable"
        >
          <span>a/b</span>
        </button>
      </div>

      {/* Expandable Algebraic Drawer Panel */}
      <AnimatePresence>
        {openDrawer !== null && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="w-full overflow-hidden"
          >
            <div className="bg-[#1E1E24] border-2 border-[#1E1E24] rounded-2xl p-2.5 shadow-[3px_3px_0px_0px_#1E1E24]">
              {openDrawer === 'letras' && (
                <div className="grid grid-cols-6 gap-1.5">
                  {lettersList.map((ltr) => (
                    <button
                      key={ltr}
                      type="button"
                      disabled={disabled}
                      onClick={() => handleInsertChar(ltr)}
                      className="h-10 bg-white hover:bg-[#FFE600] text-[#1E1E24] border-2 border-[#1E1E24] rounded-xl font-mono font-black text-base shadow-[2px_2px_0px_0px_#000000] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none cursor-pointer transition-all"
                    >
                      {ltr}
                    </button>
                  ))}
                </div>
              )}

              {openDrawer === 'signos' && (
                <div className="grid grid-cols-4 gap-1.5">
                  {signsList.map((s) => (
                    <button
                      key={s.label}
                      type="button"
                      disabled={disabled}
                      onClick={() => handleInsertChar(s.val)}
                      className="h-10 bg-white hover:bg-[#FFE600] text-[#1E1E24] border-2 border-[#1E1E24] rounded-xl font-mono font-black text-base shadow-[2px_2px_0px_0px_#000000] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none cursor-pointer transition-all"
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
              )}

              {openDrawer === 'algebra' && (
                <div className="grid grid-cols-4 gap-1.5">
                  <button
                    type="button"
                    disabled={disabled}
                    onClick={() => {
                      playSound('click');
                      setIsExpMode((prev) => !prev);
                    }}
                    className={`h-10 rounded-xl border-2 border-[#1E1E24] font-black text-xs cursor-pointer transition-all ${
                      isExpMode
                        ? 'bg-[#FFE600] text-[#1E1E24]'
                        : 'bg-white text-[#1E1E24] hover:bg-[#FFE600]/80'
                    }`}
                  >
                    {isExpMode ? 'Exp: ON ✓' : 'xⁿ (Exp)'}
                  </button>
                  <button
                    type="button"
                    disabled={disabled}
                    onClick={() => {
                      playSound('click');
                      handleInsertChar('^{2}');
                    }}
                    className="h-10 bg-white hover:bg-[#FFE600] text-[#1E1E24] border-2 border-[#1E1E24] rounded-xl font-mono font-black text-sm cursor-pointer"
                  >
                    x²
                  </button>
                  <button
                    type="button"
                    disabled={disabled}
                    onClick={() => handleInsertSqrt()}
                    className="h-10 bg-white hover:bg-[#FFE600] text-[#1E1E24] border-2 border-[#1E1E24] rounded-xl font-mono font-black text-base cursor-pointer"
                    title="Raíz cuadrada"
                  >
                    √
                  </button>
                  <button
                    type="button"
                    disabled={disabled}
                    onClick={() => handleInsertSqrt('3')}
                    className="h-10 bg-white hover:bg-[#FFE600] text-[#1E1E24] border-2 border-[#1E1E24] rounded-xl font-mono font-black text-base cursor-pointer"
                    title="Raíz cúbica"
                  >
                    ∛
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Quick Sign & Operator Row (Always 1 tap away) */}
      <div className="w-full grid grid-cols-6 gap-1.5">
        <button
          type="button"
          disabled={disabled}
          onClick={handleToggleSignAll}
          className={`h-9 border-2 border-[#1E1E24] rounded-xl font-black text-sm shadow-[2px_2px_0px_0px_#1E1E24] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none cursor-pointer transition-all ${
            value.startsWith('-') ? 'bg-[#FFE600] text-[#1E1E24]' : 'bg-[#F8FAFC] text-[#1E1E24]'
          }`}
          title="Invertir signo de toda la expresión (+/-)"
        >
          ±
        </button>
        <button
          type="button"
          disabled={disabled}
          onClick={() => handleInsertChar('+')}
          className="h-9 bg-[#F8FAFC] border-2 border-[#1E1E24] rounded-xl font-black text-base text-[#1E1E24] shadow-[2px_2px_0px_0px_#1E1E24] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none cursor-pointer"
        >
          +
        </button>
        <button
          type="button"
          disabled={disabled}
          onClick={() => handleInsertChar('-')}
          className="h-9 bg-[#F8FAFC] border-2 border-[#1E1E24] rounded-xl font-black text-base text-[#1E1E24] shadow-[2px_2px_0px_0px_#1E1E24] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none cursor-pointer"
        >
          −
        </button>
        <button
          type="button"
          disabled={disabled}
          onClick={() => {
            playSound('click');
            setIsExpMode((prev) => !prev);
          }}
          className={`h-9 border-2 border-[#1E1E24] rounded-xl font-black text-xs shadow-[2px_2px_0px_0px_#1E1E24] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none cursor-pointer transition-all ${
            isExpMode ? 'bg-[#FFE600] text-[#1E1E24]' : 'bg-[#F8FAFC] text-[#1E1E24]'
          }`}
          title="Activar/Desactivar Exponente"
        >
          xⁿ
        </button>
        <button
          type="button"
          disabled={disabled}
          onClick={handleExitBoxOrExp}
          className="h-9 bg-[#F8FAFC] border-2 border-[#1E1E24] rounded-xl font-black text-xs text-[#1E1E24] shadow-[2px_2px_0px_0px_#1E1E24] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none cursor-pointer"
          title="Salir de fracción / exponente"
        >
          →
        </button>
        <button
          type="button"
          disabled={disabled}
          onClick={handleClear}
          className="h-9 bg-[#F1F5F9] hover:bg-gray-200 border-2 border-[#1E1E24] rounded-xl font-black text-[10px] uppercase text-[#1E1E24] shadow-[2px_2px_0px_0px_#1E1E24] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none cursor-pointer"
          title="Limpiar todo"
        >
          AC
        </button>
      </div>

      {/* Main 3-Column Numeric Keypad */}
      <div className="w-full grid grid-cols-3 gap-2">
        {[7, 8, 9, 4, 5, 6, 1, 2, 3].map((num) => (
          <button
            key={num}
            type="button"
            onClick={() => handleInsertChar(num.toString())}
            disabled={disabled}
            className="h-12 bg-white border-2 border-[#1E1E24] rounded-xl text-xl font-black text-[#1E1E24] shadow-[3px_3px_0px_0px_#1E1E24] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none hover:bg-gray-50 transition-all cursor-pointer disabled:opacity-50"
          >
            {num}
          </button>
        ))}

        <button
          type="button"
          onClick={handleDelete}
          disabled={disabled}
          className="h-12 bg-rose-100 border-2 border-[#1E1E24] rounded-xl flex items-center justify-center text-[#EF4444] shadow-[3px_3px_0px_0px_#1E1E24] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition-all cursor-pointer disabled:opacity-50"
          title="Borrar"
        >
          <Delete size={20} />
        </button>

        <button
          type="button"
          onClick={() => handleInsertChar('0')}
          disabled={disabled}
          className="h-12 bg-white border-2 border-[#1E1E24] rounded-xl text-xl font-black text-[#1E1E24] shadow-[3px_3px_0px_0px_#1E1E24] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none hover:bg-gray-50 transition-all cursor-pointer disabled:opacity-50"
        >
          0
        </button>

        <button
          type="button"
          onClick={() => handleInsertChar('.')}
          disabled={disabled}
          className="h-12 bg-gray-100 border-2 border-[#1E1E24] rounded-xl text-2xl font-black text-[#1E1E24] shadow-[3px_3px_0px_0px_#1E1E24] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none hover:bg-gray-200 transition-all cursor-pointer disabled:opacity-50"
          title="Punto decimal"
        >
          .
        </button>
      </div>
    </div>
  );
};
