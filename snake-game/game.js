// Game constants
const GRID_SIZE = 15;
const GAME_SPEED = 150; // milliseconds

// Game state
let snake = [];
let direction = { x: 1, y: 0 }; // Start moving right
let nextDirection = { x: 1, y: 0 };
let apple = { x: 0, y: 0 };
let score = 0;
let gameLoop = null;
let gameStarted = false;
let isGameOver = false;

// DOM elements
const gridElement = document.getElementById('grid');
const scoreElement = document.getElementById('score');
const finalScoreElement = document.getElementById('finalScore');
const gameOverOverlay = document.getElementById('gameOverOverlay');
const restartButton = document.getElementById('restartButton');

// Initialize the game
function initGame() {
    // Reset game state
    snake = [
        { x: 7, y: 7 },
        { x: 6, y: 7 },
        { x: 5, y: 7 }
    ];
    direction = { x: 1, y: 0 };
    nextDirection = { x: 1, y: 0 };
    score = 0;
    gameStarted = false;
    isGameOver = false;

    // Create grid cells
    createGrid();

    // Spawn first apple
    spawnApple();

    // Update display
    updateScore();
    renderGrid();

    // Hide game over overlay
    gameOverOverlay.classList.add('hidden');
}

// Create the 15x15 grid
function createGrid() {
    gridElement.innerHTML = '';
    for (let i = 0; i < GRID_SIZE * GRID_SIZE; i++) {
        const cell = document.createElement('div');
        cell.classList.add('cell');
        cell.dataset.index = i;
        gridElement.appendChild(cell);
    }
}

// Start the game loop
function startGame() {
    if (!gameStarted && !isGameOver) {
        gameStarted = true;
        gameLoop = setInterval(update, GAME_SPEED);
    }
}

// Main game update function
function update() {
    // Update direction
    direction = { ...nextDirection };

    // Move snake
    moveSnake();

    // Check collisions
    if (checkWallCollision() || checkSelfCollision()) {
        endGame();
        return;
    }

    // Check apple collision
    checkAppleCollision();

    // Render
    renderGrid();
}

// Move the snake
function moveSnake() {
    // Calculate new head position
    const newHead = {
        x: snake[0].x + direction.x,
        y: snake[0].y + direction.y
    };

    // Add new head to front
    snake.unshift(newHead);

    // Remove tail (unless we just ate an apple, handled in checkAppleCollision)
    if (!justAteApple) {
        snake.pop();
    }
    justAteApple = false;
}

let justAteApple = false;

// Check if snake hit the wall
function checkWallCollision() {
    const head = snake[0];
    return head.x < 0 || head.x >= GRID_SIZE || head.y < 0 || head.y >= GRID_SIZE;
}

// Check if snake hit itself
function checkSelfCollision() {
    const head = snake[0];
    for (let i = 1; i < snake.length; i++) {
        if (head.x === snake[i].x && head.y === snake[i].y) {
            return true;
        }
    }
    return false;
}

// Check if snake ate the apple
function checkAppleCollision() {
    const head = snake[0];
    if (head.x === apple.x && head.y === apple.y) {
        score++;
        updateScore();
        justAteApple = true;
        spawnApple();
    }
}

// Spawn apple at random position
function spawnApple() {
    let newApple;
    let validPosition = false;

    while (!validPosition) {
        newApple = {
            x: Math.floor(Math.random() * GRID_SIZE),
            y: Math.floor(Math.random() * GRID_SIZE)
        };

        // Check if position is occupied by snake
        validPosition = !snake.some(segment =>
            segment.x === newApple.x && segment.y === newApple.y
        );
    }

    apple = newApple;
}

// Render the grid
function renderGrid() {
    // Clear all cells
    const cells = document.querySelectorAll('.cell');
    cells.forEach(cell => {
        cell.className = 'cell';
    });

    // Draw snake
    snake.forEach((segment, index) => {
        const cellIndex = segment.y * GRID_SIZE + segment.x;
        const cell = cells[cellIndex];
        if (cell) {
            if (index === 0) {
                cell.classList.add('snake-head');
            } else {
                cell.classList.add('snake-body');
            }
        }
    });

    // Draw apple
    const appleCellIndex = apple.y * GRID_SIZE + apple.x;
    const appleCell = cells[appleCellIndex];
    if (appleCell) {
        appleCell.classList.add('apple');
    }
}

// Update score display
function updateScore() {
    scoreElement.textContent = score;
}

// Handle keyboard input
function handleKeyPress(event) {
    // Start game on first arrow key press
    if (!gameStarted && !isGameOver) {
        const validKeys = ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'w', 'a', 's', 'd'];
        if (validKeys.includes(event.key)) {
            startGame();
        }
    }

    // Handle direction changes
    switch(event.key) {
        case 'ArrowUp':
        case 'w':
            // Can't go down if moving up, and vice versa
            if (direction.y === 0) {
                nextDirection = { x: 0, y: -1 };
            }
            break;
        case 'ArrowDown':
        case 's':
            if (direction.y === 0) {
                nextDirection = { x: 0, y: 1 };
            }
            break;
        case 'ArrowLeft':
        case 'a':
            // Can't go right if moving left, and vice versa
            if (direction.x === 0) {
                nextDirection = { x: -1, y: 0 };
            }
            break;
        case 'ArrowRight':
        case 'd':
            if (direction.x === 0) {
                nextDirection = { x: 1, y: 0 };
            }
            break;
    }
}

// End the game
function endGame() {
    isGameOver = true;
    clearInterval(gameLoop);
    gameLoop = null;

    // Show game over overlay
    finalScoreElement.textContent = score;
    gameOverOverlay.classList.remove('hidden');
}

// Restart the game
function restartGame() {
    if (gameLoop) {
        clearInterval(gameLoop);
        gameLoop = null;
    }
    initGame();
}

// Event listeners
document.addEventListener('keydown', handleKeyPress);
restartButton.addEventListener('click', restartGame);

// Initialize game on page load
initGame();
