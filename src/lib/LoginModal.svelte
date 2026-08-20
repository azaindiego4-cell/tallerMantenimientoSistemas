<script lang="ts">
	import { API_URL } from '$lib/config';

	let { open, onClose }: { open: boolean; onClose: () => void } = $props();

	let mode: 'login' | 'register' = $state('login');
	let email = $state('');
	let password = $state('');
	let name = $state('');
	let loading = $state(false);
	let error = $state('');

	let user = $state<{ name: string; email: string } | null>(null);

	function readStoredUser() {
		if (typeof localStorage !== 'undefined') {
			const stored = localStorage.getItem('taller_user');
			user = stored ? JSON.parse(stored) : null;
		}
	}

	readStoredUser();

	async function handleSubmit(e: SubmitEvent) {
		e.preventDefault();
		error = '';
		loading = true;
		try {
			const body = mode === 'login' ? { email, password } : { name, email, password };
			const res = await fetch(`${API_URL}/api/auth/${mode}`, {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify(body)
			});
			const data = await res.json();
			if (!res.ok) {
				error = data.error || 'Error en la solicitud';
				return;
			}
			localStorage.setItem('taller_token', data.token);
			localStorage.setItem('taller_user', JSON.stringify(data.user));
			user = data.user;
			error = '';
			email = '';
			password = '';
			name = '';
			onClose();
		} catch (err) {
			error = 'No se pudo conectar con el servidor';
		} finally {
			loading = false;
		}
	}

	function logout() {
		localStorage.removeItem('taller_token');
		localStorage.removeItem('taller_user');
		user = null;
	}

	function switchMode() {
		mode = mode === 'login' ? 'register' : 'login';
		error = '';
	}
</script>

<svelte:window onkeydown={(e) => { if (e.key === 'Escape') onClose(); }} />

{#if user}
	<div class="user-panel">
		<p>Hola, <strong>{user.name}</strong></p>
		<button class="btn-logout" onclick={logout}>Cerrar sesión</button>
	</div>
{:else if open}
	<div class="overlay" role="dialog" aria-modal="true" aria-label="Ventana de autenticación" tabindex="-1" onclick={onClose} onkeydown={(e) => { if (e.key === 'Enter') onClose(); }}>
		<div class="modal" role="presentation" onclick={(e) => e.stopPropagation()}>
			<button class="close" aria-label="Cerrar" onclick={onClose}>&times;</button>
			<h2>{mode === 'login' ? 'Iniciar sesión' : 'Crear cuenta'}</h2>
			<form onsubmit={handleSubmit}>
				{#if mode === 'register'}
					<label>
						Nombre
						<input type="text" bind:value={name} required placeholder="Tu nombre" />
					</label>
				{/if}
				<label>
					Usuario
					<input type="text" bind:value={email} required placeholder="usuario o email" />
				</label>
				<label>
					Contraseña
					<input type="password" bind:value={password} required placeholder="••••••••" />
				</label>
				{#if error}<p class="error">{error}</p>{/if}
				<button class="btn-submit" type="submit" disabled={loading}>
					{loading ? 'Cargando…' : mode === 'login' ? 'Entrar' : 'Registrarse'}
				</button>
			</form>
			<button class="link" onclick={switchMode}>
				{mode === 'login' ? '¿No tienes cuenta? Regístrate' : '¿Ya tienes cuenta? Inicia sesión'}
			</button>
		</div>
	</div>
{/if}

<style>
	.user-panel {
		display: flex;
		align-items: center;
		gap: 1rem;
		color: #e2e8f0;
	}
	.user-panel p { margin: 0; }
	.btn-logout {
		background: transparent;
		border: 1px solid rgba(255, 255, 255, 0.3);
		color: #e2e8f0;
		padding: 0.5rem 1rem;
		border-radius: 0.5rem;
		cursor: pointer;
	}
	.btn-logout:hover { background: rgba(255, 255, 255, 0.1); }
	.overlay {
		position: fixed;
		inset: 0;
		background: rgba(2, 6, 23, 0.75);
		backdrop-filter: blur(4px);
		display: flex;
		align-items: center;
		justify-content: center;
		z-index: 100;
		padding: 1rem;
	}
	.modal {
		background: #0f172a;
		border: 1px solid rgba(99, 102, 241, 0.3);
		border-radius: 1rem;
		padding: 2rem;
		width: 100%;
		max-width: 400px;
		position: relative;
		box-shadow: 0 25px 50px rgba(0, 0, 0, 0.5);
	}
	.close {
		position: absolute;
		top: 0.75rem;
		right: 1rem;
		background: none;
		border: none;
		color: #94a3b8;
		font-size: 1.5rem;
		cursor: pointer;
	}
	.close:hover { color: #fff; }
	h2 { margin: 0 0 1.5rem; color: #fff; }
	form { display: flex; flex-direction: column; gap: 1rem; }
	label {
		display: flex;
		flex-direction: column;
		gap: 0.4rem;
		color: #cbd5e1;
		font-size: 0.9rem;
	}
	input {
		background: #1e293b;
		border: 1px solid #334155;
		color: #fff;
		border-radius: 0.5rem;
		padding: 0.7rem 1rem;
		font-size: 1rem;
	}
	input:focus { outline: 2px solid #6366f1; border-color: transparent; }
	.btn-submit {
		background: linear-gradient(135deg, #6366f1, #8b5cf6);
		color: #fff;
		border: none;
		border-radius: 0.5rem;
		padding: 0.8rem;
		font-size: 1rem;
		font-weight: 600;
		cursor: pointer;
	}
	.btn-submit:hover { filter: brightness(1.1); }
	.btn-submit:disabled { opacity: 0.6; cursor: not-allowed; }
	.error { color: #f87171; font-size: 0.9rem; margin: 0; }
	.link {
		background: none;
		border: none;
		color: #818cf8;
		cursor: pointer;
		margin-top: 1rem;
		font-size: 0.9rem;
	}
	.link:hover { text-decoration: underline; }
</style>
