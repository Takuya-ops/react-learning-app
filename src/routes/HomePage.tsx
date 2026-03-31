import { Link } from 'react-router';
import { motion } from 'framer-motion';
import { phases } from '@/data/phases';
import { hasLessonContent } from '@/data/lessons';
import { useProgressStore } from '@/stores/useProgressStore';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { ProgressBar } from '@/components/ui/ProgressBar';

export function HomePage() {
  const getOverallCompletion = useProgressStore((s) => s.getOverallCompletion);
  const getPhaseCompletion = useProgressStore((s) => s.getPhaseCompletion);
  const getNextLesson = useProgressStore((s) => s.getNextLesson);
  const isLessonCompleted = useProgressStore((s) => s.isLessonCompleted);
  const completedLessons = useProgressStore((s) => s.progress.completedLessons);

  const overallCompletion = getOverallCompletion();
  const nextLessonId = getNextLesson();
  const allLessons = phases.flatMap((p) => p.lessons);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12"
      >
        <h1 className="text-4xl font-bold text-text-primary mb-4">
          Reactを、ゼロから実力に。
        </h1>
        <p className="text-lg text-text-secondary max-w-2xl mx-auto mb-6">
          座学で理解 → 手を動かして体得 → 実践アプリで実力がつく。
          初心者がReactでアプリを作れるようになるまでの学習プラットフォームです。
        </p>

        {/* Overall Progress */}
        <Card className="max-w-md mx-auto">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-medium text-text-primary">全体の進捗</span>
            <span className="text-sm text-text-muted">
              {completedLessons.length} / {allLessons.length} レッスン完了
            </span>
          </div>
          <ProgressBar value={overallCompletion} size="lg" showLabel />
        </Card>
      </motion.div>

      {/* Next Lesson Card */}
      {nextLessonId && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-12"
        >
          <Card className="bg-primary-50 border-primary-200">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs font-medium text-primary-600 uppercase tracking-wide">
                  次のレッスン
                </span>
                <h3 className="text-lg font-semibold text-text-primary mt-1">
                  {allLessons.find((l) => l.id === nextLessonId)?.title}
                </h3>
                <p className="text-sm text-text-secondary mt-1">
                  {allLessons.find((l) => l.id === nextLessonId)?.description}
                </p>
              </div>
              <Link to={`/lesson/${nextLessonId}`}>
                <Button variant="primary" size="lg">
                  学習を始める →
                </Button>
              </Link>
            </div>
          </Card>
        </motion.div>
      )}

      {/* Phase Map */}
      <div className="space-y-8">
        {phases.map((phase, phaseIndex) => {
          const completion = getPhaseCompletion(phase.id);
          return (
            <motion.div
              key={phase.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + phaseIndex * 0.1 }}
            >
              <Card>
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-2xl">{phase.icon}</span>
                  <div className="flex-1">
                    <h2 className="text-lg font-bold text-text-primary">{phase.title}</h2>
                    <p className="text-sm text-text-secondary">{phase.description}</p>
                  </div>
                  <div className="text-right">
                    <span className="text-sm font-medium text-text-primary">{completion}%</span>
                    <ProgressBar value={completion} size="sm" color="success" />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {phase.lessons.map((lesson) => {
                    const completed = isLessonCompleted(lesson.id);
                    const available = hasLessonContent(lesson.id);
                    return (
                      <Link
                        key={lesson.id}
                        to={available ? `/lesson/${lesson.id}` : '#'}
                        className={`no-underline ${!available ? 'cursor-not-allowed' : ''}`}
                      >
                        <div
                          className={`flex items-center gap-3 p-3 rounded-lg border transition-all ${
                            completed
                              ? 'bg-success-50 border-green-200'
                              : available
                                ? 'bg-white border-border hover:border-primary-300 hover:shadow-sm'
                                : 'bg-gray-50 border-gray-200 opacity-60'
                          }`}
                        >
                          <span
                            className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                              completed
                                ? 'bg-success-500 text-white'
                                : available
                                  ? 'bg-primary-100 text-primary-700'
                                  : 'bg-gray-200 text-text-muted'
                            }`}
                          >
                            {completed ? '✓' : lesson.order}
                          </span>
                          <div className="flex-1 min-w-0">
                            <span
                              className={`text-sm font-medium block ${
                                completed ? 'text-green-700' : 'text-text-primary'
                              }`}
                            >
                              {lesson.title}
                            </span>
                            <span className="text-xs text-text-muted">
                              {lesson.estimatedMinutes}分
                              {!available && ' ・ 準備中'}
                            </span>
                          </div>
                          <span className="text-xs text-text-muted">
                            {'★'.repeat(lesson.difficulty)}
                          </span>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </Card>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
