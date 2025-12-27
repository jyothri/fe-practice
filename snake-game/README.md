# Snake Game

A classic Snake game built with vanilla HTML, CSS, and JavaScript. Navigate the snake around a 15x15 grid, eat apples to grow, and avoid hitting the walls or yourself!

## Features

- 15x15 grid layout
- Keyboard controls (Arrow keys or WASD)
- Snake starts with length of 3
- Random apple spawning
- Score tracking
- Collision detection (walls and self)
- Game over screen with restart button
- Smooth animations and modern UI

## How to Play

1. Open `index.html` in your web browser
2. Press any arrow key (or WASD) to start the game
3. Use the arrow keys or WASD to control the snake:
   - **↑** or **W**: Move Up
   - **↓** or **S**: Move Down
   - **←** or **A**: Move Left
   - **→** or **D**: Move Right
4. Eat the red apples to grow longer and increase your score
5. Avoid hitting the walls or your own body
6. When the game ends, click "Play Again" to restart

## Game Rules

- The snake moves continuously in the current direction
- Each apple eaten increases your score by 1 and adds one segment to the snake
- The game ends if the snake hits a wall
- The game ends if the snake runs into itself
- You cannot reverse direction (e.g., if moving right, you can't immediately go left)

## Installation

No installation required! Simply:

1. Clone or download this repository
2. Open `index.html` in any modern web browser
3. Start playing!

## File Structure

```
snake-game/
├── index.html      # Main HTML structure
├── styles.css      # Game styling and animations
├── game.js         # Core game logic
├── PLAN.md         # Implementation plan
└── README.md       # This file
```

## Technical Details

- **Grid Size**: 15x15 cells
- **Initial Snake Length**: 3 segments
- **Starting Position**: Center of grid (7,7)
- **Game Speed**: 150ms per move (constant)
- **Coordinate System**: (0,0) at top-left, (14,14) at bottom-right

## Browser Compatibility

This game works in all modern browsers:
- Chrome (recommended)
- Firefox
- Safari
- Edge

## Future Enhancements

Possible features for future versions:
- High score tracking with localStorage
- Multiple difficulty levels
- Sound effects
- Pause functionality
- Speed increase as score grows
- Mobile touch controls
- Special power-up apples

## License

This is a practice project and is free to use for educational purposes.

## Author

Created as a frontend practice project.
