import { type RouteConfig, index, route } from '@react-router/dev/routes';

export default [
	...(process.env.STATIC_EXPORT
		? []
		: [route('services', 'routes/services.tsx'), route('access', 'routes/access.tsx')]),
	index('routes/home.tsx'),
	route('coaching', 'routes/coaching.tsx'),
	route('coach-sportif-geneve', 'routes/coach-sportif-geneve.tsx'),
	route('coach-sportif-nyon-terre-sainte', 'routes/coach-sportif-nyon-terre-sainte.tsx'),
	route('coach-athletisme-versoix', 'routes/coach-athletisme-versoix.tsx'),
	route('preparation-physique', 'routes/preparation-physique.tsx'),
	route('coach', 'routes/coach.tsx'),
	route('remise-en-forme', 'routes/musculation.tsx'),
	route('programme', 'routes/programme.tsx'),
	route('location-coach', 'routes/location-coach.tsx'),
	route('gym-lab', 'routes/gym-lab.tsx'),
	route('studio', 'routes/studio.tsx'),
	route('contact', 'routes/contact.tsx'),
	route('faq', 'routes/faq.tsx'),
	route('galerie', 'routes/galerie.tsx'),
	route('blog', 'routes/blog.tsx'),
	route('blog/:slug', 'routes/blog.$slug.tsx'),
	route('mentions-legales', 'routes/mentions-legales.tsx'),
	route('politique-confidentialite', 'routes/politique-confidentialite.tsx'),
	route('sitemap.xml', 'routes/sitemap.xml.ts'),
	route('robots.txt', 'routes/robots.txt.ts'),
	...(process.env.STATIC_EXPORT
		? []
		: [route('api/health', 'routes/api.health.ts'), route('api/*', 'routes/api.$.ts')]),
] satisfies RouteConfig;
