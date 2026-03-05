import { Resend } from "resend";

// Lazy initialization — avoids crash when API key is not set during build
let _resend: Resend | null = null;
function getResend() {
  if (!_resend) {
    _resend = new Resend(process.env.RESEND_API_KEY || "");
  }
  return _resend;
}

const FROM_EMAIL = process.env.FROM_EMAIL || "noreply@stapletonroadgallery.org";
const STAFF_EMAIL = "hello@stapletonroadgallery.org";

export async function sendContactEmail(data: {
  name: string;
  email: string;
  subject: string;
  message: string;
}) {
  // Send to staff
  await getResend().emails.send({
    from: FROM_EMAIL,
    to: STAFF_EMAIL,
    replyTo: data.email,
    subject: `Contact Form: ${data.subject}`,
    text: `Name: ${data.name}\nEmail: ${data.email}\n\n${data.message}`,
  });

  // Auto-response to sender
  await getResend().emails.send({
    from: FROM_EMAIL,
    to: data.email,
    subject: "Thank you for contacting Stapleton Road Gallery",
    text: `Hi ${data.name},\n\nThank you for reaching out. We've received your message and will respond within 1-2 business days.\n\nBest,\nStapleton Road Gallery`,
  });
}

export async function sendSubmissionConfirmation(data: {
  name: string;
  email: string;
}) {
  // Notify staff
  await getResend().emails.send({
    from: FROM_EMAIL,
    to: STAFF_EMAIL,
    subject: `New Artist Submission: ${data.name}`,
    text: `A new artist submission was received from ${data.name} (${data.email}). Review it in the dashboard.`,
  });

  // Confirmation to artist
  await getResend().emails.send({
    from: FROM_EMAIL,
    to: data.email,
    subject: "Submission Received — Stapleton Road Gallery",
    text: `Hi ${data.name},\n\nThank you for submitting your work to Stapleton Road Gallery. Our curatorial team reviews all applications and you can expect to hear back within 2-3 weeks.\n\nBest,\nStapleton Road Gallery`,
  });
}

export async function sendDonationConfirmation(data: {
  email: string;
  amount: number;
}) {
  await getResend().emails.send({
    from: FROM_EMAIL,
    to: data.email,
    subject: "Thank You for Your Donation — Stapleton Road Gallery",
    text: `Thank you for your generous $${data.amount} donation to Stapleton Road Gallery.\n\nAs a 501(c)(3) non-profit, your donation is tax-deductible. Please retain this email for your records.\n\nYour support directly funds exhibitions, artist grants, and community programs for underrepresented artists.\n\nWith gratitude,\nStapleton Road Gallery`,
  });
}

export { getResend as resend };
