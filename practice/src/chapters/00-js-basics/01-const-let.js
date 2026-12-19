// const 변수는 참조값 재할당 불가
const cards = [];
// const 변수의 타입이 배열/객체면 참조값은 고정하면서 실제 값 변경 가능
cards.push('a');
console.log(cards);

// const 변수의 타입이 기본형이면 const 변수의 값은 변경 불가
// 아래 코드 실행 시 에러 발생(TypeError: Assignment to constant variable.)
// const num = 1;
// num = 2;
// console.log(num);

// 기본형 변수의 값을 변경하고 싶다면 let 변수 사용
let count = 0;
