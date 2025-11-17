// Barrel Enemy with Physics
class Barrel {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.width = 16;
    this.height = 20;
    this.vx = 2;
    this.vy = 0;
    this.gravity = 0.6;
    this.rolling = true;
    this.rotation = 0;
    this.onGround = false;
    this.direction = 1;
    this.active = true;
    this.smashed = false;

    // Barrel can go down ladders randomly
    this.canDescendLadder = Math.random() > 0.7;
  }

  update(platforms, ladders) {
    if (this.smashed) {
      // Smashed animation then remove
      return;
    }

    // Apply gravity
    if (!this.onGround) {
      this.vy += this.gravity;
    }

    // Limit fall speed
    if (this.vy > 15) this.vy = 15;

    // Update position
    this.x += this.vx;
    this.y += this.vy;

    // Rotate when rolling
    if (this.rolling && this.onGround) {
      this.rotation += this.vx * 0.1;
    }

    // Check platform collision
    this.onGround = false;
    this.checkPlatformCollision(platforms);

    // Check ladder descent
    if (this.canDescendLadder && this.onGround) {
      this.checkLadderDescent(ladders);
    }

    // Remove if off screen
    if (this.x < -50 || this.x > 850 || this.y > 650) {
      this.active = false;
    }
  }

  checkPlatformCollision(platforms) {
    for (let platform of platforms) {
      if (this.vy >= 0) {
        if (this.x + this.width > platform.x &&
            this.x < platform.x + platform.width &&
            this.y + this.height >= platform.y &&
            this.y + this.height <= platform.y + platform.height + 15) {

          this.y = platform.y - this.height;
          this.vy = 0;
          this.onGround = true;

          // Barrel direction based on platform slope
          if (platform.slope) {
            this.vx = platform.slope > 0 ? 2.5 : -2.5;
            this.direction = this.vx > 0 ? 1 : -1;
          }
        }
      }
    }
  }

  checkLadderDescent(ladders) {
    const barrelCenterX = this.x + this.width / 2;

    for (let ladder of ladders) {
      if (barrelCenterX > ladder.x &&
          barrelCenterX < ladder.x + ladder.width &&
          Math.abs(this.y + this.height - ladder.y) < 10) {

        // Random chance to go down ladder
        if (Math.random() > 0.95) {
          this.vy = 3;
          this.vx = 0;
          this.rolling = false;
          this.canDescendLadder = false;
        }
      }
    }
  }

  checkCollisionWithPlayer(player) {
    if (this.smashed) return false;

    return this.x < player.x + player.width &&
           this.x + this.width > player.x &&
           this.y < player.y + player.height &&
           this.y + this.height > player.y;
  }

  smash() {
    this.smashed = true;
    this.active = false;
    audioManager.playSmash();
  }

  draw(p5Instance) {
    const p = p5Instance;

    if (this.smashed) {
      // Smashed explosion effect
      p.push();
      p.fill(255, 255, 0);
      p.noStroke();
      for (let i = 0; i < 8; i++) {
        const angle = (i / 8) * p.TWO_PI;
        const dist = 10;
        p.ellipse(
          this.x + this.width / 2 + Math.cos(angle) * dist,
          this.y + this.height / 2 + Math.sin(angle) * dist,
          5, 5
        );
      }
      p.pop();
      return;
    }

    p.push();
    p.translate(this.x + this.width / 2, this.y + this.height / 2);
    p.rotate(this.rotation);

    // Barrel body - Brown
    p.fill(139, 69, 19);
    p.stroke(101, 67, 33);
    p.strokeWeight(2);
    p.rect(-this.width / 2, -this.height / 2, this.width, this.height, 2);

    // Barrel bands
    p.stroke(101, 67, 33);
    p.strokeWeight(2);
    p.line(-this.width / 2, -this.height / 4, this.width / 2, -this.height / 4);
    p.line(-this.width / 2, this.height / 4, this.width / 2, this.height / 4);

    // Barrel ends
    p.noStroke();
    p.fill(101, 67, 33);
    p.ellipse(0, -this.height / 2, this.width, 4);
    p.ellipse(0, this.height / 2, this.width, 4);

    p.pop();

    // Debug hitbox
    if (window.DEBUG) {
      p.noFill();
      p.stroke(255, 0, 0);
      p.rect(this.x, this.y, this.width, this.height);
    }
  }
}

// Barrel Manager
class BarrelManager {
  constructor() {
    this.barrels = [];
    this.spawnTimer = 0;
    this.spawnInterval = 120; // Spawn every 2 seconds at 60fps
  }

  update(platforms, ladders, kong) {
    // Spawn new barrels from Kong
    this.spawnTimer++;
    if (kong.shouldThrowBarrel() && this.spawnTimer > this.spawnInterval) {
      this.spawnBarrel(kong.x + kong.width, kong.y + 20);
      this.spawnTimer = 0;
      audioManager.playBarrel();
    }

    // Update all barrels
    for (let i = this.barrels.length - 1; i >= 0; i--) {
      const barrel = this.barrels[i];
      barrel.update(platforms, ladders);

      if (!barrel.active) {
        this.barrels.splice(i, 1);
      }
    }
  }

  spawnBarrel(x, y) {
    this.barrels.push(new Barrel(x, y));
  }

  draw(p5Instance) {
    for (let barrel of this.barrels) {
      barrel.draw(p5Instance);
    }
  }

  checkCollisions(player) {
    for (let barrel of this.barrels) {
      if (barrel.checkCollisionWithPlayer(player)) {
        // Check if player has hammer
        const hammerBox = player.getHammerHitbox();
        if (hammerBox) {
          // Check if hammer hit barrel
          if (hammerBox.x < barrel.x + barrel.width &&
              hammerBox.x + hammerBox.width > barrel.x &&
              hammerBox.y < barrel.y + barrel.height &&
              hammerBox.y + hammerBox.height > barrel.y) {
            barrel.smash();
            return { type: 'smash', points: 500 };
          }
        }

        // Player hit by barrel
        return { type: 'hit', points: 0 };
      }
    }
    return null;
  }

  reset() {
    this.barrels = [];
    this.spawnTimer = 0;
  }

  getBarrels() {
    return this.barrels;
  }
}
