const nodemailer = require('nodemailer');
const env = require('../config/env');

const transporter = nodemailer.createTransport({
  host: env.smtp.host,
  port: env.smtp.port,
  secure: env.smtp.secure,

  auth: {
    user: env.smtp.user,
    pass: env.smtp.pass,
  },
});

async function sendPasswordEmail({
  email,
  firstName = '',
  token,
  mode = 'set',
}) {
  const resetMode =
    mode === 'reset';

  const pagePath =
    resetMode
      ? '/reset-password'
      : '/set-password';

  const actionUrl =
    `${env.customerFrontendUrl}${pagePath}` +
    `?token=${encodeURIComponent(token)}`;

  const subject =
    resetMode
      ? 'Brass Leaf Uniforms - Reset your password'
      : 'Brass Leaf Uniforms - Set your password';

  const buttonText =
    resetMode
      ? 'Reset Password'
      : 'Set Password';

  const description =
    resetMode
      ? 'We received a request to reset your Brass Leaf account password.'
      : 'Your Brass Leaf account has been created. Please set your password to activate your account.';

  await transporter.sendMail({
    from:
      `"${env.smtp.fromName}" <${env.smtp.fromEmail}>`,

    to: email,

    subject,

    html: `
      <div style="
        max-width:600px;
        margin:0 auto;
        padding:32px;
        font-family:Arial,sans-serif;
        color:#243346;
      ">
        <h2>
          Brass Leaf Uniforms
        </h2>

        <p>
          Hi ${firstName || 'Customer'},
        </p>

        <p>
          ${description}
        </p>

        <p style="margin:30px 0;">
          <a
            href="${actionUrl}"
            style="
              display:inline-block;
              padding:13px 24px;
              background:#D9A537;
              color:#243346;
              text-decoration:none;
              border-radius:8px;
              font-weight:700;
            "
          >
            ${buttonText}
          </a>
        </p>

        <p style="
          font-size:13px;
          color:#667085;
        ">
          This link expires in 30 minutes.
        </p>

        <p style="
          font-size:13px;
          color:#667085;
        ">
          If you did not request this action,
          you can ignore this email.
        </p>
      </div>
    `,
  });
}

module.exports = {
  sendPasswordEmail,
};