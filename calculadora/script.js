function obterValores() {
    let num1 = Number(document.getElementById("num1").value);
    let num2 = Number(document.getElementById("num2").value);

    return { num1, num2 };
}

function somar() {
    let valores = obterValores();
    let resultado = valores.num1 + valores.num2;

    document.getElementById("resultado").textContent =
        "Resultado: " + resultado;
}

function subtrair() {
    let valores = obterValores();
    let resultado = valores.num1 - valores.num2;

    document.getElementById("resultado").textContent =
        "Resultado: " + resultado;
}

function multiplicar() {
    let valores = obterValores();
    let resultado = valores.num1 * valores.num2;

    document.getElementById("resultado").textContent =
        "Resultado: " + resultado;
}

function dividir() {
    let valores = obterValores();

    if (valores.num2 === 0) {
        document.getElementById("resultado").textContent =
            "Não é possível dividir por zero!";
        return;
    }

    let resultado = valores.num1 / valores.num2;

    document.getElementById("resultado").textContent =
        "Resultado: " + resultado;
}