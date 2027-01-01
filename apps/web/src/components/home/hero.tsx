import { GOOGLE_MAPS_URL } from '@/lib/google-business';
import { useLang } from '@/lib/i18n';

export function Hero() {
	const { tr } = useLang();
	return (
		<section className="rail hero-wrap">
			<div className="hero">
				<img className="hero-image" src="/images/studio-hex.webp" alt="Gym Room studio privé à Versoix" />
				<div className="hero-shade" />
				<div className="hero-content">
					<a className="hero-rating" href={GOOGLE_MAPS_URL} target="_blank" rel="noreferrer" aria-label={tr('Note Google : 5 sur 5, 6 avis', 'Google rating: 5 out of 5, 6 reviews')}>
						<span className="hero-rating-stars" aria-hidden="true">★★★★★</span>
						<strong>5,0/5</strong>
						<span>{tr('6 avis Google', '6 Google reviews')}</span>
					</a>
					<div className="tags">
						<span>{tr('Versoix', 'Versoix')}</span>
						<span>{tr('Fitness privé', 'Private fitness')}</span>
						<span>{tr('Coaching sur rendez-vous', 'Coaching by appointment')}</span>
					</div>
					<div className="hero-bottom">
						<div className="hero-copy">
							<p className="eyebrow">{tr('Gym Room · fitness & coaching à Versoix', 'Gym Room · fitness & coaching in Versoix')}</p>
							<h1 className="hero-title">
								<span>{tr('petit espace.', 'small space.')}</span>
								<span>{tr('grand impact.', 'big impact.')}</span>
							</h1>
							<p className="intro">
								{tr(
									'Gym Room est un studio de fitness privé à Versoix, dédié au coaching, au testing et à la location de studio pour coachs. Réserve ton créneau et profite d’un cadre plus calme, plus précis et plus personnel.',
									'Gym Room is a private fitness studio in Versoix dedicated to coaching, testing and studio rental for coaches. Book your slot and enjoy a calmer, more precise and more personal setting.',
								)}
							</p>
							<div className="buttons">
								<a className="button primary" href="https://gym-room.setmore.com/" target="_blank" rel="noreferrer">{tr('Réserver une séance', 'Book a session')}</a>
								<a className="button glass" href="https://wa.me/41767124806" target="_blank" rel="noreferrer">{tr('Contacter Gym Room', 'Contact Gym Room')}</a>
							</div>
						</div>
						<aside className="studio-panel">
							<p className="eyebrow">{tr('Studio', 'Studio')}</p>
							<h2>Avenue Choiseul 19a</h2>
							<p><a href="tel:+41767124806">076 712 48 06</a><br />{tr('Sur rendez-vous uniquement', 'By appointment only')}</p>
							<a href="#contact">{tr('Voir les infos de contact', 'See contact info')}</a>
						</aside>
					</div>
				</div>
			</div>
		</section>
	);
}
