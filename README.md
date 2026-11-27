# Wordle

A responsive, keyboard-accessible Wordle-inspired game built with React and Vite. Guess the hidden five-letter word in six attempts.

## Features

- Six-row, five-tile game board with correct, present, and absent feedback.
- Physical and on-screen keyboards with synchronized status colors.
- Two-pass repeated-letter evaluation and keyboard color priority.
- Dictionary validation; invalid and incomplete guesses do not use an attempt.
- Win/loss dialog, solution reveal after a loss, and a fresh game on restart.
- Beginner-friendly How to Play modal with color examples.
- Responsive layout, accessible labels, and subtle tile/modal feedback animations.

## Technologies

- React 18 with functional components and Hooks
- JavaScript (ES modules)
- Vite
- CSS3
- Node.js built-in test runner

## Project structure

```text
public/
  favicon.svg
src/
  components/
    GameBoard.jsx
    GameOverModal.jsx
    HowToPlayModal.jsx
    Keyboard.jsx
    Row.jsx
    Tile.jsx
  hooks/
    useWordle.js
  styles/
    App.css
    GameBoard.css
    Keyboard.css
    Modal.css
  utils/
    evaluateGuess.js
    words.js
  App.jsx
  main.jsx
tests/
  evaluateGuess.test.js
  words.test.js
report/
  figures/
  Wordle-Project-Report.docx
  Wordle-Project-Report.pdf
  Walkthrough-Video-Script.md
index.html
package.json
package-lock.json
vite.config.js
.gitignore
```

`App.jsx` coordinates the `useWordle` state hook and reusable UI components. `evaluateGuess.js` contains the repeated-letter scoring and keyboard color-priority logic, while `words.js` provides accepted guesses and possible answers.

## Installation

Requires Node.js 18 or later and npm.

```bash
npm install
```

## Run locally

```bash
npm run dev
```

Open the local URL printed by Vite. To create and preview a production build:

```bash
npm run build
npm run preview
```

Run the automated utility tests with:

```bash
npm test
```

## How to play

Enter a five-letter valid English word using your keyboard or the on-screen keys, then press Enter. Green letters are correct and in the right position, yellow letters are in the word in another position, and gray letters are not available in the answer. You have six guesses. Backspace removes a letter. Invalid words do not consume a guess.

## Screenshots

**Initial board**

![Empty six-by-five board and virtual keyboard](report/figures/figure-04-empty-game.png)

**Submitted guess feedback**

![Green, yellow, and gray Wordle feedback](report/figures/figure-05-letter-feedback.png)

Additional genuine app and source-code screenshots, diagrams, and Mermaid sources are in [report/figures/](report/figures/).

## Academic deliverables

- [Word report (DOCX)](report/Wordle-Project-Report.docx)
- [Word report (PDF)](report/Wordle-Project-Report.pdf)
- [3–5 minute walkthrough script](report/Walkthrough-Video-Script.md)
- [Report production notes](report/README.md)

Update the cover page's subject and institution fields before submitting.

## GitHub

No GitHub repository URL has been supplied or published for this project. To publish it:

1. Create a new repository on GitHub and select **Public**.
2. From this project directory, initialize and push the source:

   ```bash
   git init
   git add .
   git commit -m "Build Wordle game with React"
   git branch -M main
   git remote add origin https://github.com/<username>/<repository>.git
   git push -u origin main
   ```

Replace the placeholder remote with the URL of the repository you created.
