// Import and initialize Vercel Speed Insights
import { injectSpeedInsights } from 'https://cdn.jsdelivr.net/npm/@vercel/speed-insights@2/dist/index.mjs';

// Initialize Speed Insights
injectSpeedInsights();

const guessInput = document.getElementById("guessInput");
const feedback = document.getElementById("feedback");
let randomNumber = Math.floor(Math.random() * 20) + 1;
let guessCount = 0;

function resetGame() {
  randomNumber = Math.floor(Math.random() * 20) + 1;
  guessCount = 0;
  feedback.textContent = "";
  guessInput.value = "";
}

document.getElementById("guessBtn").addEventListener("click", function() {
  const userGuess = parseInt(guessInput.value, 10);

  if (Number.isNaN(userGuess) || userGuess < 1 || userGuess > 20) {
    feedback.textContent = "Please enter a valid number between 1 and 20.";
    return;
  }

  guessCount++;

  if (userGuess < randomNumber) {
    feedback.textContent = `Too low! Try again. (Attempt ${guessCount})`;
  } else if (userGuess > randomNumber) {
    feedback.textContent = `Too high! Try again. (Attempt ${guessCount})`;
  } else {
    feedback.textContent = `Congratulations! You guessed the number in ${guessCount} ${guessCount === 1 ? 'try' : 'tries'}!`;
    setTimeout(resetGame, 2000);
  }
});