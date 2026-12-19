import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles } from 'lucide-react';
import { JumpGame } from './JumpGame';
import { SPRING_BOUNCE } from './MotionPrimitives';

interface MiniGameModalProps {
  open: boolean;
  cheat: boolean;
  onClose: () => void;
}

export const MiniGameModal: React.FC<MiniGameModalProps> = ({ open, cheat, onClose }) => {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/45 p-4 backdrop-blur-[2px]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="minigame-title"
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 16 }}
            transition={SPRING_BOUNCE}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl rounded-2xl border-2 border-ink bg-surface p-5 sm:p-7 shadow-craft-lg"
          >
            <div className="mb-4 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2.5">
                <h2 id="minigame-title" className="h-3-craft text-ink">
                  息抜きミニゲーム
                </h2>
                {cheat && (
                  <span className="inline-flex items-center gap-1 rounded-full border-2 border-ink bg-tangerine px-2.5 py-0.5 text-xs font-bold text-ink">
                    <Sparkles size={12} /> 無敵モード
                  </span>
                )}
              </div>
              <motion.button
                type="button"
                aria-label="ミニゲームを閉じる"
                onClick={onClose}
                whileHover={{ rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                transition={SPRING_BOUNCE}
                className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-ink bg-paper text-ink hover:bg-tangerine cursor-pointer"
              >
                <X size={16} />
              </motion.button>
            </div>

            <JumpGame cheat={cheat} />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
