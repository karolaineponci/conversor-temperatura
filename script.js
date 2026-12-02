const UNIDADES = {
  c: { simbolo: '°C', paraC: v => v,                 deC: c => c },
  f: { simbolo: '°F', paraC: v => (v - 32) * 5 / 9, deC: c => c * 9 / 5 + 32 },
  k: { simbolo: 'K',  paraC: v => v - 273.15,        deC: c => c + 273.15 },
};

const ZERO_ABSOLUTO = -273.15
const BARRA_MIN = -20
const BARRA_MAX = 120

const estado = { origem: 'c', destino: 'f' }

const campos = {
  c: document.getElementById('c'),
  f: document.getElementById('f'),
  k: document.getElementById('k'),
};

const quadro = document.getElementById('resultado');
const textoDe = document.getElementById('de');
const textoValor = document.getElementById('valor');
const marcador = document.getElementById('marcador');
const botoesDestino = document.querySelectorAll('.destino button');

function formatar(n) {
    let r = Math.round(n * 100) / 100
    if (r === 0) r = 0
    return new Intl.NumberFormat('pt-Br', { maximumFractionDigits: 2, useGrouping: false }).format(r)
}

function lerNumero(texto) {
    const t = texto.trim().replace(',', '.')
    if (t === '' || t === '-') return null
    const n = Number(t)
    return Number.isFinite(n) ? n : null
}

function atualizarBotoes() {
    quadro.dataset.target = estado.destino
    botoesDestino.forEach(botao => {
        const unidade = botao.dataset.target
        botao.disabled = unidade === estado.origem
        botao.setAttribute('aria-pressed', String(unidade === estado.destino))
    })
}

// quando a entrada não é válida, mostra uma mensagem de aviso e limpa os outros campos
function mostrarMensagem(origem, de, valor, ehAviso) {
    Object.keys(campos).forEach(u => { if (u !== origem) campos[u].value = ''; })
    textoDe.textContent = de
    textoValor.textContent = valor
    textoValor.classList.toggle('aviso', ehAviso)
    marcador.style.left = '0%'
}

function sincronizar(origem) {
    if (origem !== estado.origem) {
        if (estado.destino === origem) estado.destino = estado.origem;
        estado.origem = origem;
    }
    atualizarBotoes()

  const numero = lerNumero(campos[origem].value);
  const simbolo = UNIDADES[origem].simbolo;

  if (numero === null) {
    mostrarMensagem(origem, 'Digite um valor', '—', false);
    return;
  }

    const celsius = UNIDADES[origem].paraC(numero);
  if (celsius < ZERO_ABSOLUTO - 1e-9) {
    mostrarMensagem(origem, `${formatar(numero)} ${simbolo}`, 'Abaixo do zero absoluto', true);
    return;
  }

  textoDe.textContent = `${formatar(numero)} ${simbolo} equivalem a`;
  textoValor.textContent = `${formatar(UNIDADES[estado.destino].deC(celsius))} ${UNIDADES[estado.destino].simbolo}`;
  textoValor.classList.remove('aviso');

    Object.keys(UNIDADES).forEach(u => {
    if (u !== origem) campos[u].value = formatar(UNIDADES[u].deC(celsius));
  });

  const pct = ((celsius - BARRA_MIN) / (BARRA_MAX - BARRA_MIN)) * 100;
  marcador.style.left = Math.min(100, Math.max(0, pct)) + '%';
}

Object.entries(campos).forEach(([unidade, input]) => {
  input.addEventListener('input', () => sincronizar(unidade));
});

document.querySelectorAll('.setas button').forEach(botao => {
  botao.addEventListener('click', () => {
    const unidade = botao.closest('.campo').dataset.unit;
    const atual = lerNumero(campos[unidade].value) ?? 0;
    const novo = Math.round((atual + Number(botao.dataset.step)) * 100) / 100;
    campos[unidade].value = formatar(novo);
    sincronizar(unidade);
  });
});

botoesDestino.forEach(botao => {
    botao.addEventListener('click', () => {
        estado.destino = botao.dataset.target
        atualizarBotoes()
    })
})

sincronizar('c')