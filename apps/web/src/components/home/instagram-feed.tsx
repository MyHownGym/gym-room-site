import { Instagram } from 'lucide-react';
import { useLang } from '@/lib/i18n';

export const INSTAGRAM_URL = 'https://www.instagram.com/gym_room.ch/';

// Pour afficher une publication précise : remplacer href par l'URL du post
// (ex. https://www.instagram.com/p/XXXX/) et image par son visuel dans /public/images.
const POSTS = [
	{ image: '/images/studio-hex.webp', alt: 'Le studio Gym Room et son éclairage hexagonal', href: INSTAGRAM_URL },
	{ image: '/images/gym-lab-sprint.webp', alt: 'Test de sprint au Gym Lab', href: INSTAGRAM_URL },
	{ image: '/images/souleve-de-terre.webp', alt: 'Soulevé de terre en coaching privé', href: INSTAGRAM_URL },
	{ image: '/images/studio-velo-selle.webp', alt: 'Vélo du studio avec le logo Gym Room', href: INSTAGRAM_URL },
	{ image: '/images/gym-lab-plateformes.webp', alt: 'Plateformes de force du Gym Lab', href: INSTAGRAM_URL },
	{ image: '/images/studio-nuit.webp', alt: 'Le studio Gym Room de nuit', href: INSTAGRAM_URL },
];

export function InstagramFeed() {
	const { tr } = useLang();
	return (
		<section className="rail insta-section" aria-labelledby="insta-title">
			<div className="insta-head">
				<div className="section-heading">
					<p className="eyebrow">instagram</p>
					<h2 id="insta-title">{tr('la vie du studio.', 'life at the studio.')}</h2>
					<p>{tr(
						'Séances, tests au Gym Lab, nouveautés du studio : suis Gym Room au quotidien sur Instagram.',
						'Sessions, Gym Lab tests, studio news: follow Gym Room day to day on Instagram.',
					)}</p>
				</div>
				<a className="button primary insta-follow" href={INSTAGRAM_URL} target="_blank" rel="noreferrer">
					<Instagram size={18} /> @gym_room.ch
				</a>
			</div>
			<div className="insta-grid">
				{POSTS.map(post => (
					<a key={post.image} className="insta-tile" href={post.href} target="_blank" rel="noreferrer" aria-label={tr('Voir sur Instagram : ', 'View on Instagram: ') + post.alt}>
						<img loading="lazy" src={post.image} alt={post.alt} />
						<span className="insta-overlay"><Instagram size={26} /></span>
					</a>
				))}
			</div>
		</section>
	);
}
