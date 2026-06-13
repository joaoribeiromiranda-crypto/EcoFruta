/**
 * ECOFRUTA APPLICATION ENGINE
 * Projeto Homologado para Competição Acadêmica - C.E.I.A.S.
 * Desenvolvedor: João Ribeiro de Miranda | Data de Criação: 12/06/2026
 */

// ==========================================================================
// 1. DATA REPOSITORY: 30 VARIEDADES COM EMOJI DE MELANCIA DECORATIVO
// ==========================================================================
const BANCO_FRUTAS = [
    { nome: "Abacate 🍉", desc: "Fornece gorduras monoinsaturadas saudáveis para o coração. Suas árvores desempenham papel crucial impedindo a erosão do solo florestal.", eco: "Pegada Hídrica: Alta controlada" },
    { nome: "Abacaxi 🍉", desc: "Fruta tropical rica em bromelina, enzima catalisadora da digestão. Adapta-se muito bem a solos arenosos e de clima quente.", eco: "Manejo: Solos tropicais abertos" },
    { nome: "Acerola 🍉", desc: "Altíssima densidade de Vitamina C ativa. Produção e distribuição regional com baixíssimo índice de emissão no frete.", eco: "Pegada de Carbono: Mínima / Excelente" },
    { nome: "Ameixa 🍉", desc: "Rica em fibras solúveis e insolúveis benéficas ao organismo. Excelente estabilidade e conservação pós-colheita natural.", eco: "Sustentabilidade: Estável em zonas temperadas" },
    { nome: "Amora 🍉", desc: "Pequeno fruto silvestre carregado de antocianinas antioxidantes. Seus arbustos atraem microfauna e polinizadores vitais.", eco: "Biodiversidade: Altíssima atração biológica" },
    { nome: "Banana 🍉", desc: "Excelente fonte de potássio e energia cellular. Apresenta uma casca protetora perfeitamente orgânica e compostável.", eco: "Resíduos: Desperdício zero de embalagem" },
    { nome: "Cacau 🍉", desc: "Fruto nativo essencial para a sustentação de sistemas de cultivo em 'cabruca' (sob a sombra de árvores nativas).", eco: "Agroecologia: Protetor ativo de florestas" },
    { nome: "Caju 🍉", desc: "Fruto nativo do ecossistema brasileiro. Aproveitamento integral da castanha e do pedúnculo carnudo.", eco: "Eficiência: Aproveitamento industrial total" },
    { nome: "Caqui 🍉", desc: "Doce e de textura aveludada, apresenta ótimos índices de vitamina A. Colheita sazonal que respeita o ciclo da terra.", eco: "Pegada de Carbono: Reduzida na safra" },
    { nome: "Carambola 🍉", desc: "Formato estrelado peculiar com alta concentração de hidratação. Ideal para plantios e quintais urbanos funcionais.", eco: "Cultivo: Quintais produtivos integrados" },
    { nome: "Cereja 🍉", desc: "Possui melatonina natural, elemento regulador dos ciclos de sono. Cultivada predominantemente em pomares temperados.", eco: "Logística: Exige cadeia fria controlada" },
    { nome: "Coco 🍉", desc: "Fornece água rica em minerais hidreletrolíticos. Seus coqueiros ajudam na fixação e proteção de faixas litorâneas.", eco: "Conservação: Barreira natural costeira" },
    { nome: "Cupuaçu 🍉", desc: "Superfruto da Amazônia. Sua polpa aromática dá sustentabilidade econômica a diversas cooperativas ribeirinhas.", eco: "Socioambiental: Fortalece comunidades tradicionais" },
    { nome: "Figo 🍉", desc: "Uma das espécies frutíferas pioneiras cultivadas pelo homem. Fonte expressiva de cálcio e minerais alcalinos.", eco: "Manejo Eco: Baixíssima dependência química" },
    { nome: "Framboesa 🍉", desc: "Pequena e delicada, rica em fitonutrientes que combatem o estresse oxidativo das células humanas.", eco: "Pegada Hídrica: Localizada e moderada" },
    { nome: "Goiaba 🍉", desc: "Fruta rústica com teor vitamínico superior ao dos citrinos tradicionais. Altamente adaptável a climas severos.", eco: "Impacto Climático: Baixíssimo no território nacional" },
    { nome: "Graviola 🍉", desc: "Sabor subácido marcante, muito empregada na fabricação de sucos e polpas congeladas de alto valor nutricional.", eco: "Sustentabilidade: Valorização da flora regional" },
    { nome: "Kiwi 🍉", desc: "Fornece actinidina, auxiliando de forma contundente o metabolismo de quebra proteica corporal.", eco: "Distribuição: Pegada logística moderada" },
    { nome: "Laranja 🍉", desc: "Líder global de produção de sucos naturais. Pomares bem geridos previnem a degradação e desertificação do solo.", eco: "Manejo: Grandes cinturões verdes fixadores" },
    { nome: "Limão 🍉", desc: "Excelente propriedade cítrica purificadora e conservante gastronômico natural de alimentos orgânicos.", eco: "Uso Ecológico: Substitui aditivos químicos industriais" },
    { nome: "Maçã 🍉", desc: "Contém altos teores de pectina, regulando as taxas lipídicas. Excelente capacidade de armazenamento natural de longo prazo.", eco: "Durabilidade: Elevada conservação pós-colheita" },
    { nome: "Mamão 🍉", desc: "Fruta rústica com teor vitamínico superior ao dos citrinos tradicionais. Altamente adaptável a climas severos.", eco: "Disponibilidade: Constante em todas as safras" },
    { nome: "Manga 🍉", desc: "Fruta tropical robusta. Suas árvores centenárias agem como massivos sumidouros urbanos na retenção de poluentes.", eco: "Sequestro de Carbono: Elevado por árvore" },
    { nome: "Maracujá 🍉", desc: "Rico em alcaloides relaxantes naturais. Sua cultura depende estritamente da preservação de abelhas mamangavas.", eco: "Ecologia: Dependência total de polinizadores nativos" },
    { nome: "Melancia 🍉", desc: "Constituída quase em sua totalidade por água filtrada pela planta. Modelo ideal de hidratação direta e sustentável.", eco: "Pegada Hídrica: Reduzida em cookies locais" },
    { nome: "Melão 🍉", desc: "Grande ação diurética carregada de bioflavonoides ativos que atuam positivamente na rede vascular.", eco: "Irrigação: Requer gotejamento monitorado" },
    { nome: "Morango 🍉", desc: "Sabor e apelo comercial marcantes. Recomenda-se priorizar produtores que utilizam manejo orgânico sem pesticidas.", eco: "Solo: Exige rotação orgânica protetora" },
    { nome: "Pera 🍉", desc: "Textura leve e alto teor hídrico. Apresenta propriedades hipoalergênicas ideais para alimentação infantil.", eco: "Manejo: Seguro com baixo impacto ecológico" },
    { nome: "Pêssego 🍉", desc: "Carregado de carotenoides, agentes naturais de fotoproteção celular da derme humana.", eco: "Clima: Alta dependência de ciclos frios controlados" },
    { nome: "Uva 🍉", desc: "Casca rica em resveratrol, fitoquímico associado à longevidade celular e à proteção do sistema circulatório.", eco: "Agroecologia: Vinhedos estruturados mantêm microclimas" }
];

// ==========================================================================
// 2. BOOTSTRAP: INICIALIZAÇÃO DE COMPONENTES E ESCOPO GLOBAL DE EVENTOS
// ==========================================================================
document.addEventListener("DOMContentLoaded", () => {
    inicializarEnciclopedia();
    inicializarAnimacaoScroll();
    configurarEventosGerais();
});

// ==========================================================================
// 3. EVENT HANDLERS: ACESSIBILIDADE, SEARCH ENGINE E EVENTOS GERAIS
// ==========================================================================
function configurarEventosGerais() {
    const btnTema = document.getElementById("btnMudarTema");
    if (btnTema) {
        btnTema.addEventListener("click", () => {
            document.body.classList.toggle("light-theme");
        });
    }

    let tamanhoAtual = 100;
    const btnAumentar = document.getElementById("btnAumentarFonte");
    const btnDiminuir = document.getElementById("btnDiminuirFonte");

    if (btnAumentar && btnDiminuir) {
        btnAumentar.addEventListener("click", () => {
            if (tamanhoAtual < 120) {
                tamanhoAtual += 5;
                document.documentElement.style.fontSize = `${tamanhoAtual}%`;
            }
        });

        btnDiminuir.addEventListener("click", () => {
            if (tamanhoAtual > 85) {
                tamanhoAtual -= 5;
                document.documentElement.style.fontSize = `${tamanhoAtual}%`;
            }
        });
    }

    const btnCalcular = document.getElementById("btnCalcular");
    if (btnCalcular) btnCalcular.addEventListener("click", calcularImpacto);

    const inputBusca = document.getElementById("inputBusca");
    if (inputBusca) inputBusca.addEventListener("keyup", filtrarFrutas);

    const checkboxesMissoes = document.querySelectorAll(".missao-check");
    checkboxesMissoes.forEach(box => {
        box.addEventListener("change", atualizarPlacar);
    });
}

// ==========================================================================
// 4. CALC ENGINE: ALGORITMO DE PEGADA ECOLÓGICA E LOGÍSTICA
// ==========================================================================
function calcularImpacto() {
    const qtdInput = document.getElementById("quantidadeFruta").value;
    const origemSelect = document.getElementById("origemFruta").value;
    const boxResultado = document.getElementById("resultadoCalc");

    if (!qtdInput || qtdInput <= 0) {
        boxResultado.style.display = "block";
        boxResultado.innerHTML = `<p style="color: var(--watermelon-pink);">Insira um peso numérico válido maior que zero.</p>`;
        return;
    }

    const quantidade = parseFloat(qtdInput);
    let economiaCO2 = 0;
    let economiaAgua = 0;
    let parecerEco = "";

    switch (origemSelect) {
        case "local":
            economiaCO2 = quantidade * 1.8; 
            economiaAgua = quantidade * 15;
            parecerEco = "Excelente! Consumindo localmente você elimina os gases estufa da cadeia logística transcontinental.";
            break;
        case "nacional":
            economiaCO2 = quantidade * 0.6;
            economiaAgua = quantidade * 5;
            parecerEco = "Bom balanço. O transporte rodoviário interno tem impacto moderado, mas apoia a estrutura econômica nacional.";
            break;
        case "importada":
            economiaCO2 = 0;
            economiaAgua = 0;
            parecerEco = "Alerta de Importação: Alimentos transportados de outros continentes possuem alta pegada de carbono devido ao frete de longa distância.";
            break;
    }

    boxResultado.style.display = "block";
    boxResultado.innerHTML = `
        <h4 style="color: var(--watermelon-green); margin-bottom: 0.5rem;">Resultado da Análise Eco</h4>
        <p>Ao longo de um ano, sua escolha atual poupa estimados <strong>${(economiaCO2 * 52).toFixed(1)} kg de CO₂</strong>.</p>
        <p>Economia hídrica indireta de processamento: <strong>${(economiaAgua * 52).toFixed(0)} Litros de água</strong>.</p>
        <p style="margin-top: 0.8rem; font-size: 0.9rem; color: var(--text-muted);">${parecerEco}</p>
    `;
}

// ==========================================================================
// 5. ENCYCLOPEDIA RENDERER: INJEÇÃO E FILTRAGEM DINÂMICA
// ==========================================================================
function inicializarEnciclopedia() {
    const containerChips = document.getElementById("containerChips");
    if (!containerChips) return;

    containerChips.innerHTML = "";
    BANCO_FRUTAS.forEach((fruta, index) => {
        const btnChip = document.createElement("button");
        btnChip.className = "chip";
        btnChip.innerText = fruta.nome;
        btnChip.setAttribute("data-index", index);
        btnChip.addEventListener("click", () => selecionarFruta(index, btnChip));
        containerChips.appendChild(btnChip);
    });
}

function selecionarFruta(index, chipElemento) {
    document.querySelectorAll(".chip").forEach(c => c.classList.remove("active"));
    if (chipElemento) chipElemento.classList.add("active");

    const fruta = BANCO_FRUTAS[index];
    const painelNome = document.getElementById("nomeFrutaAtiva");
    const painelDesc = document.getElementById("descricaoFrutaAtiva");
    const painelEco = document.getElementById("statusEcoFruta");

    if (fruta) {
        painelNome.innerText = fruta.nome;
        painelDesc.innerText = fruta.desc;
        painelEco.style.display = "inline-block";
        painelEco.innerText = fruta.eco;
    }
}

function filtrarFrutas() {
    const termoBusca = document.getElementById("inputBusca").value.toLowerCase();
    const chips = document.querySelectorAll(".chip");

    chips.forEach(chip => {
        const nomeFruta = chip.innerText.toLowerCase();
        if (nomeFruta.includes(termoBusca)) {
            chip.style.display = "inline-block";
        } else {
            chip.style.display = "none";
        }
    });
}

// ==========================================================================
// 6. GAMIFICATION ENGINE: PLACAR DINÂMICO DE METAS SUSTENTÁVEIS
// ==========================================================================
function atualizarPlacar() {
    const checkboxes = document.querySelectorAll(".missao-check");
    let pontuacaoTotal = 0;

    checkboxes.forEach(box => {
        if (box.checked) {
            pontuacaoTotal += parseInt(box.getAttribute("data-pontos") || 0);
        }
    });

    const displayPlacar = document.getElementById("ecoScore");
    const msgPlacar = document.getElementById("mensagemScore");

    if (displayPlacar) displayPlacar.innerText = pontuacaoTotal;

    if (msgPlacar) {
        if (pontuacaoTotal === 0) {
            msgPlacar.innerText = "Inicie suas missões para salvar o ecossistema!";
            msgPlacar.style.color = "var(--watermelon-pink)";
        } else if (pontuacaoTotal < 30) {
            msgPlacar.innerText = "Bom começo! Continue adotando hábitos verdes.";
            msgPlacar.style.color = "var(--text-muted)";
        } else {
            msgPlacar.innerText = "Herói Ecológico! Suas escolhas protegem o planeta!";
            msgPlacar.style.color = "var(--watermelon-green)";
        }
    }
}

// ==========================================================================
// 7. SCROLL ENGINE ANIMATION: INTERSECTION OBSERVER DETECTOR
// ==========================================================================
function inicializarAnimacaoScroll() {
    const secoes = document.querySelectorAll("section");
    
    const configuracoesOpcoes = {
        threshold: 0.08,
        rootMargin: "0px 0px -25px 0px"
    };

    const observadorEfeitos = new IntersectionObserver((entradas, observador) => {
        entradas.forEach(entrada => {
            if (entrada.isIntersecting) {
                entrada.target.classList.add("visivel");
                observador.unobserve(entrada.target);
            }
        });
    }, configuracoesOpcoes);

    secoes.forEach(secao => observadorEfeitos.observe(secao));
}
