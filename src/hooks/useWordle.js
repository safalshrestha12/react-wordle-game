import { useCallback, useEffect, useState } from "react";
import { evaluateGuess, mergeKeyStatuses } from "../utils/evaluateGuess.js";
import { getRandomSolution, VALID_WORDS } from "../utils/words.js";

export const GAME_STATUS = {
  IN_PROGRESS: "IN_PROGRESS",
  WON: "WON",
  LOST: "LOST",
};

export function useWordle(isInputPaused = false) {
  const [solutionWord, setSolutionWord] = useState(() => getRandomSolution());
  const [currentGuess, setCurrentGuess] = useState("");
  const [pastGuesses, setPastGuesses] = useState([]);
  const [gameStatus, setGameStatus] = useState(GAME_STATUS.IN_PROGRESS);
  const [keyStatuses, setKeyStatuses] = useState({});
  const [message, setMessage] = useState("");
  const [shakeId, setShakeId] = useState(0);

  const addLetter = useCallback((letter) => {
    if (isInputPaused || gameStatus !== GAME_STATUS.IN_PROGRESS || !/^[a-z]$/i.test(letter)) return;
    setCurrentGuess((guess) => (guess.length < 5 ? guess + letter.toUpperCase() : guess));
    setMessage("");
  }, [gameStatus, isInputPaused]);

  const removeLetter = useCallback(() => {
    if (isInputPaused || gameStatus !== GAME_STATUS.IN_PROGRESS) return;
    setCurrentGuess((guess) => guess.slice(0, -1));
    setMessage("");
  }, [gameStatus, isInputPaused]);

  const submitGuess = useCallback(() => {
    if (isInputPaused || gameStatus !== GAME_STATUS.IN_PROGRESS) return;
    if (currentGuess.length !== 5) {
      setMessage("Not enough letters");
      setShakeId((id) => id + 1);
      return;
    }
    if (!VALID_WORDS.has(currentGuess)) {
      setMessage("Not in word list");
      setShakeId((id) => id + 1);
      return;
    }

    const result = evaluateGuess(currentGuess, solutionWord);
    const nextGuesses = [...pastGuesses, { word: currentGuess, result }];
    setPastGuesses(nextGuesses);
    setKeyStatuses((statuses) => mergeKeyStatuses(statuses, currentGuess, result));
    setCurrentGuess("");
    setMessage("");

    if (currentGuess === solutionWord) {
      setGameStatus(GAME_STATUS.WON);
    } else if (nextGuesses.length === 6) {
      setGameStatus(GAME_STATUS.LOST);
    }
  }, [currentGuess, gameStatus, isInputPaused, pastGuesses, solutionWord]);

  const handleInput = useCallback((key) => {
    if (isInputPaused || gameStatus !== GAME_STATUS.IN_PROGRESS) return;
    if (key === "ENTER") {
      submitGuess();
    } else if (key === "BACKSPACE") {
      removeLetter();
    } else {
      addLetter(key);
    }
  }, [addLetter, gameStatus, isInputPaused, removeLetter, submitGuess]);

  useEffect(() => {
    function handleKeyDown(event) {
      if (isInputPaused || gameStatus !== GAME_STATUS.IN_PROGRESS) return;
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      if (event.key === "Enter") {
        event.preventDefault();
        handleInput("ENTER");
      } else if (event.key === "Backspace") {
        event.preventDefault();
        handleInput("BACKSPACE");
      } else if (/^[a-z]$/i.test(event.key)) {
        handleInput(event.key);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [gameStatus, handleInput, isInputPaused]);

  useEffect(() => {
    if (!message) return undefined;
    const timeout = window.setTimeout(() => setMessage(""), 1800);
    return () => window.clearTimeout(timeout);
  }, [message]);

  const resetGame = useCallback(() => {
    setSolutionWord((word) => getRandomSolution(word));
    setCurrentGuess("");
    setPastGuesses([]);
    setGameStatus(GAME_STATUS.IN_PROGRESS);
    setKeyStatuses({});
    setMessage("");
    setShakeId(0);
  }, []);

  return {
    solutionWord,
    currentGuess,
    pastGuesses,
    gameStatus,
    keyStatuses,
    message,
    shakeId,
    addLetter,
    removeLetter,
    submitGuess,
    handleInput,
    resetGame,
  };
}
