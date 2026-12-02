import type { Dict } from './types';

/*
 * English copy. Mirrors ko.ts exactly — the Dict type will fail the build if a
 * key drifts, which is the cheapest way to keep two languages in sync.
 *
 * Written for KAIST's international students, so it names 카포전 as the
 * "KAIST-POSTECH Science War", the event's official English name (it is on
 * the 2026 stage banner), rather than assuming it.
 *
 * "KAIST-\u2060POSTECH" in visible copy: U+2060 (word joiner) after the
 * hyphen stops a line breaking inside the name ("KAIST-" / "POSTECH") on
 * narrow screens. It renders as nothing. meta keeps the plain spelling for
 * search snippets.
 *
 * Translated from the club's own Korean rewrite (2026-11-06), line for line:
 * when ko.ts changes, change the matching line here. The hero title is the
 * club's pick ("For victory").
 */
export const en: Dict = {
	meta: {
		title: 'Vlab: KAIST AI & Science Quiz Club',
		description:
			'Vlab, the KAIST AI & Science Quiz club. We compete in the AI and Science Quiz events of the KAIST-POSTECH Science War. In 2026 we won both: the AI event 2–0 and the Science Quiz 280–210.',
		ogAlt: 'Vlab: the club that wins the KAIST-POSTECH Science War'
	},
	nav: {
		teams: 'Teams',
		projects: 'Projects',
		life: 'Life',
		history: 'History',
		join: 'Join',
		skipToContent: 'Skip to content',
		menu: 'Open menu',
		close: 'Close menu',
		language: 'Language',
		themeToLight: 'Switch to light theme',
		themeToDark: 'Switch to dark theme'
	},
	hero: {
		badge: 'Recruiting new members',
		badgeClosed: 'New members',
		title: 'KAIST-\u2060POSTECH Science War',
		titleAccent: 'For victory',
		lead: 'A KAIST science and engineering club in the AI and Science Quiz events of the KAIST-\u2060POSTECH Science War\nFounded in 2022, 29 members today\nWon both the AI event and the Science Quiz in 2026',
		ctaPrimary: 'Join',
		ctaSecondary: 'See projects',
		imageAlt:
			'Vlab members in matching blue T-shirts cheering in front of the KAIST-\u2060POSTECH Science War stage after the 2026 finals',
		photoSlot: 'Our 2026 group photo goes here'
	},
	kapo: {
		heading: 'KAIST-\u2060POSTECH Science War 2026',
		when: '18–19 September, at POSTECH in Pohang. We won every event we entered.',
		us: 'KAIST',
		them: 'POSTECH',
		won: 'Won',
		lost: 'Lost',
		watch: 'Watch the broadcast',
		credit: 'Images: broadcast frames (POSTECH PBS, KAIST VOK)',
		matches: [
			{
				id: 'ai',
				event: 'AI event',
				score: [2, 0],
				format: 'Mario Kart Wii, best of three',
				body: 'An AI we trained ourselves drives the kart on its own. We took rounds one and two back to back for a clean win.',
				image: 'kapo-2026-ai',
				imageAlt:
					'Broadcast of the 2026 AI event: Mario Kart Wii split four ways, each kart driven by one school’s AI.',
				video: 'https://www.youtube.com/watch?v=EzsDPWexwCY'
			},
			{
				id: 'quiz',
				event: 'Science Quiz',
				score: [280, 210],
				format: 'Quiz + rock-paper-scissors chess',
				body: 'The team that answers correctly moves a piece on the chessboard. KAIST won 280 to 210.',
				image: 'kapo-2026-quiz',
				imageAlt:
					'The 2026 Science Quiz stage. The board in the middle shows the final score, KAIST 280 to POSTECH 210, with the two teams seated either side.',
				video: 'https://www.youtube.com/watch?v=RiqVfV2Fxsk'
			}
		],
		record: {
			heading: 'All-time record',
			event: 'Event',
			overall: 'Overall',
			ai: 'AI event',
			quiz: 'Science Quiz',
			total: '{w}–{l}',
			years: [
				{ year: 2026, ai: 'win', quiz: 'win' },
				{ year: 2025, ai: 'win', quiz: 'loss' },
				{ year: 2024, ai: 'loss', quiz: 'win' },
				{ year: 2023, ai: 'loss', quiz: 'win' },
				{ year: 2022, ai: 'win', quiz: 'win' }
			]
		}
	},
	teams: {
		heading: 'The AI team and the Science Quiz team',
		lead: 'Vlab has two teams: the AI team and the Science Quiz team. The AI team works to build smarter AI, and the Science Quiz team works to know more.',
		quiz: {
			name: 'Science Quiz Team',
			tagline: 'The team that prepares science across every field, plus game strategy',
			body: 'We study for questions from maths, physics, chemistry, biology and computer science, with no fixed syllabus. And we work out strategy for the game that runs alongside the quiz.',
			points: [
				'Regular sessions on past papers and practice problems',
				'Our own database of past questions and everything worth studying',
				'Playing the game ourselves to find strategies that win'
			],
			imageAlt:
				'The 2026 Science Quiz stage, the board showing the final score: KAIST 280, POSTECH 210.'
		},
		ai: {
			name: 'AI Team',
			tagline: 'The team that builds AI to win the game',
			body: 'The game in the AI event changes every year, from simple board games to Rocket League and Mario Kart. We train our AI with a range of learning methods.',
			points: [
				'Once the game is announced, we do it all ourselves, from the training environment to the finished AI',
				'We also run seminars anyone can follow to build AI knowledge and experience'
			],
			imageAlt:
				'Broadcast of the 2026 AI event: Mario Kart Wii split four ways, each kart driven by one school’s AI.'
		}
	},
	projects: {
		heading: 'What we have built so far',
		lead: 'The games of the AI event, the competitions we enter, and what we build for ourselves.',
		groups: {
			game: {
				heading: 'Games we have played',
				lead: 'The AI event changes its game every year. We build the training environment and the agent ourselves.'
			},
			competition: { heading: 'Competitions' },
			other: { heading: 'Other projects' }
		},
		items: [
			{
				id: 'mariokart',
				group: 'game',
				name: 'Mario Kart Wii',
				tagline: '2026 AI event · won 2–0',
				body: 'We built the training environment ourselves on top of the Dolphin emulator. It reads the kart, item and hazard state straight from game memory, and rewards swap in from a config file. A Transformer policy that takes on-screen objects as tokens was trained with PPO, and we raced a separately tuned model for each group of courses.',
				tags: ['PPO', 'Transformer', 'Dolphin'],
				image: 'kapo-2026-ai',
				imageAlt:
					'Broadcast of the 2026 AI event: Mario Kart Wii split four ways, each kart driven by one school’s AI.',
				featured: true
			},
			{
				id: 'rocketleague',
				group: 'game',
				name: 'Rocket League',
				tagline: '2025 AI event · won 3–0',
				body: 'The final model started from behaviour cloning on match data that mixed the play of several of our models, then was fine-tuned with PPO. Training ran on our own framework built on rlgym-ppo, with self-play across many parallel environments, and models played each other in an internal rating league.',
				tags: ['Behaviour cloning', 'PPO', 'Self-play']
			},
			{
				id: 'melee',
				group: 'game',
				name: 'Super Smash Bros. Melee',
				tagline: '2024 AI event',
				body: 'A PPO self-play league running on Dolphin and libmelee, alongside a model trained on replays and a rule-based agent.',
				tags: ['PPO', 'Self-play', 'Supervised learning']
			},
			{
				id: 'loq',
				group: 'game',
				name: 'Loq',
				tagline: '2023 AI event',
				body: 'Loq (League of Quoridor), a board game built on Quoridor. We wrote a multithreaded MCTS in C++ and trained a neural network by self-play.',
				tags: ['MCTS', 'Self-play', 'C++']
			},
			{
				id: 'puoribor',
				group: 'game',
				name: 'Puoribor',
				tagline: '2022 AI event',
				body: 'A board game built on Quoridor. We wrote a match server and a web client, collected game records, and trained an agent that pairs MCTS with a neural network.',
				tags: ['MCTS', 'Neural networks', 'Python']
			},
			{
				id: 'kapo',
				group: 'competition',
				name: 'KAIST-\u2060POSTECH Science War',
				tagline: '2022–2026',
				body: 'Every September we enter the AI event and the Science Quiz. In 2026 we won both. Each year’s result is in the history.',
				tags: ['AI event', 'Science Quiz']
			},
			{
				id: 'rlbot-2025',
				group: 'competition',
				name: 'RLBot Championship 2025',
				tagline: 'Reached the ML finals',
				body: 'An international Rocket League bot competition. Our reinforcement-learning bot made the finals of the machine learning division.',
				tags: ['Rocket League', 'International']
			},
			{
				id: 'isttech-2026-blackout',
				group: 'competition',
				name: '2026 IST-TECH · BlackOut',
				tagline: 'Winner',
				body: 'We ported the rules of the Unity game BlackOut to a bit-exact parallel simulator in C++ to train far faster, and built the agent with PPO league training.',
				tags: ['PPO', 'Multi-agent', 'C++']
			},
			{
				id: 'isttech-2026-datathon',
				group: 'competition',
				name: '2026 IST-TECH IT ARENA DATATHON',
				tagline: '1st and 3rd place',
				body: 'Sound event detection on FPS game audio: finding gunshots, reloads, footsteps and more in 20 ms frames. Two Vlab teams took first and third.',
				tags: ['Audio', 'Datathon']
			},
			{
				id: 'isttech-2025',
				group: 'competition',
				name: '2025 IST-TECH AI Video Game Project',
				tagline: 'Winner',
				body: 'Agents race through the game Immortal Suffering, defeating enemies on the way to the goal as fast as they can.',
				tags: ['Reinforcement learning', 'Game AI']
			},
			{
				id: 'nn101',
				group: 'other',
				name: 'NN101',
				tagline: 'A deep learning course for new members',
				body: 'Regression first, then classification, MLPs, CNNs, RNNs and Transformers. Materials and assignments go out weekly, with live sessions alongside. It became the AI Winter Camp in January 2026.',
				tags: ['Teaching', 'Curriculum']
			},
			{
				id: 'pikachu',
				group: 'other',
				name: 'Pikachu Volleyball',
				tagline: 'A reinforcement learning project for new members',
				body: 'Set in the classic game Pikachu Volleyball: new members design their own reward functions and train an agent with PPO self-play.',
				tags: ['Teaching', 'PPO']
			},
			{
				id: 'servers',
				group: 'other',
				name: 'Club GPU servers',
				tagline: 'Shared training machines and a monitoring bot',
				body: 'We run several GPU servers that members share. Each one reports its usage, and a Discord bot shows who is using what.',
				tags: ['Infrastructure', 'Discord bot']
			},
			{
				id: 'vlms',
				group: 'other',
				name: 'VLMS',
				tagline: 'Our learning archive',
				body: 'Seminar material and worked concepts, built into a public wiki with Quartz.',
				tags: ['Archive', 'Wiki']
			}
		]
	},
	history: {
		heading: 'History',
		lead: 'From 2022 to now',
		entries: [
			{
				date: '2026',
				title: '2026 IST-TECH: won BlackOut, 1st and 3rd at the datathon',
				body: 'Won the BlackOut AI competition. At the IT ARENA DATATHON, two teams took first and third.',
				highlight: true
			},
			{
				date: '2026.09',
				title: '2026 KAIST-\u2060POSTECH Science War: won the AI event and the Science Quiz',
				body: 'The AI event (Mario Kart Wii) 2–0, the Science Quiz 280–210. From 2023 to 2025 we took one event a year; this time it was both.',
				highlight: true
			},
			{
				date: '2026.01',
				title: 'AI Winter Camp',
				body: 'Six weeks, running from regression through to Transformers.',
				highlight: true
			},
			{
				date: '2025.09',
				title: '2025 KAIST-\u2060POSTECH Science War: won the AI event',
				body: 'Beat POSTECH 3–0 in the AI event. Lost the Science Quiz.',
				highlight: true
			},
			{
				date: '2025',
				title: 'Won the 2025 IST-TECH AI Video Game Project',
				body: 'Our agent reached the goal fastest in the game Immortal Suffering.',
				highlight: true
			},
			{
				date: '2025',
				title: 'RLBot Championship 2025: reached the ML finals',
				body: 'Our Rocket League bot made it to the machine learning finals of an international competition.'
			},
			{
				date: '2024.09',
				title: '2024 KAIST-\u2060POSTECH Science War: won the Science Quiz',
				body: 'Took the Science Quiz, lost the AI event.'
			},
			{
				date: '2023.09',
				title: '2023 KAIST-\u2060POSTECH Science War: won the Science Quiz',
				body: 'Took the Science Quiz, lost the AI event.'
			},
			{ date: '2022.09', title: 'Won both the Science Quiz and the AI event', highlight: true },
			{ date: '2022.04', title: 'Vlab founded' }
		]
	},
	life: {
		heading: 'Beyond the KAIST-\u2060POSTECH Science War',
		lead: 'We gather in the club room a lot, stay up all night, and go out together.',
		captions: [
			{
				title: 'Practice',
				alt: 'Vlab members preparing for the KAIST-\u2060POSTECH Science War in the club room, laptops and a whiteboard'
			},
			{
				title: 'Culture Festival',
				alt: 'Members gathered in front of the Vlab booth at the KAIST student culture festival'
			},
			{
				title: 'Strawberry Party',
				alt: 'Vlab members sharing strawberries on the spring campus lawn under cherry blossoms'
			},
			{
				title: 'Team Dinner',
				alt: 'Vlab members grilling and sharing a meal together at night'
			},
			{
				title: 'Spring Picnic',
				alt: 'Vlab members gathered together on a picnic mat on the KAIST campus lawn'
			}
		],
		upcoming: [
			{ title: 'Festival booth: play against our AI' },
			{ title: 'Vlab photo booth' },
			{ title: "Our own Ren'Py game" }
		],
		photoPending: 'Photo coming soon'
	},
	join: {
		heading: 'We are looking for people',
		lead: 'If you don’t mind holding on to one problem for a long time, you are welcome here',
		body: 'Any major. For the AI team, CS101 is enough to start. For the Science Quiz team, loving science is enough. Learn the rest once you join. If you have questions, please email us.',
		cta: 'Apply',
		ctaNote: 'Opens a Google Form.',
		ctaHref: 'https://forms.gle/AAHfwuAT4VVEYmBG6',
		closed: 'Recruiting is closed right now',
		closedNote: 'When recruiting opens, this button takes you straight to the form.',
		imageAlt:
			'Vlab members in matching blue T-shirts cheering with the award in front of the stage after the 2026 KAIST-\u2060POSTECH Science War',
		photoSlot: 'Our 2026 award photo goes here',
		channels: [
			{
				label: 'Email',
				value: 'kaist.victorylab@gmail.com',
				href: 'mailto:kaist.victorylab@gmail.com'
			},
			{ label: 'GitHub', value: 'vlab-kaist', href: 'https://github.com/vlab-kaist' },
			{
				label: 'Instagram',
				value: '@vlab.kaist',
				href: 'https://www.instagram.com/vlab.kaist/'
			}
		]
	},
	sponsors: {
		heading: 'Supported by',
		contact: {
			heading: 'Interested in sponsoring us?',
			body: 'We look forward to hearing from companies that want to support Vlab.',
			label: 'Ask about sponsorship',
			href: 'mailto:kaist.victorylab@gmail.com?subject=Vlab%20sponsorship'
		},
		items: [
			{
				name: 'The Dimension Company',
				logo: 'dimension.png',
				logoDark: 'dimension-dark.png',
				// A 7:1 one-line lockup: at the 38px default it hits the 240px
				// max-width cap, and 30px puts it at the same width as the KAIST mark.
				height: 30,
				href: 'https://dimension.company/'
			},
			{
				name: 'Jane Street',
				logo: 'jane-street.png',
				logoDark: 'jane-street-blue.png',
				height: 56,
				href: 'https://www.janestreet.com/'
			},
			{
				name: 'KAIST School of Computing',
				logo: 'kaist-cs.png',
				logoDark: 'kaist-cs-reverse.png',
				href: 'https://cs.kaist.ac.kr/'
			},
			{
				name: 'Elice',
				logo: 'elice.png',
				href: 'https://elice.io/'
			}
		]
	},
	footer: {
		blurb: 'KAIST AI & Science Quiz club',
		email: 'kaist.victorylab@gmail.com',
		copyright: '© {year} Vlab. All rights reserved.',
		builtBy: 'Made by {authors}',
		links: [
			{ label: 'GitHub', href: 'https://github.com/vlab-kaist', external: true },
			{ label: 'Instagram', href: 'https://www.instagram.com/vlab.kaist/', external: true },
			{ label: 'Join', href: '/join/' }
		]
	},
	notFound: {
		title: 'Page not found',
		body: 'The address may have changed, or the page is gone.',
		cta: 'Back home'
	}
};
