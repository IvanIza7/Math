import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Play, CheckCircle2, Keyboard, ListChecks, Sparkles } from 'lucide-react';
import { ArenaChallenge } from '../data/arenaChallengesData';
import { playSound } from '../utils/sound';

export type ArenaDifficultyMode = 'facil' | 'dificil';

interface ArenaDifficultyModalProps {
  isOpen: boolean;
  challenge: ArenaChallenge | null;
  onClose: () => void;
  onStart: (challenge: ArenaChallenge, mode: ArenaDifficultyMode) => void;
}

export const ArenaDifficultyModal: React.FC<ArenaDifficultyModalProps> = ({
  isOpen,
  challenge,
  onClose,
  onStart,
}) => {
  const [selectedMode, setSelectedMode] = useState<ArenaDifficultyMode>('facil');

  if (!isOpen || !challenge) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/55 backdrop-blur-md font-jakarta overflow-y-auto">
        {/* Clickable Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => {
            playSound('click');
            onClose();
          }}
          className="fixed inset-0"
        />

        {/* Modal Container */}
        <motion.div
          initial={{ scale: 0.94, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.94, opacity: 0, y: 20 }}
          transition={{ type: 'spring', damping: 24, stiffness: 300 }}
          onClick={(e) => e.stopPropagation()}
          className="relative z-10 w-full max-w-lg bg-[#F8FAFC] rounded-[32px] border-4 border-[#1E1E24] shadow-[8px_8px_0px_0px_#1E1E24] overflow-hidden flex flex-col my-auto max-h-[92vh]"
        >
          {/* Header */}
          <div
            className="px-6 pt-5 pb-4 border-b-4 border-[#1E1E24] relative flex items-center justify-between text-[#1E1E24]"
            style={{ backgroundColor: challenge.color || '#F7CA38' }}
          >
            <div className="flex items-center gap-3 min-w-0 pr-2">
              <div className="w-11 h-11 rounded-2xl bg-white border-2 border-[#1E1E24] flex items-center justify-center text-xl shadow-[2px_2px_0px_0px_#1E1E24] shrink-0">
                ⚡
              </div>
              <div className="min-w-0">
                <span className="text-[10px] font-black uppercase tracking-wider text-white bg-[#1E1E24]/80 px-2.5 py-0.5 rounded-full inline-block mb-1">
                  Desafío · 5 Preguntas
                </span>
                <h2 className="text-lg sm:text-xl font-black uppercase tracking-tight text-white drop-shadow-xs leading-tight line-clamp-2">
                  {challenge.shortTitle}
                </h2>
              </div>
            </div>

            <button
              onClick={() => {
                playSound('click');
                onClose();
              }}
              className="w-10 h-10 bg-white border-2 border-[#1E1E24] rounded-full flex items-center justify-center cursor-pointer hover:bg-gray-100 active:translate-y-0.5 active:translate-x-0.5 shadow-[2px_2px_0px_0px_#1E1E24] transition-all shrink-0"
              title="Cerrar"
            >
              <X className="w-5 h-5 text-[#1E1E24]" />
            </button>
          </div>

          {/* Body */}
          <div className="p-5 sm:p-6 space-y-4 overflow-y-auto">
            <div className="bg-white border-2 border-[#1E1E24] rounded-2xl p-3.5 text-xs font-bold text-[#4A4E69] flex items-center justify-between gap-3">
              <span className="leading-snug">{challenge.description}</span>
              <span className="px-2.5 py-1 bg-[#FFE600] text-[#1E1E24] border border-[#1E1E24] rounded-xl font-black text-[10px] uppercase shrink-0">
                Meta 3/5
              </span>
            </div>

            <div className="space-y-3">
              <span className="text-[11px] font-black uppercase tracking-wider text-[#8A909F] block">
                Elige la Dificultad del Desafío:
              </span>

              {/* Fácil: Opción Múltiple */}
              <motion.div
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                onClick={() => {
                  playSound('click');
                  setSelectedMode('facil');
                }}
                className={`p-4 rounded-2xl border-3 transition-all cursor-pointer flex items-center justify-between gap-3 ${
                  selectedMode === 'facil'
                    ? 'border-[#1E1E24] bg-white shadow-[4px_4px_0px_0px_#22C55E]'
                    : 'border-[#1E1E24]/25 bg-white/70 hover:border-[#1E1E24]/60'
                }`}
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-12 h-12 rounded-2xl bg-[#22C55E] text-white border-2 border-[#1E1E24] flex items-center justify-center shrink-0 shadow-[2px_2px_0px_0px_#1E1E24]">
                    <ListChecks className="w-6 h-6" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h4 className="font-black text-base text-[#1E1E24]">
                        Fácil
                      </h4>
                      <span className="text-[9px] font-black uppercase px-2 py-0.5 rounded-full border border-[#1E1E24] bg-[#22C55E] text-white">
                        Opción Múltiple
                      </span>
                    </div>
                    <p className="text-xs font-bold text-[#4A4E69] mt-0.5">
                      Elige la respuesta correcta entre 4 opciones (A, B, C, D).
                    </p>
                  </div>
                </div>

                <div
                  className={`w-6 h-6 rounded-full border-2 border-[#1E1E24] flex items-center justify-center shrink-0 ${
                    selectedMode === 'facil' ? 'bg-[#22C55E]' : 'bg-white'
                  }`}
                >
                  {selectedMode === 'facil' && <div className="w-2.5 h-2.5 rounded-full bg-white" />}
                </div>
              </motion.div>

              {/* Difícil: Teclado Algebraico */}
              <motion.div
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                onClick={() => {
                  playSound('click');
                  setSelectedMode('dificil');
                }}
                className={`p-4 rounded-2xl border-3 transition-all cursor-pointer flex items-center justify-between gap-3 ${
                  selectedMode === 'dificil'
                    ? 'border-[#1E1E24] bg-white shadow-[4px_4px_0px_0px_#F97316]'
                    : 'border-[#1E1E24]/25 bg-white/70 hover:border-[#1E1E24]/60'
                }`}
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-12 h-12 rounded-2xl bg-[#F97316] text-white border-2 border-[#1E1E24] flex items-center justify-center shrink-0 shadow-[2px_2px_0px_0px_#1E1E24]">
                    <Keyboard className="w-6 h-6" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h4 className="font-black text-base text-[#1E1E24]">
                        Difícil
                      </h4>
                      <span className="text-[9px] font-black uppercase px-2 py-0.5 rounded-full border border-[#1E1E24] bg-[#FFE600] text-[#1E1E24]">
                        Teclado Algebraico
                      </span>
                    </div>
                    <p className="text-xs font-bold text-[#4A4E69] mt-0.5">
                      Escribe el resultado exacto usando letras, paréntesis, exponentes, fracciones editables y signos.
                    </p>
                  </div>
                </div>

                <div
                  className={`w-6 h-6 rounded-full border-2 border-[#1E1E24] flex items-center justify-center shrink-0 ${
                    selectedMode === 'dificil' ? 'bg-[#F97316]' : 'bg-white'
                  }`}
                >
                  {selectedMode === 'dificil' && <div className="w-2.5 h-2.5 rounded-full bg-white" />}
                </div>
              </motion.div>
            </div>

            {/* Launch Button */}
            <div className="pt-2">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  playSound('click');
                  onStart(challenge, selectedMode);
                }}
                className="w-full py-4 bg-[#BAFF29] hover:bg-[#A6F516] text-[#1E1E24] border-3 border-[#1E1E24] rounded-2xl shadow-[4px_4px_0px_0px_#1E1E24] font-black text-sm uppercase tracking-wider transition-all cursor-pointer flex items-center justify-center gap-2 active:translate-y-1 active:translate-x-1 active:shadow-none"
              >
                <Play className="w-5 h-5 fill-[#1E1E24]" />
                <span>
                  Iniciar {selectedMode === 'facil' ? 'Modo Fácil' : 'Modo Difícil'} (5 Preguntas)
                </span>
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
