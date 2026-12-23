type Copy = [string, string];
export type Workflow = {id:string; name:Copy; steps:Copy; measurement:Copy; channels:string[]};

export const workflows: Workflow[] = [
  {
    "id": "first-session-loop",
    "name": [
      "First-session loop",
      "첫 세션 루프"
    ],
    "steps": [
      "Watch the first-session funnel every week, pick the step that leaks most, ship one change to onboarding, the first lesson or the story opening and read it against the baseline.",
      "매주 첫 세션 퍼널을 보고 새는 단계를 하나 골라 온보딩·첫 레슨·소설 첫 화면 중 한 곳을 바꾼 뒤 기준선과 비교해 읽습니다."
    ],
    "measurement": [
      "Onboarding completion, first-lesson completion, first-story completion and D1 to D7 return by platform and plan length.",
      "플랫폼·요금제 기간별 온보딩 완료율, 첫 레슨 완료율, 첫 소설 완료율, D1~D7 복귀율."
    ],
    "channels": [
      "analytics",
      "product",
      "docs"
    ]
  },
  {
    "id": "cancel-save-loop",
    "name": [
      "Cancel-save loop",
      "해지 저장 루프"
    ],
    "steps": [
      "Read cancel reasons, interview cancelled subscribers, then change one thing in the paywall or the cancel flow and watch cancel rate, saves and refunds.",
      "해지 사유를 읽고 해지 구독자를 인터뷰한 뒤 결제창이나 해지 흐름 한 곳을 바꿔 해지율·저장률·환불을 봅니다."
    ],
    "measurement": [
      "Monthly cancel rate, save rate on cancel intent, billing complaint themes and winback reactivation.",
      "월간 해지율, 해지 의사 대비 저장률, 결제 불만 주제, 윈백 재활성화율."
    ],
    "channels": [
      "analytics",
      "product",
      "gmail"
    ]
  },
  {
    "id": "novel-content-loop",
    "name": [
      "Interactive-novel loop",
      "인터랙티브 소설 루프"
    ],
    "steps": [
      "Every cycle turns story completion, feedback views and review themes into one content or first-session change for the small-talk novels.",
      "매 회차 소설 완료율, 분석 피드백 조회, 리뷰 주제를 모아 스몰토크 소설의 콘텐츠나 첫 세션 변경 하나로 바꿉니다."
    ],
    "measurement": [
      "Story completion, story feedback viewed and next-story start rate per story.",
      "소설별 완료율, 피드백 조회율, 다음 소설 시작률."
    ],
    "channels": [
      "analytics",
      "product",
      "docs"
    ]
  },
  {
    "id": "store-listing-loop",
    "name": [
      "Store listing loop",
      "스토어 목록 루프"
    ],
    "steps": [
      "Run one store listing test at a time on the subtitle, screenshots or first lines, and keep the App Store and Google Play wording aligned with the winning promise.",
      "부제·스크린샷·첫 문장을 한 번에 하나씩 스토어 목록 실험으로 돌리고, 앱스토어와 구글플레이 문구를 이긴 약속에 맞춥니다."
    ],
    "measurement": [
      "Store listing view-to-install conversion, average rating and rating volume per platform.",
      "플랫폼별 스토어 목록 조회 대비 설치 전환율, 평균 평점, 평점 수."
    ],
    "channels": [
      "testing",
      "analytics",
      "product"
    ]
  },
  {
    "id": "weekly-review",
    "name": [
      "Weekly review",
      "주간 리뷰"
    ],
    "steps": [
      "Every Monday read activation, cancel and retention together, write one decision with an owner, and close the month with a one-page learnings note.",
      "매주 월요일 활성화·해지·리텐션을 함께 읽고 담당자가 붙은 결정을 하나 적으며, 월말에는 한 장짜리 학습 정리로 마무리합니다."
    ],
    "measurement": [
      "Review notes posted on time, decisions made and monthly learnings published.",
      "제때 올라온 리뷰 노트 수, 내린 결정 수, 월간 학습 정리 발행 여부."
    ],
    "channels": [
      "analytics",
      "slack",
      "docs"
    ]
  }
];

const taskWorkflows: Record<string,string> = {
  "first-run-walkthrough": "first-session-loop",
  "baseline-metrics": "weekly-review",
  "funnel-events": "first-session-loop",
  "first-session-audit": "first-session-loop",
  "metric-definitions": "weekly-review",
  "cancel-interviews": "cancel-save-loop",
  "first-session-film": "first-session-loop",
  "ad-promise-audit": "store-listing-loop",
  "first-session-spec": "first-session-loop",
  "store-listing-test": "store-listing-loop",
  "onboarding-ab-test": "first-session-loop",
  "paywall-clarity-test": "cancel-save-loop",
  "story-first-session": "novel-content-loop",
  "weekly-metrics-review": "weekly-review",
  "monthly-learnings": "weekly-review",
  "cancel-flow-redesign": "cancel-save-loop",
  "streak-reminder-test": "first-session-loop",
  "novel-analytics-test": "novel-content-loop",
  "rating-recovery": "store-listing-loop",
  "winback-campaign": "cancel-save-loop"
};

export function workflowForTask(id:string) {
  return workflows.find(workflow => workflow.id === taskWorkflows[id]);
}
