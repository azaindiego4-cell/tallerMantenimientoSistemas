import { json } from '@sveltejs/kit';
import jwt from 'jsonwebtoken';
// We'll use env variables if available, otherwise a fallback for dev
const SECRET = process.env.JWT_SECRET || 'fallback-secret-key-for-dev';

export async function POST({ request }) {
	try {
		const { email, password } = await request.json();

		// Basic hardcoded validation for admin
		if (email === 'admin' && password === 'admin123') {
			const user = { name: 'Admin', email: 'admin' };
			const token = jwt.sign(user, SECRET, { expiresIn: '1d' });
			return json({ token, user });
		}

		return json({ error: 'Credenciales inválidas' }, { status: 401 });
	} catch (error) {
		return json({ error: 'Error en la solicitud' }, { status: 500 });
	}
}
