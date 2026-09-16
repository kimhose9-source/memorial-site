# 온라인 추모관 (무빈소 장례용)

빈소를 차리지 않고 가족끼리 조용히 장례(직장, 直葬)를 치르는 분들을 위한 웹사이트입니다.
조문객은 이 페이지에서 고인의 생전 사진·영상·생애를 보고, 추모 글을 남기고, 조의금 계좌를 확인할 수 있습니다.

동그라미재단 AI Academy 6기 "바이브 코딩 입문" 5일차 교안의 순서(정적 웹 페이지 → Public API → Node.js 서버 → Git → GitHub → Render 배포)를 그대로 따라 만들었습니다.

## 화면 구성

| 화면 | 파일 | 내용 |
| --- | --- | --- |
| 첫 화면 | `public/index.html` | 영정 사진, 부고·장례 안내(발인/장지/상주/연락처/장지 날씨), 생전 사진, 생전 영상, 생애 요약, **추모 글 게시판**, **상주 조의금 계좌** |
| 생애 상세 | `public/life.html` | 소개 글, 생애 연보 전체, 사진 전체, 영상 |

- 사진을 누르면 크게 보기(좌우 이동, ESC 닫기), 영상을 누르면 재생 창이 열립니다.
- 계좌번호 옆 **계좌번호 복사** 버튼으로 바로 복사할 수 있습니다.
- 추모 글은 작성한 사람만 삭제할 수 있습니다.

## 폴더 구조

```
웹페이지 만들기 실습/
├── public/            정적 웹 페이지 (HTML, CSS, JavaScript만 사용)
│   ├── index.html     첫 화면
│   ├── life.html      생애 상세 페이지
│   ├── style.css      공통 스타일
│   ├── common.js      고인 정보·사진·연보 데이터, 추모 글 저장소, 공통 함수
│   ├── script.js      첫 화면 동작
│   ├── life.js        생애 상세 페이지 동작
│   ├── weather.js     장지 날씨 위젯 (Open-Meteo 공개 API)
│   └── assets/
│       ├── img/       사진 placeholder (portrait.svg, photo1~6.svg, video-poster.svg)
│       └── video/     영상 파일을 넣는 곳 (memorial.mp4)
├── server.js          Node.js 서버 (정적 파일 제공 + 추모 글 API)
├── data/              추모 글 저장 파일 (messages.json, 서버 실행 시 자동 생성)
├── package.json
├── .env.example       환경 변수 템플릿 (.env 로 복사해서 사용)
├── .gitignore         .env, node_modules, data/messages.json 등 제외
└── render.yaml        Render 배포 설정
```

## 실행 방법

### 1) 가장 간단한 방법 - 파일로 바로 열기
`public/index.html` 을 더블클릭하면 브라우저에서 바로 열립니다.
이 방식에서는 추모 글이 **그 브라우저에만**(localStorage) 저장됩니다.

### 2) 서버로 실행하기 - 추모 글을 모두가 함께 보기
외부 패키지가 없어서 `npm install` 없이 바로 실행됩니다.

```bash
node server.js
```

브라우저에서 `http://localhost:3000` 을 엽니다.
추모 글은 `data/messages.json` 에 저장되어 접속하는 모든 사람이 함께 봅니다.

환경 변수(선택)는 `.env.example` 을 `.env` 로 복사해서 설정합니다.

```bash
cp .env.example .env
```

| 변수 | 설명 |
| --- | --- |
| `PORT` | 서버 포트 (기본 3000) |
| `RESEND_API_KEY` | 새 추모 글이 남겨지면 상주에게 메일을 보낼 때 사용 ([Resend](https://resend.com) 키, `re_` 로 시작) |
| `NOTIFY_EMAIL` | 알림 메일을 받을 주소 |

## 내용 바꾸는 방법

모든 내용은 `public/common.js` 맨 위에 모여 있습니다.

- `MEMORIAL` : 고인 성함·한자·생몰일·향년, 장례 형태, 발인/장지/연락처, 상주 목록, **조의금 계좌**
  - `placeCoords`, `departureDate` 는 장지 날씨 위젯이 사용합니다.
- `PHOTOS` : 생전 사진 목록 (파일을 `public/assets/img/` 에 넣고 경로·설명·연도 수정)
- `VIDEOS` : 생전 영상 목록 (영상 파일을 `public/assets/video/memorial.mp4` 로 넣으면 바로 재생)
- `TIMELINE` : 생애 연보 (`highlight: true` 인 항목만 첫 화면에 표시)
- `BIOGRAPHY` : 생애 상세 페이지의 소개 글

영정 사진은 `public/assets/img/portrait.svg` 를 실제 사진(jpg/png)으로 바꾸고 `MEMORIAL.portrait` 경로를 고치면 됩니다.

> 현재 들어 있는 성함, 날짜, 상주, 계좌번호, 연락처는 **모두 예시**입니다. 실제 정보로 바꿔서 사용하세요.

## Git · GitHub · 배포 (강의 5일차 절차)

이 프로젝트는 이미 Git 저장소로 초기화되어 커밋이 남아 있습니다.

```bash
git log --oneline
```

### GitHub 에 올리기

1. GitHub CLI 설치 (PowerShell)
   ```powershell
   winget install --id GitHub.cli
   ```
   설치 후 PowerShell 을 껐다 켜고 `gh --version` 으로 확인합니다.
2. GitHub 로그인 → `GitHub.com` → `HTTPS` → `Y` → `Login with a web browser` 순서로 선택하고, 터미널의 일회용 코드를 브라우저에 입력합니다.
   ```powershell
   gh auth login
   ```
3. Claude Code 에게 아래처럼 요청하면 리포지토리 생성과 push 까지 진행됩니다. (공개 범위는 Private 추천)
   ```
   이 프로젝트를 GitHub에 "memorial-site"라는 리포지토리로 업로드해줘.
   ```
   직접 하려면:
   ```bash
   gh repo create memorial-site --private --source=. --push
   ```
4. 내용을 고친 뒤에는 "GitHub에 push해줘." 라고 요청하거나 직접 커밋·푸시합니다.
   ```bash
   git add .
   git commit -m "Update memorial content"
   git push
   ```

`.env` 는 `.gitignore` 에 있어 GitHub 에 올라가지 않습니다. 키 없는 `.env.example` 만 올라갑니다.

### Render 로 배포하기

1. [Render](https://render.com) 에 GitHub 계정으로 가입/로그인합니다.
2. 대시보드에서 **New + → Blueprint** 를 누르고 `memorial-site` 리포지토리를 연결합니다. (`render.yaml` 이 자동 인식됩니다)
3. `RESEND_API_KEY`, `NOTIFY_EMAIL` 은 메일 알림을 쓸 때만 Render 화면에서 입력하고, 아니면 비워 둡니다.
4. **Apply** 를 누르면 `https://memorial-site-xxxx.onrender.com` 형태의 주소가 만들어집니다.

무료 인스턴스는 일정 시간 미사용 시 잠들어 첫 접속이 느릴 수 있고, 재배포하면 `data/messages.json` 이 초기화됩니다.
추모 글을 오래 보관하려면 유료 플랜의 persistent disk 나 별도 데이터베이스를 붙여야 합니다.
