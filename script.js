/**
 * =========================================
 * GESTÃO DE DADOS (Camada de Inteligência)
 * =========================================
 */

const tecnologyCards = [
    {
        title: "Drones e Agricultura de Precisão",
        description: "Monitoramento aéreo que permite analisar a saúde da lavoura, reduzindo drasticamente o uso excessivo de agroquímicos e melhorando a safra.",
        svgData: `
        <svg viewBox="0 0 200 150" xmlns="http://www.w3.org/2000/svg" class="card-image" style="background:var(--color-accent);">
          <style>
            .prop { animation: spin 0.3s linear infinite; transform-box: fill-box; transform-origin: center; }
            .light { animation: blink 1s ease-in-out infinite; }
            @keyframes spin { 100% { transform: rotate(360deg); } }
            @keyframes blink { 50% { opacity: 0.2; } }
          </style>
          <!-- Drone Body -->
          <rect x="75" y="65" width="50" height="20" rx="8" fill="var(--color-primary)"/>
          <circle cx="100" cy="85" r="4" fill="#ef233c" class="light"/>
          <!-- Arms -->
          <line x1="75" y1="75" x2="45" y2="55" stroke="var(--color-secondary)" stroke-width="6" stroke-linecap="round"/>
          <line x1="125" y1="75" x2="155" y2="55" stroke="var(--color-secondary)" stroke-width="6" stroke-linecap="round"/>
          <!-- Props -->
          <ellipse cx="45" cy="55" rx="30" ry="5" fill="#a4c3b2" class="prop" opacity="0.9"/>
          <ellipse cx="155" cy="55" rx="30" ry="5" fill="#a4c3b2" class="prop" opacity="0.9"/>
          <!-- Ambient elements -->
          <path d="M 20 130 Q 50 110 80 130 T 140 130 T 200 130" fill="none" stroke="var(--color-secondary)" stroke-width="3" opacity="0.4"/>
        </svg>
        `
    },
    {
        title: "Energia Limpa nas Fazendas",
        description: "Uso de painéis solares e sistemas de biogás aproveitando os recursos naturais e rejeitos para abastecer toda a maquinaria.",
        svgData: `
        <svg viewBox="0 0 200 150" xmlns="http://www.w3.org/2000/svg" class="card-image" style="background:var(--color-accent);">
          <style>
            .sun { animation: sun-move 8s ease-in-out infinite alternate; }
            .panel { animation: track-sun 8s ease-in-out infinite alternate; transform-box: fill-box; transform-origin: bottom center; }
            @keyframes sun-move { 0% { transform: translate(-30px, 10px); } 100% { transform: translate(30px, -10px); } }
            @keyframes track-sun { 0% { transform: rotate(-8deg); } 100% { transform: rotate(8deg); } }
          </style>
          <!-- Sun -->
          <circle cx="100" cy="40" r="15" fill="#f4a261" class="sun" />
          <!-- Stand -->
          <rect x="95" y="100" width="10" height="40" fill="var(--color-earth-dark)" />
          <path d="M70,140 L130,140" stroke="var(--color-earth-dark)" stroke-width="5" stroke-linecap="round"/>
          <!-- Panel Object -->
          <g class="panel">
            <polygon points="40,105 60,60 160,60 140,105" fill="#1b4965" stroke="#89c2d9" stroke-width="2" stroke-linejoin="round"/>
            <line x1="55" y1="82" x2="145" y2="82" stroke="#89c2d9" stroke-width="1.5"/>
            <line x1="90" y1="60" x2="70" y2="105" stroke="#89c2d9" stroke-width="1.5"/>
            <line x1="110" y1="60" x2="90" y2="105" stroke="#89c2d9" stroke-width="1.5"/>
            <line x1="130" y1="60" x2="110" y2="105" stroke="#89c2d9" stroke-width="1.5"/>
          </g>
        </svg>
        `
    },
    {
        title: "Sensores e Irrigação IoT",
        description: "Dispositivos enterrados no solo coletam umidade em tempo real, ativando a irrigação somente no local preciso e evitando desperdício de água.",
        svgData: `
        <svg viewBox="0 0 200 150" xmlns="http://www.w3.org/2000/svg" class="card-image" style="background:var(--color-accent);">
          <style>
            .drop { animation: drop-fall 1.5s infinite linear; opacity: 0; }
            .drop:nth-child(2) { animation-delay: 0.5s; }
            .drop:nth-child(3) { animation-delay: 1.0s; }
            .drop:nth-child(4) { animation-delay: 0.2s; }
            .drop:nth-child(5) { animation-delay: 0.8s; }
            @keyframes drop-fall {
                0% { transform: translateY(0); opacity: 1; }
                80% { opacity: 1; }
                100% { transform: translateY(60px); opacity: 0; }
            }
          </style>
          <!-- Ground and crops -->
          <path d="M10,140 Q30,110 50,140 T90,140 T130,140 T170,140 T210,140" fill="none" stroke="var(--color-secondary)" stroke-width="5" stroke-linecap="round"/>
          <path d="M0,145 L200,145" stroke="var(--color-earth-dark)" stroke-width="10"/>
          <!-- Sprinkler pipe -->
          <rect x="95" y="40" width="10" height="100" fill="#999" />
          <rect x="20" y="30" width="160" height="10" rx="4" fill="#666" />
          <!-- Sensor -->
          <circle cx="100" cy="140" r="6" fill="#ef233c"/>
          <line x1="100" y1="140" x2="100" y2="120" stroke="#ef233c" stroke-width="2"/>
          <!-- Droplets -->
          <path d="M 30,50 Q 30,55 27,55 A 3,3 0 0,0 33,55 Q 30,55 30,50" fill="#48cae4" class="drop" />
          <path d="M 70,45 Q 70,50 67,50 A 3,3 0 0,0 73,50 Q 70,50 70,45" fill="#48cae4" class="drop" />
          <path d="M 130,55 Q 130,60 127,60 A 3,3 0 0,0 133,60 Q 130,60 130,55" fill="#48cae4" class="drop" />
          <path d="M 160,45 Q 160,50 157,50 A 3,3 0 0,0 163,50 Q 160,50 160,45" fill="#48cae4" class="drop" />
          <path d="M 50,55 Q 50,60 47,60 A 3,3 0 0,0 53,60 Q 50,60 50,55" fill="#48cae4" class="drop" />
        </svg>
        `
    }
];

const carouselItems = [
    {
        subtitle: "Integração Lavoura-Pecuária-Floresta",
        detail: "Estratégia que recupera pastagens degradadas, produz diversidade agrícola e refloresta numa mesma área, maximizando espaço e recursos.",
        imagemUrl: "./assets/por-do-sol.jpg",
        altText: "Vasta plantação ao lado de colinas e vacas pastando"
    },
    {
        subtitle: "Controle Biológico Avançado",
        detail: "Manejo inteligente utilizando insetos e fungos aliados para combater pragas naturalmente sem a intervenção química no campo.",
        imagemUrl: "./assets/joaninha.jpg",
        altText: "Folha verde com uma joaninha, inseto usado no controle biológico"
    },
    {
        subtitle: "Cultivo Orgânico e Ciclo Curto",
        detail: "Alimentos cultivados perto dos consumidores, usando compostagem local para adubar as hortas e encurtando a frota de poluição.",
        imagemUrl: "./assets/cesta-organica.jpg",
        altText: "Cesta de legumes orgânicos recém colhidos em cima da terra"
    }
];

const faqItems = [
    {
        question: "De que trata o Projeto Agrinho?",
        answer: "O Agrinho é uma iniciativa educacional focada na conexão entre campo e cidade, valorizando metodologias que respeitem o meio ambiente (sustentabilidade) e a integração de tecnologias ecológicas."
    },
    {
        question: "Por que as imagens dessa página são dinâmicas?",
        answer: "Utilizar arrays JavaScript para gestão de conteúdo permite alterar listas inteiras de cards e fotos editando apenas o arquivo .js. Essa integração visual no JS e DOM deixa o HTML limpo e modular."
    },
    {
        question: "Como funcionam as funções de acessibilidade?",
        answer: "Os botões (A+ e A-) capturam interações de usuário mudando as as variáveis CSS root. Ao mesmo tempo, o botão de Alto Contraste modifica a coloração central da página, facilitando a legibilidade e incluindo pessoas de diversas realidades visuais."
    }
];

/**
 * =========================================
 * RENDERIZAÇÃO NO DOM
 * =========================================
 */

const renderCardsWithImages = () => {
    const gridContainer = document.getElementById('cards-container');
    if (!gridContainer) return;

    tecnologyCards.forEach(card => {
        const article = document.createElement('article');
        article.className = 'card';
        article.innerHTML = `
            ${card.svgData}
            <div class="card-body">
                <h3>${card.title}</h3>
                <p>${card.description}</p>
            </div>
        `;
        gridContainer.appendChild(article);
    });
};

const renderCarouselWithImages = () => {
    const track = document.getElementById('carousel-content');
    if (!track) return;

    carouselItems.forEach((item, idx) => {
        const li = document.createElement('li');
        li.className = 'carousel-slide';
        li.setAttribute('aria-hidden', idx === 0 ? 'false' : 'true');

        li.innerHTML = `
            <img src="${item.imagemUrl}" alt="${item.altText}" loading="lazy">
            <div class="carousel-content">
                <h3>${item.subtitle}</h3>
                <p>${item.detail}</p>
            </div>
        `;
        track.appendChild(li);
    });
};

const renderAccordionContent = () => {
    const accordionContainer = document.getElementById('accordion-container');
    if (!accordionContainer) return;

    faqItems.forEach((faq, index) => {
        const div = document.createElement('div');
        div.className = 'accordion-item';

        div.innerHTML = `
            <button class="accordion-header" aria-expanded="false" aria-controls="accordion-content-${index}">
                <span>${faq.question}</span>
                <span class="icon" aria-hidden="true">+</span>
            </button>
            <div id="accordion-content-${index}" class="accordion-content" role="region">
                <p>${faq.answer}</p>
            </div>
        `;
        accordionContainer.appendChild(div);
    });
};

/**
 * =========================================
 * LÓGICA DE COMPONENTES (Sem setTimeout)
 * =========================================
 */

const initCarouselInteractions = () => {
    const track = document.querySelector('.carousel-track');
    if (!track) return;

    const slides = Array.from(track.children);
    const btnNext = document.querySelector('.carousel-btn.next');
    const btnPrev = document.querySelector('.carousel-btn.prev');
    let currentIndex = 0;

    const handleSlideMove = () => {
        if (slides.length === 0) return;
        track.style.transform = `translateX(-${currentIndex * 100}%)`;

        slides.forEach((slide, idx) => {
            slide.setAttribute('aria-hidden', idx === currentIndex ? 'false' : 'true');
        });
    };

    btnNext?.addEventListener('click', () => {
        currentIndex = (currentIndex + 1) % slides.length;
        handleSlideMove();
    });

    btnPrev?.addEventListener('click', () => {
        currentIndex = (currentIndex - 1 + slides.length) % slides.length;
        handleSlideMove();
    });
};

const initAccordionInteractions = () => {
    const headers = document.querySelectorAll('.accordion-header');

    headers.forEach(header => {
        header.addEventListener('click', () => {
            const isExpanded = header.getAttribute('aria-expanded') === 'true';

            // Fecha todas as abas para efeito accordion único
            document.querySelectorAll('.accordion-header').forEach(h => {
                h.setAttribute('aria-expanded', 'false');
                h.nextElementSibling.classList.remove('active');
                const icon = h.querySelector('.icon');
                if (icon) icon.textContent = '+';
            });

            // Abre a clicada se estava fechada
            if (!isExpanded) {
                header.setAttribute('aria-expanded', 'true');
                header.nextElementSibling.classList.add('active');
                const icon = header.querySelector('.icon');
                if (icon) icon.textContent = '-';
            }
        });
    });
};

const initAccessibilityFeatures = () => {
    let currentFontSize = 16;
    const rootEl = document.documentElement;
    const body = document.body;

    document.getElementById('btn-increase-font')?.addEventListener('click', () => {
        if (currentFontSize < 26) {
            currentFontSize += 2;
            rootEl.style.setProperty('--font-base', `${currentFontSize}px`);
        }
    });

    document.getElementById('btn-decrease-font')?.addEventListener('click', () => {
        if (currentFontSize > 14) {
            currentFontSize -= 2;
            rootEl.style.setProperty('--font-base', `${currentFontSize}px`);
        }
    });

    const btnContrast = document.getElementById('btn-high-contrast');
    btnContrast?.addEventListener('click', () => {
        body.classList.toggle('high-contrast');
        btnContrast.setAttribute('aria-pressed', body.classList.contains('high-contrast'));
    });
};

const initScrollRevealObserver = () => {
    // Seleciona as seções para o fade-in com leve movimento ascendente ('Tecnologias', 'Galeria', 'FAQ')
    const reveals = document.querySelectorAll('.scroll-reveal');

    // Configurações focadas em performance visual e revelação fluida
    const config = {
        threshold: 0.15, // Garante que a seção apareça quando 15% dela estiver na tela 
        rootMargin: "0px 0px -50px 0px" // Adiciona um leve "respiro" na borda inferior da viewport
    };

    // IntersectionObserver é a técnica mais eficiente pois roda fora da thread principal, poupando processamento
    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Adiciona a classe que engatilha o fade-in ascendente via CSS
                entry.target.classList.add('visible');
                // Desconecta a observação do elemento revelado, maximizando a performance da página
                obs.unobserve(entry.target);
            }
        });
    }, config);

    reveals.forEach(reveal => observer.observe(reveal));
};

/**
 * =========================================
 * JOGO MISSÃO COLHEITA
 * =========================================
 */
const initMiniGame = () => {
    const canvas = document.getElementById('game-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const container = document.getElementById('game-section');
    const scoreEl = document.getElementById('score');
    const timerEl = document.getElementById('timer');
    const endScreen = document.getElementById('end-screen');
    const startScreen = document.getElementById('start-screen');
    const finalScoreEl = document.getElementById('final-score');
    const endMessageEl = document.getElementById('end-message');
    const tipEl = document.getElementById('educational-tip');

    let score = 0, timeLeft = 60, gameActive = false, items = [], particles = [];
    let timerInterval;

    const tips = [
        "A rotação de culturas mantém o solo saudável!",
        "Preservar as matas ciliares protege nossos rios!",
        "O uso de biofertilizantes reduz o impacto ambiental.",
        "Tecnologia e natureza podem andar lado a lado.",
        "Alimentos orgânicos são amigos da saúde e do planeta."
    ];

    const player = { x: 0, y: 0, size: 50, speed: 5, emoji: '🚜' };
    const keys = {};

    function initCanvas() {
        canvas.width = container.clientWidth;
        canvas.height = container.clientHeight;
        player.x = canvas.width / 2;
        player.y = canvas.height / 2;
    }
    
    // Auto redimensionar canvas
    const resizeObserver = new ResizeObserver(() => {
        if(!gameActive) initCanvas();
    });
    resizeObserver.observe(container);

    // Teclado (não bloqueia evento se não jogar)
    window.addEventListener('keydown', e => { 
        if (gameActive && ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'M', 'A', 'W', 'S', 'D', 'm', 'a', 'w', 's', 'd'].includes(e.key)) {
            e.preventDefault(); 
            keys[e.key] = true; 
        }
    }, {passive: false});
    window.addEventListener('keyup', e => { keys[e.key] = false; });

    // Touch mobile game pad
    const setupTouch = (id, key) => {
        const btn = document.getElementById(id);
        if(!btn) return;
        btn.addEventListener('touchstart', (e) => { if(gameActive) e.preventDefault(); keys[key] = true; }, {passive: false});
        btn.addEventListener('touchend', (e) => { if(gameActive) e.preventDefault(); keys[key] = false; }, {passive: false});
    };
    setupTouch('btn-up', 'ArrowUp');
    setupTouch('btn-down', 'ArrowDown');
    setupTouch('btn-left', 'ArrowLeft');
    setupTouch('btn-right', 'ArrowRight');

    function spawnItem() {
        if (!gameActive) return;
        const types = [
            { emoji: '🌽', points: 10, type: 'food' },
            { emoji: '🌾', points: 10, type: 'food' },
            { emoji: '🍎', points: 15, type: 'food' },
            { emoji: '💧', points: 20, type: 'water' },
            { emoji: '🐛', points: -15, type: 'pest' }
        ];
        const type = types[Math.floor(Math.random() * types.length)];
        items.push({
            x: Math.random() * (canvas.width - 40) + 20,
            y: Math.random() * (canvas.height - 40) + 20,
            size: 35,
            ...type,
            life: 300
        });
        setTimeout(spawnItem, 800 + Math.random() * 1000);
    }

    function createParticles(x, y, color) {
        for(let i=0; i<8; i++) {
            particles.push({
                x, y, vx: (Math.random() - 0.5) * 5, vy: (Math.random() - 0.5) * 5, life: 1, color
            });
        }
    }

    function update() {
        if (!gameActive) return;
        if (keys['ArrowUp'] || keys['w'] || keys['W']) player.y -= player.speed;
        if (keys['ArrowDown'] || keys['s'] || keys['S']) player.y += player.speed;
        if (keys['ArrowLeft'] || keys['a'] || keys['A']) player.x -= player.speed;
        if (keys['ArrowRight'] || keys['d'] || keys['D']) player.x += player.speed;

        player.x = Math.max(25, Math.min(canvas.width - 25, player.x));
        player.y = Math.max(25, Math.min(canvas.height - 25, player.y));

        for (let i = items.length - 1; i >= 0; i--) {
            const item = items[i];
            item.life--;
            const dist = Math.hypot(player.x - item.x, player.y - item.y);
            if (dist < (player.size/2 + item.size/2)) {
                score += item.points;
                score = Math.max(0, score);
                scoreEl.innerText = score;
                const pColor = item.type === 'pest' ? '#f44336' : (item.type === 'water' ? '#2196f3' : '#ffeb3b');
                createParticles(item.x, item.y, pColor);
                items.splice(i, 1);
            } else if (item.life <= 0) {
                items.splice(i, 1);
            }
        }
        for (let i = particles.length - 1; i >= 0; i--) {
            const p = particles[i];
            p.x += p.vx;
            p.y += p.vy;
            p.life -= 0.02;
            if (p.life <= 0) particles.splice(i, 1);
        }
    }

    function draw() {
        if (!gameActive) return;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        items.forEach(item => {
            ctx.globalAlpha = item.life < 60 ? item.life / 60 : 1;
            ctx.font = `${item.size}px Arial`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(item.emoji, item.x, item.y);
        });
        ctx.globalAlpha = 1;
        
        particles.forEach(p => {
            ctx.fillStyle = p.color;
            ctx.globalAlpha = Math.max(0, p.life);
            ctx.beginPath();
            ctx.arc(p.x, p.y, 4, 0, Math.PI * 2);
            ctx.fill();
        });
        ctx.globalAlpha = 1;
        
        ctx.font = `${player.size}px Arial`;
        ctx.fillText(player.emoji, player.x, player.y);

        if(gameActive) requestAnimationFrame(() => { update(); draw(); });
    }

    function startGame() {
        startScreen.classList.add('hidden');
        endScreen.classList.add('hidden');
        initCanvas(); 
        gameActive = true;
        score = 0;
        timeLeft = 60;
        items = [];
        particles = [];
        scoreEl.innerText = "0";
        Object.keys(keys).forEach(k => keys[k] = false);
        
        spawnItem();
        draw();

        if (timerInterval) clearInterval(timerInterval);
        timerInterval = setInterval(() => {
            if (!gameActive) { clearInterval(timerInterval); return; }
            timeLeft--;
            timerEl.innerText = timeLeft;
            if (timeLeft <= 0) endGame();
        }, 1000);
    }

    function endGame() {
        gameActive = false;
        endScreen.classList.remove('hidden');
        finalScoreEl.innerText = score;
        if (score > 300) endMessageEl.innerText = "Mestre da Agricultura Sustentável!";
        else if (score > 150) endMessageEl.innerText = "Bom trabalho na fazenda!";
        else endMessageEl.innerText = "Tente novamente para melhorar a colheita!";
        tipEl.innerText = "Dica do Agrinho: " + tips[Math.floor(Math.random() * tips.length)];
    }

    document.getElementById('btn-start-game')?.addEventListener('click', startGame);
    document.getElementById('btn-restart-game')?.addEventListener('click', startGame);
};

/**
 * =========================================
 * EXECUÇÃO PRINCIPAL (Ordem Logica)
 * =========================================
 */
document.addEventListener('DOMContentLoaded', () => {
    // 1. Renderiza e inicia Carrossel
    renderCarouselWithImages();
    initCarouselInteractions();

    // 2. Renderiza e inicia FAQ
    renderAccordionContent();
    initAccordionInteractions();

    // 3. Renderiza Cards e inicia Observadores/Acessibilidade
    renderCardsWithImages();
    initAccessibilityFeatures();
    initScrollRevealObserver();

    // 4. Inicia Mini Jogo Missão Colheita
    initMiniGame();
});