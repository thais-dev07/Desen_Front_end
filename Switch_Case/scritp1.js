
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
            if (num2 == 0) {
                resultado = "Divisão por zero não é válido"
            } else {
                resultado = num1 / num2;
            }
            break;
        default:
            resultado = "Operador inválido!"
    }

    document.getElementById("resultado").innerHTML = "Resultado: " + resultado;

}

function trocarIdiomas() {
    const idiomaSelecionado = document.getElementById("SeletorIdiomas").value
    let traducao = '';

    switch (idiomaSelecionado) {
        case "ingles":
            traducao =
                `Hi, I'm Thais, your assistant at Discover New Languages, how are you? This platform will introduce you to the main study methods for learning a new language.
                Would you like to translate this introduction into another language? Then enjoy the platform and choose your preferred language!`
            
            break;
        case "portugues":
            traducao = `Olá, eu sou a thais sua assistente do Conheça Novos Idiomas, tudo bem?
            Essa plataforma apresentará as principais formas de estudo para você
            estudar um novo idioma. Deseja traduzir essa introdução para outro idioma?
            Então aproveite a plataforma e escolha qual língua você preferir!` 
            
            break;
        case "alemao":
            traducao = 
            `Hallo, ich bin Thais, Ihre Assistentin bei, Neue?
            Sprachen entdecken“. Wie geht es Ihnen? 
            Diese Pattform stellt Ihnen die wichtigsten Lernmethoden vor.
            Möchten Sie diese Einführung in eine andere Sprache übersetzen lassen?
            Dann nutzen Sie die Plattform und wählen Sie Ihre Wunschsprache!`
            break;
    case "italiano":
        traducao= `Ciao, sono Thais, la tua assistente di Discover New Languages, come stai?"

"Questa piattaforma ti presenterà i principali metodi di studio"

"per imparare una nuova lingua. Vuoi tradurre questa introduzione in un'altra lingua?"

"Allora approfitta della piattaforma e scegli la lingua che preferisci!`
    }
    document.getElementById("palavraTraduzida").innerHTML = "Traduçâo: " + traducao




}
