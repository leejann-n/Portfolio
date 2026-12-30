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
    email: "jeaeun02@gmail.com",
    // 공개되는 값입니다. 비워두면("") 전화번호 칸이 숨겨집니다.
    phone: "010-****-8849",
    // GitHub 주소. 비워두면("") GitHub 링크가 숨겨집니다.
    github: "https://github.com/leejann-n",
    // LinkedIn 주소. 비워두면("") LinkedIn 링크가 숨겨집니다.
    linkedin: "https://www.linkedin.com/in/재은-이-0487b244a",
    image: "assets/images/profile.svg",
  },

  // 2. 흐름 한 줄 — 누르면 해당 프로젝트(id)로 이동합니다. []로 비우면 숨겨집니다.
  flow: [
    { title: "취업",    note: "공고 맞춤 준비",   project: "jobbrief" },
    { title: "성분",    note: "규정 근거 분석",   project: "flipfact" },
    { title: "공지",    note: "마감·할 일 추출",  project: "sowhat" },
    { title: "데이터",  note: "시장 흐름 분석",  project: "kbeauty" },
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
      color: "#f7efe0",
      id: "jobbrief",
      short: "JobBrief",
      title: "JobBrief · 공고 맞춤 취업 준비 에이전트",
      period: "2026.12",
      type: "개인 프로젝트 · Claude Code 활용",
      thumbnail: "assets/images/projects/jobbrief.jpg",
      summary: "채용 공고와 이력서로 기업 분석, 경험 갭 분석, 자소서 첨삭, 모의 면접까지 돕는 AI 에이전트",
      tags: ["LangGraph", "RAG", "Text-to-SQL", "LLM 평가"],
      role: [
        "재무 숫자는 SQL로 조회하고, 사업보고서는 RAG로 근거를 찾도록 역할을 분리",
        "모든 리스크 항목에 출처를 붙이고, 출처가 없는 항목은 코드가 제거하도록 설계",
        "결과를 보기 전에 기준을 정하고(사전 등록), 통과와 미달을 모두 기록하는 평가 체계 구성",
        "내 이력서와 실제 공고로 직접 써 보며 문제를 찾아 고침",
      ],
      stepsTitle: "분석 흐름",
      steps: [
        { title: "공고 구조화", note: "요구 역량 추출" },
        { title: "기업 조회", note: "DART 재무·공시" },
        { title: "리스크 분석", note: "사업보고서 RAG + 근거 검증" },
        { title: "갭 분석", note: "요구 역량 × 내 경험" },
        { title: "면접 준비", note: "예상 질문 · 모의 면접" },
      ],
      sections: [
        {
          heading: "평가 결과",
          items: [
            "재무 자연어 질의: 확장 40문항 40/40 정답, 숫자 환각 0건",
            "사업보고서 검색: 질문 30개에서 Recall@5 0.967",
            "리스크 근거성: 첫 측정 93.0%였지만 4회 반복하면 75.0~88.4%로 목표(93%) 미달",
            "근거 검증 노드 추가: 4회 합산 0.844 → 0.890으로 개선(p = 0.0107)했지만 목표 달성은 4회 중 1회로 미달",
            "답변 피드백 형식 위반: 6/48 → 0/48",
          ],
        },
        {
          heading: "직접 써 보고 고친 것",
          items: [
            "내 이력서와 실제 공고 2건으로 사용해 문제 5건을 찾고 모두 수정",
            "공시가 없는 회사의 빈칸에 이유 표시, 금융사 부채비율에 비교 주의 주석 추가",
            "예상 질문이 하지 않은 일을 전제하지 않도록 프롬프트 규칙과 코드 경고 추가",
          ],
        },
        {
          heading: "배운 점",
          items: [
            "한 번 통과한 점수는 결론이 아니었고, 반복 측정으로 결론을 고침",
            "평가를 통과해도 직접 써 보면 다른 문제가 보임",
          ],
        },
        {
          heading: "한계",
          items: [
            "모의 면접·질문 전제·검증 노드의 사람 판정이 부족해 일부 결과는 미정",
            "생성 모델과 채점 모델이 같은 Claude 계열이고, 평가 입력은 대부분 가상 데이터",
            "전체 분석 시간(중앙값 93초)이 목표 90초에 미달",
          ],
        },
      ],
      links: [
        { label: "온라인 데모", url: "https://jobbrief-demo.streamlit.app/", note: "저장된 가상 데이터를 보는 읽기 전용 화면 · 첫 접속은 느릴 수 있음" },
        { label: "개발기", url: "https://github.com/leejann-n/JobBrief/blob/main/docs/DEVLOG.md" },
        { label: "GitHub", url: "https://github.com/leejann-n/JobBrief" },
      ],
      images: [
        { src: "assets/images/projects/jobbrief.jpg", caption: "분석 화면 (가상 공고·가상 이력서)" },
      ],
    },
    {
      color: "#fdeef5",
      id: "flipfact",
      short: "FlipFact",
      title: "FlipFact · 화장품 성분 분석 에이전트",
      period: "2026.12 – 개발 중",
      type: "개인 프로젝트 · Claude Code 활용",
      thumbnail: "assets/images/projects/flipfact.jpg",
      summary: "식약처 고시 규칙이 판정하고, AI는 근거를 붙여 설명만 하는 성분 분석 서비스",
      tags: ["LangGraph", "공공데이터", "RAG", "회귀 테스트"],
      role: [
        "식약처 공공데이터와 고시 별표 1,325항목을 정제해 규칙 데이터로 구축",
        "규정 판정은 코드가, 설명은 LLM이 맡고 근거 없는 문장은 걸러내는 구조로 설계",
        "평가 점수가 기준선보다 나빠지면 push를 막는 회귀 게이트 구성",
      ],
      stepsTitle: "분석 흐름",
      steps: [
        { title: "성분 읽기", note: "텍스트 입력" },
        { title: "이름 맞추기", note: "정확·퍼지·임베딩" },
        { title: "규정 검사", note: "고시 별표 1·2" },
        { title: "설명", note: "근거가 달린 문장" },
        { title: "검증", note: "근거 없는 문장 제거" },
      ],
      sections: [
        {
          heading: "평가 결과",
          items: [
            "성분 이름 맞추기: 정확도 99.8% (631/632)",
            "규정 검사: 별표 항목 61/61, 제품 기준 88.9% (16/18)로 목표 100%에는 미달",
            "지식 검색: 상위 1건 적중 40/40, 근거 없는 질문 기권 8/8",
          ],
        },
        {
          heading: "현재 상태와 다음 단계",
          items: [
            "성분 분석 기능까지 배포 완료, 계속 개발 중",
            "배포본은 규정 판정과 근거만 보여주며 AI 설명은 꺼져 있음",
            "다음 단계: 개인화, 제품 비교, 인사이트 대시보드",
          ],
        },
        {
          heading: "한계",
          items: [
            "제품 기준 평가가 18건으로 작고, 전성분표만으로는 배합 농도를 판단할 수 없음",
            "의료 진단이 아니며, 규정에 걸리지 않았다는 것이 안전하다는 뜻은 아님",
          ],
        },
      ],
      links: [
        { label: "사이트 열기", url: "https://flipfact.streamlit.app", note: "첫 접속은 30~60초 걸릴 수 있음" },
        { label: "GitHub", url: "https://github.com/leejann-n/Flipfact" },
      ],
      images: [
        { src: "assets/images/projects/flipfact-cards.jpg", caption: "성분표와 판정 카드 (예시용 가상 목록)" },
      ],
    },
    {
      color: "#eaf2ff",
      id: "sowhat",
      short: "SoWhat?",
      title: "SoWhat? · 공지 정리 서비스",
      period: "2026.12",
      type: "개인 프로젝트 · Claude Code 활용",
      thumbnail: "assets/images/projects/sowhat.jpg",
      summary: "긴 공지에서 마감·할 일·놓치면·금지만 원문 근거와 함께 뽑아 주는 웹 서비스",
      tags: ["Next.js", "Supabase", "Claude API", "근거 검증"],
      role: [
        "AI가 찾은 근거 문장이 원문에 있는지 코드로 대조하고, 확인되지 않으면 '확인 필요'로 표시",
        "'내일', '다음 주 금요일' 같은 상대 날짜는 AI가 아니라 코드가 계산하도록 설계",
        "구글 캘린더 동기화, 공유 링크, 저장한 공지 안에서만 답하는 챗봇까지 구현·배포",
      ],
      stepsTitle: "처리 흐름",
      steps: [
        { title: "공지 입력", note: "글·캡처·PDF·Word" },
        { title: "AI 추출", note: "4가지 유형으로 분류" },
        { title: "코드 검증", note: "근거 문장과 날짜 확인" },
        { title: "정리", note: "할 일 목록과 달력" },
      ],
      sections: [
        {
          heading: "평가 결과",
          items: [
            "추출 재현율 96.7% (117/121), 정밀도 84.8% (117/138)",
            "날짜 정확도 96.2% (51/53), 놓친 마감 정답 0개",
          ],
        },
        {
          heading: "가장 어려웠던 점과 해결",
          items: [
            "정밀도를 높이려고 프롬프트 규칙을 더했더니 재현율이 92.6%에서 74.4%로 하락",
            "핵심 항목을 숨기던 규칙을 찾아 철회하고, 다음 평가에서 98.3%로 회복",
          ],
        },
        {
          heading: "한계",
          items: ["직접 쓴 가상 공지 20건으로 평가해, 실제 공지에서는 결과가 다를 수 있음"],
        },
      ],
      links: [
        { label: "사이트 열기", url: "https://sowhat-notice.vercel.app" },
        { label: "GitHub", url: "https://github.com/leejann-n/SoWhat-notice" },
      ],
      images: [
        { src: "assets/images/projects/sowhat.jpg", caption: "분석 결과 화면 (예시 공지)" },
      ],
    },
    {
      color: "#e6f4fd",
      id: "kbeauty",
      short: "K-Beauty 분석",
      title: "K-Beauty Market Analysis · 기능성 화장품 시장 분석",
      period: "2026.12",
      type: "개인 프로젝트 · Claude Code 활용",
      thumbnail: "assets/images/projects/kbeauty.jpg",
      summary: "식약처 보고 데이터 약 20만 건으로 본 기능성 화장품 시장. 리포트와 대시보드",
      tags: ["SQL", "Python", "공공데이터", "데이터 시각화"],
      role: [
        "공공데이터 API로 199,312건을 수집하고 SQLite에 적재해 SQL로 분석",
        "결과를 보기 전에 지표와 판정 기준을 정하고, 바꾼 점은 기록으로 남김",
        "특정 회사의 대량 보고를 뺀 결과까지 비교해 결론이 유지되는지 확인",
      ],
      stepsTitle: "분석 과정",
      steps: [
        { title: "질문·기준", note: "결과를 보기 전에" },
        { title: "수집", note: "공공데이터 API" },
        { title: "정제", note: "기능 유형 분류" },
        { title: "SQL 분석", note: "추이·비중·집중도" },
        { title: "검증", note: "한 회사 제외 비교" },
      ],
      sections: [
        {
          heading: "결론",
          items: [
            "같은 기간 기준 보고 건수가 2023년 14,826건에서 2026년 23,279건으로 57% 증가",
            "보고 업체가 2,594곳에서 4,089곳으로 늘었고, 업체당 보고는 5.8건에서 5.7건으로 거의 그대로",
            "제품명 1,000개당 PDRN이 들어간 수가 4.3개에서 55.1개로 12.9배 증가 (2021~2023년 → 2024~2026년)",
            "새 업체 6,088곳 중 첫 보고 후 1~2년 사이에 다시 보고한 곳은 35.8%",
            "미백 비중은 5.6%p 늘어 기준(5%p)을 넘었지만, 한 회사를 빼면 4.8%p라 추세로 단정하지 않음",
          ],
        },
        {
          heading: "가장 어려웠던 점과 해결",
          items: [
            "기능 이름 칸에 자외선 차단이 없어 0건으로 집계될 뻔함",
            "효능 문서 본문과 SPF 값을 함께 읽어 41,807건을 찾고, 2014년 이후 99.9%를 분류",
            "2023년 '비건' 제품명 급증은 한 회사의 대량 보고(619건 중 361건)가 만든 착시임을 확인",
          ],
        },
        {
          heading: "한계",
          items: [
            "보고 건수는 매출이나 신제품 수가 아님",
            "같은 자료를 쓴 언론 보도보다 건수가 1.5~3.1% 적고, 원인은 확인하지 못함",
          ],
        },
      ],
      links: [
        { label: "리포트 보기", url: "reports/kbeauty.html" },
        { label: "대시보드", url: "reports/kbeauty-dashboard.html" },
        { label: "GitHub", url: "https://github.com/leejann-n/kbeauty-market-analysis" },
      ],
      images: [
        { src: "assets/images/projects/kbeauty-report.jpg", caption: "분석 리포트 첫 화면" },
        { src: "assets/images/projects/kbeauty-dashboard.jpg", caption: "대시보드" },
      ],
    },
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
      color: "#f6e9ec",
      id: "wine",
      short: "와인은 처음이라",
      title: "와인은 처음이라 · 와인 추천 게임",
      period: "2026.12",
      type: "개인 프로젝트 · Claude 활용",
      thumbnail: "assets/images/projects/wine.jpg",
      summary: "와인 가게에서 일한 경험으로 만든, 실제 와인 2,000종에서 한 병을 고르는 추천 게임",
      tags: ["추천 시스템", "JavaScript", "Python", "Canvas"],
      role: [
        "와인을 잘 모르는 사람이 놀면서 고르는 법을 배우도록 게임, 추천, 취향 테스트, 일기, 수업을 하나로 기획",
        "직접 해 보며 단조로운 진행, 비슷한 질문, 적은 와인 수 같은 문제를 찾아 고쳐 나감",
        "맛 점수와 가격은 추정치라는 점을 화면과 문서에 표시",
      ],
      stepsTitle: "추천 흐름",
      steps: [
        { title: "말 이해", note: "음식·상황·맛·예산" },
        { title: "채점", note: "2,000병 모두 비교" },
        { title: "취향 반영", note: "일기와 테스트" },
        { title: "세 병 제안", note: "서로 다른 이유와 함께" },
      ],
      sections: [
        {
          heading: "만든 이유",
          items: [
            "와인 가게에서 일할 때 정보가 방대해 공부하기 어려웠던 경험에서 출발",
            "실제 손님에게 추천했던 상황(교수님 선물, 회·소고기에 맞는 와인, 파티)을 게임 속 주문과 추천 규칙으로 옮김",
          ],
        },
        {
          heading: "데이터",
          items: [
            "연구용 공개 데이터 X-Wines 약 10만 종에서 2,000종을 골라 스타일 269가지, 나라 31곳으로 정리",
            "당도·바디·산도·타닌과 가격은 스타일별로 어림한 값",
          ],
        },
        {
          heading: "확인한 것",
          items: [
            "한국어 요청 66개와 술을 권하면 안 되는 상황 5개에서 71/71 통과 (규칙과 함께 쓴 질문)",
            "취향 테스트의 모든 답 조합 65,536가지에서 12유형이 각각 약 8.3%로 고르게 나옴",
          ],
        },
        {
          heading: "한계",
          items: [
            "정해진 규칙으로 답해서 처음 보는 표현은 못 알아들을 수 있음",
            "일기와 게임 기록은 쓰던 브라우저에만 저장됨",
          ],
        },
      ],
      links: [
        { label: "게임 플레이", url: "https://leejann-n.github.io/first-time-wine/", note: "설치 없이 PC와 모바일에서" },
        { label: "GitHub", url: "https://github.com/leejann-n/first-time-wine" },
      ],
      images: [{ src: "assets/images/projects/wine.jpg", caption: "손님의 주문을 듣는 게임 화면 (손님 그림은 AI 생성)" }],
    },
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

  // 4-1. More Projects — '전체 보기'에 작은 카드로만 보여줍니다. []로 비우면 숨겨집니다.
  moreProjects: [
    {
      title: "암행어사, 빈 곳간",
      summary: "단서를 모아 범인을 지목하고, 내린 판결이 다음 계절을 바꾸는 3D 추리극",
      note: "설치 없이 브라우저에서 플레이",
      tags: ["Three.js", "JavaScript"],
      links: [
        { label: "플레이", url: "https://leejann-n.github.io/eosa-empty-granary/" },
        { label: "제작기", url: "https://leejann-n.github.io/eosa-empty-granary/portfolio/" },
        { label: "GitHub", url: "https://github.com/leejann-n/eosa-empty-granary" },
      ],
    },
    {
      title: "NARU",
      summary: "소리 내어 말하면 원어민이 평가해 주는 한일 언어교환 앱",
      note: "모의 서버로 동작하는 데모",
      tags: ["React Native", "Supabase"],
      links: [
        { label: "데모", url: "https://naruuu.netlify.app" },
        { label: "GitHub", url: "https://github.com/leejann-n/NARU" },
      ],
    },
    {
      title: "Wallet Diary",
      summary: "영수증 사진을 읽어 지출을 기록하고 분석하는 지갑 컨셉 가계부",
      note: "데모에는 샘플 데이터가 들어 있음",
      tags: ["Python", "OCR"],
      links: [
        { label: "데모", url: "https://leejann-n.github.io/Wallet-diary/" },
        { label: "GitHub", url: "https://github.com/leejann-n/Wallet-diary" },
      ],
    },
    {
      title: "단톡방 대상 시상식",
      summary: "카카오톡 대화 파일을 분석해 수상자를 발표하는 웹앱",
      note: "대화 분석은 브라우저 안에서 처리",
      tags: ["Next.js", "텍스트 분석"],
      links: [
        { label: "사이트", url: "https://chatawards.vercel.app/" },
        { label: "GitHub", url: "https://github.com/leejann-n/Chat-awards" },
      ],
    },
  ],

  // 5. Skills
  //   used    : 프로젝트에서 사용한 기술. projects에는 위 프로젝트의 id를 적습니다.
  //   learned : 학습만 한 기술 (아래에 작게 한 줄로 표시)
  skills: {
    used: [
      { name: "LangGraph",        projects: ["jobbrief", "flipfact"] },
      { name: "RAG",              projects: ["jobbrief", "flipfact"] },
      { name: "Text-to-SQL",      projects: ["jobbrief"] },
      { name: "공공데이터 정제",  projects: ["flipfact", "kbeauty"] },
      { name: "Next.js",          projects: ["sowhat"] },
      { name: "Supabase",         projects: ["sowhat"] },
      { name: "AI 근거 검증",     projects: ["sowhat"] },
      { name: "SQL",              projects: ["kbeauty"] },
      { name: "Python",           projects: ["kbeauty", "wind"] },
      { name: "Pandas",           projects: ["wind"] },
      { name: "GPT 파인튜닝",     projects: ["story"] },
      { name: "텍스트 전처리",    projects: ["story"] },
      { name: "문서 업무 자동화", projects: ["workclone"] },
      { name: "Claude Code",      projects: ["arcade"] },
    ],
    learned: ["R", "PyTorch"],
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
