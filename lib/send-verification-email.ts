import type { User } from 'better-auth/types';
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

const fromEmail =
  process.env.RESEND_FROM_EMAIL ?? 'Auth App <onboarding@resend.dev>';

export const sendVerificationEmail = async ({
  user,
  url,
}: {
  user: User;
  url: string;
  token: string;
}) => {
  if (!user.email) {
    throw new Error('User email not found');
  }

  const subject = 'Verifica tu correo electrónico';
  const html = `
    <p>Hola,</p>
    <p>Por favor verifica tu correo electrónico haciendo clic en el siguiente enlace:</p>
    <p><a href="${url}">${url}</a></p>
    <p>Este enlace expira pronto.</p>
  `;

  const { data, error } = await resend.emails.send({
    from: fromEmail,
    to: user.email,
    subject,
    html,
  });

  if (error) {
    console.error('Failed to send verification email:', error);
    throw new Error(error.message);
  }

  console.log('Verification email sent to', user.email, 'id:', data?.id);
};
