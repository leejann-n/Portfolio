/*
 * 노선도 화면(v3)에만 필요한 설정입니다.
 * 소개·프로젝트·기술·이력 내용은 data.js에 있습니다.
 *
 * 노선 하나 = 프로젝트 하나입니다. 역은 자동으로 만들어집니다.
 *   - 기술 역: data.js의 skills.used 중 그 프로젝트에 쓴 기술
 *   - 프로젝트 역: 노선의 가장 오른쪽에 있는 큰 역
 * 노선 이름은 data.js의 flow 제목(예: "데이터")에 "선"을 붙여 만듭니다.
 */
const METRO = {
  lines: [
    // color: 어두운 배경 위에서 빛나는 노선 색
    // strong: 흰 글자를 올리는 진한 색 (안내판 머리글, 대비 4.5:1 이상)
    { project: "jobbrief",  color: "#9a82ff", strong: "#5a3fd0" },
    { project: "flipfact",  color: "#5fd38a", strong: "#1f7a45" },
    { project: "sowhat",    color: "#5aa2ff", strong: "#2257b8" },
    { project: "kbeauty",   color: "#19c7d0", strong: "#0b7f86" },
    { project: "workclone", color: "#ffa73d", strong: "#a85200" },
    // 풍력 데이터 분석과 Story Illustrations는 노선도에서 빼고 '전체 보기'에만 보여줍니다.
    // branch: true → 종착역으로 합쳐지지 않고 따로 달리는 지선
    { project: "arcade",    color: "#ff4d9d", strong: "#c41163", branch: true, name: "게임선" },
  ],

  // 노선들이 모이는 종착역 (누르면 연락처)
  terminal: { name: "AI Agent", sub: "종착역 · 연락하기" },

  // 누르면 상세 패널 대신 '게임 창'이 열리는 프로젝트
  game: {
    project: "arcade",
    // 첫 번째 항목이 창을 열었을 때 바로 실행됩니다.
    tabs: [
      { label: "넘버 하이스트", url: "arcade/games/number-heist/index.html" },
      { label: "네온 스웜", url: "arcade/games/neon-swarm/index.html" },
      { label: "네온 스네이크", url: "arcade/games/neon-snake/index.html" },
      { label: "자정의 벽돌", url: "arcade/games/midnight-bricks/index.html" },
      { label: "레인 러너", url: "arcade/games/rain-runner/index.html" },
      { label: "오락실 홈", url: "arcade/index.html" },
    ],
  },
};
