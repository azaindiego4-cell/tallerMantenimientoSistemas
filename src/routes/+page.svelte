<script lang="ts">
	import LoginModal from '$lib/LoginModal.svelte';

	let showLogin = $state(false);
</script>

<svelte:head>
	<title>TechSupport Remoto | Asesoría y Mantenimiento de Software</title>
	<meta
		name="description"
		content="Asesoría y mantenimiento de software de manera remota. Soporte técnico especializado, instalación, optimización y seguridad para tu negocio."
	/>
</svelte:head>

<div class="page">
	<!-- NAVBAR -->
	<header class="navbar">
		<div class="container nav-inner">
			<a href="#inicio" class="logo">Tech<span>Support</span></a>
			<nav class="nav-links">
				<a href="#inicio">Inicio</a>
				<a href="#servicios">Servicios</a>
				<a href="#beneficios">Beneficios</a>
				<a href="#proceso">Proceso</a>
				<a href="#contacto">Contacto</a>
			</nav>
			<div class="nav-actions">
				<a href="https://wa.me/573116582628?text=Hola!%20Quiero%20un%20servicio%20de%20mantenimiento%20de%20software"
					target="_blank" rel="noopener" class="btn btn-outline btn-wa-nav">WhatsApp</a>
				<button class="btn btn-primary" onclick={() => (showLogin = true)}>Iniciar sesión</button>
			</div>
		</div>
	</header>

	<!-- HERO -->
	<section id="inicio" class="hero">
		<div class="container hero-inner">
			<div class="hero-content">
				<span class="badge">Soporte remoto 24/7</span>
				<h1>Asesoría y mantenimiento de software <span>100% remoto</span></h1>
				<p>
					Optimizamos, mantenemos y protegemos los sistemas de tu empresa sin que tengas que
					movernos de tu oficina. Atención especializada, rápida y segura desde cualquier lugar.
				</p>
				<div class="hero-buttons">
					<a href="https://wa.me/573116582628?text=Hola!%20Necesito%20asesoría%20en%20software"
						target="_blank" rel="noopener" class="btn btn-primary btn-lg">Solicitar asesoría</a>
					<a href="#servicios" class="btn btn-ghost btn-lg">Ver servicios</a>
				</div>
			</div>
			<div class="hero-art" aria-hidden="true">
				<div class="card card-1">
					<span class="icon">🖥️</span>
					<p>Mantenimiento<br />preventivo</p>
				</div>
				<div class="card card-2">
					<span class="icon">🔐</span>
					<p>Seguridad<br />de sistemas</p>
				</div>
				<div class="card card-3">
					<span class="icon">🚀</span>
					<p>Optimización<br />de rendimiento</p>
				</div>
				<div class="ring"></div>
			</div>
		</div>
	</section>

	<!-- SERVICIOS -->
	<section id="servicios" class="section">
		<div class="container">
			<div class="section-head">
				<h2>Nuestros servicios</h2>
				<p>Soluciones integrales de software para mantener tu negocio funcionando sin interrupciones.</p>
			</div>
			<div class="grid-services">
				<div class="service-card">
					<span class="service-icon">🛠️</span>
					<h3>Mantenimiento de software</h3>
					<p>Actualizaciones, corrección de errores y limpieza de sistemas para un funcionamiento estable.</p>
				</div>
				<div class="service-card">
					<span class="service-icon">💡</span>
					<h3>Asesoría tecnológica</h3>
					<p>Te guiamos en la selección, implementación y mejora de tus herramientas de software.</p>
				</div>
				<div class="service-card">
					<span class="service-icon">🔒</span>
					<h3>Seguridad informática</h3>
					<p>Protección contra virus, malware y vulnerabilidades. Respaldos y políticas de seguridad.</p>
				</div>
				<div class="service-card">
					<span class="service-icon">📈</span>
					<h3>Optimización de rendimiento</h3>
					<p>Aceleramos sistemas lentos y mejoramos la eficiencia de tus aplicaciones y equipos.</p>
				</div>
				<div class="service-card">
					<span class="service-icon">🔄</span>
					<h3>Instalación y configuración</h3>
					<p>Instalación de sistemas operativos, programas y configuraciones a la medida.</p>
				</div>
				<div class="service-card">
					<span class="service-icon">🎓</span>
					<h3>Capacitación y soporte</h3>
					<p>Entrenamiento para tu equipo y soporte técnico continuo cuando más lo necesites.</p>
				</div>
			</div>
		</div>
	</section>

	<!-- BENEFICIOS -->
	<section id="beneficios" class="section section-alt">
		<div class="container">
			<div class="section-head">
				<h2>¿Por qué elegirnos?</h2>
				<p>Mantenimiento remoto con la misma calidad que una visita presencial, sin desplazamientos.</p>
			</div>
			<div class="grid-benefits">
				<div class="benefit">
					<span class="num">01</span>
					<h3>Atención inmediata</h3>
					<p>Respondemos rápido y resolvemos tu problema sin importar dónde estés.</p>
				</div>
				<div class="benefit">
					<span class="num">02</span>
					<h3>Ahorro de tiempo y costos</h3>
					<p>Sin traslados ni tiempos de espera. Servicio remoto eficiente y económico.</p>
				</div>
				<div class="benefit">
					<span class="num">03</span>
					<h3>Especialistas certificados</h3>
					<p>Equipo con amplia experiencia en mantenimiento y asesoría de software.</p>
				</div>
				<div class="benefit">
					<span class="num">04</span>
					<h3>Seguridad garantizada</h3>
					<p>Conexiones cifradas y manejo confidencial de tu información.</p>
				</div>
			</div>
		</div>
	</section>

	<!-- PROCESO -->
	<section id="proceso" class="section">
		<div class="container">
			<div class="section-head">
				<h2>¿Cómo trabajamos?</h2>
				<p>Un proceso simple y transparente, de principio a fin.</p>
			</div>
			<div class="steps">
				<div class="step">
					<span class="step-num">1</span>
					<h3>Contáctanos</h3>
					<p>Escríbenos por WhatsApp o por el formulario de contacto.</p>
				</div>
				<div class="step">
					<span class="step-num">2</span>
					<h3>Diagnóstico</h3>
					<p>Evaluamos tu sistema y definimos la mejor solución.</p>
				</div>
				<div class="step">
					<span class="step-num">3</span>
					<h3>Solución remota</h3>
					<p>Conectamos de forma segura y resolvemos tu problema.</p>
				</div>
				<div class="step">
					<span class="step-num">4</span>
					<h3>Seguimiento</h3>
					<p>Verificamos los resultados y te acompañamos post-servicio.</p>
				</div>
			</div>
		</div>
	</section>

	<!-- CONTACTO -->
	<section id="contacto" class="section section-contact">
		<div class="container">
			<div class="contact-box">
				<div class="contact-info">
					<h2>¿Listo para optimizar tus sistemas?</h2>
					<p>Agenda una asesoría gratuita hoy mismo. Nuestro equipo está disponible para ayudarte.</p>
					<a href="https://wa.me/573116582628?text=Hola!%20Quiero%20una%20asesoría%20gratuita"
						target="_blank" rel="noopener" class="btn btn-primary btn-lg">Chatea con nosotros</a>
				</div>
				<div class="contact-details">
					<p>📱 WhatsApp: <strong>+57 311 658 2628</strong></p>
					<p>⏰ Horario: Lunes a Sábado, 8am – 6pm</p>
					<p>🌍 Servicio remoto a nivel nacional e internacional</p>
				</div>
			</div>
		</div>
	</section>

	<!-- FOOTER -->
	<footer class="footer">
		<div class="container footer-inner">
			<p>© {new Date().getFullYear()} TechSupport Remoto. Todos los derechos reservados.</p>
			<div class="footer-links">
				<a href="#inicio">Inicio</a>
				<a href="#servicios">Servicios</a>
				<a href="#contacto">Contacto</a>
			</div>
		</div>
	</footer>

	<!-- WHATSAPP FLOTANTE -->
	<a
		href="https://wa.me/573116582628?text=Hola!%20Necesito%20ayuda%20con%20mi%20software"
		target="_blank"
		rel="noopener"
		class="whatsapp-float"
		aria-label="Contactar por WhatsApp"
		title="Escríbenos por WhatsApp"
	>
		<svg viewBox="0 0 32 32" width="32" height="32" fill="currentColor" aria-hidden="true">
			<path
				d="M16.004 3C8.832 3 3 8.83 3 16.002c0 2.296.6 4.535 1.737 6.507L3 29l6.61-1.722A12.94 12.94 0 0 0 16.004 29C23.17 29 29 23.17 29 16.002 29 8.83 23.17 3 16.004 3Zm0 23.56c-2.1 0-4.16-.565-5.96-1.633l-.427-.254-3.92 1.02 1.047-3.82-.278-.444a10.77 10.77 0 0 1-1.648-5.727c0-5.93 4.826-10.756 10.76-10.756 2.873 0 5.572 1.12 7.6 3.152a10.69 10.69 0 0 1 3.15 7.604c0 5.93-4.825 10.756-10.324 10.756Zm5.9-8.05c-.324-.162-1.917-.946-2.214-1.054-.297-.108-.513-.162-.73.162-.216.324-.837 1.054-1.026 1.27-.189.216-.378.243-.702.081-.324-.162-1.368-.504-2.605-1.607-.963-.86-1.613-1.92-1.802-2.244-.189-.324-.02-.5.142-.661.145-.145.324-.378.486-.567.162-.189.216-.324.324-.54.108-.216.054-.405-.027-.567-.081-.162-.73-1.76-1-2.41-.263-.633-.53-.547-.73-.557-.188-.009-.404-.011-.62-.011a1.19 1.19 0 0 0-.863.405c-.297.324-1.135 1.109-1.135 2.705 0 1.596 1.162 3.139 1.324 3.355.162.216 2.287 3.492 5.54 4.897.774.334 1.378.534 1.849.684.777.248 1.484.213 2.044.13.624-.094 1.917-.784 2.187-1.542.27-.757.27-1.406.19-1.542-.081-.135-.297-.216-.62-.379Z"
			/>
		</svg>
	</a>

	<LoginModal open={showLogin} onClose={() => (showLogin = false)} />
</div>

<style>
	:global(*) {
		box-sizing: border-box;
		scroll-behavior: smooth;
	}
	:global(body) {
		margin: 0;
		font-family: 'Segoe UI', system-ui, -apple-system, sans-serif;
		background: #0b1120;
		color: #e2e8f0;
		line-height: 1.6;
	}
	:global(a) {
		text-decoration: none;
		color: inherit;
	}
	.page {
		overflow-x: hidden;
	}
	.container {
		width: min(1100px, 92%);
		margin: 0 auto;
	}

	/* NAVBAR */
	.navbar {
		position: sticky;
		top: 0;
		z-index: 50;
		background: rgba(11, 17, 32, 0.85);
		backdrop-filter: blur(10px);
		border-bottom: 1px solid rgba(255, 255, 255, 0.06);
	}
	.nav-inner {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 1rem 0;
		gap: 1.5rem;
	}
	.logo {
		font-size: 1.4rem;
		font-weight: 800;
		letter-spacing: 0.02em;
	}
	.logo span {
		background: linear-gradient(135deg, #6366f1, #8b5cf6);
		-webkit-background-clip: text;
		background-clip: text;
		color: transparent;
	}
	.nav-links {
		display: flex;
		gap: 1.5rem;
	}
	.nav-links a {
		color: #94a3b8;
		font-weight: 500;
		transition: color 0.2s;
	}
	.nav-links a:hover {
		color: #fff;
	}
	.nav-actions {
		display: flex;
		gap: 0.75rem;
		align-items: center;
	}

	/* BUTTONS */
	.btn {
		display: inline-block;
		border: none;
		cursor: pointer;
		border-radius: 0.6rem;
		padding: 0.6rem 1.2rem;
		font-weight: 600;
		font-size: 0.95rem;
		transition: transform 0.15s, filter 0.15s;
		text-align: center;
	}
	.btn:hover {
		transform: translateY(-2px);
		filter: brightness(1.08);
	}
	.btn-primary {
		background: linear-gradient(135deg, #6366f1, #8b5cf6);
		color: #fff;
	}
	.btn-outline {
		border: 1px solid rgba(255, 255, 255, 0.25);
		color: #e2e8f0;
		background: transparent;
	}
	.btn-ghost {
		border: 1px solid rgba(255, 255, 255, 0.2);
		color: #e2e8f0;
		background: transparent;
	}
	.btn-lg {
		padding: 0.85rem 1.6rem;
		font-size: 1.05rem;
	}
	.btn-wa-nav {
		display: none;
	}

	/* HERO */
	.hero {
		position: relative;
		padding: 6rem 0 7rem;
		background:
			radial-gradient(ellipse at 20% 20%, rgba(99, 102, 241, 0.25), transparent 50%),
			radial-gradient(ellipse at 80% 0%, rgba(139, 92, 246, 0.2), transparent 50%),
			#0b1120;
	}
	.hero-inner {
		display: grid;
		grid-template-columns: 1.1fr 0.9fr;
		gap: 3rem;
		align-items: center;
	}
	.badge {
		display: inline-block;
		background: rgba(99, 102, 241, 0.15);
		border: 1px solid rgba(99, 102, 241, 0.4);
		color: #a5b4fc;
		padding: 0.35rem 0.9rem;
		border-radius: 2rem;
		font-size: 0.85rem;
		font-weight: 600;
		margin-bottom: 1.2rem;
	}
	.hero h1 {
		font-size: clamp(2.2rem, 5vw, 3.4rem);
		line-height: 1.15;
		margin: 0 0 1.2rem;
		color: #fff;
	}
	.hero h1 span {
		background: linear-gradient(135deg, #818cf8, #c084fc);
		-webkit-background-clip: text;
		background-clip: text;
		color: transparent;
	}
	.hero p {
		font-size: 1.1rem;
		color: #94a3b8;
		max-width: 34rem;
		margin: 0 0 2rem;
	}
	.hero-buttons {
		display: flex;
		gap: 1rem;
		flex-wrap: wrap;
	}

	/* HERO ART */
	.hero-art {
		position: relative;
		min-height: 320px;
	}
	.ring {
		position: absolute;
		top: 50%;
		left: 50%;
		transform: translate(-50%, -50%);
		width: 260px;
		height: 260px;
		border-radius: 50%;
		border: 1px dashed rgba(99, 102, 241, 0.4);
		animation: spin 24s linear infinite;
	}
	@keyframes spin {
		to {
			transform: translate(-50%, -50%) rotate(360deg);
		}
	}
	.card {
		position: absolute;
		background: #111c33;
		border: 1px solid rgba(255, 255, 255, 0.08);
		border-radius: 1rem;
		padding: 1rem 1.2rem;
		text-align: center;
		box-shadow: 0 20px 40px rgba(0, 0, 0, 0.4);
	}
	.card .icon {
		font-size: 2rem;
	}
	.card p {
		margin: 0.4rem 0 0;
		font-weight: 600;
		font-size: 0.9rem;
		color: #cbd5e1;
	}
	.card-1 {
		top: 0;
		left: 5%;
	}
	.card-2 {
		top: 18%;
		right: 0;
	}
	.card-3 {
		bottom: 0;
		left: 15%;
	}

	/* SECTIONS */
	.section {
		padding: 5rem 0;
	}
	.section-alt {
		background: #0e1526;
	}
	.section-head {
		text-align: center;
		margin-bottom: 3rem;
	}
	.section-head h2 {
		font-size: clamp(1.8rem, 3vw, 2.4rem);
		color: #fff;
		margin: 0 0 0.6rem;
	}
	.section-head p {
		color: #94a3b8;
		max-width: 40rem;
		margin: 0 auto;
		font-size: 1.05rem;
	}

	/* SERVICIOS */
	.grid-services {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
		gap: 1.5rem;
	}
	.service-card {
		background: #111c33;
		border: 1px solid rgba(255, 255, 255, 0.07);
		border-radius: 1rem;
		padding: 2rem;
		transition: transform 0.2s, border-color 0.2s;
	}
	.service-card:hover {
		transform: translateY(-6px);
		border-color: rgba(99, 102, 241, 0.5);
	}
	.service-icon {
		font-size: 2.2rem;
		display: inline-block;
		margin-bottom: 1rem;
	}
	.service-card h3 {
		color: #fff;
		margin: 0 0 0.6rem;
	}
	.service-card p {
		color: #94a3b8;
		margin: 0;
		font-size: 0.95rem;
	}

	/* BENEFICIOS */
	.grid-benefits {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
		gap: 1.5rem;
	}
	.benefit {
		background: #111c33;
		border-radius: 1rem;
		padding: 2rem 1.5rem;
		border: 1px solid rgba(255, 255, 255, 0.06);
	}
	.num {
		font-size: 2rem;
		font-weight: 800;
		background: linear-gradient(135deg, #6366f1, #8b5cf6);
		-webkit-background-clip: text;
		background-clip: text;
		color: transparent;
	}
	.benefit h3 {
		color: #fff;
		margin: 0.6rem 0;
	}
	.benefit p {
		color: #94a3b8;
		margin: 0;
		font-size: 0.95rem;
	}

	/* PROCESO */
	.steps {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
		gap: 1.5rem;
	}
	.step {
		text-align: center;
		padding: 2rem 1rem;
	}
	.step-num {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		width: 56px;
		height: 56px;
		border-radius: 50%;
		background: linear-gradient(135deg, #6366f1, #8b5cf6);
		color: #fff;
		font-size: 1.4rem;
		font-weight: 700;
		margin-bottom: 1rem;
	}
	.step h3 {
		color: #fff;
		margin: 0 0 0.5rem;
	}
	.step p {
		color: #94a3b8;
		margin: 0;
		font-size: 0.95rem;
	}

	/* CONTACTO */
	.section-contact {
		padding-bottom: 5rem;
	}
	.contact-box {
		display: grid;
		grid-template-columns: 1.2fr 0.8fr;
		gap: 2rem;
		align-items: center;
		background: linear-gradient(135deg, #131c36, #1a2440);
		border: 1px solid rgba(99, 102, 241, 0.25);
		border-radius: 1.2rem;
		padding: 3rem;
	}
	.contact-info h2 {
		color: #fff;
		margin: 0 0 0.8rem;
		font-size: clamp(1.6rem, 3vw, 2.2rem);
	}
	.contact-info p {
		color: #a5b4fc;
		margin: 0 0 1.5rem;
	}
	.contact-details p {
		color: #cbd5e1;
		margin: 0.6rem 0;
	}

	/* FOOTER */
	.footer {
		border-top: 1px solid rgba(255, 255, 255, 0.06);
		padding: 2rem 0;
	}
	.footer-inner {
		display: flex;
		justify-content: space-between;
		align-items: center;
		gap: 1rem;
		flex-wrap: wrap;
	}
	.footer p {
		margin: 0;
		color: #64748b;
		font-size: 0.9rem;
	}
	.footer-links {
		display: flex;
		gap: 1.2rem;
	}
	.footer-links a {
		color: #94a3b8;
		font-size: 0.9rem;
	}
	.footer-links a:hover {
		color: #fff;
	}

	/* WHATSAPP FLOTANTE */
	.whatsapp-float {
		position: fixed;
		bottom: 1.5rem;
		right: 1.5rem;
		width: 60px;
		height: 60px;
		border-radius: 50%;
		background: #25d366;
		color: #fff;
		display: flex;
		align-items: center;
		justify-content: center;
		box-shadow: 0 8px 24px rgba(37, 211, 102, 0.45);
		z-index: 60;
		transition: transform 0.2s, box-shadow 0.2s;
	}
	.whatsapp-float:hover {
		transform: scale(1.1);
		box-shadow: 0 10px 30px rgba(37, 211, 102, 0.6);
	}

	/* RESPONSIVE */
	@media (max-width: 860px) {
		.nav-links {
			display: none;
		}
		.hero-inner {
			grid-template-columns: 1fr;
		}
		.hero-art {
			display: none;
		}
		.contact-box {
			grid-template-columns: 1fr;
			padding: 2rem;
		}
		.btn-wa-nav {
			display: inline-block;
		}
	}
	@media (max-width: 480px) {
		.nav-actions .btn-primary {
			padding: 0.5rem 0.9rem;
			font-size: 0.85rem;
		}
		.hero {
			padding: 3.5rem 0 4.5rem;
		}
	}
</style>
