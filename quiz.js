// quiz.js
document.addEventListener('DOMContentLoaded', () => {
  const correctAnswer = '4';
  const submitButton = document.getElementById('submit-answer');
  const feedbackDiv = document.getElementById('feedback');

  function checkAnswer() {
    const selected = document.querySelector('input[name="quiz"]:checked');

    if (!selected) {
      feedbackDiv.textContent = 'Please select an answer!';
      return;
    }

    const userAnswer = selected.value;

    if (userAnswer === correctAnswer) {
      feedbackDiv.textContent = 'Correct! Well done.';
    } else {
      feedbackDiv.textContent = "That's incorrect. Try again!";
    }
  }

  // ensure element exists before adding listener
  if (submitButton) {
    submitButton.addEventListener('click', checkAnswer);
  } else {
    console.error('Submit button not found (#submit-answer).');
  }
});
