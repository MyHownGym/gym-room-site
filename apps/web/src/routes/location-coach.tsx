import type { Route } from './+types/location-coach';
import { seo } from '@/lib/page-meta';
import { useLang } from '@/lib/i18n';
import { PageHero } from '@/components/shared/page-hero';
import { LocationPricing } from '@/components/services/location-pricing';
import { Reveal } from '@/components/shared/reveal';

const AREAS = ['Versoix', 'Genève', 'Genthod', 'Bellevue', 'Collex-Bossy', 'Pregny-Chambésy', 'Le Grand-Saconnex', 'Mies', 'Coppet', 'Terre Sainte', 'Nyon'];

const FAQ_FR = [
	{
		q: 'Qui peut louer le studio ?',
		a: 'Les coachs sportifs et personal trainers indépendants, préparateurs physiques, physiothérapeutes ou tout professionnel du sport qui veut entraîner ses propres clients dans un cadre privé.',
	},
	{
		q: 'Combien coûte la location ?',
		a: 'CHF 60.– la séance d’1 h. En pack, le prix baisse : CHF 50.–, 40.– ou 30.– la séance selon le pack (par exemple CHF 250.– le pack de 5).',
	},
	{
		q: 'Faut-il payer un loyer ou un abonnement ?',
		a: 'Non. Tu paies uniquement les heures que tu utilises, sans loyer mensuel, sans abonnement et sans engagement.',
	},
	{
		q: 'Quel matériel est à disposition ?',
		a: 'Un rack de musculation avec station à poulie, barres olympiques et disques, haltères réglables, banc réglable, vélo, rameur, tapis de course et petit matériel (kettlebells, élastiques). Vestiaire et douche sur place.',
	},
	{
		q: 'Le studio est-il partagé pendant ma séance ?',
		a: 'Non. Pendant ton créneau, le studio est réservé à toi et à tes clients, sans autres membres.',
	},
	{
		q: 'Où se trouve le studio et comment réserver ?',
		a: 'Avenue Choiseul 19a à Versoix, à environ 15 minutes de Genève et à quelques minutes de Terre Sainte. Tu réserves tes créneaux en ligne, ou tu écris sur WhatsApp au 076 712 48 06 pour toute question.',
	},
];

const FAQ_EN = [
	{
		q: 'Who can rent the studio?',
		a: 'Independent personal trainers, strength & conditioning coaches, physiotherapists or any sports professional who wants to train their own clients in a private setting.',
	},
	{
		q: 'How much does it cost?',
		a: 'CHF 60.– per 1-hour session. Packs lower the price to CHF 50.–, 40.– or 30.– per session (for example CHF 250.– for a pack of 5).',
	},
	{
		q: 'Is there monthly rent or a membership?',
		a: 'No. You only pay for the hours you use: no monthly rent, no membership, no commitment.',
	},
	{
		q: 'What equipment is available?',
		a: 'A power rack with cable station, Olympic bars and plates, adjustable dumbbells, adjustable bench, bike, rower, treadmill and small equipment (kettlebells, bands). Changing room and shower on site.',
	},
	{
		q: 'Is the studio shared during my session?',
		a: 'No. During your slot, the studio is reserved for you and your clients only.',
	},
	{
		q: 'Where is it and how do I book?',
		a: 'Avenue Choiseul 19a in Versoix, about 15 minutes from Geneva and a few minutes from Terre Sainte. Book your slots online, or message 076 712 48 06 on WhatsApp with any question.',
	},
];

export function meta({ matches, location }: Route.MetaArgs) {
	return seo({ matches, location }, {
		title: 'Location salle pour coachs à Versoix & Genève — dès CHF 30.– | Gym Room',
		description: 'Coach indépendant ou personal trainer ? Loue un studio de sport privé et équipé à Versoix, près de Genève, pour tes clients : à l’heure, sans loyer ni abonnement, dès CHF 30.– la séance.',
		image: '/images/studio-hex.webp',
		jsonLd: [
			{
				'@context': 'https://schema.org',
				'@type': 'Service',
				name: 'Location de salle de sport pour coachs à Versoix',
				serviceType: 'Location de salle de sport pour coachs indépendants',
				provider: { '@id': 'https://www.gym-room.ch/#gym-room' },
				areaServed: AREAS.map(name => ({ '@type': 'City', name })),
				offers: { '@type': 'AggregateOffer', lowPrice: '30', highPrice: '60', priceCurrency: 'CHF', description: 'Location du studio à l’heure, séance unique CHF 60.–, dès CHF 30.– en pack' },
			},
			{
				'@context': 'https://schema.org',
				'@type': 'FAQPage',
				mainEntity: FAQ_FR.map(item => ({ '@type': 'Question', name: item.q, acceptedAnswer: { '@type': 'Answer', text: item.a } })),
			},
		],
	});
}

export default function LocationCoachPage() {
	const { tr, lang } = useLang();
	const faq = lang === 'en' ? FAQ_EN : FAQ_FR;
	const features = [
		{
			image: '/images/studio-cardio.webp',
			title: tr('espace privé', 'private space'),
			text: tr('Pendant ton créneau, le studio n’est qu’à toi et tes clients : pas d’autres membres en même temps.', 'During your slot, the studio is only yours and your clients’: no other members at the same time.'),
		},
		{
			image: '/images/studio-hex.webp',
			title: tr('matériel de qualité', 'quality equipment'),
			text: tr('Une salle de force 20m² avec du matériel de musculation et de cardio pour des séances complètes.', 'A 20m² strength room with strength and cardio equipment for complete sessions.'),
		},
		{
			image: '/images/studio-entree.webp',
			title: tr('vestiaire & douches', 'changing room & showers'),
			text: tr('Un petit espace pour se changer, avec des douches communes à disposition.', 'A small space to change, with shared showers available.'),
		},
		{
			image: '/images/studio-nuit.webp',
			title: tr('sur rendez-vous', 'by appointment'),
			text: tr('Le studio s’ouvre sur réservation, à l’horaire qui t’arrange.', 'The studio opens by booking, at the time that suits you.'),
		},
	];

	return (
		<main>
			<PageHero
				eyebrow={tr('location de salle · coachs indépendants · versoix & genève', 'studio rental · independent coaches · versoix & geneva')}
				title={tr('ton studio. tes clients.', 'your studio. your clients.')}
				intro={tr(
					'Coach indépendant ou personal trainer ? Loue à l’heure un studio de sport privé et équipé à Versoix, à 15 minutes de Genève, pour entraîner tes propres clients. Sans loyer, sans abonnement, dès CHF 30.– la séance.',
					'Independent coach or personal trainer? Rent a private, fully equipped sports studio by the hour in Versoix, 15 minutes from Geneva, to train your own clients. No rent, no membership, from CHF 30.– per session.',
				)}
				image="/images/studio-hex.webp"
				motto={tr('« le fitness, en mieux. » — t. williams', '“fitness, but better.” — t. williams')}
			/>

			<Reveal direction="left">
			<section className="rail page-section">
				<div className="section-heading">
					<p className="eyebrow">{tr('le concept', 'the concept')}</p>
					<h2><span style={{ fontSize: '32px', lineHeight: 'normal' }}>{tr('un cadre premium pour vos séances.', 'a premium setting for your sessions.')}</span></h2>
				</div>
				<div className="feature-grid">
					{features.map(f => (
						<div className="feature-tile" key={f.title}>
							<img loading="lazy" src={f.image} alt={f.title} />
							<div className="feature-body">
								<h3>{f.title}</h3>
								<p>{f.text}</p>
							</div>
						</div>
					))}
				</div>
			</section>
			</Reveal>

			<Reveal direction="left">
			<section className="rail page-section">
				<div className="section-heading">
					<p className="eyebrow">{tr('comment ça marche', 'how it works')}</p>
					<h2><span style={{ fontSize: '32px', lineHeight: 'normal' }}>{tr('louer une salle, sans les contraintes d’un local.', 'rent a gym, without the hassle of a lease.')}</span></h2>
				</div>
				<div className="rent-steps">
					{[
						[tr('choisis ton pack', 'choose your pack'), tr('Séance unique ou pack de 5, 10 ou 20 heures : plus tu réserves, moins l’heure coûte, jusqu’à CHF 30.–.', 'Single session or a pack of 5, 10 or 20 hours: the more you book, the less each hour costs, down to CHF 30.–.')],
						[tr('réserve tes créneaux', 'book your slots'), tr('Tu réserves en ligne les heures qui t’arrangent. Le studio est à toi et à tes clients pendant le créneau.', 'Book the hours that suit you online. The studio is yours and your clients’ during the slot.')],
						[tr('coache tes clients', 'coach your clients'), tr('Tu gardes tes clients, tes tarifs et ta méthode. Gym Room fournit le cadre, le matériel et le vestiaire.', 'You keep your clients, your rates and your method. Gym Room provides the space, the equipment and the changing room.')],
					].map(([title, text], index) => (
						<div className="rent-step" key={title}>
							<span className="rent-step-num">{index + 1}</span>
							<h3>{title}</h3>
							<p>{text}</p>
						</div>
					))}
				</div>
				<p className="rent-more">{tr('Le matériel en détail :', 'Full equipment list:')} <a href="/studio#materiel">{tr('voir le studio', 'see the studio')} →</a></p>
			</section>
			</Reveal>

			<Reveal direction="right">
			<section className="rail page-section" id="packs">
				<div className="section-heading">
					<p className="eyebrow">{tr('packs', 'packs')}</p>
					<h2><span style={{ fontSize: '32px', lineHeight: 'normal' }}>{tr('choisis ton pack location.', 'choose your rental pack.')}</span></h2>
					<p>{tr(
						'Réservez en pack pour bénéficier d’un tarif réduit. Chaque séance se planifie à votre rythme, dans la limite de validité du pack.',
						'Book in a pack to get a reduced rate. Each session is scheduled at your pace, within the pack’s validity.',
					)}</p>
				</div>
				<LocationPricing />
			</section>
			</Reveal>

			<section className="rail page-section">
				<div className="section-heading">
					<p className="eyebrow">faq</p>
					<h2><span style={{ fontSize: '32px', lineHeight: 'normal' }}>{tr('questions des coachs.', 'coaches’ questions.')}</span></h2>
				</div>
				<div className="faq-list">
					{faq.map(item => (
						<details className="faq-item" name="faq" key={item.q}>
							<summary className="faq-summary"><span>{item.q}</span></summary>
							<p>{item.a}</p>
						</details>
					))}
				</div>
			</section>

			<Reveal direction="left">
			<section className="rail page-section cta-band">
				<div className="cta-inner cta-split">
					<div className="cta-text">
						<p className="eyebrow"><span style={{ color: 'rgb(255, 255, 255)' }}>{tr('passez à l’action', 'take action')}</span></p>
						<h2>{tr('prêt à réserver ton studio ?', 'ready to book your studio?')}</h2>
						<p>{tr(
							'Choisis un créneau via le système de réservation ou écris-nous pour une question précise.',
							'Pick a slot via the booking system or write to us for a specific question.',
						)}</p>
					</div>
					<div className="buttons">
						<a className="button primary" href="https://gym-room.setmore.com/" target="_blank" rel="noreferrer">{tr('Réserver', 'Book')}</a>
						<a className="button glass" href="/contact">{tr('Contact', 'Contact')}</a>
					</div>
				</div>
			</section>
			</Reveal>
		</main>
	);
}
