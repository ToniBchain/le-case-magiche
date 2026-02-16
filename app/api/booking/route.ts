import { NextResponse } from "next/server";
import { Resend } from "resend";
import { bookingApiSchema, calculateNights } from "@/lib/schemas";
import { buildOwnerEmailHtml, buildGuestConfirmationHtml } from "@/lib/email";

// Lazy init per evitare errori durante il build senza env vars
function getResend() {
  return new Resend(process.env.RESEND_API_KEY);
}

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const resend = getResend();

    // Validazione server-side
    const result = bookingApiSchema.safeParse(body);
    if (!result.success) {
      return NextResponse.json(
        { error: "Dati non validi", details: result.error.flatten() },
        { status: 400 }
      );
    }

    const data = result.data;
    const nights = calculateNights(data.checkIn, data.checkOut);
    const enriched = { ...data, nights };

    const ownerEmail = process.env.BOOKING_EMAIL_TO || "info@lecasemagiche.it";

    // Invio email al proprietario
    await resend.emails.send({
      from: "Le Case Magiche <noreply@lecasemagiche.it>",
      to: [ownerEmail],
      replyTo: data.email,
      subject: `Nuova prenotazione: ${data.firstName} ${data.lastName} — ${nights} notti`,
      html: buildOwnerEmailHtml(enriched),
    });

    // Invio conferma all'ospite
    await resend.emails.send({
      from: "Le Case Magiche <noreply@lecasemagiche.it>",
      to: [data.email],
      subject: "Conferma ricezione richiesta — Le Case Magiche",
      html: buildGuestConfirmationHtml(enriched),
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Booking API error:", error);
    return NextResponse.json(
      { error: "Errore interno del server" },
      { status: 500 }
    );
  }
}
