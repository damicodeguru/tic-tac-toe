(() => {
  const boardEl = document.querySelector('#board');
  const statusEl = document.querySelector('#status');
  const wins = { X: 0, O: 0 };
  const lines = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
  let cells = Array(9).fill(''), turn = 'X', mode = 'computer', over = false, cpuTimer = null;

  function resultFor(board) {
    for (const line of lines) {
      if (board[line[0]] && board[line[0]] === board[line[1]] && board[line[1]] === board[line[2]]) {
        return { mark: board[line[0]], line };
      }
    }
    return null;
  }

  function updateScores() {
    document.querySelector('#winsX').textContent = wins.X;
    document.querySelector('#winsO').textContent = wins.O;
    document.querySelector('#scoreX').classList.toggle('active', !over && turn === 'X');
    document.querySelector('#scoreO').classList.toggle('active', !over && turn === 'O');
  }

  function render() {
    boardEl.replaceChildren();
    cells.forEach((mark, index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = `cell${mark ? ` ${mark.toLowerCase()}` : ''}`;
      button.textContent = mark;
      button.disabled = Boolean(mark) || over || (mode === 'computer' && turn === 'O');
      button.setAttribute('role', 'gridcell');
      button.setAttribute('aria-label', mark ? `Square ${index + 1}: ${mark}` : `Square ${index + 1}, empty`);
      button.addEventListener('click', () => play(index));
      boardEl.append(button);
    });
    updateScores();
  }

  function play(index) {
    if (over || cells[index] || (mode === 'computer' && turn === 'O')) return;
    cells[index] = turn;
    const result = resultFor(cells);

    if (result) {
      over = true;
      wins[result.mark]++;
      statusEl.innerHTML = mode === 'computer'
        ? (result.mark === 'X' ? 'You got three in a row! 🎉' : 'The computer got this one.')
        : `<span class="${result.mark.toLowerCase()}">${result.mark}</span> wins this round! 🎉`;
    } else if (cells.every(Boolean)) {
      over = true;
      statusEl.textContent = 'A draw! That was a close one.';
    } else {
      turn = turn === 'X' ? 'O' : 'X';
      statusEl.innerHTML = mode === 'computer' && turn === 'O'
        ? 'Computer is thinking…'
        : mode === 'computer'
          ? 'Your turn — <span class="x">X</span>'
          : `Player <span class="${turn.toLowerCase()}">${turn}</span>’s turn`;
      if (mode === 'computer' && turn === 'O') cpuTimer = setTimeout(computerMove, 380);
    }

    render();
    if (over) {
      const winningResult = resultFor(cells);
      if (winningResult) {
        [...boardEl.children].forEach((button, i) => {
          if (winningResult.line.includes(i)) button.classList.add('win');
        });
      }
    }
  }

  function computerMove() {
    cpuTimer = null;
    if (over || mode !== 'computer' || turn !== 'O') return;
    const available = cells.map((value, index) => value ? -1 : index).filter(index => index >= 0);
    let pick;

    // Win if possible, block the player, then prefer center and corners.
    for (const mark of ['O', 'X']) {
      for (const index of available) {
        const testBoard = cells.slice();
        testBoard[index] = mark;
        if (resultFor(testBoard)) { pick = index; break; }
      }
      if (pick !== undefined) break;
    }
    if (pick === undefined && available.includes(4)) pick = 4;
    if (pick === undefined) {
      const corners = available.filter(index => [0, 2, 6, 8].includes(index));
      if (corners.length) pick = corners[Math.floor(Math.random() * corners.length)];
    }
    if (pick === undefined) pick = available[Math.floor(Math.random() * available.length)];
    play(pick);
  }

  function newRound() {
    clearTimeout(cpuTimer);
    cpuTimer = null;
    cells = Array(9).fill('');
    turn = 'X';
    over = false;
    statusEl.innerHTML = mode === 'computer'
      ? 'Your turn — <span class="x">X</span>'
      : 'Player <span class="x">X</span>’s turn';
    render();
  }

  document.querySelector('#restart').addEventListener('click', newRound);
  document.querySelector('#reset').addEventListener('click', () => {
    wins.X = 0;
    wins.O = 0;
    newRound();
  });
  document.querySelectorAll('[data-mode]').forEach(button => button.addEventListener('click', () => {
    mode = button.dataset.mode;
    document.querySelectorAll('[data-mode]').forEach(option => {
      option.setAttribute('aria-pressed', String(option === button));
    });
    document.querySelector('#labelX').textContent = mode === 'computer' ? 'You · X' : 'Player 1 · X';
    document.querySelector('#labelO').textContent = mode === 'computer' ? 'CPU · O' : 'Player 2 · O';
    newRound();
  }));

  render();
})();
