// High Score Management System
class HighScoreManager {
  constructor() {
    this.storageKey = 'donkeyKongHighScores';
    this.maxScores = 10;
    this.scores = this.loadScores();
  }

  loadScores() {
    try {
      const stored = localStorage.getItem(this.storageKey);
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (e) {
      console.error('Error loading high scores:', e);
    }

    // Default high scores
    return [
      { name: 'DK', score: 50000 },
      { name: 'MARIO', score: 40000 },
      { name: 'LUIGI', score: 30000 },
      { name: 'PEACH', score: 20000 },
      { name: 'TOAD', score: 10000 }
    ];
  }

  saveScores() {
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(this.scores));
    } catch (e) {
      console.error('Error saving high scores:', e);
    }
  }

  addScore(name, score) {
    this.scores.push({ name: name.toUpperCase().substring(0, 10), score });
    this.scores.sort((a, b) => b.score - a.score);
    this.scores = this.scores.slice(0, this.maxScores);
    this.saveScores();
  }

  isHighScore(score) {
    if (this.scores.length < this.maxScores) return true;
    return score > this.scores[this.scores.length - 1].score;
  }

  getScores() {
    return [...this.scores];
  }

  displayScores(elementId) {
    const element = document.getElementById(elementId);
    if (!element) return;

    let html = '<div style="text-align: left; display: inline-block;">';
    this.scores.forEach((score, index) => {
      const rank = (index + 1).toString().padStart(2, '0');
      const name = score.name.padEnd(10, '.');
      const points = score.score.toString().padStart(6, '0');
      html += `<div style="margin: 5px 0; color: ${index < 3 ? '#ffff00' : '#00ff00'};">`;
      html += `${rank}. ${name} ${points}`;
      html += `</div>`;
    });
    html += '</div>';

    element.innerHTML = html;
  }
}

// Global instance
const highScoreManager = new HighScoreManager();
