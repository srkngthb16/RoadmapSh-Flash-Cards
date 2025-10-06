// Pre-defined flashcards
const flashcards = [
  { q: "What is the difference between var, let, and const?", a: "var is function-scoped and can be re-declared; let and const are block-scoped. let allows re-assignment; const prevents re-assignment (but object contents can still be modified)." },
  { q: "What is a closure in JavaScript?", a: "A closure is a function that remembers its lexical scope even when executed outside that scope." },
  { q: "Explain event delegation.", a: "Event delegation is a pattern where a single handler on a parent element handles events for many child elements via event bubbling." },
  { q: "What is the difference between == and ===?", a: "== compares with type coercion, === compares without coercion (strict equality)." },
  { q: "What is a promise?", a: "A promise is an object representing eventual completion or failure of an asynchronous operation." }
];

// State
let current = 0;
let showingAnswer = false;

// Elements
const card = document.getElementById('card');
const cardFront = document.getElementById('cardFront');
const cardBack = document.getElementById('cardBack');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const flipBtn = document.getElementById('flipBtn');
const progressFill = document.getElementById('progressFill');
const progressPercent = document.getElementById('progressPercent');
const progressCount = document.getElementById('progressCount');

function render() {
  const total = flashcards.length;
  const pct = Math.round(((current) / total) * 100);
  progressFill.style.width = pct + '%';
  progressPercent.textContent = pct + '%';
  progressCount.textContent = (current + 1) + ' of ' + total;

  const item = flashcards[current];
  cardFront.textContent = item.q;
  cardBack.textContent = item.a;

  if (showingAnswer) {
    card.classList.add('flipped');
    flipBtn.textContent = 'Hide Answer';
  } else {
    card.classList.remove('flipped');
    flipBtn.textContent = 'Show Answer';
  }
}

function showNext() {
  current = (current + 1) % flashcards.length;
  showingAnswer = false;
  render();
}
function showPrev() {
  current = (current - 1 + flashcards.length) % flashcards.length;
  showingAnswer = false;
  render();
}
function toggleAnswer() {
  showingAnswer = !showingAnswer;
  render();
}

prevBtn.addEventListener('click', showPrev);
nextBtn.addEventListener('click', showNext);
flipBtn.addEventListener('click', toggleAnswer);

// Keyboard support
window.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight') showNext();
  if (e.key === 'ArrowLeft') showPrev();
  if (e.key === ' ' || e.key === 'Enter') {
    // prevent scrolling when space pressed
    if (e.key === ' ') e.preventDefault();
    toggleAnswer();
  }
});

// Initial render
render();
