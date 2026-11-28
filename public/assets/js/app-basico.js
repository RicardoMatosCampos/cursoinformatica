document.addEventListener('DOMContentLoaded', () => {
    const sidebarList = document.getElementById('modules-sidebar-list');
    const breadcrumb = document.querySelector('.breadcrumb');
    const lessonTitle = document.getElementById('lesson-title-display');
    const lessonTextContent = document.getElementById('lesson-text-content');
    const contentWrapper = document.querySelector('.content-wrapper');

    if (typeof basicCourseData === 'undefined') {
        console.error("Course data not found.");
        return;
    }

    // Verifica sessão autenticada do aluno (unificada com a Loja TagsInfor)
    const currentStudent = window.CourseBackend ? window.CourseBackend.getCurrentStudent() : null;
    if (!currentStudent && localStorage.getItem('aluno_cadastrado') !== 'true') {
        window.location.href = 'index.html?login=1';
        return;
    }

    const topbarName = document.getElementById('student-topbar-name');
    if (topbarName && currentStudent && currentStudent.nome) {
        topbarName.innerHTML = `<i class="fa-solid fa-circle-user"></i> ${currentStudent.nome.split(' ')[0]}`;
    }

    const btnLogout = document.getElementById('btn-logout-student');
    if (btnLogout) {
        btnLogout.addEventListener('click', () => {
            if (window.CourseBackend) window.CourseBackend.logoutStudent();
            window.location.href = 'index.html';
        });
    }

    const SCRIPT_URL = (window.APP_CONFIG && window.APP_CONFIG.SCRIPT_URL) ||
        "https://script.google.com/macros/s/AKfycbwICJpxYs6JVOO5Htck3L4zEylMj01CyDnzOQxvBZP6UJXSi4CHU74sG9TjauAfqdzt/exec";
    const WHATSAPP_NUMBER = (window.APP_CONFIG && window.APP_CONFIG.WHATSAPP_NUMBER) || "5592994901349";

    const STORAGE_COMPLETED_KEY = 'tagsinfor_completed_lessons';
    const STORAGE_LAST_LESSON_KEY = 'tagsinfor_last_lesson_id';

    // Lista linear de todas as aulas para navegação e cálculo de progresso
    const allLessons = [];
    basicCourseData.modules.forEach((mod) => {
        (mod.lessons || []).forEach((lesson) => {
            allLessons.push({ mod, lesson });
        });
    });

    function getCompletedLessons() {
        try {
            const raw = localStorage.getItem(STORAGE_COMPLETED_KEY);
            const parsed = raw ? JSON.parse(raw) : [];
            return Array.isArray(parsed) ? parsed : [];
        } catch (e) {
            return [];
        }
    }

    function saveCompletedLessons(list) {
        try {
            localStorage.setItem(STORAGE_COMPLETED_KEY, JSON.stringify(list));
        } catch (e) {
            console.warn("Não foi possível salvar o progresso no localStorage:", e);
        }
    }

    function toggleLessonCompleted(lessonId, forceState) {
        const completed = getCompletedLessons();
        const exists = completed.includes(lessonId);
        const nextState = typeof forceState === 'boolean' ? forceState : !exists;

        if (nextState && !exists) {
            completed.push(lessonId);
        } else if (!nextState && exists) {
            const idx = completed.indexOf(lessonId);
            if (idx !== -1) completed.splice(idx, 1);
        }

        saveCompletedLessons(completed);
        updateProgressUI();
        updateSidebarCompletionIcons();
        return nextState;
    }

    function updateProgressUI() {
        const progressBar = document.getElementById('course-progress-bar');
        const progressPercent = document.getElementById('course-progress-percent');
        const progressText = document.getElementById('course-progress-text');

        // Conta todas as aulas (exceto a página de solicitação de certificado 6-1)
        const trackableLessons = allLessons.filter(item => item.lesson.id !== '6-1');
        const total = trackableLessons.length;
        const completed = getCompletedLessons().filter(id => id !== '6-1');
        const doneCount = Math.min(completed.length, total);
        const percent = total > 0 ? Math.round((doneCount / total) * 100) : 0;

        if (progressBar) progressBar.style.width = `${percent}%`;
        if (progressPercent) progressPercent.textContent = `${percent}%`;
        if (progressText) progressText.textContent = `${doneCount} de ${total} aulas concluídas`;
    }

    function updateSidebarCompletionIcons() {
        const completed = getCompletedLessons();
        document.querySelectorAll('.lesson-item[data-lesson-id]').forEach(elem => {
            const id = elem.getAttribute('data-lesson-id');
            const icon = elem.querySelector('i');
            if (completed.includes(id)) {
                elem.classList.add('completed');
                if (icon) icon.className = 'fa-solid fa-circle-check';
            } else {
                elem.classList.remove('completed');
                if (icon) icon.className = 'fa-regular fa-circle-play';
            }
        });
    }

    function expandModuleInSidebar(mod) {
        const modIndex = basicCourseData.modules.indexOf(mod);
        const allModuleItems = sidebarList.querySelectorAll('.module-item');
        allModuleItems.forEach((moduleDiv, idx) => {
            const list = moduleDiv.querySelector('.lessons-list');
            const icon = moduleDiv.querySelector('.module-header i');
            if (idx === modIndex) {
                moduleDiv.classList.add('expanded');
                if (list) list.style.display = 'block';
                if (icon) {
                    icon.classList.remove('fa-chevron-down');
                    icon.classList.add('fa-chevron-up');
                }
            } else {
                moduleDiv.classList.remove('expanded');
                if (list) list.style.display = 'none';
                if (icon) {
                    icon.classList.remove('fa-chevron-up');
                    icon.classList.add('fa-chevron-down');
                }
            }
        });
    }

    function renderSidebar() {
        sidebarList.innerHTML = '';
        const completed = getCompletedLessons();

        basicCourseData.modules.forEach((mod, index) => {
            const moduleDiv = document.createElement('div');
            moduleDiv.className = `module-item ${index === 0 ? 'expanded' : ''}`;

            const moduleHeader = document.createElement('div');
            moduleHeader.className = 'module-header';
            moduleHeader.innerHTML = `
                <span>${mod.title}</span>
                <i class="fa-solid fa-chevron-${index === 0 ? 'up' : 'down'}"></i>
            `;

            const lessonsList = document.createElement('div');
            lessonsList.className = 'lessons-list';
            lessonsList.style.display = index === 0 ? 'block' : 'none';

            moduleHeader.addEventListener('click', () => {
                const isExpanded = lessonsList.style.display === 'block';
                document.querySelectorAll('.lessons-list').forEach(list => list.style.display = 'none');
                document.querySelectorAll('.module-header i').forEach(icon => {
                    icon.classList.remove('fa-chevron-up');
                    icon.classList.add('fa-chevron-down');
                });

                if (!isExpanded) {
                    lessonsList.style.display = 'block';
                    moduleHeader.querySelector('i').classList.replace('fa-chevron-down', 'fa-chevron-up');
                }
            });

            mod.lessons.forEach(lesson => {
                const isCompleted = completed.includes(lesson.id);
                const lessonDiv = document.createElement('div');
                lessonDiv.className = `lesson-item ${isCompleted ? 'completed' : ''}`;
                lessonDiv.setAttribute('data-lesson-id', lesson.id);
                lessonDiv.innerHTML = `
                    <i class="${isCompleted ? 'fa-solid fa-circle-check' : 'fa-regular fa-circle-play'}"></i>
                    <span>${lesson.title}</span>
                `;

                lessonDiv.addEventListener('click', () => {
                    loadLesson(mod, lesson);
                });

                lessonsList.appendChild(lessonDiv);
            });

            moduleDiv.appendChild(moduleHeader);
            moduleDiv.appendChild(lessonsList);
            sidebarList.appendChild(moduleDiv);
        });

        updateProgressUI();
    }

    function loadLesson(mod, lesson) {
        try {
            localStorage.setItem(STORAGE_LAST_LESSON_KEY, lesson.id);
        } catch (e) {}

        // Destaca aula ativa e expande o módulo correspondente
        expandModuleInSidebar(mod);
        document.querySelectorAll('.lesson-item').forEach(item => {
            item.classList.toggle('active', item.getAttribute('data-lesson-id') === lesson.id);
        });

        breadcrumb.textContent = `Informática Básica / ${mod.title.split('–')[0].trim()} / ${lesson.title.split(':')[0]}`;
        lessonTitle.textContent = lesson.title;

        // Vídeo da aula
        const videoContainer = document.getElementById('video-container');
        const videoWrapper = document.querySelector('.video-wrapper');
        if (lesson.videoUrl) {
            videoContainer.style.display = 'block';
            videoWrapper.innerHTML = `<iframe src="${lesson.videoUrl}" title="${lesson.title}" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`;
        } else {
            videoContainer.style.display = 'none';
            videoWrapper.innerHTML = '';
        }

        let contentHtml = '';

        // Botão para material complementar (attachmentUrl), quando existir
        if (lesson.attachmentUrl) {
            contentHtml += `
                <div class="lesson-attachment-bar">
                    <div class="lesson-attachment-info">
                        <i class="fa-solid fa-folder-open"></i>
                        <div>
                            <strong>Material Complementar da Aula</strong>
                            <div style="font-size: 12px; color: var(--text-secondary);">Arquivos de apoio e apostila para download</div>
                        </div>
                    </div>
                    <a href="${lesson.attachmentUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
                        <i class="fa-solid fa-download"></i> Acessar Material
                    </a>
                </div>
            `;
        }

        contentHtml += lesson.content || '';

        // Quiz / Atividade de Fixação
        if (lesson.quiz && lesson.quiz.length > 0) {
            contentHtml += `<div class="quiz-container">`;
            contentHtml += `<div class="quiz-header"><h3><i class="fa-solid fa-clipboard-question"></i> Atividade de Fixação</h3></div>`;

            lesson.quiz.forEach((q, qIndex) => {
                contentHtml += `<div class="quiz-question">
                    <p>${qIndex + 1}. ${q.question}</p>
                    <div class="quiz-options" id="quiz-${qIndex}">`;

                q.options.forEach((opt, optIndex) => {
                    contentHtml += `
                        <label class="quiz-option">
                            <input type="radio" name="q${qIndex}" value="${optIndex}" style="margin-right: 10px;">
                            ${opt}
                        </label>
                    `;
                });

                contentHtml += `</div>
                    <button class="btn btn-primary btn-sm mt-10 check-answer-btn" data-qindex="${qIndex}" style="margin-top: 16px;">Verificar Resposta</button>
                    <div class="quiz-feedback" id="feedback-${qIndex}"></div>
                </div>`;
            });
            contentHtml += `</div>`;
        }

        // Barra de navegação entre aulas (Anterior / Concluir / Próxima)
        const currentIndex = allLessons.findIndex(item => item.lesson.id === lesson.id);
        const prevItem = currentIndex > 0 ? allLessons[currentIndex - 1] : null;
        const nextItem = currentIndex >= 0 && currentIndex < allLessons.length - 1 ? allLessons[currentIndex + 1] : null;
        const isCompleted = getCompletedLessons().includes(lesson.id);

        contentHtml += `
            <div class="lesson-nav-footer">
                <button type="button" class="btn btn-secondary" id="btn-prev-lesson" ${!prevItem ? 'disabled' : ''}>
                    <i class="fa-solid fa-arrow-left"></i> Aula Anterior
                </button>
                <div class="d-flex gap-10" style="flex-wrap: wrap;">
                    ${lesson.id !== '6-1' ? `
                        <button type="button" class="btn ${isCompleted ? 'btn-success' : 'btn-secondary'}" id="btn-toggle-complete">
                            <i class="fa-solid ${isCompleted ? 'fa-circle-check' : 'fa-check'}"></i>
                            <span>${isCompleted ? 'Aula Concluída' : 'Marcar como Concluída'}</span>
                        </button>
                    ` : ''}
                    ${nextItem ? `
                        <button type="button" class="btn btn-primary" id="btn-next-lesson">
                            Próxima Aula <i class="fa-solid fa-arrow-right"></i>
                        </button>
                    ` : ''}
                </div>
            </div>
        `;

        lessonTextContent.innerHTML = contentHtml;

        // Eventos de navegação entre aulas
        const btnPrev = document.getElementById('btn-prev-lesson');
        if (btnPrev && prevItem) {
            btnPrev.addEventListener('click', () => loadLesson(prevItem.mod, prevItem.lesson));
        }

        const btnToggleComplete = document.getElementById('btn-toggle-complete');
        if (btnToggleComplete) {
            btnToggleComplete.addEventListener('click', () => {
                const nowDone = toggleLessonCompleted(lesson.id);
                btnToggleComplete.className = `btn ${nowDone ? 'btn-success' : 'btn-secondary'}`;
                btnToggleComplete.innerHTML = `
                    <i class="fa-solid ${nowDone ? 'fa-circle-check' : 'fa-check'}"></i>
                    <span>${nowDone ? 'Aula Concluída' : 'Marcar como Concluída'}</span>
                `;
            });
        }

        const btnNext = document.getElementById('btn-next-lesson');
        if (btnNext && nextItem) {
            btnNext.addEventListener('click', () => {
                if (lesson.id !== '6-1') {
                    toggleLessonCompleted(lesson.id, true);
                }
                loadLesson(nextItem.mod, nextItem.lesson);
            });
        }

        // Eventos do Quiz
        if (lesson.quiz && lesson.quiz.length > 0) {
            document.querySelectorAll('.check-answer-btn').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const qIndex = parseInt(e.currentTarget.getAttribute('data-qindex'));
                    const qData = lesson.quiz[qIndex];
                    const selectedOption = document.querySelector(`input[name="q${qIndex}"]:checked`);
                    const feedbackDiv = document.getElementById(`feedback-${qIndex}`);

                    if (!selectedOption) {
                        alert("Por favor, selecione uma opção!");
                        return;
                    }

                    const selectedVal = parseInt(selectedOption.value);
                    if (selectedVal === qData.correctAnswer) {
                        feedbackDiv.className = 'quiz-feedback show';
                        feedbackDiv.style.background = 'rgba(16, 185, 129, 0.1)';
                        feedbackDiv.style.color = '#10b981';
                        feedbackDiv.style.border = '1px solid #10b981';
                        feedbackDiv.innerHTML = `<h4><i class="fa-solid fa-circle-check"></i> Correto!</h4><p>${qData.explanation || ''}</p>`;
                    } else {
                        feedbackDiv.className = 'quiz-feedback show';
                        feedbackDiv.style.background = 'rgba(239, 68, 68, 0.1)';
                        feedbackDiv.style.color = '#ef4444';
                        feedbackDiv.style.border = '1px solid #ef4444';
                        feedbackDiv.innerHTML = `<h4><i class="fa-solid fa-circle-xmark"></i> Incorreto.</h4><p>Tente novamente!</p>`;
                    }
                });
            });
        }

        // Checkout Integrado Mercado Pago + Loja (Módulo 6)
        initCertificateCheckout();

        // Rola o conteúdo para o topo tanto no desktop (.content-wrapper) quanto no mobile (window)
        if (contentWrapper) contentWrapper.scrollTo(0, 0);
        window.scrollTo(0, 0);
    }

    let pixPollingInterval = null;
    const STORAGE_CERT_ORDER_KEY = 'tagsinfor_cert_order';

    function stopPixPolling() {
        if (pixPollingInterval) {
            clearInterval(pixPollingInterval);
            pixPollingInterval = null;
        }
    }

    function formatCurrencyBRL(val) {
        return Number(val || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
    }

    function initCertificateCheckout() {
        stopPixPolling();

        const root = document.getElementById('cert-checkout-root');
        if (!root) return;

        const formStep = document.getElementById('cert-checkout-form-step');
        const pixStep = document.getElementById('cert-pix-step');
        const paidStep = document.getElementById('cert-paid-step');
        const form = document.getElementById('form-pix-certificado');
        const errorBox = document.getElementById('cert-checkout-error');

        // Seleção visual dos cards de carga horária
        root.querySelectorAll('.cert-option-card').forEach(card => {
            card.addEventListener('click', () => {
                root.querySelectorAll('.cert-option-card').forEach(c => c.classList.remove('active'));
                card.classList.add('active');
                const radio = card.querySelector('input[type="radio"]');
                if (radio) radio.checked = true;
            });
        });

        // Seleção visual da forma de pagamento (PIX vs Cartão até 2x)
        root.querySelectorAll('.cert-method-card').forEach(card => {
            card.addEventListener('click', () => {
                root.querySelectorAll('.cert-method-card').forEach(c => c.classList.remove('active'));
                card.classList.add('active');
                const radio = card.querySelector('input[type="radio"]');
                if (radio) radio.checked = true;
            });
        });

        // Máscara simples de CPF ao digitar
        const cpfInput = document.getElementById('cert-cpf');
        if (cpfInput) {
            cpfInput.addEventListener('input', (e) => {
                let v = e.target.value.replace(/\D/g, '').slice(0, 11);
                if (v.length > 9) v = v.replace(/(\d{3})(\d{3})(\d{3})(\d{1,2})/, '$1.$2.$3-$4');
                else if (v.length > 6) v = v.replace(/(\d{3})(\d{3})(\d{1,3})/, '$1.$2.$3');
                else if (v.length > 3) v = v.replace(/(\d{3})(\d{1,3})/, '$1.$2');
                e.target.value = v;
            });
        }

        // Preenche automaticamente os dados do aluno autenticado (Conta Única Loja/Curso)
        const loggedStudent = window.CourseBackend ? window.CourseBackend.getCurrentStudent() : null;
        if (loggedStudent) {
            const nomeIn = document.getElementById('cert-nome');
            const telIn = document.getElementById('cert-telefone');
            const emailIn = document.getElementById('cert-email');
            if (nomeIn && !nomeIn.value && loggedStudent.nome) nomeIn.value = loggedStudent.nome;
            if (cpfInput && !cpfInput.value && loggedStudent.cpf) {
                cpfInput.value = loggedStudent.cpf;
                cpfInput.dispatchEvent(new Event('input'));
            }
            if (telIn && !telIn.value && loggedStudent.telefone) telIn.value = loggedStudent.telefone;
            if (emailIn && !emailIn.value && loggedStudent.email) emailIn.value = loggedStudent.email;
        }

        function showPaidScreen(orderData) {
            stopPixPolling();
            formStep.style.display = 'none';
            pixStep.style.display = 'none';
            paidStep.style.display = 'block';

            document.getElementById('paid-order-id').textContent = `#${orderData.pedido_id}`;
            document.getElementById('paid-cert-title').textContent = orderData.titulo || orderData.carga_horaria || 'Certificado Curso Básico';
            document.getElementById('paid-student-name').textContent = orderData.nome || '-';
            document.getElementById('paid-validation-code').textContent = orderData.codigo_validacao || 'CONFIRMADO';

            const wppText = `Olá! Meu pagamento do certificado foi confirmado automaticamente no site.\n\n✅ *Pedido Loja:* #${orderData.pedido_id}\n👤 *Aluno:* ${orderData.nome}\n🎓 *Certificado:* ${orderData.titulo}\n🔐 *Código Validação:* ${orderData.codigo_validacao || '-'}\n\nGostaria de solicitar a emissão do meu PDF!`;
            const wppBtn = document.getElementById('btn-wpp-paid');
            if (wppBtn) {
                wppBtn.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(wppText)}`;
            }
        }

        async function checkOrderStatus(orderData, isManual = false) {
            const msgEl = document.getElementById('cert-pix-check-msg');
            if (isManual && msgEl) {
                msgEl.style.color = 'var(--text-secondary)';
                msgEl.textContent = 'Consultando status no Mercado Pago...';
            }

            try {
                const res = await window.CourseBackend.checkCertificatePix({
                    pedido_id: orderData.pedido_id,
                    payment_id: orderData.payment_id
                });

                if (res && res.pago) {
                    orderData.status_pagamento = 'pago';
                    if (res.codigo_validacao) orderData.codigo_validacao = res.codigo_validacao;
                    try {
                        localStorage.setItem(STORAGE_CERT_ORDER_KEY, JSON.stringify(orderData));
                    } catch (e) {}
                    showPaidScreen(orderData);
                    return true;
                } else if (isManual && msgEl) {
                    msgEl.style.color = '#f59e0b';
                    msgEl.textContent = 'Pagamento ainda consta como pendente. Assim que o banco processar o PIX, a confirmação será imediata!';
                }
            } catch (err) {
                console.warn('Erro ao verificar PIX:', err);
                if (isManual && msgEl) {
                    msgEl.style.color = '#ef4444';
                    msgEl.textContent = 'Não foi possível consultar agora. Tentaremos novamente em alguns segundos.';
                }
            }
            return false;
        }

        function showPixScreen(orderData) {
            stopPixPolling();
            formStep.style.display = 'none';
            paidStep.style.display = 'none';
            pixStep.style.display = 'block';

            document.getElementById('cert-pix-order-tag').textContent = `Pedido #${orderData.pedido_id}`;
            document.getElementById('cert-pix-title').textContent = orderData.titulo || 'Certificado Curso Básico';
            document.getElementById('cert-pix-amount').textContent = formatCurrencyBRL(orderData.valor);

            const qrImg = document.getElementById('cert-pix-qr-img');
            if (qrImg && orderData.qr_code_base64) {
                qrImg.src = `data:image/png;base64,${orderData.qr_code_base64}`;
            }

            const codeInput = document.getElementById('cert-pix-code-input');
            if (codeInput) {
                codeInput.value = orderData.qr_code || '';
            }

            // Configura o botão de Cartão de Crédito até 2x (link_mp sem boleto)
            const cardBox = document.getElementById('cert-card-checkout-box');
            const btnCardMp = document.getElementById('btn-pay-card-mp');
            if (cardBox && btnCardMp && orderData.link_mp) {
                btnCardMp.href = orderData.link_mp;
                cardBox.style.display = 'block';
            } else if (cardBox) {
                cardBox.style.display = 'none';
            }

            // Inicia monitoramento automático a cada 5 segundos (detecta PIX ou Cartão 2x)
            pixPollingInterval = setInterval(() => {
                checkOrderStatus(orderData, false);
            }, 5000);
        }

        // Botão Copiar PIX
        const btnCopy = document.getElementById('btn-copy-pix');
        if (btnCopy) {
            btnCopy.addEventListener('click', () => {
                const codeInput = document.getElementById('cert-pix-code-input');
                if (!codeInput || !codeInput.value) return;
                navigator.clipboard.writeText(codeInput.value).then(() => {
                    const original = btnCopy.innerHTML;
                    btnCopy.innerHTML = `<i class="fa-solid fa-check"></i> Copiado!`;
                    setTimeout(() => { btnCopy.innerHTML = original; }, 2500);
                });
            });
        }

        // Botão Verificar Agora
        const btnCheckNow = document.getElementById('btn-check-pix-now');
        if (btnCheckNow) {
            btnCheckNow.addEventListener('click', () => {
                try {
                    const saved = JSON.parse(localStorage.getItem(STORAGE_CERT_ORDER_KEY) || 'null');
                    if (saved && saved.pedido_id) checkOrderStatus(saved, true);
                } catch (e) {}
            });
        }

        // Botões para trocar opção / novo pedido
        const resetOrder = () => {
            stopPixPolling();
            try { localStorage.removeItem(STORAGE_CERT_ORDER_KEY); } catch (e) {}
            pixStep.style.display = 'none';
            paidStep.style.display = 'none';
            formStep.style.display = 'block';
        };

        const btnResetPix = document.getElementById('btn-reset-pix');
        if (btnResetPix) btnResetPix.addEventListener('click', resetOrder);

        const btnNewCert = document.getElementById('btn-new-cert-order');
        if (btnNewCert) btnNewCert.addEventListener('click', resetOrder);

        // Restaura pedido em andamento ou pago caso o aluno volte do app do banco
        try {
            const savedOrder = JSON.parse(localStorage.getItem(STORAGE_CERT_ORDER_KEY) || 'null');
            if (savedOrder && savedOrder.pedido_id) {
                if (savedOrder.status_pagamento === 'pago') {
                    showPaidScreen(savedOrder);
                } else {
                    showPixScreen(savedOrder);
                    checkOrderStatus(savedOrder, false);
                }
            }
        } catch (e) {}

        // Submissão do formulário para gerar o PIX no Mercado Pago e gravar em public.pedidos
        if (form) {
            form.addEventListener('submit', async (e) => {
                e.preventDefault();
                if (errorBox) errorBox.style.display = 'none';

                const formData = new FormData(form);
                const nome = (formData.get('nome') || '').toString().trim();
                const cpf = (formData.get('cpf') || '').toString().replace(/\D/g, '');
                const email = (formData.get('email') || '').toString().trim();
                const telefone = (formData.get('telefone') || '').toString().trim();
                const opcao_id = (formData.get('opcao_id') || 'CERT_20H').toString();
                const metodo = (formData.get('metodo_pag') || 'pix').toString();

                if (cpf.length !== 11) {
                    if (errorBox) {
                        errorBox.textContent = 'Por favor, digite um CPF válido com 11 números.';
                        errorBox.style.display = 'block';
                    }
                    return;
                }

                const submitBtn = document.getElementById('btn-gerar-pix');
                const originalText = submitBtn.innerHTML;
                submitBtn.disabled = true;
                submitBtn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> Preparando pagamento no Mercado Pago...`;

                try {
                    const result = await window.CourseBackend.createCertificatePix({
                        nome,
                        cpf,
                        email,
                        telefone,
                        opcao_id,
                        metodo
                    });

                    if (!result || !result.ok) {
                        throw new Error((result && result.erro) || 'Não foi possível gerar o pagamento. Verifique os dados informados.');
                    }

                    const orderData = {
                        ...result,
                        nome,
                        cpf,
                        email,
                        telefone,
                        opcao_id,
                        metodo
                    };

                    try {
                        localStorage.setItem(STORAGE_CERT_ORDER_KEY, JSON.stringify(orderData));
                    } catch (e) {}

                    showPixScreen(orderData);

                    // Se o aluno escolheu Cartão de Crédito até 2x, já abre a aba do Checkout Mercado Pago
                    if (metodo === 'cartao' && orderData.link_mp) {
                        window.open(orderData.link_mp, '_blank');
                    }
                } catch (err) {
                    if (errorBox) {
                        errorBox.textContent = err.message || 'Erro ao comunicar com o servidor de pagamentos.';
                        errorBox.style.display = 'block';
                    }
                } finally {
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = originalText;
                }
            });
        }
    }

    // Inicializa barra lateral
    renderSidebar();

    // Carrega a última aula visitada pelo aluno ou a primeira aula do curso
    if (allLessons.length > 0) {
        let initialItem = allLessons[0];
        try {
            const savedLessonId = localStorage.getItem(STORAGE_LAST_LESSON_KEY);
            if (savedLessonId) {
                const found = allLessons.find(item => item.lesson.id === savedLessonId);
                if (found) initialItem = found;
            }
        } catch (e) {}

        loadLesson(initialItem.mod, initialItem.lesson);
    }
});

// Funções globais para o modal de revisão em vídeo
window.openVideoModal = function(url) {
    const frame = document.getElementById('videoModalFrame');
    const modal = document.getElementById('videoModal');
    if (frame && modal) {
        frame.src = url;
        modal.classList.add('active');
    }
};

window.closeVideoModal = function() {
    const frame = document.getElementById('videoModalFrame');
    const modal = document.getElementById('videoModal');
    if (frame && modal) {
        frame.src = '';
        modal.classList.remove('active');
    }
};
