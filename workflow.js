/*
 * 워크플로 화면(v2)에만 필요한 설정입니다.
 * 소개·프로젝트·기술·이력 내용은 data.js에 있습니다.
 */
const WORKFLOW = {
  // data.js의 flow 단계 뒤에 이어 붙일 노드 (프로젝트 id와 단계 이름)
  extraNodes: [{ project: "arcade", title: "Side Project", note: "게임 플레이" }],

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
