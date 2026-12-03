// Bloque 1: obtener los elementos del DOM
const nombre = document.querySelector("#nombre");
const boton = document.querySelector("#btnSaludar");
const resultado = document.querySelector("#resultado");
const botonLimpiar = document.querySelector("#btnLimpiar");

// Bloque 2: función flecha que genera el saludo
const saludar = (persona) => {
    return `¡Hola, ${persona}! Bienvenido al sistema.`;
};

// Bloque 3: función que recibe un callback y lo ejecuta
const procesar = (callback) => {
    callback();
};

// Bloque 4: promesa que simula una espera de 2 segundos
const esperar = (persona) => {
    return new Promise((resolve, reject) => {

        setTimeout(() => {
            if (persona.trim() !== "") {
                resolve(saludar(persona));
            } else {
                reject("Por favor, ingrese su nombre.");
            }
        }, 2000);

    });
};

// Bloque 5: evento del botón Saludar
boton.addEventListener("click", () => {

    procesar(() => {
        resultado.textContent = "Procesando solicitud...";

        esperar(nombre.value)
            .then((mensaje) => {
                resultado.textContent = mensaje;
            })
            .catch((error) => {
                resultado.textContent = error;
            })
            .finally(() => {
                console.log("Proceso finalizado");
            });
    });

});

// Reto final: botón Limpiar
botonLimpiar.addEventListener("click", () => {
    nombre.value = "";
    resultado.textContent = "Aquí aparecerá el mensaje...";
});
