
function verifica(){
   let nota = document.getElementById("nota").value;
   console.log("Nota inserida:",nota);
    if(nota >= 7){
        document.getElementById("resultado").innerHTML = "Aluno(a)Aprovado";
        alert("Aluno(a) Aprovado!");
    } else {
        document.getElementById("resultado").innerHTML  = "Aluno(a) Reprovado";
        alert("Aluno(a) Reprovado!");
    }
   
}
function calcularDesconto(){

    let valorProduto = document.getElementById("valorProduto").value;
    let valorPorcentagem = document.getElementById("valorPorcentagem").value;
    let porcentagemDesconto = valorProduto * valorPorcentagem / 100;
    let precoFinal  = valorProduto - porcentagemDesconto;

    let precofinal = valorProduto - porcentagemDesconto;

    if(valorProduto <= 0 || valorPorcentagem <0){
        alert("Valor do produto deve ser maior que zero e porcentagem deve ser maior que zero.");
    }
    else{
        console.log("Valor do produto inicial inserido:",valorProduto);
        console.log("Porcentagem de: "+valorPorcentagem+"% de desconto");
        console.log("Valor de desconto calculado:",porcentagemDesconto);
        console.log("Valor final do produto com desconto:",precofinal+"R$");

        alert("Valor do desconto: " + porcentagemDesconto);
        alert("Valor final: " + precoFinal);
    }

    

}