# const, let, var 비교

- 학습 주차: 1주차 (준비)
- 상위 문서: `02-React를-위한-JS-문법.md`의 1번 항목 보충
- 작성일: 2026-12-19

> **한 줄 요약:** 기본은 `const`, 다시 할당해야 할 때만 `let`, `var`는 쓰지 않아요. React 컴포넌트는 렌더링마다 처음부터 다시 실행되는 함수라서 대부분의 변수가 `const`예요.

---

## 1. 차이 한눈에 보기

| 구분 | `const` | `let` | `var` |
|---|---|---|---|
| 재할당 | 불가 | 가능 | 가능 |
| 유효 범위 | 블록 `{}` | 블록 `{}` | 함수 전체 |
| 같은 이름 재선언 | 불가 | 불가 | 가능 |
| 선언 전에 접근 | 에러 | 에러 | `undefined` (에러 없음) |

### 재할당

```js
const a = 1;
a = 2;          // TypeError

let b = 1;
b = 2;          // OK
```

`const`는 Java의 `final`처럼 **참조만 고정**해요. 객체나 배열의 내용은 바꿀 수 있어요.

```js
const arr = [1];
arr.push(2);    // OK → [1, 2]
arr = [3];      // TypeError
```

### 유효 범위

```js
if (true) {
  var x = 1;
  let y = 2;
}
console.log(x); // 1 ← 블록 밖에서도 보임
console.log(y); // ReferenceError
```

Java 변수는 블록 범위예요. `let`/`const`는 Java와 같게 동작하고 `var`만 예외라고 보면 돼요.

### 선언 전 접근 (호이스팅)

```js
console.log(c); // undefined ← 에러가 안 나서 버그를 숨김
var c = 1;

console.log(d); // ReferenceError
let d = 1;
```

---

## 2. `var`를 쓰지 않게 된 이유

`let`과 `const`는 2015년 ES6(ES2015)에서 추가됐어요. 그전에는 `var`밖에 없었고, 아래 문제들 때문에 대체됐어요.

### ① 블록 밖으로 새어 나가요 (함수 스코프)

```js
for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 0);
}
// 3, 3, 3

for (let j = 0; j < 3; j++) {
  setTimeout(() => console.log(j), 0);
}
// 0, 1, 2
```

- `var i`는 반복문 전체에서 변수 **하나**를 같이 써요. 콜백이 실행될 때는 반복이 끝나서 `i`가 이미 3이에요.
- `let j`는 반복할 때마다 **새 변수**가 만들어져서 각 콜백이 자기 값을 기억해요.

### ② 선언 전에 써도 에러가 안 나요 (호이스팅)

```js
console.log(total);   // undefined → 버그가 조용히 숨음
var total = 100;
```

`let`/`const`는 같은 상황에서 바로 `ReferenceError`를 내서 문제를 일찍 발견할 수 있어요.

### ③ 같은 이름으로 다시 선언해도 통과돼요

```js
var name = '현빈';
// ... 수백 줄 뒤
var name = '다른 값';   // 에러 없이 덮어씀
```

### ④ 브라우저 전역에서 선언하면 `window` 객체의 속성이 돼요

다른 스크립트의 변수와 충돌할 수 있어요.

### 정리

`var`의 동작은 Java 개발자가 예상하는 것과 다르고, 그 차이가 런타임 버그로 이어져요. `let`/`const`는 Java처럼 블록 단위로 동작하고, 잘못 쓰면 즉시 에러를 내요.

---

## 3. `const`가 기본이고 `let`은 예외인 이유

`const`로 선언된 변수는 읽는 사람이 **"이 값은 다시 할당되지 않는다"**고 바로 알 수 있어요. 그래서 기본은 `const`, 재할당이 꼭 필요할 때만 `let`을 써요. Java에서 `final`을 적극적으로 붙이는 습관과 같아요.

---

## 4. React에서 거의 모든 변수가 `const`인 이유

### ① 컴포넌트는 렌더링마다 다시 호출되는 함수예요

```jsx
function Counter() {
  const [count, setCount] = useState(0);
  const doubled = count * 2;
  const handleClick = () => setCount(count + 1);

  return <button onClick={handleClick}>{count} / {doubled}</button>;
}
```

React는 화면을 다시 그릴 때마다 `Counter()`를 **처음부터 다시 실행**해요. `doubled`나 `handleClick`은 매번 새로 만들어지고, 한 번의 렌더링 안에서 값이 바뀔 일이 없으니 `const`가 자연스러워요.

### ② 지역 변수에 재할당해도 화면은 안 바뀌어요

```jsx
function Counter() {
  let count = 0;
  return <button onClick={() => { count = count + 1; }}>{count}</button>;
}
```

버튼을 눌러도 화면의 숫자는 0 그대로예요.

- 지역 변수를 바꿔도 React는 다시 렌더링해야 한다는 사실을 몰라요.
- 다시 렌더링되더라도 함수가 처음부터 실행되면서 `count`는 다시 0이 돼요.

그래서 렌더링 사이에 값을 기억하려면 `useState`를 쓰고, 값을 바꿀 때는 **재할당이 아니라 `setCount()`를 호출**해요. 3주차 공식 문서 챕터 [State: 컴포넌트의 기억 저장소](https://ko.react.dev/learn/state-a-components-memory)가 이 예시로 시작해요.

### ③ `const`가 실수를 막아 줘요

```jsx
const [count, setCount] = useState(0);
count = count + 1;   // TypeError → 잘못된 방식이라는 걸 바로 알려 줌
```

`let`으로 선언했다면 에러 없이 넘어가고 화면만 안 바뀌어서 원인을 찾기 어려워요.

### ④ 불변 업데이트와 맞물려요

State는 원본을 고치지 않고 새 객체를 만들어서 바꿔요 (`{ ...card, status: 'doing' }`). 변수를 다시 할당하거나 고치는 대신 새 값을 만드는 방식이라 `const`와 잘 맞아요.

### `let`을 쓰는 경우

렌더링 중에 조건에 따라 값을 정할 때 써요. 2주차 [조건부 렌더링](https://ko.react.dev/learn/conditional-rendering) 챕터에도 이런 예시가 나와요.

```jsx
let content;
if (isLoading) {
  content = <Spinner />;
} else {
  content = <List />;
}
```

한 번의 렌더링 안에서만 쓰는 임시 변수라서 문제없어요.

---

## 5. 직접 확인해 보기

`practice/src/chapters/00-js-basics/01-const-let.js`에서 실행해 보세요.

- [ ] `const` 배열에 `push`는 되고 재할당은 안 되는 것 확인
- [ ] `var`와 `let`으로 `setTimeout` 반복문을 실행해서 출력 차이 확인
- [ ] `var`와 `let`을 선언 전에 `console.log`해서 결과 차이 확인
- [ ] (3주차에) Vite 앱에서 `let count`로 만든 카운터가 화면에 반영되지 않는 것 확인
