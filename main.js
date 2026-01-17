let telefones = [];

function formatarTelefone(campo) {
  let valor = campo.value.replace(/\D/g, "").substring(0, 11);

  if (valor.length <= 2) {
    campo.value = "(" + valor;
  } else {
    campo.value = "(" + valor.substring(0, 2) + ") " + valor.substring(2);
  }
}

function cadastrarContato() {
  let nome = document.getElementById("nome").value;
  let telefone = document.getElementById("telefone").value;

  if (nome === "" || telefone === "") {
    alert("Preencha todos os campos!");
    return;
  }

  if (telefone.length < 14) {
    alert("Digite um telefone válido!");
    return;
  }

  if (telefones.includes(telefone)) {
    alert(`O telefone ${telefone} já foi cadastrado`);
    return;
  }

  telefones.push(telefone);

  let linha = document.createElement("tr");

  let colunaNome = document.createElement("td");
  let colunaTelefone = document.createElement("td");
  let colunaAcao = document.createElement("td");

  colunaNome.innerHTML = nome;
  colunaTelefone.innerHTML = telefone;

  let botaoRemover = document.createElement("span");
  botaoRemover.innerHTML = "❌";
  botaoRemover.style.cursor = "pointer";
  botaoRemover.style.color = "red";

  botaoRemover.onclick = function () {
    removerContato(linha, telefone);
  };

  colunaAcao.appendChild(botaoRemover);

  linha.appendChild(colunaNome);
  linha.appendChild(colunaTelefone);
  linha.appendChild(colunaAcao);

  document.getElementById("tabelaContatos").appendChild(linha);

  document.getElementById("nome").value = "";
  document.getElementById("telefone").value = "";
}

function removerContato(linha, telefone) {
  linha.remove();

  let index = telefones.indexOf(telefone);
  if (index > -1) {
    telefones.splice(index, 1);
  }
}
