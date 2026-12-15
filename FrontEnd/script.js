const form = document.querySelector("form"); //pega o formulario no html
const tbody = document.querySelector("tbody");

const cardSaldo = document.querySelector(".card .saldo");
const cardReceita = document.querySelector(".card .receita");
const cardDespesa = document.querySelector(".card .despesa");
let transacoes = JSON.parse(localStorage.getItem("transacoes")) || [];

form.addEventListener("submit", function (event) {
  // Escutar o clique no botão de enviar
  event.preventDefault();

  const descricao = document.getElementById("descricao").value;
  const valor = Number(document.getElementById("valor").value);
  const tipo = document.getElementById("tipo").value;
  console.log(descricao, valor, tipo);
  const novaTransacao = { descricao, valor, tipo };
  transacoes.push(novaTransacao);
  salvarTransacoes();

  form.reset();
  atualizarTabela();
  atualizarCards();
});

function atualizarTabela() {
  tbody.innerHTML = "";

  transacoes.forEach(function (transacao, index) {
    const sinal = transacao.tipo === "receita" ? "+" : "-";
    const classe = transacao.tipo === "receita" ? "receita" : "despesa";

    tbody.innerHTML += `<tr>
    <td>${transacao.descricao}</td>
    <td>${transacao.tipo}</td>
    <td class="${classe}">${sinal} ${formatarMoeda(transacao.valor)}</td>
    <td>
     <button class="btn-excluir" onclick="removerTransacao(${index})">Excluir</button> 
    </td>
    </tr>`;
  });
}

function atualizarCards() {
  let totalReceitas = 0;
  let totalDespesas = 0;

  transacoes.forEach(function (transacao) {
    if (transacao.tipo === "receita") {
      totalReceitas += transacao.valor;
    } else {
      totalDespesas += transacao.valor;
    }
  });

  const saldo = totalReceitas - totalDespesas;

  cardReceita.textContent = formatarMoeda(totalReceitas);
  cardDespesa.textContent = formatarMoeda(totalDespesa);
  cardSaldo.textContent = formatarMoeda(saldo);
}

function removerTransacao(index) {
  transacoes.splice(index, 1);
  atualizarTabela();
  atualizarCards();
  salvarTransacoes();
}

function salvarTransacoes() {
  localStorage.setItem("transacoes", JSON.stringify(transacoes));
}

function formatarMoeda(valor) {
  return valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

atualizarTabela();
atualizarCards();
