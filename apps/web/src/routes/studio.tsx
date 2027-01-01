import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import type { Route } from './+types/studio';
import { seo } from '@/lib/page-meta';
import { useLang } from '@/lib/i18n';
import { PageHero } from '@/components/shared/page-hero';
import { Reveal } from '@/components/shared/reveal';

export function meta({ matches, location }: Route.MetaArgs) {
	return seo({ matches, location }, {
		title: 'Studio — l’espace Gym Room à Versoix',
		description: 'Découvre l’espace entièrement privatisable de Gym Room : vestiaire, zone cardio, salle de force et liste du matériel (rack, poulie, haltères, vélo, rameur, tapis), Avenue Choiseul 19a à Versoix.',
		image: '/images/studio-hex.webp',
	});
}

export default function StudioPage() {
	const { tr } = useLang();
	const zones = [
		{
			image: '/images/studio-entree.webp',
			title: tr('vestiaire', 'changing room'),
			text: tr(
				'Un petit espace pour se changer et préparer sa tenue de sport, avec des douches communes à disposition.',
				'A small space to change and prepare your sportswear, with shared showers available.',
			),
		},
		{
			image: '/images/studio-cardio.webp',
			title: tr('zone cardio', 'cardio zone'),
			text: tr('Vélo, rameur et tapis de course pour l’échauffement et le travail cardio.', 'Bike, rower and treadmill for warm-up and cardio work.'),
		},
		{
			image: '/images/studio-hex.webp',
			title: tr('salle de force', 'strength room'),
			text: tr(
				'20m² d’espace privatif avec du matériel de qualité pour les séances de musculation. Chaussures d’intérieur obligatoires.',
				'20m² of private space with quality equipment for strength sessions. Indoor shoes required.',
			),
		},
	];
	const equipment = [
		{
			image: '/images/halteres-rack.webp',
			title: tr('force', 'strength'),
			items: [
				tr('Rack de musculation avec station à poulie', 'Power rack with cable station'),
				tr('Barres olympiques et disques', 'Olympic bars and plates'),
				tr('Haltères réglables', 'Adjustable dumbbells'),
				tr('Banc réglable', 'Adjustable bench'),
				tr('Sol amortissant', 'Shock-absorbing flooring'),
			],
		},
		{
			image: '/images/studio-cardio.webp',
			title: tr('cardio', 'cardio'),
			items: [
				tr('Vélo', 'Bike'),
				tr('Rameur', 'Rower'),
				tr('Tapis de course', 'Treadmill'),
			],
		},
		{
			image: '/images/poignee-logo.webp',
			title: tr('petit matériel', 'small equipment'),
			items: [
				tr('Kettlebells', 'Kettlebells'),
				tr('Petits haltères', 'Light dumbbells'),
				tr('Élastiques', 'Resistance bands'),
				tr('Accessoires de poulie', 'Cable attachments'),
			],
		},
		{
			image: '/images/gym-lab-plateformes.webp',
			title: 'gym lab',
			items: [
				tr('k-power : capteur de vitesse', 'k-power: velocity sensor'),
				tr('k-deltas : plateformes de force', 'k-deltas: force platforms'),
				tr('k-pull : dynamomètre de traction', 'k-pull: pull dynamometer'),
			],
		},
	];
	const [active, setActive] = useState<number | null>(null);
	const count = zones.length;
	const go = (step: number) => setActive(a => (a === null ? a : (a + step + count) % count));
	useEffect(() => {
		if (active === null) return;
		const onKey = (e: KeyboardEvent) => {
			if (e.key === 'Escape') setActive(null);
			if (e.key === 'ArrowRight') go(1);
			if (e.key === 'ArrowLeft') go(-1);
		};
		document.addEventListener('keydown', onKey);
		document.body.style.overflow = 'hidden';
		return () => {
			document.removeEventListener('keydown', onKey);
			document.body.style.overflow = '';
		};
	}, [active]);


	return (
		<main>
			<PageHero
				eyebrow="studio"
				title="the gym. the room."
				intro={tr(
					'Découvre l’espace entièrement privatisable où se déroulent les séances de coaching et de location à Versoix.',
					'Discover the fully privatisable space where coaching and rental sessions take place in Versoix.',
				)}
				image="/images/studio-hex.webp"
			/>
			<Reveal direction="left">
			<section className="rail page-section">
				<div className="section-heading">
					<p className="eyebrow">{tr('espaces', 'spaces')}</p>
					<h2><span style={{ fontSize: '32px', lineHeight: 'normal' }}>{tr('Trois zones, un seul objectif.', 'Three zones, one goal.')}</span></h2>
					<p>{tr(
						'Chaque espace a été pensé pour une expérience d’entraînement fluide, du vestiaire à la salle de force.',
						'Each space was designed for a smooth training experience, from the changing room to the strength room.',
					)}</p>
				</div>
				<div className="zone-grid">
					{zones.map((zone, index) => (
						<div className="zone-tile" key={zone.title}>
							<img loading="lazy" src={zone.image} alt={zone.title} />
							<button type="button" className="zone-zoom" onClick={() => setActive(index)} aria-label={tr(`Agrandir la photo : ${zone.title}`, `Enlarge photo: ${zone.title}`)}>
								<span className="zone-zoom-icon" aria-hidden="true"><Maximize2 size={18} /></span>
							</button>
							<div className="zone-body">
								<h3>{zone.title}</h3>
								<p>{zone.text}</p>
							</div>
						</div>
					))}
				</div>
				{active !== null ? createPortal(
					<div className="lightbox-overlay" role="dialog" aria-modal="true" aria-label={zones[active].title} onClick={() => setActive(null)}>
						<button type="button" className="lightbox-close" onClick={() => setActive(null)} aria-label={tr('Fermer', 'Close')}>
							<X size={28} />
						</button>
						<button type="button" className="lightbox-nav lightbox-prev" onClick={e => { e.stopPropagation(); go(-1); }} aria-label={tr('Photo précédente', 'Previous photo')}>
							<ChevronLeft size={30} />
						</button>
						<figure className="lightbox-figure" onClick={e => e.stopPropagation()}>
							<img src={zones[active].image} alt={zones[active].title} />
							<figcaption>{zones[active].title} · {active + 1}/{count}</figcaption>
						</figure>
						<button type="button" className="lightbox-nav lightbox-next" onClick={e => { e.stopPropagation(); go(1); }} aria-label={tr('Photo suivante', 'Next photo')}>
							<ChevronRight size={30} />
						</button>
					</div>,
					document.body,
				) : null}
				<div className="note-band">
					<p className="eyebrow">{tr('à noter', 'please note')}</p>
					<ul>
						<li>{tr('Chaussures d’intérieur obligatoires', 'Indoor shoes required')}</li>
						<li>{tr('Apporter un petit linge', 'Bring a small towel')}</li>
						<li>{tr('Sur rendez-vous uniquement', 'By appointment only')}</li>
					</ul>
				</div>
			</section>
			</Reveal>
			<Reveal direction="left">
			<section className="rail page-section" id="materiel">
				<div className="section-heading">
					<p className="eyebrow">{tr('le matériel', 'the equipment')}</p>
					<h2><span style={{ fontSize: '32px', lineHeight: 'normal' }}>{tr('tout ce qu’il faut pour une séance complète.', 'everything you need for a complete session.')}</span></h2>
				</div>
				<div className="equipment-grid">
					{equipment.map(group => (
						<article className="equipment-card" key={group.title}>
							<img loading="lazy" src={group.image} alt="" />
							<div className="equipment-body">
								<h3>{group.title}</h3>
								<ul>
									{group.items.map(item => <li key={item}>{item}</li>)}
								</ul>
							</div>
						</article>
					))}
				</div>
			</section>
			</Reveal>
			<Reveal direction="right">
			<section className="rail page-section studio-location">
				<div className="section-heading">
					<p className="eyebrow">{tr('localisation', 'location')}</p>
					<h2>Avenue Choiseul 19a</h2>
					<p>1290 Versoix, {tr('Genève', 'Geneva')}</p>
					<p><a href="tel:+41767124806">076 712 48 06</a> ({tr('WhatsApp uniquement', 'WhatsApp only')})</p>
					<p>{tr('Sur rendez-vous uniquement', 'By appointment only')}</p>
				</div>
				<a className="button primary" href="https://gym-room.setmore.com/" target="_blank" rel="noreferrer">{tr('Réserver une visite', 'Book a visit')}</a>
			</section>
			</Reveal>
		</main>
	);
}
