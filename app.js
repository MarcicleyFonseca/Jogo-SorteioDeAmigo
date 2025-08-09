let listaAmigos = [];

function adicionarAmigo() {
    let amigo = document.querySelector('input').value;

    if (amigo.trim() === "") {
        alert('Por favor, insira um nome.');
        return;
    } else {
        listaAmigos.push(amigo);
        atualizarLista();
        limparCampo();
    }
}

function limparCampo() {
    let campo = document.querySelector('input');
    campo.value = '';
}

function atualizarLista() {
    let lista = document.getElementById('listaAmigos');
    lista.innerHTML = "";

    for (let i = 0; i < listaAmigos.length; i++) {
        lista.innerHTML += `<li>${listaAmigos[i]}</li>`;
    }
}

function sortearAmigo() {
    if (listaAmigos.length === 0) {
        alert("A lista está vazia. Adicione amigos antes de sortear.");
        return;
    }

    let indiceAleatorio = Math.floor(Math.random() * listaAmigos.length);
    let amigoSorteado = listaAmigos[indiceAleatorio];

    document.getElementById('resultado').innerHTML = 
        `Amigo sorteado: <strong>${amigoSorteado}</strong>`;

    // Exibe o botão de reinício após o sorteio
    document.getElementById('btnReiniciar').style.display = 'inline-block';
}

function reiniciarJogo() {
    listaAmigos = [];
    atualizarLista();
    limparCampo();
    document.getElementById('resultado').innerHTML = "";

    // Esconde o botão de reinício
    document.getElementById('btnReiniciar').style.display = 'none';
}
