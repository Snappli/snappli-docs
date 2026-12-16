// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
	site: 'https://docs.snappli.io',
	integrations: [
		sitemap(),
		starlight({
			title: 'Snappli Docs',
			description:
				'Guías de producto, API e integraciones para Snappli — atención al cliente con IA.',
			favicon: '/favicon.png',
			defaultLocale: 'root',
			locales: {
				root: {
					label: 'Español',
					lang: 'es',
				},
			},
			logo: {
				light: './src/assets/logo-light.png',
				dark: './src/assets/logo.png',
				alt: 'Snappli',
				replacesTitle: true,
			},
			social: [
				{
					icon: 'github',
					label: 'GitHub',
					href: 'https://github.com/Snappli/snappli-docs',
				},
			],
			editLink: {
				baseUrl: 'https://github.com/Snappli/snappli-docs/edit/main/',
			},
			lastUpdated: true,
			pagination: true,
			sidebar: [
				{
					label: 'Empezar',
					items: [
						{ label: 'Introducción', slug: 'guia/introduccion' },
						{ label: 'Primeros pasos', slug: 'guia/primeros-pasos' },
						{ label: 'Conceptos', slug: 'guia/conceptos' },
					],
				},
				{
					label: 'Producto',
					items: [
						{ label: 'Inbox', slug: 'producto/inbox' },
						{ label: 'Contactos', slug: 'producto/contactos' },
						{ label: 'Agenda', slug: 'producto/agenda' },
						{ label: 'Pipeline y acciones', slug: 'producto/pipeline' },
						{ label: 'Agentes IA', slug: 'producto/agentes' },
						{ label: 'Base de conocimiento', slug: 'producto/base-de-conocimiento' },
						{ label: 'Campañas', slug: 'producto/campanias' },
						{ label: 'Equipos', slug: 'producto/equipos' },
						{ label: 'Informes', slug: 'producto/informes' },
						{ label: 'Asistentes de IA', slug: 'producto/asistentes-ia' },
						{ label: 'Minutos de voz con IA', slug: 'producto/voz-minutos' },
						{ label: 'Llamadas IA salientes', slug: 'producto/llamadas-ia-salientes' },
						{ label: 'Supervisar llamadas en vivo', slug: 'producto/supervisar-llamadas' },
					],
				},
				{
					label: 'Canales',
					items: [
						{ label: 'Visión general', slug: 'canales/introduccion' },
						{ label: 'WhatsApp', slug: 'canales/whatsapp' },
						{ label: 'Plantillas de WhatsApp', slug: 'canales/whatsapp-plantillas' },
						{ label: 'Llamadas de WhatsApp', slug: 'canales/whatsapp-llamadas' },
						{ label: 'Número telefónico', slug: 'canales/numero-telefonico' },
						{ label: 'Instagram y Messenger', slug: 'canales/instagram-messenger' },
						{ label: 'Telegram', slug: 'canales/telegram' },
						{ label: 'Email', slug: 'canales/email' },
						{ label: 'Widget web', slug: 'canales/widget' },
					],
				},
				{
					label: 'Cuenta y organización',
					items: [
						{ label: 'Miembros y roles', slug: 'cuenta/miembros-y-roles' },
						{ label: 'Organización', slug: 'cuenta/organizacion' },
						{ label: 'Aviso de protección de datos', slug: 'cuenta/proteccion-de-datos' },
						{ label: 'Mi cuenta', slug: 'cuenta/mi-cuenta' },
						{ label: 'Passkeys', slug: 'cuenta/passkeys' },
						{ label: 'Facturación y uso', slug: 'cuenta/facturacion' },
					],
				},
				{
					label: 'Desarrolladores',
					badge: { text: 'API', variant: 'note' },
					items: [
						{ label: 'Introducción API', slug: 'desarrolladores/introduccion' },
						{ label: 'Autenticación', slug: 'desarrolladores/autenticacion' },
						{ label: 'API de contactos', slug: 'desarrolladores/contactos' },
						{ label: 'Webhooks', slug: 'desarrolladores/webhooks' },
						{ label: 'Recetas de webhooks', slug: 'desarrolladores/webhooks-recetas' },
						{ label: 'API de webhooks', slug: 'desarrolladores/webhooks-api' },
						{ label: 'Conectores', slug: 'desarrolladores/conectores' },
						{ label: 'CLI y MCP', slug: 'desarrolladores/herramientas' },
						{ label: 'Instalar el widget', slug: 'desarrolladores/widget' },
					],
				},
				{
					label: 'Referencia',
					items: [{ autogenerate: { directory: 'referencia' } }],
				},
			],
			customCss: ['./src/styles/global.css'],
			components: {
				ThemeSelect: './src/components/ThemeSelect.astro',
			},
			head: [
				{
					tag: 'meta',
					attrs: {
						name: 'theme-color',
						content: '#ec4899',
					},
				},
				{
					tag: 'meta',
					attrs: { property: 'og:image', content: 'https://docs.snappli.io/og.png' },
				},
				{
					tag: 'meta',
					attrs: { property: 'og:image:width', content: '1200' },
				},
				{
					tag: 'meta',
					attrs: { property: 'og:image:height', content: '630' },
				},
				{
					tag: 'meta',
					attrs: { property: 'og:image:alt', content: 'Snappli — Documentación' },
				},
				{
					tag: 'meta',
					attrs: { name: 'twitter:image', content: 'https://docs.snappli.io/og.png' },
				},
			],
		}),
	],
	vite: {
		plugins: [tailwindcss()],
	},
});
