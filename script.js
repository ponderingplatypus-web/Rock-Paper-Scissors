const moves = ['rock', 'paper', 'scissors'];
const emoji = { rock: '✊', paper: '✋', scissors: '✌️' };

const wins = { rock: 'scissors', paper: 'rock', scissors: 'paper' };

let scores = { player: 0, cpu: 0, tie: 0 };

const playerChoiceEl = document.getElementById('player-choice');
const cpuChoiceEl    = document.getElementById('cpu-choice');
const resultEl       = document.getElementById('result');
const playerScoreEl  = document.getElementById('player-score');
const cpuScoreEl     = document.getElementById('cpu-score');
const tieScoreEl     = document.getElementById('tie-score');

document.querySelectorAll('.btn').forEach(btn => {
  btn.addEventListener('click', () => play(btn.dataset.move));
});

document.getElementById('reset-btn').addEventListener('click', resetScores);

function play(playerMove) {
  const cpuMove = moves[Math.floor(Math.random() * 3)];

  playerChoiceEl.textContent = emoji[playerMove];
  cpuChoiceEl.textContent    = emoji[cpuMove];

  playerChoiceEl.className = 'choice';
  cpuChoiceEl.className    = 'choice';
  resultEl.className       = 'result';

  let resultText, outcome;

  if (playerMove === cpuMove) {
    outcome    = 'tie';
    resultText = "It's a tie!";
    scores.tie++;
  } else if (wins[playerMove] === cpuMove) {
    outcome    = 'win';
    resultText = `You win! ${emoji[playerMove]} beats ${emoji[cpuMove]}`;
    scores.player++;
    playerChoiceEl.classList.add('win');
    cpuChoiceEl.classList.add('lose');
  } else {
    outcome    = 'lose';
    resultText = `You lose! ${emoji[cpuMove]} beats ${emoji[playerMove]}`;
    scores.cpu++;
    playerChoiceEl.classList.add('lose');
    cpuChoiceEl.classList.add('win');
  }

  resultEl.textContent = resultText;
  resultEl.classList.add(outcome);

  playerScoreEl.textContent = scores.player;
  cpuScoreEl.textContent    = scores.cpu;
  tieScoreEl.textContent    = scores.tie;
}

function resetScores() {
  scores = { player: 0, cpu: 0, tie: 0 };
  playerScoreEl.textContent = 0;
  cpuScoreEl.textContent    = 0;
  tieScoreEl.textContent    = 0;
  playerChoiceEl.textContent = '?';
  cpuChoiceEl.textContent    = '?';
  playerChoiceEl.className   = 'choice';
  cpuChoiceEl.className      = 'choice';
  resultEl.textContent       = 'Pick a move to start!';
  resultEl.className         = 'result';
}
