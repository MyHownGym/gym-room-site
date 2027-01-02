import type { Route } from './+types/coach-sportif-geneve';
import { seo } from '@/lib/page-meta';
import { useLang } from '@/lib/i18n';
import { Reveal } from '@/components/shared/reveal';
import { CoachReferences } from '@/components/shared/coach-references';

const AREAS = ['Genève', 'Pregny-Chambésy', 'Le Grand-Saconnex', 'Bellevue', 'Genthod', 'Collex-Bossy', 'Versoix', 'Mies', 'Coppet'];

const FAQ_FR = [
	{
		q: 'Où se déroulent les séances de coaching à Genève ?',
		a: 'Au studio privé Gym Room à Versoix, à environ 15 minutes du centre de Genève, à domicile dans la région genevoise sur demande, ou à distance avec un programme suivi dans l’app.',
	},
	{
		q: 'Combien coûte un coach sportif privé ?',
		a: 'Une séance d’1 h coûte CHF 129.–, et dès CHF 99.– la séance en pack de 20. Des abonnements mensuels sont aussi disponibles, ainsi que le duo coaching dès CHF 129.– la séance pour deux.',
	},
	{
		q: 'Le coach peut-il venir à domicile à Genève ?',
		a: 'Oui, sur demande. Écris-moi sur WhatsApp avec ton adresse et tes disponibilités pour en parler.',
	},
	{
		q: 'Faut-il déjà être sportif pour commencer ?',
		a: 'Non. Les séances sont adaptées à ton niveau, du débutant complet à l’athlète de haut niveau, et à tes éventuelles blessures ou limitations.',
	},
];

const FAQ_EN = [
	{
		q: 'Where do the coaching sessions in Geneva take place?',
		a: 'At the Gym Room private studio in Versoix, about 15 minutes from central Geneva, at your home in the Geneva area on request, or remotely with a programme tracked in the app.',
	},
	{
		q: 'How much does a private personal trainer cost?',
		a: 'A 1-hour session costs CHF 129.–, and from CHF 99.– per session with a 20-session pack. Monthly memberships are also available, as well as duo coaching from CHF 129.– per session for two.',
	},
	{
		q: 'Can the coach come to my home in Geneva?',
		a: 'Yes, on request. Message me on WhatsApp with your address and availability to discuss it.',
	},
	{
		q: 'Do I need to be fit already to start?',
		a: 'No. Sessions are adapted to your level, from complete beginner to high-level athlete, and to any injuries or limitations.',
	},
];

export function meta({ matches, location }: Route.MetaArgs) {
	return seo({ matches, location }, {
		title: 'Coach sportif à Genève — coaching privé & à domicile | Gym Room',
		description: 'Coach sportif privé pour Genève et la rive droite : studio privé à Versoix, coaching à domicile sur demande et programme en ligne. Coach diplômé, ancien athlète élite.',
		image: 'https://www.gym-room.ch/images/titouan-williams.webp',
		jsonLd: [
			{
				'@context': 'https://schema.org',
				'@type': 'Service',
				name: 'Coach sportif privé à Genève',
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

export default function CoachGenevePage() {
	const { lang, tr } = useLang();
	const faq = lang === 'en' ? FAQ_EN : FAQ_FR;
	return (
		<main>
			<section className="rail page-hero-text">
				<p className="eyebrow">{tr('genève & rive droite', 'geneva & right bank')}</p>
				<h1>{tr('coach sportif à genève.', 'personal trainer in geneva.')}</h1>
				<p className="page-hero-intro">{tr(
					'Un coaching privé, d’une heure, rien que pour toi : au studio Gym Room à Versoix, à 15 minutes du centre de Genève, à domicile si besoin, ou à distance avec l’app.',
					'Private one-hour coaching, just for you: at the Gym Room studio in Versoix, 15 minutes from central Geneva, at your home if needed, or remotely with the app.',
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
							<span>{tr('Un studio privé et équipé, sans foule ni attente. En voiture ou en train (gare de Versoix), à environ 15 minutes du centre de Genève.', 'A private, fully equipped studio with no crowds or waiting. By car or train (Versoix station), about 15 minutes from central Geneva.')}</span>
						</li>
						<li>
							<strong>{tr('À domicile', 'At your home')}</strong>
							<span>{tr('Tu préfères t’entraîner chez toi, à Genève ou dans les communes voisines ? Je me déplace sur demande.', 'Prefer to train at home, in Geneva or nearby? I come to you on request.')}</span>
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
						<img loading="lazy" src="/images/titouan-williams.webp" alt={tr('Titouan Williams, coach sportif à Genève et Versoix', 'Titouan Williams, personal trainer in Geneva and Versoix')} />
					</div>
					<div className="founder-body">
						<p className="eyebrow">{tr('ton coach', 'your coach')}</p>
						<h2>{tr('titouan williams.', 'titouan williams.')}</h2>
						<p>{tr(
							'Ancien athlète de niveau suisse élite sur 400 m et 400 m haies, diplômé en sciences du sport (UNIL) et entraîneur B Swiss Athletics. Depuis dix ans, j’entraîne à Genève et dans la région des sportifs de tous niveaux : remise en forme, perte de poids, force, préparation physique ou retour de blessure.',
							'Former Swiss elite-level athlete over 400 m and 400 m hurdles, Sport Science graduate (UNIL) and Swiss Athletics coach B. For ten years I have coached people of every level in Geneva and the region: getting fit, weight loss, strength, athletic preparation or return from injury.',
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
					<h2>{tr('genève et environs.', 'geneva and surroundings.')}</h2>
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
