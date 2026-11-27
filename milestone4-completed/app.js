const questions = [
  { text: 'Which tag is a heading?', choices: ['h1', 'p', 'div'], answer: 0 },
  { text: 'Which language styles a page?', choices: ['CSS', 'SQL', 'C++'], answer: 0 },
  { text: 'How many days in a week?', choices: ['5', '7', '9'], answer: 1 }
];

let index = 0;
let score = 0;
let answered = false;

const questionElement = document.getElementById('question');
const answersElement = document.getElementById('answers');
const feedbackElement = document.getElementById('feedback');
const nextButton = document.getElementById('next');
const scoreElement = document.getElementById('score');

function render() {
  const currentQuestion = questions[index];

  questionElement.textContent = `Question ${index + 1} of ${questions.length}: ${currentQuestion.text}`;
  answersElement.innerHTML = '';
  feedbackElement.textContent = '';
  scoreElement.textContent = '';
  answered = false;
  nextButton.disabled = true;
  nextButton.hidden = false;
  nextButton.textContent = 'Next question';

  currentQuestion.choices.forEach((choice, choiceIndex) => {
    const answerButton = document.createElement('button');
    answerButton.textContent = choice;
    answerButton.type = 'button';

    answerButton.addEventListener('click', () => {
      // Ignore another click after this question has already been answered.
      if (answered) return;

      answered = true;

      // Disable every answer button so this question cannot be counted twice.
      const allAnswerButtons = answersElement.querySelectorAll('button');
      allAnswerButtons.forEach((button) => {
        button.disabled = true;
      });

      if (choiceIndex === currentQuestion.answer) {
        score++;
        feedbackElement.textContent = 'Correct!';
      } else {
        feedbackElement.textContent = `Incorrect. Correct answer: ${currentQuestion.choices[currentQuestion.answer]}`;
      }

      if (index === questions.length - 1) {
        scoreElement.textContent = `Final score: ${score} out of ${questions.length}`;
        nextButton.hidden = true;
      } else {
        nextButton.disabled = false;
      }
    });

    answersElement.appendChild(answerButton);
  });
}

nextButton.addEventListener('click', () => {
  // Do not move forward until the current question has an answer.
  if (!answered) return;

  index++;
  render();
});

render();
