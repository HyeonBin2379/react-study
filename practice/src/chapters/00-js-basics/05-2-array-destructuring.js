// 2. 배열 구조 분해
const colors = ['red', 'green', 'blue'];

// 배열 구조 분해는 인덱스 번호 순서대로 수행
// 객체 구조 분해와는 달리 변수명을 자유롭게 지정 가능
const [first, second] = colors;
console.log(first === colors[0]);
console.log(second === colors[1]);

// 배열의 특정 칸의 값만 추출하려면 동일한 위치에 변수를 지정
const [, , third] = colors;
console.log(third === colors[2]);

// 배열의 첫번째 요소 외 나머지에 대해 일괄적으로 구조 분해 수행
// : 배열 tail에 color의 나머지 요소를 저장
const [head, ...tail] = colors;
console.log(head === colors[0]);
console.log(tail[0] === colors[1]);
console.log(tail[1] === colors[2]);
