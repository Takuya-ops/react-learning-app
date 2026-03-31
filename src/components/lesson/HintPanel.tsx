import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/Button';

interface HintPanelProps {
  hints: string[];
}

export function HintPanel({ hints }: HintPanelProps) {
  const [revealedCount, setRevealedCount] = useState(0);

  if (hints.length === 0) return null;

  const handleRevealNext = () => {
    setRevealedCount((prev) => Math.min(prev + 1, hints.length));
  };

  return (
    <div className="mt-6 border-t border-border pt-4">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-semibold text-text-primary">
          ヒント ({revealedCount}/{hints.length})
        </h3>
        {revealedCount < hints.length && (
          <Button variant="ghost" size="sm" onClick={handleRevealNext}>
            💡 ヒント{revealedCount + 1}を見る
          </Button>
        )}
      </div>

      <AnimatePresence>
        {hints.slice(0, revealedCount).map((hint, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="mb-2"
          >
            <div className="bg-warning-50 border border-yellow-200 rounded-lg p-3">
              <span className="text-xs font-medium text-yellow-700 block mb-1">
                ヒント {index + 1}
              </span>
              <p className="text-sm text-text-secondary m-0">{hint}</p>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
