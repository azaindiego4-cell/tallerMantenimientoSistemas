import { json } from '@sveltejs/kit';
import nodemailer from 'nodemailer';

// We'll use env variables, or default to a dummy transport for testing if none are provided
const SMTP_HOST = process.env.SMTP_HOST || 'smtp.ethereal.email';
const SMTP_PORT = Number(process.env.SMTP_PORT) || 587;
const SMTP_USER = process.env.SMTP_USER;
const SMTP_PASS = process.env.SMTP_PASS;

const transporter = nodemailer.createTransport({
	host: SMTP_HOST,
	port: SMTP_PORT,
	secure: SMTP_PORT === 465,
	auth: SMTP_USER ? {
		user: SMTP_USER,
		pass: SMTP_PASS
	} : undefined
});

export async function POST({ request }) {
	try {
		const { name, email, message } = await request.json();

		if (!name || !email || !message) {
			return json({ error: 'Todos los campos son obligatorios' }, { status: 400 });
		}

		const mailOptions = {
			from: `"TechSupport Remoto Contacto" <${SMTP_USER || 'no-reply@techsupport.com'}>`,
			to: 'contacto@techsupport.com', // Admin email
			subject: `Nuevo mensaje de contacto de: ${name}`,
			text: `Nombre: ${name}\nEmail: ${email}\n\nMensaje:\n${message}`,
			html: `<p><strong>Nombre:</strong> ${name}</p>
				   <p><strong>Email:</strong> ${email}</p>
				   <p><strong>Mensaje:</strong><br/>${message.replace(/\\n/g, '<br/>')}</p>`
		};

		const info = await transporter.sendMail(mailOptions);
		
		return json({ success: true, messageId: info.messageId });
	} catch (error) {
		console.error("Error al enviar email:", error);
		return json({ error: 'No se pudo enviar el mensaje. Intenta de nuevo más tarde.' }, { status: 500 });
	}
}
