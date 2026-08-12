const winningNumbers = [2, 8, 3, 10, 5];
const randomNumber = Math.floor(Math.random() * 10) + 1;
const result = document.getElementById("result");

result.textContent = `Random number picked: ${randomNumber}. ` +
	(winningNumbers.includes(randomNumber)
		? "Congratulations! You got a winning number."
		: "Better luck next time. Refresh to try again.");
