function calculaIMC() {
    //entrada
    let peso = document.getElementById("peso").value;
    let altura = document.getElementById("altura").value;
    const faixas = [
        { max: 18.5, texto: "Abaixo do peso" },
        { max: 24.9, texto: "Peso normal" },
        { max: 34.9, texto: "Sobrepeso" },
        { max: 39.9, texto: "Obesidade Grau I" },
        { max: 39.9, texto: "Obesidade Grau II" },
        { max: Infinity, texto: "Obesidade Grau III" }
    ];

    //processamento
    if (peso.trim() === "" || altura.trim() === "") {
        alert("Digite valores válidos!");
        return;
    }

    if (altura < 0.5 || altura > 2.5) {
        alert("Digite uma altura válida (ex: 1.70 ou 170).");
        return;
    }

    if (peso < 30 || peso > 500) {
        alert("Digite um peso válido.");
        return;
    }

    peso = Number(peso);
    altura = Number(altura);
    let imc = peso / (altura * altura);
    let categoria = faixas.find(f => imc < f.max).texto;

    //saida
    document.getElementById("resultado").textContent = imc;
    document.getElementById("categoria").textContent = categoria;
}