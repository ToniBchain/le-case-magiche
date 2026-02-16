import { z } from "zod";

// ----------------------------------------------------------
// Schema per il form di prenotazione
// ----------------------------------------------------------

export const bookingSchema = z
  .object({
    // Scelta appartamento
    apartment: z.enum(["casa-magica-1", "casa-magica-2", "both"], {
      message: "Seleziona un appartamento",
    }),

    // Date
    checkIn: z.coerce.date({ message: "Seleziona la data di arrivo" }),
    checkOut: z.coerce.date({ message: "Seleziona la data di partenza" }),

    // Ospiti
    guests: z
      .number({ message: "Inserisci il numero di ospiti" })
      .int("Il numero deve essere intero")
      .min(1, "Almeno 1 ospite")
      .max(10, "Massimo 10 ospiti"),

    // Animali
    pets: z.boolean().default(false),
    petDetails: z.string().optional(),

    // Dati personali
    firstName: z
      .string({ message: "Il nome è obbligatorio" })
      .min(2, "Il nome deve avere almeno 2 caratteri")
      .max(50, "Il nome non può superare i 50 caratteri"),
    lastName: z
      .string({ message: "Il cognome è obbligatorio" })
      .min(2, "Il cognome deve avere almeno 2 caratteri")
      .max(50, "Il cognome non può superare i 50 caratteri"),
    email: z
      .string({ message: "L'email è obbligatoria" })
      .email("Inserisci un indirizzo email valido"),
    phone: z
      .string({ message: "Il telefono è obbligatorio" })
      .min(8, "Il numero di telefono deve avere almeno 8 cifre")
      .max(20, "Il numero di telefono non può superare i 20 caratteri"),

    // Note opzionali
    notes: z.string().optional(),

    // Privacy policy
    privacy: z.literal(true, {
      message: "Devi accettare la privacy policy per procedere",
    }),
  })
  // --- Validazioni cross-campo ---
  .refine(
    (data) => data.checkOut > data.checkIn,
    {
      message: "La data di partenza deve essere successiva alla data di arrivo",
      path: ["checkOut"],
    }
  )
  .refine(
    (data) => {
      const diffMs = data.checkOut.getTime() - data.checkIn.getTime();
      const nights = Math.round(diffMs / (1000 * 60 * 60 * 24));
      return nights >= 2;
    },
    {
      message: "Il soggiorno minimo è di 2 notti",
      path: ["checkOut"],
    }
  )
  .refine(
    (data) => {
      if (data.apartment === "casa-magica-1" && data.guests > 6) return false;
      if (data.apartment === "casa-magica-2" && data.guests > 4) return false;
      return true;
    },
    {
      message: "Troppi ospiti per l'appartamento selezionato (Casa Magica 1: max 6, Casa Magica 2: max 4, Entrambi: max 10)",
      path: ["guests"],
    }
  )
  .refine(
    (data) => {
      if (data.pets && (!data.petDetails || data.petDetails.trim().length === 0)) {
        return false;
      }
      return true;
    },
    {
      message: "Indica il tipo e il numero di animali che porterai",
      path: ["petDetails"],
    }
  );

// ----------------------------------------------------------
// Tipo derivato dallo schema
// ----------------------------------------------------------

export type BookingFormData = z.infer<typeof bookingSchema>;

// ----------------------------------------------------------
// Schema per la validazione server-side (API route)
// Accetta date come stringhe ISO e le converte
// ----------------------------------------------------------

export const bookingApiSchema = z
  .object({
    apartment: z.enum(["casa-magica-1", "casa-magica-2", "both"]),
    checkIn: z.string().transform((s) => new Date(s)),
    checkOut: z.string().transform((s) => new Date(s)),
    guests: z.number().int().min(1).max(10),
    pets: z.boolean(),
    petDetails: z.string().optional(),
    firstName: z.string().min(2).max(50),
    lastName: z.string().min(2).max(50),
    email: z.string().email(),
    phone: z.string().min(8).max(20),
    notes: z.string().optional(),
    privacy: z.literal(true),
  })
  .refine((data) => data.checkOut > data.checkIn, {
    message: "La data di partenza deve essere successiva alla data di arrivo",
    path: ["checkOut"],
  })
  .refine(
    (data) => {
      if (data.apartment === "casa-magica-1" && data.guests > 6) return false;
      if (data.apartment === "casa-magica-2" && data.guests > 4) return false;
      return true;
    },
    { message: "Troppi ospiti per l'appartamento selezionato", path: ["guests"] }
  )
  .refine(
    (data) => {
      const diffMs = data.checkOut.getTime() - data.checkIn.getTime();
      const nights = Math.round(diffMs / (1000 * 60 * 60 * 24));
      return nights >= 2;
    },
    {
      message: "Il soggiorno minimo è di 2 notti",
      path: ["checkOut"],
    }
  )
  .refine(
    (data) => {
      if (data.pets && (!data.petDetails || data.petDetails.trim().length === 0)) {
        return false;
      }
      return true;
    },
    {
      message: "Indica il tipo e il numero di animali che porterai",
      path: ["petDetails"],
    }
  );

export type BookingApiData = z.infer<typeof bookingApiSchema>;

// ----------------------------------------------------------
// Utility: calcola numero di notti
// ----------------------------------------------------------

export function calculateNights(checkIn: Date, checkOut: Date): number {
  const diffMs = checkOut.getTime() - checkIn.getTime();
  return Math.round(diffMs / (1000 * 60 * 60 * 24));
}
