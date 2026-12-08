document.addEventListener('DOMContentLoaded', () => {
    const MODULOS_POR_CARGA = {
        "20 HORAS": [
            "Módulo 1 – Introdução à Informática Básica (10h)",
            "Módulo 2 – Sistema Operacional e Windows (10h)"
        ],
        "40 HORAS": [
            "Módulo 1 – Introdução à Informática Básica (10h)",
            "Módulo 2 – Sistema Operacional e Windows (20h)",
            "Módulo 3 – Internet e Segurança Digital (10h)"
        ],
        "75 HORAS": [
            "Módulo 1 – Introdução à Informática Básica (10h)",
            "Módulo 2 – Sistema Operacional e Windows (20h)",
            "Módulo 3 – Internet e Segurança Digital (15h)",
            "Módulo 4 – Pacote Office & Alternativas (20h)",
            "Módulo 5 – Organização e Manutenção Preventiva (10h)"
        ]
    };

    // Helpers centralizados em config.js (CourseBackend) com fallback seguro
    const formatarNomeCursivoElegante = (nomeRaw) =>
        window.CourseBackend && window.CourseBackend.formatProperName
            ? window.CourseBackend.formatProperName(nomeRaw)
            : String(nomeRaw || '').trim();

    const formatarCpf = (cpfRaw) =>
        window.CourseBackend && window.CourseBackend.formatCpfMask
            ? window.CourseBackend.formatCpfMask(cpfRaw)
            : String(cpfRaw || '').trim();

    const obterDataManausFormatada = (dateObj = new Date()) =>
        window.CourseBackend && window.CourseBackend.formatManausDate
            ? window.CourseBackend.formatManausDate(dateObj)
            : dateObj.toLocaleDateString('pt-BR', {
                timeZone: 'America/Manaus',
                day: '2-digit',
                month: 'long',
                year: 'numeric'
            });

    function espelharCampo(idInput, idsAlvos, transformFn = null) {
        const input = document.getElementById(idInput);
        if (!input) return;

        const aplicar = () => {
            const rawVal = input.value;
            const valor = transformFn ? transformFn(rawVal) : rawVal;
            idsAlvos.forEach(id => {
                const el = document.getElementById(id);
                if (el) {
                    el.innerText = valor;
                    if (id === 'out-aluno-cpf') {
                        el.style.display = rawVal.trim() ? 'block' : 'none';
                    }
                }
            });
        };

        input.addEventListener('input', aplicar);
        aplicar();
    }

    function atualizarListaModulos() {
        const textarea = document.getElementById('in-modulos');
        const ul = document.getElementById('out-modulos');
        if (!textarea || !ul) return;
        const itens = textarea.value.split(/\r?\n/).map(item => item.trim()).filter(Boolean);
        ul.innerHTML = itens.length
            ? itens.map(item => `<li>${item}</li>`).join('')
            : '<li>Sem módulos informados</li>';
    }

    function obterUrlValidacao(codigoUnico) {
        const validatorBase =
            (window.APP_CONFIG && window.APP_CONFIG.PUBLIC_VALIDATOR_URL) ||
            'https://tagsinfor.com.br/validar';
        return `${validatorBase}?id=${encodeURIComponent(codigoUnico)}`;
    }

    function gerarQRCode() {
        const qrContainer = document.getElementById('qrcode-canvas');
        if (!qrContainer) return;
        qrContainer.innerHTML = '';

        const codigoUnico = (document.getElementById('in-codigo')?.value || 'TAGS-2026-001').trim();
        const badgeVerso = document.getElementById('out-codigo-verso');
        if (badgeVerso) badgeVerso.innerText = codigoUnico;

        const linkValidacao = obterUrlValidacao(codigoUnico);

        if (typeof QRCode !== 'undefined') {
            new QRCode(qrContainer, {
                text: linkValidacao,
                width: 90,
                height: 90,
                colorDark: '#04122d',
                colorLight: '#ffffff'
            });
        }
    }

    const inData = document.getElementById('in-data');
    if (inData && !inData.value) {
        inData.value = obterDataManausFormatada();
    }

    espelharCampo('in-nome', ['out-nome', 'out-nome-ass'], formatarNomeCursivoElegante);
    espelharCampo('in-cpf-aluno', ['out-aluno-cpf'], (v) => v.trim() ? `CPF: ${formatarCpf(v)}` : '');
    espelharCampo('in-curso', ['out-curso', 'out-curso-verso']);
    espelharCampo('in-carga', ['out-carga-desc', 'out-carga-verso']);
    espelharCampo('in-instrutor', ['out-instrutor', 'out-instrutor-desc'], formatarNomeCursivoElegante);
    espelharCampo('in-data', ['out-data-verso']);
    espelharCampo('in-titulo-verso', ['out-titulo-verso']);
    espelharCampo('in-observacoes-verso', ['out-texto-verso']);

    const inModulos = document.getElementById('in-modulos');
    if (inModulos) {
        inModulos.addEventListener('input', atualizarListaModulos);
        atualizarListaModulos();
    }

    const inCodigo = document.getElementById('in-codigo');
    if (inCodigo) {
        inCodigo.addEventListener('input', gerarQRCode);
        gerarQRCode();
    }

    const ASSINATURA_FALLBACK_URL =
        (window.CourseBackend && window.CourseBackend.INSTRUCTOR_SIGNATURE_FALLBACK_URL) ||
        'https://ikqtsfpydfyygheixkru.supabase.co/storage/v1/object/public/curso-anexos/institucional/assinatura-instrutor.png';

    let assinaturaEspecificaAplicada = false;

    function aplicarAssinaturaInstrutor(url) {
        const imgEl = document.getElementById('out-instrutor-ass-img');
        if (!imgEl) return;
        const targetUrl = String(url || '').trim() || ASSINATURA_FALLBACK_URL;
        imgEl.crossOrigin = 'anonymous';
        imgEl.style.display = 'block';
        imgEl.onerror = () => {
            if (imgEl.src !== ASSINATURA_FALLBACK_URL) {
                imgEl.onerror = () => {
                    imgEl.style.display = 'none';
                };
                imgEl.crossOrigin = 'anonymous';
                imgEl.src = ASSINATURA_FALLBACK_URL;
            } else {
                imgEl.style.display = 'none';
            }
        };
        if (imgEl.src !== targetUrl) {
            imgEl.src = targetUrl;
        }
    }

    async function carregarAssinaturaInstrutorSupabase() {
        if (assinaturaEspecificaAplicada) return;
        if (window.CourseBackend && typeof window.CourseBackend.loadInstructorSignatureUrl === 'function') {
            const url = await window.CourseBackend.loadInstructorSignatureUrl();
            if (!assinaturaEspecificaAplicada) {
                aplicarAssinaturaInstrutor(url || ASSINATURA_FALLBACK_URL);
            }
        } else {
            aplicarAssinaturaInstrutor(ASSINATURA_FALLBACK_URL);
        }
    }

    // Preenche o certificado do aluno a partir do registro autenticado no Supabase
    window.preencherCertificadoComDados = (dados) => {
        if (!dados) return;

        const setField = (id, val) => {
            const el = document.getElementById(id);
            if (el && val !== undefined && val !== null) {
                el.value = val;
                el.dispatchEvent(new Event('input'));
            }
        };

        const cargaNorm = String(dados.carga_horaria || '75 HORAS').toUpperCase();
        const nomeFormatado = formatarNomeCursivoElegante(dados.nome || 'Aluno');
        const instrutorFormatado = formatarNomeCursivoElegante(dados.instrutor || 'Ricardo Matos Campos');

        setField('in-codigo', dados.codigo || 'TAGS-2026');
        setField('in-nome', nomeFormatado);
        setField('in-cpf-aluno', dados.cpf || '');
        setField('in-curso', dados.curso || 'Informática Básica');
        setField('in-carga', cargaNorm);
        setField('in-instrutor', instrutorFormatado);
        setField('in-data', dados.data_emissao || obterDataManausFormatada());
        setField('in-titulo-verso', dados.titulo_verso || 'Conteúdo Programático');

        if (Array.isArray(dados.modulos) && dados.modulos.length > 0 && inModulos) {
            inModulos.value = dados.modulos.join('\n');
            atualizarListaModulos();
        } else {
            const keyPreset = cargaNorm.includes('20') ? '20 HORAS' : cargaNorm.includes('40') ? '40 HORAS' : '75 HORAS';
            if (MODULOS_POR_CARGA[keyPreset] && inModulos) {
                inModulos.value = MODULOS_POR_CARGA[keyPreset].join('\n');
                atualizarListaModulos();
            }
        }

        if (dados.observacoes_verso) {
            setField('in-observacoes-verso', dados.observacoes_verso);
        }

        if (typeof dados.assinatura_instrutor_url === 'string' && dados.assinatura_instrutor_url.trim()) {
            assinaturaEspecificaAplicada = true;
            aplicarAssinaturaInstrutor(dados.assinatura_instrutor_url.trim());
        }

        gerarQRCode();
    };

    // Baixa o PDF A4 Paisagem Frente e Verso com Qualidade Gráfica (Scale 3)
    window.baixarPDF = async () => {
        const elemento = document.getElementById('area-pdf');
        const nomeAluno = (document.getElementById('in-nome')?.value || 'Aluno').trim().replace(/\s+/g, '_');
        const carga = (document.getElementById('in-carga')?.value || '').trim().replace(/\s+/g, '_');

        elemento.classList.add('modo-impressao');
        window.scrollTo(0, 0);

        const opt = {
            margin: 0,
            filename: `Certificado_${nomeAluno}_${carga}.pdf`,
            image: { type: 'jpeg', quality: 1.0 },
            html2canvas: {
                scale: 3,
                useCORS: true,
                scrollY: 0
            },
            jsPDF: { unit: 'mm', format: 'a4', orientation: 'landscape' },
            pagebreak: { mode: ['css', 'legacy'] }
        };

        await html2pdf().set(opt).from(elemento).save();
        elemento.classList.remove('modo-impressao');
    };

    // Carrega os dados do certificado emitido a partir do código na URL (?id=TAGS-...)
    async function initStudentCertificateView() {
        document.body.classList.add('modo-aluno');
        const params = new URLSearchParams(window.location.search);
        const codigoId = params.get('id') || params.get('codigo');

        if (codigoId && window.CourseBackend) {
            const certDb = await window.CourseBackend.getOfficialCertificateByCode(codigoId);
            if (certDb) {
                certDb.nome = formatarNomeCursivoElegante(certDb.nome);
                window.preencherCertificadoComDados(certDb);
                const infoTopo = document.getElementById('aluno-topo-info');
                if (infoTopo) {
                    infoTopo.textContent = `Aluno(a): ${certDb.nome} • Carga Horária: ${certDb.carga_horaria} • Código: ${certDb.codigo}`;
                }
                await carregarAssinaturaInstrutorSupabase();
                return;
            }
        }

        if (params.get('nome')) {
            const cargaParam = (params.get('carga') || '75 HORAS').toUpperCase();
            const dadosUrl = {
                codigo: codigoId || params.get('codigo') || 'TAGS-2026',
                nome: formatarNomeCursivoElegante(params.get('nome')),
                cpf: params.get('cpf') || '',
                carga_horaria: cargaParam,
                data_emissao: params.get('data') || obterDataManausFormatada()
            };
            window.preencherCertificadoComDados(dadosUrl);
            const infoTopo = document.getElementById('aluno-topo-info');
            if (infoTopo) {
                infoTopo.textContent = `Aluno(a): ${dadosUrl.nome} • Carga Horária: ${dadosUrl.carga_horaria} • Código: ${dadosUrl.codigo}`;
            }
        }

        await carregarAssinaturaInstrutorSupabase();
    }

    initStudentCertificateView();

    // Monitor de Inatividade (1 hora) caso o aluno esteja logado enquanto visualiza o certificado
    if (window.CourseBackend && window.CourseBackend.startInactivityMonitor) {
        window.CourseBackend.startInactivityMonitor({
            role: 'student',
            isSessionActiveFn: () => Boolean(window.CourseBackend.getCurrentStudent()),
            onLogoutFn: () => {
                window.CourseBackend.logoutStudent();
            }
        });
    }
});
