const readline = require("readline");

function esperarTiempo() {
    return new Promise(resolve => {
    let tiempo = Math.floor(Math.random() * 3000) + 2000;

    console.log("⏳ Espera la señal...");
    setTimeout(() => resolve("¡YA!"), tiempo);
    });
}

async function juego() {
    const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
    });

    let señal = await esperarTiempo();
    console.log(señal);

    let inicio = Date.now();

    rl.question("Presiona ENTER rápido!\n", () => {
    let fin = Date.now();
    let tiempo = (fin - inicio) / 1000;

    console.log("⏱ Tiempo:", tiempo, "segundos");

    if (tiempo < 0.5) {
    console.log("🏆 ¡Muy rápido!");
    } else {
    console.log("😅 Puedes mejorar");
    }

    rl.close();
    });
}

juego();