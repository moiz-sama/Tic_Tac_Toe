
let cells = document.querySelectorAll('.cell');

let gameover = false;

cells.forEach((cell, index) => {
    cell.onclick = function() {
        if (cell.innerText === "" && !gameover) {
            let currentPlayer = document.getElementById("gameInfo").innerText.includes("X") ? "X" : "O";
            cell.innerText = currentPlayer;
            let nextPlayer = currentPlayer === "X" ? "O" : "X";
            document.getElementById("gameInfo").innerText = `Player ${nextPlayer}'s Turn`;
            cell.classList.add("taken");
            checkWinner();
            checkDraw();
        }
    };
});

function resetGame() {
    cells.forEach(cell => {
        cell.innerText = "";
    });
    gameover = false;
    document.getElementById("gameInfo").innerText = "Player X's Turn";
    cells.forEach(cell => {
        cell.classList.remove("taken", "winning");
    });
}

function checkWinner() {
    const winningCombinations = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],
        [0, 4, 8],
        [2, 4, 6]
    ];

    for (let combination of winningCombinations) {
        const [a, b, c] = combination;
        if (cells[a].innerText && cells[a].innerText === cells[b].innerText && cells[a].innerText === cells[c].innerText) {
            document.getElementById("gameInfo").innerText = "Player " + cells[a].innerText + " Wins!";
            gameover = true;
            let scoreElementId = cells[a].innerText === "X" ? "scoreX" : "scoreO";
            let currentScore = parseInt(document.getElementById(scoreElementId).innerText);
            document.getElementById(scoreElementId).innerText = currentScore + 1;
            cells[a].classList.add("winning");
            cells[b].classList.add("winning");
            cells[c].classList.add("winning");
            break;
        }
    }
}

function resetScores() {
    document.getElementById("scoreX").innerText = "0";
    document.getElementById("scoreO").innerText = "0";
    document.getElementById("scoreDraw").innerText = "0";
    resetGame();
}

function checkDraw() {
    let draw = true;
    cells.forEach(cell => {
        if (cell.innerText === "") {
            draw = false;
        }
    });
    if (draw && !gameover) {
        document.getElementById("gameInfo").innerText = "It's a Draw!";
        gameover = true;
        let scoreElementId = "scoreDraw";
        let currentScore = parseInt(document.getElementById(scoreElementId).innerText);
        document.getElementById(scoreElementId).innerText = currentScore + 1;
    }
}