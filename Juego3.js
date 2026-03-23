class Game {
    constructor(playerName) {
        this.playerName = playerName;
        this.score = 0;
    }

    async startGame() {
        console.log(`¡Bienvenido ${this.playerName}!`);
        await this.delay(1000);
        
        for (let round = 1; round <= 3; round++) {
            console.log(`\n--- Ronda ${round} ---`);
            await this.playRound(round);
        }
        
        this.endGame();
    }

    async playRound(roundNumber) {
        const randomNumber = Math.floor(Math.random() * 100) + 1;
        console.log("Buscando número secreto...");
        await this.delay(1500);
        
        const guess = Math.floor(Math.random() * 100) + 1;
        console.log(`Tu intento: ${guess}`);
        
        if (guess === randomNumber) {
            this.score += 10;
            console.log("¡Acertaste!");
        } else {
            console.log(`El número era ${randomNumber}`);
        }
        
        await this.delay(800);
    }

    delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    endGame() {
        console.log(`\n¡Fin del juego! ${this.playerName}, tu puntuación: ${this.score}`);
    }
}

// Iniciar el juego
const game = new Game("Jugador1");
game.startGame();