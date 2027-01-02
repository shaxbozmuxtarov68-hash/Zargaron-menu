import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Calendar, ChevronLeft, ChevronRight, Clock } from 'lucide-react';
import type { Language } from '../../types/restaurant';

function cn(...classes: (string | undefined | false)[]) {
  return classes.filter(Boolean).join(' ');
}

export interface ReservationSchedulerProps {
  selectedDateIso: string;
  selectedTime: string;
  lang: Language;
  timeSlots?: string[];
  timeZoneLabel?: string;
  titleLabel?: string;
  prevWeekAriaLabel?: string;
  nextWeekAriaLabel?: string;
  onSelectDateTime: (dateTime: { dateIso: string; time: string }) => void;
  className?: string;
}

const DEFAULT_SLOTS = [
  '12:00',
  '13:00',
  '14:00',
  '15:00',
  '16:00',
  '17:00',
  '18:00',
  '19:00',
  '20:00',
  '21:00',
  '22:00',
];

const UZ_MONTHS = [
  'Yanvar',
  'Fevral',
  'Mart',
  'Aprel',
  'May',
  'Iyun',
  'Iyul',
  'Avgust',
  'Sentyabr',
  'Oktyabr',
  'Noyabr',
  'Dekabr',
];

const UZ_WEEKDAYS_SHORT = ['Ya', 'Du', 'Se', 'Ch', 'Pa', 'Ju', 'Sh'];

const LOCALE_MAP: Record<Language, string> = {
  uz: 'uz-UZ',
  ru: 'ru-RU',
  en: 'en-US',
  es: 'es-ES',
  zh: 'zh-CN',
};

function parseIsoToLocalDate(iso: string): Date {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!match) {
    const now = new Date();
    now.setHours(0, 0, 0, 0);
    return now;
  }
  const d = new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
  d.setHours(0, 0, 0, 0);
  return d;
}

function formatDateToIso(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function getWeekDays(startDate: Date): Date[] {
  const days: Date[] = [];
  const startOfWeek = new Date(startDate);
  startOfWeek.setHours(0, 0, 0, 0);
  const day = startOfWeek.getDay();
  const diff = startOfWeek.getDate() - day + (day === 0 ? -6 : 1);
  startOfWeek.setDate(diff);
  for (let i = 0; i < 7; i++) {
    const nextDay = new Date(startOfWeek);
    nextDay.setDate(startOfWeek.getDate() + i);
    days.push(nextDay);
  }
  return days;
}

function isBeforeToday(date: Date): boolean {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const target = new Date(date);
  target.setHours(0, 0, 0, 0);
  return target < today;
}

function formatMonthYear(date: Date, lang: Language): string {
  if (lang === 'uz') {
    return `${UZ_MONTHS[date.getMonth()]} ${date.getFullYear()}`;
  }
  return date.toLocaleDateString(LOCALE_MAP[lang], {
    year: 'numeric',
    month: 'long',
  });
}

function formatWeekdayShort(date: Date, lang: Language): string {
  if (lang === 'uz') {
    return UZ_WEEKDAYS_SHORT[date.getDay()];
  }
  return date.toLocaleDateString(LOCALE_MAP[lang], { weekday: 'short' });
}

export const ReservationScheduler: React.FC<ReservationSchedulerProps> = ({
  selectedDateIso,
  selectedTime,
  lang,
  timeSlots = DEFAULT_SLOTS,
  timeZoneLabel = 'Samarqand (GMT +5)',
  titleLabel = 'Sana va vaqtni tanlang',
  prevWeekAriaLabel = 'Previous week',
  nextWeekAriaLabel = 'Next week',
  onSelectDateTime,
  className,
}) => {
  const selectedDate = useMemo(
    () => parseIsoToLocalDate(selectedDateIso),
    [selectedDateIso],
  );
  const [viewDate, setViewDate] = useState<Date>(() => selectedDate);

  useEffect(() => {
    setViewDate(selectedDate);
  }, [selectedDate]);

  const weekDays = useMemo(() => getWeekDays(viewDate), [viewDate]);
  const monthYear = formatMonthYear(viewDate, lang);

  const handleDateSelect = (date: Date) => {
    if (isBeforeToday(date)) return;
    const nextIso = formatDateToIso(date);
    // Keep Sunday booking within opening hours (max 22:00)
    const isSunday = date.getDay() === 0;
    const safeTime =
      isSunday && selectedTime > '22:00' ? '21:00' : selectedTime;
    onSelectDateTime({ dateIso: nextIso, time: safeTime });
  };

  const handleTimeSelect = (time: string) => {
    onSelectDateTime({ dateIso: selectedDateIso, time });
  };

  const changeWeek = (direction: 'prev' | 'next') => {
    const nextDate = new Date(viewDate);
    nextDate.setDate(nextDate.getDate() + (direction === 'next' ? 7 : -7));
    setViewDate(nextDate);
  };

  const canGoPrevWeek = useMemo(() => {
    const firstDayOfWeek = weekDays[0];
    return !isBeforeToday(firstDayOfWeek);
  }, [weekDays]);

  return (
    <div
      data-testid="reservation-scheduler"
      className={cn(
        'w-full border border-[#C5A880]/30 bg-[#102542] p-5 text-[#F7F4EE] shadow-xl sm:p-6',
        className,
      )}
    >
      <div className="space-y-6">
        <div>
          <div className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.18em] uppercase text-[#C5A880]">
            <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{titleLabel}</span>
          </div>
          <div className="mt-2.5 flex items-center justify-between">
            <h3 className="font-display text-2xl font-medium capitalize text-[#F7F4EE]">
              {monthYear}
            </h3>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                aria-label={prevWeekAriaLabel}
                disabled={!canGoPrevWeek}
                onClick={() => changeWeek('prev')}
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center border border-[#C5A880]/25 bg-[#0B192C]/60 text-[#F7F4EE]/85 transition-colors hover:border-[#C5A880] hover:text-[#F7F4EE] disabled:cursor-not-allowed disabled:opacity-35"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label={nextWeekAriaLabel}
                onClick={() => changeWeek('next')}
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center border border-[#C5A880]/25 bg-[#0B192C]/60 text-[#F7F4EE]/85 transition-colors hover:border-[#C5A880] hover:text-[#F7F4EE]"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* 7-Day Interactive Week Grid */}
        <div className="grid grid-cols-7 gap-1.5">
          {weekDays.map((day) => {
            const iso = formatDateToIso(day);
            const isSelected = iso === selectedDateIso;
            const disabled = isBeforeToday(day);
            return (
              <div key={iso} className="flex flex-col items-center">
                <span className="mb-2 text-[11px] font-medium uppercase text-[#F7F4EE]/60">
                  {formatWeekdayShort(day, lang)}
                </span>
                <button
                  type="button"
                  disabled={disabled}
                  aria-pressed={isSelected}
                  aria-label={`${iso}`}
                  data-testid={`scheduler-day-${iso}`}
                  onClick={() => handleDateSelect(day)}
                  className={cn(
                    'relative isolate flex h-10 w-10 items-center justify-center text-sm font-medium tabular-nums transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C5A880]',
                    disabled
                      ? 'cursor-not-allowed opacity-30'
                      : isSelected
                        ? 'cursor-pointer font-semibold text-[#0B192C]'
                        : 'cursor-pointer text-[#F7F4EE] hover:bg-[#F7F4EE]/10',
                  )}
                >
                  <AnimatePresence>
                    {isSelected && (
                      <motion.div
                        layoutId="zargaron-date-pill"
                        className="absolute inset-0 z-0 bg-[#C5A880]"
                        initial={{ scale: 0.7, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.7, opacity: 0 }}
                        transition={{
                          type: 'spring',
                          stiffness: 340,
                          damping: 26,
                        }}
                      />
                    )}
                  </AnimatePresence>
                  <span className="relative z-10">{day.getDate()}</span>
                </button>
              </div>
            );
          })}
        </div>

        {/* Time Slots Grid */}
        <div className="border-t border-[#C5A880]/20 pt-5">
          <div className="flex items-center gap-1.5 text-xs font-medium text-[#F7F4EE]/72">
            <Clock className="h-3.5 w-3.5 text-[#C5A880]" aria-hidden="true" />
            <span>{timeZoneLabel}</span>
          </div>
          <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-4">
            {timeSlots.map((time) => {
              const isSelected = selectedTime === time;
              return (
                <button
                  key={time}
                  type="button"
                  aria-pressed={isSelected}
                  data-testid={`scheduler-time-${time}`}
                  onClick={() => handleTimeSelect(time)}
                  className={cn(
                    'relative isolate cursor-pointer border px-3 py-2 text-sm font-medium tabular-nums transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C5A880]',
                    isSelected
                      ? 'border-[#C5A880] font-semibold text-[#0B192C]'
                      : 'border-[#C5A880]/20 bg-[#0B192C]/55 text-[#F7F4EE]/85 hover:border-[#C5A880]/55 hover:text-[#F7F4EE]',
                  )}
                >
                  <AnimatePresence>
                    {isSelected && (
                      <motion.div
                        layoutId="zargaron-time-pill"
                        className="absolute inset-0 z-0 bg-[#C5A880]"
                        initial={{ scale: 0.7, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.7, opacity: 0 }}
                        transition={{
                          type: 'spring',
                          stiffness: 340,
                          damping: 26,
                        }}
                      />
                    )}
                  </AnimatePresence>
                  <span className="relative z-10">{time}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
