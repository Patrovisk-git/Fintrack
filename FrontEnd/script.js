const formulario = document.querySelector(".nova-transacao form");

const cardSaldo = document.querySelector(".card .saldo");
const cardReceita = document.querySelector(".card .receita");
const cardDespesa = document.querySelector(".card .despesa");
let transacoes = [];

formulario.addEventListener("submit", function(event){
    event.preventDefault();

    const descricao = document.getElementById("descricao").value;
    const valor = Number(document.getElementById("valor").value);
    const tipo = document.getElementById("tipo").value;

    const transacao={descricao,valor,tipo};
    console.log(descricao,valor,tipo);
    transacoes.push(transacao);
    console.log(transacoes);
});