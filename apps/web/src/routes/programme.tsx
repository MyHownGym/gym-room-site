import type { Route } from './+types/programme';
import { seo } from '@/lib/page-meta';
import { useLang } from '@/lib/i18n';
import { Reveal } from '@/components/shared/reveal';
import { PageHero } from '@/components/shared/page-hero';
import { StoresDialog, useGetTheApp } from '@/components/get-the-app';
import { CoachReferences } from '@/components/shared/coach-references';

const AREAS = ['Versoix', 'Genève', 'Genthod', 'Bellevue', 'Collex-Bossy', 'Mies', 'Coppet', 'Terre Sainte', 'Nyon'];

const FAQ_FR = [
	{ q: 'Comment se passe le démarrage ?', a: 'Tu remplis un questionnaire sur tes objectifs, ton niveau, ton matériel et tes disponibilités. Je construis ensuite ton programme et tu le reçois dans l’app Ekklo.' },
	{ q: 'Faut-il une salle de sport ?', a: 'Non. Le programme s’adapte à ton matériel : à la maison, au studio Gym Room ou dans n’importe quelle autre salle.' },
	{ q: 'Combien ça coûte ?', a: 'À partir de CHF 49.90 par mois avec 1 jour d’entraînement inclus, puis CHF 10 par jour supplémentaire.' },
	{ q: 'Le programme évolue-t-il ?', a: 'Oui. Tu notes tes séances dans l’app, je vois ce que tu as réellement fait et j’ajuste les exercices et les charges au fil des semaines.' },
];

const FAQ_EN = [
	{ q: 'How does it start?', a: 'You fill in a questionnaire about your goals, level, equipment and availability. I then build your programme and you receive it in the Ekklo app.' },
	{ q: 'Do I need a gym?', a: 'No. The programme adapts to your equipment: at home, at the Gym Room studio or in any other gym.' },
	{ q: 'How much does it cost?', a: 'From CHF 49.90 per month with 1 training day included, then CHF 10 per extra day.' },
	{ q: 'Does the programme evolve?', a: 'Yes. You log your sessions in the app, I see what you actually did and adjust exercises and loads over the weeks.' },
];

export function meta({ matches, location }: Route.MetaArgs) {
	return seo({ matches, location }, {
		title: 'Programme d’entraînement personnalisé en ligne — coaching à distance | Gym Room',
		description: 'Programme d’entraînement 100 % personnalisé, créé par un coach diplômé et livré dans l’app Ekklo : vidéos, charges, suivi et ajustements. À la maison ou en salle, dès CHF 49.90 par mois.',
		image: 'https://www.gym-room.ch/images/app-ekklo.webp',
		jsonLd: [
			{
				'@context': 'https://schema.org',
				'@type': 'Service',
				name: 'Programme d’entraînement personnalisé',
				serviceType: 'Coaching en ligne',
				provider: { '@id': 'https://www.gym-room.ch/#gym-room' },
				areaServed: AREAS.map(name => ({ '@type': 'City', name })),
				offers: { '@type': 'Offer', price: '49.90', priceCurrency: 'CHF', description: 'Programme personnalisé, dès CHF 49.90 par mois' },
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

export default function ProgrammePage() {
	const { lang, tr } = useLang();
	const app = useGetTheApp();
	const includes = [
		tr('Photos et vidéos de chaque exercice', 'Photos and videos of each exercise'),
		tr('Temps de repos et charges détaillés', 'Detailed rest times and loads'),
		tr('Suivi des exercices effectués directement dans l’app', 'Track completed exercises directly in the app'),
		tr('Données transmises au coach pour ajustements', 'Data sent to the coach for adjustments'),
		tr('Compatible iOS et Android', 'iOS and Android compatible'),
		tr('Adaptable maison, Gym Room ou autre salle', 'Adaptable at home, Gym Room or another gym'),
	];
	const faq = lang === 'en' ? FAQ_EN : FAQ_FR;
	const pillars = [
		{
			image: '/images/halteres.webp',
			tag: tr('étape 1', 'step 1'),
			title: tr('le questionnaire', 'the questionnaire'),
			text: tr('Tes objectifs, ton niveau, ton matériel, tes jours disponibles et tes éventuelles blessures : tout part de là.', 'Your goals, level, equipment, available days and any injuries: everything starts there.'),
		},
		{
			image: '/images/studio-hex.webp',
			tag: tr('étape 2', 'step 2'),
			title: tr('ton programme sur mesure', 'your tailored programme'),
			text: tr('Je construis tes séances semaine par semaine, adaptées à ton emploi du temps et à l’endroit où tu t’entraînes.', 'I build your sessions week by week, adapted to your schedule and where you train.'),
		},
		{
			image: '/images/app-ekklo.webp',
			tag: tr('étape 3', 'step 3'),
			title: tr('tout dans l’app', 'everything in the app'),
			text: tr('Vidéos, séries, répétitions, charges et temps de repos : tu suis ta séance sur ton téléphone et tu notes ce que tu fais.', 'Videos, sets, reps, loads and rest times: you follow your session on your phone and log what you do.'),
		},
		{
			image: '/images/rack-logo.webp',
			tag: tr('étape 4', 'step 4'),
			title: tr('ajustements par le coach', 'coach adjustments'),
			text: tr('Je vois tes séances réalisées et j’ajuste le programme pour que tu continues de progresser.', 'I see your completed sessions and adjust the programme so you keep progressing.'),
		},
	];
	return (
		<main>
			<PageHero
				eyebrow={tr('programme · coaching en ligne', 'programme · online coaching')}
				title={tr('ton programme, dans ta poche.', 'your programme, in your pocket.')}
				intro={tr(
					'Un programme d’entraînement 100 % personnalisé, créé par ton coach et livré dans l’app Ekklo. À la maison, au studio ou dans ta salle, à ton rythme.',
					'A 100% personalised training programme, created by your coach and delivered in the Ekklo app. At home, at the studio or in your gym, at your own pace.',
				)}
				image="/images/programme-hero.webp"
			/>

			<Reveal direction="left">
			<section className="rail page-section">
				<div className="section-heading">
					<p className="eyebrow">{tr('comment ça marche', 'how it works')}</p>
					<h2><span style={{ fontSize: '32px', lineHeight: 'normal' }}>{tr('quatre étapes, zéro prise de tête.', 'four steps, zero hassle.')}</span></h2>
					<p>{tr(
						'Idéal si tu veux t’entraîner en autonomie, avec la structure et le suivi d’un coach.',
						'Ideal if you want to train on your own, with a coach’s structure and follow-up.',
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
						<img loading="lazy" src="/images/titouan-williams.webp" alt={tr('Titouan Williams, coach', 'Titouan Williams, coach')} />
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
				<div className="section-heading">
					<p className="eyebrow">{tr('tarif', 'price')}</p>
					<h2><span style={{ fontSize: '32px', lineHeight: 'normal' }}>{tr('simple et sans engagement long.', 'simple, with no long commitment.')}</span></h2>
				</div>
				<div className="prog-offer">
					<div className="prog-offer-image">
						<img loading="lazy" src="/images/app-ekklo.webp" alt={tr('Téléphone affichant un programme d’entraînement dans l’app Ekklo', 'Phone showing a training programme in the Ekklo app')} />
					</div>
					<div className="prog-offer-main">
						<div className="prog-offer-intro">
							<p className="eyebrow">{tr('le principe', 'the idea')}</p>
							<h3 className="programme-title"><span>{tr('ton plan, dans ta poche.', 'your plan, in your pocket.')}</span></h3>
							<p>{tr(
								'Le questionnaire pose le cadre. Ekklo livre ensuite chaque séance : photos, vidéos, repos et charges. Tu t’entraînes où tu veux, et j’ajuste à partir de ce que tu as réellement fait.',
								'The questionnaire sets the frame. Ekklo then delivers each session: photos, videos, rest and loads. You train wherever you like, and I adjust from what you actually completed.',
							)}</p>
						</div>
						<div className="prog-offer-price">
							<div className="prog-offer-price-head">
								<div>
									<span className="eyebrow">{tr('À partir de', 'From')}</span>
									<div className="pricing-price"><span className="amount">49.90</span><span className="unit">CHF /{tr('mois', 'month')}</span></div>
									<small>{tr('1 jour d’entraînement inclus, +CHF 10 par jour supplémentaire', '1 training day included, +CHF 10 per extra day')}</small>
								</div>
								<div className="buttons">
									<button type="button" className="button primary" onClick={app.trigger}>Get the app</button>
									<a className="button glass" href="/contact">{tr('Contact', 'Contact')}</a>
								</div>
							</div>
							<p className="programme-includes-title">{tr('Inclus dans le programme', 'Included in the programme')}</p>
							<ul className="check-list">
								{includes.map(item => <li key={item}>{item}</li>)}
							</ul>
						</div>
					</div>
				</div>
				<StoresDialog open={app.open} setOpen={app.setOpen} />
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
						<h2>{tr('prêt à t’y mettre ?', 'ready to get going?')}</h2>
						<p>{tr(
							'Télécharge l’app ou écris-moi sur WhatsApp pour démarrer ton programme.',
							'Download the app or message me on WhatsApp to start your programme.',
						)}</p>
					</div>
					<div className="buttons">
						<button type="button" className="button primary" onClick={app.trigger}>Get the app</button>
						<a className="button glass" href="https://wa.me/41767124806" target="_blank" rel="noreferrer">WhatsApp</a>
					</div>
				</div>
			</section>
			</Reveal>
		</main>
	);
}
