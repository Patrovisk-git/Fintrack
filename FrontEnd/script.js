const form = document.querySelector("form"); //pega o formulario no html
const tbody = document.querySelector("tbody");

const cardSaldo = document.querySelector(".card .saldo");
const cardReceita = document.querySelector(".card .receita");
const cardDespesa = document.querySelector(".card .despesa");
let transacoes = JSON.parse(localStorage.getItem("transacoes")) || [];

const botoesFiltro = document.querySelectorAll(".btn-filtro")
let filtroAtual = "todos"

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

  const transacoesFiltradas = transacoes.filter(function(transacao){
    if(filtroAtual === "todos")return true
    return transacao.tipo === filtroAtual
  })

  transacoesFiltradas.forEach(function (transacao) {
    const indexOriginal = transacoes.indexOf(transacao)
    const sinal = transacao.tipo === "receita" ? "+" : "-";
    const classe = transacao.tipo === "receita" ? "receita" : "despesa";

    tbody.innerHTML += `<tr>
    <td>${transacao.descricao}</td>
    <td>${transacao.tipo}</td>
    <td class="${classe}">${sinal} ${formatarMoeda(transacao.valor)}</td>
    <td>
     <button class="btn-excluir" onclick="removerTransacao(${indexOriginal})">Excluir</button> 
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
  cardDespesa.textContent = formatarMoeda(totalDespesas);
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

botoesFiltro.forEach(function (botao){
  botao.addEventListener("click", function(){
    botoesFiltro.forEach(btn => btn.classList.remove("ativo"))
    botao.classList.add("ativo")

    filtroAtual = botao.dataset.filtro

    if(document.startViewTransition){
      document.startViewTransition(()=> atualizarTabela())
    }else{
      atualizarTabela()
    }
  })
})

const cards = document.querySelectorAll(".card")
cards.forEach(function(card){
  card.addEventListener("mousemove", function(event){
    const rect = card.getBoundingClientRect()
    const x = event.clientX - rect.left
    const y = event.clientY - rect.top

    card.style.setProperty("--x", `${x}px`)
    card.style.setProperty("--y", `${y}px`)
   })
})

atualizarTabela();
atualizarCards();
