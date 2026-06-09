function adicionarTarefa() {

    let campo = document.getElementById("tarefa");
    let texto = campo.value.trim();

    if (texto === "") {
        alert("Digite uma tarefa!");
        return;
    }

    let lista = document.getElementById("lista");

    let item = document.createElement("li");

    item.innerHTML = `
        ${texto}
        <button class="remover" onclick="removerTarefa(this)">
            X
        </button>
    `;

    lista.appendChild(item);

    campo.value = "";
}

function removerTarefa(botao) {
    botao.parentElement.remove();
}