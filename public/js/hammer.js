// Hammer Power-up
class Hammer {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.width = 20;
    this.height = 24;
    this.pickedUp = false;
    this.frame = 0;
    this.animCounter = 0;
    this.bobY = 0;
    this.bobDir = 0.1;
  }

  update() {
    if (this.pickedUp) return;

    // Bobbing animation
    this.bobY += this.bobDir;
    if (this.bobY > 5 || this.bobY < 0) {
      this.bobDir *= -1;
    }

    // Sparkle animation
    this.animCounter++;
    if (this.animCounter > 10) {
      this.frame = (this.frame + 1) % 4;
      this.animCounter = 0;
    }
  }

  draw(p5Instance) {
    if (this.pickedUp) return;

    const p = p5Instance;

    p.push();
    p.translate(this.x + this.width / 2, this.y + this.height / 2 - this.bobY);

    // Hammer handle
    p.fill(139, 69, 19);
    p.noStroke();
    p.rect(-3, -2, 6, 24);

    // Hammer head
    p.fill(192, 192, 192);
    p.stroke(128, 128, 128);
    p.strokeWeight(2);
    p.rect(-10, -12, 20, 12);

    // Sparkle effect
    if (this.frame < 2) {
      p.fill(255, 255, 0);
      p.noStroke();
      p.push();
      p.translate(8, -8);
      p.rotate(this.frame * p.PI / 4);
      p.rect(-2, -6, 4, 12);
      p.rect(-6, -2, 12, 4);
      p.pop();
    }

    p.pop();

    // Debug hitbox
    if (window.DEBUG) {
      p.noFill();
      p.stroke(0, 255, 255);
      p.rect(this.x, this.y, this.width, this.height);
    }
  }
}

// Hammer Manager
class HammerManager {
  constructor() {
    this.hammers = [];
  }

  spawn(x, y) {
    this.hammers.push(new Hammer(x, y));
  }

  update() {
    for (let hammer of this.hammers) {
      hammer.update();
    }
  }

  draw(p5Instance) {
    for (let hammer of this.hammers) {
      hammer.draw(p5Instance);
    }
  }

  getHammers() {
    return this.hammers.filter(h => !h.pickedUp);
  }

  reset() {
    this.hammers = [];
  }
}
