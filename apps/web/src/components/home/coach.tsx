import { useLang } from '@/lib/i18n';
import { CoachReferences } from '@/components/shared/coach-references';

export function HomeCoach() {
	const { tr } = useLang();
	return (
		<section className="rail home-coach">
			<div className="founder-top">
				<div className="founder-image">
					<img loading="lazy" src="/images/titouan-williams.webp" alt={tr('Titouan Williams, fondateur et coach de Gym Room', 'Titouan Williams, founder and coach at Gym Room')} />
				</div>
				<div className="founder-body">
					<p className="eyebrow">{tr('ton coach', 'your coach')}</p>
					<h2>{tr('titouan williams, fondateur et coach.', 'titouan williams, founder and coach.')}</h2>
					<p>{tr(
						'Ancien athlète de niveau suisse élite sur 400 m et 400 m haies, diplômé en sciences du sport (UNIL) et entraîneur B Swiss Athletics. Depuis dix ans, j’entraîne des sportifs de tous niveaux, du débutant à l’athlète de haut niveau. Au studio à Versoix, ou à domicile si besoin.',
						'Former Swiss elite-level athlete over 400 m and 400 m hurdles, Sport Science graduate (UNIL) and Swiss Athletics coach B. For ten years I have coached athletes of every level, from beginners to high-level competitors. At the studio in Versoix, or at your home if needed.',
					)}</p>
					<CoachReferences />
					<div className="buttons">
						<a className="button primary" href="https://gym-room.setmore.com/" target="_blank" rel="noreferrer">{tr('Réserver une séance', 'Book a session')}</a>
						<a className="button map-button" href="/coaching">{tr('Découvrir le coaching', 'Discover coaching')}</a>
					</div>
				</div>
			</div>
		</section>
	);
}
