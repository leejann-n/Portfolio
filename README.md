# 포트폴리오 사이트 · 노선도

**[사이트 열기 → leejaeeun-portfolio.vercel.app](https://leejaeeun-portfolio.vercel.app/)**

[![이재은 · AI Agent 개발자 포트폴리오](assets/images/og.png)](https://leejaeeun-portfolio.vercel.app/)

빌드 과정이 없는 HTML + CSS + JavaScript 사이트입니다.
프로젝트와 기술을 지하철 노선도로 보여주고, 역을 누르면 열차가 달려가 상세 내용을 엽니다.

## 보기

`preview.bat`을 더블클릭하세요. (<http://localhost:8020>)
`index.html`을 직접 열어도 보이지만 게임은 실행되지 않습니다.

- 한눈에 훑는 화면: 위쪽 **전체 보기** 버튼, 또는 주소 뒤에 `#all`
- 좁은 화면(1000px 미만)에서는 노선이 세로 목록으로 바뀝니다.

## 기능

| 기능 | 사용법 |
| --- | --- |
| 역 누르기 | 열차가 그 역까지 달려간 뒤 상세 안내판이 열립니다. |
| 역 미리보기 | 마우스를 올리면 프로젝트 요약 카드가 뜹니다. |
| 노선 선택 | 위쪽 노선 칩(또는 노선 표지)을 누르면 그 노선만 강조되고 요약 카드가 열립니다. 다시 누르면 해제됩니다. |
| 방향키 | 역에 포커스를 두고 ←↑↓→로 이동, Enter로 열기 |
| ▶ 전 노선 운행 | 모든 열차가 종착역(연락처)으로 달려갑니다. |
| 직접 링크 | `#jobbrief` `#flipfact` `#sowhat` `#kbeauty` `#workclone` `#wind` `#story` `#arcade` `#contact` `#all` — 안내판의 **링크 복사** 버튼으로도 만들 수 있습니다. |
| 인쇄 / PDF | 전체 보기의 **인쇄 / PDF로 저장** (인쇄할 때는 밝은 이력서 모양으로 바뀝니다) |
| 움직임 줄이기 | 운영체제의 '동작 줄이기' 설정이면 애니메이션이 꺼집니다. |

## 파일

| 파일 | 역할 |
| --- | --- |
| `data.js` | 내용 (소개, 프로젝트, 기술, 이력) |
| `map.js` | 노선도 설정: 노선과 색, 종착역, 게임 창 목록 |
| `index.html` / `style.css` / `script.js` | 화면 (어두운 테마, 인쇄용 스타일 포함) |
| `assets/` | 이미지 (`images/og.png`는 링크 공유 미리보기) |
| `arcade/` | 게임 빌드 파일 (`midnight-arcade` 프로젝트의 빌드 결과) |

## 노선도 고치기

- **노선 하나 = 프로젝트 하나**이고, 역은 자동으로 만들어집니다.
  - 기술 역: `data.js`의 `skills.used` 중 그 프로젝트(`projects`에 id가 있는 것)에 쓴 기술
  - 프로젝트 역: 노선의 가장 큰 역
- 새 프로젝트를 노선에 올리려면 `data.js`에 프로젝트를 추가하고 `map.js`의 `lines`에 `{ project: "id", color, strong }`을 추가하세요.
- 노선 이름은 `data.js`의 `flow` 제목에 "선"을 붙여 만듭니다. (예: 데이터 → 데이터선)
- `branch: true`인 노선은 종착역(AI Agent)으로 합쳐지지 않고 따로 달립니다.
- 노선은 6개까지, 기술 역은 노선마다 3개까지를 권합니다. `map.js`에 없는 프로젝트는 '전체 보기'에만 나옵니다.

## 배포

이 폴더는 <https://github.com/leejann-n/Portfolio> 의 `main` 브랜치에 연결해 쓰도록 만들었습니다.
`git push`하면 Vercel이 자동 배포합니다.

배포하면 `data.js`의 이메일과 전화번호 칸 값이 누구에게나 공개됩니다.
