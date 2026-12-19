function add(a, b) {
  return a + b;
}

// 화살표 함수에서 실행할 코드가 한 줄이면 return 생략 가능
// JS에서는 함수의 참조값을 변수에 저장 가능
const add2 = (a, b) => a + b;
const toUpper = (s) => s.toUpperCase();

// JS에서는 함수를 인자로 전달하거나, 반환하는 것이 가능
// - add2 함수의 참조값을 run 함수의 인자로 전달
//   -> run 함수 내부에서 add2 함수 실행
const run = (fn) => fn(1, 2);
console.log(run(add2)); // 3 출력

// 콜백 함수: 참조값만 인자로 넘겨 다른 함수의 내부에서 나중에 호출되게 하는 함수
// - 아래 코드에서 toUpper 함수는 run2 함수에 대한 콜백 함수
const run2 = (fn) => fn('abc');
console.log(run2(toUpper)); // ABC 출력

// 위의 예제 코드를 통해 본 콜백 함수의 동작 방식은
// React에서 onClick={handleClick}과 onClick={handleClick()} 간 차이를 이해하기 위한 단서
