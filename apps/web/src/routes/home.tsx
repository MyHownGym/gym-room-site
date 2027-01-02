import type { Route } from './+types/home';
import { seo } from '@/lib/page-meta';
import { Hero } from '@/components/home/hero';
import { Advantages } from '@/components/home/advantages';
import { Reviews } from '@/components/home/reviews';
import { HomeCoach } from '@/components/home/coach';
import { GymLab } from '@/components/home/gym-lab';
import { Contact } from '@/components/home/contact';
import { InstagramFeed } from '@/components/home/instagram-feed';
import { Reveal } from '@/components/shared/reveal';
import { GOOGLE_MAPS_URL } from '@/lib/google-business';

const SERVICES: [string, string][] = [
	['Coaching sportif privé', '/coaching'],
	['Duo coaching', '/coaching'],
	['Préparation physique', '/preparation-physique'],
	['Coaching d’athlétisme', '/coach-athletisme-versoix'],
	['Gym Lab : tests de force et de performance', '/gym-lab'],
	['Location de studio pour coachs', '/location-coach'],
];

export function meta({ matches, location }: Route.MetaArgs) {
	return seo({ matches, location }, {
		title: 'Fitness & coach sportif à Versoix — studio privé | Gym Room',
		description: 'Fitness et coach sportif à Versoix, sans foule ni abonnement, noté 5/5 sur Google : studio privé avec coach, remise en forme, musculation, testing Gym Lab et location pour coachs. Sur rendez-vous, entre Genève et Nyon.',
		image: 'https://www.gym-room.ch/images/home-hero-main.jpg',
		jsonLd: [
			{ '@context': 'https://schema.org', '@type': 'WebSite', name: 'Gym Room', url: 'https://www.gym-room.ch/' },
			{
				'@context': 'https://schema.org',
				'@type': ['ExerciseGym', 'HealthClub'],
				'@id': 'https://www.gym-room.ch/#gym-room',
				name: 'Gym Room',
				description: 'Studio privé de coaching sportif, Gym Lab (tests de force et de performance) et location de studio pour coachs à Versoix, Genève. Sur rendez-vous.',
				url: 'https://www.gym-room.ch/',
				image: ['https://www.gym-room.ch/images/home-hero-main.jpg'],
				logo: 'https://www.gym-room.ch/favicon.png',
				telephone: '+41767124806',
				currenciesAccepted: 'CHF',
				address: {
					'@type': 'PostalAddress',
					streetAddress: 'Avenue Choiseul 19a',
					postalCode: '1290',
					addressLocality: 'Versoix',
					addressRegion: 'GE',
					addressCountry: 'CH',
				},
				geo: { '@type': 'GeoCoordinates', latitude: 46.2887866, longitude: 6.162691 },
				hasMap: GOOGLE_MAPS_URL,
				sameAs: [GOOGLE_MAPS_URL, 'https://www.instagram.com/gym_room.ch/', 'https://www.facebook.com/gymroom.ch'],
				areaServed: ['Versoix', 'Genthod', 'Bellevue', 'Mies', 'Coppet', 'Collex-Bossy', 'Genève', 'Terre Sainte', 'Founex', 'Commugny', 'Tannay', 'Nyon', 'La Côte'].map(name => ({ '@type': 'Place', name })),
				makesOffer: SERVICES.map(([name, path]) => ({
					'@type': 'Offer',
					itemOffered: { '@type': 'Service', name, url: `https://www.gym-room.ch${path}` },
				})),
			},
		],
	});
}

export default function HomePage() {
	return (
		<main>
			<Reveal direction="up"><Hero /></Reveal>
			<Reveal direction="left"><Advantages /></Reveal>
			<Reveal direction="right"><HomeCoach /></Reveal>
			<Reveal direction="right"><Reviews /></Reveal>
			<Reveal direction="left"><GymLab /></Reveal>
			<Reveal direction="up"><InstagramFeed /></Reveal>
			<Reveal direction="right"><Contact /></Reveal>
		</main>
	);
}
