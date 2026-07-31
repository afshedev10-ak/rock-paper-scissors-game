(function () {
  "use strict";

  var ICONS = { rock: "\u270A", paper: "\u270B", scissors: "\u2702\uFE0F" };
  var BEATS = { rock: "scissors", paper: "rock", scissors: "paper" };
  var OPTIONS = ["rock", "paper", "scissors"];

  var scores = { user: 0, cpu: 0, draw: 0 };
  var isPlaying = false;

  var choiceButtons = document.querySelectorAll(".choice-card");
  var handUser = document.getElementById("hand-user");
  var handCpu = document.getElementById("hand-cpu");
  var stampEl = document.getElementById("stamp");
  var stampTextEl = document.getElementById("stamp-text");
  var hintEl = document.getElementById("hint");
  var scoreUserEl = document.getElementById("score-user");
  var scoreCpuEl = document.getElementById("score-cpu");
  var scoreDrawEl = document.getElementById("score-draw");
  var resetBtn = document.getElementById("reset-btn");

  function randomChoice() {
    return OPTIONS[Math.floor(Math.random() * OPTIONS.length)];
  }

  function decide(user, cpu) {
    if (user === cpu) return "draw";
    return BEATS[user] === cpu ? "win" : "lose";
  }

  function cap(word) {
    return word.charAt(0).toUpperCase() + word.slice(1);
  }

  function setButtonsDisabled(disabled) {
    choiceButtons.forEach(function (btn) {
      btn.disabled = disabled;
    });
  }

  function updateScoreboard() {
    scoreUserEl.textContent = scores.user;
    scoreCpuEl.textContent = scores.cpu;
    scoreDrawEl.textContent = scores.draw;
  }

  function resetHandVisuals() {
    handUser.classList.remove("pop", "winner");
    handCpu.classList.remove("pop", "winner");
    stampEl.classList.remove("stamped", "win", "lose", "draw");
  }

  function play(userChoice) {
    if (isPlaying) return;
    isPlaying = true;
    setButtonsDisabled(true);
    resetHandVisuals();

    hintEl.textContent = "Rock, paper, scissors\u2026";
    stampTextEl.textContent = "\u2026";

    handUser.textContent = ICONS[userChoice];
    handCpu.textContent = "?";
    handUser.classList.add("shaking");
    handCpu.classList.add("shaking");

    window.setTimeout(function () {
      var cpuChoice = randomChoice();
      var outcome = decide(userChoice, cpuChoice);

      handUser.classList.remove("shaking");
      handCpu.classList.remove("shaking");

      handCpu.textContent = ICONS[cpuChoice];
      handUser.classList.add("pop");
      handCpu.classList.add("pop");

      if (outcome === "win") {
        scores.user++;
        handUser.classList.add("winner");
        stampEl.classList.add("win");
        stampTextEl.textContent = "YOU WIN";
        hintEl.textContent = cap(userChoice) + " beats " + cap(cpuChoice) + ". Play again?";
      } else if (outcome === "lose") {
        scores.cpu++;
        handCpu.classList.add("winner");
        stampEl.classList.add("lose");
        stampTextEl.textContent = "CPU WINS";
        hintEl.textContent = cap(cpuChoice) + " beats " + cap(userChoice) + ". Play again?";
      } else {
        scores.draw++;
        stampEl.classList.add("draw");
        stampTextEl.textContent = "TIE";
        hintEl.textContent = "Both played " + cap(userChoice) + ". Play again?";
      }

      stampEl.classList.add("stamped");
      updateScoreboard();
      setButtonsDisabled(false);
      isPlaying = false;
    }, 550);
  }

  function resetScores() {
    scores = { user: 0, cpu: 0, draw: 0 };
    updateScoreboard();
    resetHandVisuals();
    handUser.textContent = "?";
    handCpu.textContent = "?";
    stampTextEl.textContent = "READY";
    hintEl.textContent = "Choose your move below";
  }

  choiceButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      play(btn.getAttribute("data-choice"));
    });
  });

  resetBtn.addEventListener("click", resetScores);
})();
