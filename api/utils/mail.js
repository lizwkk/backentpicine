const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.MAIL_USER,
    pass: process.env.MAIL_PASS,
  },
});

async function enviarTicket({ email, pelicula, fecha, hora, sala, codigo }) {
  await transporter.sendMail({
    from: `"Cine Aura 🎬" <${process.env.MAIL_USER}>`,
    to: email,
    subject: "Tu ticket de reserva - Cine Aura",
    html: `
      <h2>🎟️ Reserva confirmada</h2>
      <p><strong>Película:</strong> ${pelicula}</p>
      <p><strong>Fecha:</strong> ${fecha}</p>
      <p><strong>Hora:</strong> ${hora}</p>
      <p><strong>Sala:</strong> ${sala}</p>
      <hr />
      <h3>Código de ticket: ${codigo}</h3>
      <p>El pago se realiza presencialmente en el cine.</p>
    `,
  });
}

module.exports = { enviarTicket };