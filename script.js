let fields = [null, null, null, null, null, null, null, null, null];
let currentPlayer = "circle";

// All possible winning combinations for Tic-Tac-Toe
const WINNING_COMBINATIONS = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

// Initializes the game by rendering the board and updating the player indicator
function init() {
  render();
  updatePlayerIndicator();
}

// Renders the game board and inserts it into the page
function render() {
  const contentDiv = document.getElementById("content");
  let html = '<div id="game-board"><svg id="win-line-svg"></svg><table>';
  html += buildRows();
  html += "</table></div>";
  contentDiv.innerHTML = html;
}

// Builds all table rows for the board
function buildRows() {
  let rowsHTML = "";
  for (let i = 0; i < fields.length; i++) {
    if (i % 3 === 0) rowsHTML += "<tr>";
    rowsHTML += buildCell(i);
    if (i % 3 === 2) rowsHTML += "</tr>";
  }
  return rowsHTML;
}

// Builds a single table cell with the correct symbol or click handler
function buildCell(index) {
  let symbol = "";
  let onClick = "";
  if (fields[index] === null) {
    onClick = `onclick="handleClick(${index}, this)"`;
  } else if (fields[index] === "circle") {
    symbol = generateCircleSVG();
  } else if (fields[index] === "cross") {
    symbol = generateCrossSVG();
  }
  return `<td ${onClick}>${symbol}</td>`;
}

// Handles a cell click: updates the board, updates the cell, removes click, updates player indicator, and checks for a win
function handleClick(index, cellElement) {
  fields[index] = currentPlayer;

  if (currentPlayer === "circle") {
    cellElement.innerHTML = generateCircleSVG();
    currentPlayer = "cross";
  } else {
    cellElement.innerHTML = generateCrossSVG();
    currentPlayer = "circle";
  }

  cellElement.removeAttribute("onclick");

  updatePlayerIndicator();
  checkWin();
}

// Checks if there is a winning combination on the board
function checkWin() {
  for (let i = 0; i < WINNING_COMBINATIONS.length; i++) {
    const combination = WINNING_COMBINATIONS[i];
    const a = combination[0];
    const b = combination[1];
    const c = combination[2];

    if (fields[a] && fields[a] === fields[b] && fields[a] === fields[c]) {
      finishGame(fields[a], combination);
      return;
    }
  }
}

function handleClick(index, cellElement) {
  fields[index] = currentPlayer;
  updateCellAndPlayer(cellElement);
  cellElement.removeAttribute("onclick");
  updatePlayerIndicator();
  checkWin();
}

// Updates the clicked cell with the correct symbol and switches the current player
function updateCellAndPlayer(cellElement) {
  if (currentPlayer === "circle") {
    cellElement.innerHTML = generateCircleSVG();
    currentPlayer = "cross";
  } else {
    cellElement.innerHTML = generateCrossSVG();
    currentPlayer = "circle";
  }
}

// Checks all winning combinations to see if the game is won
function checkWin() {
  for (let i = 0; i < WINNING_COMBINATIONS.length; i++) {
    const [a, b, c] = WINNING_COMBINATIONS[i];
    if (fields[a] && fields[a] === fields[b] && fields[a] === fields[c]) {
      finishGame(fields[a], WINNING_COMBINATIONS[i]);
      return;
    }
  }
}

// Ends the game: disables all cells and draws the winning line
function finishGame(winner, winCombination) {
  disableAllCells();
  drawWinningLine(winCombination);
}

// Removes the onclick attribute from all cells to prevent further moves
function disableAllCells() {
  const allCells = document.querySelectorAll("td");
  for (let i = 0; i < allCells.length; i++) {
    allCells[i].removeAttribute("onclick");
  }
}

// Draws the SVG win line over the winning combination
function drawWinningLine(winCombination) {
  const table = document.querySelector("table");
  const cells = table.querySelectorAll("td");
  const cell0 = cells[winCombination[0]].getBoundingClientRect();
  const cell2 = cells[winCombination[2]].getBoundingClientRect();
  const tableRect = table.getBoundingClientRect();
  const step = winCombination[1] - winCombination[0];
  const coords = calculateLineCoords(step, cell0, cell2, tableRect);
  renderLine(coords);
}

// Calculates the coordinates for the SVG win line based on the win type
function calculateLineCoords(step, c0, c2, tRect) {
  if (step === 1)
    return getCoords(
      c0.left,
      c0.top + c0.height / 2,
      c2.right,
      c2.top + c2.height / 2,
      tRect,
    );
  if (step === 3)
    return getCoords(
      c0.left + c0.width / 2,
      c0.top,
      c2.left + c2.width / 2,
      c2.bottom,
      tRect,
    );
  if (step === 4) return getCoords(c0.left, c0.top, c2.right, c2.bottom, tRect);
  return getCoords(c0.right, c0.top, c2.left, c2.bottom, tRect);
}

// Returns the adjusted coordinates for the SVG line relative to the table
function getCoords(startX, startY, endX, endY, tRect) {
  return {
    x1: startX - tRect.left,
    y1: startY - tRect.top,
    x2: endX - tRect.left,
    y2: endY - tRect.top,
  };
}

// Renders the SVG line element for the win line
function renderLine(coords) {
  const winLineSvg = document.getElementById("win-line-svg");
  const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
  line.setAttribute("x1", coords.x1);
  line.setAttribute("y1", coords.y1);
  line.setAttribute("x2", coords.x2);
  line.setAttribute("y2", coords.y2);
  line.setAttribute("class", "win-line");
  winLineSvg.appendChild(line);
}

// Generates the SVG markup for an animated circle (O)
function generateCircleSVG() {
  return `
    <svg width="70" height="70" viewBox="0 0 70 70" xmlns="http://www.w3.org/2000/svg">
      <circle cx="35" cy="35" r="30" class="circle-animation" />
    </svg>
  `;
}

// Generates the SVG markup for an animated cross (X)
function generateCrossSVG() {
  return `
    <svg width="70" height="70" viewBox="0 0 70 70" xmlns="http://www.w3.org/2000/svg">
      <line x1="15" y1="15" x2="55" y2="55" class="cross-line" />
      <line x1="55" y1="15" x2="15" y2="55" class="cross-line second" />
    </svg>
  `;
}

// Generates the SVG markup for a static circle (O) for the player indicator
function generateStaticCircleSVG() {
  return `
    <svg width="70" height="70" viewBox="0 0 70 70" xmlns="http://www.w3.org/2000/svg">
      <circle cx="35" cy="35" r="30" fill="transparent" stroke="#00B0EF" stroke-width="5px" />
    </svg>
  `;
}

// Generates the SVG markup for a static cross (X) for the player indicator
function generateStaticCrossSVG() {
  return `
    <svg width="70" height="70" viewBox="0 0 70 70" xmlns="http://www.w3.org/2000/svg">
      <line x1="15" y1="15" x2="55" y2="55" fill="transparent" stroke="#FFC000" stroke-width="5px" stroke-linecap="round" />
      <line x1="55" y1="15" x2="15" y2="55" fill="transparent" stroke="#FFC000" stroke-width="5px" stroke-linecap="round" />
    </svg>
  `;
}

// Updates the player indicator to show whose turn it is
function updatePlayerIndicator() {
  const playerDiv = document.getElementById("player");

  if (currentPlayer === "circle") {
    playerDiv.innerHTML = generateStaticCircleSVG();
  } else {
    playerDiv.innerHTML = generateStaticCrossSVG();
  }
}

// Restarts the game by resetting the board and player, then re-rendering
function restart() {
  fields = [null, null, null, null, null, null, null, null, null];

  currentPlayer = "circle";

  render();
  updatePlayerIndicator();
}
