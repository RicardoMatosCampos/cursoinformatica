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

            // Extrai automaticamente eventuais slots estratégicos de mini-vídeos no HTML da aula
            // para que o Painel Admin já exiba os pontos exatos disponíveis no texto!
            const clipSlots = [];
            const htmlRaw = String(lesson.content || '');
            const slotRegex = /data-clip-slot="([^"]+)"(?:\s+data-clip-label="([^"]*)")?/g;
            let sMatch;
            while ((sMatch = slotRegex.exec(htmlRaw)) !== null) {
                clipSlots.push({
                    id: sMatch[1],
                    label: sMatch[2] || sMatch[1]
                });
            }

            aulasMap[lesson.id] = {
                id: lesson.id,
                modulo: modNum,
                titulo: lesson.title || '',
                video_url: lesson.videoUrl || '',
                conteudo_html: lesson.content || '',
                liberada: defaultLiberada,
                clip_slots: clipSlots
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
                        const adminHtml = ov.conteudo_html.trim();
                        const baseHtml = String(lesson.content || '');
                        const richPattern = /data-clip-slot=|hw-accordion|hw-challenge-box|m2-sim-box|m2a\d-|p[345]-/;
                        const baseIsEnriched = richPattern.test(baseHtml);
                        const adminHasEnriched = richPattern.test(adminHtml);
                        if (!baseIsEnriched || adminHasEnriched) {
                            lesson.content = adminHtml;
                        }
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

                    if (Array.isArray(ov.mini_videos)) {
                        lesson.miniVideos = ov.mini_videos;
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

        if (window.CourseBackend && typeof window.CourseBackend.syncVisitSession === 'function') {
            window.CourseBackend.syncVisitSession({ lastLessonId: lesson.id, debounceMs: 1800 });
        }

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

        // Quiz / Atividade de Fixação (com barra de progresso, explicação rápida, nota % e painel final)
        const savedBestQuizScore = getQuizScoresMap()[lesson.id];
        if (lesson.quiz && lesson.quiz.length > 0) {
            const optionLetters = ['A', 'B', 'C', 'D', 'E', 'F'];
            contentHtml += `<div class="quiz-container" id="lesson-quiz-container">`;
            contentHtml += `
                <div class="quiz-header" style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
                    <h3><i class="fa-solid fa-clipboard-question"></i> Atividade de Fixação</h3>
                    ${typeof savedBestQuizScore === 'number' ? `<span class="quiz-best-score-pill ${savedBestQuizScore >= 70 ? 'passed' : 'retry'}"><i class="fa-solid fa-trophy"></i> Sua melhor nota: ${savedBestQuizScore}%</span>` : ''}
                </div>
                <div class="quiz-progress-bar-wrap" id="quiz-progress-sticky">
                    <div class="quiz-progress-top">
                        <span id="quiz-progress-label"><i class="fa-solid fa-list-check"></i> Progresso: <strong>0 de ${lesson.quiz.length}</strong> questões respondidas</span>
                        <span class="quiz-progress-pct" id="quiz-progress-pct">0%</span>
                    </div>
                    <div class="quiz-progress-track">
                        <div class="quiz-progress-fill" id="quiz-progress-fill" style="width: 0%;"></div>
                    </div>
                </div>
            `;

            lesson.quiz.forEach((q, qIndex) => {
                contentHtml += `<div class="quiz-question" id="quiz-card-${qIndex}">
                    <p class="quiz-question-title"><span class="quiz-q-badge">${qIndex + 1}</span> ${q.question}</p>
                    <div class="quiz-options" id="quiz-${qIndex}">`;

                q.options.forEach((opt, optIndex) => {
                    const letter = optionLetters[optIndex] || String(optIndex + 1);
                    contentHtml += `
                        <label class="quiz-option quiz-option-card" data-qindex="${qIndex}" data-optindex="${optIndex}">
                            <input type="radio" name="q${qIndex}" value="${optIndex}">
                            <span class="quiz-opt-letter">${letter}</span>
                            <span class="quiz-opt-text">${opt}</span>
                        </label>
                    `;
                });

                contentHtml += `</div>
                    <button type="button" class="btn btn-primary btn-sm mt-10 check-answer-btn" data-qindex="${qIndex}" style="margin-top: 14px;">
                        <i class="fa-solid fa-check"></i> Verificar Resposta
                    </button>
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

        // Injeta dinamicamente mini-vídeos estratégicos SOMENTE quando publicados/ativos pelo Admin no Supabase
        // (aceita ambos os formatos de chaves do Admin; slots sem mini-vídeo ativo permanecem 100% invisíveis)
        const publishedClips = Array.isArray(lesson.miniVideos)
            ? lesson.miniVideos.filter(c => {
                if (!c || typeof c !== 'object') return false;
                const isActive = (c.ativo !== undefined ? c.ativo : c.publicado) !== false;
                const hasMediaUrl = Boolean(c.embed_url || c.video_embed_url || c.url || c.video_url);
                return isActive && hasMediaUrl;
            })
            : [];

        if (publishedClips.length > 0) {
            const buildClipCardHtml = (clip) => {
                const rawUrl = extractUrlFromPossibleIframe(
                    clip.embed_url || clip.video_embed_url || clip.url || clip.video_url || ''
                );
                if (!rawUrl) return '';
                const tipo = String(clip.tipo || clip.video_tipo || '').trim().toLowerCase();
                let playerHtml = '';

                if (tipo === 'supabase' || isDirectVideoFileUrl(rawUrl)) {
                    playerHtml = `
                        <video controls controlsList="nodownload" oncontextmenu="return false;" playsinline preload="metadata" src="${escapeHtmlText(rawUrl)}"></video>
                    `;
                } else if (tipo === 'gdrive' || /drive\.google\.com/i.test(rawUrl)) {
                    const gdriveSrc = normalizeGdriveEmbedUrl(rawUrl);
                    playerHtml = `
                        <iframe src="${escapeHtmlText(gdriveSrc)}" allow="autoplay; fullscreen" allowfullscreen></iframe>
                        <div class="lesson-clip-gdrive-shield" aria-hidden="true" title="Visualização integrada"></div>
                    `;
                } else if (tipo === 'youtube' || /youtu\.be|youtube\.com/i.test(rawUrl)) {
                    const ytSrc = normalizeYoutubeEmbedUrl(rawUrl);
                    playerHtml = `
                        <iframe src="${escapeHtmlText(ytSrc)}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
                    `;
                } else {
                    playerHtml = `
                        <iframe src="${escapeHtmlText(rawUrl)}" allow="autoplay; fullscreen" allowfullscreen></iframe>
                    `;
                }

                const destaqueTxt = String(clip.destaque || '🎬 Mini-Vídeo Ilustrativo').trim();
                const tituloTxt = String(clip.titulo || '').trim();
                const descTxt = String(clip.descricao || '').trim();

                return `
                    <div class="lesson-clip-card">
                        <div class="lesson-clip-header">
                            <span class="lesson-clip-badge"><i class="fa-solid fa-clapperboard"></i> ${escapeHtmlText(destaqueTxt)}</span>
                            ${tituloTxt ? `<h4 class="lesson-clip-title">${escapeHtmlText(tituloTxt)}</h4>` : ''}
                            ${descTxt ? `<p class="lesson-clip-desc">${escapeHtmlText(descTxt)}</p>` : ''}
                        </div>
                        <div class="lesson-clip-player">
                            ${playerHtml}
                        </div>
                    </div>
                `;
            };

            publishedClips.forEach(clip => {
                const cardHtml = buildClipCardHtml(clip);
                if (!cardHtml) return;
                const slotId = String(clip.slot || clip.slot_id || '').trim();
                let targetSlot = slotId ? lessonTextContent.querySelector(`[data-clip-slot="${CSS.escape(slotId)}"]`) : null;

                if (targetSlot) {
                    targetSlot.insertAdjacentHTML('beforeend', cardHtml);
                } else {
                    // Fallback para aulas sem slot nomeado ou posição "topo_texto" / "fim_texto"
                    const wrapper = document.createElement('div');
                    wrapper.className = 'lesson-clip-slot';
                    wrapper.innerHTML = cardHtml;
                    if (slotId === 'topo_texto') {
                        lessonTextContent.prepend(wrapper);
                    } else {
                        const anchor = lessonTextContent.querySelector('.lesson-materials-section, .quiz-container, .lesson-nav-footer');
                        if (anchor) anchor.parentNode.insertBefore(wrapper, anchor);
                        else lessonTextContent.appendChild(wrapper);
                    }
                }
            });
        }

        // Inicializa widgets interativos pedagógicos da aula atual (Raio-X, Simulador HD/SSD, Abas, Desafio e Acordeão)
        initInteractiveLessonWidgets(lessonTextContent);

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

            const updateQuizProgressBar = () => {
                let selectedCount = 0;
                for (let qi = 0; qi < lesson.quiz.length; qi++) {
                    if (document.querySelector(`input[name="q${qi}"]:checked`)) {
                        selectedCount++;
                    }
                }
                const pct = Math.round((selectedCount / lesson.quiz.length) * 100);
                const lbl = document.getElementById('quiz-progress-label');
                const pctEl = document.getElementById('quiz-progress-pct');
                const fillEl = document.getElementById('quiz-progress-fill');
                if (lbl) lbl.innerHTML = `<i class="fa-solid fa-list-check"></i> Progresso: <strong>${selectedCount} de ${lesson.quiz.length}</strong> questões respondidas`;
                if (pctEl) pctEl.textContent = `${pct}%`;
                if (fillEl) fillEl.style.width = `${pct}%`;
            };

            // Destaque visual das alternativas clicáveis + atualização da barra de progresso
            document.querySelectorAll('#lesson-quiz-container .quiz-option-card input[type="radio"]').forEach(radio => {
                radio.addEventListener('change', (e) => {
                    const label = e.target.closest('.quiz-option-card');
                    const qIdx = label ? label.getAttribute('data-qindex') : null;
                    if (qIdx !== null) {
                        document.querySelectorAll(`#quiz-${qIdx} .quiz-option-card`).forEach(card => {
                            card.classList.remove('selected', 'option-correct', 'option-wrong');
                        });
                        if (label) label.classList.add('selected');
                    }
                    updateQuizProgressBar();
                });
            });

            const renderQuestionFeedback = (qIndex, isCorrect, qData, selectedVal) => {
                const feedbackDiv = document.getElementById(`feedback-${qIndex}`);
                const optionCards = document.querySelectorAll(`#quiz-${qIndex} .quiz-option-card`);
                optionCards.forEach(card => {
                    const optIdx = parseInt(card.getAttribute('data-optindex'), 10);
                    card.classList.remove('option-correct', 'option-wrong');
                    if (optIdx === selectedVal) {
                        card.classList.add(isCorrect ? 'option-correct' : 'option-wrong');
                    }
                });

                if (!feedbackDiv) return;
                const explanation = (qData && qData.explanation) || '';
                const reviewHint = (qData && qData.reviewHint) || '';
                const hasReviewSection = Boolean(document.getElementById('review-videos-section'));

                feedbackDiv.className = 'quiz-feedback show';
                if (isCorrect) {
                    feedbackDiv.style.background = 'rgba(16, 185, 129, 0.1)';
                    feedbackDiv.style.color = '#d1fae5';
                    feedbackDiv.style.border = '1px solid #10b981';
                    feedbackDiv.innerHTML = `
                        <h4 style="color:#34d399; margin:0 0 6px 0;"><i class="fa-solid fa-circle-check"></i> Resposta Correta!</h4>
                        ${explanation ? `<div class="quiz-quick-exp"><strong>💡 Explicação Rápida:</strong> ${explanation}</div>` : ''}
                    `;
                } else {
                    feedbackDiv.style.background = 'rgba(239, 68, 68, 0.1)';
                    feedbackDiv.style.color = '#fecaca';
                    feedbackDiv.style.border = '1px solid #ef4444';
                    feedbackDiv.innerHTML = `
                        <h4 style="color:#f87171; margin:0 0 6px 0;"><i class="fa-solid fa-circle-xmark"></i> Ainda não foi dessa vez!</h4>
                        ${explanation ? `<div class="quiz-quick-exp"><strong>💡 Explicação Rápida:</strong> ${explanation}</div>` : ''}
                        ${reviewHint ? `
                            <div class="quiz-review-tip">
                                <i class="fa-solid fa-video"></i>
                                <span>${escapeHtmlText(reviewHint)}</span>
                                ${hasReviewSection ? `<a href="#review-videos-section" class="quiz-review-jump">Ir aos vídeos ↑</a>` : ''}
                            </div>
                        ` : '<p style="margin:6px 0 0 0; font-size:13px;">Revise o conteúdo da aula e tente novamente!</p>'}
                    `;
                }
            };

            const resetQuizAttempt = () => {
                Object.keys(quizAttemptState).forEach(k => delete quizAttemptState[k]);
                answeredQuizzesInCurrentLesson.clear();
                for (let qi = 0; qi < lesson.quiz.length; qi++) {
                    document.querySelectorAll(`input[name="q${qi}"]`).forEach(inp => { inp.checked = false; });
                    document.querySelectorAll(`#quiz-${qi} .quiz-option-card`).forEach(card => {
                        card.classList.remove('selected', 'option-correct', 'option-wrong');
                    });
                    const fb = document.getElementById(`feedback-${qi}`);
                    if (fb) {
                        fb.className = 'quiz-feedback';
                        fb.innerHTML = '';
                        fb.removeAttribute('style');
                    }
                }
                const resultBanner = document.getElementById('quiz-result-banner');
                if (resultBanner) resultBanner.style.display = 'none';
                updateQuizProgressBar();
                refreshCompleteButtonUI();
                const qc = document.getElementById('lesson-quiz-container');
                if (qc) qc.scrollIntoView({ behavior: 'smooth', block: 'start' });
            };

            const finalizeAndRecordQuizScore = async () => {
                let firstTryHits = 0;
                let currentHits = 0;

                for (let qi = 0; qi < lesson.quiz.length; qi++) {
                    const selectedOption = document.querySelector(`input[name="q${qi}"]:checked`);
                    if (!selectedOption) {
                        const missingCard = document.getElementById(`quiz-card-${qi}`);
                        if (missingCard) missingCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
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
                    renderQuestionFeedback(qi, isCorrect, lesson.quiz[qi], selectedVal);
                    if (quizAttemptState[qi].firstCorrect) firstTryHits++;
                    if (isCorrect) currentHits++;
                }

                updateQuizProgressBar();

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
                    const tierClass = scorePct >= 80 ? 'approved' : (scorePct >= 60 ? 'medium' : 'failed');
                    const ringColor = scorePct >= 80 ? '#10b981' : (scorePct >= 60 ? '#f59e0b' : '#ef4444');
                    const radius = 38;
                    const circumference = +(2 * Math.PI * radius).toFixed(2);
                    const dashOffset = +(circumference * (1 - scorePct / 100)).toFixed(2);

                    let headline = '';
                    let submsg = '';
                    if (scorePct >= 80) {
                        headline = isFixacaoLesson
                            ? `🏆 Excelente! Módulo ${modNumForQuiz} dominado!`
                            : `🏆 Excelente desempenho!`;
                        submsg = `Você acertou <strong>${currentHits} de ${lesson.quiz.length} questões</strong> (${scorePct}%). Sua melhor nota (${bestScore}%) já está salva na sua conta!`;
                    } else if (scorePct >= 60) {
                        headline = `👏 Bom trabalho! Vale revisar os erros.`;
                        submsg = approved
                            ? `Você atingiu <strong>${scorePct}%</strong> (${currentHits}/${lesson.quiz.length} acertos) e já garantiu a aprovação! Se quiser buscar 100%, pode refazer a atividade.`
                            : `Você fez <strong>${scorePct}%</strong> (${currentHits}/${lesson.quiz.length} acertos). O mínimo recomendado é <strong>70%</strong> — revise os erros acima e tente novamente!`;
                    } else {
                        headline = `📚 Que tal rever os vídeos acima e tentar de novo?`;
                        submsg = `Você acertou <strong>${currentHits} de ${lesson.quiz.length} questões</strong> (${scorePct}%). Dê uma olhada rápida nos vídeos de revisão e refaça a atividade — você vai longe!`;
                    }

                    const nextModNum = nextItem ? getModuleNumber(nextItem.mod) : null;
                    const nextBtnLabel = nextItem
                        ? (nextModNum && nextModNum !== modNumForQuiz ? `Ir para o Módulo ${nextModNum}` : 'Próxima Aula')
                        : '';

                    resultBanner.style.display = 'block';
                    resultBanner.className = `quiz-result-banner ${tierClass}`;
                    resultBanner.innerHTML = `
                        <div class="quiz-result-panel">
                            <div class="quiz-score-ring-wrap">
                                <svg class="quiz-score-ring" viewBox="0 0 96 96" width="96" height="96" aria-hidden="true">
                                    <circle class="quiz-ring-bg" cx="48" cy="48" r="${radius}"></circle>
                                    <circle class="quiz-ring-fg" cx="48" cy="48" r="${radius}" style="stroke:${ringColor}; stroke-dasharray:${circumference}; stroke-dashoffset:${circumference};" data-target-offset="${dashOffset}"></circle>
                                </svg>
                                <div class="quiz-score-ring-text" style="color:${ringColor};">${scorePct}%</div>
                            </div>
                            <div class="quiz-result-info">
                                <h4>${headline}</h4>
                                <p>${submsg}</p>
                                <div class="quiz-result-actions">
                                    <button type="button" id="btn-retry-quiz" class="btn btn-secondary btn-sm">
                                        <i class="fa-solid fa-rotate-left"></i> Refazer Atividade
                                    </button>
                                    ${nextItem ? `
                                        <button type="button" id="btn-quiz-go-next" class="btn btn-primary btn-sm">
                                            ${escapeHtmlText(nextBtnLabel)} <i class="fa-solid fa-arrow-right"></i>
                                        </button>
                                    ` : ''}
                                </div>
                            </div>
                        </div>
                    `;

                    // Dispara animação suave do círculo de progresso
                    requestAnimationFrame(() => {
                        const fg = resultBanner.querySelector('.quiz-ring-fg');
                        if (fg) fg.style.strokeDashoffset = fg.getAttribute('data-target-offset');
                    });

                    const retryBtn = document.getElementById('btn-retry-quiz');
                    if (retryBtn) retryBtn.addEventListener('click', resetQuizAttempt);

                    const nextModBtn = document.getElementById('btn-quiz-go-next');
                    if (nextModBtn && nextItem) {
                        nextModBtn.addEventListener('click', () => {
                            loadLesson(nextItem.mod, nextItem.lesson);
                        });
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

                    renderQuestionFeedback(qIndex, isCorrect, qData, selectedVal);
                    updateQuizProgressBar();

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

    let activeBootSimInterval = null;

    function initInteractiveLessonWidgets(container) {
        if (!container) return;

        if (activeBootSimInterval) {
            clearInterval(activeBootSimInterval);
            activeBootSimInterval = null;
        }

        // 1. Raio-X Interativo do Gabinete (Aula 2)
        const xrayWidget = container.querySelector('#hw-xray-widget');
        if (xrayWidget) {
            const XRAY_DATA = {
                placamae: {
                    analogy: '🦴 Analogia: O Esqueleto e Sistema Nervoso',
                    name: 'Placa-mãe (Motherboard)',
                    desc: 'É a maior placa do computador. O papel dela é sustentar e conectar todas as outras peças (processador, memória, SSD e cabos) para que elas conversem entre si em harmonia.',
                    tip: '💡 <strong>Na prática:</strong> É nela também que ficam ligadas as portas USB, de vídeo e de rede atrás do computador.'
                },
                cpu: {
                    analogy: '🧠 Analogia: O Cérebro',
                    name: 'Processador (CPU)',
                    desc: 'CPU significa Unidade Central de Processamento. É a peça que faz bilhões de cálculos por segundo, executa seus cliques e obedece aos comandos dos programas.',
                    tip: '💡 <strong>Lembre-se:</strong> A caixa grande se chama <em>Gabinete</em> — a CPU é apenas este pequeno chip superpotente que fica lá dentro!'
                },
                ram: {
                    analogy: '📚 Analogia: A Mesa de Trabalho',
                    name: 'Memória RAM',
                    desc: 'É uma memória temporária e ultrarrápida. Quando você abre um programa ou uma aba do navegador, ele é colocado na RAM para o processador trabalhar rápido. Ao desligar o PC, a RAM esvazia.',
                    tip: '💡 <strong>Na prática:</strong> Quanto mais RAM (ex.: 8 GB ou 16 GB), mais programas você consegue deixar abertos ao mesmo tempo sem travar.'
                },
                storage: {
                    analogy: '🗄️ Analogia: O Arquivo / Guarda-roupas',
                    name: 'HD e SSD (Armazenamento)',
                    desc: 'É onde ficam salvos de forma permanente o Windows, suas fotos, vídeos, currículos e programas — mesmo quando o computador está desligado da tomada.',
                    tip: '💡 <strong>Diferença chave:</strong> O HD usa disco mecânico (mais lento); o SSD usa chips eletrônicos e faz o PC ligar em segundos!'
                },
                fonte: {
                    analogy: '❤️ Analogia: O Coração',
                    name: 'Fonte de Energia',
                    desc: 'Recebe a energia elétrica da tomada (110V/220V) e converte na voltagem exata e segura que cada componente interno precisa para funcionar sem queimar.',
                    tip: '💡 <strong>Na prática:</strong> Se o PC não dá nenhum sinal de vida, o cabo de energia ou a chave traseira da fonte é a primeira coisa a conferir.'
                }
            };

            const nodes = xrayWidget.querySelectorAll('[data-xray-part]');
            const elAnalogy = xrayWidget.querySelector('#hw-xray-analogy');
            const elName = xrayWidget.querySelector('#hw-xray-name');
            const elDesc = xrayWidget.querySelector('#hw-xray-desc');
            const elTip = xrayWidget.querySelector('#hw-xray-tip');

            nodes.forEach(btn => {
                btn.addEventListener('click', () => {
                    const key = btn.getAttribute('data-xray-part');
                    const info = XRAY_DATA[key];
                    if (!info) return;
                    nodes.forEach(n => n.classList.remove('active'));
                    btn.classList.add('active');
                    if (elAnalogy) elAnalogy.textContent = info.analogy;
                    if (elName) elName.textContent = info.name;
                    if (elDesc) elDesc.textContent = info.desc;
                    if (elTip) elTip.innerHTML = info.tip;
                });
            });
        }

        // 2. Simulador Interativo: Inicialização do Windows (HD 45s vs. SSD 8s)
        const simBox = container.querySelector('#hw-boot-simulator');
        if (simBox) {
            const btnStart = simBox.querySelector('#btn-sim-boot');
            const btnReset = simBox.querySelector('#btn-sim-reset');
            const hdBar = simBox.querySelector('#sim-hd-bar');
            const ssdBar = simBox.querySelector('#sim-ssd-bar');
            const hdTime = simBox.querySelector('#sim-hd-time');
            const ssdTime = simBox.querySelector('#sim-ssd-time');
            const hdStatus = simBox.querySelector('#sim-hd-status');
            const ssdStatus = simBox.querySelector('#sim-ssd-status');
            const resBox = simBox.querySelector('#sim-boot-result');

            const resetSim = () => {
                if (activeBootSimInterval) {
                    clearInterval(activeBootSimInterval);
                    activeBootSimInterval = null;
                }
                if (hdBar) hdBar.style.width = '0%';
                if (ssdBar) ssdBar.style.width = '0%';
                if (hdTime) hdTime.textContent = '0s / 45s';
                if (ssdTime) ssdTime.textContent = '0s / 8s';
                if (hdStatus) hdStatus.textContent = 'Pronto para iniciar o teste...';
                if (ssdStatus) ssdStatus.textContent = 'Pronto para iniciar o teste...';
                if (resBox) {
                    resBox.style.display = 'none';
                    resBox.innerHTML = '';
                }
                if (btnStart) {
                    btnStart.disabled = false;
                    btnStart.innerHTML = '<i class="fa-solid fa-play"></i> Simular Inicialização do Windows';
                }
                if (btnReset) btnReset.style.display = 'none';
            };

            if (btnStart) {
                btnStart.addEventListener('click', () => {
                    resetSim();
                    btnStart.disabled = true;
                    btnStart.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Simulando...';
                    if (btnReset) btnReset.style.display = 'inline-flex';

                    let simSec = 0;
                    const stepSimSec = 0.5;
                    activeBootSimInterval = setInterval(() => {
                        simSec = Math.min(45, +(simSec + stepSimSec).toFixed(1));

                        const ssdSec = Math.min(8, simSec);
                        const ssdPct = Math.round((ssdSec / 8) * 100);
                        if (ssdBar) ssdBar.style.width = `${ssdPct}%`;
                        if (ssdTime) ssdTime.textContent = `${Math.round(ssdSec)}s / 8s`;
                        if (ssdStatus) {
                            if (ssdSec < 3) ssdStatus.textContent = 'Lendo sistema em alta velocidade...';
                            else if (ssdSec < 8) ssdStatus.textContent = 'Carregando Área de Trabalho...';
                            else ssdStatus.innerHTML = '<strong style="color:#34d399;">✓ Windows pronto para usar em 8 segundos!</strong>';
                        }

                        const hdPct = Math.round((simSec / 45) * 100);
                        if (hdBar) hdBar.style.width = `${hdPct}%`;
                        if (hdTime) hdTime.textContent = `${Math.round(simSec)}s / 45s`;
                        if (hdStatus) {
                            if (simSec < 12) hdStatus.textContent = 'Girando disco mecânico e buscando arquivos do sistema...';
                            else if (simSec < 28) hdStatus.textContent = 'Carregando tela do Windows (aguarde)...';
                            else if (simSec < 45) hdStatus.textContent = 'Carregando ícones e programas iniciais...';
                            else hdStatus.innerHTML = '<strong style="color:#fbbf24;">✓ Windows pronto após 45 segundos.</strong>';
                        }

                        if (simSec >= 8 && resBox && resBox.style.display === 'none') {
                            resBox.style.display = 'block';
                            resBox.innerHTML = '⚡ <strong>O SSD já terminou em 8 segundos!</strong> Observe como o HD mecânico ainda precisa de muito mais tempo girando o disco para abrir a mesma tela.';
                        }

                        if (simSec >= 45) {
                            clearInterval(activeBootSimInterval);
                            activeBootSimInterval = null;
                            if (resBox) {
                                resBox.innerHTML = '🏆 <strong>Resultado da Simulação:</strong> O <strong>SSD (8s)</strong> foi mais de <strong>5x mais rápido</strong> que o <strong>HD tradicional (45s)</strong> para ligar o mesmo Windows!';
                            }
                            if (btnStart) {
                                btnStart.disabled = false;
                                btnStart.innerHTML = '<i class="fa-solid fa-play"></i> Simular Novamente';
                            }
                        }
                    }, 75);
                });
            }
            if (btnReset) btnReset.addEventListener('click', resetSim);
        }

        // 3. Abas de Periféricos (Entrada / Saída / Entrada e Saída)
        const tabsBox = container.querySelector('#hw-periph-tabs');
        if (tabsBox) {
            const tabBtns = tabsBox.querySelectorAll('[data-periph-tab]');
            const tabPanels = tabsBox.querySelectorAll('[data-periph-panel]');
            tabBtns.forEach(btn => {
                btn.addEventListener('click', () => {
                    const target = btn.getAttribute('data-periph-tab');
                    tabBtns.forEach(b => b.classList.remove('active'));
                    tabPanels.forEach(p => p.classList.remove('active'));
                    btn.classList.add('active');
                    const panel = tabsBox.querySelector(`[data-periph-panel="${target}"]`);
                    if (panel) panel.classList.add('active');
                });
            });
        }

        // 4. Mini-Desafio "Classifique o Periférico"
        const challengeBox = container.querySelector('#hw-periph-challenge');
        if (challengeBox) {
            const CHALLENGE_ITEMS = [
                { name: 'Monitor', icon: 'fa-solid fa-desktop', answer: 'saida', exp: 'O Monitor exibe imagens e resultados do computador para você (Saída).' },
                { name: 'Teclado', icon: 'fa-solid fa-keyboard', answer: 'entrada', exp: 'O Teclado envia letras e comandos que você digita para dentro do PC (Entrada).' },
                { name: 'Pen Drive', icon: 'fa-brands fa-usb', answer: 'misto', exp: 'O Pen Drive envia arquivos para o PC e também recebe arquivos salvos nele (Entrada e Saída).' },
                { name: 'Impressora', icon: 'fa-solid fa-print', answer: 'saida', exp: 'A Impressora transforma o documento digital em folha impressa (Saída).' },
                { name: 'Microfone', icon: 'fa-solid fa-microphone', answer: 'entrada', exp: 'O Microfone capta sua voz e envia o áudio para dentro do computador (Entrada).' },
                { name: 'HD Externo', icon: 'fa-solid fa-hard-drive', answer: 'misto', exp: 'O HD Externo tanto envia quanto grava arquivos e backups (Entrada e Saída).' }
            ];

            let idx = 0;
            let score = 0;
            let answered = false;

            const elCounter = challengeBox.querySelector('#hw-ch-counter');
            const elIcon = challengeBox.querySelector('#hw-ch-icon');
            const elName = challengeBox.querySelector('#hw-ch-name');
            const elFeedback = challengeBox.querySelector('#hw-ch-feedback');
            const btnNext = challengeBox.querySelector('#hw-ch-next');
            const btnRestart = challengeBox.querySelector('#hw-ch-restart');
            const answerBtns = challengeBox.querySelectorAll('[data-ch-answer]');

            const renderItem = () => {
                answered = false;
                const item = CHALLENGE_ITEMS[idx];
                if (elCounter) elCounter.textContent = `Item ${idx + 1} de ${CHALLENGE_ITEMS.length} • Pontos: ${score}`;
                if (elIcon) elIcon.innerHTML = `<i class="${item.icon}"></i>`;
                if (elName) elName.textContent = item.name;
                if (elFeedback) {
                    elFeedback.style.display = 'none';
                    elFeedback.className = 'hw-challenge-feedback';
                    elFeedback.textContent = '';
                }
                if (btnNext) btnNext.style.display = 'none';
                if (btnRestart) btnRestart.style.display = 'none';
                answerBtns.forEach(b => {
                    b.disabled = false;
                    b.classList.remove('correct', 'wrong');
                });
            };

            answerBtns.forEach(btn => {
                btn.addEventListener('click', () => {
                    if (answered) return;
                    answered = true;
                    const chosen = btn.getAttribute('data-ch-answer');
                    const item = CHALLENGE_ITEMS[idx];
                    const isRight = chosen === item.answer;
                    if (isRight) score++;

                    answerBtns.forEach(b => {
                        b.disabled = true;
                        const a = b.getAttribute('data-ch-answer');
                        if (a === item.answer) b.classList.add('correct');
                        else if (b === btn && !isRight) b.classList.add('wrong');
                    });

                    if (elCounter) elCounter.textContent = `Item ${idx + 1} de ${CHALLENGE_ITEMS.length} • Pontos: ${score}`;
                    if (elFeedback) {
                        elFeedback.style.display = 'block';
                        elFeedback.className = `hw-challenge-feedback ${isRight ? 'ok' : 'err'}`;
                        elFeedback.innerHTML = isRight
                            ? `✅ <strong>Mandou bem!</strong> ${item.exp}`
                            : `❌ <strong>Quase lá!</strong> ${item.exp}`;
                    }

                    if (idx < CHALLENGE_ITEMS.length - 1) {
                        if (btnNext) btnNext.style.display = 'inline-flex';
                    } else {
                        if (elFeedback) {
                            elFeedback.innerHTML += `<br><strong style="display:inline-block;margin-top:6px;">🎯 Desafio concluído: você acertou ${score} de ${CHALLENGE_ITEMS.length} periféricos!</strong>`;
                        }
                        if (btnRestart) btnRestart.style.display = 'inline-flex';
                    }
                });
            });

            if (btnNext) {
                btnNext.addEventListener('click', () => {
                    idx++;
                    renderItem();
                });
            }
            if (btnRestart) {
                btnRestart.addEventListener('click', () => {
                    idx = 0;
                    score = 0;
                    renderItem();
                });
            }
            renderItem();
        }

        // 5. Guia Rápido em Acordeão com Checkboxes
        const accItems = container.querySelectorAll('.hw-acc-item');
        accItems.forEach(item => {
            const trigger = item.querySelector('[data-acc-toggle]');
            const progressEl = item.querySelector('.hw-acc-progress');
            const checkboxes = item.querySelectorAll('input[type="checkbox"]');

            if (trigger) {
                trigger.addEventListener('click', () => {
                    item.classList.toggle('open');
                });
            }

            const updateAccProgress = () => {
                let checkedCount = 0;
                checkboxes.forEach(cb => {
                    const lbl = cb.closest('.hw-check-item');
                    if (cb.checked) {
                        checkedCount++;
                        if (lbl) lbl.classList.add('checked');
                    } else if (lbl) {
                        lbl.classList.remove('checked');
                    }
                });
                if (progressEl) {
                    const allDone = checkedCount === checkboxes.length && checkboxes.length > 0;
                    progressEl.textContent = allDone ? `✓ ${checkedCount}/${checkboxes.length}` : `${checkedCount}/${checkboxes.length}`;
                    progressEl.classList.toggle('done', allDone);
                }
            };

            checkboxes.forEach(cb => cb.addEventListener('change', updateAccProgress));
            updateAccProgress();
        });

        // 6. Abas "Ligar com Segurança" vs. "Desligar com Segurança" (Aula 3)
        const p3PowerTabs = container.querySelector('#p3-power-tabs');
        if (p3PowerTabs) {
            const btns = p3PowerTabs.querySelectorAll('[data-p3-tab]');
            const panels = p3PowerTabs.querySelectorAll('[data-p3-panel]');
            btns.forEach(btn => {
                btn.addEventListener('click', () => {
                    const target = btn.getAttribute('data-p3-tab');
                    btns.forEach(b => b.classList.remove('active'));
                    panels.forEach(p => p.classList.remove('active'));
                    btn.classList.add('active');
                    const panel = p3PowerTabs.querySelector(`[data-p3-panel="${target}"]`);
                    if (panel) panel.classList.add('active');
                });
            });
        }

        // 7. Painel de Conexões Interativo (Aula 3)
        const p3PortsWidget = container.querySelector('#p3-ports-widget');
        if (p3PortsWidget) {
            const PORTS_DATA = {
                power: {
                    badge: '🔵 Botão Frontal / Lateral',
                    name: 'Botão Power (Liga / Desliga)',
                    desc: 'É o botão principal usado para ligar o computador ou notebook. Evite usá-lo para desligar no dia a dia — use apenas em caso de travamento total.',
                    cable: '🔌 <strong>O que encaixa aqui:</strong> Nenhum cabo — é um botão físico com o símbolo <code>⏻</code>.'
                },
                reset: {
                    badge: '🟠 Botão de Emergência',
                    name: 'Botão Reset (Reinicialização Forçada)',
                    desc: 'Um botão menor (presente em gabinetes) usado apenas para forçar a reinicialização imediata em caso de travamento grave do sistema. Use com cautela para não perder dados não salvos.',
                    cable: '🔌 <strong>O que encaixa aqui:</strong> Nenhum cabo — botão físico compacto próximo ao botão Power.'
                },
                usb: {
                    badge: '🟣 Conexão Universal',
                    name: 'Portas USB (Retangulares / USB-C)',
                    desc: 'São as entradas mais usadas no computador. Servem tanto para ligar periféricos quanto para transferir arquivos e carregar celulares.',
                    cable: '🔌 <strong>O que encaixa aqui:</strong> Teclado, mouse, pen drive, HD externo, impressora, webcam e cabo do celular.'
                },
                video: {
                    badge: '🩵 Saída de Vídeo',
                    name: 'Portas HDMI ou VGA',
                    desc: 'É por onde a imagem sai do computador para aparecer na tela. O HDMI é moderno (leva imagem em alta definição + áudio no mesmo cabo); o VGA é o conector azul mais antigo com dois parafusinhos laterais.',
                    cable: '🔌 <strong>O que encaixa aqui:</strong> Cabo HDMI (preto/fino) ou cabo VGA (ponta azul) vindo do monitor, TV ou projetor.'
                },
                rj45: {
                    badge: '🌐 Internet via Cabo',
                    name: 'Porta de Rede (Ethernet / RJ45)',
                    desc: 'Entrada quadrada parecida com a de telefone fixo (porém maior). Oferece conexão de internet muito mais rápida e estável do que o Wi-Fi.',
                    cable: '🔌 <strong>O que encaixa aqui:</strong> Cabo de rede (RJ45) vindo do roteador ou modem — encaixa até dar um "clique".'
                },
                p2verde: {
                    badge: '🟢 Saída de Áudio',
                    name: 'Conector P2 Verde (Som)',
                    desc: 'Entrada redonda padrão de áudio usada para enviar o som do computador para fora.',
                    cable: '🔌 <strong>O que encaixa aqui:</strong> Pino redondo (P2 3,5mm) de fones de ouvido ou caixas de som.'
                },
                p2rosa: {
                    badge: '🩷 Entrada de Áudio',
                    name: 'Conector P2 Rosa (Microfone)',
                    desc: 'Entrada redonda padrão dedicada exclusivamente para captar a sua voz em chamadas, reuniões e gravações.',
                    cable: '🔌 <strong>O que encaixa aqui:</strong> Pino redondo (P2 3,5mm) do microfone ou o pino rosa de headsets.'
                },
                energia: {
                    badge: '⚡ Alimentação Elétrica',
                    name: 'Entrada de Energia (Fonte / Carregador)',
                    desc: 'É por onde a eletricidade entra para alimentar todo o equipamento. No desktop fica atrás da fonte (3 pinos); no notebook fica na lateral para o carregador.',
                    cable: '🔌 <strong>O que encaixa aqui:</strong> Cabo de força (3 pinos) ligado a um filtro de linha/nobreak, ou a fonte original do notebook.'
                }
            };

            const portBtns = p3PortsWidget.querySelectorAll('[data-p3-port]');
            const elBadge = p3PortsWidget.querySelector('#p3-port-badge');
            const elName = p3PortsWidget.querySelector('#p3-port-name');
            const elDesc = p3PortsWidget.querySelector('#p3-port-desc');
            const elCable = p3PortsWidget.querySelector('#p3-port-cable');

            portBtns.forEach(btn => {
                btn.addEventListener('click', () => {
                    const key = btn.getAttribute('data-p3-port');
                    const info = PORTS_DATA[key];
                    if (!info) return;
                    portBtns.forEach(b => b.classList.remove('active'));
                    btn.classList.add('active');
                    if (elBadge) elBadge.textContent = info.badge;
                    if (elName) elName.textContent = info.name;
                    if (elDesc) elDesc.textContent = info.desc;
                    if (elCable) elCable.innerHTML = info.cable;
                });
            });
        }

        // 8. Mini-Simulador de Carga do Nobreak (600 VA) (Aula 3)
        const nbSim = container.querySelector('#p3-nobreak-sim');
        if (nbSim) {
            const nbBtns = nbSim.querySelectorAll('[data-nb-test]');
            const nbScreen = nbSim.querySelector('#p3-nb-screen');
            const nbTitle = nbSim.querySelector('#p3-nb-title');
            const nbBar = nbSim.querySelector('#p3-nb-bar');
            const nbDesc = nbSim.querySelector('#p3-nb-desc');

            nbBtns.forEach(btn => {
                btn.addEventListener('click', () => {
                    const testType = btn.getAttribute('data-nb-test');
                    nbBtns.forEach(b => b.classList.remove('active'));
                    btn.classList.add('active');

                    if (testType === 'pc') {
                        if (nbScreen) {
                            nbScreen.classList.remove('is-overload');
                            nbScreen.classList.add('is-safe');
                        }
                        if (nbTitle) nbTitle.innerHTML = '✅ <span style="color:#6ee7b7;">CARGA SEGURA (~320 VA / 600 VA) — Bateria pronta!</span>';
                        if (nbBar) {
                            nbBar.style.width = '53%';
                            nbBar.style.background = 'linear-gradient(90deg, #059669, #34d399)';
                        }
                        if (nbDesc) nbDesc.textContent = 'Excelente! Um computador de mesa + monitor trabalham com folga em um nobreak de 600 VA. Se a energia cair, você terá tempo tranquilo para salvar seus arquivos e desligar pelo Menu Iniciar.';
                    } else {
                        if (nbScreen) {
                            nbScreen.classList.remove('is-safe');
                            nbScreen.classList.add('is-overload');
                        }
                        if (nbTitle) nbTitle.innerHTML = '🚨 <span style="color:#fca5a5;">SOBRECARGA! (~1.100 VA / 600 VA) — Risco de desarmar ou queimar o nobreak!</span>';
                        if (nbBar) {
                            nbBar.style.width = '100%';
                            nbBar.style.background = 'linear-gradient(90deg, #dc2626, #f87171)';
                        }
                        if (nbDesc) nbDesc.innerHTML = '<strong>NUNCA ligue impressoras a laser ou multifuncionais no nobreak!</strong> Ao aquecer o fusor para imprimir, ela gera um pico enorme de corrente que desarma o equipamento ou destrói a bateria. Ligue a impressora em um <strong>filtro de linha separado</strong>.';
                    }
                });
            });
        }

        // 9. Timeline Interativa da Evolução do Windows (Aula 4)
        const winTimeline = container.querySelector('#p4-win-timeline');
        if (winTimeline) {
            const WIN_VERSIONS = {
                '95': {
                    year: 'Ano: 1995',
                    tag: '🚀 Trouxe o Botão Iniciar',
                    title: 'Windows 95',
                    desc: 'Uma verdadeira revolução na história da informática! Foi a primeira versão a trazer o famoso <strong>Botão Iniciar</strong> e a Barra de Tarefas, moldando como usamos computadores até hoje.'
                },
                '98': {
                    year: 'Ano: 1998',
                    tag: '🌐 Popularizou a Internet',
                    title: 'Windows 98',
                    desc: 'Trouxe muito mais estabilidade, suporte melhorado a dispositivos USB e foi o grande responsável por <strong>popularizar o acesso à internet</strong> dentro das casas.'
                },
                'xp': {
                    year: 'Ano: 2001',
                    tag: '❤️ O Mais Amado',
                    title: 'Windows XP',
                    desc: 'Um dos sistemas operacionais mais queridos e duradouros da história. Extremamente leve, intuitivo e lembrado até hoje pela clássica tela de fundo verde com céu azul.'
                },
                'vista': {
                    year: 'Ano: 2007',
                    tag: '💎 Visual Pesado',
                    title: 'Windows Vista',
                    desc: 'Apostou em um visual chamativo com janelas transparentes (efeito Aero), mas era considerado <strong>muito pesado</strong> e travava com facilidade nos computadores simples da época.'
                },
                '7': {
                    year: 'Ano: 2009',
                    tag: '🏆 Sucesso Corporativo',
                    title: 'Windows 7',
                    desc: 'Corrigiu tudo o que o Vista errou: ficou <strong>rápido, estável e seguro</strong>. Foi um sucesso absoluto em escritórios e escolas por mais de uma década.'
                },
                '8': {
                    year: 'Ano: 2012',
                    tag: '📱 Blocos para Toque',
                    title: 'Windows 8 e 8.1',
                    desc: 'Mudança radical: a Microsoft removeu o Menu Iniciar clássico e colocou uma tela cheia de <strong>blocos coloridos</strong> pensada para tablets — o que confundiu muitos usuários de PC.'
                },
                '10': {
                    year: 'Ano: 2015',
                    tag: '💻 Unificou PC e Notebook',
                    title: 'Windows 10',
                    desc: 'Trouxe o Menu Iniciar de volta, unificou a experiência em desktops e notebooks e entregou um sistema robusto, confiável e com longo período de suporte.'
                },
                '11': {
                    year: 'Ano: 2021',
                    tag: '✨ Padrão Atual',
                    title: 'Windows 11',
                    desc: 'O <strong>padrão atual do mercado</strong>! Tem design moderno com Menu Iniciar centralizado (inspirado em smartphones), foco em produtividade com múltiplas janelas e forte integração com a nuvem.'
                }
            };

            const verBtns = winTimeline.querySelectorAll('[data-win-ver]');
            const elYear = winTimeline.querySelector('#p4-win-year');
            const elTag = winTimeline.querySelector('#p4-win-tag');
            const elTitle = winTimeline.querySelector('#p4-win-title');
            const elDesc = winTimeline.querySelector('#p4-win-desc');

            verBtns.forEach(btn => {
                btn.addEventListener('click', () => {
                    const ver = btn.getAttribute('data-win-ver');
                    const info = WIN_VERSIONS[ver];
                    if (!info) return;
                    verBtns.forEach(b => b.classList.remove('active'));
                    btn.classList.add('active');
                    if (elYear) elYear.textContent = info.year;
                    if (elTag) elTag.textContent = info.tag;
                    if (elTitle) elTitle.textContent = info.title;
                    if (elDesc) elDesc.innerHTML = info.desc;
                });
            });
        }

        // 10. Mini-Desafio "Qual SO escolher?" (Aula 4)
        const soChallenge = container.querySelector('#p4-so-challenge');
        if (soChallenge) {
            const SO_SCENARIOS = [
                {
                    scenario: 'Reviver um computador antigo que está lento',
                    icon: 'fa-solid fa-recycle',
                    answer: 'linux',
                    exp: 'O Linux é gratuito, superleve e seguro — ideal para dar vida nova a computadores mais antigos que não rodam o Windows 11.'
                },
                {
                    scenario: 'Trabalhar em um escritório padrão com Excel, Word e sistemas corporativos',
                    icon: 'fa-solid fa-briefcase',
                    answer: 'windows',
                    exp: 'O Windows é o sistema padrão exigido na maioria das empresas, escritórios e programas administrativos do mercado.'
                },
                {
                    scenario: 'Usar um MacBook ou iMac focado em design no ecossistema Apple',
                    icon: 'fa-brands fa-apple',
                    answer: 'macos',
                    exp: 'O macOS é o sistema exclusivo dos computadores da Apple (MacBook/iMac), conhecido pela estabilidade e integração com iPhone/iPad.'
                }
            ];

            let idx = 0;
            let score = 0;
            let answered = false;

            const elCounter = soChallenge.querySelector('#p4-ch-counter');
            const elIcon = soChallenge.querySelector('#p4-ch-icon');
            const elScenario = soChallenge.querySelector('#p4-ch-scenario');
            const elFeedback = soChallenge.querySelector('#p4-ch-feedback');
            const btnNext = soChallenge.querySelector('#p4-ch-next');
            const btnRestart = soChallenge.querySelector('#p4-ch-restart');
            const answerBtns = soChallenge.querySelectorAll('[data-so-answer]');

            const renderScenario = () => {
                answered = false;
                const item = SO_SCENARIOS[idx];
                if (elCounter) elCounter.textContent = `Cenário ${idx + 1} de ${SO_SCENARIOS.length} • Pontos: ${score}`;
                if (elIcon) elIcon.innerHTML = `<i class="${item.icon}"></i>`;
                if (elScenario) elScenario.textContent = item.scenario;
                if (elFeedback) {
                    elFeedback.style.display = 'none';
                    elFeedback.className = 'hw-challenge-feedback';
                    elFeedback.textContent = '';
                }
                if (btnNext) btnNext.style.display = 'none';
                if (btnRestart) btnRestart.style.display = 'none';
                answerBtns.forEach(b => {
                    b.disabled = false;
                    b.classList.remove('correct', 'wrong');
                });
            };

            answerBtns.forEach(btn => {
                btn.addEventListener('click', () => {
                    if (answered) return;
                    answered = true;
                    const chosen = btn.getAttribute('data-so-answer');
                    const item = SO_SCENARIOS[idx];
                    const isRight = chosen === item.answer;
                    if (isRight) score++;

                    answerBtns.forEach(b => {
                        b.disabled = true;
                        const a = b.getAttribute('data-so-answer');
                        if (a === item.answer) b.classList.add('correct');
                        else if (b === btn && !isRight) b.classList.add('wrong');
                    });

                    if (elCounter) elCounter.textContent = `Cenário ${idx + 1} de ${SO_SCENARIOS.length} • Pontos: ${score}`;
                    if (elFeedback) {
                        elFeedback.style.display = 'block';
                        elFeedback.className = `hw-challenge-feedback ${isRight ? 'ok' : 'err'}`;
                        elFeedback.innerHTML = isRight
                            ? `✅ <strong>Escolha perfeita!</strong> ${item.exp}`
                            : `❌ <strong>Boa tentativa!</strong> ${item.exp}`;
                    }

                    if (idx < SO_SCENARIOS.length - 1) {
                        if (btnNext) btnNext.style.display = 'inline-flex';
                    } else {
                        if (elFeedback) {
                            elFeedback.innerHTML += `<br><strong style="display:inline-block;margin-top:6px;">🎯 Desafio concluído: você acertou ${score} de ${SO_SCENARIOS.length} cenários!</strong>`;
                        }
                        if (btnRestart) btnRestart.style.display = 'inline-flex';
                    }
                });
            });

            if (btnNext) {
                btnNext.addEventListener('click', () => {
                    idx++;
                    renderScenario();
                });
            }
            if (btnRestart) {
                btnRestart.addEventListener('click', () => {
                    idx = 0;
                    score = 0;
                    renderScenario();
                });
            }
            renderScenario();
        }

        // 11. Mini Área de Trabalho Interativa (Aula 5)
        const deskWidget = container.querySelector('#p5-desktop-widget');
        if (deskWidget) {
            const DESK_INFO = {
                wallpaper: {
                    badge: '🖼️ Fundo Personalizável',
                    title: 'Papel de Parede (Wallpaper)',
                    desc: 'É a imagem de fundo da tela inicial do Windows. Pode ser uma paisagem, o logotipo da empresa ou uma foto pessoal — totalmente personalizável sem afetar seus arquivos.'
                },
                icons: {
                    badge: '📁 Atalhos Rápidos',
                    title: 'Ícones da Área de Trabalho',
                    desc: 'São os pequenos desenhos na tela que funcionam como atalhos rápidos para abrir suas pastas, programas, Lixeira e arquivos mais usados com dois cliques.'
                },
                taskbar: {
                    badge: '📊 Controle Principal',
                    title: 'Barra de Tarefas',
                    desc: 'Fica na parte inferior da tela. Reúne o Menu Iniciar, a barra de pesquisa e mostra todos os programas abertos no momento para você alternar entre eles com 1 clique.'
                },
                tray: {
                    badge: '🕒 Canto Inferior Direito',
                    title: 'Relógio e Área de Notificação',
                    desc: 'Onde você confere hora e data, controla o volume do som, verifica o sinal do Wi-Fi/internet, nível da bateria (em notebooks) e notificações do Windows.'
                }
            };

            const deskBtns = deskWidget.querySelectorAll('[data-desk-part]');
            const elBadge = deskWidget.querySelector('#p5-desk-badge');
            const elTitle = deskWidget.querySelector('#p5-desk-title');
            const elDesc = deskWidget.querySelector('#p5-desk-desc');

            deskBtns.forEach(btn => {
                btn.addEventListener('click', () => {
                    const key = btn.getAttribute('data-desk-part');
                    const info = DESK_INFO[key];
                    if (!info) return;
                    deskBtns.forEach(b => {
                        b.classList.toggle('active', b.getAttribute('data-desk-part') === key);
                    });
                    if (elBadge) elBadge.textContent = info.badge;
                    if (elTitle) elTitle.textContent = info.title;
                    if (elDesc) elDesc.textContent = info.desc;
                });
            });
        }

        // 12. Simulação Rápida da Barra de Pesquisa do Menu Iniciar (Aula 5)
        const searchSim = container.querySelector('#p5-start-search');
        if (searchSim) {
            const searchInput = searchSim.querySelector('#p5-search-input');
            const searchRes = searchSim.querySelector('#p5-search-result');
            const chips = searchSim.querySelectorAll('[data-search-fill]');

            const MOCK_APPS = [
                { keys: ['calc', 'calculadora'], icon: 'fa-solid fa-calculator', name: 'Calculadora', desc: 'Aplicativo nativo do Windows para fazer contas rápidas.' },
                { keys: ['bloco', 'notas', 'notepad'], icon: 'fa-solid fa-file-lines', name: 'Bloco de Notas', desc: 'Editor de texto simples e leve para anotações rápidas.' },
                { keys: ['word', 'doc', 'texto'], icon: 'fa-solid fa-file-word', name: 'Microsoft Word', desc: 'Programa profissional para criar currículos, cartas e relatórios.' },
                { keys: ['config', 'engrenagem', 'wifi', 'som'], icon: 'fa-solid fa-gear', name: 'Configurações do Windows', desc: 'Painel para mudar papel de parede, Wi-Fi, som, senha e impressoras.' },
                { keys: ['excel', 'planilha'], icon: 'fa-solid fa-file-excel', name: 'Microsoft Excel', desc: 'Editor de planilhas eletrônicas, fórmulas e controles financeiros.' }
            ];

            const runMockSearch = (termRaw) => {
                if (!searchRes) return;
                const term = String(termRaw || '').trim().toLowerCase();
                if (!term) {
                    searchRes.innerHTML = '<i class="fa-solid fa-lightbulb" style="color:#fbbf24;"></i> Experimente digitar ou clicar em um dos botões acima para ver como o Windows encontra programas na hora!';
                    return;
                }
                const match = MOCK_APPS.find(app => app.keys.some(k => term.includes(k) || k.includes(term)));
                if (match) {
                    searchRes.innerHTML = `<strong style="color:#6ee7b7;"><i class="${match.icon}"></i> Melhor correspondência encontrada: ${match.name}</strong><br><span>${match.desc} <em>(É só clicar ou apertar Enter para abrir!)</em></span>`;
                } else {
                    searchRes.innerHTML = `<i class="fa-solid fa-magnifying-glass" style="color:#60a5fa;"></i> Buscando por <strong>"${escapeHtmlText(termRaw.trim())}"</strong> nos aplicativos, arquivos e configurações do Windows...`;
                }
            };

            if (searchInput) {
                searchInput.addEventListener('input', (e) => runMockSearch(e.target.value));
            }
            chips.forEach(chip => {
                chip.addEventListener('click', () => {
                    const val = chip.getAttribute('data-search-fill') || '';
                    if (searchInput) searchInput.value = val;
                    runMockSearch(val);
                });
            });
        }

        // 13. Simulador Real de Janela do Windows (Bloco de Notas - Teste) (Aula 5)
        const winSim = container.querySelector('#p5-window-sim');
        if (winSim) {
            const stage = winSim.querySelector('#p5-win-stage');
            const mockWin = winSim.querySelector('#p5-mock-window');
            const closedBox = winSim.querySelector('#p5-win-closed-state');
            const closedMsg = winSim.querySelector('#p5-closed-msg');
            const btnMin = winSim.querySelector('#p5-btn-min');
            const btnMax = winSim.querySelector('#p5-btn-max');
            const btnClose = winSim.querySelector('#p5-btn-close');
            const btnReopen = winSim.querySelector('#p5-btn-reopen');
            const tbItem = winSim.querySelector('#p5-tb-notepad');
            const statusMsg = winSim.querySelector('#p5-win-status-msg');

            let isMax = false;
            let state = 'open'; // 'open' | 'minimized' | 'closed'

            const showWindow = (statusText) => {
                state = 'open';
                if (mockWin) mockWin.style.display = 'block';
                if (closedBox) closedBox.style.display = 'none';
                if (tbItem) {
                    tbItem.style.display = 'inline-flex';
                    tbItem.classList.add('active');
                    tbItem.classList.remove('minimized');
                }
                if (statusMsg && statusText) statusMsg.textContent = statusText;
            };

            if (btnMin) {
                btnMin.addEventListener('click', () => {
                    state = 'minimized';
                    if (mockWin) mockWin.style.display = 'none';
                    if (closedBox) closedBox.style.display = 'block';
                    if (closedMsg) closedMsg.innerHTML = '➖ <strong>Janela minimizada!</strong> O Bloco de Notas <strong>continua aberto</strong> na Barra de Tarefas lá embaixo — clique nele para restaurar.';
                    if (btnReopen) btnReopen.innerHTML = '<i class="fa-solid fa-up-right-from-square"></i> Restaurar da Barra de Tarefas';
                    if (tbItem) {
                        tbItem.style.display = 'inline-flex';
                        tbItem.classList.remove('active');
                        tbItem.classList.add('minimized');
                    }
                    if (statusMsg) statusMsg.textContent = 'Minimizado: o programa continua aberto! Clique no botão laranja ao lado para trazê-lo de volta.';
                });
            }

            if (btnMax) {
                btnMax.addEventListener('click', () => {
                    isMax = !isMax;
                    if (mockWin) mockWin.classList.toggle('maximized', isMax);
                    if (stage) stage.classList.toggle('maximized', isMax);
                    btnMax.textContent = isMax ? '❐' : '▢';
                    if (statusMsg) {
                        statusMsg.textContent = isMax
                            ? '▢ Janela maximizada! Ocupou toda a largura. Clique em ❐ para restaurar ao tamanho normal.'
                            : '❐ Janela restaurada ao tamanho normal!';
                    }
                });
            }

            if (btnClose) {
                btnClose.addEventListener('click', () => {
                    state = 'closed';
                    isMax = false;
                    if (mockWin) {
                        mockWin.style.display = 'none';
                        mockWin.classList.remove('maximized');
                    }
                    if (stage) stage.classList.remove('maximized');
                    if (btnMax) btnMax.textContent = '▢';
                    if (closedBox) closedBox.style.display = 'block';
                    if (closedMsg) closedMsg.innerHTML = '❌ <strong>Janela fechada!</strong> Diferente de minimizar, o botão "X" encerrou o programa e ele saiu da Barra de Tarefas.';
                    if (btnReopen) btnReopen.innerHTML = '<i class="fa-solid fa-rotate-right"></i> Reabrir Bloco de Notas';
                    if (tbItem) tbItem.style.display = 'none';
                    if (statusMsg) statusMsg.textContent = 'Programa encerrado! Clique em "Reabrir Bloco de Notas" para testar novamente.';
                });
            }

            if (btnReopen) {
                btnReopen.addEventListener('click', () => {
                    const wasMin = state === 'minimized';
                    showWindow(wasMin
                        ? '✓ Janela restaurada da Barra de Tarefas sem perder o texto!'
                        : '✓ Bloco de Notas reaberto! Teste novamente os botões ─, ▢ e ✕.');
                });
            }

            if (tbItem) {
                tbItem.addEventListener('click', () => {
                    if (state === 'minimized') {
                        showWindow('✓ Janela restaurada clicando na Barra de Tarefas!');
                    } else if (state === 'open' && btnMin) {
                        btnMin.click();
                    }
                });
            }
        }

        // 14. Explorador de Gaveteiro Interativo (Módulo 2 — Aula 1)
        const drawerWidget = container.querySelector('#m2a1-drawer-widget');
        if (drawerWidget) {
            const DRAWER_INFO = {
                '1': {
                    badge: '📦 RECIPIENTE PRINCIPAL (Físico)',
                    title: 'Disco Rígido / SSD — O Arquivo de Aço',
                    desc: 'É o grande móvel de aço do escritório onde absolutamente tudo fica armazenado de forma permanente. Clique na <strong>Pasta "Documentos"</strong> acima para abrir a primeira gaveta!'
                },
                '2': {
                    badge: '📁 RECIPIENTE DE TEMA (Pasta Principal)',
                    title: 'Pasta "Documentos" — A Gaveta',
                    desc: 'Separa os grandes assuntos do seu computador (como Documentos, Fotos ou Trabalho). Clique na <strong>Subpasta "Contas a Pagar"</strong> para abrir a divisória interna!'
                },
                '3': {
                    badge: '📂 RECIPIENTE INTERNO (Subpasta)',
                    title: 'Subpasta "Contas a Pagar" — Pasta de Papel',
                    desc: 'Uma pasta criada dentro de outra pasta para manter tudo bem organizado por assunto ou mês. Agora clique em <strong>"Conta_de_Luz.pdf"</strong> para ver o conteúdo real!'
                },
                '4': {
                    badge: '📄 CONTEÚDO REAL (Arquivo)',
                    title: 'Arquivo "Conta_de_Luz.pdf" — A Folha de Papel',
                    desc: 'Aqui está o <strong>conteúdo de verdade</strong> (pode ser um PDF, foto, currículo no Word ou planilha do Excel). Pastas apenas guardam; arquivos são a informação real!'
                }
            };

            const lvlBtns = drawerWidget.querySelectorAll('[data-drawer-lvl]');
            const elBadge = drawerWidget.querySelector('#m2a1-drawer-badge');
            const elTitle = drawerWidget.querySelector('#m2a1-drawer-title');
            const elDesc = drawerWidget.querySelector('#m2a1-drawer-desc');

            lvlBtns.forEach(btn => {
                btn.addEventListener('click', () => {
                    const lvl = btn.getAttribute('data-drawer-lvl');
                    const info = DRAWER_INFO[lvl];
                    if (!info) return;

                    lvlBtns.forEach(b => b.classList.remove('active'));
                    btn.classList.add('active');

                    // Expande o ramo filho imediatamente abaixo ao clicar
                    const branch = drawerWidget.querySelector(`[data-branch="${lvl}"]`);
                    if (branch) {
                        const willOpen = !branch.classList.contains('open');
                        branch.classList.add('open');
                        const arrowIcon = btn.querySelector('.m2-tree-arrow i');
                        if (arrowIcon && (arrowIcon.classList.contains('fa-chevron-right') || arrowIcon.classList.contains('fa-chevron-down'))) {
                            arrowIcon.className = 'fa-solid fa-chevron-down';
                        }
                        if (!willOpen && lvl !== '1') {
                            // Mantém aberto para facilitar a exploração progressiva, apenas foca o nível clicado
                        }
                    }

                    if (elBadge) elBadge.textContent = info.badge;
                    if (elTitle) elTitle.textContent = info.title;
                    if (elDesc) elDesc.innerHTML = info.desc;
                });
            });
        }

        // 15. Card Expansível "Bônus: Modo Produtividade" (Módulo 2 — Aula 1)
        const bonusBox = container.querySelector('#m2a1-bonus-box');
        const bonusToggle = container.querySelector('#m2a1-bonus-toggle');
        if (bonusBox && bonusToggle) {
            bonusToggle.addEventListener('click', () => {
                bonusBox.classList.toggle('open');
            });
        }

        // 16. Simulador Prático: Copiar vs. Recortar (Módulo 2 — Aula 1)
        const ccSim = container.querySelector('#m2a1-copycut-sim');
        if (ccSim) {
            const folderABody = ccSim.querySelector('#m2-folder-a-body');
            const folderBBody = ccSim.querySelector('#m2-folder-b-body');
            const arrowEl = ccSim.querySelector('#m2-sim-arrow');
            const feedbackEl = ccSim.querySelector('#m2-sim-feedback');
            const btnCopy = ccSim.querySelector('#m2-btn-copy');
            const btnCut = ccSim.querySelector('#m2-btn-cut');
            const btnReset = ccSim.querySelector('#m2-btn-reset');

            const fileChipHtml = '<div class="m2-file-chip"><i class="fa-solid fa-image" style="color: #60a5fa;"></i> <strong>Foto.jpg</strong></div>';

            const pulseArrow = () => {
                if (!arrowEl) return;
                arrowEl.classList.add('pulse');
                setTimeout(() => arrowEl.classList.remove('pulse'), 450);
            };

            const resetCopyCut = () => {
                if (folderABody) folderABody.innerHTML = fileChipHtml;
                if (folderBBody) folderBBody.innerHTML = '<span class="m2-empty-hint">(Pasta vazia)</span>';
                if (feedbackEl) {
                    feedbackEl.className = 'm2-sim-feedback';
                    feedbackEl.innerHTML = '<i class="fa-solid fa-circle-info" style="color: #60a5fa;"></i> Clique em <strong>Copiar e Colar</strong> ou <strong>Recortar e Colar</strong> acima para observar o que acontece com o arquivo <code>Foto.jpg</code>!';
                }
            };

            if (btnCopy) {
                btnCopy.addEventListener('click', () => {
                    pulseArrow();
                    if (folderABody) folderABody.innerHTML = fileChipHtml;
                    if (folderBBody) folderBBody.innerHTML = fileChipHtml;
                    if (feedbackEl) {
                        feedbackEl.className = 'm2-sim-feedback is-copy';
                        feedbackEl.innerHTML = '✅ <strong>COPIAR + COLAR (<kbd>Ctrl</kbd>+<kbd>C</kbd> / <kbd>Ctrl</kbd>+<kbd>V</kbd>):</strong> O arquivo foi <strong>duplicado</strong> (como um xerox)! O original continua intacto na Pasta A e uma cópia idêntica apareceu na Pasta B.';
                    }
                });
            }

            if (btnCut) {
                btnCut.addEventListener('click', () => {
                    pulseArrow();
                    if (folderABody) {
                        folderABody.innerHTML = '<div class="m2-file-chip cut-ghost"><i class="fa-solid fa-image" style="color: #60a5fa;"></i> <strong>Foto.jpg</strong></div>';
                    }
                    setTimeout(() => {
                        if (folderABody) folderABody.innerHTML = '<span class="m2-empty-hint">(Arquivo movido!)</span>';
                        if (folderBBody) folderBBody.innerHTML = fileChipHtml;
                    }, 320);
                    if (feedbackEl) {
                        feedbackEl.className = 'm2-sim-feedback is-cut';
                        feedbackEl.innerHTML = '✂️ <strong>RECORTAR + COLAR (<kbd>Ctrl</kbd>+<kbd>X</kbd> / <kbd>Ctrl</kbd>+<kbd>V</kbd>):</strong> O arquivo foi <strong>movido definitivamente</strong>! Ele saiu da Pasta A e agora existe apenas na Pasta B.';
                    }
                });
            }

            if (btnReset) btnReset.addEventListener('click', resetCopyCut);
        }

        // 17. Simulador Interativo de Pastas e Barra de Endereços / Breadcrumb (Módulo 2 — Aula 2)
        const explorerSim = container.querySelector('#m2a2-explorer-sim');
        if (explorerSim) {
            const TREE = {
                root: {
                    label: 'Área de Trabalho',
                    parent: null,
                    path: ['root'],
                    tip: 'Você está na <strong>Área de Trabalho</strong>. Clique em <strong>Empresa</strong> para entrar na pasta principal (o Tronco da árvore).',
                    items: [
                        { id: 'empresa', type: 'folder', name: 'Empresa', sub: 'Pasta Principal (Tronco)' }
                    ]
                },
                empresa: {
                    label: 'Empresa',
                    parent: 'root',
                    path: ['root', 'empresa'],
                    tip: 'Dentro de <strong>Empresa</strong> estão os departamentos (Subpastas de Nível 1). Clique em <strong>RH</strong>, <strong>Financeiro</strong> ou <strong>Vendas</strong>!',
                    items: [
                        { id: 'financeiro', type: 'folder', name: 'Financeiro', sub: 'Subpasta Nível 1' },
                        { id: 'rh', type: 'folder', name: 'RH', sub: 'Subpasta Nível 1' },
                        { id: 'vendas', type: 'folder', name: 'Vendas', sub: 'Subpasta Nível 1' }
                    ]
                },
                financeiro: {
                    label: 'Financeiro',
                    parent: 'empresa',
                    path: ['root', 'empresa', 'financeiro'],
                    tip: 'Você entrou em <strong>Empresa > Financeiro</strong>. Agora escolha o ano (Subpasta de Nível 2) ou clique em <strong>Empresa</strong> na Barra de Endereços acima para voltar direto!',
                    items: [
                        { id: 'fin_2025', type: 'folder', name: '2025', sub: 'Subpasta Nível 2' },
                        { id: 'fin_2026', type: 'folder', name: '2026', sub: 'Subpasta Nível 2' }
                    ]
                },
                fin_2025: {
                    label: '2025',
                    parent: 'financeiro',
                    path: ['root', 'empresa', 'financeiro', 'fin_2025'],
                    tip: 'Você chegou às <strong>Folhas (Arquivos)</strong>! Experimente clicar em <strong>Empresa</strong> lá na Barra de Endereços para voltar dois níveis em 1 clique.',
                    items: [
                        { id: 'f_fin25', type: 'excel', name: 'Planilha_Anual_2025.xlsx', sub: 'Arquivo Excel' }
                    ]
                },
                fin_2026: {
                    label: '2026',
                    parent: 'financeiro',
                    path: ['root', 'empresa', 'financeiro', 'fin_2026'],
                    tip: 'Arquivos de 2026 do Financeiro! Teste clicar em <strong>Empresa</strong> na Barra de Endereços acima para navegar sem fechar a janela.',
                    items: [
                        { id: 'f_fin26a', type: 'excel', name: 'Fluxo_Caixa_2026.xlsx', sub: 'Arquivo Excel' },
                        { id: 'f_fin26b', type: 'pdf', name: 'Nota_Fiscal_01.pdf', sub: 'Arquivo PDF' }
                    ]
                },
                rh: {
                    label: 'RH',
                    parent: 'empresa',
                    path: ['root', 'empresa', 'rh'],
                    tip: 'Você está em <strong>Empresa > RH</strong>. Clique na subpasta <strong>2026</strong> para achar o Recibo de Março!',
                    items: [
                        { id: 'rh_2025', type: 'folder', name: '2025', sub: 'Subpasta Nível 2' },
                        { id: 'rh_2026', type: 'folder', name: '2026', sub: 'Subpasta Nível 2' }
                    ]
                },
                rh_2025: {
                    label: '2025',
                    parent: 'rh',
                    path: ['root', 'empresa', 'rh', 'rh_2025'],
                    tip: 'Você chegou ao arquivo final! Clique em <strong>RH</strong> ou <strong>Empresa</strong> na Barra de Endereços para voltar rápido.',
                    items: [
                        { id: 'f_rh25', type: 'pdf', name: 'Folha_Pagamento_2025.pdf', sub: 'Arquivo PDF' }
                    ]
                },
                rh_2026: {
                    label: '2026',
                    parent: 'rh',
                    path: ['root', 'empresa', 'rh', 'rh_2026'],
                    tip: '🎯 <strong>Achou!</strong> Olhe o caminho lá em cima: <code>Este Computador > Área de Trabalho > Empresa > RH > 2026</code>. Agora clique em <strong>Empresa</strong> na barra acima para testar o retorno rápido!',
                    items: [
                        { id: 'f_rh26a', type: 'pdf', name: 'Recibo_Marco_2026.pdf', sub: 'Arquivo PDF' },
                        { id: 'f_rh26b', type: 'doc', name: 'Ferias_Equipe_2026.docx', sub: 'Documento Word' }
                    ]
                },
                vendas: {
                    label: 'Vendas',
                    parent: 'empresa',
                    path: ['root', 'empresa', 'vendas'],
                    tip: 'Dentro de <strong>Empresa > Vendas</strong>. Escolha o ano ou clique em <strong>Empresa</strong> no topo para trocar de departamento.',
                    items: [
                        { id: 'v_2025', type: 'folder', name: '2025', sub: 'Subpasta Nível 2' },
                        { id: 'v_2026', type: 'folder', name: '2026', sub: 'Subpasta Nível 2' }
                    ]
                },
                v_2025: {
                    label: '2025',
                    parent: 'vendas',
                    path: ['root', 'empresa', 'vendas', 'v_2025'],
                    tip: 'Relatórios de 2025 encontrados! Clique em <strong>Empresa</strong> na Barra de Endereços para voltar direto.',
                    items: [
                        { id: 'f_v25', type: 'excel', name: 'Relatorio_Vendas_2025.xlsx', sub: 'Arquivo Excel' }
                    ]
                },
                v_2026: {
                    label: '2026',
                    parent: 'vendas',
                    path: ['root', 'empresa', 'vendas', 'v_2026'],
                    tip: 'Propostas de 2026 encontradas! Clique em qualquer pasta anterior na Barra de Endereços para voltar na hora.',
                    items: [
                        { id: 'f_v26', type: 'pdf', name: 'Proposta_Cliente_2026.pdf', sub: 'Arquivo PDF' }
                    ]
                }
            };

            const crumbsEl = explorerSim.querySelector('#m2a2-breadcrumbs');
            const gridEl = explorerSim.querySelector('#m2a2-folder-grid');
            const tipEl = explorerSim.querySelector('#m2a2-explorer-tip');
            const backBtn = explorerSim.querySelector('#m2a2-btn-back');
            let currentNodeId = 'empresa';

            const getIconHtml = (type) => {
                if (type === 'folder') return '<i class="fa-solid fa-folder" style="color: #fbbf24;"></i>';
                if (type === 'pdf') return '<i class="fa-solid fa-file-pdf" style="color: #f87171;"></i>';
                if (type === 'excel') return '<i class="fa-solid fa-file-excel" style="color: #34d399;"></i>';
                return '<i class="fa-solid fa-file-word" style="color: #60a5fa;"></i>';
            };

            const renderNode = (nodeId, customTip = '') => {
                const node = TREE[nodeId] || TREE.root;
                currentNodeId = nodeId;
                if (backBtn) backBtn.disabled = !node.parent;

                if (crumbsEl) {
                    const parts = ['<span class="m2a2-crumb" style="cursor:default;color:#94a3b8;">Este Computador</span>'];
                    node.path.forEach((pId, idx) => {
                        const pNode = TREE[pId];
                        if (!pNode) return;
                        const isLast = idx === node.path.length - 1;
                        parts.push('<span class="m2a2-crumb-sep"><i class="fa-solid fa-chevron-right"></i></span>');
                        parts.push(`<button type="button" class="m2a2-crumb ${isLast ? 'current' : ''}" data-crumb-id="${pId}">${escapeHtmlText(pNode.label)}</button>`);
                    });
                    crumbsEl.innerHTML = parts.join('');
                    crumbsEl.querySelectorAll('[data-crumb-id]').forEach(btn => {
                        btn.addEventListener('click', () => {
                            const targetId = btn.getAttribute('data-crumb-id');
                            if (targetId && targetId !== currentNodeId) {
                                renderNode(targetId, `⚡ <strong>Voltou direto pela Barra de Endereços!</strong> Você saltou para <strong>${escapeHtmlText(TREE[targetId].label)}</strong> sem precisar fechar a janela.`);
                            }
                        });
                    });
                }

                if (gridEl) {
                    gridEl.innerHTML = node.items.map(it => `
                        <button type="button" class="m2a2-item-btn" data-exp-item="${it.id}" data-exp-type="${it.type}">
                            ${getIconHtml(it.type)}
                            <strong>${escapeHtmlText(it.name)}</strong>
                            <small>${escapeHtmlText(it.sub)}</small>
                        </button>
                    `).join('');

                    gridEl.querySelectorAll('[data-exp-item]').forEach(btn => {
                        btn.addEventListener('click', () => {
                            const targetId = btn.getAttribute('data-exp-item');
                            const type = btn.getAttribute('data-exp-type');
                            if (type === 'folder' && TREE[targetId]) {
                                renderNode(targetId);
                            } else {
                                const fileName = btn.querySelector('strong')?.textContent || 'Arquivo';
                                if (tipEl) {
                                    tipEl.innerHTML = `<i class="fa-solid fa-file-circle-check" style="color:#34d399;"></i> <span>Você abriu o arquivo final <strong>${escapeHtmlText(fileName)}</strong>! Agora teste clicar em <strong>Empresa</strong> lá na Barra de Endereços para voltar direto ao topo.</span>`;
                                }
                            }
                        });
                    });
                }

                if (tipEl) {
                    tipEl.innerHTML = `<i class="fa-solid fa-compass" style="color:#60a5fa;"></i> <span>${customTip || node.tip}</span>`;
                }
            };

            if (backBtn) {
                backBtn.addEventListener('click', () => {
                    const node = TREE[currentNodeId];
                    if (node && node.parent) renderNode(node.parent);
                });
            }

            renderNode('empresa');
        }

        // 18. Simulador de Seleção Múltipla (Shift vs. Ctrl vs. Ctrl+A) (Módulo 2 — Aula 2)
        const selSim = container.querySelector('#m2a2-select-sim');
        if (selSim) {
            const fileCards = selSim.querySelectorAll('[data-file-idx]');
            const modeBtns = selSim.querySelectorAll('[data-sel-mode]');
            const fbEl = selSim.querySelector('#m2a2-sel-feedback');

            const applySelection = (indices, cssClass, htmlMsg) => {
                const set = new Set(indices);
                fileCards.forEach(card => {
                    const idx = parseInt(card.getAttribute('data-file-idx'), 10);
                    card.classList.toggle('selected', set.has(idx));
                });
                if (fbEl) {
                    fbEl.className = `m2-sim-feedback${cssClass ? ' ' + cssClass : ''}`;
                    fbEl.innerHTML = htmlMsg;
                }
            };

            modeBtns.forEach(btn => {
                btn.addEventListener('click', () => {
                    const mode = btn.getAttribute('data-sel-mode');
                    if (mode === 'shift') {
                        applySelection([1, 2, 3, 4], 'is-copy', '✅ <strong>Modo <kbd>Shift</kbd> (Sequência):</strong> Clicando em <code>Foto_01</code>, segurando <strong>Shift</strong> e clicando em <code>Foto_04</code>, o Windows seleciona <strong>todos os 4 arquivos em sequência</strong>!');
                    } else if (mode === 'ctrl') {
                        applySelection([1, 3, 6], 'is-cut', '🎯 <strong>Modo <kbd>Ctrl</kbd> (Alternados / Pingados):</strong> Segurando <strong>Ctrl</strong> e clicando apenas nos desejados, selecionamos <code>Foto_01</code>, <code>Foto_03</code> e <code>Foto_06</code> pulando os outros!');
                    } else if (mode === 'all') {
                        applySelection([1, 2, 3, 4, 5, 6], 'is-copy', '⚡ <strong>Modo <kbd>Ctrl</kbd> + <kbd>A</kbd> (Selecionar Tudo):</strong> Todos os <strong>6 arquivos</strong> da pasta foram selecionados de uma só vez!');
                    } else {
                        applySelection([], '', '<i class="fa-solid fa-circle-info" style="color: #60a5fa;"></i> Seleção limpa! Clique em um dos botões acima ou clique diretamente nas fotos.');
                    }
                });
            });

            fileCards.forEach(card => {
                card.addEventListener('click', () => {
                    card.classList.toggle('selected');
                    const count = selSim.querySelectorAll('.m2a2-file-card.selected').length;
                    if (fbEl) {
                        fbEl.className = 'm2-sim-feedback';
                        fbEl.innerHTML = count > 0
                            ? `<i class="fa-solid fa-check" style="color:#34d399;"></i> <strong>${count} de ${fileCards.length} arquivo(s) selecionado(s)</strong> manualmente (como se estivesse segurando <kbd>Ctrl</kbd>).`
                            : '<i class="fa-solid fa-circle-info" style="color: #60a5fa;"></i> Nenhum arquivo selecionado.';
                    }
                });
            });
        }

        // 19. Card Expansível Bônus Produtividade (Módulo 2 — Aula 2)
        const bonus2Box = container.querySelector('#m2a2-bonus-box');
        const bonus2Toggle = container.querySelector('#m2a2-bonus-toggle');
        if (bonus2Box && bonus2Toggle) {
            bonus2Toggle.addEventListener('click', () => {
                bonus2Box.classList.toggle('open');
            });
        }

        // 20. Mini Simulador de Personalização do Windows (Módulo 2 — Aula 3)
        const themeSim = container.querySelector('#m2a3-theme-sim');
        if (themeSim) {
            const screenEl = themeSim.querySelector('#m2a3-mock-screen');
            const wpBtns = themeSim.querySelectorAll('[data-wp]');
            const darkSwitch = themeSim.querySelector('#m2a3-dark-switch');
            const modeText = themeSim.querySelector('#m2a3-mode-text');
            const themeHint = themeSim.querySelector('#m2a3-theme-hint');

            wpBtns.forEach(btn => {
                btn.addEventListener('click', () => {
                    const wp = btn.getAttribute('data-wp');
                    wpBtns.forEach(b => b.classList.remove('active'));
                    btn.classList.add('active');
                    if (screenEl) {
                        screenEl.classList.remove('wp-paisagem', 'wp-gradiente', 'wp-solida');
                        screenEl.classList.add(`wp-${wp}`);
                    }
                });
            });

            if (darkSwitch) {
                darkSwitch.addEventListener('change', () => {
                    const isDark = darkSwitch.checked;
                    if (screenEl) {
                        screenEl.classList.toggle('is-dark', isDark);
                        screenEl.classList.toggle('is-light', !isDark);
                    }
                    if (modeText) {
                        modeText.innerHTML = isDark
                            ? '<i class="fa-solid fa-moon"></i> Modo Escuro'
                            : '<i class="fa-solid fa-sun" style="color:#fbbf24;"></i> Modo Claro';
                    }
                    if (themeHint) {
                        themeHint.textContent = isDark
                            ? 'Modo Escuro ativo: menos brilho branco, ideal para leitura prolongada e uso à noite.'
                            : 'Modo Claro ativo: fundo branco clássico, útil em ambientes muito iluminados (pode cansar mais os olhos à noite).';
                    }
                });
            }
        }

        // 21. Simulador Interativo: Atalho vs. Arquivo Original (Módulo 2 — Aula 3)
        const scSim = container.querySelector('#m2a3-shortcut-sim');
        if (scSim) {
            const origPanel = scSim.querySelector('#m2a3-orig-panel');
            const safeBadge = scSim.querySelector('#m2a3-safe-badge');
            const deskBody = scSim.querySelector('#m2a3-desk-body');
            const fbEl = scSim.querySelector('#m2a3-sc-feedback');
            const btnDel = scSim.querySelector('#m2a3-btn-del-sc');
            const btnReset = scSim.querySelector('#m2a3-btn-reset-sc');

            const shortcutHtml = `
                <div class="m2-file-chip m2a3-shortcut-chip" id="m2a3-shortcut-file">
                    <span class="m2a3-icon-badge-wrap">
                        <i class="fa-solid fa-file-excel" style="color: #34d399; font-size: 18px;"></i>
                        <span class="m2a3-blue-arrow" title="Setinha azul de Atalho">↗</span>
                    </span>
                    <strong>Planilha_Clientes — Atalho</strong>
                </div>
            `;

            if (btnDel) {
                btnDel.addEventListener('click', () => {
                    if (deskBody) deskBody.innerHTML = '<span class="m2-empty-hint">🗑️ Atalho enviado para a Lixeira!</span>';
                    if (origPanel) origPanel.classList.add('safe-glow');
                    if (safeBadge) safeBadge.style.display = 'inline-flex';
                    if (fbEl) {
                        fbEl.className = 'm2-sim-feedback is-copy';
                        fbEl.innerHTML = '✅ <strong>REGRA DE OURO COMPROVADA:</strong> O atalho sumiu da Área de Trabalho, mas <strong>o arquivo original continua intacto e seguro na Pasta Documentos!</strong>';
                    }
                });
            }

            if (btnReset) {
                btnReset.addEventListener('click', () => {
                    if (deskBody) deskBody.innerHTML = shortcutHtml;
                    if (origPanel) origPanel.classList.remove('safe-glow');
                    if (safeBadge) safeBadge.style.display = 'none';
                    if (fbEl) {
                        fbEl.className = 'm2-sim-feedback';
                        fbEl.innerHTML = '<i class="fa-solid fa-circle-info" style="color: #60a5fa;"></i> Repare na <strong>setinha azul (↗)</strong> no canto do ícone à direita. Clique em <strong>Apagar Atalho</strong> para ver o que acontece com o arquivo original!';
                    }
                });
            }
        }

        // 22. Demonstração Interativa: Fixar Programas na Barra de Tarefas (Módulo 2 — Aula 3)
        const pinSim = container.querySelector('#m2a3-pin-sim');
        if (pinSim) {
            const APPS = {
                calc: { label: 'Calculadora', icon: 'fa-solid fa-calculator', color: '#34d399' },
                browser: { label: 'Navegador', icon: 'fa-solid fa-globe', color: '#60a5fa' },
                notes: { label: 'Bloco de Notas', icon: 'fa-solid fa-file-lines', color: '#a78bfa' }
            };
            const pinnedOrder = [];
            const pinBtns = pinSim.querySelectorAll('[data-pin-app]');
            const pinsContainer = pinSim.querySelector('#m2a3-tb-pins');

            const renderPins = () => {
                if (!pinsContainer) return;
                const allPins = [
                    { label: 'Explorador', icon: 'fa-solid fa-folder', color: '#fbbf24' },
                    ...pinnedOrder.map(k => APPS[k])
                ];
                pinsContainer.innerHTML = allPins.map((app, i) => `
                    <span class="m2a3-pinned-app" title="Atalho: Win + ${i + 1}">
                        <small>${i + 1}</small>
                        <i class="${app.icon}" style="color:${app.color};"></i>
                        ${app.label}
                    </span>
                `).join('');
            };

            pinBtns.forEach(btn => {
                btn.addEventListener('click', () => {
                    const key = btn.getAttribute('data-pin-app');
                    const app = APPS[key];
                    if (!app) return;
                    const pos = pinnedOrder.indexOf(key);
                    if (pos === -1) {
                        pinnedOrder.push(key);
                        btn.innerHTML = `<i class="fa-solid fa-check"></i> ${app.label} Fixado (Desafixar)`;
                        btn.classList.remove('btn-primary');
                        btn.classList.add('btn-success');
                    } else {
                        pinnedOrder.splice(pos, 1);
                        btn.innerHTML = `<i class="fa-solid fa-plus"></i> Fixar ${app.label}`;
                        btn.classList.remove('btn-success');
                        btn.classList.add('btn-primary');
                    }
                    renderPins();
                });
            });
            renderPins();
        }

        // 23. Card Expansível Bônus Produtividade (Módulo 2 — Aula 3)
        const bonus3Box = container.querySelector('#m2a3-bonus-box');
        const bonus3Toggle = container.querySelector('#m2a3-bonus-toggle');
        if (bonus3Box && bonus3Toggle) {
            bonus3Toggle.addEventListener('click', () => {
                bonus3Box.classList.toggle('open');
            });
        }

        // 24. Simulador "Este Computador" — Conectar Pen Drive (Módulo 2 — Aula 4)
        const thisPcSim = container.querySelector('#m2a4-thispc-sim');
        if (thisPcSim) {
            const btnPlug = thisPcSim.querySelector('#m2a4-btn-plug');
            const usbCard = thisPcSim.querySelector('#m2a4-usb-drive');
            const plugFb = thisPcSim.querySelector('#m2a4-plug-feedback');
            let plugged = false;

            if (btnPlug) {
                btnPlug.addEventListener('click', () => {
                    plugged = !plugged;
                    if (usbCard) usbCard.style.display = plugged ? 'flex' : 'none';
                    if (plugged) {
                        btnPlug.innerHTML = '<i class="fa-solid fa-eject"></i> Desconectar Pen Drive';
                        btnPlug.classList.remove('btn-primary');
                        btnPlug.classList.add('btn-secondary');
                        if (plugFb) {
                            plugFb.className = 'm2-sim-feedback is-copy';
                            plugFb.innerHTML = '✅ <strong>Pen Drive reconhecido!</strong> O Windows atribuiu automaticamente a letra <strong>(E:)</strong> ao lado do Disco Local (C:). Agora é só dar dois cliques nele como se fosse uma pasta normal!';
                        }
                    } else {
                        btnPlug.innerHTML = '<i class="fa-brands fa-usb"></i> 🔌 Simular Conexão do Pen Drive';
                        btnPlug.classList.remove('btn-secondary');
                        btnPlug.classList.add('btn-primary');
                        if (plugFb) {
                            plugFb.className = 'm2-sim-feedback';
                            plugFb.innerHTML = '<i class="fa-solid fa-circle-info" style="color: #60a5fa;"></i> Pen Drive desconectado. Clique em <strong>Simular Conexão do Pen Drive</strong> para testar novamente!';
                        }
                    }
                });
            }
        }

        // 25. Simulador "Teste na Gráfica: Arquivo Original vs. Atalho" (Módulo 2 — Aula 4)
        const graficaSim = container.querySelector('#m2a4-grafica-sim');
        if (graficaSim) {
            const btns = graficaSim.querySelectorAll('[data-grafica-test]');
            const screen = graficaSim.querySelector('#m2a4-grafica-screen');

            btns.forEach(btn => {
                btn.addEventListener('click', () => {
                    const mode = btn.getAttribute('data-grafica-test');
                    if (!screen) return;
                    if (mode === 'atalho') {
                        screen.className = 'm2a4-grafica-screen is-error';
                        screen.innerHTML = '<i class="fa-solid fa-circle-xmark" style="font-size:20px;color:#f87171;margin-top:2px;"></i> <div><strong>❌ Erro! O arquivo não abre.</strong><br>Você copiou apenas o <em>caminho (atalho com setinha azul)</em>, e o arquivo original ficou no seu computador em casa!</div>';
                    } else {
                        screen.className = 'm2a4-grafica-screen is-ok';
                        screen.innerHTML = '<i class="fa-solid fa-circle-check" style="font-size:20px;color:#34d399;margin-top:2px;"></i> <div><strong>✅ Sucesso! O documento abriu perfeitamente e está pronto para imprimir.</strong><br>Como você copiou o <em>arquivo original</em>, ele funciona em qualquer computador!</div>';
                    }
                });
            });
        }

        // 26. Card Expansível Bônus Produtividade e Segurança (Módulo 2 — Aula 4)
        const bonus4Box = container.querySelector('#m2a4-bonus-box');
        const bonus4Toggle = container.querySelector('#m2a4-bonus-toggle');
        if (bonus4Box && bonus4Toggle) {
            bonus4Toggle.addEventListener('click', () => {
                bonus4Box.classList.toggle('open');
            });
        }

        // 27. Simulador da Bandeja do Windows — Ejetar com Segurança (Módulo 2 — Aula 4)
        const ejectSim = container.querySelector('#m2a4-eject-sim');
        if (ejectSim) {
            const trayToggle = ejectSim.querySelector('#m2a4-tray-toggle');
            const hiddenTray = ejectSim.querySelector('#m2a4-hidden-tray');
            const usbTrayBtn = ejectSim.querySelector('#m2a4-usb-tray-btn');
            const usbMenu = ejectSim.querySelector('#m2a4-usb-menu');
            const btnDoEject = ejectSim.querySelector('#m2a4-btn-do-eject');
            const ejectToast = ejectSim.querySelector('#m2a4-eject-toast');
            const guideEl = ejectSim.querySelector('#m2a4-eject-guide');
            const btnReplug = ejectSim.querySelector('#m2a4-btn-replug');
            let ejected = false;

            if (trayToggle) {
                trayToggle.addEventListener('click', () => {
                    if (ejected) return;
                    const isOpen = hiddenTray && hiddenTray.style.display !== 'none';
                    if (hiddenTray) hiddenTray.style.display = isOpen ? 'none' : 'inline-flex';
                    if (usbMenu) usbMenu.style.display = 'none';
                    trayToggle.classList.remove('pulse');
                    if (guideEl) {
                        guideEl.innerHTML = isOpen
                            ? '👉 <strong>Passo 1:</strong> Clique na setinha para cima <strong>(⌃)</strong> perto do relógio na barra abaixo!'
                            : '👉 <strong>Passo 2:</strong> Ótimo! Agora clique no <strong>ícone verde de USB</strong> que apareceu na caixinha acima!';
                    }
                });
            }

            if (usbTrayBtn) {
                usbTrayBtn.addEventListener('click', () => {
                    if (ejected) return;
                    if (hiddenTray) hiddenTray.style.display = 'none';
                    if (usbMenu) usbMenu.style.display = 'block';
                    if (guideEl) {
                        guideEl.innerHTML = '👉 <strong>Passo 3:</strong> Agora clique em <strong>"Ejetar Pen Drive SanDisk (E:)"</strong> no menu que abriu!';
                    }
                });
            }

            if (btnDoEject) {
                btnDoEject.addEventListener('click', () => {
                    ejected = true;
                    if (usbMenu) usbMenu.style.display = 'none';
                    if (hiddenTray) hiddenTray.style.display = 'none';
                    if (ejectToast) ejectToast.style.display = 'flex';
                    if (btnReplug) btnReplug.style.display = 'inline-flex';
                    if (guideEl) {
                        guideEl.innerHTML = '🎉 <strong>Perfeito!</strong> Sempre espere esse aviso verde antes de puxar o Pen Drive da porta USB.';
                    }
                });
            }

            if (btnReplug) {
                btnReplug.addEventListener('click', () => {
                    ejected = false;
                    if (ejectToast) ejectToast.style.display = 'none';
                    if (usbMenu) usbMenu.style.display = 'none';
                    if (hiddenTray) hiddenTray.style.display = 'none';
                    if (btnReplug) btnReplug.style.display = 'none';
                    if (trayToggle) trayToggle.classList.add('pulse');
                    if (guideEl) {
                        guideEl.innerHTML = '👉 <strong>Passo 1:</strong> Pen Drive reconectado! Clique na setinha para cima <strong>(⌃)</strong> perto do relógio para praticar de novo.';
                    }
                });
            }
        }

        // 28. Anatomia Interativa do Arquivo — Apagar Extensão (Módulo 2 — Aula 5)
        const anatSim = container.querySelector('#m2a5-anatomy-sim');
        if (anatSim) {
            const bigIcon = anatSim.querySelector('#m2a5-big-icon');
            const dotBtn = anatSim.querySelector('#m2a5-dot-btn');
            const extBtn = anatSim.querySelector('#m2a5-ext-btn');
            const explainEl = anatSim.querySelector('#m2a5-anat-explain');
            const winPopup = anatSim.querySelector('#m2a5-win-popup');
            const btnErase = anatSim.querySelector('#m2a5-btn-erase-ext');
            const btnRestore = anatSim.querySelector('#m2a5-btn-restore-ext');
            const partBtns = anatSim.querySelectorAll('[data-anat-part]');
            let extErased = false;

            const partDescriptions = {
                nome: '<strong style="color:#93c5fd;">📝 "Curriculo" — O Nome (escolhido por você)</strong><span>Você pode mudar o nome para o que quiser (ex.: <em>Curriculo_2026</em>), sem estragar o arquivo.</span>',
                ponto: '<strong style="color:#fde68a;">• "." — O Ponto Separador</strong><span>É a divisória obrigatória que separa o nome escolhido por você da extensão que o Windows lê.</span>',
                ext: '<strong style="color:#6ee7b7;">🏷️ "docx" — A Extensão (O Sobrenome)</strong><span>Avisa ao Windows: "Este é um documento editável do Microsoft Word!". Por isso ele recebe o ícone azul do Word.</span>'
            };

            partBtns.forEach(btn => {
                btn.addEventListener('click', () => {
                    const key = btn.getAttribute('data-anat-part');
                    partBtns.forEach(b => b.classList.remove('active'));
                    btn.classList.add('active');
                    if (explainEl) {
                        if (extErased && key === 'nome') {
                            explainEl.innerHTML = '<strong style="color:#fca5a5;">⚠️ Só restou o nome "Curriculo" (sem sobrenome!)</strong><span>Sem o <code>.docx</code> no final, o Windows não sabe se isso é texto, foto ou música. Clique em <strong>Restaurar Extensão</strong> abaixo!</span>';
                        } else if (partDescriptions[key]) {
                            explainEl.innerHTML = partDescriptions[key];
                        }
                    }
                });
            });

            if (btnErase) {
                btnErase.addEventListener('click', () => {
                    extErased = true;
                    if (dotBtn) dotBtn.style.display = 'none';
                    if (extBtn) extBtn.style.display = 'none';
                    if (bigIcon) {
                        bigIcon.classList.remove('word');
                        bigIcon.classList.add('unknown');
                        bigIcon.innerHTML = '<i class="fa-solid fa-file-circle-question"></i>';
                    }
                    partBtns.forEach(b => b.classList.remove('active'));
                    const nameBtn = anatSim.querySelector('[data-anat-part="nome"]');
                    if (nameBtn) nameBtn.classList.add('active');
                    if (explainEl) {
                        explainEl.innerHTML = '<strong style="color:#fca5a5;">⚠️ Extensão apagada! O arquivo virou uma folha branca!</strong><span>Veja a janela simulada do Windows abaixo — ele perdeu a referência do programa Word.</span>';
                    }
                    if (winPopup) winPopup.style.display = 'block';
                    btnErase.style.display = 'none';
                    if (btnRestore) btnRestore.style.display = 'inline-flex';
                });
            }

            if (btnRestore) {
                btnRestore.addEventListener('click', () => {
                    extErased = false;
                    if (dotBtn) dotBtn.style.display = '';
                    if (extBtn) extBtn.style.display = '';
                    if (bigIcon) {
                        bigIcon.classList.remove('unknown');
                        bigIcon.classList.add('word');
                        bigIcon.innerHTML = '<i class="fa-solid fa-file-word"></i>';
                    }
                    partBtns.forEach(b => b.classList.remove('active'));
                    if (extBtn) extBtn.classList.add('active');
                    if (explainEl) {
                        explainEl.innerHTML = '<strong style="color:#6ee7b7;">✅ Extensão .docx restaurada!</strong><span>Assim que o ponto e o <code>docx</code> voltaram, o Windows devolveu imediatamente o ícone azul do Microsoft Word!</span>';
                    }
                    if (winPopup) winPopup.style.display = 'none';
                    btnRestore.style.display = 'none';
                    if (btnErase) btnErase.style.display = 'inline-flex';
                });
            }
        }

        // 29. Abas das 4 Grandes Famílias de Arquivos (Módulo 2 — Aula 5)
        const extTabsBox = container.querySelector('#m2a5-ext-tabs');
        if (extTabsBox) {
            const tabBtns = extTabsBox.querySelectorAll('[data-ext-tab]');
            const tabPanels = extTabsBox.querySelectorAll('[data-ext-panel]');
            tabBtns.forEach(btn => {
                btn.addEventListener('click', () => {
                    const target = btn.getAttribute('data-ext-tab');
                    tabBtns.forEach(b => b.classList.remove('active'));
                    tabPanels.forEach(p => p.classList.remove('active'));
                    btn.classList.add('active');
                    const panel = extTabsBox.querySelector(`[data-ext-panel="${target}"]`);
                    if (panel) panel.classList.add('active');
                });
            });
        }

        // 30. Detector de Anexos Suspeitos (Módulo 2 — Aula 5)
        const detSim = container.querySelector('#m2a5-detector-sim');
        if (detSim) {
            const detScore = detSim.querySelector('#m2a5-det-score');
            const detItems = detSim.querySelectorAll('.m2a5-det-item');
            const analyzed = new Set();
            const correctSet = new Set();

            detItems.forEach(item => {
                const detId = item.getAttribute('data-det-id');
                const isSafe = item.getAttribute('data-det-safe') === 'true';
                const fbEl = item.querySelector('.m2a5-det-fb');
                const actBtns = item.querySelectorAll('[data-det-act]');

                actBtns.forEach(btn => {
                    btn.addEventListener('click', () => {
                        const act = btn.getAttribute('data-det-act');
                        analyzed.add(detId);

                        const isRight = (isSafe && act === 'open') || (!isSafe && act === 'block');
                        if (isRight) {
                            correctSet.add(detId);
                        } else {
                            correctSet.delete(detId);
                        }

                        if (fbEl) {
                            fbEl.style.display = 'block';
                            fbEl.classList.remove('ok', 'err');
                            if (!isSafe && act === 'open') {
                                fbEl.classList.add('err');
                                fbEl.innerHTML = '🚨 <strong>PERIGO! RISCO DE VÍRUS!</strong> Uma foto <strong>NUNCA</strong> termina em <code>.exe</code>! Arquivos <code>.exe</code> instalam/executam programas e são o principal disfarce de golpes. Clique em <strong>Bloquear (Suspeito)</strong>!';
                            } else if (!isSafe && act === 'block') {
                                fbEl.classList.add('ok');
                                fbEl.innerHTML = '🛡️ <strong>Excelente! Ameaça bloqueada!</strong> Você identificou que "Fotos_da_Festa.exe" era um programa executável disfarçado de foto e protegeu o computador!';
                            } else if (isSafe && act === 'open') {
                                fbEl.classList.add('ok');
                                fbEl.innerHTML = detId === '1'
                                    ? '✅ <strong>Seguro para abrir!</strong> É um documento <code>.pdf</code> enviado por um candidato esperado.'
                                    : '✅ <strong>Seguro para abrir!</strong> É uma foto comum <code>.jpg</code> enviada por um cliente conhecido no WhatsApp.';
                            } else {
                                fbEl.classList.add('err');
                                fbEl.innerHTML = 'ℹ️ <strong>Na verdade este anexo é legítimo!</strong> Além de ter uma extensão segura (<code>.pdf</code> ou <code>.jpg</code>), veio de um remetente conhecido/esperado. Pode testar clicar em <strong>Abrir</strong>.';
                            }
                        }

                        if (detScore) {
                            if (analyzed.size === detItems.length && correctSet.size === detItems.length) {
                                detScore.textContent = '🏆 3 de 3 — Olhar de Segurança Aprovado!';
                            } else {
                                detScore.textContent = `Analisados: ${analyzed.size} de ${detItems.length} (${correctSet.size} acerto${correctSet.size === 1 ? '' : 's'})`;
                            }
                        }
                    });
                });
            });
        }

        // 31. Card Expansível Bônus Produtividade e Segurança (Módulo 2 — Aula 5)
        const bonus5Box = container.querySelector('#m2a5-bonus-box');
        const bonus5Toggle = container.querySelector('#m2a5-bonus-toggle');
        if (bonus5Box && bonus5Toggle) {
            bonus5Toggle.addEventListener('click', () => {
                bonus5Box.classList.toggle('open');
            });
        }

        // 32. Mini Painel de Configurações Interativo (Módulo 2 — Aula 6)
        const setPanel = container.querySelector('#m2a6-settings-panel');
        if (setPanel) {
            const setCards = setPanel.querySelectorAll('[data-set-cat]');
            const setDetail = setPanel.querySelector('#m2a6-settings-detail');
            const setInfo = {
                sistema: {
                    color: '#93c5fd',
                    title: '🖥️ Sistema — O coração dos ajustes do dia a dia',
                    text: 'Aqui você ajusta o <strong>brilho da tela</strong>, o <strong>volume do som</strong>, o tempo para o PC suspender e confere quanto espaço livre resta no <strong>Armazenamento (HD/SSD)</strong>.'
                },
                dispositivos: {
                    color: '#d8b4fe',
                    title: '🖨️ Dispositivos — Tudo que você conecta ao computador',
                    text: 'Gerencie <strong>impressoras</strong>, mouses, teclados, caixas de som e fones <strong>Bluetooth</strong>. É onde você adiciona uma impressora nova ou ajusta a velocidade do mouse.'
                },
                rede: {
                    color: '#6ee7b7',
                    title: '📶 Rede e Internet — Wi-Fi, Cabo e Modo Avião',
                    text: 'Mostra se o PC está conectado via <strong>Cabo (Ethernet)</strong> ou <strong>Wi-Fi</strong>, permite trocar de rede sem fio, esquecer senhas antigas e diagnosticar falhas de internet.'
                },
                personalizacao: {
                    color: '#fde68a',
                    title: '🎨 Personalização — Deixe o Windows com a sua cara',
                    text: 'Troque o <strong>Papel de Parede</strong>, ative o <strong>Modo Escuro</strong> para descansar os olhos, ajuste a Tela de Bloqueio e personalize a Barra de Tarefas.'
                },
                aplicativos: {
                    color: '#fca5a5',
                    title: '📦 Aplicativos — Instalar, reparar e desinstalar corretamente',
                    text: 'Lista todos os programas instalados no PC e o espaço que cada um ocupa. É o <strong>único lugar correto</strong> para clicar em <strong>Desinstalar</strong> e liberar espaço no HD.'
                }
            };

            setCards.forEach(card => {
                card.addEventListener('click', () => {
                    const key = card.getAttribute('data-set-cat');
                    setCards.forEach(c => c.classList.remove('active'));
                    card.classList.add('active');
                    const data = setInfo[key];
                    if (setDetail && data) {
                        setDetail.innerHTML = `<strong style="color:${data.color};">${data.title}</strong><p>${data.text}</p>`;
                    }
                });
            });
        }

        // 33. Simulador de Conexão de Rede — Bandeja do Windows (Módulo 2 — Aula 6)
        const netSim = container.querySelector('#m2a6-net-sim');
        if (netSim) {
            const netTabs = netSim.querySelectorAll('[data-net-tab]');
            const netPanels = netSim.querySelectorAll('[data-net-panel]');
            const trayIcon = netSim.querySelector('#m2a6-tray-icon');
            const trayLabel = netSim.querySelector('#m2a6-tray-label');
            const wifiHint = netSim.querySelector('#m2a6-wifi-hint');
            const wifiItems = netSim.querySelectorAll('.m2a6-wifi-item');
            const btnWifiDisc = netSim.querySelector('#m2a6-wifi-disconnect');
            let currentNetMode = 'cabo';
            let connectedWifiSsid = '';

            function updateTrayDisplay() {
                if (!trayIcon || !trayLabel) return;
                if (currentNetMode === 'cabo') {
                    trayIcon.className = 'm2a6-tray-net-ico connected';
                    trayIcon.innerHTML = '<i class="fa-solid fa-network-wired"></i>';
                    trayLabel.innerHTML = '<span class="m2a6-dot-status on"></span><span><strong>Ethernet (Cabo):</strong> Acesso à Internet</span>';
                } else if (connectedWifiSsid) {
                    trayIcon.className = 'm2a6-tray-net-ico connected';
                    trayIcon.innerHTML = '<i class="fa-solid fa-wifi"></i>';
                    trayLabel.innerHTML = `<span class="m2a6-dot-status on"></span><span><strong>Wi-Fi (${connectedWifiSsid}):</strong> Conectado, seguro</span>`;
                } else {
                    trayIcon.className = 'm2a6-tray-net-ico offline';
                    trayIcon.innerHTML = '<i class="fa-solid fa-globe"></i>';
                    trayLabel.innerHTML = '<span class="m2a6-dot-status off"></span><span><strong>Globo (Sem Internet):</strong> Escolha uma rede Wi-Fi acima</span>';
                }
            }

            netTabs.forEach(tab => {
                tab.addEventListener('click', () => {
                    currentNetMode = tab.getAttribute('data-net-tab');
                    netTabs.forEach(t => t.classList.remove('active'));
                    netPanels.forEach(p => p.classList.remove('active'));
                    tab.classList.add('active');
                    const targetPanel = netSim.querySelector(`[data-net-panel="${currentNetMode}"]`);
                    if (targetPanel) targetPanel.classList.add('active');
                    updateTrayDisplay();
                });
            });

            wifiItems.forEach(item => {
                const ssid = item.getAttribute('data-wifi-ssid');
                const rowBtn = item.querySelector('.m2a6-wifi-row');
                const passBox = item.querySelector('.m2a6-wifi-passbox');
                const passInput = item.querySelector('.m2a6-wifi-input');
                const connectBtn = item.querySelector('[data-wifi-connect]');

                if (rowBtn) {
                    rowBtn.addEventListener('click', () => {
                        if (connectedWifiSsid === ssid) return;
                        wifiItems.forEach(other => {
                            other.classList.remove('selected');
                            const ob = other.querySelector('.m2a6-wifi-passbox');
                            if (ob) ob.style.display = 'none';
                        });
                        item.classList.add('selected');
                        if (passBox) passBox.style.display = 'flex';
                        if (passInput) passInput.focus();
                    });
                }

                if (connectBtn) {
                    connectBtn.addEventListener('click', () => {
                        const pwd = passInput ? passInput.value.trim() : '';
                        if (!pwd) {
                            if (wifiHint) wifiHint.innerHTML = '⚠️ Digite qualquer senha de teste (ex: <code>123456</code>) e clique em <strong>Conectar</strong>!';
                            if (passInput) passInput.focus();
                            return;
                        }
                        connectedWifiSsid = ssid;
                        wifiItems.forEach(other => {
                            const oSsid = other.getAttribute('data-wifi-ssid');
                            const ob = other.querySelector('.m2a6-wifi-passbox');
                            const st = other.querySelector('[data-wifi-status]');
                            other.classList.remove('selected', 'connected');
                            if (ob) ob.style.display = 'none';
                            if (oSsid === ssid) {
                                other.classList.add('connected');
                                if (st) st.textContent = '✅ Conectado';
                            } else if (st) {
                                st.textContent = 'Disponível';
                            }
                        });
                        if (wifiHint) {
                            wifiHint.innerHTML = `🎉 <strong>Conectado em ${ssid}!</strong> Veja perto do relógio abaixo: o <strong>Globo</strong> virou as <strong>Barrinhas de Wi-Fi</strong>!`;
                        }
                        if (btnWifiDisc) btnWifiDisc.style.display = 'inline-flex';
                        updateTrayDisplay();
                    });
                }
            });

            if (btnWifiDisc) {
                btnWifiDisc.addEventListener('click', () => {
                    connectedWifiSsid = '';
                    wifiItems.forEach(item => {
                        item.classList.remove('selected', 'connected');
                        const ob = item.querySelector('.m2a6-wifi-passbox');
                        const st = item.querySelector('[data-wifi-status]');
                        if (ob) ob.style.display = 'none';
                        if (st) st.textContent = 'Disponível';
                    });
                    btnWifiDisc.style.display = 'none';
                    if (wifiHint) wifiHint.innerHTML = '👉 Desconectado! Clique em uma rede Wi-Fi acima para testar a conexão novamente:';
                    updateTrayDisplay();
                });
            }
        }

        // 34. Simulador Lixeira vs. Desinstalação Correta (Módulo 2 — Aula 6)
        const uninstSim = container.querySelector('#m2a6-uninstall-sim');
        if (uninstSim) {
            const hdPct = uninstSim.querySelector('#m2a6-hd-pct');
            const hdFill = uninstSim.querySelector('#m2a6-hd-fill');
            const appCard = uninstSim.querySelector('#m2a6-app-card');
            const appMeta = uninstSim.querySelector('#m2a6-app-meta');
            const appPill = uninstSim.querySelector('#m2a6-app-pill');
            const btnTrash = uninstSim.querySelector('#m2a6-btn-trash');
            const btnProper = uninstSim.querySelector('#m2a6-btn-proper');
            const btnReset = uninstSim.querySelector('#m2a6-btn-reset-uninst');
            const fbEl = uninstSim.querySelector('#m2a6-uninst-fb');
            let isUninstalled = false;

            if (btnTrash) {
                btnTrash.addEventListener('click', () => {
                    if (isUninstalled) return;
                    if (appCard) {
                        appCard.classList.remove('shake');
                        void appCard.offsetWidth;
                        appCard.classList.add('shake');
                    }
                    if (fbEl) {
                        fbEl.style.display = 'block';
                        fbEl.className = 'm2a6-uninst-fb err';
                        fbEl.innerHTML = '❌ <strong>Erro clássico!</strong> Você apagou apenas o <strong>atalho</strong> da Área de Trabalho. O <code>Programa_Antigo (2 GB)</code> continua instalado e o HD segue em <strong>90% cheio</strong>!';
                    }
                });
            }

            if (btnProper) {
                btnProper.addEventListener('click', () => {
                    isUninstalled = true;
                    if (hdFill) {
                        hdFill.style.width = '75%';
                        hdFill.classList.remove('warn');
                        hdFill.classList.add('ok');
                    }
                    if (hdPct) {
                        hdPct.textContent = 'Espaço usado: 75% (2 GB liberados!)';
                        hdPct.classList.remove('warn');
                        hdPct.classList.add('ok');
                    }
                    if (appCard) {
                        appCard.classList.remove('shake');
                        appCard.classList.add('removed');
                    }
                    if (appMeta) appMeta.innerHTML = 'Todas as pastas e arquivos do programa foram removidos.';
                    if (appPill) {
                        appPill.textContent = '✅ Desinstalado';
                        appPill.className = 'm2a6-app-pill removed';
                    }
                    if (fbEl) {
                        fbEl.style.display = 'block';
                        fbEl.className = 'm2a6-uninst-fb ok';
                        fbEl.innerHTML = '✅ <strong>Programa removido por completo!</strong> Pelo caminho <strong>Configurações → Aplicativos → Desinstalar</strong>, o Windows limpou o programa de verdade e o HD caiu de <strong>90% para 75%</strong>!';
                    }
                    if (btnTrash) btnTrash.disabled = true;
                    btnProper.disabled = true;
                    if (btnReset) btnReset.style.display = 'inline-flex';
                });
            }

            if (btnReset) {
                btnReset.addEventListener('click', () => {
                    isUninstalled = false;
                    if (hdFill) {
                        hdFill.style.width = '90%';
                        hdFill.classList.remove('ok');
                        hdFill.classList.add('warn');
                    }
                    if (hdPct) {
                        hdPct.textContent = 'Espaço usado: 90%';
                        hdPct.classList.remove('ok');
                        hdPct.classList.add('warn');
                    }
                    if (appCard) appCard.classList.remove('removed', 'shake');
                    if (appMeta) appMeta.innerHTML = 'Tamanho instalado no HD: <strong>2 GB</strong>';
                    if (appPill) {
                        appPill.textContent = 'Instalado';
                        appPill.className = 'm2a6-app-pill installed';
                    }
                    if (fbEl) fbEl.style.display = 'none';
                    if (btnTrash) btnTrash.disabled = false;
                    if (btnProper) btnProper.disabled = false;
                    btnReset.style.display = 'none';
                });
            }
        }

        // 35. Card Expansível Bônus Atalhos de Configurações (Módulo 2 — Aula 6)
        const bonus6Box = container.querySelector('#m2a6-bonus-box');
        const bonus6Toggle = container.querySelector('#m2a6-bonus-toggle');
        if (bonus6Box && bonus6Toggle) {
            bonus6Toggle.addEventListener('click', () => {
                bonus6Box.classList.toggle('open');
            });
        }

        // 36. Simulador do Windows Update (Módulo 2 — Aula 7)
        const updSim = container.querySelector('#m2a7-update-sim');
        if (updSim) {
            const btnCheck = updSim.querySelector('#m2a7-btn-check-upd');
            const updIcon = updSim.querySelector('#m2a7-upd-icon');
            const updTitle = updSim.querySelector('#m2a7-upd-title');
            const updSub = updSim.querySelector('#m2a7-upd-sub');
            const progWrap = updSim.querySelector('#m2a7-upd-prog-wrap');
            const stageEl = updSim.querySelector('#m2a7-upd-stage');
            const pctEl = updSim.querySelector('#m2a7-upd-pct');
            const barEl = updSim.querySelector('#m2a7-upd-bar');
            const doneEl = updSim.querySelector('#m2a7-upd-done');
            let updTimer = null;

            if (btnCheck) {
                btnCheck.addEventListener('click', () => {
                    if (updTimer) clearInterval(updTimer);
                    let pct = 0;
                    btnCheck.disabled = true;
                    if (doneEl) doneEl.style.display = 'none';
                    if (progWrap) progWrap.style.display = 'block';
                    if (updIcon) {
                        updIcon.className = 'm2a7-upd-icon busy';
                        updIcon.innerHTML = '<i class="fa-solid fa-arrows-rotate fa-spin"></i>';
                    }
                    if (updTitle) updTitle.textContent = 'Atualizando o Windows...';
                    if (updSub) updSub.textContent = 'Mantendo seu sistema seguro';

                    updTimer = setInterval(() => {
                        pct = Math.min(100, pct + 5);
                        if (barEl) barEl.style.width = `${pct}%`;
                        if (pctEl) pctEl.textContent = `${pct}%`;

                        if (stageEl) {
                            if (pct <= 30) {
                                stageEl.textContent = 'Verificando atualizações...';
                            } else if (pct <= 70) {
                                stageEl.textContent = 'Baixando Atualização de Segurança...';
                            } else if (pct < 100) {
                                stageEl.textContent = 'Instalando correções de segurança...';
                            } else {
                                stageEl.textContent = 'Concluído!';
                            }
                        }

                        if (pct >= 100) {
                            clearInterval(updTimer);
                            updTimer = null;
                            if (updIcon) {
                                updIcon.className = 'm2a7-upd-icon done';
                                updIcon.innerHTML = '<i class="fa-solid fa-circle-check"></i>';
                            }
                            if (updTitle) updTitle.textContent = 'Você está atualizado!';
                            if (updSub) updSub.textContent = 'Última verificação: agora mesmo';
                            if (doneEl) doneEl.style.display = 'flex';
                            btnCheck.disabled = false;
                            btnCheck.innerHTML = '<i class="fa-solid fa-rotate"></i> Verificar novamente';
                        }
                    }, 110);
                });
            }
        }

        // 37. Simulador de Verificação Rápida + Download Suspeito — Windows Defender (Módulo 2 — Aula 7)
        const defSim = container.querySelector('#m2a7-defender-sim');
        if (defSim) {
            const btnScan = defSim.querySelector('#m2a7-btn-scan');
            const btnThreat = defSim.querySelector('#m2a7-btn-threat');
            const scanWrap = defSim.querySelector('#m2a7-scan-prog-wrap');
            const filesEl = defSim.querySelector('#m2a7-scan-files');
            const pctEl = defSim.querySelector('#m2a7-scan-pct');
            const barEl = defSim.querySelector('#m2a7-scan-bar');
            const doneEl = defSim.querySelector('#m2a7-scan-done');
            const toastEl = defSim.querySelector('#m2a7-threat-toast');
            const toastClose = defSim.querySelector('#m2a7-toast-close');
            let scanTimer = null;

            if (btnScan) {
                btnScan.addEventListener('click', () => {
                    if (scanTimer) clearInterval(scanTimer);
                    let pct = 0;
                    const totalFiles = 14820;
                    btnScan.disabled = true;
                    if (doneEl) doneEl.style.display = 'none';
                    if (scanWrap) scanWrap.style.display = 'block';

                    scanTimer = setInterval(() => {
                        pct = Math.min(100, pct + 5);
                        const checked = Math.round((pct / 100) * totalFiles);
                        if (barEl) barEl.style.width = `${pct}%`;
                        if (pctEl) pctEl.textContent = `${pct}%`;
                        if (filesEl) filesEl.textContent = `Arquivos verificados: ${checked.toLocaleString('pt-BR')}`;

                        if (pct >= 100) {
                            clearInterval(scanTimer);
                            scanTimer = null;
                            if (doneEl) doneEl.style.display = 'flex';
                            btnScan.disabled = false;
                            btnScan.innerHTML = '<i class="fa-solid fa-shield-virus"></i> Refazer Verificação Rápida';
                        }
                    }, 95);
                });
            }

            if (btnThreat && toastEl) {
                btnThreat.addEventListener('click', () => {
                    toastEl.style.display = 'flex';
                });
            }

            if (toastClose && toastEl) {
                toastClose.addEventListener('click', () => {
                    toastEl.style.display = 'none';
                });
            }
        }

        // 38. Desafio Interativo da Tela Escura — UAC (Módulo 2 — Aula 7)
        const uacSim = container.querySelector('#m2a7-uac-sim');
        if (uacSim) {
            const scenBtns = uacSim.querySelectorAll('[data-uac-scen]');
            const uacStage = uacSim.querySelector('#m2a7-uac-stage');
            const uacBar = uacSim.querySelector('.m2a7-uac-bar');
            const uacAppBox = uacSim.querySelector('#m2a7-uac-appbox');
            const ansBtns = uacSim.querySelectorAll('[data-uac-ans]');
            const fbEl = uacSim.querySelector('#m2a7-uac-fb');
            const scoreEl = uacSim.querySelector('#m2a7-uac-score');

            const uacScenarios = {
                chrome: {
                    warnHeader: false,
                    appHtml: '<strong><i class="fa-brands fa-chrome" style="color:#60a5fa;"></i> Google Chrome Installer</strong><span>Editor verificado: <strong>Google LLC</strong> • Origem: site oficial</span>',
                    expected: 'sim',
                    okMsg: '✅ <strong>Acertou!</strong> Como <strong>VOCÊ</strong> baixou o Google Chrome no site oficial e pediu para instalar, clicar em <strong>"Sim"</strong> é seguro e necessário.',
                    errMsg: 'ℹ️ <strong>Opa!</strong> Nesse caso foi você mesmo quem baixou o Chrome oficial — clicar em "Não" apenas cancela a instalação. Teste clicar em <strong>"Sim"</strong>!'
                },
                promo: {
                    warnHeader: true,
                    appHtml: '<strong><i class="fa-solid fa-triangle-exclamation" style="color:#fbbf24;"></i> Promo_Gratis.exe</strong><span>Editor: <strong style="color:#fca5a5;">Desconhecido</strong> • Apareceu sozinho ao ler uma notícia</span>',
                    expected: 'nao',
                    okMsg: '🛡️ <strong>Excelente defesa!</strong> Você não pediu esse programa! Sempre que a Tela Escura aparecer "do nada", clique em <strong>"Não"</strong> imediatamente para barrar vírus.',
                    errMsg: '🚨 <strong>PERIGO! RISCO DE VÍRUS!</strong> Você estava apenas lendo uma notícia e não pediu para instalar <code>Promo_Gratis.exe</code>. Clicar em "Sim" libera acesso total a invasores — clique em <strong>"Não"</strong>!'
                }
            };

            let activeKey = null;
            const solvedSet = new Set();

            scenBtns.forEach(btn => {
                btn.addEventListener('click', () => {
                    activeKey = btn.getAttribute('data-uac-scen');
                    const data = uacScenarios[activeKey];
                    if (!data) return;

                    scenBtns.forEach(b => b.classList.remove('active'));
                    btn.classList.add('active');

                    if (uacBar) {
                        uacBar.classList.toggle('warn', Boolean(data.warnHeader));
                    }
                    if (uacAppBox) uacAppBox.innerHTML = data.appHtml;
                    if (uacStage) uacStage.style.display = 'flex';
                    if (fbEl) fbEl.style.display = 'none';
                });
            });

            ansBtns.forEach(btn => {
                btn.addEventListener('click', () => {
                    if (!activeKey || !uacScenarios[activeKey]) return;
                    const ans = btn.getAttribute('data-uac-ans');
                    const data = uacScenarios[activeKey];
                    const isRight = ans === data.expected;

                    if (isRight) {
                        solvedSet.add(activeKey);
                        const activeBtn = uacSim.querySelector(`[data-uac-scen="${activeKey}"]`);
                        if (activeBtn) activeBtn.classList.add('solved');
                    }

                    if (fbEl) {
                        fbEl.style.display = 'block';
                        fbEl.className = `m2a7-uac-fb ${isRight ? 'ok' : 'err'}`;
                        fbEl.innerHTML = isRight ? data.okMsg : data.errMsg;
                    }

                    if (scoreEl) {
                        scoreEl.textContent = solvedSet.size === 2
                            ? '🏆 2 de 2 — Escudo UAC Dominado!'
                            : `Acertos: ${solvedSet.size} de 2`;
                    }
                });
            });
        }

        // 39. Card Expansível Bônus Produtividade e Segurança (Módulo 2 — Aula 7)
        const bonus7Box = container.querySelector('#m2a7-bonus-box');
        const bonus7Toggle = container.querySelector('#m2a7-bonus-toggle');
        if (bonus7Box && bonus7Toggle) {
            bonus7Toggle.addEventListener('click', () => {
                bonus7Box.classList.toggle('open');
            });
        }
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

        // Máscara simples de CPF e WhatsApp ao digitar (centralizadas em config.js)
        const cpfInput = document.getElementById('cert-cpf');
        if (cpfInput) {
            cpfInput.addEventListener('input', (e) => {
                if (window.CourseBackend && window.CourseBackend.formatCpfTyping) {
                    e.target.value = window.CourseBackend.formatCpfTyping(e.target.value);
                }
            });
        }
        const telCertInput = document.getElementById('cert-telefone');
        if (telCertInput) {
            telCertInput.addEventListener('input', (e) => {
                if (window.CourseBackend && window.CourseBackend.formatBrazilPhoneTyping) {
                    e.target.value = window.CourseBackend.formatBrazilPhoneTyping(e.target.value);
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

                if (window.CourseBackend && window.CourseBackend.isValidFullName && !window.CourseBackend.isValidFullName(nome)) {
                    if (errorBox) {
                        errorBox.textContent = 'Por favor, informe seu nome completo (nome e sobrenome, como sairá no certificado).';
                        errorBox.style.display = 'block';
                    }
                    return;
                }

                if (window.CourseBackend && window.CourseBackend.isValidCpf ? !window.CourseBackend.isValidCpf(cpf) : cpf.length !== 11) {
                    if (errorBox) {
                        errorBox.textContent = 'CPF inválido. Por favor, verifique os 11 números digitados.';
                        errorBox.style.display = 'block';
                    }
                    return;
                }

                if (window.CourseBackend && window.CourseBackend.validateEmail) {
                    const emailRes = window.CourseBackend.validateEmail(email);
                    if (!emailRes.valid) {
                        if (errorBox) {
                            errorBox.textContent = emailRes.error;
                            errorBox.style.display = 'block';
                        }
                        return;
                    }
                }

                if (telefone && window.CourseBackend && window.CourseBackend.isValidBrazilPhone && !window.CourseBackend.isValidBrazilPhone(telefone)) {
                    if (errorBox) {
                        errorBox.textContent = 'Informe um WhatsApp válido com DDD (ex.: (92) 99999-9999).';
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
