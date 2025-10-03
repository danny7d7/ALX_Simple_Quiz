const checkAnswer = () => {
    const correctAnswer = '4';

    const userAnswer = document.querySelector('input[name = quiz]:checked').value;

    if(userAnswer === correctAnswer) {
        document.querySelector('#feedback').innerHTML = "Correct! Well done."
    } else {
        document.querySelector('#feedback').innerHTML = "That's incorrect. Try again!"
    }
}

document.getElementById('submit-answer').addEventListener('click', checkAnswer)
