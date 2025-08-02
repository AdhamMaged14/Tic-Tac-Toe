const Gameboard=(function(){
    let board = ['', '', '', '', '', '', '', '', ''];
    const getBoard =()=>{return board;};
    const setMark = (index, mark) => {
    if (board[index] === "") {
      board[index] = mark;
      return true;
    }
    return false;
  };
    const resetBoard = () => {
      board = ['', '', '', '', '', '', '', '', ''];
    };
    return { getBoard, setMark, resetBoard };
  })();

const Player =(name,marker)=>{
    return {name,marker};
}
 const GameController = (function () {
  let player1;
let player2;
  let currentPlayer = player1;
  let gameOver = false;
  let winner = null;

  const playRound = (index) => {
    if (gameOver) {
      return;
    }

    const board = Gameboard.getBoard();

    if (!Gameboard.setMark(index, currentPlayer.marker)) {
     
      return;
    }

    // Check for winner
    if (checkWinner(board, currentPlayer.marker)) {
        winner = currentPlayer;
      console.log(`${currentPlayer.name} wins!`);
      gameOver = true;
      return;
    }

    // Check for tie
    if (checkTie(board)) {
      gameOver = true;
      return;
    }

    switchPlayer(); 
  };

  const switchPlayer = () => {
    currentPlayer = currentPlayer === player1 ? player2 : player1;
  };

  const checkWinner = (board, marker) => {
    const winConditions = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8],
      [0, 3, 6], [1, 4, 7], [2, 5, 8],
      [0, 4, 8], [2, 4, 6],
    ];

    return winConditions.some((combo) =>
      combo.every((i) => board[i] === marker)
    );
  };

  const checkTie = (board) => {
    return board.every((cell) => cell !== "");
  };

  const getCurrentPlayer = () => currentPlayer;

  const restart = () => {
    Gameboard.resetBoard();
    currentPlayer = player1;
    gameOver = false;
    winner = null;
  };
  const isGameOver = () => gameOver;
  const getWinner = () => winner;
  const startGame = (p1Name, p2Name) => {
  player1 = Player(p1Name || "Player 1", "X");
  player2 = Player(p2Name || "Player 2", "O");
  currentPlayer = player1;
  gameOver = false;
};
const getWinningCombo = (board, marker) => {
  const winConditions = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6],
  ];
  return winConditions.find((combo) =>
    combo.every((i) => board[i] === marker)
  );
};
  return {
    playRound,
    getCurrentPlayer,
    restart,
    isGameOver,
    getWinner,
    startGame,
    getWinningCombo
  };
})();
const displayController = (function () {
    const boardContainer = document.getElementById("gameboard");
    const message = document.getElementById("message");
  const restartButton = document.getElementById("restart-btn");
  const player1Input = document.getElementById("player1-name");
const player2Input = document.getElementById("player2-name");
const playerSetup = document.getElementById("player-setup");
const startButton = document.getElementById("start-btn");

    const render=()=>{
        boardContainer.innerHTML = '';
        const board = Gameboard.getBoard();
        board.forEach((cell, index)=>{
            const cellDiv =document.createElement('div');
            cellDiv.classList.add('square');
            cellDiv.textContent = cell;
            cellDiv.addEventListener('click', () => {
                GameController.playRound(index);
                render();
                const winner = GameController.getWinner();
if (winner) {
  const combo = GameController.getWinningCombo(Gameboard.getBoard(), winner.marker);
  combo.forEach(index => {
    boardContainer.children[index].classList.add("winning-cell");
  });
}
                updateMessage();
            });
             boardContainer.appendChild(cellDiv);

        })
    }
    const updateMessage = () => {
  if (GameController.isGameOver()) {
    const winner = GameController.getWinner();
    if (winner) {
      message.textContent = `${winner.name} wins!`;
    } else {
      message.textContent = `It's a tie!`;
    }
  } else {
    message.textContent = `${GameController.getCurrentPlayer().name}'s turn`;
  }
};

  restartButton.addEventListener("click", () => {
  GameController.restart();
  playerSetup.style.display = "flex";
  message.textContent = "Enter names to start!";
  render();
});
  startButton.addEventListener("click", () => {
  const p1Name = player1Input.value.trim();
  const p2Name = player2Input.value.trim();
  GameController.startGame(p1Name, p2Name);
    message.style.display = "block";
    playerSetup.style.display = "none";

  render();
  updateMessage();
});

   return { render, updateMessage, startGame };
})();
displayController.render();
displayController.updateMessage();
