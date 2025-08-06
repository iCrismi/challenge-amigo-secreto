// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.

// Creación de la lista de amigos
let amigos = [];

// Creación de la función agregar amigo
function agregarAmigo() {
    // Se obtiene el valor ingresado por el usuario en el input con id "amigo"
    let nombreDeAmigo = document.getElementById("amigo").value;

    // Se valida por si el valor ingresado está vacío
    if (nombreDeAmigo == "") {
        alert("Por favor, inserte un nombre.");
    } else {
        // Se agrega a la lista amigos después de la validación
        amigos.push(nombreDeAmigo);

        // Se llama a la función mostrar amigos
        mostraramigos(amigos);
        
        // Se limpia el input con id "amigo" después de agregar a la lista amigos
        limpiarCaja();
    }
    
}

// Creación de la función mostrar lista de amigos en pantalla
function mostraramigos(amigos = []) {
    let lista = "";

    // Se recorre la lista de amigos para crear una nueva lista completa para mostrar en pantalla
    for (let amigo of amigos) {
        lista += `<li>${amigo}</li>`;
    }

    // Se muestra la lista creada en pantalla
    document.getElementById("listaAmigos").innerHTML = lista;
}

// Creación de la función limpiar caja para el input con el id "amigo"
function limpiarCaja() {
    document.getElementById("amigo").value = "";
}

// Creación de la función sortear amigo
function sortearAmigo() {
    // Se verifica si la lista de amigos esta vacía
    if (amigos.length == 0) {
        alert("La lista esta vacia");
    } else {
        // Se genera un número aleatorio válido dentro de la lista de amigos
        let numeroAleatorio = Math.floor(Math.random() * amigos.length);

        // Se muestra el nombre sorteado en pantalla
        document.getElementById("resultado").innerHTML = `<li>${amigos[numeroAleatorio]}</li>`
    }
}
