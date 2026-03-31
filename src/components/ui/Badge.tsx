interface BadgeProps {
  icon: string;
  title: string;
  description: string;
  earned: boolean;
}

export function BadgeItem({ icon, title, description, earned }: BadgeProps) {
  return (
    <div
      className={`flex flex-col items-center p-4 rounded-xl border transition-all ${
        earned
          ? 'border-accent-300 bg-accent-50 shadow-sm'
          : 'border-gray-200 bg-gray-50 opacity-40 grayscale'
      }`}
    >
      <span className="text-3xl mb-2">{icon}</span>
      <span className={`text-sm font-medium ${earned ? 'text-text-primary' : 'text-text-muted'}`}>
        {title}
      </span>
      <span className="text-xs text-text-muted text-center mt-1">{description}</span>
    </div>
  );
}
