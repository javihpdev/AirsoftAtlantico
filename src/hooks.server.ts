import { redirect, type Handle } from '@sveltejs/kit';

export const handle: Handle = async ({ event, resolve }) => {
	const forwardedProto = event.request.headers.get('x-forwarded-proto');
	const host = event.request.headers.get('host');

	// Vercel hace que cualquier solicitud HTTP se redirija a HTTPS.
	if (forwardedProto === 'http' && host) {
		throw redirect(308, `https://${host}${event.url.pathname}${event.url.search}`);
	}

	return resolve(event);
};
