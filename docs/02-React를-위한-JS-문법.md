# React를 위한 JS 문법

- 학습 주차: 1주차 (준비)
- 대상: Java/Spring 개발자가 React 공식 문서를 읽기 전에 알아야 할 JS 문법
- 실행 방법: 브라우저 개발자 도구 콘솔 또는 터미널의 `node` 명령

JS 전체를 다시 배우기보다 **Java와 다르게 동작하는 부분**과 **React 코드에 자주 나오는 문법**만 골랐어요. 항목마다 React에서 어디에 쓰이는지 함께 적었어요.

---

## 요약표

| #   | 문법                        | React에서 쓰이는 곳           | 로드맵 주차 |
| --- | --------------------------- | ----------------------------- | ----------- |
| 1   | `const` / `let`             | 모든 변수 선언                | 전체        |
| 2   | 화살표 함수, 함수는 값      | 이벤트 핸들러, `map` 콜백     | 2~3주차     |
| 3   | 템플릿 리터럴               | 문자열 조합, `className`      | 전체        |
| 4   | 객체·배열 리터럴, 단축 속성 | State 데이터                  | 3주차       |
| 5   | 구조 분해 할당              | props, `useState`             | 2~3주차     |
| 6   | 전개 연산자                 | 불변 업데이트                 | 3주차       |
| 7   | 배열 메서드                 | 리스트 렌더링, 추가·삭제·수정 | 2~3주차     |
| 8   | 조건 표현식, truthy/falsy   | 조건부 렌더링                 | 2주차       |
| 9   | `===`와 참조 비교           | State 변경 감지               | 3주차       |
| 10  | 모듈 import/export          | 컴포넌트 파일 분리            | 2주차       |
| 11  | Promise, async/await        | 데이터 가져오기               | 5주차       |

---

## 1. `const` / `let`

```js
const cards = []; // 재할당 불가 (Java의 final과 비슷)
cards.push('a'); // 하지만 내용은 바뀜! const는 '참조'만 고정
let count = 0; // 재할당이 필요할 때만 let
```

- `var`는 쓰지 않아요.
- **React:** 거의 모든 변수를 `const`로 선언해요. "const인데 왜 내용이 바뀌지?"를 이해해야 3주차의 불변성이 쉬워요.
- 자세한 비교와 `var`를 쓰지 않는 이유, React에서 `const`를 쓰는 이유는 `02-1-const-let-var-비교.md`에 정리했어요.

---

## 2. 화살표 함수, 함수는 값

```js
function add(a, b) {
  return a + b;
}
const add2 = (a, b) => a + b; // 한 줄이면 return 생략
const toUpper = (s) => s.toUpperCase(); // 인자가 하나면 괄호 생략

const run = (fn) => fn(1, 2); // 함수를 인자로 전달
run(add2); // 3
```

- JS에서 함수는 변수에 담고, 인자로 넘기고, 반환할 수 있는 값이에요.
- **React:** `onClick={handleClick}`은 함수를 **넘기는** 것이고, `onClick={handleClick()}`은 렌더링 중에 **바로 호출**하는 실수예요. Java의 메서드 참조(`this::handle`)와 람다를 떠올리면 돼요.
- 함수를 인자로 넘기는 원리와 비동기에서 콜백이 필요한 이유는 `02-2-콜백-함수의-동작-원리.md`에 정리했어요.

---

## 3. 템플릿 리터럴

```js
const title = 'React';
console.log(`${title} 공부 ${1 + 1}일차`); // React 공부 2일차
```

- 백틱(`` ` ``)으로 감싸고 `${}` 안에 표현식을 넣어요.

---

## 4. 객체·배열 리터럴, 단축 속성

```js
const title = '문서 읽기';
const status = 'todo';
const card = { title, status }; // { title: title, status: status }와 같음
```

- **React:** Java처럼 클래스를 먼저 정의하지 않고, 데이터는 대부분 객체 리터럴로 다뤄요.

---

## 5. 구조 분해 할당

```js
const card = { id: 1, title: '문서 읽기', status: 'todo' };
const { title, status } = card;

const [first, second] = ['a', 'b'];

function Card({ title, status }) {
  /* 매개변수에서 바로 분해 */
}
```

- **React:** props는 `function Card({ card, onDelete })`처럼, State는 `const [count, setCount] = useState(0)`처럼 항상 구조 분해로 받아요.

---

## 6. 전개 연산자 `...`

```js
const card = { id: 1, title: '문서 읽기', status: 'todo' };
const moved = { ...card, status: 'doing' }; // 복사 후 status만 교체

const cards = [card];
const added = [...cards, { id: 2, title: '새 카드', status: 'todo' }];

console.log(card === moved); // false → 새 객체
```

- 원본을 고치지 않고 새 객체·배열을 만들어요.
- **얕은 복사**라서 중첩된 객체는 따로 복사해야 해요.
- **React:** 3주차 핵심인 **불변 업데이트**가 바로 이 문법이에요.

---

## 7. 배열 메서드

Java Stream과 비슷하지만 `.collect()` 없이 바로 배열이 반환돼요.

```js
const cards = [
  { id: 1, title: '문서 읽기', status: 'todo' },
  { id: 2, title: '자습서', status: 'done' },
];

cards.map((c) => c.title); // ['문서 읽기', '자습서']
cards.filter((c) => c.status === 'todo'); // todo만
cards.find((c) => c.id === 2); // 첫 번째 일치 요소
cards.some((c) => c.status === 'done'); // true
cards.reduce((sum, c) => sum + 1, 0); // 2
```

| Java Stream                        | JS 배열 메서드 |
| ---------------------------------- | -------------- |
| `stream().map(...).toList()`       | `map(...)`     |
| `stream().filter(...).toList()`    | `filter(...)`  |
| `stream().filter(...).findFirst()` | `find(...)`    |
| `stream().anyMatch(...)`           | `some(...)`    |
| `stream().reduce(...)`             | `reduce(...)`  |

### 원본을 바꾸는 메서드 vs 새 배열을 반환하는 메서드

| 원본을 **바꾸는** 메서드 (State에 쓰면 안 됨) | 새 배열을 **반환하는** 메서드 (State에 사용)                             |
| --------------------------------------------- | ------------------------------------------------------------------------ |
| `push`, `pop`, `splice`, `sort`, `reverse`    | `map`, `filter`, `concat`, `slice`, `toSorted`, `toReversed`, `[...arr]` |

- **React:** 리스트 렌더링은 `map`, 삭제는 `filter`, 수정은 `map`으로 해요.

---

## 8. 조건 표현식과 truthy/falsy

```js
const isDone = true;
const label = isDone ? '완료' : '진행 중'; // 삼항 연산자

const count = 0;
count && '있음'; // 0  ← 주의! 0이 그대로 반환됨
count > 0 && '있음'; // false

const user = null;
user?.name; // undefined (NPE 대신)
user?.name ?? '익명'; // '익명' (null/undefined일 때 기본값)
```

- **falsy 값:** `false`, `0`, `''`, `null`, `undefined`, `NaN`. 나머지는 모두 truthy예요.
- `?.` (옵셔널 체이닝): 값이 `null`/`undefined`면 에러 없이 `undefined` 반환
- `??` (널 병합): 왼쪽이 `null`/`undefined`일 때만 오른쪽 값 사용
- **React:** JSX 안에는 `if`를 쓸 수 없어서 `? :`와 `&&`로 조건부 렌더링을 해요. `{count && <p>...</p>}`는 count가 0일 때 화면에 **0이 찍히는** 흔한 실수예요.

---

## 9. `===`와 참조 비교

```js
1 === '1'; // false (== 대신 항상 ===)
({ a: 1 }) === { a: 1 }; // false → 내용이 같아도 다른 객체
```

- `==`는 타입을 변환해서 비교하므로 쓰지 않아요.
- 객체와 배열은 Java의 `==`처럼 **참조**를 비교해요. `equals()` 같은 내용 비교는 없어요.
- **React:** React는 State가 바뀌었는지를 참조로 비교해요. 원본을 고치면 참조가 같아서 화면이 바뀌지 않고, 새 객체를 만들어야 바뀌어요. 6번 전개 연산자와 연결되는 핵심이에요.

---

## 10. 모듈 import / export

```js
// Card.jsx
export default function Card() {} // default: 파일당 하나
export const COLUMNS = ['todo', 'doing', 'done']; // named: 여러 개

// App.jsx
import Card from './Card'; // default는 이름을 자유롭게
import { COLUMNS } from './Card'; // named는 중괄호 + 같은 이름
```

- **React:** 2주차 '컴포넌트 Import/Export' 챕터의 기반이에요.

---

## 11. Promise와 async/await

```js
async function searchBooks(query) {
  try {
    const res = await fetch(
      `https://openlibrary.org/search.json?q=${encodeURIComponent(query)}`,
    );
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    return data.docs;
  } catch (e) {
    console.error(e);
  }
}
```

- Java의 `CompletableFuture`와 비슷하지만, JS는 **싱글 스레드 이벤트 루프**로 동작해요.
- `async` 함수는 항상 Promise를 반환하고, `await`는 Promise가 끝날 때까지 기다려요.
- 1주차에는 읽는 법만 익혀 두고, 5주차 도서 검색 앱에서 본격적으로 써요.

---

## 지금은 넘어가도 되는 것

`this`, `class`, 프로토타입, `var` 호이스팅. 최신 React는 함수 컴포넌트를 쓰기 때문에 공식 문서 학습에는 거의 필요 없어요.

---

## 연습 문제

아래 배열로 풀어요. **원본 `cards`를 바꾸지 않는 것**이 조건이에요.

```js
const cards = [
  { id: 1, title: 'React 문서 읽기', status: 'todo' },
  { id: 2, title: '틱택토 자습서', status: 'doing' },
  { id: 3, title: 'JS 복습', status: 'done' },
];
```

1. 제목만 모은 배열 만들기
2. `status`가 `'todo'`인 카드 개수 구하기
3. id가 4이고 제목이 `'Vite 설치'`인 카드(`status: 'todo'`)를 추가한 새 배열 만들기
4. id가 2인 카드를 삭제한 새 배열 만들기
5. id가 1인 카드의 `status`를 `'doing'`으로 바꾼 새 배열 만들기
6. 컬럼별로 묶은 객체 `{ todo: [...], doing: [...], done: [...] }` 만들기

3~5번은 그대로 3주차 칸반 보드의 카드 추가·삭제·이동 로직이 돼요.

<details>
<summary>풀이 보기 (직접 풀고 나서 열기)</summary>

```js
// 1
const titles = cards.map((c) => c.title);

// 2
const todoCount = cards.filter((c) => c.status === 'todo').length;

// 3
const added = [...cards, { id: 4, title: 'Vite 설치', status: 'todo' }];

// 4
const removed = cards.filter((c) => c.id !== 2);

// 5
const moved = cards.map((c) => (c.id === 1 ? { ...c, status: 'doing' } : c));

// 6
const grouped = {
  todo: cards.filter((c) => c.status === 'todo'),
  doing: cards.filter((c) => c.status === 'doing'),
  done: cards.filter((c) => c.status === 'done'),
};

// 6 (reduce 버전)
const grouped2 = cards.reduce(
  (acc, c) => ({ ...acc, [c.status]: [...acc[c.status], c] }),
  { todo: [], doing: [], done: [] },
);

// 원본이 그대로인지 확인
console.log(cards);
```

5번에서 바뀌지 않는 카드는 원래 객체를 그대로 재사용하고, 바뀌는 카드만 새 객체로 만들어요. React 공식 문서의 '배열 State 업데이트하기'에서도 같은 방식을 써요.

</details>

---

## 다음 단계

- [빠르게 시작하기](https://ko.react.dev/learn)를 읽으면서 위 문법이 JSX 안에서 어떻게 쓰이는지 확인하기
- 틱택토 자습서에서 `map`, 전개 연산자, 화살표 함수가 나오는 부분 표시해 두기
