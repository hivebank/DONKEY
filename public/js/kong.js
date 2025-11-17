// Donkey Kong Character with Face Texture
class DonkeyKong {
  constructor(x, y, faceTexture) {
    this.x = x;
    this.y = y;
    this.width = 48;
    this.height = 56;
    this.faceTexture = faceTexture;

    // Animation
    this.frame = 0;
    this.animCounter = 0;
    this.chestPound = 0;
    this.throwBarrel = false;
    this.barrelCooldown = 0;
  }

  update() {
    this.animCounter++;

    // Chest pound animation
    if (this.animCounter % 120 < 20) {
      this.chestPound = Math.sin(this.animCounter * 0.5) * 2;
    } else {
      this.chestPound = 0;
    }

    // Barrel throwing
    if (this.barrelCooldown > 0) {
      this.barrelCooldown--;
    }

    // Trigger barrel throw periodically
    if (this.animCounter % 180 === 0 && this.barrelCooldown === 0) {
      this.throwBarrel = true;
      this.barrelCooldown = 60;
    } else {
      this.throwBarrel = false;
    }
  }

  draw(p5Instance) {
    const p = p5Instance;

    p.push();
    p.translate(this.x + this.width / 2, this.y + this.height / 2);

    // Body - Brown
    p.fill(139, 69, 19);
    p.noStroke();
    p.ellipse(0, 5, 40, 50);

    // Chest - Tan
    p.fill(210, 180, 140);
    p.ellipse(0, 5, 24, 30);

    // Arms
    p.fill(139, 69, 19);

    // Left arm
    p.push();
    p.translate(-18, 0);
    p.rotate(-0.5 + this.chestPound * 0.1);
    p.ellipse(0, 0, 12, 30);
    // Hand
    p.ellipse(-2, 12, 10, 10);
    p.pop();

    // Right arm
    p.push();
    p.translate(18, 0);
    p.rotate(0.5 - this.chestPound * 0.1);
    p.ellipse(0, 0, 12, 30);
    // Hand
    p.ellipse(2, 12, 10, 10);
    p.pop();

    // Legs
    p.fill(139, 69, 19);
    p.ellipse(-8, 25, 14, 20);
    p.ellipse(8, 25, 14, 20);

    // Feet
    p.fill(101, 67, 33);
    p.ellipse(-8, 32, 16, 10);
    p.ellipse(8, 32, 16, 10);

    // Head with face texture
    p.fill(139, 69, 19);
    p.ellipse(0, -18, 36, 40);

    // Face area - Tan
    p.fill(210, 180, 140);
    if (this.faceTexture && this.faceTexture.width > 0) {
      // Draw face texture
      p.push();
      p.imageMode(p.CENTER);
      p.image(this.faceTexture, 0, -18, 28, 28);
      p.pop();
    } else {
      // Default face
      p.ellipse(0, -16, 28, 32);

      // Eyes
      p.fill(255);
      p.ellipse(-6, -20, 10, 12);
      p.ellipse(6, -20, 10, 12);

      p.fill(0);
      const eyeX = this.animCounter % 200 < 100 ? 1 : -1;
      p.ellipse(-6 + eyeX, -20, 5, 6);
      p.ellipse(6 + eyeX, -20, 5, 6);

      // Nose
      p.fill(101, 67, 33);
      p.ellipse(0, -14, 8, 6);

      // Mouth (angry/mean look)
      p.fill(0);
      p.arc(0, -10, 12, 8, 0, p.PI);
    }

    // Ears
    p.fill(139, 69, 19);
    p.ellipse(-18, -18, 12, 16);
    p.ellipse(18, -18, 12, 16);

    // Red tie
    p.fill(255, 0, 0);
    p.beginShape();
    p.vertex(-4, -5);
    p.vertex(4, -5);
    p.vertex(3, 10);
    p.vertex(0, 8);
    p.vertex(-3, 10);
    p.endShape(p.CLOSE);

    // Letters "DK" on tie
    p.fill(255, 255, 0);
    p.textAlign(p.CENTER);
    p.textSize(8);
    p.text("DK", 0, 4);

    p.pop();

    // Barrel in hand when throwing
    if (this.throwBarrel) {
      p.push();
      p.fill(139, 69, 19);
      p.stroke(101, 67, 33);
      p.strokeWeight(2);
      const barrelX = this.x + this.width / 2 + 25;
      const barrelY = this.y + 10;
      p.rect(barrelX, barrelY, 16, 20, 4);
      p.line(barrelX, barrelY + 5, barrelX + 16, barrelY + 5);
      p.line(barrelX, barrelY + 15, barrelX + 16, barrelY + 15);
      p.pop();
    }

    // Debug hitbox
    if (window.DEBUG) {
      p.noFill();
      p.stroke(255, 0, 0);
      p.rect(this.x, this.y, this.width, this.height);
    }
  }

  shouldThrowBarrel() {
    return this.throwBarrel;
  }

  reset(x, y) {
    this.x = x;
    this.y = y;
    this.frame = 0;
    this.animCounter = 0;
  }
}
