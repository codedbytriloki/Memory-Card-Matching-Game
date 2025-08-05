const emojis = [
  '🍕','❤️','🌺','🍎','🎀','🍓','🌼','🍊'
];

let cards = [];
let firstCard = null;
let secondCard = null;
let lockBoard = false;
let moveCount = 0;

function shuffle(array){
  return array.sort(() => 0.5 - Math.random());
}

function startGame(){
  const board = document.getElementById("gameBoard");
  board.innerHTML = "";
  moveCount = 0;

  document.getElementById("moveCount").textContent = moveCount;

  const emojiPairs = shuffle([...emojis,...emojis]);
  cards = [];

  emojiPairs.forEach((emoji, index) => {
    const card = document.createElement('div');
    card.classList.add("card");
    card.dataset.emoji = emoji;

    const cardInner = document.createElement("div");
    cardInner.classList.add("cardInner");

    const cardFront = document.createElement("div");
    cardFront.classList.add("cardFront");
    cardFront.innerHTML = emoji;

    const cardBack = document.createElement("div");
    cardBack.classList.add("cardBack");
    cardBack.textContent = "?";

    cardInner.appendChild(cardFront);
    cardInner.appendChild(cardBack);
    card.appendChild(cardInner);


    card.addEventListener('click', () => {
      hadleCardClick(card);
    })

    board.appendChild(card);
    cards.push(card);
    console.log(cards);
  })

  firstCard = null; 
  secondCard = null;
  lockBoard = false;

}

function hadleCardClick(card){
  if(lockBoard || card.classList.contains("revealed") || card === firstCard) return;

  card.classList.add("revealed");

  if(!firstCard){
    firstCard = card;
  }
  else{
    secondCard = card;
    moveCount++;

    document.getElementById("moveCount").textContent = moveCount;
    checkMatch();
  }
}

function checkMatch(){
  if(firstCard.dataset.emoji === secondCard.dataset.emoji){
    resetSelection();
    if(document.querySelectorAll(".card.revealed").length === cards.length){
      setTimeout(() => alert(`You matched all in ${moveCount} moves!`), 300);
    }
  }
  else{
    lockBoard = true;
    setTimeout(() => {
      firstCard.classList.remove('revealed');
      secondCard.classList.remove("revealed");
      resetSelection();
    }, 800);
  }
}

function resetSelection(){
  firstCard = null;
  secondCard = null;
  lockBoard = false;
}

startGame();