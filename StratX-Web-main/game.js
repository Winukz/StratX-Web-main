// Get the canvas and its drawing context
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const scoreDisplay = document.getElementById('score');

let score = 0;
let gameSpeed = 5;
let isGameOver = false;

// Player properties
const player = {
  x: 50,
  y: 150,
  width: 20,
  height: 20,
  color: 'blue',
  velocityY: 0,
  isJumping: false,
  draw() {
    ctx.fillStyle = this.color;
    ctx.fillRect(this.x, this.y, this.width, this.height);
  },
  jump() {
    if (!this.isJumping) {
      this.velocityY = -10; // Jump height
      this.isJumping = true;
    }
  },
  update() {
    this.y += this.velocityY;
    
    // Apply gravity
    if (this.isJumping) {
      this.velocityY += 0.5; // Gravity
    }
    
    // Check for ground
    if (this.y + this.height > canvas.height - 10) { // 10 is the 'ground'
      this.y = canvas.height - this.height - 10;
      this.velocityY = 0;
      this.isJumping = false;
    }
    
    this.draw();
  }
};

// Obstacle properties
const obstacle = {
  x: canvas.width,
  y: canvas.height - 30, // 20 (player) + 10 (ground)
  width: 20,
  height: 20,
  color: 'red',
  draw() {
    ctx.fillStyle = this.color;
    ctx.fillRect(this.x, this.y, this.width, this.height);
  },
  update() {
    this.x -= gameSpeed;
    
    // When obstacle goes off-screen, reset it
    if (this.x + this.width < 0) {
      this.x = canvas.width + Math.random() * 200; // Reset position
      score++;
      scoreDisplay.textContent = score;
      
      // Increase speed slightly
      gameSpeed += 0.2;
    }
    
    this.draw();
  }
};

// --- Game Controls ---

// Listen for key press
document.addEventListener('keydown', (e) => {
  if (e.code === 'Space') {
    player.jump();
  }
  // Restart game on 'Space' if game over
  if (isGameOver && e.code === 'Space') {
    restartGame();
  }
});

// --- Game Loop ---

function checkCollision() {
  // Simple AABB (Axis-Aligned Bounding Box) collision detection
  return (
    player.x < obstacle.x + obstacle.width &&
    player.x + player.width > obstacle.x &&
    player.y < obstacle.y + obstacle.height &&
    player.y + player.height > obstacle.y
  );
}

function restartGame() {
  score = 0;
  gameSpeed = 5;
  isGameOver = false;
  obstacle.x = canvas.width;
  scoreDisplay.textContent = score;
  gameLoop(); // Start the loop again
}

function gameLoop() {
  if (isGameOver) {
    ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = 'white';
    ctx.font = '30px Arial';
    ctx.fillText('Game Over!', canvas.width / 2 - 80, canvas.height / 2 - 10);
    ctx.font = '20px Arial';
    ctx.fillText('Press Space to Restart', canvas.width / 2 - 100, canvas.height / 2 + 30);
    return;
  }
  
  // Clear the canvas for the next frame
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  
  // Draw ground
  ctx.fillStyle = '#333';
  ctx.fillRect(0, canvas.height - 10, canvas.width, 10);
  
  // Update and draw elements
  player.update();
  obstacle.update();
  
  // Check for game over
  if (checkCollision()) {
    isGameOver = true;
  }
  
  // Request the next frame
  requestAnimationFrame(gameLoop);
}

// Start the game!
gameLoop();