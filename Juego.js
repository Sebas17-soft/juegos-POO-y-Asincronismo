// Clase base
class Personaje {
    constructor(nombre, vida, ataque) {
    this.nombre = nombre;
    this.vida = vida;
    this.ataque = ataque;
    }

    atacar(enemigo) {
    enemigo.vida -= this.ataque;
    console.log(this.nombre + " ataca a " + enemigo.nombre);
    console.log(enemigo.nombre + " ahora tiene " + enemigo.vida + " de vida");
    }
}

// Clase que hereda
class Guerrero extends Personaje {
    constructor(nombre, vida, ataque) {
    super(nombre, vida, ataque);
    }

    habilidadEspecial(enemigo) {
    let daño = this.ataque * 2;
    enemigo.vida -= daño;
    console.log(this.nombre + " usa ataque especial 💥");
    }
}

// Crear instancias
let jugador = new Guerrero("Sebastián", 100, 20);
let enemigo = new Personaje("Enemigo", 80, 15);

// Juego
while (jugador.vida > 0 && enemigo.vida > 0) {
    jugador.atacar(enemigo);

    if (enemigo.vida > 0) {
    enemigo.atacar(jugador);
    }
}

// Resultado final
if (jugador.vida > 0) {
    console.log("🏆 Ganaste!");
} else {
    console.log("💀 Perdiste!");
}