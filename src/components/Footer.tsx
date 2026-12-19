import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Copy, Check, Mail, ArrowUpRight, Gamepad2 } from 'lucide-react';
import { SPRING_BOUNCE } from './MotionPrimitives';

const EMAIL = 'kohma0714.t@gmail.com';
const GITHUB = 'https://github.com/kohma0714t-arch';
const X_URL = 'https://x.com/komaoaap';

interface FooterProps {
  onOpenGame: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenGame }) => {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      /* fallback: mailto remains available */
    }
  };

  return (
    <footer id="contact" className="mt-24 sm:mt-36 border-t-2 border-ink bg-surface">
      <div className="wrap py-16 sm:py-24">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h2 className="h-2-craft text-ink">Contact</h2>
            <p className="mt-4 max-w-[54ch] text-base text-muted">
              制作物のフィードバックや開発に関するご相談、学生エンジニア同士の情報交換など、お気軽にご連絡ください。
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <div className="relative">
                <motion.button
                  type="button"
                  onClick={copyEmail}
                  whileHover={{ y: -2 }}
                  whileTap={{ y: 2, scale: 0.96 }}
                  transition={SPRING_BOUNCE}
                  className="toy-btn-primary"
                >
                  {copied ? <Check size={16} /> : <Copy size={16} />}
                  <span>{EMAIL}</span>
                </motion.button>

                <AnimatePresence>
                  {copied && (
                    <motion.span
                      role="status"
                      initial={{ opacity: 0, y: 8, scale: 0.85 }}
                      animate={{ opacity: 1, y: -12, scale: 1 }}
                      exit={{ opacity: 0, y: -18, scale: 0.9 }}
                      transition={SPRING_BOUNCE}
                      className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border-2 border-ink bg-tangerine px-3 py-1 text-xs font-bold text-ink shadow-craft"
                    >
                      コピーしました
                    </motion.span>
                  )}
                </AnimatePresence>
              </div>

              <motion.a
                href={`mailto:${EMAIL}`}
                whileHover={{ y: -2 }}
                whileTap={{ y: 2, scale: 0.96 }}
                transition={SPRING_BOUNCE}
                className="toy-btn-secondary"
              >
                <Mail size={16} />
                <span>メールを開く</span>
              </motion.a>

              <motion.a
                href={GITHUB}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -2 }}
                whileTap={{ y: 2, scale: 0.96 }}
                transition={SPRING_BOUNCE}
                className="toy-btn-secondary"
              >
                <span>GitHub</span>
                <ArrowUpRight size={16} />
              </motion.a>

              <motion.a
                href={X_URL}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -2 }}
                whileTap={{ y: 2, scale: 0.96 }}
                transition={SPRING_BOUNCE}
                className="toy-btn-secondary"
              >
                <span>X</span>
                <ArrowUpRight size={16} />
              </motion.a>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col items-start lg:items-end justify-end gap-4">
            <motion.button
              type="button"
              onClick={onOpenGame}
              whileHover={{ y: -2, rotate: -1 }}
              whileTap={{ scale: 0.95 }}
              transition={SPRING_BOUNCE}
              className="inline-flex items-center gap-2 rounded-xl border-2 border-ink bg-paper px-4 py-2.5 text-xs font-bold text-ink shadow-craft cursor-pointer hover:bg-tangerine transition-colors"
            >
              <Gamepad2 size={15} />
              <span>息抜きにミニゲームで遊ぶ</span>
            </motion.button>
            <p className="text-xs text-muted">
              ヒント: キーボードで「↑↑↓↓←→←→BA」でも開きます
            </p>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-ink/15 pt-6 sm:flex-row sm:items-center sm:justify-between text-xs text-muted">
          <p>&copy; 2026 koma</p>
          <div className="flex gap-6 font-medium text-ink">
            <Link to="/" className="hover:text-cobalt transition-colors">Home</Link>
            <Link to="/works" className="hover:text-cobalt transition-colors">Works</Link>
            <Link to="/about" className="hover:text-cobalt transition-colors">About me</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
