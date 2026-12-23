(function () {
  "use strict";

  var SAVE_KEY = "bibleJeopardy.save.v2";
  var SOUND_KEY = "bibleJeopardy.sound.v1";
  var SCHEMA_VERSION = 2;
  var QUESTIONS = window.BIBLE_JEOPARDY_QUESTIONS;
  var ROUND1_VALUES = [200, 400, 600, 800, 1000];
  var ROUND2_VALUES = [400, 800, 1200, 1600, 2000];

  var audioCtx = null;
  var timerHandle = null;
  var state = null;
  var ui = {
    screen: "setup",
    overlay: null,
    setupMode: "solo",
    groupCount: 2,
    groupNames: ["Team 1", "Team 2", "Team 3", "Team 4", "Team 5", "Team 6"],
    soloName: "Player",
    pendingWager: "",
    finalWagers: {},
    timerLeft: 30,
    timerRunning: false,
    practiceFinal: false
  };

  function $(sel, root) {
    return (root || document).querySelector(sel);
  }

  function money(n) {
    var sign = n < 0 ? "-" : "";
    return sign + "$" + Math.abs(n).toLocaleString("en-US");
  }

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function soundEnabled() {
    try {
      var raw = localStorage.getItem(SOUND_KEY);
      return raw === null ? true : raw === "1";
    } catch (err) {
      return true;
    }
  }

  function setSoundEnabled(on) {
    try {
      localStorage.setItem(SOUND_KEY, on ? "1" : "0");
    } catch (err) {}
  }

  function getAudio() {
    var Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    if (!audioCtx) audioCtx = new Ctx();
    if (audioCtx.state === "suspended") audioCtx.resume();
    return audioCtx;
  }

  function tone(freq, duration, type, gainValue, when) {
    if (!soundEnabled()) return;
    var ctx = getAudio();
    if (!ctx) return;
    var t0 = when || ctx.currentTime;
    var osc = ctx.createOscillator();
    var gain = ctx.createGain();
    osc.type = type || "square";
    osc.frequency.setValueAtTime(freq, t0);
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.exponentialRampToValueAtTime(gainValue || 0.08, t0 + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t0);
    osc.stop(t0 + duration + 0.02);
  }

  function playSound(kind) {
    if (!soundEnabled()) return;
    var ctx = getAudio();
    if (!ctx) return;
    var now = ctx.currentTime;
    if (kind === "correct") {
      tone(523.25, 0.12, "triangle", 0.09, now);
      tone(659.25, 0.12, "triangle", 0.09, now + 0.12);
      tone(783.99, 0.2, "triangle", 0.1, now + 0.24);
    } else if (kind === "wrong") {
      tone(196, 0.18, "sawtooth", 0.07, now);
      tone(146.83, 0.28, "sawtooth", 0.07, now + 0.16);
    } else if (kind === "daily") {
      tone(110, 0.18, "sawtooth", 0.08, now);
      tone(146.83, 0.18, "sawtooth", 0.08, now + 0.16);
      tone(220, 0.18, "square", 0.07, now + 0.32);
      tone(329.63, 0.35, "square", 0.08, now + 0.48);
    } else if (kind === "tick") {
      tone(880, 0.05, "square", 0.04, now);
    } else if (kind === "chime") {
      tone(659.25, 0.2, "triangle", 0.09, now);
      tone(523.25, 0.35, "triangle", 0.09, now + 0.18);
    } else if (kind === "fanfare") {
      tone(392, 0.14, "triangle", 0.08, now);
      tone(523.25, 0.14, "triangle", 0.08, now + 0.14);
      tone(659.25, 0.14, "triangle", 0.08, now + 0.28);
      tone(783.99, 0.32, "triangle", 0.1, now + 0.42);
    } else if (kind === "click") {
      tone(440, 0.05, "square", 0.04, now);
    }
  }

  function loadSave() {
    try {
      var raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return null;
      var data = JSON.parse(raw);
      if (!data || !data.started) return null;
      if (data.schemaVersion !== SCHEMA_VERSION) return null;
      return data;
    } catch (err) {
      return null;
    }
  }

  function persist() {
    if (!state || !state.started) return;
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify(state));
    } catch (err) {}
  }

  function clearSave() {
    try {
      localStorage.removeItem(SAVE_KEY);
    } catch (err) {}
  }

  function hasResume() {
    return !!loadSave();
  }

  function randInt(max) {
    return Math.floor(Math.random() * max);
  }

  function buildBoard(round) {
    var source = round === 1 ? QUESTIONS.round1 : QUESTIONS.round2;
    var values = round === 1 ? ROUND1_VALUES : ROUND2_VALUES;
    return source.map(function (cat, c) {
      return {
        name: cat.name,
        clues: cat.clues.map(function (clue, i) {
          return {
            id: "r" + round + "-c" + c + "-i" + i,
            value: values[i],
            clue: clue.clue,
            answer: clue.answer,
            reference: clue.reference,
            note: clue.note,
            used: false,
            dailyDouble: false
          };
        })
      };
    });
  }

  function placeDailyDoubles(board, round) {
    if (round === 1) {
      var c1 = randInt(6);
      var i1 = 1 + randInt(4);
      board[c1].clues[i1].dailyDouble = true;
      return [{ cat: c1, index: i1 }];
    }
    var first = randInt(6);
    var second = randInt(5);
    if (second >= first) second += 1;
    var a = { cat: first, index: 1 + randInt(4) };
    var b = { cat: second, index: 1 + randInt(4) };
    board[a.cat].clues[a.index].dailyDouble = true;
    board[b.cat].clues[b.index].dailyDouble = true;
    return [a, b];
  }

  function makePlayers(mode, names) {
    return names.map(function (name, i) {
      return {
        id: "p" + i,
        name: name,
        score: 0,
        correct: 0,
        wrong: 0,
        skipped: 0
      };
    });
  }

  function startGame(mode, names) {
    var board1 = buildBoard(1);
    var board2 = buildBoard(2);
    state = {
      schemaVersion: SCHEMA_VERSION,
      started: true,
      finished: false,
      mode: mode,
      players: makePlayers(mode, names),
      picker: 0,
      round: 1,
      boards: { 1: board1, 2: board2 },
      dailyDoubles: {
        1: placeDailyDoubles(board1, 1),
        2: placeDailyDoubles(board2, 2)
      },
      remaining: { 1: 30, 2: 30 },
      activeClue: null,
      ddWager: 0,
      final: {
        wagers: {},
        eligible: [],
        results: {},
        practice: false
      },
      phase: "board"
    };
    ui.overlay = "roundIntro";
    ui.screen = "game";
    ui.practiceFinal = false;
    persist();
    playSound("fanfare");
    render();
  }

  function currentBoard() {
    return state.boards[state.round] || state.boards[2];
  }

  function roundTop() {
    return state.round === 1 ? 1000 : 2000;
  }

  function maxDailyWager(player) {
    return Math.max(player.score, roundTop());
  }

  function findClue(id) {
    var board = currentBoard();
    for (var c = 0; c < board.length; c++) {
      for (var i = 0; i < board[c].clues.length; i++) {
        if (board[c].clues[i].id === id) {
          return { cat: c, index: i, clue: board[c].clues[i], category: board[c].name };
        }
      }
    }
    return null;
  }

  function markUsed(id) {
    var found = findClue(id);
    if (!found || found.clue.used) return;
    found.clue.used = true;
    state.remaining[state.round] -= 1;
  }

  function applyScore(playerIndex, delta, result) {
    var player = state.players[playerIndex];
    player.score += delta;
    if (result === "correct") player.correct += 1;
    if (result === "wrong") player.wrong += 1;
    if (result === "skip") player.skipped += 1;
  }

  function afterClueClosed() {
    state.activeClue = null;
    state.ddWager = 0;
    ui.overlay = null;
    persist();
    if (state.remaining[state.round] <= 0) {
      if (state.round === 1) {
        advanceToRound2();
        return;
      }
      beginFinal();
      return;
    }
    render();
  }

  function advanceToRound2() {
    state.round = 2;
    state.phase = "board";
    ui.overlay = "roundIntro";
    persist();
    playSound("fanfare");
    render();
  }

  function beginFinal() {
    state.round = "final";
    state.phase = "finalCategory";
    var eligible = [];
    state.players.forEach(function (p, i) {
      if (p.score > 0) eligible.push(i);
    });
    state.final.eligible = eligible;
    state.final.wagers = {};
    state.final.results = {};
    state.final.practice = eligible.length === 0;
    ui.practiceFinal = state.final.practice;
    ui.finalWagers = {};
    ui.overlay = "finalCategory";
    persist();
    playSound("fanfare");
    render();
  }

  function openClue(id) {
    var found = findClue(id);
    if (!found || found.clue.used) return;
    state.activeClue = {
      id: id,
      cat: found.cat,
      index: found.index,
      revealed: false,
      isDaily: !!found.clue.dailyDouble,
      locked: {}
    };
    playSound("click");
    if (found.clue.dailyDouble) {
      ui.overlay = "dailyBanner";
      ui.pendingWager = "";
      playSound("daily");
    } else {
      ui.overlay = "clue";
    }
    persist();
    render();
  }

  function confirmDailyWager() {
    var player = state.players[state.mode === "solo" ? 0 : state.picker];
    var max = maxDailyWager(player);
    var amount = parseInt(ui.pendingWager, 10);
    if (!amount || amount < 5 || amount > max) {
      window.alert("Enter a Daily Double wager from $5 to " + money(max) + ".");
      return;
    }
    state.ddWager = amount;
    ui.overlay = "clue";
    persist();
    render();
  }

  function revealAnswer() {
    if (!state.activeClue) return;
    state.activeClue.revealed = true;
    persist();
    render();
  }

  function clueValue() {
    if (!state.activeClue) return 0;
    if (state.activeClue.isDaily) return state.ddWager;
    var found = findClue(state.activeClue.id);
    return found ? found.clue.value : 0;
  }

  function finishSolo(result) {
    var value = clueValue();
    if (result === "correct") {
      applyScore(0, value, "correct");
      playSound("correct");
    } else if (result === "wrong") {
      applyScore(0, -value, "wrong");
      playSound("wrong");
    } else {
      applyScore(0, 0, "skip");
    }
    markUsed(state.activeClue.id);
    afterClueClosed();
  }

  function groupAnswer(playerIndex, correct) {
    if (!state.activeClue || state.activeClue.locked[playerIndex]) return;
    var value = clueValue();
    if (correct) {
      applyScore(playerIndex, value, "correct");
      playSound("correct");
      state.picker = playerIndex;
      markUsed(state.activeClue.id);
      afterClueClosed();
      return;
    }
    applyScore(playerIndex, -value, "wrong");
    playSound("wrong");
    state.activeClue.locked[playerIndex] = true;
    persist();
    if (state.activeClue.isDaily) {
      markUsed(state.activeClue.id);
      afterClueClosed();
      return;
    }
    render();
  }

  function noOneGotIt() {
    if (!state.activeClue) return;
    markUsed(state.activeClue.id);
    afterClueClosed();
  }

  function stopTimer() {
    ui.timerRunning = false;
    if (timerHandle) {
      clearInterval(timerHandle);
      timerHandle = null;
    }
  }

  function startTimer() {
    if (ui.timerRunning) return;
    if (ui.timerLeft <= 0) ui.timerLeft = 30;
    ui.timerRunning = true;
    playSound("tick");
    timerHandle = setInterval(function () {
      ui.timerLeft -= 1;
      if (ui.timerLeft <= 0) {
        ui.timerLeft = 0;
        stopTimer();
        playSound("chime");
      } else {
        playSound("tick");
      }
      renderTimerOnly();
    }, 1000);
    render();
  }

  function pauseTimer() {
    stopTimer();
    render();
  }

  function resetTimer() {
    stopTimer();
    ui.timerLeft = 30;
    render();
  }

  function renderTimerOnly() {
    var node = document.getElementById("timer-readout");
    if (node) node.textContent = String(ui.timerLeft);
  }

  function submitFinalWagers() {
    var ok = true;
    state.final.eligible.forEach(function (idx) {
      var player = state.players[idx];
      var raw = ui.finalWagers[idx];
      var amount = parseInt(raw, 10);
      if (raw === "" || raw === undefined || isNaN(amount) || amount < 0 || amount > player.score) {
        ok = false;
      } else {
        state.final.wagers[idx] = amount;
      }
    });
    if (!ok) {
      window.alert("Each eligible player must wager from $0 up to their current score.");
      return;
    }
    state.phase = "finalClue";
    ui.overlay = "finalClue";
    ui.timerLeft = 30;
    stopTimer();
    persist();
    render();
  }

  function scoreFinal(playerIndex, correct) {
    var wager = state.final.practice ? 0 : (state.final.wagers[playerIndex] || 0);
    if (correct) {
      applyScore(playerIndex, wager, "correct");
      playSound("correct");
    } else {
      applyScore(playerIndex, -wager, "wrong");
      playSound("wrong");
    }
    state.final.results[playerIndex] = correct ? "correct" : "wrong";
    persist();
    var pending = false;
    if (state.final.practice) {
      pending = state.final.results[0] === undefined;
    } else {
      state.final.eligible.forEach(function (idx) {
        if (!state.final.results[idx]) pending = true;
      });
    }
    if (!pending) {
      showWinner();
      return;
    }
    render();
  }

  function showWinner() {
    stopTimer();
    state.finished = true;
    state.phase = "winner";
    ui.overlay = null;
    ui.screen = "winner";
    persist();
    playSound("fanfare");
    render();
  }

  function resumeGame() {
    var saved = loadSave();
    if (!saved) return;
    state = saved;
    ui.screen = state.finished ? "winner" : "game";
    ui.overlay = null;
    if (state.phase === "finalCategory") ui.overlay = "finalCategory";
    if (state.phase === "finalWager") ui.overlay = "finalWager";
    if (state.phase === "finalClue") ui.overlay = "finalClue";
    if (state.phase === "finalAnswer") ui.overlay = "finalAnswer";
    if (state.activeClue) {
      ui.overlay = state.activeClue.revealed ? "clue" : (state.activeClue.isDaily && !state.ddWager ? "dailyWager" : "clue");
    }
    ui.practiceFinal = !!(state.final && state.final.practice);
    render();
  }

  function requestNewGame() {
    if (state && state.started && !state.finished) {
      if (!window.confirm("Start a new game? Current progress will be cleared.")) return;
    }
    stopTimer();
    clearSave();
    state = null;
    ui.screen = "setup";
    ui.overlay = null;
    render();
  }

  function playAgain() {
    stopTimer();
    clearSave();
    state = null;
    ui.screen = "setup";
    ui.overlay = null;
    render();
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderTopbar(showHost) {
    var soundOn = soundEnabled();
    return (
      '<header class="topbar">' +
        '<div class="brand">' +
          '<div class="brand-kicker">Scripture Quiz</div>' +
          '<h1 class="brand-title">Bible Jeopardy</h1>' +
        "</div>" +
        '<div class="top-actions">' +
          '<button class="icon-btn" data-action="toggle-sound" aria-pressed="' + soundOn + '">' +
            (soundOn ? "Sound On" : "Sound Off") +
          "</button>" +
          (showHost ? '<button class="icon-btn" data-action="open-host">Menu</button>' : "") +
        "</div>" +
      "</header>"
    );
  }

  function renderSetup() {
    var resume = hasResume();
    var html = renderTopbar(false);
    html += '<section class="setup">';
    html += '<div class="hero-card"><h2>Bible Jeopardy</h2><p>Two rounds of Scripture clues, hidden Daily Doubles, and Final Jeopardy. Play solo on a phone, or host a family game for two to six players.</p></div>';
    if (resume) {
      html += '<div class="resume-row">';
      html += '<button class="btn btn-gold btn-block" data-action="resume">Resume Game</button>';
      html += '<button class="btn btn-block" data-action="new-from-setup">New Game</button>';
      html += "</div>";
    }
    html += '<div class="mode-grid">';
    html += '<article class="panel"><h3>Solo Mode</h3><p>One player, fast start, phone friendly. Score the clue with Got It, Missed, or Skip.</p>';
    html += '<div class="field"><label for="solo-name">Your name</label><input id="solo-name" maxlength="24" value="' + escapeHtml(ui.soloName) + '"></div>';
    html += '<button class="btn btn-gold btn-block" data-action="start-solo">Start Solo Game</button></article>';
    html += '<article class="panel"><h3>Group / Family Host Mode</h3><p>Two to six players or teams. The host reveals answers and scores Correct or Wrong for each player.</p>';
    html += '<div class="field"><label for="group-count">Players or teams</label><select id="group-count">';
    for (var n = 2; n <= 6; n++) {
      html += '<option value="' + n + '"' + (ui.groupCount === n ? " selected" : "") + ">" + n + "</option>";
    }
    html += "</select></div><div class=\"player-fields\">";
    for (var i = 0; i < ui.groupCount; i++) {
      html += '<div class="field"><label for="pname-' + i + '">Name ' + (i + 1) + '</label><input id="pname-' + i + '" maxlength="24" value="' + escapeHtml(ui.groupNames[i]) + '"></div>';
    }
    html += '</div><button class="btn btn-gold btn-block" data-action="start-group">Start Group Game</button></article>';
    html += "</div></section>";
    return html;
  }

  function renderScoreboard() {
    var html = '<div class="scoreboard">';
    state.players.forEach(function (p, i) {
      var active = state.mode === "group" && i === state.picker ? " active" : "";
      var neg = p.score < 0 ? " neg" : "";
      html += '<div class="score-chip' + active + '"><div class="score-name">' + escapeHtml(p.name) +
        (state.mode === "group" && i === state.picker ? " picks" : "") +
        '</div><div class="score-value' + neg + '">' + money(p.score) + "</div></div>";
    });
    html += "</div>";
    return html;
  }

  function renderFinalHold() {
    var html = renderTopbar(true);
    html += renderScoreboard();
    html += '<p class="round-label">Final Jeopardy</p>';
    html += '<section class="hero-card"><h2>Final Jeopardy</h2><p>The category, wagers, clue, and scoring appear in the studio window.</p></section>';
    return html;
  }

  function renderBoard() {
    var html = renderTopbar(true);
    html += renderScoreboard();
    html += '<p class="round-label">' + (state.round === 1 ? "Jeopardy Round" : "Double Jeopardy") + "</p>";
    html += '<div class="board-wrap"><div class="board" role="grid" aria-label="Clue board">';
    var board = currentBoard();
    board.forEach(function (cat) {
      html += '<div class="cat" role="columnheader">' + escapeHtml(cat.name) + "</div>";
    });
    for (var row = 0; row < 5; row++) {
      board.forEach(function (cat) {
        var clue = cat.clues[row];
        if (clue.used) {
          html += '<button class="cell used" disabled aria-label="Cleared clue"></button>';
        } else {
          html += '<button class="cell" data-action="open-clue" data-id="' + clue.id + '" aria-label="' +
            escapeHtml(cat.name) + " for " + money(clue.value) + '">' + money(clue.value) + "</button>";
        }
      });
    }
    html += "</div></div>";
    return html;
  }

  function renderHostMenu() {
    var html = '<div class="overlay" data-overlay="host"><div class="modal-card"><p class="modal-kicker">Host Menu</p>';
    html += '<div class="host-menu">';
    html += '<p class="help-text">Use this menu to toggle sound, start a new game, or move ahead if the room wants to skip remaining clues.</p>';
    if (state.round === 1) {
      html += '<button class="btn btn-block" data-action="advance-round">Advance to Double Jeopardy</button>';
    } else if (state.round === 2) {
      html += '<button class="btn btn-block" data-action="advance-final">Advance to Final Jeopardy</button>';
    }
    html += '<button class="btn btn-block" data-action="toggle-sound">' + (soundEnabled() ? "Turn Sound Off" : "Turn Sound On") + "</button>";
    html += '<button class="btn btn-danger btn-block" data-action="new-game">New Game</button>';
    html += '<button class="btn btn-gold btn-block" data-action="close-overlay">Back to Game</button>';
    html += "</div></div></div>";
    return html;
  }

  function renderRoundIntro() {
    var title = state.round === 1 ? "Jeopardy" : "Double Jeopardy";
    var html = '<div class="overlay"><div class="modal-card dd-banner"><p class="modal-kicker">Round ' + state.round + "</p>";
    html += "<h2>" + title + "</h2>";
    html += '<p class="help-text">' + (state.round === 1
      ? "Thirty clues. One Daily Double is hidden on a $400 to $1,000 clue."
      : "Thirty new clues. Two Daily Doubles are hidden in different categories on $800 to $2,000 clues.") + "</p>";
    html += '<div class="modal-actions"><button class="btn btn-gold" data-action="close-intro">Show the Board</button></div>';
    html += "</div></div>";
    return html;
  }

  function renderDailyBanner() {
    return '<div class="overlay"><div class="modal-card dd-banner"><p class="modal-kicker">You found it</p><h2>Daily Double</h2>' +
      '<div class="modal-actions"><button class="btn btn-gold" data-action="to-dd-wager">Enter Wager</button></div></div></div>';
  }

  function renderDailyWager() {
    var player = state.players[state.mode === "solo" ? 0 : state.picker];
    var max = maxDailyWager(player);
    var html = '<div class="overlay"><div class="modal-card"><p class="modal-kicker">Daily Double Wager</p>';
    html += "<p class=\"clue-text\">" + escapeHtml(player.name) + ", wager from $5 to " + money(max) + ".</p>";
    html += '<p class="help-text">The maximum is your current score or the top clue value this round, whichever is greater. Top value is ' + money(roundTop()) + ".</p>";
    html += '<div class="field"><label for="dd-wager">Wager amount</label><input class="wager-input" id="dd-wager" inputmode="numeric" value="' + escapeHtml(ui.pendingWager) + '"></div>';
    html += '<div class="modal-actions"><button class="btn btn-gold" data-action="confirm-dd">Lock Wager</button></div>';
    html += "</div></div>";
    return html;
  }

  function renderClueModal() {
    var found = findClue(state.activeClue.id);
    var clue = found.clue;
    var valueLabel = state.activeClue.isDaily ? "Daily Double " + money(state.ddWager) : money(clue.value);
    var html = '<div class="overlay"><div class="modal-card">';
    html += '<p class="modal-kicker">' + escapeHtml(found.category) + "</p>";
    html += '<p class="modal-value">' + valueLabel + "</p>";
    html += '<p class="clue-text">' + escapeHtml(clue.clue) + "</p>";
    if (!state.activeClue.revealed) {
      html += '<div class="modal-actions"><button class="btn btn-gold" data-action="show-answer">Show Answer</button></div>';
    } else {
      html += '<p class="answer-text">' + escapeHtml(clue.answer) + "</p>";
      html += '<p class="ref-line">' + escapeHtml(clue.reference) + "</p>";
      html += '<p class="note-line">' + escapeHtml(clue.note) + "</p>";
      html += renderScoringControls();
    }
    html += "</div></div>";
    return html;
  }

  function renderScoringControls() {
    var value = clueValue();
    var html = '<div class="score-grid">';
    if (state.mode === "solo") {
      html += '<div class="modal-actions">';
      html += '<button class="btn btn-ok" data-action="solo-correct">Got It (+' + money(value) + ")</button>";
      html += '<button class="btn btn-danger" data-action="solo-wrong">Missed (-' + money(value) + ")</button>";
      html += '<button class="btn" data-action="solo-skip">Skip ($0)</button>';
      html += "</div>";
    } else if (state.activeClue.isDaily) {
      var picker = state.players[state.picker];
      html += '<p class="help-text">Daily Double: only ' + escapeHtml(picker.name) + " may answer.</p>";
      html += '<div class="modal-actions">';
      html += '<button class="btn btn-ok" data-action="group-correct" data-player="' + state.picker + '">Correct (+' + money(value) + ")</button>";
      html += '<button class="btn btn-danger" data-action="group-wrong" data-player="' + state.picker + '">Wrong (-' + money(value) + ")</button>";
      html += "</div>";
    } else {
      state.players.forEach(function (p, i) {
        var locked = !!state.activeClue.locked[i];
        html += '<div class="player-score-row' + (locked ? " locked" : "") + '">';
        html += '<div class="player-score-name">' + escapeHtml(p.name) + " " + money(p.score) + "</div>";
        html += '<button class="btn btn-ok" data-action="group-correct" data-player="' + i + '"' + (locked ? " disabled" : "") + ">Correct (+" + money(value) + ")</button>";
        html += '<button class="btn btn-danger" data-action="group-wrong" data-player="' + i + '"' + (locked ? " disabled" : "") + ">Wrong (-" + money(value) + ")</button>";
        html += "</div>";
      });
      html += '<div class="modal-actions"><button class="btn" data-action="no-one">No One Got It / Back to Board</button></div>';
    }
    html += "</div>";
    return html;
  }

  function renderFinalCategory() {
    var html = '<div class="overlay"><div class="modal-card dd-banner"><p class="modal-kicker">Final Jeopardy</p>';
    html += "<h2>" + escapeHtml(QUESTIONS.final.category) + "</h2>";
    html += '<p class="help-text">The category is on the board. Eligible players will wager next.</p>';
    html += '<div class="modal-actions"><button class="btn btn-gold" data-action="to-final-wager">Continue to Wagers</button></div>';
    html += "</div></div>";
    return html;
  }

  function renderFinalWager() {
    var html = '<div class="overlay"><div class="modal-card"><p class="modal-kicker">Final Jeopardy Wagers</p>';
    html += "<p class=\"clue-text\">" + escapeHtml(QUESTIONS.final.category) + "</p>";
    if (state.final.practice) {
      html += '<p class="help-text">No player has a score above $0, so Final Jeopardy is practice play. You can still read the clue and see the answer.</p>';
      html += '<div class="modal-actions"><button class="btn btn-gold" data-action="start-practice-final">Play Practice Final</button>';
      html += '<button class="btn" data-action="skip-to-winner">Skip to Scoreboard</button></div>';
    } else {
      html += '<div class="wager-list">';
      state.players.forEach(function (p, i) {
        if (p.score > 0) {
          html += '<div class="wager-row"><label for="fw-' + i + '">' + escapeHtml(p.name) + " may wager up to " + money(p.score) + "</label>";
          html += '<input class="wager-input" id="fw-' + i + '" data-final-wager="' + i + '" inputmode="numeric" value="' +
            escapeHtml(ui.finalWagers[i] == null ? "" : String(ui.finalWagers[i])) + '"></div>';
        } else {
          html += '<div class="wager-row"><strong>' + escapeHtml(p.name) + "</strong><span class=\"ineligible\">Ineligible: score is " + money(p.score) + ". Final Jeopardy requires a score above $0.</span></div>";
        }
      });
      html += "</div>";
      html += '<div class="modal-actions"><button class="btn btn-gold" data-action="lock-final-wagers">Lock Wagers and Reveal Clue</button></div>';
    }
    html += "</div></div>";
    return html;
  }

  function renderFinalClue() {
    var html = '<div class="overlay"><div class="modal-card"><p class="modal-kicker">Final Jeopardy</p>';
    html += "<p class=\"modal-value\">" + escapeHtml(QUESTIONS.final.category) + "</p>";
    html += '<p class="clue-text">' + escapeHtml(QUESTIONS.final.clue) + "</p>";
    html += '<div class="timer-box"><div class="timer-readout" id="timer-readout">' + ui.timerLeft + "</div>";
    html += '<p class="help-text">Optional 30-second countdown.</p>';
    html += '<div class="timer-actions">';
    html += '<button class="btn" data-action="timer-start">Start</button>';
    html += '<button class="btn" data-action="timer-pause">Pause</button>';
    html += '<button class="btn" data-action="timer-reset">Reset</button>';
    html += "</div></div>";
    html += '<div class="modal-actions"><button class="btn btn-gold" data-action="show-final-answer">Show Answer</button></div>';
    html += "</div></div>";
    return html;
  }

  function renderFinalAnswer() {
    var html = '<div class="overlay"><div class="modal-card"><p class="modal-kicker">Final Jeopardy Answer</p>';
    html += '<p class="answer-text">' + escapeHtml(QUESTIONS.final.answer) + "</p>";
    html += '<p class="ref-line">' + escapeHtml(QUESTIONS.final.reference) + "</p>";
    html += '<p class="note-line">' + escapeHtml(QUESTIONS.final.note) + "</p>";
    html += '<div class="score-grid">';
    if (state.final.practice) {
      html += '<p class="help-text">Practice play: mark the answer for your own record. Scores stay as they are.</p>';
      html += '<div class="modal-actions">';
      html += '<button class="btn btn-ok" data-action="final-correct" data-player="0">Right</button>';
      html += '<button class="btn btn-danger" data-action="final-wrong" data-player="0">Wrong</button>';
      html += "</div>";
    } else {
      state.final.eligible.forEach(function (idx) {
        var p = state.players[idx];
        var done = state.final.results[idx];
        html += '<div class="player-score-row' + (done ? " locked" : "") + '">';
        html += '<div class="player-score-name">' + escapeHtml(p.name) + " wagered " + money(state.final.wagers[idx] || 0) +
          (done ? " (" + done + ")" : "") + "</div>";
        html += '<button class="btn btn-ok" data-action="final-correct" data-player="' + idx + '"' + (done ? " disabled" : "") + ">Right</button>";
        html += '<button class="btn btn-danger" data-action="final-wrong" data-player="' + idx + '"' + (done ? " disabled" : "") + ">Wrong</button>";
        html += "</div>";
      });
    }
    html += "</div></div></div>";
    return html;
  }

  function accuracy(player) {
    var attempts = player.correct + player.wrong;
    if (!attempts) return "No scored clues";
    return Math.round((player.correct / attempts) * 100) + "% (" + player.correct + " right, " + player.wrong + " wrong)";
  }

  function renderWinner() {
    var ranked = state.players.slice().sort(function (a, b) { return b.score - a.score; });
    var top = ranked[0].score;
    var winners = ranked.filter(function (p) { return p.score === top; }).map(function (p) { return p.name; });
    var html = renderTopbar(false);
    html += '<section class="winner-card"><p class="modal-kicker">Final Scoreboard</p>';
    html += "<h2>" + (winners.length > 1 ? "Shared Win" : "Winner") + "</h2>";
    html += "<p>" + escapeHtml(winners.join(" and ")) + " finishes with " + money(top) + ".</p>";
    html += '<div class="winner-list">';
    ranked.forEach(function (p) {
      html += '<div class="winner-row"><div><div class="score-name">' + escapeHtml(p.name) +
        '</div><div class="help-text">' + escapeHtml(accuracy(p)) +
        '</div></div><div class="score-value">' + money(p.score) + "</div></div>";
    });
    html += "</div>";
    html += '<button class="btn btn-gold" data-action="play-again">Play Again</button></section>';
    return html;
  }

  function render() {
    var app = document.getElementById("app");
    var html = "";
    if (ui.screen === "setup" || !state) {
      html = renderSetup();
    } else if (ui.screen === "winner") {
      html = renderWinner();
    } else {
      html = state.round === "final" ? renderFinalHold() : renderBoard();
      if (ui.overlay === "roundIntro") html += renderRoundIntro();
      if (ui.overlay === "dailyBanner") html += renderDailyBanner();
      if (ui.overlay === "dailyWager") html += renderDailyWager();
      if (ui.overlay === "clue") html += renderClueModal();
      if (ui.overlay === "host") html += renderHostMenu();
      if (ui.overlay === "finalCategory") html += renderFinalCategory();
      if (ui.overlay === "finalWager") html += renderFinalWager();
      if (ui.overlay === "finalClue") html += renderFinalClue();
      if (ui.overlay === "finalAnswer") html += renderFinalAnswer();
    }
    app.innerHTML = html;
    bindInputs();
  }

  function bindInputs() {
    var solo = document.getElementById("solo-name");
    if (solo) {
      solo.addEventListener("input", function () {
        ui.soloName = solo.value;
      });
    }
    var count = document.getElementById("group-count");
    if (count) {
      count.addEventListener("change", function () {
        ui.groupCount = parseInt(count.value, 10);
        render();
      });
    }
    for (var i = 0; i < 6; i++) {
      (function (idx) {
        var input = document.getElementById("pname-" + idx);
        if (input) {
          input.addEventListener("input", function () {
            ui.groupNames[idx] = input.value;
          });
        }
      })(i);
    }
    var dd = document.getElementById("dd-wager");
    if (dd) {
      dd.addEventListener("input", function () {
        ui.pendingWager = dd.value;
      });
    }
    var fw = document.querySelectorAll("[data-final-wager]");
    fw.forEach(function (input) {
      input.addEventListener("input", function () {
        ui.finalWagers[input.getAttribute("data-final-wager")] = input.value;
      });
    });
  }

  function readSetupNames() {
    var names = [];
    for (var i = 0; i < ui.groupCount; i++) {
      var input = document.getElementById("pname-" + i);
      var value = input ? input.value.trim() : ui.groupNames[i];
      names.push(value || ("Team " + (i + 1)));
    }
    return names;
  }

  document.getElementById("app").addEventListener("click", function (event) {
    var btn = event.target.closest("[data-action]");
    if (!btn) return;
    var action = btn.getAttribute("data-action");
    if (action === "toggle-sound") {
      setSoundEnabled(!soundEnabled());
      if (soundEnabled()) playSound("click");
      render();
      return;
    }
    if (action === "start-solo") {
      var soloInput = document.getElementById("solo-name");
      var soloName = soloInput && soloInput.value.trim() ? soloInput.value.trim() : "Player";
      startGame("solo", [soloName]);
      return;
    }
    if (action === "start-group") {
      startGame("group", readSetupNames());
      return;
    }
    if (action === "resume") {
      resumeGame();
      return;
    }
    if (action === "new-from-setup") {
      if (!window.confirm("Start a new game? The saved game will be cleared.")) return;
      clearSave();
      render();
      return;
    }
    if (action === "open-host") {
      ui.overlay = "host";
      render();
      return;
    }
    if (action === "close-overlay" || action === "close-intro") {
      ui.overlay = null;
      render();
      return;
    }
    if (action === "new-game") {
      requestNewGame();
      return;
    }
    if (action === "advance-round") {
      if (!window.confirm("Advance to Double Jeopardy now? Remaining Round 1 clues will be left unused.")) return;
      advanceToRound2();
      return;
    }
    if (action === "advance-final") {
      if (!window.confirm("Advance to Final Jeopardy now? Remaining Round 2 clues will be left unused.")) return;
      beginFinal();
      return;
    }
    if (action === "open-clue") {
      openClue(btn.getAttribute("data-id"));
      return;
    }
    if (action === "to-dd-wager") {
      ui.overlay = "dailyWager";
      render();
      return;
    }
    if (action === "confirm-dd") {
      confirmDailyWager();
      return;
    }
    if (action === "show-answer") {
      revealAnswer();
      return;
    }
    if (action === "solo-correct") {
      finishSolo("correct");
      return;
    }
    if (action === "solo-wrong") {
      finishSolo("wrong");
      return;
    }
    if (action === "solo-skip") {
      finishSolo("skip");
      return;
    }
    if (action === "group-correct") {
      groupAnswer(parseInt(btn.getAttribute("data-player"), 10), true);
      return;
    }
    if (action === "group-wrong") {
      groupAnswer(parseInt(btn.getAttribute("data-player"), 10), false);
      return;
    }
    if (action === "no-one") {
      noOneGotIt();
      return;
    }
    if (action === "to-final-wager") {
      state.phase = "finalWager";
      ui.overlay = "finalWager";
      persist();
      render();
      return;
    }
    if (action === "lock-final-wagers") {
      submitFinalWagers();
      return;
    }
    if (action === "start-practice-final") {
      state.phase = "finalClue";
      ui.overlay = "finalClue";
      persist();
      render();
      return;
    }
    if (action === "skip-to-winner") {
      showWinner();
      return;
    }
    if (action === "timer-start") {
      startTimer();
      return;
    }
    if (action === "timer-pause") {
      pauseTimer();
      return;
    }
    if (action === "timer-reset") {
      resetTimer();
      return;
    }
    if (action === "show-final-answer") {
      stopTimer();
      state.phase = "finalAnswer";
      ui.overlay = "finalAnswer";
      persist();
      render();
      return;
    }
    if (action === "final-correct") {
      if (state.final.practice) {
        state.players[0].correct += 1;
        showWinner();
        return;
      }
      scoreFinal(parseInt(btn.getAttribute("data-player"), 10), true);
      return;
    }
    if (action === "final-wrong") {
      if (state.final.practice) {
        state.players[0].wrong += 1;
        showWinner();
        return;
      }
      scoreFinal(parseInt(btn.getAttribute("data-player"), 10), false);
      return;
    }
    if (action === "play-again") {
      playAgain();
    }
  });

  render();
})();
