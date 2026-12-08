/**
 * Motor do Validador Público de Certificados (validar.html) — TagsInfor
 * Suporta consulta por Código Único (QR Code) ou CPF do aluno via Supabase.
 */
(() => {
    const esc = (val) =>
        window.CourseBackend && window.CourseBackend.escapeHtml
            ? window.CourseBackend.escapeHtml(val)
            : String(val == null ? '' : val);

    function maskCpfPrivacy(cpf) {
        const digits = String(cpf || '').replace(/\D/g, '');
        if (digits.length !== 11) return 'Confirmado no Sistema';
        return `***.${digits.slice(3, 6)}.${digits.slice(6, 9)}-**`;
    }

    function formatCpfTyping(raw) {
        if (window.CourseBackend && window.CourseBackend.formatCpfTyping) {
            return window.CourseBackend.formatCpfTyping(raw);
        }
        return String(raw || '');
    }

    document.addEventListener('DOMContentLoaded', () => {
        const resultBox = document.getElementById('validation-result');
        const inputConsulta = document.getElementById('input-consulta');
        const tabCode = document.getElementById('tab-mode-code');
        const tabCpf = document.getElementById('tab-mode-cpf');
        const formValidar = document.getElementById('form-validar');
        if (!resultBox || !inputConsulta) return;

        let currentMode = 'auto';

        window.setSearchMode = (mode) => {
            currentMode = mode;
            if (mode === 'cpf') {
                tabCpf.classList.add('active');
                tabCode.classList.remove('active');
                inputConsulta.placeholder = 'Digite os 11 números do CPF do aluno (Ex: 993.794.142-34)';
            } else {
                tabCode.classList.add('active');
                tabCpf.classList.remove('active');
                inputConsulta.placeholder = 'Digite o Código Único do Certificado (Ex: TAGS-20H-14)';
            }
            inputConsulta.focus();
        };

        inputConsulta.addEventListener('input', (e) => {
            const raw = e.target.value;
            const onlyDigits = raw.replace(/\D/g, '');
            const hasLetters = /[a-zA-Z]/.test(raw);
            if (!hasLetters && onlyDigits.length >= 4 && (currentMode === 'cpf' || onlyDigits.length === 11)) {
                e.target.value = formatCpfTyping(onlyDigits);
            }
        });

        function renderCertificateCard(cert, showSingleLink = false) {
            const codigo = String(cert.codigo || 'TAGS-OK').trim();
            const carga = String(cert.carga_horaria || '75 HORAS').trim();
            const qs = `id=${encodeURIComponent(codigo)}&nome=${encodeURIComponent(cert.nome || '')}&cpf=${encodeURIComponent(cert.cpf || '')}&carga=${encodeURIComponent(carga)}&data=${encodeURIComponent(cert.data_emissao || '')}`;
            const linkVisualizar = window.CourseBackend && window.CourseBackend.pageUrl
                ? window.CourseBackend.pageUrl('certificado', qs)
                : `/certificado?${qs}`;

            return `
                <div class="result-valid">
                    <div class="valid-top">
                        <div class="valid-badge">
                            <i class="fa-solid fa-circle-check"></i> CERTIFICADO VÁLIDO E AUTÊNTICO
                        </div>
                        <span class="workload-pill"><i class="fa-solid fa-clock"></i> ${esc(carga)}</span>
                    </div>
                    <div class="info-row">
                        <span>Código Único de Autenticidade:</span>
                        <strong style="color: #c5a059;">${esc(codigo)}</strong>
                    </div>
                    <div class="info-row">
                        <span>Titular / Aluno(a):</span>
                        <strong>${esc(cert.nome || '-')}</strong>
                    </div>
                    <div class="info-row">
                        <span>CPF do Titular:</span>
                        <strong>${esc(maskCpfPrivacy(cert.cpf))}</strong>
                    </div>
                    <div class="info-row">
                        <span>Curso Concluído:</span>
                        <strong>${esc(cert.curso || 'Informática Básica')}</strong>
                    </div>
                    <div class="info-row">
                        <span>Carga Horária Certificada:</span>
                        <strong style="color: #34d399;">${esc(cert.carga_horaria || '-')}</strong>
                    </div>
                    <div class="info-row">
                        <span>Instrutor Responsável:</span>
                        <strong>${esc(cert.instrutor || 'Ricardo Matos Campos')}</strong>
                    </div>
                    <div class="info-row" style="border-bottom: none;">
                        <span>Data de Emissão (Manaus):</span>
                        <strong>${esc(cert.data_emissao || '-')}</strong>
                    </div>

                    <div class="card-actions">
                        <a href="${linkVisualizar}" target="_blank" rel="noopener noreferrer" class="btn-view-cert">
                            <i class="fa-solid fa-file-pdf"></i> Abrir / Baixar Certificado Oficial (PDF)
                        </a>
                        ${showSingleLink ? `
                            <button type="button" class="btn-single-code" data-code="${esc(codigo)}">
                                <i class="fa-solid fa-qrcode"></i> Ver Só Este Código
                            </button>
                        ` : ''}
                    </div>
                </div>
            `;
        }

        resultBox.addEventListener('click', (e) => {
            const btn = e.target.closest('.btn-single-code');
            if (btn && btn.dataset.code) {
                window.executarConsulta(btn.dataset.code);
            }
        });

        window.executarConsulta = async (termoRaw) => {
            const termo = String(termoRaw || '').trim();
            if (!termo) return;
            inputConsulta.value = termo;

            const digitsOnly = termo.replace(/\D/g, '');
            const hasLetters = /[a-zA-Z]/.test(termo);
            const isCpfSearch = !hasLetters && digitsOnly.length === 11;

            resultBox.innerHTML = `<div style="text-align:center; padding: 24px; color: #94a3b8;"><i class="fa-solid fa-spinner fa-spin"></i> Consultando registros oficiais no Supabase...</div>`;

            // 1. Consulta por CPF (lista todos os certificados emitidos do aluno)
            if (isCpfSearch) {
                tabCpf.classList.add('active');
                tabCode.classList.remove('active');
                inputConsulta.value = formatCpfTyping(digitsOnly);

                const certs = await window.CourseBackend.getOfficialCertificatesByCpf(digitsOnly);
                if (!certs || certs.length === 0) {
                    resultBox.innerHTML = `
                        <div class="result-invalid">
                            <i class="fa-solid fa-circle-xmark" style="font-size: 28px; margin-bottom: 8px; display: block;"></i>
                            <strong>Nenhum certificado emitido foi encontrado para o CPF informado (${esc(maskCpfPrivacy(digitsOnly))})</strong>
                            <p style="margin-top: 6px; font-size: 13px;">Verifique se o CPF foi digitado corretamente ou consulte pelo Código Único impresso abaixo do QR Code do certificado.</p>
                        </div>
                    `;
                    return;
                }

                const titularNome = certs[0].nome || 'Aluno TagsInfor';
                resultBox.innerHTML = `
                    <div class="cpf-summary-banner">
                        <div>
                            <h3><i class="fa-solid fa-user-graduate"></i> ${esc(titularNome)}</h3>
                            <p>CPF Validado: <strong>${esc(maskCpfPrivacy(digitsOnly))}</strong> • <strong>${certs.length} certificado(s) oficial(is)</strong> encontrado(s)</p>
                        </div>
                        <span class="workload-pill">${certs.length} Emitido(s)</span>
                    </div>
                    <div class="certs-list">
                        ${certs.map(c => renderCertificateCard(c, certs.length > 1)).join('')}
                    </div>
                `;
                return;
            }

            // 2. Consulta por Código Único
            tabCode.classList.add('active');
            tabCpf.classList.remove('active');
            const codigoUpper = termo.toUpperCase();
            inputConsulta.value = codigoUpper;

            const cert = await window.CourseBackend.getOfficialCertificateByCode(codigoUpper);
            if (!cert) {
                resultBox.innerHTML = `
                    <div class="result-invalid">
                        <i class="fa-solid fa-circle-xmark" style="font-size: 28px; margin-bottom: 8px; display: block;"></i>
                        <strong>Certificado não localizado com o código "${esc(codigoUpper)}"</strong>
                        <p style="margin-top: 6px; font-size: 13px;">Verifique se digitou o código exatamente como consta abaixo do QR Code no verso do certificado ou consulte pelos 11 dígitos do CPF do aluno.</p>
                    </div>
                `;
                return;
            }

            resultBox.innerHTML = renderCertificateCard(cert, false);
        };

        if (formValidar) {
            formValidar.addEventListener('submit', (e) => {
                e.preventDefault();
                window.executarConsulta(inputConsulta.value);
            });
        }

        const params = new URLSearchParams(window.location.search);
        const queryTerm = params.get('cpf') || params.get('id') || params.get('codigo');
        if (queryTerm) {
            window.executarConsulta(queryTerm);
        }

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
})();
