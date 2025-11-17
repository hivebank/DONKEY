// Main Game Initialization and p5.js Setup
let game;
let canvas;
let currentScreen = 'upload';

// Screen elements
const uploadScreen = document.getElementById('upload-screen');
const splashScreen = document.getElementById('splash-screen');
const gameScreen = document.getElementById('game-screen');
const gameoverScreen = document.getElementById('gameover-screen');

// Check if mobile
const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) ||
                 window.innerWidth < 768;

// Show mobile controls if needed
if (isMobile) {
  document.getElementById('mobile-controls').style.display = 'flex';
}

// Upload Screen Handlers
document.getElementById('start-game-btn').addEventListener('click', () => {
  faceManager.ensureAllFaces();
  showSplash();
});

document.getElementById('skip-upload-btn').addEventListener('click', () => {
  faceManager.ensureAllFaces();
  showSplash();
});

// Splash Screen Handler
document.addEventListener('keydown', (e) => {
  if (currentScreen === 'splash' && e.key === ' ') {
    startGame();
  }
});

splashScreen.addEventListener('click', () => {
  if (currentScreen === 'splash') {
    startGame();
  }
});

// Game Over Screen Handlers
document.getElementById('submit-score').addEventListener('click', () => {
  const nameInput = document.getElementById('player-name');
  const name = nameInput.value.trim() || 'PLAYER';
  highScoreManager.addScore(name, game.score);
  document.getElementById('new-highscore').classList.add('hidden');
  nameInput.value = '';
});

document.getElementById('play-again-btn').addEventListener('click', () => {
  showUploadScreen();
});

// Mobile Controls
const controlButtons = document.querySelectorAll('.control-btn');
controlButtons.forEach(btn => {
  btn.addEventListener('touchstart', (e) => {
    e.preventDefault();
    const key = btn.dataset.key;
    handleMobileInput(key, true);
  });

  btn.addEventListener('touchend', (e) => {
    e.preventDefault();
    const key = btn.dataset.key;
    handleMobileInput(key, false);
  });

  // Also support mouse for testing
  btn.addEventListener('mousedown', (e) => {
    e.preventDefault();
    const key = btn.dataset.key;
    handleMobileInput(key, true);
  });

  btn.addEventListener('mouseup', (e) => {
    e.preventDefault();
    const key = btn.dataset.key;
    handleMobileInput(key, false);
  });
});

function handleMobileInput(key, isDown) {
  if (!game || game.state !== 'playing') return;

  switch(key) {
    case 'left':
      game.player.keys.left = isDown;
      break;
    case 'right':
      game.player.keys.right = isDown;
      break;
    case 'up':
      game.player.keys.up = isDown;
      break;
    case 'down':
      game.player.keys.down = isDown;
      break;
    case 'jump':
      game.player.keys.jump = isDown;
      break;
  }
}

// Screen Management
function showSplash() {
  currentScreen = 'splash';
  uploadScreen.classList.remove('active');
  splashScreen.classList.add('active');
  gameScreen.classList.remove('active');
  gameoverScreen.classList.remove('active');

  // Display high scores
  highScoreManager.displayScores('high-scores-list');
}

function startGame() {
  currentScreen = 'game';
  uploadScreen.classList.remove('active');
  splashScreen.classList.remove('active');
  gameScreen.classList.add('active');
  gameoverScreen.classList.remove('active');

  // Initialize game if not already done
  if (!game) {
    // p5.js will be initialized in sketch
  } else {
    game.reset();
  }
}

function showUploadScreen() {
  currentScreen = 'upload';
  uploadScreen.classList.add('active');
  splashScreen.classList.remove('active');
  gameScreen.classList.remove('active');
  gameoverScreen.classList.remove('active');
}

// p5.js Sketch
const sketch = (p) => {
  p.setup = () => {
    const canvasWidth = 800;
    const canvasHeight = 600;

    canvas = p.createCanvas(canvasWidth, canvasHeight);
    canvas.parent('canvas-container');

    // Scale canvas for responsive design
    if (isMobile) {
      const scale = Math.min(
        window.innerWidth / canvasWidth,
        (window.innerHeight - 200) / canvasHeight
      );
      canvas.style('width', `${canvasWidth * scale}px`);
      canvas.style('height', `${canvasHeight * scale}px`);
    }

    p.frameRate(60);

    // Initialize game with face textures
    game = new DonkeyKongGame(p);
    const faces = faceManager.getAllFaces();
    game.init(faces);
  };

  p.draw = () => {
    if (game && currentScreen === 'game') {
      game.update();
      game.draw();
    } else {
      // Draw a placeholder when not in game
      p.background(0);
    }
  };

  p.keyPressed = () => {
    if (game) {
      game.handleKeyPress(p.key, true);
    }
    return false; // Prevent default
  };

  p.keyReleased = () => {
    if (game) {
      game.handleKeyPress(p.key, false);
    }
    return false;
  };

  p.windowResized = () => {
    if (isMobile) {
      const canvasWidth = 800;
      const canvasHeight = 600;
      const scale = Math.min(
        window.innerWidth / canvasWidth,
        (window.innerHeight - 200) / canvasHeight
      );
      canvas.style('width', `${canvasWidth * scale}px`);
      canvas.style('height', `${canvasHeight * scale}px`);
    }
  };
};

// Start p5.js when page loads
window.addEventListener('load', () => {
  new p5(sketch);
});

// Prevent scrolling on mobile
document.body.addEventListener('touchmove', (e) => {
  if (currentScreen === 'game') {
    e.preventDefault();
  }
}, { passive: false });

// Handle visibility change (pause game when tab not visible)
document.addEventListener('visibilitychange', () => {
  if (document.hidden && game && game.state === 'playing') {
    // Could add pause functionality here
  }
});

console.log('%c🍌 DONKEY KONG 🦍', 'font-size: 24px; font-weight: bold; color: #ff0000;');
console.log('%cGame loaded! Upload faces or skip to start playing!', 'font-size: 14px; color: #00ff00;');
