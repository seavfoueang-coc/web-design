const SECRET_CODE = "2359";
const MAX_ATTEMPTS = 3;

const passwordView = document.getElementById("passwordView");
const lostView = document.getElementById("lostView");
const wonView = document.getElementById("wonView");
const passwordInput = document.getElementById("passwordInput");
const instructionLabel = document.getElementById("instructionLabel");
const checkButton = document.getElementById("checkButton");
const tryAgainButton = document.getElementById("tryAgainButton");

let attemptsRemaining = MAX_ATTEMPTS;

function showView(viewToShow) {
  [passwordView, lostView, wonView].forEach((view) => {
    view.hidden = view !== viewToShow;
  });
}

function showGame() {
  attemptsRemaining = MAX_ATTEMPTS;
  passwordInput.value = "";
  instructionLabel.textContent = `Enter your code. You have ${attemptsRemaining} tries.`;
  showView(passwordView);
  passwordInput.focus();
}

function handleCheck() {
  if (passwordInput.value === SECRET_CODE) {
    showView(wonView);
    return;
  }

  attemptsRemaining -= 1;
  passwordInput.value = "";

  if (attemptsRemaining === 0) {
    showView(lostView);
    return;
  }

  instructionLabel.textContent = `Incorrect code. ${attemptsRemaining} tries remaining.`;
  passwordInput.focus();
}

checkButton.addEventListener("click", handleCheck);
tryAgainButton.addEventListener("click", showGame);
passwordInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    handleCheck();
  }
});
