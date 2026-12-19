// 3. 함수 매개변수에서 구조 분해 수행

// 구조분해 X
// function Card(props) {
//   return `${props.title} (${props.stat})`;
// }

// 매개변수에서 바로 구조 분해 수행
function Card({ title, stat }) {
  return `${title} (${stat})`;
}

// 위에서 수행한 구조 분해는 아래 코드와 동일
// function Card(props) {
//   const { title, stat } = props;
//   return `${title} (${stat})`;
// }

// 위의 3가지 함수 모두 '문서 읽기 (todo)'를 출력
console.log(Card({ title: '문서 읽기', stat: 'todo' }));

// 매개변수에서 구조 분해 수행 시, 변수에 할당할 기본값을 지정하는 것도 가능
function Card2({ title, stat = 'todo' }) {
  return `${title} (${stat})`;
}

console.log(Card2({ title: '문서 읽기' })); // '문서 읽기 (todo)' 출력
console.log(Card2({ title: '문서 읽기', stat: 'done' })); // '문서 읽기 (done)' 출력'

// React에서는 props 전달, useState에서 구조 분해를 활용
