function calcular() {
  let valor1 = Number(document.getElementById("numero1").value);
  let valor2 = Number(document.getElementById("numero2").value);
  let total = valor1 * valor2;
  let erros = "";
  if (valor1 == "") {
    erros = "valor";
  }
  if (valor2 == "") {
    erros += "percentual";
  }
  if (erros != "") {
    alert("você precisa prencher o " + erros);
  } else {
    let abtotal = total / 100;
    alert("o total vai ser: " + abtotal);
  }
}
