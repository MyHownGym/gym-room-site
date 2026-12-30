import { useLang } from '@/lib/i18n';

const references = [
	{ name: 'Jasper McDowell', text: { fr: 'marathonien suisse, coaché à Gym Room', en: 'Swiss marathon runner, coached at Gym Room' } },
	{ name: 'USTS', text: { fr: 'tests physiques pour le club de foot de Terre Sainte', en: 'physical testing for the Terre Sainte football club' } },
	{ name: { fr: 'École internationale de Genève', en: 'International School of Geneva' }, text: { fr: 'préparateur physique', en: 'strength & conditioning coach' } },
	{ name: 'Versoix Athlétisme', text: { fr: '10 ans d’entraînement, moniteur J+S', en: '10 years of coaching, J+S instructor' } },
];

export function CoachReferences() {
	const { lang, tr } = useLang();
	return (
		<div className="coach-references">
			<p className="eyebrow">{tr('ils m’ont fait confiance', 'they trusted me')}</p>
			<ul>
				{references.map(r => {
					const name = typeof r.name === 'string' ? r.name : r.name[lang];
					return (
						<li key={name}>
							<strong>{name}</strong>
							<span>{r.text[lang]}</span>
						</li>
					);
				})}
			</ul>
		</div>
	);
}
