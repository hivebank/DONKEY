// Mario Player Character with Face Texture
class Player {
  constructor(x, y, faceTexture) {
    this.x = x;
    this.y = y;
    this.width = 24;
    this.height = 32;
    this.vx = 0;
    this.vy = 0;
    this.speed = 3;
    this.jumpPower = 12;
    this.gravity = 0.6;
    this.onGround = false;
    this.climbing = false;
    this.onLadder = false;
    this.direction = 1; // 1 = right, -1 = left
    this.frame = 0;
    this.animCounter = 0;

    // Face texture
    this.faceTexture = faceTexture;

    // Hammer power-up
    this.hasHammer = false;
    this.hammerTimer = 0;
    this.hammerDuration = 600; // 10 seconds at 60fps
    this.hammerSwing = 0;

    // Animation
    this.walkCycle = 0;

    // Input state
    this.keys = {
      left: false,
      right: false,
      up: false,
      down: false,
      jump: false
    };
  }

  update(platforms, ladders, hammers) {
    // Handle input
    this.handleMovement();

    // Apply gravity
    if (!this.climbing && !this.onGround) {
      this.vy += this.gravity;
    }

    // Limit fall speed
    if (this.vy > 15) this.vy = 15;

    // Update position
    this.x += this.vx;
    this.y += this.vy;

    // Check ladder collision
    this.checkLadderCollision(ladders);

    // Check platform collision
    this.onGround = false;
    this.checkPlatformCollision(platforms);

    // Check hammer pickup
    this.checkHammerPickup(hammers);

    // Update hammer timer
    if (this.hasHammer) {
      this.hammerTimer--;
      this.hammerSwing = (this.hammerSwing + 0.2) % (Math.PI * 2);
      if (this.hammerTimer <= 0) {
        this.hasHammer = false;
      }
    }

    // Animation
    if (this.vx !== 0) {
      this.animCounter++;
      if (this.animCounter > 8) {
        this.frame = (this.frame + 1) % 2;
        this.animCounter = 0;
      }
    } else {
      this.frame = 0;
    }

    // Boundary check
    if (this.x < 0) this.x = 0;
    if (this.x > 800 - this.width) this.x = 800 - this.width;
  }

  handleMovement() {
    // Horizontal movement
    if (this.keys.left && !this.climbing) {
      this.vx = -this.speed;
      this.direction = -1;
      if (this.onGround && this.frame % 10 === 0) {
        audioManager.playWalk();
      }
    } else if (this.keys.right && !this.climbing) {
      this.vx = this.speed;
      this.direction = 1;
      if (this.onGround && this.frame % 10 === 0) {
        audioManager.playWalk();
      }
    } else if (!this.climbing) {
      this.vx = 0;
    }

    // Climbing
    if (this.climbing) {
      this.vx = 0;
      this.vy = 0;

      if (this.keys.up) {
        this.vy = -2;
        if (this.frame % 15 === 0) {
          audioManager.playClimb();
        }
      } else if (this.keys.down) {
        this.vy = 2;
        if (this.frame % 15 === 0) {
          audioManager.playClimb();
        }
      }
    }

    // Jumping
    if (this.keys.jump && this.onGround && !this.climbing) {
      this.vy = -this.jumpPower;
      this.onGround = false;
      audioManager.playJump();
    }
  }

  checkPlatformCollision(platforms) {
    for (let platform of platforms) {
      // Only check if moving down or standing
      if (this.vy >= 0) {
        if (this.x + this.width > platform.x &&
            this.x < platform.x + platform.width &&
            this.y + this.height >= platform.y &&
            this.y + this.height <= platform.y + platform.height + 10) {

          this.y = platform.y - this.height;
          this.vy = 0;
          this.onGround = true;
          this.climbing = false;
        }
      }
    }
  }

  checkLadderCollision(ladders) {
    this.onLadder = false;

    for (let ladder of ladders) {
      const playerCenterX = this.x + this.width / 2;
      const playerBottom = this.y + this.height;

      if (playerCenterX > ladder.x &&
          playerCenterX < ladder.x + ladder.width &&
          this.y < ladder.y + ladder.height &&
          playerBottom > ladder.y) {

        this.onLadder = true;

        if (this.keys.up || this.keys.down) {
          this.climbing = true;
          // Center player on ladder
          this.x = ladder.x + ladder.width / 2 - this.width / 2;
        }
        break;
      }
    }

    if (!this.onLadder) {
      this.climbing = false;
    }
  }

  checkHammerPickup(hammers) {
    for (let hammer of hammers) {
      if (!hammer.pickedUp &&
          this.x < hammer.x + hammer.width &&
          this.x + this.width > hammer.x &&
          this.y < hammer.y + hammer.height &&
          this.y + this.height > hammer.y) {

        this.hasHammer = true;
        this.hammerTimer = this.hammerDuration;
        hammer.pickedUp = true;
        audioManager.playHammer();
      }
    }
  }

  canSmashBarrel() {
    return this.hasHammer;
  }

  draw(p5Instance) {
    const p = p5Instance;

    p.push();
    p.translate(this.x + this.width / 2, this.y + this.height / 2);

    // Flip for direction
    if (this.direction === -1) {
      p.scale(-1, 1);
    }

    // Body - Red overalls
    p.fill(255, 0, 0);
    p.noStroke();
    p.rect(-10, -5, 20, 20);

    // Legs - Blue pants
    p.fill(0, 0, 255);
    p.rect(-8, 10, 6, 8);
    p.rect(2, 10, 6, 8);

    // Arms
    p.fill(255, 200, 150);
    p.rect(-12, -2, 4, 12);
    p.rect(8, -2, 4, 12);

    // Head/Face with texture
    p.fill(255, 200, 150);
    if (this.faceTexture && this.faceTexture.width > 0) {
      // Draw face texture
      p.push();
      p.imageMode(p.CENTER);
      p.image(this.faceTexture, 0, -12, 16, 16);
      p.pop();
    } else {
      // Default face
      p.ellipse(0, -12, 16, 16);
      // Eyes
      p.fill(0);
      p.ellipse(-3, -13, 2, 2);
      p.ellipse(3, -13, 2, 2);
    }

    // Cap - Red
    p.fill(255, 0, 0);
    p.arc(0, -16, 18, 12, p.PI, 0);

    // Mustache
    p.fill(101, 67, 33);
    p.rect(-6, -8, 12, 3);

    // Hammer
    if (this.hasHammer) {
      p.push();
      p.translate(8, 0);
      p.rotate(Math.sin(this.hammerSwing) * 0.5);

      // Handle
      p.fill(139, 69, 19);
      p.rect(-2, 0, 4, 20);

      // Head
      p.fill(128, 128, 128);
      p.rect(-6, -8, 12, 8);

      p.pop();
    }

    p.pop();

    // Debug hitbox
    if (window.DEBUG) {
      p.noFill();
      p.stroke(0, 255, 0);
      p.rect(this.x, this.y, this.width, this.height);
    }
  }

  reset(x, y) {
    this.x = x;
    this.y = y;
    this.vx = 0;
    this.vy = 0;
    this.climbing = false;
    this.onGround = false;
    this.hasHammer = false;
    this.hammerTimer = 0;
  }

  getHammerHitbox() {
    if (!this.hasHammer) return null;

    return {
      x: this.x + (this.direction === 1 ? this.width : -20),
      y: this.y,
      width: 20,
      height: 30
    };
  }
}
