const btns = document.querySelectorAll(".container button");
const reset = document.querySelector(".rebtn button");
const text = document.querySelector(".winORlose");

let turn = true; // true = player's turn (O), false = computer's turn (X)
let gameOver = false;

let winPattern = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6]
];

btns.forEach(btn => {
  btn.addEventListener("click", () => {
    if (btn.innerHTML === "" && !gameOver && turn) {
      btn.innerHTML = "O";
      turn = false;
      CheckWinner();

      // Agar game khatam nahi hua, computer move karega thoda delay se
      if (!gameOver) {
        setTimeout(computerMove, 500);
      }
    }
  });
});

function computerMove() {
  // Random empty button choose kar
  let emptyBtns = Array.from(btns).filter(b => b.innerText === "");
  if (emptyBtns.length > 0) {
    let randomBtn = emptyBtns[Math.floor(Math.random() * emptyBtns.length)];
    randomBtn.innerHTML = "X";
    turn = true;
    CheckWinner();
  }
}

function disabledbtn() {
  for (const btn of btns) {
    btn.disabled = true;
  }
}

function CheckWinner() {
  for (let pattern of winPattern) {
    let pos1va = btns[pattern[0]].innerText;
    let pos2va = btns[pattern[1]].innerText;
    let pos3va = btns[pattern[2]].innerText;

    if (pos1va !== "" && pos2va !== "" && pos3va !== "") {
      if (pos1va === pos2va && pos2va === pos3va) {
        if (pos1va === "O") {
          text.innerText = "Yeaa you are the winner 🎉";
        } else if (pos1va === "X") {
          text.innerText = "Computer wins! 💻😎";
        }
        gameOver = true;
        disabledbtn();
        return;
      }
    }
  }

  // Check for tie
  let allFilled = Array.from(btns).every(btn => btn.innerText !== "");
  if (allFilled && !gameOver) {
    text.innerText = "It's a tie! 🤝";
    gameOver = true;
    disabledbtn();
  }
}

reset.addEventListener("click", () => {
  location.reload();
});
