// 구조 분해 할당
// : 객체의 필드나 배열의 요소 중 필요한 값만 꺼내 여러 개의 변수에 한번에 담는 문법

// 1. 객체 구조 분해
const card = { id: 1, title: '문서 읽기', stat: 'todo' };

// 객체 구조 분해 X
// const title = card.title;
// const stat = card.stat;

// 객체 구조 분해 O
// 객체 구조 분해에서는 객체의 키와 동명인 변수에 해당 키의 값을 할당
// (구조 분해를 수행할 변수의 순서가 객체 필드 순서와 달라도 정상적으로 수행)
const { title, stat } = card;
console.log(title === card.title); // true
console.log(stat === card.stat); // true

// 구조 분해를 수행할 변수명을 변경
const { title: cardTitle } = card;
console.log(cardTitle === card.title); // true

// 구조 분해를 수행할 변수명에 대응되는 객체 키가 없을 때 할당할 기본값 설정
const { memo = '메모 없음' } = card;
console.log(card.memo); // undefined
console.log(memo); // true

// 구조 분해할 대상을 지정하지 않으면 TypeError 발생
// const { title: cardTitle2 } = undefined;

// 구조 분해를 수행할 객체에 없는 키는 에러 없이 undefined 출력
const { memo2 } = card;
console.log(memo2 === undefined); // true

// 특정 변수에 대응되는 키 외 나머지에 관한 구조 분해 일괄 수행: 객체 rest 사용
const { id, ...rest } = card;
console.log(id === card.id); // true

// card 객체의 키 중 id를 제외한 나머지 속성들은 모두 rest 객체의 속성으로 저장됨
console.log(rest.title === card.title); // true
console.log(rest.stat === card.stat); // true
