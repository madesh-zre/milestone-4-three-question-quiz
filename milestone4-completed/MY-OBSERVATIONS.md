# My Milestone 4 observations

## What I changed
- Read the supplied three-question array and kept its three questions and answer choices.
- Added a `render()` function that displays the current question and creates one button for each choice.
- Added click handling so only the first answer click is counted.
- Added correct/incorrect feedback and show the final score immediately after the third answer.
- Kept the Next question button disabled until the current question is answered.

## What I learned
I learned that a JavaScript click event can update page text and buttons without reloading the page. I also learned to use an `answered` variable to prevent one question from being counted more than once.

## Test observations
- Correct-answer run: choose `h1`, `CSS`, then `7` -> Final score: 3 out of 3.
- Mixed-answer run: choose `p`, `CSS`, then `7` -> Final score: 2 out of 3.
- Boundary check: clicking Next before answering does not advance; clicking an answer a second time does not increase the score again.
