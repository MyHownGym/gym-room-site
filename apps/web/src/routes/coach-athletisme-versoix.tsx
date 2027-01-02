import type { Route } from './+types/coach-athletisme-versoix';
import { seo } from '@/lib/page-meta';
import { useLang } from '@/lib/i18n';
import { Reveal } from '@/components/shared/reveal';
import { PageHero } from '@/components/shared/page-hero';
import { CoachingPricing } from '@/components/services/coaching-pricing';
import { CoachReferences } from '@/components/shared/coach-references';

const AREAS = ['Versoix', 'Genève', 'Genthod', 'Bellevue', 'Collex-Bossy', 'Mies', 'Coppet', 'Terre Sainte', 'Founex', 'Commugny', 'Tannay', 'Chavannes-de-Bogis', 'Céligny', 'Nyon'];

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
		q: 'Venez-vous de Terre Sainte, Coppet ou Nyon ?',
		a: 'Oui. Le studio Gym Room à Versoix est à quelques minutes de Mies et de Coppet et à environ 20 minutes de Nyon. C’est idéal en complément d’un club de Terre Sainte ou de La Côte.',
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
		q: 'Do you cover Terre Sainte, Coppet or Nyon?',
		a: 'Yes. The Gym Room studio in Versoix is a few minutes from Mies and Coppet and about 20 minutes from Nyon, ideal alongside a club in Terre Sainte or La Côte.',
	},
	{
		q: 'Can I measure my progress?',
		a: 'Yes, with the Gym Lab: timed 10, 20 and 30 m sprints, jump tests (Squat Jump, CMJ, Drop Jump) and strength tests, with a PDF report to track your progress.',
	},
];

export function meta({ matches, location }: Route.MetaArgs) {
	return seo({ matches, location }, {
		title: 'Coach athlétisme Versoix, Terre Sainte & Nyon — sprint, 400 m | Gym Room',
		description: 'Coaching d’athlétisme individuel à Versoix, pour Terre Sainte, Coppet, Nyon et Genève : sprint, 400 m, haies, vitesse, force et préparation physique, avec testing au Gym Lab. Par un ancien athlète élite suisse, entraîneur B Swiss Athletics.',
		image: 'https://www.gym-room.ch/images/sprint-titouan.webp',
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
	const pillars = [
		{
			image: '/images/sprint-titouan-carre.webp',
			tag: tr('course', 'running'),
			title: tr('technique de course', 'running technique'),
			text: tr('Posture, appuis, départs, passage de haies : les détails qui font gagner des dixièmes, travaillés en séance individuelle.', 'Posture, foot strike, starts, hurdle clearance: the details that win tenths, worked on one-to-one.'),
		},
		{
			image: '/images/gym-lab-plateformes.webp',
			tag: tr('mesuré au gym lab', 'measured at the gym lab'),
			title: tr('vitesse & puissance', 'speed & power'),
			text: tr('Sprints, pliométrie et force-vitesse, suivis avec des mesures précises : sprints 10-20-30 m, Squat Jump, CMJ, Drop Jump.', 'Sprints, plyometrics and force-velocity, tracked with precise measurements: 10-20-30 m sprints, Squat Jump, CMJ, Drop Jump.'),
		},
		{
			image: '/images/souleve-de-terre.webp',
			tag: tr('salle', 'gym'),
			title: tr('préparation physique', 'strength & conditioning'),
			text: tr('Musculation adaptée à ta discipline, prévention des blessures, gainage et mobilité, pour encaisser la charge d’entraînement.', 'Strength training adapted to your event, injury prevention, core and mobility, to handle your training load.'),
		},
		{
			image: '/images/app-ekklo.webp',
			tag: tr('suivi', 'follow-up'),
			title: tr('planification', 'planning'),
			text: tr('Un plan construit autour de tes compétitions et de tes entraînements en club, avec tes séances et ton suivi dans l’app.', 'A plan built around your competitions and club sessions, with your workouts and follow-up in the app.'),
		},
	];
	return (
		<main>
			<PageHero
				eyebrow={tr('athlétisme · versoix, terre sainte & genève', 'athletics · versoix, terre sainte & geneva')}
				title={tr('coach d’athlétisme à versoix.', 'athletics coach in versoix.')}
				intro={tr(
					'Sprint, 400 m, haies ou demi-fond : un coaching individuel pour progresser plus vite, en complément de ton club. Par un ancien athlète de niveau suisse élite, qui entraîne à Versoix depuis dix ans.',
					'Sprint, 400 m, hurdles or middle distance: individual coaching to progress faster, alongside your club. By a former Swiss elite-level athlete who has coached in Versoix for ten years.',
				)}
				image="/images/sprint-titouan.webp"
			/>

			<Reveal direction="left">
			<section className="rail page-section">
				<div className="section-heading">
					<p className="eyebrow">{tr('ce qu’on travaille', 'what we work on')}</p>
					<h2><span style={{ fontSize: '32px', lineHeight: 'normal' }}>{tr('tout ce qui te rend plus rapide.', 'everything that makes you faster.')}</span></h2>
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
				<div className="home-visit athletics-lab">
					<div>
						<h3>{tr('mesure ta progression au gym lab', 'measure your progress at the gym lab')}</h3>
						<p>{tr(
							'Sprints chronométrés, tests de saut et de force avec rapport PDF : idéal en début de saison pour fixer tes repères, puis pour vérifier que l’entraînement paie.',
							'Timed sprints, jump and strength tests with a PDF report: ideal at the start of the season to set your benchmarks, then to check that training pays off.',
						)}</p>
					</div>
					<a className="button primary" href="/gym-lab">{tr('Découvrir le testing', 'Discover testing')}</a>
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
						<h2>{tr('prêt à aller plus vite ?', 'ready to get faster?')}</h2>
						<p>{tr(
							'Réserve une séance en ligne ou écris-moi sur WhatsApp pour parler de tes objectifs de saison.',
							'Book a session online or message me on WhatsApp to talk about your season goals.',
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
