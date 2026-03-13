const puzzles = [
  { e: "🦇👨",   a: "batman",        h: "Dark superhero" },
  { e: "🧊🚢",   a: "titanic",       h: "Famous sinking ship movie" },
  { e: "🕷️👨",  a: "spiderman",     h: "Shoots webs" },
  { e: "🍎📱",   a: "apple",         h: "Big tech brand" },
  { e: "👸❄️⛄", a: "frozen",        h: "Let it go..." },
  { e: "🦁👑",   a: "lion king",     h: "Hakuna Matata" },
  { e: "🐠🌊",   a: "finding nemo",  h: "Just keep swimming" },
  { e: "🚗⚡",   a: "tesla",         h: "Electric car brand" },
  { e: "👻🚫",   a: "ghostbusters",  h: "Who you gonna call?" },
  { e: "🍕🐢🥷", a: "ninja turtles", h: "Heroes in a half shell" },
];

let current = 0, score = 0, timeLeft = 30, timer = null;
let shuffled = [], leaderboard = [];

function showSection(id) {
  ["home", "play", "leaderboard"].forEach(s =>
    document.getElementById(s).classList.toggle("hidden", s !== id)
  );
  if (id === "leaderboard") showLeaderboard();
}

function startGame() {
  current = 0;
  score = 0;
  shuffled = [...puzzles].sort(() => Math.random() - 0.5);
  showSection("play");
  loadQuestion();
}

function loadQuestion() {
  if (current >= shuffled.length) { endGame(); return; }

  document.getElementById("emoji-display").innerText = shuffled[current].e;
  document.getElementById("answer-input").value = "";
  document.getElementById("feedback-msg").innerText = "";
  document.getElementById("feedback-msg").className = "";
  document.getElementById("level-display").innerText = current + 1;
  document.getElementById("score-display").innerText = score;

  timeLeft = 30;
  clearInterval(timer);
  timer = setInterval(function() {
    document.getElementById("timer-display").innerText = --timeLeft;
    document.querySelector(".timer-wrap").classList.toggle("urgent", timeLeft <= 10);
    if (timeLeft <= 0) { clearInterval(timer); current++; loadQuestion(); }
  }, 1000);
}

function checkAnswer() {
  const ans = document.getElementById("answer-input").value.toLowerCase().trim();
  if (!ans) return;
  if (ans === shuffled[current].a) {
    score += timeLeft;
    document.getElementById("score-display").innerText = score;
    document.getElementById("feedback-msg").innerText = "✅ Correct! +" + timeLeft;
    document.getElementById("feedback-msg").className = "correct";
    clearInterval(timer);
    setTimeout(function() { current++; loadQuestion(); }, 700);
  } else {
    document.getElementById("feedback-msg").innerText = "Nope, try again!";
    document.getElementById("answer-input").value = "";
  }
}

function useHint() {
  if (score >= 5) score -= 5;
  document.getElementById("score-display").innerText = score;
  document.getElementById("feedback-msg").innerText = "💡 " + shuffled[current].h;
}

function skipQuestion() {
  clearInterval(timer);
  document.getElementById("feedback-msg").innerText = "Answer: " + shuffled[current].a;
  setTimeout(function() { current++; loadQuestion(); }, 900);
}

function endGame() {
  clearInterval(timer);
  const name = prompt("Game over! Score: " + score + "\nEnter your name:");
  if (name && name.trim()) {
    leaderboard.push({ name: name.trim(), score: score });
    leaderboard.sort((a, b) => b.score - a.score);
  }
  showSection("leaderboard");
}

function showLeaderboard() {
  const list = document.getElementById("leaderboard-list");
  const medals = ["🥇", "🥈", "🥉"];
  if (!leaderboard.length) {
    list.innerHTML = "<li class='empty'>No scores yet. Be the first!</li>";
    return;
  }
  list.innerHTML = "";
  leaderboard.forEach(function(entry, i) {
    const li = document.createElement("li");
    li.className = ["gold", "silver", "bronze"][i] || "";
    li.innerHTML = "<span>" + (medals[i] || i+1+".") + " " + entry.name + "</span><span>" + entry.score + " pts</span>";
    list.appendChild(li);
  });
}
document.getElementById("nav-home").addEventListener("click", function() { showSection("home"); });
document.getElementById("nav-play").addEventListener("click", function() { showSection("play"); });
document.getElementById("nav-leaderboard").addEventListener("click", function() { showSection("leaderboard"); });
document.getElementById("start-btn").addEventListener("click", startGame);
document.getElementById("play-again-btn").addEventListener("click", startGame);
document.getElementById("submit-btn").addEventListener("click", checkAnswer);
document.getElementById("hint-btn").addEventListener("click", useHint);
document.getElementById("skip-btn").addEventListener("click", skipQuestion);
document.getElementById("answer-input").addEventListener("keydown", function(e) {
  if (e.key === "Enter") checkAnswer();
});