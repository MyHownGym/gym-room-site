import type { Route } from './+types/coaching';
import { seo } from '@/lib/page-meta';
import { useLang } from '@/lib/i18n';
import { PageHero } from '@/components/shared/page-hero';
import { FounderBoxes } from '@/components/services/founder-boxes';
import { CoachReferences } from '@/components/shared/coach-references';
import { Reveal } from '@/components/shared/reveal';

export function meta({ matches, location }: Route.MetaArgs) {
	return seo({ matches, location }, {
		title: 'Coaching à Versoix — remise en forme, préparation physique, programme & athlétisme | Gym Room',
		description: 'Coaching sportif à Versoix, près de Genève : remise en forme et musculation en studio privé, préparation physique pour sportifs et clubs, programme personnalisé en ligne et coaching d’athlétisme, avec un coach diplômé universitaire.',
		image: 'https://www.gym-room.ch/images/coaching-founder.jpg',
	});
}

export default function CoachingPage() {
	const { tr } = useLang();
	const hub = [
		{
			id: 'remise-en-forme',
			href: '/remise-en-forme',
			image: '/images/studio-hex.webp',
			tag: tr('au studio · 1 h', 'at the studio · 1 h'),
			title: tr('remise en forme', 'get fit'),
			text: tr('Coaching privé ou en duo au studio à Versoix : musculation, perte de poids, forme et retour de blessure. Dès CHF 99.– la séance.', 'Private or duo coaching at the Versoix studio: technique, strength, muscle, weight loss or return from injury. From CHF 99.– per session.'),
		},
		{
			id: 'programme',
			href: '/programme',
			image: '/images/app-ekklo.webp',
			tag: tr('en ligne · app ekklo', 'online · ekklo app'),
			title: tr('programme', 'programme'),
			text: tr('Un programme 100 % personnalisé dans l’app, pour t’entraîner en autonomie à la maison ou en salle. Dès CHF 49.90 par mois.', 'A 100% personalised programme in the app, to train on your own at home or in the gym. From CHF 49.90 per month.'),
		},
		{
			id: 'preparation-physique',
			href: '/preparation-physique',
			image: '/images/souleve-de-terre.webp',
			tag: tr('sportifs · clubs · équipes', 'athletes · clubs · teams'),
			title: tr('préparation physique', 'strength & conditioning'),
			text: tr('Force, vitesse, puissance et prévention des blessures pour ton sport, avec des tests au Gym Lab pour suivre tes progrès.', 'Strength, speed, power and injury prevention for your sport, with Gym Lab tests to track your progress.'),
		},
		{
			id: 'athletisme',
			href: '/coach-athletisme-versoix',
			image: '/images/sprint-titouan-carre.webp',
			tag: tr('sprint · 400 m · préparation', 'sprint · 400 m · conditioning'),
			title: tr('athlétisme', 'athletics'),
			text: tr('Coaching individuel pour athlètes, en complément du club : technique de course, vitesse, force et testing au Gym Lab.', 'Individual coaching for athletes, alongside the club: running technique, speed, strength and Gym Lab testing.'),
		},
	];

	return (
		<main>
			<PageHero
				eyebrow="coaching"
				title={tr('progresser, à votre rythme.', 'progress, at your pace.')}
				intro={tr(
					'En présentiel à Versoix, à domicile si besoin, ou à distance via l’application : un accompagnement adapté à votre emploi du temps et à vos objectifs.',
					'In person in Versoix, at your home if needed, or remotely via the app: support adapted to your schedule and your goals.',
				)}
			/>

			<Reveal direction="up">
			<section className="rail page-section coaching-hub">
				<div className="section-heading">
					<p className="eyebrow">{tr('choisis ton coaching', 'choose your coaching')}</p>
					<h2><span style={{ fontSize: '32px', lineHeight: 'normal' }}>{tr('quatre façons de progresser.', 'four ways to progress.')}</span></h2>
				</div>
				<div className="device-list device-list-4">
					{hub.map(item => (
						<a className="device-row hub-card" href={item.href} key={item.href} id={item.id}>
							<img loading="lazy" src={item.image} alt="" />
							<div className="device-body">
								<h3>{item.title}</h3>
								<p><span>{item.tag}</span>{item.text}</p>
								<span className="hub-more">{tr('Découvrir', 'Discover')} →</span>
							</div>
						</a>
					))}
				</div>
			</section>
			</Reveal>


			<Reveal direction="left">
			<section className="rail page-section founder-section" id="coaching">
				<div className="founder-top">
					<div className="founder-image">
						<img loading="lazy" src="/images/titouan-williams.webp" alt={tr('Titouan Williams, fondateur et coach', 'Titouan Williams, founder and coach')} />
					</div>
					<div className="founder-body">
						<p className="eyebrow">{tr('présentation', 'about')}</p>
						<h2><span style={{ fontSize: '32px', lineHeight: 'normal' }}>{tr('titouan williams, fondateur et coach.', 'titouan williams, founder and coach.')}</span></h2>
						<p>{tr(
							'Ancien athlète de niveau suisse élite sur 400m et 400m haies. En parallèle de ma carrière dans l’athlétisme, j’ai commencé à entraîner des jeunes partageant la même passion pour ce sport. C’est donc tout naturellement que je me suis formé en Sciences du sport à l’Université de Lausanne (BSc) et auprès de la fédération suisse d’athlétisme (Entraîneur B). J’ai été moniteur J+S au Versoix Athlétisme pendant presque dix ans et coach d’athlétisme à l’École Internationale de Genève (Ecolint).',
							'Former Swiss elite-level athlete over 400m and 400m hurdles. Alongside my athletics career, I started training young people sharing the same passion for the sport. I naturally trained in Sport Science at the University of Lausanne (BSc) and with the Swiss athletics federation (Entraîneur B). I was a J+S instructor at Versoix Athlétisme for almost ten years and an athletics coach at the International School of Geneva (Ecolint).',
						)}</p>
						<p>{tr(
							'En juillet 2025, j’ai ouvert mon propre studio de coaching privé, Gym Room, l’aboutissement d’un rêve. Le studio repose sur le coaching privé ou semi-privé et le programme en ligne. Je propose aussi aux coachs qui souhaitent un cadre premium pour coacher leurs clients la location du studio.',
							'In July 2025, I opened my own private coaching studio, Gym Room, the fulfilment of a dream. The studio is built on private or semi-private coaching and the online programme. I also offer studio rental to coaches who want a premium setting to coach their clients.',
						)}</p>
						<CoachReferences />
					</div>
				</div>
				<FounderBoxes />
			</section>
			</Reveal>

			<Reveal direction="right">
			<section className="rail page-section">
				<div className="home-visit">
					<div>
						<h3>{tr('coaching à domicile', 'home coaching')}</h3>
						<p>{tr(
							'Vous préférez vous entraîner chez vous, à Genève ou dans la région ? Je peux me déplacer à domicile, sur demande. Écrivez-moi pour en parler.',
							'Prefer to train at home, in Geneva or the region? I can come to you, on request. Message me to discuss it.',
						)}</p>
					</div>
					<a className="button primary" href="https://wa.me/41767124806" target="_blank" rel="noreferrer">{tr('En parler sur WhatsApp', 'Discuss on WhatsApp')}</a>
				</div>
			</section>
			</Reveal>

			<Reveal direction="right">
			<section className="page-section cta-band">
				<div className="cta-inner cta-split">
					<div className="cta-text">
						<p className="eyebrow"><span style={{ color: 'rgb(255, 255, 255)' }}>{tr('passez à l’action', 'take action')}</span></p>
						<h2>{tr('prêt à réserver votre séance ?', 'ready to book your session?')}</h2>
						<p>{tr(
							'Choisissez un créneau via le système de réservation ou écrivez-nous pour une question précise.',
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
