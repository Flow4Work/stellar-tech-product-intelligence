export type Task={id:string;en:string;ko:string;start:number;end:number;done:boolean;kind:string;sourceUrl?:string;channels?:string[];steps?:string[];stepsKo?:string[];status?:"planned"|"active"|"approval"|"waiting";progressDay?:number;phase?:number;milestones?:{day:number;en:string;ko:string}[];dependsOn?:string[];repeatEvery?:number;workDays?:number};
export const roadmapPhases:string[][]=[
  [
    "Foundation & diagnosis",
    "기초 진단"
  ],
  [
    "Acquisition & first session",
    "유입·첫 세션"
  ],
  [
    "Conversion & retention",
    "전환·리텐션"
  ],
  [
    "Growth operations",
    "성과 운영"
  ]
];
export const initial:Task[]=[
  {
    "id": "first-run-walkthrough",
    "phase": 0,
    "start": 1,
    "end": 1,
    "kind": "research",
    "en": "Walk SmartyMe as a new user",
    "ko": "신규 사용자로 스마티미 체험하기",
    "channels": [
      "product",
      "docs"
    ],
    "steps": [
      "Finish onboarding, one lesson and one novel.",
      "Note where the listing promise, the first paywall and the first lesson disagree, and how the price is shown."
    ],
    "stepsKo": [
      "온보딩과 첫 레슨, 인터랙티브 소설을 끝까지 해 봅니다.",
      "스토어 소개, 첫 결제창, 첫 레슨이 어긋나는 지점과 가격 표기 방식을 적습니다."
    ],
    "status": "planned",
    "done": true
  },
  {
    "id": "baseline-metrics",
    "phase": 0,
    "start": 2,
    "end": 12,
    "kind": "analytics",
    "en": "Baseline activation and cancel rate",
    "ko": "활성화율·해지율 기준선 측정",
    "channels": [
      "analytics",
      "product"
    ],
    "steps": [
      "Pull eight weeks of activation, trial and cancel data.",
      "Split by platform, plan length and channel, and add D1, D7 and D30 returns."
    ],
    "stepsKo": [
      "최근 8주 활성화·체험·해지 데이터를 뽑습니다.",
      "플랫폼, 요금제 기간, 유입 채널별로 나누고 D1·D7·D30 복귀율을 붙입니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "first-run-walkthrough"
    ]
  },
  {
    "id": "funnel-events",
    "phase": 0,
    "start": 3,
    "end": 18,
    "kind": "building",
    "en": "Instrument the activation funnel",
    "ko": "활성화 퍼널 이벤트 계측",
    "channels": [
      "product",
      "analytics",
      "github"
    ],
    "steps": [
      "Add PostHog events for lesson, story, paywall and cancel.",
      "Cover lesson, story and feedback views, game completion, paywall, trial, cancel intent and cancel confirm."
    ],
    "stepsKo": [
      "레슨·소설·결제창·해지 이벤트를 포스트호그에 심습니다.",
      "레슨·소설·피드백 조회, 게임 완료, 결제창, 체험 시작, 해지 의사·확정까지 계측합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "first-run-walkthrough"
    ]
  },
  {
    "id": "first-session-audit",
    "phase": 0,
    "start": 8,
    "end": 24,
    "kind": "research",
    "en": "Audit where the first session drops",
    "ko": "첫 세션 이탈 지점 감사",
    "channels": [
      "analytics",
      "product"
    ],
    "steps": [
      "Chart drop-off from onboarding to first lesson and novel.",
      "Pair it with five recordings from people who never started a lesson."
    ],
    "stepsKo": [
      "온보딩부터 첫 레슨·소설까지 이탈을 단계로 그립니다.",
      "첫 레슨을 시작하지 않은 사용자 5명의 세션 녹화와 겹쳐 봅니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "baseline-metrics",
      "funnel-events"
    ]
  },
  {
    "id": "metric-definitions",
    "phase": 0,
    "start": 3,
    "end": 14,
    "kind": "planning",
    "en": "Define activation and cancel metrics",
    "ko": "활성화·해지 지표 정의",
    "channels": [
      "docs",
      "analytics",
      "slack"
    ],
    "steps": [
      "Write one definition each for activation and cancel.",
      "Tie both to PostHog events, trial-to-paid, refunds and LTV."
    ],
    "stepsKo": [
      "활성화와 해지의 정의를 한 문장씩 씁니다.",
      "두 정의를 포스트호그 이벤트, 체험→유료 전환, 환불, LTV까지 연결합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "baseline-metrics"
    ]
  },
  {
    "id": "cancel-interviews",
    "phase": 0,
    "start": 9,
    "end": 28,
    "kind": "research",
    "en": "Interview ten cancelled subscribers",
    "ko": "해지 구독자 10명 인터뷰",
    "channels": [
      "gmail",
      "product"
    ],
    "steps": [
      "Ask ten people who cancelled why they stopped.",
      "Probe price surprises, repetition and signup asks, then code ranked reasons."
    ],
    "stepsKo": [
      "해지한 구독자 10명에게 왜 멈췄는지 묻습니다.",
      "가격에 놀란 순간, 반복되는 내용, 가입 요구를 캐 보고 사유를 순위로 코딩합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "baseline-metrics",
      "first-run-walkthrough"
    ]
  },
  {
    "id": "first-session-film",
    "phase": 1,
    "start": 5,
    "end": 9,
    "kind": "video",
    "en": "Record the first session on video",
    "ko": "첫 세션 화면 녹화",
    "channels": [
      "slack"
    ],
    "steps": [
      "Record onboarding to first lesson on one phone.",
      "Narrate where the ad promise, the subtitle and the lesson disagree."
    ],
    "stepsKo": [
      "온보딩부터 첫 레슨까지 휴대폰 화면을 녹화합니다.",
      "광고 약속, 스토어 부제, 첫 레슨이 어긋나는 지점을 짚어 공유합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "first-run-walkthrough"
    ]
  },
  {
    "id": "ad-promise-audit",
    "phase": 1,
    "start": 15,
    "end": 30,
    "kind": "partner",
    "en": "Match ad promise to first lesson",
    "ko": "광고 약속과 첫 레슨 정렬",
    "channels": [
      "meta",
      "product",
      "slack"
    ],
    "steps": [
      "Compare top ad hooks with the first lesson.",
      "With the Head of Growth, rank each gap between speaking and micro learning."
    ],
    "stepsKo": [
      "상위 광고 문구와 첫 레슨 내용을 비교합니다.",
      "성장 총괄과 함께 말하기와 마이크로러닝 사이의 불일치를 순위로 매깁니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "first-session-film",
      "first-run-walkthrough"
    ]
  },
  {
    "id": "first-session-spec",
    "phase": 1,
    "start": 12,
    "end": 26,
    "kind": "documentation",
    "en": "Write the first-session spec",
    "ko": "첫 세션 스펙 작성",
    "channels": [
      "docs",
      "claude",
      "slack"
    ],
    "steps": [
      "Spec onboarding, first lesson and first win in one doc.",
      "Cover onboarding length, an interest picker and a story with a visible win."
    ],
    "stepsKo": [
      "온보딩·첫 레슨·첫 성과를 담은 스펙을 씁니다.",
      "온보딩 길이, 관심사 선택, 끝에 성과가 보이는 스몰토크 소설을 담습니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "first-session-audit",
      "first-session-film"
    ]
  },
  {
    "id": "store-listing-test",
    "phase": 1,
    "start": 15,
    "end": 36,
    "kind": "testing",
    "en": "Test the store subtitle and screenshots",
    "ko": "스토어 부제·스크린샷 테스트",
    "channels": [
      "analytics",
      "product"
    ],
    "steps": [
      "A/B the subtitle and first screenshots on the store listing.",
      "Lead one variant with speaking and the interactive novel against micro learning wording."
    ],
    "stepsKo": [
      "스토어 부제와 첫 스크린샷을 A/B로 비교합니다.",
      "말하기와 인터랙티브 소설을 앞세운 버전을 마이크로러닝 문구와 비교합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "first-session-film",
      "first-run-walkthrough"
    ]
  },
  {
    "id": "onboarding-ab-test",
    "phase": 1,
    "start": 22,
    "end": 42,
    "kind": "experiment",
    "en": "Shorten onboarding with interest picker",
    "ko": "관심사 선택형 짧은 온보딩 A/B",
    "channels": [
      "product",
      "analytics"
    ],
    "steps": [
      "Test a shorter onboarding with an interest picker.",
      "Randomise new installs for two weeks and read completion and D1 return."
    ],
    "stepsKo": [
      "관심사만 고르는 짧은 온보딩으로 비교합니다.",
      "신규 설치를 2주간 무작위로 나눠 완료율과 D1 복귀율을 함께 봅니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "first-session-spec",
      "funnel-events"
    ]
  },
  {
    "id": "paywall-clarity-test",
    "phase": 2,
    "start": 22,
    "end": 46,
    "kind": "conversion",
    "en": "Show full price and renewal date",
    "ko": "결제창에 가격·갱신일 먼저 표시",
    "channels": [
      "product",
      "analytics"
    ],
    "steps": [
      "Show full price and renewal date before the trial ends.",
      "A/B it against the current plan screen and read trial-to-paid, not taps."
    ],
    "stepsKo": [
      "체험 종료 전에 총액과 갱신일을 먼저 보여 줍니다.",
      "현재 요금 화면과 A/B로 비교하고 탭이 아닌 체험→유료 전환율을 봅니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "ad-promise-audit",
      "baseline-metrics"
    ],
    "repeatEvery": 7
  },
  {
    "id": "story-first-session",
    "phase": 1,
    "start": 30,
    "end": 50,
    "kind": "testing",
    "en": "Ship a small-talk story first session",
    "ko": "스몰토크 소설 첫 세션 출시",
    "channels": [
      "product",
      "analytics"
    ],
    "steps": [
      "Lead new users into one short small-talk story.",
      "Pilot it on one store against the lesson-first opening."
    ],
    "stepsKo": [
      "신규 사용자를 짧은 스몰토크 소설로 안내합니다.",
      "한 스토어에서 레슨 우선 첫 화면과 비교해 먼저 엽니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "first-session-spec",
      "first-session-audit"
    ]
  },
  {
    "id": "weekly-metrics-review",
    "phase": 3,
    "start": 8,
    "end": 90,
    "kind": "monitoring",
    "en": "Review activation and cancel weekly",
    "ko": "활성화·해지 주간 리뷰",
    "channels": [
      "analytics",
      "slack"
    ],
    "steps": [
      "Read activation, cancel and retention every Monday.",
      "Note one moved metric, one reason, one decision, and flag regressions."
    ],
    "stepsKo": [
      "매주 월요일 활성화·해지·리텐션을 읽습니다.",
      "움직인 지표, 이유, 결정을 하나씩 적고 악화는 하루 안에 알립니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "baseline-metrics",
      "metric-definitions"
    ],
    "repeatEvery": 7
  },
  {
    "id": "monthly-learnings",
    "phase": 3,
    "start": 30,
    "end": 90,
    "kind": "documentation",
    "en": "Publish monthly product learnings",
    "ko": "월간 제품 학습 정리 공유",
    "channels": [
      "docs",
      "slack"
    ],
    "steps": [
      "Write one page of results, decisions and next bets.",
      "Share it with growth, content and leadership and link it from the roadmap."
    ],
    "stepsKo": [
      "결과·결정·다음 베팅을 한 장으로 정리합니다.",
      "성장·콘텐츠·경영진과 공유하고 로드맵에서 링크합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "weekly-metrics-review",
      "first-session-spec"
    ],
    "repeatEvery": 30
  },
  {
    "id": "cancel-flow-redesign",
    "phase": 2,
    "start": 32,
    "end": 56,
    "kind": "conversion",
    "en": "Put pause before the cancel button",
    "ko": "해지 앞에 일시정지 먼저 두기",
    "channels": [
      "product",
      "analytics"
    ],
    "steps": [
      "Offer pause and a cheaper plan before cancel confirm.",
      "Add one-tap pause, an annual swap and a reason picker, then measure saves."
    ],
    "stepsKo": [
      "해지 확정 전에 일시정지와 저렴한 요금제를 제안합니다.",
      "원탭 일시정지, 연간 전환, 사유 선택을 넣고 저장률을 측정합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "cancel-interviews",
      "paywall-clarity-test"
    ]
  },
  {
    "id": "streak-reminder-test",
    "phase": 2,
    "start": 38,
    "end": 62,
    "kind": "experiment",
    "en": "Test a daily streak reminder",
    "ko": "연속 학습 알림 테스트",
    "channels": [
      "product",
      "analytics"
    ],
    "steps": [
      "Send one streak reminder and compare return rates.",
      "A/B timing and wording for two weeks and read D7 and D14 by platform."
    ],
    "stepsKo": [
      "연속 학습 알림을 보내고 복귀율을 비교합니다.",
      "알림 시점과 문구를 2주 A/B로 돌리고 D7·D14를 플랫폼별로 읽습니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "funnel-events",
      "story-first-session"
    ]
  },
  {
    "id": "novel-analytics-test",
    "phase": 2,
    "start": 46,
    "end": 70,
    "kind": "experiment",
    "en": "Test the story analytics feedback screen",
    "ko": "소설 분석 피드백 화면 테스트",
    "channels": [
      "product",
      "analytics"
    ],
    "steps": [
      "Show small-talk analytics after each finished story.",
      "A/B it against a plain score and read story completion and next-story starts."
    ],
    "stepsKo": [
      "소설을 끝내면 스몰토크 분석을 보여 줍니다.",
      "단순 점수와 A/B로 비교하고 소설 완료율과 다음 소설 시작률을 읽습니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "story-first-session",
      "funnel-events"
    ]
  },
  {
    "id": "rating-recovery",
    "phase": 3,
    "start": 44,
    "end": 82,
    "kind": "growth",
    "en": "Prompt ratings after the first story",
    "ko": "첫 소설 뒤 평점 요청과 회복",
    "channels": [
      "product",
      "analytics"
    ],
    "steps": [
      "Ask for a rating right after the first finished story.",
      "Review new one-star reviews twice a month and route themes to the backlog."
    ],
    "stepsKo": [
      "첫 소설을 마친 직후 평점을 요청합니다.",
      "신규 1점 리뷰를 한 달에 두 번 검토해 주제를 백로그로 보냅니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "story-first-session",
      "funnel-events"
    ],
    "repeatEvery": 14
  },
  {
    "id": "winback-campaign",
    "phase": 2,
    "start": 56,
    "end": 84,
    "kind": "campaign",
    "en": "Send cancelled users a winback lesson",
    "ko": "해지 사용자 윈백 캠페인",
    "channels": [
      "gmail",
      "analytics"
    ],
    "steps": [
      "Email cancelled users one new lesson and a pause offer.",
      "Segment by the reason they gave and measure reactivation and week two."
    ],
    "stepsKo": [
      "해지 사용자에게 새 레슨과 일시정지 혜택을 보냅니다.",
      "해지 사유별로 나눠 보내고 재활성화율과 둘째 주 리텐션을 측정합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "cancel-flow-redesign",
      "cancel-interviews"
    ],
    "repeatEvery": 30
  }
];

const roadmapVersion = "20261223-stellar-tech-v2";

/** Reads the saved plan only when it belongs to this roadmap revision; otherwise restores the generated defaults. */
export function readStoredStrategyTasks(): Task[] {
  try {
    const key = 'stellar-tech-growth-strategy-v1';
    const revisionKey = 'stellar-tech-growth-strategy-revision';
    const raw = localStorage.getItem(key);
    if (raw && localStorage.getItem(revisionKey) === roadmapVersion) {
      const saved: Task[] = JSON.parse(raw);
      if (Array.isArray(saved) && saved.every(task => task && typeof task.id === 'string' &&
        typeof task.en === 'string' && Number.isFinite(task.start) && Number.isFinite(task.end))) return saved;
    }
    localStorage.setItem(key, JSON.stringify(initial));
    localStorage.setItem(revisionKey, roadmapVersion);
  } catch { /* Use defaults if the saved plan is unreadable. */ }
  return initial;
}

export const planDetails:Record<string,{priority:string;evidence:string;evidenceKo:string;hypothesis:string;hypothesisKo:string;brief:string;briefKo:string;kpi:string;kpiKo:string;gate:string;gateKo:string;url:string}>=
{
  "first-run-walkthrough": {
    "priority": "",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Install SmartyMe on iOS and Android and go through it the way a first-time subscriber does: onboarding, one 15-minute lesson, one interactive small-talk novel and one game. Write down every moment the store promise stops matching the screen, including the price shown and when it appears.",
    "briefKo": "iOS와 안드로이드에 스마티미를 설치해 첫 구독자처럼 써 봅니다. 온보딩, 15분 레슨 하나, 스몰토크 인터랙티브 소설 하나, 게임 하나를 거치며 스토어의 약속과 화면이 어긋나는 지점을 가격과 노출 시점까지 적어 둡니다.",
    "kpi": "Day-one notes covering onboarding, lesson, story, game and paywall on both platforms.",
    "kpiKo": "첫날 안에 두 플랫폼에서 온보딩·레슨·소설·게임·결제창을 모두 확인한 노트 1장.",
    "gate": "",
    "gateKo": "",
    "url": "/"
  },
  "baseline-metrics": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Pull the last two months of installs, trial starts, activation, cancels and D1, D7 and D30 returns for SmartyMe. Cut them by iOS and Android, plan length and acquisition channel so later releases have a fixed yardstick.",
    "briefKo": "최근 2개월 스마티미의 설치·체험 시작·활성화·해지와 D1·D7·D30 복귀율을 뽑습니다. iOS·안드로이드, 요금제 기간, 유입 채널별로 나눠 이후 출시의 고정 기준으로 삼습니다.",
    "kpi": "Baseline activation rate, cancel rate and D1 to D30 retention by platform and plan length.",
    "kpiKo": "플랫폼·요금제 기간별 활성화율, 해지율, D1~D30 리텐션 기준값.",
    "gate": "Baseline dashboard shared and accepted by the data lead.",
    "gateKo": "데이터 담당자가 기준 대시보드 수치를 확인해 줍니다.",
    "url": "/plan"
  },
  "funnel-events": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Add PostHog events for every step of the first session and the paywall so activation and cancel rate can be read without a data request. Agree event names and properties with the data team before any experiment goes live.",
    "briefKo": "데이터 요청 없이 활성화와 해지율을 읽을 수 있게 첫 세션과 결제창의 모든 단계에 포스트호그 이벤트를 심습니다. 실험을 열기 전에 데이터팀과 이벤트 이름·속성을 맞춥니다.",
    "kpi": "Every step from onboarding start to cancel confirm visible in PostHog.",
    "kpiKo": "온보딩 시작부터 해지 확정까지 모든 단계가 포스트호그에서 보임.",
    "gate": "One test account produces the full event sequence.",
    "gateKo": "테스트 계정 하나로 전체 이벤트 순서가 찍힙니다.",
    "url": "/plan"
  },
  "first-session-audit": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Chart completion on each step from install to the first finished lesson or story, then pair it with five recordings from people who never started one. The aim is to know whether the first screen feels long, unclear or like a signup form.",
    "briefKo": "설치부터 첫 레슨·소설 완료까지 단계별 완료율을 그리고, 하나도 시작하지 않은 사용자 5명의 녹화와 겹쳐 봅니다. 첫 화면이 길거나 모호하거나 가입 양식처럼 느껴지는지 가려내는 것이 목표입니다.",
    "kpi": "First-lesson start rate and the single step with the highest drop-off.",
    "kpiKo": "첫 레슨 시작률과 이탈이 가장 큰 단계 하나.",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/search"
  },
  "metric-definitions": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Write one sentence each for activation, first-session success and cancel rate, each tied to a PostHog event. Connect the tree to trial-to-paid, refunds and LTV so priorities follow subscription unit economics.",
    "briefKo": "활성화, 첫 세션 성공, 해지율을 한 문장씩 정의하고 각각을 포스트호그 이벤트에 연결합니다. 체험→유료 전환, 환불, LTV까지 이어 우선순위가 구독 단위 경제성을 따르게 합니다.",
    "kpi": "A one-page metric tree agreed by growth and leadership.",
    "kpiKo": "성장팀과 경영진이 합의한 한 장짜리 지표 트리.",
    "gate": "Head of Growth and leadership sign off on the definitions.",
    "gateKo": "성장 총괄과 경영진이 정의를 승인합니다.",
    "url": "/plan"
  },
  "cancel-interviews": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Ask ten people who cancelled what made them stop and what would have to change for them to return. Code the answers into ranked reasons and turn the top three into hypotheses for the cancel flow and paywall tests.",
    "briefKo": "해지한 사용자 10명에게 왜 멈췄는지, 무엇이 바뀌면 돌아올지 묻습니다. 답변을 사유 순위로 코딩하고 상위 3개를 해지 흐름·결제창 실험의 가설로 바꿉니다.",
    "kpi": "Ten interviews coded into ranked cancel reasons.",
    "kpiKo": "인터뷰 10건을 해지 사유 순위로 코딩한 결과.",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/search"
  },
  "first-session-film": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Record one phone screen from onboarding to the first finished lesson with voice-over. Point at each place where the ad promise, the store subtitle and the lesson content disagree.",
    "briefKo": "온보딩부터 첫 레슨 완료까지 화면을 음성 해설과 함께 녹화합니다. 광고 문구, 스토어 부제, 레슨 내용이 어긋나는 지점을 짚습니다.",
    "kpi": "One annotated walkthrough shared with growth and design.",
    "kpiKo": "성장팀과 디자인팀이 공유한 주석 달린 녹화본 1개.",
    "gate": "",
    "gateKo": "",
    "url": "/plan"
  },
  "ad-promise-audit": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Put the best-performing ad hooks next to the store subtitle and the first lesson they actually deliver. Work with the Head of Growth to rank every mismatch between speaking, micro learning and the first screen, and take the top three into the backlog.",
    "briefKo": "성과가 좋은 광고 문구를 스토어 부제, 실제 첫 레슨과 나란히 놓고 봅니다. 말하기와 마이크로러닝 사이의 불일치를 성장 총괄과 순위로 매기고 상위 3개를 백로그로 옮깁니다.",
    "kpi": "Ranked mismatch list with three items accepted into the backlog.",
    "kpiKo": "우선순위를 매긴 불일치 목록과 백로그에 들어간 3개 항목.",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/channels"
  },
  "first-session-spec": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Write a short spec for a first session that pays off quickly: shorter onboarding with an interest picker, a first 15-minute lesson that fits the chosen interest, and one small-talk story with a visible win at the end. Review it with design and engineering before building.",
    "briefKo": "첫 세션이 빠르게 성과를 내도록 짧은 스펙을 씁니다. 관심사 선택을 넣은 짧은 온보딩, 고른 관심사에 맞는 첫 15분 레슨, 끝에 성과가 보이는 스몰토크 소설 하나를 담습니다. 개발 전에 디자인·엔지니어링과 검토합니다.",
    "kpi": "Spec approved by design and engineering with a ship date.",
    "kpiKo": "디자인·엔지니어링 승인과 출시일이 붙은 스펙.",
    "gate": "Design and engineering accept the spec with open questions closed.",
    "gateKo": "열린 질문을 닫고 디자인·엔지니어링이 스펙을 수락합니다.",
    "url": "/plan"
  },
  "store-listing-test": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Use the Play store listing experiment to test a subtitle and first screenshots that lead with speaking and the interactive novel against the current micro learning wording. Keep the App Store title, subtitle and screenshots in step once a winner is clear.",
    "briefKo": "플레이 스토어 목록 실험으로 말하기와 인터랙티브 소설을 앞세운 부제·첫 스크린샷을 현재 마이크로러닝 문구와 비교합니다. 승자가 정해지면 앱스토어 제목·부제·스크린샷도 맞춥니다.",
    "kpi": "Store listing view-to-install conversion on the variant.",
    "kpiKo": "실험 버전의 스토어 목록 조회 대비 설치 전환율.",
    "gate": "Run three full weeks before a call, with no change in paid spend.",
    "gateKo": "유료 광고비를 바꾸지 않고 3주를 채운 뒤 판단합니다.",
    "url": "/market-research/competitors"
  },
  "onboarding-ab-test": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Run a two-week A/B between the current onboarding and a shorter version that only asks which interests to follow. Read onboarding completion, first-lesson completion and day-one return, and keep the short flow only if activation holds.",
    "briefKo": "현재 온보딩과 관심사만 고르는 짧은 버전을 2주간 A/B로 돌립니다. 온보딩 완료율, 첫 레슨 완료율, 첫날 복귀율을 읽고 활성화가 유지될 때만 짧은 흐름을 채택합니다.",
    "kpi": "Onboarding completion rate and day-one activation.",
    "kpiKo": "온보딩 완료율과 첫날 활성화율.",
    "gate": "Metric, sample size and run length fixed before launch.",
    "gateKo": "실행 전에 지표·표본 크기·기간을 고정합니다.",
    "url": "/plan"
  },
  "paywall-clarity-test": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Test a paywall that states the total charge, the renewal date, the difference between weekly and annual plans and how to cancel, against the current plan screen. Run it as an A/B on new trial starts for two weeks and read trial-to-paid, not taps.",
    "briefKo": "총 결제액, 갱신일, 주간·연간 차이, 해지 방법을 적은 결제창을 현재 요금 화면과 비교합니다. 신규 체험 시작자를 대상으로 2주 A/B로 돌리고 탭 수가 아닌 체험→유료 전환율을 봅니다.",
    "kpi": "Trial-to-paid rate and paywall view-to-trial rate.",
    "kpiKo": "체험→유료 전환율과 결제창 조회 대비 체험 시작률.",
    "gate": "Test reads at significance or at the pre-set four-week stop date.",
    "gateKo": "사전에 정한 4주 종료일 또는 유의성 도달 시점에 결과를 읽습니다.",
    "url": "/plan"
  },
  "story-first-session": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Pilot a first session that opens with one short branching small-talk story instead of the lesson list, and compare it with the current opening on one store. It is the communication hook the subtitle promises, so read first-session completion and D7 return.",
    "briefKo": "레슨 목록 대신 짧은 분기형 스몰토크 소설로 여는 첫 세션을 한 스토어에서 시험하고 현재 첫 화면과 비교합니다. 부제가 약속하는 말하기 훅이므로 첫 세션 완료율과 D7 복귀율을 읽습니다.",
    "kpi": "First-session completion and day-seven return rate.",
    "kpiKo": "첫 세션 완료율과 7일 복귀율.",
    "gate": "Two-week pilot with the current opening as control.",
    "gateKo": "현재 첫 화면을 대조군으로 둔 2주 시험.",
    "url": "/plan"
  },
  "weekly-metrics-review": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Every Monday read the activation, cancel and retention dashboard for SmartyMe. Write one metric that moved, one likely reason and one decision for the week; regressions go to engineering the same day.",
    "briefKo": "매주 월요일 스마티미의 활성화·해지·리텐션 대시보드를 읽습니다. 움직인 지표 하나, 그럴듯한 이유 하나, 이번 주 결정 하나를 적고 악화는 그날 바로 엔지니어링에 전달합니다.",
    "kpi": "Weekly review note posted with one decision and one owner.",
    "kpiKo": "결정 하나와 담당자 하나가 적힌 주간 리뷰 노트 게시.",
    "gate": "",
    "gateKo": "",
    "url": "/plan"
  },
  "monthly-learnings": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Close each month with one page for growth, content and leadership: what each test taught, what was decided, what ships next and what the ad team can reuse. Link it from the roadmap so the learning is not lost.",
    "briefKo": "매달 말에 성장·콘텐츠·경영진을 위한 한 장을 씁니다. 각 테스트가 가르친 것, 내린 결정, 다음 출시, 광고팀이 다시 쓸 수 있는 학습을 담습니다. 학습이 사라지지 않게 로드맵에서 링크합니다.",
    "kpi": "One learnings page published per month and linked from the roadmap.",
    "kpiKo": "매월 학습 정리 1장 발행, 로드맵에서 링크됨.",
    "gate": "",
    "gateKo": "",
    "url": "/plan"
  },
  "cancel-flow-redesign": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Give people who open cancel a real alternative: one-tap pause, a cheaper or annual swap and a reason picker that feeds the interview themes. Measure the save rate and watch complaints and refunds for pushback.",
    "briefKo": "해지 화면을 연 사람에게 실제 선택지를 줍니다. 원탭 일시정지, 더 저렴한 요금제나 연간 전환, 인터뷰 주제로 이어지는 사유 선택입니다. 저장률을 재고 불만·환불 건수로 역효과를 감시합니다.",
    "kpi": "Cancel rate and save rate on cancel intent.",
    "kpiKo": "해지율과 해지 의사 대비 저장률.",
    "gate": "",
    "gateKo": "",
    "url": "/plan"
  },
  "streak-reminder-test": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Run a two-week A/B on a streak reminder that names the day count and links straight to the next 15-minute lesson. Read day-seven and day-fourteen return by platform so one loud segment does not speak for everyone.",
    "briefKo": "연속 일수를 적고 다음 15분 레슨으로 바로 연결하는 알림을 2주 A/B로 돌립니다. 7일·14일 복귀율을 플랫폼별로 읽어 한 세그먼트가 전체를 대표하지 않게 합니다.",
    "kpi": "Day-seven return rate and streak day reached.",
    "kpiKo": "7일 복귀율과 연속 학습 도달 일수.",
    "gate": "Two-week run with a minimum detectable effect set in advance.",
    "gateKo": "최소 검출 효과를 미리 정하고 2주간 실행합니다.",
    "url": "/plan"
  },
  "novel-analytics-test": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "The interactive novels promise personalised analytics on communication skills and small talk. A/B an analytics feedback screen shown right after each finished story against a plain score, and read story completion and next-story starts.",
    "briefKo": "인터랙티브 소설은 스몰토크와 커뮤니케이션 역량에 대한 개인화 분석을 약속합니다. 소설을 끝낸 직후 보여 주는 분석 피드백 화면을 단순 점수와 A/B로 비교하고 소설 완료율·다음 소설 시작률을 읽습니다.",
    "kpi": "Story completion rate and next-story start rate.",
    "kpiKo": "소설 완료율과 다음 소설 시작률.",
    "gate": "Analytics wording reviewed by the content lead before launch.",
    "gateKo": "실행 전에 콘텐츠 리드가 분석 문구를 검토합니다.",
    "url": "/plan"
  },
  "rating-recovery": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Prompt for an in-app rating at the happy moment right after a first finished story, never on a cancel or payment-error screen. Review new one-star reviews twice a month and route billing or bug themes into the backlog.",
    "briefKo": "첫 소설을 마친 기쁜 순간에 앱 내 평점을 요청하고, 해지·결제 오류 화면에서는 절대 띄우지 않습니다. 신규 1점 리뷰를 한 달에 두 번 검토해 결제·버그 주제를 백로그로 보냅니다.",
    "kpi": "Rating volume per 1,000 completed stories and average store rating.",
    "kpiKo": "완료된 소설 1,000건당 평점 수와 스토어 평균 평점.",
    "gate": "",
    "gateKo": "",
    "url": "/plan"
  },
  "winback-campaign": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Email cancelled users once a month, segmented by the reason they gave, with one new lesson that fits that reason and a pause offer instead of a discount. Measure who comes back and whether they stay past the second week.",
    "briefKo": "해지 사용자에게 한 달에 한 번, 사유별로 나눠 메일을 보냅니다. 그 사유에 맞는 새 레슨 하나와 할인 대신 일시정지 제안을 담습니다. 돌아온 비율과 둘째 주까지 남는지를 측정합니다.",
    "kpi": "Reactivation rate and second-week retention of reactivated users.",
    "kpiKo": "재활성화율과 재활성화 사용자의 둘째 주 리텐션.",
    "gate": "",
    "gateKo": "",
    "url": "/plan"
  }
};
