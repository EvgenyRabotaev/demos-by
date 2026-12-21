import { ArrowLeft, Sparkles } from 'lucide-react';

interface ConceptBarProps {
  theme: 'light' | 'dark' | 'warm';
  onBack: () => void;
}

export function ConceptBar({ theme, onBack }: ConceptBarProps) {
  const styles = {
    light: 'bg-white/90 text-neutral-700 border-neutral-200/80',
    dark: 'bg-[#090A0C]/90 text-neutral-300 border-white/10',
    warm: 'bg-[#F6F4EF]/90 text-[#3F3D38] border-[#E3DED4]',
  }[theme];

  const btnStyles = {
    light: 'text-neutral-900 hover:bg-neutral-100 border-neutral-200',
    dark: 'text-white hover:bg-white/10 border-white/15',
    warm: 'text-[#181816] hover:bg-[#EAE5DC] border-[#D8D1C4]',
  }[theme];

  return (
    <div
      className={`sticky top-0 z-50 border-b backdrop-blur-md ${styles}`}
      role="banner"
    >
      <div className="mx-auto flex h-10 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <div className="flex min-w-0 items-center gap-2 text-xs">
          <Sparkles className="h-3.5 w-3.5 shrink-0 opacity-70" />
          <span className="truncate font-medium">
            <span className="hidden sm:inline">
              Концепт редизайна · Подготовлено Евгением Работаевым (Next.js + AI)
            </span>
            <span className="sm:hidden">
              Концепт редизайна · Е. Работаев
            </span>
          </span>
        </div>

        <button
          type="button"
          onClick={onBack}
          className={`inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium transition-colors ${btnStyles}`}
        >
          <ArrowLeft className="h-3 w-3" />
          <span>Все 3 концепта</span>
        </button>
      </div>
    </div>
  );
}
