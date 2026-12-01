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
    // 첫 화면에 보이는 강점
    strengths: [
      { icon: "🧹", title: "데이터 전처리", note: "소설 텍스트, 풍력 시계열 데이터" },
      { icon: "📄", title: "문서 자동화", note: "XLSX · DOCX · PPTX · PDF" },
      { icon: "🤝", title: "AI 협업", note: "Claude Code로 게임 사이트 제작" },
    ],
    email: "jeaeun0311@naver.com",
    // 공개되는 값입니다. 비워두면("") 전화번호 칸이 숨겨집니다.
    phone: "010-****-****",
    image: "assets/images/profile.svg",
  },

  /*
   * 3. Projects — 이미지나 '자세히 보기'를 누르면 상세 내용이 열립니다.
   *   color    : 카드 배경색
   *   role     : 내가 맡은 일
   *   sections : 상세 화면의 추가 항목 { heading: "제목", items: ["내용", ...] }
   *   images   : 상세 화면에 보여줄 이미지 { src: "경로", caption: "설명" }  (없으면 [])
   *   links    : 바로가기 버튼 { label: "이름", url: "주소", note: "안내(생략 가능)" }  (없으면 [])
   */
  projects: [
    {
      color: "#e8f5ee",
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
      sections: [
        {
          heading: "해결하려던 문제",
          items: [
            "같은 형식의 엑셀 집계, 문서·보고서 작성을 매번 손으로 반복",
            "회의 녹음을 다시 들으며 회의록을 직접 정리",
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
          items: ["약 10개의 자동화 시나리오를 직접 만들었고, 모두 자동화 가능함을 확인"],
        },
        {
          heading: "팀 구성과 기술",
          items: [
            "플랫폼 개발·배포는 팀장, 부서별 자동화 구현·검증은 팀원 3명이 담당",
            "웹 화면(Cloudflare Pages), Python API 서버, LLM API, 문서 처리 모듈",
          ],
        },
        {
          heading: "검증 범위",
          items: ["AI(Claude)로 만든 가상 업무 샘플 데이터로 검증했으며, 실제 사내 데이터는 사용하지 않음"],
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
      title: "Illustrations Beyond the Story",
      period: "2023",
      type: "팀 프로젝트",
      thumbnail: "assets/images/projects/illustration.svg",
      summary: "장르를 고르면 소설을 쓰고 일러스트까지 그려주는 서비스",
      tags: ["GPT-3.5", "Stable Diffusion 2.0", "텍스트 전처리"],
      role: ["텍스트 전처리", "GPT 파인튜닝"],
      sections: [
        { heading: "서비스 흐름", items: ["장르별 소설 생성", "생성한 소설 요약 (키워드 추출)", "요약 내용을 바탕으로 일러스트 생성"] },
        { heading: "협업 방식", items: ["매주 수요일 정기 회의, 다음 회의까지 각자 과제 수행"] },
      ],
      links: [
        { label: "Notion 기록", url: "https://golden-snow-cd6.notion.site/Illustrations-Beyond-the-Story-0a294deb01d6482f93d818324feda813" },
      ],
      images: [],
    },
    {
      color: "#e6f4fd",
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
      sections: [
        {
          heading: "대회 개요",
          items: [
            "2025 풍력발전량 예측 공모전 (데이터 분석 연합 학회 DBA, 한국동서발전, 60Hz)",
            "목표: 하루 뒤 24시간의 발전량을 1시간 단위로 예측",
            "제공 데이터: 가덕산 풍력발전소 발전량, 터빈 SCADA 데이터 (외부 공공데이터 활용 가능)",
            "평가: NMAE, 예측정산금액",
          ],
        },
        { heading: "진행 범위", items: ["데이터 탐색·전처리 단계까지 진행했으며, 대회에는 제출하지 않음"] },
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
      title: "MIDNIGHT ARCADE · 자정 오락실",
      period: "",
      type: "Claude Code 활용 프로젝트",
      thumbnail: "assets/images/projects/arcade.jpg",
      summary: "Claude Code로 만든 브라우저 게임 모음",
      tags: ["Claude Code", "TypeScript", "Canvas"],
      role: ["Claude Code를 활용해 게임 사이트 제작"],
      sections: [
        { heading: "담긴 게임", items: ["넘버 하이스트", "네온 스웜", "네온 스네이크", "자정의 벽돌", "레인 러너"] },
        { heading: "구성", items: ["Vite + TypeScript, 게임 화면은 HTML5 Canvas", "효과음은 Web Audio로 합성", "일부 게임은 단계별로 개발 중"] },
      ],
      links: [
        { label: "게임 플레이", url: "arcade/", note: "PC 키보드와 모바일 터치 지원" },
      ],
      images: [{ src: "assets/images/projects/arcade.jpg", caption: "게임 포털 첫 화면" }],
    },
  ],

  // 5. Skills — 분야(category)별로 묶고, detail에 무엇을 해봤는지 적습니다.
  skills: [
    {
      category: "데이터 분석",
      color: "#eef4ff",
      items: [
        { name: "Python", detail: "데이터 분석 코드 작성 (대학 과정, 풍력 데이터 분석)" },
        { name: "Pandas", detail: "CSV 불러오기, 결측치·중복 확인과 제거, 시간 형식 변환, 기초 통계" },
        { name: "R",      detail: "대학 과정에서 학습" },
        { name: "SQL",    detail: "대학 과정에서 학습" },
      ],
    },
    {
      category: "AI · 모델",
      color: "#f3efff",
      items: [
        { name: "PyTorch",       detail: "대학 과정에서 학습" },
        { name: "GPT 파인튜닝",  detail: "장르별 소설 생성 서비스에서 담당" },
        { name: "텍스트 전처리", detail: "소설 생성 모델용 데이터 정리" },
      ],
    },
    {
      category: "자동화 · 도구",
      color: "#fff1ec",
      items: [
        { name: "문서 업무 자동화", detail: "XLSX·DOCX·PPTX·PDF 시나리오 약 10개 설계·테스트" },
        { name: "Claude Code",      detail: "브라우저 게임 포털 MIDNIGHT ARCADE 제작" },
      ],
    },
  ],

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
