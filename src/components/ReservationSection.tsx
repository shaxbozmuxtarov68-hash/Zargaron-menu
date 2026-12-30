import { AlertCircle, CheckCircle2, Minus, Phone, Plus, Send } from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import { RESTAURANT_INFO } from '../data/restaurantInfo';
import type { TranslationBundle } from '../data/translations';
import type {
  Language,
  ReservationApiResponse,
  ReservationFormValues,
  ReservationValidationErrors,
} from '../types/restaurant';
import { getTodayIsoDate, validateReservation } from '../utils/reservationLogic';
import { CornerNaqshFiligree, SamarkandMandalaBackdrop } from './OrientalOrnaments';
import { ScrollReveal } from './ScrollReveal';

interface ReservationSectionProps {
  lang: Language;
  t: TranslationBundle;
  prefilledNotes: string;
}

export function ReservationSection({
  lang,
  t,
  prefilledNotes,
}: ReservationSectionProps) {
  const todayIso = getTodayIsoDate();

  const [values, setValues] = useState<ReservationFormValues>({
    name: '',
    phone: '',
    date: todayIso,
    time: '19:00',
    guests: 2,
    notes: '',
  });
  const [errors, setErrors] = useState<ReservationValidationErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<{
    api: ReservationApiResponse;
    submitted: ReservationFormValues;
  } | null>(null);

  useEffect(() => {
    if (prefilledNotes) {
      setValues((prev) => ({
        ...prev,
        notes: prefilledNotes,
      }));
    }
  }, [prefilledNotes]);

  const errorText = {
    name:
      errors.name === 'required'
        ? t.reservation.errors.nameRequired
        : errors.name === 'too_short'
          ? t.reservation.errors.nameTooShort
          : undefined,
    phone:
      errors.phone === 'required'
        ? t.reservation.errors.phoneRequired
        : errors.phone === 'invalid'
          ? t.reservation.errors.phoneInvalid
          : undefined,
    date:
      errors.date === 'required'
        ? t.reservation.errors.dateRequired
        : errors.date === 'past'
          ? t.reservation.errors.datePast
          : undefined,
    time:
      errors.time === 'required'
        ? t.reservation.errors.timeRequired
        : errors.time === 'outside_hours'
          ? t.reservation.errors.timeOutsideHours
          : undefined,
    guests:
      errors.guests === 'invalid_range' ? t.reservation.errors.guestsInvalid : undefined,
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitError(null);

    const validation = validateReservation(values, todayIso);
    setErrors(validation);
    if (Object.keys(validation).length > 0) {
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/reservations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...values,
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
          setSubmitError(data?.error || t.reservation.errors.serverError);
        }
        return;
      }

      setConfirmation({
        api: data,
        submitted: { ...values },
      });
    } catch {
      setSubmitError(t.reservation.errors.serverError);
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setConfirmation(null);
    setErrors({});
    setSubmitError(null);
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
    <section
      id="reservation"
      aria-labelledby="reservation-heading"
      className="relative scroll-mt-20 overflow-hidden border-t border-[#D4AF37]/15 py-20 sm:py-28"
    >
      <SamarkandMandalaBackdrop className="absolute -bottom-28 -left-24 hidden h-80 w-80 opacity-[0.07] lg:block" />
      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left editorial column */}
          <ScrollReveal className="flex flex-col justify-between lg:col-span-5">
            <div>
              <h2
                id="reservation-heading"
                className="font-display text-3xl font-semibold tracking-tight text-[#F7F3EB] sm:text-5xl"
                style={{ textWrap: 'balance' }}
              >
                {t.reservation.sectionTitle}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#B6ABA0] sm:text-base">
                {t.reservation.sectionSubtitle}
              </p>

              <div className="mt-8 space-y-5 border-t border-[#D4AF37]/20 pt-6 text-sm">
                <div>
                  <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#D4AF37]">
                    {t.hero.hoursLabel}
                  </p>
                  <p className="mt-1.5 text-[#F7F3EB] tabular-nums">
                    {RESTAURANT_INFO.hoursMonSat[lang]}
                  </p>
                  <p className="text-[#B6ABA0] tabular-nums">
                    {RESTAURANT_INFO.hoursSun[lang]}
                  </p>
                </div>

                <div>
                  <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#D4AF37]">
                    {t.hero.phoneLabel}
                  </p>
                  <a
                    href={RESTAURANT_INFO.phoneHref}
                    className="mt-1.5 inline-flex items-center gap-2 font-semibold text-[#F7F3EB] tabular-nums transition-colors hover:text-[#E8D5B5]"
                  >
                    <Phone className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
                    <span>{RESTAURANT_INFO.phoneDisplay}</span>
                  </a>
                </div>
              </div>
            </div>

            <p className="mt-8 border-t border-[#D4AF37]/20 pt-5 text-xs leading-relaxed text-[#9E9388]">
              {t.reservation.telegramNote}
            </p>
          </ScrollReveal>

          {/* Right reservation form / confirmation card */}
          <ScrollReveal delayMs={100} className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-2xl border border-[#D4AF37]/28 bg-[#141210] p-6 shadow-2xl shadow-black/40 sm:p-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-[#8B1E24]/80 to-transparent"
              />
              <CornerNaqshFiligree />
              {confirmation ? (
                <div data-testid="reservation-confirmation" className="space-y-6">
                  <div className="flex items-start gap-3.5">
                    <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#D4AF37]/40 bg-[#8B1E24]/30">
                      <CheckCircle2
                        className="h-5 w-5 text-[#E8D5B5]"
                        aria-hidden="true"
                      />
                    </span>
                    <div>
                      <h3 className="font-display text-3xl font-semibold text-[#F7F3EB]">
                        {t.reservation.confirmation.title}
                      </h3>
                      <p className="mt-1 text-sm text-[#B6ABA0]">
                        {confirmation.api.telegramDelivered
                          ? t.reservation.confirmation.sentViaTelegram
                          : t.reservation.confirmation.awaitingBotSetup}
                      </p>
                    </div>
                  </div>

                  <dl className="grid grid-cols-1 gap-4 border-y border-[#D4AF37]/20 py-5 text-sm sm:grid-cols-2">
                    <div>
                      <dt className="text-xs tracking-[0.1em] uppercase text-[#D4AF37]">
                        {t.reservation.confirmation.referenceLabel}
                      </dt>
                      <dd className="mt-1 font-semibold text-[#F7F3EB] tabular-nums">
                        {confirmation.api.referenceCode}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs tracking-[0.1em] uppercase text-[#D4AF37]">
                        {t.reservation.confirmation.guestLabel}
                      </dt>
                      <dd className="mt-1 font-medium text-[#F7F3EB]">
                        {confirmation.submitted.name}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs tracking-[0.1em] uppercase text-[#D4AF37]">
                        {t.reservation.confirmation.dateTimeLabel}
                      </dt>
                      <dd className="mt-1 font-medium text-[#F7F3EB] tabular-nums">
                        {confirmation.submitted.date} · {confirmation.submitted.time}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs tracking-[0.1em] uppercase text-[#D4AF37]">
                        {t.reservation.confirmation.guestsCountLabel}
                      </dt>
                      <dd className="mt-1 font-medium text-[#F7F3EB] tabular-nums">
                        {confirmation.submitted.guests} {t.reservation.guestsUnit}
                      </dd>
                    </div>
                  </dl>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex min-h-[46px] cursor-pointer items-center justify-center rounded-lg border border-[#D4AF37]/45 bg-[#0A0908] px-5 py-2.5 text-sm font-semibold text-[#F7F3EB] transition-colors hover:border-[#D4AF37] hover:bg-[#8B1E24]/30"
                  >
                    {t.reservation.confirmation.newReservation}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="reserve-name"
                        className="block text-sm font-medium text-[#E8D5B5]"
                      >
                        {t.reservation.nameLabel}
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
                        placeholder={t.reservation.namePlaceholder}
                        aria-invalid={Boolean(errorText.name)}
                        className="mt-2 min-h-[46px] w-full rounded-lg border border-[#D4AF37]/25 bg-[#0A0908] px-4 py-2.5 text-sm text-[#F7F3EB] placeholder:text-[#7E746A] focus:border-[#D4AF37] focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/25"
                      />
                      {errorText.name && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#F4B4B4]">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errorText.name}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="reserve-phone"
                        className="block text-sm font-medium text-[#E8D5B5]"
                      >
                        {t.reservation.phoneLabel}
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
                        placeholder={t.reservation.phonePlaceholder}
                        aria-invalid={Boolean(errorText.phone)}
                        className="mt-2 min-h-[46px] w-full rounded-lg border border-[#D4AF37]/25 bg-[#0A0908] px-4 py-2.5 text-sm text-[#F7F3EB] tabular-nums placeholder:text-[#7E746A] focus:border-[#D4AF37] focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/25"
                      />
                      {errorText.phone && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#F4B4B4]">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errorText.phone}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                    <div>
                      <label
                        htmlFor="reserve-date"
                        className="block text-sm font-medium text-[#E8D5B5]"
                      >
                        {t.reservation.dateLabel}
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
                        className="mt-2 min-h-[46px] w-full rounded-lg border border-[#D4AF37]/25 bg-[#0A0908] px-3.5 py-2.5 text-sm text-[#F7F3EB] tabular-nums focus:border-[#D4AF37] focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/25"
                      />
                      {errorText.date && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#F4B4B4]">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errorText.date}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="reserve-time"
                        className="block text-sm font-medium text-[#E8D5B5]"
                      >
                        {t.reservation.timeLabel}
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
                        className="mt-2 min-h-[46px] w-full rounded-lg border border-[#D4AF37]/25 bg-[#0A0908] px-3.5 py-2.5 text-sm text-[#F7F3EB] tabular-nums focus:border-[#D4AF37] focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/25"
                      />
                      {errorText.time && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#F4B4B4]">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errorText.time}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="reserve-guests"
                        className="block text-sm font-medium text-[#E8D5B5]"
                      >
                        {t.reservation.guestsLabel}
                      </label>
                      <div className="mt-2 flex min-h-[46px] items-center justify-between rounded-lg border border-[#D4AF37]/25 bg-[#0A0908] px-1.5">
                        <button
                          type="button"
                          onClick={() =>
                            setValues((prev) => ({
                              ...prev,
                              guests: Math.max(1, prev.guests - 1),
                            }))
                          }
                          aria-label="Decrease guests"
                          className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-md text-[#F7F3EB] transition-colors hover:bg-[#1D1A17]"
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
                          className="w-14 bg-transparent text-center text-sm font-semibold text-[#F7F3EB] tabular-nums focus:outline-none"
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
                          className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-md text-[#F7F3EB] transition-colors hover:bg-[#1D1A17]"
                        >
                          <Plus className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                      {errorText.guests && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#F4B4B4]">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errorText.guests}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="reserve-notes"
                      className="block text-sm font-medium text-[#E8D5B5]"
                    >
                      {t.reservation.notesLabel}
                    </label>
                    <textarea
                      id="reserve-notes"
                      name="notes"
                      rows={3}
                      value={values.notes}
                      onChange={(event) =>
                        setValues((prev) => ({ ...prev, notes: event.target.value }))
                      }
                      placeholder={t.reservation.notesPlaceholder}
                      className="mt-2 w-full rounded-lg border border-[#D4AF37]/25 bg-[#0A0908] px-4 py-3 text-sm text-[#F7F3EB] placeholder:text-[#7E746A] focus:border-[#D4AF37] focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/25"
                    />
                  </div>

                  {submitError && (
                    <div
                      role="alert"
                      className="flex items-center gap-2 rounded-lg border border-[#8B1E24]/80 bg-[#8B1E24]/25 px-4 py-3 text-sm text-[#F6C4C4]"
                    >
                      <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{submitError}</span>
                    </div>
                  )}

                  <div className="flex flex-col justify-between gap-4 pt-2 sm:flex-row sm:items-center">
                    <p className="text-xs text-[#9E9388] tabular-nums">
                      {t.reservation.hoursHint}
                    </p>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="btn-gold-shimmer inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#D4AF37] px-7 py-3 text-sm font-semibold text-[#0A0908] whitespace-nowrap shrink-0 transition-all duration-200 hover:bg-[#E8D5B5] disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8D5B5] focus-visible:ring-offset-2 focus-visible:ring-offset-[#141210]"
                    >
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>
                        {submitting
                          ? t.reservation.submittingButton
                          : t.reservation.submitButton}
                      </span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
