let numeroSecreto = Math.floor(Math.random() * 10) + 1;

function adivinar() {
    let numeroUsuario = document.getElementById("numeroUsuario").value;
    let resultado = document.getElementById("resultado");

    if (numeroUsuario == numeroSecreto) {
        resultado.textContent = "🎉 ¡Correcto! Adivinaste el número";
        resultado.style.color = "green";
    } else {
        resultado.textContent = "❌ Incorrecto, intenta otra vez";
        resultado.style.color = "red";
    }
}

function reiniciar() {
    numeroSecreto = Math.floor(Math.random() * 10) + 1;
    document.getElementById("resultado").textContent = "";
    document.getElementById("numeroUsuario").value = "";
}
