const checkAnswer = () => {
    const correctAnswer = '4';
    
    // Add safety check for no selection
    const selectedAnswer = document.querySelector('input[name="quiz"]:checked');
    
    if (!selectedAnswer) {
        document.querySelector('#feedback').innerHTML = "Please select an answer!";
        return;
    }
    
    const userAnswer = selectedAnswer.value;

    if(userAnswer === correctAnswer) {
        document.querySelector('#feedback').innerHTML = "Correct! Well done.";
    } else {
        document.querySelector('#feedback').innerHTML = "That's incorrect. Try again!";
    }
}

const click = document.getElementById('submit-answer');
click.addEventListener('click', checkAnswer)
