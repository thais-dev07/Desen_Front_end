
function trocaCor() {

    const div1 = document.getElementById("div1");
    const div2 = document.getElementById("div2");
    const div3 = document.getElementById("div3");

    div1.style.backgroundColor = "pink"
    div2.style.backgroundColor = "Green"
    div3.style.backgroundColor = "yellow"

}

function retornaCor() {
    const div1 = document.getElementById("div1");
    const div2 = document.getElementById("div2");
    const div3 = document.getElementById("div3");

    div1.style.backgroundColor = ""
    div2.style.backgroundColor = ""
    div3.style.backgroundColor = ""

}
function EfetuaOperacao() {
    let num1 = parseFloat(document.getElementById("num1").value);
    let num2 = parseFloat(document.getElementById("num2").value);
    let operador = document.getElementById("operador").value
    let resultado;

    switch (operador) {
        case "+":
            resultado = num1 + num2;
            break;
        case "-":
            resultado = num1 - num2;
            break;
        case "*":
            resultado = num1 * num2;
            break;
        case "/":
            if(num2==0)
            {
                resultado = "Divisão por zero não é válido"
            } else{
                resultado = num1 / num2;
            }
            break;
        default:
            resultado = "Operador inválido!"
    }

     document.getElementById("resultado").innerHTML = "Resultado: " + resultado;

}
