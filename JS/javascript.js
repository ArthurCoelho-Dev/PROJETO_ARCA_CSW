const USUARIOS = {
    tutor:      { senha: '123456',   destino: 'index.html',      nome: 'Tutor',      perfil: 'tutor' },
    candidato:  { senha: 'cand!098', destino: 'index.html',      nome: 'Candidato',  perfil: 'candidato' },
    ong:        { senha: 'ong$-135', destino: 'ong.html',        nome: 'ONG',        perfil: 'ong' },
    prefeitura: { senha: 'pref@456', destino: 'prefeitura.html', nome: 'Prefeitura', perfil: 'prefeitura' }
};

const PAGINAS_LIVRES = ['login.html', 'cadastro.html'];

function getPagina() {
    const p = window.location.pathname;
    const f = p.substring(p.lastIndexOf('/') + 1);
    return f === '' ? 'index.html' : f;
}

function getUsuario() {
    const u = sessionStorage.getItem('arca-usuario');
    return u ? JSON.parse(u) : null;
}

function salvarUsuario(dados) {
    sessionStorage.setItem('arca-usuario', JSON.stringify(dados));
}

function sair() {
    sessionStorage.removeItem('arca-usuario');
    window.location.replace('login.html');
}

function aplicarHeader() {
    const usuario = getUsuario();
    if (!usuario) return;

    const iconeEl = document.getElementById('icone-perfil');
    if (iconeEl) {
        iconeEl.textContent = usuario.nome.charAt(0).toUpperCase();
        if (usuario.perfil === 'ong')        iconeEl.href = 'ong.html';
        else if (usuario.perfil === 'prefeitura') iconeEl.href = 'prefeitura.html';
        else                                 iconeEl.href = 'perfil.html';
    }

    const saudacao = document.getElementById('saudacao-usuario');
    if (saudacao) saudacao.textContent = 'Olá, ' + usuario.nome + '!';

    aplicarSidebar(usuario);
    aplicarBottomNav(usuario);
}

function aplicarSidebar(usuario) {
    const nav = document.querySelector('#sidebar nav');
    if (!nav) return;

    const perfil = usuario.perfil;
    const paginaAtual = getPagina();

    const MENUS = {
        tutor: [
            { href: 'index.html',       icon: '⌂', label: 'Home' },
            { href: 'adocao.html',      icon: '♡', label: 'Adoção' },
            { href: 'agendamento.html', icon: '▣', label: 'Agendamento' },
            { href: 'denuncia.html',    icon: '⚠', label: 'Denúncia' },
            { href: 'ouvidoria.html',   icon: '◱', label: 'Ouvidoria' },
            { href: 'configuracao.html',icon: '⚙', label: 'Configuração' },
            { href: 'perfil.html',      icon: '○', label: 'Perfil', classe: 'sidebar-perfil' }
        ],
        candidato: [
            { href: 'index.html',       icon: '⌂', label: 'Home' },
            { href: 'adocao.html',      icon: '♡', label: 'Adoção' },
            { href: 'denuncia.html',    icon: '⚠', label: 'Denúncia' },
            { href: 'ouvidoria.html',   icon: '◱', label: 'Ouvidoria' },
            { href: 'configuracao.html',icon: '⚙', label: 'Configuração' },
            { href: 'perfil.html',      icon: '○', label: 'Perfil', classe: 'sidebar-perfil' }
        ],
        ong: [
            { href: 'ong.html',         icon: '⌂', label: 'Painel ONG' },
            { href: 'ong-adocoes.html',      icon: '♡', label: 'Animais Cadastrados' },
            { href: 'ong-denuncias.html',    icon: '⚠', label: 'Denúncias Recebidas' },
            { href: 'ouvidoria.html',   icon: '◱', label: 'Ouvidoria' },
            { href: 'configuracao.html',icon: '⚙', label: 'Configuração' },
            { href: 'perfil.html',      icon: '○', label: usuario.nome, classe: 'sidebar-perfil' }
        ],
        prefeitura: [
            { href: 'prefeitura.html',  icon: '⌂', label: 'Painel Admin' },
            { href: 'prefeitura-usuarios.html',      icon: '♡', label: 'Usuarios' },
            { href: 'prefeitura-agendamentos.html', icon: '▣', label: 'Agendamentos' },
            { href: 'prefeitura-denuncias.html',    icon: '⚠', label: 'Denúncias' },
            { href: 'ouvidoria.html',   icon: '◱', label: 'Ouvidoria' },
            { href: 'configuracao.html',icon: '⚙', label: 'Configuração' },
            { href: 'perfil.html',      icon: '○', label: usuario.nome, classe: 'sidebar-perfil' }
        ]
    };

    const itens = MENUS[perfil] || MENUS.tutor;
    nav.innerHTML = itens.map(item => {
        const ativo = paginaAtual === item.href ? ' class="' + (item.classe || '') + ' active"' : (item.classe ? ' class="' + item.classe + '"' : '');
        return '<a href="' + item.href + '"' + ativo + '>' + item.icon + ' ' + item.label + '</a>';
    }).join('');
}

function aplicarBottomNav(usuario) {
    const nav = document.querySelector('.bottom-nav');
    if (!nav) return;

    const perfil = usuario.perfil;
    const paginaAtual = getPagina();

    const NAVS = {
        tutor: [
            { href: 'index.html',       icon: '⌂', label: 'Home' },
            { href: 'adocao.html',      icon: '♡', label: 'Adoção' },
            { href: 'agendamento.html', icon: '▣', label: 'Agend.' },
            { href: 'denuncia.html',    icon: '⚠', label: 'Denúncia' }
        ],
        candidato: [
            { href: 'index.html',       icon: '⌂', label: 'Home' },
            { href: 'adocao.html',      icon: '♡', label: 'Adoção' },
            { href: 'denuncia.html',    icon: '⚠', label: 'Denúncia' },
            { href: 'perfil.html',      icon: '○', label: 'Perfil' }
        ],
        ong: [
            { href: 'ong.html',         icon: '⌂', label: 'Painel' },
            { href: 'ong-adocoes.html',      icon: '♡', label: 'Adoções' },
            { href: 'ong-denuncias.html',    icon: '⚠', label: 'Denúncias' },
            { href: 'ong-animais.html',      icon: '○', label: 'Animais' }
        ],
        prefeitura: [
            { href: 'prefeitura.html',  icon: '⌂', label: 'Painel' },
            { href: 'prefeitura-denuncias.html',      icon: '♡', label: 'Denúncias' },
            { href: 'prefeitura-usuarios.html',    icon: '⚠', label: 'Usuarios' },
            { href: 'prefeitura-agendamentos.html',      icon: '○', label: 'Agendamentos' }
        ]
    };

    const itens = NAVS[perfil] || NAVS.tutor;
    nav.innerHTML = itens.map(item => {
        const ativo = paginaAtual === item.href ? ' class="active"' : '';
        return '<a href="' + item.href + '"' + ativo + '><span>' + item.icon + '</span>' + item.label + '</a>';
    }).join('');
}

function verificarAcesso() {
    const pagina = getPagina();
    const usuario = getUsuario();

    if (PAGINAS_LIVRES.includes(pagina)) return;

    if (!usuario) {
        window.location.replace('login.html');
        return;
    }

    const paginasPrefeitura = ['prefeitura.html'];
    const paginasOng        = ['ong.html'];

    if (paginasPrefeitura.includes(pagina) && usuario.perfil !== 'prefeitura') {
        window.location.replace('index.html');
        return;
    }
    if (paginasOng.includes(pagina) && usuario.perfil !== 'ong') {
        window.location.replace('index.html');
        return;
    }
}

document.addEventListener('DOMContentLoaded', function () {

    verificarAcesso();
    aplicarHeader();

    const btnEntrar = document.getElementById('btn-entrar');
    if (btnEntrar) {
        btnEntrar.addEventListener('click', fazerLogin);
        const campoSenha = document.getElementById('campo-senha');
        if (campoSenha) {
            campoSenha.addEventListener('keydown', function (e) {
                if (e.key === 'Enter') fazerLogin();
            });
        }
    }

    const menuToggle   = document.getElementById('menu-toggle');
    const closeSidebar = document.getElementById('close-sidebar');
    const sidebar      = document.getElementById('sidebar');
    const overlay      = document.getElementById('sidebar-overlay');

    if (menuToggle)   menuToggle.addEventListener('click', () => { sidebar.classList.add('active'); overlay.classList.add('active'); });
    if (closeSidebar) closeSidebar.addEventListener('click', () => { sidebar.classList.remove('active'); overlay.classList.remove('active'); });
    if (overlay)      overlay.addEventListener('click', () => { sidebar.classList.remove('active'); overlay.classList.remove('active'); });

    const btnFiltrar    = document.getElementById('btn-abrir-filtros');
    const painelFiltros = document.getElementById('painel-filtros');
    const btnAplicar    = document.getElementById('btn-aplicar-filtros');
    const btnLimpar     = document.getElementById('btn-limpar-filtros');

    if (btnFiltrar && painelFiltros) {
        btnFiltrar.addEventListener('click', () => {
            const aberto = !painelFiltros.hidden;
            painelFiltros.hidden = aberto;
            btnFiltrar.classList.toggle('aberto', !aberto);
        });
    }

    if (painelFiltros) painelFiltros.addEventListener('change', atualizarContador);

    if (btnAplicar) {
        btnAplicar.addEventListener('click', () => {
            painelFiltros.hidden = true;
            btnFiltrar.classList.remove('aberto');
        });
    }

    if (btnLimpar) {
        btnLimpar.addEventListener('click', () => {
            document.querySelectorAll('.filtros input[type="checkbox"]').forEach(c => c.checked = false);
            document.querySelectorAll('.filtros input[type="text"]').forEach(i => i.value = '');
            atualizarContador();
        });
    }

    if (document.getElementById('animal-nome') !== null) carregarAnimal();

    const btnFavorito = document.querySelector('.btn-favorito');
    if (btnFavorito) {
        btnFavorito.addEventListener('click', () => btnFavorito.classList.toggle('ativo'));
    }

    const agendForm = document.getElementById('form-agendamento');
    if (agendForm) {
        agendForm.addEventListener('submit', function (e) {
            e.preventDefault();
            document.getElementById('tela-form').style.display = 'none';
            document.getElementById('tela-revisao').style.display = 'block';
        });
    }
});

function fazerLogin() {
    const campoUsuario = document.getElementById('campo-usuario');
    const campoSenha   = document.getElementById('campo-senha');
    const erro         = document.getElementById('erro-login');

    if (!campoUsuario || !campoSenha) return;

    const usuario = campoUsuario.value.trim().toLowerCase();
    const senha   = campoSenha.value;
    const perfil  = USUARIOS[usuario];

    if (!perfil || perfil.senha !== senha) {
        erro.hidden = false;
        campoSenha.value = '';
        campoSenha.focus();
        return;
    }

    erro.hidden = true;

    salvarUsuario({
        usuario: usuario,
        nome:    perfil.nome,
        perfil:  perfil.perfil
    });

    window.location.replace(perfil.destino);
}

function atualizarContador() {
    const contador = document.getElementById('filtro-contador');
    if (!contador) return;
    const marcados = document.querySelectorAll('.filtros input:checked').length;
    contador.textContent = Math.max(6 - marcados, 1) + ' animais com esses filtros';
}

const ANIMAIS = {
    rex: {
        nome: 'Rex', raca: 'Golden Retriever', foto: 'Media/Rex.webp',
        chips: ['Grande', '1 Ano', 'Macho', 'Vacinado'],
        descricao: 'Rex é um cachorro muito enérgico e amigável que está procurando um lar definitivo. Ele foi resgatado das ruas e agora está totalmente recuperado e pronto para adoção. Ele adora brincar de buscar e fazer longas caminhadas.',
        compat: { 'Crianças': 3, 'Outros animais': 4, 'Espaço externo': 5 }
    },
    mel: {
        nome: 'Mel', raca: 'Gata SRD', foto: 'Media/Gato.webp',
        chips: ['Pequena', '2 Anos', 'Fêmea', 'Vacinada'],
        descricao: 'Mel é uma gatinha dócil e carinhosa. Foi resgatada de uma situação de abandono e se adaptou muito bem ao convívio com pessoas. Ideal para apartamentos.',
        compat: { 'Crianças': 4, 'Outros animais': 3, 'Espaço externo': 2 }
    },
    bolinha: {
        nome: 'Bolinha', raca: 'Labrador Mix', foto: 'Media/Dog.webp',
        chips: ['Grande', '3 Anos', 'Macho', 'Castrado'],
        descricao: 'Bolinha é um cão grande e brincalhão. Adora crianças e outros animais. Precisa de um espaço amplo para gastar energia. Já castrado e com vacinas em dia.',
        compat: { 'Crianças': 5, 'Outros animais': 5, 'Espaço externo': 5 }
    },
    luna: {
        nome: 'Luna', raca: 'Gata Persa Mix', foto: 'Media/Outro gato.webp',
        chips: ['Pequena', 'Filhote', 'Fêmea', 'Vacinada'],
        descricao: 'Luna é um filhote de apenas 4 meses. Muito curiosa e ativa, adora brincar com qualquer coisa que encontra. Busca um lar com paciência e carinho.',
        compat: { 'Crianças': 5, 'Outros animais': 4, 'Espaço externo': 3 }
    },
    thor: {
        nome: 'Thor', raca: 'Vira-lata caramelo', foto: 'Media/Caramelo.webp',
        chips: ['Grande', '4 Anos', 'Macho', 'Vacinado'],
        descricao: 'Thor é um cão leal e protetor. Passou por maus-tratos antes do resgate, mas hoje é um companheiro confiável. Precisa de um tutor experiente e paciente.',
        compat: { 'Crianças': 3, 'Outros animais': 2, 'Espaço externo': 5 }
    },
    nina: {
        nome: 'Nina', raca: 'Poodle Mix', foto: 'Media/Bob.webp',
        chips: ['Pequena', '1 Ano', 'Fêmea', 'Castrada'],
        descricao: 'Nina é uma cachorra pequena e cheia de vida. Se dá bem com todo mundo e adora colo. Perfeita para quem mora em apartamento e busca uma companheira animada.',
        compat: { 'Crianças': 5, 'Outros animais': 5, 'Espaço externo': 2 }
    }
};

function carregarAnimal() {
    const id     = new URLSearchParams(window.location.search).get('id');
    const animal = ANIMAIS[id];
    if (!animal) { window.location.replace('adocao.html'); return; }

    document.title = animal.nome + ' - ARCA';
    document.getElementById('animal-foto').src = animal.foto;
    document.getElementById('animal-foto').alt = animal.nome;
    document.getElementById('animal-nome').textContent = animal.nome;
    document.getElementById('animal-raca').textContent = animal.raca;
    document.getElementById('animal-descricao').textContent = animal.descricao;

    const chipsEl = document.getElementById('animal-chips');
    if (chipsEl) chipsEl.innerHTML = animal.chips.map(c => '<span class="chip">' + c + '</span>').join('');

    const compatEl = document.getElementById('animal-compat');
    if (compatEl) {
        compatEl.innerHTML = Object.entries(animal.compat).map(([label, valor]) => {
            const dots = Array.from({ length: 5 }, (_, i) =>
                '<div class="compat-dot' + (i < valor ? ' on' : '') + '"></div>'
            ).join('');
            return '<div class="compat-item"><span>' + label + '</span><div class="compat-barra">' + dots + '</div></div>';
        }).join('');
    }

    const btnAdotar = document.getElementById('btn-adotar');
    if (btnAdotar) btnAdotar.href = 'adocao-confirmacao.html?animal=' + id;
}

function aprovar(btn) {
    const item = btn.closest('.painel-item');
    item.style.opacity = '0.5';
    item.querySelector('.painel-acoes').innerHTML = '<span class="status-badge status-concluido">Aprovado</span>';
}

function recusar(btn) {
    const item = btn.closest('.painel-item');
    item.style.opacity = '0.5';
    item.querySelector('.painel-acoes').innerHTML = '<span class="status-badge status-aberto">Recusado</span>';
}

function cadastrarAnimal() {
    const nome  = document.getElementById('novo-nome').value.trim();
    const esp   = document.getElementById('nova-especie').value;
    const porte = document.getElementById('novo-porte').value;
    const desc  = document.getElementById('nova-descricao').value.trim();
    const msg   = document.getElementById('msg-cadastro');

    if (!nome || !esp || !porte || !desc) {
        alert('Preencha todos os campos antes de cadastrar.');
        return;
    }

    document.getElementById('novo-nome').value      = '';
    document.getElementById('nova-especie').value   = '';
    document.getElementById('novo-porte').value     = '';
    document.getElementById('nova-descricao').value = '';

    msg.hidden = false;
    setTimeout(() => { msg.hidden = true; }, 3000);

    const total = document.getElementById('total-animais');
    if (total) total.textContent = parseInt(total.textContent) + 1;
}

function irParaRevisao() {
    document.getElementById('tela-form').style.display = 'none';
    document.getElementById('tela-revisao').style.display = 'block';
}

function voltarForm() {
    document.getElementById('tela-revisao').style.display = 'none';
    document.getElementById('tela-form').style.display = 'block';
}


var ANIMAIS_FIXOS_PADRAO = [
    { id: 'fixo-rex',     nome: 'Rex',     especie: 'Cachorro', porte: 'Médio',   descricao: 'Cachorro enérgico e amigável, resgatado das ruas e totalmente recuperado.' },
    { id: 'fixo-mel',     nome: 'Mel',     especie: 'Gato',     porte: 'Pequeno', descricao: 'Gatinha dócil e carinhosa, ideal para apartamentos.' },
    { id: 'fixo-bolinha', nome: 'Bolinha', especie: 'Cachorro', porte: 'Grande',  descricao: 'Cão grande e brincalhão, adora crianças e outros animais.' },
    { id: 'fixo-luna',    nome: 'Luna',    especie: 'Gato',     porte: 'Pequeno', descricao: 'Filhote curiosa e ativa, busca um lar com paciência e carinho.' },
    { id: 'fixo-thor',    nome: 'Thor',    especie: 'Cachorro', porte: 'Grande',  descricao: 'Cão leal e protetor, precisa de tutor experiente e paciente.' },
    { id: 'fixo-nina',    nome: 'Nina',    especie: 'Cachorro', porte: 'Pequeno', descricao: 'Cachorra pequena e cheia de vida, perfeita para apartamento.' }
];

var LS_KEY      = 'arca-animais';
var LS_MIGRADO  = 'arca-animais-migrado';

function lerLS() {
    try { return JSON.parse(localStorage.getItem(LS_KEY)) || []; } catch(e) { return []; }
}
function salvarLS(lista) {
    try { localStorage.setItem(LS_KEY, JSON.stringify(lista)); } catch(e) {}
}

function migrarAnimaisFixos() {
    if (localStorage.getItem(LS_MIGRADO)) return;
    var lista = lerLS();
    var idsExistentes = lista.map(function(a) { return a.id; });
    for (var i = 0; i < ANIMAIS_FIXOS_PADRAO.length; i++) {
        if (idsExistentes.indexOf(ANIMAIS_FIXOS_PADRAO[i].id) === -1) {
            lista.unshift(ANIMAIS_FIXOS_PADRAO[i]);
        }
    }
    salvarLS(lista);
    localStorage.setItem(LS_MIGRADO, '1');
}

function cadastrarAnimal() {
    var nome  = document.getElementById('novo-nome').value.trim();
    var esp   = document.getElementById('nova-especie').value;
    var porte = document.getElementById('novo-porte').value;
    var desc  = document.getElementById('nova-descricao').value.trim();
    var msg   = document.getElementById('msg-cadastro');

    if (!nome || !esp || !porte || !desc) { alert('Preencha todos os campos.'); return; }

    var lista = lerLS();
    lista.push({ id: 'a' + Date.now(), nome: nome, especie: esp, porte: porte, descricao: desc });
    salvarLS(lista);

    document.getElementById('novo-nome').value      = '';
    document.getElementById('nova-especie').value   = '';
    document.getElementById('novo-porte').value     = '';
    document.getElementById('nova-descricao').value = '';

    msg.hidden = false;
    setTimeout(function() { msg.hidden = true; }, 3000);
    renderizarLista();
}

function renderizarLista() {
    var container = document.getElementById('lista-animais-ls');
    if (!container) return;

    var lista = lerLS();
    if (lista.length === 0) {
        container.innerHTML = '<p style="color:#888;font-size:14px;padding:8px 0;">Nenhum animal cadastrado ainda.</p>';
        return;
    }

    var html = '';
    for (var i = 0; i < lista.length; i++) {
        var a = lista[i];
        var borda = (i === lista.length - 1) ? ' style="border-bottom:none;"' : '';
        html +=
            '<div class="painel-item" id="item-' + a.id + '"' + borda + '>' +
                '<div class="painel-info">' +
                    '<strong>' + escapeHtml(a.nome) + '</strong>' +
                    '<span>' + escapeHtml(a.especie) + ' · ' + escapeHtml(a.porte) + ' · Disponível</span>' +
                '</div>' +
                '<div class="painel-acoes">' +
                    '<button class="btn-aceitar" onclick="abrirModal(\'' + a.id + '\')">Editar</button>' +
                    '<button class="btn-recusar" onclick="removerAnimal(\'' + a.id + '\')">Remover</button>' +
                '</div>' +
            '</div>';
    }
    container.innerHTML = html;
}

function abrirModal(id) {
    var animal = lerLS().filter(function(a) { return a.id === id; })[0];
    if (!animal) return;

    document.getElementById('edit-id').value        = animal.id;
    document.getElementById('edit-nome').value      = animal.nome;
    document.getElementById('edit-especie').value   = animal.especie;
    document.getElementById('edit-porte').value     = animal.porte;
    document.getElementById('edit-descricao').value = animal.descricao;
    document.getElementById('modal-edicao').style.display = 'flex';
}

function fecharModal() {
    document.getElementById('modal-edicao').style.display = 'none';
}

function salvarEdicao() {
    var id    = document.getElementById('edit-id').value;
    var nome  = document.getElementById('edit-nome').value.trim();
    var esp   = document.getElementById('edit-especie').value;
    var porte = document.getElementById('edit-porte').value;
    var desc  = document.getElementById('edit-descricao').value.trim();

    if (!nome || !esp || !porte || !desc) { alert('Preencha todos os campos.'); return; }

    var lista = lerLS().map(function(a) {
        return a.id === id ? { id: id, nome: nome, especie: esp, porte: porte, descricao: desc } : a;
    });
    salvarLS(lista);
    fecharModal();
    renderizarLista();
}

function removerAnimal(id) {
    if (!confirm('Deseja remover este animal?')) return;
    salvarLS(lerLS().filter(function(a) { return a.id !== id; }));
    renderizarLista();
}

function escapeHtml(str) {
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

function injetarCrudUI() {
    migrarAnimaisFixos();

    if (!document.getElementById('modal-edicao')) {
        var modal = document.createElement('div');
        modal.id = 'modal-edicao';
        modal.style.cssText =
            'display:none;position:fixed;inset:0;background:rgba(0,0,0,.45);' +
            'z-index:999;align-items:center;justify-content:center;padding:16px;';
        modal.innerHTML =
            '<div style="background:#fff;border-radius:12px;padding:24px;width:100%;max-width:460px;' +
                    'box-shadow:0 8px 32px rgba(0,0,0,.18);">' +
                '<p style="font-weight:700;font-size:17px;margin:0 0 16px;">Editar Animal</p>' +
                '<input type="hidden" id="edit-id">' +
                '<div class="grupo"><label>Nome do animal</label>' +
                    '<input type="text" id="edit-nome"></div>' +
                '<div class="grupo"><label>Espécie</label>' +
                    '<select id="edit-especie">' +
                        '<option value="">Selecione</option>' +
                        '<option>Cachorro</option><option>Gato</option><option>Outro</option>' +
                    '</select></div>' +
                '<div class="grupo"><label>Porte</label>' +
                    '<select id="edit-porte">' +
                        '<option value="">Selecione</option>' +
                        '<option>Pequeno</option><option>Médio</option><option>Grande</option>' +
                    '</select></div>' +
                '<div class="grupo"><label>Descrição</label>' +
                    '<textarea id="edit-descricao"></textarea></div>' +
                '<div style="display:flex;gap:10px;margin-top:8px;">' +
                    '<button class="btn-principal" onclick="salvarEdicao()" style="flex:1;">Salvar</button>' +
                    '<button class="btn-recusar" onclick="fecharModal()" style="flex:1;padding:10px;">Cancelar</button>' +
                '</div>' +
            '</div>';
        modal.addEventListener('click', function(e) { if (e.target === modal) fecharModal(); });
        document.body.appendChild(modal);
    }

    var cardAtivos = document.getElementById('card-animais-ativos');
    if (cardAtivos) {
        var tituloEl = cardAtivos.querySelector('.secao-card-titulo');
        if (tituloEl) {
            var container = document.createElement('div');
            container.id = 'lista-animais-ls';
            cardAtivos.innerHTML = '';
            if (tituloEl) cardAtivos.appendChild(tituloEl);
            cardAtivos.appendChild(container);
        }
    } else {
        if (!document.getElementById('lista-animais-ls')) {
            var secao = document.createElement('div');
            secao.className = 'secao-card';
            secao.innerHTML =
                '<p class="secao-card-titulo">Animais Ativos</p>' +
                '<div id="lista-animais-ls"></div>';
            var cardCadastro = document.querySelector('.secao-card');
            if (cardCadastro && cardCadastro.parentNode) {
                cardCadastro.parentNode.insertBefore(secao, cardCadastro.nextSibling);
            } else {
                document.querySelector('main').appendChild(secao);
            }
        }
    }
    renderizarLista();
}
