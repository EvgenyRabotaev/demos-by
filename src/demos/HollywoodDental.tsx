import { useState } from 'react';
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  Instagram,
  Mail,
  MapPin,
  Microscope,
  Phone,
  Send,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { ConceptBar } from '../components/ConceptBar';

interface Props {
  onBack: () => void;
}

const SERVICES = [
  {
    id: 'surgery',
    code: '01',
    title: 'Хирургия и имплантация',
    desc: 'Имплантация и сложные удаления с применением микроскопа и 3D-навигации для точного и бережного вмешательства.',
    tag: 'Микроскоп · 3D-навигация',
  },
  {
    id: 'prosthetics',
    code: '02',
    title: 'Протезирование',
    desc: 'Керамика и диоксид циркония. Каждый протез изготавливается индивидуально в собственной зуботехнической лаборатории.',
    tag: 'Собственная лаборатория',
  },
  {
    id: 'therapy',
    code: '03',
    title: 'Лечение зубов',
    desc: 'Терапевтическая стоматология, сохранение и восстановление зубов с аккуратным подходом и вниманием к комфорту.',
    tag: 'Терапия',
  },
  {
    id: 'hygiene',
    code: '04',
    title: 'Профилактика и отбеливание',
    desc: 'Профессиональная гигиена, профилактические осмотры и эстетическое отбеливание для поддержания здоровья эмали.',
    tag: 'Эстетика',
  },
  {
    id: 'xray',
    code: '05',
    title: 'Снимки зубов и диагностика',
    desc: 'Диагностические снимки для точного планирования лечения, имплантации и ортопедических работ.',
    tag: 'Диагностика',
  },
];

const TIME_SLOTS = [
  { id: 'morning', label: 'Утро', sub: '08:00 – 12:00' },
  { id: 'day', label: 'День', sub: '12:00 – 17:00' },
  { id: 'evening', label: 'Вечер', sub: '17:00 – 21:00' },
  { id: 'sat', label: 'Суббота', sub: '09:00 – 16:00' },
];

const CHANNELS = ['Звонок администратора', 'Telegram', 'Viber / WhatsApp'] as const;

export function HollywoodDental({ onBack }: Props) {
  const [selectedService, setSelectedService] = useState(SERVICES[0].id);
  const [selectedSlot, setSelectedSlot] = useState(TIME_SLOTS[0].id);
  const [selectedChannel, setSelectedChannel] = useState<(typeof CHANNELS)[number]>('Telegram');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const activeService = SERVICES.find((s) => s.id === selectedService) ?? SERVICES[0];
  const activeSlot = TIME_SLOTS.find((t) => t.id === selectedSlot) ?? TIME_SLOTS[0];

  const handleBookClick = (serviceId: string) => {
    setSelectedService(serviceId);
    setSubmitted(false);
    document.getElementById('hd-booking')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#FAFAF9] text-[#141817]">
      <ConceptBar theme="light" onBack={onBack} />

      {/* Clinic Header */}
      <header className="border-b border-[#E7E9E8] bg-[#FAFAF9]/90 backdrop-blur-md">
        <div className="mx-auto flex h-18 max-w-6xl items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0F3D3E] text-xs font-semibold tracking-wider text-white">
              HD
            </div>
            <div>
              <div className="font-display text-sm font-bold tracking-tight text-[#141817]">
                Голливуд Дентал
              </div>
              <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[#5A6563]">
                Гродно · с 2008 года
              </div>
            </div>
          </div>

          <nav className="hidden items-center gap-8 text-sm text-[#4A5553] md:flex">
            <a href="#hd-services" className="transition-colors hover:text-[#0F3D3E]">
              Услуги
            </a>
            <a href="#hd-lab" className="transition-colors hover:text-[#0F3D3E]">
              Лаборатория
            </a>
            <a href="#hd-booking" className="transition-colors hover:text-[#0F3D3E]">
              Онлайн-запись
            </a>
            <a href="#hd-contacts" className="transition-colors hover:text-[#0F3D3E]">
              Контакты
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="tel:160"
              className="hidden items-center gap-1.5 font-mono-tech text-xs font-medium text-[#0F3D3E] sm:inline-flex"
            >
              <Phone className="h-3.5 w-3.5" />
              <span>160</span>
            </a>
            <a
              href="#hd-booking"
              className="inline-flex items-center rounded-full bg-[#0F3D3E] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#144E4F]"
            >
              Записаться
            </a>
          </div>
        </div>
      </header>

      {/* Hero — Airy Clinical Minimalism */}
      <section className="mx-auto max-w-6xl px-4 pb-20 pt-16 sm:px-6 sm:pb-28 sm:pt-24">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#DDE4E2] bg-white px-3.5 py-1.5 font-mono-tech text-[11px] text-[#0F3D3E]">
              <span>Гродно · ООО «Голливуд Дентал»</span>
            </div>

            <h1 className="mt-7 font-display text-4xl font-bold tracking-tight text-[#141817] sm:text-5xl lg:text-[56px] lg:leading-[1.06]">
              Эстетическая стоматология без спешки и стресса.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#525E5C] sm:text-lg">
              Лечение, имплантация с 3D-навигацией и протезирование с собственной зуботехнической
              лабораторией. Работаем в Гродно с 2008 года.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#hd-booking"
                className="inline-flex items-center gap-2 rounded-full bg-[#0F3D3E] px-6 py-3.5 text-sm font-medium text-white transition-all hover:bg-[#144E4F]"
              >
                <span>Записаться на приём</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="tel:160"
                className="inline-flex items-center gap-2 rounded-full border border-[#D8DFDD] bg-white px-5 py-3.5 text-sm font-medium text-[#141817] transition-colors hover:border-[#0F3D3E]/40"
              >
                <Phone className="h-4 w-4 text-[#0F3D3E]" />
                <span>Короткий номер 160</span>
              </a>
            </div>
          </div>

          {/* Single calm architectural visual */}
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-3xl border border-[#E4E9E7] bg-[#F3EFE8] p-7 sm:p-9">
              <div className="flex items-center justify-between">
                <span className="font-mono-tech text-[11px] uppercase tracking-widest text-[#0F3D3E]/70">
                  HOLLYWOOD DENTAL
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/80 px-2.5 py-1 text-[11px] font-medium text-[#0F3D3E]">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
                  Приём по записи
                </span>
              </div>

              <div className="my-10 flex items-center justify-center">
                <svg className="h-40 w-40" viewBox="0 0 180 180" fill="none">
                  <circle cx="90" cy="90" r="76" stroke="#0F3D3E" strokeOpacity="0.14" strokeWidth="1" />
                  <circle cx="90" cy="90" r="54" stroke="#0F3D3E" strokeOpacity="0.22" strokeWidth="1" strokeDasharray="4 4" />
                  <path
                    d="M66 58 C56 58, 48 68, 50 84 C52 102, 58 128, 68 128 C75 128, 78 108, 90 108 C102 108, 105 128, 112 128 C122 128, 128 102, 130 84 C132 68, 124 58, 114 58 C104 58, 98 64, 90 64 C82 64, 76 58, 66 58 Z"
                    fill="#FFFFFF"
                    stroke="#0F3D3E"
                    strokeWidth="2"
                  />
                  <path
                    d="M72 72 C78 76, 84 77, 90 77"
                    stroke="#0F3D3E"
                    strokeOpacity="0.35"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </svg>
              </div>

              <div className="grid grid-cols-2 gap-3 border-t border-[#E0DBD0] pt-5">
                <div>
                  <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[#6A716E]">
                    График работы
                  </div>
                  <div className="mt-1 text-xs font-semibold text-[#141817]">
                    Пн–Пт 8:00–21:00
                  </div>
                  <div className="text-xs text-[#525E5C]">Сб 9:00–16:00</div>
                </div>
                <div>
                  <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[#6A716E]">
                    Лаборатория
                  </div>
                  <div className="mt-1 text-xs font-semibold text-[#141817]">
                    Собственная база
                  </div>
                  <div className="text-xs text-[#525E5C]">Керамика и цирконий</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="hd-services" className="border-t border-[#E7E9E8] bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="font-mono-tech text-[11px] uppercase tracking-widest text-[#0F3D3E]">
                Направления помощи
              </div>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#141817]">
                Полный спектр стоматологических услуг
              </h2>
            </div>
            <p className="max-w-sm text-sm text-[#5A6563]">
              Нажмите на нужное направление, чтобы сразу выбрать его в форме записи ниже.
            </p>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service) => (
              <div
                key={service.id}
                className="flex flex-col justify-between rounded-2xl border border-[#E7E9E8] bg-[#FAFAF9] p-6 transition-colors hover:border-[#0F3D3E]/35"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono-tech text-xs text-[#0F3D3E]/60">{service.code}</span>
                    <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-medium text-[#4A5553] border border-[#E7E9E8]">
                      {service.tag}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-[#141817]">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#525E5C]">{service.desc}</p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[#EAECEB] pt-4">
                  <span className="text-xs text-[#6A7370]">Стоимость — после осмотра</span>
                  <button
                    type="button"
                    onClick={() => handleBookClick(service.id)}
                    className="inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-[#0F3D3E] hover:underline"
                  >
                    Выбрать
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lab & Standards */}
      <section id="hd-lab" className="border-t border-[#E7E9E8] bg-[#FAFAF9] py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-8 lg:grid-cols-3">
            <div className="rounded-2xl border border-[#E7E9E8] bg-white p-7">
              <Microscope className="h-6 w-6 text-[#0F3D3E]" />
              <h3 className="mt-5 font-display text-lg font-bold text-[#141817]">
                Микроскоп и 3D-навигация
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#525E5C]">
                Точная работа при имплантации и сложных клинических случаях — с бережным
                отношением к здоровым тканям.
              </p>
            </div>
            <div className="rounded-2xl border border-[#E7E9E8] bg-white p-7">
              <Sparkles className="h-6 w-6 text-[#0F3D3E]" />
              <h3 className="mt-5 font-display text-lg font-bold text-[#141817]">
                Собственная лаборатория
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#525E5C]">
                Индивидуальное изготовление протезов из керамики и диоксида циркония без
                посредников и лишнего ожидания.
              </p>
            </div>
            <div className="rounded-2xl border border-[#E7E9E8] bg-white p-7">
              <ShieldCheck className="h-6 w-6 text-[#0F3D3E]" />
              <h3 className="mt-5 font-display text-lg font-bold text-[#141817]">
                Опыт клиники с 2008 года
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#525E5C]">
                Команда специалистов ООО «Голливуд Дентал» с научной подготовкой, внимательным
                приёмом и спокойной атмосферой.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Online Booking */}
      <section id="hd-booking" className="border-t border-[#E7E9E8] bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="font-mono-tech text-[11px] uppercase tracking-widest text-[#0F3D3E]">
                Онлайн-запись
              </div>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#141817]">
                Запись на приём за 30 секунд
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#525E5C]">
                Выберите направление, удобный интервал и способ связи — администратор клиники
                подтвердит точное время визита.
              </p>

              <div className="mt-8 rounded-2xl border border-[#E4E9E7] bg-[#F3EFE8]/70 p-6">
                <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[#5A6563]">
                  Выбранные параметры
                </div>
                <dl className="mt-4 space-y-3 text-sm">
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#5A6563]">Направление</dt>
                    <dd className="text-right font-medium text-[#141817]">{activeService.title}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#5A6563]">Интервал</dt>
                    <dd className="text-right font-medium text-[#141817]">
                      {activeSlot.label} ({activeSlot.sub})
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#5A6563]">Связь</dt>
                    <dd className="text-right font-medium text-[#141817]">{selectedChannel}</dd>
                  </div>
                  <div className="flex justify-between gap-4 border-t border-[#DFD9CE] pt-3">
                    <dt className="text-[#5A6563]">Стоимость</dt>
                    <dd className="text-right font-medium text-[#0F3D3E]">
                      Уточняется при записи
                    </dd>
                  </div>
                </dl>
              </div>
            </div>

            <div className="lg:col-span-7">
              <form
                onSubmit={handleSubmit}
                className="rounded-3xl border border-[#E4E9E7] bg-[#FAFAF9] p-6 sm:p-8"
              >
                <div>
                  <label className="font-mono-tech text-[11px] uppercase tracking-wider text-[#5A6563]">
                    1. Направление
                  </label>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {SERVICES.map((s) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => {
                          setSelectedService(s.id);
                          setSubmitted(false);
                        }}
                        className={`cursor-pointer rounded-full border px-3.5 py-2 text-xs font-medium transition-colors ${
                          selectedService === s.id
                            ? 'border-[#0F3D3E] bg-[#0F3D3E] text-white'
                            : 'border-[#DCE2E0] bg-white text-[#34403E] hover:border-[#0F3D3E]/50'
                        }`}
                      >
                        {s.title}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-7">
                  <label className="font-mono-tech text-[11px] uppercase tracking-wider text-[#5A6563]">
                    2. Удобное время
                  </label>
                  <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                    {TIME_SLOTS.map((slot) => (
                      <button
                        key={slot.id}
                        type="button"
                        onClick={() => {
                          setSelectedSlot(slot.id);
                          setSubmitted(false);
                        }}
                        className={`cursor-pointer rounded-xl border p-3 text-left transition-colors ${
                          selectedSlot === slot.id
                            ? 'border-[#0F3D3E] bg-[#0F3D3E] text-white'
                            : 'border-[#DCE2E0] bg-white text-[#141817] hover:border-[#0F3D3E]/50'
                        }`}
                      >
                        <div className="text-xs font-semibold">{slot.label}</div>
                        <div
                          className={`mt-0.5 font-mono-tech text-[10px] ${
                            selectedSlot === slot.id ? 'text-white/80' : 'text-[#5A6563]'
                          }`}
                        >
                          {slot.sub}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-7">
                  <label className="font-mono-tech text-[11px] uppercase tracking-wider text-[#5A6563]">
                    3. Как с вами связаться
                  </label>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {CHANNELS.map((ch) => (
                      <button
                        key={ch}
                        type="button"
                        onClick={() => {
                          setSelectedChannel(ch);
                          setSubmitted(false);
                        }}
                        className={`cursor-pointer rounded-full border px-3.5 py-2 text-xs font-medium transition-colors ${
                          selectedChannel === ch
                            ? 'border-[#0F3D3E] bg-[#0F3D3E]/10 text-[#0F3D3E]'
                            : 'border-[#DCE2E0] bg-white text-[#4A5553]'
                        }`}
                      >
                        {ch}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-7 grid gap-3 sm:grid-cols-2">
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ваше имя"
                    className="rounded-xl border border-[#DCE2E0] bg-white px-4 py-3 text-sm text-[#141817] placeholder:text-[#8A9491] focus:border-[#0F3D3E] focus:outline-none"
                  />
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+375 (__) ___-__-__"
                    className="rounded-xl border border-[#DCE2E0] bg-white px-4 py-3 text-sm text-[#141817] placeholder:text-[#8A9491] focus:border-[#0F3D3E] focus:outline-none"
                  />
                </div>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <button
                    type="submit"
                    className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-[#0F3D3E] px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-[#144E4F]"
                  >
                    <Calendar className="h-4 w-4" />
                    <span>Отправить заявку на запись</span>
                  </button>
                  <span className="text-[11px] text-[#6A7370]">
                    Демо-форма: показывает сценарий записи
                  </span>
                </div>

                {submitted && (
                  <div className="mt-5 flex items-start gap-3 rounded-2xl border border-emerald-200 bg-emerald-50/80 p-4 text-sm text-emerald-950">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
                    <div>
                      <div className="font-semibold">Заявка сформирована (демо-режим)</div>
                      <p className="mt-1 text-xs leading-relaxed text-emerald-900/80">
                        {name || 'Пациент'} · {activeService.title} · {activeSlot.label} (
                        {activeSlot.sub}) · Связь: {selectedChannel}. В рабочей версии заявка
                        мгновенно уходит в Telegram администратора клиники.
                      </p>
                    </div>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Contacts Footer */}
      <footer id="hd-contacts" className="border-t border-[#E7E9E8] bg-[#102626] py-16 text-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-10 md:grid-cols-3">
            <div>
              <div className="font-display text-lg font-bold">ООО «Голливуд Дентал»</div>
              <p className="mt-2 text-sm text-white/70">
                Эстетическая стоматология в Гродно. Работаем с 2008 года.
              </p>
              <div className="mt-4 flex items-center gap-2 text-xs text-white/70">
                <MapPin className="h-4 w-4 text-emerald-300" />
                <span>г. Гродно, Беларусь</span>
              </div>
            </div>

            <div>
              <div className="font-mono-tech text-[11px] uppercase tracking-wider text-white/50">
                Телефоны и график
              </div>
              <div className="mt-3 space-y-1.5 text-sm">
                <div>Короткий номер: 160</div>
                <div>+375 (15) 233-88-88</div>
                <div>+375 (15) 243-88-88</div>
              </div>
              <div className="mt-4 flex items-center gap-2 text-xs text-white/70">
                <Clock className="h-3.5 w-3.5 text-emerald-300" />
                <span>Пн–Пт 8:00–21:00 · Сб 9:00–16:00</span>
              </div>
            </div>

            <div>
              <div className="font-mono-tech text-[11px] uppercase tracking-wider text-white/50">
                Онлайн-каналы
              </div>
              <div className="mt-3 space-y-2 text-sm text-white/85">
                <a
                  href="https://t.me/HollywoodDental"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 hover:text-white"
                >
                  <Send className="h-4 w-4 text-emerald-300" />
                  <span>t.me/HollywoodDental</span>
                </a>
                <a
                  href="https://instagram.com/hollywooddental"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 hover:text-white"
                >
                  <Instagram className="h-4 w-4 text-emerald-300" />
                  <span>instagram.com/hollywooddental</span>
                </a>
                <div className="flex items-center gap-2 text-white/70">
                  <Mail className="h-4 w-4 text-emerald-300" />
                  <span>v6788888@yandex.by</span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 border-t border-white/10 pt-6 text-xs text-white/50">
            Концепт редизайна для g-d.by · Подготовлено Евгением Работаевым
          </div>
        </div>
      </footer>
    </div>
  );
}
