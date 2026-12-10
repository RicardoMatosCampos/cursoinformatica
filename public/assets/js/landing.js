/**
 * Motor do Portal Inicial (index.html) — TagsInfor
 * Responsável por autenticação unificada (Loja/Curso), carregamento dinâmico
 * de avisos/depoimentos/FAQ do Supabase, formulários e monitor de inatividade.
 */
(() => {
    const escapeHTML = (str) =>
        window.CourseBackend && window.CourseBackend.escapeHtml
            ? window.CourseBackend.escapeHtml(str)
            : String(str == null ? '' : str);

    const openModal = (id) => {
        const el = document.getElementById(id);
        if (!el) return;
        el.classList.add('active');
        document.body.style.overflow = 'hidden';
    };

    const closeModal = (id) => {
        const el = document.getElementById(id);
        if (!el) return;
        el.classList.remove('active');
        document.body.style.overflow = 'auto';
    };

    const switchAuthTab = (tab) => {
        const btnLogin = document.getElementById('tab-btn-login');
        const btnRegister = document.getElementById('tab-btn-register');
        const formLogin = document.getElementById('form-auth-login');
        const formRegister = document.getElementById('form-auth-register');
        if (!btnLogin || !btnRegister || !formLogin || !formRegister) return;

        if (tab === 'login') {
            btnLogin.classList.add('active');
            btnRegister.classList.remove('active');
            formLogin.style.display = 'block';
            formRegister.style.display = 'none';
        } else {
            btnRegister.classList.add('active');
            btnLogin.classList.remove('active');
            formRegister.style.display = 'block';
            formLogin.style.display = 'none';
        }
    };

    const openAuthModal = (defaultTab = 'login') => {
        switchAuthTab(defaultTab);
        openModal('modal-cadastro');
    };

    const acessarCurso = () => {
        const student = window.CourseBackend && window.CourseBackend.getCurrentStudent();
        if (student && student.nome) {
            window.location.href = window.CourseBackend.pageUrl('aulas');
        } else {
            openAuthModal('register');
        }
    };

    const showToast = (message, isError = false) => {
        const toast = document.getElementById('toast');
        const toastMsg = document.getElementById('toast-message');
        if (!toast || !toastMsg) return;
        const icon = toast.querySelector('i');

        toastMsg.innerText = message;
        if (isError) {
            toast.style.borderLeftColor = '#ef4444';
            if (icon) {
                icon.className = 'fa-solid fa-circle-xmark';
                icon.style.color = '#ef4444';
            }
        } else {
            toast.style.borderLeftColor = '#10b981';
            if (icon) {
                icon.className = 'fa-solid fa-circle-check';
                icon.style.color = '#10b981';
            }
        }

        toast.classList.add('show');
        setTimeout(() => {
            toast.classList.remove('show');
        }, 4000);
    };

    const renderNavAuth = () => {
        const navArea = document.getElementById('nav-auth-area');
        if (!navArea || !window.CourseBackend) return;
        const student = window.CourseBackend.getCurrentStudent();
        if (student && student.nome) {
            const firstName = student.nome.split(' ')[0];
            navArea.innerHTML = `
                <span class="user-logged-pill"><i class="fa-solid fa-circle-user"></i> Olá, ${escapeHTML(firstName)}</span>
                <a href="/aulas" class="btn-nav-auth primary"><i class="fa-solid fa-play"></i> Minhas Aulas</a>
                <a href="/validar" class="btn-nav-auth" title="Validar Certificado"><i class="fa-solid fa-qrcode"></i> Validar Certificado</a>
                <button type="button" onclick="handleLogoutLanding()" class="btn-nav-auth"><i class="fa-solid fa-right-from-bracket"></i> Sair</button>
            `;
        } else {
            navArea.innerHTML = `
                <a href="/validar" class="btn-nav-auth" title="Validar Certificado por CPF ou Código"><i class="fa-solid fa-qrcode"></i> Validar Certificado</a>
                <button type="button" onclick="openAuthModal('login')" class="btn-nav-auth">
                    <i class="fa-solid fa-right-to-bracket"></i> Entrar / Minha Conta
                </button>
            `;
        }
    };

    const handleLogoutLanding = () => {
        if (window.CourseBackend) window.CourseBackend.logoutStudent();
        renderNavAuth();
        showToast('Você saiu da sua conta.');
    };

    const loadDynamicData = async () => {
        if (!window.CourseBackend) return;
        try {
            const data = await window.CourseBackend.loadLandingData();

            if (data.avisos && data.avisos.length > 0) {
                const aviso = data.avisos[0];
                const avisoBanner = document.getElementById('aviso-banner');
                const avisoTexto = document.getElementById('aviso-texto');
                const avisoLink = document.getElementById('aviso-link');
                if (avisoTexto) avisoTexto.innerText = aviso.texto;
                if (avisoLink) {
                    if (aviso.link) {
                        avisoLink.href = aviso.link;
                        avisoLink.style.display = 'inline-block';
                    } else {
                        avisoLink.style.display = 'none';
                    }
                }
                if (avisoBanner) avisoBanner.style.display = 'flex';
            }

            const depContainer = document.getElementById('testimonials-list');
            if (depContainer && data.depoimentos && data.depoimentos.length > 0) {
                depContainer.innerHTML = '';
                data.depoimentos.forEach(item => {
                    const card = document.createElement('div');
                    card.className = 'testimonial-card';
                    card.innerHTML = `
                        <div class="stars">
                            <i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i>
                        </div>
                        <p class="testimonial-text">"${escapeHTML(item.depoimento)}"</p>
                        <div class="student-info">
                            <div class="student-avatar"><i class="fa-solid fa-user"></i></div>
                            <div>
                                <strong>${escapeHTML(item.nome)}</strong>
                                <span>Aluno TagsInfor</span>
                            </div>
                        </div>
                    `;
                    depContainer.appendChild(card);
                });
            }

            const faqContainer = document.getElementById('faq-list');
            if (faqContainer && data.faq && data.faq.length > 0) {
                faqContainer.innerHTML = '';
                data.faq.forEach(item => {
                    const faqItem = document.createElement('div');
                    faqItem.className = 'faq-item';
                    faqItem.innerHTML = `
                        <h3 class="faq-question"><i class="fa-solid fa-circle-question"></i> ${escapeHTML(item.pergunta)}</h3>
                        <p class="faq-answer">${escapeHTML(item.resposta)}</p>
                    `;
                    faqContainer.appendChild(faqItem);
                });
            }
        } catch (error) {
            console.error('Erro ao carregar dados:', error);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const form = e.target;
        const formData = new FormData(form);

        // Valida e-mail quando preenchido nos formulários de lead, depoimento e FAQ
        const rawEmail = String(formData.get('email') || '').trim();
        if (rawEmail && window.CourseBackend && window.CourseBackend.validateEmail) {
            const check = window.CourseBackend.validateEmail(rawEmail);
            if (!check.valid) {
                showToast(check.error, true);
                return;
            }
        }

        const submitBtn = form.querySelector('button[type="submit"]');
        const originalBtnText = submitBtn ? submitBtn.innerText : '';

        if (submitBtn) {
            submitBtn.innerText = 'Enviando...';
            submitBtn.disabled = true;
        }

        window.CourseBackend.submitForm(formData)
            .then(() => {
                const tipoInput = form.querySelector('input[name="tipo"]');
                const tipo = tipoInput ? tipoInput.value : '';
                if (tipo === 'depoimento') {
                    showToast('Depoimento enviado para análise!');
                } else if (tipo === 'faq') {
                    showToast('Dúvida enviada! Em breve responderemos.');
                } else if (tipo === 'lead') {
                    showToast('E-mail salvo! Avisaremos assim que novas aulas entrarem no ar.');
                    closeModal('modal-lead');
                } else {
                    showToast('Mensagem enviada com sucesso!');
                }

                form.reset();
                if (submitBtn) submitBtn.innerText = 'Enviado com sucesso';

                if (tipo === 'depoimento' || tipo === 'faq') {
                    setTimeout(() => {
                        loadDynamicData();
                    }, 3000);
                }
            })
            .catch(() => {
                showToast('Ops! Houve um erro ao enviar.', true);
                if (submitBtn) {
                    submitBtn.innerText = originalBtnText;
                    submitBtn.disabled = false;
                }
            });
    };

    // Expõe ações chamadas por atributos onclick do HTML
    window.openModal = openModal;
    window.closeModal = closeModal;
    window.switchAuthTab = switchAuthTab;
    window.openAuthModal = openAuthModal;
    window.acessarCurso = acessarCurso;
    window.handleLogoutLanding = handleLogoutLanding;

    document.addEventListener('DOMContentLoaded', () => {
        document.querySelectorAll('.custom-form').forEach(form => {
            form.addEventListener('submit', handleSubmit);
        });

        const setHint = (hintEl, type, text, suggestion = '', inputEl = null) => {
            if (!hintEl) return;
            hintEl.className = `field-hint${type ? ' ' + type : ''}`;
            if (!text) {
                hintEl.textContent = '';
                return;
            }
            hintEl.textContent = text;
            if (suggestion && inputEl) {
                const fixBtn = document.createElement('button');
                fixBtn.type = 'button';
                fixBtn.className = 'btn-fix-typo';
                fixBtn.textContent = 'Corrigir';
                fixBtn.addEventListener('click', () => {
                    inputEl.value = suggestion;
                    inputEl.dispatchEvent(new Event('blur'));
                });
                hintEl.appendChild(fixBtn);
            }
        };

        const regNomeInput = document.getElementById('reg-nome-input');
        const regNomeHint = document.getElementById('reg-nome-hint');
        if (regNomeInput && window.CourseBackend) {
            regNomeInput.addEventListener('blur', () => {
                const val = regNomeInput.value.trim();
                if (!val) return setHint(regNomeHint, '', '');
                if (window.CourseBackend.isValidFullName(val)) {
                    setHint(regNomeHint, 'ok', '✓ Nome completo válido');
                } else {
                    setHint(regNomeHint, 'err', 'Digite nome e sobrenome (sem números).');
                }
            });
        }

        const regCpfInput = document.getElementById('reg-cpf-input');
        const regCpfHint = document.getElementById('reg-cpf-hint');
        if (regCpfInput && window.CourseBackend) {
            regCpfInput.addEventListener('input', (e) => {
                e.target.value = window.CourseBackend.formatCpfTyping(e.target.value);
                const digits = e.target.value.replace(/\D/g, '');
                if (digits.length === 11) {
                    if (window.CourseBackend.isValidCpf(digits)) {
                        setHint(regCpfHint, 'ok', '✓ CPF válido');
                    } else {
                        setHint(regCpfHint, 'err', 'CPF inválido. Confira os números.');
                    }
                } else {
                    setHint(regCpfHint, '', '');
                }
            });
            regCpfInput.addEventListener('blur', () => {
                const digits = regCpfInput.value.replace(/\D/g, '');
                if (digits.length > 0 && digits.length < 11) {
                    setHint(regCpfHint, 'err', 'CPF incompleto (11 números).');
                }
            });
        }

        const regTelInput = document.getElementById('reg-tel-input');
        const regTelHint = document.getElementById('reg-tel-hint');
        if (regTelInput && window.CourseBackend) {
            regTelInput.addEventListener('input', (e) => {
                e.target.value = window.CourseBackend.formatBrazilPhoneTyping(e.target.value);
                const digits = e.target.value.replace(/\D/g, '');
                if (digits.length >= 10) {
                    if (window.CourseBackend.isValidBrazilPhone(digits)) {
                        setHint(regTelHint, 'ok', '✓ WhatsApp válido');
                    } else {
                        setHint(regTelHint, 'err', 'DDD ou número de WhatsApp inválido.');
                    }
                } else {
                    setHint(regTelHint, '', '');
                }
            });
            regTelInput.addEventListener('blur', () => {
                const digits = regTelInput.value.replace(/\D/g, '');
                if (digits.length > 0 && !window.CourseBackend.isValidBrazilPhone(digits)) {
                    setHint(regTelHint, 'err', 'Informe DDD + número válido.');
                }
            });
        }

        const regEmailInput = document.getElementById('reg-email-input');
        const regEmailHint = document.getElementById('reg-email-hint');
        if (regEmailInput && window.CourseBackend) {
            const checkEmailField = () => {
                const val = regEmailInput.value.trim();
                if (!val) return setHint(regEmailHint, '', '');
                const res = window.CourseBackend.validateEmail(val);
                if (res.valid) {
                    setHint(regEmailHint, 'ok', '✓ E-mail válido');
                } else {
                    setHint(regEmailHint, 'err', res.error, res.suggestion, regEmailInput);
                }
            };
            regEmailInput.addEventListener('blur', checkEmailField);
            regEmailInput.addEventListener('input', () => {
                if (regEmailHint && regEmailHint.classList.contains('err')) checkEmailField();
            });
        }

        const formAuthLogin = document.getElementById('form-auth-login');
        if (formAuthLogin) {
            formAuthLogin.addEventListener('submit', async (e) => {
                e.preventDefault();
                const btn = formAuthLogin.querySelector('button[type="submit"]');
                const orig = btn.innerHTML;
                const fd = new FormData(formAuthLogin);
                btn.disabled = true;
                btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Autenticando...';
                try {
                    const aluno = await window.CourseBackend.loginStudent({
                        identificador: fd.get('identificador'),
                        senha: fd.get('senha')
                    });
                    showToast(`Bem-vindo(a) de volta, ${aluno.nome.split(' ')[0]}!`);
                    closeModal('modal-cadastro');
                    renderNavAuth();
                    setTimeout(() => { window.location.href = window.CourseBackend.pageUrl('aulas'); }, 1000);
                } catch (err) {
                    showToast(err.message || 'Erro ao fazer login.', true);
                } finally {
                    btn.disabled = false;
                    btn.innerHTML = orig;
                }
            });
        }

        const formAuthRegister = document.getElementById('form-auth-register');
        if (formAuthRegister) {
            formAuthRegister.addEventListener('submit', async (e) => {
                e.preventDefault();
                const btn = formAuthRegister.querySelector('button[type="submit"]');
                const orig = btn.innerHTML;
                const fd = new FormData(formAuthRegister);
                btn.disabled = true;
                btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Criando sua conta...';
                try {
                    await window.CourseBackend.registerStudent({
                        nome: fd.get('nome'),
                        cpf: fd.get('cpf'),
                        telefone: fd.get('telefone'),
                        email: fd.get('email'),
                        senha: fd.get('senha')
                    });
                    showToast('Conta criada com sucesso! Redirecionando...');
                    closeModal('modal-cadastro');
                    renderNavAuth();
                    setTimeout(() => { window.location.href = window.CourseBackend.pageUrl('aulas'); }, 1200);
                } catch (err) {
                    showToast(err.message || 'Erro ao criar conta.', true);
                } finally {
                    btn.disabled = false;
                    btn.innerHTML = orig;
                }
            });
        }

        renderNavAuth();
        loadDynamicData();

        const params = new URLSearchParams(window.location.search);
        if (params.get('login') === '1') {
            openAuthModal('login');
            if (params.get('motivo') === 'inatividade') {
                showToast('Sua sessão foi encerrada por 1 hora de inatividade. Faça login novamente.', true);
            }
        }

        if (window.CourseBackend && window.CourseBackend.startInactivityMonitor) {
            window.CourseBackend.startInactivityMonitor({
                role: 'student',
                isSessionActiveFn: () => Boolean(window.CourseBackend.getCurrentStudent()),
                onLogoutFn: () => {
                    window.CourseBackend.logoutStudent();
                    renderNavAuth();
                    showToast('Sessão encerrada automaticamente por 1 hora de inatividade.', true);
                }
            });
        }
    });
})();
