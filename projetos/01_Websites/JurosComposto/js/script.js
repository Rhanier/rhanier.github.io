function calcularJurosCompostos() {
  const valorInicial = parseFloat(document.getElementById('valorInicial').value);
  const taxaJuros = parseFloat(document.getElementById('taxaJuros').value) / 100;
  const qtdMeses = parseInt(document.getElementById('qtdMeses').value);
  const resultadoDiv = document.getElementById('resultadoCompostos');

  const montante = valorInicial * Math.pow(1 + taxaJuros, qtdMeses);

  resultadoDiv.textContent = `Montante: ${formatarMoeda(montante)}`;
  resultadoDiv.classList.add('show');
}

function calcularJurosSimples() {
  const valorInicial = parseFloat(document.getElementById('valorInicialSimples').value);
  const taxaJuros = parseFloat(document.getElementById('taxaJurosSimples').value) / 100;
  const qtdMeses = parseInt(document.getElementById('qtdMesesSimples').value);
  const resultadoDiv = document.getElementById('resultadoSimples');

  const montante = valorInicial * (1 + (taxaJuros * qtdMeses));

  resultadoDiv.textContent = `Montante: ${formatarMoeda(montante)}`;
  resultadoDiv.classList.add('show');
}

function formatarMoeda(valor) {
  return valor.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  });
}