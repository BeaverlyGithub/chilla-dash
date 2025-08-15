
// Chilla Dash - Minimalist Endless Runner
// Built with Phaser.js for Beaverly

class ChillaDash extends Phaser.Scene {
    constructor() {
        super({ key: 'ChillaDash' });
        
        // Game state
        this.gameStarted = false;
        this.gameOver = false;
        this.score = 0;
        this.highScore = 0;
        this.gameSpeed = 200;
        this.baseSpeed = 200;
        this.timeProgression = 0;
        
        // Player properties
        this.isJumping = false;
        this.isSliding = false;
        this.groundY = 0;
        
        // Touch controls
        this.touchStartY = 0;
        this.swipeThreshold = 50;
    }

    preload() {
        // Remove loading text
        document.querySelector('.loading').style.display = 'none';
        
        // Create placeholder graphics for sprites
        this.createPlaceholderAssets();
        
        // Load audio (placeholder for now)
        this.load.audio('bgMusic', ['assets/sounds/bg-lofi.mp3']);
        this.load.audio('collectSound', ['assets/sounds/collect-chime.mp3']);
        this.load.audio('hitSound', ['assets/sounds/hit-thud.mp3']);
    }

    createPlaceholderAssets() {
        // Create placeholder sprites using Phaser's graphics
        
        // Chilla (player) - Simple beaver silhouette
        const chillaGraphics = this.add.graphics();
        chillaGraphics.fillStyle(0x2CC2A3);
        chillaGraphics.fillRoundedRect(0, 0, 60, 80, 15);
        chillaGraphics.fillCircle(30, 20, 25); // Head
        chillaGraphics.fillEllipse(15, 25, 8, 12); // Ear
        chillaGraphics.fillEllipse(45, 25, 8, 12); // Ear
        chillaGraphics.generateTexture('chilla', 60, 80);
        chillaGraphics.destroy();
        
        // Obstacles
        this.createObstacleSprites();
        
        // Collectibles
        this.createCollectibleSprites();
        
        // Background elements
        this.createBackgroundElements();
    }
    
    createObstacleSprites() {
        // Bills obstacle
        const billsGraphics = this.add.graphics();
        billsGraphics.fillStyle(0x000000);
        billsGraphics.fillRect(0, 0, 40, 60);
        billsGraphics.fillStyle(0xFFFFFF);
        billsGraphics.fillRect(5, 5, 30, 50);
        billsGraphics.fillStyle(0x000000);
        for (let i = 0; i < 5; i++) {
            billsGraphics.fillRect(8, 10 + i * 8, 24, 2);
        }
        billsGraphics.generateTexture('obstacle-bills', 40, 60);
        billsGraphics.destroy();
        
        // Red chart obstacle
        const chartRedGraphics = this.add.graphics();
        chartRedGraphics.fillStyle(0xFF4444);
        chartRedGraphics.fillRect(0, 0, 50, 50);
        chartRedGraphics.lineStyle(3, 0xFFFFFF);
        chartRedGraphics.moveTo(5, 40);
        chartRedGraphics.lineTo(15, 35);
        chartRedGraphics.lineTo(25, 45);
        chartRedGraphics.lineTo(35, 25);
        chartRedGraphics.lineTo(45, 35);
        chartRedGraphics.strokePath();
        chartRedGraphics.generateTexture('obstacle-chart-red', 50, 50);
        chartRedGraphics.destroy();
        
        // Clock obstacle
        const clockGraphics = this.add.graphics();
        clockGraphics.fillStyle(0x000000);
        clockGraphics.fillCircle(25, 25, 25);
        clockGraphics.fillStyle(0xFFFFFF);
        clockGraphics.fillCircle(25, 25, 20);
        clockGraphics.fillStyle(0x000000);
        clockGraphics.fillRect(24, 10, 2, 15);
        clockGraphics.fillRect(24, 25, 10, 2);
        clockGraphics.generateTexture('obstacle-clock', 50, 50);
        clockGraphics.destroy();
        
        // Bear obstacle
        const bearGraphics = this.add.graphics();
        bearGraphics.fillStyle(0x8B4513);
        bearGraphics.fillCircle(30, 30, 25);
        bearGraphics.fillCircle(20, 20, 8); // Ear
        bearGraphics.fillCircle(40, 20, 8); // Ear
        bearGraphics.fillStyle(0x000000);
        bearGraphics.fillCircle(22, 28, 3); // Eye
        bearGraphics.fillCircle(38, 28, 3); // Eye
        bearGraphics.fillTriangle(30, 32, 25, 38, 35, 38); // Nose
        bearGraphics.generateTexture('obstacle-bear', 60, 60);
        bearGraphics.destroy();
    }
    
    createCollectibleSprites() {
        // Chill coin
        const coinGraphics = this.add.graphics();
        coinGraphics.fillStyle(0xF5C542);
        coinGraphics.fillCircle(20, 20, 18);
        coinGraphics.fillStyle(0xFFD700);
        coinGraphics.fillCircle(20, 20, 12);
        coinGraphics.fillStyle(0xF5C542);
        coinGraphics.fillText('C', 16, 26, { fontSize: '16px', fontFamily: 'Arial' });
        coinGraphics.generateTexture('collectible-coin', 40, 40);
        coinGraphics.destroy();
        
        // Iced drink
        const drinkGraphics = this.add.graphics();
        drinkGraphics.fillStyle(0x2CC2A3);
        drinkGraphics.fillRoundedRect(5, 10, 30, 40, 5);
        drinkGraphics.fillStyle(0xFFFFFF);
        drinkGraphics.fillRoundedRect(8, 13, 24, 34, 3);
        drinkGraphics.fillStyle(0x2CC2A3);
        drinkGraphics.fillRect(18, 0, 4, 15); // Straw
        coinGraphics.generateTexture('collectible-drink', 40, 50);
        drinkGraphics.destroy();
        
        // Hammock
        const hammockGraphics = this.add.graphics();
        hammockGraphics.fillStyle(0x9A9A9A);
        hammockGraphics.fillEllipse(25, 20, 45, 15);
        hammockGraphics.fillStyle(0xF4F4F4);
        hammockGraphics.fillEllipse(25, 20, 35, 10);
        hammockGraphics.generateTexture('collectible-hammock', 50, 40);
        hammockGraphics.destroy();
        
        // Green chart
        const chartGreenGraphics = this.add.graphics();
        chartGreenGraphics.fillStyle(0x00AA44);
        chartGreenGraphics.fillRect(0, 0, 50, 50);
        chartGreenGraphics.lineStyle(3, 0xFFFFFF);
        chartGreenGraphics.moveTo(5, 45);
        chartGreenGraphics.lineTo(15, 35);
        chartGreenGraphics.lineTo(25, 25);
        chartGreenGraphics.lineTo(35, 15);
        chartGreenGraphics.lineTo(45, 5);
        chartGreenGraphics.strokePath();
        chartGreenGraphics.generateTexture('collectible-chart-green', 50, 50);
        chartGreenGraphics.destroy();
    }
    
    createBackgroundElements() {
        // Create gradient background textures
        const morningGradient = this.add.graphics();
        morningGradient.fillGradientStyle(0xF4F4F4, 0xF4F4F4, 0x2CC2A3, 0x2CC2A3, 1);
        morningGradient.fillRect(0, 0, 800, 600);
        morningGradient.generateTexture('bg-morning', 800, 600);
        morningGradient.destroy();
        
        const nightGradient = this.add.graphics();
        nightGradient.fillGradientStyle(0x000000, 0x000000, 0x2CC2A3, 0x2CC2A3, 1);
        nightGradient.fillRect(0, 0, 800, 600);
        nightGradient.generateTexture('bg-night', 800, 600);
        nightGradient.destroy();
    }

    create() {
        // Load high score from localStorage
        this.highScore = parseInt(localStorage.getItem('chillaHighScore') || '0');
        
        // Set ground level
        this.groundY = this.scale.height - 100;
        
        // Create background
        this.createBackground();
        
        // Create ground
        this.createGround();
        
        // Create player
        this.createPlayer();
        
        // Create groups for game objects
        this.obstacles = this.add.group();
        this.collectibles = this.add.group();
        
        // Create UI
        this.createUI();
        
        // Set up controls
        this.setupControls();
        
        // Start spawning objects
        this.setupTimers();
        
        // Start the game
        this.showStartScreen();
    }
    
    createBackground() {
        // Scrolling background
        this.bg1 = this.add.image(0, 0, 'bg-morning').setOrigin(0, 0);
        this.bg2 = this.add.image(800, 0, 'bg-morning').setOrigin(0, 0);
        
        // Scale to fit screen
        const scaleY = this.scale.height / 600;
        this.bg1.setScale(this.scale.width / 800, scaleY);
        this.bg2.setScale(this.scale.width / 800, scaleY);
    }
    
    createGround() {
        const groundGraphics = this.add.graphics();
        groundGraphics.fillStyle(0x9A9A9A);
        groundGraphics.fillRect(0, this.groundY, this.scale.width, this.scale.height - this.groundY);
    }
    
    createPlayer() {
        this.player = this.add.sprite(100, this.groundY - 40, 'chilla');
        this.player.setOrigin(0.5, 1);
        
        // Player physics
        this.physics.add.existing(this.player);
        this.player.body.setGravityY(1500);
        this.player.body.setCollideWorldBounds(true);
        this.player.body.setSize(50, 70);
        
        // Animation (simple bounce)
        this.tweens.add({
            targets: this.player,
            scaleY: 1.1,
            duration: 500,
            yoyo: true,
            repeat: -1,
            ease: 'Sine.easeInOut'
        });
    }
    
    createUI() {
        // Score text
        this.scoreText = this.add.text(20, 20, 'Score: 0', {
            fontSize: '24px',
            fill: '#000000',
            fontFamily: 'Arial, sans-serif'
        });
        
        // High score text
        this.highScoreText = this.add.text(20, 50, `High Score: ${this.highScore}`, {
            fontSize: '16px',
            fill: '#9A9A9A',
            fontFamily: 'Arial, sans-serif'
        });
        
        // Start screen
        this.startText = this.add.text(this.scale.width / 2, this.scale.height / 2, 
            'CHILLA DASH\n\nDodge the stress. Collect the chill.\n\nTap to start', {
            fontSize: '32px',
            fill: '#000000',
            fontFamily: 'Arial, sans-serif',
            align: 'center'
        }).setOrigin(0.5);
        
        // Game over screen (hidden initially)
        this.gameOverText = this.add.text(this.scale.width / 2, this.scale.height / 2, '', {
            fontSize: '28px',
            fill: '#000000',
            fontFamily: 'Arial, sans-serif',
            align: 'center'
        }).setOrigin(0.5).setVisible(false);
    }
    
    setupControls() {
        // Keyboard controls
        this.cursors = this.input.keyboard.createCursorKeys();
        this.spaceKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE);
        
        // Touch controls
        this.input.on('pointerdown', (pointer) => {
            if (!this.gameStarted) {
                this.startGame();
            } else if (!this.gameOver) {
                this.touchStartY = pointer.y;
            }
        });
        
        this.input.on('pointerup', (pointer) => {
            if (this.gameStarted && !this.gameOver) {
                const deltaY = pointer.y - this.touchStartY;
                if (deltaY < -this.swipeThreshold) {
                    // Swipe up - jump
                    this.jump();
                } else if (deltaY > this.swipeThreshold) {
                    // Swipe down - slide
                    this.slide();
                } else if (Math.abs(deltaY) < 20) {
                    // Tap - jump
                    this.jump();
                }
            }
        });
    }
    
    setupTimers() {
        // Spawn obstacles
        this.obstacleTimer = this.time.addEvent({
            delay: 2000,
            callback: this.spawnObstacle,
            callbackScope: this,
            loop: true
        });
        
        // Spawn collectibles
        this.collectibleTimer = this.time.addEvent({
            delay: 3000,
            callback: this.spawnCollectible,
            callbackScope: this,
            loop: true
        });
        
        // Increase difficulty
        this.difficultyTimer = this.time.addEvent({
            delay: 10000,
            callback: this.increaseDifficulty,
            callbackScope: this,
            loop: true
        });
    }
    
    showStartScreen() {
        this.startText.setVisible(true);
        this.obstacleTimer.paused = true;
        this.collectibleTimer.paused = true;
        this.difficultyTimer.paused = true;
    }
    
    startGame() {
        this.gameStarted = true;
        this.gameOver = false;
        this.score = 0;
        this.gameSpeed = this.baseSpeed;
        this.timeProgression = 0;
        
        this.startText.setVisible(false);
        this.gameOverText.setVisible(false);
        
        this.obstacleTimer.paused = false;
        this.collectibleTimer.paused = false;
        this.difficultyTimer.paused = false;
        
        // Clear existing objects
        this.obstacles.clear(true, true);
        this.collectibles.clear(true, true);
    }

    update() {
        if (!this.gameStarted || this.gameOver) return;
        
        // Handle input
        this.handleInput();
        
        // Update background progression
        this.updateTimeProgression();
        
        // Move background
        this.updateBackground();
        
        // Update score based on survival time
        this.score += 0.1;
        this.scoreText.setText(`Score: ${Math.floor(this.score)}`);
        
        // Check collisions
        this.checkCollisions();
        
        // Clean up off-screen objects
        this.cleanupObjects();
    }
    
    handleInput() {
        if (Phaser.Input.Keyboard.JustDown(this.spaceKey)) {
            this.jump();
        }
        
        if (Phaser.Input.Keyboard.JustDown(this.cursors.down)) {
            this.slide();
        }
        
        // Reset sliding state
        if (this.isSliding && !this.cursors.down.isDown) {
            this.isSliding = false;
            this.player.setScale(1, 1);
            this.player.body.setSize(50, 70);
        }
    }
    
    jump() {
        if (this.player.body.touching.down && !this.isSliding) {
            this.player.body.setVelocityY(-600);
            this.isJumping = true;
        }
    }
    
    slide() {
        if (this.player.body.touching.down) {
            this.isSliding = true;
            this.player.setScale(1, 0.5);
            this.player.body.setSize(50, 35);
        }
    }
    
    updateTimeProgression() {
        this.timeProgression += 0.001;
        
        // Gradually change background from morning to night
        if (this.timeProgression > 0.5) {
            const alpha = Math.min(1, (this.timeProgression - 0.5) * 2);
            this.bg1.setTexture('bg-night');
            this.bg2.setTexture('bg-night');
        }
    }
    
    updateBackground() {
        this.bg1.x -= this.gameSpeed * 0.5 * (1/60);
        this.bg2.x -= this.gameSpeed * 0.5 * (1/60);
        
        if (this.bg1.x <= -this.scale.width) {
            this.bg1.x = this.bg2.x + this.scale.width;
        }
        if (this.bg2.x <= -this.scale.width) {
            this.bg2.x = this.bg1.x + this.scale.width;
        }
    }
    
    spawnObstacle() {
        if (!this.gameStarted || this.gameOver) return;
        
        const obstacleTypes = ['obstacle-bills', 'obstacle-chart-red', 'obstacle-clock', 'obstacle-bear'];
        const randomType = Phaser.Utils.Array.GetRandom(obstacleTypes);
        
        const obstacle = this.add.sprite(this.scale.width + 50, this.groundY - 30, randomType);
        obstacle.setOrigin(0.5, 1);
        
        this.physics.add.existing(obstacle);
        obstacle.body.setVelocityX(-this.gameSpeed);
        obstacle.body.setImmovable(true);
        
        this.obstacles.add(obstacle);
    }
    
    spawnCollectible() {
        if (!this.gameStarted || this.gameOver) return;
        
        const collectibleTypes = ['collectible-coin', 'collectible-drink', 'collectible-hammock', 'collectible-chart-green'];
        const randomType = Phaser.Utils.Array.GetRandom(collectibleTypes);
        
        const yPositions = [this.groundY - 30, this.groundY - 80, this.groundY - 130];
        const randomY = Phaser.Utils.Array.GetRandom(yPositions);
        
        const collectible = this.add.sprite(this.scale.width + 50, randomY, randomType);
        collectible.setOrigin(0.5, 1);
        
        this.physics.add.existing(collectible);
        collectible.body.setVelocityX(-this.gameSpeed);
        collectible.body.setImmovable(true);
        
        // Add floating animation
        this.tweens.add({
            targets: collectible,
            y: randomY - 10,
            duration: 1000,
            yoyo: true,
            repeat: -1,
            ease: 'Sine.easeInOut'
        });
        
        this.collectibles.add(collectible);
    }
    
    increaseDifficulty() {
        this.gameSpeed = Math.min(this.gameSpeed + 20, 400);
        
        // Spawn obstacles more frequently
        this.obstacleTimer.delay = Math.max(1000, this.obstacleTimer.delay - 100);
    }
    
    checkCollisions() {
        // Check obstacle collisions
        this.obstacles.children.entries.forEach(obstacle => {
            if (this.physics.overlap(this.player, obstacle)) {
                this.gameOverHandler();
            }
        });
        
        // Check collectible collisions
        this.collectibles.children.entries.forEach(collectible => {
            if (this.physics.overlap(this.player, collectible)) {
                this.collectItem(collectible);
            }
        });
    }
    
    collectItem(collectible) {
        // Play collect sound (placeholder)
        // this.sound.play('collectSound');
        
        this.score += 10;
        collectible.destroy();
        
        // Visual feedback
        const scorePopup = this.add.text(collectible.x, collectible.y - 30, '+10', {
            fontSize: '20px',
            fill: '#F5C542',
            fontFamily: 'Arial, sans-serif'
        });
        
        this.tweens.add({
            targets: scorePopup,
            y: scorePopup.y - 50,
            alpha: 0,
            duration: 1000,
            onComplete: () => scorePopup.destroy()
        });
    }
    
    cleanupObjects() {
        // Remove off-screen obstacles
        this.obstacles.children.entries.forEach(obstacle => {
            if (obstacle.x < -100) {
                obstacle.destroy();
            }
        });
        
        // Remove off-screen collectibles
        this.collectibles.children.entries.forEach(collectible => {
            if (collectible.x < -100) {
                collectible.destroy();
            }
        });
    }
    
    gameOverHandler() {
        this.gameOver = true;
        
        // Play hit sound (placeholder)
        // this.sound.play('hitSound');
        
        // Stop timers
        this.obstacleTimer.paused = true;
        this.collectibleTimer.paused = true;
        this.difficultyTimer.paused = true;
        
        // Stop all moving objects
        this.obstacles.children.entries.forEach(obstacle => {
            obstacle.body.setVelocityX(0);
        });
        this.collectibles.children.entries.forEach(collectible => {
            collectible.body.setVelocityX(0);
        });
        
        // Update high score
        const finalScore = Math.floor(this.score);
        if (finalScore > this.highScore) {
            this.highScore = finalScore;
            localStorage.setItem('chillaHighScore', this.highScore.toString());
            this.highScoreText.setText(`High Score: ${this.highScore}`);
        }
        
        // Show game over screen
        this.gameOverText.setText(
            `GAME OVER\n\nScore: ${finalScore}\nHigh Score: ${this.highScore}\n\nTap to restart`
        );
        this.gameOverText.setVisible(true);
        
        // Reset game state for restart
        this.time.delayedCall(1000, () => {
            this.gameStarted = false;
            this.input.once('pointerdown', () => {
                this.startGame();
            });
        });
    }
}

// Game configuration
const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    parent: 'game-container',
    backgroundColor: '#F4F4F4',
    scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH,
        width: 800,
        height: 600
    },
    physics: {
        default: 'arcade',
        arcade: {
            gravity: { y: 0 },
            debug: false
        }
    },
    scene: ChillaDash
};

// Start the game
const game = new Phaser.Game(config);
