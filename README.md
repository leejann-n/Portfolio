# 포트폴리오 사이트

빌드 과정이 없는 HTML + CSS + JavaScript 사이트입니다. `profile-site`와는 별개의 폴더입니다.

## 보기

`preview.bat`을 더블클릭하세요. (<http://localhost:8010>)
`index.html`을 직접 열어도 보이지만 게임은 실행되지 않습니다.

- 전체 보기 바로가기: 주소 뒤에 `#all`

## 배포

이 폴더는 <https://github.com/leejann-n/portfolio> 의 `main` 브랜치에 연결되어 있고,
`git push`하면 Vercel이 <https://leejaeeun-portfolio.vercel.app> 에 자동 배포합니다.

```powershell
cd C:\work\portfolio-v2
git add .
git commit -m "내용 수정"
git push
```

배포하면 `data.js`의 이메일과 전화번호 칸 값이 누구에게나 공개됩니다.

## 파일

| 파일 | 역할 |
| --- | --- |
| `data.js` | 내용 (profile-site의 `data.js` 복사본) |
| `workflow.js` | v2 전용 설정: 추가 노드, 게임 창 목록 |
| `index.html` / `style.css` / `script.js` | 화면 |
| `assets/` | 이미지 |
| `arcade/` | 게임 빌드 파일 (profile-site의 복사본) |

## 내용 맞추기

두 폴더는 자동으로 동기화되지 않습니다. v2의 `data.js`에는 전화번호 칸, 작업 흐름(`steps`),
보강한 프로젝트 설명이 추가되어 있으므로 **`profile-site`의 파일로 덮어쓰지 마세요.** 사라집니다.

새 프로젝트를 워크플로에 노드로 보이게 하려면 `data.js`의 `flow` 또는 `workflow.js`의 `extraNodes`에 프로젝트 `id`를 추가하세요.
(`flow`와 `extraNodes`에 없는 프로젝트는 '전체 보기'에만 나타납니다.)
