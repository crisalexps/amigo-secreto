// Lista para guardar los nombres de los amigos
let listaDeAmigos = [];

function agregarAmigo() {
    const input = document.getElementById('amigo');
    const nombre = input.value.trim();

    if (nombre === '') {
        alert('Por favor, escribe un nombre válido.');
        return;
    }

    if (listaDeAmigos.includes(nombre)) {
        alert('Este nombre ya fue añadido.');
        input.value = '';
        return;
    }

    listaDeAmigos.push(nombre);
    actualizarLista();
    input.value = '';
}

function actualizarLista() {
    const lista = document.getElementById('listaAmigos');
    lista.innerHTML = '';

    listaDeAmigos.forEach((nombre) => {
        const li = document.createElement('li');
        li.textContent = nombre;
        lista.appendChild(li);
    });
}

function sortearAmigo() {
    if (listaDeAmigos.length < 2) {
        alert('Debes añadir al menos 2 amigos para hacer el sorteo.');
        return;
    }

    const sorteados = generarParejas(listaDeAmigos);
    mostrarResultado(sorteados);
}

function generarParejas(amigos) {
    const asignaciones = [];
    let disponibles = [...amigos];

    for (let i = 0; i < amigos.length; i++) {
        const amigo = amigos[i];
        
        // Filtramos para evitar que se asignen a sí mismos
        let posibles = disponibles.filter((nombre) => nombre !== amigo);

        if (posibles.length === 0) {
            // Reinicia si no se puede evitar la autoasignación
            return generarParejas(amigos);
        }

        const elegido = posibles[Math.floor(Math.random() * posibles.length)];
        asignaciones.push(`${amigo} → ${elegido}`);

        // Removemos el elegido de la lista disponible
        disponibles = disponibles.filter((nombre) => nombre !== elegido);
    }

    return asignaciones;
}

function mostrarResultado(pareja) {
    const resultado = document.getElementById('resultado');
    resultado.innerHTML = '';


    parejas.forEach((linea) => {
        const li = document.createElement('li');
        li.textContent = linea;
        resultado.appendChild(li);
    });
}

function sortearAmigo() {
    if (listaDeAmigos.length < 2) {
        alert('Debes añadir al menos 2 amigos para hacer el sorteo.');
        return;
    }

    const indice1 = Math.floor(Math.random() * listaDeAmigos.length);
    let indice2;

    // Asegurarnos de que no se asigne a sí mismo
    do {
        indice2 = Math.floor(Math.random() * listaDeAmigos.length);
    } while (indice2 === indice1);

    const amigo1 = listaDeAmigos[indice1];
    const amigo2 = listaDeAmigos[indice2];

    const resultado = document.getElementById('resultado');
    resultado.innerHTML = '';

    const li = document.createElement('li');
    li.textContent = `🎉 El amigo secreto de ${amigo1} es: ${amigo2}`;
    resultado.appendChild(li);
}

