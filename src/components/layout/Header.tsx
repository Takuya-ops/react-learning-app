import { Link, useLocation } from 'react-router';
import { useProgressStore } from '@/stores/useProgressStore';
import { ProgressBar } from '@/components/ui/ProgressBar';

export function Header() {
  const location = useLocation();
  const getOverallCompletion = useProgressStore((s) => s.getOverallCompletion);
  const completion = getOverallCompletion();

  const navItems = [
    { path: '/', label: 'ホーム' },
    { path: '/dashboard', label: 'ダッシュボード' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2 no-underline">
            <span className="text-2xl">⚛️</span>
            <span className="font-bold text-lg text-text-primary">React学習</span>
          </Link>

          <nav className="flex items-center gap-6">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`text-sm font-medium no-underline transition-colors ${
                  location.pathname === item.path
                    ? 'text-primary-600'
                    : 'text-text-secondary hover:text-text-primary'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3 min-w-[160px]">
            <ProgressBar value={completion} size="sm" />
            <span className="text-xs text-text-muted whitespace-nowrap">{completion}%</span>
          </div>
        </div>
      </div>
    </header>
  );
}
