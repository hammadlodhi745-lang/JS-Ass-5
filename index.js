const winningNumbers = [2, 8, 3, 10, 5];
const userInput = prompt("Enter any number from 1 to 10:");
const userNumber = Number(userInput);
const result = document.getElementById("result");

if (Number.isInteger(userNumber) && userNumber >= 1 && userNumber <= 10) {
	result.textContent = winningNumbers.includes(userNumber)
		? "Congratulations! You guessed the correct number."
		: "Better luck next time.";
} else {
	result.textContent = "Please enter a whole number from 1 to 10.";
}
