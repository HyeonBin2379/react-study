# React 실습 환경 설정

- 학습 주차: 1주차 (준비)
- 기준 문서: [처음부터 React 앱 만들기](https://ko.react.dev/learn/build-a-react-app-from-scratch), [Vite 시작하기](https://vite.dev/guide/)
- 작성일: 2026-12-19 (Vite v8.4 기준)

---

## 1. Node.js 설치

Spring 개발에 JDK가 필요하듯이, React 개발 도구(Vite, npm)를 실행하려면 Node.js가 필요해요.

- 요구 버전: **Node.js 20.19 이상 또는 22.12 이상** (Vite 기준, 일부 템플릿은 더 높은 버전 요구)
- 설치: [nodejs.org](https://nodejs.org)에서 LTS 버전 설치

```bash
node -v   # Node.js 버전 확인
npm -v    # npm은 Node.js와 함께 설치됨
```

> 여러 Node 버전을 오가야 한다면 nvm 같은 버전 관리자를 쓰면 편해요. JDK 버전을 SDKMAN으로 관리하는 것과 비슷해요.

---

## 2. 에디터와 브라우저 도구

| 도구 | 용도 |
|---|---|
| VS Code + **ESLint** 확장 | 코드 오류와 React 규칙 위반을 미리 표시 |
| VS Code + **Prettier** 확장 | 저장할 때 코드 포맷 자동 정리 |
| **React Developer Tools** (Chrome/Firefox 확장) | 컴포넌트 트리, props, State를 브라우저에서 확인. 2주차부터 계속 사용 |

---

## 3. Vite로 프로젝트 만들기

React 공식 문서는 처음부터 앱을 만들 때 빌드 도구로 Vite, Parcel, Rsbuild를 권장해요. 로드맵에서는 Vite를 쓰고, 처음에는 TypeScript 없이 **JS 템플릿(`react`)**으로 시작해요.

Vite 앱은 GitHub에서 클론한 `react-study` 저장소 안의 `practice` 폴더에 만들어요. (저장소 구성은 `00-학습-저장소-구성.md` 참고)

```bash
cd react-study
npm create vite@latest practice -- --template react
cd practice
npm install    # 생성 중 3번 질문에서 Yes를 골랐다면 생략
npm run dev
```

- 터미널에 표시된 주소(보통 `http://localhost:5173`)를 브라우저로 열면 기본 화면이 보여요.
- 서버는 `Ctrl + C` 또는 `q` + Enter로 꺼요. 다음부터는 `practice` 폴더에서 `npm run dev`만 실행하면 돼요.

### 생성 중 선택지 (create-vite v9.4 기준)

`npm create vite@latest practice -- --template react`로 실행하면 프로젝트 이름, 프레임워크, 변형(JS/TS) 질문은 명령어에 이미 들어 있어서 나오지 않아요. 실제로 나오는 질문은 아래 3개예요.

| 순서 | 질문 | 선택 | 이유 |
|---|---|---|---|
| 1 | Which linter to use? | **ESLint** | 5주차에 적용할 `eslint-plugin-react-hooks`(공식 문서 Reference의 린트 규칙)가 ESLint 플러그인이고, VS Code ESLint 확장과도 맞아요. Oxlint는 더 빠르지만 학습용 규모에서는 차이가 거의 없어요 |
| 2 | Add Vite DevTools? | **No** (기본값) | Vite의 빌드·모듈 처리 과정을 들여다보는 도구예요. React 학습에는 브라우저의 React Developer Tools만 있으면 돼요 |
| 3 | Install with npm and start now? | Yes 또는 No | Yes면 `npm install`과 `npm run dev`를 바로 실행해요. No면 설치도 건너뛰므로 처음 실행 전에 `npm install`을 직접 해야 해요 |

조건에 따라 나올 수 있는 질문도 있어요.

| 질문 | 나오는 조건 | 선택 |
|---|---|---|
| 대상 폴더가 비어 있지 않음 (Cancel / Remove existing files / Ignore files) | `practice` 폴더가 이미 있고 파일이 들어 있을 때 | 이전에 만들다 만 폴더라면 **Remove existing files**, 남겨야 할 파일이 있다면 **Cancel** 후 폴더를 정리 |
| Package name | 폴더 이름이 npm 패키지 이름 규칙에 맞지 않을 때 (대문자, 공백 등) | 소문자와 `-`만으로 입력 (예: `react-practice`) |

> 명령어에 옵션을 붙이면 질문 없이 바로 진행돼요: `npm create vite@latest practice -- --template react --eslint --no-devtools --immediate`
- Vite의 React 템플릿 종류: `react`, `react-ts`, `react-compiler`, `react-compiler-ts`

### 기본 스크립트

| 명령어 | 역할 |
|---|---|
| `npm run dev` | 개발 서버 실행. 저장하면 브라우저에 바로 반영(HMR) |
| `npm run build` | 배포용 정적 파일 생성 (`dist/` 폴더) |
| `npm run preview` | 빌드 결과를 로컬에서 미리 보기 |

---

## 4. 프로젝트 구조 (Spring과 비교)

```
react-study/
├── .gitignore              # 저장소 전체 제외 규칙 (직접 추가)
├── README.md
└── practice/               # Vite 앱 (create-vite가 생성)
    ├── .gitignore          # Vite 앱 제외 규칙 (자동 생성)
    ├── README.md           # Vite 기본 안내 문서 (지워도 됨)
    ├── eslint.config.js    # ESLint 설정 (린터로 ESLint 선택 시)
    ├── index.html          # 앱이 붙는 유일한 HTML
    ├── package.json
    ├── package-lock.json   # npm install 후 생성
    ├── vite.config.js
    ├── node_modules/       # npm install 후 생성, 커밋 제외
    ├── public/             # 그대로 복사되는 정적 파일
    └── src/
        ├── main.jsx        # 진입점
        ├── App.jsx         # 최상위 컴포넌트
        ├── App.css
        ├── index.css
        └── assets/
```

| 파일·폴더 | 역할 | Spring에 빗대면 |
|---|---|---|
| `package.json` | 의존성과 실행 스크립트 정의 | `build.gradle` / `pom.xml` |
| `node_modules/` | 설치된 라이브러리 | Gradle 캐시의 의존성 jar |
| `package-lock.json` | 설치된 정확한 버전 고정 | Gradle lock 파일 |
| `index.html` | `<div id="root">`에 React 앱이 붙음 | — |
| `src/main.jsx` | `createRoot`로 앱을 시작 | `main()`이 있는 `@SpringBootApplication` 클래스 |
| `src/App.jsx` | 최상위 컴포넌트 | — |
| `vite.config.js` | 빌드와 개발 서버 설정 | `application.yml` 일부 |
| `eslint.config.js` | 린트 규칙 설정 | Checkstyle 설정 파일 |
| `practice/.gitignore` | Vite 앱 폴더 기준 제외 규칙 | — |

> `node_modules/`는 Git에 올리지 않아요. `practice/.gitignore`에 이미 포함돼 있고, 다른 환경에서는 `npm install`로 다시 설치해요. `package-lock.json`은 커밋해요.
>
> Git은 하위 폴더의 `.gitignore`도 그 폴더 기준으로 적용해요. 그래서 `practice/.gitignore`는 Vite 앱 파일을, 루트 `.gitignore`는 `.env` 같은 저장소 전체 규칙을 맡아요.

### `src/main.jsx` 읽어 보기

```jsx
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);
```

- `createRoot`: `index.html`의 `#root` 요소를 React가 관리하도록 연결
- `<StrictMode>`: 개발 모드에서 잠재적인 실수를 찾도록 컴포넌트와 Effect를 한 번 더 실행해요. 로드맵에서는 끝까지 유지해요.

---

## 5. 확인 실습

`src/App.jsx`의 내용을 지우고 아래처럼 바꿔요. 저장하자마자 화면이 바뀌면 환경 설정 완료예요.

```jsx
export default function App() {
  const name = '현빈';
  return <h1>안녕하세요, {name}님! React 공부 1일차</h1>;
}
```

이제 필요 없는 기본 파일(`App.css`의 예제 스타일, `assets/` 안의 로고 등)은 지워도 돼요.

---

## 6. 체크리스트

- [ ] `node -v`로 20.19+ 또는 22.12+ 확인
- [ ] VS Code에 ESLint, Prettier 확장 설치
- [ ] 브라우저에 React Developer Tools 설치
- [ ] `npm create vite@latest`로 프로젝트 생성 후 `npm run dev` 실행
- [ ] `App.jsx`를 수정해서 화면 반영 확인
- [ ] React Developer Tools의 Components 탭에서 `App` 컴포넌트 확인

---

## 다음 단계

- 공식 문서 [빠르게 시작하기](https://ko.react.dev/learn) 읽기
- [틱택토 자습서](https://ko.react.dev/learn/tutorial-tic-tac-toe)를 문서 샌드박스 대신 이 Vite 프로젝트에서 직접 따라 치기
- ESLint `react-hooks` 플러그인 설정은 로드맵 5주차에 진행
