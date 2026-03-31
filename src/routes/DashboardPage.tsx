import { motion } from 'framer-motion';
import { phases } from '@/data/phases';
import { badges } from '@/data/badges';
import { useProgressStore } from '@/stores/useProgressStore';
import { Card } from '@/components/ui/Card';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { BadgeItem } from '@/components/ui/Badge';

export function DashboardPage() {
  const progress = useProgressStore((s) => s.progress);
  const getPhaseCompletion = useProgressStore((s) => s.getPhaseCompletion);
  const getOverallCompletion = useProgressStore((s) => s.getOverallCompletion);

  const allLessons = phases.flatMap((p) => p.lessons);
  const overallCompletion = getOverallCompletion();

  const stats = [
    {
      label: '完了レッスン',
      value: `${progress.completedLessons.length}/${allLessons.length}`,
      icon: '📚',
    },
    {
      label: '達成率',
      value: `${overallCompletion}%`,
      icon: '📊',
    },
    {
      label: '学習ストリーク',
      value: `${progress.streak.currentStreak}日`,
      icon: '🔥',
    },
    {
      label: '獲得バッジ',
      value: `${progress.badges.length}/${badges.length}`,
      icon: '🏅',
    },
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-text-primary mb-6">進捗ダッシュボード</h1>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <Card className="text-center">
                <span className="text-2xl block mb-2">{stat.icon}</span>
                <span className="text-2xl font-bold text-text-primary block">
                  {stat.value}
                </span>
                <span className="text-sm text-text-muted">{stat.label}</span>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Phase Progress */}
        <Card className="mb-8">
          <h2 className="text-lg font-semibold text-text-primary mb-4">Phase別の進捗</h2>
          <div className="space-y-4">
            {phases.map((phase) => {
              const completion = getPhaseCompletion(phase.id);
              const phaseCompleted = phase.lessons.filter((l) =>
                progress.completedLessons.includes(l.id)
              ).length;

              return (
                <div key={phase.id}>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span>{phase.icon}</span>
                      <span className="text-sm font-medium text-text-primary">
                        {phase.title}
                      </span>
                    </div>
                    <span className="text-sm text-text-muted">
                      {phaseCompleted}/{phase.lessons.length}
                    </span>
                  </div>
                  <ProgressBar
                    value={completion}
                    color={completion === 100 ? 'success' : 'primary'}
                  />
                </div>
              );
            })}
          </div>
        </Card>

        {/* Streak Info */}
        <Card className="mb-8">
          <h2 className="text-lg font-semibold text-text-primary mb-4">学習ストリーク</h2>
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <span className="text-3xl font-bold text-primary-600 block">
                {progress.streak.currentStreak}
              </span>
              <span className="text-sm text-text-muted">現在の連続日数</span>
            </div>
            <div>
              <span className="text-3xl font-bold text-accent-600 block">
                {progress.streak.longestStreak}
              </span>
              <span className="text-sm text-text-muted">最長記録</span>
            </div>
            <div>
              <span className="text-3xl font-bold text-success-600 block">
                {progress.activeDates.length}
              </span>
              <span className="text-sm text-text-muted">累計学習日数</span>
            </div>
          </div>
        </Card>

        {/* Badges */}
        <Card>
          <h2 className="text-lg font-semibold text-text-primary mb-4">バッジコレクション</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {badges.map((badge) => (
              <BadgeItem
                key={badge.id}
                icon={badge.icon}
                title={badge.title}
                description={badge.description}
                earned={progress.badges.includes(badge.id)}
              />
            ))}
          </div>
        </Card>
      </motion.div>
    </div>
  );
}
