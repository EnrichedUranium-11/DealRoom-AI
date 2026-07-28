import { Resend } from "resend";

const resendApiKey = process.env.RESEND_API_KEY;
const resend = resendApiKey ? new Resend(resendApiKey) : null;
const fromEmail = process.env.FROM_EMAIL || "noreply@yourdealroom.com";

export async function sendBuyerInviteEmail({
  email,
  firmName,
  dealName,
  inviteLink,
}: {
  email: string;
  firmName: string;
  dealName: string;
  inviteLink: string;
}) {
  if (!resend) {
    console.log(`[MOCK EMAIL] Buyer Invite sent to ${email} for ${dealName}: ${inviteLink}`);
    return { success: true, mock: true };
  }

  try {
    const response = await resend.emails.send({
      from: fromEmail,
      to: email,
      subject: `CONFIDENTIAL: Invited to Data Room — ${dealName}`,
      html: `
        <div style="font-family: Arial, sans-serif; background-color: #0A0A08; color: #F5F4EF; padding: 30px; border: 1px solid #C9A84C;">
          <h2 style="color: #C9A84C; text-transform: uppercase; letter-spacing: 2px;">DEALROOM AI</h2>
          <p style="font-size: 14px; color: #C8C7C0;">You have been invited to participate in the confidential data room for <strong>${dealName}</strong> on behalf of <strong>${firmName}</strong>.</p>
          <div style="margin: 30px 0;">
            <a href="${inviteLink}" style="background-color: #C9A84C; color: #0A0A08; padding: 12px 24px; font-weight: bold; text-decoration: none; text-transform: uppercase; display: inline-block;">Access Data Room</a>
          </div>
          <p style="font-size: 11px; color: #7A7A75; border-top: 1px solid #333331; padding-top: 15px;">
            STRICTLY PRIVATE & CONFIDENTIAL. This email and link are non-transferable and logged for security compliance.
          </p>
        </div>
      `,
    });
    return { success: true, id: response.data?.id };
  } catch (error) {
    console.error("Resend invite email failed:", error);
    return { success: false, error };
  }
}

export async function sendEscalationNotification({
  dealName,
  buyerFirm,
  question,
  escalationId,
}: {
  dealName: string;
  buyerFirm: string;
  question: string;
  escalationId: string;
}) {
  const adminEmail = process.env.ESCALATION_EMAIL || "management@yourdealroom.com";

  if (!resend) {
    console.log(`[MOCK EMAIL] Escalation alert sent to management for ${dealName} by ${buyerFirm}`);
    return { success: true, mock: true };
  }

  try {
    const response = await resend.emails.send({
      from: fromEmail,
      to: adminEmail,
      subject: `[ESCALATION REQUIRED] New Buyer Question — ${dealName} (${buyerFirm})`,
      html: `
        <div style="font-family: Arial, sans-serif; background-color: #0A0A08; color: #F5F4EF; padding: 30px; border: 1px solid #7C2D2D;">
          <h2 style="color: #C9A84C;">DEALROOM — Q&A ESCALATION</h2>
          <p style="color: #C8C7C0;"><strong>Deal:</strong> ${dealName}</p>
          <p style="color: #C8C7C0;"><strong>Buyer Group:</strong> ${buyerFirm}</p>
          <div style="background-color: #1A1A18; padding: 15px; border-left: 3px solid #C9A84C; margin: 20px 0;">
            <p style="color: #F5F4EF; font-style: italic; margin: 0;">"${question}"</p>
          </div>
          <p><a href="${process.env.NEXT_PUBLIC_APP_URL}/admin/escalations" style="color: #C9A84C; font-weight: bold;">Respond via Management Portal &rarr;</a></p>
        </div>
      `,
    });
    return { success: true, id: response.data?.id };
  } catch (error) {
    console.error("Resend escalation notification failed:", error);
    return { success: false, error };
  }
}
