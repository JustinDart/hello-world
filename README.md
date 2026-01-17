# Commodore 64 Emulator - TETRIS

A faithful recreation of the Commodore 64 experience with a fully functional Tetris game, featuring authentic 1970s-80s aesthetics and the classic C64 color palette.

## Features

- **Authentic Commodore 64 Look**: Complete with the iconic blue screen, beige computer casing, and CRT scanline effects
- **Classic Tetris Gameplay**: All 7 standard Tetrominos with proper rotation and collision detection
- **Retro Graphics**: Blocky pixel-perfect rendering using the authentic C64 color palette
- **Progressive Difficulty**: Speed increases every 10 lines cleared
- **Ghost Piece**: See where your piece will land
- **Next Piece Preview**: Plan your strategy ahead
- **Score Tracking**: Points, lines cleared, and level progression

## How to Play

### Running the Emulator

Simply open `index.html` in any modern web browser. No server or installation required!

```bash
# Option 1: Direct open
open index.html

# Option 2: Simple HTTP server
python3 -m http.server 8000
# Then visit: http://localhost:8000
```

### Controls

- **Arrow Keys**:
  - `←` / `→` : Move piece left/right
  - `↑` : Rotate piece clockwise
  - `↓` : Soft drop (move down faster)
- **SPACE**: Hard drop (instant drop)
- **ENTER**: Start game / Restart after game over

### Scoring

- **Soft Drop**: 1 point per row
- **Line Clear**:
  - Single: 100 × Level
  - Double: 300 × Level
  - Triple: 500 × Level
  - Tetris (4 lines): 800 × Level

### Difficulty

- **Level**: Increases every 10 lines cleared
- **Speed**: Gets faster with each level
- **Maximum Speed**: Level 10 and above

## About the Commodore 64

The Commodore 64, released in 1982 (though Commodore started in the 1970s with the PET), was one of the most popular home computers of all time. This emulator recreates the iconic experience:

- **Classic Boot Screen**: "64K RAM SYSTEM 38911 BASIC BYTES FREE"
- **BASIC Loading Commands**: "LOAD" and "RUN" just like the real thing
- **Authentic Color Palette**: The distinctive purple/blue screen
- **CRT Effects**: Scanlines for that authentic monitor look

## Technical Details

- Pure HTML5, CSS3, and JavaScript
- Canvas-based rendering for smooth gameplay
- Responsive keyboard controls
- No external dependencies required
- Works in all modern browsers

## Browser Compatibility

- Chrome/Edge: ✓
- Firefox: ✓
- Safari: ✓
- Opera: ✓

## Tips for Best Experience

1. Play in fullscreen mode for maximum immersion
2. Use a mechanical keyboard for that authentic typing feel
3. Adjust your monitor's color temperature for extra retro vibes
4. Challenge yourself to beat your high score!

## Credits

Inspired by the legendary Commodore 64 and the timeless Tetris created by Alexey Pajitnov in 1984.

---

**READY.**

*Press ENTER to start your journey back to the golden age of computing!*
