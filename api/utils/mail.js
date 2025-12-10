const nodemailer = require("nodemailer");

const enviarTicket = async (email, codigo, pelicula, sala, fecha, hora) => {
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.MAIL_USER,
      pass: process.env.MAIL_PASS
    },
    tls: {
      rejectUnauthorized: false   // 🔴 ESTO SOLUCIONA TU ERROR
    }
  });

  await transporter.sendMail({
    from: `"Cine Aura 🎬" <${process.env.MAIL_USER}>`,
    to: email,
    subject: "🎟️ Tu entrada - Cine Aura",
    html: `
      <h2>¡Reserva confirmada!</h2>
      <p><b>Código:</b> ${codigo}</p>
      <p><b>Película:</b> ${pelicula}</p>
      <p><b>Sala:</b> ${sala}</p>
      <p><b>Fecha:</b> ${fecha}</p>
      <p><b>Hora:</b> ${hora}</p>
      <p>Presentá este mail en boletería 🎥</p>
    `
  });
};

module.exports = enviarTicket;