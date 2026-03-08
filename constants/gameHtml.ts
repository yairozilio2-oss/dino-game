export const GAME_HTML = `
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0, user-scalable=no, maximum-scale=1.0">
<title>Pixel Runner</title>
<style>
  * { margin: 0; padding: 0; box-sizing: border-box; -webkit-tap-highlight-color: transparent; }
  body {
    background: #0d0d12;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif;
    color: #e0e0e0;
    overflow: hidden;
    height: 100vh;
    width: 100vw;
    touch-action: manipulation;
  }
  #settingsScreen {
    display: flex;
    flex-direction: column;
    height: 100vh;
    padding: 16px 20px;
    overflow-y: scroll;
    -webkit-overflow-scrolling: touch;
    background: linear-gradient(170deg, #0d0d12 0%, #111128 50%, #0d0d12 100%);
  }
  .logo-area {
    text-align: center;
    padding: 20px 0 10px;
  }
  .logo-area h1 {
    font-size: 28px;
    font-weight: 800;
    background: linear-gradient(135deg, #00ff88, #00ccff);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    letter-spacing: -0.5px;
  }
  .logo-area p {
    font-size: 13px;
    color: #5a5a7a;
    margin-top: 4px;
  }
  .settings-section {
    margin-top: 16px;
  }
  .section-label {
    font-size: 11px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 1.2px;
    color: #00ff88;
    margin-bottom: 10px;
  }
  .card {
    background: rgba(255,255,255,0.04);
    border: 1px solid rgba(255,255,255,0.06);
    border-radius: 14px;
    padding: 14px;
    margin-bottom: 12px;
  }
  .skin-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 8px;
  }
  .skin-btn {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 4px;
    padding: 10px 4px;
    border-radius: 12px;
    border: 2px solid transparent;
    background: rgba(255,255,255,0.03);
    cursor: pointer;
    transition: all 0.2s;
    -webkit-appearance: none;
    color: #aaa;
    font-size: 11px;
  }
  .skin-btn span.emoji { font-size: 28px; }
  .skin-btn.active {
    border-color: #00ff88;
    background: rgba(0,255,136,0.08);
    color: #00ff88;
  }
  .theme-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 8px;
  }
  .theme-btn {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 12px;
    border-radius: 12px;
    border: 2px solid transparent;
    background: rgba(255,255,255,0.03);
    cursor: pointer;
    transition: all 0.2s;
    -webkit-appearance: none;
    color: #bbb;
    font-size: 13px;
    font-weight: 500;
  }
  .theme-btn .dot {
    width: 24px;
    height: 24px;
    border-radius: 8px;
    flex-shrink: 0;
  }
  .theme-btn.active {
    border-color: #00ff88;
    background: rgba(0,255,136,0.08);
    color: #00ff88;
  }
  .slider-row {
    margin-bottom: 14px;
  }
  .slider-row:last-child { margin-bottom: 0; }
  .slider-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 6px;
  }
  .slider-header label {
    font-size: 13px;
    font-weight: 500;
    color: #ccc;
  }
  .slider-header .val {
    font-size: 13px;
    font-weight: 700;
    color: #00ccff;
    min-width: 30px;
    text-align: right;
  }
  input[type=range] {
    -webkit-appearance: none;
    appearance: none;
    width: 100%;
    height: 6px;
    border-radius: 3px;
    background: rgba(255,255,255,0.1);
    outline: none;
  }
  input[type=range]::-webkit-slider-thumb {
    -webkit-appearance: none;
    appearance: none;
    width: 22px;
    height: 22px;
    border-radius: 50%;
    background: #00ff88;
    cursor: pointer;
    border: 3px solid #0d0d12;
    box-shadow: 0 0 8px rgba(0,255,136,0.4);
  }
  #startBtn {
    width: 100%;
    padding: 16px;
    border: none;
    border-radius: 14px;
    background: linear-gradient(135deg, #00ff88, #00ccaa);
    color: #0d0d12;
    font-size: 17px;
    font-weight: 800;
    cursor: pointer;
    margin-top: 16px;
    margin-bottom: 24px;
    letter-spacing: 0.5px;
    transition: transform 0.15s;
    -webkit-appearance: none;
  }
  #startBtn:active { transform: scale(0.97); }
  #gameScreen {
    display: none;
    position: fixed;
    top: 0; left: 0;
    width: 100vw;
    height: 100vh;
  }
  canvas {
    display: block;
    width: 100vw;
    height: 100vh;
  }
  #hud {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    padding: 12px 20px;
    display: flex;
    justify-content: space-between;
    pointer-events: none;
    padding-top: max(12px, env(safe-area-inset-top, 12px));
  }
  .hud-item {
    font-size: 12px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 1px;
  }
  .hud-item .num {
    font-size: 22px;
    display: block;
    margin-top: 2px;
    font-variant-numeric: tabular-nums;
  }
  #gameOverOverlay {
    display: none;
    position: absolute;
    top: 0; left: 0; right: 0; bottom: 0;
    background: rgba(0,0,0,0.75);
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 8px;
  }
  #gameOverOverlay h2 {
    font-size: 32px;
    font-weight: 800;
    color: #ff4466;
  }
  #gameOverOverlay .final-score {
    font-size: 48px;
    font-weight: 800;
    background: linear-gradient(135deg, #00ff88, #00ccff);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }
  #gameOverOverlay .hi-label {
    font-size: 13px;
    color: #888;
    margin-top: -4px;
  }
  .go-btn {
    padding: 14px 40px;
    border: none;
    border-radius: 12px;
    font-size: 15px;
    font-weight: 700;
    cursor: pointer;
    margin-top: 12px;
    -webkit-appearance: none;
    transition: transform 0.15s;
  }
  .go-btn:active { transform: scale(0.97); }
  #restartBtn {
    background: linear-gradient(135deg, #00ff88, #00ccaa);
    color: #0d0d12;
  }
  #menuBtn {
    background: rgba(255,255,255,0.1);
    color: #ccc;
    margin-top: 6px;
  }
  #fadeOverlay {
    position: fixed;
    top: 0; left: 0; width: 100vw; height: 100vh;
    background: #0d0d12;
    z-index: 9999;
    pointer-events: none;
    opacity: 0;
    transition: opacity 0.4s ease-in-out;
  }
</style>
</head>
<body>

<div id="fadeOverlay"></div>

<div id="settingsScreen">
  <div class="logo-area">
    <h1>PIXEL RUNNER</h1>
    <p>Customize & Play</p>
  </div>

  <div class="settings-section">
    <div class="section-label">Character</div>
    <div class="card">
      <div class="skin-grid" id="skinGrid"></div>
    </div>
  </div>

  <div class="settings-section">
    <div class="section-label">Theme</div>
    <div class="card">
      <div class="theme-grid" id="themeGrid"></div>
    </div>
  </div>

  <div class="settings-section">
    <div class="section-label">Tuning</div>
    <div class="card">
      <div class="slider-row">
        <div class="slider-header">
          <label>Initial Speed</label>
          <span class="val" id="speedVal">5</span>
        </div>
        <input type="range" id="speedSlider" min="1" max="10" value="5" step="1">
      </div>
      <div class="slider-row">
        <div class="slider-header">
          <label>Difficulty Scaling</label>
          <span class="val" id="accelVal">5</span>
        </div>
        <input type="range" id="accelSlider" min="0" max="10" value="5" step="1">
      </div>
      <div class="slider-row">
        <div class="slider-header">
          <label>Spawn Density</label>
          <span class="val" id="densityVal">5</span>
        </div>
        <input type="range" id="densitySlider" min="1" max="10" value="5" step="1">
      </div>
    </div>
  </div>

  <button id="startBtn">START GAME</button>
</div>

<div id="gameScreen">
  <canvas id="gameCanvas"></canvas>
  <div id="hud">
    <div class="hud-item" id="hudScore" style="color:#fff">SCORE<span class="num" id="scoreNum">0</span></div>
    <div class="hud-item" id="hudHi" style="color:#00ff88">BEST<span class="num" id="hiNum">0</span></div>
  </div>
  <div id="gameOverOverlay">
    <h2>GAME OVER</h2>
    <div class="final-score" id="finalScore">0</div>
    <div class="hi-label" id="hiLabel"></div>
    <button class="go-btn" id="restartBtn">PLAY AGAIN</button>
    <button class="go-btn" id="menuBtn">SETTINGS</button>
  </div>
</div>

<script>
(function() {
  var SKINS = [
    { id: 'trex', emoji: '🦖', name: 'T-Rex' },
    { id: 'cat', emoji: '🐱', name: 'Cat' },
    { id: 'robot', emoji: '🤖', name: 'Robot' },
    { id: 'ninja', emoji: '🥷', name: 'Ninja' }
  ];

  var THEMES = [
    {
      id: 'desert', name: 'Desert', dot: '#e8c170',
      sky: ['#f7d794','#e8c170'], ground: '#c4a35a',
      groundLine: '#b8953f', obstColor: '#6b8e23',
      obstAccent: '#556b2f', particleColor: '#c4a35a',
      hudColor: '#4a3728', scoreColor: '#6b8e23'
    },
    {
      id: 'night', name: 'Night City', dot: '#1a1a3e',
      sky: ['#0a0a1e','#1a1a3e'], ground: '#15152a',
      groundLine: '#252550', obstColor: '#ff2266',
      obstAccent: '#cc1155', particleColor: '#ff2266',
      hudColor: '#ffffff', scoreColor: '#00ccff'
    },
    {
      id: 'jungle', name: 'Jungle', dot: '#1a472a',
      sky: ['#2d5a27','#1a472a'], ground: '#3b2f20',
      groundLine: '#4a3d2b', obstColor: '#8b4513',
      obstAccent: '#654321', particleColor: '#228b22',
      hudColor: '#ffffff', scoreColor: '#90ee90'
    },
    {
      id: 'space', name: 'Space', dot: '#0a0a2e',
      sky: ['#000011','#0a0a2e'], ground: '#1a1a2a',
      groundLine: '#2a2a4a', obstColor: '#8800ff',
      obstAccent: '#6600cc', particleColor: '#00ccff',
      hudColor: '#ffffff', scoreColor: '#ff66aa'
    }
  ];

  var selectedSkin = 'trex';
  var selectedTheme = 'desert';

  var skinGrid = document.getElementById('skinGrid');
  SKINS.forEach(function(s) {
    var btn = document.createElement('button');
    btn.className = 'skin-btn' + (s.id === selectedSkin ? ' active' : '');
    btn.dataset.id = s.id;
    var emojiSpan = document.createElement('span');
    emojiSpan.className = 'emoji';
    emojiSpan.textContent = s.emoji;
    btn.appendChild(emojiSpan);
    btn.appendChild(document.createTextNode(s.name));
    btn.addEventListener('click', function() {
      selectedSkin = s.id;
      document.querySelectorAll('.skin-btn').forEach(function(b) { b.classList.remove('active'); });
      btn.classList.add('active');
    });
    skinGrid.appendChild(btn);
  });

  var themeGrid = document.getElementById('themeGrid');
  THEMES.forEach(function(t) {
    var btn = document.createElement('button');
    btn.className = 'theme-btn' + (t.id === selectedTheme ? ' active' : '');
    btn.dataset.id = t.id;
    var dot = document.createElement('div');
    dot.className = 'dot';
    dot.style.background = t.dot;
    btn.appendChild(dot);
    btn.appendChild(document.createTextNode(t.name));
    btn.addEventListener('click', function() {
      selectedTheme = t.id;
      document.querySelectorAll('.theme-btn').forEach(function(b) { b.classList.remove('active'); });
      btn.classList.add('active');
    });
    themeGrid.appendChild(btn);
  });

  var speedSlider = document.getElementById('speedSlider');
  var accelSlider = document.getElementById('accelSlider');
  var densitySlider = document.getElementById('densitySlider');
  var speedVal = document.getElementById('speedVal');
  var accelVal = document.getElementById('accelVal');
  var densityVal = document.getElementById('densityVal');
  speedSlider.addEventListener('input', function() {
    speedVal.textContent = this.value;
    DifficultyConfig.initialSpeed = parseInt(this.value);
  });
  accelSlider.addEventListener('input', function() {
    accelVal.textContent = this.value;
    DifficultyConfig.difficultyScaling = parseInt(this.value);
  });
  densitySlider.addEventListener('input', function() {
    densityVal.textContent = this.value;
    DifficultyConfig.spawnDensity = parseInt(this.value);
  });

  var canvas, ctx;
  var W, H;
  var groundY;
  var player, obstacles, particles, bgElements;
  var gameSpeed, score, hiScore, frameCount;
  var gameRunning, gameOver;
  var theme;
  var animId;
  var GRAVITY = 0.65;
  var JUMP_FORCE = -13;
  var lastObstacleX;
  var initialSpawnCount;
  var stars = [];
  var trail = [];
  var shakeTimer = 0;
  var items = [];
  var activePowerup = null;
  var powerupTimer = 0;
  var hasShield = false;
  var scorePopups = [];

  // =====================================================
  // AUDIO ENGINE (Web Audio API Synthesizer)
  // =====================================================
  var AudioEngine = (function() {
    var ctx = null;
    var masterGain = null;
    var bgmOsc = null;
    var bgmGain = null;
    var isMuted = false;
    var bgmNotes = [261.63, 293.66, 329.63, 349.23, 392.00, 440.00, 493.88, 523.25]; // C major scale lengths
    var bgmIndex = 0;
    var nextNoteTime = 0;
    var isBgmPlaying = false;

    function init() {
      if (ctx) return;
      try {
        var AudioContext = window.AudioContext || window.webkitAudioContext;
        ctx = new AudioContext();
        masterGain = ctx.createGain();
        masterGain.gain.value = 0.5; // Overall volume
        masterGain.connect(ctx.destination);
      } catch (e) {
        console.warn("Web Audio API not supported");
      }
    }

    function playTone(freq, type, duration, vol, slideFreq) {
      if (!ctx || isMuted) return;
      if (ctx.state === 'suspended') ctx.resume();

      var osc = ctx.createOscillator();
      var gain = ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      if (slideFreq) {
        osc.frequency.exponentialRampToValueAtTime(slideFreq, ctx.currentTime + duration);
      }

      gain.gain.setValueAtTime(vol, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + duration);

      osc.connect(gain);
      gain.connect(masterGain);

      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + duration);
    }

    function playNoise(duration, vol) {
      if (!ctx || isMuted) return;
      if (ctx.state === 'suspended') ctx.resume();

      var bufferSize = ctx.sampleRate * duration;
      var buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      var data = buffer.getChannelData(0);
      for (var i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }
      
      var noise = ctx.createBufferSource();
      noise.buffer = buffer;
      
      // Simple lowpass filter for explosions
      var filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 1000;

      var gain = ctx.createGain();
      gain.gain.setValueAtTime(vol, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + duration);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(masterGain);

      noise.start(ctx.currentTime);
    }

    function playJump() {
      playTone(300, 'square', 0.15, 0.2, 600);
    }

    function playLand(velocity) {
      var vol = Math.min(0.3, velocity * 0.02);
      playTone(150, 'triangle', 0.1, vol, 100);
    }

    function playCrash() {
      playNoise(0.5, 0.4);
      playTone(100, 'sawtooth', 0.3, 0.3, 50);
    }

    function playNearMiss() {
      playTone(800, 'sine', 0.1, 0.1, 400);
    }

    function updateBGM(speed) {
      if (!ctx || isMuted || !isBgmPlaying) return;
      
      // Schedule next note depending on speed
      var currentTime = ctx.currentTime;
      if (currentTime > nextNoteTime) {
        // As game objects move faster (higher speed limit), play notes faster
        // Base delay is 0.2s, min delay 0.08s
        var baseSpeed = DifficultyConfig.BASELINE_SPEED;
        var noteDuration = Math.max(0.08, 0.2 * (baseSpeed / speed));
        
        // Pick a semi-random note from our scale based on time and score to make it sound procedural yet structured
        bgmIndex = (bgmIndex + Math.floor(Math.random() * 3) + 1) % bgmNotes.length;
        var freq = bgmNotes[bgmIndex];
        
        // Play the note
        var osc = ctx.createOscillator();
        var gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq / 2, currentTime); // 1 octave down for bassy thrum
        
        gain.gain.setValueAtTime(0.1, currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, currentTime + noteDuration);
        
        osc.connect(gain);
        gain.connect(masterGain);
        
        osc.start(currentTime);
        osc.stop(currentTime + noteDuration);
        
        nextNoteTime = currentTime + noteDuration;
      }
    }

    function startBGM() {
      if (isBgmPlaying) return;
      isBgmPlaying = true;
      nextNoteTime = ctx ? ctx.currentTime + 0.1 : 0;
    }

    function stopBGM() {
      // isBgmPlaying = false; // Intentionally disabled to keep music playing always
    }

    return {
      init: init,
      playJump: playJump,
      playLand: playLand,
      playCrash: playCrash,
      playNearMiss: playNearMiss,
      startBGM: startBGM,
      stopBGM: stopBGM,
      updateBGM: updateBGM
    };
  })();

  // =====================================================
  // DIFFICULTY CONFIGURATION
  // =====================================================
  // Three independent parameters. Midpoint (5) = Chrome Dino baseline.
  //
  // initialSpeed      [1-10]  Starting horizontal velocity
  // spawnDensity      [1-10]  How close obstacles spawn
  // difficultyScaling [0-10]  Rate of speed increase (0 = constant)
  // =====================================================
  var DifficultyConfig = {
    // Chrome Dino baseline constants (when all sliders = 5)
    BASELINE_SPEED: 4.0,
    BASELINE_MAX_SPEED: 12.0,
    BASELINE_MIN_GAP: 220,
    BASELINE_MAX_GAP: 450,

    // Slider values (synced from UI)
    initialSpeed: 5,
    spawnDensity: 5,
    difficultyScaling: 5,

    // Starting speed: slider 1 → 1.6, slider 5 → 4.0, slider 10 → 7.0
    getStartSpeed: function() {
      return 1.0 + this.initialSpeed * 0.6;
    },

    // Max speed: constant 8.0 headroom above start (Chrome: 6→13)
    getMaxSpeed: function() {
      return this.getStartSpeed() + 8.0;
    },

    // Acceleration per frame: slider 0 → 0, slider 5 → 0.0005, slider 10 → 0.001
    getAccelRate: function() {
      return this.difficultyScaling * 0.0001;
    },

    // Compute next gap in pixels between obstacles.
    // Factors in density, current speed, and rest logic.
    getNextGap: function(currentSpeed) {
      var density = this.spawnDensity;

      // Density coefficient shifts the gap range
      // slider 1 → 1.52 (spacious), slider 5 → 1.0, slider 10 → 0.35 (tight)
      var densityCoeff = Math.max(0.35, 1.0 + (5 - density) * 0.13);

      var baseMin = this.BASELINE_MIN_GAP * densityCoeff;
      var baseMax = this.BASELINE_MAX_GAP * densityCoeff;

      // Speed-adaptive scaling: gaps widen as speed increases
      // so the game remains physically possible to jump
      var speedScale = Math.max(1.0, currentSpeed / this.BASELINE_SPEED);
      var minGap = baseMin * (0.6 + 0.4 * speedScale);
      var maxGap = baseMax * (0.5 + 0.5 * speedScale);

      // Absolute minimum: player needs ~25 frames of travel + 40px buffer
      var safeMin = currentSpeed * 25 + 40;
      if (minGap < safeMin) minGap = safeMin;
      if (maxGap < minGap + 60) maxGap = minGap + 60;

      // Randomize within range
      var gap = minGap + Math.random() * (maxGap - minGap);

      // REST LOGIC: occasional larger gap for breathing room
      // Higher density → slightly higher rest chance (12%-17%)
      var restChance = 0.12 + Math.max(0, density - 5) * 0.01;
      if (restChance < 0.05) restChance = 0.05;
      if (Math.random() < restChance) {
        gap = maxGap * (1.8 + Math.random() * 0.7);
      }

      return Math.round(gap);
    }
  };

  hiScore = parseInt(localStorage.getItem('pixelRunnerHi') || '0');

  function getTheme() {
    for (var i = 0; i < THEMES.length; i++) {
      if (THEMES[i].id === selectedTheme) return THEMES[i];
    }
    return THEMES[0];
  }
  function getSkin() {
    for (var i = 0; i < SKINS.length; i++) {
      if (SKINS[i].id === selectedSkin) return SKINS[i];
    }
    return SKINS[0];
  }

  function startGame() {
    document.getElementById('settingsScreen').style.display = 'none';
    document.getElementById('gameScreen').style.display = 'block';
    document.getElementById('gameOverOverlay').style.display = 'none';

    canvas = document.getElementById('gameCanvas');
    ctx = canvas.getContext('2d');

    var dpr = window.devicePixelRatio || 1;
    W = window.innerWidth;
    H = window.innerHeight;
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    canvas.style.width = W + 'px';
    canvas.style.height = H + 'px';
    ctx.scale(dpr, dpr);

    groundY = H - 80;
    theme = getTheme();
    DifficultyConfig.initialSpeed = parseInt(speedSlider.value);
    DifficultyConfig.difficultyScaling = parseInt(accelSlider.value);
    DifficultyConfig.spawnDensity = parseInt(densitySlider.value);

    var hudScore = document.getElementById('hudScore');
    var hudHi = document.getElementById('hudHi');
    hudScore.style.color = theme.hudColor;
    hudHi.style.color = theme.scoreColor;

    gameSpeed = DifficultyConfig.getStartSpeed();
    score = 0;
    frameCount = 0;
    gameRunning = true;
    gameOver = false;
    obstacles = [];
    particles = [];
    bgElements = [];
    trail = [];
    items = [];
    scorePopups = [];
    shakeTimer = 0;
    activePowerup = null;
    powerupTimer = 0;
    hasShield = false;
    lastObstacleX = W + 500;
    initialSpawnCount = 0;

    var playerSize = 40;
    player = {
      x: 60,
      y: groundY - playerSize,
      w: playerSize,
      h: playerSize,
      vy: 0,
      grounded: true,
      skin: getSkin()
    };

    if (selectedTheme === 'space') {
      stars = [];
      for (var i = 0; i < 80; i++) {
        stars.push({
          x: Math.random() * W,
          y: Math.random() * (groundY - 20),
          r: Math.random() * 1.5 + 0.5,
          a: Math.random() * 0.7 + 0.3
        });
      }
    }

    if (selectedTheme === 'night') {
      stars = [];
      for (var i = 0; i < 40; i++) {
        stars.push({
          x: Math.random() * W,
          y: Math.random() * (groundY - 40),
          r: Math.random() * 1 + 0.3,
          a: Math.random() * 0.5 + 0.2
        });
      }
    }

    for (var i = 0; i < 5; i++) {
      spawnBgElement(Math.random() * W);
    }

    document.getElementById('scoreNum').textContent = '0';
    document.getElementById('hiNum').textContent = hiScore;

    if (animId) cancelAnimationFrame(animId);

    // Initialize audio and start BGM when user interacts first
    AudioEngine.init();
    AudioEngine.startBGM();

    gameLoop();
  }

  function spawnBgElement(x) {
    var types = [];
    if (selectedTheme === 'desert') types = ['cactus_bg', 'cloud'];
    else if (selectedTheme === 'night') types = ['building', 'cloud'];
    else if (selectedTheme === 'jungle') types = ['tree_bg', 'bush'];
    else if (selectedTheme === 'space') types = ['planet', 'nebula'];
    var type = types[Math.floor(Math.random() * types.length)];
    var h = 30 + Math.random() * 60;
    bgElements.push({
      x: x,
      y: groundY - h - Math.random() * 40,
      w: 20 + Math.random() * 30,
      h: h,
      type: type,
      speed: 0.3 + Math.random() * 0.5,
      alpha: 0.15 + Math.random() * 0.15
    });
  }

  function spawnObstacle() {
    var gap = DifficultyConfig.getNextGap(gameSpeed);

    if (initialSpawnCount < 5) {
      gap = gap + 450 + (5 - initialSpawnCount) * 100;
      initialSpawnCount++;
    }

    var types = [];
    if (selectedTheme === 'desert') types = ['cactus', 'rock'];
    else if (selectedTheme === 'night') types = ['barrier', 'cone'];
    else if (selectedTheme === 'jungle') types = ['log', 'vine'];
    else if (selectedTheme === 'space') types = ['crystal', 'meteor'];
    var type = types[Math.floor(Math.random() * types.length)];

    var w = 20 + Math.random() * 16;
    var h = 30 + Math.random() * 25;

    obstacles.push({
      x: lastObstacleX + gap,
      y: groundY - h,
      w: w,
      h: h,
      type: type,
      passed: false
    });

    // 15% chance to spawn an Item above/before the obstacle
    if (Math.random() < 0.15 && initialSpawnCount >= 5) {
      var itemTypes = ['shield', 'slowmo'];
      var itype = itemTypes[Math.floor(Math.random() * itemTypes.length)];
      items.push({
         x: lastObstacleX + gap + (Math.random() * 100 - 50),
         y: groundY - h - 40 - Math.random() * 50,
         w: 24,
         h: 24,
         type: itype,
         collected: false,
         baseY: 0,
         floatOffset: Math.random() * Math.PI * 2
      });
    }

    lastObstacleX = lastObstacleX + gap;
  }

  function jump() {
    if (gameOver) return;
    if (!gameRunning) return;
    if (player.grounded) {
      player.vy = JUMP_FORCE;
      player.grounded = false;
      AudioEngine.playJump();
    }
  }

  function drawBackground() {
    var grad = ctx.createLinearGradient(0, 0, 0, H);
    grad.addColorStop(0, theme.sky[0]);
    grad.addColorStop(0.7, theme.sky[1]);
    grad.addColorStop(1, theme.ground);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    if (selectedTheme === 'space' || selectedTheme === 'night') {
      for (var i = 0; i < stars.length; i++) {
        var s = stars[i];
        var flicker = Math.sin(frameCount * 0.05 + i) * 0.15;
        ctx.globalAlpha = s.a + flicker;
        ctx.fillStyle = '#fff';
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    }

    for (var i = 0; i < bgElements.length; i++) {
      var e = bgElements[i];
      ctx.globalAlpha = e.alpha;
      ctx.fillStyle = theme.obstColor;
      if (e.type === 'building') {
        ctx.fillRect(e.x, e.y, e.w, e.h + (groundY - e.y));
        ctx.fillStyle = theme.obstAccent;
        for (var wy = e.y + 5; wy < groundY; wy += 12) {
          for (var wx = e.x + 4; wx < e.x + e.w - 4; wx += 8) {
            ctx.fillRect(wx, wy, 4, 6);
          }
        }
      } else if (e.type === 'planet') {
        ctx.beginPath();
        ctx.arc(e.x + e.w/2, e.y + e.h/2, e.w/2, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillRect(e.x, e.y, e.w, e.h);
      }
      ctx.globalAlpha = 1;
    }

    ctx.fillStyle = theme.ground;
    ctx.fillRect(0, groundY, W, H - groundY);

    ctx.strokeStyle = theme.groundLine;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, groundY);
    ctx.lineTo(W, groundY);
    ctx.stroke();

    var dashLen = 12;
    ctx.strokeStyle = theme.groundLine;
    ctx.lineWidth = 1;
    ctx.setLineDash([dashLen, dashLen * 2]);
    ctx.lineDashOffset = -(frameCount * gameSpeed * 0.5) % (dashLen * 3);
    ctx.beginPath();
    ctx.moveTo(0, groundY + 20);
    ctx.lineTo(W, groundY + 20);
    ctx.stroke();
    ctx.setLineDash([]);
  }

  function drawPlayer() {
    // Draw Speed Trail First
    if (trail.length > 0) {
      for (var i = 0; i < trail.length; i++) {
        var t = trail[i];
        ctx.save();
        var cx = t.x + t.w / 2;
        var cy = t.y + t.h + 2;
        ctx.translate(cx, cy);
        ctx.scale(-1, 1);
        ctx.font = Math.round(t.h) + 'px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'bottom';
        // Opacity drops older ghosts
        ctx.globalAlpha = (i + 1) / (trail.length + 1) * 0.4; 
        
        // If slowmo is active, tint the ghosting blue
        if (activePowerup === 'slowmo') {
           ctx.shadowColor = '#00ccff';
           ctx.shadowBlur = 10;
        }
        
        ctx.fillText(t.skin.emoji, 0, 0);
        ctx.restore();
      }
      ctx.globalAlpha = 1;
    }

    var p = player;
    
    // Body bobbing and leg animation
    var bob = 0;
    var legOffset1 = 0;
    var legOffset2 = 0;
    
    if (p.grounded && gameRunning) {
      var speedMod = gameSpeed * 0.15;
      bob = Math.sin(frameCount * speedMod) * 2;
      legOffset1 = Math.sin(frameCount * speedMod) * 5;
      legOffset2 = Math.sin(frameCount * speedMod + Math.PI) * 5;
    }

    // Draw Legs
    ctx.fillStyle = theme.hudColor;
    var legW = 5;
    var legH = 8;
    if (p.grounded) {
       // Leg 1
       ctx.fillRect(p.x + p.w*0.3, p.y + p.h - 4 + (legOffset1 > 0 ? 0 : legOffset1), legW, legH - (legOffset1 > 0 ? 0 : legOffset1));
       // Leg 2
       ctx.fillRect(p.x + p.w*0.6, p.y + p.h - 4 + (legOffset2 > 0 ? 0 : legOffset2), legW, legH - (legOffset2 > 0 ? 0 : legOffset2));
    } else {
       // Jumping legs
       ctx.fillRect(p.x + p.w*0.3, p.y + p.h - 4, legW, legH + 2);
       ctx.fillRect(p.x + p.w*0.6, p.y + p.h - 4, legW, legH - 2);
    }

    ctx.save();
    var cx = p.x + p.w / 2;
    var cy = p.y + p.h - 2 + bob; // Lifted slightly and added bob
    ctx.translate(cx, cy);
    ctx.scale(-1, 1);
    ctx.font = Math.round(p.h) + 'px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'bottom';
    ctx.fillText(p.skin.emoji, 0, 0);
    ctx.restore();

    // Draw Shield Aura
    if (hasShield) {
       ctx.beginPath();
       ctx.arc(p.x + p.w/2, p.y + p.h/2, p.w * 0.7, 0, Math.PI * 2);
       ctx.strokeStyle = '#00ccff';
       ctx.lineWidth = 3;
       // Pulsating shield effect
       ctx.globalAlpha = 0.5 + Math.sin(frameCount * 0.2) * 0.3;
       ctx.stroke();
       ctx.globalAlpha = 1;
       
       ctx.fillStyle = 'rgba(0, 204, 255, 0.2)';
       ctx.fill();
    }
  }

  function drawObstacle(o) {
    ctx.fillStyle = theme.obstColor;
    var r = 4;

    if (o.type === 'cactus' || o.type === 'vine') {
      ctx.fillStyle = theme.obstColor;
      ctx.fillRect(o.x + o.w/2 - 4, o.y, 8, o.h);
      ctx.fillRect(o.x, o.y + 8, o.w, 6);
      ctx.fillRect(o.x + 2, o.y + o.h * 0.5, o.w - 4, 6);
      ctx.fillStyle = theme.obstAccent;
      ctx.fillRect(o.x + o.w/2 - 2, o.y + 2, 4, o.h - 4);
    } else if (o.type === 'rock' || o.type === 'log') {
      ctx.beginPath();
      ctx.moveTo(o.x + r, o.y);
      ctx.lineTo(o.x + o.w - r, o.y);
      ctx.quadraticCurveTo(o.x + o.w, o.y, o.x + o.w, o.y + r);
      ctx.lineTo(o.x + o.w, o.y + o.h);
      ctx.lineTo(o.x, o.y + o.h);
      ctx.lineTo(o.x, o.y + r);
      ctx.quadraticCurveTo(o.x, o.y, o.x + r, o.y);
      ctx.fill();
      ctx.fillStyle = theme.obstAccent;
      ctx.fillRect(o.x + 3, o.y + 3, o.w - 6, 3);
    } else if (o.type === 'barrier' || o.type === 'cone') {
      ctx.fillRect(o.x, o.y, o.w, o.h);
      ctx.fillStyle = theme.obstAccent;
      for (var sy = o.y; sy < o.y + o.h; sy += 6) {
        ctx.fillRect(o.x, sy, o.w, 2);
      }
      if (o.type === 'barrier') {
        ctx.fillStyle = '#ffcc00';
        ctx.fillRect(o.x - 1, o.y - 3, o.w + 2, 4);
      }
    } else if (o.type === 'crystal' || o.type === 'meteor') {
      ctx.fillStyle = theme.obstColor;
      ctx.beginPath();
      ctx.moveTo(o.x + o.w / 2, o.y);
      ctx.lineTo(o.x + o.w, o.y + o.h * 0.6);
      ctx.lineTo(o.x + o.w * 0.8, o.y + o.h);
      ctx.lineTo(o.x + o.w * 0.2, o.y + o.h);
      ctx.lineTo(o.x, o.y + o.h * 0.6);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = theme.obstAccent;
      ctx.globalAlpha = 0.5;
      ctx.beginPath();
      ctx.moveTo(o.x + o.w / 2, o.y + 4);
      ctx.lineTo(o.x + o.w * 0.7, o.y + o.h * 0.5);
      ctx.lineTo(o.x + o.w / 2, o.y + o.h - 4);
      ctx.closePath();
      ctx.fill();
      ctx.globalAlpha = 1;
    } else {
      ctx.fillRect(o.x, o.y, o.w, o.h);
    }
  }

  function drawItem(it) {
    if (it.collected) return;
    var drawY = it.y + Math.sin(frameCount * 0.1 + it.floatOffset) * 6;
    ctx.save();
    ctx.translate(it.x + it.w/2, drawY + it.h/2);
    ctx.font = '22px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    
    // Glowing aura
    ctx.shadowBlur = 15;
    ctx.shadowColor = it.type === 'shield' ? '#00ccff' : '#00ff88';
    
    // Scaling pulse
    var scale = 1 + Math.sin(frameCount * 0.15 + it.floatOffset) * 0.1;
    ctx.scale(scale, scale);

    ctx.fillText(it.type === 'shield' ? '🛡️' : '⏱️', 0, 0);
    ctx.restore();
  }

  function drawScorePopups() {
    for (var i = scorePopups.length - 1; i >= 0; i--) {
      var p = scorePopups[i];
      ctx.save();
      ctx.globalAlpha = p.life;
      ctx.font = '800 24px sans-serif';
      ctx.textAlign = 'center';
      
      // Floating up effect
      var drawY = p.y - (1 - p.life) * 40 - 20;
      
      // Outline for visibility
      ctx.strokeStyle = '#000';
      ctx.lineWidth = 4;
      ctx.strokeText(p.text, p.x, drawY);
      
      // Fill
      ctx.fillStyle = theme.scoreColor;
      ctx.fillText(p.text, p.x, drawY);
      
      ctx.restore();
      
      p.life -= 0.02;
      if (p.life <= 0) scorePopups.splice(i, 1);
    }
  }

  function drawParticles() {
    for (var i = particles.length - 1; i >= 0; i--) {
      var p = particles[i];
      ctx.globalAlpha = p.life;
      ctx.fillStyle = p.color;
      ctx.fillRect(p.x, p.y, p.size, p.size);
      p.x += p.vx;
      p.y += p.vy;
      p.life -= 0.02;
      if (p.life <= 0) particles.splice(i, 1);
    }
    ctx.globalAlpha = 1;
  }

  function spawnExplosion(x, y) {
    for (var i = 0; i < 20; i++) {
      particles.push({
        x: x, y: y,
        vx: (Math.random() - 0.5) * 10,
        vy: (Math.random() - 0.5) * 10,
        size: 3 + Math.random() * 5,
        life: 1.2,
        color: Math.random() > 0.4 ? '#ffcc00' : '#ff4466' // Spark colors
      });
    }
  }

  function spawnDust(x, y) {
    for (var i = 0; i < 5; i++) {
      particles.push({
        x: x, 
        y: y,
        vx: (Math.random() - 0.5) * 2 - gameSpeed * 0.2, // Drift backwards
        vy: -Math.random() * 3,
        size: 3 + Math.random() * 4,
        life: 0.6 + Math.random() * 0.4,
        color: theme.particleColor
      });
    }
  }

  function checkCollision(a, b) {
    var shrink = 6;
    return (
      a.x + shrink < b.x + b.w - shrink &&
      a.x + a.w - shrink > b.x + shrink &&
      a.y + shrink < b.y + b.h &&
      a.y + a.h > b.y + shrink
    );
  }

  function triggerGameOver() {
    AudioEngine.playCrash();
    
    shakeTimer = 20; // 20 frames of screen shake
    gameOver = true;
    gameRunning = false;
    spawnExplosion(player.x + player.w / 2, player.y + player.h / 2);

    if (score > hiScore) {
      hiScore = score;
      localStorage.setItem('pixelRunnerHi', '' + hiScore);
    }

    document.getElementById('finalScore').textContent = score;
    var hiLabel = document.getElementById('hiLabel');
    if (score >= hiScore && score > 0) {
      hiLabel.textContent = '🎉 NEW HIGH SCORE!';
      hiLabel.style.color = '#00ff88';
    } else {
      hiLabel.textContent = 'BEST: ' + hiScore;
      hiLabel.style.color = '#888';
    }

    setTimeout(function() {
      document.getElementById('gameOverOverlay').style.display = 'flex';
    }, 400);
  }

  function update() {
    frameCount++;

    var currentSpeedMultiplier = 1.0;
    
    // Power-up duration management
    if (activePowerup) {
      powerupTimer--;
      if (powerupTimer <= 0) {
         activePowerup = null;
      }
    }

    if (activePowerup === 'slowmo') {
       currentSpeedMultiplier = 0.5; // Half speed for everything
    }

    var accelRate = DifficultyConfig.getAccelRate();
    var maxSpd = DifficultyConfig.getMaxSpeed();
    if (gameSpeed < maxSpd) {
      gameSpeed += accelRate;
      if (gameSpeed > maxSpd) gameSpeed = maxSpd;
    }
    
    var effectiveGameSpeed = gameSpeed * currentSpeedMultiplier;

    player.vy += GRAVITY * (activePowerup === 'slowmo' ? 0.7 : 1); // Slight low-gravity jump during slowmo
    player.y += player.vy;
    if (player.y + player.h >= groundY) {
      if (!player.grounded && player.vy > 2) {
        AudioEngine.playLand(player.vy);
        // Only dust on landing, removed explosion/shake
        spawnDust(player.x + player.w/2, groundY);
      }
      player.y = groundY - player.h;
      player.vy = 0;
      player.grounded = true;
    }

    // Running Dust Particles
    if (player.grounded && frameCount % 4 === 0) {
      particles.push({
        x: player.x + Math.random() * player.w,
        y: groundY - 2,
        vx: -effectiveGameSpeed * 0.3 - Math.random(),
        vy: -Math.random() * 2,
        size: 2 + Math.random() * 3,
        life: 0.6 + Math.random() * 0.3,
        color: theme.particleColor
      });
    }

    // Speed Trail Capture
    if (gameSpeed > 8 && frameCount % 3 === 0) {
      trail.push({x: player.x, y: player.y, w: player.w, h: player.h, skin: player.skin});
      if (trail.length > 5) trail.shift();
    } else if (gameSpeed <= 8 || player.vy !== 0) {
      // Fade out trail when slowing down or jumping (optional: keep jumping trail)
      if (trail.length > 0) trail.shift();
    }

    for (var i = bgElements.length - 1; i >= 0; i--) {
      bgElements[i].x -= effectiveGameSpeed * bgElements[i].speed;
      if (bgElements[i].x + bgElements[i].w < 0) {
        bgElements.splice(i, 1);
        spawnBgElement(W + Math.random() * 200);
      }
    }

    var farthestX = 0;
    for (var i = obstacles.length - 1; i >= 0; i--) {
      obstacles[i].x -= effectiveGameSpeed;
      if (obstacles[i].x + obstacles[i].w > farthestX) {
        farthestX = obstacles[i].x + obstacles[i].w;
      }
      if (!obstacles[i].passed && obstacles[i].x + obstacles[i].w < player.x) {
        obstacles[i].passed = true;
        
        // Detect Near-Miss: Difference in height between player bottom and obstacle top
        var obstacleTop = obstacles[i].y;
        var playerBottom = player.y + player.h;
        // If player clears it closely above or lands just after it
        if (playerBottom < obstacleTop && (obstacleTop - playerBottom) < 20) {
           AudioEngine.playNearMiss();
        }

        score++;
        document.getElementById('scoreNum').textContent = score;
        if (score > hiScore) {
           document.getElementById('hiNum').textContent = score;
        }

        // Score Milestone Popups (every 10 units)
        if (score > 0 && score % 10 === 0) {
           scorePopups.push({
              x: player.x,
              y: player.y,
              life: 1.0,
              text: '+' + score
           });
           AudioEngine.playJump(); // Quick ping using jump sound
        }
      }
      if (obstacles[i].x + obstacles[i].w < -50) {
        obstacles.splice(i, 1);
      }
    }

    // Process Items
    for (var i = items.length - 1; i >= 0; i--) {
       items[i].x -= effectiveGameSpeed;
       if (!items[i].collected && checkCollision(player, items[i])) {
          items[i].collected = true;
          AudioEngine.playNearMiss(); // Reusing sound for pickup
          
          if (items[i].type === 'shield') {
             hasShield = true;
          } else if (items[i].type === 'slowmo') {
             activePowerup = 'slowmo';
             powerupTimer = 300; // 5 seconds at 60fps
          }
          
          spawnExplosion(items[i].x + items[i].w/2, items[i].y + items[i].h/2); // Visual flourish
       }
       if (items[i].x + items[i].w < -50 || items[i].collected) {
          items.splice(i, 1);
       }
    }

    lastObstacleX = farthestX > 0 ? farthestX : W;

    if (obstacles.length < 3) {
      spawnObstacle();
    }

    if (farthestX < W + 100) {
      spawnObstacle();
    }

    for (var i = 0; i < obstacles.length; i++) {
      if (checkCollision(player, obstacles[i])) {
        if (hasShield) {
           // Break the shield and destroy the obstacle
           hasShield = false;
           spawnExplosion(obstacles[i].x + obstacles[i].w/2, obstacles[i].y + obstacles[i].h/2);
           AudioEngine.playCrash(); // Reusing crash sound
           shakeTimer = 10;
           obstacles.splice(i, 1);
           break; // Continue running
        } else {
           triggerGameOver();
           return;
        }
      }
    }

    AudioEngine.updateBGM(effectiveGameSpeed);
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    
    // Apply Screen Shake
    if (shakeTimer > 0) {
       ctx.save();
       var dx = (Math.random() - 0.5) * shakeTimer;
       var dy = (Math.random() - 0.5) * shakeTimer;
       ctx.translate(dx, dy);
       shakeTimer--;
    }

    drawBackground();
    drawParticles();
    for (var i = 0; i < items.length; i++) {
      drawItem(items[i]);
    }
    for (var i = 0; i < obstacles.length; i++) {
      drawObstacle(obstacles[i]);
    }
    drawPlayer();
    drawScorePopups();

    if (shakeTimer > 0) {
       ctx.restore();
    }
  }

  function gameLoop() {
    if (gameRunning && !gameOver) {
      update();
    }
    draw();
    if (!gameOver) {
      animId = requestAnimationFrame(gameLoop);
    } else {
      animId = null;
    }
  }

 var startBtn = document.getElementById('startBtn');
startBtn.addEventListener('click', startGame);
startBtn.addEventListener('touchend', function(e) {
  e.preventDefault();
  startGame();
});

var restartBtn = document.getElementById('restartBtn');
restartBtn.addEventListener('click', startGame);
restartBtn.addEventListener('touchend', function(e) {
  e.preventDefault();
  startGame();
});
  document.getElementById('menuBtn').addEventListener('click', function() {
    if (animId) cancelAnimationFrame(animId);
    document.getElementById('gameScreen').style.display = 'none';
    document.getElementById('settingsScreen').style.display = 'flex';
  });

  // Theme changing trigger fade
  var fadeOverlay = document.getElementById('fadeOverlay');
  function triggerFade() {
    fadeOverlay.style.opacity = '1';
    setTimeout(function() {
      fadeOverlay.style.opacity = '0';
    }, 400);
  }

  themeGrid.addEventListener('click', function() {
    triggerFade();
  });

  document.addEventListener('keydown', function(e) {
    if (e.code === 'Space' || e.code === 'ArrowUp') {
      e.preventDefault();
      jump();
    }
  });

  var lastJumpTime = 0;
  function handleJumpInput(e) {
    if (document.getElementById('gameScreen').style.display === 'block') {
      var tag = (e.target || {}).tagName;
      if (tag) tag = tag.toLowerCase();
      if (tag !== 'button' && tag !== 'input' && tag !== 'select') {
        if (e.cancelable) e.preventDefault();
        var now = Date.now();
        if (now - lastJumpTime < 80) return;
        lastJumpTime = now;
        jump();
      }
    }
  }

  document.addEventListener('touchstart', handleJumpInput, { passive: false });
  document.addEventListener('mousedown', handleJumpInput)
})();
</script>
</body>
</html>
`;
