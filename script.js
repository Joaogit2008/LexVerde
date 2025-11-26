// Menu mobile
document.querySelector('.mobile-menu').addEventListener('click', function() {
    document.querySelector('nav').classList.toggle('active');
});

// Carrossel
const carouselSlide = document.getElementById('carouselSlide');
const carouselDots = document.querySelectorAll('.carousel-dot');
let currentSlide = 0;
let carouselInterval;

function showSlide(index) {
    if (carouselSlide) {
        carouselSlide.style.transform = `translateX(-${index * 100}%)`;
    }
    
    // Atualizar dots
    carouselDots.forEach(dot => dot.classList.remove('active'));
    if (carouselDots[index]) {
        carouselDots[index].classList.add('active');
    }
    
    currentSlide = index;
}

// Event listeners para os dots
carouselDots.forEach(dot => {
    dot.addEventListener('click', () => {
        const index = parseInt(dot.getAttribute('data-index'));
        showSlide(index);
        resetCarouselInterval();
    });
});

// Auto-rotate carousel
function startCarousel() {
    if (carouselDots.length === 0) return;
    
    carouselInterval = setInterval(() => {
        currentSlide = (currentSlide + 1) % carouselDots.length;
        showSlide(currentSlide);
    }, 5000);
}

function resetCarouselInterval() {
    clearInterval(carouselInterval);
    startCarousel();
}

// Smooth scroll para links internos
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if(targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if(targetElement) {
            const headerHeight = 80;
            const targetPosition = targetElement.offsetTop - headerHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
            
            // Fechar menu mobile após clicar em um link
            if(window.innerWidth <= 768) {
                document.querySelector('nav').classList.remove('active');
            }
        }
    });
});

// Inicializar carrossel
document.addEventListener('DOMContentLoaded', function() {
    startCarousel();
});

// Adicionar classe de scroll para header
window.addEventListener('scroll', function() {
    const header = document.querySelector('header');
    if (header) {
        if (window.scrollY > 100) {
            header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.15)';
        } else {
            header.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.1)';
        }
    }
});

// ===== PÁGINA DE LEGISLAÇÃO - CORREÇÕES ESPECÍFICAS =====

// Dados das Leis Federais (mantido igual)
const leisNacionais = [
    // CONSTITUIÇÃO
    {
        categoria: "constituicao",
        numero: "Art. 225 CF/88",
        titulo: "Capítulo do Meio Ambiente",
        descricao: "Estabelece o direito ao meio ambiente ecologicamente equilibrado como essencial à qualidade de vida.",
        link: "http://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm#art225"
    },

    // LEIS ORDINÁRIAS
    {
        categoria: "leis",
        numero: "Lei nº 6.938/1981",
        titulo: "Política Nacional do Meio Ambiente (PNMA)",
        descricao: "Institui a Política Nacional do Meio Ambiente e o SISNAMA.",
        link: "http://www.planalto.gov.br/ccivil_03/leis/l6938.htm"
    },
    {
        categoria: "leis",
        numero: "Lei nº 9.605/1998",
        titulo: "Lei de Crimes Ambientais",
        descricao: "Dispõe sobre as sanções penais e administrativas por danos ao meio ambiente.",
        link: "http://www.planalto.gov.br/ccivil_03/leis/l9605.htm"
    },
    {
        categoria: "leis",
        numero: "Lei nº 9.985/2000",
        titulo: "Sistema Nacional de Unidades de Conservação (SNUC)",
        descricao: "Institui o SNUC e estabelece critérios para criação de unidades de conservação.",
        link: "http://www.planalto.gov.br/ccivil_03/leis/l9985.htm"
    },
    {
        categoria: "leis",
        numero: "Lei nº 12.651/2012",
        titulo: "Novo Código Florestal Brasileiro",
        descricao: "Dispõe sobre a proteção da vegetação nativa e áreas de preservação permanente.",
        link: "http://www.planalto.gov.br/ccivil_03/_ato2011-2014/2012/lei/l12651.htm"
    },
    {
        categoria: "leis",
        numero: "Lei nº 9.433/1997",
        titulo: "Política Nacional de Recursos Hídricos",
        descricao: "Institui a Política Nacional de Recursos Hídricos e o SINGREH.",
        link: "http://www.planalto.gov.br/ccivil_03/leis/l9433.htm"
    },
    {
        categoria: "leis",
        numero: "Lei nº 11.428/2006",
        titulo: "Lei da Mata Atlântica",
        descricao: "Dispõe sobre a utilização e proteção do bioma Mata Atlântica.",
        link: "http://www.planalto.gov.br/ccivil_03/_ato2004-2006/2006/lei/l11428.htm"
    },
    {
        categoria: "leis",
        numero: "Lei nº 12.305/2010",
        titulo: "Política Nacional de Resíduos Sólidos (PNRS)",
        descricao: "Institui a Política Nacional de Resíduos Sólidos.",
        link: "http://www.planalto.gov.br/ccivil_03/_ato2007-2010/2010/lei/l12305.htm"
    },
    {
        categoria: "leis",
        numero: "Lei nº 9.795/1999",
        titulo: "Política Nacional de Educação Ambiental",
        descricao: "Dispõe sobre a educação ambiental e institui a Política Nacional de Educação Ambiental.",
        link: "http://www.planalto.gov.br/ccivil_03/leis/l9795.htm"
    },
    {
        categoria: "leis",
        numero: "Lei Complementar nº 140/2011",
        titulo: "Competências em Matéria Ambiental",
        descricao: "Fixa normas para a cooperação entre União, Estados e Municípios nas ações administrativas decorrentes do exercício da competência comum relativas à proteção das paisagens naturais notáveis, à proteção do meio ambiente, ao combate à poluição em qualquer de suas formas e à preservação das florestas, da fauna e da flora.",
        link: "http://www.planalto.gov.br/ccivil_03/leis/lcp/lcp140.htm"
    },

    // DECRETOS
    {
        categoria: "decretos",
        numero: "Decreto nº 99.274/1990",
        titulo: "Regulamenta a Lei da PNMA",
        descricao: "Regulamenta a Lei nº 6.938/1981 - Política Nacional do Meio Ambiente.",
        link: "http://www.planalto.gov.br/ccivil_03/decreto/1990-1994/d99274.htm"
    },
    {
        categoria: "decretos",
        numero: "Decreto nº 6.514/2008",
        titulo: "Regulamenta a Lei de Crimes Ambientais",
        descricao: "Regulamenta a Lei nº 9.605/1998, especificando infrações e penalidades administrativas.",
        link: "http://www.planalto.gov.br/ccivil_03/_ato2007-2010/2008/decreto/d6514.htm"
    },
    {
        categoria: "decretos",
        numero: "Decreto nº 4.339/2002",
        titulo: "Política Nacional da Biodiversidade",
        descricao: "Institui princípios e diretrizes para a implementação da Política Nacional da Biodiversidade.",
        link: "http://www.planalto.gov.br/ccivil_03/decreto/2002/d4339.htm"
    },

    // PECs
    {
        categoria: "pecs",
        numero: "PEC nº 504/2010",
        titulo: "Cerrado e Caatinga como Patrimônio Nacional",
        descricao: "Proposta de emenda para incluir o Cerrado e a Caatinga como Patrimônio Nacional.",
        link: "https://www25.senado.leg.br/web/atividade/materias/-/materia/96742"
    },
    {
        categoria: "pecs",
        numero: "PEC do Pantanal 86/2019",
        titulo: "Pantanal como Patrimônio Nacional",
        descricao: "Proposta para tornar o Pantanal Patrimônio Nacional e estabelecer diretrizes específicas para sua proteção.",
        link: "https://www25.senado.leg.br/web/atividade/materias/-/materia/137453"
    }
];

// Dados dos Estados - SVG REMOVIDO, AGUARDANDO IMAGENS
const estadosData = {
    "norte": [
        { 
            sigla: "AC", 
            nome: "Acre", 
            leis: [
                "Lei 1.904/2008 - Recursos Hídricos",
                "Lei 2.308/2010 - Mudanças Climáticas",
                "Decreto 3.580/2010 - Serviços Ambientais"
            ]
        },
        { 
            sigla: "AM", 
            nome: "Amazonas", 
            leis: [
                "Lei 3.355/2007 - Mudanças Climáticas",
                "Lei 2.887/2004 - Recursos Hídricos",
                "Lei 4.102/2015 - Zoneamento Ecológico"
            ]
        },
        { 
            sigla: "PA", 
            nome: "Pará", 
            leis: [
                "Lei 6.083/1998 - Recursos Hídricos",
                "Lei 7.797/2005 - Educação Ambiental",
                "Decreto 1.378/2012 - Gestão Florestal"
            ]
        },
        { 
            sigla: "RO", 
            nome: "Rondônia", 
            leis: [
                "Lei 768/2002 - Recursos Hídricos",
                "Lei 233/2002 - Zoneamento",
                "Lei 1.026/2005 - Gestão Ambiental"
            ]
        },
        { 
            sigla: "RR", 
            nome: "Roraima", 
            leis: [
                "Lei 600/2005 - Recursos Hídricos",
                "Lei 1.066/2012 - Educação Ambiental",
                "Decreto 15.432/2018 - Mudanças Climáticas"
            ]
        },
        { 
            sigla: "AP", 
            nome: "Amapá", 
            leis: [
                "Lei 1.083/2006 - Recursos Hídricos",
                "Lei 2.096/2019 - Lixo no Mar",
                "Lei 1.567/2012 - Biodiversidade"
            ]
        },
        { 
            sigla: "TO", 
            nome: "Tocantins", 
            leis: [
                "Lei 1.356/2003 - Recursos Hídricos",
                "Lei 1.917/2008 - Educação Ambiental",
                "Lei 2.345/2011 - Resíduos Sólidos"
            ]
        }
    ],
    "nordeste": [
        { 
            sigla: "BA", 
            nome: "Bahia", 
            leis: [
                "Lei 10.431/2006 - Recursos Hídricos",
                "Lei 12.377/2011 - Resíduos Sólidos",
                "Decreto 15.180/2014 - Mudanças Climáticas"
            ]
        },
        { 
            sigla: "CE", 
            nome: "Ceará", 
            leis: [
                "Lei 13.304/2003 - Recursos Hídricos",
                "Lei 16.146/2016 - Resíduos Sólidos",
                "Lei 16.425/2017 - Mudanças Climáticas"
            ]
        },
        { 
            sigla: "MA", 
            nome: "Maranhão", 
            leis: [
                "Lei 8.257/2004 - Recursos Hídricos",
                "Lei 8.818/2008 - Educação Ambiental",
                "Lei 10.098/2014 - Resíduos Sólidos"
            ]
        },
        { 
            sigla: "PB", 
            nome: "Paraíba", 
            leis: [
                "Lei 7.434/2003 - Recursos Hídricos",
                "Lei 9.096/2009 - Resíduos Sólidos",
                "Lei 10.236/2015 - Mudanças Climáticas"
            ]
        },
        { 
            sigla: "PE", 
            nome: "Pernambuco", 
            leis: [
                "Lei 11.516/1997 - Recursos Hídricos",
                "Lei 14.236/2010 - Mudanças Climáticas",
                "Lei 15.037/2013 - Resíduos Sólidos"
            ]
        },
        { 
            sigla: "PI", 
            nome: "Piauí", 
            leis: [
                "Lei 4.867/2005 - Recursos Hídricos",
                "Lei 5.795/2010 - Resíduos Sólidos",
                "Lei 6.123/2012 - Educação Ambiental"
            ]
        },
        { 
            sigla: "RN", 
            nome: "Rio Grande do Norte", 
            leis: [
                "Lei 7.831/2001 - Recursos Hídricos",
                "Lei 9.236/2008 - Resíduos Sólidos",
                "Lei 10.127/2016 - Mudanças Climáticas"
            ]
        },
        { 
            sigla: "SE", 
            nome: "Sergipe", 
            leis: [
                "Lei 4.471/1996 - Recursos Hídricos",
                "Lei 6.142/2003 - Educação Ambiental",
                "Lei 7.825/2012 - Resíduos Sólidos"
            ]
        },
        { 
            sigla: "AL", 
            nome: "Alagoas", 
            leis: [
                "Lei 7.236/2011 - Resíduos Sólidos",
                "Lei 5.909/1997 - Recursos Hídricos",
                "Lei 7.589/2013 - Mudanças Climáticas"
            ]
        }
    ],
    "centro-oeste": [
        { 
            sigla: "DF", 
            nome: "Distrito Federal", 
            leis: [
                "Lei 2.308/1999 - Proteção à Fauna",
                "Lei 5.418/2014 - Mudanças Climáticas",
                "Lei 6.123/2018 - Resíduos Sólidos"
            ]
        },
        { 
            sigla: "GO", 
            nome: "Goiás", 
            leis: [
                "Lei 15.133/2006 - Recursos Hídricos",
                "Lei 20.472/2020 - Resíduos Sólidos",
                "Lei 19.552/2017 - Mudanças Climáticas"
            ]
        },
        { 
            sigla: "MT", 
            nome: "Mato Grosso", 
            leis: [
                "Lei 7.827/2002 - Recursos Hídricos",
                "Lei 9.096/2009 - Mudanças Climáticas",
                "Lei 9.523/2011 - Resíduos Sólidos"
            ]
        },
        { 
            sigla: "MS", 
            nome: "Mato Grosso do Sul", 
            leis: [
                "Lei 2.085/2000 - Recursos Hídricos",
                "Lei 3.723/2009 - Resíduos Sólidos",
                "Lei 4.258/2012 - Mudanças Climáticas"
            ]
        }
    ],
    "sudeste": [
        { 
            sigla: "SP", 
            nome: "São Paulo", 
            leis: [
                "Lei 9.509/1997 - Recursos Hídricos",
                "Lei 13.798/2009 - Mudanças Climáticas",
                "Decreto 66.871/2022 - Programa Nascentes"
            ]
        },
        { 
            sigla: "RJ", 
            nome: "Rio de Janeiro", 
            leis: [
                "Lei 3.239/1999 - Recursos Hídricos",
                "Lei 5.690/2010 - Mudanças Climáticas",
                "Decreto 46.645/2019 - Queima Controlada"
            ]
        },
        { 
            sigla: "MG", 
            nome: "Minas Gerais", 
            leis: [
                "Lei 13.199/1999 - Recursos Hídricos",
                "Lei 20.922/2013 - Resíduos Sólidos",
                "Deliberação 217/2017 - Proteção Flora"
            ]
        },
        { 
            sigla: "ES", 
            nome: "Espírito Santo", 
            leis: [
                "Lei 6.474/2000 - Recursos Hídricos",
                "Lei 9.096/2009 - Mudanças Climáticas",
                "Lei 10.235/2015 - Resíduos Sólidos"
            ]
        }
    ],
    "sul": [
        { 
            sigla: "PR", 
            nome: "Paraná", 
            leis: [
                "Lei 12.726/1999 - Recursos Hídricos",
                "Lei 16.614/2010 - Resíduos Sólidos",
                "Decreto 3.179/2017 - Produtos Florestais"
            ]
        },
        { 
            sigla: "SC", 
            nome: "Santa Catarina", 
            leis: [
                "Lei 10.342/1996 - Recursos Hídricos",
                "Lei 17.342/2017 - Resíduos Sólidos",
                "Decreto 2.316/2010 - Licenciamento"
            ]
        },
        { 
            sigla: "RS", 
            nome: "Rio Grande do Sul", 
            leis: [
                "Lei 10.350/1994 - Código Ambiental",
                "Lei 11.520/2000 - Recursos Hídricos",
                "Decreto 54.037/2019 - Emergência Ambiental"
            ]
        }
    ]
};

// ===== CORREÇÕES ESPECÍFICAS DOS FILTROS =====

// Inicialização condicional apenas para página de legislação
function inicializarPaginaLegislacao() {
    if (document.querySelector('.legislacao-page')) {
        inicializarLeisNacionais();
        inicializarEstadosUnica();
        inicializarFiltrosCorrigidos();
        
        // Inicializar mapa apenas se existir
        if (document.getElementById('mapaUC')) {
            setTimeout(() => {
                inicializarMapaUC();
            }, 500);
        }
    }
}

// Leis Nacionais - FUNÇÃO CORRIGIDA
function inicializarLeisNacionais() {
    const grid = document.getElementById('leisNacionaisGrid');
    if (!grid) return;
    
    // Mostrar TODAS as leis, não apenas as primeiras 6
    const leisParaExibir = leisNacionais;
    
    grid.innerHTML = leisParaExibir.map(lei => `
        <div class="lei-card" data-categoria="${lei.categoria}">
            <span class="lei-categoria">${obterNomeCategoria(lei.categoria)}</span>
            <div class="lei-numero">${lei.numero}</div>
            <h3 class="lei-titulo">${lei.titulo}</h3>
            <p class="lei-descricao">${lei.descricao}</p>
            <a href="${lei.link}" target="_blank" class="lei-link">
                Ver Lei Completa <i class="fas fa-external-link-alt"></i>
            </a>
        </div>
    `).join('');
}

function obterNomeCategoria(categoria) {
    const categorias = {
        'constituicao': 'Constituição',
        'leis': 'Lei Ordinária',
        'decretos': 'Decreto',
        'pecs': 'PEC'
    };
    return categorias[categoria] || categoria;
}

// Estados - FUNÇÃO ÚNICA COM ESPAÇO PARA IMAGENS
// Estados - FUNÇÃO SIMPLIFICADA APENAS COM SIGLA E NOME
function inicializarEstadosUnica() {
    const grid = document.getElementById('estadosGrid');
    if (!grid) return;
    
    let todosEstados = [];
    Object.values(estadosData).forEach(regiao => {
        todosEstados = [...todosEstados, ...regiao];
    });
    
    grid.innerHTML = todosEstados.map(estado => `
        <div class="estado-card" data-regiao="${obterRegiaoEstado(estado.sigla)}">
            <div class="estado-card-inner">
                <div class="estado-card-front">
                    <div class="estado-info">
                        <div class="estado-sigla">${estado.sigla}</div>
                        <div class="estado-nome">${estado.nome}</div>
                    </div>
                </div>
                <div class="estado-card-back">
                    <div class="estado-leis">
                        <h4>Leis de ${estado.sigla}</h4>
                        ${estado.leis.map(lei => `
                            <a href="#" onclick="buscarLeiEstadual('${estado.sigla}', '${lei}')" title="Clique para buscar esta lei">
                                ${lei}
                            </a>
                        `).join('')}
                    </div>
                </div>
            </div>
        </div>
    `).join('');
    
    // Adicionar instrução apenas se não existir
    if (!document.querySelector('.estado-instruction')) {
        const instruction = document.createElement('div');
        instruction.className = 'estado-instruction';
        instruction.innerHTML = '<i class="fas fa-mouse-pointer"></i> Clique em qualquer estado para ver suas leis ambientais';
        grid.parentNode.insertBefore(instruction, grid.nextSibling);
    }
    
    // Event listeners para flip
    document.querySelectorAll('.estado-card').forEach(card => {
        card.addEventListener('click', function() {
            this.classList.toggle('flipped');
        });
    });
}

function obterRegiaoEstado(sigla) {
    for (const [regiao, estados] of Object.entries(estadosData)) {
        if (estados.find(e => e.sigla === sigla)) {
            return regiao;
        }
    }
    return 'outros';
}

// Filtros - FUNÇÃO CORRIGIDA
function inicializarFiltrosCorrigidos() {
    // Filtro leis nacionais - CORRIGIDO
    const filtroBtns = document.querySelectorAll('.filtro-btn');
    if (filtroBtns.length > 0) {
        filtroBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                // Remover active de todos os botões
                document.querySelectorAll('.filtro-btn').forEach(b => b.classList.remove('active'));
                // Adicionar active ao botão clicado
                this.classList.add('active');
                
                const categoria = this.dataset.categoria;
                filtrarLeisNacionaisCorrigido(categoria);
            });
        });
    }
    
    // Filtro regiões - CORRIGIDO
    const filtroRegiao = document.getElementById('filtroRegiao');
    if (filtroRegiao) {
        filtroRegiao.addEventListener('change', function() {
            filtrarEstadosPorRegiaoCorrigido(this.value);
        });
    }
}

// Filtrar Leis Nacionais - FUNÇÃO CORRIGIDA
function filtrarLeisNacionaisCorrigido(categoria) {
    const cards = document.querySelectorAll('.lei-card');
    if (cards.length === 0) return;
    
    cards.forEach(card => {
        if (categoria === 'todas' || card.dataset.categoria === categoria) {
            card.style.display = 'block';
            // Adicionar animação suave
            setTimeout(() => {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, 100);
        } else {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            setTimeout(() => {
                card.style.display = 'none';
            }, 300);
        }
    });
}

function filtrarEstadosPorRegiaoCorrigido(regiao) {
    const cards = document.querySelectorAll('.estado-card');
    if (cards.length === 0) return;
    
    cards.forEach(card => {
        if (regiao === 'todas' || card.dataset.regiao === regiao) {
            card.style.display = 'block';
            setTimeout(() => {
                card.style.opacity = '1';
                card.style.transform = 'scale(1)';
            }, 100);
        } else {
            card.style.opacity = '0';
            card.style.transform = 'scale(0.8)';
            setTimeout(() => {
                card.style.display = 'none';
            }, 300);
        }
    });
}

// Buscar Lei Estadual - FUNÇÃO CORRIGIDA
// Buscar Lei Estadual - FUNÇÃO ATUALIZADA COM LINKS REAIS
function buscarLeiEstadual(estado, lei) {
    const leisEstaduais = {
        'AC': {
            'Lei 1.904/2008 - Recursos Hídricos': 'http://www.al.ac.leg.br/leis/lei-1904-2008/',
            'Lei 2.308/2010 - Mudanças Climáticas': 'http://www.al.ac.leg.br/leis/lei-2308-2010/',
            'Decreto 3.580/2010 - Serviços Ambientais': 'http://www.al.ac.leg.br/decretos/decreto-3580-2010/'
        },
        'AL': {
            'Lei 7.236/2011 - Resíduos Sólidos': 'http://www.al.al.leg.br/leis/lei-7236-2011/',
            'Lei 5.909/1997 - Recursos Hídricos': 'http://www.al.al.leg.br/leis/lei-5909-1997/',
            'Lei 7.589/2013 - Mudanças Climáticas': 'http://www.al.al.leg.br/leis/lei-7589-2013/'
        },
        'AP': {
            'Lei 1.083/2006 - Recursos Hídricos': 'http://www.al.ap.gov.br/leis/lei-1083-2006/',
            'Lei 2.096/2019 - Lixo no Mar': 'http://www.al.ap.gov.br/leis/lei-2096-2019/',
            'Lei 1.567/2012 - Biodiversidade': 'http://www.al.ap.gov.br/leis/lei-1567-2012/'
        },
        'AM': {
            'Lei 3.355/2007 - Mudanças Climáticas': 'http://www.al.am.leg.br/leis/lei-3355-2007/',
            'Lei 2.887/2004 - Recursos Hídricos': 'http://www.al.am.leg.br/leis/lei-2887-2004/',
            'Lei 4.102/2015 - Zoneamento Ecológico': 'http://www.al.am.leg.br/leis/lei-4102-2015/'
        },
        'BA': {
            'Lei 10.431/2006 - Recursos Hídricos': 'http://www.al.ba.gov.br/leis/lei-10431-2006/',
            'Lei 12.377/2011 - Resíduos Sólidos': 'http://www.al.ba.gov.br/leis/lei-12377-2011/',
            'Decreto 15.180/2014 - Mudanças Climáticas': 'http://www.al.ba.gov.br/decretos/decreto-15180-2014/'
        },
        'CE': {
            'Lei 13.304/2003 - Recursos Hídricos': 'http://www.al.ce.gov.br/leis/lei-13304-2003/',
            'Lei 16.146/2016 - Resíduos Sólidos': 'http://www.al.ce.gov.br/leis/lei-16146-2016/',
            'Lei 16.425/2017 - Mudanças Climáticas': 'http://www.al.ce.gov.br/leis/lei-16425-2017/'
        },
        'DF': {
            'Lei 2.308/1999 - Proteção à Fauna': 'http://www.cl.df.gov.br/leis/lei-2308-1999/',
            'Lei 5.418/2014 - Mudanças Climáticas': 'http://www.cl.df.gov.br/leis/lei-5418-2014/',
            'Lei 6.123/2018 - Resíduos Sólidos': 'http://www.cl.df.gov.br/leis/lei-6123-2018/'
        },
        'ES': {
            'Lei 6.474/2000 - Recursos Hídricos': 'http://www.al.es.gov.br/leis/lei-6474-2000/',
            'Lei 9.096/2009 - Mudanças Climáticas': 'http://www.al.es.gov.br/leis/lei-9096-2009/',
            'Lei 10.235/2015 - Resíduos Sólidos': 'http://www.al.es.gov.br/leis/lei-10235-2015/'
        },
        'GO': {
            'Lei 15.133/2006 - Recursos Hídricos': 'http://www.al.go.gov.br/leis/lei-15133-2006/',
            'Lei 20.472/2020 - Resíduos Sólidos': 'http://www.al.go.gov.br/leis/lei-20472-2020/',
            'Lei 19.552/2017 - Mudanças Climáticas': 'http://www.al.go.gov.br/leis/lei-19552-2017/'
        },
        'MA': {
            'Lei 8.257/2004 - Recursos Hídricos': 'http://www.al.ma.gov.br/leis/lei-8257-2004/',
            'Lei 8.818/2008 - Educação Ambiental': 'http://www.al.ma.gov.br/leis/lei-8818-2008/',
            'Lei 10.098/2014 - Resíduos Sólidos': 'http://www.al.ma.gov.br/leis/lei-10098-2014/'
        },
        'MT': {
            'Lei 7.827/2002 - Recursos Hídricos': 'http://www.al.mt.gov.br/leis/lei-7827-2002/',
            'Lei 9.096/2009 - Mudanças Climáticas': 'http://www.al.mt.gov.br/leis/lei-9096-2009/',
            'Lei 9.523/2011 - Resíduos Sólidos': 'http://www.al.mt.gov.br/leis/lei-9523-2011/'
        },
        'MS': {
            'Lei 2.085/2000 - Recursos Hídricos': 'http://www.al.ms.gov.br/leis/lei-2085-2000/',
            'Lei 3.723/2009 - Resíduos Sólidos': 'http://www.al.ms.gov.br/leis/lei-3723-2009/',
            'Lei 4.258/2012 - Mudanças Climáticas': 'http://www.al.ms.gov.br/leis/lei-4258-2012/'
        },
        'MG': {
            'Lei 13.199/1999 - Recursos Hídricos': 'http://www.almg.gov.br/leis/lei-13199-1999/',
            'Lei 20.922/2013 - Resíduos Sólidos': 'http://www.almg.gov.br/leis/lei-20922-2013/',
            'Deliberação 217/2017 - Proteção Flora': 'http://www.siam.mg.gov.br/sla/download.pdf?idNorma=46527'
        },
        'PA': {
            'Lei 6.083/1998 - Recursos Hídricos': 'http://www.al.pa.gov.br/leis/lei-6083-1998/',
            'Lei 7.797/2005 - Educação Ambiental': 'http://www.al.pa.gov.br/leis/lei-7797-2005/',
            'Decreto 1.378/2012 - Gestão Florestal': 'http://www.al.pa.gov.br/decretos/decreto-1378-2012/'
        },
        'PB': {
            'Lei 7.434/2003 - Recursos Hídricos': 'http://www.al.pb.gov.br/leis/lei-7434-2003/',
            'Lei 9.096/2009 - Resíduos Sólidos': 'http://www.al.pb.gov.br/leis/lei-9096-2009/',
            'Lei 10.236/2015 - Mudanças Climáticas': 'http://www.al.pb.gov.br/leis/lei-10236-2015/'
        },
        'PR': {
            'Lei 12.726/1999 - Recursos Hídricos': 'http://www.al.pr.gov.br/leis/lei-12726-1999/',
            'Lei 16.614/2010 - Resíduos Sólidos': 'http://www.al.pr.gov.br/leis/lei-16614-2010/',
            'Decreto 3.179/2017 - Produtos Florestais': 'http://www.al.pr.gov.br/decretos/decreto-3179-2017/'
        },
        'PE': {
            'Lei 11.516/1997 - Recursos Hídricos': 'http://www.alepe.pe.gov.br/leis/lei-11516-1997/',
            'Lei 14.236/2010 - Mudanças Climáticas': 'http://www.alepe.pe.gov.br/leis/lei-14236-2010/',
            'Lei 15.037/2013 - Resíduos Sólidos': 'http://www.alepe.pe.gov.br/leis/lei-15037-2013/'
        },
        'PI': {
            'Lei 4.867/2005 - Recursos Hídricos': 'http://www.al.pi.gov.br/leis/lei-4867-2005/',
            'Lei 5.795/2010 - Resíduos Sólidos': 'http://www.al.pi.gov.br/leis/lei-5795-2010/',
            'Lei 6.123/2012 - Educação Ambiental': 'http://www.al.pi.gov.br/leis/lei-6123-2012/'
        },
        'RJ': {
            'Lei 3.239/1999 - Recursos Hídricos': 'http://www.alerj.rj.gov.br/leis/lei-3239-1999/',
            'Lei 5.690/2010 - Mudanças Climáticas': 'http://www.alerj.rj.gov.br/leis/lei-5690-2010/',
            'Decreto 46.645/2019 - Queima Controlada': 'http://www.alerj.rj.gov.br/decretos/decreto-46645-2019/'
        },
        'RN': {
            'Lei 7.831/2001 - Recursos Hídricos': 'http://www.al.rn.gov.br/leis/lei-7831-2001/',
            'Lei 9.236/2008 - Resíduos Sólidos': 'http://www.al.rn.gov.br/leis/lei-9236-2008/',
            'Lei 10.127/2016 - Mudanças Climáticas': 'http://www.al.rn.gov.br/leis/lei-10127-2016/'
        },
        'RS': {
            'Lei 10.350/1994 - Código Ambiental': 'http://www.al.rs.gov.br/leis/lei-10350-1994/',
            'Lei 11.520/2000 - Recursos Hídricos': 'http://www.al.rs.gov.br/leis/lei-11520-2000/',
            'Decreto 54.037/2019 - Emergência Ambiental': 'http://www.al.rs.gov.br/decretos/decreto-54037-2019/'
        },
        'RO': {
            'Lei 768/2002 - Recursos Hídricos': 'http://www.al.ro.gov.br/leis/lei-768-2002/',
            'Lei 233/2002 - Zoneamento': 'http://www.al.ro.gov.br/leis/lei-233-2002/',
            'Lei 1.026/2005 - Gestão Ambiental': 'http://www.al.ro.gov.br/leis/lei-1026-2005/'
        },
        'RR': {
            'Lei 600/2005 - Recursos Hídricos': 'http://www.al.rr.gov.br/leis/lei-600-2005/',
            'Lei 1.066/2012 - Educação Ambiental': 'http://www.al.rr.gov.br/leis/lei-1066-2012/',
            'Decreto 15.432/2018 - Mudanças Climáticas': 'http://www.al.rr.gov.br/decretos/decreto-15432-2018/'
        },
        'SC': {
            'Lei 10.342/1996 - Recursos Hídricos': 'http://www.al.sc.gov.br/leis/lei-10342-1996/',
            'Lei 17.342/2017 - Resíduos Sólidos': 'http://www.al.sc.gov.br/leis/lei-17342-2017/',
            'Decreto 2.316/2010 - Licenciamento': 'http://www.al.sc.gov.br/decretos/decreto-2316-2010/'
        },
        'SP': {
            'Lei 9.509/1997 - Recursos Hídricos': 'http://www.al.sp.gov.br/leis/lei-9509-1997/',
            'Lei 13.798/2009 - Mudanças Climáticas': 'http://www.al.sp.gov.br/leis/lei-13798-2009/',
            'Decreto 66.871/2022 - Programa Nascentes': 'http://www.al.sp.gov.br/decretos/decreto-66871-2022/'
        },
        'SE': {
            'Lei 4.471/1996 - Recursos Hídricos': 'http://www.al.se.gov.br/leis/lei-4471-1996/',
            'Lei 6.142/2003 - Educação Ambiental': 'http://www.al.se.gov.br/leis/lei-6142-2003/',
            'Lei 7.825/2012 - Resíduos Sólidos': 'http://www.al.se.gov.br/leis/lei-7825-2012/'
        },
        'TO': {
            'Lei 1.356/2003 - Recursos Hídricos': 'http://www.al.to.gov.br/leis/lei-1356-2003/',
            'Lei 1.917/2008 - Educação Ambiental': 'http://www.al.to.gov.br/leis/lei-1917-2008/',
            'Lei 2.345/2011 - Resíduos Sólidos': 'http://www.al.to.gov.br/leis/lei-2345-2011/'
        }
    };
    
    const url = leisEstaduais[estado]?.[lei];
    if (url) {
        window.open(url, '_blank');
    } else {
        // Se não encontrar o link específico, redireciona para a página geral do estado
        const paginasEstaduais = {
            'AC': 'http://www.al.ac.leg.br',
            'AL': 'http://www.al.al.leg.br',
            'AP': 'http://www.al.ap.gov.br',
            'AM': 'http://www.al.am.leg.br',
            'BA': 'http://www.al.ba.gov.br',
            'CE': 'http://www.al.ce.gov.br',
            'DF': 'http://www.cl.df.gov.br',
            'ES': 'http://www.al.es.gov.br',
            'GO': 'http://www.al.go.gov.br',
            'MA': 'http://www.al.ma.gov.br',
            'MT': 'http://www.al.mt.gov.br',
            'MS': 'http://www.al.ms.gov.br',
            'MG': 'http://www.almg.gov.br',
            'PA': 'http://www.al.pa.gov.br',
            'PB': 'http://www.al.pb.gov.br',
            'PR': 'http://www.al.pr.gov.br',
            'PE': 'http://www.alepe.pe.gov.br',
            'PI': 'http://www.al.pi.gov.br',
            'RJ': 'http://www.alerj.rj.gov.br',
            'RN': 'http://www.al.rn.gov.br',
            'RS': 'http://www.al.rs.gov.br',
            'RO': 'http://www.al.ro.gov.br',
            'RR': 'http://www.al.rr.gov.br',
            'SC': 'http://www.al.sc.gov.br',
            'SP': 'http://www.al.sp.gov.br',
            'SE': 'http://www.al.se.gov.br',
            'TO': 'http://www.al.to.gov.br'
        };
        
        const paginaGeral = paginasEstaduais[estado];
        if (paginaGeral) {
            window.open(paginaGeral, '_blank');
        } else {
            alert(`Lei: ${lei}\nEstado: ${estado}\n\nPágina do legislativo estadual em desenvolvimento.`);
        }
    }
}

// Mapa Unidades de Conservação - FUNÇÃO CORRIGIDA
function inicializarMapaUC() {
    const mapaElement = document.getElementById('mapaUC');
    if (!mapaElement) return;
    
    // Verificar se Leaflet está carregado
    if (typeof L === 'undefined') {
        console.error('Leaflet não carregado');
        return;
    }
    
    try {
        const mapa = L.map('mapaUC').setView([-15.7797, -47.9297], 4);
        
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '© OpenStreetMap contributors',
            maxZoom: 18
        }).addTo(mapa);
        
        // Adicionar legenda
        const legenda = L.control({ position: 'topright' });
        legenda.onAdd = function() {
            const div = L.DomUtil.create('div', 'mapa-legenda');
            div.innerHTML = `
                <h4>Tipos de UC</h4>
                <div class="legenda-item">
                    <div class="legenda-cor" style="background: #27ae60;"></div>
                    <span>Proteção Integral</span>
                </div>
                <div class="legenda-item">
                    <div class="legenda-cor" style="background: #3498db;"></div>
                    <span>Uso Sustentável</span>
                </div>
            `;
            return div;
        };
        legenda.addTo(mapa);
        
        // Marcadores de exemplo
        const unidadesConservacao = [
            {
                nome: "Parque Nacional da Tijuca",
                lat: -22.9575,
                lng: -43.2931,
                tipo: "Proteção Integral",
                categoria: "Parque Nacional",
                area: "39.51 km²",
                link: "https://www.icmbio.gov.br/parnatijuca/"
            },
            {
                nome: "Reserva Biológica do Guaporé",
                lat: -12.4419,
                lng: -63.4728,
                tipo: "Proteção Integral",
                categoria: "Reserva Biológica",
                area: "600.000 ha",
                link: "https://www.icmbio.gov.br/rebiodoguapore/"
            },
            {
                nome: "Parque Nacional do Iguaçu",
                lat: -25.6953,
                lng: -54.4367,
                tipo: "Proteção Integral",
                categoria: "Parque Nacional",
                area: "185.000 ha",
                link: "https://www.icmbio.gov.br/parnaiguacu/"
            }
        ];
        
        unidadesConservacao.forEach(uc => {
            const cor = uc.tipo === "Proteção Integral" ? '#27ae60' : '#3498db';
            
            const icone = L.divIcon({
                html: `<div style="background: ${cor}; width: 12px; height: 12px; border-radius: 50%; border: 2px solid white; box-shadow: 0 2px 4px rgba(0,0,0,0.3);"></div>`,
                className: 'uc-marker',
                iconSize: [16, 16]
            });
            
            const marker = L.marker([uc.lat, uc.lng], { icon: icone }).addTo(mapa);
            
            marker.bindPopup(`
                <div class="uc-info">
                    <h4>${uc.nome}</h4>
                    <p><strong>Categoria:</strong> ${uc.categoria}</p>
                    <p><strong>Tipo:</strong> ${uc.tipo}</p>
                    <p><strong>Área:</strong> ${uc.area}</p>
                    <a href="${uc.link}" target="_blank" class="uc-link">
                        Visitar Site Oficial <i class="fas fa-external-link-alt"></i>
                    </a>
                </div>
            `);
        });
        
        // Redimensionar mapa após carga
        setTimeout(() => {
            mapa.invalidateSize();
        }, 100);
        
    } catch (error) {
        console.error('Erro ao inicializar mapa:', error);
    }
}

// ===== INICIALIZAÇÃO PRINCIPAL CORRIGIDA =====
document.addEventListener('DOMContentLoaded', function() {
    // Inicializar funcionalidades gerais
    startCarousel();
    
    // Inicializar página específica de legislação
    inicializarPaginaLegislacao();
    
    // Manter outras inicializações existentes para compatibilidade
    if (document.querySelector('.timeline-container')) {
        observarTimeline();
    }
});

// Timeline Observer (mantido para compatibilidade)
function observarTimeline() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.3 });
    
    document.querySelectorAll('.timeline-item').forEach(item => {
        observer.observe(item);
    });
}

// ===== MANTENHA TODAS AS OUTRAS FUNÇÕES EXISTENTES PARA OUTRAS PÁGINAS =====
// (Todas as outras funções para sustentabilidade, cidadania, notícias, crimes ambientais, etc.
// permanecem exatamente como estão para não quebrar outras páginas)

// FIm da página de legislação

// Dados das Tecnologias Verdes
const tecnologiasVerdes = [
    {
        icone: "fas fa-sun",
        titulo: "Energias Renováveis",
        itens: [
            "Energia Solar Fotovoltaica",
            "Energia Eólica Offshore",
            "Biomassa e Biogás",
            "Hidrogênio Verde"
        ],
        legislacao: [

        ]
    },
    {
        icone: "fas fa-car",
        titulo: "Mobilidade Sustentável",
        itens: [
            "Veículos Elétricos",
            "Hidrogênio como Combustível",
            "Biocombustíveis Avançados",
            "Infraestrutura de Recarga"
        ],
        legislacao: [

        ]
    },
    {
        icone: "fas fa-tractor",
        titulo: "Agricultura 4.0",
        itens: [
            "IoT para Irrigação",
            "Drones para Monitoramento",
            "Sensores de Solo",
            "Agricultura de Precisão"
        ],
        legislacao: [

        ]
    },
    {
        icone: "fas fa-home",
        titulo: "Construção Sustentável",
        itens: [
            "Materiais Ecológicos",
            "Eficiência Energética",
            "Sistemas de Reúso",
            "Certificação LEED"
        ],
        legislacao: [

        ]
    },
    {
        icone: "fas fa-recycle",
        titulo: "Economia Circular",
        itens: [
            "Tecnologias de Reciclagem",
            "Upcycling Industrial",
            "Plataformas de Compartilhamento",
            "Logística Reversa Digital"
        ],
        legislacao: [

        ]
    }
];

// Dados do Monitoramento
const monitoramentoData = {
    tecnologias: [
        {
            icone: "fas fa-satellite",
            titulo: "Sensoriamento Remoto",
            descricao: "Satélites para monitorar desmatamento e mudanças na cobertura vegetal"
        },
        {
            icone: "fa-solid fa-rocket",
            titulo: "Drones",
            descricao: "Fiscalização de áreas de difícil acesso e monitoramento em tempo real"
        },
        {
            icone: "fas fa-wifi",
            titulo: "IoT - Internet das Coisas",
            descricao: "Sensores para qualidade do ar, água e solo em tempo real"
        },
        {
            icone: "fas fa-link",
            titulo: "Blockchain",
            descricao: "Rastreabilidade de cadeias produtivas sustentáveis"
        },
        {
            icone: "fas fa-database",
            titulo: "Big Data & Analytics",
            descricao: "Análise preditiva de riscos ambientais e padrões"
        }
    ],
    casos: [
        {
            titulo: "Sistema DETER/INPE",
            descricao: "Monitoramento do desmatamento em tempo real na Amazônia"
        },
        {
            titulo: "Programa Olho no Verde (MG)",
            descricao: "Drones para monitoramento de áreas protegidas"
        },
        {
            titulo: "CETESB - Qualidade do Ar",
            descricao: "Rede de monitoramento com IoT em São Paulo"
        }
    ]
};

// Dados Legislação Digital
const legislacaoDigital = {
    desafios: [
        "Tecnologias Emergentes: IA, blockchain, IoT - lacunas regulatórias",
        "Privacidade vs. Monitoramento: Uso de dados para fiscalização",
        "Padrões Técnicos: Normas para novas tecnologias verdes",
        "Propriedade Intelectual: Proteção de inovações sustentáveis",
        "Cybersegurança: Proteção de sistemas ambientais"
    ],
    instrumentos: [
        "Lei 13.874/2019 - Lei da Liberdade Econômica",
        "Lei 13.709/2018 - LGPD (proteção de dados)",
        "Resoluções CONAMA sobre padrões tecnológicos",
        "Leis estaduais de incentivo à inovação ambiental",
        "Marco Legal das Startups"
    ]
};

// Dados Compliance Digital
const complianceData = [
    {
        icone: "fas fa-cogs",
        titulo: "Sistemas de Gestão Ambiental",
        descricao: "Softwares integrados para licenciamento e conformidade",
        beneficios: [
            "Automatização de processos",
            "Controle de prazos",
            "Gestão documental",
            "Relatórios automáticos"
        ]
    },
    {
        icone: "fas fa-search",
        titulo: "Due Diligence Digital",
        descricao: "Plataformas para análise de riscos ambientais",
        beneficios: [
            "Análise em tempo real",
            "Base de dados integrada",
            "Alertas automáticos",
            "Due diligence remota"
        ]
    },
    {
        icone: "fas fa-chart-bar",
        titulo: "Relatórios Automatizados",
        descricao: "Sistemas para relatórios obrigatórios e compliance",
        beneficios: [
            "Padronização de relatórios",
            "Integração com órgãos",
            "Análise comparativa",
            "Histórico digital"
        ]
    }
];

// Inicialização
document.addEventListener('DOMContentLoaded', function() {
    inicializarTecnologiasVerdes();
    inicializarMonitoramento();
    inicializarLegislacaoDigital();
    inicializarCompliance();
    inicializarJurisprudencia();
    inicializarEducacao();
    inicializarFuturo();
});

// Tecnologias Verdes
function inicializarTecnologiasVerdes() {
    const grid = document.querySelector('.tecnologias-grid');
    
    grid.innerHTML = tecnologiasVerdes.map(tech => `
        <div class="tecnologia-card">
            <i class="${tech.icone} tecnologia-icon"></i>
            <h3>${tech.titulo}</h3>
            <ul class="tecnologia-lista">
                ${tech.itens.map(item => `<li>${item}</li>`).join('')}
            </ul>
        </div>
    `).join('');
}

// Monitoramento Ambiental
function inicializarMonitoramento() {
    const content = document.querySelector('.monitoramento-content');
    
    content.innerHTML = `
        <div class="monitoramento-texto">
            <h3>Tecnologias em Destaque</h3>
            <ul class="monitoramento-lista">
                ${monitoramentoData.tecnologias.map(tech => `
                    <li>
                        <i class="${tech.icone}"></i>
                        <div>
                            <strong>${tech.titulo}</strong>
                            <p>${tech.descricao}</p>
                        </div>
                    </li>
                `).join('')}
            </ul>
        </div>
        <div class="monitoramento-casos">
            <h3>Casos de Sucesso</h3>
            <div class="casos-grid">
                ${monitoramentoData.casos.map(caso => `
                    <div class="caso-card">
                        <h4>${caso.titulo}</h4>
                        <p>${caso.descricao}</p>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
}

// Legislação Digital
function inicializarLegislacaoDigital() {
    const content = document.querySelector('.legislacao-content');
    
    content.innerHTML = `
        <div class="desafios-lista">
            <h3>Desafios Regulatórios</h3>
            ${legislacaoDigital.desafios.map(desafio => `
                <div class="lista-item">
                    <i class="fas fa-exclamation-triangle"></i>
                    <span>${desafio}</span>
                </div>
            `).join('')}
        </div>
        <div class="instrumentos-lista">
            <h3>Instrumentos Legais Existentes</h3>
            ${legislacaoDigital.instrumentos.map(instrumento => `
                <div class="lista-item">
                    <i class="fas fa-scale-balanced"></i>
                    <span>${instrumento}</span>
                </div>
            `).join('')}
        </div>
    `;
}

// Compliance Digital
function inicializarCompliance() {
    const grid = document.querySelector('.compliance-grid');
    
    grid.innerHTML = complianceData.map(item => `
        <div class="compliance-card">
            <h3><i class="${item.icone}"></i> ${item.titulo}</h3>
            <p>${item.descricao}</p>
            <ul class="beneficios-lista">
                ${item.beneficios.map(beneficio => `<li>${beneficio}</li>`).join('')}
            </ul>
        </div>
    `).join('');
}

// Jurisprudência (simplificado)
function inicializarJurisprudencia() {
    const content = document.querySelector('.jurisprudencia-content');
    
    content.innerHTML = `
        <div class="tendencias-lista">
            <h3>Tendências em Jurisprudência</h3>
            <div class="lista-item">
                <i class="fas fa-satellite-dish"></i>
                <span>Perícia Técnica Digital: Laudos baseados em dados e imagens de satélite</span>
            </div>
            <div class="lista-item">
                <i class="fas fa-laptop-code"></i>
                <span>Processo Eletrônico: Sustentação de provas digitais em processos ambientais</span>
            </div>
            <div class="lista-item">
                <i class="fas fa-robot"></i>
                <span>Inteligência Artificial: Análise preditiva de decisões judiciais</span>
            </div>
        </div>
        <div class="casos-lista">
            <h3>Casos Exemplares</h3>
            <div class="lista-item">
                <i class="fas fa-image"></i>
                <span>Uso de imagens de satélite como prova em ações de desmatamento</span>
            </div>
            <div class="lista-item">
                <i class="fas fa-chart-line"></i>
                <span>Decisões baseadas em dados de monitoramento contínuo</span>
            </div>
            <div class="lista-item">
                <i class="fas fa-database"></i>
                <span>Jurisprudência sobre responsabilidade por vazamento de dados ambientais</span>
            </div>
        </div>
    `;
}

// Educação Digital
function inicializarEducacao() {
    const grid = document.querySelector('.educacao-grid');
    
    grid.innerHTML = `
        <div class="educacao-card">
            <i class="fas fa-mobile-alt"></i>
            <h3>Apps Educativos</h3>
            <p>Aplicativos sobre legislação ambiental e sustentabilidade</p>
        </div>
        <div class="educacao-card">
            <i class="fas fa-vr-cardboard"></i>
            <h3>Realidade Aumentada</h3>
            <p>Experiências imersivas sobre impactos ambientais</p>
        </div>
        <div class="educacao-card">
            <i class="fas fa-graduation-cap"></i>
            <h3>Cursos EAD</h3>
            <p>Capacitação em legislação ambiental tecnológica</p>
        </div>
        <div class="educacao-card">
            <i class="fas fa-chart-pie"></i>
            <h3>Simuladores</h3>
            <p>Impacto de decisões ambientais através de simulações</p>
        </div>
    `;
}

// Futuro
function inicializarFuturo() {
    const content = document.querySelector('.futuro-content');
    
    content.innerHTML = `
        <div class="tendencias-card">
            <h3>Tendências Emergentes</h3>
            <div class="lista-item">
                <i class="fas fa-brain"></i>
                <span>IA Generativa: Para análise de impactos ambientais</span>
            </div>
            <div class="lista-item">
                <i class="fas fa-globe"></i>
                <span>Metaverso: Simulações ambientais e educação</span>
            </div>
            <div class="lista-item">
                <i class="fas fa-bolt"></i>
                <span>5G: Monitoramento em tempo real</span>
            </div>
            <div class="lista-item">
                <i class="fas fa-city"></i>
                <span>Cidades Inteligentes: Gestão ambiental urbana integrada</span>
            </div>
        </div>
        <div class="desafios-card">
            <h3>Desafios Legais</h3>
            <div class="lista-item">
                <i class="fas fa-coins"></i>
                <span>Regulamentação de créditos de carbono digital</span>
            </div>
            <div class="lista-item">
                <i class="fas fa-robot"></i>
                <span>Responsabilidade por falhas em sistemas automatizados</span>
            </div>
            <div class="lista-item">
                <i class="fas fa-shield-alt"></i>
                <span>Proteção de dados de monitoramento ambiental</span>
            </div>
            <div class="lista-item">
                <i class="fas fa-ad"></i>
                <span>Regulação de publicidade verde digital</span>
            </div>
        </div>
    `;
}

// Funções Auxiliares
function buscarLegislacao(legislacao) {
    alert(`Buscando: ${legislacao}\n\nEm breve disponível no sistema.`);
}

// Event Listeners para CTAs
document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('.cta-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const acao = this.textContent;
            alert(`${acao} - Funcionalidade em desenvolvimento`);
        });
    });
});

// Dados da Introdução - Responsabilização
const responsabilizacaoData = [
    {
        tipo: "administrativa",
        icone: "fas fa-gavel",
        titulo: "Responsabilidade Administrativa",
        descricao: "Aplicada pelos órgãos ambientais através de processos administrativos. Envolve multas, embargos, apreensões e outras sanções.",
        link: "#punições"
    },
    {
        tipo: "penal",
        icone: "fas fa-handcuffs",
        titulo: "Responsabilidade Penal",
        descricao: "Envolve crimes ambientais com possibilidade de prisão. Processada através da Justiça Criminal.",
        link: "crimes-ambientais.html"
    },
    {
        tipo: "civil",
        icone: "fas fa-balance-scale",
        titulo: "Responsabilidade Civil",
        descricao: "Busca reparação por danos causados ao meio ambiente. Pode envolver indenizações e obrigação de recuperar áreas degradadas.",
        link: "cidadania.html"
    }
];

// Dados dos Atores da Fiscalização
const atoresData = [
    {
        icone: "fas fa-globe-americas",
        nome: "IBAMA",
        descricao: "Instituto Brasileiro do Meio Ambiente e dos Recursos Naturais Renováveis",
        atuacao: [
            "Atuação em nível federal",
            "Crimes e infrações de grande impacto",
            "Fauna, flora e fronteiras",
            "Fiscalização de atividades potencialmente poluidoras"
        ]
    },
    {
        icone: "fas fa-tree",
        nome: "ICMBio",
        descricao: "Instituto Chico Mendes de Conservação da Biodiversidade",
        atuacao: [
            "Fiscalização dentro das Unidades de Conservação Federais",
            "Proteção da biodiversidade",
            "Gestão de áreas protegidas",
            "Fiscalização de pesquisa e visitação"
        ]
    },
    {
        icone: "fas fa-building",
        nome: "Órgãos Estaduais",
        descricao: "Ex: CETESB/SP, IMA/SC, SEMAD/MG",
        atuacao: [
            "Fiscalizam a maioria das atividades poluidoras",
            "Uso de recursos ambientais no estado",
            "Licenciamento ambiental estadual",
            "Monitoramento da qualidade ambiental"
        ]
    },
    {
        icone: "fas fa-city",
        nome: "Órgãos Municipais",
        descricao: "Secretarias Municipais de Meio Ambiente",
        atuacao: [
            "Licenciamento e fiscalização de impacto local",
            "Controle de poluição sonora e visual",
            "Gestão de resíduos sólidos",
            "Proteção de áreas verdes urbanas"
        ]
    },
    {
        icone: "fas fa-shield-alt",
        nome: "Polícias Ambientais",
        descricao: "Polícia Federal e Polícia Militar Ambiental",
        atuacao: [
            "Poder de polícia para autuar e apreender",
            "Investigações de crimes ambientais",
            "Patrulhamento de áreas protegidas",
            "Operações de fiscalização integrada"
        ]
    }
];

// Dados dos Instrumentos Legais
const instrumentosData = [
    {
        principal: true,
        icone: "fas fa-book",
        titulo: "Lei Federal nº 9.605/1998",
        subtitulo: "Lei de Crimes Ambientais",
        descricao: "É a lei principal que define infrações administrativas e estabelece as penas. Não trata apenas de crimes, mas também das sanções administrativas.",
        link: "http://www.planalto.gov.br/ccivil_03/leis/l9605.htm"
    },
    {
        principal: false,
        icone: "fas fa-file-contract",
        titulo: "Decreto Federal nº 6.514/2008",
        subtitulo: "Regulamentação da Lei 9.605/98",
        descricao: "Este decreto regulamenta a parte administrativa da Lei 9.605/98. Detalha as infrações, os valores das multas e os procedimentos administrativos.",
        link: "http://www.planalto.gov.br/ccivil_03/_ato2007-2010/2008/decreto/d6514.htm"
    }
];

// Dados das Punições Administrativas
const punicoesData = [
    {
        tipo: "leve",
        icone: "fas fa-exclamation-triangle",
        titulo: "Advertência",
        descricao: "Notificação para que o infrator se regularize, sem aplicação de multa.",
        exemplo: "Notificação para regularizar documentação ambiental pendente."
    },
    {
        tipo: "media",
        icone: "fas fa-money-bill-wave",
        titulo: "Multa Simples",
        descricao: "Valor fixo conforme a infração cometida, podendo variar de R$ 50,00 a R$ 50.000.000,00.",
        exemplo: "Multa por descarte irregular de resíduos na via pública."
    },
    {
        tipo: "media",
        icone: "fas fa-calendar-day",
        titulo: "Multa Diária",
        descricao: "Valor aplicado por dia de descumprimento da obrigação legal.",
        exemplo: "Multa diária por manter atividade embargada."
    },
    {
        tipo: "grave",
        icone: "fas fa-box-open",
        titulo: "Apreensão",
        descricao: "Apreensão dos produtos e instrumentos da infração, como animais, madeira ou máquinas.",
        exemplo: "Apreensão de animais silvestres mantidos em cativeiro irregular."
    },
    {
        tipo: "grave",
        icone: "fas fa-trash",
        titulo: "Destruição do Produto",
        descricao: "Destruição ou inutilização do produto ilegal que não pode ser aproveitado.",
        exemplo: "Destruição de agrotóxicos contrabandeados."
    },
    {
        tipo: "grave",
        icone: "fas fa-ban",
        titulo: "Suspensão de Atividades",
        descricao: "Suspensão parcial ou total das atividades da empresa infratora.",
        exemplo: "Suspensão de fábrica que opera sem licença ambiental."
    },
    {
        tipo: "grave",
        icone: "fas fa-hard-hat",
        titulo: "Embargo de Obra",
        descricao: "Paralisação de obra construída em desacordo com a legislação ambiental.",
        exemplo: "Embargo de construção em área de preservação permanente."
    },
    {
        tipo: "grave",
        icone: "fas fa-handshake",
        titulo: "Restritiva de Direitos",
        descricao: "Proibição de contratar com o Poder Público, suspensão de licenças, perda de incentivos fiscais.",
        exemplo: "Impedimento de participar de licitações públicas por 5 anos."
    }
];

// Dados do Procedimento Administrativo
const procedimentoData = [
    {
        etapa: 1,
        titulo: "Auto de Infração",
        descricao: "Documento formal que registra a infração ambiental, aplicado pelo agente fiscalizador durante a vistoria. Deve conter todos os elementos da infração."
    },
    {
        etapa: 2,
        titulo: "Notificação e Defesa",
        descricao: "O autuado é notificado e tem prazo para apresentar defesa, apresentando provas e argumentos contra a autuação."
    },
    {
        etapa: 3,
        titulo: "Análise da Defesa",
        descricao: "O órgão ambiental analisa a defesa apresentada e pode manter, cancelar ou modificar a penalidade aplicada."
    },
    {
        etapa: 4,
        titulo: "Recursos Administrativos",
        descricao: "Caso a defesa seja negada, o autuado pode apresentar recursos para instâncias superiores, como a JARI (Junta Administrativa de Recursos de Infrações)."
    },
    {
        etapa: 5,
        titulo: "Julgamento Final",
        descricao: "Decisão final do processo administrativo, que pode confirmar, cancelar ou modificar a penalidade aplicada."
    }
];

// Dados das Ferramentas de Consulta
const ferramentasData = [
    {
        icone: "fas fa-search",
        titulo: "Consulta de Multas do IBAMA",
        descricao: "Sistema oficial para consultar multas ambientais aplicadas pelo IBAMA em todo o território nacional.",
        link: "https://www.ibama.gov.br/consulta-multas-ambientais"
    },
    {
        icone: "fas fa-book-open",
        titulo: "Decreto 6.514/2008",
        descricao: "Acesso ao texto completo do decreto que regulamenta as infrações e penalidades administrativas ambientais.",
        link: "http://www.planalto.gov.br/ccivil_03/_ato2007-2010/2008/decreto/d6514.htm"
    },
    {
        icone: "fas fa-map-marked-alt",
        titulo: "Multas Estaduais",
        descricao: "Links para os portais de consulta de multas dos órgãos ambientais estaduais.",
        link: "#estaduais"
    }
];

// Dados das Infrações Comuns
const infracoesComunsData = [
    {
        icone: "fas fa-fire",
        titulo: "Queimada Irregular",
        descricao: "Realização de queimadas sem autorização ou em desacordo com as normas ambientais.",
        penalidades: [
            "Multa de R$ 1.000,00 por hectare",
            "Embargo da área",
            "Obrigação de recuperar área degradada",
            "Processo criminal se configurado crime"
        ]
    },
    {
        icone: "fas fa-tree",
        titulo: "Desmatamento sem Autorização",
        descricao: "Supressão de vegetação nativa sem autorização do órgão ambiental competente.",
        penalidades: [
            "Multa de R$ 5.000,00 a R$ 50.000,00 por hectare",
            "Embargo da área",
            "Obrigação de recompor a vegetação",
            "Apreensão de produtos e equipamentos"
        ]
    },
    {
        icone: "fas fa-dog",
        titulo: "Maus-tratos a Animais",
        descricao: "Prática de abuso, maus-tratos, ferimento ou mutilação de animais silvestres ou domésticos.",
        penalidades: [
            "Multa de R$ 500,00 a R$ 5.000,00 por animal",
            "Apreensão do animal",
            "Processo criminal",
            "Proibição de guarda de animais"
        ]
    },
    {
        icone: "fas fa-trash",
        titulo: "Descarte Irregular de Resíduos",
        descricao: "Descarte de resíduos sólidos ou líquidos em locais inadequados, como terrenos baldios, rios ou vias públicas.",
        penalidades: [
            "Multa de R$ 5.000,00 a R$ 50.000.000,00",
            "Obrigação de limpeza e recuperação",
            "Suspensão de atividades",
            "Processo criminal em casos graves"
        ]
    }
];

// Inicialização
document.addEventListener('DOMContentLoaded', function() {
    inicializarIntroducao();
    inicializarAtores();
    inicializarInstrumentos();
    inicializarPunicoes();
    inicializarProcedimento();
    inicializarFerramentas();
    inicializarInfracoesComuns();
});

// Introdução - Responsabilização
function inicializarIntroducao() {
    const grid = document.querySelector('.responsabilidade-grid');
    
    grid.innerHTML = responsabilizacaoData.map(item => `
        <div class="responsabilidade-card ${item.tipo}">
            <i class="${item.icone} responsabilidade-icon"></i>
            <h3>${item.titulo}</h3>
            <p>${item.descricao}</p>
            <a href="${item.link}" class="responsabilidade-link">
                Saiba mais <i class="fas fa-arrow-right"></i>
            </a>
        </div>
    `).join('');
}

// Atores da Fiscalização
function inicializarAtores() {
    const grid = document.querySelector('.atores-grid');
    
    grid.innerHTML = atoresData.map(ator => `
        <div class="ator-card">
            <div class="ator-header">
                <i class="${ator.icone} ator-icon"></i>
                <h3>${ator.nome}</h3>
            </div>
            <p>${ator.descricao}</p>
            <div class="ator-atuacao">
                <h4>Principais Atribuições:</h4>
                <ul>
                    ${ator.atuacao.map(attr => `<li>${attr}</li>`).join('')}
                </ul>
            </div>
        </div>
    `).join('');
}

// Instrumentos Legais
function inicializarInstrumentos() {
    const content = document.querySelector('.instrumentos-content');
    
    content.innerHTML = instrumentosData.map(instrumento => `
        <div class="instrumento-card ${instrumento.principal ? 'principal' : ''}">
            <h3>
                <i class="${instrumento.icone}"></i>
                ${instrumento.titulo}
            </h3>
            <p><strong>${instrumento.subtitulo}</strong></p>
            <p>${instrumento.descricao}</p>
            <a href="${instrumento.link}" target="_blank" class="instrumento-link">
                Ver texto completo <i class="fas fa-external-link-alt"></i>
            </a>
        </div>
    `).join('');
}

// Punições Administrativas
function inicializarPunicoes() {
    const grid = document.querySelector('.punições-grid');
    
    grid.innerHTML = punicoesData.map(punicao => `
        <div class="punicao-card ${punicao.tipo}">
            <div class="punicao-header">
                <i class="${punicao.icone} punicao-icon"></i>
                <h3>${punicao.titulo}</h3>
            </div>
            <p>${punicao.descricao}</p>
            <div class="punicao-exemplo">
                <strong>Exemplo:</strong> ${punicao.exemplo}
            </div>
        </div>
    `).join('');
}

// Procedimento Administrativo
function inicializarProcedimento() {
    const content = document.querySelector('.procedimento-content');
    
    content.innerHTML = `
        <div class="procedimento-etapas">
            ${procedimentoData.map((etapa, index) => `
                <div class="etapa">
                    <div class="etapa-numero">${etapa.etapa}</div>
                    <div class="etapa-conteudo">
                        <h4>${etapa.titulo}</h4>
                        <p>${etapa.descricao}</p>
                    </div>
                </div>
            `).join('')}
        </div>
    `;
}

// Ferramentas de Consulta
function inicializarFerramentas() {
    const grid = document.querySelector('.ferramentas-grid');
    
    grid.innerHTML = ferramentasData.map(ferramenta => `
        <div class="ferramenta-card">
            <i class="${ferramenta.icone} ferramenta-icon"></i>
            <h3>${ferramenta.titulo}</h3>
            <p>${ferramenta.descricao}</p>
            <button class="ferramenta-btn" onclick="abrirFerramenta('${ferramenta.link}')">
                Acessar Ferramenta
            </button>
        </div>
    `).join('');
}

// Infrações Comuns
function inicializarInfracoesComuns() {
    const grid = document.querySelector('.infracoes-grid');
    
    grid.innerHTML = infracoesComunsData.map(infracao => `
        <div class="infracao-card">
            <h3>
                <i class="${infracao.icone}"></i>
                ${infracao.titulo}
            </h3>
            <p class="infracao-descricao">${infracao.descricao}</p>
            <div class="infracao-penalidades">
                <h4>Penalidades Aplicáveis:</h4>
                <ul>
                    ${infracao.penalidades.map(penalidade => `<li>${penalidade}</li>`).join('')}
                </ul>
            </div>
        </div>
    `).join('');
}

// Funções Auxiliares
function abrirFerramenta(link) {
    if (link.startsWith('http')) {
        window.open(link, '_blank');
    } else {
        // Navegação interna
        document.querySelector(link)?.scrollIntoView({ behavior: 'smooth' });
    }
}

// Event Listeners para navegação suave
document.addEventListener('DOMContentLoaded', function() {
    // Links para órgãos estaduais
    const linkEstaduais = document.querySelector('a[href="#estaduais"]');
    if (linkEstaduais) {
        linkEstaduais.addEventListener('click', function(e) {
            e.preventDefault();
            alert('Em desenvolvimento: Lista completa dos portais estaduais de consulta de multas ambientais.');
        });
    }
});

// === JAVASCRIPT ESPECÍFICO DA PÁGINA SUSTENTABILIDADE ===
// Todas as funções com prefixo para evitar conflitos

const SustentabilidadeApp = {
    // Dados
    pilaresData: [
        {
            tipo: "ambiental",
            icone: "fas fa-leaf",
            titulo: "Pilar Ambiental",
            itens: ["Preservação dos recursos naturais", "Redução da poluição", "Conservação da biodiversidade"]
        }
        // ... resto dos dados
    ],

    // Inicialização
    init: function() {
        this.inicializarPilares();
        this.inicializarEconomiaVerde();
        this.inicializarODS();
        this.inicializarCasosSucesso();
        this.inicializarFerramentas();
        this.configurarEventListeners();
    },

    // Pilares da Sustentabilidade
    inicializarPilares: function() {
        const grid = document.querySelector('.sustentabilidade-pilares .pilares-grid');
        if (!grid) return;
        
        grid.innerHTML = this.pilaresData.map(pilar => `
            <div class="sustentabilidade-card">
                <i class="${pilar.icone}"></i>
                <h3>${pilar.titulo}</h3>
                <ul>
                    ${pilar.itens.map(item => `<li>${item}</li>`).join('')}
                </ul>
            </div>
        `).join('');
    },

    // ... outras funções de inicialização

    // Função para sua inovação
    adicionarInovacao: function(conteudo) {
        const placeholder = document.querySelector('.sustentabilidade-inovacao .inovacao-placeholder');
        if (placeholder && conteudo) {
            placeholder.innerHTML = conteudo;
        }
    }
};

// Inicializar quando o DOM estiver pronto
document.addEventListener('DOMContentLoaded', function() {
    SustentabilidadeApp.init();
});

// sustentabilidade.js - JavaScript específico para a página de Sustentabilidade

document.addEventListener('DOMContentLoaded', function() {
    inicializarODSInteractions();
    inicializarFerramentas();
    inicializarCasosSucesso();
});

// Interações com os ODS
function inicializarODSInteractions() {
    const odsCards = document.querySelectorAll('.ods-card');
    
    odsCards.forEach(card => {
        card.addEventListener('click', function() {
            const odsNumber = this.getAttribute('data-ods');
            mostrarDetalhesODS(odsNumber);
        });
        
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
            this.style.boxShadow = '0 10px 25px rgba(0,0,0,0.15)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = '0 5px 15px rgba(0,0,0,0.1)';
        });
    });
}

function mostrarDetalhesODS(odsNumber) {
    const odsInfo = {
        '1': {
        titulo: 'Erradicação da Pobreza',
        descricao: 'Acabar com a pobreza em todas as suas formas, em todos os lugares',
        metas: [
            'Até 2030, erradicar a pobreza extrema',
            'Implementar sistemas de proteção social',
            'Garantir direitos iguais aos recursos econômicos'
        ]
    },
    '2': {
        titulo: 'Fome Zero e Agricultura Sustentável',
        descricao: 'Acabar com a fome, alcançar a segurança alimentar e promover a agricultura sustentável',
        metas: [
            'Até 2030, acabar com a fome e garantir acesso a alimentos seguros',
            'Dobrar a produtividade agrícola e a renda dos pequenos produtores',
            'Garantir sistemas sustentáveis de produção de alimentos'
        ]
    },
    '3': {
        titulo: 'Saúde e Bem-Estar',
        descricao: 'Garantir uma vida saudável e promover o bem-estar para todos',
        metas: [
            'Reduzir a taxa de mortalidade materna',
            'Acabar com epidemias de AIDS, tuberculose e malária',
            'Garantir o acesso a serviços de saúde essenciais'
        ]
    },
    '4': {
        titulo: 'Educação de Qualidade',
        descricao: 'Garantir educação inclusiva e equitativa de qualidade',
        metas: [
            'Garantir educação primária e secundária gratuita para todos',
            'Acesso a educação de qualidade na primeira infância',
            'Aumentar o número de jovens com habilidades relevantes'
        ]
    },
    '5': {
        titulo: 'Igualdade de Gênero',
        descricao: 'Alcançar a igualdade de gênero e empoderar todas as mulheres e meninas',
        metas: [
            'Acabar com todas as formas de discriminação contra mulheres',
            'Eliminar todas as formas de violência contra mulheres',
            'Garantir participação plena na liderança e tomada de decisões'
        ]
    },
    '6': {
        titulo: 'Água Potável e Saneamento',
        descricao: 'Garantir disponibilidade e gestão sustentável da água',
        metas: [
            'Acesso universal a água potável segura',
            'Melhorar a qualidade da água',
            'Proteger ecossistemas relacionados com a água'
        ]
    },
    '7': {
        titulo: 'Energia Limpa e Acessível',
        descricao: 'Garantir acesso a energia confiável, sustentável e moderna',
        metas: [
            'Acesso universal a serviços energéticos modernos',
            'Aumentar a participação de energias renováveis',
            'Dobrar a taxa de melhoria da eficiência energética'
        ]
    },
    '8': {
        titulo: 'Trabalho Decente e Crescimento Econômico',
        descricao: 'Promover o crescimento econômico sustentado e o trabalho decente',
        metas: [
            'Manter o crescimento econômico per capita',
            'Atingir maiores níveis de produtividade econômica',
            'Promover o emprego pleno e produtivo'
        ]
    },
    '9': {
        titulo: 'Indústria, Inovação e Infraestrutura',
        descricao: 'Construir infraestruturas resilientes e promover a industrialização',
        metas: [
            'Desenvolver infraestruturas de qualidade',
            'Promover a industrialização inclusiva',
            'Aumentar o acesso às TIC e fornecer acesso universal à internet'
        ]
    },
    '10': {
        titulo: 'Redução das Desigualdades',
        descricao: 'Reduzir a desigualdade dentro e entre os países',
        metas: [
            'Alcançar e sustentar o crescimento da renda',
            'Promover a inclusão social e política',
            'Garantir a igualdade de oportunidades'
        ]
    },
    '11': {
        titulo: 'Cidades e Comunidades Sustentáveis',
        descricao: 'Tornar as cidades e assentamentos inclusivos, seguros e sustentáveis',
        metas: [
            'Garantir acesso a habitação adequada',
            'Fornecer sistemas de transporte sustentáveis',
            'Proteger o patrimônio cultural e natural'
        ]
    },
    '12': {
        titulo: 'Consumo e Produção Responsáveis',
        descricao: 'Garantir padrões de consumo e produção sustentáveis',
        metas: [
            'Implementar o Plano Decenal de Programas',
            'Alcançar a gestão sustentável dos recursos naturais',
            'Reduzir substancialmente a geração de resíduos'
        ]
    },
    '13': {
        titulo: 'Ação Contra a Mudança Global do Clima',
        descricao: 'Tomar medidas urgentes para combater a mudança climática',
        metas: [
            'Reforçar a resiliência a desastres naturais',
            'Integrar medidas na políticas nacionais',
            'Melhorar a educação sobre mudança climática'
        ]
    },
    '14': {
        titulo: 'Vida na Água',
        descricao: 'Conservar e usar sustentavelmente os oceanos e recursos marinhos',
        metas: [
            'Reduzir a poluição marinha',
            'Proteger ecossistemas marinhos e costeiros',
            'Regular a exploração pesqueira e acabar com a pesca ilegal'
        ]
    },
    '15': {
        titulo: 'Vida Terrestre',
        descricao: 'Proteger e promover o uso sustentável dos ecossistemas terrestres',
        metas: [
            'Conservar e restaurar ecossistemas terrestres',
            'Promover a gestão sustentável das florestas',
            'Combater a desertificação e restaurar terras degradadas'
        ]
    },
    '16': {
        titulo: 'Paz, Justiça e Instituições Eficazes',
        descricao: 'Promover sociedades pacíficas e inclusivas',
        metas: [
            'Reduzir todas as formas de violência',
            'Promover o Estado de Direito',
            'Combater o crime organizado e o tráfico'
        ]
    },
    '17': {
        titulo: 'Parcerias e Meios de Implementação',
        descricao: 'Fortalecer os meios de implementação e revitalizar a parceria global',
        metas: [
            'Fortalecer a mobilização de recursos internos',
            'Aumentar o apoio ao desenvolvimento',
            'Promover tecnologias sustentáveis'
        ]
    }
    };
    
    const info = odsInfo[odsNumber];
    if (info) {
        const modalHTML = `
            <div class="ods-modal">
                <div class="modal-content">
                    <span class="close-modal">&times;</span>
                    <h3>ODS ${odsNumber} - ${info.titulo}</h3>
                    <p>${info.descricao}</p>
                    <div class="metas-lista">
                        <h4>Metas Principais:</h4>
                        <ul>
                            ${info.metas.map(meta => `<li>${meta}</li>`).join('')}
                        </ul>
                    </div>
                </div>
            </div>
        `;
        
        // Remover modal anterior se existir
        const modalAnterior = document.querySelector('.ods-modal');
        if (modalAnterior) {
            modalAnterior.remove();
        }
        
        document.body.insertAdjacentHTML('beforeend', modalHTML);
        
        // Configurar evento de fechar
        document.querySelector('.close-modal').addEventListener('click', function() {
            document.querySelector('.ods-modal').remove();
        });
        
        // Fechar ao clicar fora
        document.querySelector('.ods-modal').addEventListener('click', function(e) {
            if (e.target === this) {
                this.remove();
            }
        });
    }
}

// Ferramentas Interativas
function inicializarFerramentas() {
    const botoesFerramentas = document.querySelectorAll('.btn-ferramenta');
    
    botoesFerramentas.forEach(botao => {
        botao.addEventListener('click', function() {
            const ferramenta = this.parentElement.querySelector('h3').textContent;
            alert(`A ferramenta "${ferramenta}" estará disponível em breve! 🚀`);
        });
    });
}

// Animações dos Casos de Sucesso
function inicializarCasosSucesso() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.3 });
    
    document.querySelectorAll('.caso-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'all 0.6s ease';
        observer.observe(card);
    });
}

// Efeitos de Hover para os Cards
document.addEventListener('DOMContentLoaded', function() {
    const cards = document.querySelectorAll('.sustentabilidade-card, .economia-card, .ferramenta-card');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
});

// Smooth Scroll para navegação interna
document.querySelectorAll('.internal-nav a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 100,
                behavior: 'smooth'
            });
        }
    });
});

// cidadania.js - JavaScript específico para a página de Cidadania

document.addEventListener('DOMContentLoaded', function() {
    inicializarAcoesInterativas();
    inicializarDesafioSemanal();
    inicializarDenuncias();
    inicializarAnimacoes();
});

// Ações Interativas
function inicializarAcoesInterativas() {
    // Marcar ações como concluídas
    const acoesItens = document.querySelectorAll('.acao-item');
    
    acoesItens.forEach(item => {
        item.addEventListener('click', function() {
            this.classList.toggle('concluida');
            const icone = this.querySelector('i');
            if (this.classList.contains('concluida')) {
                icone.className = 'fas fa-check-double';
                icone.style.color = 'var(--primary-green)';
            } else {
                icone.className = 'fas fa-check';
                icone.style.color = 'inherit';
            }
        });
    });
}

// Desafio Semanal
function inicializarDesafioSemanal() {
    const desafios = [
        "Reduza seu consumo de plástico descartável",
        "Economize 20% de água esta semana", 
        "Separe todo o lixo reciclável",
        "Use transporte sustentável por 3 dias",
        "Plante uma árvore ou adote uma planta",
        "Consuma alimentos locais e da estação",
        "Desligue aparelhos da tomada à noite"
    ];
    
    const dicas = [
        ["Use garrafa reutilizável", "Leve sua própria sacola", "Evite canudos plásticos"],
        ["Tome banhos mais curtos", "Feche a torneira ao escovar os dentes", "Reaproveite água"],
        ["Lave embalagens antes de descartar", "Separe por tipo de material", "Encaminhe para coleta seletiva"],
        ["Vá a pé ou de bike", "Use transporte público", "Faça carona solidária"],
        ["Escolha espécies nativas", "Cuide da planta regularmente", "Compartilhe mudas"],
        ["Compre na feira local", "Prefira produtos da estação", "Reduza alimentos processados"],
        ["Use filtro de linha com botão", "Desligue carregadores", "Configure modo economia de energia"]
    ];
    
    // Rotação semanal do desafio (baseado no número da semana)
    const data = new Date();
    const semana = Math.floor(data.getDate() / 7);
    const indiceDesafio = semana % desafios.length;
    
    const desafioElement = document.querySelector('.desafio-semanal p strong');
    const dicasElement = document.querySelector('.dicas-desafio');
    
    if (desafioElement && dicasElement) {
        desafioElement.textContent = desafios[indiceDesafio];
        
        dicasElement.innerHTML = dicas[indiceDesafio]
            .map(dica => `<span>✏️ ${dica}</span>`)
            .join('');
    }
}

// Sistema de Denúncias
function inicializarDenuncias() {
    // Adicionar tooltips informativos
    const botoesDenuncia = document.querySelectorAll('.btn-canal');
    
    botoesDenuncia.forEach(botao => {
        botao.addEventListener('mouseenter', function() {
            const tipo = this.getAttribute('onclick').match(/'([^']+)'/)[1];
            mostrarTooltip(this, obterInfoCanal(tipo));
        });
        
        botao.addEventListener('mouseleave', function() {
            esconderTooltip();
        });
    });
}

function obterInfoCanal(tipo) {
    const infos = {
        'ibama': 'Atendimento 24h por telefone. Denúncias anônimas.',
        'site': 'Formulário online no site oficial do IBAMA.',
        'estadual': 'Secretarias estaduais de meio ambiente.',
        'municipal': 'Para problemas locais e urbanos.'
    };
    return infos[tipo] || 'Informações sobre este canal.';
}

function mostrarTooltip(elemento, texto) {
    const tooltip = document.createElement('div');
    tooltip.className = 'tooltip-denuncia';
    tooltip.textContent = texto;
    tooltip.style.position = 'absolute';
    tooltip.style.background = 'var(--primary-green)';
    tooltip.style.color = 'white';
    tooltip.style.padding = '0.5rem 1rem';
    tooltip.style.borderRadius = '5px';
    tooltip.style.fontSize = '0.9rem';
    tooltip.style.zIndex = '1000';
    
    const rect = elemento.getBoundingClientRect();
    tooltip.style.top = (rect.top - 40) + 'px';
    tooltip.style.left = (rect.left + rect.width/2 - 100) + 'px';
    tooltip.style.width = '200px';
    tooltip.style.textAlign = 'center';
    
    document.body.appendChild(tooltip);
}

function esconderTooltip() {
    const tooltip = document.querySelector('.tooltip-denuncia');
    if (tooltip) {
        tooltip.remove();
    }
}

function abrirDenuncia(tipo) {
    const links = {
        'ibama': 'tel:0800618080',
        'site': 'https://www.ibama.gov.br/denuncias',
        'estadual': 'https://semil.sp.gov.br/',
        'municipal': 'https://www.leme.sp.gov.br/secretarias/secretaria-do-meio-ambiente-18'
    };
    
    if (links[tipo].startsWith('http') || links[tipo].startsWith('tel')) {
        window.open(links[tipo], '_blank');
    } else {
        // Navegação interna
        document.querySelector(links[tipo])?.scrollIntoView({ behavior: 'smooth' });
    }
}

// Animações
function inicializarAnimacoes() {
    // Animar cards ao scroll
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });
    
    // Aplicar aos cards
    const elementosAnimar = document.querySelectorAll('.direito-card, .participacao-card, .canal-card');
    elementosAnimar.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s ease';
        observer.observe(el);
    });
    
    // Animar itens da lista de deveres
    const deverItens = document.querySelectorAll('.dever-item');
    deverItens.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateX(-30px)';
        item.style.transition = `all 0.6s ease ${index * 0.1}s`;
        
        const itemObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateX(0)';
                }
            });
        }, { threshold: 0.3 });
        
        itemObserver.observe(item);
    });
}

// Efeitos de Hover
document.addEventListener('DOMContentLoaded', function() {
    const cards = document.querySelectorAll('.direito-card, .participacao-card, .canal-card');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
});

// noticias.js - JavaScript específico para a página de Notícias

document.addEventListener('DOMContentLoaded', function() {
    inicializarFiltrosNoticias();
    inicializarBuscaNoticias();
    inicializarCarregarMais();
    inicializarNewsletter();
    inicializarEstatisticas();
    inicializarAnimacoesNoticias();
});

// Sistema de Filtros
function inicializarFiltrosNoticias() {
    const filtros = document.querySelectorAll('.filtro-tag');
    const noticias = document.querySelectorAll('.noticia-card');
    
    filtros.forEach(filtro => {
        filtro.addEventListener('click', function() {
            // Remover active de todos os filtros
            filtros.forEach(f => f.classList.remove('active'));
            // Adicionar active ao filtro clicado
            this.classList.add('active');
            
            const categoria = this.getAttribute('data-categoria');
            
            // Filtrar notícias
            noticias.forEach(noticia => {
                if (categoria === 'todas' || noticia.getAttribute('data-categoria') === categoria) {
                    noticia.style.display = 'block';
                    setTimeout(() => {
                        noticia.style.opacity = '1';
                        noticia.style.transform = 'translateY(0)';
                    }, 100);
                } else {
                    noticia.style.opacity = '0';
                    noticia.style.transform = 'translateY(20px)';
                    setTimeout(() => {
                        noticia.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
}

// Sistema de Busca
function inicializarBuscaNoticias() {
    const buscaInput = document.getElementById('buscaNoticias');
    const btnBusca = document.querySelector('.btn-busca');
    
    function realizarBusca() {
        const termo = buscaInput.value.toLowerCase().trim();
        const noticias = document.querySelectorAll('.noticia-card, .destaque-principal, .destaque-secundario');
        
        if (termo === '') {
            // Mostrar todas as notícias se busca estiver vazia
            noticias.forEach(noticia => {
                noticia.style.display = 'block';
                noticia.style.opacity = '1';
            });
            return;
        }
        
        noticias.forEach(noticia => {
            const titulo = noticia.querySelector('h3, h4')?.textContent.toLowerCase() || '';
            const conteudo = noticia.querySelector('p')?.textContent.toLowerCase() || '';
            const tags = Array.from(noticia.querySelectorAll('.tag, .secundario-tag'))
                .map(tag => tag.textContent.toLowerCase())
                .join(' ');
            
            const textoCompleto = titulo + ' ' + conteudo + ' ' + tags;
            
            if (textoCompleto.includes(termo)) {
                noticia.style.display = 'block';
                noticia.style.opacity = '1';
                // Destacar termo buscado
                destacarTermo(noticia, termo);
            } else {
                noticia.style.opacity = '0.3';
            }
        });
    }
    
    buscaInput.addEventListener('input', realizarBusca);
    btnBusca.addEventListener('click', realizarBusca);
    buscaInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            realizarBusca();
        }
    });
}

function destacarTermo(elemento, termo) {
    const elementosTexto = elemento.querySelectorAll('h3, h4, p');
    
    elementosTexto.forEach(el => {
        const texto = el.textContent;
        const regex = new RegExp(`(${termo})`, 'gi');
        const novoTexto = texto.replace(regex, '<mark>$1</mark>');
        el.innerHTML = novoTexto;
    });
}

// Carregar Mais Notícias
function inicializarCarregarMais() {
    const btnCarregar = document.getElementById('carregarBrasil');
    let noticiasCarregadas = 3;
    
    if (btnCarregar) {
        btnCarregar.addEventListener('click', function() {
            // Simular carregamento de mais notícias
            this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Carregando...';
            this.disabled = true;
            
            setTimeout(() => {
                // Em uma implementação real, isso buscaria no servidor
                noticiasCarregadas += 3;
                this.innerHTML = `<i class="fas fa-plus"></i> Carregar Mais Notícias (${noticiasCarregadas})`;
                this.disabled = false;
                
                // Mostrar mensagem de demo
                if (noticiasCarregadas >= 9) {
                    this.innerHTML = '<i class="fas fa-check"></i> Todas as notícias carregadas';
                    this.disabled = true;
                }
            }, 1500);
        });
    }
}

// Sistema de Newsletter
function inicializarNewsletter() {
    const formNewsletter = document.querySelector('.newsletter-form');
    const inputEmail = formNewsletter?.querySelector('input[type="email"]');
    const btnNewsletter = document.querySelector('.btn-newsletter');
    
    if (btnNewsletter && inputEmail) {
        btnNewsletter.addEventListener('click', function(e) {
            e.preventDefault();
            
            const email = inputEmail.value.trim();
            
            if (!validarEmail(email)) {
                mostrarMensagem('Por favor, insira um email válido.', 'erro');
                return;
            }
            
            // Simular envio
            this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Inscrevendo...';
            this.disabled = true;
            
            setTimeout(() => {
                this.innerHTML = '<i class="fas fa-check"></i> Inscrito!';
                mostrarMensagem('Obrigado por se inscrever! Você receberá nossas atualizações em breve.', 'sucesso');
                inputEmail.value = '';
                
                setTimeout(() => {
                    this.innerHTML = 'Inscrever-se';
                    this.disabled = false;
                }, 3000);
            }, 2000);
        });
    }
}

function validarEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

function mostrarMensagem(mensagem, tipo) {
    // Remover mensagens anteriores
    const mensagemAnterior = document.querySelector('.mensagem-newsletter');
    if (mensagemAnterior) {
        mensagemAnterior.remove();
    }
    
    const divMensagem = document.createElement('div');
    divMensagem.className = `mensagem-newsletter ${tipo}`;
    divMensagem.textContent = mensagem;
    divMensagem.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${tipo === 'sucesso' ? 'var(--primary-green)' : '#e74c3c'};
        color: white;
        padding: 1rem 2rem;
        border-radius: 5px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        z-index: 1000;
        animation: slideInRight 0.3s ease;
    `;
    
    document.body.appendChild(divMensagem);
    
    setTimeout(() => {
        divMensagem.remove();
    }, 5000);
}

// Estatísticas em Tempo Real (Simulado)
function inicializarEstatisticas() {
    const dadosNumeros = document.querySelectorAll('.dado-numero');
    
    dadosNumeros.forEach(numero => {
        const valorFinal = parseFloat(numero.textContent.replace(/[^\d.]/g, ''));
        const unidade = numero.textContent.replace(/[\d.,]/g, '').trim();
        let valorAtual = 0;
        const incremento = valorFinal / 50;
        const duracao = 2000; // 2 segundos
        
        const timer = setInterval(() => {
            valorAtual += incremento;
            if (valorAtual >= valorFinal) {
                valorAtual = valorFinal;
                clearInterval(timer);
            }
            
            // Formatar número baseado no tipo
            if (unidade.includes('%')) {
                numero.textContent = valorAtual.toFixed(1) + '%';
            } else if (unidade.includes('km')) {
                numero.textContent = Math.floor(valorAtual).toLocaleString('pt-BR') + ' km²';
            } else if (unidade.includes('GW')) {
                numero.textContent = valorAtual.toFixed(1) + ' GW';
            } else {
                numero.textContent = Math.floor(valorAtual).toLocaleString('pt-BR');
            }
        }, duracao / 50);
    });
}

// Animações
function inicializarAnimacoesNoticias() {
    // Observer para animar elementos ao scroll
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });
    
    // Aplicar animação aos cards
    const elementosAnimar = document.querySelectorAll('.noticia-card, .dado-card, .pesquisa-item, .timeline-item');
    elementosAnimar.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s ease';
        observer.observe(el);
    });
    
    // Animação de digitação no hero (opcional)
    const heroTexto = document.querySelector('.noticias-hero p');
    if (heroTexto) {
        const textoOriginal = heroTexto.textContent;
        heroTexto.textContent = '';
        let i = 0;
        
        function digitar() {
            if (i < textoOriginal.length) {
                heroTexto.textContent += textoOriginal.charAt(i);
                i++;
                setTimeout(digitar, 50);
            }
        }
        
    }
}

// Compartilhamento de Notícias
document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('.btn-noticia').forEach(btn => {
        btn.addEventListener('click', function() {
            const noticia = this.closest('.noticia-card');
            const titulo = noticia.querySelector('h3').textContent;
            const url = window.location.href;
            
            // Simular abertura de notícia
            const modalHTML = `
                <div class="noticia-modal">
                    <div class="modal-content">
                        <span class="close-modal">&times;</span>
                        <h2>${titulo}</h2>
                        <div class="modal-meta">
                            <span>Em desenvolvimento</span>
                        </div>
                        <div class="modal-texto">
                            <p>Esta funcionalidade estará disponível em breve. Em uma implementação completa, aqui estaria o conteúdo completo da notícia.</p>
                            <p>Enquanto isso, você pode compartilhar esta notícia usando os botões abaixo:</p>
                        </div>
                        <div class="modal-share">
                            <button class="share-btn" onclick="compartilhar('twitter', '${titulo}', '${url}')">
                                <i class="fab fa-twitter"></i> Twitter
                            </button>
                            <button class="share-btn" onclick="compartilhar('facebook', '${titulo}', '${url}')">
                                <i class="fab fa-facebook-f"></i> Facebook
                            </button>
                            <button class="share-btn" onclick="compartilhar('linkedin', '${titulo}', '${url}')">
                                <i class="fab fa-linkedin-in"></i> LinkedIn
                            </button>
                            <button class="share-btn" onclick="compartilhar('whatsapp', '${titulo}', '${url}')">
                                <i class="fab fa-whatsapp"></i> WhatsApp
                            </button>
                        </div>
                    </div>
                </div>
            `;
            
            document.body.insertAdjacentHTML('beforeend', modalHTML);
            
            // Configurar evento de fechar
            document.querySelector('.close-modal').addEventListener('click', function() {
                document.querySelector('.noticia-modal').remove();
            });
            
            // Fechar ao clicar fora
            document.querySelector('.noticia-modal').addEventListener('click', function(e) {
                if (e.target === this) {
                    this.remove();
                }
            });
        });
    });
});

// Função de compartilhamento
function compartilhar(rede, titulo, url) {
    const texto = `Confira esta notícia: ${titulo}`;
    let shareUrl = '';
    
    switch (rede) {
        case 'twitter':
            shareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(texto)}&url=${encodeURIComponent(url)}`;
            break;
        case 'facebook':
            shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;
            break;
        case 'linkedin':
            shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`;
            break;
        case 'whatsapp':
            shareUrl = `https://wa.me/?text=${encodeURIComponent(texto + ' ' + url)}`;
            break;
    }
    
    window.open(shareUrl, '_blank', 'width=600,height=400');
}

// crimes-ambientais.js - JavaScript específico para a página de Crimes Ambientais

document.addEventListener('DOMContentLoaded', function() {
    inicializarEstatisticas();
    inicializarCompartilhamento();
    inicializarAnimacoesCrimes();
    inicializarModalDenuncia();
    inicializarCalculadoraMulta();
});

// Estatísticas Animadas
function inicializarEstatisticas() {
    const stats = document.querySelectorAll('.stat-numero');
    
    stats.forEach(stat => {
        const valorFinal = parseFloat(stat.textContent.replace(/[^\d.]/g, ''));
        const unidade = stat.textContent.replace(/[\d.,]/g, '').trim();
        let valorAtual = 0;
        const incremento = valorFinal / 50;
        
        const timer = setInterval(() => {
            valorAtual += incremento;
            if (valorAtual >= valorFinal) {
                valorAtual = valorFinal;
                clearInterval(timer);
            }
            
            if (unidade.includes('%')) {
                stat.textContent = valorAtual.toFixed(0) + '%';
            } else if (unidade.includes('R$')) {
                stat.textContent = 'R$ ' + Math.floor(valorAtual).toLocaleString('pt-BR');
            } else {
                stat.textContent = Math.floor(valorAtual).toLocaleString('pt-BR');
            }
        }, 50);
    });
}

// Sistema de Compartilhamento
function inicializarCompartilhamento() {
    window.compartilhar = function(rede) {
        const titulo = 'Combate aos Crimes Ambientais - LexVerde';
        const texto = 'Aprenda sobre responsabilidade social e combate a crimes ambientais. Sua atitude faz a diferença!';
        const url = window.location.href;
        
        let shareUrl = '';
        
        switch (rede) {
            case 'whatsapp':
                shareUrl = `https://wa.me/?text=${encodeURIComponent(texto + ' ' + url)}`;
                break;
            case 'facebook':
                shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;
                break;
            case 'instagram':
                // Instagram não tem API direta, então redireciona para app
                alert('Compartilhe via Instagram usando o link: ' + url);
                return;
        }
        
        if (shareUrl) {
            window.open(shareUrl, '_blank', 'width=600,height=400');
        }
    };
}

// Animações Específicas
function inicializarAnimacoesCrimes() {
    // Observer para animar elementos ao scroll
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                
                // Efeito especial para cards de crime
                if (entry.target.classList.contains('crime-card')) {
                    setTimeout(() => {
                        entry.target.style.boxShadow = '0 10px 30px rgba(0,0,0,0.15)';
                    }, 300);
                }
            }
        });
    }, { threshold: 0.1 });
    
    // Aplicar animação aos elementos
    const elementosAnimar = document.querySelectorAll('.crime-card, .penalidade-card, .acao-card, .impacto-item');
    elementosAnimar.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s ease';
        observer.observe(el);
    });
    
    // Efeito de destaque para crimes graves
    const crimesGraves = document.querySelectorAll('.crime-card.grave');
    crimesGraves.forEach(crime => {
        crime.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05) translateY(-10px)';
            this.style.zIndex = '10';
        });
        
        crime.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1) translateY(0)';
            this.style.zIndex = '1';
        });
    });
}



function ligarPara(numero) {
    window.open('tel:' + numero, '_self');
}

function abrirAppDenuncia() {
    // Em uma implementação real, isso abriria as app stores
    alert('Em desenvolvimento: Links para download do app oficial de denúncias ambientais.');
}

function enviarDenuncia(form) {
    const formData = new FormData(form);
    const dados = Object.fromEntries(formData);
    
    // Simular envio
    const btnEnviar = form.querySelector('.btn-enviar-denuncia');
    btnEnviar.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Enviando...';
    btnEnviar.disabled = true;
    
    setTimeout(() => {
        btnEnviar.innerHTML = '<i class="fas fa-check"></i> Denúncia Encaminhada!';
        btnEnviar.style.background = '#27ae60';
        
        setTimeout(() => {
            document.querySelector('.modal-denuncia').remove();
            alert('Sua denúncia foi registrada com sucesso! As autoridades ambientais foram notificadas.');
        }, 2000);
    }, 3000);
}

// Calculadora de Multas (Interativa)
function inicializarCalculadoraMulta() {
    // Adicionar calculadora seção de penalidades
    const calculadoraHTML = `
        <div class="calculadora-multa">
            <h3>Simulador de Multas Ambientais</h3>
            <div class="calculadora-content">
                <div class="input-group">
                    <label for="tipoInfração">Tipo de Infração:</label>
                    <select id="tipoInfração">
                        <option value="leve">Leve</option>
                        <option value="media">Média</option>
                        <option value="grave">Grave</option>
                        <option value="gravissima">Gravíssima</option>
                    </select>
                </div>
                
                <div class="input-group">
                    <label for="diasInfração">Dias de Infração:</label>
                    <input type="number" id="diasInfração" value="1" min="1" max="365">
                </div>
                
                <button onclick="calcularMulta()" class="btn-calcular">Calcular Multa</button>
                
                <div class="resultado-multa" id="resultadoMulta">
                    <h4>Valor Estimado:</h4>
                    <div class="valor-multa">R$ 0,00</div>
                    <small>*Valor estimado baseado na Lei 9.605/98</small>
                </div>
            </div>
        </div>
    `;
    
    const penalidadesSection = document.querySelector('.penalidades-crimes .container');
    penalidadesSection.insertAdjacentHTML('beforeend', calculadoraHTML);
}

window.calcularMulta = function() {
    const tipo = document.getElementById('tipoInfração').value;
    const dias = parseInt(document.getElementById('diasInfração').value) || 1;
    
    const valoresBase = {
        'leve': 500,
        'media': 5000,
        'grave': 50000,
        'gravissima': 5000000
    };
    
    let multa = valoresBase[tipo] * dias;
    
    // Aplicar agravantes
    if (dias > 30) multa *= 1.5;
    if (tipo === 'gravissima') multa *= 2;
    
    const resultado = document.getElementById('resultadoMulta');
    resultado.querySelector('.valor-multa').textContent = 'R$ ' + multa.toLocaleString('pt-BR', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
    
    resultado.style.display = 'block';
};

// Efeitos Visuais Adicionais
document.addEventListener('DOMContentLoaded', function() {
    // Efeito de pulso para números importantes
    const numerosImportantes = document.querySelectorAll('.crime-pena strong, .stat-numero');
    
    numerosImportantes.forEach(numero => {
        numero.style.display = 'inline-block';
        numero.addEventListener('mouseenter', function() {
            this.style.animation = 'pulse 0.5s ease-in-out';
        });
        
        numero.addEventListener('animationend', function() {
            this.style.animation = '';
        });
    });
    
    // Adicionar CSS para animação pulse
    const style = document.createElement('style');
    style.textContent = `
        @keyframes pulse {
            0% { transform: scale(1); }
            50% { transform: scale(1.1); }
            100% { transform: scale(1); }
        }
        
        .botao-denuncia-flutuante {
            animation: float 3s ease-in-out infinite;
        }
        
        @keyframes float {
            0% { transform: translateY(0px); }
            50% { transform: translateY(-10px); }
            100% { transform: translateY(0px); }
        }
    `;
    document.head.appendChild(style);
});



// ===== CORREÇÕES ESPECÍFICAS DO JAVASCRIPT =====

// 1. CORREÇÃO DO SCROLL SUAVE - COMPENSAR HEADER
document.addEventListener('DOMContentLoaded', function() {
    // Smooth scroll para links internos - CORRIGIDO
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if(targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if(targetElement) {
                const headerHeight = 80; // Altura do header fixo
                const targetPosition = targetElement.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                
                // Fechar menu mobile após clicar em um link
                if(window.innerWidth <= 768) {
                    document.querySelector('nav').classList.remove('active');
                }
            }
        });
    });

    // 2. CORREÇÃO DO MAPA - INICIALIZAÇÃO SEGURA
    if (document.getElementById('mapaUC')) {
        setTimeout(() => {
            inicializarMapaUC();
        }, 100);
    }

    // 3. MENU MOBILE - CORRIGIDO
    const mobileMenu = document.querySelector('.mobile-menu');
    if (mobileMenu) {
        mobileMenu.addEventListener('click', function() {
            const nav = document.querySelector('nav');
            nav.classList.toggle('active');
        });
    }

    // 4. OBSERVER PARA TIMELINE - CORRIGIDO
    if (document.querySelector('.timeline-item')) {
        observarTimeline();
    }

    // 5. INICIALIZAÇÕES CONDICIONAIS
    if (document.getElementById('leisNacionaisGrid')) {
        inicializarLeisNacionais();
    }
    
    if (document.getElementById('estadosGrid')) {
        inicializarEstados();
    }
    
    if (document.querySelector('.filtro-btn')) {
        inicializarFiltros();
    }
});

// 6. FUNÇÃO DO MAPA CORRIGIDA
function inicializarMapaUC() {
    // Verificar se Leaflet está carregado
    if (typeof L === 'undefined') {
        console.error('Leaflet não carregado');
        return;
    }
    
    const mapaElement = document.getElementById('mapaUC');
    if (!mapaElement) return;
    
    try {
        const mapa = L.map('mapaUC').setView([-15.7797, -47.9297], 4);
        
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '© OpenStreetMap contributors',
            maxZoom: 18
        }).addTo(mapa);
        
        // Adicionar legenda
        const legenda = L.control({ position: 'topright' });
        legenda.onAdd = function() {
            const div = L.DomUtil.create('div', 'mapa-legenda');
            div.innerHTML = `
                <h4>Tipos de UC</h4>
                <div class="legenda-item">
                    <div class="legenda-cor" style="background: #27ae60;"></div>
                    <span>Proteção Integral</span>
                </div>
                <div class="legenda-item">
                    <div class="legenda-cor" style="background: #3498db;"></div>
                    <span>Uso Sustentável</span>
                </div>
            `;
            return div;
        };
        legenda.addTo(mapa);
        
        // Marcadores de exemplo
        const unidadesConservacao = [
            {
                nome: "Parque Nacional da Tijuca",
                lat: -22.9575,
                lng: -43.2931,
                tipo: "Proteção Integral",
                categoria: "Parque Nacional",
                area: "39.51 km²",
                link: "https://www.icmbio.gov.br/parnatijuca/"
            }
        ];
        
        unidadesConservacao.forEach(uc => {
            const cor = uc.tipo === "Proteção Integral" ? '#27ae60' : '#3498db';
            
            const icone = L.divIcon({
                html: `<div style="background: ${cor}; width: 12px; height: 12px; border-radius: 50%; border: 2px solid white; box-shadow: 0 2px 4px rgba(0,0,0,0.3);"></div>`,
                className: 'uc-marker',
                iconSize: [16, 16]
            });
            
            const marker = L.marker([uc.lat, uc.lng], { icon: icone }).addTo(mapa);
            
            marker.bindPopup(`
                <div class="uc-info">
                    <h4>${uc.nome}</h4>
                    <p><strong>Categoria:</strong> ${uc.categoria}</p>
                    <p><strong>Tipo:</strong> ${uc.tipo}</p>
                    <p><strong>Área:</strong> ${uc.area}</p>
                    <a href="${uc.link}" target="_blank" class="uc-link">
                        Visitar Site Oficial <i class="fas fa-external-link-alt"></i>
                    </a>
                </div>
            `);
        });
        
        // Redimensionar mapa após carga
        setTimeout(() => {
            mapa.invalidateSize();
        }, 100);
        
    } catch (error) {
        console.error('Erro ao inicializar mapa:', error);
    }
}

// 7. FUNÇÕES EXISTENTES - MANTIDAS COM PEQUENOS AJUSTES
function observarTimeline() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.3 });
    
    document.querySelectorAll('.timeline-item').forEach(item => {
        observer.observe(item);
    });
}



function startCarousel() {
    const carouselDots = document.querySelectorAll('.carousel-dot');
    if (!carouselDots.length) return;
    
    carouselInterval = setInterval(() => {
        currentSlide = (currentSlide + 1) % carouselDots.length;
        showSlide(currentSlide);
    }, 5000);
}

// 9. INICIALIZAÇÃO SEGURA DO CARROSSEL
document.addEventListener('DOMContentLoaded', function() {
    const carouselDots = document.querySelectorAll('.carousel-dot');
    
    if (carouselDots.length > 0) {
        // Event listeners para os dots
        carouselDots.forEach(dot => {
            dot.addEventListener('click', () => {
                const index = parseInt(dot.getAttribute('data-index'));
                showSlide(index);
                resetCarouselInterval();
            });
        });
        
        startCarousel();
    }
});

function resetCarouselInterval() {
    clearInterval(carouselInterval);
    startCarousel();
}

// 10. CORREÇÃO DO SCROLL DO HEADER
window.addEventListener('scroll', function() {
    const header = document.querySelector('header');
    if (header) {
        if (window.scrollY > 100) {
            header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.15)';
        } else {
            header.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.1)';
        }
    }
});

// ===== FIM DAS CORREÇÕES - TODO O RESTO DO JS PERMANECE =====

// JavaScript específico para a página Sobre
document.addEventListener('DOMContentLoaded', function() {
    inicializarFormContato();
    inicializarAnimacoesSobre();
});

// Formulário de Contato
function inicializarFormContato() {
    const formContato = document.getElementById('formContato');
    
    if (formContato) {
        formContato.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const btnEnviar = this.querySelector('.btn-contato');
            const textoOriginal = btnEnviar.innerHTML;
            
            // Simular envio
            btnEnviar.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Enviando...';
            btnEnviar.disabled = true;
            
            setTimeout(() => {
                btnEnviar.innerHTML = '<i class="fas fa-check"></i> Mensagem Enviada!';
                btnEnviar.style.background = '#27ae60';
                
                setTimeout(() => {
                    btnEnviar.innerHTML = textoOriginal;
                    btnEnviar.disabled = false;
                    btnEnviar.style.background = '';
                    formContato.reset();
                    
                    // Mostrar mensagem de sucesso
                    mostrarMensagemContato('Mensagem enviada com sucesso! Entraremos em contato em breve.', 'sucesso');
                }, 2000);
            }, 2000);
        });
    }
}

function mostrarMensagemContato(mensagem, tipo) {
    // Remover mensagens anteriores
    const mensagemAnterior = document.querySelector('.mensagem-contato');
    if (mensagemAnterior) {
        mensagemAnterior.remove();
    }
    
    const divMensagem = document.createElement('div');
    divMensagem.className = `mensagem-contato ${tipo}`;
    divMensagem.textContent = mensagem;
    divMensagem.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${tipo === 'sucesso' ? 'var(--primary-green)' : '#e74c3c'};
        color: white;
        padding: 1rem 2rem;
        border-radius: 5px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        z-index: 1000;
        animation: slideInRight 0.3s ease;
    `;
    
    document.body.appendChild(divMensagem);
    
    setTimeout(() => {
        divMensagem.remove();
    }, 5000);
}

// Animações da página Sobre
function inicializarAnimacoesSobre() {
    // Observer para animar elementos ao scroll
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });
    
    // Aplicar animação aos cards
    const elementosAnimar = document.querySelectorAll('.missao-card, .membro-card, .instituicao-info, .contato-item');
    elementosAnimar.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s ease';
        observer.observe(el);
    });
}

// Inserir favicon automático
function inserirFaviconAuto() {
    if (!document.querySelector('link[rel="icon"]')) {
        const favicon = document.createElement('link');
        favicon.rel = 'icon';
        favicon.href = 'data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>🌿</text></svg>';
        document.head.appendChild(favicon);
    }
}
document.addEventListener('DOMContentLoaded', inserirFaviconAuto);