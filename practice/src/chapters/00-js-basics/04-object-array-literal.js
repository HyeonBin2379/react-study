const title = '문서 읽기';
const stat = 'todo';

// const card = { title: title, status: status }과 동일
const card = { title, stat };

console.log(card.title);
console.log(card.stat);

const card2 = {
  title: title,
  stat: stat,
};

console.log(card.title === card2.title);
console.log(card.stat === card2.stat);
