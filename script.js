// 1. Definição das Versões
const titleA = "Aumente suas vendas em 30% com nossa IA";
const titleB = "A ferramenta que todo Gestor de Tráfego precisa";

// 2. Seleção dos elementos
const h1 = document.getElementById('main-title');
const btn = document.getElementById('cta-button');
const displayA = document.getElementById('count-a');
const displayB = document.getElementById('count-b');

// 3. Sorteio da Versão (A ou B)
// Usamos o localStorage para que, se o usuário der F5, ele continue vendo a mesma versão
let versaoSorteada = localStorage.getItem('versao_teste');

if (!versaoSorteada) {
    versaoSorteada = Math.random() < 0.5 ? 'A' : 'B';
    localStorage.setItem('versao_teste', versaoSorteada);
}

// 4. Aplicação do Visual conforme o sorteio
if (versaoSorteada === 'A') {
    h1.innerText = titleA;
    btn.classList.add('bg-blue-600', 'hover:bg-blue-700');
} else {
    h1.innerText = titleB;
    btn.classList.add('bg-green-600', 'hover:bg-green-700');
}

// 5. Rastreamento de Conversão (Cliques)
btn.addEventListener('click', () => {
    // Pegamos quantos cliques já existem ou começamos em 0
    let cliques = parseInt(localStorage.getItem(`cliques_${versaoSorteada}`)) || 0;
    cliques++;
    
    localStorage.setItem(`cliques_${versaoSorteada}`, cliques);
    alert(`Parabéns! Você converteu na Versão ${versaoSorteada}`);
    atualizarPlacar();
});

// Função para atualizar os números no painel cinza
function atualizarPlacar() {
    displayA.innerText = localStorage.getItem('cliques_A') || 0;
    displayB.innerText = localStorage.getItem('cliques_B') || 0;
}

// Inicia o placar ao carregar a página
atualizarPlacar();