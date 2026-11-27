export function evaluateGuess(guess, solution) {
  const result = Array(5).fill("absent");
  const remainingLetters = {};

  for (let index = 0; index < 5; index += 1) {
    if (guess[index] === solution[index]) {
      result[index] = "correct";
    } else {
      const letter = solution[index];
      remainingLetters[letter] = (remainingLetters[letter] ?? 0) + 1;
    }
  }

  for (let index = 0; index < 5; index += 1) {
    if (result[index] === "correct") continue;

    const letter = guess[index];
    if (remainingLetters[letter] > 0) {
      result[index] = "present";
      remainingLetters[letter] -= 1;
    }
  }

  return result;
}

export function mergeKeyStatuses(currentStatuses, guess, result) {
  const priority = { absent: 1, present: 2, correct: 3 };
  return guess.split("").reduce((statuses, letter, index) => {
    const previous = statuses[letter];
    const next = result[index];
    if (!previous || priority[next] > priority[previous]) {
      statuses[letter] = next;
    }
    return statuses;
  }, { ...currentStatuses });
}
