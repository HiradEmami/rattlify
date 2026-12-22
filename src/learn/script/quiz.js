// The quizzes: you pick an answer and check it. The reason shows up once the answer is right.
const ENOUGH = 12; // right answers on the first try, out of the 15 questions in the final quiz

for (const question of $$('.q')) {
  const says = $('output', question);
  const why = $('.why', question);
  const quiz = question.closest('.quiz');

  const clear = () => {
    question.classList.remove('right', 'wrong');
    says.textContent = '';
    holdUpSign(quiz, 'ask');
  };
  question.addEventListener('change', clear);

  question.addEventListener('submit', (event) => {
    event.preventDefault();
    const picked = $('input:checked', question);
    clear();
    if (!picked) {
      says.textContent = T.quiz.choose;
      return;
    }
    const isRight = picked.value === question.dataset.right;
    question.classList.add(isRight ? 'right' : 'wrong');
    says.textContent = isRight ? T.quiz.right : T.quiz.wrong;
    why.open = isRight;
    holdUpSign(quiz, isRight ? 'yes' : 'no');
    question.dataset.first ??= isRight ? 'right' : 'wrong'; // only the first try counts
    if (quiz.matches('[data-final]')) showScore(quiz);
  });
}

function showScore(quiz) {
  const all = $$('.q', quiz);
  const tried = all.filter((question) => question.dataset.first);
  const right = tried.filter((question) => question.dataset.first === 'right').length;
  const left = all.length - tried.length;
  let score;
  if (left) score = T.quiz.soFar(right, left);
  else if (right >= ENOUGH) score = T.quiz.good(right, all.length);
  else score = T.quiz.again(right, all.length);
  $('.score', quiz).textContent = score;
}
