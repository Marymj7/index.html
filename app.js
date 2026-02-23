// agenda.js
let contatos = JSON.parse(localStorage.getItem('agendaContatos')) || [];
let contatoEmEdicao = null;

const filtroInput = document.getElementById('filtro');
const nomeInput    = document.getElementById('nome');
const emailInput   = document.getElementById('email');
const telInput     = document.getElementById('telefone');
const btnSalvar    = document.getElementById('btn-salvar');
const totalEl      = document.getElementById('totalContatos');
const corpoTabela  = document.getElementById('corpoTabela');

// Funções auxiliares
function salvarNoLocalStorage() {
  localStorage.setItem('agendaContatos', JSON.stringify(contatos));
  atualizarTotal();
}

function atualizarTotal() {
  totalEl.textContent = `Total de contatos: ${contatos.length}`;
}

function renderizarTabela(filtro = '') {
  corpoTabela.innerHTML = '';

  const termo = filtro.toLowerCase().trim();

  contatos
    .filter(c => c.nome.toLowerCase().includes(termo))
    .forEach((contato, index) => {
      const tr = document.createElement('tr');

      tr.innerHTML = `
        <td>${contato.nome}</td>
        <td>${contato.email}</td>
        <td>${contato.telefone}</td>
        <td class="acoes">
          <button class="btn-edit" data-index="${index}">Editar</button>
          <button class="btn-delete" data-index="${index}">Excluir</button>
        </td>
      `;

      corpoTabela.appendChild(tr);
    });
}

function limparFormulario() {
  nomeInput.value = '';
  emailInput.value = '';
  telInput.value = '';
  contatoEmEdicao = null;
  btnSalvar.textContent = 'Salvar';
}

function salvarContato() {
  const nome = nomeInput.value.trim();
  const email = emailInput.value.trim();
  const telefone = telInput.value.trim();

  if (!nome) {
    alert('O nome é obrigatório!');
    return;
  }

  const contato = { nome, email, telefone };

  if (contatoEmEdicao !== null) {
    contatos[contatoEmEdicao] = contato;
    contatoEmEdicao = null;
    btnSalvar.textContent = 'Salvar';
  } else {
    contatos.push(contato);
  }

  salvarNoLocalStorage();
  renderizarTabela(filtroInput.value);
  limparFormulario();
}

// Eventos
btnSalvar.addEventListener('click', salvarContato);

filtroInput.addEventListener('input', () => {
  renderizarTabela(filtroInput.value);
});

corpoTabela.addEventListener('click', (e) => {
  const btn = e.target;
  const index = parseInt(btn.dataset.index);

  if (btn.classList.contains('btn-edit')) {
    const c = contatos[index];
    nomeInput.value = c.nome;
    emailInput.value = c.email;
    telInput.value = c.telefone;
    contatoEmEdicao = index;
    btnSalvar.textContent = 'Atualizar';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  else if (btn.classList.contains('btn-delete')) {
    if (!confirm('Deseja excluir este contato?')) return;
    contatos.splice(index, 1);
    salvarNoLocalStorage();
    renderizarTabela(filtroInput.value);
  }
});

// Inicialização
atualizarTotal();
renderizarTabela();