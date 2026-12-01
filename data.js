/*
 * 사이트에 보이는 모든 내용은 이 파일에서 수정합니다.
 * 저장한 뒤 브라우저에서 새로고침(F5)하면 바로 반영됩니다.
 *
 * - 항목 추가: { ... } 블록을 복사해서 붙여넣기 (블록 사이에 쉼표 필수)
 * - 이미지: assets 폴더에 넣고 아래 경로를 맞춰주세요.
 *   파일 이름은 영문/숫자를 권장하며, 대소문자까지 정확히 일치해야 합니다.
 */
const SITE_DATA = {
  // 브라우저 탭에 표시되는 제목
  pageTitle: "이재은 | AI Agent 포트폴리오",

  // 1. 첫 화면
  profile: {
    name: "이재은",
    role: "AI Agent 개발자",
    headline: "From data to AI",
    intro: "데이터를 분석하고, AI로 확장합니다.",
    email: "jeaeun0311@naver.com",
    // 공개되는 값입니다. 비워두면("") 전화번호 칸이 숨겨집니다.
    phone: "010-****-8849",
    // GitHub 주소. 비워두면("") GitHub 링크가 숨겨집니다.
    github: "https://github.com/leejann-n",
    image: "assets/images/profile.svg",
  },

  // 2. 흐름 한 줄 — 누르면 해당 프로젝트(id)로 이동합니다. []로 비우면 숨겨집니다.
  flow: [
    { title: "데이터",  note: "탐색과 전처리",   project: "wind" },
    { title: "AI 모델", note: "GPT 파인튜닝",    project: "story" },
    { title: "자동화",  note: "문서 업무 자동화", project: "workclone" },
  ],

  /*
   * 3. Projects — 이미지나 '자세히 보기'를 누르면 상세 내용이 열립니다.
   *   id, short: Skills 태그에서 프로젝트를 연결할 때 쓰는 이름표와 짧은 이름
   *   color    : 카드 배경색 (Side Project는 어두운 네온 디자인이라 사용하지 않음)
   *   role     : 내가 맡은 일
   *   steps    : 상세 화면 위쪽의 작은 흐름도 { title: "단계", note: "설명" }, 제목은 stepsTitle
   *   sections : 상세 화면의 추가 항목 { heading: "제목", items: ["내용", ...] }
   *   images   : 상세 화면에 보여줄 이미지 { src: "경로", caption: "설명" }  (없으면 [])
   *   links    : 바로가기 버튼 { label: "이름", url: "주소", note: "안내(생략 가능)" }  (없으면 [])
   */
  projects: [
    {
      color: "#e8f5ee",
      id: "workclone",
      short: "WORK CLONE",
      title: "WORK CLONE · 업무 자동화 플랫폼",
      period: "2026.11",
      type: "4인 팀 · 3일 미니 프로젝트",
      thumbnail: "assets/images/projects/workclone.jpg",
      summary: "업무 전·후 파일만 올리면 AI가 반복 작업을 자동화하는 플랫폼",
      tags: ["업무 자동화", "LLM", "문서 처리"],
      role: [
        "건설사 인사팀 업무(현장 출역일보 노무비 집계, 안전교육일지, 현장 인력 현황 보고 등)를 XLSX·DOCX·PPTX·PDF 4종 문서 자동화 시나리오로 설계·구현·테스트",
        "녹음 파일을 업로드하면 AI가 내용을 분석·정리하는 '회의 분석' 기능",
        "프로젝트 기획안 작성, 최종 발표 자료(PPT) 제작",
      ],
      stepsTitle: "플랫폼 작동 흐름 (팀 결과물)",
      steps: [
        { title: "업로드", note: "업무 전·후 파일과 설명" },
        { title: "AI 분석", note: "규칙을 추론해 자동화 작성" },
        { title: "검증", note: "결과를 업무 후 파일과 셀 단위로 비교" },
        { title: "승인", note: "확인 후 내 자동화로 저장" },
        { title: "반복 실행", note: "새 파일만 올려 같은 처리" },
      ],
      sections: [
        {
          heading: "해결하려던 문제",
          items: [
            "같은 형식의 엑셀 집계, 문서·보고서 작성을 매번 손으로 반복",
            "회의 녹음을 다시 들으며 회의록을 직접 정리",
            "업무 방식이 담당자에게만 남아 인수인계가 어렵고, 자동화하려면 코딩 지식이 필요",
          ],
        },
        {
          heading: "가장 어려웠던 점과 해결",
          items: [
            "물류 파일은 형식이 정해져 있지 않고 단위도 달랐습니다.",
            "AI와 원인을 짚어가며 모델을 업그레이드해 자동화했습니다.",
          ],
        },
        {
          heading: "결과",
          items: [
            "약 10개의 자동화 시나리오를 직접 만들었고, 모두 자동화 가능함을 확인",
            "팀 결과물로 업무 자동화와 업무 지원 기능을 갖춘 웹 플랫폼을 구현·배포",
          ],
        },
        {
          heading: "3일 진행 과정",
          items: [
            "1일차: 주제·범위 확정, 역할 분담, 업무 전·후 샘플 데이터 구축",
            "2일차: 플랫폼 구현·배포, 부서별 시나리오 구현과 테스트·개선",
            "3일차: 발표 자료 작성과 발표",
          ],
        },
        {
          heading: "팀 구성과 기술",
          items: [
            "플랫폼 개발·배포는 팀장, 부서별 자동화 구현·검증은 팀원 3명이 담당",
            "웹 화면(Cloudflare Pages), Python API 서버, LLM API, 문서 처리 모듈",
          ],
        },
        {
          heading: "한계와 다음 단계",
          items: [
            "AI(Claude)로 만든 가상 업무 샘플 데이터로 검증했으며, 실제 사내 데이터는 사용하지 않음",
            "다음 단계: 실제 업무 데이터로 검증하고 자동화 시나리오 확대",
          ],
        },
      ],
      links: [
        { label: "사이트 열기", url: "https://workclone-api-bruz.onrender.com/", note: "로그인 필요 · 첫 접속은 30~60초 걸릴 수 있음" },
      ],
      images: [
        { src: "assets/images/projects/workclone.jpg", caption: "WorkClone 홈 화면 (화면의 수치는 시연용)" },
      ],
    },
    {
      color: "#f0ecff",
      id: "story",
      short: "Story Illustrations",
      title: "Illustrations Beyond the Story",
      period: "2023",
      type: "팀 프로젝트",
      thumbnail: "assets/images/projects/illustration.svg",
      summary: "장르를 고르면 소설을 쓰고 일러스트까지 그려주는 서비스",
      tags: ["GPT-3.5", "Stable Diffusion 2.0", "텍스트 전처리"],
      role: ["텍스트 전처리", "GPT 파인튜닝"],
      stepsTitle: "서비스 흐름",
      steps: [
        { title: "장르 선택", note: "취향에 맞는 장르" },
        { title: "소설 생성", note: "장르별 생성 모델" },
        { title: "요약", note: "키워드 추출" },
        { title: "일러스트", note: "요약 기반 이미지 생성" },
      ],
      sections: [
        {
          heading: "기획 의도",
          items: [
            "개인의 취향에 맞는 장르를 골라 소설을 생성",
            "글만 있는 소설에 어울리는 일러스트를 함께 제공",
          ],
        },
        {
          heading: "프로젝트 목표",
          items: [
            "특정 장르에 맞는 소설 생성 모델 구축",
            "생성한 소설의 요약 모델 구축",
            "요약한 내용을 바탕으로 한 일러스트 생성 모델 구축",
          ],
        },
        {
          heading: "사용 기술",
          items: [
            "소설 생성: GPT-3.5 파인튜닝",
            "이미지 생성: Stable Diffusion 2.0",
            "요약: 키워드 추출",
          ],
        },
        {
          heading: "협업 방식",
          items: [
            "매주 수요일 정기 회의, 다음 회의까지 각자 과제 수행",
          ],
        },
      ],
      links: [
        { label: "Notion 기록", url: "https://golden-snow-cd6.notion.site/Illustrations-Beyond-the-Story-0a294deb01d6482f93d818324feda813" },
      ],
      images: [],
    },
    {
      color: "#e6f4fd",
      id: "wind",
      short: "풍력 데이터 분석",
      title: "풍력발전량 예측 데이터 분석",
      period: "2025.04 – 2025.11",
      type: "데이터 분석",
      thumbnail: "assets/images/projects/wind.svg",
      summary: "발전량 예측을 위한 기상·발전 데이터 분석",
      tags: ["Python", "pandas", "데이터 분석"],
      role: [
        "Kaggle 풍력발전 데이터(두 지역, 각 43,800행) 탐색",
        "결측치·중복 확인과 중복 제거, 시간 데이터 형식 변환",
        "기초 통계량으로 변수별 분포와 특성 파악",
      ],
      stepsTitle: "분석 과정",
      steps: [
        { title: "불러오기", note: "두 지역 데이터" },
        { title: "품질 확인", note: "결측치·중복" },
        { title: "정제", note: "중복 제거" },
        { title: "형식 변환", note: "Time → datetime" },
        { title: "통계 분석", note: "분포와 특성" },
      ],
      sections: [
        {
          heading: "데이터",
          items: [
            "두 지역의 시간 단위 데이터, 지역별 43,800행 · 10개 열 (2017년 1월부터)",
            "시간, 기온, 상대습도, 이슬점, 풍속(10m·100m), 풍향(10m·100m), 돌풍, 발전량",
          ],
        },
        {
          heading: "확인한 내용",
          items: [
            "두 지역 모두 모든 열이 43,800건으로 채워져 결측치가 없음",
            "10m 평균 풍속은 지역 1이 약 3.59m/s, 지역 2가 약 4.69m/s로 차이가 있음",
            "시간 열이 문자열이어서 시계열 분석이 가능하도록 datetime으로 변환",
          ],
        },
        {
          heading: "대회 개요",
          items: [
            "2025 풍력발전량 예측 공모전 (데이터 분석 연합 학회 DBA, 한국동서발전, 60Hz)",
            "목표: 하루 뒤 24시간의 발전량을 1시간 단위로 예측",
            "제공 데이터: 가덕산 풍력발전소 발전량, 터빈 SCADA 데이터 (외부 공공데이터 활용 가능)",
            "평가: NMAE, 예측정산금액",
          ],
        },
        {
          heading: "진행 범위",
          items: [
            "위 분석은 Kaggle 풍력발전 데이터로 진행한 탐색·전처리",
            "대회에는 제출하지 않음",
          ],
        },
      ],
      links: [
        { label: "Notion 기록", url: "https://electric-backpack-46f.notion.site/22a6fc6ed3c380a991e3df80d8f178c2" },
      ],
      images: [],
    },
  ],

  // 4. Side Project
  sideProjects: [
    {
      color: "#fdeef5",
      id: "arcade",
      short: "MIDNIGHT ARCADE",
      title: "MIDNIGHT ARCADE · 자정 오락실",
      period: "",
      type: "Claude Code 활용 프로젝트",
      thumbnail: "assets/images/projects/arcade.jpg",
      summary: "Claude Code로 만든 브라우저 게임 모음",
      tags: ["Claude Code", "TypeScript", "Canvas"],
      role: ["Claude Code를 활용해 게임 사이트 제작"],
      stepsTitle: "플레이 흐름",
      steps: [
        { title: "오락실", note: "게임 고르기" },
        { title: "플레이", note: "키보드·터치" },
        { title: "기록", note: "최고 점수 저장" },
        { title: "보상", note: "코인 지급" },
      ],
      sections: [
        {
          heading: "담긴 게임",
          items: [
            "넘버 하이스트: 순찰이 돌아오기 전에 1~100의 비밀 숫자로 금고 열기",
            "네온 스웜: 이동만으로 버그 몬스터를 상대하는 생존 게임 (공격은 자동)",
            "네온 스네이크: 네온 조각을 먹으며 길어지는 게임",
            "자정의 벽돌: 간판 불빛을 깨며 스테이지를 넘는 벽돌 깨기",
            "레인 러너: 점프와 슬라이드로 장애물을 피하는 달리기",
          ],
        },
        {
          heading: "구성",
          items: [
            "Vite + TypeScript, UI 프레임워크 없이 게임 화면은 HTML5 Canvas",
            "외부 이미지·사운드 파일 없이 Canvas·SVG·CSS로 그리고 Web Audio로 소리 합성",
            "최고 기록·코인·소리 설정은 브라우저에 저장",
          ],
        },
        {
          heading: "품질",
          items: [
            "규칙·저장 로직 자동 테스트 57개 통과",
            "키보드와 터치 지원, 탭을 벗어나면 자동 일시정지",
            "일부 게임은 다음 단계 개발 중",
          ],
        },
      ],
      links: [
        { label: "게임 플레이", url: "arcade/", note: "PC 키보드와 모바일 터치 지원" },
      ],
      images: [{ src: "assets/images/projects/arcade.jpg", caption: "게임 포털 첫 화면" }],
    },
  ],

  // 5. Skills
  //   used    : 프로젝트에서 사용한 기술. projects에는 위 프로젝트의 id를 적습니다.
  //   learned : 학습만 한 기술 (아래에 작게 한 줄로 표시)
  skills: {
    used: [
      { name: "Python",           projects: ["wind"] },
      { name: "Pandas",           projects: ["wind"] },
      { name: "GPT 파인튜닝",     projects: ["story"] },
      { name: "텍스트 전처리",    projects: ["story"] },
      { name: "문서 업무 자동화", projects: ["workclone"] },
      { name: "Claude Code",      projects: ["arcade"] },
    ],
    learned: ["R", "SQL", "PyTorch"],
  },

  // 6. Journey (최근 것부터) — details가 없으면 []
  journey: [
    {
      period: "2026.10 – 2027.04",
      title: "NVIDIA AI CAMPUS",
      tag: "교육 과정",
      details: ["K-디지털 트레이닝 · AI코어 엔지니어 AX과정", "미니 프로젝트로 WORK CLONE 참여"],
    },
    { period: "2026", title: "카페화당", tag: "근무", details: [] },
    { period: "2023 – 2025", title: "루다와인상점", tag: "근무", details: [] },
    {
      period: "2021 – 2026",
      title: "대학교 데이터과학부",
      tag: "학업",
      details: ["Python, SQL, PyTorch 등 학습"],
    },
  ],

  // 7. 푸터
  footer: "© 2026 이재은",
};
