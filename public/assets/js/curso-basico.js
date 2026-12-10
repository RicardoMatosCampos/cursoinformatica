const basicCourseData = {
    title: "Curso de Informática Básica",
    progress: 0,
    modules: [
        {
            id: 1,
            title: "Módulo 1 – Introdução à Informática (10h)",
            description: "O que é Informática, História dos Computadores, Componentes Físicos e Introdução ao Windows.",
            image: "https://images.unsplash.com/photo-1547082299-de196ea013d6?w=600&q=80",
            lessons: [
                {
                    id: "1-1",
                    title: "Aula 1: O que é Informática e a História dos Computadores",
                    duration: "Leitura (20 min)",
                    videoUrl: "https://www.youtube.com/embed/PMjH2tb2oqs",
                    attachmentUrl: "https://drive.google.com/drive/folders/1CuHTB-k4KFvEUGbm7L8-jZk599XTN3ZV?usp=sharing",
                    quiz: [
                        {
                            question: "O que a palavra Informática significa na sua essência?",
                            options: [
                                "Informação + Matemática",
                                "Informação + Automática",
                                "Internet + Máquinas",
                                "Interação + Eletrônica"
                            ],
                            correctAnswer: 1,
                            explanation: "A Informática é a ciência que trata do processamento automático da informação usando computadores."
                        },
                        {
                            question: "Quando você digita uma conta na calculadora, ela calcula internamente e exibe o resultado na tela. Qual é a ordem correta desse ciclo básico?",
                            options: [
                                "Saída → Entrada → Processamento",
                                "Processamento → Saída → Entrada",
                                "Entrada → Processamento → Saída",
                                "Armazenamento → Internet → Saída"
                            ],
                            correctAnswer: 2,
                            explanation: "Todo computador segue o ciclo: Entrada (você envia os dados), Processamento (a máquina calcula/interpreta) e Saída (mostra o resultado útil)."
                        },
                        {
                            question: "Qual instrumento antigo de madeira com fios e bolinhas é considerado o 'avô' dos computadores?",
                            options: [
                                "A Máquina de Pascal (Pascalina)",
                                "O Ábaco",
                                "O ENIAC",
                                "O Transistor"
                            ],
                            correctAnswer: 1,
                            explanation: "O Ábaco (cerca de 2400 a.C.) é considerado o primeiro instrumento de auxílio ao cálculo da história."
                        },
                        {
                            question: "Qual foi a principal característica da 1ª Geração dos computadores (como o famoso ENIAC)?",
                            options: [
                                "Eram leves, cabiam na mochila e usavam Inteligência Artificial",
                                "Usavam chips de silício e já tinham tela sensível ao toque",
                                "Ocupavam salas inteiras, pesavam dezenas de toneladas e usavam válvulas de vidro",
                                "Funcionavam apenas com engrenagens de madeira sem eletricidade"
                            ],
                            correctAnswer: 2,
                            explanation: "A 1ª Geração (1940–1956) utilizava milhares de válvulas eletrônicas, ocupava salas inteiras e consumia enorme quantidade de energia."
                        },
                        {
                            question: "Qual geração trouxe os microprocessadores que tornaram possíveis os PCs (computadores pessoais) e notebooks dentro de casa?",
                            options: [
                                "1ª Geração (Válvulas)",
                                "2ª Geração (Transistores)",
                                "4ª Geração (Microprocessadores)",
                                "Era Mecânica (Engrenagens)"
                            ],
                            correctAnswer: 2,
                            explanation: "Na 4ª Geração (a partir de 1971), os microprocessadores baratearam e miniaturizaram o computador, levando os PCs para dentro das casas."
                        }
                    ],
                    content: `<h2>📘 Apostila – Aula 1</h2>
<h3>Tema: O que é Informática? E a História dos Computadores</h3>

<hr style="border-color: var(--border-color); margin: 28px 0;">

<h3>🧩 Parte 1 – O que é Informática, afinal?</h3>
<p>Se você parar para pensar, a tecnologia domina o nosso dia a dia, mas poucas pessoas sabem o que a palavra <strong>Informática</strong> realmente significa. Ela é a junção de duas palavras: <strong>Informação + Automática</strong>.</p>
<p>Na prática, a informática é a ciência que utiliza máquinas eletrônicas (os computadores) para receber dados, processá-los automaticamente e entregar um resultado útil. O computador não pensa sozinho; ele segue instruções exatas para facilitar a nossa vida.</p>

<div class="lesson-visual-box">
    <div class="lesson-visual-title"><i class="fa-solid fa-arrows-spin"></i> Como o Computador Funciona na Prática (O Ciclo Básico)</div>
    <p class="lesson-visual-lead">Todo computador — do caixa do supermercado ao seu celular — funciona sempre em <strong>3 etapas simples</strong>. Pense em uma calculadora:</p>
    <div class="lesson-cycle-grid">
        <div class="lesson-cycle-step">
            <div class="lesson-cycle-badge">1. ENTRADA</div>
            <div class="lesson-cycle-icon"><i class="fa-solid fa-keyboard"></i></div>
            <strong>Você envia os dados</strong>
            <span>Ex.: digita <code>25 + 15</code> no teclado ou toca na tela.</span>
        </div>
        <div class="lesson-cycle-arrow"><i class="fa-solid fa-arrow-right"></i></div>
        <div class="lesson-cycle-step">
            <div class="lesson-cycle-badge">2. PROCESSAMENTO</div>
            <div class="lesson-cycle-icon"><i class="fa-solid fa-microchip"></i></div>
            <strong>A máquina calcula</strong>
            <span>O processador interpreta o pedido e faz a conta em milésimos de segundo.</span>
        </div>
        <div class="lesson-cycle-arrow"><i class="fa-solid fa-arrow-right"></i></div>
        <div class="lesson-cycle-step">
            <div class="lesson-cycle-badge">3. SAÍDA</div>
            <div class="lesson-cycle-icon"><i class="fa-solid fa-desktop"></i></div>
            <strong>Entrega o resultado</strong>
            <span>Mostra o número <code>40</code> na tela (ou imprime um comprovante).</span>
        </div>
    </div>
</div>

<p><strong>A Informática no seu Cotidiano:</strong> Você já usa a informática muito mais do que imagina. Veja os 4 pilares presentes no dia a dia:</p>
<div class="lesson-daily-grid">
    <div class="lesson-daily-card">
        <div class="lesson-daily-icon green"><i class="fa-brands fa-whatsapp"></i></div>
        <div>
            <strong>Comunicação</strong>
            <p>Enviar mensagens, áudios e chamadas de vídeo pelo WhatsApp ou e-mail.</p>
        </div>
    </div>
    <div class="lesson-daily-card">
        <div class="lesson-daily-icon blue"><i class="fa-solid fa-building-columns"></i></div>
        <div>
            <strong>Finanças &amp; Pix</strong>
            <p>Pagar boletos, conferir saldo e transferir dinheiro em segundos pelo app do banco.</p>
        </div>
    </div>
    <div class="lesson-daily-card">
        <div class="lesson-daily-icon amber"><i class="fa-solid fa-cart-shopping"></i></div>
        <div>
            <strong>Compras Online</strong>
            <p>Pesquisar preços, pedir delivery e comprar em lojas virtuais sem sair de casa.</p>
        </div>
    </div>
    <div class="lesson-daily-card">
        <div class="lesson-daily-icon purple"><i class="fa-solid fa-table"></i></div>
        <div>
            <strong>Trabalho &amp; Estudo</strong>
            <p>Registrar vendas, montar currículos no Word e organizar estoques em planilhas.</p>
        </div>
    </div>
</div>

<div class="lesson-clip-slot" data-clip-slot="1-1-cotidiano" data-clip-label="Parte 1 — Informática no Cotidiano (WhatsApp, Pix, Compras e Trabalho)"></div>

<hr style="border-color: var(--border-color); margin: 28px 0;">

<h3>🖥️ Parte 2 – Antes dos Computadores Modernos</h3>
<p>O ser humano sempre buscou formas de facilitar cálculos e organizar informações. Muito antes de existirem telas, mouses e teclados, a "computação" já acontecia de forma <strong>mecânica</strong>:</p>

<div class="lesson-timeline-grid">
    <div class="lesson-timeline-card">
        <span class="lesson-timeline-year">~ 2400 a.C.</span>
        <div class="lesson-timeline-icon"><i class="fa-solid fa-calculator"></i></div>
        <h4>O Ábaco</h4>
        <p>Considerado o <strong>"avô" dos computadores</strong>, era um instrumento de madeira com fios e bolinhas, inventado na Ásia, usado para contagens e cálculos comerciais rápidos.</p>
    </div>
    <div class="lesson-timeline-card">
        <span class="lesson-timeline-year">1642</span>
        <div class="lesson-timeline-icon"><i class="fa-solid fa-gears"></i></div>
        <h4>Máquina de Pascal ("Pascalina")</h4>
        <p>Criada pelo matemático <strong>Blaise Pascal</strong>, foi uma das primeiras calculadoras mecânicas do mundo, capaz de realizar somas e subtrações usando engrenagens.</p>
    </div>
    <div class="lesson-timeline-card">
        <span class="lesson-timeline-year">1673</span>
        <div class="lesson-timeline-icon"><i class="fa-solid fa-sliders"></i></div>
        <h4>Máquina de Leibniz</h4>
        <p>Uma grande evolução da Pascalina: além de somar e subtrair, já conseguia realizar cálculos mais complexos, como <strong>multiplicações e divisões</strong>.</p>
    </div>
</div>

<div class="lesson-clip-slot" data-clip-slot="1-1-mecanicos" data-clip-label="Parte 2 — Antes dos Computadores (Ábaco, Pascalina e Leibniz)"></div>

<hr style="border-color: var(--border-color); margin: 28px 0;">

<h3>🧠 Parte 3 – As 5 Gerações dos Computadores</h3>
<p>A evolução da informática moderna é dividida em <strong>5 gerações</strong>. Cada geração foi marcada por uma grande invenção que deixou os computadores <strong>menores, mais rápidos e mais acessíveis</strong>:</p>

<div class="lesson-generations-list">
    <div class="lesson-gen-item">
        <div class="lesson-gen-badge">1ª Geração<small>1940 – 1956</small></div>
        <div class="lesson-gen-body">
            <strong>A Era das Válvulas</strong>
            <p>Os primeiros computadores eram gigantes. O famoso <strong>ENIAC</strong> ocupava uma sala inteira, pesava 30 toneladas e usava milhares de válvulas de vidro (parecidas com lâmpadas). Esquentavam muito, gastavam energia absurda e eram usados para cálculos militares e científicos.</p>
        </div>
    </div>
    <div class="lesson-gen-item">
        <div class="lesson-gen-badge">2ª Geração<small>1956 – 1963</small></div>
        <div class="lesson-gen-body">
            <strong>A Chegada dos Transistores</strong>
            <p>As válvulas gigantes foram substituídas pelos <strong>transistores</strong>. Os computadores diminuíram muito de tamanho, ficaram mais rápidos e começaram a entrar nas grandes empresas e bancos.</p>
        </div>
    </div>
    <div class="lesson-gen-item">
        <div class="lesson-gen-badge">3ª Geração<small>1964 – 1971</small></div>
        <div class="lesson-gen-body">
            <strong>Os Circuitos Integrados (Chips)</strong>
            <p>Nasceram os <strong>chips de silício</strong>, colocando milhares de transistores em uma peça do tamanho de uma unha. Foi nessa fase que surgiram monitores e teclados — e a computação ajudou a levar o homem à Lua (missão Apollo 11).</p>
        </div>
    </div>
    <div class="lesson-gen-item">
        <div class="lesson-gen-badge">4ª Geração<small>1971 – Presente</small></div>
        <div class="lesson-gen-body">
            <strong>Os Microprocessadores (Era do PC)</strong>
            <p>Os chips ficaram tão potentes e baratos que nasceram os <strong>Computadores Pessoais (PCs)</strong> e os notebooks. Pela primeira vez, o computador saiu das grandes corporações e entrou nas nossas casas e escritórios.</p>
        </div>
    </div>
    <div class="lesson-gen-item highlight">
        <div class="lesson-gen-badge">5ª Geração<small>Hoje e Futuro</small></div>
        <div class="lesson-gen-body">
            <strong>Inteligência Artificial e Conectividade</strong>
            <p>A geração atual é marcada por máquinas que aprendem e se conectam em tempo real: <strong>smartphones, computação em nuvem, assistentes de voz e Inteligência Artificial</strong> trabalhando a favor da nossa produtividade.</p>
        </div>
    </div>
</div>

<div class="lesson-clip-slot" data-clip-slot="1-1-geracoes" data-clip-label="Parte 3 — Evolução das 5 Gerações (ENIAC encolhendo até o Smartphone)"></div>

<div class="lesson-didyouknow-box">
    <div class="lesson-didyouknow-head">
        <span class="lesson-didyouknow-pill"><i class="fa-solid fa-bolt"></i> VOCÊ SABIA?</span>
        <h4>Comparação de Escala: 1946 vs. Hoje</h4>
    </div>
    <div class="lesson-scale-compare">
        <div class="lesson-scale-card old">
            <div class="lesson-scale-icon"><i class="fa-solid fa-server"></i></div>
            <strong>ENIAC (1946)</strong>
            <ul>
                <li>⚖️ Pesava cerca de <strong>30 toneladas</strong></li>
                <li>🏠 Ocupava <strong>uma sala inteira</strong> (~180 m²)</li>
                <li>⚡ Consumia energia equivalente a um pequeno bairro</li>
            </ul>
        </div>
        <div class="lesson-scale-vs">VS</div>
        <div class="lesson-scale-card modern">
            <div class="lesson-scale-icon"><i class="fa-solid fa-mobile-screen-button"></i></div>
            <strong>Smartphone Atual</strong>
            <ul>
                <li>🪶 Pesa <strong>menos de 200 gramas</strong></li>
                <li>✋ Cabe perfeitamente na <strong>palma da mão</strong></li>
                <li>🚀 É <strong>milhões de vezes mais rápido</strong> (e supera os PCs da Apollo 11!)</li>
            </ul>
        </div>
    </div>
</div>

<div class="lesson-clip-slot" data-clip-slot="1-1-ia" data-clip-label="Parte 3 — 5ª Geração (Inteligência Artificial e Aplicativos Modernos)"></div>

<hr style="border-color: var(--border-color); margin: 28px 0;">

<div style="background-color: var(--bg-hover); padding: 24px; border-radius: var(--border-radius); border: 1px solid var(--accent-color);">
    <h3 style="margin-top: 0;">💡 Para Refletir (Atividade Prática)</h3>
    <p style="margin-bottom: 0;">Imagine que você foi convidado a explicar para uma criança de 8 anos o que é um computador e como funciona o ciclo <strong>Entrada → Processamento → Saída</strong> usando apenas exemplos do dia a dia. Como você explicaria? Anote no seu caderno e depois responda ao <strong>Mini-Quiz de Fixação</strong> logo abaixo!</p>
</div>`
                },
                {
                    id: "1-2",
                    title: "Aula 2: Componentes Físicos (Hardware e Periféricos)",
                    duration: "Leitura & Prática (25 min)",
                    videoUrl: "https://www.youtube.com/embed/XVJTGhz4o-Y",
                    quiz: [
                        {
                            question: "O que define o Hardware de um computador?",
                            options: [
                                "Apenas os programas e aplicativos instalados no Windows",
                                "Toda a parte física do computador — tudo aquilo que você pode ver e tocar",
                                "Somente a conexão de internet e o Wi-Fi",
                                "Apenas os arquivos salvos na nuvem"
                            ],
                            correctAnswer: 1,
                            explanation: "Hardware é toda a parte física (teclado, monitor, cabos, placas e peças internas). Já os programas são chamados de Software."
                        },
                        {
                            question: "Qual é a diferença correta entre Gabinete e CPU?",
                            options: [
                                "São exatamente a mesma coisa, apenas nomes diferentes para a caixa do PC",
                                "O Gabinete é a memória RAM e a CPU é o cabo de energia",
                                "O Gabinete é a caixa externa que protege as peças; a CPU (Processador) é o 'cérebro' que fica lá dentro",
                                "A CPU fica fora do computador e o Gabinete é o monitor"
                            ],
                            correctAnswer: 2,
                            explanation: "A caixa metálica onde ficam as peças chama-se Gabinete. A CPU (Unidade Central de Processamento) é o processador instalado sobre a placa-mãe."
                        },
                        {
                            question: "Qual é a principal diferença entre Memória RAM e HD/SSD?",
                            options: [
                                "A RAM guarda os arquivos temporariamente enquanto o PC está ligado; o HD/SSD guarda tudo de forma permanente",
                                "A RAM é mais lenta que o HD e guarda fotos para sempre mesmo com o PC desligado",
                                "O SSD apaga todos os arquivos quando você desliga o computador",
                                "Não existe diferença: os dois têm exatamente a mesma função"
                            ],
                            correctAnswer: 0,
                            explanation: "A Memória RAM funciona como uma mesa de trabalho temporária (esvazia ao desligar), enquanto o HD e o SSD são o arquivo permanente onde ficam Windows, fotos e documentos."
                        }
                    ],
                    content: `<h2>📘 Apostila – Aula 2</h2>
<h3>Tema: Componentes de um Computador (Hardware e Periféricos)</h3>
<p>Na primeira aula, vimos o que é a informática e como ela evoluiu. Hoje, vamos <strong>"abrir o capô"</strong> e entender na prática do que um computador é feito.</p>

<hr style="border-color: var(--border-color); margin: 28px 0;">

<h3>🧩 Parte 1 – O que é Hardware?</h3>
<p>Na informática, dividimos tudo em duas grandes categorias: <strong>Hardware</strong> (parte física) e <strong>Software</strong> (programas). Hoje o nosso foco é o Hardware.</p>
<div class="lesson-daily-grid">
    <div class="lesson-daily-card">
        <div class="lesson-daily-icon blue"><i class="fa-solid fa-microchip"></i></div>
        <div>
            <strong>Hardware = Parte Física</strong>
            <p>É tudo aquilo que você pode <strong>ver e tocar</strong>: monitor, teclado, mouse, cabos e todas as placas dentro do computador.</p>
        </div>
    </div>
    <div class="lesson-daily-card">
        <div class="lesson-daily-icon purple"><i class="fa-solid fa-window-maximize"></i></div>
        <div>
            <strong>Software = Parte Lógica</strong>
            <p>São os programas, aplicativos e o próprio Windows que dão instruções para o Hardware trabalhar.</p>
        </div>
    </div>
</div>

<hr style="border-color: var(--border-color); margin: 28px 0;">

<h3>🖥️ Parte 2 – O Gabinete e seus "Órgãos Vitais"</h3>
<p>A maior confusão para quem está começando é chamar aquela "caixa" grande do computador de CPU. O nome correto da caixa é <strong>Gabinete</strong>. A <strong>CPU (Processador)</strong> é apenas uma das peças que ficam protegidas lá dentro.</p>

<div class="hw-xray-box" id="hw-xray-widget">
    <div class="lesson-visual-title"><i class="fa-solid fa-x-ray"></i> Raio-X Interativo do Gabinete</div>
    <p class="lesson-visual-lead">Clique em cada peça interna abaixo para descobrir sua função e a analogia com o <strong>corpo humano</strong>:</p>
    <div class="hw-xray-layout">
        <div class="hw-cabinet-diagram" role="tablist" aria-label="Componentes internos do gabinete">
            <div class="hw-cabinet-frame">
                <div class="hw-cabinet-topbar">
                    <span>GABINETE (VISÃO INTERNA)</span>
                    <span class="hw-led-dot"></span>
                </div>
                <div class="hw-cabinet-parts">
                    <button type="button" class="hw-part-node active" data-xray-part="placamae">
                        <span class="hw-part-icon"><i class="fa-solid fa-diagram-project"></i></span>
                        <span class="hw-part-label"><strong>Placa-mãe</strong><small>Esqueleto</small></span>
                    </button>
                    <button type="button" class="hw-part-node" data-xray-part="cpu">
                        <span class="hw-part-icon"><i class="fa-solid fa-microchip"></i></span>
                        <span class="hw-part-label"><strong>CPU (Processador)</strong><small>Cérebro</small></span>
                    </button>
                    <button type="button" class="hw-part-node" data-xray-part="ram">
                        <span class="hw-part-icon"><i class="fa-solid fa-memory"></i></span>
                        <span class="hw-part-label"><strong>Memória RAM</strong><small>Mesa de Trabalho</small></span>
                    </button>
                    <button type="button" class="hw-part-node" data-xray-part="storage">
                        <span class="hw-part-icon"><i class="fa-solid fa-hard-drive"></i></span>
                        <span class="hw-part-label"><strong>HD / SSD</strong><small>Arquivo</small></span>
                    </button>
                    <button type="button" class="hw-part-node" data-xray-part="fonte">
                        <span class="hw-part-icon"><i class="fa-solid fa-bolt"></i></span>
                        <span class="hw-part-label"><strong>Fonte de Energia</strong><small>Coração</small></span>
                    </button>
                </div>
            </div>
        </div>
        <div class="hw-xray-detail" id="hw-xray-detail">
            <div class="hw-xray-analogy-pill" id="hw-xray-analogy">🦴 Analogia: O Esqueleto e Sistema Nervoso</div>
            <h4 id="hw-xray-name">Placa-mãe (Motherboard)</h4>
            <p id="hw-xray-desc">É a maior placa do computador. O papel dela é sustentar e conectar todas as outras peças (processador, memória, SSD e cabos) para que elas conversem entre si em harmonia.</p>
            <div class="hw-xray-tip" id="hw-xray-tip">💡 <strong>Na prática:</strong> É nela também que ficam ligadas as portas USB, de vídeo e de rede atrás do computador.</div>
        </div>
    </div>
</div>

<div class="lesson-clip-slot" data-clip-slot="1-2-gabinete" data-clip-label="Parte 2 — Raio-X do Gabinete (Componentes Internos)"></div>

<div class="hw-storage-box">
    <div class="lesson-visual-title"><i class="fa-solid fa-scale-balanced"></i> Comparativo Visual: RAM vs. Armazenamento &amp; HD vs. SSD</div>
    <div class="lesson-daily-grid" style="margin-top: 12px; margin-bottom: 18px;">
        <div class="lesson-daily-card">
            <div class="lesson-daily-icon amber"><i class="fa-solid fa-memory"></i></div>
            <div>
                <strong>Memória RAM (Temporária)</strong>
                <p>É a <strong>mesa de trabalho</strong>: guarda apenas o que está aberto agora. Quanto maior a RAM, mais abas e programas abrem sem travar. <em>Ao desligar o PC, ela esvazia.</em></p>
            </div>
        </div>
        <div class="lesson-daily-card">
            <div class="lesson-daily-icon green"><i class="fa-solid fa-hard-drive"></i></div>
            <div>
                <strong>HD / SSD (Permanente)</strong>
                <p>É o <strong>arquivo / guarda-roupas</strong>: guarda o Windows, fotos, documentos e programas <em>mesmo com o computador desligado</em>.</p>
            </div>
        </div>
    </div>

    <div class="hw-sim-box" id="hw-boot-simulator">
        <div class="hw-sim-header">
            <div>
                <h4>🚀 Simulador: Inicialização do Windows (HD vs. SSD)</h4>
                <p>Veja na prática a diferença entre um <strong>HD mecânico antigo</strong> (~45 segundos) e um <strong>SSD moderno</strong> (~8 segundos):</p>
            </div>
            <div class="hw-sim-actions">
                <button type="button" class="btn btn-primary btn-sm" id="btn-sim-boot">
                    <i class="fa-solid fa-play"></i> Simular Inicialização do Windows
                </button>
                <button type="button" class="btn btn-secondary btn-sm" id="btn-sim-reset" style="display: none;">
                    <i class="fa-solid fa-rotate-left"></i> Reiniciar
                </button>
            </div>
        </div>

        <div class="hw-sim-tracks">
            <div class="hw-sim-track">
                <div class="hw-sim-track-top">
                    <span><i class="fa-solid fa-compact-disc" style="color: #f59e0b;"></i> <strong>HD Tradicional</strong> (disco mecânico)</span>
                    <span class="hw-sim-time" id="sim-hd-time">0s / 45s</span>
                </div>
                <div class="hw-sim-bar-bg">
                    <div class="hw-sim-bar-fill hd" id="sim-hd-bar" style="width: 0%;"></div>
                </div>
                <div class="hw-sim-status" id="sim-hd-status">Pronto para iniciar o teste...</div>
            </div>

            <div class="hw-sim-track">
                <div class="hw-sim-track-top">
                    <span><i class="fa-solid fa-bolt" style="color: #10b981;"></i> <strong>SSD Moderno</strong> (chip eletrônico)</span>
                    <span class="hw-sim-time" id="sim-ssd-time">0s / 8s</span>
                </div>
                <div class="hw-sim-bar-bg">
                    <div class="hw-sim-bar-fill ssd" id="sim-ssd-bar" style="width: 0%;"></div>
                </div>
                <div class="hw-sim-status" id="sim-ssd-status">Pronto para iniciar o teste...</div>
            </div>
        </div>
        <div class="hw-sim-result" id="sim-boot-result" style="display: none;"></div>
    </div>
</div>

<div class="lesson-clip-slot" data-clip-slot="1-2-hd-ssd" data-clip-label="Parte 2 — Comparativo HD vs. SSD na Prática"></div>

<hr style="border-color: var(--border-color); margin: 28px 0;">

<h3>⌨️ Parte 3 – Os Periféricos</h3>
<p>Os componentes do gabinete fazem o trabalho pesado, mas precisam se comunicar com você. Para isso usamos os <strong>Periféricos</strong> (equipamentos do lado de fora). Navegue pelas 3 categorias abaixo:</p>

<div class="hw-tabs-box" id="hw-periph-tabs">
    <div class="hw-tabs-nav" role="tablist">
        <button type="button" class="hw-tab-btn active" data-periph-tab="entrada">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><polyline points="10 17 15 12 10 7"/><line x1="15" y1="12" x2="3" y2="12"/></svg>
            <span>1. Entrada</span>
        </button>
        <button type="button" class="hw-tab-btn" data-periph-tab="saida">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
            <span>2. Saída</span>
        </button>
        <button type="button" class="hw-tab-btn" data-periph-tab="misto">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/></svg>
            <span>3. Entrada e Saída</span>
        </button>
    </div>

    <div class="hw-tab-panel active" data-periph-panel="entrada">
        <h4>1. Periféricos de Entrada (Enviam informações PARA o computador)</h4>
        <p>Tudo que você usa para dar comandos, digitar texto, clicar ou enviar áudio e imagem para dentro do PC:</p>
        <div class="hw-periph-items">
            <div class="hw-periph-chip"><i class="fa-solid fa-keyboard"></i> <strong>Teclado</strong> — digitar textos e atalhos</div>
            <div class="hw-periph-chip"><i class="fa-solid fa-computer-mouse"></i> <strong>Mouse</strong> — mover o cursor e clicar</div>
            <div class="hw-periph-chip"><i class="fa-solid fa-microphone"></i> <strong>Microfone</strong> — enviar sua voz</div>
            <div class="hw-periph-chip"><i class="fa-solid fa-camera"></i> <strong>Webcam</strong> — capturar vídeo e fotos</div>
        </div>
    </div>

    <div class="hw-tab-panel" data-periph-panel="saida">
        <h4>2. Periféricos de Saída (Mostram o resultado DO computador para você)</h4>
        <p>Equipamentos que exibem na tela, reproduzem em áudio ou imprimem no papel o resultado do processamento:</p>
        <div class="hw-periph-items">
            <div class="hw-periph-chip"><i class="fa-solid fa-desktop"></i> <strong>Monitor</strong> — exibe imagens e textos</div>
            <div class="hw-periph-chip"><i class="fa-solid fa-print"></i> <strong>Impressora</strong> — passa o digital para o papel</div>
            <div class="hw-periph-chip"><i class="fa-solid fa-volume-high"></i> <strong>Caixas de Som</strong> — reproduz músicas e alertas</div>
            <div class="hw-periph-chip"><i class="fa-solid fa-headphones"></i> <strong>Fone de Ouvido</strong> — áudio individual</div>
        </div>
    </div>

    <div class="hw-tab-panel" data-periph-panel="misto">
        <h4>3. Periféricos de Entrada e Saída (Fazem as duas vias)</h4>
        <p>Permitem tanto <strong>enviar dados para o computador</strong> quanto <strong>receber/salvar dados dele</strong>:</p>
        <div class="hw-periph-items">
            <div class="hw-periph-chip"><i class="fa-brands fa-usb"></i> <strong>Pen Drive</strong> — grava e lê arquivos</div>
            <div class="hw-periph-chip"><i class="fa-solid fa-hard-drive"></i> <strong>HD Externo</strong> — backup portátil de grande volume</div>
            <div class="hw-periph-chip"><i class="fa-solid fa-sd-card"></i> <strong>Cartão de Memória</strong> — fotos e arquivos móveis</div>
            <div class="hw-periph-chip"><i class="fa-solid fa-mobile-screen"></i> <strong>Tela Touchscreen</strong> — exibe imagem e recebe toque</div>
        </div>
    </div>
</div>

<div class="hw-challenge-box" id="hw-periph-challenge">
    <div class="hw-challenge-top">
        <div>
            <span class="hw-challenge-pill"><i class="fa-solid fa-gamepad"></i> MINI-DESAFIO PRÁTICO</span>
            <h4>Classifique o Periférico</h4>
        </div>
        <div class="hw-challenge-score" id="hw-ch-counter">Item 1 de 6 • Pontos: 0</div>
    </div>
    <div class="hw-challenge-stage" id="hw-ch-stage">
        <div class="hw-challenge-item-icon" id="hw-ch-icon"><i class="fa-solid fa-desktop"></i></div>
        <div class="hw-challenge-item-name" id="hw-ch-name">Monitor</div>
        <p class="hw-challenge-prompt">Este equipamento é de Entrada, Saída ou Entrada e Saída?</p>
        <div class="hw-challenge-btns" id="hw-ch-btns">
            <button type="button" class="hw-ch-btn" data-ch-answer="entrada"><i class="fa-solid fa-right-to-bracket"></i> Entrada</button>
            <button type="button" class="hw-ch-btn" data-ch-answer="saida"><i class="fa-solid fa-right-from-bracket"></i> Saída</button>
            <button type="button" class="hw-ch-btn" data-ch-answer="misto"><i class="fa-solid fa-arrows-left-right"></i> Entrada e Saída</button>
        </div>
        <div class="hw-challenge-feedback" id="hw-ch-feedback" style="display: none;"></div>
        <div style="margin-top: 14px;">
            <button type="button" class="btn btn-primary btn-sm" id="hw-ch-next" style="display: none;">Próximo Item <i class="fa-solid fa-arrow-right"></i></button>
            <button type="button" class="btn btn-secondary btn-sm" id="hw-ch-restart" style="display: none;"><i class="fa-solid fa-rotate-left"></i> Jogar Novamente</button>
        </div>
    </div>
</div>

<div class="lesson-clip-slot" data-clip-slot="1-2-perifericos" data-clip-label="Parte 3 — Periféricos de Entrada, Saída e Armazenamento"></div>

<hr style="border-color: var(--border-color); margin: 28px 0;">

<div class="hw-trouble-box">
    <div class="lesson-visual-title"><i class="fa-solid fa-screwdriver-wrench"></i> Guia Rápido Interativo: Resolução de Problemas Comuns</div>
    <p class="lesson-visual-lead">Clique no sintoma abaixo para abrir o passo a passo e vá marcando cada verificação feita:</p>

    <div class="hw-accordion">
        <div class="hw-acc-item open">
            <button type="button" class="hw-acc-trigger" data-acc-toggle>
                <span class="hw-acc-title"><i class="fa-solid fa-power-off" style="color: #f87171;"></i> O computador não liga de jeito nenhum</span>
                <span class="hw-acc-meta"><span class="hw-acc-progress">0/3</span> <i class="fa-solid fa-chevron-down hw-acc-chevron"></i></span>
            </button>
            <div class="hw-acc-body">
                <label class="hw-check-item"><input type="checkbox"> <span>Verifique se o cabo de energia está bem firme na tomada da parede e atrás do gabinete.</span></label>
                <label class="hw-check-item"><input type="checkbox"> <span>Confira se o filtro de linha (régua) está ligado e com a luz indicadora acesa.</span></label>
                <label class="hw-check-item"><input type="checkbox"> <span>Olhe atrás da fonte do gabinete se a chave liga/desliga (<code>I / O</code>) está na posição <strong>I (Ligado)</strong>.</span></label>
            </div>
        </div>

        <div class="hw-acc-item">
            <button type="button" class="hw-acc-trigger" data-acc-toggle>
                <span class="hw-acc-title"><i class="fa-solid fa-computer-mouse" style="color: #fbbf24;"></i> O teclado ou o mouse não responde</span>
                <span class="hw-acc-meta"><span class="hw-acc-progress">0/3</span> <i class="fa-solid fa-chevron-down hw-acc-chevron"></i></span>
            </button>
            <div class="hw-acc-body">
                <label class="hw-check-item"><input type="checkbox"> <span>Siga o cabo até o gabinete e confirme se o conector USB está totalmente encaixado.</span></label>
                <label class="hw-check-item"><input type="checkbox"> <span>Desconecte e teste em <strong>outra porta USB</strong> (de preferência na parte traseira do gabinete).</span></label>
                <label class="hw-check-item"><input type="checkbox"> <span>Se for sem fio, confira se o botão embaixo do mouse está ligado e se as pilhas têm carga.</span></label>
            </div>
        </div>

        <div class="hw-acc-item">
            <button type="button" class="hw-acc-trigger" data-acc-toggle>
                <span class="hw-acc-title"><i class="fa-solid fa-display" style="color: #60a5fa;"></i> O PC liga e faz barulho, mas o monitor não dá imagem</span>
                <span class="hw-acc-meta"><span class="hw-acc-progress">0/3</span> <i class="fa-solid fa-chevron-down hw-acc-chevron"></i></span>
            </button>
            <div class="hw-acc-body">
                <label class="hw-check-item"><input type="checkbox"> <span>Confirme se o monitor está ligado na tomada e se a luzinha de energia dele está acesa.</span></label>
                <label class="hw-check-item"><input type="checkbox"> <span>Verifique o cabo de vídeo (HDMI, VGA azul ou DisplayPort) bem encaixado no monitor e no gabinete.</span></label>
                <label class="hw-check-item"><input type="checkbox"> <span>Aperte o botão <strong>Input / Source</strong> do monitor para checar se está na entrada correta (ex.: HDMI 1).</span></label>
            </div>
        </div>
    </div>
</div>`
                },
                {
                    id: "1-3",
                    title: "Aula 3: O Passo a Passo Físico (Ligar, Desligar, Conexões e Energia)",
                    duration: "Leitura & Prática (25 min)",
                    videoUrl: "https://www.youtube.com/embed/z4MeP18LUnI",
                    quiz: [
                        {
                            question: "Qual é a forma correta e segura de desligar o computador no dia a dia?",
                            options: [
                                "Puxar o cabo de energia diretamente da tomada para economizar tempo",
                                "Desligar o botão do filtro de linha (régua) com o Windows aberto",
                                "Salvar os arquivos, abrir o Menu Iniciar, clicar no ícone de energia e escolher Desligar",
                                "Apertar o botão Reset atrás ou na frente do gabinete"
                            ],
                            correctAnswer: 2,
                            explanation: "Desligar pelo Menu Iniciar permite que o Windows feche programas e salve dados internos com segurança, evitando corromper o sistema."
                        },
                        {
                            question: "No painel de áudio (conectores P2) e rede atrás do gabinete, qual associação de cor e função está CORRETA?",
                            options: [
                                "P2 Verde = Fone de ouvido / Caixas de som • P2 Rosa = Microfone • RJ45 = Cabo de Internet",
                                "P2 Verde = Cabo de Internet • P2 Rosa = Monitor • RJ45 = Fone de ouvido",
                                "P2 Rosa = Energia elétrica • P2 Verde = Impressora • RJ45 = Mouse",
                                "Todos os cabos têm o mesmo formato e podem ser encaixados em qualquer porta"
                            ],
                            correctAnswer: 0,
                            explanation: "No padrão universal de cores P2, o verde é saída de som (fones/caixas), o rosa é entrada de microfone e a porta RJ45 recebe o cabo de rede (internet)."
                        },
                        {
                            question: "Sobre proteção elétrica (Filtro de Linha, Estabilizador e Nobreak de 600 VA), qual afirmação é VERDADEIRA?",
                            options: [
                                "Todo PC moderno precisa obrigatoriamente de um estabilizador antigo para não queimar",
                                "Podemos ligar qualquer impressora a laser em um nobreak de 600 VA sem nenhum problema",
                                "O filtro de linha protege contra picos de energia e nunca se deve ligar impressora a laser em nobreak de 600 VA",
                                "Nobreak serve apenas para aumentar a velocidade da internet Wi-Fi"
                            ],
                            correctAnswer: 2,
                            explanation: "Fontes ATX modernas dispensam estabilizadores antigos; já um nobreak de 600 VA suporta PC + monitor, mas o pico de energia de uma impressora a laser causa sobrecarga e pode queimar o nobreak."
                        }
                    ],
                    content: `<h2>📘 Apostila – Aula 3</h2>
<h3>Tema: Ligar, Desligar e Conectar – Primeiros Passos com o Computador</h3>
<p>Chegou o momento de colocar a mão na massa! Antes de começarmos a mexer nos programas, precisamos entender como o computador se comunica com a energia elétrica e com os seus periféricos. <strong>Ligar e desligar do jeito certo</strong> é o primeiro passo para evitar falhas e proteger seus arquivos.</p>

<hr style="border-color: var(--border-color); margin: 28px 0;">

<h3>🔋 Partes 1 e 2 – Ligar e Desligar com Segurança</h3>
<p>Alterne entre as duas abas abaixo para dominar a rotina correta ao começar e ao encerrar o uso do computador:</p>

<div class="hw-tabs-box" id="p3-power-tabs">
    <div class="p3-power-nav" role="tablist">
        <button type="button" class="hw-tab-btn active" data-p3-tab="ligar">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18.36 6.64a9 9 0 1 1-12.73 0"/><line x1="12" y1="2" x2="12" y2="12"/></svg>
            <span>Ligar com Segurança</span>
        </button>
        <button type="button" class="hw-tab-btn" data-p3-tab="desligar">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>
            <span>Desligar com Segurança</span>
        </button>
    </div>

    <div class="hw-tab-panel active" data-p3-panel="ligar">
        <div class="p3-steps-list">
            <div class="p3-step-card">
                <div class="p3-step-num">1</div>
                <div class="p3-step-body">
                    <strong>Confira a Energia</strong>
                    <p>Antes de apertar qualquer botão, verifique se o cabo de energia está bem conectado à tomada, ao filtro de linha (régua) ou ao nobreak, e se esses equipamentos estão ligados.</p>
                </div>
            </div>
            <div class="p3-step-card">
                <div class="p3-step-num">2</div>
                <div class="p3-step-body">
                    <strong>Aperte o Botão Power (⏻)</strong>
                    <p>Localize no gabinete (ou no notebook) o botão principal com o símbolo universal de Liga/Desliga e dê apenas <strong>um clique suave</strong>.</p>
                </div>
            </div>
            <div class="p3-step-card">
                <div class="p3-step-num">3</div>
                <div class="p3-step-body">
                    <strong>Tenha Paciência na Inicialização</strong>
                    <p>Aguarde o Sistema Operacional (Windows ou Linux) carregar completamente a Área de Trabalho e os ícones antes de sair clicando nos programas.</p>
                </div>
            </div>
        </div>
    </div>

    <div class="hw-tab-panel" data-p3-panel="desligar">
        <div class="p3-alert-danger">
            <i class="fa-solid fa-triangle-exclamation"></i>
            <div>
                <strong>NUNCA puxe o computador da tomada!</strong>
                <p>Cortar a energia de uma vez (ou desligar direto na régua) pode corromper o Windows, danificar o HD/SSD e fazer você perder documentos não salvos.</p>
            </div>
        </div>

        <div class="p3-steps-list">
            <div class="p3-step-card">
                <div class="p3-step-num">1</div>
                <div class="p3-step-body">
                    <strong>Salve e Feche seus Programas</strong>
                    <p>Salve seus textos, planilhas e trabalhos abertos antes de encerrar o computador.</p>
                </div>
            </div>
            <div class="p3-step-card">
                <div class="p3-step-num">2</div>
                <div class="p3-step-body">
                    <strong>Desligue pelo Menu Iniciar (O Jeito Certo)</strong>
                    <p>Clique no <strong>Menu Iniciar</strong> → clique no ícone de <strong>Energia (⏻)</strong> → selecione <strong>Desligar</strong>. Aguarde a tela e as luzes do gabinete apagarem sozinhas.</p>
                </div>
            </div>
        </div>

        <div class="p3-alert-warning">
            <i class="fa-solid fa-bolt"></i>
            <div>
                <strong>Exceção (Travamento Total):</strong>
                <p>Só segure o botão físico <strong>Power</strong> apertado por 5 segundos se o computador travar completamente e nem o mouse nem o teclado responderem de jeito nenhum.</p>
            </div>
        </div>
    </div>
</div>

<div class="lesson-clip-slot" data-clip-slot="1-3-ligar-desligar" data-clip-label="Partes 1 e 2 — Ligar e Desligar com Segurança"></div>

<hr style="border-color: var(--border-color); margin: 28px 0;">

<h3>🔌 Parte 3 – Painel de Botões e Conexões Físicas</h3>
<p>Atrás do gabinete e nas laterais do notebook existem várias portas. <strong>Cada cabo tem um formato único e só entra no lugar certo — nunca force!</strong> Clique em cada conector abaixo para inspecionar:</p>

<div class="p3-ports-box" id="p3-ports-widget">
    <div class="p3-ports-grid" role="tablist" aria-label="Conexões físicas do computador">
        <button type="button" class="p3-port-btn active" data-p3-port="power">
            <span class="p3-port-icon blue"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M18.36 6.64a9 9 0 1 1-12.73 0"/><line x1="12" y1="2" x2="12" y2="12"/></svg></span>
            <strong>Power</strong>
        </button>
        <button type="button" class="p3-port-btn" data-p3-port="reset">
            <span class="p3-port-icon amber"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg></span>
            <strong>Reset</strong>
        </button>
        <button type="button" class="p3-port-btn" data-p3-port="usb">
            <span class="p3-port-icon indigo"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="7" width="18" height="10" rx="2"/><line x1="7" y1="11" x2="17" y2="11"/></svg></span>
            <strong>USB</strong>
        </button>
        <button type="button" class="p3-port-btn" data-p3-port="video">
            <span class="p3-port-icon cyan"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><polygon points="4 8 20 8 18 16 6 16 4 8"/><line x1="8" y1="12" x2="16" y2="12"/></svg></span>
            <strong>HDMI / VGA</strong>
        </button>
        <button type="button" class="p3-port-btn" data-p3-port="rj45">
            <span class="p3-port-icon purple"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="4" width="16" height="14" rx="2"/><path d="M8 18v2h8v-2"/><line x1="8" y1="8" x2="8" y2="11"/><line x1="12" y1="8" x2="12" y2="11"/><line x1="16" y1="8" x2="16" y2="11"/></svg></span>
            <strong>Rede RJ45</strong>
        </button>
        <button type="button" class="p3-port-btn" data-p3-port="p2verde">
            <span class="p3-port-icon p2-green"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3" fill="currentColor"/></svg></span>
            <strong>P2 Verde</strong>
        </button>
        <button type="button" class="p3-port-btn" data-p3-port="p2rosa">
            <span class="p3-port-icon p2-pink"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3" fill="currentColor"/></svg></span>
            <strong>P2 Rosa</strong>
        </button>
        <button type="button" class="p3-port-btn" data-p3-port="energia">
            <span class="p3-port-icon red"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg></span>
            <strong>Energia</strong>
        </button>
    </div>

    <div class="p3-port-detail" id="p3-port-detail">
        <div class="p3-port-badge" id="p3-port-badge">🔵 Botão Frontal / Lateral</div>
        <h4 id="p3-port-name">Botão Power (Liga / Desliga)</h4>
        <p id="p3-port-desc">É o botão principal usado para ligar o computador ou notebook. Evite usá-lo para desligar no dia a dia — use apenas em caso de travamento total.</p>
        <div class="hw-xray-tip" id="p3-port-cable">🔌 <strong>O que encaixa aqui:</strong> Nenhum cabo — é um botão físico com o símbolo <code>⏻</code>.</div>
    </div>
</div>

<div class="lesson-clip-slot" data-clip-slot="1-3-conexoes" data-clip-label="Parte 3 — Painel de Conexões (USB, HDMI, RJ45 e P2)"></div>

<hr style="border-color: var(--border-color); margin: 28px 0;">

<h3>⚡ Parte 4 – Proteção Elétrica: Filtro de Linha, Estabilizador e Nobreak</h3>
<p>A energia elétrica da rua pode oscilar e queimar peças caras. Compare as 3 opções antes de ligar seu computador na tomada:</p>

<div class="p3-energy-grid">
    <div class="p3-energy-card recommended">
        <span class="p3-energy-pill ok"><i class="fa-solid fa-circle-check"></i> Recomendado</span>
        <div class="p3-energy-icon ok"><i class="fa-solid fa-plug-circle-check"></i></div>
        <h4>Filtro de Linha (Régua)</h4>
        <p>A opção mais <strong>barata e eficiente</strong> para o dia a dia. Protege contra surtos e picos de energia (se vier uma descarga forte, o fusível/disjuntor desarma e salva seu PC) e permite ligar vários aparelhos.</p>
    </div>

    <div class="p3-energy-card avoid">
        <span class="p3-energy-pill bad"><i class="fa-solid fa-ban"></i> Evite usar</span>
        <div class="p3-energy-icon bad"><i class="fa-solid fa-triangle-exclamation"></i></div>
        <h4>Estabilizador ("O Mito")</h4>
        <p><strong>Não é mais recomendado!</strong> As fontes modernas (Fontes ATX) já corrigem variações de energia automaticamente muito mais rápido. Um estabilizador antigo pode até <strong>forçar e estragar</strong> a fonte do PC.</p>
    </div>

    <div class="p3-energy-card max">
        <span class="p3-energy-pill pro"><i class="fa-solid fa-shield-halved"></i> Proteção Máxima</span>
        <div class="p3-energy-icon pro"><i class="fa-solid fa-car-battery"></i></div>
        <h4>Nobreak (UPS)</h4>
        <p>Funciona como uma <strong>bateria externa inteligente</strong>. Quando acaba a luz, ele apita e mantém o computador ligado por alguns minutos para você salvar tudo e desligar sem perder nada.</p>
    </div>
</div>

<div class="p3-nobreak-sim" id="p3-nobreak-sim">
    <div class="p3-nobreak-head">
        <div>
            <span class="hw-challenge-pill" style="background: rgba(245, 158, 11, 0.16); color: #fde68a;"><i class="fa-solid fa-bolt"></i> MINI-SIMULADOR DE CARGA</span>
            <h4>Teste o Alerta do Nobreak (600 VA)</h4>
            <p>Um nobreak residencial comum (600 VA) tem limite de potência. Clique nos botões abaixo para testar o que acontece:</p>
        </div>
    </div>
    <div class="p3-nobreak-btns">
        <button type="button" class="p3-nb-btn safe" data-nb-test="pc">
            <i class="fa-solid fa-desktop"></i> Ligar PC + Monitor
        </button>
        <button type="button" class="p3-nb-btn danger" data-nb-test="laser">
            <i class="fa-solid fa-print"></i> Ligar Impressora a Laser
        </button>
    </div>
    <div class="p3-nobreak-screen" id="p3-nb-screen">
        <div class="p3-nb-status-row">
            <span class="p3-nb-led" id="p3-nb-led"></span>
            <strong id="p3-nb-title">Nobreak 600 VA em espera — escolha um teste acima</strong>
        </div>
        <div class="hw-sim-bar-bg" style="margin: 10px 0;">
            <div class="hw-sim-bar-fill ssd" id="p3-nb-bar" style="width: 15%;"></div>
        </div>
        <p class="p3-nb-desc" id="p3-nb-desc">Clique em um dos equipamentos acima para simular o consumo elétrico real na saída do nobreak.</p>
    </div>
</div>

<div class="lesson-clip-slot" data-clip-slot="1-3-energia" data-clip-label="Parte 4 — Filtro de Linha, Estabilizador e Nobreak"></div>

<hr style="border-color: var(--border-color); margin: 28px 0;">

<div class="hw-trouble-box">
    <div class="lesson-visual-title"><i class="fa-solid fa-screwdriver-wrench"></i> Guia Rápido de Solução de Problemas (Troubleshooting)</div>
    <p class="lesson-visual-lead">Clique no problema para revelar o passo a passo e marque cada item verificado:</p>

    <div class="hw-accordion">
        <div class="hw-acc-item open">
            <button type="button" class="hw-acc-trigger" data-acc-toggle>
                <span class="hw-acc-title"><i class="fa-solid fa-power-off" style="color: #f87171;"></i> O computador não liga de jeito nenhum</span>
                <span class="hw-acc-meta"><span class="hw-acc-progress">0/3</span> <i class="fa-solid fa-chevron-down hw-acc-chevron"></i></span>
            </button>
            <div class="hw-acc-body">
                <label class="hw-check-item"><input type="checkbox"> <span>Verifique se a régua ou filtro de linha está ligado na tomada e com o botão aceso.</span></label>
                <label class="hw-check-item"><input type="checkbox"> <span>Confira se o cabo de força está bem encaixado na traseira do gabinete.</span></label>
                <label class="hw-check-item"><input type="checkbox"> <span>Teste outro aparelho (como um carregador de celular) na mesma tomada para confirmar se há energia.</span></label>
            </div>
        </div>

        <div class="hw-acc-item">
            <button type="button" class="hw-acc-trigger" data-acc-toggle>
                <span class="hw-acc-title"><i class="fa-solid fa-cloud-bolt" style="color: #fbbf24;"></i> O computador reinicia sozinho em dias de chuva</span>
                <span class="hw-acc-meta"><span class="hw-acc-progress">0/3</span> <i class="fa-solid fa-chevron-down hw-acc-chevron"></i></span>
            </button>
            <div class="hw-acc-body">
                <label class="hw-check-item"><input type="checkbox"> <span>Verifique se o PC está ligado direto na tomada sem filtro de linha de qualidade (picos causam reinício).</span></label>
                <label class="hw-check-item"><input type="checkbox"> <span>Se houver um estabilizador antigo ligado, remova-o e substitua por um bom filtro de linha ou nobreak.</span></label>
                <label class="hw-check-item"><input type="checkbox"> <span>Em tempestades fortes com raios, salve seus arquivos, desligue pelo Menu Iniciar e tire o cabo da tomada.</span></label>
            </div>
        </div>

        <div class="hw-acc-item">
            <button type="button" class="hw-acc-trigger" data-acc-toggle>
                <span class="hw-acc-title"><i class="fa-solid fa-bell" style="color: #f87171;"></i> O nobreak apita e desliga quando mando imprimir</span>
                <span class="hw-acc-meta"><span class="hw-acc-progress">0/3</span> <i class="fa-solid fa-chevron-down hw-acc-chevron"></i></span>
            </button>
            <div class="hw-acc-body">
                <label class="hw-check-item"><input type="checkbox"> <span>Identifique o motivo: <strong>Sobrecarga!</strong> Impressoras a laser/multifuncionais puxam pico alto ao aquecer o papel.</span></label>
                <label class="hw-check-item"><input type="checkbox"> <span>Desconecte imediatamente o cabo de energia da impressora da saída do nobreak.</span></label>
                <label class="hw-check-item"><input type="checkbox"> <span>Ligue a impressora em um <strong>filtro de linha separado</strong>, deixando o nobreak exclusivo para o PC e monitor.</span></label>
            </div>
        </div>
    </div>
</div>

<div style="background-color: var(--bg-main); padding: 24px; border-radius: var(--border-radius); border: 1px dashed var(--border-color); margin-top: 22px;">
    <h3 style="margin-top: 0;">🧠 Atividade Final da Aula (Reflexão no Caderno)</h3>
    <ol style="margin-bottom: 0;">
        <li><strong>Tabela de Proteção:</strong> No seu caderno, faça uma tabela simples comparando: Filtro de Linha, Estabilizador e Nobreak, destacando a função de cada um.</li>
        <li><strong>Escolha Prática:</strong> Qual desses equipamentos você usaria na sua casa ou no seu local de trabalho? Por quê?</li>
        <li><strong>Relato Rápido:</strong> Escreva em 5 linhas um problema que você já viu, viveu ou ouviu falar envolvendo energia elétrica e aparelhos eletrônicos — e depois responda ao <strong>Mini-Quiz de Fixação</strong> abaixo!</li>
    </ol>
</div>`
                },
                {
                    id: "1-4",
                    title: "Aula 4: O que é Sistema Operacional e a Evolução do Windows",
                    duration: "Leitura & Prática (25 min)",
                    videoUrl: "https://www.youtube.com/embed/pDsQwqYrtos",
                    quiz: [
                        {
                            question: "Qual é o papel principal do Sistema Operacional (SO) em um computador ou celular?",
                            options: [
                                "Substituir o cabo de energia elétrica quando falta luz",
                                "Atuar como 'gerente' e 'tradutor', fazendo a ponte entre os cliques do usuário e as peças físicas (Hardware)",
                                "Servir apenas para editar textos e planilhas no escritório",
                                "Aumentar fisicamente o tamanho do monitor"
                            ],
                            correctAnswer: 1,
                            explanation: "O Sistema Operacional traduz os cliques e comandos do usuário em instruções elétricas que o processador e a memória executam."
                        },
                        {
                            question: "Qual comparação entre Windows, Linux e macOS está CORRETA?",
                            options: [
                                "Linux é pago e exclusivo da Apple; macOS é gratuito de código aberto",
                                "Windows é o mais popular no mercado corporativo (pago/licenciado); Linux é gratuito e de código aberto; macOS é exclusivo dos computadores Apple",
                                "Todos os programas feitos para Windows rodam exatamente iguais no macOS sem nenhuma diferença",
                                "Android e iOS são sistemas exclusivos de computadores de mesa antigos"
                            ],
                            correctAnswer: 1,
                            explanation: "Windows domina o mercado de trabalho, Linux é livre/gratuito (excelente também para PCs antigos e servidores) e macOS é exclusivo dos Macs da Apple."
                        },
                        {
                            question: "Na evolução histórica do Windows, qual marco está associado CORRETAMENTE à sua versão?",
                            options: [
                                "Windows 95 trouxe o famoso Botão Iniciar; Windows 11 é o padrão atual com Menu Iniciar centralizado",
                                "Windows 11 foi lançado em 1995 e não tem integração com a internet",
                                "Windows XP foi considerado inutilizável e ninguém nunca usou",
                                "Windows Vista era famoso por ser mais leve que o Linux em PCs antigos"
                            ],
                            correctAnswer: 0,
                            explanation: "O Windows 95 revolucionou ao criar o Botão Iniciar, e o Windows 11 (2021) é o padrão atual focado em produtividade e nuvem."
                        }
                    ],
                    content: `<h2>📘 Apostila – Aula 4</h2>
<h3>Tema: Sistemas Operacionais e a Evolução do Windows</h3>
<p>Nas aulas passadas, entendemos como o computador funciona fisicamente (o Hardware). Mas, se você ligar as peças sem nenhum programa dentro, a máquina não fará nada. Para que o computador ganhe "vida", precisamos do software principal: o <strong>Sistema Operacional (SO)</strong>.</p>

<hr style="border-color: var(--border-color); margin: 28px 0;">

<h3>🧩 Parte 1 – O que é um Sistema Operacional (SO)?</h3>
<p>O Sistema Operacional é o programa mais importante de qualquer dispositivo. Ele é o grande <strong>"gerente" e "tradutor"</strong> da máquina: traduz seus cliques em ordens para o hardware.</p>

<div class="lesson-visual-box">
    <div class="lesson-visual-title"><i class="fa-solid fa-bridge"></i> A Ponte do Sistema Operacional</div>
    <p class="lesson-visual-lead">Veja como o seu comando viaja do clique até a execução real dentro da máquina:</p>
    <div class="p4-bridge-grid">
        <div class="p4-bridge-node">
            <div class="p4-bridge-icon user"><i class="fa-solid fa-hand-pointer"></i></div>
            <strong>1. Usuário</strong>
            <span>Você clica no mouse, toca na tela ou abre uma pasta.</span>
        </div>
        <div class="p4-bridge-flow" aria-hidden="true">
            <span class="p4-flow-dot"></span>
            <i class="fa-solid fa-arrow-right"></i>
        </div>
        <div class="p4-bridge-node center">
            <span class="p4-bridge-tag">TRADUTOR / GERENTE</span>
            <div class="p4-bridge-icon os"><i class="fa-solid fa-gears"></i></div>
            <strong>2. Sistema Operacional</strong>
            <span>Interpreta seu clique e traduz em instruções para a máquina.</span>
        </div>
        <div class="p4-bridge-flow" aria-hidden="true">
            <span class="p4-flow-dot"></span>
            <i class="fa-solid fa-arrow-right"></i>
        </div>
        <div class="p4-bridge-node">
            <div class="p4-bridge-icon hw"><i class="fa-solid fa-microchip"></i></div>
            <strong>3. Hardware</strong>
            <span>Processador e Memória RAM executam a tarefa e mostram o resultado.</span>
        </div>
    </div>
</div>

<p><strong>📌 Os 4 principais tipos de Sistemas Operacionais usados atualmente:</strong></p>
<div class="p4-os-grid">
    <div class="p4-os-card win">
        <div class="p4-os-top">
            <span class="p4-os-svg win"><svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><path d="M3 5.5L10.5 4.4V11.5H3V5.5ZM11.5 4.25L21 3V11.5H11.5V4.25ZM3 12.5H10.5V19.6L3 18.5V12.5ZM11.5 12.5H21V21L11.5 19.75V12.5Z"/></svg></span>
            <span class="p4-os-badge win">Mais Popular</span>
        </div>
        <h4>Windows (Microsoft)</h4>
        <p>O padrão do mercado de trabalho e dos computadores pessoais. É um sistema comercial (requer licença paga) e possui a maior compatibilidade de programas e jogos.</p>
    </div>

    <div class="p4-os-card linux">
        <div class="p4-os-top">
            <span class="p4-os-svg linux"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg></span>
            <span class="p4-os-badge linux">Gratuito / Código Aberto</span>
        </div>
        <h4>Linux</h4>
        <p>Totalmente livre, gratuito e muito seguro. Muito usado por profissionais de TI, servidores de internet e excelente para dar <strong>"vida nova" a PCs antigos</strong>.</p>
    </div>

    <div class="p4-os-card mac">
        <div class="p4-os-top">
            <span class="p4-os-svg mac"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg></span>
            <span class="p4-os-badge mac">Exclusivo Apple</span>
        </div>
        <h4>macOS (Apple)</h4>
        <p>Sistema exclusivo dos computadores Mac (iMac e MacBook). Muito conhecido pelo design refinado, alta estabilidade e uso em criação/edição.</p>
    </div>

    <div class="p4-os-card mobile">
        <div class="p4-os-top">
            <span class="p4-os-svg mobile"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="2" width="14" height="20" rx="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg></span>
            <span class="p4-os-badge mobile">Smartphones</span>
        </div>
        <h4>Mobile (Android &amp; iOS)</h4>
        <p>Nossos celulares também são computadores! O <strong>Android</strong> (Google) equipa a maioria dos aparelhos, enquanto o <strong>iOS</strong> é exclusivo de iPhones e iPads.</p>
    </div>
</div>

<div class="lesson-clip-slot" data-clip-slot="1-4-so-ponte" data-clip-label="Parte 1 — O que é um Sistema Operacional (Windows, Linux, macOS e Mobile)"></div>

<hr style="border-color: var(--border-color); margin: 28px 0;">

<h3>🖥️ Parte 2 – Linha do Tempo Interativa: A Evolução do Windows</h3>
<p>Como o Windows é o sistema mais cobrado no mercado de trabalho, clique em cada versão abaixo para explorar a evolução histórica do sistema:</p>

<div class="p4-timeline-box" id="p4-win-timeline">
    <div class="p4-win-nav" role="tablist" aria-label="Versões históricas do Windows">
        <button type="button" class="p4-win-btn active" data-win-ver="95"><strong>95</strong><small>1995</small></button>
        <button type="button" class="p4-win-btn" data-win-ver="98"><strong>98</strong><small>1998</small></button>
        <button type="button" class="p4-win-btn" data-win-ver="xp"><strong>XP</strong><small>2001</small></button>
        <button type="button" class="p4-win-btn" data-win-ver="vista"><strong>Vista</strong><small>2007</small></button>
        <button type="button" class="p4-win-btn" data-win-ver="7"><strong>7</strong><small>2009</small></button>
        <button type="button" class="p4-win-btn" data-win-ver="8"><strong>8 / 8.1</strong><small>2012</small></button>
        <button type="button" class="p4-win-btn" data-win-ver="10"><strong>10</strong><small>2015</small></button>
        <button type="button" class="p4-win-btn" data-win-ver="11"><strong>11</strong><small>2021</small></button>
    </div>

    <div class="p4-win-stage" id="p4-win-stage">
        <div class="p4-win-stage-top">
            <span class="p4-win-year-pill" id="p4-win-year">Ano: 1995</span>
            <span class="p4-win-tag-pill" id="p4-win-tag">🚀 Trouxe o Botão Iniciar</span>
        </div>
        <h4 id="p4-win-title">Windows 95</h4>
        <p id="p4-win-desc">Uma verdadeira revolução na história da informática! Foi a primeira versão a trazer o famoso <strong>Botão Iniciar</strong> e a Barra de Tarefas, moldando como usamos computadores até hoje.</p>
    </div>
</div>

<div class="lesson-clip-slot" data-clip-slot="1-4-evolucao-windows" data-clip-label="Parte 2 — Evolução Visual do Windows (95 até Windows 11)"></div>

<div class="hw-challenge-box" id="p4-so-challenge">
    <div class="hw-challenge-top">
        <div>
            <span class="hw-challenge-pill"><i class="fa-solid fa-compass"></i> MINI-DESAFIO PRÁTICO</span>
            <h4>Qual Sistema Operacional Escolher?</h4>
        </div>
        <div class="hw-challenge-score" id="p4-ch-counter">Cenário 1 de 3 • Pontos: 0</div>
    </div>
    <div class="hw-challenge-stage">
        <div class="hw-challenge-item-icon" id="p4-ch-icon"><i class="fa-solid fa-recycle"></i></div>
        <div class="hw-challenge-item-name" id="p4-ch-scenario">Reviver um PC antigo que está lento</div>
        <p class="hw-challenge-prompt">Qual é a melhor escolha de Sistema Operacional para este caso?</p>
        <div class="hw-challenge-btns">
            <button type="button" class="hw-ch-btn" data-so-answer="windows"><i class="fa-brands fa-windows"></i> Windows</button>
            <button type="button" class="hw-ch-btn" data-so-answer="linux"><i class="fa-brands fa-linux"></i> Linux</button>
            <button type="button" class="hw-ch-btn" data-so-answer="macos"><i class="fa-brands fa-apple"></i> macOS</button>
        </div>
        <div class="hw-challenge-feedback" id="p4-ch-feedback" style="display: none;"></div>
        <div style="margin-top: 14px;">
            <button type="button" class="btn btn-primary btn-sm" id="p4-ch-next" style="display: none;">Próximo Cenário <i class="fa-solid fa-arrow-right"></i></button>
            <button type="button" class="btn btn-secondary btn-sm" id="p4-ch-restart" style="display: none;"><i class="fa-solid fa-rotate-left"></i> Refazer Desafio</button>
        </div>
    </div>
</div>

<div class="lesson-clip-slot" data-clip-slot="1-4-escolha-so" data-clip-label="Parte 2 — Qual SO escolher na prática"></div>

<hr style="border-color: var(--border-color); margin: 28px 0;">

<div class="hw-trouble-box">
    <div class="lesson-visual-title"><i class="fa-solid fa-screwdriver-wrench"></i> Guia Rápido: Resolução de Problemas no Sistema (Troubleshooting)</div>
    <p class="lesson-visual-lead">Clique no problema para abrir a solução e marque cada passo conferido:</p>

    <div class="hw-accordion">
        <div class="hw-acc-item open">
            <button type="button" class="hw-acc-trigger" data-acc-toggle>
                <span class="hw-acc-title"><i class="fa-solid fa-clock-rotate-left" style="color: #60a5fa;"></i> O computador é antigo e o Windows 11 não quer instalar</span>
                <span class="hw-acc-meta"><span class="hw-acc-progress">0/2</span> <i class="fa-solid fa-chevron-down hw-acc-chevron"></i></span>
            </button>
            <div class="hw-acc-body">
                <label class="hw-check-item"><input type="checkbox"> <span>Entenda o motivo: o Windows 11 exige peças e chips de segurança (TPM 2.0) mais modernos.</span></label>
                <label class="hw-check-item"><input type="checkbox"> <span>Alternativa recomendada: manter o <strong>Windows 10</strong> ou instalar um sistema <strong>Linux</strong> leve para devolver rapidez à máquina.</span></label>
            </div>
        </div>

        <div class="hw-acc-item">
            <button type="button" class="hw-acc-trigger" data-acc-toggle>
                <span class="hw-acc-title"><i class="fa-solid fa-file-circle-xmark" style="color: #fbbf24;"></i> Baixei um programa, mas o computador diz que é incompatível</span>
                <span class="hw-acc-meta"><span class="hw-acc-progress">0/2</span> <i class="fa-solid fa-chevron-down hw-acc-chevron"></i></span>
            </button>
            <div class="hw-acc-body">
                <label class="hw-check-item"><input type="checkbox"> <span>Verifique qual sistema você está usando: programas feitos para Windows (<code>.exe</code>) não rodam nativamente no macOS (Apple) e vice-versa.</span></label>
                <label class="hw-check-item"><input type="checkbox"> <span>Volte ao site oficial do programa e baixe a versão específica para o seu Sistema Operacional.</span></label>
            </div>
        </div>

        <div class="hw-acc-item">
            <button type="button" class="hw-acc-trigger" data-acc-toggle>
                <span class="hw-acc-title"><i class="fa-solid fa-magnifying-glass" style="color: #a78bfa;"></i> O Windows 8 não tem o botão de Desligar no lugar de sempre</span>
                <span class="hw-acc-meta"><span class="hw-acc-progress">0/2</span> <i class="fa-solid fa-chevron-down hw-acc-chevron"></i></span>
            </button>
            <div class="hw-acc-body">
                <label class="hw-check-item"><input type="checkbox"> <span>Leve o ponteiro do mouse até o <strong>canto superior ou inferior direito</strong> da tela para abrir a barra lateral (Charms Bar).</span></label>
                <label class="hw-check-item"><input type="checkbox"> <span>Clique em <strong>Configurações</strong> → ícone <strong>Liga/Desliga</strong> → <strong>Desligar</strong>.</span></label>
            </div>
        </div>

        <div class="hw-acc-item p4-acc-danger open">
            <button type="button" class="hw-acc-trigger" data-acc-toggle>
                <span class="hw-acc-title"><i class="fa-solid fa-triangle-exclamation" style="color: #ef4444;"></i> O Windows está atualizando: "Não desligue o computador"</span>
                <span class="hw-acc-meta"><span class="hw-acc-progress">0/2</span> <i class="fa-solid fa-chevron-down hw-acc-chevron"></i></span>
            </button>
            <div class="hw-acc-body">
                <div class="p3-alert-danger" style="margin-bottom: 6px;">
                    <i class="fa-solid fa-hand"></i>
                    <div>
                        <strong>ATENÇÃO MÁXIMA: NUNCA DESLIGUE DURANTE A ATUALIZAÇÃO!</strong>
                        <p>O Windows está substituindo arquivos vitais do sistema. Desligar à força ou tirar da tomada nesse momento pode corromper o sistema e impedir o PC de ligar novamente.</p>
                    </div>
                </div>
                <label class="hw-check-item"><input type="checkbox"> <span>Mantenha o computador ou notebook conectado na tomada para não acabar a bateria no meio do processo.</span></label>
                <label class="hw-check-item"><input type="checkbox"> <span>Aguarde pacientemente até a tela de login ou desligamento terminar sozinha (ele pode reiniciar 1 ou 2 vezes).</span></label>
            </div>
        </div>
    </div>
</div>

<div style="background-color: var(--bg-main); padding: 24px; border-radius: var(--border-radius); border: 1px dashed var(--border-color); margin-top: 22px;">
    <h3 style="margin-top: 0;">🧠 Atividade Final da Aula (Para o Caderno)</h3>
    <p><strong>📝 Tarefa Prática no Caderno:</strong></p>
    <ol style="margin-bottom: 0;">
        <li><strong>Linha do Tempo:</strong> Monte a sua própria linha do tempo da evolução do Windows, destacando as principais versões e uma característica marcante de cada uma.</li>
        <li><strong>Comparação:</strong> Escreva, em 5 linhas, a principal diferença entre o Windows, o Linux e o macOS.</li>
        <li><strong>Debate / Reflexão:</strong> Qual sistema operacional você acha mais adequado para (A) Trabalhar em um escritório, (B) Reviver um computador velho e (C) Jogar games modernos? Explique o porquê — e responda ao <strong>Mini-Quiz de Fixação</strong> logo abaixo!</li>
    </ol>
</div>`
                },
                {
                    id: "1-5",
                    title: "Aula 5: O Ambiente Digital (Área de Trabalho, Menus e Janelas)",
                    duration: "Leitura & Prática (25 min)",
                    videoUrl: "https://www.youtube.com/embed/J3ICWsc_hcU",
                    quiz: [
                        {
                            question: "Qual é a principal diferença entre Minimizar (—) e Fechar (✕) uma janela do Windows?",
                            options: [
                                "Não existe diferença: os dois apagam o programa do computador",
                                "Minimizar apenas esconde a janela na Barra de Tarefas mantendo o programa aberto; Fechar encerra o programa de vez",
                                "Fechar apenas diminui o tamanho da tela e Minimizar desliga o computador",
                                "Minimizar envia o arquivo para a Lixeira automaticamente"
                            ],
                            correctAnswer: 1,
                            explanation: "Quando você minimiza, o programa continua rodando em segundo plano na Barra de Tarefas; já o 'X' encerra o aplicativo."
                        },
                        {
                            question: "Para que serve a Barra de Tarefas localizada na parte inferior da tela do Windows?",
                            options: [
                                "Apenas para mudar a cor do Papel de Parede",
                                "Mostrar o Menu Iniciar, os programas abertos no momento (para alternar entre eles) e a área do relógio/notificações",
                                "Guardar apenas fotos antigas excluídas da Lixeira",
                                "Substituir o mouse quando ele para de funcionar"
                            ],
                            correctAnswer: 1,
                            explanation: "A Barra de Tarefas centraliza o Menu Iniciar, os aplicativos abertos/fixados e o relógio/som/internet no canto direito."
                        },
                        {
                            question: "Você precisa abrir um programa (como a Calculadora ou o Word), mas o ícone dele não está na Área de Trabalho. O que fazer?",
                            options: [
                                "Reinstalar o Windows inteiro do zero",
                                "Comprar um computador novo porque o programa sumiu",
                                "Abrir o Menu Iniciar e digitar o nome do programa na barra de pesquisa",
                                "Puxar o cabo de energia da tomada para o ícone reaparecer"
                            ],
                            correctAnswer: 2,
                            explanation: "A Área de Trabalho exibe apenas atalhos. Todos os programas instalados podem ser encontrados rapidamente pela pesquisa do Menu Iniciar."
                        }
                    ],
                    content: `<h2>📘 Apostila – Aula 5</h2>
<h3>Tema: Área de Trabalho, Menus e Janelas Principais do Windows</h3>
<p>Chegou a hora de olharmos para a tela e assumirmos o controle! Nas aulas passadas, entendemos como o computador funciona por dentro. Agora, vamos explorar a interface visual do Windows, desenhada para ser o seu <strong>ambiente de trabalho digital</strong>.</p>

<hr style="border-color: var(--border-color); margin: 28px 0;">

<h3>🖥️ Parte 1 – Mini Área de Trabalho Interativa (Desktop)</h3>
<p>Quando você liga o computador e o sistema termina de carregar, a primeira tela que aparece é a <strong>Área de Trabalho (Desktop)</strong> — inspirada em uma mesa de escritório real. Clique em cada região da tela simulada abaixo para explorar:</p>

<div class="p5-desktop-box" id="p5-desktop-widget">
    <div class="p5-desktop-screen">
        <!-- Hotspot 1: Papel de Parede -->
        <button type="button" class="p5-hotspot-wallpaper active" data-desk-part="wallpaper" title="Clique para ver: Papel de Parede">
            <span class="p5-hs-tag">🖼️ Papel de Parede</span>
        </button>

        <!-- Hotspot 2: Ícones -->
        <button type="button" class="p5-hotspot-icons" data-desk-part="icons" title="Clique para ver: Ícones">
            <span class="p5-mini-icon"><i class="fa-solid fa-folder" style="color:#fbbf24;"></i><small>Docs</small></span>
            <span class="p5-mini-icon"><i class="fa-solid fa-trash-can" style="color:#94a3b8;"></i><small>Lixeira</small></span>
            <span class="p5-mini-icon"><i class="fa-solid fa-globe" style="color:#60a5fa;"></i><small>Chrome</small></span>
        </button>

        <!-- Barra inferior simulada -->
        <div class="p5-mock-taskbar-wrap">
            <!-- Hotspot 3: Barra de Tarefas -->
            <button type="button" class="p5-hotspot-taskbar" data-desk-part="taskbar" title="Clique para ver: Barra de Tarefas">
                <span class="p5-tb-win"><i class="fa-brands fa-windows"></i></span>
                <span class="p5-tb-search"><i class="fa-solid fa-magnifying-glass"></i> Pesquisar</span>
                <span class="p5-tb-app"><i class="fa-solid fa-folder-open" style="color:#fbbf24;"></i></span>
                <span class="p5-tb-app"><i class="fa-solid fa-file-word" style="color:#60a5fa;"></i></span>
            </button>
            <!-- Hotspot 4: Relógio e Área de Notificação -->
            <button type="button" class="p5-hotspot-tray" data-desk-part="tray" title="Clique para ver: Relógio e Notificações">
                <i class="fa-solid fa-wifi"></i>
                <i class="fa-solid fa-volume-high"></i>
                <span>14:30</span>
            </button>
        </div>
    </div>

    <div class="p5-desk-pills">
        <button type="button" class="p5-desk-pill active" data-desk-part="wallpaper">1. Papel de Parede</button>
        <button type="button" class="p5-desk-pill" data-desk-part="icons">2. Ícones</button>
        <button type="button" class="p5-desk-pill" data-desk-part="taskbar">3. Barra de Tarefas</button>
        <button type="button" class="p5-desk-pill" data-desk-part="tray">4. Relógio e Notificações</button>
    </div>

    <div class="p3-port-detail" style="margin-top: 14px;">
        <div class="p3-port-badge" id="p5-desk-badge">🖼️ Fundo Personalizável</div>
        <h4 id="p5-desk-title">Papel de Parede (Wallpaper)</h4>
        <p id="p5-desk-desc">É a imagem de fundo da tela inicial do Windows. Pode ser uma paisagem, o logotipo da empresa ou uma foto pessoal — totalmente personalizável sem afetar seus arquivos.</p>
    </div>
</div>

<div class="lesson-clip-slot" data-clip-slot="1-5-area-trabalho" data-clip-label="Parte 1 — Conhecendo a Área de Trabalho na Prática"></div>

<hr style="border-color: var(--border-color); margin: 28px 0;">

<h3>📂 Parte 2 – O Menu Iniciar (O Coração do Windows)</h3>
<p>Na Barra de Tarefas existe o botão com quatro quadradinhos: o <strong>Menu Iniciar</strong>. Ele é o ponto central para controlar quase tudo no seu PC:</p>

<div class="p4-os-grid">
    <div class="p4-os-card win">
        <div class="p4-os-top">
            <span class="p4-os-svg win"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg></span>
            <span class="p4-os-badge win">Função 1</span>
        </div>
        <h4>Abrir Programas</h4>
        <p>Lista todos os aplicativos instalados no computador, mesmo aqueles que não têm ícone de atalho na Área de Trabalho.</p>
    </div>
    <div class="p4-os-card linux">
        <div class="p4-os-top">
            <span class="p4-os-svg linux"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg></span>
            <span class="p4-os-badge linux">Função 2</span>
        </div>
        <h4>Pesquisar Rapidamente</h4>
        <p>Basta abrir o Menu Iniciar e começar a digitar o nome de um arquivo, documento ou programa para encontrá-lo na hora.</p>
    </div>
    <div class="p4-os-card mac">
        <div class="p4-os-top">
            <span class="p4-os-svg mac"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.85 1 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg></span>
            <span class="p4-os-badge mac">Função 3</span>
        </div>
        <h4>Configurações</h4>
        <p>Permite trocar o papel de parede, conectar no Wi-Fi, ajustar som, criar senha e configurar impressoras.</p>
    </div>
    <div class="p4-os-card mobile">
        <div class="p4-os-top">
            <span class="p4-os-svg mobile"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M18.36 6.64a9 9 0 1 1-12.73 0"/><line x1="12" y1="2" x2="12" y2="12"/></svg></span>
            <span class="p4-os-badge mobile">Função 4</span>
        </div>
        <h4>Desligar ou Reiniciar</h4>
        <p>O caminho oficial e seguro para encerrar ou reiniciar o sistema sem risco de corromper seus arquivos.</p>
    </div>
</div>

<div class="p5-search-sim" id="p5-start-search">
    <div class="p5-search-label"><i class="fa-solid fa-magnifying-glass"></i> Simulação Rápida — Barra de Pesquisa do Windows</div>
    <div class="p5-search-input-wrap">
        <i class="fa-brands fa-windows" style="color:#60a5fa;"></i>
        <input type="text" id="p5-search-input" placeholder="Digite para testar (ex.: Word, Calculadora, Bloco, Config)..." autocomplete="off">
    </div>
    <div class="p5-search-chips">
        <button type="button" class="p5-chip" data-search-fill="Calculadora">Calculadora</button>
        <button type="button" class="p5-chip" data-search-fill="Bloco de Notas">Bloco de Notas</button>
        <button type="button" class="p5-chip" data-search-fill="Word">Word</button>
        <button type="button" class="p5-chip" data-search-fill="Configurações">Configurações</button>
    </div>
    <div class="p5-search-result" id="p5-search-result">
        <i class="fa-solid fa-lightbulb" style="color:#fbbf24;"></i> Experimente digitar ou clicar em um dos botões acima para ver como o Windows encontra programas na hora!
    </div>
</div>

<div class="lesson-clip-slot" data-clip-slot="1-5-menu-iniciar" data-clip-label="Parte 2 — Usando o Menu Iniciar e Pesquisa do Windows"></div>

<hr style="border-color: var(--border-color); margin: 28px 0;">

<h3>🪟 Parte 3 – Simulador Real de Janela do Windows</h3>
<p>Sempre que você abre um programa ou pasta, ele aparece dentro de uma <strong>Janela</strong> (daí o nome <em>Windows</em>). Teste na prática os <strong>3 botões mágicos</strong> no canto superior direito da janela abaixo:</p>

<div class="p5-win-sim-container" id="p5-window-sim">
    <div class="p5-win-stage" id="p5-win-stage">
        <div class="p5-mock-window" id="p5-mock-window">
            <div class="p5-win-titlebar">
                <span class="p5-win-title"><i class="fa-solid fa-file-lines" style="color:#60a5fa;"></i> Bloco de Notas - Teste</span>
                <div class="p5-win-controls">
                    <button type="button" class="p5-wc-btn min" id="p5-btn-min" title="Minimizar (—)" aria-label="Minimizar">─</button>
                    <button type="button" class="p5-wc-btn max" id="p5-btn-max" title="Maximizar / Restaurar (▢)" aria-label="Maximizar ou Restaurar">▢</button>
                    <button type="button" class="p5-wc-btn close" id="p5-btn-close" title="Fechar (✕)" aria-label="Fechar">✕</button>
                </div>
            </div>
            <div class="p5-win-menubar">
                <span>Arquivo</span><span>Editar</span><span>Formatar</span><span>Exibir</span>
            </div>
            <textarea class="p5-win-editor" rows="4" aria-label="Área de texto de teste do Bloco de Notas">Olá! Esta é uma janela de teste do Windows.
Experimente clicar nos botões ─ (Minimizar), ▢ (Maximizar/Restaurar) e ✕ (Fechar) ali no canto superior direito!</textarea>
        </div>

        <div class="p5-win-closed-state" id="p5-win-closed-state" style="display: none;">
            <i class="fa-regular fa-window-maximize" style="font-size: 32px; color: #94a3b8; margin-bottom: 8px;"></i>
            <p id="p5-closed-msg">A janela foi fechada!</p>
            <button type="button" class="btn btn-primary btn-sm" id="p5-btn-reopen">
                <i class="fa-solid fa-rotate-right"></i> Reabrir Bloco de Notas
            </button>
        </div>
    </div>

    <!-- Mini Barra de Tarefas do simulador -->
    <div class="p5-sim-taskbar">
        <span class="p5-sim-tb-start"><i class="fa-brands fa-windows"></i></span>
        <button type="button" class="p5-sim-tb-item active" id="p5-tb-notepad">
            <i class="fa-solid fa-file-lines"></i> Bloco de Notas - Teste
        </button>
        <span class="p5-sim-tb-hint" id="p5-win-status-msg">Janela aberta no tamanho normal. Clique em ─, ▢ ou ✕ para testar!</span>
    </div>
</div>

<div style="background-color: var(--bg-hover); padding: 16px; border-radius: var(--border-radius); border-left: 4px solid var(--accent-color); margin-top: 16px;">
    <p style="margin-bottom: 0;"><strong>💡 Como organizar sua tela:</strong> No computador real, você também pode clicar e segurar a barra superior da janela para arrastá-la pela tela e alternar entre programas abertos clicando nos ícones da Barra de Tarefas.</p>
</div>

<div class="lesson-clip-slot" data-clip-slot="1-5-janelas" data-clip-label="Parte 3 — Minimizando, Maximizando e Fechando Janelas"></div>

<hr style="border-color: var(--border-color); margin: 28px 0;">

<div class="hw-trouble-box">
    <div class="lesson-visual-title"><i class="fa-solid fa-screwdriver-wrench"></i> Guia Rápido: Solução de Problemas no Dia a Dia</div>
    <p class="lesson-visual-lead">Clique no problema para revelar a solução e marque cada passo realizado:</p>

    <div class="hw-accordion">
        <div class="hw-acc-item open">
            <button type="button" class="hw-acc-trigger" data-acc-toggle>
                <span class="hw-acc-title"><i class="fa-solid fa-magnifying-glass" style="color: #60a5fa;"></i> Não encontro o ícone de um programa na Área de Trabalho!</span>
                <span class="hw-acc-meta"><span class="hw-acc-progress">0/2</span> <i class="fa-solid fa-chevron-down hw-acc-chevron"></i></span>
            </button>
            <div class="hw-acc-body">
                <label class="hw-check-item"><input type="checkbox"> <span>Não se preocupe: nem todo programa instalado cria atalho na Área de Trabalho.</span></label>
                <label class="hw-check-item"><input type="checkbox"> <span>Clique no <strong>Menu Iniciar</strong> e digite o nome do programa na barra de pesquisa — ele aparecerá na hora!</span></label>
            </div>
        </div>

        <div class="hw-acc-item">
            <button type="button" class="hw-acc-trigger" data-acc-toggle>
                <span class="hw-acc-title"><i class="fa-regular fa-window-restore" style="color: #fbbf24;"></i> A janela cobriu a tela toda e não acho meus outros programas</span>
                <span class="hw-acc-meta"><span class="hw-acc-progress">0/2</span> <i class="fa-solid fa-chevron-down hw-acc-chevron"></i></span>
            </button>
            <div class="hw-acc-body">
                <label class="hw-check-item"><input type="checkbox"> <span>Vá ao canto superior direito da janela e clique em <strong>Restaurar (▢)</strong> para devolvê-la ao tamanho menor.</span></label>
                <label class="hw-check-item"><input type="checkbox"> <span>Ou olhe para a <strong>Barra de Tarefas</strong> na parte inferior e clique no ícone do outro programa aberto.</span></label>
            </div>
        </div>

        <div class="hw-acc-item">
            <button type="button" class="hw-acc-trigger" data-acc-toggle>
                <span class="hw-acc-title"><i class="fa-solid fa-circle-xmark" style="color: #f87171;"></i> Fechei uma janela (✕) sem querer e não sei reabrir</span>
                <span class="hw-acc-meta"><span class="hw-acc-progress">0/2</span> <i class="fa-solid fa-chevron-down hw-acc-chevron"></i></span>
            </button>
            <div class="hw-acc-body">
                <label class="hw-check-item"><input type="checkbox"> <span>Clique no <strong>Menu Iniciar</strong>, digite o nome do programa (ex.: Word, Calculadora, Bloco de Notas) e clique para abrir novamente.</span></label>
                <label class="hw-check-item"><input type="checkbox"> <span>Dica: programas como o Word mantêm uma lista de <em>Arquivos Recentes</em> para você retomar de onde parou.</span></label>
            </div>
        </div>
    </div>
</div>

<div style="background-color: var(--bg-main); padding: 24px; border-radius: var(--border-radius); border: 1px dashed var(--border-color); margin-top: 22px;">
    <h3 style="margin-top: 0;">🧠 Atividade Final da Aula (Prática no Computador)</h3>
    <p><strong>📝 Mão na massa:</strong></p>
    <ol style="margin-bottom: 0;">
        <li>Abra um programa no seu computador (ex.: o <strong>Bloco de Notas</strong> ou a <strong>Calculadora</strong>).</li>
        <li>Teste os três botões de controle: minimize para a barra de tarefas, maximize para a tela toda e depois feche no "X".</li>
        <li>Abra dois programas diferentes ao mesmo tempo e pratique alternar entre eles clicando na Barra de Tarefas.</li>
        <li>No Caderno: relate em 5 linhas o que você achou mais útil sobre a Área de Trabalho e os Menus — e responda ao <strong>Mini-Quiz de Fixação</strong> logo abaixo!</li>
    </ol>
</div>`
                },
                {
                    id: "fix-1",
                    title: "Atividade de Fixação: Módulo 1",
                    duration: "Prática & Revisão (15 min)",
                    videoUrl: "",
                    quiz: [
                        {
                            isFixacao: true,
                            question: "Qual destes é o componente considerado o 'cérebro' do computador?",
                            options: ["Memória RAM", "Disco Rígido (HD)", "Processador (CPU)", "Placa-Mãe"],
                            correctAnswer: 2,
                            explanation: "O Processador (CPU) é o cérebro da máquina: executa bilhões de cálculos por segundo e obedece às instruções do sistema.",
                            reviewHint: "Dica: reveja a Aula 2 (Hardware) na seção de Revisão em Vídeo acima."
                        },
                        {
                            isFixacao: true,
                            question: "Qual é o significado essencial da palavra 'Informática'?",
                            options: ["Internet + Máquinas", "Informação + Automática", "Interação + Eletrônica", "Informação + Matemática"],
                            correctAnswer: 1,
                            explanation: "A palavra Informática nasce da junção de Informação + Automática (tratamento automático da informação por computadores).",
                            reviewHint: "Dica: reveja a Aula 1 (História) na seção de Revisão em Vídeo acima."
                        },
                        {
                            isFixacao: true,
                            question: "Qual é a forma correta e segura de desligar o computador?",
                            options: ["Puxar o cabo da tomada", "Segurar o botão Power do gabinete por vários segundos", "Desligar direto no botão do filtro de linha", "Usar o botão de energia no Menu Iniciar"],
                            correctAnswer: 3,
                            explanation: "Desligar pelo Menu Iniciar permite que o Windows feche todos os programas e arquivos vitais com segurança, evitando corromper o sistema.",
                            reviewHint: "Dica: reveja a Aula 3 (Energia) na seção de Revisão em Vídeo acima."
                        },
                        {
                            isFixacao: true,
                            question: "Qual a principal função de um Sistema Operacional (como o Windows)?",
                            options: ["Proteger o computador contra vírus da internet", "Fazer a ponte (traduzir) entre o Hardware da máquina e você (usuário)", "Apenas acessar a internet e rodar vídeos", "Evitar que as peças físicas esquentem muito"],
                            correctAnswer: 1,
                            explanation: "O Sistema Operacional atua como tradutor e gerente: recebe seus cliques e traduz em comandos que o processador e a memória executam.",
                            reviewHint: "Dica: reveja a Aula 4 (Windows) na seção de Revisão em Vídeo acima."
                        },
                        {
                            isFixacao: true,
                            question: "O que acontece quando você clica no botão de Minimizar (o traço) de uma janela?",
                            options: ["A janela fecha e você perde tudo", "A janela aumenta para ocupar a tela toda", "O programa desinstala do computador", "A janela é escondida na Barra de Tarefas, sem fechar o programa"],
                            correctAnswer: 3,
                            explanation: "Minimizar apenas reduz a janela para a Barra de Tarefas mantendo o programa aberto para você voltar quando quiser.",
                            reviewHint: "Dica: reveja a Aula 5 (Janelas) na seção de Revisão em Vídeo acima."
                        }
                    ],
                    content: `<h2>🎯 Atividade de Fixação — Módulo 1</h2>
<p>Chegou a hora de consolidar tudo o que você aprendeu no <strong>Módulo 1 (Introdução à Informática)</strong>! Revise os vídeos abaixo se precisar e responda às 5 questões para registrar sua nota.</p>

<hr style="border-color: var(--border-color); margin: 24px 0;">

<div id="review-videos-section" class="review-videos-section">
    <h3><i class="fa-solid fa-film" style="color: #818cf8;"></i> Revisão Rápida em Vídeo (Módulo 1)</h3>
    <p>Clique em qualquer card abaixo para abrir a aula correspondente e tirar dúvidas antes de responder:</p>
    <div class="review-video-grid">
        <button type="button" class="review-video-card" onclick="window.openVideoModal('https://www.youtube.com/embed/PMjH2tb2oqs?autoplay=1')">
            <div class="review-thumb-wrap">
                <img src="https://img.youtube.com/vi/PMjH2tb2oqs/mqdefault.jpg" alt="Aula 1: História">
                <span class="review-play-overlay"><i class="fa-solid fa-play"></i></span>
            </div>
            <div class="review-video-meta">
                <strong>Aula 1: História</strong>
                <span>Informática e 5 Gerações</span>
            </div>
        </button>

        <button type="button" class="review-video-card" onclick="window.openVideoModal('https://www.youtube.com/embed/XVJTGhz4o-Y?autoplay=1')">
            <div class="review-thumb-wrap">
                <img src="https://img.youtube.com/vi/XVJTGhz4o-Y/mqdefault.jpg" alt="Aula 2: Hardware">
                <span class="review-play-overlay"><i class="fa-solid fa-play"></i></span>
            </div>
            <div class="review-video-meta">
                <strong>Aula 2: Hardware</strong>
                <span>Gabinete, Peças e Periféricos</span>
            </div>
        </button>

        <button type="button" class="review-video-card" onclick="window.openVideoModal('https://www.youtube.com/embed/z4MeP18LUnI?autoplay=1')">
            <div class="review-thumb-wrap">
                <img src="https://img.youtube.com/vi/z4MeP18LUnI/mqdefault.jpg" alt="Aula 3: Energia">
                <span class="review-play-overlay"><i class="fa-solid fa-play"></i></span>
            </div>
            <div class="review-video-meta">
                <strong>Aula 3: Energia</strong>
                <span>Ligar, Cabos e Nobreak</span>
            </div>
        </button>

        <button type="button" class="review-video-card" onclick="window.openVideoModal('https://www.youtube.com/embed/pDsQwqYrtos?autoplay=1')">
            <div class="review-thumb-wrap">
                <img src="https://img.youtube.com/vi/pDsQwqYrtos/mqdefault.jpg" alt="Aula 4: Windows">
                <span class="review-play-overlay"><i class="fa-solid fa-play"></i></span>
            </div>
            <div class="review-video-meta">
                <strong>Aula 4: Windows</strong>
                <span>Sistemas Operacionais</span>
            </div>
        </button>

        <button type="button" class="review-video-card" onclick="window.openVideoModal('https://www.youtube.com/embed/J3ICWsc_hcU?autoplay=1')">
            <div class="review-thumb-wrap">
                <img src="https://img.youtube.com/vi/J3ICWsc_hcU/mqdefault.jpg" alt="Aula 5: Janelas">
                <span class="review-play-overlay"><i class="fa-solid fa-play"></i></span>
            </div>
            <div class="review-video-meta">
                <strong>Aula 5: Janelas</strong>
                <span>Área de Trabalho e Menus</span>
            </div>
        </button>
    </div>
</div>`
                }
            ]
        },
        {
            id: 2,
            title: "Módulo 2 – Sistema Operacional e Windows (20h)",
            description: "Organização de arquivos e pastas, personalização, segurança e soluções práticas.",
            image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&q=80",
            lessons: [
                {
                    id: "2-1",
                    title: "Aula 01: Organização de arquivos e pastas",
                    duration: "Leitura & Prática (25 min)",
                    videoUrl: "https://www.youtube.com/embed/RchK_zW1ZNc",
                    quiz: [
                        {
                            question: "Qual é a principal diferença entre Copiar (Ctrl+C) e Recortar (Ctrl+X) um arquivo para outra pasta?",
                            options: [
                                "Copiar cria uma duplicata mantendo o original na pasta de origem; Recortar move o arquivo definitivamente para a pasta de destino",
                                "Copiar apaga o arquivo original e Recortar faz duas cópias iguais",
                                "Recortar envia o arquivo direto para a Lixeira sem chance de colar",
                                "Não existe diferença: os dois apenas renomeiam o arquivo"
                            ],
                            correctAnswer: 0,
                            explanation: "Copiar funciona como tirar um xerox (fica nos dois lugares); Recortar tira da origem e leva definitivamente para o destino ao Colar (Ctrl+V)."
                        },
                        {
                            question: "O que é uma Subpasta no Windows?",
                            options: [
                                "Um arquivo de texto do Bloco de Notas",
                                "Uma pasta criada dentro de outra pasta para organizar assuntos mais específicos",
                                "O ícone da Lixeira na Área de Trabalho",
                                "Um programa usado apenas para acessar a internet"
                            ],
                            correctAnswer: 1,
                            explanation: "Subpasta é uma pasta dentro de outra pasta (como uma pasta de papel 'Contas a Pagar' guardada dentro da gaveta 'Documentos')."
                        },
                        {
                            question: "Você apagou uma pasta importante sem querer. Como recuperá-la com segurança se a Lixeira não foi esvaziada?",
                            options: [
                                "Formatando o disco rígido inteiro do computador",
                                "Desligando o PC direto na tomada para voltar no tempo",
                                "Abrindo a Lixeira na Área de Trabalho, clicando com o botão direito na pasta e escolhendo 'Restaurar' (ou apertando Ctrl+Z na hora)",
                                "Criando outra pasta vazia com o mesmo nome"
                            ],
                            correctAnswer: 2,
                            explanation: "Enquanto a Lixeira não for esvaziada, basta clicar com o botão direito sobre o item lá dentro e escolher Restaurar — ele volta ao local exato de origem."
                        }
                    ],
                    content: `<h2>📘 Apostila – Módulo 2 | Aula 1</h2>
<h3>Tema: Organização de Arquivos, Pastas e Subpastas</h3>
<p>Neste módulo, vamos colocar a mão na massa e usar o Windows para organizar a nossa vida digital. Imagine que o seu computador é um grande escritório vazio: se você jogar todos os papéis no chão, nunca vai achar nada. É para isso que existem as <strong>Pastas</strong>, <strong>Subpastas</strong> e os <strong>Arquivos</strong>.</p>

<hr style="border-color: var(--border-color); margin: 28px 0;">

<h3>📁 Parte 1 – Explorador de Gaveteiro Interativo (A Regra do Arquivo Físico)</h3>
<p>Para nunca mais confundir pasta com arquivo, pense em um <strong>Gaveteiro de Escritório</strong>. Clique em cada nível abaixo para expandir e ver o que está guardado dentro:</p>

<div class="m2-drawer-box" id="m2a1-drawer-widget">
    <div class="m2-drawer-tree">
        <button type="button" class="m2-tree-node lvl-1 active" data-drawer-lvl="1">
            <span class="m2-tree-arrow"><i class="fa-solid fa-chevron-down"></i></span>
            <i class="fa-solid fa-hard-drive" style="color: #60a5fa;"></i>
            <span><strong>Disco Rígido / SSD (C:)</strong> <small>O Arquivo de Aço</small></span>
            <span class="m2-kind-pill container">RECIPIENTE</span>
        </button>

        <div class="m2-tree-branch open" data-branch="1">
            <button type="button" class="m2-tree-node lvl-2" data-drawer-lvl="2">
                <span class="m2-tree-arrow"><i class="fa-solid fa-chevron-right"></i></span>
                <i class="fa-solid fa-folder" style="color: #fbbf24;"></i>
                <span><strong>Pasta "Documentos"</strong> <small>A Gaveta</small></span>
                <span class="m2-kind-pill container">RECIPIENTE</span>
            </button>

            <div class="m2-tree-branch" data-branch="2">
                <button type="button" class="m2-tree-node lvl-3" data-drawer-lvl="3">
                    <span class="m2-tree-arrow"><i class="fa-solid fa-chevron-right"></i></span>
                    <i class="fa-solid fa-folder-open" style="color: #f59e0b;"></i>
                    <span><strong>Subpasta "Contas a Pagar"</strong> <small>Pasta de Papel</small></span>
                    <span class="m2-kind-pill container">RECIPIENTE</span>
                </button>

                <div class="m2-tree-branch" data-branch="3">
                    <button type="button" class="m2-tree-node lvl-4" data-drawer-lvl="4">
                        <span class="m2-tree-arrow"><i class="fa-solid fa-file-pdf" style="color: #f87171;"></i></span>
                        <span><strong>Arquivo "Conta_de_Luz.pdf"</strong> <small>A Folha de Papel</small></span>
                        <span class="m2-kind-pill content">CONTEÚDO REAL</span>
                    </button>
                </div>
            </div>
        </div>
    </div>

    <div class="p3-port-detail" style="margin-top: 14px;">
        <div class="p3-port-badge" id="m2a1-drawer-badge">📦 RECIPIENTE PRINCIPAL (Físico)</div>
        <h4 id="m2a1-drawer-title">Disco Rígido / SSD — O Arquivo de Aço</h4>
        <p id="m2a1-drawer-desc">É o grande móvel de aço do escritório onde absolutamente tudo fica armazenado de forma permanente. Clique na <strong>Pasta "Documentos"</strong> acima para abrir a primeira gaveta!</p>
    </div>
</div>

<div style="background-color: var(--bg-hover); padding: 16px; border-radius: var(--border-radius); border-left: 4px solid var(--accent-color); margin-top: 14px;">
    <p style="margin-bottom: 0;"><strong>💡 Regra de Ouro:</strong> Os <strong>arquivos</strong> são as "folhas" (o conteúdo real: foto, texto, planilha, PDF). As <strong>pastas e subpastas</strong> são apenas os "recipientes" para organizar essas folhas.</p>
</div>

<div class="lesson-clip-slot" data-clip-slot="2-1-gaveteiro" data-clip-label="Parte 1 — Analogia do Gaveteiro (Pastas, Subpastas e Arquivos)"></div>

<hr style="border-color: var(--border-color); margin: 28px 0;">

<h3>📂 Parte 2 – Como Criar e Renomear Pastas (Passo a Passo com Mouse)</h3>
<p>Criar e renomear pastas são duas das tarefas mais usadas no dia a dia. Veja como fazer com o mouse:</p>

<div class="lesson-daily-grid" style="margin-top: 14px;">
    <div class="lesson-daily-card" style="flex-direction: column; gap: 8px;">
        <strong style="font-size: 15px; color: #a5b4fc;"><i class="fa-solid fa-folder-plus"></i> Criar uma Nova Pasta</strong>
        <ol style="padding-left: 18px; margin: 0; font-size: 13.2px; color: var(--text-secondary); line-height: 1.55;">
            <li>Vá para a Área de Trabalho (ou abra o Explorador de Arquivos).</li>
            <li>Clique com o <strong>Botão Direito</strong> em um espaço vazio.</li>
            <li>Passe o mouse sobre <strong>Novo</strong> e clique em <strong>Pasta</strong>.</li>
            <li>Digite o nome desejado (ex.: <em>Meus Documentos</em>) e aperte <kbd>Enter</kbd>.</li>
        </ol>
    </div>
    <div class="lesson-daily-card" style="flex-direction: column; gap: 8px;">
        <strong style="font-size: 15px; color: #34d399;"><i class="fa-solid fa-pen-to-square"></i> Renomear uma Pasta</strong>
        <ol style="padding-left: 18px; margin: 0; font-size: 13.2px; color: var(--text-secondary); line-height: 1.55;">
            <li>Não precisa apagar se errou o nome!</li>
            <li>Clique com o <strong>Botão Direito</strong> em cima da pasta.</li>
            <li>Escolha <strong>Renomear</strong> (ou o ícone de lápis no Windows 11).</li>
            <li>Digite o novo nome correto e aperte <kbd>Enter</kbd>.</li>
        </ol>
    </div>
</div>

<div class="m2-bonus-box" id="m2a1-bonus-box">
    <button type="button" class="m2-bonus-trigger" id="m2a1-bonus-toggle">
        <span><i class="fa-solid fa-rocket" style="color: #fbbf24;"></i> <strong>🚀 Bônus: Modo Produtividade</strong> <small>(Clique para revelar atalhos profissionais de teclado)</small></span>
        <i class="fa-solid fa-chevron-down m2-bonus-chevron"></i>
    </button>
    <div class="m2-bonus-body" id="m2a1-bonus-body">
        <p style="font-size: 13px; color: var(--text-secondary); margin: 0 0 12px 0;">Quando já estiver confortável com o mouse, use estes 4 truques usados por profissionais de escritório para ganhar muita velocidade:</p>
        <div class="m2-shortcuts-grid">
            <div class="m2-shortcut-card">
                <div class="m2-kbd-combo"><kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>N</kbd></div>
                <strong>Criar Pasta Instantânea</strong>
                <span>Cria uma pasta nova na hora dentro de qualquer local sem clicar em menus.</span>
            </div>
            <div class="m2-shortcut-card">
                <div class="m2-kbd-combo"><kbd>F2</kbd></div>
                <strong>Renomear Sem Mouse</strong>
                <span>Clique uma vez na pasta ou arquivo, aperte <code>F2</code>, digite e dê Enter.</span>
            </div>
            <div class="m2-shortcut-card">
                <div class="m2-kbd-combo"><kbd>Win</kbd> + <kbd>E</kbd></div>
                <strong>Abrir Explorador Rápido</strong>
                <span>Abre a janela de Pastas (Explorador de Arquivos) de qualquer tela.</span>
            </div>
            <div class="m2-shortcut-card">
                <div class="m2-kbd-combo"><kbd>Ctrl</kbd> + <kbd>Z</kbd></div>
                <strong>Desfazer Erros na Hora</strong>
                <span>Moveu, renomeou ou apagou sem querer? Aperte <code>Ctrl + Z</code> e tudo volta!</span>
            </div>
        </div>
    </div>
</div>

<div class="lesson-clip-slot" data-clip-slot="2-1-atalhos" data-clip-label="Parte 2 — Criando Pastas e Atalhos de Produtividade"></div>

<hr style="border-color: var(--border-color); margin: 28px 0;">

<h3>✂️ Parte 3 – Simulador Prático: Copiar vs. Recortar e Colar</h3>
<p>Teste abaixo a diferença real entre <strong>Copiar</strong> (tirar um xerox) e <strong>Recortar</strong> (mover definitivamente de lugar):</p>

<div class="m2-sim-box" id="m2a1-copycut-sim">
    <div class="m2-sim-folders">
        <div class="m2-folder-panel" id="m2-folder-a">
            <div class="m2-folder-head"><i class="fa-solid fa-folder-open" style="color: #fbbf24;"></i> Pasta A — Origem</div>
            <div class="m2-folder-body" id="m2-folder-a-body">
                <div class="m2-file-chip" id="m2-file-origin"><i class="fa-solid fa-image" style="color: #60a5fa;"></i> <strong>Foto.jpg</strong></div>
            </div>
        </div>

        <div class="m2-sim-arrow" id="m2-sim-arrow"><i class="fa-solid fa-arrow-right"></i></div>

        <div class="m2-folder-panel" id="m2-folder-b">
            <div class="m2-folder-head"><i class="fa-solid fa-folder-open" style="color: #34d399;"></i> Pasta B — Destino</div>
            <div class="m2-folder-body" id="m2-folder-b-body">
                <span class="m2-empty-hint">(Pasta vazia)</span>
            </div>
        </div>
    </div>

    <div class="m2-sim-actions">
        <button type="button" class="btn btn-primary btn-sm" id="m2-btn-copy">
            <i class="fa-regular fa-copy"></i> Copiar e Colar (Ctrl+C / Ctrl+V)
        </button>
        <button type="button" class="btn btn-secondary btn-sm" id="m2-btn-cut" style="border-color: #f59e0b; color: #fde68a;">
            <i class="fa-solid fa-scissors"></i> Recortar e Colar (Ctrl+X / Ctrl+V)
        </button>
        <button type="button" class="btn btn-secondary btn-sm" id="m2-btn-reset">
            <i class="fa-solid fa-rotate-left"></i> Resetar Simulação
        </button>
    </div>

    <div class="m2-sim-feedback" id="m2-sim-feedback">
        <i class="fa-solid fa-circle-info" style="color: #60a5fa;"></i> Clique em <strong>Copiar e Colar</strong> ou <strong>Recortar e Colar</strong> acima para observar o que acontece com o arquivo <code>Foto.jpg</code>!
    </div>
</div>

<div style="background-color: var(--bg-hover); padding: 15px 18px; border-radius: var(--border-radius); border-left: 4px solid #10b981; margin-top: 14px;">
    <p style="margin-bottom: 0;"><strong>🖱️ Dica Bônus (Arrastar e Soltar):</strong> Você também pode mover um arquivo de uma pasta para outra clicando sobre ele com o <strong>botão esquerdo do mouse, segurando</strong>, arrastando até em cima da pasta de destino e soltando!</p>
</div>

<div class="lesson-clip-slot" data-clip-slot="2-1-copiar-recortar" data-clip-label="Parte 3 — Copiar, Recortar, Colar e Arrastar Arquivos"></div>

<hr style="border-color: var(--border-color); margin: 28px 0;">

<div class="hw-trouble-box">
    <div class="lesson-visual-title"><i class="fa-solid fa-screwdriver-wrench"></i> Guia Rápido: Resolução de Problemas no Dia a Dia</div>
    <p class="lesson-visual-lead">Clique no sintoma para abrir a solução e marque cada passo verificado:</p>

    <div class="hw-accordion">
        <div class="hw-acc-item open">
            <button type="button" class="hw-acc-trigger" data-acc-toggle>
                <span class="hw-acc-title"><i class="fa-solid fa-folder" style="color: #fbbf24;"></i> Fui criar uma pasta, cliquei fora e ficou "Nova Pasta"</span>
                <span class="hw-acc-meta"><span class="hw-acc-progress">0/2</span> <i class="fa-solid fa-chevron-down hw-acc-chevron"></i></span>
            </button>
            <div class="hw-acc-body">
                <label class="hw-check-item"><input type="checkbox"> <span>Clique com o botão direito sobre "Nova Pasta" e escolha <strong>Renomear</strong> (ou selecione e aperte <kbd>F2</kbd>).</span></label>
                <label class="hw-check-item"><input type="checkbox"> <span>Digite o nome correto e aperte <kbd>Enter</kbd> para confirmar.</span></label>
            </div>
        </div>

        <div class="hw-acc-item">
            <button type="button" class="hw-acc-trigger" data-acc-toggle>
                <span class="hw-acc-title"><i class="fa-solid fa-scissors" style="color: #60a5fa;"></i> Recortei um arquivo, mas esqueci de colar. Perdi o arquivo?</span>
                <span class="hw-acc-meta"><span class="hw-acc-progress">0/2</span> <i class="fa-solid fa-chevron-down hw-acc-chevron"></i></span>
            </button>
            <div class="hw-acc-body">
                <label class="hw-check-item"><input type="checkbox"> <span>Fique tranquilo! Enquanto você não der o comando <strong>Colar (Ctrl+V)</strong>, o arquivo original NÃO some da pasta de origem.</span></label>
                <label class="hw-check-item"><input type="checkbox"> <span>Basta voltar à pasta original, selecionar o arquivo e repetir o Recortar e Colar.</span></label>
            </div>
        </div>

        <div class="hw-acc-item">
            <button type="button" class="hw-acc-trigger" data-acc-toggle>
                <span class="hw-acc-title"><i class="fa-solid fa-trash-arrow-up" style="color: #34d399;"></i> Apaguei uma pasta importante sem querer!</span>
                <span class="hw-acc-meta"><span class="hw-acc-progress">0/3</span> <i class="fa-solid fa-chevron-down hw-acc-chevron"></i></span>
            </button>
            <div class="hw-acc-body">
                <label class="hw-check-item"><input type="checkbox"> <span>Se acabou de apagar, aperte <kbd>Ctrl</kbd> + <kbd>Z</kbd> na hora para desfazer instantaneamente.</span></label>
                <label class="hw-check-item"><input type="checkbox"> <span>Se já passou um tempo, dê duplo clique no ícone da <strong>Lixeira</strong> na Área de Trabalho.</span></label>
                <label class="hw-check-item"><input type="checkbox"> <span>Encontre a pasta, clique com o botão direito sobre ela e escolha <strong>Restaurar</strong> — ela volta para o lugar exato de onde saiu!</span></label>
            </div>
        </div>
    </div>
</div>

<div class="hw-trouble-box" style="border-style: dashed; margin-top: 20px;">
    <div class="lesson-visual-title"><i class="fa-solid fa-list-check" style="color: #34d399;"></i> 🧠 Atividade Final da Aula (Mão na Massa — Marque Conforme Concluir)</div>
    <div class="hw-accordion">
        <div class="hw-acc-item open">
            <button type="button" class="hw-acc-trigger" data-acc-toggle>
                <span class="hw-acc-title"><i class="fa-solid fa-laptop-code" style="color: #818cf8;"></i> Checklist Prático no Computador</span>
                <span class="hw-acc-meta"><span class="hw-acc-progress">0/4</span> <i class="fa-solid fa-chevron-down hw-acc-chevron"></i></span>
            </button>
            <div class="hw-acc-body">
                <label class="hw-check-item"><input type="checkbox"> <span>1. Na sua Área de Trabalho, crie uma pasta principal chamada <strong>"Meu Curso de Informática"</strong>.</span></label>
                <label class="hw-check-item"><input type="checkbox"> <span>2. Dê duplo clique para abrir essa pasta e crie lá dentro três subpastas: <strong>Textos</strong>, <strong>Imagens</strong> e <strong>Planilhas</strong>.</span></label>
                <label class="hw-check-item"><input type="checkbox"> <span>3. Renomeie a subpasta <em>Textos</em> para <strong>Documentos de Texto</strong> (teste com o mouse ou apertando <kbd>F2</kbd>).</span></label>
                <label class="hw-check-item"><input type="checkbox"> <span>4. <strong>Desafio do Teclado:</strong> no Bloco de Notas, digite seu nome, selecione, aperte <kbd>Ctrl</kbd>+<kbd>C</kbd> e depois <kbd>Ctrl</kbd>+<kbd>V</kbd> cinco vezes seguidas — e finalize o <strong>Mini-Quiz</strong> abaixo!</span></label>
            </div>
        </div>
    </div>
</div>`
                },
                {
                    id: "2-2",
                    title: "Aula 02: Criação e gerenciamento de subpastas",
                    duration: "Leitura & Prática (25 min)",
                    videoUrl: "https://www.youtube.com/embed/kTg9zJrnnOw",
                    quiz: [
                        {
                            question: "Na hierarquia em árvore do Windows, você entrou em 'Empresa > RH > 2026' e quer voltar direto para 'Empresa'. Qual é o jeito mais prático?",
                            options: [
                                "Fechar toda a janela do Explorador e começar do zero na Área de Trabalho",
                                "Clicar diretamente na palavra 'Empresa' na Barra de Endereços (caminho) no topo da janela",
                                "Apagar a pasta 2026 para o Windows voltar sozinho",
                                "Reiniciar o computador pelo Menu Iniciar"
                            ],
                            correctAnswer: 1,
                            explanation: "A Barra de Endereços funciona como um GPS clicável: basta clicar em qualquer pasta anterior do caminho para retornar direto a ela."
                        },
                        {
                            question: "Na seleção múltipla de arquivos, qual é a diferença correta entre segurar Shift e segurar Ctrl?",
                            options: [
                                "Shift seleciona arquivos em sequência (do primeiro até o último clicado); Ctrl seleciona arquivos alternados (pingados) um a um",
                                "Ctrl seleciona apenas arquivos em sequência; Shift apaga os arquivos selecionados",
                                "Os dois fazem exatamente a mesma coisa que o atalho Ctrl + A",
                                "Shift só funciona para imagens e Ctrl só funciona para documentos do Word"
                            ],
                            correctAnswer: 0,
                            explanation: "Shift marca todo o bloco em sequência (ex.: Foto 1 até Foto 4), enquanto Ctrl permite escolher arquivos salteados (ex.: Foto 1, 3 e 6)."
                        },
                        {
                            question: "Você estava arrastando uma pasta inteira com o mouse e soltou sem querer no lugar errado. Qual atalho resolve o erro na hora?",
                            options: [
                                "Ctrl + A (Selecionar Tudo)",
                                "Ctrl + C (Copiar)",
                                "Ctrl + Z (Desfazer)",
                                "F2 (Renomear)"
                            ],
                            correctAnswer: 2,
                            explanation: "Ctrl + Z desfaz imediatamente a última ação no Windows, devolvendo a pasta exatamente para o lugar onde estava antes do arraste errado."
                        }
                    ],
                    content: `<h2>📘 Apostila – Módulo 2 | Aula 2</h2>
<h3>Tema: Criação e Gerenciamento Avançado de Subpastas</h3>
<p>Na aula anterior, aprendemos que uma pasta serve para guardar arquivos. Mas o que acontece quando uma pasta fica cheia demais? A solução é criar <strong>Subpastas</strong> ("pastas dentro de pastas") usando a lógica da árvore. Hoje vamos dominar a navegação como verdadeiros profissionais de escritório.</p>

<hr style="border-color: var(--border-color); margin: 28px 0;">

<h3>🌳 Partes 1 e 2 – Hierarquia em Árvore &amp; Barra de Endereços (GPS)</h3>
<p>O Windows organiza tudo em níveis — como <strong>Tronco (Pasta Principal) → Galhos (Subpastas) → Folhas (Arquivos)</strong> — e mostra onde você está na <strong>Barra de Endereços</strong> no topo da janela.</p>
<p>Teste na prática no simulador abaixo: <strong>clique nas subpastas para entrar</strong> e depois <strong>clique em qualquer nome na Barra de Endereços</strong> (como <em>Empresa</em>) para voltar direto sem fechar a janela!</p>

<div class="m2a2-explorer-box" id="m2a2-explorer-sim">
    <div class="m2a2-address-bar">
        <button type="button" class="m2a2-back-btn" id="m2a2-btn-back" title="Voltar pasta anterior (Alt + ←)">
            <i class="fa-solid fa-arrow-left"></i>
        </button>
        <div class="m2a2-breadcrumbs" id="m2a2-breadcrumbs" aria-label="Barra de Endereços"></div>
    </div>

    <div class="m2a2-folder-grid" id="m2a2-folder-grid"></div>

    <div class="m2a2-explorer-tip" id="m2a2-explorer-tip">
        <i class="fa-solid fa-compass" style="color: #60a5fa;"></i>
        <span>Clique na pasta <strong>Empresa</strong> acima para entrar nos departamentos (Financeiro, RH e Vendas).</span>
    </div>
</div>

<div style="background-color: var(--bg-hover); padding: 15px 18px; border-radius: var(--border-radius); border-left: 4px solid var(--accent-color); margin-top: 14px;">
    <p style="margin-bottom: 0;"><strong>💡 A grande vantagem:</strong> Se o seu chefe pedir o <em>"Recibo de Março de 2026 do RH"</em>, você não precisa caçar entre 5.000 arquivos misturados — vai direto em <code>Empresa &gt; RH &gt; 2026</code>!</p>
</div>

<div class="lesson-clip-slot" data-clip-slot="2-2-hierarquia-caminho" data-clip-label="Partes 1 e 2 — Hierarquia de Subpastas e Barra de Endereços"></div>

<hr style="border-color: var(--border-color); margin: 28px 0;">

<h3>🖱️ Parte 3 – Simulador de Seleção Múltipla e Arrastar e Soltar</h3>
<p>Mover um arquivo por vez demora muito. Clique nos botões de simulação abaixo para visualizar na hora a diferença entre <kbd>Shift</kbd>, <kbd>Ctrl</kbd> e <kbd>Ctrl</kbd> + <kbd>A</kbd>:</p>

<div class="m2a2-select-box" id="m2a2-select-sim">
    <div class="m2a2-select-controls">
        <button type="button" class="btn btn-primary btn-sm" data-sel-mode="shift">
            <i class="fa-solid fa-bars-staggered"></i> Simular Shift (Sequência)
        </button>
        <button type="button" class="btn btn-secondary btn-sm" data-sel-mode="ctrl" style="border-color: #60a5fa; color: #93c5fd;">
            <i class="fa-solid fa-hand-pointer"></i> Simular Ctrl (Alternados)
        </button>
        <button type="button" class="btn btn-secondary btn-sm" data-sel-mode="all" style="border-color: #10b981; color: #6ee7b7;">
            <i class="fa-solid fa-check-double"></i> Simular Ctrl + A (Tudo)
        </button>
        <button type="button" class="btn btn-secondary btn-sm" data-sel-mode="clear">
            <i class="fa-solid fa-eraser"></i> Limpar
        </button>
    </div>

    <div class="m2a2-files-grid" id="m2a2-files-grid">
        <button type="button" class="m2a2-file-card" data-file-idx="1"><i class="fa-solid fa-image"></i><strong>Foto_01.jpg</strong></button>
        <button type="button" class="m2a2-file-card" data-file-idx="2"><i class="fa-solid fa-image"></i><strong>Foto_02.jpg</strong></button>
        <button type="button" class="m2a2-file-card" data-file-idx="3"><i class="fa-solid fa-image"></i><strong>Foto_03.jpg</strong></button>
        <button type="button" class="m2a2-file-card" data-file-idx="4"><i class="fa-solid fa-image"></i><strong>Foto_04.jpg</strong></button>
        <button type="button" class="m2a2-file-card" data-file-idx="5"><i class="fa-solid fa-image"></i><strong>Foto_05.jpg</strong></button>
        <button type="button" class="m2a2-file-card" data-file-idx="6"><i class="fa-solid fa-image"></i><strong>Foto_06.jpg</strong></button>
    </div>

    <div class="m2-sim-feedback" id="m2a2-sel-feedback">
        <i class="fa-solid fa-circle-info" style="color: #60a5fa;"></i> Clique em um dos botões de simulação acima (ou clique diretamente nas fotos) para ver como o Windows destaca os arquivos selecionados!
    </div>
</div>

<p style="margin-top: 14px;"><strong>Arrastar e Soltar (Drag and Drop):</strong> Depois de selecionar um ou vários arquivos, basta clicar sobre eles, segurar o botão esquerdo do mouse apertado, arrastar até em cima da subpasta de destino e soltar!</p>

<div class="m2-bonus-box" id="m2a2-bonus-box">
    <button type="button" class="m2-bonus-trigger" id="m2a2-bonus-toggle">
        <span><i class="fa-solid fa-rocket" style="color: #fbbf24;"></i> <strong>🚀 Bônus: Modo Produtividade</strong> <small>(Dicas de Escritório — clique para abrir)</small></span>
        <i class="fa-solid fa-chevron-down m2-bonus-chevron"></i>
    </button>
    <div class="m2-bonus-body">
        <div class="m2-shortcuts-grid">
            <div class="m2-shortcut-card">
                <div class="m2-kbd-combo"><span class="p4-os-badge win">Mouse</span></div>
                <strong>Seleção por "Laço" (Quadrado Azul)</strong>
                <span>Clique em um espaço branco vazio ao lado dos arquivos, segure o botão esquerdo e arraste o mouse desenhando um quadrado azul sobre todos os itens que deseja marcar.</span>
            </div>
            <div class="m2-shortcut-card">
                <div class="m2-kbd-combo"><kbd>Alt</kbd> + <kbd>←</kbd></div>
                <strong>Voltar Pasta Instantaneamente</strong>
                <span>Pressione <code>Alt + Seta para Esquerda</code> no Explorador de Arquivos para voltar à pasta anterior sem nem precisar encostar no mouse!</span>
            </div>
            <div class="m2-shortcut-card" style="grid-column: 1 / -1;">
                <div class="m2-kbd-combo"><span class="p4-os-badge mobile">Regra de Ouro</span></div>
                <strong>Nomes de Pastas Profissionais &amp; Caracteres Proibidos</strong>
                <span>O Windows <strong>proíbe</strong> usar estes 9 caracteres em nomes de arquivos ou pastas: <code>/ \ : * ? " &lt; &gt; |</code> (por isso você nunca pode salvar uma pasta como <em>"03/2026"</em>).<br>
                <strong>Truque de escritório:</strong> use datas no padrão <code>2026-01</code>, <code>2026-02</code>, <code>2026-03</code> (Ano-Mês) — assim o Windows ordena tudo automaticamente em ordem cronológica perfeita!</span>
            </div>
        </div>
    </div>
</div>

<div class="lesson-clip-slot" data-clip-slot="2-2-selecao-atalhos" data-clip-label="Parte 3 — Seleção Múltipla (Shift, Ctrl, Ctrl+A) e Dicas de Nomes"></div>

<hr style="border-color: var(--border-color); margin: 28px 0;">

<div class="hw-trouble-box">
    <div class="lesson-visual-title"><i class="fa-solid fa-screwdriver-wrench"></i> Guia Rápido: Resolução de Problemas no Dia a Dia</div>
    <p class="lesson-visual-lead">Clique no problema para revelar a solução e marque cada passo realizado:</p>

    <div class="hw-accordion">
        <div class="hw-acc-item open">
            <button type="button" class="hw-acc-trigger" data-acc-toggle>
                <span class="hw-acc-title"><i class="fa-solid fa-rotate-left" style="color: #60a5fa;"></i> Arrastei uma pasta inteira para o lugar errado sem querer!</span>
                <span class="hw-acc-meta"><span class="hw-acc-progress">0/2</span> <i class="fa-solid fa-chevron-down hw-acc-chevron"></i></span>
            </button>
            <div class="hw-acc-body">
                <label class="hw-check-item"><input type="checkbox"> <span>Não clique em mais nada — aperte imediatamente <kbd>Ctrl</kbd> + <kbd>Z</kbd> (Desfazer).</span></label>
                <label class="hw-check-item"><input type="checkbox"> <span>O Windows cancela o movimento e devolve a pasta inteira ao local exato de onde ela saiu.</span></label>
            </div>
        </div>

        <div class="hw-acc-item">
            <button type="button" class="hw-acc-trigger" data-acc-toggle>
                <span class="hw-acc-title"><i class="fa-solid fa-clone" style="color: #fbbf24;"></i> O Windows não deixa criar duas pastas com o mesmo nome no mesmo lugar</span>
                <span class="hw-acc-meta"><span class="hw-acc-progress">0/2</span> <i class="fa-solid fa-chevron-down hw-acc-chevron"></i></span>
            </button>
            <div class="hw-acc-body">
                <label class="hw-check-item"><input type="checkbox"> <span>Entenda a regra: dentro de uma mesma pasta, cada subpasta precisa ter um nome único.</span></label>
                <label class="hw-check-item"><input type="checkbox"> <span>Use um nome mais específico (ex.: em vez de duas pastas "Fotos", use <strong>"Fotos_2026-03"</strong> ou <strong>"Fotos de Viagem"</strong>).</span></label>
            </div>
        </div>

        <div class="hw-acc-item">
            <button type="button" class="hw-acc-trigger" data-acc-toggle>
                <span class="hw-acc-title"><i class="fa-regular fa-copy" style="color: #f87171;"></i> Fui selecionar vários arquivos com Ctrl e acabei criando várias cópias!</span>
                <span class="hw-acc-meta"><span class="hw-acc-progress">0/2</span> <i class="fa-solid fa-chevron-down hw-acc-chevron"></i></span>
            </button>
            <div class="hw-acc-body">
                <label class="hw-check-item"><input type="checkbox"> <span>Isso acontece quando o mouse mexe um pouquinho enquanto você segura o <kbd>Ctrl</kbd> (atalho do Windows para duplicar).</span></label>
                <label class="hw-check-item"><input type="checkbox"> <span>Aperte <kbd>Ctrl</kbd> + <kbd>Z</kbd> na hora para desfazer as cópias acidentais (ou apague os arquivos com " - Cópia" no nome).</span></label>
            </div>
        </div>
    </div>
</div>

<div class="hw-trouble-box" style="border-style: dashed; margin-top: 20px;">
    <div class="lesson-visual-title"><i class="fa-solid fa-list-check" style="color: #34d399;"></i> 🧠 Atividade Final — O Desafio da Organização (Marque Conforme Concluir)</div>
    <div class="hw-accordion">
        <div class="hw-acc-item open">
            <button type="button" class="hw-acc-trigger" data-acc-toggle>
                <span class="hw-acc-title"><i class="fa-solid fa-folder-tree" style="color: #818cf8;"></i> Checklist Prático no Computador</span>
                <span class="hw-acc-meta"><span class="hw-acc-progress">0/4</span> <i class="fa-solid fa-chevron-down hw-acc-chevron"></i></span>
            </button>
            <div class="hw-acc-body">
                <label class="hw-check-item"><input type="checkbox"> <span>1. Na Área de Trabalho, crie uma pasta principal chamada <strong>"Organização Pessoal"</strong>.</span></label>
                <label class="hw-check-item"><input type="checkbox"> <span>2. Entre nela e crie três subpastas: <strong>"Finanças"</strong>, <strong>"Estudos"</strong> e <strong>"Lazer"</strong>.</span></label>
                <label class="hw-check-item"><input type="checkbox"> <span>3. Entre na pasta <em>Finanças</em> e crie duas subpastas: <strong>"Contas Pagas"</strong> e <strong>"Contas a Pagar"</strong>.</span></label>
                <label class="hw-check-item"><input type="checkbox"> <span>4. Crie um arquivo de Bloco de Notas chamado <strong>"Conta de Luz"</strong>, arraste-o com o mouse para dentro de <em>Contas a Pagar</em> — e responda ao <strong>Mini-Quiz</strong> abaixo!</span></label>
            </div>
        </div>
    </div>
</div>`
                },
                {
                    id: "2-3",
                    title: "Aula 03: Personalização do desktop e atalhos",
                    duration: "Leitura & Prática (25 min)",
                    videoUrl: "https://www.youtube.com/embed/O6W_3Jv1ihI",
                    quiz: [
                        {
                            question: "O que acontece com o arquivo original quando você apaga um Atalho da Área de Trabalho (jogando-o na Lixeira)?",
                            options: [
                                "O arquivo original é apagado permanentemente junto com o atalho",
                                "O Windows desinstala todos os programas do computador",
                                "O arquivo original continua intacto e seguro na pasta onde está guardado — você apagou apenas o botão de acesso",
                                "A pasta Documentos inteira é excluída automaticamente"
                            ],
                            correctAnswer: 2,
                            explanation: "Regra de Ouro: o atalho é apenas um 'teletransporte' para o arquivo. Apagá-lo não apaga o documento original."
                        },
                        {
                            question: "Qual detalhe visual no ícone permite reconhecer imediatamente que ele é um Atalho?",
                            options: [
                                "Uma pequena setinha azul (ou curva) no canto inferior esquerdo do ícone",
                                "O ícone fica sempre piscando em vermelho",
                                "O nome do arquivo desaparece completamente",
                                "Ele só pode ficar dentro da Lixeira"
                            ],
                            correctAnswer: 0,
                            explanation: "Todo atalho no Windows exibe uma pequena setinha no canto inferior esquerdo do ícone indicando que aponta para o item original."
                        },
                        {
                            question: "Todos os ícones da sua Área de Trabalho sumiram de uma vez. Como recuperá-los rapidamente?",
                            options: [
                                "Formatar o computador imediatamente porque todos os arquivos foram perdidos",
                                "Clicar com o botão direito em um espaço vazio da Área de Trabalho > Exibir > marcar 'Mostrar ícones da área de trabalho'",
                                "Puxar o cabo do monitor da tomada e ligar de novo",
                                "Mudar o Papel de Parede para uma cor sólida branca"
                            ],
                            correctAnswer: 1,
                            explanation: "Normalmente os ícones apenas foram ocultados acidentalmente. Reativar 'Mostrar ícones da área de trabalho' no menu Exibir resolve em segundos."
                        }
                    ],
                    content: `<h2>📘 Apostila – Módulo 2 | Aula 3</h2>
<h3>Tema: Personalização do Desktop e Atalhos</h3>
<p>Imagine chegar ao seu escritório e poder escolher a cor das paredes, o visual da tela e deixar suas ferramentas favoritas ao alcance de um clique. No Windows, você pode fazer exatamente isso! Hoje vamos aprender a deixar o PC com a sua cara e muito mais produtivo.</p>

<hr style="border-color: var(--border-color); margin: 28px 0;">

<h3>🎨 Parte 1 – A Estética (Papel de Parede e Modo Escuro)</h3>
<p>Trabalhar em um ambiente confortável visualmente melhora o foco e reduz o cansaço dos olhos.</p>

<div class="lesson-daily-grid" style="margin-top: 14px;">
    <div class="lesson-daily-card" style="flex-direction: column; gap: 8px;">
        <strong style="font-size: 14.8px; color: #a5b4fc;"><i class="fa-solid fa-image"></i> Tópico 1 — Trocando o Papel de Parede</strong>
        <ol style="padding-left: 18px; margin: 0; font-size: 13.2px; color: var(--text-secondary); line-height: 1.55;">
            <li>Vá para a Área de Trabalho (minimize as janelas).</li>
            <li>Clique com o <strong>Botão Direito</strong> em um espaço vazio.</li>
            <li>Escolha <strong>Personalizar</strong>.</li>
            <li>Em <em>Tela de fundo</em>, escolha uma <strong>Imagem</strong> (ou clique em <em>Procurar</em> para usar uma foto sua) ou uma <strong>Cor Sólida</strong> corporativa.</li>
        </ol>
    </div>
    <div class="lesson-daily-card" style="flex-direction: column; gap: 8px;">
        <strong style="font-size: 14.8px; color: #fbbf24;"><i class="fa-solid fa-moon"></i> Tópico 2 — Ativando o Modo Escuro</strong>
        <p style="font-size: 13.2px; color: var(--text-secondary); line-height: 1.55;">Se você passa muitas horas na frente do PC, telas muito brancas cansam a visão:</p>
        <ul style="padding-left: 18px; margin: 0; font-size: 13.2px; color: var(--text-secondary); line-height: 1.55;">
            <li>Na mesma janela de <strong>Personalizar</strong>, clique em <strong>Cores</strong> no menu lateral.</li>
            <li>Mude <em>"Escolher seu modo"</em> de Claro para <strong>Escuro</strong> — janelas e menus ficam em tons escuros muito mais confortáveis!</li>
        </ul>
    </div>
</div>

<div class="m2a3-sim-box" id="m2a3-theme-sim">
    <div class="lesson-visual-title"><i class="fa-solid fa-sliders"></i> Mini Simulador de Personalização do Windows</div>
    <p class="lesson-visual-lead">Teste em tempo real trocar o <strong>Papel de Parede</strong> e alternar entre <strong>Modo Claro</strong> e <strong>Modo Escuro</strong>:</p>

    <div class="m2a3-theme-controls">
        <div class="m2a3-wp-btns">
            <button type="button" class="m2a3-wp-btn active" data-wp="paisagem"><i class="fa-solid fa-mountain-sun"></i> Paisagem</button>
            <button type="button" class="m2a3-wp-btn" data-wp="gradiente"><i class="fa-solid fa-wand-magic-sparkles"></i> Gradiente Moderno</button>
            <button type="button" class="m2a3-wp-btn" data-wp="solida"><i class="fa-solid fa-briefcase"></i> Cor Sólida Corporativa</button>
        </div>

        <label class="m2a3-switch-wrap" for="m2a3-dark-switch">
            <span class="m2a3-switch-label" id="m2a3-mode-text"><i class="fa-solid fa-moon"></i> Modo Escuro</span>
            <span class="m2a3-switch">
                <input type="checkbox" id="m2a3-dark-switch" checked>
                <span class="m2a3-slider"></span>
            </span>
        </label>
    </div>

    <div class="m2a3-mock-screen wp-paisagem is-dark" id="m2a3-mock-screen">
        <div class="m2a3-mock-win">
            <div class="m2a3-mock-win-top">
                <span><i class="fa-solid fa-gear"></i> Configurações — Personalização</span>
                <span class="m2a3-mock-dots">─ ▢ ✕</span>
            </div>
            <div class="m2a3-mock-win-body">
                <strong>Pré-visualização do Tema</strong>
                <p id="m2a3-theme-hint">Modo Escuro ativo: menos brilho branco, ideal para leitura prolongada e uso à noite.</p>
            </div>
        </div>
        <div class="m2a3-mock-tb">
            <i class="fa-brands fa-windows" style="color:#60a5fa;"></i>
            <span class="m2a3-mock-tb-pill"><i class="fa-solid fa-gear"></i> Configurações</span>
            <span style="margin-left:auto; font-size:11px; opacity:0.85;">19:45</span>
        </div>
    </div>
</div>

<div class="lesson-clip-slot" data-clip-slot="2-3-personalizacao" data-clip-label="Parte 1 — Personalização de Papel de Parede e Modo Escuro"></div>

<hr style="border-color: var(--border-color); margin: 28px 0;">

<h3>🔗 Parte 2 – O Poder dos Atalhos (A Setinha Azul)</h3>
<p>Um <strong>Atalho</strong> funciona como um "teletransporte": o arquivo original continua seguro na sua pasta, mas você cria um botão na Área de Trabalho para abri-lo em 1 segundo. <strong>Todo atalho tem uma pequena setinha azul no canto do ícone.</strong></p>
<p><strong>Como criar um atalho:</strong> Clique com o <strong>Botão Direito</strong> no arquivo ou pasta original → <strong>Enviar para</strong> → <strong>Área de Trabalho (criar atalho)</strong>.</p>

<div class="m2-sim-box" id="m2a3-shortcut-sim">
    <div class="lesson-visual-title"><i class="fa-solid fa-shield-halved"></i> Simulador Interativo: Atalho vs. Arquivo Original</div>
    <p class="lesson-visual-lead">Teste apagar o atalho abaixo para perder de vez o medo de deletar um atalho sem querer:</p>

    <div class="m2-sim-folders">
        <div class="m2-folder-panel" id="m2a3-orig-panel">
            <div class="m2-folder-head"><i class="fa-solid fa-folder-open" style="color: #34d399;"></i> Pasta Documentos (Arquivo Original)</div>
            <div class="m2-folder-body" id="m2a3-orig-body" style="flex-direction: column;">
                <div class="m2-file-chip" id="m2a3-orig-file">
                    <i class="fa-solid fa-file-excel" style="color: #34d399;"></i>
                    <strong>Planilha_Clientes.xlsx</strong>
                </div>
                <span class="m2a3-safe-badge" id="m2a3-safe-badge" style="display: none;"><i class="fa-solid fa-circle-check"></i> INTACTO E SEGURO!</span>
            </div>
        </div>

        <div class="m2-sim-arrow"><i class="fa-solid fa-link"></i></div>

        <div class="m2-folder-panel" id="m2a3-desk-panel">
            <div class="m2-folder-head"><i class="fa-solid fa-desktop" style="color: #60a5fa;"></i> Área de Trabalho (Atalho)</div>
            <div class="m2-folder-body" id="m2a3-desk-body">
                <div class="m2-file-chip m2a3-shortcut-chip" id="m2a3-shortcut-file">
                    <span class="m2a3-icon-badge-wrap">
                        <i class="fa-solid fa-file-excel" style="color: #34d399; font-size: 18px;"></i>
                        <span class="m2a3-blue-arrow" title="Setinha azul de Atalho">↗</span>
                    </span>
                    <strong>Planilha_Clientes — Atalho</strong>
                </div>
            </div>
        </div>
    </div>

    <div class="m2-sim-actions">
        <button type="button" class="btn btn-secondary btn-sm" id="m2a3-btn-del-sc" style="border-color: #ef4444; color: #fca5a5;">
            <i class="fa-solid fa-trash-can"></i> Apagar Atalho (Jogar na Lixeira)
        </button>
        <button type="button" class="btn btn-secondary btn-sm" id="m2a3-btn-reset-sc">
            <i class="fa-solid fa-rotate-left"></i> Restaurar Simulação
        </button>
    </div>

    <div class="m2-sim-feedback" id="m2a3-sc-feedback">
        <i class="fa-solid fa-circle-info" style="color: #60a5fa;"></i> Repare na <strong>setinha azul (↗)</strong> no canto do ícone à direita. Clique em <strong>Apagar Atalho</strong> para ver o que acontece com o arquivo original!
    </div>
</div>

<div class="lesson-clip-slot" data-clip-slot="2-3-atalhos" data-clip-label="Parte 2 — Como Criar e Reconhecer Atalhos (Setinha Azul)"></div>

<hr style="border-color: var(--border-color); margin: 28px 0;">

<h3>📌 Parte 3 – Fixando na Barra de Tarefas</h3>
<p>Mesmo com o Word ou o navegador aberto em tela cheia, a <strong>Barra de Tarefas</strong> continua sempre visível lá embaixo. Para fixar um programa: abra o <strong>Menu Iniciar</strong> → clique com o <strong>Botão Direito</strong> no programa → escolha <strong>Fixar na barra de tarefas</strong>.</p>

<div class="m2a3-pin-box" id="m2a3-pin-sim">
    <div class="lesson-visual-title"><i class="fa-solid fa-thumbtack"></i> Demonstração Interativa: Fixar Programas na Barra</div>
    <p class="lesson-visual-lead">Clique nos botões abaixo para fixar (ou desafixar) aplicativos na Barra de Tarefas simulada e veja a numeração deles:</p>

    <div class="m2-sim-actions">
        <button type="button" class="btn btn-primary btn-sm" data-pin-app="calc"><i class="fa-solid fa-plus"></i> Fixar Calculadora</button>
        <button type="button" class="btn btn-primary btn-sm" data-pin-app="browser"><i class="fa-solid fa-plus"></i> Fixar Navegador</button>
        <button type="button" class="btn btn-secondary btn-sm" data-pin-app="notes"><i class="fa-solid fa-plus"></i> Fixar Bloco de Notas</button>
    </div>

    <div class="m2a3-live-taskbar" id="m2a3-live-taskbar">
        <span class="m2a3-tb-start"><i class="fa-brands fa-windows"></i></span>
        <div class="m2a3-tb-pins" id="m2a3-tb-pins">
            <span class="m2a3-pinned-app" title="Win + 1"><small>1</small><i class="fa-solid fa-folder" style="color:#fbbf24;"></i> Explorador</span>
        </div>
        <span class="m2a3-tb-clock">19:50</span>
    </div>
</div>

<div class="m2-bonus-box" id="m2a3-bonus-box">
    <button type="button" class="m2-bonus-trigger" id="m2a3-bonus-toggle">
        <span><i class="fa-solid fa-rocket" style="color: #fbbf24;"></i> <strong>🚀 Bônus: Modo Produtividade</strong> <small>(Truques de Desktop — clique para revelar)</small></span>
        <i class="fa-solid fa-chevron-down m2-bonus-chevron"></i>
    </button>
    <div class="m2-bonus-body">
        <div class="m2-shortcuts-grid">
            <div class="m2-shortcut-card">
                <div class="m2-kbd-combo"><kbd>Win</kbd> + <kbd>D</kbd></div>
                <strong>Mostrar Área de Trabalho na Hora</strong>
                <span>Minimiza TODAS as janelas abertas de uma vez só para você ver o Desktop. Aperte de novo e todas voltam!</span>
            </div>
            <div class="m2-shortcut-card">
                <div class="m2-kbd-combo"><kbd>Win</kbd> + <kbd>1</kbd> / <kbd>2</kbd> / <kbd>3</kbd></div>
                <strong>Abrir Programas Fixados Sem Mouse</strong>
                <span>Abre instantaneamente o 1º, 2º ou 3º programa fixado na Barra de Tarefas lá embaixo (conforme a ordem dos ícones!).</span>
            </div>
            <div class="m2-shortcut-card">
                <div class="m2-kbd-combo"><kbd>Ctrl</kbd> + <code>Rodinha do Mouse</code></div>
                <strong>Redimensionar Ícones do Desktop</strong>
                <span>Na Área de Trabalho, segure <code>Ctrl</code> e gire a rodinha (Scroll) do mouse para aumentar ou diminuir o tamanho dos ícones na hora.</span>
            </div>
            <div class="m2-shortcut-card">
                <div class="m2-kbd-combo"><span class="p4-os-badge mobile">🌙 Conforto Visual</span></div>
                <strong>Ative a "Luz Noturna" do Windows</strong>
                <span>Em <em>Configurações → Sistema → Tela → Luz Noturna</em>, o Windows aplica um filtro suave que reduz a luz azul e descansa os olhos à noite.</span>
            </div>
        </div>
    </div>
</div>

<div class="lesson-clip-slot" data-clip-slot="2-3-barra-tarefas" data-clip-label="Parte 3 — Fixando Programas e Truques de Produtividade"></div>

<hr style="border-color: var(--border-color); margin: 28px 0;">

<div class="hw-trouble-box">
    <div class="lesson-visual-title"><i class="fa-solid fa-screwdriver-wrench"></i> Guia Rápido: Resolução de Problemas no Dia a Dia</div>
    <p class="lesson-visual-lead">Clique no problema para revelar o passo a passo e marque cada verificação feita:</p>

    <div class="hw-accordion">
        <div class="hw-acc-item open">
            <button type="button" class="hw-acc-trigger" data-acc-toggle>
                <span class="hw-acc-title"><i class="fa-solid fa-eye-slash" style="color: #f87171;"></i> Meus ícones da Área de Trabalho sumiram todos de uma vez!</span>
                <span class="hw-acc-meta"><span class="hw-acc-progress">0/2</span> <i class="fa-solid fa-chevron-down hw-acc-chevron"></i></span>
            </button>
            <div class="hw-acc-body">
                <label class="hw-check-item"><input type="checkbox"> <span>Calma: seus arquivos não foram apagados — os ícones apenas foram ocultados acidentalmente.</span></label>
                <label class="hw-check-item"><input type="checkbox"> <span>Clique com o botão direito em um espaço vazio da Área de Trabalho → <strong>Exibir</strong> → marque <strong>Mostrar ícones da área de trabalho</strong>.</span></label>
            </div>
        </div>

        <div class="hw-acc-item">
            <button type="button" class="hw-acc-trigger" data-acc-toggle>
                <span class="hw-acc-title"><i class="fa-solid fa-image" style="color: #fbbf24;"></i> Coloquei uma foto de Papel de Parede, mas ficou embaçada ou cortada</span>
                <span class="hw-acc-meta"><span class="hw-acc-progress">0/2</span> <i class="fa-solid fa-chevron-down hw-acc-chevron"></i></span>
            </button>
            <div class="hw-acc-body">
                <label class="hw-check-item"><input type="checkbox"> <span>Isso ocorre quando a foto tem resolução menor que o monitor. Abra <strong>Personalizar → Tela de fundo</strong>.</span></label>
                <label class="hw-check-item"><input type="checkbox"> <span>Em <em>"Escolher um ajuste para a imagem"</em>, teste trocar de <strong>Preencher</strong> para <strong>Ajustar</strong> ou <strong>Centralizar</strong>.</span></label>
            </div>
        </div>

        <div class="hw-acc-item">
            <button type="button" class="hw-acc-trigger" data-acc-toggle>
                <span class="hw-acc-title"><i class="fa-solid fa-arrows-up-down-left-right" style="color: #60a5fa;"></i> A Barra de Tarefas foi parar na lateral ou no topo da tela!</span>
                <span class="hw-acc-meta"><span class="hw-acc-progress">0/3</span> <i class="fa-solid fa-chevron-down hw-acc-chevron"></i></span>
            </button>
            <div class="hw-acc-body">
                <label class="hw-check-item"><input type="checkbox"> <span>Clique com o botão direito em um espaço vazio da Barra de Tarefas e desmarque <strong>Bloquear a barra de tarefas</strong>.</span></label>
                <label class="hw-check-item"><input type="checkbox"> <span>Clique na barra, segure o botão esquerdo apertado e arraste-a de volta para a parte inferior da tela.</span></label>
                <label class="hw-check-item"><input type="checkbox"> <span>Clique com o botão direito novamente e marque <strong>Bloquear a barra de tarefas</strong> para ela não sair do lugar.</span></label>
            </div>
        </div>
    </div>
</div>

<div class="hw-trouble-box" style="border-style: dashed; margin-top: 20px;">
    <div class="lesson-visual-title"><i class="fa-solid fa-list-check" style="color: #34d399;"></i> 🧠 Atividade Final da Aula (Mão na Massa — Marque Conforme Concluir)</div>
    <div class="hw-accordion">
        <div class="hw-acc-item open">
            <button type="button" class="hw-acc-trigger" data-acc-toggle>
                <span class="hw-acc-title"><i class="fa-solid fa-wand-magic-sparkles" style="color: #818cf8;"></i> Checklist Prático no Computador</span>
                <span class="hw-acc-meta"><span class="hw-acc-progress">0/4</span> <i class="fa-solid fa-chevron-down hw-acc-chevron"></i></span>
            </button>
            <div class="hw-acc-body">
                <label class="hw-check-item"><input type="checkbox"> <span>1. Altere o <strong>Papel de Parede</strong> do seu computador e teste ativar o <strong>Modo Escuro</strong> em Personalização → Cores.</span></label>
                <label class="hw-check-item"><input type="checkbox"> <span>2. Crie uma pasta chamada <strong>"Projetos"</strong> dentro de <em>Documentos</em> e crie um <strong>Atalho</strong> dela na Área de Trabalho.</span></label>
                <label class="hw-check-item"><input type="checkbox"> <span>3. Encontre o <strong>Bloco de Notas</strong> no Menu Iniciar e fixe-o na sua <strong>Barra de Tarefas</strong>.</span></label>
                <label class="hw-check-item"><input type="checkbox"> <span>4. Exclua o atalho da Área de Trabalho e confira que a pasta original <em>Projetos</em> continua intacta em Documentos — depois responda ao <strong>Mini-Quiz</strong> abaixo!</span></label>
            </div>
        </div>
    </div>
</div>`
                },
                {
                    id: "2-4",
                    title: "Aula 04: Armazenamento Móvel (Uso Seguro de Pen Drives)",
                    duration: "Leitura & Prática (25 min)",
                    videoUrl: "https://www.youtube.com/embed/XOZEj7YUVTg",
                    quiz: [
                        {
                            question: "Qual é a principal diferença entre um Pen Drive e um HD Externo?",
                            options: [
                                "O Pen Drive é compacto (memória Flash) ideal para documentos do dia a dia; o HD Externo é maior e tem altíssima capacidade para backups completos",
                                "O Pen Drive só funciona sem energia elétrica e o HD Externo só salva arquivos de música",
                                "O HD Externo não usa cabo USB e cabe dentro de uma carteira de bolso",
                                "Não existe diferença: ambos têm sempre exatamente o mesmo tamanho e capacidade"
                            ],
                            correctAnswer: 0,
                            explanation: "Pen Drives são ultraportáteis para o dia a dia (textos, PDFs, fotos); já HDs Externos armazenam grandes volumes e backups inteiros."
                        },
                        {
                            question: "Você arrastou um Atalho (com setinha azul) da Área de Trabalho para o Pen Drive e foi imprimir na gráfica. O que vai acontecer?",
                            options: [
                                "O documento abrirá ainda mais rápido no computador da gráfica",
                                "O arquivo NÃO vai abrir, pois você copiou apenas o caminho/atalho e o documento original ficou no seu PC em casa",
                                "A impressora puxa o arquivo automaticamente pela internet",
                                "O Windows converte o atalho em PDF sozinho"
                            ],
                            correctAnswer: 1,
                            explanation: "Nunca copie atalhos para o Pen Drive! Copie sempre o arquivo original (sem setinha azul) para que ele abra em qualquer computador."
                        },
                        {
                            question: "Ao conectar o Pen Drive, apareceu o aviso: 'É necessário formatar o disco antes de usá-lo'. O que significa 'Formatar'?",
                            options: [
                                "Deixar o texto do currículo mais bonito e alinhado",
                                "Aumentar a velocidade da porta USB do computador",
                                "APAGAR TUDO o que está salvo dentro do Pen Drive — por isso nunca clique em Formatar se houver arquivos importantes!",
                                "Ejetar o Pen Drive com segurança"
                            ],
                            correctAnswer: 2,
                            explanation: "Formatar limpa completamente o disco. Se esse aviso surgir, clique em Cancelar e teste outra porta USB ou outro computador antes de qualquer coisa."
                        }
                    ],
                    content: `<h2>📘 Apostila – Módulo 2 | Aula 4</h2>
<h3>Tema: Armazenamento Móvel (Uso Seguro de Pen Drives e HDs Externos)</h3>
<p>Até agora, aprendemos a organizar arquivos dentro do nosso computador. Mas e quando precisamos levar um currículo para a gráfica, entregar uma apresentação ou fazer backup (cópia de segurança) das fotos? Para isso usamos o <strong>Armazenamento Móvel</strong>.</p>

<hr style="border-color: var(--border-color); margin: 28px 0;">

<h3>💾 Parte 1 – Pen Drive vs. HD Externo</h3>
<p>Os dois guardam arquivos fora do computador e conectam via USB — compare o perfil ideal de cada um:</p>

<div class="p4-os-grid">
    <div class="p4-os-card win">
        <div class="p4-os-top">
            <span class="p4-os-svg win"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="7" y="2" width="10" height="6" rx="1"/><path d="M5 8h14v10a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4V8z"/><line x1="10" y1="5" x2="10" y2="5.01"/><line x1="14" y1="5" x2="14" y2="5.01"/></svg></span>
            <span class="p4-os-badge win">Portátil / Dia a Dia</span>
        </div>
        <h4>Pen Drive (Memória Flash)</h4>
        <p>Pequeno, leve e cabe no bolso ou chaveiro. Usa memória Flash (semelhante à do celular). Perfeito para levar <strong>currículos, PDFs, planilhas e fotos do dia a dia</strong>.</p>
    </div>

    <div class="p4-os-card linux">
        <div class="p4-os-top">
            <span class="p4-os-svg linux"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><line x1="2" y1="14" x2="22" y2="14"/><circle cx="7" cy="17" r="1" fill="currentColor"/><circle cx="11" cy="17" r="1" fill="currentColor"/></svg></span>
            <span class="p4-os-badge linux">Alta Capacidade / Backup Completo</span>
        </div>
        <h4>HD Externo (Unidade Portátil)</h4>
        <p>É um disco de armazenamento em uma caixinha com cabo USB e <strong>capacidade gigantesca</strong> (500 GB, 1 TB ou mais). Ideal para fazer <strong>backup completo do PC</strong> e guardar milhares de vídeos.</p>
    </div>
</div>

<div class="lesson-clip-slot" data-clip-slot="2-4-pendrive-hd" data-clip-label="Parte 1 — Diferença entre Pen Drive e HD Externo"></div>

<hr style="border-color: var(--border-color); margin: 28px 0;">

<h3>🔌 Parte 2 – Como Conectar e Encontrar no "Este Computador"</h3>
<p>Ao espetar o Pen Drive na porta USB, abra o <strong>Explorador de Arquivos → Este Computador</strong>. O computador é o <strong>Disco Local (C:)</strong> e o Pen Drive aparece automaticamente ao lado com uma nova letra (como <strong>E:</strong> ou <strong>F:</strong>).</p>

<div class="m2a4-thispc-box" id="m2a4-thispc-sim">
    <div class="m2a4-thispc-top">
        <div>
            <strong><i class="fa-solid fa-computer" style="color: #60a5fa;"></i> Este Computador — Unidades e Dispositivos</strong>
        </div>
        <button type="button" class="btn btn-primary btn-sm" id="m2a4-btn-plug">
            <i class="fa-brands fa-usb"></i> 🔌 Simular Conexão do Pen Drive
        </button>
    </div>

    <div class="m2a4-drives-grid" id="m2a4-drives-grid">
        <div class="m2a4-drive-card">
            <div class="m2a4-drive-icon pc"><i class="fa-solid fa-hard-drive"></i></div>
            <div class="m2a4-drive-info">
                <strong>Disco Local (C:)</strong>
                <div class="m2a4-drive-bar"><div class="m2a4-drive-fill" style="width: 52%;"></div></div>
                <small>114 GB livres de 237 GB (Seu Computador)</small>
            </div>
        </div>

        <div class="m2a4-drive-card usb" id="m2a4-usb-drive" style="display: none;">
            <div class="m2a4-drive-icon usb"><i class="fa-brands fa-usb"></i></div>
            <div class="m2a4-drive-info">
                <strong>Pen Drive SanDisk (E:)</strong>
                <div class="m2a4-drive-bar"><div class="m2a4-drive-fill usb" style="width: 18%;"></div></div>
                <small>26,2 GB livres de 32 GB • Nova letra atribuída!</small>
            </div>
        </div>
    </div>

    <div class="m2-sim-feedback" id="m2a4-plug-feedback">
        <i class="fa-solid fa-circle-info" style="color: #60a5fa;"></i> Por enquanto aparece apenas o disco interno do PC (<code>C:</code>). Clique em <strong>Simular Conexão do Pen Drive</strong> acima!
    </div>
</div>

<div class="lesson-clip-slot" data-clip-slot="2-4-conectar-usb" data-clip-label="Parte 2 — Localizando o Pen Drive em Este Computador"></div>

<hr style="border-color: var(--border-color); margin: 28px 0;">

<h3>🚚 Parte 3 – Copiando Arquivos e o Perigo dos Atalhos</h3>
<p>Para enviar arquivos ao Pen Drive, use <strong>Copiar e Colar</strong> (<kbd>Ctrl</kbd>+<kbd>C</kbd> / <kbd>Ctrl</kbd>+<kbd>V</kbd>) ou clique com o botão direito no arquivo → <strong>Enviar para → Nome do Pen Drive</strong>. Mas cuidado com o erro nº 1 dos iniciantes:</p>

<div class="m2-sim-box" id="m2a4-grafica-sim">
    <div class="lesson-visual-title"><i class="fa-solid fa-print"></i> Simulador: Teste na Gráfica — Arquivo Original vs. Atalho</div>
    <p class="lesson-visual-lead">Imagine que você vai imprimir seu currículo na gráfica. Escolha qual item você colocou no Pen Drive e veja o resultado no PC da gráfica:</p>

    <div class="m2-sim-actions">
        <button type="button" class="btn btn-secondary btn-sm" data-grafica-test="atalho" style="border-color: #ef4444; color: #fca5a5;">
            <i class="fa-solid fa-arrow-up-right-from-square"></i> Levar o Atalho (com setinha azul ↗)
        </button>
        <button type="button" class="btn btn-primary btn-sm" data-grafica-test="original" style="background: #10b981;">
            <i class="fa-solid fa-file-pdf"></i> Levar o Arquivo Original (Curriculo.pdf)
        </button>
    </div>

    <div class="m2a4-grafica-screen" id="m2a4-grafica-screen">
        <i class="fa-solid fa-desktop" style="color: #94a3b8;"></i>
        <span>Escolha uma das opções acima para testar abrir o Pen Drive no computador da gráfica!</span>
    </div>
</div>

<div class="m2-bonus-box" id="m2a4-bonus-box">
    <button type="button" class="m2-bonus-trigger" id="m2a4-bonus-toggle">
        <span><i class="fa-solid fa-rocket" style="color: #fbbf24;"></i> <strong>🚀 Bônus: Modo Produtividade e Segurança</strong> <small>(Nuvem, PCs Públicos e Ejeção Rápida)</small></span>
        <i class="fa-solid fa-chevron-down m2-bonus-chevron"></i>
    </button>
    <div class="m2-bonus-body">
        <div class="m2-shortcuts-grid">
            <div class="m2-shortcut-card">
                <div class="m2-kbd-combo"><span class="p4-os-badge win">☁️ Nuvem</span></div>
                <strong>Backup na Nuvem (Google Drive / OneDrive)</strong>
                <span>Além do Pen Drive, salve cópias importantes na nuvem! Se o Pen Drive quebrar, queimar ou sumir, seus documentos continuam salvos e acessíveis até pelo celular.</span>
            </div>
            <div class="m2-shortcut-card">
                <div class="m2-kbd-combo"><span class="p4-os-badge mobile">🛡️ Proteção</span></div>
                <strong>Cuidado em Gráficas e PCs Públicos</strong>
                <span>Computadores de uso público costumam ter vírus de Pen Drive. Evite clicar em arquivos desconhecidos lá e mantenha o antivírus do seu PC sempre ativo ao voltar para casa.</span>
            </div>
            <div class="m2-shortcut-card" style="grid-column: 1 / -1;">
                <div class="m2-kbd-combo"><span class="p4-os-badge linux">⚡ Atalho Rápido</span></div>
                <strong>Outro Jeito Fácil de Ejetar</strong>
                <span>Não achou o ícone perto do relógio? Abra <strong>Este Computador</strong>, clique com o <strong>Botão Direito</strong> direto em cima do ícone do seu Pen Drive e escolha <strong>Ejetar</strong>!</span>
            </div>
        </div>
    </div>
</div>

<div class="lesson-clip-slot" data-clip-slot="2-4-grafica-atalho" data-clip-label="Parte 3 — Erro do Atalho no Pen Drive e Dicas de Segurança"></div>

<hr style="border-color: var(--border-color); margin: 28px 0;">

<h3>🛑 Parte 4 – Simulador da Bandeja do Windows (Ejetar com Segurança)</h3>
<p><strong>NUNCA puxe o Pen Drive da porta USB sem ejetar!</strong> Pratique o passo a passo real no canto direito da Barra de Tarefas simulada abaixo:</p>

<div class="m2a4-eject-box" id="m2a4-eject-sim">
    <div class="m2a4-eject-stage">
        <div class="m2a4-eject-toast" id="m2a4-eject-toast" style="display: none;">
            <i class="fa-solid fa-circle-check"></i>
            <div>
                <strong>✅ O hardware pode ser removido com segurança</strong>
                <span>O dispositivo <em>Pen Drive SanDisk (E:)</em> já pode ser desconectado da porta USB com segurança.</span>
            </div>
        </div>

        <div class="m2a4-usb-menu" id="m2a4-usb-menu" style="display: none;">
            <div class="m2a4-usb-menu-title">Remover Hardware e Ejetar Mídia com Segurança</div>
            <button type="button" class="m2a4-eject-action" id="m2a4-btn-do-eject">
                <i class="fa-solid fa-eject"></i> Ejetar Pen Drive SanDisk (E:)
            </button>
        </div>

        <div class="m2a4-hidden-tray" id="m2a4-hidden-tray" style="display: none;">
            <span class="m2a4-tray-dummy"><i class="fa-solid fa-shield-halved" style="color:#60a5fa;"></i></span>
            <button type="button" class="m2a4-usb-icon-btn pulse" id="m2a4-usb-tray-btn" title="Clique para Ejetar USB">
                <i class="fa-brands fa-usb"></i>
            </button>
        </div>

        <div class="m2a4-eject-guide" id="m2a4-eject-guide">
            👉 <strong>Passo 1:</strong> Clique na setinha para cima <strong>(⌃)</strong> perto do relógio na barra abaixo para revelar o ícone de USB!
        </div>
    </div>

    <div class="m2a4-mini-taskbar">
        <button type="button" class="btn btn-secondary btn-sm" id="m2a4-btn-replug" style="display: none; padding: 4px 10px; font-size: 11.5px;">
            <i class="fa-solid fa-rotate-left"></i> Reconectar Pen Drive
        </button>
        <div class="m2a4-tray-right">
            <button type="button" class="m2a4-chevron-btn pulse" id="m2a4-tray-toggle" title="Mostrar ícones ocultos">
                <i class="fa-solid fa-chevron-up"></i>
            </button>
            <i class="fa-solid fa-wifi" style="color:#cbd5e1; font-size:12px;"></i>
            <i class="fa-solid fa-volume-high" style="color:#cbd5e1; font-size:12px;"></i>
            <span class="m2a4-clock">20:15</span>
        </div>
    </div>
</div>

<div class="lesson-clip-slot" data-clip-slot="2-4-remocao-segura" data-clip-label="Parte 4 — Como Ejetar o Pen Drive com Segurança"></div>

<hr style="border-color: var(--border-color); margin: 28px 0;">

<div class="hw-trouble-box">
    <div class="lesson-visual-title"><i class="fa-solid fa-screwdriver-wrench"></i> Guia Rápido: Resolução de Problemas no Dia a Dia</div>
    <p class="lesson-visual-lead">Clique no problema para abrir a solução e marque cada passo realizado:</p>

    <div class="hw-accordion">
        <div class="hw-acc-item p4-acc-danger open">
            <button type="button" class="hw-acc-trigger" data-acc-toggle>
                <span class="hw-acc-title"><i class="fa-solid fa-triangle-exclamation" style="color: #ef4444;"></i> Apareceu: "É necessário formatar o disco antes de usá-lo"</span>
                <span class="hw-acc-meta"><span class="hw-acc-progress">0/3</span> <i class="fa-solid fa-chevron-down hw-acc-chevron"></i></span>
            </button>
            <div class="hw-acc-body">
                <div class="p3-alert-danger" style="margin-bottom: 6px;">
                    <i class="fa-solid fa-hand"></i>
                    <div>
                        <strong>NUNCA CLIQUE EM "FORMATAR" SE TIVER ARQUIVOS IMPORTANTES!</strong>
                        <p>Formatar significa <strong>APAGAR TUDO</strong> o que existe dentro do Pen Drive. Esse aviso geralmente surge quando ele foi puxado sem ejetar no passado.</p>
                    </div>
                </div>
                <label class="hw-check-item"><input type="checkbox"> <span>Clique imediatamente em <strong>Cancelar</strong> (ou feche o aviso no X).</span></label>
                <label class="hw-check-item"><input type="checkbox"> <span>Tente conectar o Pen Drive em <strong>outra porta USB</strong> (de preferência atrás do gabinete).</span></label>
                <label class="hw-check-item"><input type="checkbox"> <span>Teste em outro computador para recuperar os arquivos antes de pensar em formatar.</span></label>
            </div>
        </div>

        <div class="hw-acc-item">
            <button type="button" class="hw-acc-trigger" data-acc-toggle>
                <span class="hw-acc-title"><i class="fa-solid fa-lock" style="color: #fbbf24;"></i> Tento ejetar, mas o Windows diz: "O dispositivo está em uso"</span>
                <span class="hw-acc-meta"><span class="hw-acc-progress">0/2</span> <i class="fa-solid fa-chevron-down hw-acc-chevron"></i></span>
            </button>
            <div class="hw-acc-body">
                <label class="hw-check-item"><input type="checkbox"> <span>Feche todos os arquivos (Word, PDF, fotos) e janelas do Explorador que estejam mostrando o Pen Drive e tente ejetar de novo.</span></label>
                <label class="hw-check-item"><input type="checkbox"> <span>Se continuar travado, desligue o computador completamente pelo Menu Iniciar e só então retire o Pen Drive.</span></label>
            </div>
        </div>
    </div>
</div>

<div class="hw-trouble-box" style="border-style: dashed; margin-top: 20px;">
    <div class="lesson-visual-title"><i class="fa-solid fa-list-check" style="color: #34d399;"></i> 🧠 Atividade Final da Aula (Mão na Massa — Marque Conforme Concluir)</div>
    <div class="hw-accordion">
        <div class="hw-acc-item open">
            <button type="button" class="hw-acc-trigger" data-acc-toggle>
                <span class="hw-acc-title"><i class="fa-brands fa-usb" style="color: #818cf8;"></i> Checklist Prático no Computador</span>
                <span class="hw-acc-meta"><span class="hw-acc-progress">0/5</span> <i class="fa-solid fa-chevron-down hw-acc-chevron"></i></span>
            </button>
            <div class="hw-acc-body">
                <label class="hw-check-item"><input type="checkbox"> <span>1. Conecte um Pen Drive na porta USB do computador.</span></label>
                <label class="hw-check-item"><input type="checkbox"> <span>2. Abra o <strong>Este Computador</strong> e descubra qual Letra (ex.: <code>E:</code> ou <code>F:</code>) o Windows deu para ele.</span></label>
                <label class="hw-check-item"><input type="checkbox"> <span>3. Crie um arquivo de Bloco de Notas na Área de Trabalho chamado <strong>"Teste de Backup"</strong>.</span></label>
                <label class="hw-check-item"><input type="checkbox"> <span>4. Copie esse arquivo original e Cole dentro do seu Pen Drive.</span></label>
                <label class="hw-check-item"><input type="checkbox"> <span>5. Feche a janela, faça a <strong>Remoção Segura (Ejetar)</strong> antes de desconectar — e responda ao <strong>Mini-Quiz</strong> abaixo!</span></label>
            </div>
        </div>
    </div>
</div>`
                },
                {
                    id: "2-5",
                    title: "Aula 05: Tipos de Arquivos e Extensões (PDF, JPG, DOCX)",
                    duration: "Leitura & Prática (25 min)",
                    videoUrl: "https://www.youtube.com/embed/o1FiPSv60aY",
                    quiz: [
                        {
                            question: "Por que a Regra de Ouro recomenda enviar currículos e contratos sempre no formato .PDF?",
                            options: [
                                "Porque o PDF muda automaticamente as cores e o texto do documento",
                                "Porque o PDF 'congela' a formatação e abre exatamente igual em qualquer computador ou celular",
                                "Porque arquivos .docx não funcionam em nenhum computador com Windows",
                                "Porque o PDF transforma textos em música .mp3"
                            ],
                            correctAnswer: 1,
                            explanation: "O PDF preserva fontes, margens e layout idênticos em qualquer PC ou celular, evitando que seu currículo chegue bagunçado no RH."
                        },
                        {
                            question: "Qual é a principal diferença visual entre uma imagem .JPG e uma imagem .PNG?",
                            options: [
                                "O .PNG suporta fundo transparente (muito usado em logotipos e selos), enquanto o .JPG usa fundo sólido (como fotos comuns)",
                                "O .JPG serve apenas para áudios e o .PNG serve apenas para vídeos",
                                "O .PNG só abre em celulares e o .JPG só abre em impressoras",
                                "Não existe diferença alguma entre os dois formatos"
                            ],
                            correctAnswer: 0,
                            explanation: "O formato .PNG preserva alta nitidez e aceita fundo transparente (essencial para logotipos), já o .JPG é o padrão leve das fotos do dia a dia."
                        },
                        {
                            question: "Você recebeu um e-mail com o título 'Veja as fotos da festa' e o anexo 'Fotos_da_Festa.exe'. O que isso indica?",
                            options: [
                                "É uma foto em altíssima resolução pronta para abrir",
                                "É um documento PDF congelado para impressão",
                                "É extremamente suspeito (provável vírus!), pois fotos terminam em .jpg/.png e .exe é um programa executável",
                                "É um arquivo de música MP3 renomeado"
                            ],
                            correctAnswer: 2,
                            explanation: "Uma foto nunca termina em .exe! Arquivos .exe executam/instalam programas e são o principal disfarce usado para instalar vírus."
                        }
                    ],
                    content: `<h2>📘 Apostila – Módulo 2 | Aula 5</h2>
<h3>Tema: Tipos de Arquivos e Extensões (PDF, JPG, DOCX)</h3>
<p>Como o Windows sabe se deve abrir um arquivo no Word, no visualizador de fotos ou no player de vídeo? Ele descobre lendo o <strong>"sobrenome"</strong> do arquivo, que na informática chamamos de <strong>Extensão</strong>.</p>

<hr style="border-color: var(--border-color); margin: 28px 0;">

<h3>🏷️ Parte 1 – Anatomia Interativa do Arquivo (Nome e Sobrenome)</h3>
<p>Todo arquivo tem um nome (que você escolhe) e uma extensão (separada por um ponto). <strong>Clique em cada parte</strong> abaixo e depois faça o teste de apagar a extensão!</p>

<div class="m2a5-anatomy-box" id="m2a5-anatomy-sim">
    <div class="m2a5-file-preview">
        <div class="m2a5-file-icon-big word" id="m2a5-big-icon">
            <i class="fa-solid fa-file-word"></i>
        </div>
        <div class="m2a5-name-parts" id="m2a5-name-parts">
            <button type="button" class="m2a5-part-btn name active" data-anat-part="nome">Curriculo</button>
            <button type="button" class="m2a5-part-btn dot" data-anat-part="ponto" id="m2a5-dot-btn">.</button>
            <button type="button" class="m2a5-part-btn ext" data-anat-part="ext" id="m2a5-ext-btn">docx</button>
        </div>
    </div>

    <div class="m2a5-anat-explain" id="m2a5-anat-explain">
        <strong style="color:#93c5fd;">📝 "Curriculo" — O Nome (escolhido por você)</strong>
        <span>Você pode mudar o nome para o que quiser (ex.: <em>Curriculo_2026</em>), sem estragar o arquivo.</span>
    </div>

    <div class="m2a5-win-popup" id="m2a5-win-popup" style="display: none;">
        <div class="m2a5-win-popup-head"><i class="fa-brands fa-windows" style="color:#60a5fa;"></i> Windows — Arquivo sem Extensão</div>
        <div class="m2a5-win-popup-body">
            <strong>❓ "Como você deseja abrir este arquivo?"</strong>
            <p>Como o <code>.docx</code> foi apagado, o Windows perdeu o "sobrenome" do arquivo, trocou o ícone azul do Word por uma <strong>folha branca com interrogação</strong> e não sabe mais qual programa usar!</p>
        </div>
    </div>

    <div class="m2-sim-actions" style="margin-top: 14px; margin-bottom: 0;">
        <button type="button" class="btn btn-secondary btn-sm" id="m2a5-btn-erase-ext" style="border-color: #f59e0b; color: #fde68a;">
            <i class="fa-solid fa-flask"></i> 🧪 Testar: Apagar a Extensão (.docx)
        </button>
        <button type="button" class="btn btn-primary btn-sm" id="m2a5-btn-restore-ext" style="display: none;">
            <i class="fa-solid fa-rotate-left"></i> Restaurar Extensão (.docx)
        </button>
    </div>
</div>

<div class="lesson-clip-slot" data-clip-slot="2-5-anatomia" data-clip-label="Parte 1 — Anatomia do Arquivo e Extensões"></div>

<hr style="border-color: var(--border-color); margin: 28px 0;">

<h3>🗂️ Parte 2 – As 4 Grandes Famílias de Arquivos</h3>
<p>Navegue pelas 4 abas abaixo para dominar todas as extensões usadas no dia a dia de estudo e escritório:</p>

<div class="hw-tabs-box" id="m2a5-ext-tabs">
    <div class="m2a5-tabs-nav" role="tablist">
        <button type="button" class="hw-tab-btn active" data-ext-tab="docs"><i class="fa-solid fa-file-word"></i><span>Texto &amp; Planilhas</span></button>
        <button type="button" class="hw-tab-btn" data-ext-tab="pdf"><i class="fa-solid fa-crown" style="color:#fbbf24;"></i><span>O Rei: .PDF</span></button>
        <button type="button" class="hw-tab-btn" data-ext-tab="img"><i class="fa-solid fa-image"></i><span>Imagens</span></button>
        <button type="button" class="hw-tab-btn" data-ext-tab="media"><i class="fa-solid fa-film"></i><span>Áudio &amp; Vídeo</span></button>
    </div>

    <div class="hw-tab-panel active" data-ext-panel="docs">
        <div class="m2a5-ext-grid">
            <div class="m2a5-ext-card">
                <span class="m2a5-ext-badge blue">.DOCX</span>
                <strong>Microsoft Word</strong>
                <p>Padrão mundial para textos, relatórios e currículos <strong>editáveis</strong>.</p>
            </div>
            <div class="m2a5-ext-card">
                <span class="m2a5-ext-badge slate">.TXT</span>
                <strong>Bloco de Notas</strong>
                <p>Texto puro e superleve. Não aceita cores nem imagens — só letras e números.</p>
            </div>
            <div class="m2a5-ext-card">
                <span class="m2a5-ext-badge green">.XLSX</span>
                <strong>Microsoft Excel</strong>
                <p>Formato padrão de planilhas financeiras, tabelas de estoque e fórmulas.</p>
            </div>
        </div>
    </div>

    <div class="hw-tab-panel" data-ext-panel="pdf">
        <div class="m2a5-pdf-hero">
            <div class="m2a5-pdf-top">
                <span class="m2a5-ext-badge red">.PDF</span>
                <span class="p4-os-badge mobile">👑 O Rei dos Documentos</span>
            </div>
            <h4>Portable Document Format (Formato Universal)</h4>
            <p>A grande mágica do <strong>.PDF</strong> é que ele <strong>"congela" o documento</strong>. Se você enviar um currículo em <code>.docx</code>, a formatação pode bagunçar no PC da empresa. Em <strong>.PDF</strong>, ele abre perfeito em qualquer computador ou celular do mundo!</p>
            <div class="hw-xray-tip" style="margin-top: 10px;">💡 <strong>Regra de Ouro:</strong> Currículos, contratos, boletos e certificados sempre se enviam em <strong>.PDF</strong>!</div>
        </div>
    </div>

    <div class="hw-tab-panel" data-ext-panel="img">
        <div class="m2a5-img-compare">
            <div class="m2a5-img-card">
                <div class="m2a5-img-demo solid-bg">
                    <span class="m2a5-demo-logo"><i class="fa-solid fa-laptop-code"></i> TagsInfor</span>
                </div>
                <span class="m2a5-ext-badge amber">.JPG / .JPEG</span>
                <strong>Fundo Sólido (Fotos do Dia a Dia)</strong>
                <p>Formato de foto mais popular da internet e dos celulares. Leve e ideal para fotografias, mas <strong>não tem transparência</strong> (fica com fundo branco/sólido).</p>
            </div>

            <div class="m2a5-img-card">
                <div class="m2a5-img-demo checker-bg">
                    <span class="m2a5-demo-logo transparent"><i class="fa-solid fa-laptop-code"></i> TagsInfor</span>
                </div>
                <span class="m2a5-ext-badge purple">.PNG</span>
                <strong>Fundo Transparente (Logotipos &amp; Selos)</strong>
                <p>Mantém alta nitidez e suporta <strong>fundo transparente</strong> (representado pelo quadriculado) — essencial para logotipos, selos e assinaturas!</p>
            </div>
        </div>
    </div>

    <div class="hw-tab-panel" data-ext-panel="media">
        <div class="lesson-daily-grid" style="margin: 0;">
            <div class="m2a5-ext-card">
                <span class="m2a5-ext-badge cyan">.MP3</span>
                <strong>Música e Áudio</strong>
                <p>Formato universal de músicas, podcasts e gravações de voz leves.</p>
            </div>
            <div class="m2a5-ext-card">
                <span class="m2a5-ext-badge indigo">.MP4</span>
                <strong>Vídeos em Geral</strong>
                <p>Formato padrão de videoaulas, YouTube, WhatsApp e câmeras de celular.</p>
            </div>
        </div>
    </div>
</div>

<div class="lesson-clip-slot" data-clip-slot="2-5-tipos" data-clip-label="Parte 2 — Principais Extensões (PDF, DOCX, JPG, PNG, MP4)"></div>

<hr style="border-color: var(--border-color); margin: 28px 0;">

<h3>⚠️ Parte 3 – Extensões Perigosas &amp; Detector de Anexos Suspeitos</h3>
<p>Como o Windows obedece às extensões, golpistas disfarçam vírus mudando o nome do arquivo, mas mantendo o final <strong><code>.exe</code> (Executável)</strong>. Teste seu olhar de segurança nos 3 anexos recebidos abaixo:</p>

<div class="hw-challenge-box" id="m2a5-detector-sim" style="border-color: rgba(239, 68, 68, 0.45);">
    <div class="hw-challenge-top">
        <div>
            <span class="hw-challenge-pill" style="background: rgba(239, 68, 68, 0.16); color: #fca5a5;"><i class="fa-solid fa-shield-virus"></i> SEGURANÇA DIGITAL NA PRÁTICA</span>
            <h4>🛡️ Detector de Anexos Suspeitos</h4>
        </div>
        <div class="hw-challenge-score" id="m2a5-det-score">Analisados: 0 de 3</div>
    </div>

    <div class="m2a5-det-list">
        <div class="m2a5-det-item" data-det-id="1" data-det-safe="true">
            <div class="m2a5-det-info">
                <i class="fa-solid fa-file-pdf" style="color: #f87171;"></i>
                <div>
                    <strong>Curriculo_Joao.pdf</strong>
                    <small>Enviado por: João Silva (candidato esperado)</small>
                </div>
            </div>
            <div class="m2a5-det-btns">
                <button type="button" class="btn btn-primary btn-sm" data-det-act="open">Abrir</button>
                <button type="button" class="btn btn-secondary btn-sm" data-det-act="block">Bloquear (Suspeito)</button>
            </div>
            <div class="m2a5-det-fb" style="display: none;"></div>
        </div>

        <div class="m2a5-det-item" data-det-id="2" data-det-safe="false">
            <div class="m2a5-det-info">
                <i class="fa-solid fa-file-code" style="color: #fbbf24;"></i>
                <div>
                    <strong>Fotos_da_Festa.exe</strong>
                    <small>E-mail desconhecido: "Clique aqui para ver suas fotos!"</small>
                </div>
            </div>
            <div class="m2a5-det-btns">
                <button type="button" class="btn btn-primary btn-sm" data-det-act="open">Abrir</button>
                <button type="button" class="btn btn-secondary btn-sm" data-det-act="block" style="border-color:#ef4444;color:#fca5a5;">Bloquear (Suspeito)</button>
            </div>
            <div class="m2a5-det-fb" style="display: none;"></div>
        </div>

        <div class="m2a5-det-item" data-det-id="3" data-det-safe="true">
            <div class="m2a5-det-info">
                <i class="fa-solid fa-image" style="color: #60a5fa;"></i>
                <div>
                    <strong>Comprovante.jpg</strong>
                    <small>Enviado por: Cliente conhecido via WhatsApp</small>
                </div>
            </div>
            <div class="m2a5-det-btns">
                <button type="button" class="btn btn-primary btn-sm" data-det-act="open">Abrir</button>
                <button type="button" class="btn btn-secondary btn-sm" data-det-act="block">Bloquear (Suspeito)</button>
            </div>
            <div class="m2a5-det-fb" style="display: none;"></div>
        </div>
    </div>
</div>

<div class="m2-bonus-box" id="m2a5-bonus-box">
    <button type="button" class="m2-bonus-trigger" id="m2a5-bonus-toggle">
        <span><i class="fa-solid fa-rocket" style="color: #fbbf24;"></i> <strong>🚀 Bônus: Modo Produtividade e Segurança</strong> <small>(Extensões Ocultas, .ZIP/.RAR e Atalho F12)</small></span>
        <i class="fa-solid fa-chevron-down m2-bonus-chevron"></i>
    </button>
    <div class="m2-bonus-body">
        <div class="m2-shortcuts-grid">
            <div class="m2-shortcut-card" style="grid-column: 1 / -1;">
                <div class="m2-kbd-combo"><span class="p4-os-badge win">👁️ Segurança Profissional</span></div>
                <strong>Como Mostrar Extensões Ocultas no Windows</strong>
                <span>Abra o <strong>Explorador de Arquivos → Exibir → Mostrar → Extensões de nomes de arquivos</strong>. Isso evita cair em golpes de extensão dupla, como <code>foto.jpg.exe</code> (onde o Windows esconde o <code>.exe</code> se essa opção estiver desligada!).</span>
            </div>
            <div class="m2-shortcut-card">
                <div class="m2-kbd-combo"><span class="p4-os-badge mobile">.ZIP / .RAR</span></div>
                <strong>A "Mala Digital" (Arquivos Compactados)</strong>
                <span>Servem para juntar várias fotos ou documentos em um único pacote menor e mais leve para enviar de uma vez por e-mail ou WhatsApp.</span>
            </div>
            <div class="m2-shortcut-card">
                <div class="m2-kbd-combo"><kbd>F12</kbd></div>
                <strong>Salvar em PDF Rapidamente no Word</strong>
                <span>Dentro do Word, aperte <code>F12</code> para abrir direto a tela <strong>Salvar Como</strong>, mude o Tipo para <strong>PDF</strong> e salve em 2 segundos!</span>
            </div>
        </div>
    </div>
</div>

<div class="lesson-clip-slot" data-clip-slot="2-5-perigosas" data-clip-label="Parte 3 — Extensões Perigosas (.exe), .ZIP e Segurança"></div>

<hr style="border-color: var(--border-color); margin: 28px 0;">

<div class="hw-trouble-box">
    <div class="lesson-visual-title"><i class="fa-solid fa-screwdriver-wrench"></i> Guia Rápido: Resolução de Problemas no Dia a Dia</div>
    <p class="lesson-visual-lead">Clique no problema para revelar a solução e marque cada passo realizado:</p>

    <div class="hw-accordion">
        <div class="hw-acc-item open">
            <button type="button" class="hw-acc-trigger" data-acc-toggle>
                <span class="hw-acc-title"><i class="fa-regular fa-file" style="color: #fbbf24;"></i> Apaguei o finalzinho ao renomear e o ícone ficou branco e não abre!</span>
                <span class="hw-acc-meta"><span class="hw-acc-progress">0/2</span> <i class="fa-solid fa-chevron-down hw-acc-chevron"></i></span>
            </button>
            <div class="hw-acc-body">
                <label class="hw-check-item"><input type="checkbox"> <span>Você apagou a extensão do arquivo sem querer! Clique com o botão direito sobre ele e escolha <strong>Renomear</strong> (ou aperte <kbd>F2</kbd>).</span></label>
                <label class="hw-check-item"><input type="checkbox"> <span>Digite novamente o ponto e a extensão correta no final (ex.: <code>.jpg</code> para foto, <code>.docx</code> para Word ou <code>.pdf</code>) e aperte <kbd>Enter</kbd> — o ícone voltará ao normal!</span></label>
            </div>
        </div>

        <div class="hw-acc-item">
            <button type="button" class="hw-acc-trigger" data-acc-toggle>
                <span class="hw-acc-title"><i class="fa-solid fa-file-circle-question" style="color: #60a5fa;"></i> Baixei um documento e ele não abre de jeito nenhum!</span>
                <span class="hw-acc-meta"><span class="hw-acc-progress">0/2</span> <i class="fa-solid fa-chevron-down hw-acc-chevron"></i></span>
            </button>
            <div class="hw-acc-body">
                <label class="hw-check-item"><input type="checkbox"> <span>Seu Windows não está quebrado: falta apenas instalar ou escolher o programa certo para aquela extensão (ex.: navegador ou leitor de PDF para arquivos <code>.pdf</code>).</span></label>
                <label class="hw-check-item"><input type="checkbox"> <span>Clique com o botão direito no arquivo → <strong>Abrir com</strong> → escolha o navegador (Chrome/Edge) ou o aplicativo compatível.</span></label>
            </div>
        </div>
    </div>
</div>

<div class="hw-trouble-box" style="border-style: dashed; margin-top: 20px;">
    <div class="lesson-visual-title"><i class="fa-solid fa-list-check" style="color: #34d399;"></i> 🧠 Atividade Final da Aula (Mão na Massa — Marque Conforme Concluir)</div>
    <div class="hw-accordion">
        <div class="hw-acc-item open">
            <button type="button" class="hw-acc-trigger" data-acc-toggle>
                <span class="hw-acc-title"><i class="fa-solid fa-file-export" style="color: #818cf8;"></i> Checklist Prático no Computador</span>
                <span class="hw-acc-meta"><span class="hw-acc-progress">0/4</span> <i class="fa-solid fa-chevron-down hw-acc-chevron"></i></span>
            </button>
            <div class="hw-acc-body">
                <label class="hw-check-item"><input type="checkbox"> <span>1. Abra o Word (ou WordPad) e digite: <em>"Meu nome é [Seu Nome] e este é um teste de extensões."</em></span></label>
                <label class="hw-check-item"><input type="checkbox"> <span>2. Vá em <strong>Arquivo → Salvar Como</strong> (ou aperte <kbd>F12</kbd>) e salve na Área de Trabalho como <strong>"Teste Word"</strong> (<code>.docx</code>).</span></label>
                <label class="hw-check-item"><input type="checkbox"> <span>3. Salve novamente mudando o campo <strong>Tipo</strong> para <strong>PDF</strong> com o nome <strong>"Teste PDF"</strong>.</span></label>
                <label class="hw-check-item"><input type="checkbox"> <span>4. Abra os dois arquivos na Área de Trabalho, compare como o Windows trata cada um — e responda ao <strong>Mini-Quiz</strong> abaixo!</span></label>
            </div>
        </div>
    </div>
</div>`
                },
                {
                    id: "2-6",
                    title: "Aula 06: Configurações básicas do Windows",
                    duration: "Leitura & Prática (25 min)",
                    videoUrl: "https://www.youtube.com/embed/o1FiPSv60aY",
                    quiz: [
                        {
                            question: "O que acontece se você tentar remover um programa apenas arrastando o ícone dele para a Lixeira?",
                            options: [
                                "O programa é completamente desinstalado e libera espaço no HD na hora",
                                "Você apaga apenas o atalho; o programa continua instalado ocupando espaço no computador",
                                "O Windows desinstala o programa automaticamente ao reiniciar",
                                "Todos os arquivos pessoais da pasta Documentos também são apagados"
                            ],
                            correctAnswer: 1,
                            explanation: "Jogar o ícone na Lixeira apaga só o atalho! Para remover de verdade e liberar espaço, use Configurações → Aplicativos → Desinstalar."
                        },
                        {
                            question: "Ao digitar, você aperta a tecla 'Ç' e aparece o símbolo ';'. Como corrigir rapidamente o padrão do teclado?",
                            options: [
                                "Formatar o computador e reinstalar o Windows do zero",
                                "Clicar em 'ENG' perto do relógio (ou apertar Windows + Barra de Espaço) e voltar para Português (Brasil ABNT2)",
                                "Jogar o ícone do Word na Lixeira",
                                "Desconectar o cabo de rede RJ-45 do gabinete"
                            ],
                            correctAnswer: 1,
                            explanation: "O layout mudou para inglês (ENG). Trocar para Português (Brasil ABNT2) perto do relógio ou apertando Windows + Espaço resolve na hora!"
                        },
                        {
                            question: "Perto do relógio do Windows, como diferenciar o ícone de internet via Cabo (RJ-45) do ícone de Wi-Fi conectado?",
                            options: [
                                "Cabo mostra um computadorzinho com cabo conectado; Wi-Fi mostra barrinhas/ondas de sinal sem fio",
                                "Cabo mostra um globo cortado; Wi-Fi mostra uma engrenagem vermelha",
                                "Os dois usam exatamente o mesmo ícone de alto-falante",
                                "A conexão por cabo exige digitar senha do Wi-Fi toda vez que o PC liga"
                            ],
                            correctAnswer: 0,
                            explanation: "No Cabo (RJ-45) aparece o desenho do computadorzinho conectado na hora; no Wi-Fi aparecem as barrinhas/arcos de sinal sem fio."
                        }
                    ],
                    content: `<h2>📘 Apostila – Módulo 2 | Aula 6</h2>
<h3>Tema: Configurações Básicas do Windows</h3>
<p>Até agora, aprendemos a organizar arquivos, pastas e extensões. Mas como fazemos para conectar o computador na internet, ajustar o som ou desinstalar um programa do jeito certo? Hoje vamos dominar o <strong>Menu de Configurações</strong> do Windows.</p>

<hr style="border-color: var(--border-color); margin: 28px 0;">

<h3>⚙️ Parte 1 – O Menu de Configurações (A Engrenagem)</h3>
<p>Para ajustar qualquer detalhe do seu computador, basta clicar no <strong>Menu Iniciar</strong> e procurar o ícone de <strong>Engrenagem (Configurações)</strong> — ou usar o atalho <kbd>Win</kbd> + <kbd>I</kbd>. <strong>Clique em cada categoria abaixo</strong> para ver o que você resolve dentro dela:</p>

<div class="m2a6-settings-box" id="m2a6-settings-panel">
    <div class="m2a6-settings-head">
        <i class="fa-solid fa-gear fa-spin" style="--fa-animation-duration: 12s; color: #818cf8;"></i>
        <strong>Configurações do Windows</strong>
        <span>Clique em uma categoria</span>
    </div>
    <div class="m2a6-settings-grid">
        <button type="button" class="m2a6-set-card active" data-set-cat="sistema">
            <span class="m2a6-set-ico blue">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>
            </span>
            <strong>Sistema</strong>
            <small>Tela, som e energia</small>
        </button>

        <button type="button" class="m2a6-set-card" data-set-cat="dispositivos">
            <span class="m2a6-set-ico purple">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>
            </span>
            <strong>Dispositivos</strong>
            <small>Mouse, impressora, Bluetooth</small>
        </button>

        <button type="button" class="m2a6-set-card" data-set-cat="rede">
            <span class="m2a6-set-ico green">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.55a11 11 0 0 1 14.08 0"/><path d="M1.42 9a16 16 0 0 1 21.16 0"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><line x1="12" y1="20" x2="12.01" y2="20"/></svg>
            </span>
            <strong>Rede e Internet</strong>
            <small>Wi-Fi e cabo Ethernet</small>
        </button>

        <button type="button" class="m2a6-set-card" data-set-cat="personalizacao">
            <span class="m2a6-set-ico amber">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/></svg>
            </span>
            <strong>Personalização</strong>
            <small>Fundo, cores e tema</small>
        </button>

        <button type="button" class="m2a6-set-card" data-set-cat="aplicativos">
            <span class="m2a6-set-ico red">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>
            </span>
            <strong>Aplicativos</strong>
            <small>Instalar e desinstalar</small>
        </button>
    </div>

    <div class="m2a6-settings-detail" id="m2a6-settings-detail">
        <strong style="color:#93c5fd;">🖥️ Sistema — O coração dos ajustes do dia a dia</strong>
        <p>Aqui você ajusta o <strong>brilho da tela</strong>, o <strong>volume do som</strong>, o tempo para o PC suspender e confere quanto espaço livre resta no <strong>Armazenamento (HD/SSD)</strong>.</p>
    </div>
</div>

<div class="lesson-clip-slot" data-clip-slot="2-6-configuracoes" data-clip-label="Parte 1 — Menu de Configurações do Windows"></div>

<hr style="border-color: var(--border-color); margin: 28px 0;">

<h3>🎨 Parte 2 – Personalizando o seu Ambiente</h3>
<p>Para trocar rapidamente o Papel de Parede: vá para a <strong>Área de Trabalho</strong> → clique com o <strong>Botão Direito</strong> em um espaço vazio → <strong>Personalizar</strong> → em <em>Tela de Fundo</em> escolha <strong>Imagem</strong> ou <strong>Cor sólida</strong> (como praticamos na Aula 3).</p>

<hr style="border-color: var(--border-color); margin: 28px 0;">

<h3>📶 Parte 3 – Conectando-se à Internet (Simulador da Bandeja)</h3>
<p>Alterne abaixo entre <strong>Cabo de Rede (RJ-45)</strong> e <strong>Wi-Fi (Sem fio)</strong> para ver como o ícone perto do relógio muda na hora — e teste conectar em uma rede Wi-Fi com senha!</p>

<div class="m2a6-net-box" id="m2a6-net-sim">
    <div class="m2a6-net-tabs" role="tablist">
        <button type="button" class="hw-tab-btn active" data-net-tab="cabo"><i class="fa-solid fa-network-wired"></i><span>Cabo de Rede (RJ-45)</span></button>
        <button type="button" class="hw-tab-btn" data-net-tab="wifi"><i class="fa-solid fa-wifi"></i><span>Wi-Fi (Sem fio)</span></button>
    </div>

    <div class="m2a6-net-stage">
        <!-- Painel Cabo -->
        <div class="m2a6-net-panel active" data-net-panel="cabo">
            <div class="m2a6-cabo-card">
                <div class="m2a6-cabo-ico"><i class="fa-solid fa-desktop"></i></div>
                <div>
                    <strong>Conexão Instantânea via Cabo (Ethernet)</strong>
                    <p>Basta plugar o cabo <strong>RJ-45</strong> atrás do gabinete ou notebook: o Windows conecta automaticamente, <strong>sem precisar digitar senha</strong>, e exibe o ícone de <strong>computadorzinho conectado</strong> perto do relógio.</p>
                </div>
            </div>
        </div>

        <!-- Painel Wi-Fi -->
        <div class="m2a6-net-panel" data-net-panel="wifi">
            <p class="m2a6-wifi-hint" id="m2a6-wifi-hint">👉 Clique em uma das redes Wi-Fi disponíveis abaixo para digitar a senha e conectar:</p>
            <div class="m2a6-wifi-list">
                <div class="m2a6-wifi-item" data-wifi-ssid="WiFi_Escritorio">
                    <button type="button" class="m2a6-wifi-row">
                        <span><i class="fa-solid fa-wifi"></i> <strong>WiFi_Escritorio</strong> <small class="m2a6-wifi-tag">Segura</small></span>
                        <span class="m2a6-wifi-state" data-wifi-status>Disponível</span>
                    </button>
                    <div class="m2a6-wifi-passbox" style="display: none;">
                        <input type="password" class="m2a6-wifi-input" placeholder="Digite qualquer senha teste (ex: 123456)" value="TagsInfor2026">
                        <button type="button" class="btn btn-primary btn-sm" data-wifi-connect>Conectar</button>
                    </div>
                </div>

                <div class="m2a6-wifi-item" data-wifi-ssid="Casa_5G">
                    <button type="button" class="m2a6-wifi-row">
                        <span><i class="fa-solid fa-wifi"></i> <strong>Casa_5G</strong> <small class="m2a6-wifi-tag">Segura</small></span>
                        <span class="m2a6-wifi-state" data-wifi-status>Disponível</span>
                    </button>
                    <div class="m2a6-wifi-passbox" style="display: none;">
                        <input type="password" class="m2a6-wifi-input" placeholder="Digite qualquer senha teste (ex: 123456)" value="MinhaCasa5G">
                        <button type="button" class="btn btn-primary btn-sm" data-wifi-connect>Conectar</button>
                    </div>
                </div>
            </div>
            <div style="margin-top: 10px; text-align: right;">
                <button type="button" class="btn btn-secondary btn-sm" id="m2a6-wifi-disconnect" style="display: none;"><i class="fa-solid fa-link-slash"></i> Desconectar Wi-Fi</button>
            </div>
        </div>
    </div>

    <!-- Barra de Tarefas simulada perto do relógio -->
    <div class="m2a6-tray-preview">
        <div class="m2a6-tray-status-text" id="m2a6-tray-label">
            <span class="m2a6-dot-status on"></span>
            <span><strong>Ethernet (Cabo):</strong> Acesso à Internet</span>
        </div>
        <div class="m2a6-tray-clock-group">
            <span class="m2a6-tray-net-ico connected" id="m2a6-tray-icon" title="Status da Rede">
                <i class="fa-solid fa-network-wired"></i>
            </span>
            <span class="m2a6-tray-lang">POR</span>
            <span class="m2a6-tray-clock">14:32</span>
        </div>
    </div>
</div>

<div class="lesson-clip-slot" data-clip-slot="2-6-internet" data-clip-label="Parte 3 — Conectando via Cabo RJ-45 e Wi-Fi"></div>

<hr style="border-color: var(--border-color); margin: 28px 0;">

<h3>🗑️ Parte 4 – Como Desinstalar Programas (Lixeira vs. Jeito Certo)</h3>
<p>Teste os dois botões abaixo e observe o que acontece com o <strong>espaço livre do seu HD</strong>:</p>

<div class="m2a6-uninst-box" id="m2a6-uninstall-sim">
    <div class="m2a6-hd-meter">
        <div class="m2a6-hd-top">
            <span><i class="fa-solid fa-hard-drive"></i> Disco Local (C:)</span>
            <strong id="m2a6-hd-pct" class="warn">Espaço usado: 90%</strong>
        </div>
        <div class="m2a6-hd-track">
            <div class="m2a6-hd-fill warn" id="m2a6-hd-fill" style="width: 90%;"></div>
        </div>
    </div>

    <div class="m2a6-app-card" id="m2a6-app-card">
        <div class="m2a6-app-left">
            <div class="m2a6-app-ico"><i class="fa-solid fa-cubes"></i></div>
            <div>
                <strong>Programa_Antigo</strong>
                <small id="m2a6-app-meta">Tamanho instalado no HD: <strong>2 GB</strong></small>
            </div>
        </div>
        <span class="m2a6-app-pill installed" id="m2a6-app-pill">Instalado</span>
    </div>

    <div class="m2-sim-actions" style="margin-top: 14px; margin-bottom: 10px;">
        <button type="button" class="btn btn-secondary btn-sm" id="m2a6-btn-trash" style="border-color: #ef4444; color: #fca5a5;">
            <i class="fa-solid fa-trash-can"></i> Jogar ícone na Lixeira
        </button>
        <button type="button" class="btn btn-primary btn-sm" id="m2a6-btn-proper">
            <i class="fa-solid fa-gear"></i> Configurações &gt; Aplicativos &gt; Desinstalar
        </button>
        <button type="button" class="btn btn-secondary btn-sm" id="m2a6-btn-reset-uninst" style="display: none;">
            <i class="fa-solid fa-rotate-left"></i> Resetar Simulação
        </button>
    </div>

    <div class="m2a6-uninst-fb" id="m2a6-uninst-fb" style="display: none;"></div>
</div>

<div class="m2-bonus-box" id="m2a6-bonus-box">
    <button type="button" class="m2-bonus-trigger" id="m2a6-bonus-toggle">
        <span><i class="fa-solid fa-rocket" style="color: #fbbf24;"></i> <strong>🚀 Bônus: Modo Produtividade (Atalhos de Configurações)</strong> <small>(Win+I, Win+A e Win+Espaço)</small></span>
        <i class="fa-solid fa-chevron-down m2-bonus-chevron"></i>
    </button>
    <div class="m2-bonus-body">
        <div class="m2-shortcuts-grid">
            <div class="m2-shortcut-card">
                <div class="m2-kbd-combo"><kbd>Win</kbd> + <kbd>I</kbd></div>
                <strong>Abrir Configurações Direto</strong>
                <span>Abre a tela de Configurações na hora, sem precisar procurar o ícone da engrenagem no Menu Iniciar.</span>
            </div>
            <div class="m2-shortcut-card">
                <div class="m2-kbd-combo"><kbd>Win</kbd> + <kbd>A</kbd></div>
                <strong>Painel Rápido (Wi-Fi, Som e Brilho)</strong>
                <span>Abre instantaneamente o painel lateral/rápido do Windows 10 e 11 para ligar Wi-Fi, Bluetooth e ajustar volume ou brilho.</span>
            </div>
            <div class="m2-shortcut-card" style="grid-column: 1 / -1;">
                <div class="m2-kbd-combo"><kbd>Win</kbd> + <kbd>Barra de Espaço</kbd></div>
                <strong>Consertar o "Ç" em 1 Segundo (ENG → POR ABNT2)</strong>
                <span>O teclado começou a digitar <code>;</code> no lugar do <code>Ç</code>? Aperte <strong>Windows + Barra de Espaço</strong> para alternar o idioma do teclado de volta para <strong>POR (Brasil ABNT2)</strong> na hora!</span>
            </div>
        </div>
    </div>
</div>

<div class="lesson-clip-slot" data-clip-slot="2-6-desinstalar" data-clip-label="Parte 4 — Desinstalar Programas do Jeito Certo e Atalhos"></div>

<hr style="border-color: var(--border-color); margin: 28px 0;">

<div class="hw-trouble-box">
    <div class="lesson-visual-title"><i class="fa-solid fa-screwdriver-wrench"></i> Guia Rápido: Resolução de Problemas no Dia a Dia</div>
    <p class="lesson-visual-lead">Clique no problema para revelar a solução e marque cada verificação:</p>

    <div class="hw-accordion">
        <div class="hw-acc-item open">
            <button type="button" class="hw-acc-trigger" data-acc-toggle>
                <span class="hw-acc-title"><i class="fa-solid fa-keyboard" style="color: #fbbf24;"></i> O teclado está digitando errado (aperto "Ç" e sai ";")!</span>
                <span class="hw-acc-meta"><span class="hw-acc-progress">0/2</span> <i class="fa-solid fa-chevron-down hw-acc-chevron"></i></span>
            </button>
            <div class="hw-acc-body">
                <label class="hw-check-item"><input type="checkbox"> <span>O idioma do teclado mudou para inglês. Perto do relógio, clique em <strong>ENG</strong> ou <strong>POR</strong> e selecione <strong>Português (Brasil ABNT2)</strong>.</span></label>
                <label class="hw-check-item"><input type="checkbox"> <span>Truque rápido: aperte <kbd>Win</kbd> + <kbd>Barra de Espaço</kbd> para voltar ao <strong>POR ABNT2</strong> instantaneamente!</span></label>
            </div>
        </div>

        <div class="hw-acc-item">
            <button type="button" class="hw-acc-trigger" data-acc-toggle>
                <span class="hw-acc-title"><i class="fa-solid fa-volume-xmark" style="color: #f87171;"></i> O som do computador sumiu!</span>
                <span class="hw-acc-meta"><span class="hw-acc-progress">0/2</span> <i class="fa-solid fa-chevron-down hw-acc-chevron"></i></span>
            </button>
            <div class="hw-acc-body">
                <label class="hw-check-item"><input type="checkbox"> <span>Olhe perto do relógio (ou aperte <kbd>Win</kbd> + <kbd>A</kbd>) e verifique se o ícone de alto-falante não está com um <strong>"X" (Mudo)</strong> ou no volume zero.</span></label>
                <label class="hw-check-item"><input type="checkbox"> <span>Confira fisicamente se o cabo verde <strong>(P2)</strong> da caixa de som ou fone não se soltou atrás do gabinete (ou se a caixinha está ligada).</span></label>
            </div>
        </div>
    </div>
</div>

<div class="hw-trouble-box" style="border-style: dashed; margin-top: 20px;">
    <div class="lesson-visual-title"><i class="fa-solid fa-list-check" style="color: #34d399;"></i> 🧠 Atividade Final da Aula (Mão na Massa — Marque Conforme Concluir)</div>
    <div class="hw-accordion">
        <div class="hw-acc-item open">
            <button type="button" class="hw-acc-trigger" data-acc-toggle>
                <span class="hw-acc-title"><i class="fa-solid fa-sliders" style="color: #818cf8;"></i> Checklist Prático no Computador</span>
                <span class="hw-acc-meta"><span class="hw-acc-progress">0/3</span> <i class="fa-solid fa-chevron-down hw-acc-chevron"></i></span>
            </button>
            <div class="hw-acc-body">
                <label class="hw-check-item"><input type="checkbox"> <span>1. Aperte <kbd>Win</kbd> + <kbd>I</kbd> para abrir as Configurações e explore rapidamente as categorias <strong>Sistema</strong> e <strong>Personalização</strong>.</span></label>
                <label class="hw-check-item"><input type="checkbox"> <span>2. Confira perto do relógio se o ícone de rede está no Cabo ou Wi-Fi (se estiver no notebook, teste desconectar e reconectar o Wi-Fi).</span></label>
                <label class="hw-check-item"><input type="checkbox"> <span>3. Vá em <strong>Configurações → Aplicativos</strong> e encontre a <strong>Calculadora</strong> (apenas visualize o caminho, sem desinstalar) — e responda ao <strong>Mini-Quiz</strong> abaixo!</span></label>
            </div>
        </div>
    </div>
</div>`
                },
                {
                    id: "2-7",
                    title: "Aula 07: Atualizações e segurança no sistema",
                    duration: "Leitura & Prática (25 min)",
                    videoUrl: "https://www.youtube.com/embed/o1FiPSv60aY",
                    quiz: [
                        {
                            question: "Qual é a função mais importante do Windows Update no seu computador?",
                            options: [
                                "Apagar suas fotos e documentos antigos automaticamente",
                                "Fechar brechas de segurança contra vírus/hackers e corrigir falhas do sistema",
                                "Substituir o mouse e o teclado por comandos de voz",
                                "Desconectar o computador da internet definitivamente"
                            ],
                            correctAnswer: 1,
                            explanation: "O Windows Update funciona como o mecânico do PC: baixa correções oficiais da Microsoft que fecham falhas de segurança exploradas por vírus e hackers."
                        },
                        {
                            question: "Sobre proteção contra vírus no Windows 10 e Windows 11, qual afirmação está correta?",
                            options: [
                                "É obrigatório instalar dois antivírus pagos diferentes ao mesmo tempo para ficar seguro",
                                "O Windows já vem com o Segurança do Windows (Windows Defender), um antivírus gratuito, nativo e eficiente",
                                "Computadores com Windows nunca pegam vírus e não precisam de nenhum antivírus",
                                "O Windows Defender só funciona se o cabo de rede estiver desligado"
                            ],
                            correctAnswer: 1,
                            explanation: "O Windows Defender já vem integrado e gratuito no Windows 10/11, bloqueando ameaças automaticamente — e instalar dois antivírus ao mesmo tempo trava o PC!"
                        },
                        {
                            question: "Você está apenas lendo uma notícia na internet e, de repente, a tela escurece (UAC) pedindo permissão para um arquivo desconhecido. O que fazer?",
                            options: [
                                "Clicar em 'Sim' rápido para a janela sumir",
                                "Puxar o computador da tomada imediatamente",
                                "Clicar em 'Não' imediatamente, pois você não pediu nenhuma instalação e pode ser um vírus",
                                "Digitar a senha do banco na tela"
                            ],
                            correctAnswer: 2,
                            explanation: "A Tela Escura (UAC) é a última barreira de defesa: só clique em 'Sim' quando VOCÊ mesmo baixou e iniciou a instalação de um programa confiável!"
                        }
                    ],
                    content: `<h2>📘 Apostila – Módulo 2 | Aula 7</h2>
<h3>Tema: Atualizações e Segurança do Sistema</h3>
<p>Sabe aquela mensagem de <em>"Atualizando o Windows, não desligue o computador"</em> bem na hora em que você está com pressa? Hoje você vai entender por que o <strong>Windows Update</strong>, o <strong>Windows Defender</strong> e a <strong>Tela Escura (UAC)</strong> são o escudo que protege o seu computador todos os dias.</p>

<hr style="border-color: var(--border-color); margin: 28px 0;">

<h3>🔄 Parte 1 – Windows Update (O Mecânico do PC)</h3>
<p>Imagine o Windows como uma casa: com o tempo, os engenheiros descobrem falhas nas fechaduras e enviam "consertos" oficiais pela internet para fechar qualquer brecha de segurança. <strong>Teste abaixo o Simulador do Windows Update:</strong></p>

<div class="m2a7-sim-box" id="m2a7-update-sim">
    <div class="m2a7-win-head">
        <i class="fa-brands fa-windows" style="color: #60a5fa;"></i>
        <strong>Configurações → Windows Update</strong>
    </div>
    <div class="m2a7-upd-row">
        <div class="m2a7-upd-icon idle" id="m2a7-upd-icon"><i class="fa-solid fa-arrows-rotate"></i></div>
        <div class="m2a7-upd-info">
            <strong id="m2a7-upd-title">Atualizações disponíveis para verificação</strong>
            <small id="m2a7-upd-sub">Última verificação: há 3 dias</small>
        </div>
        <button type="button" class="btn btn-primary btn-sm" id="m2a7-btn-check-upd">
            <i class="fa-solid fa-rotate"></i> 🔄 Verificar se há atualizações
        </button>
    </div>

    <div class="m2a7-prog-wrap" id="m2a7-upd-prog-wrap" style="display: none;">
        <div class="m2a7-prog-top">
            <span id="m2a7-upd-stage">Verificando...</span>
            <strong id="m2a7-upd-pct">0%</strong>
        </div>
        <div class="m2a7-prog-track">
            <div class="m2a7-prog-fill" id="m2a7-upd-bar" style="width: 0%;"></div>
        </div>
    </div>

    <div class="m2a7-status-banner ok" id="m2a7-upd-done" style="display: none;">
        <i class="fa-solid fa-circle-check"></i>
        <span><strong>✅ Você está atualizado!</strong> Brechas de segurança fechadas e sistema reforçado.</span>
    </div>
</div>

<div class="lesson-clip-slot" data-clip-slot="2-7-update" data-clip-label="Parte 1 — Windows Update e Por que Atualizar"></div>

<hr style="border-color: var(--border-color); margin: 28px 0;">

<h3>🛡️ Parte 2 – Antivírus e Windows Defender (O Segurança da Porta)</h3>
<p>O Windows 10 e o Windows 11 já vêm com um antivírus excelente, gratuito e embutido: o <strong>Segurança do Windows (Windows Defender)</strong>. Ele trabalha em silêncio e bloqueia arquivos perigosos na hora. <strong>Teste a verificação e o bloqueio abaixo:</strong></p>

<div class="m2a7-sim-box m2a7-def-wrap" id="m2a7-defender-sim">
    <div class="m2a7-win-head">
        <i class="fa-solid fa-shield-halved" style="color: #34d399;"></i>
        <strong>Segurança do Windows → Proteção contra vírus e ameaças</strong>
    </div>

    <div class="m2a7-def-actions">
        <button type="button" class="btn btn-primary btn-sm" id="m2a7-btn-scan">
            <i class="fa-solid fa-shield-virus"></i> 🛡️ Iniciar Verificação Rápida
        </button>
        <button type="button" class="btn btn-secondary btn-sm" id="m2a7-btn-threat" style="border-color: #f59e0b; color: #fde68a;">
            <i class="fa-solid fa-bug"></i> 🧪 Simular Download Suspeito
        </button>
    </div>

    <div class="m2a7-prog-wrap" id="m2a7-scan-prog-wrap" style="display: none;">
        <div class="m2a7-prog-top">
            <span id="m2a7-scan-files">Arquivos verificados: 0</span>
            <strong id="m2a7-scan-pct">0%</strong>
        </div>
        <div class="m2a7-prog-track">
            <div class="m2a7-prog-fill green" id="m2a7-scan-bar" style="width: 0%;"></div>
        </div>
    </div>

    <div class="m2a7-status-banner ok" id="m2a7-scan-done" style="display: none;">
        <i class="fa-solid fa-shield-check"></i>
        <span><strong>✅ Nenhuma ameaça encontrada.</strong> Seu computador está protegido (14.820 arquivos verificados).</span>
    </div>

    <!-- Notificação estilo Windows no canto do card -->
    <div class="m2a7-win-toast" id="m2a7-threat-toast" style="display: none;">
        <div class="m2a7-toast-ico"><i class="fa-solid fa-triangle-exclamation"></i></div>
        <div class="m2a7-toast-body">
            <strong>⚠️ Ameaça bloqueada!</strong>
            <span>O Windows Defender impediu um arquivo perigoso (<code>Premio_Rapido.exe</code>) antes que ele infectasse seu PC.</span>
        </div>
        <button type="button" class="m2a7-toast-close" id="m2a7-toast-close" aria-label="Fechar aviso">&times;</button>
    </div>
</div>

<div class="lesson-clip-slot" data-clip-slot="2-7-defender" data-clip-label="Parte 2 — Segurança do Windows (Windows Defender)"></div>

<hr style="border-color: var(--border-color); margin: 28px 0;">

<h3>⚠️ Parte 3 – Permissões de Administrador (Desafio da Tela Escura / UAC)</h3>
<p>Quando algum programa tenta alterar arquivos profundos do sistema, o Windows escurece a tela com o <strong>Controle de Conta de Usuário (UAC)</strong>. <strong>Escolha cada cenário abaixo e decida se clica em SIM ou NÃO:</strong></p>

<div class="hw-challenge-box" id="m2a7-uac-sim" style="border-color: rgba(245, 158, 11, 0.45);">
    <div class="hw-challenge-top">
        <div>
            <span class="hw-challenge-pill" style="background: rgba(245, 158, 11, 0.16); color: #fde68a;"><i class="fa-solid fa-user-shield"></i> ÚLTIMA LINHA DE DEFESA</span>
            <h4>🖥️ Desafio Interativo da Tela Escura (UAC)</h4>
        </div>
        <div class="hw-challenge-score" id="m2a7-uac-score">Acertos: 0 de 2</div>
    </div>

    <div class="m2a7-scen-grid">
        <button type="button" class="m2a7-scen-btn" data-uac-scen="chrome">
            <span class="m2a7-scen-badge">Cenário 1</span>
            <strong>Instalação que VOCÊ pediu</strong>
            <small>"Você baixou o Google Chrome no site oficial e clicou para instalar."</small>
        </button>
        <button type="button" class="m2a7-scen-btn" data-uac-scen="promo">
            <span class="m2a7-scen-badge warn">Cenário 2</span>
            <strong>Janela que apareceu DO NADA</strong>
            <small>"Você está apenas lendo uma notícia na internet e a tela escureceu pedindo permissão para 'Promo_Gratis.exe'."</small>
        </button>
    </div>

    <!-- Janela UAC simulada com fundo escurecido -->
    <div class="m2a7-uac-backdrop" id="m2a7-uac-stage" style="display: none;">
        <div class="m2a7-uac-dialog">
            <div class="m2a7-uac-bar">
                <span><i class="fa-solid fa-shield-halved"></i> Controle de Conta de Usuário</span>
            </div>
            <div class="m2a7-uac-body">
                <h4>Deseja permitir que este aplicativo faça alterações no seu dispositivo?</h4>
                <div class="m2a7-uac-appbox" id="m2a7-uac-appbox"></div>
                <div class="m2a7-uac-btns">
                    <button type="button" class="btn btn-primary btn-sm" data-uac-ans="sim">Sim</button>
                    <button type="button" class="btn btn-secondary btn-sm" data-uac-ans="nao">Não</button>
                </div>
            </div>
        </div>
    </div>

    <div class="m2a7-uac-fb" id="m2a7-uac-fb" style="display: none;"></div>
</div>

<div class="m2-bonus-box" id="m2a7-bonus-box">
    <button type="button" class="m2-bonus-trigger" id="m2a7-bonus-toggle">
        <span><i class="fa-solid fa-rocket" style="color: #fbbf24;"></i> <strong>🚀 Bônus: Modo Produtividade e Segurança</strong> <small>(Horário Ativo, Win+I e Regra dos Antivírus)</small></span>
        <i class="fa-solid fa-chevron-down m2-bonus-chevron"></i>
    </button>
    <div class="m2-bonus-body">
        <div class="m2-shortcuts-grid">
            <div class="m2-shortcut-card" style="grid-column: 1 / -1;">
                <div class="m2-kbd-combo"><span class="p4-os-badge win">⏰ Sem Reinícios Surpresa</span></div>
                <strong>Configure o "Horário Ativo" no Windows Update</strong>
                <span>Dentro do Windows Update, clique em <strong>Alterar horário ativo</strong> e informe seu horário de trabalho (ex.: <strong>08h às 18h</strong>). Assim, o Windows só reinicia para atualizar fora do seu expediente!</span>
            </div>
            <div class="m2-shortcut-card">
                <div class="m2-kbd-combo"><kbd>Win</kbd> + <kbd>I</kbd></div>
                <strong>Abrir Configurações Direto</strong>
                <span>Pula o Menu Iniciar e abre a tela de Configurações em 1 segundo para checar o Windows Update.</span>
            </div>
            <div class="m2-shortcut-card">
                <div class="m2-kbd-combo"><span class="p4-os-badge mobile">🛡️ Regra de Ouro</span></div>
                <strong>Nunca Instale 2 Antivírus ao Mesmo Tempo</strong>
                <span>Dois antivírus rodando juntos competem pelos mesmos arquivos, travam o computador e podem até anular a proteção um do outro. O <strong>Windows Defender</strong> já dá conta do recado!</span>
            </div>
        </div>
    </div>
</div>

<div class="lesson-clip-slot" data-clip-slot="2-7-uac" data-clip-label="Parte 3 — Tela Escura (UAC) e Regras de Segurança"></div>

<hr style="border-color: var(--border-color); margin: 28px 0;">

<div class="hw-trouble-box">
    <div class="lesson-visual-title"><i class="fa-solid fa-screwdriver-wrench"></i> Guia Rápido: Resolução de Problemas no Dia a Dia</div>
    <p class="lesson-visual-lead">Clique no problema para revelar a solução e marque cada passo realizado:</p>

    <div class="hw-accordion">
        <div class="hw-acc-item open">
            <button type="button" class="hw-acc-trigger" data-acc-toggle>
                <span class="hw-acc-title"><i class="fa-solid fa-triangle-exclamation" style="color: #ef4444;"></i> Fui desligar o PC para ir embora e ele começou a atualizar e demorar muito!</span>
                <span class="hw-acc-meta"><span class="hw-acc-progress">0/2</span> <i class="fa-solid fa-chevron-down hw-acc-chevron"></i></span>
            </button>
            <div class="hw-acc-body">
                <div class="m2a7-danger-alert">
                    <i class="fa-solid fa-plug-circle-xmark"></i>
                    <span><strong>🚨 ATENÇÃO MÁXIMA: NUNCA tire o computador da tomada durante a atualização!</strong> O Windows está trocando arquivos vitais — desligar à força pode corromper o sistema e impedir o PC de ligar.</span>
                </div>
                <label class="hw-check-item"><input type="checkbox"> <span>Aguarde com paciência até a tela concluir os 100% e desligar/reiniciar sozinha com segurança.</span></label>
                <label class="hw-check-item"><input type="checkbox"> <span>Se for notebook, certifique-se de deixá-lo conectado na tomada até finalizar para a bateria não acabar no meio.</span></label>
            </div>
        </div>

        <div class="hw-acc-item">
            <button type="button" class="hw-acc-trigger" data-acc-toggle>
                <span class="hw-acc-title"><i class="fa-solid fa-shield-virus" style="color: #fbbf24;"></i> Tentei baixar um programa para o trabalho, mas o Windows Defender bloqueou!</span>
                <span class="hw-acc-meta"><span class="hw-acc-progress">0/2</span> <i class="fa-solid fa-chevron-down hw-acc-chevron"></i></span>
            </button>
            <div class="hw-acc-body">
                <label class="hw-check-item"><input type="checkbox"> <span><strong>Confie no Windows Defender!</strong> Programas "piratas" ou baixados de sites cheios de botões falsos de download costumam esconder vírus.</span></label>
                <label class="hw-check-item"><input type="checkbox"> <span>Apague o arquivo suspeito e procure sempre baixar somente no <strong>site oficial</strong> do fabricante do programa.</span></label>
            </div>
        </div>

        <div class="hw-acc-item">
            <button type="button" class="hw-acc-trigger" data-acc-toggle>
                <span class="hw-acc-title"><i class="fa-solid fa-gauge-simple" style="color: #60a5fa;"></i> Meu computador ficou extremamente lento de repente!</span>
                <span class="hw-acc-meta"><span class="hw-acc-progress">0/2</span> <i class="fa-solid fa-chevron-down hw-acc-chevron"></i></span>
            </button>
            <div class="hw-acc-body">
                <label class="hw-check-item"><input type="checkbox"> <span>Aperte <kbd>Win</kbd> + <kbd>I</kbd> → <strong>Windows Update</strong> e veja se ele está baixando ou instalando uma atualização grande em segundo plano.</span></label>
                <label class="hw-check-item"><input type="checkbox"> <span>Se estiver atualizando, deixe terminar e clique em <strong>Reiniciar agora</strong> — a velocidade normal volta logo depois!</span></label>
            </div>
        </div>
    </div>
</div>

<div class="hw-trouble-box" style="border-style: dashed; margin-top: 20px;">
    <div class="lesson-visual-title"><i class="fa-solid fa-list-check" style="color: #34d399;"></i> 🧠 Atividade Final da Aula (Mão na Massa — Marque Conforme Concluir)</div>
    <div class="hw-accordion">
        <div class="hw-acc-item open">
            <button type="button" class="hw-acc-trigger" data-acc-toggle>
                <span class="hw-acc-title"><i class="fa-solid fa-shield-halved" style="color: #818cf8;"></i> Checklist Prático no Computador</span>
                <span class="hw-acc-meta"><span class="hw-acc-progress">0/3</span> <i class="fa-solid fa-chevron-down hw-acc-chevron"></i></span>
            </button>
            <div class="hw-acc-body">
                <label class="hw-check-item"><input type="checkbox"> <span>1. Aperte <kbd>Win</kbd> + <kbd>I</kbd>, abra o <strong>Windows Update</strong> e verifique se o seu PC está atualizado ou se há correções pendentes.</span></label>
                <label class="hw-check-item"><input type="checkbox"> <span>2. Abra o <strong>Segurança do Windows</strong> no Menu Iniciar e faça uma <strong>Verificação Rápida</strong> real para conferir se o PC está limpo.</span></label>
                <label class="hw-check-item"><input type="checkbox"> <span>3. Reflita sobre uma situação real (ex.: vírus em pendrive ou pop-up suspeito) e responda ao <strong>Mini-Quiz</strong> abaixo!</span></label>
            </div>
        </div>
    </div>
</div>`
                },
                {
                    id: "2-8",
                    title: "Aula 08: Erros simples do sistema e soluções práticas",
                    duration: "Leitura (20 min)",
                    videoUrl: "https://www.youtube.com/embed/o1FiPSv60aY",
                    content: `<h2>📘 Apostila – Módulo 2 | Aula 8</h2>
<h3>Tema: Erros Simples do Sistema e Soluções Práticas</h3>
<p>Mesmo os computadores mais modernos e caros do mundo às vezes "se confundem". Um programa trava, o som some ou a tela congela. A primeira regra da informática para resolver erros é: <strong>Não entre em pânico!</strong> O computador é uma máquina e, na imensa maioria das vezes, você mesmo pode resolver o problema com alguns cliques.</p>

<hr style="border-color: var(--border-color); margin: 32px 0;">

<h3>🛑 Parte 1 – O Programa Travou! (A Mágica do Ctrl+Alt+Del)</h3>
<p>Você está digitando um texto e, de repente, o Word congela. Você clica no "X" para fechar e nada acontece. A tela fica meio esbranquiçada e aparece a mensagem "Não respondendo".</p>
<p><strong>Como resolver (O Gerenciador de Tarefas):</strong></p>
<ol>
    <li>No teclado, aperte as três teclas juntas: <kbd>Ctrl</kbd> + <kbd>Alt</kbd> + <kbd>Del</kbd> (Control, Alt e Delete).</li>
    <li>Uma tela azul (ou preta) aparecerá. Clique em <strong>Gerenciador de Tarefas</strong>.</li>
    <li>O Windows vai mostrar uma lista de tudo o que está aberto. Encontre o programa travado (ele terá a mensagem "Não respondendo" ao lado).</li>
    <li>Clique nele uma vez e depois clique no botão <strong>Finalizar Tarefa</strong> (no canto inferior direito). O Windows vai "matar" o programa à força e seu computador voltará a funcionar!</li>
</ol>

<hr style="border-color: var(--border-color); margin: 32px 0;">

<h3>🔇 Parte 2 – O Som Sumiu (Onde está o erro?)</h3>
<p>Você entra em uma videochamada ou abre um vídeo no YouTube e não sai som nenhum, mesmo com o volume no máximo.</p>
<p><strong>Como resolver:</strong></p>
<ol>
    <li><strong>Verifique o básico:</strong> O cabo do fone ou da caixa de som está bem encaixado?</li>
    <li><strong>O Segredo do Windows:</strong> Às vezes o Windows envia o som para o lugar errado. Clique no ícone de alto-falante perto do relógio.</li>
    <li>Acima da barra de volume, você verá o nome do aparelho de som atual (Ex: Alto-falantes Realtek). Clique nessa setinha.</li>
    <li>O Windows mostrará outras opções. Mude para outra opção (como Fones de Ouvido ou Áudio do Monitor) e veja se o som volta.</li>
</ol>

<hr style="border-color: var(--border-color); margin: 32px 0;">

<h3>🔄 Parte 3 – O Segredo do "Reiniciar" vs. "Desligar"</h3>
<p>Seu computador está estranho. A internet não conecta, o Menu Iniciar não abre ou a máquina está insuportavelmente lenta. O que você faz?</p>
<p>Muitas pessoas vão no botão Iniciar e escolhem Desligar. Depois ligam de novo. <strong>Isso está errado!</strong></p>
<p>Nos Windows mais modernos (10 e 11), a função "Desligar" não desliga o sistema completamente; ela apenas coloca o computador para "dormir profundamente" para ele ligar mais rápido no dia seguinte. Os pequenos erros continuam lá.</p>
<div style="background-color: var(--bg-hover); padding: 16px; border-radius: var(--border-radius); border-left: 4px solid var(--accent-color); margin-top: 16px; margin-bottom: 16px;">
    <p style="margin-bottom: 16px;"><strong>💡 A Solução Mestra:</strong> Vá no botão Iniciar, clique em Energia e escolha <strong>Reiniciar</strong>.</p>
    <p style="margin-bottom: 0;">O botão "Reiniciar" obriga o Windows a fechar tudo, limpar a Memória RAM completamente e começar do zero. Cerca de 80% dos problemas de lentidão e bugs estranhos se resolvem apenas Reiniciando a máquina!</p>
</div>

<hr style="border-color: var(--border-color); margin: 32px 0;">

<div style="background-color: var(--bg-hover); padding: 24px; border-radius: var(--border-radius); border-left: 4px solid #3b82f6; margin-bottom: 24px;">
    <h3 style="margin-top: 0; color: #3b82f6;">😱 Parte 4 – A Assustadora "Tela Azul"</h3>
    <p>De repente, tudo para. A tela fica inteira azul com um texto branco gigante, um rosto triste :(, e o computador desliga sozinho. Essa é a famosa <strong>Tela Azul da Morte (BSOD)</strong>.</p>
    <ul>
        <li><strong>O que aconteceu:</strong> O Windows percebeu que um erro muito grave ia danificar as peças do computador. Para se proteger, ele "puxou o freio de mão" e parou tudo.</li>
        <li><strong>O que fazer:</strong> Apenas espere! Ele vai reiniciar sozinho. Se acontecer apenas uma vez, foi um pequeno "engasgo" do sistema. Porém, se a tela azul começar a aparecer todos os dias, tire uma foto da tela com o seu celular (especialmente das letras miúdas no final da tela) e chame um técnico. Essa foto dirá ao técnico exatamente qual peça está com defeito.</li>
    </ul>
</div>

<hr style="border-color: var(--border-color); margin: 32px 0;">

<div style="background-color: var(--bg-hover); padding: 24px; border-radius: var(--border-radius); border: 1px solid var(--accent-color); margin-bottom: 24px;">
    <h3 style="margin-top: 0;">🛠️ Guia Rápido de Emergência</h3>
    <ul>
        <li><strong>O Mouse travou completamente e não mexe.</strong>
            <p style="margin-bottom: 16px;"><em>Solução:</em> Tire o cabo do mouse da entrada USB e coloque em outra entrada. Se não voltar, use o botão Power do gabinete (segure por 5 segundos) para forçar o desligamento.</p>
        </li>
        <li><strong>O Teclado parou de funcionar do nada.</strong>
            <p style="margin-bottom: 0;"><em>Solução:</em> Veja se você não esbarrou na tecla Num Lock (que apaga as luzes dos números) ou tire e coloque o cabo USB novamente.</p>
        </li>
    </ul>
</div>

<div style="background-color: var(--bg-main); padding: 24px; border-radius: var(--border-radius); border: 1px dashed var(--border-color);">
    <h3 style="margin-top: 0;">🧠 Atividade Final da Aula (Prática no Computador)</h3>
    <p><strong>📝 Mão na massa:</strong></p>
    <ol style="margin-bottom: 0;">
        <li>Abra um programa qualquer (ex: Calculadora). Em seguida, aperte <kbd>Ctrl</kbd> + <kbd>Alt</kbd> + <kbd>Del</kbd>, abra o Gerenciador de Tarefas e "feche" a calculadora por lá.</li>
        <li>Clique no ícone de volume perto do relógio e verifique quais são as opções de saída de som que o seu computador tem instaladas.</li>
        <li>No caderno: Escreva com as suas palavras qual é a diferença entre "Desligar" e "Reiniciar" e quando você deve usar cada um.</li>
    </ol>
</div>`
                },
                {
                    id: "2-9",
                    title: "Aula 09: Instalação de programas básicos",
                    duration: "Leitura (20 min)",
                    videoUrl: "https://www.youtube.com/embed/o1FiPSv60aY",
                    content: `<h2>📘 Apostila – Módulo 2 | Aula 9</h2>
<h3>Tema: Instalação de Programas e Mensagens de Permissão</h3>
<p>Até agora, aprendemos a usar o que já vem no Windows. Mas e quando precisamos de uma ferramenta nova, como um navegador diferente (Chrome), um leitor de PDF (Adobe) ou um programa de reuniões (Zoom)? Nesta aula, você aprenderá o processo seguro de instalação e como entender os avisos que o Windows exibe.</p>

<hr style="border-color: var(--border-color); margin: 32px 0;">

<h3>📥 Parte 1 – Onde encontrar programas com segurança?</h3>
<p>O maior risco de pegar um vírus é baixar programas de sites errados. No dia a dia de uma empresa, você deve seguir estas regras:</p>
<ol>
    <li><strong>Sites Oficiais:</strong> Se quer o Chrome, baixe no site do Google. Se quer o Office, baixe no site da Microsoft.</li>
    <li><strong>Evite "Botões de Download" Falsos:</strong> Muitos sites de downloads gratuitos enchem a tela de botões falsos. O instalador real geralmente é um arquivo com a extensão <code>.exe</code> ou <code>.msi</code>.</li>
    <li><strong>Microsoft Store:</strong> O Windows tem uma "loja" oficial (parecida com a Play Store do celular) onde você pode baixar programas verificados e seguros.</li>
</ol>

<hr style="border-color: var(--border-color); margin: 32px 0;">

<h3>🛠️ Parte 2 – O Processo de Instalação (Atenção às Telas)</h3>
<p>A maioria das instalações segue o padrão "Next, Next, Finish" (Próximo, Próximo, Concluir), mas é preciso <strong>ler antes de clicar</strong>.</p>
<p><strong>As armadilhas do "Próximo":</strong> Muitos programas gratuitos tentam instalar "brindes" indesejados (como barras de pesquisa estranhas ou antivírus de teste).</p>
<div style="background-color: var(--bg-hover); padding: 16px; border-radius: var(--border-radius); border-left: 4px solid var(--accent-color); margin-top: 16px;">
    <p style="margin-bottom: 0;"><strong>💡 Dica Profissional:</strong> Leia cada tela. Se vir um quadradinho marcado dizendo "Sim, eu aceito instalar o programa Extra X", desmarque antes de clicar em Próximo.</p>
</div>

<hr style="border-color: var(--border-color); margin: 32px 0;">

<div style="background-color: var(--bg-hover); padding: 24px; border-radius: var(--border-radius); border-left: 4px solid #f59e0b; margin-bottom: 24px;">
    <h3 style="margin-top: 0; color: #f59e0b;">🛡️ Parte 3 – Mensagens de Permissão (O Controle de Conta de Usuário)</h3>
    <p>Durante a instalação, o Windows quase sempre escurece a tela e exibe uma caixa perguntando: <em>"Deseja permitir que este aplicativo faça alterações no seu dispositivo?"</em></p>
    <p>Isso é o <strong>UAC (User Account Control)</strong>. Ele é o segurança do seu computador.</p>
    <ul>
        <li><strong>Por que isso aparece?</strong> O Windows está te avisando que aquele programa vai mexer em pastas importantes do sistema.</li>
        <li><strong>Quando clicar em SIM:</strong> Somente se VOCÊ iniciou a instalação e confia no programa.</li>
        <li><strong>Quando clicar em NÃO:</strong> Se essa mensagem aparecer do nada enquanto você apenas navega na internet. Isso indica que um site mal-intencionado tentou instalar algo sem sua ordem.</li>
    </ul>
</div>

<hr style="border-color: var(--border-color); margin: 32px 0;">

<h3>📦 Parte 4 – Programas Básicos "Kit de Sobrevivência"</h3>
<p>Todo computador de escritório precisa ter estes itens instalados:</p>
<ul>
    <li><strong>Navegadores:</strong> Google Chrome ou Microsoft Edge.</li>
    <li><strong>Leitor de PDF:</strong> Adobe Acrobat Reader ou Foxit.</li>
    <li><strong>Comunicação:</strong> WhatsApp Desktop, Microsoft Teams ou Zoom.</li>
    <li><strong>Compactadores:</strong> WinRAR ou 7-Zip (para diminuir o tamanho de arquivos grandes).</li>
</ul>

<hr style="border-color: var(--border-color); margin: 32px 0;">

<div style="background-color: var(--bg-hover); padding: 24px; border-radius: var(--border-radius); border: 1px solid var(--accent-color); margin-bottom: 24px;">
    <h3 style="margin-top: 0;">🛠️ Guia Rápido: Resolução de Problemas no Dia a Dia</h3>
    <ul>
        <li><strong>Tento instalar um programa, mas o Windows diz: "Somente o administrador pode fazer isso".</strong>
            <p style="margin-bottom: 16px;"><em>A solução:</em> Em muitas empresas, o usuário comum não tem permissão para instalar nada por segurança. Se o computador for seu, clique com o botão direito no instalador e escolha "Executar como Administrador".</p>
        </li>
        <li><strong>Instalei o programa, mas ele não aparece na Área de Trabalho.</strong>
            <p style="margin-bottom: 0;"><em>A solução:</em> Nem todo programa cria um ícone na tela automaticamente. Vá no Menu Iniciar, digite o nome do programa e, quando ele aparecer, arraste-o para a Área de Trabalho para criar seu próprio atalho.</p>
        </li>
    </ul>
</div>

<div style="background-color: var(--bg-main); padding: 24px; border-radius: var(--border-radius); border: 1px dashed var(--border-color);">
    <h3 style="margin-top: 0;">🧠 Atividade Final da Aula (Prática no Computador)</h3>
    <p><strong>📝 Mão na massa:</strong></p>
    <ol style="margin-bottom: 0;">
        <li>Abra o navegador e acesse o site oficial de um programa gratuito (ex: ninite.com ou adobe.com).</li>
        <li>Simule o início do download de um instalador (não precisa concluir se não tiver permissão no laboratório). Observe o nome do arquivo baixado e sua extensão (.exe).</li>
        <li>Debate em grupo: Por que é perigoso instalar programas de sites de "pirataria" ou "cracks"? O que pode acontecer com os dados da empresa?</li>
    </ol>
</div>`
                },
                {
                    id: "2-10",
                    title: "Aula 10: Apostila de Revisão Geral – Módulo 2",
                    duration: "Leitura (20 min)",
                    videoUrl: "https://www.youtube.com/embed/o1FiPSv60aY",
                    content: `<h2>📘 Apostila de Revisão Geral – Módulo 2</h2>
<h3>Tema: O Windows na Prática: Guia Definitivo de Sobrevivência no Escritório</h3>
<p><strong>Parabéns! Você chegou ao final do Módulo 2.</strong> Ao longo destas aulas, o computador deixou de ser uma "caixa misteriosa" e se tornou a sua principal ferramenta de trabalho. Nesta revisão, vamos conectar tudo o que aprendemos, mostrando como cada peça do Windows se encaixa no seu dia a dia profissional.</p>

<hr style="border-color: var(--border-color); margin: 32px 0;">

<h3>⚙️ Etapa 1: Preparando o seu Ambiente de Trabalho</h3>
<p><em>Aplicações práticas de Personalização, Configurações e Telas.</em></p>
<p>Antes de começar a trabalhar, um bom profissional organiza a sua mesa. No Windows, isso significa dominar as Configurações (a Engrenagem) e o antigo Painel de Controle.</p>
<ul>
    <li><strong>A Estética:</strong> Você aprendeu a usar o clique com o botão direito na Área de Trabalho para acessar a Personalização, mudando o papel de parede e ativando o "Modo Escuro" para não cansar os olhos.</li>
    <li><strong>Telas e Conexões:</strong> Se a tela girar sem querer, você já sabe o truque: <kbd>Ctrl</kbd> + <kbd>Alt</kbd> + <kbd>Seta para Cima</kbd>. Se for fazer uma apresentação, o atalho <kbd>Windows</kbd> + <kbd>P</kbd> permite duplicar ou estender a imagem para um projetor. Além disso, pelo menu de Configurações, você conecta facilmente à rede Wi-Fi ou a um fone Bluetooth.</li>
    <li><strong>Acesso Rápido:</strong> Para não perder tempo procurando os programas que mais usa, você aprendeu a Fixar na Barra de Tarefas ou a criar um Atalho (aquele ícone com a setinha azul) direto na Área de Trabalho.</li>
</ul>

<hr style="border-color: var(--border-color); margin: 32px 0;">

<h3>📂 Etapa 2: A Vida dos Arquivos e Pastas</h3>
<p><em>Aplicações práticas de Hierarquia, Extensões e Pen Drives.</em></p>
<p>Com a "mesa" pronta, chega a hora de lidar com os documentos. Se você salvar tudo solto, o caos se instala.</p>
<ul>
    <li><strong>A Árvore de Diretórios:</strong> O Windows funciona como um gaveteiro. Você cria uma Pasta Principal (ex: Financeiro) e, dentro dela, as Subpastas (ex: 2025, 2026). Para mover arquivos entre elas, usamos a Seleção Múltipla (teclas <kbd>Ctrl</kbd> ou <kbd>Shift</kbd>) combinada com os comandos Recortar (<kbd>Ctrl</kbd>+<kbd>X</kbd>) e Colar (<kbd>Ctrl</kbd>+<kbd>V</kbd>).</li>
    <li><strong>Os Tipos de Arquivos (Extensões):</strong> O Windows reconhece os arquivos pelo "sobrenome".
        <ul>
            <li>Textos editáveis são <code>.docx</code> (Word).</li>
            <li>Imagens são <code>.jpg</code> ou <code>.png</code>.</li>
            <li><strong>A Regra de Ouro:</strong> Documentos oficiais, como o seu currículo, devem sempre ser salvos em <code>.PDF</code>, para que a formatação nunca se desconfigure ao ser enviada por e-mail.</li>
        </ul>
    </li>
    <li><strong>Armazenamento Móvel:</strong> Precisa levar esse PDF para uma gráfica? Espete o seu Pen Drive. Encontre-o no menu "Este Computador" e copie o arquivo (nunca o atalho!). Ao terminar, lembre-se da regra de segurança: clique no ícone perto do relógio e escolha <strong>Ejetar</strong> antes de puxar o dispositivo.</li>
</ul>

<hr style="border-color: var(--border-color); margin: 32px 0;">

<h3>🛡️ Etapa 3: Ferramentas e Segurança</h3>
<p><em>Aplicações práticas de Instalação, Atualizações e Permissões.</em></p>
<p>Para que o seu trabalho flua, o computador precisa estar atualizado e com os programas certos instalados (como o Google Chrome ou um leitor de PDF).</p>
<ul>
    <li><strong>Instalação e Permissões:</strong> Ao baixar um programa (arquivo <code>.exe</code>), o Windows exibe a tela escura do Controle de Conta de Usuário (UAC), perguntando: "Deseja permitir alterações?". Você só deve clicar em <strong>Sim</strong> se tiver certeza de que baixou o arquivo de um site oficial.</li>
    <li><strong>O Antivírus Integrado:</strong> Você não precisa comprar antivírus caros. O Windows Defender faz a segurança silenciosa da sua máquina, bloqueando ameaças automaticamente e permitindo verificações manuais.</li>
    <li><strong>A Manutenção (Windows Update):</strong> Quando o computador pedir para não ser desligado durante uma atualização, <strong>obedeça!</strong> Essas atualizações reparam falhas de segurança e mantêm o sistema rápido e protegido contra hackers.</li>
</ul>

<hr style="border-color: var(--border-color); margin: 32px 0;">

<h3>🚀 Etapa 4: Produtividade e Solução de Erros</h3>
<p><em>Aplicações práticas do Gerenciador de Tarefas e Atalhos de Teclado.</em></p>
<p>Mesmo a melhor máquina pode falhar. Um programa trava e o mouse vira uma "bolinha azul" girando infinitamente. O que fazer?</p>
<ul>
    <li><strong>O Programa Travou:</strong> Não puxe da tomada! Aperte as três teclas salvadoras <kbd>Ctrl</kbd> + <kbd>Alt</kbd> + <kbd>Del</kbd>, abra o Gerenciador de Tarefas, clique no programa que "Não está respondendo" e escolha Finalizar Tarefa.</li>
    <li><strong>Reiniciar vs. Desligar:</strong> Se o computador está muito lento ou com a internet falhando, a melhor solução não é desligar e ligar de novo. Vá no Menu Iniciar e escolha <strong>Reiniciar</strong>. Isso limpa a memória RAM e resolve 80% dos problemas comuns.</li>
    <li><strong>Comunicação de Erros (Print Screen):</strong> Se aparecer um erro estranho, não tente explicar com palavras. Use o atalho <kbd>Windows</kbd> + <kbd>Shift</kbd> + <kbd>S</kbd> para recortar a imagem do erro na tela e enviar para a equipe de Suporte (TI).</li>
    <li><strong>Agilidade Máxima:</strong> Trabalhe mais rápido usando <kbd>Alt</kbd> + <kbd>Tab</kbd> para trocar de janelas sem usar o mouse, e <kbd>Windows</kbd> + <kbd>D</kbd> para esconder tudo e ir direto para a Área de Trabalho. E ao se levantar para o café, nunca deixe seus dados expostos: aperte <kbd>Windows</kbd> + <kbd>L</kbd> para bloquear a tela instantaneamente!</li>
</ul>

<hr style="border-color: var(--border-color); margin: 32px 0;">

<div style="background-color: var(--bg-hover); padding: 24px; border-radius: var(--border-radius); border-left: 4px solid var(--accent-color); margin-bottom: 24px;">
    <h3 style="margin-top: 0; color: var(--accent-color);">🧠 Desafio Final Prático (O Teste do Escritório)</h3>
    <p><em>Professor, esta é a grande dinâmica de encerramento do módulo.</em></p>
    <p><strong>Cenário de Simulação:</strong> Você acabou de ser contratado como Assistente Administrativo e hoje é o seu primeiro dia. O seu chefe deu a seguinte lista de tarefas. Prove que você está pronto!</p>
    <ol>
        <li><strong>Ajuste a máquina:</strong> Troque o papel de parede para uma cor sólida e verifique nas configurações se o seu Processador e Memória RAM dão conta do trabalho (anote os dados).</li>
        <li><strong>Organize os arquivos:</strong> Na sua Área de Trabalho, crie uma pasta chamada "Documentos da Diretoria". Entre nela e crie duas subpastas: "Imagens" e "Relatórios".</li>
        <li><strong>Crie o conteúdo:</strong> Abra o Bloco de Notas, digite "Relatório de Vendas Concluído", salve o arquivo dentro da subpasta "Relatórios" com o nome <code>Vendas2026.txt</code>.</li>
        <li><strong>Agilidade:</strong> Sem usar o mouse para fechar as janelas, aperte <kbd>Windows</kbd> + <kbd>D</kbd> para voltar à Área de Trabalho.</li>
        <li><strong>Comunicação com o Suporte:</strong> Crie um arquivo qualquer e, de propósito, tente arrastá-lo para a lixeira, mas não solte. O sistema dará um erro ou um aviso. Use <kbd>Windows</kbd> + <kbd>Shift</kbd> + <kbd>S</kbd> para tirar um "Print" dessa tela e cole dentro do programa Paint.</li>
        <li><strong>Segurança:</strong> O seu expediente acabou. Pressione <kbd>Windows</kbd> + <kbd>L</kbd> para bloquear a sua estação de trabalho com segurança antes de sair da sala.</li>
    </ol>
</div>

<div style="background-color: var(--bg-main); padding: 24px; border-radius: var(--border-radius); border: 1px dashed var(--border-color); text-align: center;">
    <h3 style="margin-top: 0;">🎉 Conclusão do Módulo 2</h3>
    <p>Se você conseguiu realizar os passos acima com confiança, parabéns! Você não é mais um usuário leigo. Você agora domina o Windows, sabe como organizar seus dados com segurança e entende a linguagem técnica para se comunicar com qualquer equipe de suporte.</p>
    <p style="margin-bottom: 0;">No próximo módulo, vamos conectar essa sua máquina organizada com o resto do mundo: bem-vindo ao <strong>Módulo 3 – Internet e Segurança Digital</strong>.</p>
</div>`
                },
                {
                    id: "fix-2",
                    title: "Atividade de Fixação: Módulo 2",
                    duration: "Prática (5 min)",
                    videoUrl: "",
                    quiz: [
                        { isFixacao: true, question: "Aula 1: Qual é a principal função de organizar arquivos e pastas?", options: ["Deixar o PC mais rápido", "Facilitar a busca por arquivos", "Economizar energia", "Evitar vírus"], correctAnswer: 1, explanation: "Pastas funcionam como gavetas para organizar seus documentos." },
                        { isFixacao: true, question: "Aula 2: Qual o atalho para criar uma nova pasta rapidamente no Windows?", options: ["Ctrl + Shift + N", "Ctrl + C", "Ctrl + P", "Alt + F4"], correctAnswer: 0, explanation: "Ctrl + Shift + N cria uma nova pasta automaticamente." },
                        { isFixacao: true, question: "Aula 3: Como se chama a imagem de fundo da Área de Trabalho?", options: ["Ícone", "Barra de Tarefas", "Papel de Parede", "Menu Iniciar"], correctAnswer: 2, explanation: "Papel de Parede (Wallpaper) é a imagem de fundo do desktop." },
                        { isFixacao: true, question: "Aula 4: Antes de puxar um Pen Drive do computador, o que você deve fazer?", options: ["Apertar Esc", "Clicar em 'Ejetar com segurança'", "Desligar a tela", "Limpar a lixeira"], correctAnswer: 1, explanation: "Ejetar evita que arquivos sejam corrompidos." },
                        { isFixacao: true, question: "Aula 5: Qual destas extensões representa um arquivo de texto não editável?", options: [".docx", ".pdf", ".mp4", ".xlsx"], correctAnswer: 1, explanation: "O formato PDF preserva a formatação e geralmente não é editável." },
                        { isFixacao: true, question: "Aula 6: Onde encontramos as opções de mudar a hora e desinstalar programas?", options: ["No Bloco de Notas", "Nas Configurações ou Painel de Controle", "Na Lixeira", "No Navegador"], correctAnswer: 1, explanation: "As configurações do Windows centralizam esses controles." },
                        { isFixacao: true, question: "Aula 7: Por que as atualizações do sistema são importantes?", options: ["Para corrigir falhas de segurança e melhorar o sistema", "Para o computador ficar mais pesado", "Apenas para mudar o visual", "Para gastar mais internet"], correctAnswer: 0, explanation: "Atualizações corrigem vulnerabilidades." },
                        { isFixacao: true, question: "Aula 8: O que fazer se um programa travar (não fechar no X)?", options: ["Desligar da tomada", "Usar o Gerenciador de Tarefas (Ctrl+Shift+Esc)", "Jogar água", "Excluir o atalho"], correctAnswer: 1, explanation: "O Gerenciador de Tarefas pode forçar o fechamento de um programa travado." },
                        { isFixacao: true, question: "Aula 9: Qual é o cuidado principal ao instalar um novo programa?", options: ["Sempre avançar clicando em 'Next' sem ler", "Baixar do site oficial e ler as telas de instalação", "Instalar 5 antivírus juntos", "Usar apenas CDs"], correctAnswer: 1, explanation: "Ler evita instalar programas indesejados (barras de pesquisa, etc) junto com o software." },
                        { isFixacao: true, question: "Aula 10: Sobre a Revisão Geral, qual destas práticas é essencial?", options: ["Manter a Área de Trabalho cheia", "Fazer backup e organizar os dados em pastas", "Desligar puxando da tomada", "Não usar antivírus"], correctAnswer: 1, explanation: "O backup e a organização são fundamentais no uso diário do Windows." }
                    ],
                    content: `<h2>🎯 Atividade de Fixação - Módulo 2</h2>
<p>Responda as questões abaixo para testar seus conhecimentos. (Não vale XP)</p>
<hr style="border-color: var(--border-color); margin: 32px 0;">
<h3>Revisão em Vídeo</h3>
<p>Clique nas miniaturas abaixo para rever o conteúdo de qualquer aula do Módulo 2 e tirar suas dúvidas antes de responder:</p>
<div class="video-grid">
    <img src="https://img.youtube.com/vi/RchK_zW1ZNc/mqdefault.jpg" class="video-thumb" title="Aula 1" onclick="window.openVideoModal('https://www.youtube.com/embed/RchK_zW1ZNc?autoplay=1')">
    <img src="https://img.youtube.com/vi/kTg9zJrnnOw/mqdefault.jpg" class="video-thumb" title="Aula 2" onclick="window.openVideoModal('https://www.youtube.com/embed/kTg9zJrnnOw?autoplay=1')">
    <img src="https://img.youtube.com/vi/O6W_3Jv1ihI/mqdefault.jpg" class="video-thumb" title="Aula 3" onclick="window.openVideoModal('https://www.youtube.com/embed/O6W_3Jv1ihI?autoplay=1')">
    <img src="https://img.youtube.com/vi/XOZEj7YUVTg/mqdefault.jpg" class="video-thumb" title="Aula 4" onclick="window.openVideoModal('https://www.youtube.com/embed/XOZEj7YUVTg?autoplay=1')">
    <img src="https://img.youtube.com/vi/o1FiPSv60aY/mqdefault.jpg" class="video-thumb" title="Aula 5" onclick="window.openVideoModal('https://www.youtube.com/embed/o1FiPSv60aY?autoplay=1')">
    <img src="https://img.youtube.com/vi/o1FiPSv60aY/mqdefault.jpg" class="video-thumb" title="Aula 6" onclick="window.openVideoModal('https://www.youtube.com/embed/o1FiPSv60aY?autoplay=1')">
    <img src="https://img.youtube.com/vi/o1FiPSv60aY/mqdefault.jpg" class="video-thumb" title="Aula 7" onclick="window.openVideoModal('https://www.youtube.com/embed/o1FiPSv60aY?autoplay=1')">
    <img src="https://img.youtube.com/vi/o1FiPSv60aY/mqdefault.jpg" class="video-thumb" title="Aula 8" onclick="window.openVideoModal('https://www.youtube.com/embed/o1FiPSv60aY?autoplay=1')">
    <img src="https://img.youtube.com/vi/o1FiPSv60aY/mqdefault.jpg" class="video-thumb" title="Aula 9" onclick="window.openVideoModal('https://www.youtube.com/embed/o1FiPSv60aY?autoplay=1')">
    <img src="https://img.youtube.com/vi/o1FiPSv60aY/mqdefault.jpg" class="video-thumb" title="Aula 10" onclick="window.openVideoModal('https://www.youtube.com/embed/o1FiPSv60aY?autoplay=1')">
</div>`
                }
            ]
        },
        {
            id: 3,
            title: "Módulo 3 – Internet e Segurança Digital (15h)",
            description: "Navegação segura, redes sociais, downloads e proteção contra ameaças digitais.",
            image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&q=80",
            lessons: [
                {
                    id: "3-1",
                    title: "Aula 01: O que é a Internet, Navegadores e Buscadores",
                    duration: "Leitura (15 min)",
                    videoUrl: "https://www.youtube.com/embed/o1FiPSv60aY",
                    content: `<h2>📘 Apostila – Módulo 3 | Aula 1</h2>
<h3>Tema: O Mundo Conectado (Internet, Navegadores e Buscadores)</h3>

<div style="background-color: var(--bg-hover); padding: 24px; border-radius: var(--border-radius); border-left: 4px solid var(--accent-color); margin-bottom: 24px;">
    <h3 style="margin-top: 0; color: var(--accent-color);">🎯 Objetivo da Aula</h3>
    <p>Fazer com que o aluno compreenda a diferença fundamental entre:</p>
    <ul>
        <li>🔵 <strong>Internet</strong> (rede)</li>
        <li>🟢 <strong>Navegador</strong> (programa)</li>
        <li>🟡 <strong>Buscador</strong> (sistema de pesquisa)</li>
    </ul>
    <p style="margin-bottom: 0;">Eliminando a confusão comum de achar que “o Google é a Internet”.</p>
</div>

<div style="background-color: var(--bg-main); padding: 16px; border-radius: var(--border-radius); border: 1px dashed var(--border-color); text-align: center; margin-bottom: 32px;">
    <p style="font-size: 1.1em; font-weight: bold; margin: 0;">💡 Frase-chave da aula</p>
    <p style="font-size: 1.2em; color: var(--accent-color); margin: 8px 0 0 0;">“O Google NÃO é a internet. Ele é apenas um site dentro dela.”</p>
</div>

<hr style="border-color: var(--border-color); margin: 32px 0;">

<h3>🔵 1. O que é a Internet? (A Infraestrutura)</h3>
<p>Muitas pessoas acham que a internet é uma "nuvem" invisível ou mágica, mas ela é muito física.</p>
<p>A Internet é a maior rede de computadores do mundo. Imagine milhões de computadores, desde o seu celular até supercomputadores de grandes empresas (chamados de <strong>Servidores</strong>), todos conectados por cabos físicos.</p>
<p>👉 <em>Sim, existem cabos gigantescos que cruzam o fundo dos oceanos para ligar o Brasil à Europa e aos Estados Unidos.</em></p>

<h4>🚗 Analogia da Rodovia</h4>
<p>Pense na Internet como o sistema de rodovias, ruas e estradas de uma cidade gigantesca. As rodovias estão lá, conectando todos os lugares, mas você não consegue viajar por elas sem um <strong>veículo</strong>.</p>

<h4>🌐 O Endereço (URL)</h4>
<p>Assim como cada casa em Manaus tem um endereço (Rua, Número, CEP), cada site na internet tem o seu endereço único, que chamamos de <strong>URL</strong>.</p>
<p>👉 Exemplo: <code>www.projetosrmc.com.br</code></p>

<hr style="border-color: var(--border-color); margin: 32px 0;">

<h3>🟢 2. Os Navegadores de Internet (Os Veículos)</h3>
<p>Se a internet é a rodovia, o <strong>Navegador</strong> (ou Browser) é o seu carro.</p>
<p>É o programa instalado no seu computador ou celular que permite visualizar as páginas da web. Sem ele, você está “a pé” e não consegue acessar a rede.</p>

<h4>🌍 Principais Navegadores</h4>
<ul>
    <li><strong>Google Chrome</strong> → O mais popular, criado pelo Google</li>
    <li><strong>Microsoft Edge</strong> → Já vem instalado no Windows</li>
    <li><strong>Mozilla Firefox</strong> → Alternativa rápida e focada em privacidade</li>
    <li><strong>Safari</strong> → Padrão em dispositivos da Apple</li>
</ul>

<h4>🧩 Anatomia Básica do Navegador</h4>
<p><strong>📍 Barra de Endereços (Topo da tela)</strong><br>
É aqui que você digita o endereço exato do site quando já sabe para onde quer ir.<br>
👉 <em>Exemplo:</em> Digite <code>www.g1.com.br</code> e pressione <kbd>Enter</kbd>.<br>
✔️ Você vai direto ao site.</p>

<p><strong>🔙 Botões de Navegação</strong></p>
<ul>
    <li>⬅️ <strong>Voltar</strong> → Retorna para a página anterior</li>
    <li>🔄 <strong>Atualizar</strong> (<kbd>F5</kbd>) → Recarrega a página</li>
</ul>

<hr style="border-color: var(--border-color); margin: 32px 0;">

<h3>🟡 3. Os Buscadores (O GPS da Internet)</h3>
<p>E quando você não sabe para onde ir?</p>
<p>Se o navegador é o carro, o <strong>Buscador</strong> é o GPS. Ele é um site especializado em encontrar outros sites.</p>

<h4>🔎 Exemplos de Buscadores</h4>
<ul>
    <li><strong>Google</strong> (o mais usado)</li>
    <li><strong>Bing</strong></li>
    <li><strong>Yahoo</strong></li>
</ul>

<h4>🤖 Como o Buscador Funciona</h4>
<p>O Google utiliza programas automáticos chamados robôs (ou bots), que analisam praticamente todas as páginas da internet 24 horas por dia. Quando você digita algo, ele busca no seu enorme banco de dados e mostra os resultados mais relevantes.</p>`
                },
                {
                    id: "3-2",
                    title: "Aula 02: Downloads e Instalação Segura de Arquivos",
                    duration: "Leitura (20 min)",
                    videoUrl: "https://www.youtube.com/embed/o1FiPSv60aY",
                    content: `<h2>📘 Apostila – Módulo 3 | Aula 2</h2>
<h3>Tema: Trazendo para o PC (Downloads e Instalação Segura)</h3>

<div style="background-color: var(--bg-hover); padding: 24px; border-radius: var(--border-radius); border-left: 4px solid var(--accent-color); margin-bottom: 24px;">
    <h3 style="margin-top: 0; color: var(--accent-color);">🎯 Objetivo da Aula</h3>
    <p>Ensinar o aluno a:</p>
    <ul>
        <li>Compreender o conceito de Download</li>
        <li>Saber onde os arquivos ficam no computador</li>
        <li>Realizar instalações de forma segura</li>
        <li>Evitar vírus, adwares e programas indesejados</li>
    </ul>
</div>

<div style="background-color: var(--bg-main); padding: 16px; border-radius: var(--border-radius); border: 1px dashed var(--border-color); text-align: center; margin-bottom: 32px;">
    <p style="font-size: 1.1em; font-weight: bold; margin: 0;">💡 Frase-chave da aula</p>
    <p style="font-size: 1.2em; color: var(--accent-color); margin: 8px 0 0 0;">"Nem todo botão de download é confiável. Segurança começa na escolha do arquivo."</p>
</div>

<hr style="border-color: var(--border-color); margin: 32px 0;">

<h3>📦 1. O que é um Download? (A Encomenda)</h3>
<p>Quando você acessa um site, você está apenas “olhando a vitrine”. Mas quando decide trazer algo para o seu computador, você faz um <strong>Download</strong>.</p>

<h4>🚚 Analogia da Encomenda</h4>
<p>Fazer um download é como pedir um pacote:</p>
<ol>
    <li>Você solicita (clica no botão)</li>
    <li>A internet transporta</li>
    <li>O arquivo chega ao seu computador</li>
</ol>

<h4>📁 A Pasta Downloads (Muito Importante)</h4>
<p>Um dos erros mais comuns de iniciantes é:<br>
❌ Baixar um arquivo e não saber onde ele foi salvo<br>
✔️ No Windows, existe uma pasta padrão chamada <strong>Downloads</strong></p>

<p><strong>🖥️ Como acessar:</strong></p>
<ol>
    <li>Pressione <kbd>Windows</kbd> + <kbd>E</kbd></li>
    <li>Abra o <strong>Explorador de Arquivos</strong></li>
    <li>Clique na pasta <strong>Downloads</strong></li>
</ol>
<p>👉 <em>Tudo que vem da internet vai parar ali primeiro.</em></p>

<hr style="border-color: var(--border-color); margin: 32px 0;">

<h3>🔐 2. Regra de Ouro: A Fonte do Arquivo</h3>
<p>Assim como você não aceita uma encomenda de um desconhecido… Você não deve baixar arquivos de qualquer site.</p>

<h4>🌐 Sites Oficiais vs. Sites de Terceiros</h4>
<p>✔️ <strong>Sempre prefira o site oficial</strong><br>
Exemplos:</p>
<ul>
    <li>Quer baixar um navegador → vá ao site oficial dele</li>
    <li>Quer baixar um aplicativo → vá ao site oficial</li>
</ul>

<div style="background-color: var(--bg-hover); padding: 16px; border-radius: var(--border-radius); border-left: 4px solid #ef4444; margin-top: 16px;">
    <h4 style="margin-top: 0; color: #ef4444;">⚠️ O Perigo dos “Agregadores”</h4>
    <p>Sites que prometem:</p>
    <ul>
        <li>“Baixar tudo em um só lugar”</li>
        <li>Programas pagos de graça (pirataria)</li>
    </ul>
    <p>👉 <strong>São extremamente perigosos!</strong> Eles podem:</p>
    <ul>
        <li>Alterar o arquivo original</li>
        <li>Inserir vírus</li>
        <li>Adicionar propagandas escondidas</li>
    </ul>
</div>

<hr style="border-color: var(--border-color); margin: 32px 0;">

<h3>⚙️ 3. Instalação Segura (Evite o Automático)</h3>
<p>Aqui acontece o maior erro dos iniciantes: Clicar direto em “Avançar → Avançar → Concluir”</p>

<h4>🧩 O Instalador (.exe)</h4>
<p>Arquivos com final <code>.exe</code> são executáveis. Eles são responsáveis por instalar programas. ⚠️ <strong>Exigem atenção total.</strong></p>

<h4>🎯 A Pegadinha das “Ofertas Opcionais”</h4>
<p>Durante a instalação, podem aparecer opções como:</p>
<ul>
    <li>“Instalar antivírus adicional”</li>
    <li>“Mudar página inicial do navegador”</li>
    <li>“Adicionar barra de ferramentas”</li>
</ul>
<p>👉 <em>Essas opções geralmente já vêm marcadas automaticamente!</em></p>

<div style="background-color: var(--bg-hover); padding: 16px; border-radius: var(--border-radius); border-left: 4px solid var(--accent-color); margin-top: 16px;">
    <h4 style="margin-top: 0;">🧠 Regra de Ouro da Instalação</h4>
    <p>✔️ Leia cada tela<br>
    ✔️ Desmarque o que não for necessário<br>
    ✔️ Instale apenas o que você realmente quer</p>
</div>

<hr style="border-color: var(--border-color); margin: 32px 0;">

<h3>📂 4. Tipos de Arquivos Mais Comuns</h3>
<p>Conhecer as extensões evita problemas:</p>
<ul>
    <li><code>.exe</code> → Programa (instalador) ⚠️ <em>Atenção</em></li>
    <li><code>.pdf</code> → Documento</li>
    <li><code>.jpg</code> / <code>.png</code> → Imagens</li>
    <li><code>.mp4</code> → Vídeos</li>
    <li><code>.zip</code> / <code>.rar</code> → Arquivos compactados</li>
</ul>

<hr style="border-color: var(--border-color); margin: 32px 0;">

<div style="background-color: var(--bg-main); padding: 24px; border-radius: var(--border-radius); border: 1px dashed var(--border-color);">
    <h3 style="margin-top: 0;">🧪 Atividade Prática (Mão na Massa)</h3>
    <p>Agora vamos aplicar tudo na prática:</p>
    
    <p><strong>🔎 1. A Busca</strong></p>
    <ul>
        <li>Abra o navegador</li>
        <li>Pesquise pelo programa (ex: VLC Media Player ou leitor de PDF)</li>
    </ul>

    <p><strong>🧭 2. Identificar o Site Oficial</strong></p>
    <ul>
        <li>Ignore anúncios patrocinados</li>
        <li>Clique apenas no site oficial</li>
    </ul>

    <p><strong>⬇️ 3. Fazer o Download</strong></p>
    <ul>
        <li>Encontrar o botão correto ⚠️ <em>Cuidado com botões falsos</em></li>
    </ul>

    <p><strong>📁 4. Localizar o Arquivo</strong></p>
    <ul>
        <li>Vá até a pasta Downloads</li>
        <li>Identifique o arquivo <code>.exe</code></li>
    </ul>

    <p><strong>⚙️ 5. Instalação Consciente</strong></p>
    <ul>
        <li>Clique duas vezes no arquivo</li>
        <li>Leia cada tela com atenção</li>
    </ul>
    <p>👉 <em>Perguntas importantes:</em> O que essa tela está pedindo? Existe alguma opção marcada que não deveria?</p>

    <p><strong>✅ 6. Teste Final</strong></p>
    <ul>
        <li>Abra o programa instalado (pode ser pelo Menu Iniciar ou Área de Trabalho)</li>
        <li>✔️ Confirme que funcionou corretamente</li>
    </ul>
</div>`
                },
                {
                    id: "3-3",
                    title: "Aula 03: Criação, uso e organização de e-mails",
                    duration: "Leitura (20 min)",
                    videoUrl: "https://www.youtube.com/embed/o1FiPSv60aY",
                    content: `<h2>📘 Apostila – Módulo 3 | Aula 3</h2>
<h3>Tema: A Identidade Digital (E-mail)</h3>

<div style="background-color: var(--bg-hover); padding: 24px; border-radius: var(--border-radius); border-left: 4px solid var(--accent-color); margin-bottom: 24px;">
    <h3 style="margin-top: 0; color: var(--accent-color);">🎯 Objetivo da Aula</h3>
    <p>Fazer o aluno compreender o e-mail como:</p>
    <ul>
        <li>Sua identidade digital</li>
        <li>Um meio de comunicação formal</li>
        <li>Uma ferramenta essencial para o dia a dia</li>
    </ul>
    <p>Além disso, ensinar:</p>
    <ul>
        <li>Criação de e-mail</li>
        <li>Envio correto de mensagens</li>
        <li>Organização da caixa de entrada</li>
    </ul>
</div>

<div style="background-color: var(--bg-main); padding: 16px; border-radius: var(--border-radius); border: 1px dashed var(--border-color); text-align: center; margin-bottom: 32px;">
    <p style="font-size: 1.1em; font-weight: bold; margin: 0;">💡 Frase-chave da aula</p>
    <p style="font-size: 1.2em; color: var(--accent-color); margin: 8px 0 0 0;">"Seu e-mail é o seu RG na internet. Sem ele, você não existe no mundo digital."</p>
</div>

<hr style="border-color: var(--border-color); margin: 32px 0;">

<h3>🪪 1. O que é o E-mail? (O RG Digital)</h3>
<p>E-mail significa Electronic Mail (Correio Eletrônico). Ele surgiu antes mesmo da internet como conhecemos hoje.</p>

<h4>📬 Analogia da Caixa de Correio</h4>
<p>Assim como o carteiro precisa do seu endereço para entregar uma carta… A internet precisa do seu e-mail para entregar:</p>
<ul>
    <li>Mensagens</li>
    <li>Boletos</li>
    <li>Links de recuperação de senha</li>
</ul>

<h4>🌍 O Passaporte da Internet</h4>
<p>O e-mail é obrigatório para:</p>
<ul>
    <li>Criar contas em aplicativos</li>
    <li>Baixar apps no celular</li>
    <li>Acessar serviços online</li>
</ul>
<p>👉 <em>Sem e-mail, você praticamente não consegue usar a internet.</em></p>

<hr style="border-color: var(--border-color); margin: 32px 0;">

<h3>🧩 2. Anatomia do E-mail</h3>
<p>Exemplo: 👉 <code>joao.silva@gmail.com</code></p>
<p>Vamos dividir:</p>

<ul>
    <li><strong>👤 Nome de Usuário (joao.silva)</strong>
        <ul>
            <li>Identifica a pessoa</li>
            <li>Deve ser único</li>
            <li>Pode ter números ou pontos</li>
        </ul>
    </li>
    <li><strong>@ Arroba</strong>
        <ul>
            <li>Significa “em” (do inglês <em>at</em>)</li>
        </ul>
    </li>
    <li><strong>🌐 Provedor (gmail.com)</strong>
        <ul>
            <li>É a empresa que hospeda o e-mail (Exemplos: Gmail, Outlook, Yahoo)</li>
        </ul>
    </li>
</ul>

<p>📖 <strong>Leitura Completa:</strong> <code>joao.silva@gmail.com</code> significa "João Silva no Gmail".</p>

<hr style="border-color: var(--border-color); margin: 32px 0;">

<h3>✉️ 3. Escrevendo um E-mail Profissional</h3>
<p>O e-mail é mais formal que aplicativos de mensagem.</p>

<h4>📝 Assunto (Subject)</h4>
<p>É o título da mensagem.</p>
<p>✔️ Deve ser claro e direto<br>
❌ Nunca escreva o texto inteiro aqui</p>
<p><em>Exemplo:</em> 👉 "Envio de Currículo – Vaga de Vendas"</p>

<h4>🧾 Corpo do E-mail</h4>
<p>Estrutura ideal:</p>
<ol>
    <li>Saudação</li>
    <li>Mensagem</li>
    <li>Despedida</li>
    <li>Nome</li>
</ol>

<div style="background-color: var(--bg-hover); padding: 16px; border-radius: var(--border-radius); border-left: 4px solid var(--border-color); margin-top: 16px;">
    <p style="margin-top: 0; font-weight: bold;">📌 Exemplo:</p>
    <p>Olá, tudo bem?<br>
    Estou enviando meu currículo para a vaga anunciada.<br>
    Atenciosamente,<br>
    Ricardo Matos Campos</p>
</div>

<h4>🧠 Para, CC e CCO</h4>
<ul>
    <li><strong>📥 Para (To):</strong> Destinatário principal</li>
    <li><strong>📄 CC (Com Cópia):</strong> Outras pessoas que precisam acompanhar</li>
    <li><strong>🕵️ CCO (Cópia Oculta):</strong> Modo oculto. Envia para várias pessoas e ninguém vê os outros destinatários. Ideal para preservar privacidade.</li>
</ul>

<hr style="border-color: var(--border-color); margin: 32px 0;">

<h3>📂 4. Organização e Spam</h3>

<ul>
    <li><strong>📥 Caixa de Entrada:</strong> Onde chegam os e-mails normais.</li>
    <li><strong>🚫 Spam (Lixo Eletrônico):</strong> Mensagens indesejadas ou suspeitas.
        <p>⚠️ <em>Importante: Às vezes e-mails importantes podem cair aqui. Verifique de vez em quando.</em></p>
    </li>
    <li><strong>🗂️ Pastas / Marcadores:</strong> Servem para organizar sua caixa de entrada (Ex: Contas, Trabalho, Curso). Evita bagunça e facilita encontrar mensagens.</li>
</ul>

<hr style="border-color: var(--border-color); margin: 32px 0;">

<div style="background-color: var(--bg-main); padding: 24px; border-radius: var(--border-radius); border: 1px dashed var(--border-color);">
    <h3 style="margin-top: 0;">🧪 Atividade Prática (Mão na Massa)</h3>
    
    <p><strong>👤 1. Criação da Conta</strong></p>
    <ul>
        <li>Acesse Gmail ou Outlook</li>
        <li>Crie um e-mail passo a passo</li>
    </ul>

    <div style="background-color: var(--bg-hover); padding: 16px; border-radius: var(--border-radius); border-left: 4px solid #f59e0b; margin: 16px 0;">
        <p style="margin: 0; color: #f59e0b;"><strong>💡 Dica de Ouro:</strong> Anote seu e-mail e senha em local seguro. A maioria dos iniciantes esquece rapidamente.</p>
    </div>

    <p><strong>📱 Segurança</strong></p>
    <ul>
        <li>Cadastre um número de telefone real para recuperação de senha.</li>
    </ul>

    <p><strong>✉️ 2. Primeiro E-mail</strong></p>
    <ul>
        <li>Envie para o instrutor. Assunto: 👉 <em>Teste de Aula – [Seu Nome]</em></li>
    </ul>

    <p><strong>📎 3. Resposta com Anexo</strong></p>
    <ul>
        <li>O instrutor responde com um arquivo (PDF ou imagem)</li>
    </ul>

    <p><strong>📥 4. Baixar o Anexo</strong></p>
    <ul>
        <li>Abrir o e-mail</li>
        <li>Fazer o download</li>
    </ul>

    <p><strong>🗂️ 5. Organização</strong></p>
    <ul>
        <li>Criar uma pasta: 👉 <em>“Curso de Informática”</em></li>
        <li>E guardar o e-mail nela</li>
    </ul>
</div>`
                },
                {
                    id: "3-4",
                    title: "Aula 04: Segurança em e-mails (Phishing e Anexos)",
                    duration: "Leitura (20 min)",
                    videoUrl: "https://www.youtube.com/embed/o1FiPSv60aY",
                    content: `<h2>📘 Apostila – Módulo 3 | Aula 4</h2>
<h3>Tema: Armadilhas na Caixa de Entrada (Phishing e Segurança)</h3>

<div style="background-color: var(--bg-hover); padding: 24px; border-radius: var(--border-radius); border-left: 4px solid var(--accent-color); margin-bottom: 24px;">
    <h3 style="margin-top: 0; color: var(--accent-color);">🎯 Objetivo da Aula</h3>
    <p>Desenvolver o senso crítico do aluno para:</p>
    <ul>
        <li>Identificar e-mails falsos</li>
        <li>Entender o conceito de Phishing</li>
        <li>Verificar links com segurança</li>
        <li>Evitar abrir anexos perigosos</li>
    </ul>
</div>

<div style="background-color: var(--bg-main); padding: 16px; border-radius: var(--border-radius); border: 1px dashed var(--border-color); text-align: center; margin-bottom: 32px;">
    <p style="font-size: 1.1em; font-weight: bold; margin: 0;">💡 Frase-chave da aula</p>
    <p style="font-size: 1.2em; color: var(--accent-color); margin: 8px 0 0 0;">"Se o e-mail te faz agir com pressa, pare. Pode ser golpe."</p>
</div>

<hr style="border-color: var(--border-color); margin: 32px 0;">

<h3>🎣 1. O que é Phishing? (A Pescaria Digital)</h3>
<p>A palavra Phishing vem do inglês <em>fishing</em>, que significa “pescar”.</p>

<h4>🎯 Analogia da Pescaria</h4>
<ul>
    <li>O criminoso = <strong>pescador</strong></li>
    <li>O e-mail falso = <strong>isca</strong></li>
    <li>O usuário desatento = <strong>peixe</strong></li>
</ul>
<p>👉 <em>O golpista envia milhares de mensagens esperando alguém “morder”.</em></p>

<div style="background-color: var(--bg-hover); padding: 16px; border-radius: var(--border-radius); border-left: 4px solid #ef4444; margin-top: 16px;">
    <h4 style="margin-top: 0; color: #ef4444;">⚠️ A Arma Principal: Emoção</h4>
    <p>Golpes usam:</p>
    <ul>
        <li><strong>Medo</strong> 😨 → “Sua conta será bloqueada”</li>
        <li><strong>Urgência</strong> ⏰ → “Pague em 2 horas”</li>
        <li><strong>Ganho fácil</strong> 🎁 → “Você ganhou um prêmio”</li>
    </ul>
    <p>👉 <em>Tudo para fazer você agir sem pensar.</em></p>
</div>

<hr style="border-color: var(--border-color); margin: 32px 0;">

<h3>🕵️ 2. Como identificar um e-mail falso (Remetente)</h3>
<p>Erro comum: 👉 Confiar apenas no <strong>nome exibido</strong></p>

<h4>📧 Nome vs. E-mail Real</h4>
<p>Qualquer pessoa pode escrever: 👉 “Banco Itaú”</p>
<p>Mas o e-mail verdadeiro pode ser: ❌ <code>suporte_itau_2026@hotmail.com</code></p>

<div style="background-color: var(--bg-hover); padding: 16px; border-radius: var(--border-radius); border-left: 4px solid #10b981; margin-top: 16px;">
    <h4 style="margin-top: 0; color: #10b981;">✅ Regra de Ouro</h4>
    <p>Empresas reais usam <strong>domínio próprio</strong>:</p>
    <ul>
        <li>✔️ <code>@itau.com.br</code></li>
        <li>✔️ <code>@caixa.gov.br</code></li>
        <li>❌ <em>Nunca @gmail, @hotmail ou @yahoo</em></li>
    </ul>
</div>

<hr style="border-color: var(--border-color); margin: 32px 0;">

<h3>🖱️ 3. Links Maliciosos (Regra do Mouse)</h3>
<p>Essa é uma das técnicas mais importantes da internet.</p>

<div style="background-color: var(--bg-hover); padding: 16px; border-radius: var(--border-radius); border-left: 4px solid #f59e0b; margin-top: 16px; margin-bottom: 16px;">
    <p style="margin-top: 0; margin-bottom: 0; color: #f59e0b;"><strong>🛑 Regra de Ouro:</strong> Nunca clique direto. Primeiro observe.</p>
</div>

<h4>👇 Como fazer</h4>
<ol>
    <li>Passe o mouse sobre o link</li>
    <li><strong>NÃO</strong> clique</li>
    <li>Observe o canto da tela</li>
</ol>

<p><strong>🚨 Exemplo:</strong><br>
Botão diz: 👉 “Acessar minha conta”<br>
Mas o link real no canto da tela é: 👉 <code>site-estranho.com/login</code><br>
❗ <strong>Isso é golpe</strong></p>

<hr style="border-color: var(--border-color); margin: 32px 0;">

<h3>📎 4. Anexos Suspeitos (Cavalo de Troia)</h3>
<p>Lembra da Aula 02? Aqui o perigo volta.</p>

<h4>🎁 Analogia</h4>
<p>Um anexo desconhecido é como um pacote misterioso na rua: <strong>Você não abre.</strong></p>

<h4>⚠️ Arquivos perigosos</h4>
<p>Nunca abrir, principalmente de desconhecidos:</p>
<ul>
    <li><code>.exe</code></li>
    <li><code>.zip</code></li>
    <li><code>.rar</code></li>
    <li><code>.scr</code></li>
</ul>

<h4>✅ Mais seguros (Mas ainda assim, com atenção)</h4>
<ul>
    <li><code>.pdf</code></li>
    <li><code>.jpg</code></li>
    <li><code>.png</code></li>
</ul>

<hr style="border-color: var(--border-color); margin: 32px 0;">

<div style="background-color: var(--bg-main); padding: 24px; border-radius: var(--border-radius); border: 1px dashed var(--border-color);">
    <h3 style="margin-top: 0;">🧪 Atividade Prática: Detetive de E-mail</h3>
    
    <p><strong>🖥️ 1. Análise de Casos</strong></p>
    <ul>
        <li>O professor apresenta exemplos reais de golpes.</li>
    </ul>

    <p><strong>🎯 2. Jogo dos 7 Erros</strong></p>
    <p>Os alunos devem identificar:</p>
    <ul>
        <li>Erros de português</li>
        <li>E-mail falso</li>
        <li>Urgência exagerada</li>
        <li>Saudação genérica</li>
        <li>Links suspeitos</li>
    </ul>

    <p><strong>🧠 3. Treinando a Regra do Mouse</strong></p>
    <ul>
        <li>Abrir o e-mail criado na aula anterior</li>
        <li>Receber um link “disfarçado”</li>
        <li>Passar o mouse e analisar</li>
        <li>👉 <em>Descobrir para onde o link realmente leva</em></li>
    </ul>
</div>`
                },
                {
                    id: "3-5",
                    title: "Aula 05: Redes Sociais, uso consciente e privacidade",
                    duration: "Leitura (20 min)",
                    videoUrl: "https://www.youtube.com/embed/o1FiPSv60aY",
                    content: `<h2>📘 Apostila – Módulo 3 | Aula 5</h2>
<h3>Tema: A Praça Pública Digital (Redes Sociais e Privacidade)</h3>

<div style="background-color: var(--bg-hover); padding: 24px; border-radius: var(--border-radius); border-left: 4px solid var(--accent-color); margin-bottom: 24px;">
    <h3 style="margin-top: 0; color: var(--accent-color);">🎯 Objetivo da Aula</h3>
    <p>Quebrar a ilusão de que a internet é um ambiente privado. Fazer o aluno entender como as redes sociais lucram, os perigos da superexposição (<em>oversharing</em>) e como configurar o WhatsApp, o Instagram e o Facebook para não serem alvos fáceis de criminosos.</p>
</div>

<hr style="border-color: var(--border-color); margin: 32px 0;">

<h3>💰 1. A Regra de Ouro: "Se é de graça, o produto é você"</h3>
<p>Comece a aula com uma reflexão provocativa: 👉 <em>Como o Facebook, Instagram, TikTok e o WhatsApp ganham bilhões de dólares se você não paga nenhuma mensalidade para usá-los?</em></p>

<h4>O Modelo de Negócio</h4>
<p>As redes sociais são, na verdade, grandes empresas de publicidade. O que elas vendem é a sua atenção e os seus dados.</p>

<h4>O Algoritmo</h4>
<p>Tudo o que você faz na rede é monitorado por um robô (o algoritmo). Quanto tempo você passa olhando a foto de um carro, qual vídeo você curte, quem são seus familiares. O robô junta tudo isso para criar um "perfil de consumidor" e vender anúncios altamente direcionados.</p>

<h4>A Conclusão</h4>
<p>Saber disso não significa que devemos parar de usar as redes, mas sim que devemos ter consciência de que nada lá é totalmente privado.</p>

<hr style="border-color: var(--border-color); margin: 32px 0;">

<h3>🛋️ 2. A Síndrome da Sala de Estar (A Falsa Privacidade)</h3>
<p>Muitas pessoas cometem o erro de pegar o celular enquanto estão sozinhas no conforto do sofá de casa e fazer uma postagem. Essa sensação de isolamento físico cria uma falsa sensação de privacidade digital.</p>

<h4>A Praça Pública</h4>
<p>Postar algo em uma rede social aberta é literalmente o equivalente a subir em um caixote no meio de uma praça lotada com um megafone e gritar aquela informação para milhares de desconhecidos.</p>

<div style="background-color: var(--bg-hover); padding: 16px; border-radius: var(--border-radius); border-left: 4px solid #f59e0b; margin-top: 16px;">
    <h4 style="margin-top: 0; color: #f59e0b;">A Memória de Elefante da Internet</h4>
    <p>👉 <strong>"Caiu na rede, é peixe"</strong></p>
    <p>Depois que uma foto, vídeo ou texto é publicado, você perde o controle sobre ele. Mesmo que você apague 1 minuto depois, alguém pode ter tirado um Print Screen (captura de tela).<br>
    👉 <em>Nunca poste algo que você não diria em voz alta em público.</em></p>
</div>

<hr style="border-color: var(--border-color); margin: 32px 0;">

<h3>⚠️ 3. Os Perigos da Superexposição (Oversharing)</h3>
<p>O "Oversharing" é o ato de compartilhar informações demais. É aqui que os criminosos coletam munição para aplicar golpes.</p>

<h4>O Check-in de Viagem (O Convite ao Ladrão)</h4>
<p>Um erro clássico é a ostentação em tempo real. Imagine que você vai tirar 15 dias de férias e viaja para o Rio de Janeiro.<br>
Postar: 👉 <em>"Partiu, volto em 15 dias!"</em><br>
É o mesmo que pendurar uma faixa na frente da sua casa dizendo que ela está vazia.</p>

<p>✔️ <strong>Dica de Segurança:</strong> Poste as fotos da viagem apenas depois que já tiver retornado para casa.</p>

<h4>A Rotina e os Uniformes</h4>
<p>Postar fotos diárias mostrando:</p>
<ul>
    <li>O trajeto para o trabalho</li>
    <li>O uniforme da empresa (com crachá)</li>
    <li>O uniforme da escola dos filhos</li>
</ul>
<p>👉 <em>Fornece a criminosos o horário e a localização exata da família.</em></p>

<h4>Munição para Senhas</h4>
<p>Muitos hackers não usam programas difíceis para adivinhar senhas. Eles olham o Instagram da vítima.<br>
Exemplo: 👉 <em>"Feliz aniversário de 2 anos, Rex!"</em><br>
O criminoso já sabe o nome do animal e uma data importante (informações que podem ser usadas como senha ou resposta de segurança).</p>

<hr style="border-color: var(--border-color); margin: 32px 0;">

<h3>📱 4. O Golpe do WhatsApp (Clonagem e Perfil Falso)</h3>
<p>Como estamos no Brasil, uma aula de redes sociais precisa obrigatoriamente falar do WhatsApp. Explique a diferença entre os dois golpes mais comuns:</p>

<h4>1. 🔁 Clonagem (Roubo do Número)</h4>
<p>O golpista:</p>
<ul>
    <li>Liga se passando por funcionário de empresa ou instituição</li>
    <li>Diz que enviou um código de 6 dígitos</li>
    <li>Pede para a pessoa informar</li>
</ul>
<p>👉 <em>Esse código é, na verdade, a autorização de instalação do WhatsApp. Ao informar, a pessoa perde o acesso ao próprio WhatsApp.</em></p>

<h4>2. 👤 Perfil Falso (A Nova Conta)</h4>
<p>O criminoso:</p>
<ul>
    <li>Pega uma foto pública da vítima</li>
    <li>Cria um WhatsApp com outro número</li>
    <li>Envia mensagens para familiares</li>
</ul>
<p><em>Exemplo:</em> 👉 “Mãe, troquei de número, anota o novo. Meu aplicativo do banco bloqueou, me faz um Pix urgente?”</p>

<hr style="border-color: var(--border-color); margin: 32px 0;">

<h3>🧱 5. O Muro da Sua Casa (Configurações de Privacidade)</h3>
<p>Nós construímos muros ao redor de nossas casas para proteger nossa família. 👉 <em>Devemos fazer o mesmo nas redes sociais.</em></p>

<h4>Contas Privadas vs. Públicas</h4>
<p>Recomende fortemente que os alunos deixem seus perfis do Instagram e Facebook como privados (fechados). Assim, apenas pessoas autorizadas poderão ver as informações.</p>

<h4>Limpando Amigos Desconhecidos</h4>
<p>Não faz sentido ter 3.000 amigos no Facebook se você só conhece 100. 👉 <em>Pessoas desconhecidas não precisam acompanhar sua rotina.</em></p>

<hr style="border-color: var(--border-color); margin: 32px 0;">

<div style="background-color: var(--bg-main); padding: 24px; border-radius: var(--border-radius); border: 1px dashed var(--border-color);">
    <h3 style="margin-top: 0;">🧪 Dinâmica Prática Sugerida (Mão na Massa)</h3>
    <p>Nesta aula, o laboratório prático é uma Auditoria de Privacidade nos próprios celulares dos alunos.</p>
    
    <p><strong>🔒 1. Blindando o WhatsApp</strong></p>
    <ul>
        <li>Peça para todos abrirem: 👉 <em>WhatsApp → Configurações → Privacidade</em></li>
        <li><strong>Ajuste:</strong> Foto do perfil → alterar de “Todos” para “Meus contatos”</li>
        <li><strong>Explicação:</strong> Isso impede que golpistas de fora da agenda roubem a foto para criar perfis falsos.</li>
    </ul>

    <p><strong>🔐 2. Trancando as Portas do Instagram/Facebook</strong></p>
    <ul>
        <li><strong>📸 Instagram:</strong> Acessar configurações e ativar a opção <em>Conta Privada</em>.</li>
        <li><strong>👥 Facebook:</strong> Ocultar lista de amigos.</li>
        <li><strong>Explicação:</strong> Golpistas usam essa lista para identificar familiares e aplicar golpes (ex: golpe do Pix).</li>
    </ul>

    <div style="background-color: var(--bg-hover); padding: 16px; border-radius: var(--border-radius); border-left: 4px solid var(--accent-color); margin-top: 16px;">
        <p style="margin: 0;"><strong>💬 Observação Final:</strong> Este conteúdo costuma gerar muitos debates em sala de aula, pois todo aluno conhece alguém que já caiu no golpe do WhatsApp ou expõe demais a própria vida na internet. Aproveite isso para estimular a participação e reflexão!</p>
    </div>
</div>`
                },
                {
                    id: "3-6",
                    title: "Aula 06: Senhas Fortes e Cofres de Senha",
                    duration: "Leitura (20 min)",
                    videoUrl: "https://www.youtube.com/embed/o1FiPSv60aY",
                    content: `<h2>📘 Apostila – Módulo 3 | Aula 6</h2>
<h3>Tema: As Chaves do Seu Castelo (Senhas Fortes e Cofres de Senha)</h3>

<div style="background-color: var(--bg-hover); padding: 24px; border-radius: var(--border-radius); border-left: 4px solid var(--accent-color); margin-bottom: 24px;">
    <h3 style="margin-top: 0; color: var(--accent-color);">🎯 Objetivo da Aula</h3>
    <p>Ensinar a importância de criar senhas fortes e únicas para cada serviço, abandonar os velhos hábitos (como usar datas de nascimento ou a palavra "senha123") e introduzir o conceito de gerenciadores de senhas (Cofres).</p>
</div>

<div style="background-color: var(--bg-main); padding: 16px; border-radius: var(--border-radius); border: 1px dashed var(--border-color); text-align: center; margin-bottom: 32px;">
    <p style="font-size: 1.1em; font-weight: bold; margin: 0;">💡 Frase-chave da aula</p>
    <p style="font-size: 1.2em; color: var(--accent-color); margin: 8px 0 0 0;">"Sua senha é como a sua escova de dentes: não empreste a ninguém e troque se cair no chão."</p>
</div>

<hr style="border-color: var(--border-color); margin: 32px 0;">

<h3>🔐 1. O Problema das Senhas Fracas</h3>
<p>Na era digital, a sua senha é a única coisa que impede um criminoso de acessar o seu e-mail (seu RG digital), ler suas mensagens íntimas e roubar o seu dinheiro.</p>

<div style="background-color: var(--bg-hover); padding: 16px; border-radius: var(--border-radius); border-left: 4px solid #ef4444; margin-top: 16px;">
    <h4 style="margin-top: 0; color: #ef4444;">❌ Os Erros Mais Comuns</h4>
    <ul>
        <li>Usar o nome do cachorro, filho ou cônjuge (fáceis de achar no Instagram).</li>
        <li>Datas de nascimento.</li>
        <li>Sequências de teclado: <code>123456</code>, <code>qwerty</code>, <code>asdfgh</code>.</li>
        <li><strong>O pior de todos:</strong> Usar a mesma senha para tudo. Se um site vazar a sua senha, os hackers testarão essa mesma senha em todos os outros sites.</li>
    </ul>
</div>

<hr style="border-color: var(--border-color); margin: 32px 0;">

<h3>💪 2. A Anatomia de uma Senha Forte</h3>
<p>Uma senha forte não precisa ser impossível de lembrar, mas deve ser longa e variada. A matemática joga a favor: <strong>tamanho é mais importante que complexidade extrema.</strong></p>

<h4>A Regra do 12+</h4>
<p>Sua senha deve ter no mínimo 12 caracteres, misturando:</p>
<ul>
    <li>Letras Maiúsculas</li>
    <li>Letras Minúsculas</li>
    <li>Números</li>
    <li>Símbolos (<code>@</code>, <code>#</code>, <code>$</code>, <code>!</code>, <code>%</code>)</li>
</ul>

<h4>🧠 Dica de Ouro: Frase-Senha (Passphrase)</h4>
<p>Em vez de tentar lembrar <code>Xy!4pQ9@</code>, crie uma frase que faça sentido para você, mas que seja impossível para os outros adivinharem.</p>
<p><em>Exemplo de Frase-Senha Forte:</em><br>
👉 <code>GostoDeCafeComPao@2026!</code></p>
<ul>
    <li>Fácil de decorar.</li>
    <li>Muito longa (mais de 20 caracteres).</li>
    <li>Praticamente inquebrável para os robôs dos hackers.</li>
</ul>

<hr style="border-color: var(--border-color); margin: 32px 0;">

<h3>🧰 3. O Cofre de Senhas (Gerenciadores)</h3>
<p>Se devemos ter uma senha única para cada site (Facebook, E-mail, Banco, Netflix, Amazon), como vamos lembrar de todas elas?</p>
<p>A resposta não é um caderninho, e sim um <strong>Gerenciador de Senhas</strong>.</p>

<h4>O que é um Gerenciador?</h4>
<p>É como um cofre-forte digital. Ele guarda todas as suas senhas de forma criptografada. Você só precisa decorar <strong>uma única senha mestre</strong> para abrir o cofre. O próprio programa cria e preenche senhas fortíssimas para os outros sites automaticamente.</p>

<h4>Bons Gerenciadores (Seguros e Gratuitos)</h4>
<ul>
    <li><strong>Bitwarden</strong> (Muito recomendado, gratuito)</li>
    <li><strong>1Password</strong> (Excelente, pago)</li>
    <li><strong>Google Password Manager</strong> (Integrado ao Google Chrome/Conta Google)</li>
</ul>

<hr style="border-color: var(--border-color); margin: 32px 0;">

<div style="background-color: var(--bg-main); padding: 24px; border-radius: var(--border-radius); border: 1px dashed var(--border-color);">
    <h3 style="margin-top: 0;">🧪 Atividade Prática (Mão na Massa)</h3>
    
    <p><strong>📝 1. Testando a Força da Senha</strong></p>
    <ul>
        <li>O instrutor acessará um site como <em>howsecureismypassword.net</em> (ou similar) na tela.</li>
        <li>O professor mostrará quanto tempo um computador demora para quebrar "123456" (instantâneo) versus a frase-senha "GostoDeCafeComPao@2026!" (milênios).</li>
    </ul>

    <p><strong>💡 2. Criando uma Frase-Senha</strong></p>
    <ul>
        <li>Cada aluno deve pensar (sem falar em voz alta) em uma frase que marcou a sua vida, título de música ou ditado popular.</li>
        <li>Adaptar essa frase colocando algumas letras maiúsculas, um número no final e um caractere especial.</li>
    </ul>

    <p><strong>🔐 3. Configurando o Cofre do Navegador</strong></p>
    <ul>
        <li>Abra o navegador (Google Chrome).</li>
        <li>Vá nas configurações e procure por "Gerenciador de Senhas" ou "Senhas".</li>
        <li>Veja como o próprio navegador pode guardar suas senhas de forma segura, exigindo a senha do computador (ou digital no celular) para visualizá-las.</li>
    </ul>
</div>`
                },
                {
                    id: "3-7",
                    title: "Aula 07: Autenticação em 2 Fatores (2FA) e Antivírus",
                    duration: "Leitura (20 min)",
                    videoUrl: "https://www.youtube.com/embed/o1FiPSv60aY",
                    content: `<h2>📘 Apostila – Módulo 3 | Aula 7</h2>
<h3>Tema: A Tranca Dupla (2FA) e o Segurança do PC (Antivírus)</h3>

<div style="background-color: var(--bg-hover); padding: 24px; border-radius: var(--border-radius); border-left: 4px solid var(--accent-color); margin-bottom: 24px;">
    <h3 style="margin-top: 0; color: var(--accent-color);">🎯 Objetivo da Aula</h3>
    <p>Apresentar a Autenticação em Duas Etapas (2FA) como a ferramenta mais vital de segurança na internet atual e desmistificar a função e os limites de um programa antivírus.</p>
</div>

<hr style="border-color: var(--border-color); margin: 32px 0;">

<h3>🚪 1. O que é Autenticação em Dois Fatores (2FA)?</h3>
<p>Mesmo com uma senha forte, existe o risco de você cair em um golpe de Phishing e entregar sua senha para o hacker. E agora? O 2FA é a sua salvação.</p>

<h4>Analogia da Porta e do Cadeado</h4>
<p>Ter apenas uma senha é como ter a chave da porta. Se roubarem a chave, o ladrão entra.<br>
O <strong>2FA (Two-Factor Authentication)</strong> é como adicionar um cadeado na porta que só você tem a senha. Mesmo que o ladrão tenha a chave principal, ele não consegue entrar sem o código extra.</p>

<div style="background-color: var(--bg-hover); padding: 16px; border-radius: var(--border-radius); border-left: 4px solid #10b981; margin-top: 16px;">
    <h4 style="margin-top: 0; color: #10b981;">Como Funciona na Prática?</h4>
    <p>Para entrar na sua conta, o sistema exige:</p>
    <ol>
        <li><strong>Algo que você sabe:</strong> Sua Senha.</li>
        <li><strong>Algo que você tem:</strong> Um código numérico que chega no seu celular.</li>
    </ol>
    <p>👉 <em>Como o hacker da Rússia não tem o seu celular em mãos, ele não consegue acessar sua conta, mesmo sabendo a senha!</em></p>
</div>

<hr style="border-color: var(--border-color); margin: 32px 0;">

<h3>📱 2. Os Tipos de 2FA</h3>
<p>Nem todas as "Trancas Duplas" são iguais.</p>

<ul>
    <li><strong>SMS (Mensagem de Texto):</strong> O código chega por SMS. É melhor que nada, mas é o mais fraco, pois o seu chip de celular pode ser clonado (SIM Swap).</li>
    <li><strong>Aplicativo Autenticador:</strong> É o mais seguro. Você instala um aplicativo como <em>Google Authenticator</em> ou <em>Microsoft Authenticator</em>. Ele gera códigos que mudam a cada 30 segundos offline.</li>
</ul>

<hr style="border-color: var(--border-color); margin: 32px 0;">

<h3>🛡️ 3. O Antivírus (O Guarda do Computador)</h3>
<p>Por muito tempo, acreditou-se que ter um antivírus instalado significava estar 100% seguro. Hoje não é mais assim.</p>

<h4>O Windows Defender</h4>
<p>A boa notícia: Se você usa o Windows 10 ou 11, você já tem um excelente antivírus nativo e gratuito, o <strong>Windows Defender</strong> (ou Segurança do Windows). Para o uso doméstico e de pequenos escritórios, ele é mais do que suficiente.</p>

<div style="background-color: var(--bg-hover); padding: 16px; border-radius: var(--border-radius); border-left: 4px solid #ef4444; margin-top: 16px;">
    <h4 style="margin-top: 0; color: #ef4444;">⚠️ O Antivírus Não Faz Milagres</h4>
    <p>O antivírus age como um guarda de shopping.</p>
    <ul>
        <li>Ele barra ameaças conhecidas e arquivos suspeitos (ex: vírus de pen drive).</li>
        <li><strong>Mas se você (o dono) disser ao guarda:</strong> "Deixe esse criminoso entrar, ele é meu amigo" (ou seja, clicar em "Ignorar aviso e instalar mesmo assim"), o antivírus não vai conseguir te proteger.</li>
    </ul>
    <p>👉 <strong>O melhor antivírus é o usuário bem treinado.</strong></p>
</div>

<hr style="border-color: var(--border-color); margin: 32px 0;">

<div style="background-color: var(--bg-main); padding: 24px; border-radius: var(--border-radius); border: 1px dashed var(--border-color);">
    <h3 style="margin-top: 0;">🧪 Atividade Prática (Mão na Massa)</h3>
    
    <p><strong>🔐 1. Ativando o 2FA no WhatsApp</strong></p>
    <ul>
        <li>Pegue o celular. Abra o WhatsApp.</li>
        <li>Vá em <em>Configurações → Conta → Confirmação em Duas Etapas</em>.</li>
        <li>Ative a opção criando uma senha (PIN) de 6 dígitos que você nunca esquecerá.</li>
        <li><strong>Importância:</strong> Isso impede definitivamente a clonagem da sua conta!</li>
    </ul>

    <p><strong>🛡️ 2. Checando o Windows Defender</strong></p>
    <ul>
        <li>No computador, vá no Menu Iniciar e digite <em>"Segurança do Windows"</em>.</li>
        <li>Abra o aplicativo e verifique a seção "Proteção contra vírus e ameaças".</li>
        <li>Certifique-se de que os escudos estão todos com um ✅ verde.</li>
        <li>Faça uma "Verificação Rápida" para ver como o programa varre o sistema.</li>
    </ul>
</div>`
                },
                {
                    id: "3-8",
                    title: "Aula 08: Cuidados no uso de redes públicas (Wi-Fi)",
                    duration: "Leitura (15 min)",
                    videoUrl: "https://www.youtube.com/embed/o1FiPSv60aY",
                    content: `<h2>📘 Apostila – Módulo 3 | Aula 8</h2>
<h3>Tema: A Rede Sem Fio Aberta (Riscos do Wi-Fi Público)</h3>

<div style="background-color: var(--bg-hover); padding: 24px; border-radius: var(--border-radius); border-left: 4px solid var(--accent-color); margin-bottom: 24px;">
    <h3 style="margin-top: 0; color: var(--accent-color);">🎯 Objetivo da Aula</h3>
    <p>Alertar sobre os perigos ocultos em redes Wi-Fi gratuitas de shoppings, aeroportos e cafés, ensinando boas práticas de navegação segura fora de casa.</p>
</div>

<div style="background-color: var(--bg-main); padding: 16px; border-radius: var(--border-radius); border: 1px dashed var(--border-color); text-align: center; margin-bottom: 32px;">
    <p style="font-size: 1.1em; font-weight: bold; margin: 0;">💡 Frase-chave da aula</p>
    <p style="font-size: 1.2em; color: var(--accent-color); margin: 8px 0 0 0;">"Conectar-se a um Wi-Fi sem senha é como conversar sobre seus segredos em um alto-falante."</p>
</div>

<hr style="border-color: var(--border-color); margin: 32px 0;">

<h3>📡 1. O Perigo da "Rede Grátis"</h3>
<p>Todos nós adoramos economizar o pacote de dados do celular, mas acessar redes Wi-Fi públicas sem senha (ou com senha compartilhada na parede do café) tem um custo de privacidade enorme.</p>

<h4>Analogia do Espião</h4>
<p>Em uma rede privada (na sua casa), seus dados trafegam em um tubo fechado.<br>
Em uma rede pública, seus dados estão voando pelo ar para qualquer computador conectado àquela mesma rede interceptar.</p>
<p>Um hacker sentado no mesmo café com um notebook pode usar programas para capturar o que você está enviando, desde e-mails não criptografados até senhas digitadas sem proteção.</p>

<hr style="border-color: var(--border-color); margin: 32px 0;">

<h3>🎭 2. O Golpe do Falso Wi-Fi (Evil Twin)</h3>
<p>O golpe mais sofisticado e comum em aeroportos e praças é a "Rede Gêmea do Mal".</p>

<ul>
    <li>Você vai a uma cafeteria chamada <strong>Café Central</strong>.</li>
    <li>O golpista cria uma rede Wi-Fi no notebook dele e coloca o nome de: <code>Wi-Fi_Cafe_Central_Gratis</code>.</li>
    <li>Você se conecta achando que é do estabelecimento.</li>
    <li>A internet funciona, <strong>mas tudo o que você acessa passa pelo computador do golpista primeiro.</strong> Ele registra suas senhas e copia seus dados.</li>
</ul>

<hr style="border-color: var(--border-color); margin: 32px 0;">

<h3>🛡️ 3. Regras de Sobrevivência em Wi-Fi Público</h3>

<div style="background-color: var(--bg-hover); padding: 16px; border-radius: var(--border-radius); border-left: 4px solid #10b981; margin-top: 16px;">
    <h4 style="margin-top: 0; color: #10b981;">O que NUNCA fazer em Wi-Fi público:</h4>
    <ul>
        <li><strong>❌ Acessar o aplicativo do Banco:</strong> Jamais veja saldo, pague contas ou faça Pix em Wi-Fi de shopping ou aeroporto. Desligue o Wi-Fi e use o seu 4G/5G.</li>
        <li><strong>❌ Fazer compras com Cartão de Crédito:</strong> Não insira dados de cartão em lojas virtuais.</li>
        <li><strong>❌ Acessar sistemas da sua empresa:</strong> Dados confidenciais do trabalho não devem passar por redes abertas.</li>
    </ul>
    
    <h4 style="margin-top: 16px; color: #10b981;">O que PODE fazer em Wi-Fi público:</h4>
    <ul>
        <li>✔️ Ler notícias (UOL, G1).</li>
        <li>✔️ Assistir vídeos no YouTube.</li>
        <li>✔️ Pesquisar endereços no Google Maps.</li>
        <li>👉 <em>Basicamente, qualquer coisa que não exija senha ou envolva dinheiro.</em></li>
    </ul>
</div>

<hr style="border-color: var(--border-color); margin: 32px 0;">

<h3>🔒 4. VPN: O Túnel de Proteção</h3>
<p>Para profissionais que viajam muito e precisam usar redes de hotel e aeroporto para trabalhar, a solução técnica é usar uma <strong>VPN (Rede Privada Virtual)</strong>.</p>
<p>A VPN cria um "túnel blindado" dentro do Wi-Fi público. Mesmo que o hacker esteja na mesma rede, ele verá apenas dados embaralhados e incompreensíveis. (Serviços como NordVPN, ExpressVPN e ProtonVPN).</p>

<hr style="border-color: var(--border-color); margin: 32px 0;">

<div style="background-color: var(--bg-main); padding: 24px; border-radius: var(--border-radius); border: 1px dashed var(--border-color);">
    <h3 style="margin-top: 0;">🧪 Atividade Prática (Mão na Massa)</h3>
    
    <p><strong>🌐 1. Identificando o cadeado (HTTPS)</strong></p>
    <ul>
        <li>Abra o navegador e acesse sites conhecidos (Google, site do seu banco).</li>
        <li>Mostre o cadeado 🔒 que fica ao lado do endereço (URL).</li>
        <li><strong>Explicação:</strong> Esse cadeado significa que a comunicação entre você e o site está criptografada. Em Wi-Fi público, acessar sites SEM esse cadeado é certeza de que seus dados estão expostos.</li>
    </ul>

    <p><strong>📱 2. Configurando o Celular</strong></p>
    <ul>
        <li>Vá nas configurações de Wi-Fi do celular do aluno.</li>
        <li>Desative a opção <em>"Conectar automaticamente a redes abertas"</em> ou <em>"Solicitar conexão"</em>.</li>
        <li>Assim, o celular não se conecta a redes de shopping sozinho enquanto está no bolso do aluno.</li>
    </ul>
</div>`
                },
                {
                    id: "3-9",
                    title: "Aula 09: Ética, Netiqueta e Cidadania Digital",
                    duration: "Leitura (20 min)",
                    videoUrl: "https://www.youtube.com/embed/o1FiPSv60aY",
                    content: `<h2>📘 Apostila – Módulo 3 | Aula 9</h2>
<h3>Tema: Cidadania Digital (Sendo um Profissional na Web)</h3>

<div style="background-color: var(--bg-hover); padding: 24px; border-radius: var(--border-radius); border-left: 4px solid var(--accent-color); margin-bottom: 24px;">
    <h3 style="margin-top: 0; color: var(--accent-color);">🎯 Objetivo da Aula</h3>
    <p>Ensinar as regras de boa convivência na internet (Netiqueta), os impactos profissionais do comportamento digital, a checagem de Fake News e os cuidados em reuniões online.</p>
</div>

<div style="background-color: var(--bg-main); padding: 16px; border-radius: var(--border-radius); border: 1px dashed var(--border-color); text-align: center; margin-bottom: 32px;">
    <p style="font-size: 1.1em; font-weight: bold; margin: 0;">💡 Frase-chave da aula</p>
    <p style="font-size: 1.2em; color: var(--accent-color); margin: 8px 0 0 0;">"A tela do computador não é um escudo. Você é responsável por tudo que digita e compartilha."</p>
</div>

<hr style="border-color: var(--border-color); margin: 32px 0;">

<h3>🤝 1. O que é Netiqueta?</h3>
<p>Netiqueta é a mistura das palavras <em>Internet</em> e <em>Etiqueta</em>. São as regras não escritas de educação, respeito e bom senso no mundo digital.</p>

<div style="background-color: var(--bg-hover); padding: 16px; border-radius: var(--border-radius); border-left: 4px solid #f59e0b; margin-top: 16px;">
    <h4 style="margin-top: 0; color: #f59e0b;">Regras de Ouro da Netiqueta no Trabalho</h4>
    <ul>
        <li><strong>NÃO ESCREVA TUDO EM MAIÚSCULAS:</strong> Na internet, o uso de Caixa Alta (Caps Lock) equivale a GRITAR. Guarde para destacar apenas uma ou duas palavras importantes.</li>
        <li><strong>Respeite os horários:</strong> O WhatsApp facilitou a comunicação, mas mandar mensagens de trabalho às 22h de sexta-feira demonstra falta de profissionalismo e respeito ao descanso alheio.</li>
        <li><strong>Áudios longos:</strong> No ambiente corporativo, prefira o texto. Se o áudio for inevitável, pergunte antes: <em>"Posso te mandar um áudio rápido sobre esse projeto?"</em>.</li>
    </ul>
</div>

<hr style="border-color: var(--border-color); margin: 32px 0;">

<h3>🕵️♂️ 2. O Impacto da Postura Digital no Emprego</h3>
<p>As empresas modernas fazem uma varredura nas redes sociais dos candidatos antes de contratá-los.</p>

<ul>
    <li>Reclamações agressivas sobre chefes e empregos anteriores.</li>
    <li>Comentários ofensivos e preconceituosos.</li>
    <li>Superexposição em festas ou uso de linguagem inadequada.</li>
</ul>
<p>👉 <em>Muitos candidatos brilhantes no currículo são reprovados na "entrevista digital" (a análise do Instagram e Facebook pelo RH).</em></p>

<hr style="border-color: var(--border-color); margin: 32px 0;">

<h3>📰 3. O Perigo das Fake News (Notícias Falsas)</h3>
<p>Um bom profissional confere os fatos antes de encaminhar mensagens alarmistas em grupos.</p>

<h4>Como Identificar uma Fake News</h4>
<ol>
    <li><strong>A Urgência e o Apelo Emocional:</strong> Textos com muitos emojis (🚨😱‼️) e pedindo para "repassar urgente para todos os contatos" quase sempre são falsos.</li>
    <li><strong>Verifique a Fonte:</strong> Quem publicou? É um portal de notícias conhecido ou um blog suspeito?</li>
    <li><strong>Pesquise no Google:</strong> Se a notícia diz "O governo aprovou lei que cancela o Carnaval", copie o título e jogue no Google. Se não aparecer nos grandes jornais (G1, UOL, CNN), é mentira.</li>
</ol>
<p>👉 <strong>Compartilhar Fake News, mesmo sem intenção, mancha a sua credibilidade profissional.</strong></p>

<hr style="border-color: var(--border-color); margin: 32px 0;">

<h3>💻 4. Etiqueta em Reuniões Online (Zoom, Teams, Meet)</h3>
<p>O trabalho remoto e as reuniões por vídeo vieram para ficar.</p>

<ul>
    <li><strong>Microfone mudo:</strong> Ao entrar na reunião, deixe o microfone no <em>Mute</em> (Mudo). Só ative quando for falar. Isso evita ruídos de cachorro, trânsito e teclado atrapalhando quem está falando.</li>
    <li><strong>A Câmera e o Fundo:</strong> Se for abrir a câmera, verifique o que aparece atrás de você. Uma parede lisa e um ambiente iluminado passam mais profissionalismo que uma cama desarrumada.</li>
    <li><strong>Vestimenta:</strong> Vista-se como se estivesse indo presencialmente para o escritório (pelo menos da cintura para cima!).</li>
</ul>

<hr style="border-color: var(--border-color); margin: 32px 0;">

<div style="background-color: var(--bg-main); padding: 24px; border-radius: var(--border-radius); border: 1px dashed var(--border-color);">
    <h3 style="margin-top: 0;">🧪 Atividade Prática (Mão na Massa)</h3>
    
    <p><strong>🕵️ 1. O Detector de Mentiras</strong></p>
    <ul>
        <li>O instrutor projeta 3 manchetes (duas reais e uma absurda).</li>
        <li>Os alunos devem usar o navegador para pesquisar e dizer qual é a Fake News, encontrando a fonte de desmentido (sites como <em>Boatos.org</em> ou <em>Fato ou Fake</em>).</li>
    </ul>

    <p><strong>📝 2. Reescrevendo o E-mail</strong></p>
    <ul>
        <li>O instrutor apresenta um e-mail agressivo e em letras maiúsculas: <em>"PRECISO DO RELATÓRIO AGORA! VOCÊS SEMPRE ATRASAM!"</em></li>
        <li>Os alunos devem reescrever a mesma cobrança de forma firme, porém educada e seguindo a Netiqueta corporativa.</li>
    </ul>
</div>`
                },
                {
                    id: "fix-3",
                    title: "Atividade de Fixação: Módulo 3",
                    duration: "Prática (5 min)",
                    videoUrl: "",
                    quiz: [
                        { isFixacao: true, question: "Aula 1: Qual é a função de um Navegador (Browser)?", options: ["Limpar o computador", "Acessar sites da internet (ex: Chrome)", "Criar planilhas", "Remover vírus"], correctAnswer: 1, explanation: "Navegadores como o Chrome ou Edge servem para entrar na internet." },
                        { isFixacao: true, question: "Aula 2: Por que devemos evitar downloads de sites desconhecidos?", options: ["Porque a internet pode acabar", "Porque podem conter vírus", "Porque são muito grandes", "Porque o computador fica sujo"], correctAnswer: 1, explanation: "Arquivos de fontes não confiáveis podem estar infectados." },
                        { isFixacao: true, question: "Aula 3: O que é o 'Assunto' em um e-mail?", options: ["O texto completo da mensagem", "O título ou resumo do que se trata o e-mail", "O anexo", "A assinatura"], correctAnswer: 1, explanation: "O assunto serve como um título para a mensagem." },
                        { isFixacao: true, question: "Aula 4: O que é Phishing?", options: ["Técnica para acelerar o PC", "Técnica de enganação para roubar dados", "Um tipo de impressora", "Um aplicativo de música"], correctAnswer: 1, explanation: "Phishing tenta 'pescar' suas informações valiosas." },
                        { isFixacao: true, question: "Aula 5: Sobre redes sociais, qual é uma prática recomendada?", options: ["Aceitar todos os convites de amizade", "Postar senhas", "Ajustar as configurações de privacidade", "Clicar em todos os links"], correctAnswer: 2, explanation: "Proteger sua privacidade é essencial." },
                        { isFixacao: true, question: "Aula 6: O que caracteriza uma Senha Forte?", options: ["Sua data de nascimento", "A palavra 'senha'", "Uso de números, símbolos, maiúsculas e minúsculas", "O nome do seu pet"], correctAnswer: 2, explanation: "Senhas complexas são difíceis de serem descobertas." },
                        { isFixacao: true, question: "Aula 7: O que a Autenticação em 2 Fatores (2FA) adiciona na sua conta?", options: ["Mais lentidão", "Uma segunda camada de proteção (ex: SMS ou código no celular)", "Mais anúncios", "Mais amigos nas redes"], correctAnswer: 1, explanation: "O 2FA exige um código extra para confirmar sua identidade." },
                        { isFixacao: true, question: "Aula 8: Qual é o risco das redes de Wi-Fi públicas e abertas?", options: ["Não têm riscos", "Podem ter os dados interceptados por hackers", "Gastam sua bateria rápido", "Dão vírus no celular físico"], correctAnswer: 1, explanation: "Redes abertas podem ser monitoradas por pessoas mal intencionadas." },
                        { isFixacao: true, question: "Aula 9: O que é 'Netiqueta'?", options: ["Um novo tipo de internet", "Conjunto de regras de boa convivência na internet", "Um software de proteção", "Uma etiqueta física do PC"], correctAnswer: 1, explanation: "Netiqueta é a etiqueta (boas maneiras) da rede." }
                    ],
                    content: `<h2>🎯 Atividade de Fixação - Módulo 3</h2>
<p>Responda as questões abaixo para testar seus conhecimentos. (Não vale XP)</p>
<hr style="border-color: var(--border-color); margin: 32px 0;">
<h3>Revisão em Vídeo</h3>
<p>Clique nas miniaturas abaixo para rever o conteúdo de qualquer aula do Módulo 3 e tirar suas dúvidas antes de responder:</p>
<div class="video-grid">
    <img src="https://img.youtube.com/vi/o1FiPSv60aY/mqdefault.jpg" class="video-thumb" title="Aula 1" onclick="window.openVideoModal('https://www.youtube.com/embed/o1FiPSv60aY?autoplay=1')">
    <img src="https://img.youtube.com/vi/o1FiPSv60aY/mqdefault.jpg" class="video-thumb" title="Aula 2" onclick="window.openVideoModal('https://www.youtube.com/embed/o1FiPSv60aY?autoplay=1')">
    <img src="https://img.youtube.com/vi/o1FiPSv60aY/mqdefault.jpg" class="video-thumb" title="Aula 3" onclick="window.openVideoModal('https://www.youtube.com/embed/o1FiPSv60aY?autoplay=1')">
    <img src="https://img.youtube.com/vi/o1FiPSv60aY/mqdefault.jpg" class="video-thumb" title="Aula 4" onclick="window.openVideoModal('https://www.youtube.com/embed/o1FiPSv60aY?autoplay=1')">
    <img src="https://img.youtube.com/vi/o1FiPSv60aY/mqdefault.jpg" class="video-thumb" title="Aula 5" onclick="window.openVideoModal('https://www.youtube.com/embed/o1FiPSv60aY?autoplay=1')">
    <img src="https://img.youtube.com/vi/o1FiPSv60aY/mqdefault.jpg" class="video-thumb" title="Aula 6" onclick="window.openVideoModal('https://www.youtube.com/embed/o1FiPSv60aY?autoplay=1')">
    <img src="https://img.youtube.com/vi/o1FiPSv60aY/mqdefault.jpg" class="video-thumb" title="Aula 7" onclick="window.openVideoModal('https://www.youtube.com/embed/o1FiPSv60aY?autoplay=1')">
    <img src="https://img.youtube.com/vi/o1FiPSv60aY/mqdefault.jpg" class="video-thumb" title="Aula 8" onclick="window.openVideoModal('https://www.youtube.com/embed/o1FiPSv60aY?autoplay=1')">
    <img src="https://img.youtube.com/vi/o1FiPSv60aY/mqdefault.jpg" class="video-thumb" title="Aula 9" onclick="window.openVideoModal('https://www.youtube.com/embed/o1FiPSv60aY?autoplay=1')">
</div>`
                }
            ]
        },
        {
            id: 4,
            title: "Módulo 4 – Pacote Office & Alternativas (20h)",
            description: "Criação e formatação de textos, planilhas e apresentações profissionais.",
            image: "https://images.unsplash.com/photo-1555529733-0e670560f4e1?w=600&q=80",
            lessons: [
                {
                    id: "4-1",
                    title: "Aula 01: Introdução ao Pacote Office e LibreOffice",
                    duration: "Leitura (15 min)",
                    videoUrl: "https://www.youtube.com/embed/o1FiPSv60aY",
                    content: `<h2>📘 Apostila – Módulo 4 | Aula 1</h2>
<h3>Tema: O Escritório Virtual (Office vs. LibreOffice)</h3>

<div style="background-color: var(--bg-hover); padding: 24px; border-radius: var(--border-radius); border-left: 4px solid var(--accent-color); margin-bottom: 24px;">
    <h3 style="margin-top: 0; color: var(--accent-color);">🎯 Objetivo da Aula</h3>
    <p>Apresentar a suíte de aplicativos de escritório, diferenciando os programas da Microsoft (pagos) das alternativas livres e gratuitas (LibreOffice, Google Docs).</p>
</div>

<hr style="border-color: var(--border-color); margin: 32px 0;">

<h3>🏢 1. O que é um "Pacote Office"?</h3>
<p>Antigamente, um escritório precisava de uma máquina de escrever, um livro-caixa de contabilidade e um retroprojetor. Hoje, tudo isso virou software.</p>
<ul>
    <li>📝 <strong>Textos (Máquina de escrever):</strong> Word, Writer, Google Docs.</li>
    <li>📊 <strong>Planilhas (Livro-caixa):</strong> Excel, Calc, Google Sheets.</li>
    <li>📽️ <strong>Apresentações (Retroprojetor):</strong> PowerPoint, Impress, Google Slides.</li>
</ul>

<hr style="border-color: var(--border-color); margin: 32px 0;">

<h3>💰 2. Microsoft Office vs. Software Livre</h3>
<p>O <strong>Microsoft Office</strong> é o padrão da indústria. A maioria das empresas usa. Porém, ele é pago (requer assinatura do Microsoft 365).</p>
<p>O <strong>LibreOffice</strong> é um software livre. Ele faz 95% do que o Office faz, mas é totalmente gratuito. Muitas prefeituras e órgãos públicos usam o LibreOffice para economizar verba.</p>

<div style="background-color: var(--bg-main); padding: 24px; border-radius: var(--border-radius); border: 1px dashed var(--border-color);">
    <h3 style="margin-top: 0;">🧪 Dica de Sobrevivência</h3>
    <p>Se você sabe usar o Word, você sabe usar o Writer. Os botões podem estar em lugares um pouco diferentes, mas a lógica (Negrito, Itálico, Salvar) é exatamente a mesma!</p>
</div>`
                },
                {
                    id: "4-2",
                    title: "Aula 02: Microsoft Word – criação e edição de textos",
                    duration: "Leitura (20 min)",
                    videoUrl: "https://www.youtube.com/embed/o1FiPSv60aY",
                    content: `<h2>📘 Apostila – Módulo 4 | Aula 2</h2>
<h3>Tema: Dominando o Word (A Máquina de Escrever Moderna)</h3>

<div style="background-color: var(--bg-hover); padding: 24px; border-radius: var(--border-radius); border-left: 4px solid var(--accent-color); margin-bottom: 24px;">
    <h3 style="margin-top: 0; color: var(--accent-color);">🎯 Objetivo da Aula</h3>
    <p>Ensinar as funções básicas do Microsoft Word, desde a criação de um documento em branco até as ferramentas essenciais de edição de texto.</p>
</div>

<hr style="border-color: var(--border-color); margin: 32px 0;">

<h3>📝 1. A Interface Básica</h3>
<p>Ao abrir o Word, você encontra a <strong>Faixa de Opções (Ribbon)</strong> no topo. Ela é dividida em abas (Página Inicial, Inserir, Layout).</p>
<ul>
    <li>A aba <strong>Página Inicial</strong> é onde você passará 80% do seu tempo.</li>
</ul>

<hr style="border-color: var(--border-color); margin: 32px 0;">

<h3>⌨️ 2. Regras de Digitação (O Fim da Máquina de Escrever)</h3>
<p>Muitas pessoas usam o Word de forma errada porque tentam imitar a máquina de escrever mecânica:</p>

<div style="background-color: var(--bg-hover); padding: 16px; border-radius: var(--border-radius); border-left: 4px solid #ef4444; margin-top: 16px;">
    <h4 style="margin-top: 0; color: #ef4444;">❌ Os Piores Erros no Word</h4>
    <ul>
        <li>Apertar <code>Enter</code> no final de cada linha. (O Word quebra a linha sozinho, aperte <code>Enter</code> apenas para criar um novo parágrafo!).</li>
        <li>Apertar <code>Espaço</code> 20 vezes para centralizar um título. (Use o botão de Centralizar!).</li>
    </ul>
</div>

<div style="background-color: var(--bg-main); padding: 24px; border-radius: var(--border-radius); border: 1px dashed var(--border-color); margin-top: 32px;">
    <h3 style="margin-top: 0;">🧪 Atividade Prática (Mão na Massa)</h3>
    <p>Vamos digitar um pequeno ofício corporativo. Sem se preocupar com a beleza (formatação) ainda, apenas digite o texto de forma corrida.</p>
</div>`
                },
                {
                    id: "4-3",
                    title: "Aula 03: Formatação de documentos",
                    duration: "Leitura (20 min)",
                    videoUrl: "https://www.youtube.com/embed/o1FiPSv60aY",
                    content: `<h2>📘 Apostila – Módulo 4 | Aula 3</h2>
<h3>Tema: Deixando o Texto Profissional (Formatação)</h3>

<div style="background-color: var(--bg-hover); padding: 24px; border-radius: var(--border-radius); border-left: 4px solid var(--accent-color); margin-bottom: 24px;">
    <h3 style="margin-top: 0; color: var(--accent-color);">🎯 Objetivo da Aula</h3>
    <p>Aprender a usar as ferramentas de formatação para dar um aspecto visual organizado e profissional aos documentos criados na aula anterior.</p>
</div>

<hr style="border-color: var(--border-color); margin: 32px 0;">

<h3>🎨 1. A Trindade da Formatação (N, I, S)</h3>
<p>Selecione uma palavra (dê um clique duplo nela) e use:</p>
<ul>
    <li><strong>N (Negrito):</strong> <kbd>Ctrl</kbd> + <kbd>N</kbd> (Para destacar o que é mais importante).</li>
    <li><em>I (Itálico):</em> <kbd>Ctrl</kbd> + <kbd>I</kbd> (Para palavras estrangeiras ou citações).</li>
    <li><u>S (Sublinhado):</u> <kbd>Ctrl</kbd> + <kbd>S</kbd> (Use com moderação).</li>
</ul>

<hr style="border-color: var(--border-color); margin: 32px 0;">

<h3>📏 2. Alinhamento de Texto</h3>
<p>Na aba Página Inicial, procure os 4 botões de alinhamento com desenhinhos de linhas:</p>
<ul>
    <li><strong>Alinhar à Esquerda:</strong> O padrão para textos longos.</li>
    <li><strong>Centralizar:</strong> Usado apenas para títulos ou capas.</li>
    <li><strong>Alinhar à Direita:</strong> Usado para colocar a Data/Local no topo de ofícios.</li>
    <li><strong>Justificar:</strong> Deixa as bordas retinhas dos dois lados (como em livros e jornais). <em>Dá um ar muito profissional!</em></li>
</ul>

<div style="background-color: var(--bg-main); padding: 24px; border-radius: var(--border-radius); border: 1px dashed var(--border-color); margin-top: 32px;">
    <h3 style="margin-top: 0;">🧪 Atividade Prática (Mão na Massa)</h3>
    <p>Abra o ofício que digitamos na Aula 2.</p>
    <ul>
        <li>Coloque o título em Negrito, tamanho 14, e Centralizado.</li>
        <li>Justifique todos os parágrafos do texto.</li>
        <li>Coloque o nome da empresa em Itálico.</li>
    </ul>
</div>`
                },
                {
                    id: "4-4",
                    title: "Aula 04: Criação de tabelas e listas",
                    duration: "Leitura (15 min)",
                    videoUrl: "https://www.youtube.com/embed/o1FiPSv60aY",
                    content: `<h2>📘 Apostila – Módulo 4 | Aula 4</h2>
<h3>Tema: Organizando Informações (Tabelas e Listas)</h3>

<div style="background-color: var(--bg-hover); padding: 24px; border-radius: var(--border-radius); border-left: 4px solid var(--accent-color); margin-bottom: 24px;">
    <h3 style="margin-top: 0; color: var(--accent-color);">🎯 Objetivo da Aula</h3>
    <p>Aprender a estruturar dados dentro do Word, criando listas com marcadores e desenhando tabelas simples sem precisar ir para o Excel.</p>
</div>

<hr style="border-color: var(--border-color); margin: 32px 0;">

<h3>📋 1. Listas (Marcadores e Numeração)</h3>
<p>Não digite "1.", "2.", "3." manualmente! O Word faz isso por você de forma inteligente.</p>
<ul>
    <li><strong>Marcadores (Bolinhas):</strong> Use quando a ordem não importa (ex: Lista de compras).</li>
    <li><strong>Numeração (1, 2, 3):</strong> Use quando a ordem for um passo a passo (ex: Receita de bolo).</li>
</ul>

<hr style="border-color: var(--border-color); margin: 32px 0;">

<h3>📊 2. Inserindo Tabelas</h3>
<p>Se você precisa organizar horários, escalas ou preços no Word, a melhor forma é a Tabela.</p>
<ul>
    <li>Vá na aba <strong>Inserir</strong> → <strong>Tabela</strong>.</li>
    <li>Passe o mouse pelos quadradinhos para escolher quantas Colunas (vertical) e Linhas (horizontal) você precisa.</li>
    <li>Para adicionar mais linhas no final, basta apertar a tecla <kbd>Tab</kbd> estando na última célula.</li>
</ul>

<div style="background-color: var(--bg-main); padding: 24px; border-radius: var(--border-radius); border: 1px dashed var(--border-color); margin-top: 32px;">
    <h3 style="margin-top: 0;">🧪 Atividade Prática (Mão na Massa)</h3>
    <p>Crie uma tabela de 3 colunas e 4 linhas com o cabeçalho:</p>
    <ul>
        <li><strong>Nome do Funcionário | Cargo | Horário</strong></li>
    </ul>
    <p>Preencha os dados e aplique um sombreamento (cor de fundo) na primeira linha para destacar o cabeçalho.</p>
</div>`
                },
                {
                    id: "4-5",
                    title: "Aula 05: Inserção de imagens e elementos gráficos",
                    duration: "Leitura (15 min)",
                    videoUrl: "https://www.youtube.com/embed/o1FiPSv60aY",
                    content: `<h2>📘 Apostila – Módulo 4 | Aula 5</h2>
<h3>Tema: O Visual do Documento (Imagens e Gráficos)</h3>

<div style="background-color: var(--bg-hover); padding: 24px; border-radius: var(--border-radius); border-left: 4px solid var(--accent-color); margin-bottom: 24px;">
    <h3 style="margin-top: 0; color: var(--accent-color);">🎯 Objetivo da Aula</h3>
    <p>Como enriquecer relatórios e documentos inserindo logotipos de empresas, fotos e ajustando o comportamento dessas imagens no meio do texto.</p>
</div>

<hr style="border-color: var(--border-color); margin: 32px 0;">

<h3>🖼️ 1. Como Inserir uma Imagem</h3>
<p>Vá na aba <strong>Inserir</strong> → <strong>Imagens</strong>. Você pode escolher uma foto que já está salva no seu computador.</p>

<div style="background-color: var(--bg-hover); padding: 16px; border-radius: var(--border-radius); border-left: 4px solid #ef4444; margin-top: 16px;">
    <h4 style="margin-top: 0; color: #ef4444;">❌ O Erro da Proporção (Cara Amassada)</h4>
    <p>Nunca diminua ou aumente uma imagem puxando pelos meios (lados ou topo e base). Isso distorce a foto e deixa o documento amador.<br>
    👉 <strong>Sempre redimensione puxando pelas QUINAS (cantos)!</strong></p>
</div>

<hr style="border-color: var(--border-color); margin: 32px 0;">

<h3>🐕 2. A Quebra de Texto (O Segredo das Imagens)</h3>
<p>Você inseriu a imagem e ela bagunçou todo o seu texto? O segredo para resolver isso é a "Quebra de Texto Automática" (aquele ícone de um arco-íris com um cachorrinho que aparece ao lado da foto).</p>
<ul>
    <li><strong>Quadrado:</strong> O texto "abraça" a imagem de forma retangular. Excelente para artigos e currículos.</li>
    <li><strong>Atrás do Texto:</strong> A imagem vira um fundo (marca d'água).</li>
    <li><strong>Em Frente ao Texto:</strong> A imagem flutua livremente, cobrindo as palavras (útil para mover livremente logotipos para o topo da página).</li>
</ul>`
                },
                {
                    id: "4-6",
                    title: "Aula 06: Microsoft Excel – planilhas básicas",
                    duration: "Leitura (25 min)",
                    videoUrl: "https://www.youtube.com/embed/o1FiPSv60aY",
                    content: `<h2>📘 Apostila – Módulo 4 | Aula 6</h2>
<h3>Tema: Bem-vindo ao Excel (O Terror do Escritório desmistificado)</h3>

<div style="background-color: var(--bg-hover); padding: 24px; border-radius: var(--border-radius); border-left: 4px solid var(--accent-color); margin-bottom: 24px;">
    <h3 style="margin-top: 0; color: var(--accent-color);">🎯 Objetivo da Aula</h3>
    <p>Entender a lógica básica das planilhas (linhas, colunas e células) e perder o medo do Excel, aprendendo a inserir e formatar dados.</p>
</div>

<hr style="border-color: var(--border-color); margin: 32px 0;">

<h3>🟩 1. O Jogo de Batalha Naval</h3>
<p>A tela do Excel parece assustadora com aquele mar de quadradinhos. Mas pense nisso como um grande jogo de Batalha Naval.</p>
<ul>
    <li><strong>Colunas:</strong> São representadas por Letras (A, B, C...) 🡓.</li>
    <li><strong>Linhas:</strong> São representadas por Números (1, 2, 3...) 🡒.</li>
    <li><strong>Célula:</strong> É o cruzamento! O quadradinho <strong>B3</strong> está na Coluna B, Linha 3.</li>
</ul>
<p>Cada célula é como uma mini-calculadora independente.</p>

<hr style="border-color: var(--border-color); margin: 32px 0;">

<h3>📏 2. Ajustando o Tamanho e Formatando</h3>
<p>Digitou um nome longo e ele "passou por cima" da outra célula? Não entre em pânico!</p>
<ul>
    <li>Leve o mouse entre a letra A e a letra B (no cabeçalho das colunas). O cursor vai mudar.</li>
    <li>Dê um clique duplo rápido, e a coluna se autoajustará ao tamanho do texto mágico!</li>
</ul>

<div style="background-color: var(--bg-main); padding: 24px; border-radius: var(--border-radius); border: 1px dashed var(--border-color); margin-top: 32px;">
    <h3 style="margin-top: 0;">🧪 Atividade Prática (Mão na Massa)</h3>
    <p>Vamos criar o rascunho de um Livro Caixa pessoal:</p>
    <ul>
        <li>Célula A1: Digite "Data"</li>
        <li>Célula B1: Digite "Descrição"</li>
        <li>Célula C1: Digite "Valor"</li>
        <li>Pinte essas três células de Azul (Balde de Tinta) e coloque a letra em Branco e Negrito.</li>
        <li>Formate a coluna C inteira clicando no botão de <strong>Moeda ($)</strong>, para que os números virem Reais (R$).</li>
    </ul>
</div>`
                },
                {
                    id: "4-7",
                    title: "Aula 07: Fórmulas simples e gráficos",
                    duration: "Leitura (30 min)",
                    videoUrl: "https://www.youtube.com/embed/o1FiPSv60aY",
                    content: `<h2>📘 Apostila – Módulo 4 | Aula 7</h2>
<h3>Tema: A Mágica Matemática (Fórmulas no Excel)</h3>

<div style="background-color: var(--bg-hover); padding: 24px; border-radius: var(--border-radius); border-left: 4px solid var(--accent-color); margin-bottom: 24px;">
    <h3 style="margin-top: 0; color: var(--accent-color);">🎯 Objetivo da Aula</h3>
    <p>Ensinar o Excel a trabalhar por você, automatizando cálculos com fórmulas básicas (Soma, Subtração, Média) e criando um gráfico simples.</p>
</div>

<hr style="border-color: var(--border-color); margin: 32px 0;">

<h3>🧮 1. A Regra de Ouro (O Sinal de Igual =)</h3>
<p>Para o Excel, existe uma diferença gigante entre Texto e Cálculo.</p>
<ul>
    <li>Se você digitar <code>10+10</code> na célula e apertar Enter, o Excel vai achar que é só um texto.</li>
    <li><strong>Regra:</strong> TODA fórmula ou matemática obrigatoriamente começa com o sinal de igual <code>=</code>.</li>
    <li>Se você digitar <code>=10+10</code>, o Excel entende a ordem, faz o cálculo e exibe <code>20</code>.</li>
</ul>

<hr style="border-color: var(--border-color); margin: 32px 0;">

<h3>🔗 2. Somando Células (A verdadeira força do Excel)</h3>
<p>Em vez de somar os números, nós somamos os "endereços" das células. Assim, se o valor mudar amanhã, o total se atualiza sozinho!</p>
<ul>
    <li>Digite <code>50</code> na A1. Digite <code>20</code> na A2.</li>
    <li>Na A3, digite: <code>=A1+A2</code></li>
    <li>Se você mudar o 50 para 100, o total vira 120 instantaneamente.</li>
</ul>

<h4>A Função SOMA</h4>
<p>Para somar 30 itens de uma vez, não digite <code>=A1+A2+A3...</code><br>
Use o botão <strong>AutoSoma (Σ)</strong> ou digite <code>=SOMA(A1:A30)</code>.</p>

<hr style="border-color: var(--border-color); margin: 32px 0;">

<div style="background-color: var(--bg-main); padding: 24px; border-radius: var(--border-radius); border: 1px dashed var(--border-color); margin-top: 32px;">
    <h3 style="margin-top: 0;">🧪 Atividade Prática (Mão na Massa)</h3>
    <p><strong>Despesas Domésticas e Gráfico de Pizza:</strong></p>
    <ul>
        <li>Liste contas (Luz, Água, Internet) na Coluna A.</li>
        <li>Coloque os valores na Coluna B.</li>
        <li>Faça a SOMA no final da coluna B.</li>
        <li>Selecione todos os nomes e valores, vá em <em>Inserir → Gráficos Recomendados</em>, e crie um Gráfico de Pizza para ver para onde o seu dinheiro está indo!</li>
    </ul>
</div>`
                },
                {
                    id: "4-8",
                    title: "Aula 08: Microsoft PowerPoint – criação de slides",
                    duration: "Leitura (20 min)",
                    videoUrl: "https://www.youtube.com/embed/o1FiPSv60aY",
                    content: `<h2>📘 Apostila – Módulo 4 | Aula 8</h2>
<h3>Tema: O Show Visual (Fundamentos do PowerPoint)</h3>

<div style="background-color: var(--bg-hover); padding: 24px; border-radius: var(--border-radius); border-left: 4px solid var(--accent-color); margin-bottom: 24px;">
    <h3 style="margin-top: 0; color: var(--accent-color);">🎯 Objetivo da Aula</h3>
    <p>Criar uma apresentação de slides do zero, focando na organização visual, textos curtos e uso de layouts.</p>
</div>

<hr style="border-color: var(--border-color); margin: 32px 0;">

<h3>📽️ 1. A Regra do Menos é Mais</h3>
<p>O maior erro no PowerPoint é transformar o slide em um documento do Word.</p>
<div style="background-color: var(--bg-hover); padding: 16px; border-radius: var(--border-radius); border-left: 4px solid #ef4444; margin-top: 16px;">
    <h4 style="margin-top: 0; color: #ef4444;">❌ Pare de ler os slides!</h4>
    <p>Se você colocar um texto gigante na tela, as pessoas vão ler mais rápido do que você fala, e vão parar de prestar atenção em você.<br>
    👉 <strong>O slide é um apoio visual para o público, não uma "cola" para o palestrante. Use tópicos (títulos e poucas palavras).</strong></p>
</div>

<hr style="border-color: var(--border-color); margin: 32px 0;">

<h3>📐 2. Trabalhando com Caixas de Texto</h3>
<p>Diferente do Word, você não pode simplesmente começar a digitar no fundo branco. O PowerPoint trabalha com caixas delimitadas.</p>
<ul>
    <li>Sempre use as "Caixas de Texto" para mover blocos de palavras livremente pela tela.</li>
    <li>Use a aba <strong>Inserir → Novo Slide</strong> para adicionar a próxima página. Experimente os diferentes <em>Layouts</em> (ex: Título e Conteúdo, Duas Partes).</li>
</ul>`
                },
                {
                    id: "4-9",
                    title: "Aula 09: Modelos de apresentações",
                    duration: "Leitura (15 min)",
                    videoUrl: "https://www.youtube.com/embed/o1FiPSv60aY",
                    content: `<h2>📘 Apostila – Módulo 4 | Aula 9</h2>
<h3>Tema: Beleza sem Esforço (Temas e Design)</h3>

<div style="background-color: var(--bg-hover); padding: 24px; border-radius: var(--border-radius); border-left: 4px solid var(--accent-color); margin-bottom: 24px;">
    <h3 style="margin-top: 0; color: var(--accent-color);">🎯 Objetivo da Aula</h3>
    <p>Aplicar temas pré-construídos para deixar a apresentação esteticamente moderna com apenas um clique e explorar ferramentas online como o Canva.</p>
</div>

<hr style="border-color: var(--border-color); margin: 32px 0;">

<h3>🎨 1. Os Temas Nativos do PowerPoint</h3>
<p>Sua apresentação está com aquele fundo branco hospitalar chato?</p>
<ul>
    <li>Vá na aba <strong>Design</strong>.</li>
    <li>Lá, você verá vários pequenos quadros. São Temas!</li>
    <li>Ao clicar em um deles, o PowerPoint automaticamente muda as cores de fundo, o tipo de letra e a posição dos elementos de TODOS os slides da sua apresentação de uma vez só, garantindo um padrão estético.</li>
</ul>

<hr style="border-color: var(--border-color); margin: 32px 0;">

<h3>✨ 2. O Ideias de Design (Inteligência Artificial)</h3>
<p>Nas versões mais novas do Office 365, se você inserir uma foto em um slide, o botão <strong>Ideias de Design</strong> (na aba Página Inicial) fará mágica: o programa analisará a foto e criará sugestões de layout ultra profissionais para você escolher. É a maneira mais fácil de parecer um designer profissional!</p>

<div style="background-color: var(--bg-main); padding: 24px; border-radius: var(--border-radius); border: 1px dashed var(--border-color); margin-top: 32px;">
    <h3 style="margin-top: 0;">🧪 Dica Extra (Concorrente Moderno)</h3>
    <p>Vale a pena citar aos alunos o <strong>Canva.com</strong>. É uma plataforma online, gratuita, que já vem com milhares de modelos de apresentações muito mais modernas do que as que vêm padrão no PowerPoint. Excelente alternativa para trabalhos escolares e reuniões de agências criativas.</p>
</div>`
                },
                {
                    id: "4-10",
                    title: "Aula 10: LibreOffice como alternativa gratuita",
                    duration: "Leitura (15 min)",
                    videoUrl: "https://www.youtube.com/embed/o1FiPSv60aY",
                    content: `<h2>📘 Apostila – Módulo 4 | Aula 10</h2>
<h3>Tema: O Software Livre (A Vida Além da Microsoft)</h3>

<div style="background-color: var(--bg-hover); padding: 24px; border-radius: var(--border-radius); border-left: 4px solid var(--accent-color); margin-bottom: 24px;">
    <h3 style="margin-top: 0; color: var(--accent-color);">🎯 Objetivo da Aula</h3>
    <p>Resumir e reforçar que as habilidades adquiridas no Módulo 4 servem para qualquer programa de escritório, demonstrando a compatibilidade entre o Office e o LibreOffice.</p>
</div>

<hr style="border-color: var(--border-color); margin: 32px 0;">

<h3>🐧 1. Por que usar o LibreOffice?</h3>
<p>Nem toda empresa ou casa pode pagar a assinatura anual do Microsoft Office. O erro comum é instalar versões piratas, que trazem vírus terríveis para o computador.</p>
<p>A solução correta, ética e segura é baixar o <strong>LibreOffice</strong> (totalmente gratuito e de código aberto).</p>

<hr style="border-color: var(--border-color); margin: 32px 0;">

<h3>🔄 2. Compatibilidade (Salvando para o Chefe)</h3>
<p>O seu chefe tem Word, mas você tem LibreOffice Writer em casa. Se você enviar o seu arquivo nativo (<code>.odt</code>), talvez o PC dele estranhe.</p>

<div style="background-color: var(--bg-hover); padding: 16px; border-radius: var(--border-radius); border-left: 4px solid #10b981; margin-top: 16px;">
    <h4 style="margin-top: 0; color: #10b981;">O Truque de Ouro:</h4>
    <ul>
        <li>Ao terminar o seu trabalho no LibreOffice, vá em <em>Arquivo → Salvar Como...</em></li>
        <li>Mude o tipo do arquivo para <strong>Documento do Microsoft Word (.docx)</strong> ou Planilha do Excel (<code>.xlsx</code>).</li>
        <li>Pronto! Você produziu de graça e enviou no formato pago. Todo mundo consegue abrir e trabalhar junto!</li>
    </ul>
    <p>👉 <em>Lembre-se: Para enviar orçamentos para clientes ou currículos, SEMPRE salve como PDF, assim a formatação nunca bagunça!</em></p>
</div>`
                },
                {
                    id: "fix-4",
                    title: "Atividade de Fixação: Módulo 4",
                    duration: "Prática (5 min)",
                    videoUrl: "",
                    quiz: [
                        { isFixacao: true, question: "Aula 1: O que é o Pacote Office?", options: ["Um sistema operacional", "Um conjunto de aplicativos para escritório (Word, Excel, etc)", "Um jogo", "Um hardware"], correctAnswer: 1, explanation: "Office e LibreOffice são suítes de produtividade." },
                        { isFixacao: true, question: "Aula 2: Para que serve o Microsoft Word?", options: ["Criação de planilhas", "Navegar na internet", "Criação e edição de textos", "Fazer apresentações"], correctAnswer: 2, explanation: "Word é um processador de textos." },
                        { isFixacao: true, question: "Aula 3: O que é a Formatação de um documento?", options: ["Alterar a cor, fonte, tamanho e estilo do texto", "Apagar tudo", "Salvar no pendrive", "Enviar por e-mail"], correctAnswer: 0, explanation: "Formatar é dar a aparência visual desejada." },
                        { isFixacao: true, question: "Aula 4: No Word, qual recurso permite criar linhas e colunas estruturadas?", options: ["Gráfico", "Tabela", "WordArt", "Imagem"], correctAnswer: 1, explanation: "As tabelas organizam informações em linhas e colunas." },
                        { isFixacao: true, question: "Aula 5: Como adicionamos uma foto em um documento de texto?", options: ["Menu Arquivo > Salvar", "Menu Inserir > Imagens", "Menu Exibir > Zoom", "Menu Página Inicial > Negrito"], correctAnswer: 1, explanation: "O menu Inserir possui a opção Imagens." },
                        { isFixacao: true, question: "Aula 6: O Excel é conhecido como um programa de:", options: ["Edição de vídeo", "Apresentações", "Planilhas eletrônicas", "Desenho"], correctAnswer: 2, explanation: "O Excel organiza dados matemáticos e tabelas." },
                        { isFixacao: true, question: "Aula 7: Toda fórmula matemática no Excel começa com qual símbolo?", options: ["+", "-", "=", "*"], correctAnswer: 2, explanation: "O sinal de = diz ao Excel que um cálculo vai começar." },
                        { isFixacao: true, question: "Aula 8: Para que serve o Microsoft PowerPoint?", options: ["Criação de slides e apresentações", "Cálculos matemáticos complexos", "Proteção contra vírus", "Instalação de impressoras"], correctAnswer: 0, explanation: "PowerPoint cria apresentações visuais." },
                        { isFixacao: true, question: "Aula 9: O que é um 'Modelo' de apresentação no PowerPoint?", options: ["Um slide em branco", "Um design pronto para ser reutilizado", "Um tipo de fonte", "O salvamento automático"], correctAnswer: 1, explanation: "Modelos poupam trabalho trazendo um design pré-feito." },
                        { isFixacao: true, question: "Aula 10: O LibreOffice Writer é a alternativa gratuita para qual programa do Office?", options: ["Excel", "PowerPoint", "Word", "Outlook"], correctAnswer: 2, explanation: "O Writer é o processador de textos do LibreOffice." }
                    ],
                    content: `<h2>🎯 Atividade de Fixação - Módulo 4</h2>
<p>Responda as questões abaixo para testar seus conhecimentos. (Não vale XP)</p>
<hr style="border-color: var(--border-color); margin: 32px 0;">
<h3>Revisão em Vídeo</h3>
<p>Clique nas miniaturas abaixo para rever o conteúdo de qualquer aula do Módulo 4 e tirar suas dúvidas antes de responder:</p>
<div class="video-grid">
    <img src="https://img.youtube.com/vi/o1FiPSv60aY/mqdefault.jpg" class="video-thumb" title="Aula 1" onclick="window.openVideoModal('https://www.youtube.com/embed/o1FiPSv60aY?autoplay=1')">
    <img src="https://img.youtube.com/vi/o1FiPSv60aY/mqdefault.jpg" class="video-thumb" title="Aula 2" onclick="window.openVideoModal('https://www.youtube.com/embed/o1FiPSv60aY?autoplay=1')">
    <img src="https://img.youtube.com/vi/o1FiPSv60aY/mqdefault.jpg" class="video-thumb" title="Aula 3" onclick="window.openVideoModal('https://www.youtube.com/embed/o1FiPSv60aY?autoplay=1')">
    <img src="https://img.youtube.com/vi/o1FiPSv60aY/mqdefault.jpg" class="video-thumb" title="Aula 4" onclick="window.openVideoModal('https://www.youtube.com/embed/o1FiPSv60aY?autoplay=1')">
    <img src="https://img.youtube.com/vi/o1FiPSv60aY/mqdefault.jpg" class="video-thumb" title="Aula 5" onclick="window.openVideoModal('https://www.youtube.com/embed/o1FiPSv60aY?autoplay=1')">
    <img src="https://img.youtube.com/vi/o1FiPSv60aY/mqdefault.jpg" class="video-thumb" title="Aula 6" onclick="window.openVideoModal('https://www.youtube.com/embed/o1FiPSv60aY?autoplay=1')">
    <img src="https://img.youtube.com/vi/o1FiPSv60aY/mqdefault.jpg" class="video-thumb" title="Aula 7" onclick="window.openVideoModal('https://www.youtube.com/embed/o1FiPSv60aY?autoplay=1')">
    <img src="https://img.youtube.com/vi/o1FiPSv60aY/mqdefault.jpg" class="video-thumb" title="Aula 8" onclick="window.openVideoModal('https://www.youtube.com/embed/o1FiPSv60aY?autoplay=1')">
    <img src="https://img.youtube.com/vi/o1FiPSv60aY/mqdefault.jpg" class="video-thumb" title="Aula 9" onclick="window.openVideoModal('https://www.youtube.com/embed/o1FiPSv60aY?autoplay=1')">
    <img src="https://img.youtube.com/vi/o1FiPSv60aY/mqdefault.jpg" class="video-thumb" title="Aula 10" onclick="window.openVideoModal('https://www.youtube.com/embed/o1FiPSv60aY?autoplay=1')">
</div>`
                }
            ]
        },
        {
            id: 5,
            title: "Módulo 5 – Organização e Manutenção (10h)",
            description: "Organização do ambiente digital, cuidados de hardware e manutenção preventiva.",
            image: "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=600&q=80",
            lessons: [
                {
                    id: "5-1",
                    title: "Aula 01: Organização do ambiente computacional (5S)",
                    duration: "Leitura (15 min)",
                    videoUrl: "https://www.youtube.com/embed/o1FiPSv60aY",
                    content: `<h2>📘 Apostila – Módulo 5 | Aula 1</h2>
<h3>Tema: O Método 5S no Computador</h3>

<div style="background-color: var(--bg-hover); padding: 24px; border-radius: var(--border-radius); border-left: 4px solid var(--accent-color); margin-bottom: 24px;">
    <h3 style="margin-top: 0; color: var(--accent-color);">🎯 Objetivo da Aula</h3>
    <p>Aplicar a filosofia japonesa do 5S (Utilização, Ordenação, Limpeza, Padronização e Disciplina) para transformar um PC bagunçado em uma máquina de alta produtividade.</p>
</div>

<hr style="border-color: var(--border-color); margin: 32px 0;">

<h3>🧹 1. O que é o 5S Digital?</h3>
<p>Se a sua mesa física está cheia de papéis velhos, você não consegue trabalhar. No computador é igual!</p>
<ul>
    <li><strong>Seiri (Utilização):</strong> Apagar programas que você não usa há mais de 1 ano.</li>
    <li><strong>Seiton (Ordenação):</strong> Criar pastas lógicas (ex: <code>Documentos 2026 / Boletos</code>).</li>
    <li><strong>Seiso (Limpeza):</strong> Esvaziar a lixeira e a pasta de Downloads toda sexta-feira.</li>
    <li><strong>Seiketsu (Padronização):</strong> Nomear os arquivos de forma igual (ex: <code>Relatorio_Vendas_Jan.pdf</code>).</li>
    <li><strong>Shitsuke (Disciplina):</strong> Não salvar arquivos "só por um segundo" na Área de Trabalho.</li>
</ul>`
                },
                {
                    id: "5-2",
                    title: "Aula 02: Organização de arquivos digitais",
                    duration: "Leitura (20 min)",
                    videoUrl: "https://www.youtube.com/embed/o1FiPSv60aY",
                    content: `<h2>📘 Apostila – Módulo 5 | Aula 2</h2>
<h3>Tema: A Arte de Encontrar as Coisas</h3>

<div style="background-color: var(--bg-hover); padding: 24px; border-radius: var(--border-radius); border-left: 4px solid var(--accent-color); margin-bottom: 24px;">
    <h3 style="margin-top: 0; color: var(--accent-color);">🎯 Objetivo da Aula</h3>
    <p>Criar uma árvore de pastas inteligente e aprender regras de nomenclatura (nomes de arquivo) para nunca mais perder um documento importante.</p>
</div>

<hr style="border-color: var(--border-color); margin: 32px 0;">

<h3>📂 1. A Regra das 3 Pastas Mágicas</h3>
<p>Todo mundo deveria ter a sua pasta de Documentos dividida assim:</p>
<ol>
    <li><strong>01_Pessoal:</strong> Fotos da família, receitas, contas de luz da casa.</li>
    <li><strong>02_Trabalho:</strong> Tudo que for relacionado à empresa, clientes e relatórios.</li>
    <li><strong>03_Estudos:</strong> Apostilas, certificados e trabalhos de faculdade.</li>
</ol>
<p>👉 <em>Dica: Colocar o número antes (01, 02) força o Windows a deixar as pastas exatamente na ordem que você quer.</em></p>

<div style="background-color: var(--bg-hover); padding: 16px; border-radius: var(--border-radius); border-left: 4px solid #ef4444; margin-top: 16px;">
    <h4 style="margin-top: 0; color: #ef4444;">❌ Como NÃO nomear um arquivo</h4>
    <p><code>documento.docx</code>, <code>sem titulo.pdf</code>, <code>novo arquivo final de verdade (2).docx</code>.</p>
    <p>✔️ <strong>O Jeito Correto:</strong> <code>Contrato_Locacao_Maria_2026_Final.pdf</code>.</p>
</div>`
                },
                {
                    id: "5-3",
                    title: "Aula 03: Uso correto de pen drives, HDs externos e nuvem",
                    duration: "Leitura (15 min)",
                    videoUrl: "https://www.youtube.com/embed/o1FiPSv60aY",
                    content: `<h2>📘 Apostila – Módulo 5 | Aula 3</h2>
<h3>Tema: Pen drive x Nuvem (Onde guardar meus dados?)</h3>

<div style="background-color: var(--bg-hover); padding: 24px; border-radius: var(--border-radius); border-left: 4px solid var(--accent-color); margin-bottom: 24px;">
    <h3 style="margin-top: 0; color: var(--accent-color);">🎯 Objetivo da Aula</h3>
    <p>Explicar por que os Pen Drives estão morrendo e ensinar como fazer a transição definitiva para o Armazenamento em Nuvem (Cloud).</p>
</div>

<hr style="border-color: var(--border-color); margin: 32px 0;">

<h3>💾 1. O Perigo do Pen Drive</h3>
<p>Pen drives quebram, são esquecidos no bolso da calça e, principalmente, <strong>são os maiores transmissores de vírus do mundo</strong>. Eles só devem ser usados para mover um arquivo grande de um PC para o outro de forma rápida, NUNCA para guardar a única cópia do seu TCC.</p>

<hr style="border-color: var(--border-color); margin: 32px 0;">

<h3>☁️ 2. A Magia da Nuvem</h3>
<p>A "Nuvem" não é algo mágico voando no céu. São apenas computadores gigantes (servidores) superprotegidos da Google, Microsoft ou Apple, que guardam os seus arquivos via internet.</p>
<ul>
    <li>Seu computador queimou? Sem problema, seus arquivos estão na nuvem!</li>
    <li>Esqueceu o notebook? Acesse os arquivos do seu celular!</li>
    <li><strong>Melhores opções gratuitas:</strong> Google Drive (15 GB) e Microsoft OneDrive (5 GB).</li>
</ul>`
                },
                {
                    id: "5-4",
                    title: "Aula 04: Cuidados com hardware: limpeza e conservação",
                    duration: "Leitura (15 min)",
                    videoUrl: "https://www.youtube.com/embed/o1FiPSv60aY",
                    content: `<h2>📘 Apostila – Módulo 5 | Aula 4</h2>
<h3>Tema: Vida Longa ao PC (Hardware)</h3>

<div style="background-color: var(--bg-hover); padding: 24px; border-radius: var(--border-radius); border-left: 4px solid var(--accent-color); margin-bottom: 24px;">
    <h3 style="margin-top: 0; color: var(--accent-color);">🎯 Objetivo da Aula</h3>
    <p>Desmistificar a limpeza física do computador. Aprender o que se pode e o que não se pode passar na tela e nos componentes eletrônicos.</p>
</div>

<hr style="border-color: var(--border-color); margin: 32px 0;">

<h3>🧴 1. Limpando a Tela</h3>
<div style="background-color: var(--bg-hover); padding: 16px; border-radius: var(--border-radius); border-left: 4px solid #ef4444; margin-bottom: 16px;">
    <h4 style="margin-top: 0; color: #ef4444;">❌ NUNCA USE VEJA OU ÁLCOOL COMUM!</h4>
    <p>Produtos de limpeza doméstica derretem a película de proteção do monitor, deixando manchas brancas permanentes.</p>
</div>
<p>✔️ <strong>O correto:</strong> Um pano de microfibra (tipo os de limpar óculos) levemente umedecido com água ou Álcool Isopropílico (que não contém água na composição).</p>

<hr style="border-color: var(--border-color); margin: 32px 0;">

<h3>💻 2. Notebook no Colo (A Morte por Asfixia)</h3>
<p>Notebooks puxam ar frio por baixo e soltam ar quente pelos lados. Ao usar o notebook no colo, ou em cima da cama (lençol), você tampa a entrada de ar. Ele vai superaquecer e desligar sozinho para não pegar fogo.</p>
<p>👉 <em>Use sempre em superfícies rígidas (mesa) ou compre um suporte.</em></p>`
                },
                {
                    id: "5-5",
                    title: "Aula 05: Manutenção preventiva de computadores",
                    duration: "Leitura (15 min)",
                    videoUrl: "https://www.youtube.com/embed/o1FiPSv60aY",
                    content: `<h2>📘 Apostila – Módulo 5 | Aula 5</h2>
<h3>Tema: O "Check-up" do Windows</h3>

<div style="background-color: var(--bg-hover); padding: 24px; border-radius: var(--border-radius); border-left: 4px solid var(--accent-color); margin-bottom: 24px;">
    <h3 style="margin-top: 0; color: var(--accent-color);">🎯 Objetivo da Aula</h3>
    <p>Mostrar ferramentas simples que vêm no próprio Windows para manter o PC rápido, como a Limpeza de Disco e os cuidados com o acúmulo de cache.</p>
</div>

<hr style="border-color: var(--border-color); margin: 32px 0;">

<h3>🗑️ 1. A Limpeza de Disco</h3>
<p>A cada atualização, o Windows deixa "restos" de arquivos para trás que pesam no sistema. O próprio Windows tem um faxineiro embutido.</p>
<ul>
    <li>Vá no Menu Iniciar e digite: <strong>Limpeza de Disco</strong>.</li>
    <li>O Windows calculará o espaço que pode liberar (geralmente alguns Gigabytes de lixo).</li>
    <li>Marque as caixas de "Arquivos Temporários" e clique em OK. Seu PC agradecerá!</li>
</ul>

<hr style="border-color: var(--border-color); margin: 32px 0;">

<h3>🚗 2. HD cheio é Computador Lento</h3>
<p>Imagine um carro com porta-malas lotado. Ele fica pesado e gasta mais gasolina. O Windows funciona igual. Se o seu disco local (C:) ficar com a barra vermelha (quase sem espaço), o PC vai começar a travar. Tente manter pelo menos 15% de espaço livre sempre.</p>`
                },
                {
                    id: "5-6",
                    title: "Aula 06: Diagnóstico de problemas simples",
                    duration: "Leitura (15 min)",
                    videoUrl: "https://www.youtube.com/embed/o1FiPSv60aY",
                    content: `<h2>📘 Apostila – Módulo 5 | Aula 6</h2>
<h3>Tema: O Computador Não Liga! E agora?</h3>

<div style="background-color: var(--bg-hover); padding: 24px; border-radius: var(--border-radius); border-left: 4px solid var(--accent-color); margin-bottom: 24px;">
    <h3 style="margin-top: 0; color: var(--accent-color);">🎯 Objetivo da Aula</h3>
    <p>Evitar que o aluno chame um técnico e pague R$150 por um problema bobo, ensinando o "Guia Básico de Sobrevivência do TI".</p>
</div>

<hr style="border-color: var(--border-color); margin: 32px 0;">

<h3>🔌 1. A Regra do Cabo</h3>
<p>Pode parecer brincadeira, mas 50% dos chamados de "O PC queimou" se resolvem verificando os cabos. Antes do pânico:</p>
<ol>
    <li>O cabo de energia está BEM encaixado atrás do PC?</li>
    <li>O filtro de linha (régua) está com a luz vermelha acesa?</li>
    <li>O botão atrás da fonte do PC (uma chave pequena I/O) está na posição "I"?</li>
</ol>

<hr style="border-color: var(--border-color); margin: 32px 0;">

<h3>🔇 2. Estou Sem Som</h3>
<p>Antes de achar que a placa de som queimou:</p>
<ul>
    <li>Clique no ícone de alto-falante perto do relógio do Windows.</li>
    <li>Veja se o volume não está no Mudo (com um "X").</li>
    <li>Se você usa fone Bluetooth, verifique se a bateria dele não acabou.</li>
</ul>`
                },
                {
                    id: "5-7",
                    title: "Aula 07: Resolução de falhas comuns sem causar danos",
                    duration: "Leitura (15 min)",
                    videoUrl: "https://www.youtube.com/embed/o1FiPSv60aY",
                    content: `<h2>📘 Apostila – Módulo 5 | Aula 7</h2>
<h3>Tema: A Mágica do Reiniciar (O Botão Sagrado)</h3>

<div style="background-color: var(--bg-hover); padding: 24px; border-radius: var(--border-radius); border-left: 4px solid var(--accent-color); margin-bottom: 24px;">
    <h3 style="margin-top: 0; color: var(--accent-color);">🎯 Objetivo da Aula</h3>
    <p>Consolidar a primeira regra de ouro da informática e saber a hora de pedir ajuda profissional.</p>
</div>

<hr style="border-color: var(--border-color); margin: 32px 0;">

<h3>🔄 1. "Já tentou desligar e ligar de novo?"</h3>
<p>Esta não é apenas uma piada de técnicos de TI. É ciência!</p>
<p>Os computadores acumulam erros minúsculos na memória RAM durante o uso (um programa que não fechou direito, um pico de energia). <strong>Reiniciar o computador zera essa memória e apaga todos os pequenos erros temporários.</strong> Resolvendo misteriosamente 80% dos problemas de lentidão ou Wi-Fi falhando.</p>

<hr style="border-color: var(--border-color); margin: 32px 0;">

<h3>🛑 2. Quando Chamar o Técnico?</h3>
<p>Não tente dar uma de herói se não souber o que está fazendo.</p>
<ul>
    <li>Se a tela está dando "Tela Azul da Morte" toda hora.</li>
    <li>Se o computador está fazendo barulhos estranhos (estalos, apitos).</li>
    <li>Se sente cheiro de queimado. <strong>Tire da tomada imediatamente!</strong></li>
</ul>`
                },
                {
                    id: "fix-5",
                    title: "Atividade de Fixação: Módulo 5",
                    duration: "Prática (5 min)",
                    videoUrl: "",
                    quiz: [
                        { isFixacao: true, question: "Aula 1: O método 5S na informática sugere:", options: ["Ter 5 softwares de segurança", "Descartar, organizar e manter o PC limpo física e digitalmente", "Criar 5 senhas", "Ter 5 pastas na Área de Trabalho"], correctAnswer: 1, explanation: "Os sensos do 5S ajudam na organização e eficiência." },
                        { isFixacao: true, question: "Aula 2: Qual a importância de apagar arquivos antigos e esvaziar a Lixeira?", options: ["Liberar espaço no disco e organizar", "Deixar o Windows mais bonito", "Evitar que o mouse quebre", "Diminuir a conta de luz"], correctAnswer: 0, explanation: "Arquivos inúteis ocupam espaço no HD (disco)." },
                        { isFixacao: true, question: "Aula 3: O que é armazenar na 'Nuvem'?", options: ["Salvar arquivos no HD local", "Guardar num pendrive voador", "Salvar arquivos em servidores na internet (ex: Google Drive)", "Imprimir os documentos"], correctAnswer: 2, explanation: "Nuvem é o armazenamento online em servidores seguros." },
                        { isFixacao: true, question: "Aula 4: Com o que devemos limpar a tela do monitor?", options: ["Álcool comum", "Pano umedecido com produto multiuso", "Pano de microfibra seco ou específico para telas", "Papel toalha"], correctAnswer: 2, explanation: "Pano de microfibra não arranha nem desgasta a película." },
                        { isFixacao: true, question: "Aula 5: O que é a 'Manutenção Preventiva'?", options: ["Consertar o PC depois que ele queima", "Cuidar e limpar antes para evitar que estrague", "Comprar um computador novo a cada ano", "Desligar da tomada"], correctAnswer: 1, explanation: "Prevenir é agir antes do problema acontecer." },
                        { isFixacao: true, question: "Aula 6: O PC não liga de forma alguma. Qual o primeiro passo?", options: ["Abrir o gabinete", "Chamar o técnico imediatamente", "Verificar se a régua (filtro) e os cabos de força estão bem conectados e ligados", "Instalar antivírus"], correctAnswer: 2, explanation: "Muitos problemas são apenas conexões soltas." },
                        { isFixacao: true, question: "Aula 7: Ao tentar resolver uma falha, o que NUNCA devemos fazer?", options: ["Tentar reiniciar o PC", "Pesquisar o erro no Google", "Apagar arquivos vitais do sistema (Windows) ou forçar peças físicas", "Verificar os cabos"], correctAnswer: 2, explanation: "Nunca devemos apagar pastas do sistema sem conhecimento." }
                    ],
                    content: `<h2>🎯 Atividade de Fixação - Módulo 5</h2>
<p>Responda as questões abaixo para testar seus conhecimentos. (Não vale XP)</p>
<hr style="border-color: var(--border-color); margin: 32px 0;">
<h3>Revisão em Vídeo</h3>
<p>Clique nas miniaturas abaixo para rever o conteúdo de qualquer aula do Módulo 5 e tirar suas dúvidas antes de responder:</p>
<div class="video-grid">
    <img src="https://img.youtube.com/vi/o1FiPSv60aY/mqdefault.jpg" class="video-thumb" title="Aula 1" onclick="window.openVideoModal('https://www.youtube.com/embed/o1FiPSv60aY?autoplay=1')">
    <img src="https://img.youtube.com/vi/o1FiPSv60aY/mqdefault.jpg" class="video-thumb" title="Aula 2" onclick="window.openVideoModal('https://www.youtube.com/embed/o1FiPSv60aY?autoplay=1')">
    <img src="https://img.youtube.com/vi/o1FiPSv60aY/mqdefault.jpg" class="video-thumb" title="Aula 3" onclick="window.openVideoModal('https://www.youtube.com/embed/o1FiPSv60aY?autoplay=1')">
    <img src="https://img.youtube.com/vi/o1FiPSv60aY/mqdefault.jpg" class="video-thumb" title="Aula 4" onclick="window.openVideoModal('https://www.youtube.com/embed/o1FiPSv60aY?autoplay=1')">
    <img src="https://img.youtube.com/vi/o1FiPSv60aY/mqdefault.jpg" class="video-thumb" title="Aula 5" onclick="window.openVideoModal('https://www.youtube.com/embed/o1FiPSv60aY?autoplay=1')">
    <img src="https://img.youtube.com/vi/o1FiPSv60aY/mqdefault.jpg" class="video-thumb" title="Aula 6" onclick="window.openVideoModal('https://www.youtube.com/embed/o1FiPSv60aY?autoplay=1')">
    <img src="https://img.youtube.com/vi/o1FiPSv60aY/mqdefault.jpg" class="video-thumb" title="Aula 7" onclick="window.openVideoModal('https://www.youtube.com/embed/o1FiPSv60aY?autoplay=1')">
</div>`
                }
            ]
        },
        {
            id: 6,
            title: "Módulo 6: Emissão do Certificado",
            lessons: [
                {
                    id: "6-1",
                    title: "Solicite o seu Certificado Oficial",
                    duration: "Checkout Automático PIX",
                    videoUrl: "",
                    content: `
<h2>🎓 Emissão do Certificado de Conclusão</h2>
<p>Parabéns por chegar ao final do Curso Básico de Informática da <strong>TagsInfor</strong>!</p>
<p>O acesso a todas as aulas é <strong>100% gratuito</strong>. Caso você deseje comprovar seus conhecimentos para o mercado de trabalho, currículo, faculdade ou horas complementares, escolha abaixo a carga horária desejada e gere seu <strong>PIX automático via Mercado Pago</strong>.</p>

<hr style="border-color: var(--border-color); margin: 28px 0;">

<div id="cert-checkout-root" class="cert-checkout-wrapper">
    <!-- PAINEL DE PROGRESSO POR FAIXA DE CARGA HORÁRIA (20H / 40H / 75H) -->
    <div id="cert-tiers-progress-overview" class="cert-tiers-overview"></div>

    <!-- SELETOR SEMPRE VISÍVEL DOS 3 CERTIFICADOS (1º: 20H | 2º: 40H | 3º: 75H) -->
    <h3>1. Escolha qual Certificado deseja Emitir</h3>
    <p style="color: var(--text-secondary); font-size: 14px; margin-bottom: 16px;">
        Clique no certificado desejado abaixo. Conforme você avança nos módulos, os próximos certificados são desbloqueados automaticamente:
    </p>

    <div class="cert-options-grid" id="cert-cards-selector">
        <label class="cert-option-card active" data-option="CERT_20H">
            <input type="radio" name="opcao_id_global" value="CERT_20H" checked>
            <div class="cert-option-badge">1º Certificado • Mód. 2 (Aula 6)</div>
            <div class="cert-option-hours">20 Horas</div>
            <div class="cert-option-price">R$ 10,00</div>
            <div class="cert-option-desc">Liberado ao concluir até a Aula 6 do Módulo 2</div>
            <div class="cert-option-status" id="tier-status-CERT_20H">Verificando...</div>
        </label>

        <label class="cert-option-card" data-option="CERT_40H">
            <input type="radio" name="opcao_id_global" value="CERT_40H">
            <div class="cert-option-badge" style="background: rgba(59, 130, 246, 0.2); color: #60a5fa;">2º Certificado • Mód. 3 (Aula 5)</div>
            <div class="cert-option-hours">40 Horas</div>
            <div class="cert-option-price">R$ 29,90</div>
            <div class="cert-option-desc">Liberado ao concluir até a Aula 5 do Módulo 3 (ou Módulo 3)</div>
            <div class="cert-option-status" id="tier-status-CERT_40H">Verificando...</div>
        </label>

        <label class="cert-option-card" data-option="CERT_75H">
            <input type="radio" name="opcao_id_global" value="CERT_75H">
            <div class="cert-option-badge" style="background: rgba(16, 185, 129, 0.2); color: #34d399;">3º Certificado • Fim do Curso</div>
            <div class="cert-option-hours">75 Horas</div>
            <div class="cert-option-price">R$ 49,90</div>
            <div class="cert-option-desc">Liberado somente ao concluir todo o curso (Módulo 5)</div>
            <div class="cert-option-status" id="tier-status-CERT_75H">Verificando...</div>
        </label>
    </div>

    <!-- Aviso dinâmico da faixa selecionada (mostra se já pagou, se faltam atividades ou se está pronto para emitir) -->
    <div id="cert-selected-tier-gate" class="cert-tier-gate-box"></div>

    <!-- ETAPA 1: FORMULÁRIO E FORMA DE PAGAMENTO -->
    <div id="cert-checkout-form-step">
        <form id="form-pix-certificado" class="cert-checkout-form">
            <input type="hidden" id="cert-selected-opcao-input" name="opcao_id" value="CERT_20H">

            <h3 style="margin-top: 28px;">2. Forma de Pagamento (Mercado Pago)</h3>
            <p style="color: var(--text-secondary); font-size: 14px; margin-bottom: 16px;">Escolha entre PIX imediato ou Cartão de Crédito em até 2x (sem opção de boleto):</p>

            <div class="cert-pay-methods-grid">
                <label class="cert-method-card active" data-method="pix">
                    <input type="radio" name="metodo_pag" value="pix" checked>
                    <i class="fa-brands fa-pix" style="color: #10b981; font-size: 22px;"></i>
                    <div>
                        <strong>PIX Instantâneo</strong>
                        <span>QR Code e Copia e Cola na tela</span>
                    </div>
                </label>

                <label class="cert-method-card" data-method="cartao">
                    <input type="radio" name="metodo_pag" value="cartao">
                    <i class="fa-solid fa-credit-card" style="color: #3b82f6; font-size: 22px;"></i>
                    <div>
                        <strong>Cartão de Crédito (Até 2x)</strong>
                        <span>Checkout seguro Mercado Pago</span>
                    </div>
                </label>
            </div>

            <h3 style="margin-top: 28px;">3. Dados para o Certificado</h3>
            <p style="color: var(--text-secondary); font-size: 14px; margin-bottom: 16px;">Preencha com atenção — o seu certificado será emitido com estes dados e o pagamento é confirmado automaticamente na mesma hora.</p>

            <div class="cert-form-grid">
                <div class="cert-field cert-field-full">
                    <label for="cert-nome">Nome Completo (Como sairá no Certificado) *</label>
                    <input type="text" id="cert-nome" name="nome" required placeholder="Ex: João da Silva Santos">
                </div>

                <div class="cert-field">
                    <label for="cert-cpf">CPF (Apenas números ou com pontuação) *</label>
                    <input type="text" id="cert-cpf" name="cpf" required maxlength="14" placeholder="000.000.000-00">
                </div>

                <div class="cert-field">
                    <label for="cert-telefone">Telefone / WhatsApp com DDD *</label>
                    <input type="tel" id="cert-telefone" name="telefone" required placeholder="(92) 99999-9999">
                </div>

                <div class="cert-field cert-field-full">
                    <label for="cert-email">Seu Melhor E-mail *</label>
                    <input type="email" id="cert-email" name="email" required placeholder="seuemail@exemplo.com">
                </div>
            </div>

            <div id="cert-checkout-error" class="cert-alert-error" style="display: none;"></div>

            <button type="submit" id="btn-gerar-pix" class="btn btn-primary w-100 cert-submit-btn">
                <i class="fa-solid fa-lock"></i> Continuar para o Pagamento (Confirmação Automática)
            </button>
        </form>
    </div>

    <!-- ETAPA 2: TELA DO PAGAMENTO (PIX + CARTÃO ATÉ 2X) E MONITORAMENTO EM TEMPO REAL -->
    <div id="cert-pix-step" class="cert-pix-box" style="display: none;">
        <div class="cert-pix-header">
            <span class="cert-order-tag" id="cert-pix-order-tag">Pedido #000</span>
            <div class="cert-status-Waiting">
                <i class="fa-solid fa-spinner fa-spin"></i> Aguardando confirmação do pagamento...
            </div>
        </div>

        <h3 id="cert-pix-title" style="text-align: center; margin-bottom: 6px;">Certificado Curso Básico</h3>
        <div id="cert-pix-amount" class="cert-pix-price">R$ 0,00</div>

        <!-- Bloco de Cartão de Crédito até 2x (Mercado Pago) -->
        <div id="cert-card-checkout-box" class="cert-card-mp-box" style="display: none;">
            <p style="font-size: 14px; color: var(--text-primary); margin-bottom: 12px; text-align: center;">
                <i class="fa-solid fa-credit-card" style="color: #3b82f6;"></i>
                <strong>Pagamento via Cartão de Crédito (em até 2x)</strong>
            </p>
            <a id="btn-pay-card-mp" href="#" target="_blank" rel="noopener noreferrer" class="btn btn-primary w-100" style="background: #009ee3; padding: 14px 20px; font-size: 15px;">
                <i class="fa-solid fa-arrow-up-right-from-square"></i> Pagar com Cartão em até 2x no Mercado Pago
            </a>
            <span style="display: block; text-align: center; font-size: 12px; color: var(--text-secondary); margin-top: 8px;">
                Após concluir o pagamento no cartão na aba do Mercado Pago, esta página confirmará automaticamente!
            </span>
        </div>

        <p style="text-align: center; color: var(--text-secondary); font-size: 14px; margin: 16px 0;">
            Ou pague agora via <strong>PIX Instantâneo</strong> escaneando o QR Code ou copiando o código abaixo:
        </p>

        <div class="cert-qr-wrapper">
            <img id="cert-pix-qr-img" src="" alt="QR Code PIX Mercado Pago">
        </div>

        <div class="cert-copia-cola-box">
            <label>Código PIX Copia e Cola:</label>
            <div class="cert-copia-row">
                <input type="text" id="cert-pix-code-input" readonly>
                <button type="button" id="btn-copy-pix" class="btn btn-primary">
                    <i class="fa-regular fa-copy"></i> Copiar PIX
                </button>
            </div>
        </div>

        <div id="cert-pix-check-msg" style="text-align: center; font-size: 13px; color: var(--text-secondary); margin-top: 12px;"></div>

        <div class="cert-pix-actions">
            <button type="button" id="btn-check-pix-now" class="btn btn-success">
                <i class="fa-solid fa-rotate"></i> Já Paguei! Verificar Agora
            </button>
            <button type="button" id="btn-reset-pix" class="btn btn-secondary">
                <i class="fa-solid fa-pen"></i> Trocar Opção / Alterar Dados
            </button>
        </div>
    </div>

    <!-- ETAPA 3: PAGAMENTO CONFIRMADO + SOLICITAÇÃO DE EMISSÃO (WHATSAPP E E-MAIL) -->
    <div id="cert-paid-step" class="cert-paid-box" style="display: none;">
        <div class="cert-paid-icon">
            <i class="fa-solid fa-circle-check"></i>
        </div>
        <h3>🎉 Pagamento Confirmado & Requisitos Concluídos!</h3>
        <p style="color: var(--text-secondary); max-width: 540px; margin: 8px auto 16px;">
            O seu pagamento já consta como <strong>PAGO</strong> no sistema da <strong>TagsInfor</strong> e você já concluiu as atividades obrigatórias desta carga horária!
        </p>

        <div id="cert-auto-sent-badge" class="cert-auto-sent-badge">
            <i class="fa-solid fa-paper-plane"></i> Solicitação e confirmação de pagamento registradas automaticamente no sistema!
        </div>

        <div class="cert-receipt-card">
            <div class="cert-receipt-row">
                <span>Número do Pedido:</span>
                <strong id="paid-order-id">#000</strong>
            </div>
            <div class="cert-receipt-row">
                <span>Observação de Pagamento:</span>
                <strong style="color: #10b981;"><i class="fa-solid fa-check-double"></i> PAGO E CONFIRMADO (Mercado Pago)</strong>
            </div>
            <div class="cert-receipt-row">
                <span>Certificado Liberado:</span>
                <strong id="paid-cert-title">-</strong>
            </div>
            <div class="cert-receipt-row">
                <span>Progresso Cumprido:</span>
                <strong id="paid-progress-info" style="color: #34d399;">-</strong>
            </div>
            <div class="cert-receipt-row">
                <span>Aluno(a) / CPF:</span>
                <strong id="paid-student-name">-</strong>
            </div>
            <div class="cert-receipt-row">
                <span>Código de Validação:</span>
                <strong id="paid-validation-code" style="color: var(--accent-color);">-</strong>
            </div>
        </div>

        <div class="cert-self-confirm-box" style="margin-top: 18px; text-align: left;">
            <label class="cert-self-confirm-label">
                <input type="checkbox" id="paid-confirm-chk" checked>
                <div>
                    <strong>✅ Certificado Salvo Permanentemente na Sua Conta</strong>
                    <span>Este certificado fica vinculado ao seu login (CPF/E-mail). Você pode visualizá-lo, baixar em PDF (Frente e Verso) ou solicitar por WhatsApp/E-mail sempre que precisar!</span>
                </div>
            </label>
        </div>

        <!-- MINIATURA / PRÉVIA DO CERTIFICADO DISPONÍVEL NA CONTA DO ALUNO -->
        <div class="student-saved-cert-card" id="student-saved-cert-card">
            <div class="saved-cert-seal">
                <i class="fa-solid fa-award"></i>
            </div>
            <div class="saved-cert-info">
                <span class="saved-cert-tag">DISPONÍVEL NA SUA CONTA 24H</span>
                <h4 id="saved-cert-preview-title">Certificado de Informática Básica</h4>
                <p id="saved-cert-preview-meta">Emitido para: Aluno • Código: TAGS-000</p>
            </div>
            <button type="button" id="btn-open-pdf-cert" class="btn btn-primary" style="background: linear-gradient(135deg, #10b981, #059669); padding: 12px 18px;">
                <i class="fa-solid fa-file-pdf"></i> Abrir / Baixar Certificado (PDF)
            </button>
        </div>

        <!-- Botão extra caso o Admin tenha anexado um link externo no campo Rastreio/Obs do Pedido na Loja -->
        <div id="admin-custom-cert-link-box" style="display: none; margin-top: 12px;">
            <a id="btn-admin-custom-cert" href="#" target="_blank" rel="noopener noreferrer" class="btn btn-primary w-100" style="background: #8b5cf6; padding: 13px 20px;">
                <i class="fa-solid fa-cloud-arrow-down"></i> Baixar Arquivo do Certificado Enviado pelo Professor
            </a>
        </div>

        <p style="font-size: 13px; color: var(--text-secondary); margin: 18px 0 10px;">
            Além de baixar acima quando quiser, você também pode enviar ou solicitar pelo <strong>WhatsApp</strong> e <strong>E-mail</strong>:
        </p>

        <div class="cert-request-buttons">
            <a id="btn-wpp-paid" href="#" target="_blank" rel="noopener noreferrer" class="btn btn-success w-100" style="padding: 14px 20px; font-size: 0.98rem;">
                <i class="fa-brands fa-whatsapp" style="font-size: 18px;"></i> Enviar / Solicitar pelo WhatsApp (92 99490-1349)
            </a>
            <a id="btn-email-paid" href="#" class="btn btn-primary w-100" style="padding: 13px 20px; font-size: 0.95rem; background: #2563eb;">
                <i class="fa-solid fa-envelope"></i> Enviar / Solicitar por E-mail (rmc.tec.cia@gmail.com)
            </a>
            <button type="button" id="btn-resend-auto-notify" class="btn btn-secondary w-100" style="font-size: 12.5px; padding: 10px 14px;">
                <i class="fa-solid fa-bell"></i> Reenviar Confirmação Automática ao Professor
            </button>
        </div>
    </div>
</div>
                    `
                }
            ]
        }
    ]
};