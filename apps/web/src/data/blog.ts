import type { Lang } from '@/lib/i18n';

export type BlogPost = {
	slug: string;
	title: string;
	excerpt: string;
	image: string;
	coverImage?: string;
	date: string;
	dateLabel: string;
	readTime: string;
	sections: { heading: string; paragraphs: string[] }[];
};

const FR: BlogPost[] = [
	{
		slug: 'coach-independant-louer-une-salle',
		title: 'coach indépendant : pourquoi louer une salle à l’heure',
		excerpt:
			'Tu es coach ou personal trainer indépendant dans la région de Genève ? Louer un studio à l’heure plutôt qu’un local à l’année : avantages, questions à se poser et ce que propose Gym Room à Versoix.',
		image: '/images/studio-nuit.webp',
		date: '2027-01-02',
		dateLabel: '2 janvier 2027',
		readTime: '4 min',
		sections: [
			{
				heading: 'le casse-tête du lieu',
				paragraphs: [
					'Quand on se lance comme coach indépendant, la question du lieu arrive vite. Coacher en plein air ou à domicile a ses limites, les grandes salles n’acceptent pas toujours les coachs externes, et louer un local à l’année représente un loyer fixe, du matériel à acheter et un engagement lourd.',
				],
			},
			{
				heading: 'louer à l’heure : payer ce que tu utilises',
				paragraphs: [
					'La location à l’heure règle ce problème : tu paies uniquement les créneaux où tu coaches. Pas de loyer mensuel, pas de matériel à financer, pas d’engagement. C’est idéal pour démarrer, pour compléter une activité en plein air ou pour accueillir les clients qui veulent un cadre privé.',
				],
			},
			{
				heading: 'ce qu’il faut vérifier',
				paragraphs: [
					'Avant de choisir une salle, vérifie quelques points : le studio est-il privé pendant ta séance ou partagé ? Le matériel couvre-t-il tes séances types (rack, barres, haltères, cardio) ? Y a-t-il un vestiaire et une douche pour tes clients ? Le lieu est-il facile d’accès pour eux ? Et la réservation est-elle simple ?',
				],
			},
			{
				heading: 'ce que propose gym room',
				paragraphs: [
					'À Versoix, à environ 15 minutes de Genève, Gym Room se loue à l’heure : CHF 60.– la séance, et dès CHF 30.– avec les packs. Pendant ton créneau, le studio est réservé à toi et à tes clients, avec rack et station à poulie, barres, haltères réglables, banc, vélo, rameur, tapis, petit matériel, vestiaire et douche.',
					'Tu gardes tes clients, tes tarifs et ta méthode. Pour voir les packs ou réserver, rends-toi sur la page [Location coach](/location-coach).',
				],
			},
		],
	},

	{
		slug: 'resolutions-remise-en-forme',
		title: 'bonnes résolutions : comment tenir ta remise en forme',
		excerpt:
			'Janvier, c’est le mois des bonnes résolutions… et février celui des abandons. Cinq conseils simples pour te remettre en forme cette année et tenir sur la durée.',
		image: '/images/studio-velo-selle.webp',
		date: '2027-01-01',
		dateLabel: '1er janvier 2027',
		readTime: '4 min',
		sections: [
			{
				heading: '1. un objectif précis',
				paragraphs: [
					'« Me remettre au sport » est trop vague pour tenir. « M’entraîner deux fois par semaine jusqu’à fin mars » ou « courir 5 km sans m’arrêter en juin » donne une direction claire et un moyen de vérifier que tu avances.',
				],
			},
			{
				heading: '2. commencer petit',
				paragraphs: [
					'L’erreur classique de janvier : cinq séances la première semaine, des courbatures énormes, puis plus rien. Deux séances bien faites par semaine suffisent largement pour progresser quand on reprend.',
				],
			},
			{
				heading: '3. des créneaux fixes',
				paragraphs: [
					'La motivation varie, l’agenda beaucoup moins. Bloque tes séances comme des rendez-vous : mêmes jours, mêmes heures. Au bout de quelques semaines, ça devient une habitude.',
				],
			},
			{
				heading: '4. la force avant tout',
				paragraphs: [
					'Pour perdre du poids comme pour se sentir mieux, la musculation est une base solide : elle renforce le corps, protège les articulations et aide à garder les résultats. Le cardio vient en complément.',
				],
			},
			{
				heading: '5. ne pas rester seul',
				paragraphs: [
					'Un coach, un·e partenaire d’entraînement ou un programme suivi changent tout : quelqu’un t’attend, corrige tes mouvements et adapte la suite. C’est souvent ce qui fait la différence entre abandonner en février et être fier de soi en juin.',
					'Au studio Gym Room à Versoix, entre Genève, Terre Sainte et Nyon, je t’accompagne [en privé, en duo](/remise-en-forme) ou [à distance](/programme). Écris-moi pour en parler.',
				],
			},
		],
	},

	{
		slug: 'histoire-de-gym-room',
		title: 'l’histoire de gym room',
		excerpt:
			'Comment est né Gym Room, le studio de coaching privé de Versoix : l’envie d’un lieu calme, bien équipé et rien que pour l’entraînement, à quinze minutes de Genève.',
		image: '/images/studio-hex.webp',
		date: '2027-01-01',
		dateLabel: '1er janvier 2027',
		readTime: '4 min',
		sections: [
			{
				heading: 'le point de départ',
				paragraphs: [
					'Pendant des années, j’ai coaché dans des salles de fitness et sur les pistes d’athlétisme. J’y ai appris énormément, mais une chose revenait souvent : il est difficile de bien coacher quelqu’un au milieu du bruit, de la foule et de l’attente aux machines.',
					'Je voulais un endroit où chaque séance se déroule dans le calme, avec tout le matériel à portée de main, et où la personne coachée se sent à l’aise dès la porte franchie.',
				],
			},
			{
				heading: 'petit espace, grand impact',
				paragraphs: [
					'En juillet 2025, j’ai ouvert Gym Room à l’avenue Choiseul 19a, à Versoix. Le studio est volontairement compact : une salle de force d’environ 20 m², un espace cardio et un vestiaire avec douche.',
					'Notre devise, « petit espace, grand impact », résume l’idée : pas besoin de mille machines pour progresser, mais d’un matériel de qualité, d’un plan clair et d’un coach présent à chaque répétition.',
				],
			},
			{
				heading: 'un studio, trois usages',
				paragraphs: [
					'Gym Room accueille d’abord mes séances de coaching privé et en duo, pour la remise en forme, la musculation, la préparation physique et l’athlétisme.',
					'Le studio se loue aussi à d’autres coachs indépendants, qui peuvent y entraîner leurs propres clients sans payer de loyer mensuel. Enfin, le Gym Lab permet de mesurer la force, la vitesse et la détente avec des outils de précision.',
				],
			},
			{
				heading: 'et maintenant',
				paragraphs: [
					'L’objectif reste le même qu’au premier jour : offrir à Versoix et à la région genevoise un lieu où l’on vient pour s’entraîner sérieusement, dans une ambiance simple et bienveillante.',
					'Si tu veux découvrir le studio, réserve une séance en ligne ou écris-moi sur WhatsApp.',
				],
			},
		],
	},
	{
		slug: 'mon-parcours-du-400m-haies-au-coaching',
		title: 'mon parcours : du 400 m haies au coaching',
		excerpt:
			'Athlète de niveau suisse élite sur 400 m et 400 m haies, puis entraîneur pendant dix ans à Versoix : le parcours qui m’a mené à ouvrir Gym Room.',
		image: '/images/sprint-titouan-carre.webp',
		coverImage: '/images/sprint-titouan.webp',
		date: '2027-01-01',
		dateLabel: '1er janvier 2027',
		readTime: '5 min',
		sections: [
			{
				heading: 'l’athlétisme avant tout',
				paragraphs: [
					'Tout commence sur la piste. J’ai couru le 400 m et le 400 m haies jusqu’au niveau suisse élite, deux des épreuves les plus exigeantes de l’athlétisme : il faut de la vitesse, de la force, de l’endurance et beaucoup de tête.',
					'Cette discipline m’a appris la rigueur de l’entraînement, l’importance de la récupération et la valeur d’un plan bien construit. Tout ce que j’applique aujourd’hui avec mes clients.',
				],
			},
			{
				heading: 'de l’autre côté de la barrière',
				paragraphs: [
					'En parallèle de ma carrière, j’ai commencé à entraîner des jeunes qui partageaient la même passion. J’ai été moniteur J+S au Versoix Athlétisme pendant près de dix ans.',
					'J’ai ensuite été coach d’athlétisme et préparateur physique à l’École internationale de Genève, et j’ai réalisé des tests physiques pour le club de football de l’US Terre Sainte.',
				],
			},
			{
				heading: 'la science derrière l’entraînement',
				paragraphs: [
					'Pour comprendre ce que je faisais sur le terrain, je me suis formé en sciences du sport à l’Université de Lausanne (Bachelor) et auprès de Swiss Athletics, où j’ai obtenu le diplôme d’entraîneur B.',
					'Cette double culture, terrain et université, guide ma façon de coacher : des méthodes éprouvées, des mesures objectives et des séances adaptées à chaque personne.',
				],
			},
			{
				heading: 'gym room, l’aboutissement',
				paragraphs: [
					'En 2025, j’ai ouvert mon propre studio à Versoix. Aujourd’hui, j’y accompagne aussi bien des personnes qui reprennent le sport que des athlètes, comme le marathonien suisse Jasper McDowell.',
					'Mon objectif : que chacun, quel que soit son niveau, profite du même sérieux que celui d’un athlète de haut niveau.',
				],
			},
		],
	},
	{
		slug: 'musculation-et-athletisme',
		title: 'pourquoi la musculation rend plus rapide',
		excerpt:
			'Beaucoup d’athlètes craignent que la musculation les alourdisse. Bien menée, elle fait au contraire partie des meilleurs moyens de courir plus vite et de se blesser moins.',
		image: '/images/gym-lab-sprint.webp',
		date: '2027-01-01',
		dateLabel: '1er janvier 2027',
		readTime: '4 min',
		sections: [
			{
				heading: 'courir, c’est appliquer de la force',
				paragraphs: [
					'À chaque foulée, le pied ne reste au sol qu’une fraction de seconde. Plus tu es capable d’appliquer de force dans ce court laps de temps, plus tu te propulses loin et vite.',
					'La musculation développe justement cette capacité : des muscles plus forts et un système nerveux plus efficace pour les recruter rapidement.',
				],
			},
			{
				heading: 'force, puis puissance',
				paragraphs: [
					'On construit d’abord une base de force avec des mouvements comme le squat, le soulevé de terre ou les fentes. On la transforme ensuite en puissance avec des exercices plus rapides : sauts, lancers, sprints courts.',
					'L’idée n’est pas de prendre du volume, mais de devenir plus fort par rapport à son poids de corps.',
				],
			},
			{
				heading: 'moins de blessures',
				paragraphs: [
					'Des ischio-jambiers, des mollets et un tronc solides encaissent mieux les chocs répétés de la course. Un renforcement ciblé fait partie des meilleures assurances contre les blessures courantes chez les coureurs.',
				],
			},
			{
				heading: 'mesurer pour progresser',
				paragraphs: [
					'Au [Gym Lab](/gym-lab), on mesure les sprints sur 10, 20 et 30 m, la hauteur de saut et la force. Ces repères montrent si la préparation porte ses fruits et où concentrer l’effort.',
					'Que tu sois sprinteur, coureur de fond ou joueur de foot, un travail de force bien dosé, en complément de ton club, t’aidera à aller plus vite.',
				],
			},
		],
	},
	{
		slug: 'preparation-physique-c-est-quoi',
		title: 'la préparation physique, c’est quoi ?',
		excerpt:
			'Force, vitesse, endurance, mobilité : la préparation physique développe les qualités dont ton sport a besoin. Explications, et pour qui elle est utile.',
		image: '/images/halteres-rack.webp',
		date: '2027-01-01',
		dateLabel: '1er janvier 2027',
		readTime: '4 min',
		sections: [
			{
				heading: 'une définition simple',
				paragraphs: [
					'La préparation physique regroupe tout ce qui rend le corps plus apte à pratiquer un sport : la force, la vitesse, la puissance, l’endurance, la mobilité et la résistance aux blessures.',
					'Elle ne remplace pas l’entraînement technique de ton sport. Elle le complète, pour que tu puisses t’entraîner plus, mieux et plus longtemps.',
				],
			},
			{
				heading: 'pour qui ?',
				paragraphs: [
					'Pour les athlètes et les joueurs de club qui veulent passer un cap, évidemment. Mais aussi pour les sportifs loisir qui préparent un objectif : une course, une saison de ski, un tournoi.',
					'Et pour les jeunes, une préparation physique encadrée et adaptée à l’âge pose des bases solides pour la suite.',
				],
			},
			{
				heading: 'comment ça se passe',
				paragraphs: [
					'Tout commence par un bilan : ton sport, ton calendrier, tes antécédents de blessure et, si besoin, des tests au Gym Lab. On construit ensuite un plan par cycles, qui monte en intensité avant les échéances importantes.',
					'Les séances mélangent renforcement, travail de vitesse et de pliométrie, gainage et mobilité, selon les besoins de ton sport.',
				],
			},
			{
				heading: 'et pour les clubs',
				paragraphs: [
					'Un club peut faire tester toute une équipe en début de saison, pour repérer les points faibles et les asymétries, puis refaire les tests pour suivre la progression.',
					'Pour en parler, écris-moi sur WhatsApp ou découvre la page [Préparation physique](/preparation-physique).',
				],
			},
		],
	},
	{
		slug: 'pourquoi-faire-un-testing-sportif',
		title: 'pourquoi faire un testing sportif ?',
		excerpt:
			'Sprint, saut, force : mesurer ses qualités physiques permet de s’entraîner sur ce qui compte vraiment. Ce qu’on teste au Gym Lab, et ce que ça t’apporte.',
		image: '/images/gym-lab-plateformes.webp',
		date: '2027-01-01',
		dateLabel: '1er janvier 2027',
		readTime: '3 min',
		sections: [
			{
				heading: 'arrêter de deviner',
				paragraphs: [
					'Sans mesure, on s’entraîne souvent au ressenti. Un testing donne des chiffres objectifs : tu sais où tu en es, et tu sais ce qui progresse vraiment.',
				],
			},
			{
				heading: 'ce qu’on mesure au gym lab',
				paragraphs: [
					'Avec le k-power, on mesure la vitesse en musculation et sur des sprints de 10, 20 et 30 m. Avec les plateformes k-deltas, on mesure les sauts : hauteur, temps de vol, temps de contact au sol et force appliquée.',
					'Avec le k-pull, on mesure la force isométrique, ce qui permet de repérer les asymétries entre le côté gauche et le côté droit.',
				],
			},
			{
				heading: 'ce que ça t’apporte',
				paragraphs: [
					'Un rapport PDF avec tes résultats et des recommandations personnalisées. Tu sais sur quoi travailler en priorité, et tu peux refaire les tests quelques mois plus tard pour vérifier tes progrès.',
					'C’est utile pour les athlètes, les joueurs de club, les équipes entières, mais aussi pour toute personne curieuse de connaître ses vraies capacités.',
				],
			},
		],
	},

	{
		slug: 'le-fitness-est-dangereux',
		title: 'le fitness est dangereux',
		excerpt:
			'À en croire certains médias, le fitness serait dangereux pour la santé. L’article défend l’idée inverse : la musculation est une base utile, à condition d’être pratiquée sainement et encadrée.',
		image: '/images/souleve-de-terre.webp',
		date: '2025-07-16',
		dateLabel: '16 juillet 2025',
		readTime: '5 min',
		sections: [
			{
				heading: 'la croissance',
				paragraphs: [
					'La croissance est largement prédéterminée génétiquement. Contrairement à une croyance tenace, la musculation ne ralentit pas la croissance.',
					'Les douleurs liées à la croissance existent même sans pratique sportive, et la musculation encadrée peut être moins risquée que beaucoup de sports explosifs.',
				],
			},
			{
				heading: 'le poids du corps',
				paragraphs: [
					'L’absence de charge externe ne rend pas automatiquement un exercice plus sûr. Une traction ou un poirier peuvent imposer une charge importante au corps.',
					'Le bon raisonnement consiste à analyser chaque mouvement au cas par cas, avec ou sans charge, plutôt qu’à diaboliser le travail avec poids.',
				],
			},
			{
				heading: 'la préparation physique',
				paragraphs: [
					'La musculation devient facilement acceptable dès qu’on la renomme préparation physique, alors qu’il s’agit du même travail de fond.',
					'Elle prépare autant aux exigences d’un sport qu’aux efforts du quotidien. Selon l’article, c’est un outil de santé autant qu’un outil de performance.',
				],
			},
			{
				heading: 'conclusion',
				paragraphs: [
					'La musculation peut être pratiquée à tout âge si la pratique reste saine, encadrée et adaptée à la personne.',
				],
			},
		],
	},
	{
		slug: 'le-physique-des-reseaux',
		title: 'le physique des réseaux',
		excerpt:
			'Les réseaux sociaux montrent des physiques impressionnants, mais l’image, la génétique et parfois le dopage faussent souvent la comparaison. L’article invite à choisir des modèles réalistes.',
		image: '/images/coaching-studio.webp',
		date: '2025-05-12',
		dateLabel: '12 mai 2025',
		readTime: '5 min',
		sections: [
			{
				heading: 'les photos',
				paragraphs: [
					'Une photo dépend d’un angle, d’une lumière, d’un timing et parfois de retouches. Elle ne représente pas forcément le physique réel du quotidien.',
					'Pour évaluer quelqu’un plus justement, mieux vaut regarder des vidéos naturelles, à la lumière du jour et hors contexte de pose ou de congestion musculaire.',
				],
			},
			{
				heading: 'la génétique',
				paragraphs: [
					'Choisir un modèle totalement différent de soi peut conduire à poursuivre un objectif inaccessible.',
					'La taille, les insertions musculaires, la densité osseuse ou encore le type de fibres influencent fortement le résultat possible. Mieux vaut viser un modèle réaliste.',
				],
			},
			{
				heading: 'le dopage',
				paragraphs: [
					'Le dopage ne concerne pas uniquement le haut niveau et n’est pas toujours visible. Certains physiques exceptionnels reposent aussi sur des produits dopants.',
					'L’article ne moralise pas, mais insiste sur la prudence : un modèle spectaculaire n’est pas toujours un modèle atteignable naturellement.',
				],
			},
			{
				heading: 'conclusion',
				paragraphs: [
					'Entre l’image publiée et la réalité, il y a souvent un écart. La constance, la rigueur et la patience restent les vraies bases.',
				],
			},
		],
	},
];

const EN: BlogPost[] = [
	{
		slug: 'coach-independant-louer-une-salle',
		title: 'independent coach: why rent a gym by the hour',
		excerpt:
			'Are you an independent coach or personal trainer in the Geneva area? Renting a studio by the hour instead of a space all year round: benefits, questions to ask and what Gym Room offers in Versoix.',
		image: '/images/studio-nuit.webp',
		date: '2027-01-02',
		dateLabel: '2 January 2027',
		readTime: '4 min',
		sections: [
			{
				heading: 'the venue headache',
				paragraphs: [
					'When you start out as an independent coach, the question of where to train comes up fast. Outdoor or home coaching has its limits, big gyms don’t always accept outside coaches, and leasing a space all year means fixed rent, equipment to buy and a heavy commitment.',
				],
			},
			{
				heading: 'rent by the hour: pay for what you use',
				paragraphs: [
					'Hourly rental solves this: you only pay for the slots you coach. No monthly rent, no equipment to finance, no commitment. It is ideal to get started, to complement outdoor coaching or for clients who want a private setting.',
				],
			},
			{
				heading: 'what to check',
				paragraphs: [
					'Before choosing a gym, check a few points: is the studio private during your session or shared? Does the equipment cover your usual sessions (rack, bars, dumbbells, cardio)? Is there a changing room and shower for your clients? Is it easy for them to get to? And is booking simple?',
				],
			},
			{
				heading: 'what gym room offers',
				paragraphs: [
					'In Versoix, about 15 minutes from Geneva, Gym Room rents by the hour: CHF 60.– per session, from CHF 30.– with packs. During your slot the studio is reserved for you and your clients, with a rack and cable station, bars, adjustable dumbbells, bench, bike, rower, treadmill, small equipment, changing room and shower.',
					'You keep your clients, your rates and your method. To see the packs or book, visit the [Studio rental](/location-coach) page.',
				],
			},
		],
	},

	{
		slug: 'resolutions-remise-en-forme',
		title: 'new year’s resolutions: how to stick to getting fit',
		excerpt:
			'January is the month of resolutions… and February the month of giving up. Five simple tips to get back in shape this year and keep it going.',
		image: '/images/studio-velo-selle.webp',
		date: '2027-01-01',
		dateLabel: '1 January 2027',
		readTime: '4 min',
		sections: [
			{
				heading: '1. a precise goal',
				paragraphs: [
					'“Get back into sport” is too vague to stick to. “Train twice a week until the end of March” or “run 5 km non-stop in June” gives a clear direction and a way to check you are progressing.',
				],
			},
			{
				heading: '2. start small',
				paragraphs: [
					'The classic January mistake: five sessions in the first week, huge soreness, then nothing. Two well-done sessions a week are plenty to progress when you are starting again.',
				],
			},
			{
				heading: '3. fixed slots',
				paragraphs: [
					'Motivation varies, your calendar much less. Block your sessions like appointments: same days, same times. After a few weeks, it becomes a habit.',
				],
			},
			{
				heading: '4. strength first',
				paragraphs: [
					'To lose weight as well as to feel better, strength training is a solid foundation: it strengthens the body, protects the joints and helps keep the results. Cardio comes on top.',
				],
			},
			{
				heading: '5. don’t go it alone',
				paragraphs: [
					'A coach, a training partner or a tracked programme changes everything: someone is waiting for you, corrects your movements and adapts what comes next. It is often the difference between giving up in February and being proud of yourself in June.',
					'At the Gym Room studio in Versoix, between Geneva, Terre Sainte and Nyon, I coach [privately, as a duo](/remise-en-forme) or [remotely](/programme). Message me to talk about it.',
				],
			},
		],
	},

	{
		slug: 'histoire-de-gym-room',
		title: 'the story of gym room',
		excerpt:
			'How Gym Room, the private coaching studio in Versoix, came to be: the wish for a calm, well-equipped place dedicated to training, fifteen minutes from Geneva.',
		image: '/images/studio-hex.webp',
		date: '2027-01-01',
		dateLabel: '1 January 2027',
		readTime: '4 min',
		sections: [
			{
				heading: 'the starting point',
				paragraphs: [
					'For years, I coached in fitness clubs and on athletics tracks. I learned a lot, but one thing kept coming back: it is hard to coach someone well amid noise, crowds and queues for machines.',
					'I wanted a place where every session happens in calm, with all the equipment at hand, and where clients feel at ease as soon as they walk in.',
				],
			},
			{
				heading: 'small space, big impact',
				paragraphs: [
					'In July 2025, I opened Gym Room at Avenue Choiseul 19a in Versoix. The studio is deliberately compact: a strength room of about 20 m², a cardio area and a changing room with a shower.',
					'Our motto, “small space, big impact”, sums it up: you do not need a thousand machines to progress, but quality equipment, a clear plan and a coach present at every rep.',
				],
			},
			{
				heading: 'one studio, three uses',
				paragraphs: [
					'Gym Room first hosts my private and duo coaching sessions, for fitness, strength training, strength & conditioning and athletics.',
					'The studio is also rented to other independent coaches, who can train their own clients without paying monthly rent. And the Gym Lab measures strength, speed and jump with precision tools.',
				],
			},
			{
				heading: 'and now',
				paragraphs: [
					'The goal is the same as on day one: to offer Versoix and the Geneva region a place to train seriously, in a simple and friendly atmosphere.',
					'To discover the studio, book a session online or message me on WhatsApp.',
				],
			},
		],
	},
	{
		slug: 'mon-parcours-du-400m-haies-au-coaching',
		title: 'my path: from the 400 m hurdles to coaching',
		excerpt:
			'Swiss elite-level athlete over 400 m and 400 m hurdles, then a coach in Versoix for ten years: the path that led me to open Gym Room.',
		image: '/images/sprint-titouan-carre.webp',
		coverImage: '/images/sprint-titouan.webp',
		date: '2027-01-01',
		dateLabel: '1 January 2027',
		readTime: '5 min',
		sections: [
			{
				heading: 'athletics first',
				paragraphs: [
					'It all started on the track. I ran the 400 m and 400 m hurdles up to Swiss elite level, two of the most demanding events in athletics: they take speed, strength, endurance and a strong mind.',
					'The sport taught me training discipline, the importance of recovery and the value of a well-built plan. Everything I apply today with my clients.',
				],
			},
			{
				heading: 'on the other side of the fence',
				paragraphs: [
					'Alongside my career, I started coaching young athletes who shared the same passion. I was a J+S instructor at Versoix Athlétisme for almost ten years.',
					'I then worked as athletics coach and strength & conditioning coach at the International School of Geneva, and ran physical tests for the US Terre Sainte football club.',
				],
			},
			{
				heading: 'the science behind training',
				paragraphs: [
					'To understand what I was doing on the field, I studied sport science at the University of Lausanne (Bachelor) and trained with Swiss Athletics, where I earned the coach B diploma.',
					'This combination of field and university guides how I coach: proven methods, objective measurements and sessions adapted to each person.',
				],
			},
			{
				heading: 'gym room, the culmination',
				paragraphs: [
					'In 2025, I opened my own studio in Versoix. Today I coach people getting back into sport as well as athletes, such as Swiss marathon runner Jasper McDowell.',
					'My goal: that everyone, whatever their level, gets the same seriousness as a high-level athlete.',
				],
			},
		],
	},
	{
		slug: 'musculation-et-athletisme',
		title: 'why strength training makes you faster',
		excerpt:
			'Many athletes fear that strength training will make them heavy. Done well, it is one of the best ways to run faster and get injured less.',
		image: '/images/gym-lab-sprint.webp',
		date: '2027-01-01',
		dateLabel: '1 January 2027',
		readTime: '4 min',
		sections: [
			{
				heading: 'running is applying force',
				paragraphs: [
					'With every stride, your foot stays on the ground for only a fraction of a second. The more force you can apply in that short time, the further and faster you propel yourself.',
					'Strength training builds exactly that: stronger muscles and a nervous system that recruits them faster.',
				],
			},
			{
				heading: 'strength, then power',
				paragraphs: [
					'First we build a strength base with movements such as squats, deadlifts and lunges. Then we turn it into power with faster exercises: jumps, throws, short sprints.',
					'The aim is not to gain size, but to become stronger relative to your body weight.',
				],
			},
			{
				heading: 'fewer injuries',
				paragraphs: [
					'Strong hamstrings, calves and core handle the repeated impacts of running better. Targeted strengthening is one of the best insurances against common running injuries.',
				],
			},
			{
				heading: 'measure to progress',
				paragraphs: [
					'At the [Gym Lab](/gym-lab), we measure 10, 20 and 30 m sprints, jump height and strength. These benchmarks show whether the preparation is paying off and where to focus.',
					'Whether you are a sprinter, a distance runner or a footballer, well-dosed strength work alongside your club will help you get faster.',
				],
			},
		],
	},
	{
		slug: 'preparation-physique-c-est-quoi',
		title: 'what is strength & conditioning?',
		excerpt:
			'Strength, speed, endurance, mobility: strength & conditioning builds the qualities your sport needs. What it is, and who it is for.',
		image: '/images/halteres-rack.webp',
		date: '2027-01-01',
		dateLabel: '1 January 2027',
		readTime: '4 min',
		sections: [
			{
				heading: 'a simple definition',
				paragraphs: [
					'Strength & conditioning covers everything that makes the body better able to play a sport: strength, speed, power, endurance, mobility and resistance to injury.',
					'It does not replace the technical training of your sport. It complements it, so you can train more, better and for longer.',
				],
			},
			{
				heading: 'who is it for?',
				paragraphs: [
					'For athletes and club players who want to step up, of course. But also for recreational athletes preparing a goal: a race, a ski season, a tournament.',
					'And for young people, supervised, age-appropriate conditioning lays solid foundations for the future.',
				],
			},
			{
				heading: 'how it works',
				paragraphs: [
					'It starts with an assessment: your sport, your calendar, your injury history and, if needed, Gym Lab tests. Then we build a plan in cycles that ramps up before key events.',
					'Sessions mix strengthening, speed and plyometric work, core and mobility, depending on what your sport needs.',
				],
			},
			{
				heading: 'and for clubs',
				paragraphs: [
					'A club can have a whole team tested at the start of the season to spot weaknesses and asymmetries, then retest to track progress.',
					'To talk about it, message me on WhatsApp or visit the [Strength & conditioning](/preparation-physique) page.',
				],
			},
		],
	},
	{
		slug: 'pourquoi-faire-un-testing-sportif',
		title: 'why get a sports performance test?',
		excerpt:
			'Sprint, jump, strength: measuring your physical qualities lets you train on what really matters. What we test at the Gym Lab, and what you get out of it.',
		image: '/images/gym-lab-plateformes.webp',
		date: '2027-01-01',
		dateLabel: '1 January 2027',
		readTime: '3 min',
		sections: [
			{
				heading: 'stop guessing',
				paragraphs: [
					'Without measurement, we often train by feel. A test gives objective numbers: you know where you stand, and you know what is really improving.',
				],
			},
			{
				heading: 'what we measure at the gym lab',
				paragraphs: [
					'With the k-power, we measure velocity in strength exercises and over 10, 20 and 30 m sprints. With the k-deltas platforms, we measure jumps: height, flight time, ground contact time and applied force.',
					'With the k-pull, we measure isometric strength, which reveals asymmetries between the left and right sides.',
				],
			},
			{
				heading: 'what you get',
				paragraphs: [
					'A PDF report with your results and personalised recommendations. You know what to work on first, and you can retest a few months later to check your progress.',
					'It is useful for athletes, club players and whole teams, but also for anyone curious about their real capabilities.',
				],
			},
		],
	},

	{
		slug: 'le-fitness-est-dangereux',
		title: 'fitness is dangerous',
		excerpt:
			'According to some media, fitness is dangerous for your health. This article argues the opposite: strength training is a useful foundation, provided it is practised healthily and supervised.',
		image: '/images/souleve-de-terre.webp',
		date: '2025-07-16',
		dateLabel: '16 July 2025',
		readTime: '5 min',
		sections: [
			{
				heading: 'growth',
				paragraphs: [
					'Growth is largely predetermined by genetics. Contrary to a stubborn belief, strength training does not slow down growth.',
					'Growing pains exist even without sport, and supervised strength training can be less risky than many explosive sports.',
				],
			},
			{
				heading: 'body weight',
				paragraphs: [
					'The absence of external load does not automatically make an exercise safer. A pull-up or a handstand can place a significant load on the body.',
					'The right approach is to analyse each movement case by case, with or without load, rather than demonising weight training.',
				],
			},
			{
				heading: 'physical preparation',
				paragraphs: [
					'Strength training becomes easily acceptable as soon as it is renamed physical preparation, even though it is the same foundational work.',
					'It prepares you for the demands of a sport as much as for everyday effort. According to the article, it is a health tool as much as a performance tool.',
				],
			},
			{
				heading: 'conclusion',
				paragraphs: [
					'Strength training can be practised at any age as long as the practice stays healthy, supervised and adapted to the person.',
				],
			},
		],
	},
	{
		slug: 'le-physique-des-reseaux',
		title: 'social media physiques',
		excerpt:
			'Social media shows impressive physiques, but image, genetics and sometimes doping often distort the comparison. The article invites you to choose realistic role models.',
		image: '/images/coaching-studio.webp',
		date: '2025-05-12',
		dateLabel: '12 May 2025',
		readTime: '5 min',
		sections: [
			{
				heading: 'photos',
				paragraphs: [
					'A photo depends on an angle, lighting, timing and sometimes retouching. It does not necessarily represent the real everyday physique.',
					'To assess someone more fairly, it is better to look at natural videos, in daylight and outside a posing or pump context.',
				],
			},
			{
				heading: 'genetics',
				paragraphs: [
					'Choosing a model completely different from yourself can lead to pursuing an unreachable goal.',
					'Height, muscle insertions, bone density and fibre type strongly influence the possible result. It is better to aim for a realistic model.',
				],
			},
			{
				heading: 'doping',
				paragraphs: [
					'Doping is not only about elite level and is not always visible. Some exceptional physiques also rely on doping products.',
					'The article does not moralise, but insists on caution: a spectacular model is not always a naturally attainable model.',
				],
			},
			{
				heading: 'conclusion',
				paragraphs: [
					'Between the published image and reality, there is often a gap. Consistency, rigour and patience remain the true foundations.',
				],
			},
		],
	},
];

export function getPosts(lang: Lang): BlogPost[] {
	return lang === 'en' ? EN : FR;
}

export function getPost(slug: string, lang: Lang): BlogPost | undefined {
	return getPosts(lang).find(post => post.slug === slug);
}

/** French posts, used for sitemap and server meta (canonical language). */
export const posts: BlogPost[] = FR;
