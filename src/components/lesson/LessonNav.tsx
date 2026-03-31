import { Link } from 'react-router';
import type { LessonMeta } from '@/types/lesson';
import { Button } from '@/components/ui/Button';

interface LessonNavProps {
  prev?: LessonMeta;
  next?: LessonMeta;
}

export function LessonNav({ prev, next }: LessonNavProps) {
  return (
    <div className="flex justify-between items-center pt-4 border-t border-border mt-6">
      {prev ? (
        <Link to={`/lesson/${prev.id}`} className="no-underline">
          <Button variant="ghost" size="sm">
            ← {prev.title}
          </Button>
        </Link>
      ) : (
        <div />
      )}
      {next ? (
        <Link to={`/lesson/${next.id}`} className="no-underline">
          <Button variant="ghost" size="sm">
            {next.title} →
          </Button>
        </Link>
      ) : (
        <div />
      )}
    </div>
  );
}
