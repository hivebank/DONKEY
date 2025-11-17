// Level Definitions for Donkey Kong
class LevelManager {
  constructor() {
    this.currentLevel = 1;
    this.levels = this.createLevels();
  }

  createLevels() {
    return [
      this.createLevel1_Barrels(),
      this.createLevel2_Conveyors(),
      this.createLevel3_Elevators(),
      this.createLevel4_Rivets()
    ];
  }

  // Level 1: 25m - Classic Barrel Stage
  createLevel1_Barrels() {
    return {
      name: "25m",
      number: 1,
      backgroundColor: [0, 0, 0],
      platforms: [
        // Bottom platform
        { x: 50, y: 550, width: 700, height: 15, color: [255, 0, 0], slope: 0 },

        // Second platform (slanted)
        { x: 100, y: 470, width: 650, height: 15, color: [0, 150, 255], slope: -0.05 },

        // Third platform (slanted)
        { x: 50, y: 390, width: 650, height: 15, color: [255, 0, 255], slope: 0.05 },

        // Fourth platform (slanted)
        { x: 100, y: 310, width: 650, height: 15, color: [255, 255, 0], slope: -0.05 },

        // Fifth platform (slanted)
        { x: 50, y: 230, width: 650, height: 15, color: [0, 255, 0], slope: 0.05 },

        // Top platform (Pauline's platform)
        { x: 50, y: 150, width: 250, height: 15, color: [255, 128, 0], slope: 0 },
        { x: 500, y: 150, width: 250, height: 15, color: [255, 128, 0], slope: 0 }
      ],
      ladders: [
        // Right side ladders
        { x: 680, y: 470, width: 20, height: 80 },
        { x: 80, y: 390, width: 20, height: 80 },
        { x: 680, y: 310, width: 20, height: 80 },
        { x: 80, y: 230, width: 20, height: 80 },

        // Broken ladders (shorter)
        { x: 400, y: 495, width: 20, height: 55 },
        { x: 300, y: 335, width: 20, height: 55 },

        // Top platform access
        { x: 280, y: 150, width: 20, height: 80 }
      ],
      hammers: [
        { x: 80, y: 430 },
        { x: 650, y: 270 }
      ],
      fireballSpawns: [
        { x: 400, y: 530, interval: 300 }
      ],
      playerStart: { x: 100, y: 500 },
      kongPosition: { x: 120, y: 80 },
      paulinePosition: { x: 380, y: 110 },
      winCondition: { type: 'reach', x: 380, y: 110, width: 80, height: 50 }
    };
  }

  // Level 2: 50m - Conveyor Belt/Pie Factory Stage
  createLevel2_Conveyors() {
    return {
      name: "50m",
      number: 2,
      backgroundColor: [10, 0, 30],
      platforms: [
        // Bottom platforms with conveyors
        { x: 50, y: 550, width: 150, height: 15, color: [255, 0, 0], conveyor: 'left' },
        { x: 200, y: 550, width: 150, height: 15, color: [255, 0, 0], conveyor: 'right' },
        { x: 350, y: 550, width: 150, height: 15, color: [255, 0, 0], conveyor: 'left' },
        { x: 500, y: 550, width: 250, height: 15, color: [255, 0, 0], conveyor: 'right' },

        // Second level
        { x: 50, y: 450, width: 200, height: 15, color: [0, 150, 255], conveyor: 'right' },
        { x: 300, y: 450, width: 200, height: 15, color: [0, 150, 255], conveyor: 'left' },
        { x: 550, y: 450, width: 200, height: 15, color: [0, 150, 255], conveyor: 'right' },

        // Third level
        { x: 100, y: 350, width: 600, height: 15, color: [255, 255, 0], slope: 0 },

        // Fourth level
        { x: 50, y: 250, width: 700, height: 15, color: [0, 255, 0], slope: 0 },

        // Top platform
        { x: 300, y: 150, width: 200, height: 15, color: [255, 128, 0], slope: 0 }
      ],
      ladders: [
        { x: 180, y: 450, width: 20, height: 100 },
        { x: 520, y: 450, width: 20, height: 100 },
        { x: 120, y: 350, width: 20, height: 100 },
        { x: 650, y: 350, width: 20, height: 100 },
        { x: 370, y: 250, width: 20, height: 100 },
        { x: 350, y: 150, width: 20, height: 100 }
      ],
      hammers: [
        { x: 100, y: 410 },
        { x: 600, y: 210 }
      ],
      fireballSpawns: [
        { x: 100, y: 530, interval: 250 },
        { x: 700, y: 530, interval: 250 }
      ],
      playerStart: { x: 100, y: 500 },
      kongPosition: { x: 350, y: 80 },
      paulinePosition: { x: 360, y: 110 },
      winCondition: { type: 'reach', x: 340, y: 110, width: 80, height: 50 }
    };
  }

  // Level 3: 75m - Elevator Stage
  createLevel3_Elevators() {
    return {
      name: "75m",
      number: 3,
      backgroundColor: [0, 10, 20],
      platforms: [
        // Bottom
        { x: 50, y: 550, width: 700, height: 15, color: [255, 0, 0], slope: 0 },

        // Left platforms
        { x: 50, y: 450, width: 150, height: 15, color: [0, 150, 255], slope: 0 },
        { x: 50, y: 350, width: 150, height: 15, color: [255, 255, 0], slope: 0 },

        // Right platforms
        { x: 600, y: 450, width: 150, height: 15, color: [0, 150, 255], slope: 0 },
        { x: 600, y: 350, width: 150, height: 15, color: [255, 255, 0], slope: 0 },

        // Center platforms
        { x: 300, y: 400, width: 200, height: 15, color: [255, 0, 255], slope: 0 },
        { x: 250, y: 280, width: 300, height: 15, color: [0, 255, 255], slope: 0 },

        // Top platform
        { x: 300, y: 150, width: 200, height: 15, color: [255, 128, 0], slope: 0 }
      ],
      ladders: [
        { x: 180, y: 450, width: 20, height: 100 },
        { x: 120, y: 350, width: 20, height: 100 },
        { x: 620, y: 450, width: 20, height: 100 },
        { x: 680, y: 350, width: 20, height: 100 },
        { x: 270, y: 280, width: 20, height: 70 },
        { x: 510, y: 280, width: 20, height: 70 },
        { x: 350, y: 150, width: 20, height: 130 }
      ],
      hammers: [
        { x: 120, y: 410 },
        { x: 450, y: 240 }
      ],
      fireballSpawns: [
        { x: 400, y: 530, interval: 200 }
      ],
      elevators: [
        { x: 280, startY: 450, endY: 280, width: 40, speed: 1.5 },
        { x: 480, startY: 280, endY: 450, width: 40, speed: 1.5 }
      ],
      playerStart: { x: 100, y: 500 },
      kongPosition: { x: 350, y: 80 },
      paulinePosition: { x: 360, y: 110 },
      winCondition: { type: 'reach', x: 340, y: 110, width: 80, height: 50 }
    };
  }

  // Level 4: 100m - Rivet Stage (Final)
  createLevel4_Rivets() {
    return {
      name: "100m",
      number: 4,
      backgroundColor: [20, 0, 0],
      platforms: [
        // Bottom platform
        { x: 50, y: 550, width: 700, height: 15, color: [255, 0, 0], slope: 0 },

        // Main structure - platforms around perimeter
        { x: 50, y: 450, width: 150, height: 15, color: [0, 150, 255], slope: 0 },
        { x: 600, y: 450, width: 150, height: 15, color: [0, 150, 255], slope: 0 },

        { x: 50, y: 350, width: 150, height: 15, color: [255, 255, 0], slope: 0 },
        { x: 600, y: 350, width: 150, height: 15, color: [255, 255, 0], slope: 0 },

        // Top structure (where Kong stands)
        { x: 200, y: 250, width: 400, height: 15, color: [0, 255, 0], slope: 0 },

        // Center platforms (will collapse)
        { x: 200, y: 450, width: 200, height: 15, color: [255, 128, 0], removable: true },
        { x: 400, y: 450, width: 200, height: 15, color: [255, 128, 0], removable: true },

        { x: 200, y: 350, width: 200, height: 15, color: [128, 255, 0], removable: true },
        { x: 400, y: 350, width: 200, height: 15, color: [128, 255, 0], removable: true }
      ],
      ladders: [
        { x: 180, y: 450, width: 20, height: 100 },
        { x: 620, y: 450, width: 20, height: 100 },
        { x: 120, y: 350, width: 20, height: 100 },
        { x: 680, y: 350, width: 20, height: 100 },
        { x: 380, y: 350, width: 20, height: 100 },
        { x: 220, y: 250, width: 20, height: 100 },
        { x: 560, y: 250, width: 20, height: 100 }
      ],
      hammers: [
        { x: 100, y: 410 },
        { x: 650, y: 310 }
      ],
      rivets: [
        { x: 210, y: 445, removed: false },
        { x: 390, y: 445, removed: false },
        { x: 580, y: 445, removed: false },
        { x: 210, y: 345, removed: false },
        { x: 390, y: 345, removed: false },
        { x: 580, y: 345, removed: false }
      ],
      fireballSpawns: [
        { x: 300, y: 530, interval: 180 },
        { x: 500, y: 530, interval: 180 }
      ],
      playerStart: { x: 100, y: 500 },
      kongPosition: { x: 370, y: 180 },
      paulinePosition: { x: 360, y: 210 },
      winCondition: { type: 'rivets', requiredRivets: 6 }
    };
  }

  getLevel(levelNumber) {
    const index = (levelNumber - 1) % this.levels.length;
    return this.levels[index];
  }

  getCurrentLevel() {
    return this.getLevel(this.currentLevel);
  }

  nextLevel() {
    this.currentLevel++;
    return this.getCurrentLevel();
  }

  reset() {
    this.currentLevel = 1;
  }

  drawPlatform(p, platform) {
    p.push();
    p.fill(platform.color[0], platform.color[1], platform.color[2]);
    p.noStroke();

    if (platform.slope) {
      // Draw slanted platform
      const slopeHeight = platform.width * Math.abs(platform.slope) * 10;
      p.beginShape();
      if (platform.slope > 0) {
        p.vertex(platform.x, platform.y);
        p.vertex(platform.x + platform.width, platform.y - slopeHeight);
        p.vertex(platform.x + platform.width, platform.y - slopeHeight + platform.height);
        p.vertex(platform.x, platform.y + platform.height);
      } else {
        p.vertex(platform.x, platform.y - slopeHeight);
        p.vertex(platform.x + platform.width, platform.y);
        p.vertex(platform.x + platform.width, platform.y + platform.height);
        p.vertex(platform.x, platform.y - slopeHeight + platform.height);
      }
      p.endShape(p.CLOSE);
    } else {
      // Regular platform
      p.rect(platform.x, platform.y, platform.width, platform.height);
    }

    // Conveyor belt animation
    if (platform.conveyor) {
      p.stroke(255);
      p.strokeWeight(2);
      const offset = (p.frameCount * 2) % 20;
      for (let i = 0; i < platform.width; i += 20) {
        const x = platform.x + i + (platform.conveyor === 'right' ? offset : -offset);
        if (x >= platform.x && x <= platform.x + platform.width) {
          p.line(x, platform.y + 2, x + 10, platform.y + 2);
        }
      }
    }

    p.pop();
  }

  drawLadder(p, ladder) {
    p.push();
    p.stroke(255, 200, 0);
    p.strokeWeight(3);

    // Ladder sides
    p.line(ladder.x + 3, ladder.y, ladder.x + 3, ladder.y + ladder.height);
    p.line(ladder.x + ladder.width - 3, ladder.y, ladder.x + ladder.width - 3, ladder.y + ladder.height);

    // Ladder rungs
    p.strokeWeight(2);
    for (let y = ladder.y; y < ladder.y + ladder.height; y += 12) {
      p.line(ladder.x + 3, y, ladder.x + ladder.width - 3, y);
    }

    p.pop();
  }

  drawRivet(p, rivet) {
    if (rivet.removed) return;

    p.push();
    p.fill(255, 255, 0);
    p.stroke(255, 128, 0);
    p.strokeWeight(2);
    p.ellipse(rivet.x, rivet.y, 12, 12);

    // Highlight
    p.fill(255, 255, 200);
    p.noStroke();
    p.ellipse(rivet.x - 2, rivet.y - 2, 4, 4);

    p.pop();
  }
}
