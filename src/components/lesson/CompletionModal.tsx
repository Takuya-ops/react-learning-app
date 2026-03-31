import { motion } from 'framer-motion';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import type { LessonMeta } from '@/types/lesson';

interface CompletionModalProps {
  isOpen: boolean;
  onClose: () => void;
  lesson: LessonMeta;
  nextLesson?: LessonMeta;
  onNext?: () => void;
}

export function CompletionModal({
  isOpen,
  onClose,
  lesson,
  nextLesson,
  onNext,
}: CompletionModalProps) {
  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <div className="text-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', damping: 10, stiffness: 200, delay: 0.2 }}
          className="text-6xl mb-4"
        >
          🎉
        </motion.div>
        <h2 className="text-xl font-bold text-text-primary mb-2">レッスン完了！</h2>
        <p className="text-text-secondary mb-6">
          「{lesson.title}」を完了しました。
        </p>

        <div className="flex gap-3 justify-center">
          <Button variant="secondary" onClick={onClose}>
            閉じる
          </Button>
          {nextLesson && onNext && (
            <Button variant="primary" onClick={onNext}>
              次のレッスンへ →
            </Button>
          )}
        </div>
      </div>
    </Modal>
  );
}
