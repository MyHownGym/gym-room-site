import type { Config } from '@react-router/dev/config';

// Static build for Cloudflare Pages when STATIC_EXPORT is set; the original Node server build otherwise.
const isStatic = Boolean(process.env.STATIC_EXPORT);

export default {
	appDirectory: 'src',
	buildDirectory: '../../dist/apps/web',
	ssr: !isStatic,
	prerender: isStatic ? [
		'/',
		'/coaching',
		'/coach-sportif-geneve',
		'/coach-sportif-nyon-terre-sainte',
		'/coach-athletisme-versoix',
		'/preparation-physique',
		'/coach',
		'/remise-en-forme',
		'/programme',
		'/location-coach',
		'/gym-lab',
		'/studio',
		'/contact',
		'/faq',
		'/galerie',
		'/blog',
		'/blog/le-fitness-est-dangereux',
		'/blog/le-physique-des-reseaux',
		'/blog/coach-independant-louer-une-salle',
		'/blog/resolutions-remise-en-forme',
		'/blog/histoire-de-gym-room',
		'/blog/mon-parcours-du-400m-haies-au-coaching',
		'/blog/musculation-et-athletisme',
		'/blog/preparation-physique-c-est-quoi',
		'/blog/pourquoi-faire-un-testing-sportif',
		'/mentions-legales',
		'/politique-confidentialite',
		'/sitemap.xml',
		'/robots.txt',
	] : undefined,
} satisfies Config;
