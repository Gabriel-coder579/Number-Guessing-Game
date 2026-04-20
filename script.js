
let randomNumber = Math.floor(Math.random() * 10) + 1;
let attemptsLeft = 3;

function resetGame() {
    randomNumber = Math.floor(Math.random() * 10) + 1;
    attemptsLeft = 3;
    document.getElementById('guessInput').value = '';
}

function checkGuess() {
    const userGuess = parseInt(document.getElementById('guessInput').value);
    const resultElement = document.getElementById('result');

    if (isNaN(userGuess) || userGuess < 1 || userGuess > 10) {
        resultElement.textContent = 'Please enter a valid number between 1 and 10.';
        return;
    }

    if (userGuess === randomNumber) {
        resultElement.textContent = 'Congratulations! You guessed the number! A new game has started.';
        resetGame();
        return;
    }

    attemptsLeft -= 1;

    if (attemptsLeft === 0) {
        resultElement.textContent = `Game over! The number was ${randomNumber}. The game has restarted.`;
        resetGame();
    } else if (userGuess < randomNumber) {
        resultElement.textContent = `Too low! You have ${attemptsLeft} guess${attemptsLeft === 1 ? '' : 'es'} left.`;
    } else {
        resultElement.textContent = `Too high! You have ${attemptsLeft} guess${attemptsLeft === 1 ? '' : 'es'} left.`;
    }
}
