
let randomNumber = Math.floor(Math.random() * 100) + 1;
let attempts = 0;

function checkGuess() {
    let guess = Number(document.getElementById("guessInput").value);
    let message = document.getElementById("message");

    if (document.getElementById("guessInput").value === "") {
        message.textContent = "Please enter a number!";
        return;
    }

    if (!Number.isInteger(guess) || guess < 1 || guess > 100) {
        message.textContent = "Enter a whole number between 1 and 100!";
        return;
    }

    attempts++;

    document.getElementById("attempts").textContent =
        "Attempts: " + attempts;

    if (guess === randomNumber) {
        message.textContent = "Congratulations! You guessed it!";
    } 
    else if (guess < randomNumber) {
        message.textContent = "Too low! Try a higher number.";
    } 
    else {
        message.textContent = "Too high! Try a lower number.";
    }

    document.getElementById("guessInput").value = "";
}

function restartGame() {
    randomNumber = Math.floor(Math.random() * 100) + 1;
    attempts = 0;

    document.getElementById("guessInput").value = "";
    document.getElementById("message").textContent =
        "New game started! Start guessing!";
    document.getElementById("attempts").textContent = "Attempts: 0";
}
