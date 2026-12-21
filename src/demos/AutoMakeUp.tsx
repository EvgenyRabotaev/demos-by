import { useState } from 'react';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Instagram,
  Lock,
  Mail,
  MapPin,
  Phone,
  Shield,
  Sliders,
  Sparkles,
} from 'lucide-react';
import { ConceptBar } from '../components/ConceptBar';

interface Props {
  onBack: () => void;
}

const SERVICES = [
  {
    id: 'ppf',
    code: '01',
    title: 'Оклейка защитной плёнкой',
    subtitle: 'SunTek / LLumar · полиуретан',
    desc: 'Антигравийная полиуретановая плёнка для защиты кузова от сколов, пескоструя и реагентов. Сертифицированный установочный центр SunTek.',
  },
  {
    id: 'polish',
    code: '02',
    title: 'Полировка кузова RUPES BigFoot',
    subtitle: 'Восстановление глубины цвета',
    desc: 'Профессиональная полировка системой RUPES BigFoot — убираем паутинку, помутнения и возвращаем зеркальный блеск лакокрасочному покрытию.',
  },
  {
    id: 'ceramic',
    code: '03',
    title: 'Керамические покрытия',
    subtitle: 'Кузов · салон · диски · антидождь',
    desc: 'Защитные составы с гидрофобным эффектом для кузова, элементов салона, колёсных дисков и остекления.',
  },
  {
    id: 'interior',
    code: '04',
    title: 'Деликатная чистка салона',
    subtitle: 'Химчистка и уход за материалами',
    desc: 'Бережная проработка кожи, текстиля, пластика и труднодоступных стыков без агрессивной химии и лишнего глянца.',
  },
  {
    id: 'optics',
    code: '05',
    title: 'Восстановление оптики',
    subtitle: 'Полировка фар · замена линз и стёкол',
    desc: 'Возвращаем прозрачность фар и качество света: полировка, разбор, замена линз и стёкол оптики.',
  },
  {
    id: 'tint',
    code: '06',
    title: 'Тонирование стёкол',
    subtitle: 'Любая светопропускаемость',
    desc: 'Аккуратная тонировка стёкол автомобиля качественными плёнками с комфортной защитой от солнца и перегрева салона.',
  },
];

const CAR_CLASSES = [
  { id: 'sedan', label: 'Седан / Купе' },
  { id: 'crossover', label: 'Кроссовер' },
  { id: 'suv', label: 'Внедорожник / Минивэн' },
] as const;

export function AutoMakeUp({ onBack }: Props) {
  const [carClass, setCarClass] = useState<(typeof CAR_CLASSES)[number]['id']>('crossover');
  const [selectedIds, setSelectedIds] = useState<string[]>(['ppf', 'polish']);
  const [modelInput, setModelInput] = useState('');
  const [phone, setPhone] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const toggleService = (id: string) => {
    setSubmitted(false);
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const selectedServices = SERVICES.filter((s) => selectedIds.includes(s.id));
  const activeClass = CAR_CLASSES.find((c) => c.id === carClass) ?? CAR_CLASSES[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#090A0C] text-[#F5F5F7]">
      <ConceptBar theme="dark" onBack={onBack} />

      {/* Header */}
      <header className="border-b border-white/[0.08] bg-[#090A0C]/90 backdrop-blur-md">
        <div className="mx-auto flex h-18 max-w-6xl items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#E5A93C]/40 bg-[#E5A93C]/10 font-mono-tech text-xs font-semibold text-[#E5A93C]">
              AM
            </div>
            <div>
              <div className="font-display text-sm font-bold tracking-wide text-white">
                AUTOMAKEUP
              </div>
              <div className="font-mono-tech text-[10px] uppercase tracking-widest text-neutral-500">
                Detailing · Гродно
              </div>
            </div>
          </div>

          <nav className="hidden items-center gap-8 text-sm text-neutral-400 md:flex">
            <a href="#am-services" className="transition-colors hover:text-white">
              Услуги
            </a>
            <a href="#am-standards" className="transition-colors hover:text-white">
              Стандарты
            </a>
            <a href="#am-config" className="transition-colors hover:text-white">
              Конфигуратор
            </a>
            <a href="#am-contacts" className="transition-colors hover:text-white">
              Контакты
            </a>
          </nav>

          <a
            href="#am-config"
            className="inline-flex items-center rounded-full bg-[#E5A93C] px-4 py-2 text-xs font-semibold text-[#090A0C] transition-colors hover:bg-[#EEB854]"
          >
            Собрать комплекс
          </a>
        </div>
      </header>

      {/* Hero — Dark Automotive Precision (Airy, Uncluttered) */}
      <section className="relative overflow-hidden">
        <div
          className="pointer-events-none absolute -top-24 right-0 h-[420px] w-[420px] rounded-full opacity-20 blur-[120px]"
          style={{ background: 'radial-gradient(circle, #E5A93C 0%, transparent 70%)' }}
        />

        <div className="mx-auto max-w-6xl px-4 pb-24 pt-16 sm:px-6 sm:pb-32 sm:pt-24">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 font-mono-tech text-[11px] text-[#E5A93C]">
                <Shield className="h-3.5 w-3.5" />
                <span>Гродно · Сертифицированный центр SunTek</span>
              </div>

              <h1 className="mt-7 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-[58px] lg:leading-[1.05]">
                Подари автомобилю состояние нового.
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-neutral-400 sm:text-lg">
                Оклейка антигравийной плёнкой SunTek и LLumar, полировка системой RUPES BigFoot и
                керамические покрытия в Гродно.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <a
                  href="#am-config"
                  className="inline-flex items-center gap-2 rounded-full bg-[#E5A93C] px-6 py-3.5 text-sm font-semibold text-[#090A0C] transition-colors hover:bg-[#EEB854]"
                >
                  <span>Подобрать комплекс</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="tel:+375298600090"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-5 py-3.5 font-mono-tech text-xs text-neutral-200 transition-colors hover:border-white/30"
                >
                  <Phone className="h-3.5 w-3.5 text-[#E5A93C]" />
                  <span>+375 (29) 860-00-90</span>
                </a>
              </div>
            </div>

            {/* Single sleek automotive blueprint card */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl border border-white/10 bg-[#111318] p-7 sm:p-8">
                <div className="flex items-center justify-between font-mono-tech text-[10px] uppercase tracking-widest text-neutral-500">
                  <span>EASTMAN PERFORMANCE FILMS</span>
                  <span className="inline-flex items-center gap-1 text-emerald-400">
                    <Lock className="h-3 w-3" />
                    HTTPS READY
                  </span>
                </div>

                <div className="my-10 flex items-center justify-center">
                  <svg className="h-36 w-full max-w-[300px]" viewBox="0 0 320 130" fill="none">
                    {/* Subtle blueprint grid */}
                    <line x1="0" y1="98" x2="320" y2="98" stroke="white" strokeOpacity="0.08" />
                    <line x1="40" y1="20" x2="40" y2="110" stroke="white" strokeOpacity="0.05" strokeDasharray="3 3" />
                    <line x1="280" y1="20" x2="280" y2="110" stroke="white" strokeOpacity="0.05" strokeDasharray="3 3" />
                    {/* Sleek coupe silhouette */}
                    <path
                      d="M24 88 C30 74, 54 64, 86 60 C112 40, 148 30, 198 32 C232 34, 258 48, 286 64 C296 70, 300 80, 298 88 L266 88"
                      stroke="#E5A93C"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                    <path
                      d="M114 58 C134 44, 166 39, 206 41 C224 42, 238 48, 250 58 Z"
                      stroke="white"
                      strokeOpacity="0.35"
                      strokeWidth="1.2"
                    />
                    <line x1="106" y1="88" x2="218" y2="88" stroke="white" strokeOpacity="0.4" strokeWidth="1.5" />
                    <circle cx="80" cy="88" r="18" stroke="#F5F5F7" strokeWidth="1.8" />
                    <circle cx="80" cy="88" r="7" stroke="#E5A93C" strokeOpacity="0.7" strokeWidth="1.2" />
                    <circle cx="242" cy="88" r="18" stroke="#F5F5F7" strokeWidth="1.8" />
                    <circle cx="242" cy="88" r="7" stroke="#E5A93C" strokeOpacity="0.7" strokeWidth="1.2" />
                    {/* PPF highlight callout */}
                    <circle cx="268" cy="54" r="3.5" fill="#E5A93C" />
                    <line x1="268" y1="54" x2="290" y2="30" stroke="#E5A93C" strokeOpacity="0.6" />
                    <text x="242" y="24" fill="#E5A93C" fontSize="9" fontFamily="JetBrains Mono, monospace">
                      SUNTEK PPF
                    </text>
                  </svg>
                </div>

                <div className="grid grid-cols-2 gap-4 border-t border-white/[0.08] pt-5">
                  <div>
                    <div className="font-mono-tech text-[10px] uppercase tracking-wider text-neutral-500">
                      Материалы
                    </div>
                    <div className="mt-1 text-xs font-medium text-neutral-200">
                      SunTek · LLumar
                    </div>
                  </div>
                  <div>
                    <div className="font-mono-tech text-[10px] uppercase tracking-wider text-neutral-500">
                      Полировка
                    </div>
                    <div className="mt-1 text-xs font-medium text-neutral-200">
                      RUPES BigFoot
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="am-services" className="border-t border-white/[0.08] bg-[#0C0E12] py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="font-mono-tech text-[11px] uppercase tracking-widest text-[#E5A93C]">
                Услуги центра
              </div>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white">
                Комплексный уход за автомобилем
              </h2>
            </div>
            <p className="max-w-sm text-sm text-neutral-400">
              Отметьте нужные работы в конфигураторе ниже — соберём точную спецификацию под ваш
              автомобиль.
            </p>
          </div>

          <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service) => {
              const active = selectedIds.includes(service.id);
              return (
                <div
                  key={service.id}
                  className={`flex flex-col justify-between rounded-2xl border p-6 transition-colors ${
                    active
                      ? 'border-[#E5A93C]/50 bg-[#14171F]'
                      : 'border-white/[0.08] bg-[#111318] hover:border-white/20'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono-tech text-xs text-[#E5A93C]">{service.code}</span>
                      <span className="font-mono-tech text-[10px] text-neutral-500">
                        {service.subtitle}
                      </span>
                    </div>
                    <h3 className="mt-4 font-display text-lg font-bold text-white">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-neutral-400">
                      {service.desc}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-white/[0.06] pt-4">
                    <span className="text-xs text-neutral-500">Цена — после осмотра ЛКП</span>
                    <button
                      type="button"
                      onClick={() => toggleService(service.id)}
                      className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                        active
                          ? 'bg-[#E5A93C] text-[#090A0C]'
                          : 'bg-white/[0.06] text-neutral-200 hover:bg-white/15'
                      }`}
                    >
                      {active ? (
                        <>
                          <Check className="h-3.5 w-3.5" />
                          <span>В комплексе</span>
                        </>
                      ) : (
                        <span>+ Добавить</span>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Standards */}
      <section id="am-standards" className="border-t border-white/[0.08] bg-[#090A0C] py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-white/[0.08] bg-[#111318] p-7">
              <Shield className="h-5 w-5 text-[#E5A93C]" />
              <h3 className="mt-4 font-display text-base font-bold text-white">
                Официальный партнёр Eastman
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-400">
                Первый в Гродно и второй в Беларуси сертифицированный установочный центр
                антигравийных плёнок SunTek и LLumar.
              </p>
            </div>
            <div className="rounded-2xl border border-white/[0.08] bg-[#111318] p-7">
              <Sparkles className="h-5 w-5 text-[#E5A93C]" />
              <h3 className="mt-4 font-display text-base font-bold text-white">
                Система RUPES BigFoot
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-400">
                Работаем по технологии RUPES BigFoot с бережным сохранением толщины заводского
                лакокрасочного покрытия.
              </p>
            </div>
            <div className="rounded-2xl border border-white/[0.08] bg-[#111318] p-7">
              <Sliders className="h-5 w-5 text-[#E5A93C]" />
              <h3 className="mt-4 font-display text-base font-bold text-white">
                Один из первых центров в Гродно
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-400">
                Детейлинг — это отношение и внимание к мелочам. Автомобиль выезжает из центра
                максимально приближенным к новому.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Detailing Configurator */}
      <section id="am-config" className="border-t border-white/[0.08] bg-[#0C0E12] py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="font-mono-tech text-[11px] uppercase tracking-widest text-[#E5A93C]">
                Конфигуратор комплекса
              </div>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white">
                Соберите список работ под ваш авто
              </h2>

              <div className="mt-8">
                <div className="font-mono-tech text-[11px] uppercase tracking-wider text-neutral-400">
                  1. Класс автомобиля
                </div>
                <div className="mt-3 grid grid-cols-3 gap-2.5">
                  {CAR_CLASSES.map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => {
                        setCarClass(c.id);
                        setSubmitted(false);
                      }}
                      className={`cursor-pointer rounded-xl border px-3 py-3 text-xs font-medium transition-colors ${
                        carClass === c.id
                          ? 'border-[#E5A93C] bg-[#E5A93C]/15 text-[#E5A93C]'
                          : 'border-white/10 bg-[#111318] text-neutral-300 hover:border-white/25'
                      }`}
                    >
                      {c.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-7">
                <div className="font-mono-tech text-[11px] uppercase tracking-wider text-neutral-400">
                  2. Выберите услуги ({selectedIds.length} выбрано)
                </div>
                <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                  {SERVICES.map((s) => {
                    const checked = selectedIds.includes(s.id);
                    return (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => toggleService(s.id)}
                        className={`flex cursor-pointer items-center justify-between gap-3 rounded-xl border p-3.5 text-left transition-colors ${
                          checked
                            ? 'border-[#E5A93C]/70 bg-[#171A23] text-white'
                            : 'border-white/[0.08] bg-[#111318] text-neutral-400 hover:border-white/20'
                        }`}
                      >
                        <div>
                          <div className="text-xs font-semibold">{s.title}</div>
                          <div className="mt-0.5 font-mono-tech text-[10px] text-neutral-500">
                            {s.subtitle}
                          </div>
                        </div>
                        <div
                          className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                            checked
                              ? 'border-[#E5A93C] bg-[#E5A93C] text-[#090A0C]'
                              : 'border-white/20'
                          }`}
                        >
                          {checked && <Check className="h-3 w-3" />}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <form
                onSubmit={handleSubmit}
                className="rounded-3xl border border-white/10 bg-[#111318] p-6 sm:p-8"
              >
                <div className="font-mono-tech text-[10px] uppercase tracking-widest text-[#E5A93C]">
                  Спецификация заявки
                </div>

                <div className="mt-5 space-y-3 border-b border-white/[0.08] pb-5 text-sm">
                  <div className="flex justify-between">
                    <span className="text-neutral-500">Класс авто</span>
                    <span className="font-medium text-white">{activeClass.label}</span>
                  </div>
                  <div>
                    <div className="text-neutral-500">Выбранные работы</div>
                    {selectedServices.length > 0 ? (
                      <ul className="mt-2 space-y-1.5">
                        {selectedServices.map((s) => (
                          <li key={s.id} className="flex items-center gap-2 text-xs text-neutral-200">
                            <span className="h-1.5 w-1.5 rounded-full bg-[#E5A93C]" />
                            <span>{s.title}</span>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <div className="mt-1 text-xs text-neutral-500">Выберите хотя бы одну услугу</div>
                    )}
                  </div>
                  <div className="flex justify-between pt-2">
                    <span className="text-neutral-500">Стоимость</span>
                    <span className="font-medium text-[#E5A93C]">Уточняется после осмотра</span>
                  </div>
                </div>

                <div className="mt-5 space-y-3">
                  <input
                    type="text"
                    value={modelInput}
                    onChange={(e) => setModelInput(e.target.value)}
                    placeholder="Марка и модель (например, BMW X5)"
                    className="w-full rounded-xl border border-white/10 bg-[#090A0C] px-4 py-3 text-sm text-white placeholder:text-neutral-600 focus:border-[#E5A93C] focus:outline-none"
                  />
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+375 (__) ___-__-__"
                    className="w-full rounded-xl border border-white/10 bg-[#090A0C] px-4 py-3 text-sm text-white placeholder:text-neutral-600 focus:border-[#E5A93C] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={selectedServices.length === 0}
                  className="mt-5 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#E5A93C] px-6 py-3.5 text-sm font-semibold text-[#090A0C] transition-colors hover:bg-[#EEB854] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <span>Получить расчёт после осмотра</span>
                  <ArrowRight className="h-4 w-4" />
                </button>

                <p className="mt-3 text-center text-[11px] text-neutral-500">
                  Демо-конфигуратор · заявка никуда не отправляется
                </p>

                {submitted && (
                  <div className="mt-5 flex items-start gap-3 rounded-2xl border border-[#E5A93C]/30 bg-[#E5A93C]/10 p-4 text-xs text-neutral-200">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#E5A93C]" />
                    <div>
                      <div className="font-semibold text-white">Спецификация собрана (демо)</div>
                      <p className="mt-1 leading-relaxed text-neutral-300">
                        {modelInput || activeClass.label} · {selectedServices.length} поз. В рабочей
                        версии спецификация сразу улетает мастеру в Telegram для записи на осмотр.
                      </p>
                    </div>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="am-contacts" className="border-t border-white/[0.08] bg-[#090A0C] py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-10 md:grid-cols-3">
            <div>
              <div className="font-display text-lg font-bold text-white">AutoMakeUp.by</div>
              <p className="mt-2 text-sm text-neutral-400">
                Детейлинг-центр в Гродно. Подари автомобилю будущее.
              </p>
              <div className="mt-4 flex items-center gap-2 text-xs text-neutral-400">
                <MapPin className="h-4 w-4 text-[#E5A93C]" />
                <span>Беларусь, г. Гродно</span>
              </div>
            </div>

            <div>
              <div className="font-mono-tech text-[11px] uppercase tracking-wider text-neutral-500">
                Контакты
              </div>
              <div className="mt-3 space-y-2 text-sm text-neutral-300">
                <a href="tel:+375298600090" className="flex items-center gap-2 hover:text-white">
                  <Phone className="h-4 w-4 text-[#E5A93C]" />
                  <span>+375 (29) 860-00-90</span>
                </a>
                <a
                  href="mailto:info@automakeup.by"
                  className="flex items-center gap-2 hover:text-white"
                >
                  <Mail className="h-4 w-4 text-[#E5A93C]" />
                  <span>info@automakeup.by</span>
                </a>
                <a
                  href="https://instagram.com/automakeup.by"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 hover:text-white"
                >
                  <Instagram className="h-4 w-4 text-[#E5A93C]" />
                  <span>instagram.com/automakeup.by</span>
                </a>
              </div>
            </div>

            <div>
              <div className="font-mono-tech text-[11px] uppercase tracking-wider text-neutral-500">
                Техническое обновление
              </div>
              <p className="mt-3 text-xs leading-relaxed text-neutral-400">
                Текущий сайт automakeup.by открывается по незащищённому HTTP без HTTPS. В этом
                концепте предусмотрены защищённое HTTPS-соединение, быстрая загрузка на мобильных и
                интерактивный подбор услуг.
              </p>
            </div>
          </div>

          <div className="mt-12 border-t border-white/[0.08] pt-6 text-xs text-neutral-500">
            Концепт редизайна для automakeup.by · Подготовлено Евгением Работаевым
          </div>
        </div>
      </footer>
    </div>
  );
}
