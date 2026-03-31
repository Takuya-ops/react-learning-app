import { useState } from 'react';
import { useParams, useNavigate } from 'react-router';
import { getLessonContent } from '@/data/lessons';
import { getAdjacentLessons, getPhaseByLessonId } from '@/data/phases';
import { useProgressStore } from '@/stores/useProgressStore';
import { MarkdownViewer } from '@/components/lesson/MarkdownViewer';
import { CodeEditor } from '@/components/lesson/CodeEditor';
import { HintPanel } from '@/components/lesson/HintPanel';
import { LessonNav } from '@/components/lesson/LessonNav';
import { CompletionModal } from '@/components/lesson/CompletionModal';
import { Button } from '@/components/ui/Button';
import { Link } from 'react-router';

export function LessonPage() {
  const { lessonId } = useParams<{ lessonId: string }>();
  const navigate = useNavigate();
  const [showSolution, setShowSolution] = useState(false);
  const [showCompletion, setShowCompletion] = useState(false);

  const completeLesson = useProgressStore((s) => s.completeLesson);
  const isCompleted = useProgressStore((s) => s.isLessonCompleted);

  if (!lessonId) return <NotFound />;

  const lesson = getLessonContent(lessonId);
  if (!lesson) return <NotFound />;

  const phase = getPhaseByLessonId(lessonId);
  const { prev, next } = getAdjacentLessons(lessonId);
  const completed = isCompleted(lessonId);

  const handleComplete = () => {
    completeLesson(lessonId);
    setShowCompletion(true);
  };

  const handleNext = () => {
    setShowCompletion(false);
    if (next) {
      navigate(`/lesson/${next.id}`);
    }
  };

  const activeFiles = showSolution ? lesson.solutionCode : lesson.initialCode;

  return (
    <div className="min-h-screen">
      {/* Breadcrumb */}
      <div className="bg-surface-secondary border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex items-center gap-2 text-sm text-text-muted">
            <Link to="/" className="hover:text-text-primary no-underline text-text-muted">
              ホーム
            </Link>
            <span>/</span>
            {phase && <span>{phase.title}</span>}
            <span>/</span>
            <span className="text-text-primary font-medium">{lesson.meta.title}</span>
            {completed && <span className="ml-2 text-success-500">✓ 完了</span>}
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left pane - Explanation */}
          <div className="overflow-y-auto max-h-[calc(100vh-12rem)]">
            <div className="flex items-center gap-2 mb-4">
              <span className="bg-primary-100 text-primary-700 text-xs font-medium px-2 py-1 rounded">
                {lesson.meta.estimatedMinutes}分
              </span>
              <span className="text-xs text-text-muted">
                {'★'.repeat(lesson.meta.difficulty)}{'☆'.repeat(3 - lesson.meta.difficulty)}
              </span>
            </div>

            <MarkdownViewer content={lesson.markdown} />
            <HintPanel hints={lesson.hints} />

            {/* Action buttons */}
            <div className="flex gap-3 mt-6">
              <Button
                variant={showSolution ? 'secondary' : 'ghost'}
                size="sm"
                onClick={() => setShowSolution(!showSolution)}
              >
                {showSolution ? '自分のコードに戻す' : '📝 模範解答を見る'}
              </Button>
              {!completed && (
                <Button variant="success" size="sm" onClick={handleComplete}>
                  ✅ このレッスンを完了にする
                </Button>
              )}
            </div>

            <LessonNav prev={prev} next={next} />
          </div>

          {/* Right pane - Code Editor */}
          <div className="lg:sticky lg:top-20 lg:self-start">
            <div className="bg-white rounded-xl border border-border overflow-hidden">
              <div className="bg-gray-50 px-4 py-2 border-b border-border flex items-center justify-between">
                <span className="text-sm font-medium text-text-primary">
                  {showSolution ? '模範解答' : 'コードエディタ'}
                </span>
                {showSolution && (
                  <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded">
                    Solution
                  </span>
                )}
              </div>
              <CodeEditor files={activeFiles} />
            </div>
          </div>
        </div>
      </div>

      <CompletionModal
        isOpen={showCompletion}
        onClose={() => setShowCompletion(false)}
        lesson={lesson.meta}
        nextLesson={next}
        onNext={handleNext}
      />
    </div>
  );
}

function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
      <span className="text-5xl mb-4">📚</span>
      <h2 className="text-xl font-bold text-text-primary mb-2">レッスンが見つかりません</h2>
      <p className="text-text-secondary mb-4">このレッスンはまだ準備中です。</p>
      <Link to="/">
        <Button variant="primary">ホームに戻る</Button>
      </Link>
    </div>
  );
}
