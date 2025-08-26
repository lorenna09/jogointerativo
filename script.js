const startBtn = document.getElementById('start-btn');
const restartBtn = document.getElementById('restart-btn');
const startScreen = document.getElementById('start-screen');
const gameContainer = document.getElementById('game-container');
const gameOverScreen = document.getElementById('game-over-screen');
const gameOverMessage = document.getElementById('game-over-message');
const board = document.getElementById('board');
const timerEl = document.getElementById('timer');
const scoreEl = document.getElementById('score');

// Cartas: 12 pares (24 cartas)
const cardsArray = [
  '💧','💧',
  '🐬','🐬',
  '❄️','❄️',
  '🌀','🌀',
  '🔷','🔷',
  '🌐','🌐',
  '💎','💎',
  '📘','📘',
  '⚓','⚓',
  '🌊','🌊',
  '🦋','🦋',
  '🛟','🛟',
];

let timer = 60; // segundos
let timerId;
let score = 0;
let flippedCards = [];
let lockBoard = false;

function shuffle(array) {
  for(let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

function startGame() {
  score = 0;
  timer = 60;
  flippedCards = [];
  lockBoard = false;
  scoreEl.textContent = score;
  timerEl.textContent = timer;

  startScreen.style.display = 'none';
  gameOverScreen.style.display = 'none';
  gameContainer.style.display = 'flex';

  createBoard();

  timerId = setInterval(() => {
    timer--;
    timerEl.textContent = timer;
    if(timer <= 0) {
      clearInterval(timerId);
      endGame(false);
    }
  }, 1000);
}

function createBoard() {
  board.innerHTML = '';
  let shuffledCards = shuffle([...cardsArray]);

  shuffledCards.forEach((symbol, index) => {
    const card = document.createElement('div');
    card.classList.add('card');
    card.dataset.symbol = symbol;
    card.dataset.index = index;

    const cardInner = document.createElement('div');
    cardInner.classList.add('card-inner');

    const cardFront = document.createElement('div');
    cardFront.classList.add('card-front');
    cardFront.textContent = symbol;

    const cardBack = document.createElement('div');
    cardBack.classList.add('card-back');
    cardBack.textContent = '❔';

    cardInner.appendChild(cardFront);
    cardInner.appendChild(cardBack);
    card.appendChild(cardInner);

    card.addEventListener('click', onCardClick);

    board.appendChild(card);
  });
}

function onCardClick(e) {
  if(lockBoard) return;

  const clickedCard = e.currentTarget;

  if(clickedCard.classList.contains('flipped') || clickedCard.classList.contains('matched')) return;

  clickedCard.classList.add('flipped');
  flippedCards.push(clickedCard);

  if(flippedCards.length === 2) {
    checkForMatch();
  }
}

function checkForMatch() {
  lockBoard = true;

  const [card1, card2] = flippedCards;
  const match = card1.dataset.symbol === card2.dataset.symbol;

  setTimeout(() => {
    if(match) {
      card1.classList.add('matched');
      card2.classList.add('matched');
      score++;
      scoreEl.textContent = score;
      if(score === cardsArray.length / 2) {
        clearInterval(timerId);
        endGame(true);
      }
    } else {
      card1.classList.remove('flipped');
      card2.classList.remove('flipped');
    }
    flippedCards = [];
    lockBoard = false;
  }, 800);
}

function endGame(won) {
  gameContainer.style.display = 'none';
  gameOverScreen.style.display = 'flex';
  gameOverMessage.textContent = won ? 'Parabéns! Você ganhou!' : 'Tempo esgotado! Game Over!';
}

startBtn.addEventListener('click', startGame);
restartBtn.addEventListener('click', startGame);
