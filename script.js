function calcularIMC() {
    const peso = 270;
    const altura = 1.70;
    let resultado = "";

  
    const imc = peso / (altura * altura);
    let classificacao = "";
  
    if (imc < 18.5) {
      classificacao = "Abaixo do peso";
    } else if (imc < 24.9) {
      classificacao = "Peso normal";
    } else if (imc < 29.9) {
      classificacao = "Sobrepeso";
    } else if (imc < 34.9) {
      classificacao = "Obesidade grau 1";
    } else if (imc < 39.9) {
      classificacao = "Obesidade grau 2";
    } else {
      classificacao = "Obesidade grau 3 (mórbida)";
    }
  
    return resultado = `Seu IMC é ${classificacao}`;
    
  }
  
  console.log(calcularIMC())