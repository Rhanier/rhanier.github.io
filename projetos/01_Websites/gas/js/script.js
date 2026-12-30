
'use strict';
console.log("1_Gaso")

const campos = {
    kmlgas: document.querySelector('.inputkmlgas'),
    kmleta: document.querySelector('.inputkmleta'),
    precogas: document.querySelector('.inputprecogas'),
    precoeta: document.querySelector('.inputprecoeta')
};

const listaCarros = document.querySelector('.inputcarro');
const nomeCarro = document.querySelector('.nomecarro');
const mensagemCarro = document.getElementById('mensagemcarro');
const chaveCarros = 'gas-carros';
const valoresPadrao = { kmlgas: '16', kmleta: '13', precogas: '6', precoeta: '4' };

function carroLegado() {
    return {
        nome: localStorage.getItem('gas-carro') || 'Fit',
        kmlgas: localStorage.getItem('gas-kmlgas') || valoresPadrao.kmlgas,
        kmleta: localStorage.getItem('gas-kmleta') || valoresPadrao.kmleta
    };
}

function carregarCarros() {
    const dadosSalvos = localStorage.getItem(chaveCarros);
    if (dadosSalvos === null) {
        return [carroLegado()];
    }

    try {
        const dados = JSON.parse(dadosSalvos);
        if (Array.isArray(dados)) {
            return dados.filter((carro) =>
                carro &&
                typeof carro.nome === 'string' &&
                typeof carro.kmlgas === 'string' &&
                typeof carro.kmleta === 'string'
            );
        }
        console.error('A lista de carros salva não possui um formato válido.');
    } catch (error) {
        console.error('Não foi possível carregar a lista de carros salva.', error);
    }

    return [carroLegado()];
}

let carros = carregarCarros();
if (carros.length === 0) {
    carros = [carroLegado()];
}
localStorage.setItem(chaveCarros, JSON.stringify(carros));

Object.keys(valoresPadrao).forEach((campo) => {
    const chave = `gas-${campo}`;
    const valorSalvo = localStorage.getItem(chave);
    campos[campo].value = valorSalvo === null ? valoresPadrao[campo] : valorSalvo;

    if (campo === 'precogas' || campo === 'precoeta') {
        campos[campo].addEventListener('input', () => {
            localStorage.setItem(chave, campos[campo].value);
        });
    }
});

function renderizarCarros() {
    listaCarros.innerHTML = '';
    carros.forEach((carro) => {
        const opcao = document.createElement('option');
        opcao.value = carro.nome;
        opcao.textContent = carro.nome;
        listaCarros.appendChild(opcao);
    });
}

function selecionarCarro(carro) {
    listaCarros.value = carro.nome;
    nomeCarro.value = carro.nome;
    campos.kmlgas.value = carro.kmlgas;
    campos.kmleta.value = carro.kmleta;
    localStorage.setItem('gas-carro-selecionado', carro.nome);
    localStorage.setItem('gas-kmlgas', carro.kmlgas);
    localStorage.setItem('gas-kmleta', carro.kmleta);
}

renderizarCarros();
const carroSelecionadoSalvo = localStorage.getItem('gas-carro-selecionado');
const carroInicial = carros.find((carro) => carro.nome === carroSelecionadoSalvo) || carros[0];
selecionarCarro(carroInicial);

listaCarros.addEventListener('change', () => {
    const carro = carros.find((item) => item.nome === listaCarros.value);
    if (carro) {
        selecionarCarro(carro);
        mensagemCarro.textContent = '';
    }
});

document.getElementById('salvarcarro').addEventListener('click', () => {
    const nome = nomeCarro.value.trim();
    const kmlgas = campos.kmlgas.value;
    const kmleta = campos.kmleta.value;

    if (!nome) {
        mensagemCarro.textContent = 'Informe o nome do carro para salvar.';
        return;
    }
    if (!Number.isFinite(Number(kmlgas)) || Number(kmlgas) <= 0 ||
        !Number.isFinite(Number(kmleta)) || Number(kmleta) <= 0) {
        mensagemCarro.textContent = 'Informe consumos válidos e maiores que zero.';
        return;
    }

    const carro = { nome, kmlgas, kmleta };
    const indice = carros.findIndex((item) => item.nome.toLowerCase() === nome.toLowerCase());
    if (indice === -1) {
        carros.push(carro);
    } else {
        carros[indice] = carro;
    }

    localStorage.setItem(chaveCarros, JSON.stringify(carros));
    renderizarCarros();
    selecionarCarro(carro);
    mensagemCarro.textContent = 'Carro salvo.';
});

function calcular() {
    const kmlGas = parseFloat(document.querySelector('.inputkmlgas').value);
    const kmlEta = parseFloat(document.querySelector('.inputkmleta').value);
    const precoGas = parseFloat(document.querySelector('.inputprecogas').value);
    const precoEta = parseFloat(document.querySelector('.inputprecoeta').value);
    const resultadoDiv = document.getElementById('resultado');

    if (isNaN(kmlGas) || isNaN(kmlEta) || isNaN(precoGas) || isNaN(precoEta)) {
      resultadoDiv.textContent = 'Por favor, preencha todos os campos corretamente.';
      resultadoDiv.className = 'resultado erro';
      resultadoDiv.style.display = 'block';
      return;
    }

    const custoGas = precoGas / kmlGas;
    const custoEta = precoEta / kmlEta;

    let precoG = custoEta - custoGas
    let precoE = custoGas - custoEta


    if (custoGas < custoEta) {
      resultadoDiv.textContent = 'Gasolina é mais vantajosa! ' + precoG.toFixed(2) + ' reais mais barato';
      resultadoDiv.className = 'resultado sucesso';
    } 
    
    else if (custoEta < custoGas) {
        resultadoDiv.textContent = 'Etanol é  mais vantajoso!  ' + precoE.toFixed(2) + ' reais mais barato';
        resultadoDiv.className = 'resultado sucesso';
        }
    else {
        resultadoDiv.textContent = 'Mesmo Preço! Pode escolher qualquer um!';
        resultadoDiv.className = 'resultado sucesso';

    }
    resultadoDiv.style.display = 'block';
  }
