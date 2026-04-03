function buscarCEP() {
  let cep = document.getElementById("cep").value;

  if (cep.length !== 8) {
    alert("CEP deve ter 8 números");
    return;
  }

  fetch(`https://viacep.com.br/ws/${cep}/json/`)
    .then(res => res.json())
    .then(dados => {
      if (dados.erro) {
        alert("CEP não encontrado");
        return;
      }

      document.getElementById("rua").value = dados.logradouro;
      document.getElementById("cidade").value = dados.localidade;
      document.getElementById("estado").value = dados.uf;
    })
}