# 🦍 DONKEY KONG - P5.js & Three.js Edition

A complete carbon copy of the classic Donkey Kong arcade game with a unique twist - upload custom face pictures for Mario, Pauline, and Donkey Kong! Built with p5.js and three.js for modern web browsers.

![Donkey Kong](https://img.shields.io/badge/Game-Donkey%20Kong-red)
![License](https://img.shields.io/badge/License-MIT-blue)
![Platform](https://img.shields.io/badge/Platform-Web-green)

## 🎮 Features

### Core Gameplay
- **All 4 Classic Levels**:
  - Level 1 (25m): Barrel stage
  - Level 2 (50m): Conveyor belt/pie factory stage
  - Level 3 (75m): Elevator stage
  - Level 4 (100m): Rivet stage

- **Complete Game Mechanics**:
  - Climbing ladders
  - Jumping over barrels
  - Hammer power-ups
  - Fireball enemies
  - Scoring system with bonus timer
  - Lives system
  - High score tracking with local storage

### Unique Features
- 🎭 **Face Upload System**: Upload your own photos for the characters!
  - Mario (the hero)
  - Pauline (the princess)
  - Donkey Kong (the ape)
  - Images are automatically processed and mapped to character faces

- 📱 **Mobile Compatible**:
  - Touch controls for mobile devices
  - Responsive design for all screen sizes
  - Virtual D-pad and jump button

- 🎨 **Authentic Arcade Style**:
  - Colorful graphics
  - Retro pixel-perfect animations
  - Classic arcade sound effects
  - CRT-style visual effects

## 🚀 Quick Start

### Local Development

1. **Clone the repository**:
   ```bash
   git clone <your-repo-url>
   cd DONKEY
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Run the server**:
   ```bash
   npm start
   ```
   Or use the start script:
   ```bash
   ./start.sh
   ```

4. **Open in browser**:
   ```
   http://localhost:3000
   ```

## ☁️ Deploy to Railway.com

This game is ready for deployment on Railway.com!

### Method 1: Railway CLI

1. **Install Railway CLI**:
   ```bash
   npm i -g @railway/cli
   ```

2. **Login to Railway**:
   ```bash
   railway login
   ```

3. **Initialize and deploy**:
   ```bash
   railway init
   railway up
   ```

### Method 2: GitHub Integration

1. **Push to GitHub**:
   ```bash
   git add .
   git commit -m "Initial commit: Donkey Kong game"
   git push origin main
   ```

2. **Connect to Railway**:
   - Go to [railway.app](https://railway.app)
   - Click "New Project"
   - Select "Deploy from GitHub repo"
   - Choose your repository
   - Railway will automatically detect the configuration

3. **Configuration**:
   - Railway will automatically:
     - Run `npm install`
     - Execute `start.sh`
     - Expose the port from `process.env.PORT`

4. **Access your game**:
   - Railway will provide a public URL
   - Share it with friends!

## 🎯 How to Play

### Controls

#### Keyboard (Desktop)
- **Arrow Keys** or **WASD**: Move left/right, climb up/down ladders
- **Spacebar**: Jump
- **ESC**: Pause game

#### Touch Controls (Mobile)
- **D-Pad**: Move and climb
- **Jump Button**: Jump over obstacles

### Gameplay

1. **Upload Faces** (optional):
   - Upload photos for Mario, Pauline, and Donkey Kong
   - Or skip to use default character faces

2. **Objective**:
   - Navigate through platforms and ladders
   - Avoid barrels and fireballs
   - Collect hammers to smash barrels
   - Reach Pauline at the top (Levels 1-3)
   - Remove all rivets (Level 4)

3. **Scoring**:
   - Jumping over barrels: 100 points
   - Smashing barrels with hammer: 500 points
   - Collecting items: 100 points
   - Level completion bonus: Based on remaining time

4. **Lives**:
   - Start with 3 lives
   - Lose a life when hit by barrels or fireballs
   - Game over when all lives are lost

## 🛠️ Technical Details

### Architecture

```
DONKEY/
├── public/
│   ├── index.html          # Main HTML file
│   ├── css/
│   │   └── style.css       # Arcade-style CSS
│   └── js/
│       ├── main.js         # p5.js initialization
│       ├── game.js         # Core game logic
│       ├── levels.js       # All 4 level definitions
│       ├── player.js       # Mario character
│       ├── kong.js         # Donkey Kong character
│       ├── pauline.js      # Pauline character
│       ├── barrel.js       # Barrel enemies
│       ├── fireball.js     # Fireball enemies
│       ├── hammer.js       # Hammer power-up
│       ├── faceUpload.js   # Face upload system
│       ├── highscores.js   # High score management
│       └── audio.js        # Sound effects
├── server.js               # Express server
├── package.json            # Dependencies
├── start.sh                # Start script
└── README.md              # This file
```

### Technologies

- **Frontend**:
  - [p5.js](https://p5js.org/) - 2D graphics rendering
  - [Three.js](https://threejs.org/) - 3D face texture mapping
  - HTML5 Canvas
  - Web Audio API for sound effects
  - LocalStorage for high scores

- **Backend**:
  - Node.js
  - Express.js for serving static files

### Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🎨 Customization

### Adding New Levels

Edit `public/js/levels.js` and add a new level method:

```javascript
createLevel5_Custom() {
  return {
    name: "125m",
    number: 5,
    platforms: [...],
    ladders: [...],
    // ... other level data
  };
}
```

### Adjusting Difficulty

In `public/js/game.js`, modify:
- `this.lives = 3` - Starting lives
- `this.bonus = 5000` - Starting bonus
- In `barrel.js`: `this.vx = 2` - Barrel speed
- In `player.js`: `this.speed = 3` - Player speed

### Custom Sound Effects

Edit `public/js/audio.js` to modify the sound configurations:

```javascript
this.soundConfigs = {
  jump: { freq: 400, duration: 0.1, type: 'square' },
  // ... modify frequencies and durations
};
```

## 🐛 Troubleshooting

### Game doesn't start
- Check browser console for errors
- Ensure you're using a modern browser
- Try refreshing the page

### Face upload not working
- Ensure you're uploading image files (PNG, JPG, GIF)
- Images are automatically resized to 128x128
- You can skip upload to use default faces

### Mobile controls not responding
- Make sure you're on a touch device
- Try refreshing the page
- Check that JavaScript is enabled

## 📝 License

MIT License - Feel free to use and modify!

## 🙏 Credits

- Original Donkey Kong by Nintendo (1981)
- Created with p5.js and Three.js
- Arcade font: Press Start 2P

## 🚀 Future Enhancements

- [ ] Additional sound effects and music
- [ ] Animated intro sequence
- [ ] Multiplayer support
- [ ] Leaderboard with backend
- [ ] Additional bonus stages
- [ ] Customizable difficulty settings

## 📞 Support

For issues or questions:
1. Check the browser console for errors
2. Ensure all dependencies are installed
3. Try clearing browser cache
4. Open an issue on GitHub

---

**Enjoy the game!** 🎮🦍🍌
