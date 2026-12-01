let cards = JSON.parse(localStorage.getItem("cards")) || [];
let index = 0, showAnswer = false;

function save() { localStorage.setItem("cards", JSON.stringify(cards)); }

function render() {
  const card = document.getElementById("card");
  if (cards.length === 0) {
    card.textContent = "No cards yet";
    document.getElementById("counter").textContent = "0 / 0";
    return;
  }
  card.textContent = showAnswer ? cards[index].a : cards[index].q;
  document.getElementById("counter").textContent = `${index + 1} / ${cards.length}`;
}

function addCard() {
  const q = document.getElementById("question").value.trim();
  const a = document.getElementById("answer").value.trim();
  if (!q || !a) return alert("Enter both question and answer");
  cards.push({ q, a });
  save();
  document.getElementById("question").value = "";
  document.getElementById("answer").value = "";
  index = cards.length - 1; showAnswer = false; render();
}

function flipCard() { showAnswer = !showAnswer; render(); }
function nextCard() { if (cards.length) { index = (index + 1) % cards.length; showAnswer = false; render(); } }
function prevCard() { if (cards.length) { index = (index - 1 + cards.length) % cards.length; showAnswer = false; render(); } }
function deleteCard() {
  if (!cards.length) return;
  cards.splice(index, 1); save();
  index = Math.max(0, index - 1); showAnswer = false; render();
}

render();
 function shuffleCards() {
  cards.sort(() => Math.random() - 0.5);
  index = 0; showAnswer = false; save(); render();
}
