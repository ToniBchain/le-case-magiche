import type { BookingApiData } from "./schemas";

const apartmentNames: Record<string, string> = {
  "casa-magica-1": "Casa Magica 1 (Piano terra)",
  "casa-magica-2": "Casa Magica 2 (Primo piano)",
  both: "Entrambi gli appartamenti",
};

function formatDate(d: Date): string {
  return d.toLocaleDateString("it-IT", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

// ----------------------------------------------------------
// Email al proprietario
// ----------------------------------------------------------

export function buildOwnerEmailHtml(data: BookingApiData & { nights: number }): string {
  return `
<!DOCTYPE html>
<html lang="it">
<head><meta charset="UTF-8"></head>
<body style="font-family: 'Segoe UI', Tahoma, sans-serif; color: #2C2416; padding: 24px; max-width: 600px; margin: 0 auto;">
  <h1 style="color: #C4784A; font-size: 24px; margin-bottom: 8px;">Nuova richiesta di prenotazione</h1>
  <p style="color: #666; margin-bottom: 24px;">Ricevuta il ${new Date().toLocaleDateString("it-IT")} alle ${new Date().toLocaleTimeString("it-IT")}</p>

  <table style="width: 100%; border-collapse: collapse; margin-bottom: 24px;">
    <tr style="border-bottom: 1px solid #E8E0D0;">
      <td style="padding: 10px 0; font-weight: 600; width: 140px;">Appartamento</td>
      <td style="padding: 10px 0;">${apartmentNames[data.apartment] || data.apartment}</td>
    </tr>
    <tr style="border-bottom: 1px solid #E8E0D0;">
      <td style="padding: 10px 0; font-weight: 600;">Check-in</td>
      <td style="padding: 10px 0;">${formatDate(data.checkIn)}</td>
    </tr>
    <tr style="border-bottom: 1px solid #E8E0D0;">
      <td style="padding: 10px 0; font-weight: 600;">Check-out</td>
      <td style="padding: 10px 0;">${formatDate(data.checkOut)}</td>
    </tr>
    <tr style="border-bottom: 1px solid #E8E0D0;">
      <td style="padding: 10px 0; font-weight: 600;">Notti</td>
      <td style="padding: 10px 0;">${data.nights}</td>
    </tr>
    <tr style="border-bottom: 1px solid #E8E0D0;">
      <td style="padding: 10px 0; font-weight: 600;">Ospiti</td>
      <td style="padding: 10px 0;">${data.guests}</td>
    </tr>
    <tr style="border-bottom: 1px solid #E8E0D0;">
      <td style="padding: 10px 0; font-weight: 600;">Animali</td>
      <td style="padding: 10px 0;">${data.pets ? `Sì — ${data.petDetails || "Non specificato"}` : "No"}</td>
    </tr>
  </table>

  <h2 style="font-size: 18px; color: #3D4F2F; margin-bottom: 12px;">Dati ospite</h2>
  <table style="width: 100%; border-collapse: collapse; margin-bottom: 24px;">
    <tr style="border-bottom: 1px solid #E8E0D0;">
      <td style="padding: 10px 0; font-weight: 600; width: 140px;">Nome</td>
      <td style="padding: 10px 0;">${data.firstName} ${data.lastName}</td>
    </tr>
    <tr style="border-bottom: 1px solid #E8E0D0;">
      <td style="padding: 10px 0; font-weight: 600;">Email</td>
      <td style="padding: 10px 0;"><a href="mailto:${data.email}" style="color: #C4784A;">${data.email}</a></td>
    </tr>
    <tr style="border-bottom: 1px solid #E8E0D0;">
      <td style="padding: 10px 0; font-weight: 600;">Telefono</td>
      <td style="padding: 10px 0;"><a href="tel:${data.phone}" style="color: #C4784A;">${data.phone}</a></td>
    </tr>
    ${data.notes ? `
    <tr style="border-bottom: 1px solid #E8E0D0;">
      <td style="padding: 10px 0; font-weight: 600;">Note</td>
      <td style="padding: 10px 0;">${data.notes}</td>
    </tr>` : ""}
  </table>

  <p style="font-size: 12px; color: #999;">Email generata automaticamente dal sito lecasemagiche.it</p>
</body>
</html>`;
}

// ----------------------------------------------------------
// Email di conferma all'ospite
// ----------------------------------------------------------

export function buildGuestConfirmationHtml(
  data: BookingApiData & { nights: number }
): string {
  return `
<!DOCTYPE html>
<html lang="it">
<head><meta charset="UTF-8"></head>
<body style="font-family: 'Segoe UI', Tahoma, sans-serif; color: #2C2416; padding: 24px; max-width: 600px; margin: 0 auto;">
  <div style="text-align: center; margin-bottom: 32px;">
    <h1 style="color: #3D4F2F; font-size: 28px; margin-bottom: 4px;">Le Case Magiche</h1>
    <p style="color: #666; font-size: 14px;">Campiglia Marittima, Toscana</p>
  </div>

  <h2 style="color: #C4784A; font-size: 20px;">Grazie per la tua richiesta, ${data.firstName}!</h2>

  <p style="line-height: 1.6;">
    Abbiamo ricevuto la tua richiesta di prenotazione e ti risponderemo entro
    <strong>24 ore</strong> con la conferma della disponibilità e le istruzioni
    per il pagamento.
  </p>

  <div style="background: #F5F0E8; border-radius: 12px; padding: 20px; margin: 24px 0;">
    <h3 style="margin: 0 0 12px; color: #3D4F2F; font-size: 16px;">Riepilogo richiesta</h3>
    <p style="margin: 4px 0;"><strong>Appartamento:</strong> ${apartmentNames[data.apartment] || data.apartment}</p>
    <p style="margin: 4px 0;"><strong>Check-in:</strong> ${formatDate(data.checkIn)}</p>
    <p style="margin: 4px 0;"><strong>Check-out:</strong> ${formatDate(data.checkOut)}</p>
    <p style="margin: 4px 0;"><strong>Notti:</strong> ${data.nights}</p>
    <p style="margin: 4px 0;"><strong>Ospiti:</strong> ${data.guests}</p>
  </div>

  <p style="line-height: 1.6;">
    Nel frattempo, se hai domande puoi rispondere a questa email o contattarci
    direttamente.
  </p>

  <p style="margin-top: 24px; line-height: 1.6;">
    A presto,<br />
    <strong>Le Case Magiche</strong><br />
    <span style="font-size: 13px; color: #666;">Campiglia Marittima, 57021 Livorno, Toscana</span>
  </p>

  <hr style="border: none; border-top: 1px solid #E8E0D0; margin: 24px 0;" />
  <p style="font-size: 11px; color: #999; text-align: center;">
    Questa email è stata inviata automaticamente da lecasemagiche.it.
    Se non hai effettuato questa richiesta, puoi ignorare questo messaggio.
  </p>
</body>
</html>`;
}
