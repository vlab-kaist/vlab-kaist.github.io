import type { Dict } from './types';

/*
 * Korean copy — the source of truth. en.ts mirrors this shape.
 *
 * Team ordering: 인공지능 first, 과학퀴즈 second, everywhere the two are named
 * together (meta, hero, teams, join, footer). The club asked for it. If you add
 * copy that names both, follow it.
 *
 * The 카포전 record below came from the club directly (2023–2025) and, for
 * 2026, from the broadcast itself: the AI stream ends on a "2 : 0" card and
 * the quiz stream on "280 : 210". Both match the press (한국경제, 2026-09-20).
 * 2022 is still the old site's claim — see CONTENT-TODO.md.
 *
 * Voice: the club's own. Most of this copy was rewritten by the club by hand
 * (2026-11-06) — a mix of 개조식 lines and 습니다체 sentences, page by page.
 * Treat it as written, not drafted: when changing a line, match the register
 * of the lines around it rather than normalising the whole page.
 */
export const ko: Dict = {
	meta: {
		title: 'Vlab: KAIST 인공지능 · 과학퀴즈 학술동아리',
		description:
			'KAIST 인공지능·과학퀴즈 학술동아리 Vlab. 카포전 AI 종목과 과학퀴즈 출전. 2026년 AI 종목 2:0, 과학퀴즈 280:210으로 두 종목 모두 승리.',
		ogAlt: 'Vlab: 카포전을 이기는 동아리'
	},
	nav: {
		teams: '팀',
		projects: '프로젝트',
		life: '생활',
		history: '연혁',
		join: '함께하기',
		skipToContent: '본문 바로가기',
		menu: '메뉴 열기',
		close: '메뉴 닫기',
		language: '언어',
		themeToLight: '밝은 테마로 바꾸기',
		themeToDark: '어두운 테마로 바꾸기'
	},
	hero: {
		badge: '신입 부원 모집 중',
		badgeClosed: '신입 부원 모집',
		title: '카포전',
		titleAccent: '승리를 위하여',
		// The \n is a deliberate line break (the lead is `white-space: pre-line`):
		// identity on one line, facts on the next. Left to wrap on its own,
		// the break landed between "2022년" and "창설".
		lead: '카포전 AI 종목과 과학퀴즈에 나가는 KAIST 이공학술동아리\n2022년 창설, 현재 부원 29명\n2026년 카포전 AI, 과학퀴즈 모두 승리',
		ctaPrimary: '함께하기',
		ctaSecondary: '프로젝트 보기',
		imageAlt:
			'2026 카포전이 끝난 뒤 학생대제전 무대 앞에서 파란 티셔츠를 맞춰 입고 주먹을 쥐며 환호하는 Vlab 부원들',
		photoSlot: '2026 단체 사진 들어갈 자리'
	},
	kapo: {
		heading: '2026 카포전',
		when: '9월 18–19일, 포항 POSTECH. 출전한 종목 모두 승리.',
		us: 'KAIST',
		them: 'POSTECH',
		won: '승',
		lost: '패',
		watch: '중계 다시보기',
		credit: '사진: 중계 화면 (POSTECH 방송국 PBS, KAIST 방송국 VOK)',
		matches: [
			{
				id: 'ai',
				event: 'AI 종목',
				score: [2, 0],
				format: '마리오카트 Wii, 3판 2선승',
				body: '직접 학습시킨 AI가 스스로 카트를 운전. 1, 2라운드를 연달아 따내며 완벽한 승리',
				image: 'kapo-2026-ai',
				imageAlt:
					'2026 카포전 AI 종목 중계 화면. 마리오카트 Wii 화면 네 개가 나뉘어 있고, 양교 AI가 각자 카트를 몰고 있다.',
				video: 'https://www.youtube.com/watch?v=EzsDPWexwCY'
			},
			{
				id: 'quiz',
				event: '과학퀴즈',
				score: [280, 210],
				format: '퀴즈 + 가위바위보 체스',
				body: '문제를 맞힌 팀이 체스판 위 말을 움직이는 방식. 280 vs 210으로 KAIST 승리',
				image: 'kapo-2026-quiz',
				imageAlt:
					'2026 카포전 과학퀴즈 무대. 가운데 전광판에 KAIST 280, POSTECH 210 최종 점수가 떠 있고 양쪽에 두 학교 팀이 앉아 있다.',
				video: 'https://www.youtube.com/watch?v=RiqVfV2Fxsk'
			}
		],
		record: {
			heading: '역대 전적',
			event: '종목',
			overall: '통산',
			ai: 'AI 종목',
			quiz: '과학퀴즈',
			total: '{w}승 {l}패',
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
		heading: '인공지능팀과 과학퀴즈팀',
		lead: 'Vlab에는 인공지능팀과 과학퀴즈팀이 존재합니다. 인공지능팀은 더 똑똑한 AI를 만들기 위해, 과학퀴즈팀은 더 많은 지식을 얻기 위해 노력합니다.',
		quiz: {
			name: '과학퀴즈팀',
			tagline: '다양한 분야의 과학 지식과 게임 전략을 준비하는 팀',
			body: '수물화생정 모든 과목에서 정해진 범위 없이 출제되는 문제를 풀기 위해 공부합니다. 또한 같이 진행되는 게임을 이기기 위한 전략 탐구까지.',
			points: [
				'주기적으로 기출, 연습 문제 풀이',
				'현재까지의 기출과 공부할 내용이 담겨 있는 고유의 데이터베이스',
				'직접 게임을 해보며 이기기 위한 게임 전략 탐색'
			],
			imageAlt: '2026 카포전 과학퀴즈 무대. 전광판에 KAIST 280, POSTECH 210 최종 점수가 떠 있다.'
		},
		ai: {
			name: '인공지능팀',
			tagline: '게임을 이기는 AI를 직접 만드는 팀',
			body: 'AI 경기에서 진행하는 게임은 매년 달라집니다. 간단한 보드게임부터 로켓리그, 마리오카트 같은 게임까지. 다양한 학습 방법을 통해 AI를 훈련시킵니다.',
			points: [
				'게임이 공개되면 그에 따른 학습 환경 제작부터 완성된 AI까지 모두 진행합니다',
				'누구나 따라오며 AI 지식 및 경험을 쌓을 수 있는 세미나도 진행합니다'
			],
			imageAlt:
				'2026 카포전 AI 종목 중계 화면. 마리오카트 Wii 화면 네 개에서 양교 AI가 카트를 몰고 있다.'
		}
	},
	projects: {
		heading: '지금까지 만들어온 것',
		lead: '카포전 AI 종목에 나온 게임부터 외부 대회, 동아리 안에서 쓰는 것까지.',
		groups: {
			game: {
				heading: '해본 게임',
				lead: '매년 바뀌는 카포전 AI 종목 게임. 학습 환경부터 에이전트까지 직접 만듭니다.'
			},
			competition: { heading: '참여한 대회' },
			other: { heading: '그 외 프로젝트' }
		},
		items: [
			{
				id: 'mariokart',
				group: 'game',
				name: '마리오카트 Wii',
				tagline: '2026 카포전 AI 종목 · 2:0 승',
				body: 'Dolphin 에뮬레이터 위에 학습 환경을 직접 만들었습니다. 게임 메모리에서 카트·아이템·장애물 상태를 읽어 오고, 보상은 설정 파일로 갈아 끼울 수 있게 했습니다. 화면 속 물체를 토큰으로 받는 Transformer 정책을 PPO로 학습하고, 코스 그룹마다 따로 다듬은 모델로 출전했습니다.',
				tags: ['PPO', 'Transformer', 'Dolphin'],
				image: 'kapo-2026-ai',
				imageAlt:
					'2026 카포전 AI 종목 중계 화면. 마리오카트 Wii 화면 네 개에서 양교 AI가 카트를 몰고 있다.',
				featured: true
			},
			{
				id: 'rocketleague',
				group: 'game',
				name: '로켓리그',
				tagline: '2025 카포전 AI 종목 · 3:0 승',
				body: '여러 모델의 플레이를 섞은 대전 데이터로 behavior cloning 사전학습을 하고, 그 정책을 PPO로 fine-tuning해 최종 모델을 만들었습니다. 학습은 rlgym-ppo를 바탕으로 직접 만든 프레임워크에서 수많은 병렬 환경과 self-play로 돌렸고, 모델끼리는 내부 레이팅 리그에서 겨뤘습니다.',
				tags: ['Behavior cloning', 'PPO', 'Self-play']
			},
			{
				id: 'melee',
				group: 'game',
				name: '대난투 Melee',
				tagline: '2024 카포전 AI 종목',
				body: 'Dolphin과 libmelee 위에서 PPO self-play 리그를 돌렸습니다. 리플레이로 지도학습한 모델과 규칙 기반 에이전트도 함께 만들었습니다.',
				tags: ['PPO', 'Self-play', '지도학습']
			},
			{
				id: 'loq',
				group: 'game',
				name: 'Loq',
				tagline: '2023 카포전 AI 종목',
				body: 'Quoridor를 변형한 보드게임 Loq(League of Quoridor). C++로 멀티스레드 MCTS를 직접 짜고, self-play로 신경망을 학습했습니다.',
				tags: ['MCTS', 'Self-play', 'C++']
			},
			{
				id: 'puoribor',
				group: 'game',
				name: 'Puoribor',
				tagline: '2022 카포전 AI 종목',
				body: 'Quoridor를 변형한 보드게임. 경기 서버와 웹 클라이언트를 만들고, 기보를 모아 MCTS와 신경망을 결합한 에이전트를 학습했습니다.',
				tags: ['MCTS', '신경망', 'Python']
			},
			{
				id: 'kapo',
				group: 'competition',
				name: '카포전',
				tagline: 'KAIST-POSTECH 학생대제전 · 2022–2026',
				body: '매년 9월 AI 종목과 과학퀴즈에 출전합니다. 2026년에는 두 종목 모두 이겼습니다. 연도별 결과는 연혁에 있습니다.',
				tags: ['AI 종목', '과학퀴즈']
			},
			{
				id: 'rlbot-2025',
				group: 'competition',
				name: 'RLBot Championship 2025',
				tagline: 'ML 부문 결승 진출',
				body: '로켓리그 봇 국제 대회. 강화학습으로 만든 봇으로 머신러닝 부문 결승까지 올랐습니다.',
				tags: ['로켓리그', '국제 대회']
			},
			{
				id: 'isttech-2026-blackout',
				group: 'competition',
				name: '2026 IST-TECH · BlackOut',
				tagline: '우승',
				body: 'Unity 게임 BlackOut의 규칙을 C++로 비트 단위까지 똑같이 옮긴 병렬 시뮬레이터를 만들어 학습 속도를 끌어올리고, PPO 리그 학습으로 에이전트를 만들었습니다.',
				tags: ['PPO', '멀티 에이전트', 'C++']
			},
			{
				id: 'isttech-2026-datathon',
				group: 'competition',
				name: '2026 IST-TECH IT ARENA DATATHON',
				tagline: '1위 · 3위',
				body: 'FPS 게임 오디오에서 총성·재장전·발소리 등을 20ms 단위로 찾아내는 사운드 이벤트 검출 대회. Vlab에서 나간 두 팀이 1위와 3위를 했습니다.',
				tags: ['오디오', '데이터톤']
			},
			{
				id: 'isttech-2025',
				group: 'competition',
				name: '2025 IST-TECH AI Video Game Project',
				tagline: '우승',
				body: '게임 Immortal Suffering에서 적을 물리치며 목표 지점까지 가장 빨리 도착하는 에이전트를 겨루는 대회.',
				tags: ['강화학습', '게임 AI']
			},
			{
				id: 'nn101',
				group: 'other',
				name: 'NN101',
				tagline: '신입 부원용 딥러닝 입문 과정',
				body: '회귀부터 분류, MLP, CNN, RNN, Transformer까지. 자료와 과제는 매주 공개하고 강의도 병행. 2026년 1월 AI Winter Camp로 확장.',
				tags: ['교육', '커리큘럼']
			},
			{
				id: 'pikachu',
				group: 'other',
				name: '피카츄 배구',
				tagline: '신입 부원 강화학습 프로젝트',
				body: '고전 게임 피카츄 배구를 무대로, 신입 부원이 보상 함수를 직접 설계해 PPO self-play로 에이전트를 학습시킵니다.',
				tags: ['교육', 'PPO']
			},
			{
				id: 'servers',
				group: 'other',
				name: '동아리 GPU 서버',
				tagline: '함께 쓰는 학습 서버와 모니터링 봇',
				body: '부원들이 함께 쓰는 GPU 서버 여러 대를 직접 운영합니다. 서버마다 자원 사용량을 모아 Discord 봇으로 점유 현황을 보여 줍니다.',
				tags: ['인프라', 'Discord 봇']
			},
			{
				id: 'vlms',
				group: 'other',
				name: 'VLMS',
				tagline: '학습 자료 아카이브',
				body: '세미나 자료와 개념 정리를 Quartz로 엮어 공개하는 위키.',
				tags: ['아카이브', '위키']
			}
		]
	},
	history: {
		heading: '연혁',
		lead: '2022년부터 지금까지',
		entries: [
			{
				date: '2026',
				title: '2026 IST-TECH: BlackOut 우승, 데이터톤 1위 · 3위',
				body: 'BlackOut AI 대회 우승. IT ARENA DATATHON에서는 두 팀이 1위와 3위.',
				highlight: true
			},
			{
				date: '2026.09',
				title: '2026 카포전: AI 종목 · 과학퀴즈 모두 승리',
				body: 'AI 종목(마리오카트 Wii) 2:0, 과학퀴즈 280:210. 2023~2025년엔 매년 한 종목씩만 이겼고, 올해는 두 종목 모두.',
				highlight: true
			},
			{
				date: '2026.01',
				title: 'AI Winter Camp 개최',
				body: '6주 과정. 회귀부터 Transformer까지.',
				highlight: true
			},
			{
				date: '2025.09',
				title: '2025 카포전: AI 종목 승리',
				body: 'AI 종목은 POSTECH 상대 3:0 승. 과학퀴즈는 패배.',
				highlight: true
			},
			{
				date: '2025',
				title: '2025 IST-TECH AI Video Game Project 우승',
				body: '게임 Immortal Suffering에서 목표 지점까지 가장 빨리 도착하는 에이전트로 우승.',
				highlight: true
			},
			{
				date: '2025',
				title: 'RLBot Championship 2025 ML 부문 결승 진출',
				body: '동아리에서 만든 로켓리그 봇이 국제 대회 머신러닝 부문 결승까지 진출.'
			},
			{
				date: '2024.09',
				title: '2024 카포전: 과학퀴즈 승리',
				body: '과학퀴즈 승, AI 종목 패.'
			},
			{
				date: '2023.09',
				title: '2023 카포전: 과학퀴즈 승리',
				body: '과학퀴즈 승, AI 종목 패.'
			},
			{ date: '2022.09', title: '2022 카포전 과학퀴즈 · AI 종목 우승', highlight: true },
			{ date: '2022.04', title: 'Vlab 설립' }
		]
	},
	life: {
		heading: '카포전 말고도',
		lead: '동아리방에 자주 모여 밤도 새고, 같이 놀러 다닙니다.',
		captions: [
			{
				title: '카포전 연습',
				alt: '동아리방에서 노트북과 화이트보드를 두고 카포전을 준비하는 Vlab 부원들'
			},
			{
				title: '학생문화제',
				alt: 'KAIST 학생문화제에서 Vlab 부스 앞에 모여 사진을 찍는 부원들'
			},
			{
				title: '딸기 파티',
				alt: '벚꽃이 핀 봄 캠퍼스 잔디밭에서 딸기를 나눠 먹는 Vlab 부원들'
			},
			{
				title: '회식',
				alt: '밤에 다 같이 모여 고기를 구워 먹는 Vlab 회식'
			},
			{
				title: '봄 소풍',
				alt: 'KAIST 캠퍼스 잔디밭에서 돗자리를 펴고 다 함께 모인 Vlab 부원들'
			}
		],
		upcoming: [
			{ title: '학생문화제 부스: AI와 한판' },
			{ title: 'Vlab 네컷' },
			{ title: "직접 만든 Ren'Py 게임" }
		],
		photoPending: '사진 준비 중'
	},
	join: {
		// The one page in 존댓말 rather than 개조식: it is the page that talks
		// to a person deciding whether to join. The club's own wording.
		heading: '함께할 사람을 찾습니다',
		lead: '한 문제를 오래 붙잡고 있어도 괜찮은 사람이면 환영합니다',
		body: '전공 무관. 인공지능팀은 CS101 정도면 시작 가능합니다. 과학퀴즈팀은 과학을 좋아하면 충분합니다. 나머지는 들어와서 배우세요. 궁금한 점은 메일로 문의 바랍니다.',
		cta: '지원하기',
		ctaNote: '구글 폼으로 이동합니다.',
		ctaHref: 'https://forms.gle/AAHfwuAT4VVEYmBG6',
		closed: '지금은 모집 기간이 아닙니다',
		closedNote: '모집이 열리면 이 버튼으로 바로 지원할 수 있습니다.',
		imageAlt:
			'2026 카포전 시상 후 학생대제전 무대 앞에서 상을 들고 파란 티셔츠를 맞춰 입고 환호하는 Vlab 부원들',
		photoSlot: '2026 시상 사진 들어갈 자리',
		channels: [
			{
				label: '이메일',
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
		heading: '후원',
		contact: {
			heading: '후원에 관심이 있으신가요?',
			body: 'Vlab 후원을 원하는 기업의 연락을 기다립니다.',
			label: '후원 문의하기',
			href: 'mailto:kaist.victorylab@gmail.com?subject=Vlab%20%ED%9B%84%EC%9B%90%20%EB%AC%B8%EC%9D%98'
		},
		items: [
			{
				name: 'The Dimension Company',
				logo: 'dimension.png',
				logoDark: 'dimension-dark.png',
				// A 7:1 one-line lockup: at the 38px default it hits the 240px
				// max-width cap, and 30px puts it at the same width as the KAIST mark.
				height: 30,
				href: 'https://dimension.company/ko/'
			},
			{
				name: 'Jane Street',
				logo: 'jane-street.png',
				logoDark: 'jane-street-blue.png',
				height: 56,
				href: 'https://www.janestreet.com/'
			},
			{
				name: 'KAIST 전산학부',
				logo: 'kaist-cs.png',
				logoDark: 'kaist-cs-reverse.png',
				href: 'https://cs.kaist.ac.kr/'
			},
			{
				name: '엘리스',
				logo: 'elice.png',
				href: 'https://elice.io/'
			}
		]
	},
	footer: {
		blurb: 'KAIST 인공지능 · 과학퀴즈 학술동아리',
		email: 'kaist.victorylab@gmail.com',
		copyright: '© {year} Vlab. All rights reserved.',
		builtBy: 'Made by {authors}',
		links: [
			{ label: 'GitHub', href: 'https://github.com/vlab-kaist', external: true },
			{ label: 'Instagram', href: 'https://www.instagram.com/vlab.kaist/', external: true },
			{ label: '함께하기', href: '/join/' }
		]
	},
	notFound: {
		title: '페이지를 찾을 수 없습니다',
		body: '주소가 바뀌었거나 없어진 페이지.',
		cta: '홈으로'
	}
};
