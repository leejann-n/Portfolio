# 이재은 포트폴리오

빌드 과정이 없는 HTML + CSS + JavaScript 한 페이지 사이트입니다.
구성: 첫 화면 → Projects → Side Project → Skills → Journey

## 파일 구성

| 파일 | 역할 |
| --- | --- |
| `data.js` | **모든 내용** (소개, 연락처, 프로젝트, 기술, 이력, 푸터) |
| `index.html` | 페이지 뼈대 (브라우저 탭 제목과 검색 설명 포함) |
| `style.css` | 디자인 |
| `script.js` | 내용 표시, 프로젝트 상세 모달 |
| `assets/` | 이미지 |

## 내 자료로 바꾸기

| 종류 | 넣는 곳 | 권장 비율 |
| --- | --- | --- |
| 프로필 사진 | `assets/images/` | 1:1 |
| 프로젝트 이미지 | `assets/images/projects/` | 썸네일 16:10 |

파일을 넣은 뒤 `data.js`의 경로를 맞춰주세요. 예: `illustration.svg`를 `illustration.jpg`로 바꿨다면 `data.js`의 경로도 `.jpg`로 수정합니다.
Vercel은 파일 이름의 **대소문자를 구분**합니다.

프로젝트 상세 화면에 사진을 더 넣으려면 해당 프로젝트의 `images`에 추가합니다.

```js
images: [
  { src: "assets/images/projects/illustration-1.jpg", caption: "생성한 일러스트" },
],
```

## 게임(arcade 폴더) 갱신하기

`arcade/`는 `C:\work\midnight-arcade`를 빌드한 결과입니다. 직접 고치지 말고 게임을 수정한 뒤 다시 빌드하세요.

```powershell
cd C:\work\midnight-arcade
npm test
npx tsc --noEmit
npx vite build --base=./ --outDir C:\work\profile-sitercade --emptyOutDir
```

게임은 `index.html` 더블클릭으로는 실행되지 않고, 로컬 서버나 배포 주소에서 실행됩니다.

## 로컬에서 확인하기

- 간단히: `index.html` 더블클릭
- 배포 환경과 비슷하게 (PowerShell):

```powershell
cd C:\work\profile-site
python -m http.server 8000
```

브라우저에서 <http://localhost:8000> 접속, 종료는 `Ctrl + C`.

## Vercel 배포하기

### 방법 1: Vercel CLI (Node.js 필요)

```powershell
cd C:\work\profile-site
npx vercel          # 첫 실행: 로그인 후 질문에는 기본값(Enter). 미리보기 배포
npx vercel --prod   # 정식 주소에 배포
```

### 방법 2: GitHub 연동 (수정할 때마다 자동 배포)

1. GitHub에서 새 저장소를 만듭니다.
2. 이 폴더를 올립니다.

```powershell
cd C:\work\profile-site
git init
git add .
git commit -m "포트폴리오"
git branch -M main
git remote add origin https://github.com/<아이디>/<저장소>.git
git push -u origin main
```

3. <https://vercel.com/new> 에서 저장소를 Import 합니다.
4. Framework Preset은 **Other**, Build Command와 Output Directory는 비워두고 **Deploy**.

이후에는 `git push`만 하면 자동으로 다시 배포됩니다.

## 배포 전 확인

- 링크 공유 미리보기가 나오려면 `index.html`의 `og:image`를 배포 주소가 포함된 전체 주소로 바꿔야 합니다.
- 직함이나 이름을 바꾸면 `index.html`의 설명 태그와 `assets/images/og.png`도 함께 바꿔주세요.
- 배포하면 이메일과 전화번호가 누구에게나 공개됩니다.
- WORK CLONE은 팀 프로젝트이므로 화면 캡처를 공개하기 전에 팀원 동의를 받으세요.
