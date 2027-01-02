import type { Route } from './+types/musculation';
import { seo } from '@/lib/page-meta';
import { useLang } from '@/lib/i18n';
import { Reveal } from '@/components/shared/reveal';
import { PageHero } from '@/components/shared/page-hero';
import { CoachingPricing } from '@/components/services/coaching-pricing';
import { CoachReferences } from '@/components/shared/coach-references';

const AREAS = ['Versoix', 'Genève', 'Genthod', 'Bellevue', 'Collex-Bossy', 'Mies', 'Coppet', 'Terre Sainte', 'Nyon'];

const FAQ_FR = [
	{ q: 'Faut-il déjà savoir s’entraîner pour commencer la musculation ?', a: 'Non. Les séances partent de ton niveau : on apprend les mouvements de base avec une technique propre, puis on augmente progressivement les charges.' },
	{ q: 'La musculation est-elle adaptée pour perdre du poids ?', a: 'Oui. Combinée à un peu de cardio et à une alimentation adaptée, la musculation aide à perdre de la masse grasse tout en gardant, voire en gagnant, du muscle.' },
	{ q: 'Et si j’ai une blessure ou des douleurs ?', a: 'On adapte les exercices à tes limitations et on construit une progression prudente. Un questionnaire de santé est rempli avant la première séance.' },
	{ q: 'Où se déroulent les séances ?', a: 'Au studio privé Gym Room à Versoix, entièrement équipé (rack, barres, haltères, machines, cardio). Je peux aussi me déplacer à domicile sur demande.' },
];

const FAQ_EN = [
	{ q: 'Do I need experience to start strength training?', a: 'No. Sessions start from your level: we learn the basic movements with clean technique, then progressively increase the loads.' },
	{ q: 'Is strength training good for weight loss?', a: 'Yes. Combined with some cardio and adapted nutrition, strength training helps you lose fat while keeping, or even building, muscle.' },
	{ q: 'What if I have an injury or pain?', a: 'We adapt the exercises to your limitations and build a careful progression. A health questionnaire is completed before the first session.' },
	{ q: 'Where do sessions take place?', a: 'At the private Gym Room studio in Versoix, fully equipped (rack, barbells, dumbbells, machines, cardio). I can also come to your home on request.' },
];

export function meta({ matches, location }: Route.MetaArgs) {
	return seo({ matches, location }, {
		title: 'Remise en forme & fitness à Versoix — coaching privé, musculation | Gym Room',
		description: 'Remise en forme et coaching musculation en studio privé à Versoix, pour Genève, Terre Sainte et Nyon, près de Genève : technique, force, prise de muscle, perte de poids et retour de blessure. Séances d’1 h seul·e ou en duo avec un coach diplômé.',
		image: 'https://www.gym-room.ch/images/studio-hex.webp',
		jsonLd: [
			{
				'@context': 'https://schema.org',
				'@type': 'Service',
				name: 'Remise en forme et musculation à Versoix',
				serviceType: 'Coaching de remise en forme privé',
				provider: { '@id': 'https://www.gym-room.ch/#gym-room' },
				areaServed: AREAS.map(name => ({ '@type': 'City', name })),
				offers: { '@type': 'Offer', price: '99', priceCurrency: 'CHF', description: 'Séance de coaching d’1 h, dès CHF 99.– en pack' },
			},
			{
				'@context': 'https://schema.org',
				'@type': 'FAQPage',
				mainEntity: FAQ_FR.map(item => ({
					'@type': 'Question',
					name: item.q,
					acceptedAnswer: { '@type': 'Answer', text: item.a },
				})),
			},
		],
	});
}

export default function MusculationPage() {
	const { lang, tr } = useLang();
	const faq = lang === 'en' ? FAQ_EN : FAQ_FR;
	const pillars = [
		{
			image: '/images/souleve-de-terre.webp',
			tag: tr('les bases', 'the basics'),
			title: tr('technique & posture', 'technique & posture'),
			text: tr('Squat, soulevé de terre, développé, tirages : apprendre les bons gestes pour progresser sans se blesser.', 'Squat, deadlift, press, rows: learning the right movements to progress without injury.'),
		},
		{
			image: '/images/halteres-rack.webp',
			tag: tr('progression', 'progression'),
			title: tr('force & muscle', 'strength & muscle'),
			text: tr('Un programme structuré avec des charges suivies séance après séance, pour gagner en force et en masse musculaire.', 'A structured programme with loads tracked session after session, to build strength and muscle.'),
		},
		{
			image: '/images/studio-cardio.webp',
			tag: tr('forme', 'fitness'),
			title: tr('perte de poids & forme', 'weight loss & fitness'),
			text: tr('Musculation et cardio combinés pour perdre de la masse grasse, gagner en énergie et se sentir mieux au quotidien.', 'Strength and cardio combined to lose fat, gain energy and feel better every day.'),
		},
		{
			image: '/images/pile-de-poids.webp',
			tag: tr('santé', 'health'),
			title: tr('prévention & retour de blessure', 'prevention & return from injury'),
			text: tr('Des exercices adaptés à tes douleurs ou limitations, avec une progression prudente et encadrée.', 'Exercises adapted to your pain or limitations, with a careful, supervised progression.'),
		},
	];
	return (
		<main>
			<PageHero
				eyebrow={tr('remise en forme · versoix & genève', 'get fit · versoix & geneva')}
				title={tr('remise en forme à versoix.', 'get fit in versoix.')}
				intro={tr(
					'Nouvelle année, nouvelles résolutions ? Reprendre le sport, perdre du poids, te muscler ou retrouver la forme : une heure avec ton coach dans un studio privé et entièrement équipé, avec un programme construit pour toi.',
					'Getting back into sport, losing weight, building muscle or getting fit: one hour with your coach in a private, fully equipped studio, with a programme built for you.',
				)}
				image="/images/studio-hex.webp"
			/>

			<Reveal direction="left">
			<section className="rail page-section">
				<div className="section-heading">
					<p className="eyebrow">{tr('ce qu’on travaille', 'what we work on')}</p>
					<h2><span style={{ fontSize: '32px', lineHeight: 'normal' }}>{tr('un entraînement guidé de a à z.', 'a guided workout from a to z.')}</span></h2>
					<p>{tr(
						'Chaque séance dure une heure, au studio Gym Room à Versoix, en individuel ou en duo avec un·e partenaire d’entraînement.',
						'Each session lasts one hour, at the Gym Room studio in Versoix, one-to-one or as a duo with a training partner.',
					)}</p>
				</div>
				<div className="device-list device-list-4">
					{pillars.map(item => (
						<article className="device-row" key={item.title} tabIndex={0}>
							<img loading="lazy" src={item.image} alt="" />
							<div className="device-body">
								<h3>{item.title}</h3>
								<p><span>{item.tag}</span>{item.text}</p>
							</div>
						</article>
					))}
				</div>
			</section>
			</Reveal>

			<Reveal direction="right">
			<section className="rail page-section founder-section">
				<div className="founder-top">
					<div className="founder-image">
						<img loading="lazy" src="/images/titouan-williams.webp" alt={tr('Titouan Williams, coach remise en forme à Versoix', 'Titouan Williams, fitness coach in Versoix')} />
					</div>
					<div className="founder-body">
						<p className="eyebrow">{tr('ton coach', 'your coach')}</p>
						<h2>{tr('titouan williams.', 'titouan williams.')}</h2>
						<p>{tr(
							'Diplômé en sciences du sport (UNIL), entraîneur B Swiss Athletics et ancien athlète de niveau suisse élite. Depuis dix ans, j’accompagne des débutants comme des sportifs confirmés, avec une approche naturelle et des résultats qui durent.',
							'Sport Science graduate (UNIL), Swiss Athletics coach B and former Swiss elite-level athlete. For ten years I have coached beginners and experienced athletes alike, with a natural approach and lasting results.',
						)}</p>
						<CoachReferences />
					</div>
				</div>
			</section>
			</Reveal>

			<Reveal direction="left">
			<section className="rail page-section">
				<div className="home-visit">
					<div>
						<h3>{tr('coaching à domicile', 'home coaching')}</h3>
						<p>{tr(
							'Tu préfères t’entraîner chez toi, à Genève ou dans la région ? Je peux me déplacer à domicile, sur demande.',
							'Prefer to train at home, in Geneva or the region? I can come to you, on request.',
						)}</p>
					</div>
					<a className="button primary" href="https://wa.me/41767124806" target="_blank" rel="noreferrer">{tr('En parler sur WhatsApp', 'Discuss on WhatsApp')}</a>
				</div>
			</section>
			</Reveal>

			<Reveal direction="right">
			<section className="rail page-section">
				<div className="section-heading">
					<p className="eyebrow">{tr('tarifs', 'prices')}</p>
					<h2><span style={{ fontSize: '32px', lineHeight: 'normal' }}>{tr('séances d’une heure, seul ou en duo.', 'one-hour sessions, solo or duo.')}</span></h2>
				</div>
				<CoachingPricing />
			</section>
			</Reveal>

			<Reveal direction="left">
			<section className="rail page-section">
				<div className="section-heading">
					<p className="eyebrow">FAQ</p>
					<h2><span style={{ fontSize: '32px', lineHeight: 'normal' }}>{tr('questions fréquentes.', 'frequently asked questions.')}</span></h2>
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
			</Reveal>

			<Reveal direction="right">
			<section className="page-section cta-band">
				<div className="cta-inner cta-split">
					<div className="cta-text">
						<p className="eyebrow"><span style={{ color: 'rgb(255, 255, 255)' }}>{tr('passe à l’action', 'take action')}</span></p>
						<h2>{tr('prêt à commencer ?', 'ready to start?')}</h2>
						<p>{tr(
							'Réserve une séance en ligne ou écris-moi sur WhatsApp pour parler de tes objectifs.',
							'Book a session online or message me on WhatsApp to talk about your goals.',
						)}</p>
					</div>
					<div className="buttons">
						<a className="button primary" href="https://gym-room.setmore.com/" target="_blank" rel="noreferrer">{tr('Réserver', 'Book')}</a>
						<a className="button glass" href="https://wa.me/41767124806" target="_blank" rel="noreferrer">WhatsApp</a>
					</div>
				</div>
			</section>
			</Reveal>
		</main>
	);
}
