const cardContainer = document.querySelector(".card-container");
const campoBusca = document.querySelector("#campo-busca");
let dados = [];

async function carregarDados() {
    let resposta = await fetch("data.json");
    dados = await resposta.json();
    renderizarCards(dados);
}

function iniciarBusca() {
    const termoBusca = campoBusca.value.toLowerCase();
    const resultados = dados.filter(dado => 
        dado.nome.toLowerCase().includes(termoBusca) || 
        dado.descricao.toLowerCase().includes(termoBusca)
    );
    renderizarCards(resultados);
}

function renderizarCards(items) {
    // Limpa os cards existentes antes de renderizar novos
    cardContainer.innerHTML = '';

    for (const item of items){
        let article = document.createElement("article");
        article.classList.add("card");
        article.innerHTML = `
        <h2>${item.nome}</h2>
        <p>${item.data_criacao}</p>
        <p>${item.descricao}</p>
        <a href="${item.link}" target="_blank">Saiba Mais</a>
        `;
        cardContainer.appendChild(article);
    }
}

// Carrega todos os dados quando a página é carregada pela primeira vez
carregarDados();
