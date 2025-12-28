let randomNumber = Math.floor(Math.random() * 100) + 1;
let tries = 0;
const maxAttempts = 10;
let gameOver = false;
let guessHistory = [];

function checkGuess() {
    if (gameOver) {
        return;
    }

    const userGuess = Number(document.getElementById("guessInput").value);
    const message = document.getElementById("message");
    const attempts = document.getElementById("attempts");
    const guessInput = document.getElementById("guessInput");

    if (!userGuess || userGuess < 1 || userGuess > 100) {
        message.textContent = "⚠️ Please enter a number between 1 and 100";
        message.style.color = "#ff5c5c";
        return;
    }

    // Check if already guessed
    if (guessHistory.includes(userGuess)) {
        message.textContent = "⚠️ You already guessed that number!";
        message.style.color = "#ff5c5c";
        return;
    }

    tries++;
    guessHistory.push(userGuess);

    if (userGuess === randomNumber) {
        message.textContent = `🎉 Correct! You guessed the number in ${tries} ${tries === 1 ? 'try' : 'tries'}!`;
        message.style.color = "#4caf50";
        attempts.textContent = `Attempts: ${tries}/${maxAttempts}`;
        attempts.style.color = "#4caf50";
        gameOver = true;
        guessInput.disabled = true;
        document.querySelector('button[onclick="checkGuess()"]').disabled = true;
    } else if (tries >= maxAttempts) {
        message.textContent = `😢 Game Over! The number was ${randomNumber}`;
        message.style.color = "#ff5c5c";
        attempts.textContent = `Attempts: ${tries}/${maxAttempts}`;
        attempts.style.color = "#ff5c5c";
        gameOver = true;
        guessInput.disabled = true;
        document.querySelector('button[onclick="checkGuess()"]').disabled = true;
    } else {
        const remaining = maxAttempts - tries;
        if (userGuess > randomNumber) {
            message.textContent = "📉 Too High! Try again.";
        } else {
            message.textContent = "📈 Too Low! Try again.";
        }
        message.style.color = "#ff9800";
        attempts.textContent = `Attempts: ${tries}/${maxAttempts} (${remaining} remaining)`;
        attempts.style.color = "#333";
    }

    // Update guess history display
    updateGuessHistory();
    guessInput.value = "";
    guessInput.focus();
}

function resetGame() {
    randomNumber = Math.floor(Math.random() * 100) + 1;
    tries = 0;
    gameOver = false;
    guessHistory = [];
    
    const guessInput = document.getElementById("guessInput");
    const message = document.getElementById("message");
    const attempts = document.getElementById("attempts");
    const guessButton = document.querySelector('button[onclick="checkGuess()"]');
    const historyDiv = document.getElementById("guessHistory");

    guessInput.value = "";
    guessInput.disabled = false;
    guessInput.focus();
    message.textContent = "";
    attempts.textContent = "";
    guessButton.disabled = false;
    
    if (historyDiv) {
        historyDiv.innerHTML = "";
    }
}

function updateGuessHistory() {
    let historyDiv = document.getElementById("guessHistory");
    if (!historyDiv) {
        historyDiv = document.createElement("div");
        historyDiv.id = "guessHistory";
        historyDiv.className = "guess-history";
        document.querySelector('.container').appendChild(historyDiv);
    }
    
    historyDiv.innerHTML = "<strong>Your guesses:</strong> " + guessHistory.join(", ");
}

// Allow Enter key to submit guess
document.addEventListener('DOMContentLoaded', function() {
    const guessInput = document.getElementById("guessInput");
    if (guessInput) {
        guessInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                checkGuess();
            }
        });
        guessInput.focus();
    }
});
