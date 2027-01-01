import type { Route } from './+types/coach-athletisme-versoix';
import { seo } from '@/lib/page-meta';
import { useLang } from '@/lib/i18n';
import { Reveal } from '@/components/shared/reveal';
import { CoachReferences } from '@/components/shared/coach-references';

const AREAS = ['Versoix', 'Genève', 'Genthod', 'Bellevue', 'Collex-Bossy', 'Mies', 'Coppet', 'Terre Sainte', 'Nyon'];

const FAQ_FR = [
	{
		q: 'Proposez-vous des entraînements d’athlétisme individuels à Versoix ?',
		a: 'Oui. Je propose du coaching individuel ou en duo pour les athlètes : technique de course, vitesse, force, préparation physique et planification, au studio Gym Room à Versoix.',
	},
	{
		q: 'Est-ce compatible avec les entraînements de mon club ?',
		a: 'Oui, c’est même l’idée : le coaching individuel vient en complément de ton club, pour travailler la force, la vitesse et les points faibles que les séances collectives ne permettent pas de cibler.',
	},
	{
		q: 'À partir de quel niveau et de quel âge ?',
		a: 'Du coureur loisir à l’athlète de compétition. Pour les moins de 18 ans, le coaching se fait uniquement avec l’accord et la présence d’un parent.',
	},
	{
		q: 'Peut-on mesurer ses progrès ?',
		a: 'Oui, avec le Gym Lab : sprints chronométrés sur 10, 20 et 30 m, tests de saut (Squat Jump, CMJ, Drop Jump) et de force, avec un rapport PDF pour suivre ta progression.',
	},
];

const FAQ_EN = [
	{
		q: 'Do you offer one-to-one athletics training in Versoix?',
		a: 'Yes. I offer individual or duo coaching for athletes: running technique, speed, strength, conditioning and planning, at the Gym Room studio in Versoix.',
	},
	{
		q: 'Does it fit with my club training?',
		a: 'Yes, that is the idea: individual coaching complements your club, working on strength, speed and weak points that group sessions cannot target.',
	},
	{
		q: 'What level and age?',
		a: 'From recreational runners to competitive athletes. For under-18s, coaching only takes place with a parent’s consent and presence.',
	},
	{
		q: 'Can I measure my progress?',
		a: 'Yes, with the Gym Lab: timed 10, 20 and 30 m sprints, jump tests (Squat Jump, CMJ, Drop Jump) and strength tests, with a PDF report to track your progress.',
	},
];

export function meta({ matches, location }: Route.MetaArgs) {
	return seo({ matches, location }, {
		title: 'Coach d’athlétisme à Versoix & Genève — sprint, 400 m, préparation | Gym Room',
		description: 'Coaching d’athlétisme individuel à Versoix, près de Genève : sprint, 400 m, haies, vitesse, force et préparation physique, avec testing au Gym Lab. Par un ancien athlète élite suisse, entraîneur B Swiss Athletics.',
		image: 'https://www.gym-room.ch/images/titouan-williams.webp',
		jsonLd: [
			{
				'@context': 'https://schema.org',
				'@type': 'Service',
				name: 'Coaching d’athlétisme à Versoix',
				serviceType: 'Entraînement d’athlétisme individuel',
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

export default function CoachAthletismePage() {
	const { lang, tr } = useLang();
	const faq = lang === 'en' ? FAQ_EN : FAQ_FR;
	return (
		<main>
			<section className="rail page-hero-text">
				<p className="eyebrow">{tr('athlétisme · versoix & genève', 'athletics · versoix & geneva')}</p>
				<h1>{tr('coach d’athlétisme à versoix.', 'athletics coach in versoix.')}</h1>
				<p className="page-hero-intro">{tr(
					'Sprint, 400 m, haies ou demi-fond : un coaching individuel pour progresser plus vite, en complément de ton club. Par un ancien athlète de niveau suisse élite, qui entraîne à Versoix depuis dix ans.',
					'Sprint, 400 m, hurdles or middle distance: individual coaching to progress faster, alongside your club. By a former Swiss elite-level athlete who has coached in Versoix for ten years.',
				)}</p>
				<div className="buttons" style={{ marginTop: 28 }}>
					<a className="button primary" href="https://gym-room.setmore.com/" target="_blank" rel="noreferrer">{tr('Réserver une séance', 'Book a session')}</a>
					<a className="button map-button" style={{ marginTop: 0, minHeight: 50 }} href="https://wa.me/41767124806" target="_blank" rel="noreferrer">WhatsApp</a>
				</div>
			</section>

			<Reveal direction="left">
			<section className="rail page-section">
				<div className="section-heading">
					<p className="eyebrow">{tr('ce qu’on travaille', 'what we work on')}</p>
					<h2>{tr('tout ce qui te rend plus rapide.', 'everything that makes you faster.')}</h2>
				</div>
				<div className="coach-references">
					<ul>
						<li>
							<strong>{tr('Technique de course', 'Running technique')}</strong>
							<span>{tr('Posture, appuis, départs, passage de haies : les détails qui font gagner des dixièmes.', 'Posture, foot strike, starts, hurdle clearance: the details that win tenths.')}</span>
						</li>
						<li>
							<strong>{tr('Vitesse & puissance', 'Speed & power')}</strong>
							<span>{tr('Sprints, pliométrie et travail de force-vitesse, mesurés au Gym Lab (sprints 10-20-30 m, tests de saut).', 'Sprints, plyometrics and force-velocity work, measured at the Gym Lab (10-20-30 m sprints, jump tests).')}</span>
						</li>
						<li>
							<strong>{tr('Préparation physique', 'Strength & conditioning')}</strong>
							<span>{tr('Musculation adaptée à ta discipline, prévention des blessures, gainage et mobilité.', 'Strength training adapted to your event, injury prevention, core and mobility.')}</span>
						</li>
						<li>
							<strong>{tr('Planification', 'Planning')}</strong>
							<span>{tr('Un plan construit autour de tes compétitions et de tes entraînements en club, suivi dans l’app.', 'A plan built around your competitions and club sessions, tracked in the app.')}</span>
						</li>
					</ul>
				</div>
			</section>
			</Reveal>

			<Reveal direction="right">
			<section className="rail page-section founder-section">
				<div className="founder-top">
					<div className="founder-image">
						<img loading="lazy" src="/images/titouan-williams.webp" alt={tr('Titouan Williams, coach d’athlétisme à Versoix', 'Titouan Williams, athletics coach in Versoix')} />
					</div>
					<div className="founder-body">
						<p className="eyebrow">{tr('ton coach', 'your coach')}</p>
						<h2>{tr('titouan williams.', 'titouan williams.')}</h2>
						<p>{tr(
							'Ancien athlète de niveau suisse élite sur 400 m et 400 m haies, diplômé en sciences du sport (UNIL) et entraîneur B Swiss Athletics. J’ai entraîné pendant dix ans à Versoix Athlétisme comme moniteur J+S, et je coache aujourd’hui des coureurs comme le marathonien suisse Jasper McDowell.',
							'Former Swiss elite-level athlete over 400 m and 400 m hurdles, Sport Science graduate (UNIL) and Swiss Athletics coach B. I coached for ten years at Versoix Athlétisme as a J+S instructor, and today I coach runners such as Swiss marathon runner Jasper McDowell.',
						)}</p>
						<CoachReferences />
					</div>
				</div>
			</section>
			</Reveal>

			<Reveal direction="left">
			<section className="rail page-section">
				<div className="section-heading">
					<p className="eyebrow">{tr('tarifs', 'prices')}</p>
					<h2>{tr('séances & testing.', 'sessions & testing.')}</h2>
					<p>{tr(
						'Coaching individuel dès CHF 99.– la séance en pack (séance d’1 h à CHF 129.–), et testing sportif au Gym Lab dès CHF 249.– avec rapport PDF.',
						'Individual coaching from CHF 99.– per session with a pack (1-hour session at CHF 129.–), and sports testing at the Gym Lab from CHF 249.– with a PDF report.',
					)}</p>
				</div>
				<div className="buttons">
					<a className="button primary" href="/coaching">{tr('Tarifs coaching', 'Coaching prices')}</a>
					<a className="button map-button" style={{ marginTop: 0, minHeight: 50 }} href="/gym-lab">{tr('Testing Gym Lab', 'Gym Lab testing')}</a>
				</div>
			</section>
			</Reveal>

			<Reveal direction="right">
			<section className="rail page-section">
				<div className="section-heading">
					<p className="eyebrow">{tr('zones desservies', 'areas served')}</p>
					<h2>{tr('versoix, genève et terre sainte.', 'versoix, geneva and terre sainte.')}</h2>
					<p>{AREAS.join(' · ')}</p>
				</div>
			</section>
			</Reveal>

			<Reveal direction="left">
			<section className="rail page-section">
				<div className="section-heading">
					<p className="eyebrow">FAQ</p>
					<h2>{tr('questions fréquentes.', 'frequently asked questions.')}</h2>
				</div>
				<div className="faq-list">
					{faq.map(item => (
						<details className="faq-item" key={item.q}>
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
						<p className="eyebrow"><span style={{ color: 'rgb(255, 255, 255)' }}>{tr('passez à l’action', 'take action')}</span></p>
						<h2>{tr('prêt à commencer ?', 'ready to start?')}</h2>
						<p>{tr(
							'Choisissez un créneau en ligne ou écrivez-moi sur WhatsApp, je réponds rapidement.',
							'Pick a slot online or message me on WhatsApp, I reply quickly.',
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
