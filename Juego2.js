// Clase para el jugador
class Jugador {
    constructor(nombre, vida = 100) {
        this.nombre = nombre;
        this.vida = vida;
        this.ataque = 15;
    }

    atacar() {
        return Math.floor(Math.random() * this.ataque) + 10;
    }

    recibirDaño(daño) {
        this.vida -= daño;
        return this.vida;
    }

    estaVivo() {
        return this.vida > 0;
    }
}

// Clase para el enemigo
class Enemigo {
    constructor(nombre, vida = 80) {
        this.nombre = nombre;
        this.vida = vida;
        this.ataque = 12;
    }

    atacar() {
        return Math.floor(Math.random() * this.ataque) + 8;
    }

    recibirDaño(daño) {
        this.vida -= daño;
        return this.vida;
    }

    estaVivo() {
        return this.vida > 0;
    }
}

// Clase para el juego
class Juego {
    constructor(jugador, enemigo) {
        this.jugador = jugador;
        this.enemigo = enemigo;
        this.turno = 0;
    }

    iniciar() {
        console.log(`¡Comenzó la batalla entre ${this.jugador.nombre} y ${this.enemigo.nombre}!\n`);
        this.batalla();
    }

    batalla() {
        while (this.jugador.estaVivo() && this.enemigo.estaVivo()) {
            this.turno++;
            console.log(`--- Turno ${this.turno} ---`);

            // Ataque del jugador
            const dañoJugador = this.jugador.atacar();
            this.enemigo.recibirDaño(dañoJugador);
            console.log(`${this.jugador.nombre} ataca! Daño: ${dañoJugador}`);
            console.log(`${this.enemigo.nombre} - Vida: ${Math.max(this.enemigo.vida, 0)}\n`);

            if (!this.enemigo.estaVivo()) break;

            // Ataque del enemigo
            const dañoEnemigo = this.enemigo.atacar();
            this.jugador.recibirDaño(dañoEnemigo);
            console.log(`${this.enemigo.nombre} ataca! Daño: ${dañoEnemigo}`);
            console.log(`${this.jugador.nombre} - Vida: ${Math.max(this.jugador.vida, 0)}\n`);
        }

        this.determinarGanador();
    }

    determinarGanador() {
        if (this.jugador.estaVivo()) {
            console.log(`¡${this.jugador.nombre} ha ganado la batalla!`);
        } else {
            console.log(`¡${this.enemigo.nombre} ha ganado la batalla!`);
        }
    }
}

// Ejecutar el juego
const hero = new Jugador("Héroe", 100);
const dragon = new Enemigo("Dragón", 80);
const juego = new Juego(hero, dragon);
juego.iniciar();