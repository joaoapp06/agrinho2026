// Ação do botão principal de scroll
document.getElementById('btn-conhecer').addEventListener('click', function() {
    document.getElementById('pilares').scrollIntoView({ behavior: 'smooth' });
});

// Banco de dados dinâmico de fatos sobre o Agro Sustentável
const fatosAgro = [
    "A agricultura de precisão pode reduzir o uso de pesticidas e fertilizantes em até 30%.",
    "A rotação de culturas evita o desgaste do solo e reduz drasticamente a necessidade de adubos químicos.",
    "O uso de bioinsumos (defensivos naturais) cresce mais de 15% ao ano no combate a pragas.",
    "Sistemas de ILPF (Integração Lavoura-Pecuária-Floresta) conseguem neutralizar a emissão de gases de efeito estufa da pecuária.",
    "O gotejamento na irrigação economiza até 50% mais água em comparação com métodos tradicionais."
];

// Lógica para mostrar os fatos de forma rotativa ao clicar
const botaoFato = document.getElementById('btn-fato');
const textoFato = document.getElementById('fato-exibido');
let indiceAtual = 0;

botaoFato.addEventListener('click', function() {
    // Exibe o fato atual
    textoFato.textContent = fatosAgro[indiceAtual];
    
    // Passa para o próximo fato (e volta para o início se acabar)
    indiceAtual = (indiceAtual + 1) % fatosAgro.length;
});