import type { Route } from './+types/coach';
import { seo } from '@/lib/page-meta';
import { useLang } from '@/lib/i18n';
import { PageHero } from '@/components/shared/page-hero';
import { CoachReferences } from '@/components/shared/coach-references';
import { Reveal } from '@/components/shared/reveal';

export function meta({ matches, location }: Route.MetaArgs) {
	return seo({ matches, location }, {
		title: 'Ton coach : Titouan Williams — coach sportif à Versoix | Gym Room',
		description: 'Titouan Williams, coach sportif et préparateur physique à Versoix : ancien athlète élite suisse (400 m haies), diplômé en sciences du sport (UNIL), entraîneur B Swiss Athletics, fondateur de Gym Room.',
		image: 'https://www.gym-room.ch/images/titouan-williams.webp',
		jsonLd: {
			'@context': 'https://schema.org',
			'@type': 'Person',
			name: 'Titouan Williams',
			jobTitle: 'Coach sportif et préparateur physique',
			image: 'https://www.gym-room.ch/images/titouan-williams.webp',
			url: 'https://www.gym-room.ch/coach',
			worksFor: { '@id': 'https://www.gym-room.ch/#gym-room' },
			alumniOf: { '@type': 'CollegeOrUniversity', name: 'Université de Lausanne' },
			hasCredential: [
				{ '@type': 'EducationalOccupationalCredential', name: 'Bachelor en sciences du sport (UNIL)' },
				{ '@type': 'EducationalOccupationalCredential', name: 'Entraîneur B Swiss Athletics' },
			],
			knowsAbout: ['Coaching sportif', 'Préparation physique', 'Athlétisme', 'Musculation', 'Testing sportif'],
			address: { '@type': 'PostalAddress', addressLocality: 'Versoix', addressCountry: 'CH' },
			sameAs: ['https://www.instagram.com/gym_room.ch/'],
		},
	});
}

export default function CoachPage() {
	const { tr } = useLang();

	const timeline = [
		{
			tag: tr('athlète', 'athlete'),
			title: tr('400 m et 400 m haies, niveau suisse élite', '400 m and 400 m hurdles, Swiss elite level'),
			text: tr('Des années d’entraînement et de compétition sur deux des épreuves les plus exigeantes de l’athlétisme : vitesse, force, endurance et mental.', 'Years of training and competing in two of the most demanding events in athletics: speed, strength, endurance and mindset.'),
		},
		{
			tag: tr('formation', 'education'),
			title: tr('Sciences du sport (UNIL) et entraîneur B Swiss Athletics', 'Sport science (UNIL) and Swiss Athletics coach B'),
			text: tr('Un Bachelor en sciences du sport à l’Université de Lausanne et le diplôme d’entraîneur B de la fédération suisse d’athlétisme.', 'A Bachelor in sport science at the University of Lausanne and the coach B diploma from the Swiss athletics federation.'),
		},
		{
			tag: tr('entraîneur', 'coach'),
			title: tr('Près de 10 ans à Versoix Athlétisme', 'Almost 10 years at Versoix Athlétisme'),
			text: tr('Moniteur J+S, à entraîner des jeunes athlètes qui partagent la même passion pour ce sport.', 'J+S instructor, coaching young athletes who share the same passion for the sport.'),
		},
		{
			tag: tr('préparateur physique', 'S&C coach'),
			title: tr('École internationale de Genève, USTS, Jasper McDowell', 'International School of Geneva, USTS, Jasper McDowell'),
			text: tr('Coach d’athlétisme et préparateur physique à l’Ecolint, tests physiques pour l’US Terre Sainte, et coach du marathonien suisse Jasper McDowell.', 'Athletics and S&C coach at Ecolint, physical testing for US Terre Sainte, and coach of Swiss marathon runner Jasper McDowell.'),
		},
		{
			tag: '2025',
			title: tr('Ouverture de Gym Room', 'Opening Gym Room'),
			text: tr('En juillet 2025, j’ouvre mon propre studio de coaching privé à Versoix : l’aboutissement d’un rêve.', 'In July 2025, I open my own private coaching studio in Versoix: a dream come true.'),
		},
	];

	const approach = [
		{ title: tr('mesurer', 'measure'), text: tr('On part de tes objectifs et, si besoin, de tests au Gym Lab. Des repères clairs plutôt que des suppositions.', 'We start from your goals and, if needed, Gym Lab tests. Clear benchmarks instead of guesswork.') },
		{ title: tr('individualiser', 'tailor'), text: tr('Chaque séance est construite pour toi : ton niveau, ton histoire, tes contraintes, ton emploi du temps.', 'Every session is built for you: your level, your history, your constraints, your schedule.') },
		{ title: tr('accompagner', 'support'), text: tr('Je corrige chaque répétition, j’ajuste le programme et je te suis entre les séances grâce à l’app.', 'I correct every rep, adjust the programme and follow you between sessions through the app.') },
	];

	const services = [
		{ href: '/remise-en-forme', label: tr('Remise en forme', 'Get fit') },
		{ href: '/preparation-physique', label: tr('Préparation physique', 'Strength & conditioning') },
		{ href: '/coach-athletisme-versoix', label: tr('Athlétisme', 'Athletics') },
		{ href: '/programme', label: tr('Programme en ligne', 'Online programme') },
		{ href: '/gym-lab', label: 'Gym Lab' },
	];

	return (
		<main>
			<PageHero
				eyebrow={tr('ton coach', 'your coach')}
				title={tr('titouan williams.', 'titouan williams.')}
				intro={tr(
					'Ancien athlète élite, diplômé en sciences du sport et fondateur de Gym Room. Mon métier : t’aider à progresser, quel que soit ton point de départ.',
					'Former elite athlete, sport science graduate and founder of Gym Room. My job: helping you progress, wherever you start from.',
				)}
				image="/images/sprint-titouan.webp"
			/>

			<Reveal direction="left">
			<section className="rail page-section founder-section">
				<div className="founder-top">
					<div className="founder-image">
						<img loading="lazy" src="/images/titouan-williams.webp" alt={tr('Titouan Williams, coach sportif à Versoix', 'Titouan Williams, personal trainer in Versoix')} />
					</div>
					<div className="founder-body">
						<p className="eyebrow">{tr('qui je suis', 'who I am')}</p>
						<h2><span style={{ fontSize: '32px', lineHeight: 'normal' }}>{tr('du haut niveau à ton entraînement.', 'from elite sport to your training.')}</span></h2>
						<p>{tr(
							'J’ai passé des années sur la piste, à courir le 400 m et le 400 m haies jusqu’au niveau suisse élite. C’est là que j’ai appris ce qui fait vraiment progresser : un plan clair, de la régularité, de la récupération, et quelqu’un qui te pousse au bon moment.',
							'I spent years on the track, running the 400 m and 400 m hurdles up to Swiss elite level. That is where I learned what really makes people progress: a clear plan, consistency, recovery, and someone pushing you at the right time.',
						)}</p>
						<p>{tr(
							'Aujourd’hui, j’applique la même exigence avec chaque personne que je coache, qu’elle reprenne le sport, veuille perdre du poids, se muscler ou préparer une compétition. Au studio Gym Room à Versoix, à domicile si besoin, ou à distance avec l’app.',
							'Today I bring the same standards to everyone I coach, whether they are getting back into sport, losing weight, building muscle or preparing a competition. At the Gym Room studio in Versoix, at home if needed, or remotely with the app.',
						)}</p>
						<CoachReferences />
					</div>
				</div>
			</section>
			</Reveal>

			<Reveal direction="right">
			<section className="rail page-section">
				<div className="section-heading">
					<p className="eyebrow">{tr('parcours', 'background')}</p>
					<h2><span style={{ fontSize: '32px', lineHeight: 'normal' }}>{tr('mon parcours.', 'my path.')}</span></h2>
				</div>
				<ol className="coach-timeline">
					{timeline.map(item => (
						<li key={item.title}>
							<span className="coach-timeline-tag">{item.tag}</span>
							<h3>{item.title}</h3>
							<p>{item.text}</p>
						</li>
					))}
				</ol>
			</section>
			</Reveal>

			<Reveal direction="left">
			<section className="rail page-section">
				<div className="section-heading">
					<p className="eyebrow">{tr('ma méthode', 'my approach')}</p>
					<h2><span style={{ fontSize: '32px', lineHeight: 'normal' }}>{tr('mesurer, individualiser, accompagner.', 'measure, tailor, support.')}</span></h2>
				</div>
				<div className="rent-steps">
					{approach.map((item, index) => (
						<div className="rent-step" key={item.title}>
							<span className="rent-step-num">{index + 1}</span>
							<h3>{item.title}</h3>
							<p>{item.text}</p>
						</div>
					))}
				</div>
				<div className="coach-services">
					<span>{tr('Avec moi :', 'With me:')}</span>
					{services.map(s => <a key={s.href} href={s.href}>{s.label} →</a>)}
				</div>
			</section>
			</Reveal>

			<Reveal direction="right">
			<section className="rail page-section">
				<div className="home-visit">
					<div>
						<h3>{tr('coaching à domicile', 'home coaching')}</h3>
						<p>{tr(
							'Tu préfères t’entraîner chez toi, à Genève, en Terre Sainte ou sur La Côte ? Je peux me déplacer, sur demande.',
							'Prefer to train at home, in Geneva, Terre Sainte or La Côte? I can come to you, on request.',
						)}</p>
					</div>
					<a className="button primary" href="https://wa.me/41767124806" target="_blank" rel="noreferrer">{tr('En parler sur WhatsApp', 'Discuss on WhatsApp')}</a>
				</div>
			</section>
			</Reveal>

			<Reveal direction="left">
			<section className="page-section cta-band">
				<div className="cta-inner cta-split">
					<div className="cta-text">
						<p className="eyebrow"><span style={{ color: 'rgb(255, 255, 255)' }}>{tr('on s’entraîne ?', 'shall we train?')}</span></p>
						<h2>{tr('réserve ta séance avec moi.', 'book a session with me.')}</h2>
						<p>{tr('Choisis un créneau en ligne ou écris-moi sur WhatsApp pour parler de tes objectifs.', 'Pick a slot online or message me on WhatsApp to talk about your goals.')}</p>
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
