"use client";

import { useState } from "react";
import { useForm, Controller, type Resolver } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion, AnimatePresence } from "framer-motion";
import AnimatedSection from "@/components/ui/AnimatedSection";
import Calendar from "@/components/ui/Calendar";
import { bookingSchema, type BookingFormData, calculateNights } from "@/lib/schemas";
import { APARTMENTS } from "@/lib/constants";
import { Check, Loader2, AlertCircle } from "lucide-react";

type FormStatus = "idle" | "loading" | "success" | "error";

export default function BookingForm() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [showCheckIn, setShowCheckIn] = useState(false);
  const [showCheckOut, setShowCheckOut] = useState(false);

  const {
    register,
    handleSubmit,
    control,
    watch,
    formState: { errors },
    reset,
  } = useForm<BookingFormData>({
    resolver: zodResolver(bookingSchema) as Resolver<BookingFormData>,
    defaultValues: {
      apartment: undefined,
      guests: 2,
      pets: false,
      petDetails: "",
      notes: "",
      privacy: undefined as unknown as true,
    },
  });

  const watchCheckIn = watch("checkIn");
  const watchCheckOut = watch("checkOut");
  const watchPets = watch("pets");
  const watchApartment = watch("apartment");

  const nights =
    watchCheckIn && watchCheckOut
      ? calculateNights(watchCheckIn, watchCheckOut)
      : 0;

  const onSubmit = async (data: BookingFormData) => {
    setStatus("loading");
    try {
      const res = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...data,
          checkIn: data.checkIn.toISOString(),
          checkOut: data.checkOut.toISOString(),
        }),
      });
      if (!res.ok) throw new Error("Errore invio");
      setStatus("success");
      reset();
    } catch {
      setStatus("error");
    }
  };

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  // Stili condivisi
  const inputClass =
    "w-full rounded-lg border border-brown/20 bg-white px-4 py-3 text-sm text-brown outline-none transition-colors focus:border-terracotta focus:ring-1 focus:ring-terracotta";
  const labelClass = "mb-1.5 block text-sm font-medium text-brown";
  const errorClass = "mt-1 text-xs text-red-600";

  return (
    <section id="booking" className="bg-cream py-20 md:py-28">
      <div className="mx-auto max-w-3xl px-6">
        {/* Titolo */}
        <AnimatedSection className="mb-12 text-center">
          <p className="mb-2 text-sm font-medium uppercase tracking-[0.2em] text-terracotta">
            Prenotazione diretta
          </p>
          <h2 className="font-heading text-4xl font-semibold text-brown md:text-5xl">
            Prenota il tuo soggiorno
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-brown-light">
            Compila il modulo per richiedere la disponibilità. Ti risponderemo
            entro 24 ore con la conferma e i dettagli per il pagamento.
          </p>
        </AnimatedSection>

        {/* Success state */}
        <AnimatePresence mode="wait">
          {status === "success" ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="rounded-2xl bg-white p-10 text-center shadow-card"
            >
              <motion.div
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-olive/10"
              >
                <Check size={32} className="text-olive" />
              </motion.div>
              <h3 className="font-heading text-2xl font-semibold text-brown">
                Richiesta inviata!
              </h3>
              <p className="mt-2 text-brown-light">
                Grazie per il tuo interesse. Ti contatteremo a breve per
                confermare la disponibilità.
              </p>
              <button
                onClick={() => setStatus("idle")}
                className="mt-6 rounded-full bg-olive px-6 py-2.5 text-sm font-semibold text-cream transition-colors hover:bg-olive-dark"
              >
                Nuova richiesta
              </button>
            </motion.div>
          ) : (
            <motion.form
              initial={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onSubmit={handleSubmit(onSubmit)}
              className="space-y-8 rounded-2xl bg-white p-6 shadow-card md:p-10"
              noValidate
            >
              {/* === Appartamento === */}
              <fieldset>
                <legend className={labelClass}>Scegli l&apos;appartamento</legend>
                <div className="grid gap-3 sm:grid-cols-3">
                  {[
                    ...APARTMENTS.map((a) => ({
                      value: a.id,
                      label: a.name,
                      desc: `${a.floor} • max ${a.maxGuests} ospiti`,
                    })),
                    {
                      value: "both" as const,
                      label: "Entrambi",
                      desc: "Intero casale • max 10 ospiti",
                    },
                  ].map((opt) => (
                    <label
                      key={opt.value}
                      className={`cursor-pointer rounded-lg border-2 p-4 text-center transition-all ${
                        watchApartment === opt.value
                          ? "border-terracotta bg-terracotta/5"
                          : "border-brown/10 hover:border-brown/30"
                      }`}
                    >
                      <input
                        type="radio"
                        value={opt.value}
                        {...register("apartment")}
                        className="sr-only"
                      />
                      <span className="block text-sm font-semibold text-brown">
                        {opt.label}
                      </span>
                      <span className="text-xs text-brown-light">
                        {opt.desc}
                      </span>
                    </label>
                  ))}
                </div>
                {errors.apartment && (
                  <p className={errorClass}>{errors.apartment.message}</p>
                )}
              </fieldset>

              {/* === Date === */}
              <div className="grid gap-6 sm:grid-cols-2">
                {/* Check-in */}
                <div className="relative">
                  <label className={labelClass}>Data di arrivo</label>
                  <Controller
                    name="checkIn"
                    control={control}
                    render={({ field }) => (
                      <>
                        <button
                          type="button"
                          onClick={() => {
                            setShowCheckIn(!showCheckIn);
                            setShowCheckOut(false);
                          }}
                          className={inputClass + " text-left"}
                        >
                          {field.value
                            ? field.value.toLocaleDateString("it-IT", {
                                day: "numeric",
                                month: "long",
                                year: "numeric",
                              })
                            : "Seleziona data"}
                        </button>
                        {showCheckIn && (
                          <div className="absolute left-0 top-full z-20 mt-1 rounded-xl bg-white p-3 shadow-lg">
                            <Calendar
                              selected={field.value}
                              onSelect={(d) => {
                                field.onChange(d);
                                setShowCheckIn(false);
                              }}
                              disabled={(d) => d < today}
                              fromDate={today}
                            />
                          </div>
                        )}
                      </>
                    )}
                  />
                  {errors.checkIn && (
                    <p className={errorClass}>{errors.checkIn.message}</p>
                  )}
                </div>

                {/* Check-out */}
                <div className="relative">
                  <label className={labelClass}>Data di partenza</label>
                  <Controller
                    name="checkOut"
                    control={control}
                    render={({ field }) => (
                      <>
                        <button
                          type="button"
                          onClick={() => {
                            setShowCheckOut(!showCheckOut);
                            setShowCheckIn(false);
                          }}
                          className={inputClass + " text-left"}
                        >
                          {field.value
                            ? field.value.toLocaleDateString("it-IT", {
                                day: "numeric",
                                month: "long",
                                year: "numeric",
                              })
                            : "Seleziona data"}
                        </button>
                        {showCheckOut && (
                          <div className="absolute left-0 top-full z-20 mt-1 rounded-xl bg-white p-3 shadow-lg">
                            <Calendar
                              selected={field.value}
                              onSelect={(d) => {
                                field.onChange(d);
                                setShowCheckOut(false);
                              }}
                              disabled={(d) =>
                                watchCheckIn ? d <= watchCheckIn : d <= today
                              }
                              fromDate={watchCheckIn || today}
                            />
                          </div>
                        )}
                      </>
                    )}
                  />
                  {errors.checkOut && (
                    <p className={errorClass}>{errors.checkOut.message}</p>
                  )}
                </div>
              </div>

              {/* Notti riepilogo */}
              {nights > 0 && (
                <p className="text-center text-sm font-medium text-terracotta">
                  {nights} {nights === 1 ? "notte" : "notti"}
                </p>
              )}

              {/* === Ospiti === */}
              <div>
                <label htmlFor="guests" className={labelClass}>
                  Numero di ospiti
                </label>
                <input
                  id="guests"
                  type="number"
                  min={1}
                  max={10}
                  {...register("guests", { valueAsNumber: true })}
                  className={inputClass + " max-w-[120px]"}
                />
                {errors.guests && (
                  <p className={errorClass}>{errors.guests.message}</p>
                )}
              </div>

              {/* === Animali === */}
              <div>
                <label className="flex items-center gap-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    {...register("pets")}
                    className="h-4 w-4 rounded border-brown/30 text-terracotta focus:ring-terracotta"
                  />
                  <span className="text-sm text-brown">
                    Porterò animali domestici
                  </span>
                </label>
                {watchPets && (
                  <div className="mt-3">
                    <input
                      {...register("petDetails")}
                      placeholder="Es. 1 cane di 10kg, 1 gatto"
                      className={inputClass}
                    />
                    {errors.petDetails && (
                      <p className={errorClass}>{errors.petDetails.message}</p>
                    )}
                  </div>
                )}
              </div>

              {/* === Dati personali === */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="firstName" className={labelClass}>
                    Nome
                  </label>
                  <input
                    id="firstName"
                    {...register("firstName")}
                    className={inputClass}
                  />
                  {errors.firstName && (
                    <p className={errorClass}>{errors.firstName.message}</p>
                  )}
                </div>
                <div>
                  <label htmlFor="lastName" className={labelClass}>
                    Cognome
                  </label>
                  <input
                    id="lastName"
                    {...register("lastName")}
                    className={inputClass}
                  />
                  {errors.lastName && (
                    <p className={errorClass}>{errors.lastName.message}</p>
                  )}
                </div>
                <div>
                  <label htmlFor="email" className={labelClass}>
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    {...register("email")}
                    className={inputClass}
                  />
                  {errors.email && (
                    <p className={errorClass}>{errors.email.message}</p>
                  )}
                </div>
                <div>
                  <label htmlFor="phone" className={labelClass}>
                    Telefono
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    {...register("phone")}
                    className={inputClass}
                  />
                  {errors.phone && (
                    <p className={errorClass}>{errors.phone.message}</p>
                  )}
                </div>
              </div>

              {/* === Note === */}
              <div>
                <label htmlFor="notes" className={labelClass}>
                  Note o richieste particolari{" "}
                  <span className="text-xs text-brown-light">(opzionale)</span>
                </label>
                <textarea
                  id="notes"
                  rows={3}
                  {...register("notes")}
                  className={inputClass + " resize-none"}
                />
              </div>

              {/* === Privacy === */}
              <div>
                <label className="flex items-start gap-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    {...register("privacy")}
                    className="mt-0.5 h-4 w-4 rounded border-brown/30 text-terracotta focus:ring-terracotta"
                  />
                  <span className="text-xs text-brown-light leading-relaxed">
                    Acconsento al trattamento dei miei dati personali ai sensi
                    del GDPR per la gestione della richiesta di prenotazione.
                  </span>
                </label>
                {errors.privacy && (
                  <p className={errorClass}>{errors.privacy.message}</p>
                )}
              </div>

              {/* Errore generico */}
              {status === "error" && (
                <div className="flex items-center gap-2 rounded-lg bg-red-50 p-4 text-sm text-red-700">
                  <AlertCircle size={18} />
                  <span>
                    Si è verificato un errore. Riprova o contattaci
                    direttamente.
                  </span>
                </div>
              )}

              {/* Submit */}
              <button
                type="submit"
                disabled={status === "loading"}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-terracotta px-8 py-4 text-lg font-semibold text-cream transition-all hover:bg-terracotta-dark hover:shadow-lg disabled:opacity-70"
              >
                {status === "loading" ? (
                  <>
                    <Loader2 size={20} className="animate-spin" />
                    Invio in corso...
                  </>
                ) : (
                  "Invia richiesta di prenotazione"
                )}
              </button>
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
