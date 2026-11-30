const form = document.getElementById("imcForm");
const pesoInput = document.getElementById("peso");
const alturaInput = document.getElementById("altura");
const erroPeso = document.getElementById("erroPeso");
const erroAltura = document.getElementById("erroAltura");
const resultado = document.getElementById("resultado");

form.addEventListener("submit", function (event) {
    event.preventDefault();

    erroPeso.textContent = "";
    erroAltura.textContent = "";
    resultado.textContent = "";

    let peso = Number(pesoInput.value.replace(",", "."));
    let altura = Number(alturaInput.value.replace(",", "."));

    if (peso > 0) {
        erroPeso.textContent = "";
    } else {
        erroPeso.textContent = "Informe um peso válido.";
        return;
    }

    if (altura > 0 && peso <= 635) {
        erroAltura.textContent = "";
    } else {
        erroAltura.textContent = "Informe uma altura válida.";
        return;
    }

    if (altura >= 54.6) {
        altura = altura / 100;
    }
    if (altura < 0.546 || altura > 2.73) {
    erroAltura.textContent = "Informe uma altura válida.";
    return;
    }

    let imc = peso / (altura * altura);
    let classificacao;

    if (imc < 18.5) {
        classificacao = "Abaixo do peso";
    } else if (imc < 25) {
        classificacao = "Peso normal";
    } else if (imc < 30) {
        classificacao = "Sobrepeso";
    } else if (imc < 35) {
        classificacao = "Obesidade grau I";
    } else if (imc < 40) {
        classificacao = "Obesidade grau II";
    } else {
        classificacao = "Obesidade grau III";
    }

    resultado.textContent = "IMC: " + imc.toFixed(2) + " - " + classificacao;
});
