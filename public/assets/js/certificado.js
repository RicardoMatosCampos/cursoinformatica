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

    let pedidoAtualSelecionado = null;
    let filaCache = [];

    // Formata a data atual sempre no fuso de Manaus (America/Manaus, UTC-4)
    function obterDataManausFormatada(dateObj = new Date()) {
        return dateObj.toLocaleDateString('pt-BR', {
            timeZone: 'America/Manaus',
            day: '2-digit',
            month: 'long',
            year: 'numeric'
        });
    }

    function mostrarMensagemPainel(texto, isError = false) {
        const box = document.getElementById('painel-status-msg');
        if (!box) return;
        box.style.display = 'block';
        box.style.background = isError ? 'rgba(239, 68, 68, 0.18)' : 'rgba(34, 197, 94, 0.18)';
        box.style.border = `1px solid ${isError ? '#ef4444' : '#22c55e'}`;
        box.style.color = isError ? '#fca5a5' : '#86efac';
        box.innerHTML = texto;
    }

    // Espelha campos do painel nos elementos do certificado em tempo real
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
        const base = window.location.href.split('?')[0].replace(/\/[^/]*$/, '/');
        return `${base}validar.html?id=${encodeURIComponent(codigoUnico)}`;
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

    // Define data inicial no horário de Manaus
    const inData = document.getElementById('in-data');
    if (inData && !inData.value) {
        inData.value = obterDataManausFormatada();
    }

    espelharCampo('in-nome', ['out-nome', 'out-nome-ass']);
    espelharCampo('in-cpf-aluno', ['out-aluno-cpf'], (v) => v.trim() ? `CPF: ${v.trim()}` : '');
    espelharCampo('in-curso', ['out-curso', 'out-curso-verso']);
    espelharCampo('in-carga', ['out-carga-desc', 'out-carga-verso']);
    espelharCampo('in-instrutor', ['out-instrutor', 'out-instrutor-desc']);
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

    // Troca automática dos módulos quando seleciona 20 HORAS, 40 HORAS ou 75 HORAS
    window.aplicarPresetCarga = (presetVal) => {
        if (presetVal === 'custom') return;
        const inCarga = document.getElementById('in-carga');
        if (inCarga) {
            inCarga.value = presetVal;
            inCarga.dispatchEvent(new Event('input'));
        }
        if (MODULOS_POR_CARGA[presetVal] && inModulos) {
            inModulos.value = MODULOS_POR_CARGA[presetVal].join('\n');
            atualizarListaModulos();
        }
    };

    // Preenche todos os campos do certificado a partir de um registro do Supabase
    window.preencherCertificadoComDados = (dados) => {
        if (!dados) return;
        pedidoAtualSelecionado = dados.pedido_id || null;

        const setField = (id, val) => {
            const el = document.getElementById(id);
            if (el && val !== undefined && val !== null) {
                el.value = val;
                el.dispatchEvent(new Event('input'));
            }
        };

        const cargaNorm = String(dados.carga_horaria || '75 HORAS').toUpperCase();
        const presetSelect = document.getElementById('in-carga-preset');
        if (presetSelect) {
            if (cargaNorm.includes('20')) presetSelect.value = '20 HORAS';
            else if (cargaNorm.includes('40')) presetSelect.value = '40 HORAS';
            else if (cargaNorm.includes('75')) presetSelect.value = '75 HORAS';
            else presetSelect.value = 'custom';
        }

        setField('in-codigo', dados.codigo || `TAGS-${Date.now().toString().slice(-6)}`);
        setField('in-nome', dados.nome || 'Aluno');
        setField('in-cpf-aluno', dados.cpf || '');
        setField('in-whatsapp-aluno', dados.telefone || '');
        setField('in-email-aluno', dados.email || '');
        setField('in-curso', dados.curso || 'Informática Básica');
        setField('in-carga', cargaNorm);
        setField('in-instrutor', dados.instrutor || 'Ricardo Matos Campos');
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

        gerarQRCode();
    };

    // Carrega a lista de alunos que solicitaram / pagaram certificado no Supabase
    window.carregarFilaCertificados = async () => {
        const listEl = document.getElementById('supabase-queue-list');
        if (!listEl || !window.CourseBackend) return;

        listEl.innerHTML = `<div style="font-size: 12px; color: #94a3b8; text-align: center; padding: 10px;"><i class="fa-solid fa-spinner fa-spin"></i> Buscando no Supabase...</div>`;

        const queue = await window.CourseBackend.listCertificateQueue();
        filaCache = queue;

        if (!queue.length) {
            listEl.innerHTML = `<div style="font-size: 12px; color: #94a3b8; text-align: center; padding: 10px;">Nenhuma solicitação encontrada ainda.</div>`;
            return;
        }

        listEl.innerHTML = '';
        queue.forEach((item, idx) => {
            const card = document.createElement('div');
            card.className = 'queue-item';
            const stPag = String(item.status_pagamento || '').toLowerCase();
            const isPago = stPag === 'pago' || stPag === 'approved';
            const badgeClass = item.emitido ? 'emitido' : isPago ? 'pago' : 'pendente';
            const badgeTxt = item.emitido ? '✓ Emitido' : isPago ? 'Pago (Emitir)' : 'Pendente';

            card.innerHTML = `
                <div class="queue-item-top">
                    <span class="queue-item-name">${item.nome}</span>
                    <span class="queue-badge ${badgeClass}">${badgeTxt}</span>
                </div>
                <div class="queue-item-meta">
                    Pedido #${item.pedido_id} • <strong>${item.carga_horaria}</strong> • Cód: ${item.codigo}
                </div>
            `;

            card.addEventListener('click', () => {
                listEl.querySelectorAll('.queue-item').forEach(el => el.classList.remove('active'));
                card.classList.add('active');
                window.preencherCertificadoComDados(item.dados_emitidos || item);
                mostrarMensagemPainel(`Dados de <strong>${item.nome}</strong> (${item.carga_horaria}) carregados no certificado!`);
            });

            listEl.appendChild(card);

            // Seleciona o primeiro item automaticamente ao abrir o painel admin
            if (idx === 0 && !new URLSearchParams(window.location.search).get('id')) {
                card.click();
            }
        });
    };

    // 1. Salva/Emite oficialmente no Supabase e libera na conta exclusiva do aluno e no QR Code
    window.emitirELiberarNoSupabase = async () => {
        if (!window.CourseBackend) return;

        const modulosArr = (document.getElementById('in-modulos')?.value || '')
            .split(/\r?\n/)
            .map(s => s.trim())
            .filter(Boolean);

        const payload = {
            codigo: document.getElementById('in-codigo')?.value || '',
            pedido_id: pedidoAtualSelecionado,
            nome: document.getElementById('in-nome')?.value || '',
            cpf: document.getElementById('in-cpf-aluno')?.value || '',
            telefone: document.getElementById('in-whatsapp-aluno')?.value || '',
            email: document.getElementById('in-email-aluno')?.value || '',
            curso: document.getElementById('in-curso')?.value || 'Informática Básica',
            carga_horaria: document.getElementById('in-carga')?.value || '75 HORAS',
            instrutor: document.getElementById('in-instrutor')?.value || 'Ricardo Matos Campos',
            data_emissao: document.getElementById('in-data')?.value || obterDataManausFormatada(),
            titulo_verso: document.getElementById('in-titulo-verso')?.value || 'Conteúdo Programático',
            modulos: modulosArr,
            observacoes_verso: document.getElementById('in-observacoes-verso')?.value || ''
        };

        try {
            mostrarMensagemPainel(`<i class="fa-solid fa-spinner fa-spin"></i> Registrando certificado no Supabase...`);
            await window.CourseBackend.saveOfficialCertificate(payload);
            mostrarMensagemPainel(`✅ Certificado <strong>${payload.codigo}</strong> emitido, ativado no QR Code e liberado na conta de <strong>${payload.nome}</strong>!`);
            window.carregarFilaCertificados();
        } catch (err) {
            mostrarMensagemPainel(`Erro ao registrar no Supabase: ${err.message}`, true);
        }
    };

    // 2. Baixa o PDF A4 Paisagem Frente e Verso com Qualidade Gráfica (Scale 3)
    window.baixarPDF = async () => {
        const elemento = document.getElementById('area-pdf');
        const nomeAluno = (document.getElementById('in-nome')?.value || 'Aluno').trim().replace(/\s+/g, '_');
        const carga = (document.getElementById('in-carga')?.value || '').trim().replace(/\s+/g, '_');

        // Se estiver no painel Admin, também salva automaticamente no Supabase ao baixar o PDF
        if (!document.body.classList.contains('modo-aluno') && window.CourseBackend) {
            window.emitirELiberarNoSupabase().catch(() => {});
        }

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

    // 3. Envia o link direto do certificado emitido para o WhatsApp do aluno
    window.enviarCertificadoWhatsAppAluno = () => {
        const nome = (document.getElementById('in-nome')?.value || 'Aluno').trim();
        const carga = (document.getElementById('in-carga')?.value || '75 HORAS').trim();
        const codigo = (document.getElementById('in-codigo')?.value || '').trim();
        const telRaw = (document.getElementById('in-whatsapp-aluno')?.value || '').replace(/\D/g, '');

        const baseDir = window.location.href.split('?')[0].replace(/\/[^/]*$/, '/');
        const linkCertAluno = `${baseDir}certificado.html?id=${encodeURIComponent(codigo)}`;
        const linkValidacao = obterUrlValidacao(codigo);

        const msg = [
            `Olá, *${nome}*! Parabéns pela conclusão! 🎓`,
            ``,
            `O seu *Certificado Oficial de Informática Básica (${carga})* da *TagsInfor* já foi emitido e liberado na sua conta!`,
            ``,
            `🔐 *Código de Autenticidade:* ${codigo}`,
            `📄 *Visualizar / Baixar seu Certificado em PDF:*`,
            `${linkCertAluno}`,
            ``,
            `✅ *Link Público de Validação (por Código ou CPF):*`,
            `${linkValidacao}`
        ].join('\n');

        const foneDestino = telRaw.length >= 10 ? (telRaw.startsWith('55') ? telRaw : `55${telRaw}`) : '';
        const wppUrl = foneDestino
            ? `https://wa.me/${foneDestino}?text=${encodeURIComponent(msg)}`
            : `https://wa.me/?text=${encodeURIComponent(msg)}`;

        window.open(wppUrl, '_blank');
    };

    // 4. Abre a página pública de validação do QR Code
    window.abrirPaginaValidacao = () => {
        const codigo = (document.getElementById('in-codigo')?.value || 'TAGS-2026-001').trim();
        window.open(`validar.html?id=${encodeURIComponent(codigo)}`, '_blank');
    };

    // Controle de autenticação e segurança do Administrador via Supabase
    function verificarSegurancaAdmin() {
        const gateEl = document.getElementById('admin-auth-gate');
        const loggedBar = document.getElementById('admin-logged-bar');
        const loggedName = document.getElementById('admin-logged-name');
        const formLogin = document.getElementById('form-admin-login');
        const errBox = document.getElementById('admin-auth-error');

        const adminUser = window.CourseBackend ? window.CourseBackend.getCurrentAdmin() : null;
        if (adminUser) {
            if (gateEl) gateEl.style.display = 'none';
            if (loggedBar) loggedBar.style.display = 'flex';
            if (loggedName) loggedName.textContent = (adminUser.nome || 'Ricardo').split(' ')[0] + ' (Admin)';
            window.carregarFilaCertificados();
            iniciarMonitorInatividadeAdmin();
            return;
        }

        // Bloqueia o painel lateral e exibe o modal de login de Administrador
        if (gateEl) gateEl.style.display = 'flex';

        if (formLogin && !formLogin.dataset.bound) {
            formLogin.dataset.bound = 'true';
            formLogin.addEventListener('submit', async (e) => {
                e.preventDefault();
                if (errBox) errBox.style.display = 'none';
                const btn = document.getElementById('btn-admin-login-submit');
                const origTxt = btn ? btn.innerHTML : '';
                if (btn) {
                    btn.disabled = true;
                    btn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> Verificando no Supabase...`;
                }
                try {
                    const idVal = document.getElementById('admin-login-id')?.value || '';
                    const passVal = document.getElementById('admin-login-pass')?.value || '';
                    const adm = await window.CourseBackend.loginAdmin({ identificador: idVal, senha: passVal });
                    if (gateEl) gateEl.style.display = 'none';
                    if (loggedBar) loggedBar.style.display = 'flex';
                    if (loggedName) loggedName.textContent = (adm.nome || 'Ricardo').split(' ')[0] + ' (Admin)';
                    window.carregarFilaCertificados();
                    iniciarMonitorInatividadeAdmin();
                } catch (err) {
                    if (errBox) {
                        errBox.textContent = err.message || 'Credenciais inválidas ou sem permissão de Administrador.';
                        errBox.style.display = 'block';
                    }
                } finally {
                    if (btn) {
                        btn.disabled = false;
                        btn.innerHTML = origTxt;
                    }
                }
            });
        }
    }

    // Monitor de Inatividade do Admin: desloga após 30 minutos (1800s) sem atividade, avisando 2 min antes
    function iniciarMonitorInatividadeAdmin() {
        if (!window.CourseBackend || !window.CourseBackend.startInactivityMonitor) return;
        window.CourseBackend.startInactivityMonitor({
            role: 'admin',
            isSessionActiveFn: () => Boolean(window.CourseBackend.getCurrentAdmin()),
            onLogoutFn: () => {
                window.CourseBackend.logoutAdmin();
                const errBox = document.getElementById('admin-auth-error');
                if (errBox) {
                    errBox.textContent = 'Sessão administrativa encerrada automaticamente após 30 minutos de inatividade.';
                    errBox.style.display = 'block';
                }
                verificarSegurancaAdmin();
            }
        });
    }

    window.sairPainelAdmin = () => {
        if (window.CourseBackend) window.CourseBackend.logoutAdmin();
        verificarSegurancaAdmin();
    };

    // Verifica parâmetros da URL (Modo Aluno / Visualizador Público ou Painel Admin Protegido)
    async function initFromUrlParams() {
        const params = new URLSearchParams(window.location.search);
        const pathLower = window.location.pathname.toLowerCase();
        const isPublicCertPage = pathLower.endsWith('/certificado.html') || pathLower.endsWith('/certificado');
        const modo = params.get('modo');
        const codigoId = params.get('id') || params.get('codigo');

        if (modo === 'aluno' || isPublicCertPage) {
            document.body.classList.add('modo-aluno');
        }

        // Se recebeu código do certificado na URL, busca no Supabase
        if (codigoId && window.CourseBackend) {
            const certDb = await window.CourseBackend.getOfficialCertificateByCode(codigoId);
            if (certDb) {
                window.preencherCertificadoComDados(certDb);
                const infoTopo = document.getElementById('aluno-topo-info');
                if (infoTopo) {
                    infoTopo.textContent = `Aluno(a): ${certDb.nome} • Carga Horária: ${certDb.carga_horaria} • Código: ${certDb.codigo}`;
                }
                if (modo !== 'aluno' && !isPublicCertPage) {
                    verificarSegurancaAdmin();
                }
                return;
            }
        }

        // Fallback: se o aluno abriu a partir da conta dele passando dados na URL
        if (params.get('nome')) {
            const cargaParam = (params.get('carga') || '75 HORAS').toUpperCase();
            const dadosUrl = {
                codigo: codigoId || params.get('codigo') || 'TAGS-2026',
                nome: params.get('nome'),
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

        if (modo !== 'aluno' && !isPublicCertPage) {
            verificarSegurancaAdmin();
        }
    }

    initFromUrlParams();
});
