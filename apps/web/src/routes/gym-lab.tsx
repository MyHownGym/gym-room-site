import { useEffect } from 'react';
import type { Route } from './+types/gym-lab';
import { seo } from '@/lib/page-meta';
import { useLang } from '@/lib/i18n';
import { PageHero } from '@/components/shared/page-hero';
import { PricingCards, type PricingTier } from '@/components/shared/pricing-cards';
import { Reveal } from '@/components/shared/reveal';

const LAB_FAQ_FR = [
	{ q: 'Qu’est-ce qu’un testing sportif ?', a: 'Un testing sportif mesure objectivement tes qualités physiques : vitesse, force, puissance, détente et asymétries entre les côtés. Les résultats servent à orienter ton entraînement et à suivre ta progression.' },
	{ q: 'À qui s’adresse le testing du Gym Lab ?', a: 'Aux athlètes (sprint, demi-fond, sauts), aux footballeurs et sportifs de sports collectifs, aux coureurs, mais aussi aux personnes en reprise ou en retour de blessure qui veulent des repères chiffrés.' },
	{ q: 'Que reçoit-on après un test ?', a: 'Tu reçois un rapport PDF détaillé avec tes résultats et des recommandations d’entraînement personnalisées. Le nombre de mesures dépend du pack choisi (3, 6 ou 9).' },
	{ q: 'Proposez-vous des tests pour les clubs et les équipes ?', a: 'Oui. Gym Room a déjà réalisé des tests physiques pour l’USTS, le club de football de Terre Sainte. Contacte-moi pour organiser une session de testing pour ton équipe.' },
];

const LAB_FAQ_EN = [
	{ q: 'What is sports testing?', a: 'Sports testing objectively measures your physical qualities: speed, strength, power, jump and left-right asymmetries. The results guide your training and track your progress.' },
	{ q: 'Who is Gym Lab testing for?', a: 'Athletes (sprint, middle distance, jumps), footballers and team-sport players, runners, and people returning from a break or an injury who want measurable benchmarks.' },
	{ q: 'What do I get after a test?', a: 'You receive a detailed PDF report with your results and personalised training recommendations. The number of measurements depends on the pack (3, 6 or 9).' },
	{ q: 'Do you test clubs and teams?', a: 'Yes. Gym Room has already run physical tests for USTS, the Terre Sainte football club. Contact me to organise a testing session for your team.' },
];

export function meta({ matches, location }: Route.MetaArgs) {
	return seo({ matches, location }, {
		title: 'Testing sportif à Versoix & Genève — force, vitesse, saut | Gym Lab',
		description: 'Testing sportif de précision à Versoix, près de Genève : tests de force, de vitesse, de saut et d’asymétries (k-power, k-deltas, k-pull) avec rapport PDF. Pour athlètes, footballeurs, coureurs et sportifs de tous niveaux.',
		image: 'https://www.gym-room.ch/images/home-gymlab.jpg',
		jsonLd: [
			{
				'@context': 'https://schema.org',
				'@type': 'Service',
				name: 'Testing sportif — Gym Lab',
				serviceType: 'Testing sportif et évaluation de la performance',
				provider: { '@id': 'https://www.gym-room.ch/#gym-room' },
				areaServed: ['Versoix', 'Genève', 'Terre Sainte', 'Coppet', 'Nyon'].map(name => ({ '@type': 'Place', name })),
				offers: { '@type': 'Offer', price: '249', priceCurrency: 'CHF', description: 'k-pack 1d, dès CHF 249.–' },
			},
			{
				'@context': 'https://schema.org',
				'@type': 'FAQPage',
				mainEntity: LAB_FAQ_FR.map(item => ({ '@type': 'Question', name: item.q, acceptedAnswer: { '@type': 'Answer', text: item.a } })),
			},
		],
	});
}

export default function GymLabPage() {
	const { lang, tr } = useLang();
	const labFaq = lang === 'en' ? LAB_FAQ_EN : LAB_FAQ_FR;
	const devices = [
		{
			image: '/images/gym-lab-sprint.webp',
			tag: tr('capteur de vitesse', 'speed sensor'),
			title: 'k-power',
			text: tr(
				'Mesure la vitesse moyenne et maximale en musculation ou sur des sprints de 10, 20 et 30 mètres. Idéal pour suivre la progression en force-vitesse.',
				'Measures average and maximal velocity in strength training or over 10, 20 and 30-metre sprints. Ideal for tracking force-velocity progression.',
			),
		},
		{
			image: '/images/gym-lab-plateformes.webp',
			tag: tr('plateforme de force', 'force plate'),
			title: 'k-deltas',
			text: tr(
				'Mesure la hauteur de saut, le temps de vol, le temps de contact au sol et la force appliquée. Tests : Squat Jump, Countermovement Jump, Abalakov, Drop Jump.',
				'Measures jump height, flight time, ground contact time and applied force. Tests: Squat Jump, Countermovement Jump, Abalakov, Drop Jump.',
			),
		},
		{
			image: '/images/gym-lab-capteur.webp',
			tag: tr('dynamomètre de traction', 'pull dynamometer'),
			title: 'k-pull',
			text: tr(
				'Mesure la force isométrique à un angle défini. Permet d’identifier les asymétries et de cibler les faiblesses musculaires.',
				'Measures isometric strength at a defined angle. Helps identify asymmetries and target muscular weaknesses.',
			),
		},
	];
	const tiers: PricingTier[] = [
		{
			name: 'k-pack 1d',
			price: '249',
			unit: 'CHF',
			features: [tr('1 appareil au choix', '1 device of choice'), tr('3 mesures', '3 measurements'), tr('Rapport PDF détaillé', 'Detailed PDF report')],
		},
		{
			name: 'k-pack 2d',
			price: '349',
			unit: 'CHF',
			badge: tr('Le plus choisi', 'Most chosen'),
			features: [tr('2 appareils au choix', '2 devices of choice'), tr('6 mesures', '6 measurements'), tr('Rapport PDF détaillé', 'Detailed PDF report')],
		},
		{
			name: 'k-pack 3d',
			price: '449',
			unit: 'CHF',
			features: [tr('3 appareils', '3 devices'), tr('9 mesures', '9 measurements'), tr('Rapport PDF détaillé', 'Detailed PDF report')],
		},
	];

	useEffect(() => {
		document.body.classList.add('page-gym-lab');
		return () => document.body.classList.remove('page-gym-lab');
	}, []);

	return (
		<main className="theme-orange">
			<PageHero
				eyebrow="gym lab"
				title={tr('testing sportif à versoix.', 'sports testing in versoix.')}
				intro={tr(
					'La cellule testing de Gym Room, près de Genève : trois appareils de mesure de précision pour tester ta force, ta vitesse et ton explosivité. Pour athlètes, footballeurs, coureurs et sportifs de tous niveaux. Les chiffres ne mentent pas.',
					'The Gym Room testing cell, near Geneva: three precision measurement devices to test your strength, speed and explosiveness. For athletes, footballers, runners and athletes of every level. Numbers do not lie.',
				)}
				image="/images/gym-lab-capteur.webp"
			/>
			<Reveal direction="up">
			<div className="lab-motto-box"><span className="lab-motto-text">test · train · repeat</span></div>
			</Reveal>
			<Reveal direction="left">
			<section className="rail page-section">
				<div className="section-heading">
					<p className="eyebrow">{tr('appareils', 'devices')}</p>
					<h2><span style={{ fontSize: '32px', lineHeight: 'normal' }}>{tr('Trois outils de mesure, zéro approximation.', 'Three measurement tools, zero approximation.')}</span></h2>
					<p>{tr(
						'Chaque appareil cible un aspect précis de la performance. Les données récoltées permettent d’orienter l’entraînement avec précision.',
						'Each device targets a precise aspect of performance. The collected data helps steer training with accuracy.',
					)}</p>
				</div>
				<div className="device-list">
					{devices.map(d => (
						<article className="device-row" key={d.title} tabIndex={0}>
							<img loading="lazy" src={d.image} alt="" />
							<div className="device-body">
								<h3>{d.title}</h3>
								<p><span>{d.tag}</span>{d.text}</p>
							</div>
						</article>
					))}
				</div>
			</section>
			</Reveal>
			<Reveal direction="right">
			<section className="rail page-section">
				<div className="section-heading">
					<p className="eyebrow">{tr('packs', 'packs')}</p>
					<h2><span style={{ fontSize: '32px', lineHeight: 'normal' }}>{tr('Choisis ton pack testing.', 'Choose your testing pack.')}</span></h2>
					<p>{tr(
						'Chaque pack inclut un rapport PDF détaillé avec tes résultats et des recommandations personnalisées.',
						'Each pack includes a detailed PDF report with your results and personalised recommendations.',
					)}</p>
				</div>
				<PricingCards tiers={tiers} />
			</section>
			</Reveal>
			<Reveal direction="left">
			<section className="rail page-section">
				<div className="section-heading">
					<p className="eyebrow">FAQ</p>
					<h2><span style={{ fontSize: '32px', lineHeight: 'normal' }}>{tr('Le testing sportif en questions.', 'Sports testing, answered.')}</span></h2>
				</div>
				<div className="faq-list">
					{labFaq.map(item => (
						<details className="faq-item" name="faq" key={item.q}>
							<summary className="faq-summary"><span>{item.q}</span></summary>
							<p>{item.a}</p>
						</details>
					))}
				</div>
			</section>
			</Reveal>
		</main>
	);
}
