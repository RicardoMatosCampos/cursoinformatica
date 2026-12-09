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
        window.location.href = window.CourseBackend ? window.CourseBackend.pageUrl('index', 'login=1') : '/?login=1';
        return;
    }

    const topbarName = document.getElementById('student-topbar-name');
    if (topbarName && currentStudent && currentStudent.nome) {
        const firstNameSafe = window.CourseBackend && window.CourseBackend.escapeHtml
            ? window.CourseBackend.escapeHtml(currentStudent.nome.split(' ')[0])
            : currentStudent.nome.split(' ')[0];
        topbarName.innerHTML = `<i class="fa-solid fa-circle-user"></i> ${firstNameSafe}`;
    }

    // Controle responsivo do menu lateral (mobile)
    const mobileToggle = document.getElementById('mobile-toggle');
    const sidebarEl = document.getElementById('sidebar');
    const sidebarOverlay = document.getElementById('sidebar-overlay');
    const openSidebar = () => {
        if (sidebarEl) sidebarEl.classList.add('open');
        if (sidebarOverlay) sidebarOverlay.classList.add('show');
    };
    const closeSidebar = () => {
        if (sidebarEl) sidebarEl.classList.remove('open');
        if (sidebarOverlay) sidebarOverlay.classList.remove('show');
    };
    if (mobileToggle && sidebarEl) {
        mobileToggle.addEventListener('click', () => {
            sidebarEl.classList.contains('open') ? closeSidebar() : openSidebar();
        });
    }
    if (sidebarOverlay) sidebarOverlay.addEventListener('click', closeSidebar);
    document.addEventListener('click', (e) => {
        if (e.target.closest('.lesson-item') && window.innerWidth <= 768) {
            closeSidebar();
        }
    });

    const btnLogout = document.getElementById('btn-logout-student');
    if (btnLogout) {
        btnLogout.addEventListener('click', async () => {
            // Pausa e salva o segundo exato do cronômetro localmente e na nuvem (Supabase) antes de sair do login
            pauseAndSaveCurrentTimer(true);
            await syncProgressToCloud(true);
            if (window.CourseBackend) window.CourseBackend.logoutStudent();
            window.location.href = window.CourseBackend ? window.CourseBackend.pageUrl('index') : '/';
        });
    }

    // Monitor de Inatividade do Aluno (1 hora sem atividade de vídeo ou tela -> avisa antes se quer continuar logado)
    if (window.CourseBackend && window.CourseBackend.startInactivityMonitor) {
        window.CourseBackend.startInactivityMonitor({
            role: 'student',
            isSessionActiveFn: () => Boolean(window.CourseBackend.getCurrentStudent() || localStorage.getItem('aluno_cadastrado') === 'true'),
            isExtraActivityActiveFn: () => {
                // Considera ativo apenas se um vídeo HTML5 estiver realmente em reprodução (não pausado)
                const htmlVideos = document.querySelectorAll('video');
                for (let i = 0; i < htmlVideos.length; i++) {
                    if (!htmlVideos[i].paused && !htmlVideos[i].ended) return true;
                }
                return false;
            },
            onBeforeLogoutFn: async () => {
                pauseAndSaveCurrentTimer(true);
                await syncProgressToCloud(true);
            },
            onLogoutFn: () => {
                window.CourseBackend.logoutStudent();
                window.location.href = window.CourseBackend.pageUrl('index', 'login=1&motivo=inatividade');
            }
        });
    }

    const WHATSAPP_NUMBER = (window.APP_CONFIG && window.APP_CONFIG.WHATSAPP_NUMBER) || "5592994901349";
    const ADMIN_EMAIL = (window.APP_CONFIG && window.APP_CONFIG.ADMIN_EMAIL) || "rmc.tec.cia@gmail.com";

    const studentKeySuffix = (currentStudent && (currentStudent.cpf || currentStudent.email))
        ? `_${String(currentStudent.cpf || currentStudent.email).replace(/[^a-zA-Z0-9]/g, '')}`
        : '';
    const STORAGE_COMPLETED_KEY = `tagsinfor_completed_lessons${studentKeySuffix}`;
    const STORAGE_LAST_LESSON_KEY = `tagsinfor_last_lesson_id${studentKeySuffix}`;
    const STORAGE_TIMERS_KEY = `tagsinfor_lesson_timers${studentKeySuffix}`;
    const STORAGE_STUDY_SECONDS_KEY = `tagsinfor_total_study_seconds${studentKeySuffix}`;
    const STORAGE_QUIZ_SCORES_KEY = `tagsinfor_quiz_scores${studentKeySuffix}`;
    const STORAGE_CSAT_DONE_KEY = `tagsinfor_csat_done${studentKeySuffix}`;
    const MIN_LESSON_SECONDS = (window.APP_CONFIG && Number(window.APP_CONFIG.MIN_LESSON_SECONDS)) || 60;

    let studyTimerInterval = null;
    let activeTimedLessonId = null;
    let remainingStudySeconds = 0;
    let secondsSinceLastCloudSync = 0;
    let currentLessonUnlockedToComplete = false;
    let totalStudySecondsMem = 0;
    let activeClassroomSecondsSinceSync = 0;
    const answeredQuizzesInCurrentLesson = new Set();

    // Regras de composição de cada Certificado por Módulos / Atividades:
    // - 20 Horas: Módulo 1 (10h) + até a Aula 6 do Módulo 2 (+10h) = 12 atividades
    // - 40 Horas: Módulo 1 (10h) + Módulo 2 (20h) + até a Aula 5 do Módulo 3 (+10h) = 22 atividades (40h exatas!)
    // - 75 Horas: Fim do Curso — Todos os 5 Módulos (10h + 20h + 15h + 20h + 10h) = 46 atividades (100% do curso)
    const CERTIFICATE_TIERS = {
        CERT_20H: {
            id: 'CERT_20H',
            hoursLabel: '20 Horas',
            titulo: 'Certificado Curso Básico 20h',
            valor: 10.00,
            maxLessonId: '2-6',
            descModulos: 'até a Aula 6 do Módulo 2 (12 atividades)'
        },
        CERT_40H: {
            id: 'CERT_40H',
            hoursLabel: '40 Horas',
            titulo: 'Certificado Curso Básico 40h',
            valor: 29.90,
            maxLessonId: '3-5',
            descModulos: 'até a Aula 5 do Módulo 3 (22 atividades)'
        },
        CERT_75H: {
            id: 'CERT_75H',
            hoursLabel: '75 Horas',
            titulo: 'Certificado Curso Básico 75h',
            valor: 49.90,
            maxLessonId: 'fix-5',
            descModulos: 'até o Fim do Curso — Módulo 5 (todas as 46 atividades)'
        }
    };

    function getSavedTimersMap() {
        try {
            const raw = localStorage.getItem(STORAGE_TIMERS_KEY);
            const parsed = raw ? JSON.parse(raw) : {};
            return (parsed && typeof parsed === 'object') ? parsed : {};
        } catch (e) {
            return {};
        }
    }

    function saveLessonRemainingTime(lessonId, seconds) {
        if (!lessonId || lessonId === '6-1') return;
        try {
            const map = getSavedTimersMap();
            map[lessonId] = Math.max(0, Math.floor(seconds));
            localStorage.setItem(STORAGE_TIMERS_KEY, JSON.stringify(map));
        } catch (e) {}
    }

    function getLessonInitialRemainingTime(lessonId, defaultSeconds) {
        const map = getSavedTimersMap();
        if (typeof map[lessonId] === 'number' && map[lessonId] >= 0) {
            return map[lessonId];
        }
        return defaultSeconds;
    }

    function getTotalStudySeconds() {
        try {
            const stored = Number(localStorage.getItem(STORAGE_STUDY_SECONDS_KEY) || 0);
            if (Number.isFinite(stored) && stored > totalStudySecondsMem) {
                totalStudySecondsMem = Math.floor(stored);
            }
        } catch (e) {}
        return Math.max(0, Math.floor(totalStudySecondsMem));
    }

    function setTotalStudySeconds(sec) {
        const clean = Math.max(0, Math.floor(Number(sec) || 0));
        totalStudySecondsMem = Math.max(totalStudySecondsMem, clean);
        try {
            localStorage.setItem(STORAGE_STUDY_SECONDS_KEY, String(totalStudySecondsMem));
        } catch (e) {}
    }

    function getQuizScoresMap() {
        try {
            const raw = localStorage.getItem(STORAGE_QUIZ_SCORES_KEY);
            const parsed = raw ? JSON.parse(raw) : {};
            return (parsed && typeof parsed === 'object') ? parsed : {};
        } catch (e) {
            return {};
        }
    }

    function saveBestQuizScore(lessonId, scorePct) {
        if (!lessonId) return 0;
        const cleanScore = Math.max(0, Math.min(100, Math.round(Number(scorePct) || 0)));
        const map = getQuizScoresMap();
        const best = Math.max(Number(map[lessonId] || 0), cleanScore);
        map[lessonId] = best;
        try {
            localStorage.setItem(STORAGE_QUIZ_SCORES_KEY, JSON.stringify(map));
        } catch (e) {}
        return best;
    }

    function getCsatDoneModules() {
        try {
            const raw = localStorage.getItem(STORAGE_CSAT_DONE_KEY);
            const parsed = raw ? JSON.parse(raw) : [];
            return Array.isArray(parsed) ? parsed : [];
        } catch (e) {
            return [];
        }
    }

    function markCsatDoneForModule(modNum) {
        const list = getCsatDoneModules();
        if (!list.includes(modNum)) {
            list.push(modNum);
            try {
                localStorage.setItem(STORAGE_CSAT_DONE_KEY, JSON.stringify(list));
            } catch (e) {}
        }
    }

    function getModuleNumber(mod) {
        if (!mod) return 1;
        let modNum = Number(mod.id);
        if (!Number.isFinite(modNum) || modNum <= 0) {
            const mMatch = String(mod.title || '').match(/M[oó]dulo\s*(\d+)/i);
            modNum = mMatch ? Number(mMatch[1]) : 1;
        }
        return modNum;
    }

    // Acumulador contínuo de tempo ativo de estudo na sala de aula (alimenta KPI total_study_seconds)
    setTotalStudySeconds(getTotalStudySeconds());
    setInterval(() => {
        if (!activeTimedLessonId || activeTimedLessonId === '6-1') return;
        const html5Vid = document.getElementById('lesson-video-html5');
        const isHtml5Playing = Boolean(html5Vid && !html5Vid.paused && !html5Vid.ended);
        const isStudyingNow = !document.hidden || isHtml5Playing || Boolean(studyTimerInterval);
        if (!isStudyingNow) return;

        totalStudySecondsMem++;
        activeClassroomSecondsSinceSync++;
        if (totalStudySecondsMem % 5 === 0) {
            try { localStorage.setItem(STORAGE_STUDY_SECONDS_KEY, String(totalStudySecondsMem)); } catch (e) {}
        }
        if (activeClassroomSecondsSinceSync >= 30 && !studyTimerInterval) {
            activeClassroomSecondsSinceSync = 0;
            syncProgressToCloud(false);
        }
    }, 1000);

    async function syncProgressToCloud(useKeepAlive = false) {
        if (!window.CourseBackend || !window.CourseBackend.saveStudentProgressToCloud) return;
        const nowIso = new Date().toISOString();
        const payload = {
            completed_lessons: getCompletedLessons(),
            last_lesson_id: localStorage.getItem(STORAGE_LAST_LESSON_KEY) || activeTimedLessonId || '1-1',
            last_activity_at: nowIso,
            total_study_seconds: getTotalStudySeconds(),
            quiz_scores: getQuizScoresMap(),
            lesson_timers: getSavedTimersMap()
        };
        await window.CourseBackend.saveStudentProgressToCloud(payload, useKeepAlive);
    }

    function pauseAndSaveCurrentTimer(syncCloud = false) {
        if (activeTimedLessonId && activeTimedLessonId !== '6-1') {
            saveLessonRemainingTime(activeTimedLessonId, remainingStudySeconds);
        }
        if (studyTimerInterval) {
            clearInterval(studyTimerInterval);
            studyTimerInterval = null;
        }
        if (syncCloud) {
            syncProgressToCloud(true);
        }
    }

    // Se o aluno atualizar a página (F5) ou fechar a aba/navegador, pausa e salva localmente e no Supabase (keepalive)
    window.addEventListener('beforeunload', () => {
        pauseAndSaveCurrentTimer(true);
    });

    window.addEventListener('pagehide', () => {
        pauseAndSaveCurrentTimer(true);
    });

    function stopStudyTimer() {
        pauseAndSaveCurrentTimer(false);
    }

    function formatTimerMMSS(totalSec) {
        const m = Math.floor(totalSec / 60);
        const s = totalSec % 60;
        return m > 0 ? `${m}m ${String(s).padStart(2, '0')}s` : `${s}s`;
    }

    // Lista linear de todas as aulas para navegação e cálculo de progresso
    const allLessons = [];
    basicCourseData.modules.forEach((mod) => {
        (mod.lessons || []).forEach((lesson) => {
            allLessons.push({ mod, lesson });
        });
    });

    function getTrackableLessons() {
        return allLessons.filter(item => item.lesson.id !== '6-1');
    }

    // Controle progressivo e dinâmico de aulas liberadas (fallback em config.js + overrides em tempo real do Supabase)
    let LAST_AVAILABLE_LESSON_ID = (window.APP_CONFIG && window.APP_CONFIG.LAST_AVAILABLE_LESSON_ID) || null;
    let adminLessonsOverrides = {};
    let adminAvailableLessonsCount = null;
    let availableTrackableLessons = [];
    let availableLessonIds = new Set();
    let hasUpcomingUpdates = false;

    // Monta o snapshot original (pristino) das 46 aulas antes de aplicar overrides do Admin
    function buildOriginalBaseCatalogSnapshot() {
        const aulasMap = {};
        const trackable = getTrackableLessons();
        const defaultLastId = (window.APP_CONFIG && window.APP_CONFIG.LAST_AVAILABLE_LESSON_ID) || null;
        const cutIdx = defaultLastId ? trackable.findIndex(item => item.lesson.id === defaultLastId) : -1;

        trackable.forEach((item, idx) => {
            const { mod, lesson } = item;
            let modNum = Number(mod.id);
            if (!Number.isFinite(modNum) || modNum <= 0) {
                const mMatch = String(mod.title || '').match(/M[oó]dulo\s*(\d+)/i);
                modNum = mMatch ? Number(mMatch[1]) : 1;
            }
            const defaultLiberada = cutIdx === -1 ? true : idx <= cutIdx;

            aulasMap[lesson.id] = {
                id: lesson.id,
                modulo: modNum,
                titulo: lesson.title || '',
                video_url: lesson.videoUrl || '',
                conteudo_html: lesson.content || '',
                liberada: defaultLiberada
            };
        });

        return aulasMap;
    }

    function recomputeAvailableLessons() {
        const trackable = getTrackableLessons();
        const baseSet = new Set();

        if (!LAST_AVAILABLE_LESSON_ID) {
            trackable.forEach(item => baseSet.add(item.lesson.id));
        } else {
            const cutIndex = trackable.findIndex(item => item.lesson.id === LAST_AVAILABLE_LESSON_ID);
            if (cutIndex === -1) {
                trackable.forEach(item => baseSet.add(item.lesson.id));
            } else {
                for (let i = 0; i <= cutIndex; i++) {
                    baseSet.add(trackable[i].lesson.id);
                }
            }
        }

        // Aplica overrides individuais salvos pelo Admin (aulas[id].liberada: true/false)
        trackable.forEach(item => {
            const ov = adminLessonsOverrides && adminLessonsOverrides[item.lesson.id];
            if (ov && typeof ov.liberada === 'boolean') {
                if (ov.liberada) baseSet.add(item.lesson.id);
                else baseSet.delete(item.lesson.id);
            }
        });

        availableLessonIds = baseSet;
        availableTrackableLessons = trackable.filter(item => availableLessonIds.has(item.lesson.id));
        hasUpcomingUpdates = availableTrackableLessons.length < trackable.length;
    }

    function applyAdminLessonsConfig(configDados) {
        if (configDados && typeof configDados === 'object') {
            if (Object.prototype.hasOwnProperty.call(configDados, 'last_available_lesson_id')) {
                const rawLast = configDados.last_available_lesson_id;
                LAST_AVAILABLE_LESSON_ID = (rawLast && String(rawLast).trim()) ? String(rawLast).trim() : null;
            }

            if (typeof configDados.available_lessons_count === 'number' && configDados.available_lessons_count > 0) {
                adminAvailableLessonsCount = configDados.available_lessons_count;
            }

            if (configDados.aulas && typeof configDados.aulas === 'object') {
                adminLessonsOverrides = configDados.aulas;

                allLessons.forEach(({ lesson }) => {
                    const ov = adminLessonsOverrides[lesson.id];
                    if (!ov || typeof ov !== 'object') return;

                    if (typeof ov.titulo === 'string' && ov.titulo.trim()) {
                        lesson.title = ov.titulo.trim();
                    }

                    if (typeof ov.conteudo_html === 'string' && ov.conteudo_html.trim()) {
                        lesson.content = ov.conteudo_html.trim();
                    }

                    const hasAdminVideo = Boolean(
                        (typeof ov.video_embed_url === 'string' && ov.video_embed_url.trim()) ||
                        (typeof ov.video_url === 'string' && ov.video_url.trim())
                    );
                    if (hasAdminVideo) {
                        lesson.videoTipo = String(ov.video_tipo || '').trim().toLowerCase();
                        lesson.videoUrl = String(ov.video_url || '').trim();
                        lesson.videoEmbedUrl = String(ov.video_embed_url || '').trim();
                    }

                    if (Array.isArray(ov.anexos)) {
                        lesson.anexos = ov.anexos;
                    }
                });
            }
        }
        recomputeAvailableLessons();
    }

    // Inicializa com o fallback local antes da resposta assíncrona do Supabase
    recomputeAvailableLessons();

    function extractUrlFromPossibleIframe(rawStr) {
        const txt = String(rawStr || '').trim();
        if (!txt) return '';
        if (txt.includes('<iframe')) {
            const m = txt.match(/src\s*=\s*["']([^"']+)["']/i);
            if (m && m[1]) return m[1].trim();
        }
        return txt;
    }

    function escapeHtmlText(str) {
        return window.CourseBackend && window.CourseBackend.escapeHtml
            ? window.CourseBackend.escapeHtml(str)
            : String(str || '').replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch] || ch));
    }

    function isDirectVideoFileUrl(url) {
        return /\.(mp4|webm|ogg|m4v|mov)(\?.*)?(#.*)?$/i.test(String(url || '').trim());
    }

    function normalizeYoutubeEmbedUrl(rawUrl) {
        let url = String(rawUrl || '').trim();
        if (!url) return '';
        const watchMatch = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/shorts\/)([a-zA-Z0-9_-]{6,})/);
        if (watchMatch && watchMatch[1]) {
            url = `https://www.youtube.com/embed/${watchMatch[1]}`;
        }
        const sep = url.includes('?') ? '&' : '?';
        if (!url.includes('enablejsapi=1')) {
            url = `${url}${sep}enablejsapi=1`;
        }
        if (!url.includes('rel=')) {
            url = `${url}&rel=0`;
        }
        return url;
    }

    function normalizeGdriveEmbedUrl(rawUrl) {
        const url = String(rawUrl || '').trim();
        if (!url) return '';
        if (url.includes('/preview')) return url;
        const fileMatch = url.match(/drive\.google\.com\/file\/d\/([a-zA-Z0-9_-]+)/i)
            || url.match(/drive\.google\.com\/open\?id=([a-zA-Z0-9_-]+)/i)
            || url.match(/drive\.google\.com\/uc\?(?:[^#]*&)?id=([a-zA-Z0-9_-]+)/i);
        if (fileMatch && fileMatch[1]) {
            return `https://drive.google.com/file/d/${fileMatch[1]}/preview`;
        }
        return url;
    }

    function detectLessonVideoSource(lesson) {
        const tipo = String(lesson.videoTipo || '').trim().toLowerCase();
        const embedUrl = extractUrlFromPossibleIframe(lesson.videoEmbedUrl || '');
        const rawUrl = extractUrlFromPossibleIframe(lesson.videoUrl || '');
        const candidate = embedUrl || rawUrl;

        if (!candidate) return null;

        if (tipo === 'supabase' || isDirectVideoFileUrl(rawUrl || embedUrl)) {
            return {
                provider: 'html5',
                src: rawUrl || embedUrl
            };
        }

        if (tipo === 'gdrive' || candidate.includes('drive.google.com')) {
            return {
                provider: 'gdrive',
                src: normalizeGdriveEmbedUrl(embedUrl || rawUrl)
            };
        }

        if (tipo === 'youtube' || candidate.includes('youtube.com') || candidate.includes('youtu.be')) {
            return {
                provider: 'youtube',
                src: normalizeYoutubeEmbedUrl(embedUrl || rawUrl)
            };
        }

        return {
            provider: 'iframe',
            src: candidate
        };
    }

    function isLessonAvailable(lessonId) {
        if (lessonId === '6-1') return true;
        if (!hasUpcomingUpdates) return true;
        return availableLessonIds.has(lessonId);
    }

    function isTierContentPublished(tierId) {
        if (!hasUpcomingUpdates) return true;
        const tier = CERTIFICATE_TIERS[tierId];
        if (!tier) return false;
        return availableLessonIds.has(tier.maxLessonId);
    }

    function getLastAvailableLessonItem() {
        return availableTrackableLessons.length > 0
            ? availableTrackableLessons[availableTrackableLessons.length - 1]
            : allLessons[0];
    }

    function getFirstPendingAvailableLesson() {
        const completed = getCompletedLessons();
        return availableTrackableLessons.find(item => !completed.includes(item.lesson.id)) || getLastAvailableLessonItem();
    }

    function getTierProgressInfo(tierId) {
        const tier = CERTIFICATE_TIERS[tierId] || CERTIFICATE_TIERS.CERT_20H;
        const completed = getCompletedLessons();
        const trackable = getTrackableLessons();
        const requiredLessons = [];

        for (let i = 0; i < trackable.length; i++) {
            requiredLessons.push(trackable[i]);
            if (trackable[i].lesson.id === tier.maxLessonId) {
                break;
            }
        }

        const doneLessons = requiredLessons.filter(item => completed.includes(item.lesson.id));
        const pendingLessons = requiredLessons.filter(item => !completed.includes(item.lesson.id));

        // Verifica também se o aluno já concluiu a aula-marco ou o módulo correspondente
        // (ex.: se concluiu o Módulo 3 ou até a Aula 5 do Módulo 3, libera o 2º certificado de 40h!)
        let milestoneReached = pendingLessons.length === 0;
        if (!milestoneReached && tierId === 'CERT_20H') {
            const mod2LessonsUpTo6 = ['2-1', '2-2', '2-3', '2-4', '2-5', '2-6'];
            const doneMod2UpTo6 = mod2LessonsUpTo6.every(id => completed.includes(id));
            if (doneMod2UpTo6 || completed.length >= 12) {
                milestoneReached = true;
            }
        } else if (!milestoneReached && tierId === 'CERT_40H') {
            const mod3LessonsUpTo5 = ['3-1', '3-2', '3-3', '3-4', '3-5'];
            const doneMod3UpTo5 = mod3LessonsUpTo5.every(id => completed.includes(id));
            if (doneMod3UpTo5 || completed.includes('fix-3') || completed.length >= 22) {
                milestoneReached = true;
            }
        }

        const total = requiredLessons.length;
        const done = milestoneReached ? total : doneLessons.length;
        const percent = total > 0 ? Math.round((done / total) * 100) : 0;

        return {
            tier,
            total,
            done,
            pendingCount: milestoneReached ? 0 : pendingLessons.length,
            percent,
            isStudyComplete: total > 0 && milestoneReached,
            nextPending: pendingLessons[0] || null
        };
    }

    function isAllCourseCompleted() {
        return getTierProgressInfo('CERT_75H').isStudyComplete;
    }

    function getNextPendingLesson() {
        const completed = getCompletedLessons();
        return getTrackableLessons().find(item => !completed.includes(item.lesson.id)) || null;
    }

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
        syncProgressToCloud(false);

        if (nextState && !exists) {
            maybePromptModuleCsat(lessonId);
        }
        return nextState;
    }

    function maybePromptModuleCsat(completedLessonId) {
        const item = allLessons.find(x => x.lesson.id === completedLessonId);
        if (!item || !item.mod || completedLessonId === '6-1') return;

        const modNum = getModuleNumber(item.mod);
        if (getCsatDoneModules().includes(modNum)) return;

        const modLessons = item.mod.lessons || [];
        const availModLessons = modLessons.filter(l => isLessonAvailable(l.id));
        if (availModLessons.length === 0) return;

        const completed = getCompletedLessons();
        const lastModLesson = modLessons[modLessons.length - 1];
        const lastAvailInMod = availModLessons[availModLessons.length - 1];
        const allAvailInModDone = availModLessons.every(l => completed.includes(l.id));
        const lastGlobalAvail = getLastAvailableLessonItem();

        const shouldPrompt =
            (lastModLesson && lastModLesson.id === completedLessonId) ||
            (lastAvailInMod && lastAvailInMod.id === completedLessonId) ||
            (lastGlobalAvail && lastGlobalAvail.lesson.id === completedLessonId) ||
            allAvailInModDone;

        if (shouldPrompt) {
            setTimeout(() => {
                openCsatModal(modNum, item.mod.title, completedLessonId);
            }, 450);
        }
    }

    function openCsatModal(modNum, modTitle, lessonId) {
        if (document.getElementById('tagsinfor-csat-modal')) return;
        if (getCsatDoneModules().includes(modNum)) return;

        const labels = {
            1: '1 estrela — Precisa melhorar',
            2: '2 estrelas — Regular',
            3: '3 estrelas — Bom',
            4: '4 estrelas — Muito bom!',
            5: '5 estrelas — Excelente!'
        };
        let selectedNota = 0;

        const modal = document.createElement('div');
        modal.id = 'tagsinfor-csat-modal';
        modal.className = 'csat-modal-overlay';
        modal.innerHTML = `
            <div class="csat-modal-card" role="dialog" aria-modal="true" aria-labelledby="csat-modal-title">
                <button type="button" class="csat-modal-close" id="btn-csat-close" aria-label="Fechar">&times;</button>
                <div class="csat-modal-badge"><i class="fa-solid fa-star"></i> Pesquisa Rápida de Satisfação</div>
                <h3 id="csat-modal-title">Como você avalia este módulo até agora?</h3>
                <p class="csat-modal-sub">${escapeHtmlText(modTitle || `Módulo ${modNum}`)}</p>

                <div class="csat-stars-row" id="csat-stars-row">
                    ${[1, 2, 3, 4, 5].map(n => `
                        <button type="button" class="csat-star-btn" data-star="${n}" aria-label="${n} estrelas">
                            <i class="fa-solid fa-star"></i>
                        </button>
                    `).join('')}
                </div>
                <div id="csat-star-label" class="csat-star-label">Toque em uma estrela de 1 a 5</div>

                <textarea id="csat-comment-input" class="csat-comment-input" rows="3" placeholder="Quer deixar um elogio, dúvida ou sugestão? (opcional)"></textarea>

                <div id="csat-feedback-msg" class="csat-feedback-msg" style="display:none;"></div>

                <div class="csat-modal-actions">
                    <button type="button" class="btn btn-secondary btn-sm" id="btn-csat-skip">Agora não</button>
                    <button type="button" class="btn btn-primary btn-sm" id="btn-csat-submit" disabled>
                        <i class="fa-solid fa-paper-plane"></i> Enviar Avaliação
                    </button>
                </div>
            </div>
        `;

        document.body.appendChild(modal);

        const starBtns = modal.querySelectorAll('.csat-star-btn');
        const labelEl = document.getElementById('csat-star-label');
        const submitBtn = document.getElementById('btn-csat-submit');
        const feedbackEl = document.getElementById('csat-feedback-msg');

        const paintStars = (n) => {
            starBtns.forEach(b => {
                const v = Number(b.getAttribute('data-star'));
                b.classList.toggle('active', v <= n);
            });
            if (labelEl) {
                labelEl.textContent = n > 0 ? labels[n] : 'Toque em uma estrela de 1 a 5';
            }
        };

        starBtns.forEach(btn => {
            const val = Number(btn.getAttribute('data-star'));
            btn.addEventListener('mouseenter', () => paintStars(val));
            btn.addEventListener('mouseleave', () => paintStars(selectedNota));
            btn.addEventListener('click', () => {
                selectedNota = val;
                paintStars(selectedNota);
                if (submitBtn) submitBtn.disabled = false;
            });
        });

        const dismissModal = () => {
            markCsatDoneForModule(modNum);
            modal.remove();
        };

        modal.querySelector('#btn-csat-close').addEventListener('click', dismissModal);
        modal.querySelector('#btn-csat-skip').addEventListener('click', dismissModal);
        modal.addEventListener('click', (e) => {
            if (e.target === modal) dismissModal();
        });

        submitBtn.addEventListener('click', async () => {
            if (selectedNota < 1 || selectedNota > 5) return;
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Enviando...';
            const comentario = (document.getElementById('csat-comment-input')?.value || '').trim();

            if (window.CourseBackend && window.CourseBackend.saveCourseEvaluation) {
                await window.CourseBackend.saveCourseEvaluation({
                    tipo: 'csat',
                    nota: selectedNota,
                    modulo: modNum,
                    aula_id: lessonId,
                    comentario: comentario || null
                });
            }

            markCsatDoneForModule(modNum);
            if (feedbackEl) {
                feedbackEl.style.display = 'block';
                feedbackEl.textContent = '🎉 Obrigado pela sua avaliação! Ela ajuda a melhorar ainda mais o curso.';
            }
            setTimeout(() => {
                modal.remove();
            }, 1400);
        });
    }

    function updateProgressUI() {
        const progressBar = document.getElementById('course-progress-bar');
        const progressPercent = document.getElementById('course-progress-percent');
        const progressText = document.getElementById('course-progress-text');

        // Conta o progresso sobre as aulas atualmente liberadas para o aluno
        const trackableLessons = hasUpcomingUpdates ? availableTrackableLessons : getTrackableLessons();
        const total = (hasUpcomingUpdates && adminAvailableLessonsCount && availableTrackableLessons.length === 0)
            ? adminAvailableLessonsCount
            : trackableLessons.length;
        const completed = getCompletedLessons().filter(id => id !== '6-1' && (!hasUpcomingUpdates || availableLessonIds.has(id)));
        const doneCount = Math.min(completed.length, total);
        const percent = total > 0 ? Math.round((doneCount / total) * 100) : 0;

        if (progressBar) progressBar.style.width = `${percent}%`;
        if (progressPercent) progressPercent.textContent = `${percent}%`;
        if (progressText) {
            progressText.textContent = hasUpcomingUpdates
                ? `${doneCount} de ${total} aulas liberadas concluídas (Novas aulas em breve!)`
                : `${doneCount} de ${total} aulas concluídas`;
        }
    }

    function isAnyCertificateTierStudyCompleted() {
        return getTierProgressInfo('CERT_20H').isStudyComplete;
    }

    function updateSidebarCompletionIcons() {
        const completed = getCompletedLessons();
        const certUnlocked = isAnyCertificateTierStudyCompleted();
        document.querySelectorAll('.lesson-item[data-lesson-id]').forEach(elem => {
            const id = elem.getAttribute('data-lesson-id');
            const icon = elem.querySelector('i');
            if (id === '6-1') {
                if (certUnlocked) {
                    elem.classList.add('completed');
                    if (icon) icon.className = 'fa-solid fa-award';
                } else {
                    elem.classList.remove('completed');
                    if (icon) icon.className = 'fa-solid fa-award';
                }
                return;
            }
            if (!isLessonAvailable(id)) {
                elem.classList.remove('completed');
                elem.classList.add('coming-soon');
                if (icon) icon.className = 'fa-solid fa-rocket';
                return;
            }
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

            const modLessons = mod.lessons || [];
            const isCertMod = modLessons.length > 0 && modLessons[0].id === '6-1';
            const availInMod = modLessons.filter(l => isLessonAvailable(l.id)).length;

            let modStatusBadge = '';
            if (hasUpcomingUpdates && !isCertMod) {
                if (availInMod === modLessons.length) {
                    modStatusBadge = `<span class="mod-status-pill live">Disponível</span>`;
                } else if (availInMod > 0) {
                    modStatusBadge = `<span class="mod-status-pill partial">${availInMod} aulas liberadas</span>`;
                } else {
                    modStatusBadge = `<span class="mod-status-pill soon">Em breve</span>`;
                    moduleDiv.classList.add('module-coming-soon');
                }
            }

            const moduleHeader = document.createElement('div');
            moduleHeader.className = 'module-header';
            moduleHeader.innerHTML = `
                <div class="module-header-title-wrap">
                    <span>${mod.title}</span>
                    ${modStatusBadge}
                </div>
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
                const isCertLesson = lesson.id === '6-1';
                const isAvail = isLessonAvailable(lesson.id);
                const certUnlocked = isAnyCertificateTierStudyCompleted();
                const isCompleted = isCertLesson ? certUnlocked : (isAvail && completed.includes(lesson.id));
                const lessonDiv = document.createElement('div');
                lessonDiv.className = `lesson-item ${isCompleted ? 'completed' : ''} ${!isAvail ? 'coming-soon' : ''}`;
                lessonDiv.setAttribute('data-lesson-id', lesson.id);

                let iconClass = 'fa-regular fa-circle-play';
                if (isCertLesson) {
                    iconClass = 'fa-solid fa-award';
                } else if (!isAvail) {
                    iconClass = 'fa-solid fa-rocket';
                } else if (isCompleted) {
                    iconClass = 'fa-solid fa-circle-check';
                }

                lessonDiv.innerHTML = `
                    <i class="${iconClass}"></i>
                    <span class="lesson-item-title">${lesson.title}</span>
                    ${!isAvail ? '<span class="lesson-soon-tag">Em breve</span>' : ''}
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
        stopStudyTimer();
        answeredQuizzesInCurrentLesson.clear();

        try {
            localStorage.setItem(STORAGE_LAST_LESSON_KEY, lesson.id);
        } catch (e) { }

        // Destaca aula ativa e expande o módulo correspondente
        expandModuleInSidebar(mod);
        document.querySelectorAll('.lesson-item').forEach(item => {
            item.classList.toggle('active', item.getAttribute('data-lesson-id') === lesson.id);
        });

        breadcrumb.textContent = `Informática Básica / ${mod.title.split('–')[0].trim()} / ${lesson.title.split(':')[0]}`;
        lessonTitle.textContent = lesson.title;

        const videoContainer = document.getElementById('video-container');
        const videoWrapper = document.querySelector('.video-wrapper');

        // Se a aula ainda está em produção/atualização (após LAST_AVAILABLE_LESSON_ID), exibe aviso convidativo sem vídeo placeholder
        if (!isLessonAvailable(lesson.id)) {
            activeTimedLessonId = null;
            videoContainer.style.display = 'none';
            videoWrapper.innerHTML = '';

            const targetAvailable = getFirstPendingAvailableLesson();
            const wppMsg = encodeURIComponent(
                `Olá, Prof. Ricardo! Estou estudando o Curso de Informática Básica na TagsInfor e quero ser avisado(a) assim que a próxima atualização de aulas (${mod.title.split('–')[0].trim()} - ${lesson.title}) entrar no ar! 🚀`
            );

            lessonTextContent.innerHTML = `
                <div class="coming-soon-lesson-card">
                    <div class="coming-soon-badge">
                        <i class="fa-solid fa-rocket"></i> ATUALIZAÇÃO EM BREVE
                    </div>
                    <h2>Nova Atualização de Conteúdo a Caminho!</h2>
                    <p class="coming-soon-lead">
                        Estamos finalizando a gravação em alta definição, a apostila completa e a atividade prática de
                        <strong>${lesson.title}</strong> (${mod.title}).
                    </p>

                    <div class="coming-soon-roadmap">
                        <div class="roadmap-col live">
                            <h4><i class="fa-solid fa-circle-check"></i> Já Liberado para Você Hoje</h4>
                            <ul>
                                <li><strong>Módulo 1 (100% Completo):</strong> Aulas 1 a 5 + Atividade de Fixação</li>
                                <li><strong>Módulo 2 (Aulas 01 a 06):</strong> Arquivos, Subpastas, Desktop, Pen Drives, Extensões e Configurações do Windows <em>(já libera o Certificado de 20h!)</em></li>
                                <li>Progresso salvo automaticamente na sua conta (PC e Celular)</li>
                            </ul>
                        </div>
                        <div class="roadmap-col next">
                            <h4><i class="fa-solid fa-sparkles"></i> Chegando nas Próximas Atualizações</h4>
                            <ul>
                                <li><strong>Módulo 2 (Aulas 05 a 10 + Quiz)</strong> — Liberação do 1º Certificado (20h)</li>
                                <li><strong>Módulo 3:</strong> Internet e Segurança Digital — Certificado 40h</li>
                                <li><strong>Módulos 4 e 5:</strong> Pacote Office, Organização e Manutenção — Certificado 75h</li>
                            </ul>
                        </div>
                    </div>

                    <div class="coming-soon-actions">
                        <button type="button" id="btn-back-to-available" class="btn btn-primary">
                            <i class="fa-solid fa-play"></i> Continuar nas Aulas Liberadas
                        </button>
                        <a href="https://wa.me/${WHATSAPP_NUMBER}?text=${wppMsg}" target="_blank" rel="noopener noreferrer" class="btn btn-success">
                            <i class="fa-brands fa-whatsapp"></i> Receber Aviso das Novas Aulas
                        </a>
                    </div>
                </div>
            `;

            const btnBackAvail = document.getElementById('btn-back-to-available');
            if (btnBackAvail && targetAvailable) {
                btnBackAvail.addEventListener('click', () => loadLesson(targetAvailable.mod, targetAvailable.lesson));
            }

            if (contentWrapper) contentWrapper.scrollTo(0, 0);
            window.scrollTo(0, 0);
            return;
        }

        // Vídeo da aula multi-origem (YouTube, Google Drive embutido com proteção de popout, Supabase Storage / HTML5 MP4)
        const videoSource = detectLessonVideoSource(lesson);
        if (videoSource && videoSource.src) {
            videoContainer.style.display = 'block';
            if (videoSource.provider === 'html5') {
                videoWrapper.innerHTML = `
                    <video id="lesson-video-html5" class="lesson-html5-video" src="${escapeHtmlText(videoSource.src)}" controls controlsList="nodownload" disablePictureInPicture oncontextmenu="return false;" playsinline preload="metadata"></video>
                `;
                const html5Video = document.getElementById('lesson-video-html5');
                if (html5Video) {
                    const markVideoPlayingActivity = () => {
                        try { localStorage.setItem('tagsinfor_last_act_student', String(Date.now())); } catch (e) {}
                    };
                    html5Video.addEventListener('play', markVideoPlayingActivity);
                    html5Video.addEventListener('timeupdate', () => {
                        if (!html5Video.paused && !html5Video.ended) {
                            markVideoPlayingActivity();
                        }
                    });
                }
            } else if (videoSource.provider === 'gdrive') {
                videoWrapper.innerHTML = `
                    <iframe id="lesson-video-iframe" src="${escapeHtmlText(videoSource.src)}" title="${escapeHtmlText(lesson.title)}" frameborder="0" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe>
                    <div class="gdrive-popout-shield" title="Vídeo integrado à sala de aula" oncontextmenu="return false;"></div>
                `;
            } else if (videoSource.provider === 'youtube') {
                videoWrapper.innerHTML = `
                    <iframe id="lesson-video-iframe" src="${escapeHtmlText(videoSource.src)}" title="${escapeHtmlText(lesson.title)}" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
                `;
                const iframeEl = document.getElementById('lesson-video-iframe');
                if (iframeEl) {
                    iframeEl.addEventListener('load', () => {
                        try {
                            iframeEl.contentWindow.postMessage(JSON.stringify({ event: 'listening', id: 1 }), '*');
                        } catch (e) {}
                    });
                }
            } else {
                videoWrapper.innerHTML = `
                    <iframe id="lesson-video-iframe" src="${escapeHtmlText(videoSource.src)}" title="${escapeHtmlText(lesson.title)}" frameborder="0" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe>
                `;
            }
        } else {
            videoContainer.style.display = 'none';
            videoWrapper.innerHTML = '';
        }

        let contentHtml = '';

        // Botão legado para material complementar (attachmentUrl), quando existir e não houver anexos gerenciados pelo Admin
        const anexosAula = Array.isArray(lesson.anexos) ? lesson.anexos.filter(a => a && (a.embed_url || a.url || a.download_url)) : [];
        if (lesson.attachmentUrl && anexosAula.length === 0) {
            contentHtml += `
                <div class="lesson-attachment-bar">
                    <div class="lesson-attachment-info">
                        <i class="fa-solid fa-folder-open"></i>
                        <div>
                            <strong>Material Complementar da Aula</strong>
                            <div style="font-size: 12px; color: var(--text-secondary);">Arquivos de apoio e apostila para download</div>
                        </div>
                    </div>
                    <a href="${escapeHtmlText(lesson.attachmentUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
                        <i class="fa-solid fa-download"></i> Acessar Material
                    </a>
                </div>
            `;
        }

        contentHtml += lesson.content || '';

        // Seção nativa "Materiais & Anexos da Aula" (gerenciada pelo Admin no Supabase, sem expor URLs do Drive/Supabase)
        if (anexosAula.length > 0) {
            const getAnexoMeta = (tipoRaw) => {
                const t = String(tipoRaw || 'outro').toLowerCase();
                if (t === 'pdf') return { icon: 'fa-solid fa-file-pdf', badge: 'PDF', cls: 'pdf' };
                if (t === 'imagem') return { icon: 'fa-solid fa-image', badge: 'Imagem', cls: 'imagem' };
                if (t === 'video') return { icon: 'fa-solid fa-film', badge: 'Vídeo', cls: 'video' };
                if (t === 'documento') return { icon: 'fa-solid fa-file-lines', badge: 'Documento', cls: 'documento' };
                return { icon: 'fa-solid fa-paperclip', badge: 'Material', cls: 'outro' };
            };

            const cardsHtml = anexosAula.map((anx, idx) => {
                const meta = getAnexoMeta(anx.tipo);
                const tituloLimpo = escapeHtmlText(anx.titulo || `Material ${idx + 1}`);
                const allowDownload = anx.permitir_download === true;
                const dlUrl = allowDownload ? (anx.download_url || anx.url || '') : '';
                const subtexto = allowDownload
                    ? 'Disponível para visualização na aula e download'
                    : 'Visualização integrada exclusiva nesta aula';

                return `
                    <div class="lesson-material-card">
                        <div class="lesson-material-left">
                            <div class="lesson-material-icon ${meta.cls}">
                                <i class="${meta.icon}"></i>
                            </div>
                            <div class="lesson-material-info">
                                <div class="lesson-material-title-row">
                                    <strong>${tituloLimpo}</strong>
                                    <span class="lesson-material-type-pill ${meta.cls}">${meta.badge}</span>
                                </div>
                                <span class="lesson-material-sub">${subtexto}</span>
                            </div>
                        </div>
                        <div class="lesson-material-actions">
                            <button type="button" class="btn btn-primary btn-sm btn-view-anexo" data-anexo-idx="${idx}">
                                <i class="fa-solid fa-eye"></i> Visualizar na Aula
                            </button>
                            ${allowDownload && dlUrl ? `
                                <a href="${escapeHtmlText(dlUrl)}" download target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">
                                    <i class="fa-solid fa-download"></i> Baixar Material
                                </a>
                            ` : ''}
                        </div>
                    </div>
                `;
            }).join('');

            contentHtml += `
                <section class="lesson-materials-section">
                    <div class="lesson-materials-header">
                        <div class="lesson-materials-header-icon">
                            <i class="fa-solid fa-folder-open"></i>
                        </div>
                        <div>
                            <h3>Materiais &amp; Anexos da Aula</h3>
                            <p>Acesse os arquivos de apoio diretamente dentro da sala de aula.</p>
                        </div>
                    </div>
                    <div class="lesson-materials-grid">
                        ${cardsHtml}
                    </div>
                </section>
            `;
        }

        // Quiz / Atividade de Fixação (com cálculo de nota % >= 70% e registro no Supabase)
        const savedBestQuizScore = getQuizScoresMap()[lesson.id];
        if (lesson.quiz && lesson.quiz.length > 0) {
            contentHtml += `<div class="quiz-container" id="lesson-quiz-container">`;
            contentHtml += `
                <div class="quiz-header" style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
                    <h3><i class="fa-solid fa-clipboard-question"></i> Atividade de Fixação</h3>
                    ${typeof savedBestQuizScore === 'number' ? `<span class="quiz-best-score-pill ${savedBestQuizScore >= 70 ? 'passed' : 'retry'}"><i class="fa-solid fa-trophy"></i> Sua melhor nota: ${savedBestQuizScore}%</span>` : ''}
                </div>
            `;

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
                    <button type="button" class="btn btn-primary btn-sm mt-10 check-answer-btn" data-qindex="${qIndex}" style="margin-top: 16px;">Verificar Resposta</button>
                    <div class="quiz-feedback" id="feedback-${qIndex}"></div>
                </div>`;
            });

            contentHtml += `
                <div class="quiz-summary-footer">
                    <button type="button" id="btn-finish-quiz" class="btn btn-success">
                        <i class="fa-solid fa-award"></i> Finalizar Atividade e Calcular Nota (%)
                    </button>
                    <div id="quiz-result-banner" class="quiz-result-banner" style="display: none;"></div>
                </div>
            `;
            contentHtml += `</div>`;
        }

        // Barra de navegação entre aulas (Anterior / Cronômetro e Concluir / Próxima)
        const currentIndex = allLessons.findIndex(item => item.lesson.id === lesson.id);
        const prevItem = currentIndex > 0 ? allLessons[currentIndex - 1] : null;
        const nextItem = currentIndex >= 0 && currentIndex < allLessons.length - 1 ? allLessons[currentIndex + 1] : null;
        const isCompleted = getCompletedLessons().includes(lesson.id);
        const isFixacaoLesson = String(lesson.id || '').startsWith('fix-');

        // Aviso convidativo ao final da última aula liberada atualmente
        const lastAvailObj = getLastAvailableLessonItem();
        if (hasUpcomingUpdates && lastAvailObj && lesson.id === lastAvailObj.lesson.id) {
            const modShort = lastAvailObj.mod.title.split('–')[0].trim();
            const lesShort = lastAvailObj.lesson.title.split(':')[0].trim();
            const wppUpdateMsg = encodeURIComponent(
                `Olá, Prof. Ricardo! Cheguei até ${lesShort} (${modShort}) no Curso de Informática Básica da TagsInfor e quero saber quando a próxima atualização de aulas entrar no ar! 🚀`
            );
            contentHtml += `
                <div class="latest-lesson-update-banner">
                    <div class="latest-lesson-update-icon">
                        <i class="fa-solid fa-rocket"></i>
                    </div>
                    <div class="latest-lesson-update-body">
                        <h4>🎉 Você chegou à aula mais recente liberada!</h4>
                        <p>
                            Parabéns por acompanhar o curso até <strong>${escapeHtmlText(lesShort)} (${escapeHtmlText(modShort)})</strong>!
                            As próximas aulas estão sendo preparadas com todo cuidado e chegarão em breve em uma nova atualização.
                        </p>
                    </div>
                    <a href="https://wa.me/${WHATSAPP_NUMBER}?text=${wppUpdateMsg}" target="_blank" rel="noopener noreferrer" class="btn btn-success btn-sm">
                        <i class="fa-brands fa-whatsapp"></i> Avisar-me da Atualização
                    </a>
                </div>
            `;
        }

        contentHtml += `
            <div class="lesson-nav-footer">
                <button type="button" class="btn btn-secondary" id="btn-prev-lesson" ${!prevItem ? 'disabled' : ''}>
                    <i class="fa-solid fa-arrow-left"></i> Aula Anterior
                </button>
                <div class="d-flex gap-10 align-center" style="flex-wrap: wrap;">
                    ${lesson.id !== '6-1' ? `
                        <button type="button" class="btn ${isCompleted ? 'btn-success' : 'btn-secondary'}" id="btn-toggle-complete" ${!isCompleted ? 'disabled' : ''}>
                            <i class="fa-solid ${isCompleted ? 'fa-circle-check' : 'fa-hourglass-half'}"></i>
                            <span>${isCompleted ? 'Aula Concluída ✓' : 'Iniciando estudo...'}</span>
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

        // Eventos dos botões "Visualizar na Aula" para os anexos da aula atual
        if (anexosAula.length > 0) {
            lessonTextContent.querySelectorAll('.btn-view-anexo').forEach(btn => {
                btn.addEventListener('click', () => {
                    const idx = parseInt(btn.getAttribute('data-anexo-idx'), 10);
                    const anexoSel = anexosAula[idx];
                    if (anexoSel && typeof window.openMaterialModal === 'function') {
                        window.openMaterialModal(anexoSel);
                    }
                });
            });
        }

        // Controla o cronômetro mínimo de vídeo/estudo e validação de quiz antes de liberar a conclusão da aula
        const btnToggleComplete = document.getElementById('btn-toggle-complete');
        const totalQuizCount = (lesson.quiz && lesson.quiz.length) || 0;

        function refreshCompleteButtonUI() {
            if (!btnToggleComplete) return;
            const alreadyDone = getCompletedLessons().includes(lesson.id);
            if (alreadyDone) {
                currentLessonUnlockedToComplete = true;
                btnToggleComplete.disabled = false;
                btnToggleComplete.className = 'btn btn-success';
                btnToggleComplete.innerHTML = `<i class="fa-solid fa-circle-check"></i> <span>Aula Concluída ✓</span>`;
                return;
            }

            if (remainingStudySeconds > 0) {
                currentLessonUnlockedToComplete = false;
                btnToggleComplete.disabled = true;
                btnToggleComplete.className = 'btn btn-secondary study-timer-btn';
                const labelTipo = (videoSource && videoSource.src) ? 'Assista ao vídeo / estude' : 'Estude o conteúdo';
                btnToggleComplete.innerHTML = `<i class="fa-solid fa-clock"></i> <span>${labelTipo} (${formatTimerMMSS(remainingStudySeconds)})</span>`;
                return;
            }

            // Se for Atividade de Fixação, exige responder/verificar as questões do quiz
            if (isFixacaoLesson && totalQuizCount > 0 && answeredQuizzesInCurrentLesson.size < totalQuizCount) {
                currentLessonUnlockedToComplete = false;
                btnToggleComplete.disabled = true;
                btnToggleComplete.className = 'btn btn-secondary study-timer-btn';
                btnToggleComplete.innerHTML = `<i class="fa-solid fa-clipboard-check"></i> <span>Responda o Quiz (${answeredQuizzesInCurrentLesson.size}/${totalQuizCount})</span>`;
                return;
            }

            currentLessonUnlockedToComplete = true;
            btnToggleComplete.disabled = false;
            btnToggleComplete.className = 'btn btn-primary';
            btnToggleComplete.innerHTML = `<i class="fa-solid fa-check-double"></i> <span>Confirmar que Concluí esta Aula</span>`;
        }

        if (lesson.id !== '6-1') {
            activeTimedLessonId = lesson.id;
            secondsSinceLastCloudSync = 0;
            if (isCompleted) {
                remainingStudySeconds = 0;
                saveLessonRemainingTime(lesson.id, 0);
                refreshCompleteButtonUI();
                syncProgressToCloud(false);
            } else {
                // Retoma exatamente do segundo onde parou (ou inicia com 20s para fixação / MIN_LESSON_SECONDS para aulas)
                const defaultSec = isFixacaoLesson ? 20 : MIN_LESSON_SECONDS;
                remainingStudySeconds = getLessonInitialRemainingTime(lesson.id, defaultSec);
                refreshCompleteButtonUI();
                syncProgressToCloud(false);

                studyTimerInterval = setInterval(() => {
                    // Continua contando mesmo que o aluno esteja praticando em outra janela/aba;
                    // salva localmente a cada 1s e sincroniza no Supabase a cada 5s (ou ao zerar/fechar/sair)!
                    if (remainingStudySeconds > 0) {
                        remainingStudySeconds--;
                        secondsSinceLastCloudSync++;
                        saveLessonRemainingTime(lesson.id, remainingStudySeconds);
                        refreshCompleteButtonUI();
                        if (secondsSinceLastCloudSync >= 5) {
                            secondsSinceLastCloudSync = 0;
                            syncProgressToCloud(false);
                        }
                    } else {
                        saveLessonRemainingTime(lesson.id, 0);
                        stopStudyTimer();
                        refreshCompleteButtonUI();
                        syncProgressToCloud(false);
                    }
                }, 1000);
            }
        } else {
            activeTimedLessonId = null;
            syncProgressToCloud(false);
        }

        // Eventos de navegação entre aulas
        const btnPrev = document.getElementById('btn-prev-lesson');
        if (btnPrev && prevItem) {
            btnPrev.addEventListener('click', () => loadLesson(prevItem.mod, prevItem.lesson));
        }

        if (btnToggleComplete) {
            btnToggleComplete.addEventListener('click', () => {
                const alreadyDone = getCompletedLessons().includes(lesson.id);
                if (!alreadyDone && !currentLessonUnlockedToComplete) return;
                toggleLessonCompleted(lesson.id);
                refreshCompleteButtonUI();
            });
        }

        const btnNext = document.getElementById('btn-next-lesson');
        if (btnNext && nextItem) {
            btnNext.addEventListener('click', () => {
                    const alreadyDone = getCompletedLessons().includes(lesson.id);
                    if (lesson.id !== '6-1' && !alreadyDone) {
                        if (!currentLessonUnlockedToComplete) {
                            const motivo = remainingStudySeconds > 0
                                ? `Ainda faltam ${formatTimerMMSS(remainingStudySeconds)} de estudo/vídeo nesta aula para registrá-la como concluída.`
                                : `Responda todas as questões da Atividade de Fixação (${answeredQuizzesInCurrentLesson.size}/${totalQuizCount}) para concluir este módulo.`;
                            const avancarSemConcluir = confirm(`⚠️ Atenção: Esta aula ainda não foi marcada como concluída!\n\n${motivo}\n\nLembre-se: o Certificado só é liberado com 100% das aulas concluídas.\nDeseja avançar mesmo sem concluir esta aula agora?`);
                            if (!avancarSemConcluir) return;
                        } else {
                            toggleLessonCompleted(lesson.id, true);
                        }
                    }
                    loadLesson(nextItem.mod, nextItem.lesson);
                });
        }

        // Eventos do Quiz + Cálculo de Nota (0 a 100%, aprovação >= 70%) + Registro de KPI no Supabase
        if (lesson.quiz && lesson.quiz.length > 0) {
            const quizAttemptState = {}; // qIndex -> { checked, firstCorrect, lastCorrect }
            const modNumForQuiz = getModuleNumber(mod);

            // Se o aluno já obteve >= 70% anteriormente nesta atividade, libera conclusão
            if (typeof savedBestQuizScore === 'number' && savedBestQuizScore >= 70) {
                for (let qi = 0; qi < lesson.quiz.length; qi++) {
                    answeredQuizzesInCurrentLesson.add(qi);
                }
                refreshCompleteButtonUI();
            }

            const renderQuestionFeedback = (qIndex, isCorrect, explanation) => {
                const feedbackDiv = document.getElementById(`feedback-${qIndex}`);
                if (!feedbackDiv) return;
                feedbackDiv.className = 'quiz-feedback show';
                if (isCorrect) {
                    feedbackDiv.style.background = 'rgba(16, 185, 129, 0.1)';
                    feedbackDiv.style.color = '#10b981';
                    feedbackDiv.style.border = '1px solid #10b981';
                    feedbackDiv.innerHTML = `<h4><i class="fa-solid fa-circle-check"></i> Correto!</h4><p>${explanation || ''}</p>`;
                } else {
                    feedbackDiv.style.background = 'rgba(239, 68, 68, 0.1)';
                    feedbackDiv.style.color = '#ef4444';
                    feedbackDiv.style.border = '1px solid #ef4444';
                    feedbackDiv.innerHTML = `<h4><i class="fa-solid fa-circle-xmark"></i> Incorreto.</h4><p>Revise o conteúdo e tente novamente!</p>`;
                }
            };

            const finalizeAndRecordQuizScore = async () => {
                let firstTryHits = 0;
                let currentHits = 0;

                for (let qi = 0; qi < lesson.quiz.length; qi++) {
                    const selectedOption = document.querySelector(`input[name="q${qi}"]:checked`);
                    if (!selectedOption) {
                        alert(`Por favor, responda a questão ${qi + 1} antes de finalizar a atividade!`);
                        return;
                    }
                    const selectedVal = parseInt(selectedOption.value, 10);
                    const isCorrect = selectedVal === lesson.quiz[qi].correctAnswer;
                    if (!quizAttemptState[qi]) {
                        quizAttemptState[qi] = { checked: true, firstCorrect: isCorrect, lastCorrect: isCorrect };
                    } else {
                        quizAttemptState[qi].lastCorrect = isCorrect;
                    }
                    renderQuestionFeedback(qi, isCorrect, lesson.quiz[qi].explanation);
                    if (quizAttemptState[qi].firstCorrect) firstTryHits++;
                    if (isCorrect) currentHits++;
                }

                // Nota final baseada nos acertos da tentativa atual (0 a 100%)
                const scorePct = Math.round((currentHits / lesson.quiz.length) * 100);
                const approved = scorePct >= 70;
                const bestScore = saveBestQuizScore(lesson.id, scorePct);

                if (approved) {
                    for (let qi = 0; qi < lesson.quiz.length; qi++) {
                        answeredQuizzesInCurrentLesson.add(qi);
                    }
                    refreshCompleteButtonUI();
                }

                // Sincroniza quiz_scores em curso_prog_* e registra avaliação em curso_avaliacoes / curso_eval_*
                syncProgressToCloud(false);
                if (window.CourseBackend && window.CourseBackend.saveCourseEvaluation) {
                    window.CourseBackend.saveCourseEvaluation({
                        tipo: 'quiz',
                        modulo: modNumForQuiz,
                        aula_id: lesson.id,
                        quiz_nota: scorePct
                    }).catch(() => {});
                }

                const resultBanner = document.getElementById('quiz-result-banner');
                if (resultBanner) {
                    resultBanner.style.display = 'block';
                    resultBanner.className = `quiz-result-banner ${approved ? 'approved' : 'failed'}`;
                    if (approved) {
                        resultBanner.innerHTML = `
                            <div class="quiz-result-row">
                                <div>
                                    <h4>✅ Aprovado com ${scorePct}%! (${currentHits}/${lesson.quiz.length} acertos)</h4>
                                    <p>Excelente desempenho! Sua melhor nota (${bestScore}%) foi registrada na sua conta e a conclusão da atividade está liberada.</p>
                                </div>
                            </div>
                        `;
                    } else {
                        resultBanner.innerHTML = `
                            <div class="quiz-result-row">
                                <div>
                                    <h4>⚠️ Nota obtida: ${scorePct}% (${currentHits}/${lesson.quiz.length} acertos)</h4>
                                    <p>O aproveitamento mínimo recomendado é <strong>70%</strong>. Revise as questões destacadas e refaça a atividade!</p>
                                </div>
                                <button type="button" id="btn-retry-quiz" class="btn btn-primary btn-sm">
                                    <i class="fa-solid fa-rotate-left"></i> Refazer Atividade
                                </button>
                            </div>
                        `;
                        const retryBtn = document.getElementById('btn-retry-quiz');
                        if (retryBtn) {
                            retryBtn.addEventListener('click', () => {
                                Object.keys(quizAttemptState).forEach(k => delete quizAttemptState[k]);
                                answeredQuizzesInCurrentLesson.clear();
                                for (let qi = 0; qi < lesson.quiz.length; qi++) {
                                    document.querySelectorAll(`input[name="q${qi}"]`).forEach(inp => { inp.checked = false; });
                                    const fb = document.getElementById(`feedback-${qi}`);
                                    if (fb) {
                                        fb.className = 'quiz-feedback';
                                        fb.innerHTML = '';
                                        fb.removeAttribute('style');
                                    }
                                }
                                resultBanner.style.display = 'none';
                                refreshCompleteButtonUI();
                                const qc = document.getElementById('lesson-quiz-container');
                                if (qc) qc.scrollIntoView({ behavior: 'smooth', block: 'start' });
                            });
                        }
                    }
                }
            };

            document.querySelectorAll('.check-answer-btn').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const qIndex = parseInt(e.currentTarget.getAttribute('data-qindex'), 10);
                    const qData = lesson.quiz[qIndex];
                    const selectedOption = document.querySelector(`input[name="q${qIndex}"]:checked`);

                    if (!selectedOption) {
                        alert("Por favor, selecione uma opção!");
                        return;
                    }

                    const selectedVal = parseInt(selectedOption.value, 10);
                    const isCorrect = selectedVal === qData.correctAnswer;
                    if (!quizAttemptState[qIndex]) {
                        quizAttemptState[qIndex] = { checked: true, firstCorrect: isCorrect, lastCorrect: isCorrect };
                    } else {
                        quizAttemptState[qIndex].lastCorrect = isCorrect;
                    }

                    renderQuestionFeedback(qIndex, isCorrect, qData.explanation);

                    if (isCorrect) {
                        answeredQuizzesInCurrentLesson.add(qIndex);
                        refreshCompleteButtonUI();
                    }

                    // Se todas as questões já foram respondidas e verificadas, calcula e registra a nota automaticamente
                    if (Object.keys(quizAttemptState).length === lesson.quiz.length) {
                        finalizeAndRecordQuizScore();
                    }
                });
            });

            const btnFinishQuiz = document.getElementById('btn-finish-quiz');
            if (btnFinishQuiz) {
                btnFinishQuiz.addEventListener('click', () => {
                    finalizeAndRecordQuizScore();
                });
            }
        }

        // Checkout Integrado Mercado Pago + Loja (Módulo 6)
        initCertificateCheckout();

        // Rola o conteúdo para o topo tanto no desktop (.content-wrapper) quanto no mobile (window)
        if (contentWrapper) contentWrapper.scrollTo(0, 0);
        window.scrollTo(0, 0);
    }

    let pixPollingInterval = null;
    const STORAGE_CERT_ORDER_KEY = `tagsinfor_cert_order${studentKeySuffix}`;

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
        const overviewBox = document.getElementById('cert-tiers-progress-overview');
        const gateBox = document.getElementById('cert-selected-tier-gate');
        const submitBtn = document.getElementById('btn-gerar-pix');

        // Mapa dos pagamentos e pedidos por faixa (CERT_20H, CERT_40H, CERT_75H)
        let paidTiersMap = { CERT_20H: null, CERT_40H: null, CERT_75H: null };
        let pendingOrdersByTier = { CERT_20H: null, CERT_40H: null, CERT_75H: null };

        // Seleciona automaticamente o maior certificado que o aluno já desbloqueou pelo estudo!
        // - Se concluiu todo o curso (75h) -> seleciona CERT_75H (3º Certificado)
        // - Se concluiu o Módulo 3 / Aula 5 do Módulo 3 (40h) -> seleciona CERT_40H (2º Certificado)
        // - Caso contrário -> seleciona CERT_20H (1º Certificado)
        let selectedTierId = 'CERT_20H';
        if (getTierProgressInfo('CERT_75H').isStudyComplete) {
            selectedTierId = 'CERT_75H';
        } else if (getTierProgressInfo('CERT_40H').isStudyComplete) {
            selectedTierId = 'CERT_40H';
        }

        const loggedStudent = window.CourseBackend ? window.CourseBackend.getCurrentStudent() : null;
        const loggedCleanCpf = String((loggedStudent && loggedStudent.cpf) || '').replace(/\D/g, '');
        const loggedCleanEmail = String((loggedStudent && loggedStudent.email) || '').trim().toLowerCase();

        // Verifica se um pedido salvo no navegador pertence realmente ao aluno logado atual
        function isOrderOwnedByLoggedStudent(orderObj) {
            if (!orderObj || !orderObj.pedido_id) return false;
            if (!loggedStudent) return true;
            const ordCpf = String(orderObj.cpf || '').replace(/\D/g, '');
            const ordEmail = String(orderObj.email || '').trim().toLowerCase();
            if (loggedCleanCpf && ordCpf && loggedCleanCpf !== ordCpf) return false;
            if (!loggedCleanCpf && loggedCleanEmail && ordEmail && loggedCleanEmail !== ordEmail) return false;
            return true;
        }

        try {
            // Limpa eventual chave legada global sem sufixo se pertencer a outro CPF
            const legacyRaw = localStorage.getItem('tagsinfor_cert_order');
            if (legacyRaw) {
                const legacyParsed = JSON.parse(legacyRaw);
                if (!isOrderOwnedByLoggedStudent(legacyParsed)) {
                    localStorage.removeItem('tagsinfor_cert_order');
                }
            }

            const localSaved = JSON.parse(localStorage.getItem(STORAGE_CERT_ORDER_KEY) || 'null');
            if (isOrderOwnedByLoggedStudent(localSaved) && localSaved.opcao_id) {
                if (localSaved.status_pagamento === 'pago') {
                    paidTiersMap[localSaved.opcao_id] = localSaved;
                } else {
                    pendingOrdersByTier[localSaved.opcao_id] = localSaved;
                }
            } else if (localSaved) {
                localStorage.removeItem(STORAGE_CERT_ORDER_KEY);
            }
        } catch (e) {}

        function syncSelectedCardVisual(tierId) {
            selectedTierId = tierId;
            const hiddenIn = document.getElementById('cert-selected-opcao-input');
            if (hiddenIn) hiddenIn.value = tierId;
            root.querySelectorAll('.cert-option-card').forEach(c => {
                const isTarget = c.getAttribute('data-option') === tierId;
                c.classList.toggle('active', isTarget);
                const r = c.querySelector('input[type="radio"]');
                if (r) r.checked = isTarget;
            });
        }

        syncSelectedCardVisual(selectedTierId);

        // Adiciona caixa de Declaração de Conclusão se ainda não existir
        if (form && !document.getElementById('cert-self-confirm-box')) {
            const confirmDiv = document.createElement('div');
            confirmDiv.id = 'cert-self-confirm-box';
            confirmDiv.className = 'cert-self-confirm-box';
            confirmDiv.innerHTML = `
                <label class="cert-self-confirm-label">
                    <input type="checkbox" id="cert-confirm-progress-chk" required>
                    <div>
                        <strong id="cert-confirm-title">✅ Declaração de Conclusão do Aluno</strong>
                        <span id="cert-confirm-desc">Confirmo que assisti às aulas, estudei as apostilas e concluí todas as atividades exigidas para a carga horária deste certificado.</span>
                    </div>
                </label>
            `;
            if (submitBtn && submitBtn.parentNode) {
                submitBtn.parentNode.insertBefore(confirmDiv, submitBtn);
            }
        }

        function renderTiersAndGateUI() {
            const confirmBox = document.getElementById('cert-self-confirm-box');
            const confirmChk = document.getElementById('cert-confirm-progress-chk');

            // 1. Atualiza o status visual nos 3 cards (CERT_20H, CERT_40H, CERT_75H)
            ['CERT_20H', 'CERT_40H', 'CERT_75H'].forEach(tId => {
                const info = getTierProgressInfo(tId);
                const isPaid = Boolean(paidTiersMap[tId]);
                const isPublished = isTierContentPublished(tId);
                const statusEl = document.getElementById(`tier-status-${tId}`);
                if (!statusEl) return;

                if (isPaid && info.isStudyComplete) {
                    statusEl.className = 'cert-option-status unlocked';
                    statusEl.innerHTML = `<i class="fa-solid fa-circle-check"></i> PAGO + ${info.done}/${info.total} atividades (Liberado!)`;
                } else if (isPaid && !info.isStudyComplete) {
                    statusEl.className = 'cert-option-status paid-waiting';
                    statusEl.innerHTML = isPublished
                        ? `<i class="fa-solid fa-lock"></i> PAGO • Faltam ${info.pendingCount} atividades (${info.done}/${info.total})`
                        : `<i class="fa-solid fa-rocket"></i> PAGO • Aulas restantes chegando em breve`;
                } else if (!isPublished) {
                    statusEl.className = 'cert-option-status soon';
                    statusEl.innerHTML = `<i class="fa-solid fa-rocket"></i> Em breve • Próxima atualização`;
                } else if (!isPaid && info.isStudyComplete) {
                    statusEl.className = 'cert-option-status study-done';
                    statusEl.innerHTML = `<i class="fa-solid fa-check"></i> Atividades concluídas (${info.done}/${info.total}) • Falta pagar`;
                } else {
                    statusEl.className = 'cert-option-status pending';
                    statusEl.innerHTML = `<i class="fa-solid fa-clock"></i> Progresso: ${info.done}/${info.total} atividades`;
                }
            });

            // 2. Painel superior resumindo o progresso por módulo (destacando o que já está liberado vs em breve)
            if (overviewBox) {
                const completed = getCompletedLessons();
                let modsHtml = '';
                basicCourseData.modules.forEach(mod => {
                    if (mod.id === 6 || (mod.lessons && mod.lessons[0] && mod.lessons[0].id === '6-1')) return;
                    const modLessons = mod.lessons || [];
                    const availInMod = modLessons.filter(l => isLessonAvailable(l.id));
                    const modDone = availInMod.filter(l => completed.includes(l.id)).length;

                    let statusLabel = '';
                    let rowClass = 'pending';
                    let rowIcon = 'fa-clock';

                    if (availInMod.length === 0) {
                        statusLabel = '🚀 Em breve (Próxima atualização)';
                        rowClass = 'soon';
                        rowIcon = 'fa-rocket';
                    } else if (availInMod.length < modLessons.length) {
                        const doneAvail = modDone === availInMod.length;
                        statusLabel = `${modDone}/${availInMod.length} aulas liberadas concluídas • Restante em breve`;
                        rowClass = doneAvail ? 'done' : 'pending';
                        rowIcon = doneAvail ? 'fa-circle-check' : 'fa-clock';
                    } else {
                        const isModComplete = modDone === modLessons.length;
                        statusLabel = `${modDone}/${modLessons.length} atividades (${isModComplete ? 'Concluído ✓' : `Faltam ${modLessons.length - modDone}`})`;
                        rowClass = isModComplete ? 'done' : 'pending';
                        rowIcon = isModComplete ? 'fa-circle-check' : 'fa-clock';
                    }

                    modsHtml += `
                        <div class="cert-lock-mod-row ${rowClass}">
                            <div>
                                <i class="fa-solid ${rowIcon}"></i>
                                <strong>${mod.title}</strong>
                            </div>
                            <span>${statusLabel}</span>
                        </div>
                    `;
                });

                const availTotal = availableTrackableLessons.length;
                const availDone = availableTrackableLessons.filter(item => completed.includes(item.lesson.id)).length;
                const availPct = availTotal > 0 ? Math.round((availDone / availTotal) * 100) : 0;

                overviewBox.innerHTML = `
                    ${hasUpcomingUpdates ? `
                        <div class="cert-update-notice-banner">
                            <i class="fa-solid fa-rocket"></i>
                            <div>
                                <strong>Curso em Atualização Contínua!</strong>
                                <span>Atualmente estão liberadas as <strong>${availTotal} primeiras atividades</strong> (Módulo 1 completo + Módulo 2 até a Aula 04). Assim que as novas aulas entrarem no ar, os certificados de 20h, 40h e 75h serão desbloqueados automaticamente!</span>
                            </div>
                        </div>
                    ` : ''}
                    <div class="cert-lock-progress-card" style="margin-bottom: 24px;">
                        <div class="d-flex justify-between fw-600" style="font-size: 13px; margin-bottom: 8px;">
                            <span>${hasUpcomingUpdates ? 'SEU PROGRESSO NAS AULAS LIBERADAS ATUALMENTE' : 'SEU PROGRESSO NAS ATIVIDADES DO CURSO'}</span>
                            <span style="color: var(--accent-color);">${availDone} de ${availTotal} concluídas (${availPct}%)</span>
                        </div>
                        <div class="progress-bar-container" style="height: 10px; margin-bottom: 14px;">
                            <div class="progress-bar-fill" style="width: ${availPct}%;"></div>
                        </div>
                        <div class="cert-lock-modules-list">
                            ${modsHtml}
                        </div>
                    </div>
                `;
            }

            // 3. Padronização das situações para a opção selecionada (20h, 40h ou 75h):
            const selInfo = getTierProgressInfo(selectedTierId);
            const selPaidOrder = paidTiersMap[selectedTierId];
            const selIsPublished = isTierContentPublished(selectedTierId);

            // CASO 0: Aulas necessárias para este certificado ainda estão em produção (Em breve) e o aluno NÃO pagou ainda
            if (!selIsPublished && !selPaidOrder) {
                const targetAvail = getFirstPendingAvailableLesson();
                if (gateBox) {
                    gateBox.innerHTML = `
                        <div class="cert-gate-alert coming-soon-tier">
                            <div>
                                <h4>🚀 Certificado de ${selInfo.tier.hoursLabel} — Disponível na Próxima Atualização!</h4>
                                <p>
                                    Estamos finalizando as próximas aulas necessárias para a emissão do <strong>${selInfo.tier.titulo}</strong> (${selInfo.tier.descModulos}).
                                    Enquanto isso, aproveite <strong>100% gratuitamente</strong> o Módulo 1 completo e as Aulas 01 a 06 do Módulo 2 — onde o <strong>Certificado de 20 Horas</strong> já está liberado! Assim que as novas aulas forem publicadas, esta faixa também será liberada automaticamente.
                                </p>
                            </div>
                            <button type="button" id="btn-gate-study-avail" class="btn btn-primary">
                                <i class="fa-solid fa-play"></i> Estudar Aulas Liberadas
                            </button>
                        </div>
                    `;
                    const btnAvail = document.getElementById('btn-gate-study-avail');
                    if (btnAvail && targetAvail) {
                        btnAvail.addEventListener('click', () => loadLesson(targetAvail.mod, targetAvail.lesson));
                    }
                }
                if (confirmBox) confirmBox.style.display = 'none';
                if (confirmChk) confirmChk.required = false;
                if (submitBtn) {
                    submitBtn.disabled = true;
                    submitBtn.innerHTML = `<i class="fa-solid fa-rocket"></i> Em breve — Liberado na próxima atualização das aulas`;
                }
                return;
            }

            // CASO A: JÁ PAGOU esta faixa E JÁ CONCLUIU as atividades desta faixa -> LIBERA A SOLICITAÇÃO DO CERTIFICADO!
            if (selPaidOrder && selInfo.isStudyComplete) {
                if (gateBox) {
                    gateBox.innerHTML = `
                        <div class="cert-gate-alert unlocked">
                            <div>
                                <h4>🎉 Pagamento Confirmado (Pedido #${selPaidOrder.pedido_id}) + Requisitos de ${selInfo.tier.hoursLabel} Concluídos!</h4>
                                <p>Observação: <strong>PAGAMENTO JÁ CONFIRMADO</strong> e todas as <strong>${selInfo.total} atividades</strong> (${selInfo.tier.descModulos}) foram concluídas. Sua opção de solicitar o certificado está liberada abaixo!</p>
                            </div>
                            <button type="button" id="btn-open-unlocked-cert" class="btn btn-success">
                                <i class="fa-solid fa-award"></i> Solicitar Emissão do Certificado de ${selInfo.tier.hoursLabel}
                            </button>
                        </div>
                    `;
                    const btnOpenCert = document.getElementById('btn-open-unlocked-cert');
                    if (btnOpenCert) {
                        btnOpenCert.addEventListener('click', () => {
                            showPaidScreen({
                                ...selPaidOrder,
                                opcao_id: selectedTierId,
                                titulo: selInfo.tier.titulo,
                                valor: selPaidOrder.valor || selInfo.tier.valor,
                                nome: (loggedStudent && loggedStudent.nome) || document.getElementById('cert-nome')?.value || 'Aluno',
                                cpf: (loggedStudent && loggedStudent.cpf) || document.getElementById('cert-cpf')?.value || '',
                                email: (loggedStudent && loggedStudent.email) || document.getElementById('cert-email')?.value || '',
                                telefone: (loggedStudent && loggedStudent.telefone) || document.getElementById('cert-telefone')?.value || ''
                            });
                        });
                    }
                }
                if (confirmBox) confirmBox.style.display = 'none';
                if (confirmChk) confirmChk.required = false;
                if (submitBtn) {
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = `<i class="fa-solid fa-award"></i> Pagamento Confirmado — Solicitar Meu Certificado de ${selInfo.tier.hoursLabel}`;
                }
                return;
            }

            // CASO B: JÁ PAGOU esta faixa, MAS AINDA FALTAM ATIVIDADES desta faixa -> Mostra que já está PAGO, mas bloqueia a solicitação até concluir as atividades!
            if (selPaidOrder && !selInfo.isStudyComplete) {
                if (gateBox) {
                    gateBox.innerHTML = `
                        <div class="cert-gate-alert paid-locked">
                            <div>
                                <h4>✅ PAGAMENTO CONFIRMADO (Pedido #${selPaidOrder.pedido_id}) — 🔒 Conclua as atividades para Solicitar o Certificado</h4>
                                <p>Observação: O seu <strong>${selInfo.tier.titulo}</strong> já consta como <strong>PAGO</strong>! Para liberar o botão de solicitar a emissão do certificado de <strong>${selInfo.tier.hoursLabel}</strong>, conclua as atividades restantes de <strong>${selInfo.tier.descModulos}</strong>. Progresso atual: <strong>${selInfo.done} de ${selInfo.total} concluídas</strong> (faltam ${selInfo.pendingCount}).</p>
                            </div>
                            <button type="button" id="btn-gate-continue-study" class="btn btn-primary">
                                <i class="fa-solid fa-play"></i> Continuar Estudos (${selInfo.nextPending ? selInfo.nextPending.lesson.title.split(':')[0] : 'Próxima Aula'})
                            </button>
                        </div>
                    `;
                    const btnCont = document.getElementById('btn-gate-continue-study');
                    if (btnCont && selInfo.nextPending) {
                        btnCont.addEventListener('click', () => loadLesson(selInfo.nextPending.mod, selInfo.nextPending.lesson));
                    }
                }
                if (confirmBox) confirmBox.style.display = 'none';
                if (confirmChk) confirmChk.required = false;
                if (submitBtn) {
                    submitBtn.disabled = true;
                    submitBtn.innerHTML = `<i class="fa-solid fa-lock"></i> Já Pago (Pedido #${selPaidOrder.pedido_id}) • Conclua mais ${selInfo.pendingCount} atividade(s) para Solicitar o Certificado`;
                }
                return;
            }

            // CASO C: AINDA NÃO PAGOU esta faixa e AINDA NÃO CONCLUIU as atividades desta faixa:
            // Permite que o aluno PAGUE agora se for a escolha dele, avisando que a solicitação do certificado será liberada quando ele concluir as atividades!
            if (!selInfo.isStudyComplete) {
                if (gateBox) {
                    gateBox.innerHTML = `
                        <div class="cert-gate-alert locked">
                            <div>
                                <h4>💳 Pagamento Disponível (${selInfo.tier.hoursLabel}) • ⏳ Progresso de Estudo: ${selInfo.done}/${selInfo.total} atividades</h4>
                                <p>Você já pode realizar o pagamento do <strong>${selInfo.tier.titulo} (R$ ${selInfo.tier.valor.toFixed(2).replace('.', ',')})</strong> agora se desejar! A emissão do certificado de <strong>${selInfo.tier.hoursLabel}</strong> será liberada assim que o pagamento for confirmado e você concluir <strong>${selInfo.tier.descModulos}</strong> (faltam ${selInfo.pendingCount} atividades).</p>
                            </div>
                            <button type="button" id="btn-gate-go-study" class="btn btn-secondary">
                                <i class="fa-solid fa-play"></i> Ir Estudar (${selInfo.nextPending ? selInfo.nextPending.lesson.title.split(':')[0] : 'Aulas'})
                            </button>
                        </div>
                    `;
                    const btnGo = document.getElementById('btn-gate-go-study');
                    if (btnGo && selInfo.nextPending) {
                        btnGo.addEventListener('click', () => loadLesson(selInfo.nextPending.mod, selInfo.nextPending.lesson));
                    }
                }
                if (confirmBox) confirmBox.style.display = 'none';
                if (confirmChk) confirmChk.required = false;
                if (submitBtn) {
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = `<i class="fa-solid fa-credit-card"></i> Pagar R$ ${selInfo.tier.valor.toFixed(2).replace('.', ',')} Agora (${selInfo.tier.titulo})`;
                }
                return;
            }

            // CASO D: AINDA NÃO PAGOU esta faixa, mas JÁ CONCLUIU 100% das atividades desta faixa!
            if (gateBox) {
                gateBox.innerHTML = `
                    <div class="cert-gate-alert ready-to-pay">
                        <div>
                            <h4>✅ Atividades de ${selInfo.tier.hoursLabel} Concluídas (${selInfo.done}/${selInfo.total})! Falta apenas o Pagamento</h4>
                            <p>Você já cumpriu todos os requisitos de estudo (${selInfo.tier.descModulos}). Realize o pagamento de <strong>R$ ${selInfo.tier.valor.toFixed(2).replace('.', ',')}</strong> abaixo para liberar imediatamente a solicitação do seu <strong>${selInfo.tier.titulo}</strong>!</p>
                        </div>
                    </div>
                `;
            }
            if (confirmBox) {
                confirmBox.style.display = 'block';
                const cTitle = document.getElementById('cert-confirm-title');
                const cDesc = document.getElementById('cert-confirm-desc');
                if (cTitle) cTitle.textContent = `✅ Declaração de Conclusão — ${selInfo.tier.hoursLabel} (${selInfo.done}/${selInfo.total} atividades concluídas)`;
                if (cDesc) cDesc.textContent = `Confirmo que concluí todas as atividades referentes a ${selInfo.tier.descModulos} e desejo realizar o pagamento para liberar meu Certificado de ${selInfo.tier.hoursLabel}.`;
            }
            if (confirmChk) confirmChk.required = true;
            if (submitBtn) {
                submitBtn.disabled = false;
                submitBtn.innerHTML = `<i class="fa-solid fa-lock-open"></i> Pagar R$ ${selInfo.tier.valor.toFixed(2).replace('.', ',')} e Liberar Certificado de ${selInfo.tier.hoursLabel}`;
            }
        }

        // Seleção visual dos cards de carga horária (20h, 40h, 75h) — sempre visíveis no topo
        root.querySelectorAll('.cert-option-card').forEach(card => {
            card.addEventListener('click', () => {
                const targetTier = card.getAttribute('data-option') || 'CERT_20H';
                stopPixPolling();
                syncSelectedCardVisual(targetTier);
                renderTiersAndGateUI();

                // Se já está pago e com estudo concluído para esta faixa, mostra direto a tela de solicitação liberada!
                const tInfo = getTierProgressInfo(targetTier);
                if (paidTiersMap[targetTier] && tInfo.isStudyComplete) {
                    showPaidScreen({
                        ...paidTiersMap[targetTier],
                        opcao_id: targetTier,
                        titulo: tInfo.tier.titulo,
                        valor: paidTiersMap[targetTier].valor || tInfo.tier.valor,
                        nome: (loggedStudent && loggedStudent.nome) || document.getElementById('cert-nome')?.value || 'Aluno',
                        cpf: (loggedStudent && loggedStudent.cpf) || document.getElementById('cert-cpf')?.value || '',
                        email: (loggedStudent && loggedStudent.email) || document.getElementById('cert-email')?.value || '',
                        telefone: (loggedStudent && loggedStudent.telefone) || document.getElementById('cert-telefone')?.value || ''
                    });
                } else if (pendingOrdersByTier[targetTier] && !paidTiersMap[targetTier]) {
                    showPixScreen(pendingOrdersByTier[targetTier]);
                    checkOrderStatus(pendingOrdersByTier[targetTier], false);
                } else {
                    pixStep.style.display = 'none';
                    paidStep.style.display = 'none';
                    formStep.style.display = 'block';
                }
            });
        });

        // Renderiza imediatamente e também consulta pagamentos do aluno no Supabase (public.pedidos)
        renderTiersAndGateUI();
        if (window.CourseBackend) {
            window.CourseBackend.checkCourseAccess().then(access => {
                if (access && access.paid_tiers) {
                    Object.keys(access.paid_tiers).forEach(k => {
                        if (access.paid_tiers[k]) paidTiersMap[k] = access.paid_tiers[k];
                    });
                    renderTiersAndGateUI();
                    const selInfoNow = getTierProgressInfo(selectedTierId);
                    if (paidTiersMap[selectedTierId] && selInfoNow.isStudyComplete) {
                        showPaidScreen(paidTiersMap[selectedTierId]);
                    }
                }
            }).catch(() => {});
        }

        // Seleção visual da forma de pagamento (PIX vs Cartão até 2x)
        root.querySelectorAll('.cert-method-card').forEach(card => {
            card.addEventListener('click', () => {
                root.querySelectorAll('.cert-method-card').forEach(c => c.classList.remove('active'));
                card.classList.add('active');
                const radio = card.querySelector('input[type="radio"]');
                if (radio) radio.checked = true;
            });
        });

        // Máscara simples de CPF ao digitar (centralizada em config.js)
        const cpfInput = document.getElementById('cert-cpf');
        if (cpfInput) {
            cpfInput.addEventListener('input', (e) => {
                if (window.CourseBackend && window.CourseBackend.formatCpfTyping) {
                    e.target.value = window.CourseBackend.formatCpfTyping(e.target.value);
                }
            });
        }

        // Preenche automaticamente os dados do aluno autenticado (Conta Única Loja/Curso)
        if (loggedStudent) {
            const nomeIn = document.getElementById('cert-nome');
            const telIn = document.getElementById('cert-telefone');
            const emailIn = document.getElementById('cert-email');
            if (nomeIn && loggedStudent.nome) nomeIn.value = loggedStudent.nome;
            if (cpfInput && loggedStudent.cpf) {
                cpfInput.value = loggedStudent.cpf;
                cpfInput.dispatchEvent(new Event('input'));
            }
            if (telIn && loggedStudent.telefone) telIn.value = loggedStudent.telefone;
            if (emailIn && loggedStudent.email) emailIn.value = loggedStudent.email;
        }

        function showPaidScreen(orderData) {
            stopPixPolling();
            const tierId = orderData.opcao_id || selectedTierId || 'CERT_20H';
            const tierProgress = getTierProgressInfo(tierId);
            paidTiersMap[tierId] = orderData;
            syncSelectedCardVisual(tierId);
            renderTiersAndGateUI();

            // Só exibe a tela final de Solicitar Certificado se o aluno TAMBÉM já tiver concluído as atividades daquela carga horária!
            if (!tierProgress.isStudyComplete) {
                pixStep.style.display = 'none';
                paidStep.style.display = 'none';
                formStep.style.display = 'block';
                return;
            }

            formStep.style.display = 'none';
            pixStep.style.display = 'none';
            paidStep.style.display = 'block';

            // O titular do certificado é SEMPRE o aluno logado na conta (independentemente de quem foi o titular do cartão no Mercado Pago)
            const stName = (loggedStudent && loggedStudent.nome) || orderData.nome || document.getElementById('cert-nome')?.value || 'Aluno';
            const stCpf = (loggedStudent && loggedStudent.cpf) || orderData.cpf || document.getElementById('cert-cpf')?.value || '-';
            const stCpfFmt = (stCpf && stCpf !== '-' && window.CourseBackend && window.CourseBackend.formatCpfMask)
                ? window.CourseBackend.formatCpfMask(stCpf)
                : stCpf;
            const stEmail = (loggedStudent && loggedStudent.email) || orderData.email || document.getElementById('cert-email')?.value || '-';
            const stTel = (loggedStudent && loggedStudent.telefone) || orderData.telefone || document.getElementById('cert-telefone')?.value || '-';
            const certTitle = orderData.titulo || orderData.carga_horaria || tierProgress.tier.titulo;
            const valPago = Number(orderData.valor || tierProgress.tier.valor || 0);
            const valFmt = formatCurrencyBRL(valPago);
            const tagHorasCode = tierId === 'CERT_20H' ? '20H' : tierId === 'CERT_40H' ? '40H' : '75H';
            const codVal = orderData.pedido_id
                ? `TAGS-${tagHorasCode}-${orderData.pedido_id}`
                : (orderData.codigo_validacao || 'TAGS-OK');
            const progTxt = `${tierProgress.done}/${tierProgress.total} atividades concluídas (${tierProgress.tier.descModulos})`;

            document.getElementById('paid-order-id').textContent = `#${orderData.pedido_id}`;
            document.getElementById('paid-cert-title').textContent = `${certTitle} (${valFmt})`;
            document.getElementById('paid-student-name').textContent = `${stName} (CPF: ${stCpfFmt})`;
            document.getElementById('paid-validation-code').textContent = codVal;
            const progEl = document.getElementById('paid-progress-info');
            if (progEl) progEl.textContent = progTxt;

            // Atualiza o card permanente do certificado na conta do aluno
            const prevTitle = document.getElementById('saved-cert-preview-title');
            const prevMeta = document.getElementById('saved-cert-preview-meta');
            if (prevTitle) prevTitle.textContent = `${certTitle} (${tierProgress.tier.hoursLabel})`;
            if (prevMeta) prevMeta.textContent = `Aluno(a): ${stName} • CPF: ${stCpfFmt} • Registro: ${codVal}`;

            // Se o Admin tiver colado um link externo no campo Rastreio/Obs do Pedido na Loja, exibe o botão extra
            const customLinkBox = document.getElementById('admin-custom-cert-link-box');
            const customLinkBtn = document.getElementById('btn-admin-custom-cert');
            if (customLinkBox && customLinkBtn && orderData.link_arquivo_admin && String(orderData.link_arquivo_admin).startsWith('http')) {
                customLinkBtn.href = orderData.link_arquivo_admin;
                customLinkBox.style.display = 'block';
            } else if (customLinkBox) {
                customLinkBox.style.display = 'none';
            }

            // Botão para Abrir / Baixar o Certificado Oficial PRO (Frente e Verso A4 com Selo Dourado e QR Code) a qualquer momento
            const btnOpenPdf = document.getElementById('btn-open-pdf-cert');
            if (btnOpenPdf) {
                const dataEmissaoManaus = window.CourseBackend && window.CourseBackend.formatManausDate
                    ? window.CourseBackend.formatManausDate(orderData.data_compra || new Date())
                    : (orderData.data_compra ? new Date(orderData.data_compra) : new Date())
                        .toLocaleDateString('pt-BR', { timeZone: 'America/Manaus', day: '2-digit', month: 'long', year: 'numeric' });
                const cargaUpper = `${tierProgress.tier.hoursLabel.toUpperCase()}`;

                // Garante que o registro oficial já exista no Supabase para o QR Code de validação e Modo Aluno funcionarem 24h
                if (window.CourseBackend && window.CourseBackend.saveOfficialCertificate) {
                    window.CourseBackend.saveOfficialCertificate({
                        codigo: codVal,
                        pedido_id: orderData.pedido_id,
                        tier_id: tierId,
                        nome: stName,
                        cpf: stCpf,
                        email: stEmail,
                        telefone: stTel,
                        curso: 'Informática Básica',
                        carga_horaria: cargaUpper,
                        instrutor: 'Ricardo Matos Campos',
                        data_emissao: dataEmissaoManaus
                    }).catch(() => {});
                }

                btnOpenPdf.onclick = () => {
                    const qs = `id=${encodeURIComponent(codVal)}&nome=${encodeURIComponent(stName)}&cpf=${encodeURIComponent(stCpf)}&carga=${encodeURIComponent(cargaUpper)}&data=${encodeURIComponent(dataEmissaoManaus)}`;
                    const urlCertPro = window.CourseBackend && window.CourseBackend.pageUrl
                        ? window.CourseBackend.pageUrl('certificado', qs)
                        : `/certificado?${qs}`;
                    window.open(urlCertPro, '_blank');
                };
            }

            // Texto completo padronizado com solicitação + observação de pagamento confirmado
            const fullMessageText = [
                `🎓 *SOLICITAÇÃO DE CERTIFICADO + CONFIRMAÇÃO DE PAGAMENTO*`,
                ``,
                `✅ *Observação de Pagamento:* PAGO E CONFIRMADO (Mercado Pago)`,
                `🧾 *Número do Pedido na Loja:* #${orderData.pedido_id}`,
                `💰 *Valor Confirmado:* ${valFmt}`,
                `📜 *Certificado Solicitado:* ${certTitle} (${tierProgress.tier.hoursLabel})`,
                `📊 *Progresso Cumprido:* ${progTxt}`,
                `🔐 *Código de Validação:* ${codVal}`,
                ``,
                `👤 *Dados do Aluno para Emissão:*`,
                `• *Nome:* ${stName}`,
                `• *CPF:* ${stCpfFmt}`,
                `• *WhatsApp:* ${stTel}`,
                `• *E-mail:* ${stEmail}`,
                ``,
                `Solicito a emissão e envio do meu Certificado Oficial!`
            ].join('\n');

            // 1. Link WhatsApp Oficial (92 99490-1349)
            const wppBtn = document.getElementById('btn-wpp-paid');
            if (wppBtn) {
                wppBtn.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(fullMessageText)}`;
            }

            // 2. Link E-mail Oficial (rmc.tec.cia@gmail.com) + Disparo Automático
            const emailBtn = document.getElementById('btn-email-paid');
            const mailSubject = `SOLICITAÇÃO DE CERTIFICADO PAGO (${tierProgress.tier.hoursLabel}) - Pedido #${orderData.pedido_id} - ${stName}`;
            const mailBody = fullMessageText.replace(/\*/g, '');
            if (emailBtn) {
                emailBtn.href = `mailto:${ADMIN_EMAIL}?subject=${encodeURIComponent(mailSubject)}&body=${encodeURIComponent(mailBody)}`;
            }

            // 3. Dispara automaticamente para você (Supabase + Google Apps Script rmc.tec.cia@gmail.com) uma vez por pedido liberado
            const autoSentKey = `tagsinfor_auto_notified_${orderData.pedido_id}_${tierId}`;
            const payloadNotify = {
                pedido_id: orderData.pedido_id,
                payment_id: orderData.payment_id,
                codigo_validacao: codVal,
                titulo: certTitle,
                hours_label: tierProgress.tier.hoursLabel,
                valor: valPago,
                nome: stName,
                cpf: stCpf,
                email: stEmail,
                telefone: stTel,
                progresso_texto: progTxt
            };

            if (!localStorage.getItem(autoSentKey) && window.CourseBackend && window.CourseBackend.notifyAdminCertificateRequest) {
                localStorage.setItem(autoSentKey, 'true');
                window.CourseBackend.notifyAdminCertificateRequest(payloadNotify).catch(() => {});
            }

            const btnResend = document.getElementById('btn-resend-auto-notify');
            if (btnResend) {
                btnResend.onclick = async () => {
                    btnResend.disabled = true;
                    btnResend.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> Enviando alerta automático...`;
                    if (window.CourseBackend && window.CourseBackend.notifyAdminCertificateRequest) {
                        await window.CourseBackend.notifyAdminCertificateRequest(payloadNotify);
                    }
                    btnResend.innerHTML = `<i class="fa-solid fa-check"></i> Solicitação enviada automaticamente para rmc.tec.cia@gmail.com!`;
                    setTimeout(() => {
                        btnResend.disabled = false;
                        btnResend.innerHTML = `<i class="fa-solid fa-bell"></i> Reenviar Alerta Automático ao Professor`;
                    }, 3500);
                };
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
                    } catch (e) { }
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
                } catch (e) { }
            });
        }

        // Botões para trocar opção / novo pedido
        const resetOrder = () => {
            stopPixPolling();
            try { localStorage.removeItem(STORAGE_CERT_ORDER_KEY); } catch (e) { }
            pixStep.style.display = 'none';
            paidStep.style.display = 'none';
            formStep.style.display = 'block';
        };

        const btnResetPix = document.getElementById('btn-reset-pix');
        if (btnResetPix) btnResetPix.addEventListener('click', resetOrder);

        const btnNewCert = document.getElementById('btn-new-cert-order');
        if (btnNewCert) btnNewCert.addEventListener('click', resetOrder);

        // Restaura pedido em andamento APENAS se for da mesma faixa selecionada E pertencer ao aluno logado atual!
        try {
            const savedOrder = JSON.parse(localStorage.getItem(STORAGE_CERT_ORDER_KEY) || 'null');
            if (isOrderOwnedByLoggedStudent(savedOrder) && savedOrder.opcao_id === selectedTierId) {
                if (savedOrder.status_pagamento === 'pago') {
                    showPaidScreen(savedOrder);
                } else {
                    showPixScreen(savedOrder);
                    checkOrderStatus(savedOrder, false);
                }
            }
        } catch (e) { }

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
                const tierInfo = getTierProgressInfo(opcao_id);

                // Se já pagou esta faixa e já concluiu as atividades, abre direto o certificado liberado
                if (paidTiersMap[opcao_id] && tierInfo.isStudyComplete) {
                    showPaidScreen({
                        ...paidTiersMap[opcao_id],
                        opcao_id,
                        nome: nome || (loggedStudent && loggedStudent.nome) || 'Aluno',
                        cpf,
                        email,
                        telefone
                    });
                    return;
                }

                // Se já pagou esta faixa, mas ainda não concluiu as atividades, avisa quantas faltam
                if (paidTiersMap[opcao_id] && !tierInfo.isStudyComplete) {
                    if (errorBox) {
                        errorBox.textContent = `O pagamento do ${tierInfo.tier.titulo} já está confirmado! Conclua as ${tierInfo.pendingCount} atividade(s) restante(s) para liberar a solicitação do certificado.`;
                        errorBox.style.display = 'block';
                    }
                    return;
                }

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

                    pendingOrdersByTier[opcao_id] = orderData;
                    try {
                        localStorage.setItem(STORAGE_CERT_ORDER_KEY, JSON.stringify(orderData));
                    } catch (e) { }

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

    // Inicializa barra lateral e sincroniza progresso do Supabase (para funcionar em qualquer navegador/celular)
    async function initAppWithCloudSync() {
        // Migra eventual progresso antigo sem sufixo na primeira vez
        try {
            if (studentKeySuffix && !localStorage.getItem(STORAGE_COMPLETED_KEY)) {
                const legacyCompleted = localStorage.getItem('tagsinfor_completed_lessons');
                if (legacyCompleted) localStorage.setItem(STORAGE_COMPLETED_KEY, legacyCompleted);
            }
            if (studentKeySuffix && !localStorage.getItem(STORAGE_LAST_LESSON_KEY)) {
                const legacyLast = localStorage.getItem('tagsinfor_last_lesson_id');
                if (legacyLast) localStorage.setItem(STORAGE_LAST_LESSON_KEY, legacyLast);
            }
        } catch (e) { }

        // 0. Publica em background o catálogo base original das 46 aulas (curso_catalogo_base)
        //    para o Painel Admin pré-preencher títulos, vídeos e textos (envia apenas se o hash local mudou)
        if (window.CourseBackend && window.CourseBackend.publishCourseBaseCatalog) {
            const baseCatalogSnapshot = buildOriginalBaseCatalogSnapshot();
            window.CourseBackend.publishCourseBaseCatalog(baseCatalogSnapshot).catch(() => {});
        }

        // Busca em paralelo: (1) configurações/overrides dinâmicos das aulas do Admin + (2) progresso do aluno na nuvem
        try {
            const [courseConfigDados, cloudData] = await Promise.all([
                (window.CourseBackend && window.CourseBackend.loadCourseLessonsConfig)
                    ? window.CourseBackend.loadCourseLessonsConfig().catch(() => null)
                    : Promise.resolve(null),
                (window.CourseBackend && window.CourseBackend.loadStudentProgressFromCloud)
                    ? window.CourseBackend.loadStudentProgressFromCloud().catch(() => null)
                    : Promise.resolve(null)
            ]);

            if (courseConfigDados) {
                applyAdminLessonsConfig(courseConfigDados);
            }

            if (cloudData) {
                // 1. Une aulas concluídas (local + nuvem)
                const localCompleted = getCompletedLessons();
                const cloudCompleted = Array.isArray(cloudData.completed_lessons)
                    ? cloudData.completed_lessons
                    : (Array.isArray(cloudData.completed) ? cloudData.completed : []);
                const mergedCompleted = Array.from(new Set([...localCompleted, ...cloudCompleted]));
                saveCompletedLessons(mergedCompleted);

                // 2. Mescla o segundo exato dos cronômetros (mantém sempre o menor tempo restante já cumprido)
                const cloudTimers = cloudData.lesson_timers || cloudData.timers;
                if (cloudTimers && typeof cloudTimers === 'object') {
                    const localTimers = getSavedTimersMap();
                    const mergedTimers = { ...cloudTimers };
                    Object.keys(localTimers).forEach(lId => {
                        if (typeof mergedTimers[lId] === 'number') {
                            mergedTimers[lId] = Math.min(localTimers[lId], mergedTimers[lId]);
                        } else {
                            mergedTimers[lId] = localTimers[lId];
                        }
                    });
                    localStorage.setItem(STORAGE_TIMERS_KEY, JSON.stringify(mergedTimers));
                }

                // 3. Restaura a última aula aberta da nuvem
                const cloudLast = cloudData.last_lesson_id || cloudData.current;
                if (cloudLast) {
                    localStorage.setItem(STORAGE_LAST_LESSON_KEY, cloudLast);
                }

                // 4. Sincroniza tempo acumulado de estudo (total_study_seconds) e melhores notas de quiz (quiz_scores)
                if (typeof cloudData.total_study_seconds === 'number' && cloudData.total_study_seconds > 0) {
                    setTotalStudySeconds(Math.max(getTotalStudySeconds(), cloudData.total_study_seconds));
                }
                if (cloudData.quiz_scores && typeof cloudData.quiz_scores === 'object') {
                    Object.keys(cloudData.quiz_scores).forEach(qLessonId => {
                        saveBestQuizScore(qLessonId, cloudData.quiz_scores[qLessonId]);
                    });
                }
            }
        } catch (e) {
            console.warn("Aviso ao sincronizar dados iniciais com o Supabase:", e);
        }

        renderSidebar();

        if (allLessons.length > 0) {
            let initialItem = allLessons[0];
            try {
                const savedLessonId = localStorage.getItem(STORAGE_LAST_LESSON_KEY);
                if (savedLessonId) {
                    const found = allLessons.find(item => item.lesson.id === savedLessonId);
                    if (found && isLessonAvailable(found.lesson.id)) {
                        initialItem = found;
                    } else if (found) {
                        initialItem = getLastAvailableLessonItem();
                    }
                }
            } catch (e) { }

            loadLesson(initialItem.mod, initialItem.lesson);
        }
    }

    initAppWithCloudSync();
});

// Funções globais para o modal de revisão em vídeo
window.openVideoModal = function (url) {
    const frame = document.getElementById('videoModalFrame');
    const modal = document.getElementById('videoModal');
    if (frame && modal) {
        frame.src = url;
        modal.classList.add('active');
    }
};

window.closeVideoModal = function () {
    const frame = document.getElementById('videoModalFrame');
    const modal = document.getElementById('videoModal');
    if (frame && modal) {
        frame.src = '';
        modal.classList.remove('active');
    }
};

// Modal Visualizador Integrado de Materiais & Anexos da Aula (sem expor URLs do Drive/Supabase)
window.openMaterialModal = function (anexo) {
    if (!anexo) return;

    let modal = document.getElementById('materialViewerModal');
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'materialViewerModal';
        modal.className = 'material-viewer-modal';
        modal.innerHTML = `
            <div class="material-viewer-dialog" role="dialog" aria-modal="true" aria-labelledby="material-modal-title">
                <div class="material-viewer-header">
                    <div class="material-viewer-title-wrap">
                        <i id="material-modal-icon" class="fa-solid fa-file-lines"></i>
                        <h3 id="material-modal-title">Material da Aula</h3>
                    </div>
                    <div class="material-viewer-header-actions">
                        <a id="material-modal-download-btn" href="#" download target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm" style="display: none;">
                            <i class="fa-solid fa-download"></i> Baixar Material
                        </a>
                        <button type="button" class="material-viewer-close" onclick="window.closeMaterialModal()" aria-label="Fechar visualizador">
                            <i class="fa-solid fa-xmark"></i>
                        </button>
                    </div>
                </div>
                <div id="material-viewer-body" class="material-viewer-body"></div>
            </div>
        `;
        modal.addEventListener('click', (e) => {
            if (e.target === modal) window.closeMaterialModal();
        });
        document.body.appendChild(modal);
    }

    const titleEl = document.getElementById('material-modal-title');
    const iconEl = document.getElementById('material-modal-icon');
    const dlBtn = document.getElementById('material-modal-download-btn');
    const bodyEl = document.getElementById('material-viewer-body');

    const tipo = String(anexo.tipo || 'outro').toLowerCase();
    const origem = String(anexo.origem || 'url').toLowerCase();
    const allowDl = anexo.permitir_download === true;
    const rawUrl = String(anexo.url || '').trim();
    const embedRaw = String(anexo.embed_url || rawUrl).trim();
    const dlUrl = String(anexo.download_url || rawUrl).trim();

    const escapeAttr = (v) => String(v || '').replace(/[&<>"']/g, ch => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[ch] || ch));

    const toGdrivePreview = (u) => {
        if (!u) return '';
        if (u.includes('/preview')) return u;
        const m = u.match(/drive\.google\.com\/file\/d\/([a-zA-Z0-9_-]+)/i)
            || u.match(/drive\.google\.com\/open\?id=([a-zA-Z0-9_-]+)/i)
            || u.match(/drive\.google\.com\/uc\?(?:[^#]*&)?id=([a-zA-Z0-9_-]+)/i);
        return (m && m[1]) ? `https://drive.google.com/file/d/${m[1]}/preview` : u;
    };

    const isGdrive = origem === 'gdrive' || embedRaw.includes('drive.google.com') || rawUrl.includes('drive.google.com');

    if (titleEl) titleEl.textContent = anexo.titulo || 'Material da Aula';
    if (iconEl) {
        iconEl.className = tipo === 'pdf'
            ? 'fa-solid fa-file-pdf'
            : tipo === 'imagem'
                ? 'fa-solid fa-image'
                : tipo === 'video'
                    ? 'fa-solid fa-film'
                    : tipo === 'documento'
                        ? 'fa-solid fa-file-lines'
                        : 'fa-solid fa-paperclip';
    }

    if (dlBtn) {
        if (allowDl && dlUrl) {
            dlBtn.href = dlUrl;
            dlBtn.style.display = 'inline-flex';
        } else {
            dlBtn.href = '#';
            dlBtn.style.display = 'none';
        }
    }

    if (bodyEl) {
        if (tipo === 'imagem') {
            const imgSrc = rawUrl || embedRaw;
            bodyEl.innerHTML = `
                <div class="material-image-stage" ${allowDl ? '' : 'oncontextmenu="return false;"'}>
                    <img src="${escapeAttr(imgSrc)}" alt="${escapeAttr(anexo.titulo || 'Imagem da aula')}" ${allowDl ? '' : 'draggable="false"'}>
                </div>
            `;
        } else if (tipo === 'video') {
            if (isGdrive) {
                const gSrc = toGdrivePreview(embedRaw);
                bodyEl.innerHTML = `
                    <div class="material-iframe-stage">
                        <iframe src="${escapeAttr(gSrc)}" frameborder="0" allow="autoplay; fullscreen" allowfullscreen></iframe>
                        <div class="gdrive-popout-shield" title="Conteúdo integrado à aula" oncontextmenu="return false;"></div>
                    </div>
                `;
            } else {
                const vSrc = rawUrl || embedRaw;
                bodyEl.innerHTML = `
                    <div class="material-video-stage">
                        <video src="${escapeAttr(vSrc)}" controls ${allowDl ? '' : 'controlsList="nodownload" disablePictureInPicture oncontextmenu="return false;"'} playsinline autoplay></video>
                    </div>
                `;
            }
        } else if (tipo === 'pdf') {
            if (isGdrive) {
                const gSrc = toGdrivePreview(embedRaw);
                bodyEl.innerHTML = `
                    <div class="material-iframe-stage">
                        <iframe src="${escapeAttr(gSrc)}" frameborder="0" allowfullscreen></iframe>
                        <div class="gdrive-popout-shield" title="Documento integrado à aula" oncontextmenu="return false;"></div>
                    </div>
                `;
            } else {
                let pdfSrc = embedRaw || rawUrl;
                if (!allowDl && pdfSrc) {
                    const basePdf = pdfSrc.split('#')[0];
                    pdfSrc = `${basePdf}#toolbar=0&navpanes=0&scrollbar=1`;
                }
                bodyEl.innerHTML = `
                    <div class="material-iframe-stage" ${allowDl ? '' : 'oncontextmenu="return false;"'}>
                        <iframe src="${escapeAttr(pdfSrc)}" frameborder="0" allowfullscreen></iframe>
                    </div>
                `;
            }
        } else {
            const frameSrc = isGdrive ? toGdrivePreview(embedRaw) : (embedRaw || rawUrl);
            bodyEl.innerHTML = `
                <div class="material-iframe-stage" ${allowDl ? '' : 'oncontextmenu="return false;"'}>
                    <iframe src="${escapeAttr(frameSrc)}" frameborder="0" allowfullscreen></iframe>
                    ${(isGdrive || !allowDl) ? '<div class="gdrive-popout-shield" title="Material integrado à aula" oncontextmenu="return false;"></div>' : ''}
                </div>
            `;
        }
    }

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
};

window.closeMaterialModal = function () {
    const modal = document.getElementById('materialViewerModal');
    const bodyEl = document.getElementById('material-viewer-body');
    if (bodyEl) bodyEl.innerHTML = '';
    if (modal) modal.classList.remove('active');
    document.body.style.overflow = '';
};

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        const matModal = document.getElementById('materialViewerModal');
        if (matModal && matModal.classList.contains('active')) {
            window.closeMaterialModal();
        }
    }
});
