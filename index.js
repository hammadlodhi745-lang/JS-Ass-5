const randomNumber = Math.floor(Math.random() * 10) + 1;
const userInput = prompt("Enter any number from 1 to 10:");
const userNumber = Number(userInput);
const result = document.getElementById("result");

if (Number.isInteger(userNumber) && userNumber >= 1 && userNumber <= 10) {
	result.textContent = `Random number: ${randomNumber}. You picked: ${userNumber}. ` +
		(userNumber === randomNumber
			? "Congratulations! You guessed the number."
			: "Better luck next time.");
} else {
	result.textContent = "Please enter a whole number from 1 to 10.";
}
