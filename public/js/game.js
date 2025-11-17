// Main Game Logic
class DonkeyKongGame {
  constructor(p5Instance) {
    this.p = p5Instance;
    this.state = 'loading'; // loading, playing, paused, levelComplete, gameOver

    this.score = 0;
    this.lives = 3;
    this.bonus = 5000;
    this.bonusTimer = 0;

    // Managers
    this.levelManager = new LevelManager();
    this.barrelManager = new BarrelManager();
    this.fireballManager = new FireballManager();
    this.hammerManager = new HammerManager();

    // Characters (will be initialized with face textures)
    this.player = null;
    this.kong = null;
    this.pauline = null;

    // Level data
    this.currentLevelData = null;

    // Fireball spawn timer
    this.fireballSpawnTimer = {};

    // Timers
    this.levelCompleteTimer = 0;
    this.deathTimer = 0;
    this.invincibilityTimer = 0;

    // Camera
    this.cameraY = 0;
  }

  init(faces) {
    // Initialize characters with face textures
    const level = this.levelManager.getCurrentLevel();

    this.player = new Player(
      level.playerStart.x,
      level.playerStart.y,
      faces.mario
    );

    this.kong = new DonkeyKong(
      level.kongPosition.x,
      level.kongPosition.y,
      faces.kong
    );

    this.pauline = new Pauline(
      level.paulinePosition.x,
      level.paulinePosition.y,
      faces.pauline
    );

    this.loadLevel(level);
    this.state = 'playing';
  }

  loadLevel(level) {
    this.currentLevelData = level;

    // Reset managers
    this.barrelManager.reset();
    this.fireballManager.reset();
    this.hammerManager.reset();

    // Spawn hammers
    if (level.hammers) {
      level.hammers.forEach(h => {
        this.hammerManager.spawn(h.x, h.y);
      });
    }

    // Initialize fireball spawn timers
    if (level.fireballSpawns) {
      level.fireballSpawns.forEach((spawn, i) => {
        this.fireballSpawnTimer[i] = 0;
      });
    }

    // Reset bonus
    this.bonus = 5000;
    this.bonusTimer = 0;

    // Position characters
    this.player.reset(level.playerStart.x, level.playerStart.y);
    this.kong.reset(level.kongPosition.x, level.kongPosition.y);
    this.pauline.reset(level.paulinePosition.x, level.paulinePosition.y);
  }

  update() {
    if (this.state !== 'playing') return;

    // Update bonus timer
    this.bonusTimer++;
    if (this.bonusTimer > 60 && this.bonus > 0) {
      this.bonus -= 10;
      this.bonusTimer = 0;
    }

    // Update characters
    this.player.update(
      this.currentLevelData.platforms,
      this.currentLevelData.ladders,
      this.hammerManager.getHammers()
    );

    this.kong.update();
    this.pauline.update();

    // Update managers
    this.barrelManager.update(
      this.currentLevelData.platforms,
      this.currentLevelData.ladders,
      this.kong
    );

    this.fireballManager.update(
      this.currentLevelData.platforms,
      this.currentLevelData.ladders
    );

    this.hammerManager.update();

    // Spawn fireballs
    if (this.currentLevelData.fireballSpawns) {
      this.currentLevelData.fireballSpawns.forEach((spawn, i) => {
        this.fireballSpawnTimer[i]++;
        if (this.fireballSpawnTimer[i] > spawn.interval) {
          this.fireballManager.spawn(spawn.x, spawn.y, 1.5);
          this.fireballSpawnTimer[i] = 0;
        }
      });
    }

    // Check collisions
    if (this.invincibilityTimer <= 0) {
      const barrelCollision = this.barrelManager.checkCollisions(this.player);
      if (barrelCollision) {
        if (barrelCollision.type === 'hit') {
          this.playerDeath();
        } else if (barrelCollision.type === 'smash') {
          this.addScore(barrelCollision.points);
        }
      }

      const fireballCollision = this.fireballManager.checkCollisions(this.player);
      if (fireballCollision && fireballCollision.type === 'hit') {
        this.playerDeath();
      }
    } else {
      this.invincibilityTimer--;
    }

    // Check win condition
    this.checkWinCondition();
  }

  checkWinCondition() {
    const condition = this.currentLevelData.winCondition;

    if (condition.type === 'reach') {
      // Check if player reached Pauline
      if (this.player.x + this.player.width > condition.x &&
          this.player.x < condition.x + condition.width &&
          this.player.y + this.player.height > condition.y &&
          this.player.y < condition.y + condition.height) {
        this.levelComplete();
      }
    } else if (condition.type === 'rivets') {
      // Check if all rivets removed
      if (this.currentLevelData.rivets) {
        this.checkRivetCollection();

        const allRemoved = this.currentLevelData.rivets.every(r => r.removed);
        if (allRemoved) {
          this.levelComplete();
        }
      }
    }
  }

  checkRivetCollection() {
    if (!this.currentLevelData.rivets) return;

    for (let rivet of this.currentLevelData.rivets) {
      if (!rivet.removed) {
        // Check if player is touching rivet
        const dist = Math.sqrt(
          Math.pow(this.player.x + this.player.width / 2 - rivet.x, 2) +
          Math.pow(this.player.y + this.player.height / 2 - rivet.y, 2)
        );

        if (dist < 20) {
          rivet.removed = true;
          this.addScore(100);
          audioManager.playCoin();
        }
      }
    }
  }

  playerDeath() {
    this.lives--;
    audioManager.playDeath();

    if (this.lives <= 0) {
      this.gameOver();
    } else {
      // Reset level
      this.invincibilityTimer = 120; // 2 seconds of invincibility
      const level = this.currentLevelData;
      this.player.reset(level.playerStart.x, level.playerStart.y);
      this.barrelManager.reset();
      this.fireballManager.reset();
    }

    this.updateUI();
  }

  levelComplete() {
    this.state = 'levelComplete';
    this.levelCompleteTimer = 120; // 2 seconds

    // Add bonus points
    this.addScore(this.bonus);
    audioManager.playWin();

    setTimeout(() => {
      this.nextLevel();
    }, 2000);
  }

  nextLevel() {
    this.levelManager.nextLevel();
    const level = this.levelManager.getCurrentLevel();
    this.loadLevel(level);
    this.state = 'playing';
    this.updateUI();
  }

  gameOver() {
    this.state = 'gameOver';

    // Check if high score
    if (highScoreManager.isHighScore(this.score)) {
      document.getElementById('new-highscore').classList.remove('hidden');
    } else {
      document.getElementById('new-highscore').classList.add('hidden');
    }

    document.getElementById('final-score').textContent = this.score.toString().padStart(6, '0');

    // Show game over screen
    document.getElementById('game-screen').classList.remove('active');
    document.getElementById('gameover-screen').classList.add('active');
  }

  addScore(points) {
    this.score += points;
    this.updateUI();
  }

  updateUI() {
    document.getElementById('score').textContent = this.score.toString().padStart(6, '0');
    document.getElementById('lives').textContent = '♥'.repeat(this.lives);
    document.getElementById('level').textContent = this.levelManager.currentLevel;
    document.getElementById('bonus').textContent = Math.max(0, this.bonus);
  }

  draw() {
    const p = this.p;

    // Background
    const bg = this.currentLevelData.backgroundColor;
    p.background(bg[0], bg[1], bg[2]);

    // Draw grid pattern
    p.push();
    p.stroke(20, 20, 40);
    p.strokeWeight(1);
    for (let x = 0; x < 800; x += 20) {
      p.line(x, 0, x, 600);
    }
    for (let y = 0; y < 600; y += 20) {
      p.line(0, y, 800, y);
    }
    p.pop();

    // Draw level number
    p.push();
    p.fill(255, 255, 0);
    p.textSize(20);
    p.textAlign(p.RIGHT);
    p.text(this.currentLevelData.name, 780, 30);
    p.pop();

    // Draw platforms
    this.currentLevelData.platforms.forEach(platform => {
      this.levelManager.drawPlatform(p, platform);
    });

    // Draw ladders
    this.currentLevelData.ladders.forEach(ladder => {
      this.levelManager.drawLadder(p, ladder);
    });

    // Draw rivets
    if (this.currentLevelData.rivets) {
      this.currentLevelData.rivets.forEach(rivet => {
        this.levelManager.drawRivet(p, rivet);
      });
    }

    // Draw hammers
    this.hammerManager.draw(p);

    // Draw characters
    this.kong.draw(p);
    this.pauline.draw(p);

    // Draw enemies
    this.barrelManager.draw(p);
    this.fireballManager.draw(p);

    // Draw player (with invincibility flashing)
    if (this.invincibilityTimer <= 0 || this.invincibilityTimer % 10 < 5) {
      this.player.draw(p);
    }

    // Draw level complete message
    if (this.state === 'levelComplete') {
      p.push();
      p.fill(0, 0, 0, 150);
      p.rect(0, 0, 800, 600);

      p.fill(255, 255, 0);
      p.textAlign(p.CENTER);
      p.textSize(40);
      p.text('LEVEL COMPLETE!', 400, 250);

      p.textSize(24);
      p.text(`BONUS: ${this.bonus}`, 400, 320);
      p.pop();
    }
  }

  handleKeyPress(key, isDown) {
    if (this.state !== 'playing') return;

    switch(key) {
      case 'ArrowLeft':
      case 'a':
      case 'A':
        this.player.keys.left = isDown;
        break;
      case 'ArrowRight':
      case 'd':
      case 'D':
        this.player.keys.right = isDown;
        break;
      case 'ArrowUp':
      case 'w':
      case 'W':
        this.player.keys.up = isDown;
        break;
      case 'ArrowDown':
      case 's':
      case 'S':
        this.player.keys.down = isDown;
        break;
      case ' ':
      case 'Space':
        this.player.keys.jump = isDown;
        break;
    }
  }

  reset() {
    this.score = 0;
    this.lives = 3;
    this.bonus = 5000;
    this.levelManager.reset();
    const level = this.levelManager.getCurrentLevel();
    this.loadLevel(level);
    this.state = 'playing';
    this.updateUI();
  }
}
