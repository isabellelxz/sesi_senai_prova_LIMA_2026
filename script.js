const form = document.getElementById("formJogo");
const lista = document.getElementById("listaJogos");
const pesquisa = document.getElementById("pesquisa");
const total = document.getElementById("totalJogos");
const botaoSalvar = document.getElementById("botaoSalvar");

let jogos = JSON.parse(localStorage.getItem("geekGames")) || [];
let editando = null;

function salvarDados() {
    localStorage.setItem("geekGames", JSON.stringify(jogos));
}

function atualizarTela(filtro = "") {
    lista.innerHTML = "";

    const encontrados = jogos.filter(jogo =>
        jogo.nome.toLowerCase().includes(filtro.toLowerCase())
    );

    total.textContent = `${jogos.length} jogo(s) cadastrado(s)`;

    if (encontrados.length === 0) {
        lista.innerHTML = `<p class="vazio">
            ${filtro ? "Nenhum jogo encontrado." : "Sua biblioteca ainda está vazia."}
        </p>`;
        return;
    }

    encontrados.forEach(jogo => {
        const card = document.createElement("div");
        card.className = "card-jogo";

        const imagem = document.createElement("img");
        imagem.src = jogo.imagem || "https://placehold.co/500x300/211a30/ffffff?text=Geek+Games";
        imagem.alt = "Capa de " + jogo.nome;
        imagem.onerror = () => {
            imagem.src = "https://placehold.co/500x300/211a30/ffffff?text=Geek+Games";
        };

        const conteudo = document.createElement("div");
        conteudo.className = "card-conteudo";

        const titulo = document.createElement("h3");
        titulo.textContent = jogo.nome;

        const genero = document.createElement("span");
        genero.className = "tag";
        genero.textContent = jogo.genero;

        const plataforma = document.createElement("span");
        plataforma.className = "tag";
        plataforma.textContent = jogo.plataforma;

        const descricao = document.createElement("p");
        descricao.textContent = jogo.descricao || "Sem descrição.";

        const acoes = document.createElement("div");
        acoes.className = "acoes";

        const editar = document.createElement("button");
        editar.className = "editar";
        editar.textContent = "Editar";
        editar.onclick = () => editarJogo(jogo.id);

        const excluir = document.createElement("button");
        excluir.className = "excluir";
        excluir.textContent = "Excluir";
        excluir.onclick = () => excluirJogo(jogo.id);

        acoes.append(editar, excluir);
        conteudo.append(titulo, genero, plataforma, descricao, acoes);
        card.append(imagem, conteudo);

        lista.appendChild(card);
    });
}

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const genero = document.getElementById("genero").value;
    const plataforma = document.getElementById("plataforma").value;
    const imagem = document.getElementById("imagem").value.trim();
    const descricao = document.getElementById("descricao").value.trim();

    const jogo = {
        id: editando !== null ? editando : Date.now(),
        nome,
        genero,
        plataforma,
        imagem,
        descricao
    };

    if (editando !== null) {
        const indice = jogos.findIndex(item => item.id === editando);
        jogos[indice] = jogo;
        editando = null;
        botaoSalvar.textContent = "Adicionar à biblioteca";
    } else {
        jogos.push(jogo);
    }

    salvarDados();
    atualizarTela(pesquisa.value);
    form.reset();

    alert("Jogo salvo com sucesso!");
});

function editarJogo(id) {
    const jogo = jogos.find(item => item.id === id);

    document.getElementById("nome").value = jogo.nome;
    document.getElementById("genero").value = jogo.genero;
    document.getElementById("plataforma").value = jogo.plataforma;
    document.getElementById("imagem").value = jogo.imagem;
    document.getElementById("descricao").value = jogo.descricao;

    editando = id;
    botaoSalvar.textContent = "Salvar alterações";

    document.getElementById("cadastro").scrollIntoView({
        behavior: "smooth"
    });
}

function excluirJogo(id) {
    const confirmar = confirm("Tem certeza que deseja excluir este jogo?");

    if (!confirmar) return;

    jogos = jogos.filter(jogo => jogo.id !== id);

    salvarDados();
    atualizarTela(pesquisa.value);
}

pesquisa.addEventListener("input", function() {
    atualizarTela(this.value);
});

atualizarTela();

