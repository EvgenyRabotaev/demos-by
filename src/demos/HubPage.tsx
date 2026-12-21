import { ArrowUpRight, ShieldAlert, Gauge, Layers, MapPin } from 'lucide-react';

interface HubPageProps {
  onSelect: (slug: string) => void;
}

const CONCEPTS = [
  {
    slug: 'hollywood-dental',
    number: '01',
    city: 'Гродно',
    niche: 'Стоматология',
    title: 'Голливуд Дентал',
    oldUrl: 'g-d.by',
    issue: 'Самопис / HTML · TTFB 1.64 с · нет воронки записи',
    styleLabel: 'Clinical Swiss Minimalism',
    accentBg: 'bg-[#0F3D3E]',
    cardBg: 'bg-[#FAFAF9]',
    previewBorder: 'border-[#E5E7E6]',
    icon: Gauge,
    highlights: ['Онлайн-запись в 3 клика', 'Собственная лаборатория', 'Светлая медицинская эстетика'],
    visual: (
      <div className="relative h-44 w-full overflow-hidden rounded-xl border border-[#E6EAE8] bg-[#F5F7F6] p-5">
        <div className="flex items-center justify-between">
          <span className="font-mono-tech text-[10px] uppercase tracking-widest text-[#0F3D3E]/70">
            HOLLYWOOD DENTAL · 160
          </span>
          <span className="rounded-full bg-[#0F3D3E] px-2.5 py-0.5 text-[10px] font-medium text-white">
            Запись
          </span>
        </div>
        <div className="mt-6 max-w-[220px]">
          <div className="font-display text-lg font-semibold leading-snug text-[#141817]">
            Здоровая улыбка без лишнего стресса.
          </div>
          <div className="mt-3 flex gap-2">
            <div className="h-2 w-16 rounded-full bg-[#0F3D3E]/80" />
            <div className="h-2 w-10 rounded-full bg-[#0F3D3E]/20" />
          </div>
        </div>
        <div className="absolute -bottom-6 -right-6 h-28 w-28 rounded-full border border-[#0F3D3E]/15 bg-[#0F3D3E]/[0.04]" />
        <div className="absolute bottom-4 right-5 rounded-lg border border-[#E2E8E6] bg-white px-2.5 py-1.5 shadow-xs">
          <div className="font-mono-tech text-[9px] text-[#5A6563]">С 2008 ГОДА</div>
          <div className="text-[11px] font-semibold text-[#0F3D3E]">Пн–Пт 8:00–21:00</div>
        </div>
      </div>
    ),
  },
  {
    slug: 'automakeup',
    number: '02',
    city: 'Гродно',
    niche: 'Детейлинг-центр',
    title: 'AutoMakeUp',
    oldUrl: 'automakeup.by',
    issue: 'WordPress · HTTP без HTTPS · нет meta description',
    styleLabel: 'Dark Automotive Precision',
    accentBg: 'bg-[#E5A93C]',
    cardBg: 'bg-[#0D0F13]',
    previewBorder: 'border-white/10',
    icon: ShieldAlert,
    highlights: ['Конфигуратор комплекса', 'SunTek / LLumar & RUPES', 'Защищённый HTTPS'],
    visual: (
      <div className="relative h-44 w-full overflow-hidden rounded-xl border border-white/10 bg-[#090A0C] p-5 text-white">
        <div className="flex items-center justify-between">
          <span className="font-mono-tech text-[10px] uppercase tracking-widest text-[#E5A93C]">
            AUTOMAKEUP · PPF
          </span>
          <span className="rounded-full border border-[#E5A93C]/40 bg-[#E5A93C]/10 px-2.5 py-0.5 text-[10px] font-medium text-[#E5A93C]">
            HTTPS
          </span>
        </div>
        <div className="mt-6 max-w-[230px]">
          <div className="font-display text-lg font-semibold leading-snug text-[#F5F5F7]">
            Защита и блеск автомобиля на уровне нового.
          </div>
          <div className="mt-3 flex gap-2">
            <div className="h-1.5 w-14 rounded-full bg-[#E5A93C]" />
            <div className="h-1.5 w-8 rounded-full bg-white/20" />
          </div>
        </div>
        <svg
          className="pointer-events-none absolute -bottom-2 right-2 h-20 w-36 opacity-35"
          viewBox="0 0 180 80"
          fill="none"
        >
          <path
            d="M15 56 C32 54, 48 30, 86 28 C118 26, 142 36, 165 48"
            stroke="#E5A93C"
            strokeWidth="1.5"
          />
          <circle cx="48" cy="58" r="10" stroke="#F5F5F7" strokeWidth="1.2" />
          <circle cx="136" cy="58" r="10" stroke="#F5F5F7" strokeWidth="1.2" />
        </svg>
      </div>
    ),
  },
  {
    slug: 'duzhy-dom',
    number: '03',
    city: 'Минск',
    niche: 'Строительство',
    title: 'Дужы Дом',
    oldUrl: 'duzhy-dom.by',
    issue: 'Megagroup · копирайт 2019 · TTFB 2.43 с',
    styleLabel: 'Architectural Editorial',
    accentBg: 'bg-[#A85532]',
    cardBg: 'bg-[#F6F4EF]',
    previewBorder: 'border-[#E3DED4]',
    icon: Layers,
    highlights: ['Конструктор брифа и ТЗ', 'Фильтр направлений', '20+ лет · 500+ проектов'],
    visual: (
      <div className="relative h-44 w-full overflow-hidden rounded-xl border border-[#DFD9CE] bg-[#F6F4EF] p-5 text-[#181816]">
        <div className="flex items-center justify-between">
          <span className="font-mono-tech text-[10px] uppercase tracking-widest text-[#A85532]">
            ДУЖЫ ДОМ · МИНСК
          </span>
          <span className="font-mono-tech text-[10px] text-[#6B6860]">500+ ПРОЕКТОВ</span>
        </div>
        <div className="mt-6 max-w-[230px]">
          <div className="font-display text-lg font-semibold leading-snug text-[#181816]">
            Строим дома и пространства с контролем этапов.
          </div>
          <div className="mt-3 flex gap-2">
            <div className="h-1.5 w-16 bg-[#A85532]" />
            <div className="h-1.5 w-10 bg-[#181816]/15" />
          </div>
        </div>
        <svg
          className="pointer-events-none absolute bottom-3 right-4 h-20 w-24 opacity-45"
          viewBox="0 0 100 80"
          fill="none"
        >
          <rect x="14" y="28" width="72" height="44" stroke="#181816" strokeWidth="1.2" />
          <path d="M8 30 L50 8 L92 30" stroke="#A85532" strokeWidth="1.4" />
          <line x1="42" y1="28" x2="42" y2="72" stroke="#181816" strokeWidth="1" strokeDasharray="3 3" />
        </svg>
      </div>
    ),
  },
];

export function HubPage({ onSelect }: HubPageProps) {
  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#111214]">
      <header className="border-b border-neutral-200/80 bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-2.5">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#111214] font-mono-tech text-xs font-medium text-white">
              ER
            </div>
            <span className="font-display text-sm font-semibold tracking-tight text-[#111214]">
              Евгений Работаев
            </span>
          </div>
          <span className="font-mono-tech text-[11px] text-neutral-500">
            Next.js + AI · Беларусь
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-3 py-1 font-mono-tech text-[11px] text-neutral-600">
            <MapPin className="h-3 w-3 text-neutral-400" />
            <span>Гродно & Минск · Интерактивные демо-концепты</span>
          </div>
          <h1 className="mt-6 font-display text-3xl font-bold tracking-tight text-[#111214] sm:text-5xl sm:leading-[1.08]">
            Три концепта редизайна для бизнеса в Беларуси.
          </h1>
          <p className="mt-5 text-base leading-relaxed text-neutral-600 sm:text-lg">
            Каждый прототип собран индивидуально под нишу, реальные услуги и контакты компании —
            без шаблонов, перегруза и выдуманных цифр.
          </p>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {CONCEPTS.map((item) => {
            const IssueIcon = item.icon;
            return (
              <article
                key={item.slug}
                onClick={() => onSelect(item.slug)}
                className="group flex cursor-pointer flex-col justify-between rounded-2xl border border-neutral-200/90 bg-white p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-neutral-300 hover:shadow-lg hover:shadow-neutral-900/[0.04]"
              >
                <div>
                  {item.visual}

                  <div className="mt-5 flex items-center justify-between">
                    <span className="font-mono-tech text-[11px] uppercase tracking-wider text-neutral-400">
                      {item.number} · {item.city} · {item.niche}
                    </span>
                    <span className="font-mono-tech text-[11px] text-neutral-500">
                      {item.oldUrl}
                    </span>
                  </div>

                  <h2 className="mt-2 font-display text-xl font-bold tracking-tight text-[#111214]">
                    {item.title}
                  </h2>

                  <div className="mt-3 flex items-start gap-2 rounded-lg bg-neutral-50 px-3 py-2 text-xs text-neutral-600">
                    <IssueIcon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-neutral-400" />
                    <span>{item.issue}</span>
                  </div>

                  <ul className="mt-4 space-y-1.5 text-xs text-neutral-600">
                    {item.highlights.map((h) => (
                      <li key={h} className="flex items-center gap-2">
                        <span className="h-1 w-1 rounded-full bg-neutral-400" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-neutral-100 pt-4">
                  <span className="font-mono-tech text-[11px] text-neutral-400">
                    {item.styleLabel}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#111214] transition-transform group-hover:translate-x-0.5">
                    Открыть концепт
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </main>

      <footer className="border-t border-neutral-200/80 py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-2 px-4 text-xs text-neutral-500 sm:flex-row sm:items-center sm:px-6">
          <span>Концепты редизайна · Подготовлено Евгением Работаевым (Next.js + AI)</span>
          <span className="font-mono-tech text-[11px] text-neutral-400">
            Только открытые данные компаний · без выдуманных цен и отзывов
          </span>
        </div>
      </footer>
    </div>
  );
}
