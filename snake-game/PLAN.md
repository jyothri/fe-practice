# Snake Game - Implementation Plan

## Project Overview
A classic Snake game built with vanilla HTML, CSS, and JavaScript featuring a 15x15 grid, keyboard controls, collision detection, and score tracking.

## Requirements Summary
- 15x15 grid layout
- Snake controlled with arrow keys (or WASD)
- Snake starts with length of 3
- Random apple spawning (one at a time)
- Apple collection increases score and snake length
- Score display
- Game ends on body collision
- Game ends on border collision
- Restart button after game over
- Constant moderate speed

## Technical Architecture

### File Structure
```
snake-game/
├── index.html          # Main HTML file
├── styles.css          # Game styling
├── game.js            # Core game logic
└── README.md          # Project documentation
```

### Technology Stack
- **HTML5**: Structure and canvas/grid rendering
- **CSS3**: Styling and layout
- **Vanilla JavaScript**: Game logic and event handling

## Implementation Plan

### 1. HTML Structure (index.html)
- Create basic HTML5 document structure
- Add game container
- Create 15x15 grid using div elements or HTML5 Canvas
- Add score display element
- Add game over overlay with restart button
- Link CSS and JS files

**Decision**: Use CSS Grid for the 15x15 grid layout (cleaner DOM manipulation than Canvas for this use case)

### 2. CSS Styling (styles.css)
- Style the game container and grid
- Define cell styles (empty, snake head, snake body, apple)
- Style score display
- Style game over overlay and restart button
- Add responsive centering
- Color scheme:
  - Grid background: Light gray/white
  - Snake: Green gradient (head slightly different)
  - Apple: Red
  - Border: Dark color

### 3. Game Logic (game.js)

#### 3.1 Game State Management
```javascript
- Grid size: 15x15
- Snake: Array of {x, y} coordinates
- Direction: Current movement direction
- Apple: {x, y} coordinate
- Score: Number
- Game active: Boolean
- Game speed: 150ms interval (moderate speed)
```

#### 3.2 Core Functions

**Initialization**
- `initGame()`: Set up initial game state
  - Create snake at center with length 3
  - Set initial direction (e.g., right)
  - Spawn first apple
  - Reset score to 0
  - Attach event listeners

**Game Loop**
- `gameLoop()`: Main game loop (runs every 150ms)
  - Move snake in current direction
  - Check collisions
  - Update display

**Snake Movement**
- `moveSnake()`: Update snake position
  - Add new head position based on direction
  - Remove tail (unless apple was eaten)
  - Update snake array

**Collision Detection**
- `checkWallCollision()`: Check if head hit borders
  - Return true if x < 0 or x >= 15 or y < 0 or y >= 15
- `checkSelfCollision()`: Check if head hit body
  - Compare head position with all body segments
- `checkAppleCollision()`: Check if head hit apple
  - If yes: increase score, grow snake, spawn new apple

**Apple Management**
- `spawnApple()`: Generate random position
  - Random x: 0-14
  - Random y: 0-14
  - Ensure position is not occupied by snake
  - If occupied, generate new random position

**Rendering**
- `renderGrid()`: Update visual display
  - Clear all cells
  - Draw snake (different style for head)
  - Draw apple
  - Update score display

**Input Handling**
- `handleKeyPress(event)`: Process keyboard input
  - Arrow keys: UP, DOWN, LEFT, RIGHT
  - Alternative: W, A, S, D
  - Prevent reverse direction (can't go left if moving right)
  - Update direction variable

**Game Over**
- `endGame()`: Handle game over state
  - Stop game loop
  - Show game over overlay with final score
  - Enable restart button

**Restart**
- `restartGame()`: Reset and start new game
  - Hide game over overlay
  - Call initGame()
  - Start new game loop

### 4. Game Flow

1. **Page Load**
   - Initialize grid
   - Call initGame()
   - Display start state (snake + apple)
   - Wait for first key press to start

2. **Game Running**
   - Game loop runs every 150ms
   - Each iteration:
     - Move snake
     - Check collisions
     - Update display
   - Listen for keyboard input
   - Update direction on valid key press

3. **Apple Collection**
   - Detect collision with apple
   - Increment score
   - Increase snake length
   - Spawn new apple

4. **Game Over**
   - Detect collision (wall or self)
   - Stop game loop
   - Show overlay with score
   - Wait for restart button click

5. **Restart**
   - Reset all game state
   - Return to step 1

## Implementation Details

### Grid Coordinate System
- Top-left: (0, 0)
- Bottom-right: (14, 14)
- X-axis: Left to right (0-14)
- Y-axis: Top to bottom (0-14)

### Initial Snake Configuration
- Position: Center of grid (7, 7)
- Length: 3 segments
- Direction: Right
- Coordinates: [(7,7), (6,7), (5,7)] (head to tail)

### Direction Management
```javascript
Directions:
- UP: {x: 0, y: -1}
- DOWN: {x: 0, y: 1}
- LEFT: {x: -1, y: 0}
- RIGHT: {x: 1, y: 0}
```

### Prevent Reverse Movement
- If moving RIGHT, can't go LEFT
- If moving UP, can't go DOWN
- And vice versa

### Game Speed
- Interval: 150ms per move
- Constant throughout game (no acceleration)

## Testing Checklist

- [ ] Snake moves correctly in all 4 directions
- [ ] Arrow keys and WASD both work
- [ ] Cannot reverse into itself
- [ ] Snake grows when eating apple
- [ ] Score increments correctly
- [ ] New apple spawns after collection
- [ ] Apple never spawns on snake
- [ ] Game ends when hitting top wall
- [ ] Game ends when hitting bottom wall
- [ ] Game ends when hitting left wall
- [ ] Game ends when hitting right wall
- [ ] Game ends when hitting own body
- [ ] Restart button resets game properly
- [ ] Score displays correctly throughout game
- [ ] Final score shows on game over

## Future Enhancements (Not in Scope)
- High score tracking (localStorage)
- Multiple difficulty levels
- Sound effects
- Pause functionality
- Mobile touch controls
- Speed increase over time
- Special power-up apples

## Implementation Order

1. Create HTML structure with grid
2. Style the grid and game elements with CSS
3. Implement basic game state and initialization
4. Implement snake movement and rendering
5. Add keyboard controls
6. Implement apple spawning and collision
7. Add collision detection (walls and self)
8. Implement game over and restart
9. Test all functionality
10. Add final polish and documentation

---

**Estimated Completion**: Single implementation session
**Files to Create**: 4 (index.html, styles.css, game.js, README.md)
