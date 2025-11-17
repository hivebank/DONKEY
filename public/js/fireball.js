// Fireball Enemy (Firebar)
class Fireball {
  constructor(x, y, speed = 1) {
    this.x = x;
    this.y = y;
    this.width = 16;
    this.height = 16;
    this.vx = speed * (Math.random() > 0.5 ? 1 : -1);
    this.vy = 0;
    this.gravity = 0.5;
    this.onGround = false;
    this.active = true;
    this.frame = 0;
    this.animCounter = 0;

    // Color animation
    this.colorPhase = Math.random() * Math.PI * 2;
  }

  update(platforms, ladders) {
    // Apply gravity
    if (!this.onGround) {
      this.vy += this.gravity;
    }

    // Limit fall speed
    if (this.vy > 12) this.vy = 12;

    // Update position
    this.x += this.vx;
    this.y += this.vy;

    // Check platform collision
    this.onGround = false;
    this.checkPlatformCollision(platforms);

    // Random ladder climbing
    if (Math.random() > 0.98) {
      this.checkLadderClimb(ladders);
    }

    // Bounce off edges
    if (this.x < 0 || this.x > 800 - this.width) {
      this.vx *= -1;
    }

    // Animation
    this.animCounter++;
    if (this.animCounter > 5) {
      this.frame = (this.frame + 1) % 4;
      this.animCounter = 0;
    }

    this.colorPhase += 0.1;

    // Remove if fallen off bottom
    if (this.y > 650) {
      this.active = false;
    }
  }

  checkPlatformCollision(platforms) {
    for (let platform of platforms) {
      if (this.vy >= 0) {
        if (this.x + this.width > platform.x &&
            this.x < platform.x + platform.width &&
            this.y + this.height >= platform.y &&
            this.y + this.height <= platform.y + platform.height + 10) {

          this.y = platform.y - this.height;
          this.vy = 0;
          this.onGround = true;
        }
      }
    }
  }

  checkLadderClimb(ladders) {
    const fireballCenterX = this.x + this.width / 2;

    for (let ladder of ladders) {
      if (fireballCenterX > ladder.x &&
          fireballCenterX < ladder.x + ladder.width &&
          Math.abs(this.y + this.height - ladder.y) < 20) {

        // Go up or down ladder
        if (Math.random() > 0.5) {
          this.vy = -3;
          this.vx = 0;
        } else {
          this.vy = 3;
          this.vx = 0;
        }
      }
    }
  }

  checkCollisionWithPlayer(player) {
    return this.x < player.x + player.width &&
           this.x + this.width > player.x &&
           this.y < player.y + player.height &&
           this.y + this.height > player.y;
  }

  draw(p5Instance) {
    const p = p5Instance;

    p.push();

    // Animated fireball colors
    const r = 255;
    const g = Math.abs(Math.sin(this.colorPhase)) * 200;
    const b = 0;

    // Fireball body
    p.fill(r, g, b);
    p.noStroke();

    // Draw flame shape
    p.beginShape();
    p.vertex(this.x + this.width / 2, this.y);
    p.bezierVertex(
      this.x + this.width, this.y + this.height / 3,
      this.x + this.width, this.y + this.height * 2 / 3,
      this.x + this.width / 2, this.y + this.height
    );
    p.bezierVertex(
      this.x, this.y + this.height * 2 / 3,
      this.x, this.y + this.height / 3,
      this.x + this.width / 2, this.y
    );
    p.endShape();

    // Inner flame
    p.fill(255, 255, 100, 200);
    p.ellipse(this.x + this.width / 2, this.y + this.height / 2, this.width / 2, this.height / 2);

    // Glow effect
    p.fill(255, 200, 0, 100);
    p.ellipse(this.x + this.width / 2, this.y + this.height / 2, this.width * 1.5, this.height * 1.5);

    p.pop();

    // Debug hitbox
    if (window.DEBUG) {
      p.noFill();
      p.stroke(255, 128, 0);
      p.rect(this.x, this.y, this.width, this.height);
    }
  }
}

// Fireball Manager
class FireballManager {
  constructor() {
    this.fireballs = [];
  }

  spawn(x, y, speed = 1.5) {
    this.fireballs.push(new Fireball(x, y, speed));
  }

  update(platforms, ladders) {
    for (let i = this.fireballs.length - 1; i >= 0; i--) {
      const fireball = this.fireballs[i];
      fireball.update(platforms, ladders);

      if (!fireball.active) {
        this.fireballs.splice(i, 1);
      }
    }
  }

  draw(p5Instance) {
    for (let fireball of this.fireballs) {
      fireball.draw(p5Instance);
    }
  }

  checkCollisions(player) {
    for (let fireball of this.fireballs) {
      if (fireball.checkCollisionWithPlayer(player)) {
        return { type: 'hit', points: 0 };
      }
    }
    return null;
  }

  reset() {
    this.fireballs = [];
  }

  getFireballs() {
    return this.fireballs;
  }
}
