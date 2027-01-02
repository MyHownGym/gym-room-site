import type { Route } from './+types/preparation-physique';
import { seo } from '@/lib/page-meta';
import { useLang } from '@/lib/i18n';
import { Reveal } from '@/components/shared/reveal';
import { PageHero } from '@/components/shared/page-hero';
import { CoachingPricing } from '@/components/services/coaching-pricing';
import { CoachReferences } from '@/components/shared/coach-references';

const AREAS = ['Versoix', 'Genève', 'Genthod', 'Bellevue', 'Collex-Bossy', 'Pregny-Chambésy', 'Le Grand-Saconnex', 'Mies', 'Coppet', 'Terre Sainte', 'Nyon'];

const FAQ_FR = [
	{
		q: 'Qu’est-ce que la préparation physique ?',
		a: 'C’est l’entraînement qui développe les qualités physiques dont ton sport a besoin : force, vitesse, puissance, endurance, mobilité et prévention des blessures. Elle complète tes entraînements techniques, sans les remplacer.',
	},
	{
		q: 'Pour quels sports proposez-vous de la préparation physique ?',
		a: 'Athlétisme, course à pied, football, tennis, ski, sports de combat, sports collectifs ou d’endurance : le programme est construit autour des exigences de ton sport et de ton calendrier de compétition.',
	},
	{
		q: 'Intervenez-vous auprès des clubs et des équipes ?',
		a: 'Oui. J’ai notamment réalisé des tests pour l’US Terre Sainte (football) et j’ai été préparateur physique à l’École internationale de Genève. Je propose des testings d’équipe au Gym Lab et des séances de préparation physique pour groupes.',
	},
	{
		q: 'Comment mesurez-vous les progrès ?',
		a: 'Avec le Gym Lab : sprints chronométrés sur 10, 20 et 30 m, tests de saut (Squat Jump, CMJ, Drop Jump) et de force isométrique, avec un rapport PDF. On refait les tests pour vérifier que l’entraînement paie.',
	},
	{
		q: 'Les jeunes sportifs peuvent-ils venir ?',
		a: 'Oui. Pour les moins de 18 ans, le coaching se fait uniquement avec l’accord et la présence d’un parent.',
	},
];

const FAQ_EN = [
	{
		q: 'What is strength & conditioning?',
		a: 'It is the training that builds the physical qualities your sport needs: strength, speed, power, endurance, mobility and injury prevention. It complements your technical training rather than replacing it.',
	},
	{
		q: 'Which sports do you work with?',
		a: 'Athletics, running, football, tennis, skiing, combat sports, team or endurance sports: the programme is built around the demands of your sport and your competition calendar.',
	},
	{
		q: 'Do you work with clubs and teams?',
		a: 'Yes. I have run tests for US Terre Sainte (football) and worked as strength & conditioning coach at the International School of Geneva. I offer team testing at the Gym Lab and group conditioning sessions.',
	},
	{
		q: 'How do you measure progress?',
		a: 'With the Gym Lab: timed 10, 20 and 30 m sprints, jump tests (Squat Jump, CMJ, Drop Jump) and isometric strength tests, with a PDF report. We retest to check that training pays off.',
	},
	{
		q: 'Can young athletes come?',
		a: 'Yes. For under-18s, coaching only takes place with a parent’s consent and presence.',
	},
];

export function meta({ matches, location }: Route.MetaArgs) {
	return seo({ matches, location }, {
		title: 'Préparation physique à Versoix & Genève — athlètes, clubs, testing | Gym Room',
		description: 'Préparateur physique à Versoix, près de Genève : force, vitesse, puissance et prévention des blessures pour sportifs, athlètes et clubs, avec testing au Gym Lab. Par un diplômé en sciences du sport (UNIL), entraîneur B Swiss Athletics.',
		image: 'https://www.gym-room.ch/images/souleve-de-terre.webp',
		jsonLd: [
			{
				'@context': 'https://schema.org',
				'@type': 'Service',
				name: 'Préparation physique à Versoix',
				serviceType: 'Préparation physique',
				provider: { '@id': 'https://www.gym-room.ch/#gym-room' },
				areaServed: AREAS.map(name => ({ '@type': 'City', name })),
				offers: { '@type': 'Offer', price: '99', priceCurrency: 'CHF', description: 'Séance de préparation physique d’1 h, dès CHF 99.– en pack' },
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

export default function PreparationPhysiquePage() {
	const { lang, tr } = useLang();
	const faq = lang === 'en' ? FAQ_EN : FAQ_FR;
	const pillars = [
		{
			image: '/images/souleve-de-terre.webp',
			tag: tr('salle', 'gym'),
			title: tr('force & puissance', 'strength & power'),
			text: tr('Musculation orientée performance : force maximale, force-vitesse et pliométrie, adaptées aux gestes de ton sport.', 'Performance-oriented strength training: maximal strength, force-velocity and plyometrics, adapted to the movements of your sport.'),
		},
		{
			image: '/images/sprint-titouan-carre.webp',
			tag: tr('terrain', 'field'),
			title: tr('vitesse & appuis', 'speed & agility'),
			text: tr('Accélérations, changements de direction, technique de course : ce qui fait la différence sur le terrain comme sur la piste.', 'Acceleration, changes of direction, running technique: what makes the difference on the pitch and on the track.'),
		},
		{
			image: '/images/halteres-rack.webp',
			tag: tr('prévention', 'prevention'),
			title: tr('blessures & retour au jeu', 'injuries & return to play'),
			text: tr('Renforcement ciblé, gainage et mobilité pour encaisser la charge d’entraînement, et reprise progressive après une blessure.', 'Targeted strengthening, core and mobility to handle training load, and a progressive return after injury.'),
		},
		{
			image: '/images/gym-lab-plateformes.webp',
			tag: tr('mesuré au gym lab', 'measured at the gym lab'),
			title: tr('tests & suivi', 'testing & tracking'),
			text: tr('Sprints 10-20-30 m, sauts, force isométrique et asymétries : des repères chiffrés pour planifier ta saison et suivre tes progrès.', '10-20-30 m sprints, jumps, isometric strength and asymmetries: hard numbers to plan your season and track progress.'),
		},
	];
	return (
		<main>
			<PageHero
				eyebrow={tr('préparation physique · versoix & genève', 'strength & conditioning · versoix & geneva')}
				title={tr('préparation physique à versoix.', 'strength & conditioning in versoix.')}
				intro={tr(
					'Plus fort, plus rapide, moins blessé : une préparation physique sur mesure pour sportifs, athlètes et clubs, en complément de tes entraînements. Par un préparateur physique diplômé en sciences du sport, à Versoix près de Genève.',
					'Stronger, faster, fewer injuries: tailored strength & conditioning for athletes, sportspeople and clubs, alongside your training. By a sport science graduate coach in Versoix, near Geneva.',
				)}
				image="/images/souleve-de-terre.webp"
			/>

			<Reveal direction="left">
			<section className="rail page-section">
				<div className="section-heading">
					<p className="eyebrow">{tr('ce qu’on travaille', 'what we work on')}</p>
					<h2><span style={{ fontSize: '32px', lineHeight: 'normal' }}>{tr('le physique au service de ton sport.', 'your body, built for your sport.')}</span></h2>
					<p>{tr(
						'Séances d’une heure au studio Gym Room à Versoix, en individuel ou en duo. Pour les clubs et les équipes, testings et séances de groupe sur demande.',
						'One-hour sessions at the Gym Room studio in Versoix, one-to-one or as a duo. For clubs and teams, testing and group sessions on request.',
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
						<img loading="lazy" src="/images/titouan-williams.webp" alt={tr('Titouan Williams, préparateur physique à Versoix', 'Titouan Williams, strength & conditioning coach in Versoix')} />
					</div>
					<div className="founder-body">
						<p className="eyebrow">{tr('ton coach', 'your coach')}</p>
						<h2>{tr('titouan williams.', 'titouan williams.')}</h2>
						<p>{tr(
							'Diplômé en sciences du sport (UNIL), entraîneur B Swiss Athletics et ancien athlète de niveau suisse élite sur 400 m haies. J’ai été préparateur physique à l’École internationale de Genève, j’ai réalisé des tests pour l’US Terre Sainte (football) et je coache aujourd’hui des sportifs comme le marathonien suisse Jasper McDowell.',
							'Sport Science graduate (UNIL), Swiss Athletics coach B and former Swiss elite-level 400 m hurdler. I was strength & conditioning coach at the International School of Geneva, ran tests for US Terre Sainte (football), and today I coach athletes such as Swiss marathon runner Jasper McDowell.',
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
						<h3>{tr('un club ou une équipe ? testez-vous au gym lab', 'a club or team? get tested at the gym lab')}</h3>
						<p>{tr(
							'Sprints chronométrés, tests de saut et de force avec rapport PDF, pour un athlète ou toute une équipe : idéal en début de saison pour fixer les repères, puis pour vérifier que la préparation paie.',
							'Timed sprints, jump and strength tests with a PDF report, for one athlete or a whole team: ideal at the start of the season to set benchmarks, then to check that the preparation pays off.',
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
						<h2>{tr('prêt à passer un cap ?', 'ready to level up?')}</h2>
						<p>{tr(
							'Réserve une séance en ligne, ou écris-moi sur WhatsApp pour parler de tes objectifs ou d’un projet pour ton club.',
							'Book a session online, or message me on WhatsApp to talk about your goals or a project for your club.',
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
