// Pauline (Princess) Character with Face Texture
class Pauline {
  constructor(x, y, faceTexture) {
    this.x = x;
    this.y = y;
    this.width = 24;
    this.height = 32;
    this.faceTexture = faceTexture;

    // Animation
    this.frame = 0;
    this.animCounter = 0;
    this.helpAnimY = 0;
    this.helpAnimDir = 1;
  }

  update() {
    // Animate "HELP!" gesture
    this.animCounter++;
    if (this.animCounter > 30) {
      this.helpAnimY += this.helpAnimDir;
      if (this.helpAnimY > 5 || this.helpAnimY < 0) {
        this.helpAnimDir *= -1;
      }
      if (this.animCounter > 60) {
        this.animCounter = 0;
      }
    }
  }

  draw(p5Instance) {
    const p = p5Instance;

    p.push();
    p.translate(this.x + this.width / 2, this.y + this.height / 2);

    // Dress - Pink/Red
    p.fill(255, 105, 180);
    p.noStroke();
    // Top of dress
    p.triangle(-8, 0, 8, 0, 0, -8);
    // Bottom of dress (bell shape)
    p.beginShape();
    p.vertex(-8, 0);
    p.vertex(-12, 15);
    p.vertex(12, 15);
    p.vertex(8, 0);
    p.endShape(p.CLOSE);

    // Arms - waving for help
    p.fill(255, 200, 150);
    p.push();
    p.translate(-10, -5);
    p.rotate(-0.3 - this.helpAnimY * 0.05);
    p.rect(-3, 0, 3, 12);
    p.pop();

    p.push();
    p.translate(10, -5);
    p.rotate(0.3 + this.helpAnimY * 0.05);
    p.rect(0, 0, 3, 12);
    p.pop();

    // Head/Face with texture
    p.fill(255, 200, 150);
    if (this.faceTexture && this.faceTexture.width > 0) {
      // Draw face texture
      p.push();
      p.imageMode(p.CENTER);
      p.image(this.faceTexture, 0, -14, 16, 16);
      p.pop();
    } else {
      // Default face
      p.ellipse(0, -14, 16, 16);
      // Eyes
      p.fill(0);
      p.ellipse(-3, -15, 2, 3);
      p.ellipse(3, -15, 2, 3);
      // Mouth (worried)
      p.noFill();
      p.stroke(0);
      p.arc(0, -12, 8, 6, 0, p.PI);
      p.noStroke();
    }

    // Hair - Long blonde hair
    p.fill(255, 215, 0);
    p.ellipse(-6, -18, 6, 12);
    p.ellipse(6, -18, 6, 12);
    p.ellipse(0, -20, 16, 8);

    // Crown/Tiara
    p.fill(255, 215, 0);
    p.stroke(255, 255, 0);
    p.strokeWeight(1);
    p.beginShape();
    p.vertex(-6, -22);
    p.vertex(-3, -25);
    p.vertex(0, -23);
    p.vertex(3, -25);
    p.vertex(6, -22);
    p.endShape();
    p.noStroke();

    p.pop();

    // "HELP!" text
    if (this.animCounter < 30) {
      p.push();
      p.fill(255, 255, 255);
      p.stroke(0);
      p.strokeWeight(2);
      p.textAlign(p.CENTER);
      p.textSize(10);
      p.text("HELP!", this.x + this.width / 2, this.y - 25 - this.helpAnimY);
      p.pop();
    }

    // Debug hitbox
    if (window.DEBUG) {
      p.noFill();
      p.stroke(255, 0, 255);
      p.rect(this.x, this.y, this.width, this.height);
    }
  }

  reset(x, y) {
    this.x = x;
    this.y = y;
    this.frame = 0;
    this.animCounter = 0;
  }
}
