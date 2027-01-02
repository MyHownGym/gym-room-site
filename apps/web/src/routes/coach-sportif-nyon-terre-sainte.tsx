import type { Route } from './+types/coach-sportif-nyon-terre-sainte';
import { seo } from '@/lib/page-meta';
import { useLang } from '@/lib/i18n';
import { Reveal } from '@/components/shared/reveal';
import { CoachReferences } from '@/components/shared/coach-references';

const AREAS = ['Coppet', 'Founex', 'Commugny', 'Tannay', 'Chavannes-des-Bois', 'Chavannes-de-Bogis', 'Mies', 'Bogis-Bossey', 'Crans', 'Céligny', 'Nyon', 'Prangins', 'Gland', 'Versoix'];

const FAQ_FR = [
	{
		q: 'Où se déroulent les séances pour Terre Sainte et Nyon ?',
		a: 'Au studio privé Gym Room à Versoix, juste à côté de Mies et de Coppet et à environ 20 minutes de Nyon, à domicile en Terre Sainte et sur La Côte sur demande, ou à distance avec un programme suivi dans l’app.',
	},
	{
		q: 'Combien coûte un coach sportif privé ?',
		a: 'Une séance d’1 h coûte CHF 129.–, et dès CHF 99.– la séance en pack de 20. Des abonnements mensuels sont aussi disponibles, ainsi que le duo coaching dès CHF 129.– la séance pour deux.',
	},
	{
		q: 'Le coach peut-il venir à domicile à Coppet, en Terre Sainte ou à Nyon ?',
		a: 'Oui, sur demande. Écris-moi sur WhatsApp avec ton adresse et tes disponibilités pour en parler.',
	},
	{
		q: 'Faut-il déjà être sportif pour commencer ?',
		a: 'Non. Les séances sont adaptées à ton niveau, du débutant complet à l’athlète de haut niveau, et à tes éventuelles blessures ou limitations.',
	},
	{
		q: 'Proposez-vous de l’athlétisme pour Terre Sainte ?',
		a: 'Oui : sprint, 400 m, haies et préparation physique, en individuel, par un ancien athlète élite suisse et entraîneur B Swiss Athletics. Plus d’infos sur la page Athlétisme.',
	},
];

const FAQ_EN = [
	{
		q: 'Where do sessions take place for Terre Sainte and Nyon?',
		a: 'At the Gym Room private studio in Versoix, right next to Mies and Coppet and about 20 minutes from Nyon, at your home in Terre Sainte and La Côte on request, or remotely with a programme tracked in the app.',
	},
	{
		q: 'How much does a private personal trainer cost?',
		a: 'A 1-hour session costs CHF 129.–, and from CHF 99.– per session with a 20-session pack. Monthly memberships are also available, as well as duo coaching from CHF 129.– per session for two.',
	},
	{
		q: 'Can the coach come to my home in Coppet, Terre Sainte or Nyon?',
		a: 'Yes, on request. Message me on WhatsApp with your address and availability to discuss it.',
	},
	{
		q: 'Do I need to be fit already to start?',
		a: 'No. Sessions are adapted to your level, from complete beginner to high-level athlete, and to any injuries or limitations.',
	},
	{
		q: 'Do you offer athletics coaching for Terre Sainte?',
		a: 'Yes: sprint, 400 m, hurdles and strength & conditioning, one-to-one, by a former Swiss elite athlete and Swiss Athletics coach B. More on the Athletics page.',
	},
];

export function meta({ matches, location }: Route.MetaArgs) {
	return seo({ matches, location }, {
		title: 'Coach sportif Terre Sainte, Coppet & Nyon — remise en forme, coaching privé | Gym Room',
		description: 'Coach sportif privé pour Terre Sainte, Coppet, Nyon et La Côte : remise en forme, perte de poids, préparation physique. Studio privé à Versoix, à domicile sur demande ou programme en ligne.',
		image: 'https://www.gym-room.ch/images/titouan-williams.webp',
		jsonLd: [
			{
				'@context': 'https://schema.org',
				'@type': 'Service',
				name: 'Coach sportif privé en Terre Sainte et à Nyon',
				serviceType: 'Coaching sportif privé',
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

export default function CoachNyonTerreSaintePage() {
	const { lang, tr } = useLang();
	const faq = lang === 'en' ? FAQ_EN : FAQ_FR;
	return (
		<main>
			<section className="rail page-hero-text">
				<p className="eyebrow">{tr('terre sainte · coppet · nyon · la côte', 'terre sainte · coppet · nyon · la côte')}</p>
				<h1>{tr('coach sportif en terre sainte et à nyon.', 'personal trainer in terre sainte and nyon.')}</h1>
				<p className="page-hero-intro">{tr(
					'Nouvelle année, nouvelles résolutions ? Un coaching privé d’une heure, rien que pour toi, pour te remettre en forme : au studio Gym Room à Versoix, juste à côté de Coppet, à domicile en Terre Sainte et sur La Côte, ou à distance avec l’app.',
					'New year, new resolutions? Private one-hour coaching, just for you, to get back in shape: at the Gym Room studio in Versoix, right next to Coppet, at your home in Terre Sainte and La Côte, or remotely with the app.',
				)}</p>
				<div className="buttons" style={{ marginTop: 28 }}>
					<a className="button primary" href="https://gym-room.setmore.com/" target="_blank" rel="noreferrer">{tr('Réserver une séance', 'Book a session')}</a>
					<a className="button map-button" style={{ marginTop: 0, minHeight: 50 }} href="https://wa.me/41767124806" target="_blank" rel="noreferrer">WhatsApp</a>
				</div>
			</section>

			<Reveal direction="left">
			<section className="rail page-section">
				<div className="section-heading">
					<p className="eyebrow">{tr('où et comment', 'where and how')}</p>
					<h2>{tr('là où ça t’arrange.', 'wherever suits you.')}</h2>
				</div>
				<div className="coach-references">
					<ul>
						<li>
							<strong>{tr('Au studio, à Versoix', 'At the studio, in Versoix')}</strong>
							<span>{tr('Un studio privé et équipé, sans foule ni attente, à la frontière de Terre Sainte : à quelques minutes de Mies et Coppet, environ 20 minutes de Nyon en voiture ou en train.', 'A private, fully equipped studio with no crowds or waiting, on the edge of Terre Sainte: a few minutes from Mies and Coppet, about 20 minutes from Nyon by car or train.')}</span>
						</li>
						<li>
							<strong>{tr('À domicile', 'At your home')}</strong>
							<span>{tr('Tu préfères t’entraîner chez toi, à Coppet, Founex, Commugny, Nyon ou ailleurs sur La Côte ? Je me déplace sur demande.', 'Prefer to train at home, in Coppet, Founex, Commugny, Nyon or elsewhere on La Côte? I come to you on request.')}</span>
						</li>
						<li>
							<strong>{tr('À distance', 'Remotely')}</strong>
							<span>{tr('Un programme personnalisé dans l’app Ekklo, avec vidéos, charges et suivi par ton coach.', 'A personalised programme in the Ekklo app, with videos, loads and follow-up by your coach.')}</span>
						</li>
						<li>
							<strong>{tr('En duo', 'As a duo')}</strong>
							<span>{tr('Avec ton ou ta partenaire, un·e ami·e ou un·e collègue : plus motivant, et dès CHF 129.– la séance pour deux.', 'With your partner, a friend or a colleague: more motivating, from CHF 129.– per session for two.')}</span>
						</li>
					</ul>
				</div>
			</section>
			</Reveal>

			<Reveal direction="right">
			<section className="rail page-section founder-section">
				<div className="founder-top">
					<div className="founder-image">
						<img loading="lazy" src="/images/titouan-williams.webp" alt={tr('Titouan Williams, coach sportif pour Terre Sainte et Nyon', 'Titouan Williams, personal trainer for Terre Sainte and Nyon')} />
					</div>
					<div className="founder-body">
						<p className="eyebrow">{tr('ton coach', 'your coach')}</p>
						<h2>{tr('titouan williams.', 'titouan williams.')}</h2>
						<p>{tr(
							'Ancien athlète de niveau suisse élite sur 400 m et 400 m haies, diplômé en sciences du sport (UNIL) et entraîneur B Swiss Athletics. Depuis dix ans, j’entraîne dans la région, de Versoix à Terre Sainte, des sportifs de tous niveaux — et j’ai notamment réalisé des tests pour l’US Terre Sainte : remise en forme, perte de poids, force, préparation physique ou retour de blessure.',
							'Former Swiss elite-level athlete over 400 m and 400 m hurdles, Sport Science graduate (UNIL) and Swiss Athletics coach B. For ten years I have coached people of every level across the region, from Versoix to Terre Sainte — including tests for US Terre Sainte: getting fit, weight loss, strength, athletic preparation or return from injury.',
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
					<h2>{tr('dès chf 99.– la séance.', 'from chf 99.– per session.')}</h2>
					<p>{tr(
						'Séance d’1 h à CHF 129.–, packs de 5, 10 ou 20 séances (CHF 119.–, 109.– ou 99.– la séance), abonnements mensuels et duo coaching. Tous les détails sur la page Coaching.',
						'1-hour session at CHF 129.–, packs of 5, 10 or 20 sessions (CHF 119.–, 109.– or 99.– per session), monthly memberships and duo coaching. Full details on the Coaching page.',
					)}</p>
				</div>
				<div className="buttons">
					<a className="button primary" href="/coaching">{tr('Voir les tarifs', 'See prices')}</a>
				</div>
			</section>
			</Reveal>

			<Reveal direction="right">
			<section className="rail page-section">
				<div className="section-heading">
					<p className="eyebrow">{tr('zones desservies', 'areas served')}</p>
					<h2>{tr('terre sainte et la côte.', 'terre sainte and la côte.')}</h2>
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
						<p className="eyebrow"><span style={{ color: 'rgb(255, 255, 255)' }}>{tr('passez à l’action', 'take action')}</span></p>
						<h2>{tr('cette année, tu t’y mets ?', 'this year, are you in?')}</h2>
						<p>{tr(
							'Réserve ta première séance en ligne ou écris-moi sur WhatsApp : on fixe ensemble un objectif réaliste pour l’année.',
							'Book your first session online or message me on WhatsApp: together we set a realistic goal for the year.',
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
