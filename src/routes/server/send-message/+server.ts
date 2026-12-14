import { json } from '@sveltejs/kit';
import type { RequestHandler } from '@sveltejs/kit';
import {createTransport} from 'nodemailer';
import { EMAIL_HOST, EMAIL_FROM, EMAIL_PASS, EMAIL_PORT } from '$env/static/private';
import { promisify } from 'util';
import dns from 'dns';


const resolveMx = promisify(dns.resolveMx);
const submissions = new Map<string, number[]>();

function escapeHtml(value: unknown): string {
	return String(value)
		.replace(/&/g, '&amp;')
		.replace(/</g, '&lt;')
		.replace(/>/g, '&gt;')
		.replace(/"/g, '&quot;')
		.replace(/'/g, '&#039;');
}

async function verificarDominioEmail(email: string): Promise<boolean> {
    try {
        const domain = email.split('@')[1];
        const addresses = await resolveMx(domain);
        return addresses && addresses.length > 0;
    } catch (error) {
        return false;
    }
}

export const POST: RequestHandler = async ({ request, getClientAddress }) => {
	try {
		const { nombre, telefono, email, asunto, mensaje, website, formLoadedAt } = await request.json();

		if (website) {
			return json({ success: false, error: 'Solicitud rechazada' }, { status: 400 });
		}

		if (typeof formLoadedAt !== 'number' || Date.now() - formLoadedAt < 3000) {
			return json({ success: false, error: 'Espera unos segundos antes de enviar el mensaje' }, { status: 429 });
		}

		const clientIp = getClientAddress();
		const now = Date.now();
		const recent = (submissions.get(clientIp) ?? []).filter((timestamp) => now - timestamp < 60_000);
		if (recent.length >= 5) {
			submissions.set(clientIp, recent);
			return json({ success: false, error: 'Demasiados mensajes. Inténtalo de nuevo en un minuto.' }, { status: 429 });
		}
		submissions.set(clientIp, [...recent, now]);

        if (!nombre || !email || !asunto || !mensaje) {
        return new Response(JSON.stringify({ error: "Faltan campos obligatorios" }), { status: 400 });
        }

		if (String(nombre).length > 100 || String(asunto).length > 150 || String(mensaje).length > 3000) {
			return json({ success: false, error: 'Un campo excede la longitud permitida' }, { status: 400 });
		}

         // Verificar formato del email
       const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
       if (!emailRegex.test(email)) {
           return json({ 
               success: false, 
               error: "El formato del correo electrónico no es válido" 
           }, { status: 400 });
       }

       // Verificar que el dominio del email exista
       const dominioValido = await verificarDominioEmail(email);
       if (!dominioValido) {
           return json({ 
               success: false, 
               error: "El dominio del correo electrónico no existe" 
           }, { status: 400 });
       }


		// Configurar el transporte de nodemailer
		const transporter = await createTransport({
			host: EMAIL_HOST,
			port: parseInt(EMAIL_PORT),
			secure: false, // true para 465, false para otros puertos
			auth: {
				user: EMAIL_FROM,
				pass: EMAIL_PASS
			}
		});

		// Configurar el email
		const mailOptions = {
			from: EMAIL_FROM,
			to: EMAIL_FROM, // Enviar a ti mismo
			replyTo: email, // Para poder responder al cliente
			subject: `Nuevo mensaje de contacto: ${escapeHtml(asunto)}`,
			html: `
                <h2>Nuevo mensaje de contacto</h2>
                <p><strong>Nombre:</strong> ${escapeHtml(nombre)}</p>
                <p><strong>Teléfono:</strong> ${escapeHtml(telefono || 'No indicado')}</p>
                <p><strong>Email:</strong> ${escapeHtml(email)}</p>
                <p><strong>Asunto:</strong> ${escapeHtml(asunto)}</p>
                <p><strong>Mensaje:</strong></p>
                <p>${escapeHtml(mensaje).replace(/\n/g, '<br>')}</p>
            `
		};

		// Enviar el email
		await transporter.sendMail(mailOptions);

		return json({ success: true, message: 'Mensaje enviado correctamente' });
	} catch (error) {
		console.error('Error al enviar email:', error);
		return json({ success: false, message: 'Error al enviar el mensaje' }, { status: 500 });
	}
};


