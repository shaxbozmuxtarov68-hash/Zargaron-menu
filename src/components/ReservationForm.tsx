import { AlertCircle, CheckCircle2, Minus, Plus, Send } from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import type { TranslationBundle } from '../data/translations';
import type {
  Language,
  ReservationApiResponse,
  ReservationFormValues,
  ReservationValidationErrors,
} from '../types/restaurant';
import { getTodayIsoDate, validateReservation } from '../utils/reservationLogic';
import { MovingBorderButton } from './ui/moving-border';
import { ReservationScheduler } from './ui/reservation-scheduler';

interface ReservationFormProps {
  lang: Language;
  t: TranslationBundle;
  prefilledNotes: string;
}

type ZoneKey = 'any' | 'lowerHall' | 'enclosedTerrace' | 'banquet';

export function ReservationForm({
  lang,
  t,
  prefilledNotes,
}: ReservationFormProps) {
  const todayIso = getTodayIsoDate();

  const [values, setValues] = useState<ReservationFormValues>({
    name: '',
    phone: '',
    date: todayIso,
    time: '19:00',
    guests: 2,
    notes: prefilledNotes || '',
  });
  const [selectedZone, setSelectedZone] = useState<ZoneKey>('any');
  const [errors, setErrors] = useState<ReservationValidationErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<{
    api: ReservationApiResponse;
    submitted: ReservationFormValues;
  } | null>(null);

  useEffect(() => {
    if (prefilledNotes) {
      setConfirmation(null);
      setValues((prev) => ({
        ...prev,
        notes: prefilledNotes,
      }));
    }
  }, [prefilledNotes]);

  const c = t.contactsPage;
  const zoneOptions: { key: ZoneKey; label: string }[] = [
    { key: 'any', label: c.scheduler.zones.any },
    { key: 'lowerHall', label: c.scheduler.zones.lowerHall },
    { key: 'enclosedTerrace', label: c.scheduler.zones.enclosedTerrace },
    { key: 'banquet', label: c.scheduler.zones.banquet },
  ];

  const errorText = {
    name:
      errors.name === 'required'
        ? c.errors.nameRequired
        : errors.name === 'too_short'
          ? c.errors.nameTooShort
          : undefined,
    phone:
      errors.phone === 'required'
        ? c.errors.phoneRequired
        : errors.phone === 'invalid'
          ? c.errors.phoneInvalid
          : undefined,
    date:
      errors.date === 'required'
        ? c.errors.dateRequired
        : errors.date === 'past'
          ? c.errors.datePast
          : undefined,
    time:
      errors.time === 'required'
        ? c.errors.timeRequired
        : errors.time === 'outside_hours'
          ? c.errors.timeOutsideHours
          : undefined,
    guests:
      errors.guests === 'invalid_range' ? c.errors.guestsInvalid : undefined,
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitError(null);

    const validation = validateReservation(values, todayIso);
    setErrors(validation);
    if (Object.keys(validation).length > 0) {
      return;
    }

    const chosenZoneLabel =
      selectedZone !== 'any' ? c.scheduler.zones[selectedZone] : '';
    const combinedNotes = [
      chosenZoneLabel ? `[${chosenZoneLabel}]` : '',
      values.notes.trim(),
    ]
      .filter(Boolean)
      .join(' ');

    const payload: ReservationFormValues = {
      ...values,
      notes: combinedNotes,
    };

    setSubmitting(true);
    try {
      const response = await fetch('/api/reservations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...payload,
          lang,
        }),
      });

      const data = (await response.json().catch(() => null)) as
        | (ReservationApiResponse & {
            validationErrors?: ReservationValidationErrors;
          })
        | null;

      if (!response.ok || !data?.ok) {
        if (data?.validationErrors) {
          setErrors(data.validationErrors);
        } else {
          setSubmitError(data?.error || c.errors.serverError);
        }
        return;
      }

      setConfirmation({
        api: data,
        submitted: payload,
      });
    } catch {
      setSubmitError(c.errors.serverError);
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setConfirmation(null);
    setErrors({});
    setSubmitError(null);
    setSelectedZone('any');
    setValues({
      name: '',
      phone: '',
      date: todayIso,
      time: '19:00',
      guests: 2,
      notes: '',
    });
  };

  return (
    <div className="border border-[#E5DFD3] bg-[#FFFFFF] p-6 sm:p-10">
      <div className="border-b border-[#E5DFD3] pb-6">
        <h2 className="font-display text-3xl font-medium text-[#1A1A1A] sm:text-4xl">
          {c.formTitle}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-[#5C5852]">
          {c.formSubtitle}
        </p>
      </div>

      {confirmation ? (
        <div data-testid="reservation-confirmation" className="mt-8 space-y-6">
          <div className="flex items-start gap-4">
            <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center border border-[#9E1B24]/30 bg-[#9E1B24]/10">
              <CheckCircle2 className="h-5 w-5 text-[#9E1B24]" aria-hidden="true" />
            </span>
            <div>
              <h3 className="font-display text-2xl font-medium text-[#1A1A1A]">
                {c.confirmation.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#5C5852]">
                {confirmation.api.telegramDelivered
                  ? c.confirmation.sentViaTelegram
                  : c.confirmation.awaitingBotSetup}
              </p>
            </div>
          </div>

          <dl className="grid grid-cols-1 gap-4 border-y border-[#E5DFD3] py-5 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-[11px] font-medium tracking-[0.14em] uppercase text-[#5C5852]">
                {c.confirmation.referenceLabel}
              </dt>
              <dd className="mt-1 font-semibold text-[#1A1A1A] tabular-nums">
                {confirmation.api.referenceCode}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] font-medium tracking-[0.14em] uppercase text-[#5C5852]">
                {c.confirmation.guestLabel}
              </dt>
              <dd className="mt-1 font-medium text-[#1A1A1A]">
                {confirmation.submitted.name}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] font-medium tracking-[0.14em] uppercase text-[#5C5852]">
                {c.confirmation.dateTimeLabel}
              </dt>
              <dd className="mt-1 font-medium text-[#1A1A1A] tabular-nums">
                {confirmation.submitted.date} · {confirmation.submitted.time}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] font-medium tracking-[0.14em] uppercase text-[#5C5852]">
                {c.confirmation.guestsCountLabel}
              </dt>
              <dd className="mt-1 font-medium text-[#1A1A1A] tabular-nums">
                {confirmation.submitted.guests} {c.guestsUnit}
              </dd>
            </div>
          </dl>

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex h-11 cursor-pointer items-center justify-center border border-[#0B192C] bg-[#FFFFFF] px-6 text-xs font-semibold tracking-[0.12em] uppercase text-[#0B192C] transition-colors hover:bg-[#0B192C] hover:text-[#F7F4EE]"
          >
            {c.confirmation.newReservation}
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-6">
          {/* Interactive Deep Navy Date & Time Scheduler */}
          <div>
            <ReservationScheduler
              selectedDateIso={values.date}
              selectedTime={values.time}
              lang={lang}
              titleLabel={c.scheduler.titleLabel}
              timeZoneLabel={c.scheduler.timeZoneLabel}
              prevWeekAriaLabel={c.scheduler.prevWeek}
              nextWeekAriaLabel={c.scheduler.nextWeek}
              onSelectDateTime={({ dateIso, time }) => {
                setValues((prev) => ({ ...prev, date: dateIso, time }));
                if (errors.date || errors.time) {
                  setErrors((prev) => ({
                    ...prev,
                    date: undefined,
                    time: undefined,
                  }));
                }
              }}
            />
            {(errorText.date || errorText.time) && (
              <p className="mt-2 flex items-center gap-1.5 text-xs text-[#9E1B24]">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{errorText.date || errorText.time}</span>
              </p>
            )}
          </div>

          {/* Real Zone Preference Selector (Pastki zal / Yopiq terrasa / Banket — ZERO VIP) */}
          <div>
            <span className="block text-xs font-medium tracking-[0.1em] uppercase text-[#5C5852]">
              {c.scheduler.zoneLabel}
            </span>
            <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {zoneOptions.map((zone) => {
                const isActive = selectedZone === zone.key;
                return (
                  <button
                    key={zone.key}
                    type="button"
                    aria-pressed={isActive}
                    data-testid={`zone-option-${zone.key}`}
                    onClick={() => setSelectedZone(zone.key)}
                    className={`cursor-pointer border px-3.5 py-2.5 text-left text-xs font-medium transition-colors ${
                      isActive
                        ? 'border-[#0B192C] bg-[#0B192C] text-[#F7F4EE]'
                        : 'border-[#E5DFD3] bg-[#F7F4EE]/55 text-[#1A1A1A] hover:border-[#0B192C]'
                    }`}
                  >
                    {zone.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Name & Phone */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="reserve-name"
                className="block text-xs font-medium tracking-[0.1em] uppercase text-[#5C5852]"
              >
                {c.nameLabel}
              </label>
              <input
                id="reserve-name"
                name="name"
                type="text"
                autoComplete="name"
                required
                value={values.name}
                onChange={(event) => {
                  setValues((prev) => ({ ...prev, name: event.target.value }));
                  if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                }}
                placeholder={c.namePlaceholder}
                aria-invalid={Boolean(errorText.name)}
                className="mt-2 h-12 w-full border border-[#E5DFD3] bg-[#F7F4EE]/55 px-4 text-sm text-[#1A1A1A] placeholder:text-[#8E8980] focus:border-[#0B192C] focus:bg-[#FFFFFF] focus:outline-none"
              />
              {errorText.name && (
                <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#9E1B24]">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{errorText.name}</span>
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="reserve-phone"
                className="block text-xs font-medium tracking-[0.1em] uppercase text-[#5C5852]"
              >
                {c.phoneInputLabel}
              </label>
              <input
                id="reserve-phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                required
                value={values.phone}
                onChange={(event) => {
                  setValues((prev) => ({ ...prev, phone: event.target.value }));
                  if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                }}
                placeholder={c.phonePlaceholder}
                aria-invalid={Boolean(errorText.phone)}
                className="mt-2 h-12 w-full border border-[#E5DFD3] bg-[#F7F4EE]/55 px-4 text-sm text-[#1A1A1A] tabular-nums placeholder:text-[#8E8980] focus:border-[#0B192C] focus:bg-[#FFFFFF] focus:outline-none"
              />
              {errorText.phone && (
                <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#9E1B24]">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{errorText.phone}</span>
                </p>
              )}
            </div>
          </div>

          {/* Synced Date/Time Readout + Guests Stepper */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
            <div>
              <label
                htmlFor="reserve-date"
                className="block text-xs font-medium tracking-[0.1em] uppercase text-[#5C5852]"
              >
                {c.dateLabel}
              </label>
              <input
                id="reserve-date"
                name="date"
                type="date"
                min={todayIso}
                required
                value={values.date}
                onChange={(event) => {
                  setValues((prev) => ({ ...prev, date: event.target.value }));
                  if (errors.date) setErrors((prev) => ({ ...prev, date: undefined }));
                }}
                aria-invalid={Boolean(errorText.date)}
                className="mt-2 h-12 w-full border border-[#E5DFD3] bg-[#F7F4EE]/55 px-3.5 text-sm text-[#1A1A1A] tabular-nums focus:border-[#0B192C] focus:bg-[#FFFFFF] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="reserve-time"
                className="block text-xs font-medium tracking-[0.1em] uppercase text-[#5C5852]"
              >
                {c.timeLabel}
              </label>
              <input
                id="reserve-time"
                name="time"
                type="time"
                min="11:00"
                max="23:00"
                required
                value={values.time}
                onChange={(event) => {
                  setValues((prev) => ({ ...prev, time: event.target.value }));
                  if (errors.time) setErrors((prev) => ({ ...prev, time: undefined }));
                }}
                aria-invalid={Boolean(errorText.time)}
                className="mt-2 h-12 w-full border border-[#E5DFD3] bg-[#F7F4EE]/55 px-3.5 text-sm text-[#1A1A1A] tabular-nums focus:border-[#0B192C] focus:bg-[#FFFFFF] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="reserve-guests"
                className="block text-xs font-medium tracking-[0.1em] uppercase text-[#5C5852]"
              >
                {c.guestsLabel}
              </label>
              <div className="mt-2 flex h-12 items-center justify-between border border-[#E5DFD3] bg-[#F7F4EE]/55 px-1.5">
                <button
                  type="button"
                  onClick={() =>
                    setValues((prev) => ({
                      ...prev,
                      guests: Math.max(1, prev.guests - 1),
                    }))
                  }
                  aria-label="Decrease guests"
                  className="inline-flex h-9 w-9 cursor-pointer items-center justify-center text-[#1A1A1A] transition-colors hover:bg-[#E5DFD3]/70"
                >
                  <Minus className="h-4 w-4" aria-hidden="true" />
                </button>
                <input
                  id="reserve-guests"
                  name="guests"
                  type="number"
                  min={1}
                  max={30}
                  value={values.guests}
                  onChange={(event) => {
                    const parsed = parseInt(event.target.value, 10);
                    setValues((prev) => ({
                      ...prev,
                      guests: Number.isNaN(parsed) ? 1 : Math.min(30, Math.max(1, parsed)),
                    }));
                  }}
                  className="w-12 bg-transparent text-center text-sm font-semibold text-[#1A1A1A] tabular-nums focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() =>
                    setValues((prev) => ({
                      ...prev,
                      guests: Math.min(30, prev.guests + 1),
                    }))
                  }
                  aria-label="Increase guests"
                  className="inline-flex h-9 w-9 cursor-pointer items-center justify-center text-[#1A1A1A] transition-colors hover:bg-[#E5DFD3]/70"
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
              {errorText.guests && (
                <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#9E1B24]">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{errorText.guests}</span>
                </p>
              )}
            </div>
          </div>

          <div>
            <label
              htmlFor="reserve-notes"
              className="block text-xs font-medium tracking-[0.1em] uppercase text-[#5C5852]"
            >
              {c.notesLabel}
            </label>
            <textarea
              id="reserve-notes"
              name="notes"
              rows={3}
              value={values.notes}
              onChange={(event) =>
                setValues((prev) => ({ ...prev, notes: event.target.value }))
              }
              placeholder={c.notesPlaceholder}
              className="mt-2 w-full border border-[#E5DFD3] bg-[#F7F4EE]/55 px-4 py-3 text-sm text-[#1A1A1A] placeholder:text-[#8E8980] focus:border-[#0B192C] focus:bg-[#FFFFFF] focus:outline-none"
            />
          </div>

          {submitError && (
            <div
              role="alert"
              className="flex items-center gap-2 border border-[#9E1B24]/40 bg-[#9E1B24]/8 px-4 py-3 text-sm text-[#9E1B24]"
            >
              <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{submitError}</span>
            </div>
          )}

          <div className="flex flex-col justify-between gap-4 border-t border-[#E5DFD3] pt-5 sm:flex-row sm:items-center">
            <p className="text-xs text-[#5C5852] tabular-nums">{c.hoursHint}</p>
            <MovingBorderButton
              type="submit"
              variant="gold"
              borderRadius="4px"
              duration={3200}
              disabled={submitting}
              containerClassName="shrink-0"
              className="h-12 gap-2 px-8 text-xs font-semibold tracking-[0.14em] uppercase whitespace-nowrap"
            >
              <Send className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{submitting ? c.submittingButton : c.submitButton}</span>
            </MovingBorderButton>
          </div>

          <p className="text-xs leading-relaxed text-[#7A756D]">{c.telegramNote}</p>
        </form>
      )}
    </div>
  );
}
