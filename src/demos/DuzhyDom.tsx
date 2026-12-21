import { useState } from 'react';
import {
  ArrowRight,
  Building2,
  Check,
  CheckCircle2,
  Compass,
  FileCheck2,
  Instagram,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { ConceptBar } from '../components/ConceptBar';

interface Props {
  onBack: () => void;
}

type Category = 'all' | 'private' | 'business' | 'docs';

const SERVICES: {
  id: string;
  code: string;
  category: Exclude<Category, 'all'>;
  categoryLabel: string;
  title: string;
  desc: string;
}[] = [
  {
    id: 'houses',
    code: '01',
    category: 'private',
    categoryLabel: 'Частным клиентам',
    title: 'Строительство домов',
    desc: 'Возведение частных домов с опытом более 20 лет и прозрачным контролем каждого этапа работ.',
  },
  {
    id: 'design-project',
    code: '02',
    category: 'docs',
    categoryLabel: 'Проектирование',
    title: 'Проектирование',
    desc: 'Инженеры, конструкторы и архитекторы разрабатывают фундаментальный индивидуальный проект или адаптируют готовое решение.',
  },
  {
    id: 'interior',
    code: '03',
    category: 'private',
    categoryLabel: 'Частным клиентам',
    title: 'Дизайн жилья',
    desc: 'Комплексное оформление интерьеров квартир и домов — от концепции планировки до полной реализации.',
  },
  {
    id: 'business',
    code: '04',
    category: 'business',
    categoryLabel: 'Бизнесу',
    title: 'Ремонт под ключ для бизнеса',
    desc: 'Функциональные и эстетичные коммерческие пространства для офисов, клиентов и команд в Минске.',
  },
  {
    id: 'renovation',
    code: '05',
    category: 'private',
    categoryLabel: 'Частным клиентам',
    title: 'Комплексный ремонт',
    desc: 'Ремонт с подробной отчётностью по каждому этапу, качественными материалами и соблюдением стандартов.',
  },
  {
    id: 'approval',
    code: '06',
    category: 'docs',
    categoryLabel: 'Документы',
    title: 'Согласование',
    desc: 'Сопровождение и согласование строительства и перепланировок с экономией времени заказчика.',
  },
];

const STAGES = [
  { step: '01', title: 'Техническое задание', desc: 'Фиксируем задачу, параметры объекта и ожидания по срокам.' },
  { step: '02', title: 'Проект и документация', desc: 'Архитектурные и инженерные решения, рабочие чертежи.' },
  { step: '03', title: 'Согласование', desc: 'Подготовка и прохождение необходимых процедур.' },
  { step: '04', title: 'Реализация с отчётностью', desc: 'Поэтапное выполнение работ и сдача готового объекта.' },
];

const BRIEF_TYPES = [
  { id: 'house', label: 'Частный дом' },
  { id: 'flat', label: 'Квартира / жильё' },
  { id: 'commercial', label: 'Помещение для бизнеса' },
] as const;

const BRIEF_OPTIONS = [
  'Проектирование и рабочая документация',
  'Дизайн-концепция интерьера',
  'Согласование строительства / перепланировки',
  'Строительство или ремонт под ключ',
] as const;

export function DuzhyDom({ onBack }: Props) {
  const [filter, setFilter] = useState<Category>('all');
  const [objectType, setObjectType] = useState<(typeof BRIEF_TYPES)[number]['id']>('house');
  const [area, setArea] = useState(140);
  const [selectedOptions, setSelectedOptions] = useState<string[]>([
    'Проектирование и рабочая документация',
    'Строительство или ремонт под ключ',
  ]);
  const [contactName, setContactName] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const visibleServices =
    filter === 'all' ? SERVICES : SERVICES.filter((s) => s.category === filter);

  const toggleOption = (opt: string) => {
    setSubmitted(false);
    setSelectedOptions((prev) =>
      prev.includes(opt) ? prev.filter((item) => item !== opt) : [...prev, opt]
    );
  };

  const activeType = BRIEF_TYPES.find((t) => t.id === objectType) ?? BRIEF_TYPES[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#F6F4EF] text-[#181816]">
      <ConceptBar theme="warm" onBack={onBack} />

      {/* Architectural Editorial Header */}
      <header className="border-b border-[#E3DED4] bg-[#F6F4EF]/90 backdrop-blur-md">
        <div className="mx-auto flex h-18 max-w-6xl items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center border border-[#181816] font-mono-tech text-xs font-semibold text-[#181816]">
              ДД
            </div>
            <div>
              <div className="font-display text-sm font-bold tracking-wider uppercase text-[#181816]">
                Дужы Дом
              </div>
              <div className="font-mono-tech text-[10px] uppercase tracking-widest text-[#6B6860]">
                Минск · Строительство
              </div>
            </div>
          </div>

          <nav className="hidden items-center gap-8 text-sm text-[#57544D] md:flex">
            <a href="#dd-services" className="transition-colors hover:text-[#181816]">
              Направления
            </a>
            <a href="#dd-stages" className="transition-colors hover:text-[#181816]">
              Этапы
            </a>
            <a href="#dd-brief" className="transition-colors hover:text-[#181816]">
              Бриф объекта
            </a>
            <a href="#dd-contacts" className="transition-colors hover:text-[#181816]">
              Контакты
            </a>
          </nav>

          <a
            href="#dd-brief"
            className="inline-flex items-center bg-[#181816] px-4 py-2.5 text-xs font-medium text-[#F6F4EF] transition-colors hover:bg-[#A85532]"
          >
            Обсудить проект
          </a>
        </div>
      </header>

      {/* Hero — Architectural Editorial (Airy & Grounded) */}
      <section className="mx-auto max-w-6xl px-4 pb-20 pt-16 sm:px-6 sm:pb-28 sm:pt-24">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#A85532]">
              Минск · Проектирование · Строительство · Ремонт
            </div>

            <h1 className="mt-6 font-display text-4xl font-bold tracking-tight text-[#181816] sm:text-5xl lg:text-[56px] lg:leading-[1.06]">
              Строим дома и пространства с точностью до этапа.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#57544D] sm:text-lg">
              Более 20 лет опыта в строительстве и свыше 500 завершённых проектов в Минске: от
              архитектурного проекта и согласования до сдачи под ключ.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#dd-brief"
                className="inline-flex items-center gap-2 bg-[#181816] px-6 py-3.5 text-sm font-medium text-[#F6F4EF] transition-colors hover:bg-[#A85532]"
              >
                <span>Собрать бриф объекта</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#dd-services"
                className="inline-flex items-center gap-2 border border-[#CFC8BC] px-5 py-3.5 text-sm font-medium text-[#181816] transition-colors hover:border-[#181816]"
              >
                <span>Все направления</span>
              </a>
            </div>
          </div>

          {/* Single refined architectural elevation diagram */}
          <div className="lg:col-span-5">
            <div className="border border-[#DFD9CE] bg-[#EFECE4] p-7 sm:p-9">
              <div className="flex items-center justify-between font-mono-tech text-[10px] uppercase tracking-widest text-[#6B6860]">
                <span>ПЛАН · МИНСК</span>
                <span className="text-[#A85532]">УЛ. ПЛАТОНОВА 22-601</span>
              </div>

              <div className="my-10 flex items-center justify-center">
                <svg className="h-40 w-full max-w-[280px]" viewBox="0 0 280 150" fill="none">
                  {/* Architectural dimension guides */}
                  <line x1="20" y1="130" x2="260" y2="130" stroke="#181816" strokeOpacity="0.25" />
                  <line x1="40" y1="22" x2="40" y2="138" stroke="#181816" strokeOpacity="0.15" strokeDasharray="3 3" />
                  <line x1="240" y1="22" x2="240" y2="138" stroke="#181816" strokeOpacity="0.15" strokeDasharray="3 3" />
                  {/* Modern architectural residence wireframe */}
                  <rect x="48" y="64" width="112" height="66" stroke="#181816" strokeWidth="1.6" />
                  <rect x="160" y="42" width="74" height="88" stroke="#181816" strokeWidth="1.6" />
                  <path d="M40 66 L104 28 L168 66" stroke="#A85532" strokeWidth="2" />
                  {/* Windows & architectural divisions */}
                  <rect x="66" y="84" width="32" height="24" stroke="#181816" strokeOpacity="0.55" strokeWidth="1.2" />
                  <rect x="114" y="84" width="28" height="46" stroke="#181816" strokeOpacity="0.55" strokeWidth="1.2" />
                  <rect x="176" y="58" width="42" height="30" stroke="#A85532" strokeOpacity="0.7" strokeWidth="1.2" />
                  <line x1="176" y1="104" x2="218" y2="104" stroke="#181816" strokeOpacity="0.4" strokeWidth="1.2" />
                </svg>
              </div>

              <div className="grid grid-cols-2 gap-4 border-t border-[#DFD9CE] pt-5">
                <div>
                  <div className="font-display text-2xl font-bold text-[#181816]">20+ лет</div>
                  <div className="mt-0.5 text-xs text-[#6B6860]">Опыт в строительстве</div>
                </div>
                <div>
                  <div className="font-display text-2xl font-bold text-[#A85532]">500+</div>
                  <div className="mt-0.5 text-xs text-[#6B6860]">Завершённых проектов</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filterable Services Catalog */}
      <section id="dd-services" className="border-t border-[#E3DED4] bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <div className="font-mono-tech text-[11px] uppercase tracking-widest text-[#A85532]">
                Направления работы
              </div>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#181816]">
                От проекта до готового объекта
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {(
                [
                  { id: 'all', label: 'Все направления' },
                  { id: 'private', label: 'Частным клиентам' },
                  { id: 'business', label: 'Бизнесу' },
                  { id: 'docs', label: 'Проект и согласование' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`cursor-pointer border px-3.5 py-2 text-xs font-medium transition-colors ${
                    filter === tab.id
                      ? 'border-[#181816] bg-[#181816] text-[#F6F4EF]'
                      : 'border-[#DFD9CE] bg-[#F6F4EF] text-[#57544D] hover:border-[#181816]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 grid gap-px border border-[#E3DED4] bg-[#E3DED4] md:grid-cols-2 lg:grid-cols-3">
            {visibleServices.map((service) => (
              <div
                key={service.id}
                className="flex flex-col justify-between bg-[#FAFAF8] p-7 transition-colors hover:bg-[#F6F4EF]"
              >
                <div>
                  <div className="flex items-center justify-between font-mono-tech text-[11px]">
                    <span className="text-[#A85532]">{service.code}</span>
                    <span className="text-[#858077]">{service.categoryLabel}</span>
                  </div>
                  <h3 className="mt-5 font-display text-xl font-bold text-[#181816]">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#57544D]">{service.desc}</p>
                </div>

                <div className="mt-7 flex items-center justify-between border-t border-[#EAE5DC] pt-4 text-xs">
                  <span className="text-[#78746B]">Смета — по ТЗ</span>
                  <a
                    href="#dd-brief"
                    className="inline-flex items-center gap-1 font-semibold text-[#181816] hover:text-[#A85532]"
                  >
                    <span>В бриф</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Stages */}
      <section id="dd-stages" className="border-t border-[#E3DED4] bg-[#F6F4EF] py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="font-mono-tech text-[11px] uppercase tracking-widest text-[#A85532]">
            Этапы рабочего процесса
          </div>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#181816]">
            Прозрачная последовательность работ
          </h2>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {STAGES.map((st) => (
              <div key={st.step} className="border-t-2 border-[#181816] pt-5">
                <div className="font-mono-tech text-xs text-[#A85532]">{st.step}</div>
                <h3 className="mt-2 font-display text-base font-bold text-[#181816]">{st.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#57544D]">{st.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Project Brief Builder */}
      <section id="dd-brief" className="border-t border-[#E3DED4] bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="font-mono-tech text-[11px] uppercase tracking-widest text-[#A85532]">
                Интерактивный бриф
              </div>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#181816]">
                Сформируйте техническое задание
              </h2>
              <p className="mt-3 text-sm text-[#57544D]">
                Укажите тип объекта, примерную площадь и нужные стадии — инженер подготовит план
                работ и ориентир по срокам.
              </p>

              <div className="mt-8">
                <div className="font-mono-tech text-[11px] uppercase tracking-wider text-[#6B6860]">
                  1. Тип объекта
                </div>
                <div className="mt-3 grid grid-cols-3 gap-2.5">
                  {BRIEF_TYPES.map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => {
                        setObjectType(t.id);
                        setSubmitted(false);
                      }}
                      className={`cursor-pointer border px-3 py-3 text-xs font-medium transition-colors ${
                        objectType === t.id
                          ? 'border-[#181816] bg-[#181816] text-[#F6F4EF]'
                          : 'border-[#DFD9CE] bg-[#F6F4EF] text-[#3F3D38] hover:border-[#181816]'
                      }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-7">
                <div className="flex items-center justify-between">
                  <span className="font-mono-tech text-[11px] uppercase tracking-wider text-[#6B6860]">
                    2. Примерная площадь
                  </span>
                  <span className="font-display text-lg font-bold text-[#A85532]">{area} м²</span>
                </div>
                <input
                  type="range"
                  min={40}
                  max={400}
                  step={10}
                  value={area}
                  onChange={(e) => {
                    setArea(Number(e.target.value));
                    setSubmitted(false);
                  }}
                  className="mt-3 h-1.5 w-full cursor-pointer appearance-none bg-[#DFD9CE] accent-[#A85532]"
                />
                <div className="mt-1.5 flex justify-between font-mono-tech text-[10px] text-[#858077]">
                  <span>40 м²</span>
                  <span>220 м²</span>
                  <span>400 м²</span>
                </div>
              </div>

              <div className="mt-7">
                <div className="font-mono-tech text-[11px] uppercase tracking-wider text-[#6B6860]">
                  3. Какие стадии нужны
                </div>
                <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                  {BRIEF_OPTIONS.map((opt) => {
                    const checked = selectedOptions.includes(opt);
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => toggleOption(opt)}
                        className={`flex cursor-pointer items-center justify-between gap-3 border p-3.5 text-left text-xs font-medium transition-colors ${
                          checked
                            ? 'border-[#181816] bg-[#F6F4EF] text-[#181816]'
                            : 'border-[#E3DED4] bg-white text-[#57544D] hover:border-[#181816]/40'
                        }`}
                      >
                        <span>{opt}</span>
                        <span
                          className={`flex h-4 w-4 shrink-0 items-center justify-center border ${
                            checked
                              ? 'border-[#A85532] bg-[#A85532] text-white'
                              : 'border-[#CFC8BC]'
                          }`}
                        >
                          {checked && <Check className="h-3 w-3" />}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <form
                onSubmit={handleSubmit}
                className="border border-[#DFD9CE] bg-[#F6F4EF] p-6 sm:p-8"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono-tech text-[10px] uppercase tracking-widest text-[#A85532]">
                    Сводка брифа
                  </span>
                  <Compass className="h-4 w-4 text-[#6B6860]" />
                </div>

                <dl className="mt-5 space-y-3 border-b border-[#DFD9CE] pb-5 text-sm">
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#6B6860]">Объект</dt>
                    <dd className="font-medium text-[#181816]">{activeType.label}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#6B6860]">Площадь</dt>
                    <dd className="font-mono-tech font-medium text-[#181816]">{area} м²</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#6B6860]">Стадий выбрано</dt>
                    <dd className="font-medium text-[#181816]">{selectedOptions.length}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#6B6860]">Смета</dt>
                    <dd className="font-medium text-[#A85532]">Уточняется по ТЗ</dd>
                  </div>
                </dl>

                <div className="mt-5 space-y-3">
                  <input
                    type="text"
                    required
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    placeholder="Ваше имя"
                    className="w-full border border-[#D8D1C4] bg-white px-4 py-3 text-sm text-[#181816] placeholder:text-[#8E8980] focus:border-[#181816] focus:outline-none"
                  />
                  <input
                    type="tel"
                    required
                    value={contactPhone}
                    onChange={(e) => setContactPhone(e.target.value)}
                    placeholder="+375 (__) ___-__-__"
                    className="w-full border border-[#D8D1C4] bg-white px-4 py-3 text-sm text-[#181816] placeholder:text-[#8E8980] focus:border-[#181816] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="mt-5 inline-flex w-full cursor-pointer items-center justify-center gap-2 bg-[#181816] px-6 py-3.5 text-sm font-medium text-[#F6F4EF] transition-colors hover:bg-[#A85532]"
                >
                  <FileCheck2 className="h-4 w-4" />
                  <span>Запросить консультацию инженера</span>
                </button>

                <p className="mt-3 text-center text-[11px] text-[#78746B]">
                  Демо-форма · заявка никуда не отправляется
                </p>

                {submitted && (
                  <div className="mt-5 flex items-start gap-3 border border-[#A85532]/30 bg-white p-4 text-xs text-[#3F3D38]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#A85532]" />
                    <div>
                      <div className="font-semibold text-[#181816]">Бриф сформирован (демо)</div>
                      <p className="mt-1 leading-relaxed text-[#57544D]">
                        {contactName || 'Заказчик'} · {activeType.label}, {area} м² · стадий:{' '}
                        {selectedOptions.length}. В рабочей версии структурированный бриф сразу
                        отправляется на info@duzhy-dom.by и в мессенджер.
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
      <footer id="dd-contacts" className="border-t border-[#E3DED4] bg-[#181816] py-16 text-[#F6F4EF]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-10 md:grid-cols-3">
            <div>
              <div className="flex items-center gap-2 font-display text-lg font-bold">
                <Building2 className="h-5 w-5 text-[#D07A54]" />
                <span>Дужы Дом</span>
              </div>
              <p className="mt-2 text-sm text-white/65">
                Строительная компания в Минске. Более 20 лет опыта, свыше 500 завершённых проектов.
              </p>
              <div className="mt-4 flex items-center gap-2 text-xs text-white/70">
                <MapPin className="h-4 w-4 text-[#D07A54]" />
                <span>г. Минск, ул. Платонова 22-601</span>
              </div>
            </div>

            <div>
              <div className="font-mono-tech text-[11px] uppercase tracking-wider text-white/45">
                Телефоны
              </div>
              <div className="mt-3 space-y-2 text-sm text-white/85">
                <a href="tel:+375296296646" className="flex items-center gap-2 hover:text-white">
                  <Phone className="h-4 w-4 text-[#D07A54]" />
                  <span>+375 (29) 629-66-46</span>
                </a>
                <a href="tel:+375296512333" className="flex items-center gap-2 hover:text-white">
                  <Phone className="h-4 w-4 text-[#D07A54]" />
                  <span>+375 (29) 651-23-33</span>
                </a>
              </div>
            </div>

            <div>
              <div className="font-mono-tech text-[11px] uppercase tracking-wider text-white/45">
                Связь
              </div>
              <div className="mt-3 space-y-2 text-sm text-white/85">
                <a
                  href="mailto:info@duzhy-dom.by"
                  className="flex items-center gap-2 hover:text-white"
                >
                  <Mail className="h-4 w-4 text-[#D07A54]" />
                  <span>info@duzhy-dom.by</span>
                </a>
                <a
                  href="https://instagram.com/duzhidom"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 hover:text-white"
                >
                  <Instagram className="h-4 w-4 text-[#D07A54]" />
                  <span>instagram.com/duzhidom</span>
                </a>
              </div>
            </div>
          </div>

          <div className="mt-12 border-t border-white/10 pt-6 text-xs text-white/45">
            Концепт редизайна для duzhy-dom.by · Подготовлено Евгением Работаевым
          </div>
        </div>
      </footer>
    </div>
  );
}
